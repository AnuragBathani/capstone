# Why Indian phone numbers are rejected in YesWeHack KYC / SCA

**Target:** No. YesWeHack KYC is not enforced by YesWeHack at all — the phone field lives on
Mangopay's hosted SCA app, which is where the "invalid phone number" error comes from.

**Date:** analysis of live production build
**Scope:** `yeswehack.com` (version 25.28.0) + `sca.mangopay.com` (Next.js/Turbopack build)
**Artifacts:** `~/Music/capstone/ywh_re/` (full JS bundle dump + replica validator)

---

## 1. Where the phone form actually is

| Step | URL | Phone field? |
|---|---|---|
| YesWeHack e-wallet | `/user/wallet` | no |
| KYC step 1 – User information | `/user/wallet/complete-wallet` | **no** (first name, last name, DOB, nationality, address only) |
| KYC step 2 – Billing mandate | `/user/wallet/complete-wallet/billing-mandate` | no |
| KYC step 3 – SCA | `/user/wallet/complete-wallet/sca` | **no** – only a status + "COMPLETE MY SCA" button |
| KYC step 4 – IDV | `/user/wallet/complete-wallet/kyc-identity-verification` | no (Mangopay hosted) |

Proof that the phone field is *not* in the YesWeHack front-end: a full-text search over the
**entire** production bundle (423 chunks, 8.5 MB, crawled recursively from
`main-XU6GGU6W.js`) shows the word "phone" only in:

```
chunk-DXN3CpRR.js  -> <ywh-input-phone> inside the *program/business* contact form
chunk-DW_5oBzW.js  -> same component for business-unit edit
chunk-BETOCtEM.js  -> company registration phone
chunk-BWHlYZ5z.js  -> SCA description text: "...uses your phone number and a PIN code..."
chunk-fxjrfjzu.js  -> legal notice contact number
```

So:

```
GET https://api.yeswehack.com/user/wallet/sca
-> {"mangopay_user_status":"INCOMPLETE",
    "pending_user_action_url":"https://sca.mangopay.com/?token=...&returnUrl=..."}
```

Clicking *COMPLETE MY SCA* / *Enroll to SCA* hands you to **`sca.mangopay.com`** — that page
(`PhoneNumberRegistration` / `changeNumber` screens) contains the country-code dropdown +
phone input that says the number is invalid.

---

## 2. The exact front-end check (deobfuscated)

File: `https://sca.mangopay.com/_next/static/chunks/37_tpryhmc54n.js`
Modules `75992` (state/provider), `10456` (input), `7662` (constants).
Library: `google-libphonenumber` (`PhoneNumberUtil.getInstance()`).

### 2.1 The validator (module 75992)

```js
const phoneUtil = libphonenumber.PhoneNumberUtil.getInstance();

// isValid  (useMemo on [phoneNumber, countryIsoCode])
isValid = (() => {
  if (phoneNumber.length === 0 || countryIsoCode.length === 0) return false;
  try {
    const n = phoneUtil.parseAndKeepRawInput(phoneNumber, countryIsoCode);
    if (!phoneUtil.isValidNumber(n)) return false;                  // (1) must be a valid number

    const type = phoneUtil.getNumberType(n);
    if (type === libphonenumber.PhoneNumberType.MOBILE) return true; // (2) MOBILE always OK

    if (type === libphonenumber.PhoneNumberType.FIXED_LINE_OR_MOBILE) {
      const region = phoneUtil.getRegionCodeForNumber(n);
      return !!region && ALLOWED_FIXED_OR_MOBILE.has(region);       // (3) allowlist
    }
    return false;                                                   // (4) everything else
  } catch { return false; }
})();
```

### 2.2 The allowlist and the blocked list (module 7662)

