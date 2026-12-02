#!/usr/bin/env python3
"""Replica of the Mangopay SCA front-end phone validator (sca.mangopay.com).

Logic lifted from chunk-37_tpryhmc54n.js (module 75992):
    n = parseAndKeepRawInput(phone, countryISO)
    if (!isValidNumber(n)) return false
    t = getNumberType(n)
    if (t === MOBILE) return true
    if (t === FIXED_LINE_OR_MOBILE) return ALLOWED_REGIONS.has(getRegionCodeForNumber(n))
    return false
plus: country dropdown entries for BlockedCountries are disabled.
"""
import sys, argparse
import phonenumbers as pn
from phonenumbers import PhoneNumberType as T

# module 7662 export "q" -> regions where FIXED_LINE_OR_MOBILE is tolerated
ALLOWED_FL_OR_MOBILE = set("""AG AI AS BB BM BS CA CL DK DM DO FM GD GU JM KN KY LC MP MS MX
PR SX TC TT US VC VG VI""".split())

# module 7662 export "l" -> disabled/blocked countries in the dropdown
BLOCKED = set("""AC,AF,AG,AI,AQ,AS,AW,AX,AZ,BB,BD,BI,BM,BN,BO,BQ,BS,BT,BV,BW,CC,CD,CF,CK,CU,CV,CW,CX,
DJ,DM,DZ,EH,ER,ET,FJ,FK,FM,FO,GD,GL,GM,GN,GQ,GS,GU,GW,GY,HM,HN,IO,IQ,IR,JO,KG,KI,KM,KN,KP,KY,LA,
LC,LK,LR,LS,LY,MC,MF,MH,MM,MN,MO,MP,MS,MW,NA,NE,NF,NG,NI,NR,NU,OM,PA,PG,PK,PM,PN,PS,PW,PY,RU,RW,
SB,SC,SD,SH,SJ,SL,SM,SO,SR,SS,ST,SV,SX,SY,SZ,TC,TD,TF,TK,TL,TM,TN,TO,TT,TV,TZ,UM,VA,VC,VE,VG,VI,
VU,WF,WS,XK,YE,ZM""".replace("\n","").split(","))

TYPES = {0: "FIXED_LINE", 1: "MOBILE", 2: "FIXED_LINE_OR_MOBILE", 3: "TOLL_FREE",
         4: "PREMIUM_RATE", 5: "SHARED_COST", 6: "VOIP", 7: "PERSONAL_NUMBER",
         8: "PAGER", 9: "UAN", 10: "VOICEMAIL", -1: "UNKNOWN", 99: "INVALID"}


def frontend_check(phone: str, iso: str):
    """Returns (accepted, reason, details)."""
    iso = (iso or "").upper()
    if not phone or not iso:
        return False, "empty phone or country", {}
    if iso in BLOCKED:
        return False, "country disabled in dropdown (blockedCountry error)", {"iso": iso}
    try:
        n = pn.parse(phone, iso)
    except Exception as e:
        return False, f"parse() threw -> caught -> false ({type(e).__name__})", {}
    d = {"e164": pn.format_number(n, pn.PhoneNumberFormat.E164),
         "iso_used": iso,
         "valid": pn.is_valid_number(n),
         "type": TYPES.get(pn.number_type(n), str(pn.number_type(n))),
         "region": pn.region_code_for_number(n) or None}
    if not d["valid"]:
        d["why"] = "isValidNumber() == false -> invalidFormat error"
        return False, "not a valid number for that country", d
    t = pn.number_type(n)
    if t == T.MOBILE:
        d["why"] = "MOBILE -> accepted"
        return True, "MOBILE", d
    if t == T.FIXED_LINE_OR_MOBILE:
        reg = pn.region_code_for_number(n) or ""
        ok = reg in ALLOWED_FL_OR_MOBILE
        d["why"] = f"FIXED_LINE_OR_MOBILE, region {reg} {'in' if ok else 'NOT in'} allowlist"
        return ok, "FIXED_LINE_OR_MOBILE", d
    d["why"] = f"type {d['type']} is neither MOBILE nor allowed FIXED_LINE_OR_MOBILE -> rejected"
    return False, "wrong number type", d


if __name__ == "__main__":
    ap = argparse.ArgumentParser(description="Replicate sca.mangopay.com phone validation")
    ap.add_argument("number", help="number as typed in the national field")
    ap.add_argument("-c", "--country", default="IN", help="country ISO selected in dropdown (default IN)")
    a = ap.parse_args()
    ok, reason, d = frontend_check(a.number, a.country)
    print(f"input      : {a.number!r}  country={a.country.upper()}")
    print(f"ACCEPTED   : {ok}")
    print(f"reason     : {reason}")
    for k, v in d.items():
        print(f"  {k}: {v}")
