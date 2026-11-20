// ============================================================================
// Mangopay SCA REST driver  —  paste in DevTools console on
//   https://sca.mangopay.com/?token=...&returnUrl=https://yeswehack.com/...
//
// Why: the SCA SPA refuses Indian numbers typed FIXED_LINE_OR_MOBILE
// (787430xxxx) before any request is made. The API itself does not run that
// client-side allowlist check, so calling the same endpoints the UI calls lets
// you enroll your real number.
//
// Endpoints + bodies lifted verbatim from chunk-37_tpryhmc54n.js (modules 47682/…).
// ============================================================================
(() => {
  const BASE  = "https://sca-api.mangopay.com/public-api/v2/sca/session";
  const TOKEN = new URLSearchParams(location.search).get("token");
  if (!TOKEN) return console.error("no ?token= in URL — open the SCA page first");

  const req = async (method, path = "", body) => {
    const r = await fetch(BASE + path, {
      method,
      headers: {
        Authorization: "Bearer " + TOKEN,
        ...(body !== undefined ? { "Content-Type": "application/json" } : {}),
      },
      body: body !== undefined ? JSON.stringify(body) : undefined,
    });
    const j = await r.json().catch(() => ({ raw: "non-json" }));
    if (j.FailureCode) console.warn("⚠️", j.FailureCode, "-", j.FailureDescription);
    return j;
  };

  window.sca = {
    token: TOKEN,
    // ---------- state ----------
    session: () => req("GET"),
    show: async () => {
      const j = await req("GET");
      console.table({
        status: j.SessionStatus,
        type: j.SessionType,
        available: (j.AvailableChallenges || []).join(","),
        verified: (j.VerifiedFactorsDuringSession || []).join(","),
        phone: j.PhoneNumber?.Value || "(none)",
        emailPending: j.Email?.IsPendingVerification,
        phonePending: j.PhoneNumber?.IsPendingVerification,
        enrolled: j.User?.IsUserEnrolled,
      });
      return j;
    },
    // ---------- email factor (AvailableChallenges: EmailChallenge) ----------
    emailSend:   ()                     => req("POST", "/challenges/email", {}),
    emailVerify: (email, attemptRef)    => req("POST", "/challenges/email/verify",
                                               { Email: email, AttemptReference: attemptRef }),
    // ---------- pin factor (PinCodeRegistration / PinCodeChallenge) ----------
    pinStart:    ()    => req("POST", "/registrations/pin", {}),
    pinRegister: (pin) => req("POST", "/registrations/pin/register", { PinCode: pin }),
    pinVerify:   (pin) => req("POST", "/challenges/pin/verify", { PinCode: pin }),
    // ---------- phone factor (PhoneNumberRegistration / OneTimePasscode) ----------
    phoneStart:  ()      => req("POST", "/registrations/phonenumber", {}),
    phoneSend:   (e164)  => req("POST", "/registrations/phonenumber/distribute", { PhoneNumber: e164 }),
    phoneVerify: (code)  => req("POST", "/registrations/phonenumber/verify", { Code: code }),
    // ---------- later OTP challenges (withdrawals, etc.) ----------
    otpSend:     ()      => req("POST", "/challenges/otp", {}),
    otpVerify:   (code)  => req("POST", "/challenges/otp/verify", { Code: code }),
    // ---------- generic ----------
    post: (path, body) => req("POST", path, body),
    get:  (path)       => req("GET",  path),
  };

  console.log("%csca ready", "color:#0a0;font-weight:bold",
              "\n  await sca.show()                     // current state",
              "\n  await sca.phoneStart()               // needs email+pin done",
              '\n  await sca.phoneSend("+91787430XXXX") // sends the SMS OTP',
              '\n  await sca.phoneVerify("123456")      // the 6-digit SMS code');
})();