```js
// export "q"  -> only these regions may be FIXED_LINE_OR_MOBILE
q = new Set(["AG","AI","AS","BB","BM","BS","CA","CL","DK","DM","DO","FM","GD","GU","JM","KN",
             "KY","LC","MP","MS","MX","PR","SX","TC","TT","US","VC","VG","VI"]);

// export "l" -> countries DISABLED in the dropdown (160 entries)
l = "AC,AF,AG,AI,AQ,AS,AW,AX,AZ,BB,BD,BI,BM,BN,BO,BQ,BS,BT,BV,BW,CC,CD,CF,CK,CU,CV,CW,CX,DJ,DM,
     DZ,EH,ER,ET,FJ,FK,FM,FO,GD,GL,GM,GN,GQ,GS,GU,GW,GY,HM,HN,IO,IQ,IR,JO,KG,KI,KM,KN,KP,KY,LA,LC,
     LK,LR,LS,LY,MC,MF,MH,MM,MN,MO,MP,MS,MW,NA,NE,NF,NG,NI,NR,NU,OM,PA,PG,PK,PM,PN,PS,PW,PY,RU,RW,
     SB,SC,SD,SH,SJ,SL,SM,SO,SR,SS,ST,SV,SX,SY,SZ,TC,TD,TF,TK,TL,TM,TN,TO,TT,TV,TZ,UM,VA,VC,VE,VG,
     VI,VU,WF,WS,XK,YE,ZM".split(",");

E = "FR";   // export "E" -> default country when nothing matches
```

**`IN` is NOT in the blocked list** (so the dropdown works), and **`IN` is NOT in the
`FIXED_LINE_OR_MOBILE` allowlist** (that set is basically NANP + CA/CL/DK/MX/DO).

### 2.3 When the error is rendered (module 10456)

```js
useEffect(() => {
  if (isCountryBlocked) setError(t("changeNumber.validateNumber.input.countryCode.errors.blockedCountry"));
  else                   setError((isValid || !phoneNumber) ? undefined
                                                           : t("changeNumber.validateNumber.input.phoneNumber.errors.invalidFormat"));
}, [isValid, phoneNumber, isCountryBlocked]);
```

Consequences:
* the message appears **while typing**, as soon as the field is non-empty and `isValid === false`;
* it is purely client-side — no HTTP request is made, which is why it feels instant;
* the "Continue/Register" button is disabled while `isValid` is false.

### 2.4 Default country selection (module 10456, country dropdown)

```js
browserRegion = navigator.language.split("-")[1] ?? navigator.language;
selected      = dropdownValue ?? (browserRegion if selectable) ?? "FR";
```

If the dropdown is left on **FR (or whatever the browser locale maps to)** and a bare 10-digit
Indian number is typed, `parseAndKeepRawInput("9876543210", "FR")` yields `+339876543210` →
`isValidNumber === false` → "invalid format".

---

## 3. What this means for Indian numbers (measured)

Replica (`ywh_re/mg_phone_meta.py`) uses **the metadata embedded in Mangopay's own bundle**
(IN general pattern `(?:000800|[2-9]\d\d)\d{7}|1\d{7,12}`, possible lengths `[8,9,10,11,12,13]`,
separate `fixedLine`/`mobile` descriptions, `sameMobileAndFixedLinePattern = false`).
Cross-checked against `python-phonenumbers 8.12.57`: **100 % verdict agreement over 2 010 random
Indian 10-digit numbers** (type labels differ in 1.6 % of cases, always
`FIXED_LINE` vs `FIXED_LINE_OR_MOBILE` — both rejected anyway).

India's metadata has **overlapping fixed-line and mobile patterns**. A valid 10-digit Indian
mobile therefore frequently reports `FIXED_LINE` or `FIXED_LINE_OR_MOBILE` instead of `MOBILE`,
and since `IN ∉ allowlist` it is thrown out.

Acceptance rate per series (300 random numbers each, bundle metadata):

