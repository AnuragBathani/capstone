#!/usr/bin/env python3
"""Reproduce Mangopay SCA front-end phone validation (sca.mangopay.com) for IN numbers.

Verdict = exactly what the browser does BEFORE any request is sent:
  parse(national, countryISO) -> isValidNumber -> getNumberType
  MOBILE                              -> accept
  FIXED_LINE_OR_MOBILE + region in ALLOWLIST -> accept
  anything else                       -> "invalid format" error shown under the field
"""
import sys, argparse
from mg_phone_meta import frontend_accepts, number_type, valid, national

def explain(num, iso="IN"):
    nat = national(num)
    if iso.upper() != "IN":
        return (False, f"country dropdown is {iso.upper()}, not IN -> number parsed against the wrong country metadata")
    if not valid(nat):
        return (False, f"isValidNumber()=false (national={nat}, len={len(nat)}, type={number_type(nat)})")
    t = number_type(nat)
    if t == "MOBILE":
        return (True, "getNumberType()=MOBILE -> accepted")
    if t == "FIXED_LINE_OR_MOBILE":
        return (False, "getNumberType()=FIXED_LINE_OR_MOBILE and IN is NOT in the tolerant-region allowlist -> rejected")
    return (False, f"getNumberType()={t} -> rejected (only MOBILE passes for IN)")

if __name__ == "__main__":
    ap = argparse.ArgumentParser()
    ap.add_argument("numbers", nargs="+")
    ap.add_argument("-c", "--country", default="IN")
    a = ap.parse_args()
    for n in a.numbers:
        ok, why = explain(n, a.country)
        print(f"{n:<18} {'ACCEPTED' if ok else 'REJECTED':<9} {why}")
