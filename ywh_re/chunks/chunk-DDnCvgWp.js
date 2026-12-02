
!function(){try{var e="undefined"!=typeof window?window:"undefined"!=typeof global?global:"undefined"!=typeof globalThis?globalThis:"undefined"!=typeof self?self:{},n=(new e.Error).stack;n&&(e._sentryDebugIds=e._sentryDebugIds||{},e._sentryDebugIds[n]="2a1eb662-b77c-52ac-80de-ed6ddfd5be45")}catch(e){}}();
var d=(r,l,o)=>()=>{let t=r.get(l),e=r.get(o);if(t?.value!=null&&e?.value!=null){let a=t.value,n=e.value;return new Date(a.$y,a.$M,a.$D)>new Date(n.$y,n.$M,n.$D)?(e.setErrors({dateRange:!0}),{dateRange:!0}):((e.hasError(`dateRange`)||t.hasError(`dateRange`))&&(e.setErrors({dateRange:null}),t.setErrors({dateRange:null}),e.updateValueAndValidity(),t.updateValueAndValidity()),null)}return null};export{d as t};

//# debugId=2a1eb662-b77c-52ac-80de-ed6ddfd5be45