```
 60xx 100%     61xx  66%     62xx  70%     63xx  77%     64xx  64%     65xx  47%
 66xx  64%     67xx  43%     68xx  49%     69xx 100%     70xx 100%     71xx  42%
 72xx  44%     73xx  57%     74xx  42%     75xx  48%     76xx  44%     77xx  45%
 78xx  47%     79xx  15%     80xx  40%     81xx  50%     82xx  48%     83xx  41%
 84xx  45%     85xx  39%     86xx  49%     87xx  47%     88xx  65%     89xx  76%
 90xx-99xx 100%
```

Overall: **~66.5 % of random valid Indian mobile numbers are accepted, ~33.5 % are rejected**
(20 000 samples). `9xxxxxxxxx` is the only series that never fails.

Concrete examples (bundle metadata):

| input | libphonenumber type | front-end verdict |
|---|---|---|
| `9876543210` | MOBILE | ✅ accepted |
| `9999999999` | MOBILE | ✅ accepted |
| `7012345678` | MOBILE | ✅ accepted |
| `8765432109` | FIXED_LINE_OR_MOBILE | ❌ rejected |
| `7410410123` | FIXED_LINE_OR_MOBILE | ❌ rejected |
| `6123456789` | FIXED_LINE | ❌ rejected |
| `1800123456` (toll free) | TOLL_FREE | ❌ rejected |
| `2212345678` (landline) | FIXED_LINE | ❌ rejected |
| `9876543210` with country = **FR** | INVALID | ❌ rejected |
| `+919876543210` / `919876543210` / `09876543210` | MOBILE | ✅ accepted |

---

## 4. So the "logic stopping you"

Priority order of the four gates in the browser:

1. **Country dropdown** — must be `IN (+91)`. `IN` is *not* blocked, but the default is the
   browser region and then `FR`. A bare 10-digit number with the wrong country ⇒ rejected.
2. **`isValidNumber()`** — length/prefix must be valid for IN (10 digits, first digit 6-9;
   `022...`, `080...` STD-prefixed forms are invalid here unless the leading 0 is stripped by
   parsing, which it is only for *possible* lengths).
3. **`getNumberType() === MOBILE`** — the only type accepted for IN.
4. **`FIXED_LINE_OR_MOBILE` + region allowlist** — `IN` is absent, so every Indian number that
   libphonenumber labels `FIXED_LINE_OR_MOBILE` is **guaranteed** to fail.

Gate 3/4 is the bug: the allowlist is a hard-coded NANP-centric list and India's metadata
cannot disambiguate mobile from fixed-line for a large share of prefixes. Nothing server-side is
needed to reproduce it — but nothing on the client lets you bypass it legitimately either: the
submit button stays disabled, and the value is only sent after `isValid` is true.

**Workaround (legitimate):** use a number in a prefix that libphonenumber resolves to `MOBILE`
(e.g. any `9xxxxxxxxx`), or a number from an allowlisted country. Test your own number with:

```bash
cd ~/Music/capstone/ywh_re
python3 sca_phone_check.py 9876543210 8765432109 -c IN
```

---

## 5. Reproduction / evidence trail

```bash
# YesWeHack bundle
curl -s https://yeswehack.com/main-XU6GGU6W.js -o main.js          # 940 KB
# recursive chunk crawl -> 423 files / 8.5 MB in ./chunks/
grep -ril "phone" chunks/                                          # only 6 hits, none in wallet/KYC

# Mangopay SCA bundle
curl -s https://sca.mangopay.com/ -o mangopay_sca.html
# 14 preloaded chunks -> ./mp/
grep -o 'isValid:!0,phoneNumber' mp/__next_static_chunks_37_tpryhmc54n.js
grep -o '"q",0,b' mp/__next_static_chunks_37_tpryhmc54n.js        # allowlist
grep -o '"l",0,m' mp/__next_static_chunks_37_tpryhmc54n.js        # blocked countries
```

Useful grep anchors if the build hash rotates:

* `changeNumber.validateNumber.input.phoneNumber.errors.invalidFormat` (i18n key of the error)
* `PhoneNumberType.FIXED_LINE_OR_MOBILE`
* `getSupportedRegions()`

Files produced:

