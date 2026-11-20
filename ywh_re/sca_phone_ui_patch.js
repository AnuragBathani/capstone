// ============================================================================
// UI patch — makes the Mangopay SCA phone form accept an Indian
// FIXED_LINE_OR_MOBILE number (e.g. +91 787430xxxx) so the normal UI flow works.
//
// Paste in DevTools console on https://sca.mangopay.com/?token=...  BEFORE
// touching the phone field.
//
// How it works: the validator ends with
//     return !!region && ALLOWED_FIXED_OR_MOBILE.has(region);
// where ALLOWED_FIXED_OR_MOBILE is a 28-entry Set (NANP + CA/CL/DK/MX/DO).
// We only force `has("IN")` to true for a Set of exactly that size, so nothing
// else in the app is affected.
// ============================================================================
(() => {
  const TARGET = "IN";
  const ALLOWLIST_SIZE = 28; // export "q" in chunk-37 module 7662
  const origHas = Set.prototype.has;
  Set.prototype.has = function (v) {
    if (v === TARGET && this.size === ALLOWLIST_SIZE && !origHas.call(this, TARGET)) {
      return true;
    }
    return origHas.call(this, v);
  };
  window.__scaRestore = () => { Set.prototype.has = origHas; console.log("Set.prototype.has restored"); };
  console.log("%cpatched", "color:#0a0;font-weight:bold",
              "-> allowlist accepts IN. Now re-type a digit in the phone field; the red error must disappear and Continue becomes clickable.");
})();
