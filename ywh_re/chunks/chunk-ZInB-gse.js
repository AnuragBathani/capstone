
!function(){try{var e="undefined"!=typeof window?window:"undefined"!=typeof global?global:"undefined"!=typeof globalThis?globalThis:"undefined"!=typeof self?self:{},n=(new e.Error).stack;n&&(e._sentryDebugIds=e._sentryDebugIds||{},e._sentryDebugIds[n]="ec98b0c0-762b-56e8-b715-a9f7fe64ddfb")}catch(e){}}();
import{Fi as wt,pn as Wk}from"./chunk-BmFrIUMU.js";var m=`yyyy-dd-MM`;var u=`yyyy-dd-MM hh:mm a`;var s=`EEE, d LLL yyyy`;var a=`h:mm:ss a zzzz`;var c=s+` `+a;var f=(()=>{class t extends Wk{constructor(){super(`en-US`)}transform(r,e){switch(e){case`date`:return super.transform(r,s);case`time`:return super.transform(r,a);case`datetime`:return super.transform(r,c);case`short-date`:return super.transform(r,m);case`long-date`:return super.transform(r,u);default:return super.transform(r,s)}}static{this.ɵfac=function(e){return new(e||t)}}static{this.ɵpipe=wt({name:`formatDate`,type:t,pure:!0})}}return t})();export{f as t};

//# debugId=ec98b0c0-762b-56e8-b715-a9f7fe64ddfb