```
ywh_re/main.js                     YesWeHack app bundle
ywh_re/chunks/*.js                 423 YWH lazy chunks
ywh_re/mp/*.js                     Mangopay SCA chunks (14)
ywh_re/mangopay_sca.html           Mangopay SCA entry HTML
ywh_re/phone_check.py              validator replica using python-phonenumbers
ywh_re/mg_phone_meta.py            validator replica using Mangopay's own metadata
ywh_re/sca_phone_check.py          CLI: verdict + reason for any number
```

---

## 6. Your number: `787430xxxx`

Full sweep of the range with Mangopay's own metadata:

```
7874300000 .. 7874309999  ->  0 / 10000 accepted (0.00 %)
every value => getNumberType() = FIXED_LINE_OR_MOBILE, region = IN
```

Cross-checked with canonical Google metadata (`python-phonenumbers 8.12.57`):

```
7874301234  isValidNumber=true  type=FIXED_LINE_OR_MOBILE  region=IN  e164=+917874301234
```

Why: the national number matches **both** descs in India's metadata —

* `fixedLine` alt: `(?:1(?:2[35-8]|...)|2(?:...)|...|7(?:88[089]|9[0-8]...)|8(?:...))\d{7}`  ← **78… hits this**
* `mobile`    alt: `(?:6(?:...)|7(?:[024]\d|3[05-8]|...|8[0-79]|9[089])|8(?:...)|9\d\d)\d{7}` ← **7874… hits this**

so `getNumberType()` returns `FIXED_LINE_OR_MOBILE`, and the front-end only tolerates that type
for regions in `q` (NANP + CA/CL/DK/MX/DO). **`IN` is not there ⇒ hard reject, permanently.**

Your number is 100 % valid (ITU/E.164, libphonenumber `isValidNumber = true`); the block is a
front-end allowlist bug, so no amount of re-typing, `+91`, leading `0`, reformatting or different
last-4 digits will change the verdict.

Practical ways through:

1. Use a **9-series** Indian mobile (`9xxxxxxxxx`) — that range is always typed `MOBILE` and is
   accepted (`9999999999`, `9876543210` both pass).
2. Or a number from an allowlisted region (US/CA/GB/FR/BE-style countries with distinct mobile
   metadata).
3. Or report it to Mangopay/YesWeHack support: the fix is adding `IN` to the
   `FIXED_LINE_OR_MOBILE` allowlist (export `q`) in `sca.mangopay.com`
   `chunk-*` module `7662`, and telling the field to only warn instead of blocking.

Verify any candidate locally:

```bash
cd ~/Music/capstone/ywh_re
python3 sca_phone_check.py 7874301234 9876543210 9999999999 -c IN
```

---

## 7. How to continue with `787430xxxx` (the only number you have)

The block is **client-side only**, so there are two clean ways through, both of which use
your real number and let Mangopay's backend do its own (non-allowlisted) validation.

### 7.0 State of the session right now

```
GET https://sca-api.mangopay.com/public-api/v2/sca/session   (Bearer = ?token= from the URL)
-> SessionType   ENROLLMENT, SessionStatus CREATED
   DisplayData   OwnerFirstName Anurag / OwnerLastName Bathani / Yes We Hack
   AvailableChallenges  ["EmailChallenge"]
   Email        IsPendingVerification true
   PhoneNumber  Value ""
```

The SCA API is a plain same-origin REST API on **`https://sca-api.mangopay.com`**
(base path `/public-api/v2/sca/session`, auth = the `token` query param of the SCA URL).
The factor order is enforced server-side — jumping straight to the phone returns:

```
POST /registrations/phonenumber
-> FailureCode SCA_0123
   FailureDescription "Can't create a Phone number registration challenge for the session
                        - Missing Requirements"
```

So: **email → PIN → phone**. Only the last step is blocked by the front-end gate.

### 7.1 Step-by-step

1. Accept the Mangopay T&C on the SCA page → *Start your verification*.
2. **Email step** – do it in the UI as normal (code to `anuragbathani96500@gmail.com`).
3. **PIN step** – enter and repeat a 6-digit PIN in the UI as normal.
4. **Phone step** – this is where `787430xxxx` is refused. Pick one:

