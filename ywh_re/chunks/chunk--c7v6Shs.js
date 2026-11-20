
!function(){try{var e="undefined"!=typeof window?window:"undefined"!=typeof global?global:"undefined"!=typeof globalThis?globalThis:"undefined"!=typeof self?self:{},n=(new e.Error).stack;n&&(e._sentryDebugIds=e._sentryDebugIds||{},e._sentryDebugIds[n]="3b33c939-b0c3-5e2d-9ae7-dbe51eed7dfa")}catch(e){}}();
import{Fi as wt}from"./chunk-BmFrIUMU.js";var m=(()=>{class r{transform(t,o=!1){if(!t||t<=0)return`Soon`;let a=t/3600;if(a<1)return`Soon`;if(a<24){let i=Math.floor(a),u=t-i*3600,e=Math.floor(u/60),n=``;return o?(n+=`in ${i}h`,e>0&&(n+=` ${e}min`)):(n+=`in ${i} ${i===1?`hour`:`hours`}`,e>0&&(n+=` ${e} ${e===1?`minute`:`minutes`}`)),n}else{let i=Math.floor(a/24);return o?`in ${i}d`:`in ${i} ${i===1?`day`:`days`}`}}static{this.ɵfac=function(o){return new(o||r)}}static{this.ɵpipe=wt({name:`timeRemaining`,type:r,pure:!0})}}return r})();export{m as t};

//# debugId=3b33c939-b0c3-5e2d-9ae7-dbe51eed7dfa
