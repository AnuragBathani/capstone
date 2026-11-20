
!function(){try{var e="undefined"!=typeof window?window:"undefined"!=typeof global?global:"undefined"!=typeof globalThis?globalThis:"undefined"!=typeof self?self:{},n=(new e.Error).stack;n&&(e._sentryDebugIds=e._sentryDebugIds||{},e._sentryDebugIds[n]="64904d69-b31b-5cd8-916e-22454aec36b8")}catch(e){}}();
import{st as St}from"./chunk-2ECcjZX-.js";import{br as h,wt as N,yt as Ln}from"./chunk-BmFrIUMU.js";var u=(()=>{class r{constructor(){this.api=h(St)}getAuthorizeUrl(e,t){return this.api.get(`/slack/${e}/${t}/url`)}validateWorkspace(e,t){let s=new Ln().set(`token`,e).set(`code`,t);return this.api.get(`/slack/validation`,{params:s})}cancelWorkspace(e){let t=new Ln().set(`token`,e);return this.api.get(`/slack/cancel`,{params:t})}static{this.ɵfac=function(t){return new(t||r)}}static{this.ɵprov=N({token:r,factory:r.ɵfac,providedIn:`root`})}}return r})();export{u as t};

//# debugId=64904d69-b31b-5cd8-916e-22454aec36b8
