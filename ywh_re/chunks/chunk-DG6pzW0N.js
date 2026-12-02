
!function(){try{var e="undefined"!=typeof window?window:"undefined"!=typeof global?global:"undefined"!=typeof globalThis?globalThis:"undefined"!=typeof self?self:{},n=(new e.Error).stack;n&&(e._sentryDebugIds=e._sentryDebugIds||{},e._sentryDebugIds[n]="a0ae2022-ac73-56e3-8bb7-d0bb29db012f")}catch(e){}}();
import{st as St}from"./chunk-2ECcjZX-.js";import{br as h,wt as N}from"./chunk-BmFrIUMU.js";var l=(()=>{class t{constructor(){this.api=h(St)}getApiUserEmailAliases(){return this.api.get(`/user/email-aliases`)}updateUserEmailAlias(e){return this.api.put(`/user/email-aliases/${e.id}`,{disabled:e.disabled})}static{this.ɵfac=function(s){return new(s||t)}}static{this.ɵprov=N({token:t,factory:t.ɵfac,providedIn:`root`})}}return t})();export{l as t};

//# debugId=a0ae2022-ac73-56e3-8bb7-d0bb29db012f
