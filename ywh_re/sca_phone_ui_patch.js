// ============================================================================
// UI patch — makes the Mangopay SCA phone form accept an Indian
// FIXED_LINE_OR_MOBILE number (e.g. +91 787430xxxx) so the normal UI flow works.
//
// Paste into the DevTools console of the TOP frame of
// https://sca.mangopay.com/?token=...  BEFORE submitting the phone step.
//
// Root cause being patched (chunk-37_tpryhmc54n.js, module 75992):
//     if (type === FIXED_LINE_OR_MOBILE)
//       return !!region && ALLOWED_FIXED_OR_MOBILE.has(region);   // 29-entry Set
// The Set is exactly:
//   AG AI AS BB BM BS CA CL DK DM DO FM GD GU JM KN KY LC MP MS MX PR SX TC TT US VC VG VI
// (29 entries, no "IN") -> every Indian 6/7/8-series mobile is rejected.
// ============================================================================
(() => {
  const ALLOWLIST_SIZE = 29;              // verified against the shipped bundle
  const origHas = Set.prototype.has;

  Set.prototype.has = function (v) {
    if (
      v === "IN" &&
      this.size === ALLOWLIST_SIZE &&
      origHas.call(this, "US") &&
      origHas.call(this, "MP") &&
      !origHas.call(this, "FR") &&
      !origHas.call(this, "IN")
    ) {
      return true;                        // pretend the allowlist contains "IN"
    }
    return origHas.call(this, v);
  };

  window.__scaRestore = () => {
    Set.prototype.has = origHas;
    console.log("Set.prototype.has restored (page reload also resets it)");
  };

  // self-test against a copy of the real allowlist
  const probe = new Set(["AG","AI","AS","BB","BM","BS","CA","CL","DK","DM","DO","FM","GD","GU",
                         "JM","KN","KY","LC","MP","MS","MX","PR","SX","TC","TT","US","VC","VG","VI"]);
  console.log(probe.has("IN")
    ? "✅ patch active (allowlist now reports IN)"
    : "❌ patch NOT active — wrong console context?");
  console.log("next: click the phone field, delete one digit and retype it to force a re-render");
})();