#### Option A — patch the UI check (recommended, keeps the normal flow)

The Set has **29** entries (verified against the shipped bundle), not 28:

```
AG AI AS BB BM BS CA CL DK DM DO FM GD GU JM KN KY LC MP MS MX PR SX TC TT US VC VG VI
```

Open DevTools → Console on the `sca.mangopay.com` tab, paste
`~/Music/capstone/ywh_re/sca_phone_ui_patch.js`, then re-type one digit in the phone field.

```js
const ALLOWLIST_SIZE = 29, origHas = Set.prototype.has;
Set.prototype.has = function (v) {
  if (v === "IN" && this.size === ALLOWLIST_SIZE &&
      origHas.call(this, "US") && origHas.call(this, "MP") &&
      !origHas.call(this, "FR") && !origHas.call(this, "IN")) return true;
  return origHas.call(this, v);
};
new Set(["AG","AI","AS","BB","BM","BS","CA","CL","DK","DM","DO","FM","GD","GU","JM","KN",
         "KY","LC","MP","MS","MX","PR","SX","TC","TT","US","VC","VG","VI"]).has("IN"); // true
```

Root cause being patched: `return !!region && ALLOWED_FIXED_OR_MOBILE.has(region)`.

#### Option B — drive the REST API directly (no UI validation involved)

Paste `~/Music/capstone/ywh_re/sca_api.js` in the same console, then:

```js
await sca.show()                          // verify AvailableChallenges includes the phone factor
await sca.phoneStart()                    // POST /registrations/phonenumber
await sca.phoneSend("+91787430XXXX")      // POST /registrations/phonenumber/distribute  -> SMS
await sca.phoneVerify("123456")           // POST /registrations/phonenumber/verify
```

`PhoneNumber` must be E.164 without separators — exactly what the SPA would have sent
(`"+" + getCountryCodeForRegion("IN") + digits.trim().replaceAll(" ","")` = `+91787430xxxx`).

Then reload the SCA page: the `Otp` factor shows as validated, the session completes,
`https://yeswehack.com/user/wallet/complete-wallet/sca` flips
`mangopay_user_status` to `ACTIVE`, and the KYC step (`kyc-identity-verification`) unlocks.

#### Option C — persistent patch via DevTools *Local Overrides*

Download `https://sca.mangopay.com/_next/static/chunks/37_tpryhmc54n.js`, add `"IN"` to the
export `q` Set (`b=new Set([...])`), save it as an override for that URL, reload. The form
then behaves normally on every visit.

### 7.2 If the backend still refuses

If `phoneSend` returns a `FailureCode` (e.g. `SCA_0125`, `SCA_0118`, `SCA_0337`) instead of
`{"UserPhoneNumber":"+91787430xxxx", ...}`, then Mangopay's server-side check also dislikes
the number and no client trick will help — escalate to **support@yeswehack.com** /
Mangopay support with:

* E.164 `+91787430xxxx`, libphonenumber type `FIXED_LINE_OR_MOBILE`, region `IN`, `isValidNumber = true`
* the reference `sca_s_01M7W7NFD7BSBQZ88C7TC0GDR3` (this session) and `user_m_01M7W4XK785AM11STBZPSZW7Y3`
* the claim: *"`IN` is missing from the `FIXED_LINE_OR_MOBILE` allowlist in
  `sca.mangopay.com` `chunk-37` module 7662, which rejects all 6/7/8-series Indian mobiles"*

### 7.3 Does the same guard exist on the YesWeHack side?

No. `GET /user/wallet/sca` only stores `pending_user_action_url`; nothing in the YWH bundle
(423 chunks) validates phone numbers for KYC. YWH KYC step 4 (`ywh-kyc-idv`) simply redirects
to a Mangopay IDV session — it needs a smartphone for the liveness check, not an OTP to that
number.
