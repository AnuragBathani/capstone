
!function(){try{var e="undefined"!=typeof window?window:"undefined"!=typeof global?global:"undefined"!=typeof globalThis?globalThis:"undefined"!=typeof self?self:{},n=(new e.Error).stack;n&&(e._sentryDebugIds=e._sentryDebugIds||{},e._sentryDebugIds[n]="62bbbb3b-4129-5b85-a4a8-8a9cf3f5536f")}catch(e){}}();
import{st as St}from"./chunk-2ECcjZX-.js";import{br as h,wt as N}from"./chunk-BmFrIUMU.js";var l=(()=>{class t{constructor(){this.apiService=h(St),this.endPoint=`/asm/vulnpedia`}getVulnerabilities(i,e){return this.apiService.post(`${this.endPoint}`,i,{params:e})}getVulnerability(i){return this.apiService.get(`${this.endPoint}/${i}`)}getVulnerabilitiesIndicators(){return this.apiService.get(`${this.endPoint}/statistics`)}static{this.ɵfac=function(e){return new(e||t)}}static{this.ɵprov=N({token:t,factory:t.ɵfac,providedIn:`root`})}}return t})();export{l as t};

//# debugId=62bbbb3b-4129-5b85-a4a8-8a9cf3f5536f
