
!function(){try{var e="undefined"!=typeof window?window:"undefined"!=typeof global?global:"undefined"!=typeof globalThis?globalThis:"undefined"!=typeof self?self:{},n=(new e.Error).stack;n&&(e._sentryDebugIds=e._sentryDebugIds||{},e._sentryDebugIds[n]="333c860d-f471-5d3f-a19c-e82082b5902d")}catch(e){}}();
import{t as _}from"./chunk-DtpY0Kya.js";import{g as o,h as d,m as c}from"./main-XU6GGU6W.js";import{i as Mt,n as En,r as Mn}from"./chunk-B9cHnsrB.js";import{o as Nt$1}from"./chunk-BH7_3r8g.js";import{t as s}from"./chunk-DFu_eC8v.js";import{E as f,c as F$1,w as _e$1}from"./chunk-BbPK5DHK.js";import{a as K,p as hs,u as dt,v as qe}from"./chunk-D70NooL-.js";import{n as m}from"./chunk-CQIU139y.js";import{ct as Tm}from"./chunk-2ECcjZX-.js";import{a as Mt$1,f as Z,g as ve,h as pt,l as Se,r as Et,t as At}from"./chunk-Ba2iBtNy.js";import{a as R,d as ie,f as q,i as G,o as U,t as $}from"./chunk-CrjrVLyN.js";import{_ as U$1}from"./chunk-CCR_UOXY.js";import{$n as dY,$t as Th,Ai as vs,At as On,Bn as ae,C as E,Cn as Y,Cr as hj,Dn as Yy,E as EM,Ei as ux,Et as Nw,Ii as ww,K as Hc,Kt as Sh,L as G0,Lr as le,Mi as vw,Mn as _$1,Mt as Pe,O as Eh,Oi as vh,On as Z$1,Or as iv,Pi as wa,Pr as ke,Pt as QN,Qt as Te,Rn as _h,Rr as ln$1,S as Dw,St as M0,Ti as un$1,Tt as N0,Ui as yh,Un as ar,Ut as S0,W as H0,Wr as mu,Yn as bx,Yr as ne,Z as Hw,Zn as ct,_n as XI,a as An,b as Ds,br as h,c as Bw,ct as JT,gt as L0,h as DM,hi as re,hn as Wy,j as Ex,ji as vu,kt as OE,mr as fw,nr as dw,o as Ax,oi as pt$1,qi as z0,r as $w,ra as w,ri as pj,rn as Uw,rt as It,s as Ba$1,sr as ew,ta as u,tr as dh,u as C0,wt as N,x as Du,xi as sv,yr as gu}from"./chunk-BmFrIUMU.js";var Ia=u((It,Vt)=>{(function(i,o){typeof It==`object`&&typeof Vt<`u`?Vt.exports=o():typeof define==`function`&&define.amd?define(o):(i=typeof globalThis<`u`?globalThis:i||self).dayjs_plugin_customParseFormat=o()})(It,(function(){"use strict";var i={LTS:`h:mm:ss A`,LT:`h:mm A`,L:`MM/DD/YYYY`,LL:`MMMM D, YYYY`,LLL:`MMMM D, YYYY h:mm A`,LLLL:`dddd, MMMM D, YYYY h:mm A`},o=/(\[[^[]*\])|([-_:/.,()\s]+)|(A|a|Q|YYYY|YY?|ww?|MM?M?M?|Do|DD?|hh?|HH?|mm?|ss?|S{1,3}|z|ZZ?)/g,e=/\d/,t=/\d\d/,a=/\d\d?/,n=/\d*[^-_:/,()\s\d]+/,r={},m=function(p){return(p=+p)+(p>68?1900:2e3)},d=function(p){return function(_){this[p]=+_}},l=[/[+-]\d\d:?(\d\d)?|Z/,function(p){(this.zone||(this.zone={})).offset=(function(_){if(!_||_===`Z`)return 0;var b=_.match(/([+-]|\d\d)/g),g=60*b[1]+(+b[2]||0);return g===0?0:b[0]===`+`?-g:g})(p)}],s=function(p){var _=r[p];return _&&(_.indexOf?_:_.s.concat(_.f))},h=function(p,_){var b,g=r.meridiem;if(g){for(var A=1;A<=24;A+=1)if(p.indexOf(g(A,0,_))>-1){b=A>12;break}}else b=p===(_?`pm`:`PM`);return b},D={A:[n,function(p){this.afternoon=h(p,!1)}],a:[n,function(p){this.afternoon=h(p,!0)}],Q:[e,function(p){this.month=3*(p-1)+1}],S:[e,function(p){this.milliseconds=100*+p}],SS:[t,function(p){this.milliseconds=10*+p}],SSS:[/\d{3}/,function(p){this.milliseconds=+p}],s:[a,d(`seconds`)],ss:[a,d(`seconds`)],m:[a,d(`minutes`)],mm:[a,d(`minutes`)],H:[a,d(`hours`)],h:[a,d(`hours`)],HH:[a,d(`hours`)],hh:[a,d(`hours`)],D:[a,d(`day`)],DD:[t,d(`day`)],Do:[n,function(p){var _=r.ordinal,b=p.match(/\d+/);if(this.day=b[0],_)for(var g=1;g<=31;g+=1)_(g).replace(/\[|\]/g,``)===p&&(this.day=g)}],w:[a,d(`week`)],ww:[t,d(`week`)],M:[a,d(`month`)],MM:[t,d(`month`)],MMM:[n,function(p){var _=s(`months`),b=(s(`monthsShort`)||_.map((function(g){return g.slice(0,3)}))).indexOf(p)+1;if(b<1)throw new Error;this.month=b%12||b}],MMMM:[n,function(p){var _=s(`months`).indexOf(p)+1;if(_<1)throw new Error;this.month=_%12||_}],Y:[/[+-]?\d+/,d(`year`)],YY:[t,function(p){this.year=m(p)}],YYYY:[/\d{4}/,d(`year`)],Z:l,ZZ:l};function c(p){var _=p,b=r&&r.formats;for(var g=(p=_.replace(/(\[[^\]]+])|(LTS?|l{1,4}|L{1,4})/g,(function(te,U,z){var P=z&&z.toUpperCase();return U||b[z]||i[z]||b[P].replace(/(\[[^\]]+])|(MMMM|MM|DD|dddd)/g,(function(q,Q,ae){return Q||ae.slice(1)}))}))).match(o),A=g.length,M=0;M<A;M+=1){var B=g[M],Y=D[B],L=Y&&Y[0],x=Y&&Y[1];g[M]=x?{regex:L,parser:x}:B.replace(/^\[|\]$/g,``)}return function(te){for(var U={},z=0,P=0;z<A;z+=1){var q=g[z];if(typeof q==`string`)P+=q.length;else{var Q=q.regex,ae=q.parser,Ee=te.slice(P),de=Q.exec(Ee)[0];ae.call(U,de),te=te.replace(de,``)}}return(function(ne){var Te=ne.afternoon;if(Te!==void 0){var R=ne.hours;Te?R<12&&(ne.hours+=12):R===12&&(ne.hours=0),delete ne.afternoon}})(U),U}}return function(p,_,b){b.p.customParseFormat=!0,p&&p.parseTwoDigitYear&&(m=p.parseTwoDigitYear);var g=_.prototype,A=g.parse;g.parse=function(M){var B=M.date,Y=M.utc,L=M.args;this.$u=Y;var x=L[1];if(typeof x==`string`){var te=L[2]===!0,U=L[3]===!0,z=te||U,P=L[2];U&&(P=L[2]),r=this.$locale(),!te&&P&&(r=b.Ls[P]),this.$d=(function(Ee,de,ne,Te){try{if([`x`,`X`].indexOf(de)>-1)return/* @__PURE__ */ new Date((de===`X`?1e3:1)*Ee);var R=c(de)(Ee),it=R.year,Ne=R.month,Ja=R.day,Za=R.hours,Xa=R.minutes,en=R.seconds,tn=R.milliseconds,Ut=R.zone,qt=R.week,ot=/* @__PURE__ */ new Date,st=Ja||(it||Ne?1:ot.getDate()),dt=it||ot.getFullYear(),Fe=0;it&&!Ne||(Fe=Ne>0?Ne-1:ot.getMonth());var Re,lt=Za||0,ct=Xa||0,pt=en||0,ut=tn||0;return Ut?new Date(Date.UTC(dt,Fe,st,lt,ct,pt,ut+60*Ut.offset*1e3)):ne?new Date(Date.UTC(dt,Fe,st,lt,ct,pt,ut)):(Re=new Date(dt,Fe,st,lt,ct,pt,ut),qt&&(Re=Te(Re).week(qt).toDate()),Re)}catch{return/* @__PURE__ */ new Date(``)}})(B,x,Y,b),this.init(),P&&P!==!0&&(this.$L=this.locale(P).$L),z&&B!=this.format(x)&&(this.$d=/* @__PURE__ */ new Date(``)),r={}}else if(x instanceof Array)for(var q=x.length,Q=1;Q<=q;Q+=1){L[1]=x[Q-1];var ae=b.apply(this,L);if(ae.isValid()){this.$d=ae.$d,this.$L=ae.$L,this.init();break}Q===q&&(this.$d=/* @__PURE__ */ new Date(``))}else A.call(this,M)}}}))});var Va=u((Et,Tt)=>{(function(i,o){typeof Et==`object`&&typeof Tt<`u`?Tt.exports=o():typeof define==`function`&&define.amd?define(o):(i=typeof globalThis<`u`?globalThis:i||self).dayjs_plugin_utc=o()})(Et,(function(){"use strict";var i=`minute`,o=/[+-]\d\d(?::?\d\d)?/g,e=/([+-]|\d\d)/g;return function(t,a,n){var r=a.prototype;n.utc=function(c){return new a({date:c,utc:!0,args:arguments})},r.utc=function(c){var p=n(this.toDate(),{locale:this.$L,utc:!0});return c?p.add(this.utcOffset(),i):p},r.local=function(){return n(this.toDate(),{locale:this.$L,utc:!1})};var m=r.parse;r.parse=function(c){c.utc&&(this.$u=!0),this.$utils().u(c.$offset)||(this.$offset=c.$offset),m.call(this,c)};var d=r.init;r.init=function(){if(this.$u){var c=this.$d;this.$y=c.getUTCFullYear(),this.$M=c.getUTCMonth(),this.$D=c.getUTCDate(),this.$W=c.getUTCDay(),this.$H=c.getUTCHours(),this.$m=c.getUTCMinutes(),this.$s=c.getUTCSeconds(),this.$ms=c.getUTCMilliseconds()}else d.call(this)};var l=r.utcOffset;r.utcOffset=function(c,p){var _=this.$utils().u;if(_(c))return this.$u?0:_(this.$offset)?l.call(this):this.$offset;if(typeof c==`string`&&(c=(function(M){M===void 0&&(M=``);var B=M.match(o);if(!B)return null;var Y=(``+B[0]).match(e)||[`-`,0,0],L=Y[0],x=60*+Y[1]+ +Y[2];return x===0?0:L===`+`?x:-x})(c),c===null))return this;var b=Math.abs(c)<=16?60*c:c;if(b===0)return this.utc(p);var g=this.clone();if(p)return g.$offset=b,g.$u=!1,g;var A=this.$u?this.toDate().getTimezoneOffset():-1*this.utcOffset();return(g=this.local().add(b+A,i)).$offset=b,g.$x.$localOffset=A,g};var s=r.format;r.format=function(c){var p=c||(this.$u?`YYYY-MM-DDTHH:mm:ss[Z]`:``);return s.call(this,p)},r.valueOf=function(){var c=this.$utils().u(this.$offset)?0:this.$offset+(this.$x.$localOffset||this.$d.getTimezoneOffset());return this.$d.valueOf()-6e4*c},r.isUTC=function(){return!!this.$u},r.toISOString=function(){return this.toDate().toISOString()},r.toString=function(){return this.toDate().toUTCString()};var h=r.toDate;r.toDate=function(c){return c===`s`&&this.$offset?n(this.format(`YYYY-MM-DD HH:mm:ss:SSS`)).toDate():h.call(this)};var D=r.diff;r.diff=function(c,p,_){if(c&&this.$u===c.$u)return D.call(this,c,p,_);var b=this.local(),g=n(c).local();return D.call(b,g,p,_)}}}))});var $a=u(($t,jt)=>{(function(i,o){typeof $t==`object`&&typeof jt<`u`?jt.exports=o():typeof define==`function`&&define.amd?define(o):(i=typeof globalThis<`u`?globalThis:i||self).dayjs_plugin_localeData=o()})($t,(function(){"use strict";return function(i,o,e){var t=o.prototype,a=function(l){return l&&(l.indexOf?l:l.s)},n=function(l,s,h,D,c){var p=l.name?l:l.$locale(),_=a(p[s]),b=a(p[h]),g=_||b.map((function(M){return M.slice(0,D)}));if(!c)return g;var A=p.weekStart;return g.map((function(M,B){return g[(B+(A||0))%7]}))},r=function(){return e.Ls[e.locale()]},m=function(l,s){return l.formats[s]||(function(h){return h.replace(/(\[[^\]]+])|(MMMM|MM|DD|dddd)/g,(function(D,c,p){return c||p.slice(1)}))})(l.formats[s.toUpperCase()])},d=function(){var l=this;return{months:function(s){return s?s.format(`MMMM`):n(l,`months`)},monthsShort:function(s){return s?s.format(`MMM`):n(l,`monthsShort`,`months`,3)},firstDayOfWeek:function(){return l.$locale().weekStart||0},weekdays:function(s){return s?s.format(`dddd`):n(l,`weekdays`)},weekdaysMin:function(s){return s?s.format(`dd`):n(l,`weekdaysMin`,`weekdays`,2)},weekdaysShort:function(s){return s?s.format(`ddd`):n(l,`weekdaysShort`,`weekdays`,3)},longDateFormat:function(s){return m(l.$locale(),s)},meridiem:this.$locale().meridiem,ordinal:this.$locale().ordinal}};t.localeData=function(){return d.bind(this)()},e.localeData=function(){var l=r();return{firstDayOfWeek:function(){return l.weekStart||0},weekdays:function(){return e.weekdays()},weekdaysShort:function(){return e.weekdaysShort()},weekdaysMin:function(){return e.weekdaysMin()},months:function(){return e.months()},monthsShort:function(){return e.monthsShort()},longDateFormat:function(s){return m(l,s)},meridiem:l.meridiem,ordinal:l.ordinal}},e.months=function(){return n(r(),`months`)},e.monthsShort=function(){return n(r(),`monthsShort`,`months`,3)},e.weekdays=function(l){return n(r(),`weekdays`,null,null,l)},e.weekdaysShort=function(l){return n(r(),`weekdaysShort`,`weekdays`,3,l)},e.weekdaysMin=function(l){return n(r(),`weekdaysMin`,`weekdays`,2,l)}}}))});var ja=u((Kt,Wt)=>{(function(i,o){typeof Kt==`object`&&typeof Wt<`u`?Wt.exports=o():typeof define==`function`&&define.amd?define(o):(i=typeof globalThis<`u`?globalThis:i||self).dayjs_plugin_localizedFormat=o()})(Kt,(function(){"use strict";var i={LTS:`h:mm:ss A`,LT:`h:mm A`,L:`MM/DD/YYYY`,LL:`MMMM D, YYYY`,LLL:`MMMM D, YYYY h:mm A`,LLLL:`dddd, MMMM D, YYYY h:mm A`};return function(o,e,t){var a=e.prototype,n=a.format;t.en.formats=i,a.format=function(r){r===void 0&&(r=`YYYY-MM-DDTHH:mm:ssZ`);var m=this.$locale().formats,d=(function(l,s){return l.replace(/(\[[^\]]+])|(LTS?|l{1,4}|L{1,4})/g,(function(h,D,c){var p=c&&c.toUpperCase();return D||s[c]||i[c]||s[p].replace(/(\[[^\]]+])|(MMMM|MM|DD|dddd)/g,(function(_,b,g){return b||g.slice(1)}))}))})(r,m===void 0?{}:m);return n.call(this,d)}}}))});var rt=(()=>{class i{changes=new ne;calendarLabel=`Calendar`;openCalendarLabel=`Open calendar`;closeCalendarLabel=`Close calendar`;prevMonthLabel=`Previous month`;nextMonthLabel=`Next month`;prevYearLabel=`Previous year`;nextYearLabel=`Next year`;prevMultiYearLabel=`Previous 24 years`;nextMultiYearLabel=`Next 24 years`;switchToMonthViewLabel=`Choose date`;switchToMultiYearViewLabel=`Choose month and year`;startDateLabel=`Start date`;endDateLabel=`End date`;comparisonDateLabel=`Comparison range`;formatYearRange(e,t){return`${e} \u2013 ${t}`}formatYearRangeLabel(e,t){return`${e} to ${t}`}static ɵfac=function(t){return new(t||i)};static ɵprov=Y({token:i,factory:i.ɵfac})}return i})();var nn=0;var xe=class{value;displayValue;ariaLabel;enabled;compareValue;rawValue;id=nn++;cssClasses;constructor(o,e,t,a,n,r=o,m){this.value=o,this.displayValue=e,this.ariaLabel=t,this.enabled=a,this.compareValue=r,this.rawValue=m,this.cssClasses=n instanceof Set?Array.from(n):n}};var rn={passive:!1,capture:!0};var Xe={passive:!0,capture:!0};var Ea={passive:!0};var be=(()=>{class i{_elementRef=h(It);_ngZone=h(Te);_platform=h(dY);_intl=h(rt);_eventCleanups;_skipNextFocus=!1;_focusActiveCellAfterViewChecked=!1;label;rows;todayValue;startValue;endValue;labelMinRequiredCells;numCols=7;activeCell=0;ngAfterViewChecked(){this._focusActiveCellAfterViewChecked&&(this._focusActiveCell(),this._focusActiveCellAfterViewChecked=!1)}isRange=!1;cellAspectRatio=1;comparisonStart=null;comparisonEnd=null;previewStart=null;previewEnd=null;startDateAccessibleName=null;endDateAccessibleName=null;selectedValueChange=new Pe;previewChange=new Pe;activeDateChange=new Pe;dragStarted=new Pe;dragEnded=new Pe;_firstRowOffset;_cellPadding;_cellWidth;_startDateLabelId;_endDateLabelId;_comparisonStartDateLabelId;_comparisonEndDateLabelId;_didDragSinceMouseDown=!1;_injector=h(ae);comparisonDateAccessibleName=this._intl.comparisonDateLabel;_trackRow=e=>e;constructor(){let e=h(un$1),t=h(U);this._startDateLabelId=t.getId(`mat-calendar-body-start-`),this._endDateLabelId=t.getId(`mat-calendar-body-end-`),this._comparisonStartDateLabelId=t.getId(`mat-calendar-body-comparison-start-`),this._comparisonEndDateLabelId=t.getId(`mat-calendar-body-comparison-end-`),h(q).load(s),this._ngZone.runOutsideAngular(()=>{let a=this._elementRef.nativeElement,n=[e.listen(a,`touchmove`,this._touchmoveHandler,rn),e.listen(a,`mouseenter`,this._enterHandler,Xe),e.listen(a,`focus`,this._enterHandler,Xe),e.listen(a,`mouseleave`,this._leaveHandler,Xe),e.listen(a,`blur`,this._leaveHandler,Xe),e.listen(a,`mousedown`,this._mousedownHandler,Ea),e.listen(a,`touchstart`,this._mousedownHandler,Ea)];this._platform.isBrowser&&n.push(e.listen(`window`,`mouseup`,this._mouseupHandler),e.listen(`window`,`touchend`,this._touchendHandler)),this._eventCleanups=n})}_cellClicked(e,t){this._didDragSinceMouseDown||e.enabled&&this.selectedValueChange.emit({value:e.value,event:t})}_emitActiveDateChange(e,t){e.enabled&&this.activeDateChange.emit({value:e.value,event:t})}_isSelected(e){return this.startValue===e||this.endValue===e}ngOnChanges(e){let t=e.numCols,{rows:a,numCols:n}=this;(e.rows||t)&&(this._firstRowOffset=a&&a.length&&a[0].length?n-a[0].length:0),(e.cellAspectRatio||t||!this._cellPadding)&&(this._cellPadding=`${50*this.cellAspectRatio/n}%`),(t||!this._cellWidth)&&(this._cellWidth=`${100/n}%`)}ngOnDestroy(){this._eventCleanups.forEach(e=>e())}_isActiveCell(e,t){let a=e*this.numCols+t;return e&&(a-=this._firstRowOffset),a==this.activeCell}_focusActiveCell(e=!0){vs(()=>{setTimeout(()=>{let t=this._elementRef.nativeElement.querySelector(`.mat-calendar-body-active`);t&&(e||(this._skipNextFocus=!0),t.focus())})},{injector:this._injector})}_scheduleFocusActiveCellAfterViewChecked(){this._focusActiveCellAfterViewChecked=!0}_isRangeStart(e){return Rt(e,this.startValue,this.endValue)}_isRangeEnd(e){return Ot(e,this.startValue,this.endValue)}_isInRange(e){return Yt(e,this.startValue,this.endValue,this.isRange)}_isComparisonStart(e){return Rt(e,this.comparisonStart,this.comparisonEnd)}_isComparisonBridgeStart(e,t,a){if(!this._isComparisonStart(e)||this._isRangeStart(e)||!this._isInRange(e))return!1;let n=this.rows[t][a-1];if(!n){let r=this.rows[t-1];n=r&&r[r.length-1]}return n&&!this._isRangeEnd(n.compareValue)}_isComparisonBridgeEnd(e,t,a){if(!this._isComparisonEnd(e)||this._isRangeEnd(e)||!this._isInRange(e))return!1;let n=this.rows[t][a+1];if(!n){let r=this.rows[t+1];n=r&&r[0]}return n&&!this._isRangeStart(n.compareValue)}_isComparisonEnd(e){return Ot(e,this.comparisonStart,this.comparisonEnd)}_isInComparisonRange(e){return Yt(e,this.comparisonStart,this.comparisonEnd,this.isRange)}_isComparisonIdentical(e){return this.comparisonStart===this.comparisonEnd&&e===this.comparisonStart}_isPreviewStart(e){return Rt(e,this.previewStart,this.previewEnd)}_isPreviewEnd(e){return Ot(e,this.previewStart,this.previewEnd)}_isInPreview(e){return Yt(e,this.previewStart,this.previewEnd,this.isRange)}_getDescribedby(e){if(!this.isRange)return null;if(this.startValue===e&&this.endValue===e)return`${this._startDateLabelId} ${this._endDateLabelId}`;if(this.startValue===e)return this._startDateLabelId;if(this.endValue===e)return this._endDateLabelId;if(this.comparisonStart!==null&&this.comparisonEnd!==null){if(e===this.comparisonStart&&e===this.comparisonEnd)return`${this._comparisonStartDateLabelId} ${this._comparisonEndDateLabelId}`;if(e===this.comparisonStart)return this._comparisonStartDateLabelId;if(e===this.comparisonEnd)return this._comparisonEndDateLabelId}return null}_enterHandler=e=>{if(this._skipNextFocus&&e.type===`focus`){this._skipNextFocus=!1;return}if(e.target&&this.isRange){let t=this._getCellFromElement(e.target);t&&this._ngZone.run(()=>this.previewChange.emit({value:t.enabled?t:null,event:e}))}};_touchmoveHandler=e=>{if(!this.isRange)return;let t=Ta(e),a=t?this._getCellFromElement(t):null;t!==e.target&&(this._didDragSinceMouseDown=!0),Ft(e.target)&&e.preventDefault(),this._ngZone.run(()=>this.previewChange.emit({value:a?.enabled?a:null,event:e}))};_leaveHandler=e=>{this.previewEnd!==null&&this.isRange&&(e.type!==`blur`&&(this._didDragSinceMouseDown=!0),e.target&&this._getCellFromElement(e.target)&&!(e.relatedTarget&&this._getCellFromElement(e.relatedTarget))&&this._ngZone.run(()=>this.previewChange.emit({value:null,event:e})))};_mousedownHandler=e=>{if(!this.isRange)return;this._didDragSinceMouseDown=!1;let t=e.target&&this._getCellFromElement(e.target);!t||!this._isInRange(t.compareValue)||this._ngZone.run(()=>{this.dragStarted.emit({value:t.rawValue,event:e})})};_mouseupHandler=e=>{if(!this.isRange)return;let t=Ft(e.target);if(!t){this._ngZone.run(()=>{this.dragEnded.emit({value:null,event:e})});return}t.closest(`.mat-calendar-body`)===this._elementRef.nativeElement&&this._ngZone.run(()=>{let a=this._getCellFromElement(t);this.dragEnded.emit({value:a?.rawValue??null,event:e})})};_touchendHandler=e=>{let t=Ta(e);t&&this._mouseupHandler({target:t})};_getCellFromElement(e){let t=Ft(e);if(t){let a=t.getAttribute(`data-mat-row`),n=t.getAttribute(`data-mat-col`);if(a&&n)return this.rows[parseInt(a)]?.[parseInt(n)]||null}return null}static ɵfac=function(t){return new(t||i)};static ɵcmp=(function(){function e(d,l){return this._trackRow(l)}let t=(d,l)=>l.id;function a(d,l){if(d&1&&(vh(0,`tr`,0)(1,`td`,3),Ex(2),Eh()()),d&2){let s=H0();QN(),Du(`padding-top`,s._cellPadding)(`padding-bottom`,s._cellPadding),gu(`colspan`,s.numCols),QN(),_h(` `,s.label,` `)}}function n(d,l){if(d&1&&(vh(0,`td`,3),Ex(1),Eh()),d&2){let s=H0(2);Du(`padding-top`,s._cellPadding)(`padding-bottom`,s._cellPadding),gu(`colspan`,s._firstRowOffset),QN(),_h(` `,s._firstRowOffset>=s.labelMinRequiredCells?s.label:``,` `)}}function r(d,l){if(d&1){let s=L0();vh(0,`td`,6)(1,`button`,7),Dw(`click`,function(D){let c=Wy(s).$implicit,p=H0(2);return Yy(p._cellClicked(c,D))})(`focus`,function(D){let c=Wy(s).$implicit,p=H0(2);return Yy(p._emitActiveDateChange(c,D))}),vh(2,`span`,8),Ex(3),Eh(),fw(4,`span`,9),Eh()()}if(d&2){let s=l.$implicit,h=l.$index,D=H0().$index,c=H0();Du(`width`,c._cellWidth)(`padding-top`,c._cellPadding)(`padding-bottom`,c._cellPadding),gu(`data-mat-row`,D)(`data-mat-col`,h),QN(),ux(s.cssClasses),Nw(`mat-calendar-body-disabled`,!s.enabled)(`mat-calendar-body-active`,c._isActiveCell(D,h))(`mat-calendar-body-range-start`,c._isRangeStart(s.compareValue))(`mat-calendar-body-range-end`,c._isRangeEnd(s.compareValue))(`mat-calendar-body-in-range`,c._isInRange(s.compareValue))(`mat-calendar-body-comparison-bridge-start`,c._isComparisonBridgeStart(s.compareValue,D,h))(`mat-calendar-body-comparison-bridge-end`,c._isComparisonBridgeEnd(s.compareValue,D,h))(`mat-calendar-body-comparison-start`,c._isComparisonStart(s.compareValue))(`mat-calendar-body-comparison-end`,c._isComparisonEnd(s.compareValue))(`mat-calendar-body-in-comparison-range`,c._isInComparisonRange(s.compareValue))(`mat-calendar-body-preview-start`,c._isPreviewStart(s.compareValue))(`mat-calendar-body-preview-end`,c._isPreviewEnd(s.compareValue))(`mat-calendar-body-in-preview`,c._isInPreview(s.compareValue)),vw(`tabIndex`,c._isActiveCell(D,h)?0:-1),gu(`aria-label`,s.ariaLabel)(`aria-disabled`,!s.enabled||null)(`aria-pressed`,c._isSelected(s.compareValue))(`aria-current`,c.todayValue===s.compareValue?`date`:null)(`aria-describedby`,c._getDescribedby(s.compareValue)),QN(),Nw(`mat-calendar-body-selected`,c._isSelected(s.compareValue))(`mat-calendar-body-comparison-identical`,c._isComparisonIdentical(s.compareValue))(`mat-calendar-body-today`,c.todayValue===s.compareValue),QN(),_h(` `,s.displayValue,` `)}}function m(d,l){if(d&1&&(vh(0,`tr`,1),C0(1,n,2,6,`td`,4),M0(2,r,5,49,`td`,5,t),Eh()),d&2){let s=l.$implicit,h=l.$index,D=H0();QN(),S0(h===0&&D._firstRowOffset?1:-1),QN(),N0(s)}}return dh({type:i,selectors:[[``,`mat-calendar-body`,``]],hostAttrs:[1,`mat-calendar-body`],inputs:{label:`label`,rows:`rows`,todayValue:`todayValue`,startValue:`startValue`,endValue:`endValue`,labelMinRequiredCells:`labelMinRequiredCells`,numCols:`numCols`,activeCell:`activeCell`,isRange:`isRange`,cellAspectRatio:`cellAspectRatio`,comparisonStart:`comparisonStart`,comparisonEnd:`comparisonEnd`,previewStart:`previewStart`,previewEnd:`previewEnd`,startDateAccessibleName:`startDateAccessibleName`,endDateAccessibleName:`endDateAccessibleName`},outputs:{selectedValueChange:`selectedValueChange`,previewChange:`previewChange`,activeDateChange:`activeDateChange`,dragStarted:`dragStarted`,dragEnded:`dragEnded`},exportAs:[`matCalendarBody`],features:[ln$1],decls:11,vars:11,consts:[[`aria-hidden`,`true`],[`role`,`row`],[1,`mat-calendar-body-hidden-label`,3,`id`],[1,`mat-calendar-body-label`],[1,`mat-calendar-body-label`,3,`paddingTop`,`paddingBottom`],[`role`,`gridcell`,1,`mat-calendar-body-cell-container`,3,`width`,`paddingTop`,`paddingBottom`],[`role`,`gridcell`,1,`mat-calendar-body-cell-container`],[`type`,`button`,1,`mat-calendar-body-cell`,3,`click`,`focus`,`tabindex`],[1,`mat-calendar-body-cell-content`,`mat-focus-indicator`],[`aria-hidden`,`true`,1,`mat-calendar-body-cell-preview`]],template:function(l,s){l&1&&(C0(0,a,3,6,`tr`,0),M0(1,m,4,1,`tr`,1,e,!0),vh(3,`span`,2),Ex(4),Eh(),vh(5,`span`,2),Ex(6),Eh(),vh(7,`span`,2),Ex(8),Eh(),vh(9,`span`,2),Ex(10),Eh()),l&2&&(S0(s._firstRowOffset<s.labelMinRequiredCells?0:-1),QN(),N0(s.rows),QN(2),vw(`id`,s._startDateLabelId),QN(),_h(` `,s.startDateAccessibleName,`
`),QN(),vw(`id`,s._endDateLabelId),QN(),_h(` `,s.endDateAccessibleName,`
`),QN(),vw(`id`,s._comparisonStartDateLabelId),QN(),Bw(` `,s.comparisonDateAccessibleName,` `,s.startDateAccessibleName,`
`),QN(),vw(`id`,s._comparisonEndDateLabelId),QN(),Bw(` `,s.comparisonDateAccessibleName,` `,s.endDateAccessibleName,`
`))},styles:[`.mat-calendar-body {
  min-width: 224px;
}

.mat-calendar-body-today:not(.mat-calendar-body-selected):not(.mat-calendar-body-comparison-identical) {
  border-color: var(--%NS%mat-datepicker-calendar-date-today-outline-color, var(--%NS%mat-sys-primary));
}

.mat-calendar-body-label {
  height: 0;
  line-height: 0;
  text-align: start;
  padding-left: 4.7142857143%;
  padding-right: 4.7142857143%;
  font-size: var(--%NS%mat-datepicker-calendar-body-label-text-size, var(--%NS%mat-sys-title-small-size));
  font-weight: var(--%NS%mat-datepicker-calendar-body-label-text-weight, var(--%NS%mat-sys-title-small-weight));
  color: var(--%NS%mat-datepicker-calendar-body-label-text-color, var(--%NS%mat-sys-on-surface));
}

.mat-calendar-body-hidden-label {
  display: none;
}

.mat-calendar-body-cell-container {
  position: relative;
  height: 0;
  line-height: 0;
}

.mat-calendar-body-cell {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: none;
  text-align: center;
  outline: none;
  margin: 0;
  font-family: var(--%NS%mat-datepicker-calendar-text-font, var(--%NS%mat-sys-body-medium-font));
  font-size: var(--%NS%mat-datepicker-calendar-text-size, var(--%NS%mat-sys-body-medium-size));
  -webkit-user-select: none;
  user-select: none;
  cursor: pointer;
  outline: none;
  border: none;
  -webkit-tap-highlight-color: transparent;
}
.mat-calendar-body-cell::-moz-focus-inner {
  border: 0;
}

.mat-calendar-body-cell::before,
.mat-calendar-body-cell::after,
.mat-calendar-body-cell-preview {
  content: "";
  position: absolute;
  top: 5%;
  left: 0;
  z-index: 0;
  box-sizing: border-box;
  display: block;
  height: 90%;
  width: 100%;
}

.mat-calendar-body-range-start:not(.mat-calendar-body-in-comparison-range)::before,
.mat-calendar-body-range-start::after,
.mat-calendar-body-comparison-start:not(.mat-calendar-body-comparison-bridge-start)::before,
.mat-calendar-body-comparison-start::after,
.mat-calendar-body-preview-start .mat-calendar-body-cell-preview {
  left: 5%;
  width: 95%;
  border-top-left-radius: 999px;
  border-bottom-left-radius: 999px;
}
[dir=rtl] .mat-calendar-body-range-start:not(.mat-calendar-body-in-comparison-range)::before,
[dir=rtl] .mat-calendar-body-range-start::after,
[dir=rtl] .mat-calendar-body-comparison-start:not(.mat-calendar-body-comparison-bridge-start)::before,
[dir=rtl] .mat-calendar-body-comparison-start::after,
[dir=rtl] .mat-calendar-body-preview-start .mat-calendar-body-cell-preview {
  left: 0;
  border-radius: 0;
  border-top-right-radius: 999px;
  border-bottom-right-radius: 999px;
}

.mat-calendar-body-range-end:not(.mat-calendar-body-in-comparison-range)::before,
.mat-calendar-body-range-end::after,
.mat-calendar-body-comparison-end:not(.mat-calendar-body-comparison-bridge-end)::before,
.mat-calendar-body-comparison-end::after,
.mat-calendar-body-preview-end .mat-calendar-body-cell-preview {
  width: 95%;
  border-top-right-radius: 999px;
  border-bottom-right-radius: 999px;
}
[dir=rtl] .mat-calendar-body-range-end:not(.mat-calendar-body-in-comparison-range)::before,
[dir=rtl] .mat-calendar-body-range-end::after,
[dir=rtl] .mat-calendar-body-comparison-end:not(.mat-calendar-body-comparison-bridge-end)::before,
[dir=rtl] .mat-calendar-body-comparison-end::after,
[dir=rtl] .mat-calendar-body-preview-end .mat-calendar-body-cell-preview {
  left: 5%;
  border-radius: 0;
  border-top-left-radius: 999px;
  border-bottom-left-radius: 999px;
}

[dir=rtl] .mat-calendar-body-comparison-bridge-start.mat-calendar-body-range-end::after,
[dir=rtl] .mat-calendar-body-comparison-bridge-end.mat-calendar-body-range-start::after {
  width: 95%;
  border-top-right-radius: 999px;
  border-bottom-right-radius: 999px;
}

.mat-calendar-body-comparison-start.mat-calendar-body-range-end::after, [dir=rtl] .mat-calendar-body-comparison-start.mat-calendar-body-range-end::after,
.mat-calendar-body-comparison-end.mat-calendar-body-range-start::after,
[dir=rtl] .mat-calendar-body-comparison-end.mat-calendar-body-range-start::after {
  width: 90%;
}

.mat-calendar-body-in-preview {
  color: var(--%NS%mat-datepicker-calendar-date-preview-state-outline-color, var(--%NS%mat-sys-primary));
}
.mat-calendar-body-in-preview .mat-calendar-body-cell-preview {
  border-top: dashed 1px;
  border-bottom: dashed 1px;
}

.mat-calendar-body-preview-start .mat-calendar-body-cell-preview {
  border-left: dashed 1px;
}
[dir=rtl] .mat-calendar-body-preview-start .mat-calendar-body-cell-preview {
  border-left: 0;
  border-right: dashed 1px;
}

.mat-calendar-body-preview-end .mat-calendar-body-cell-preview {
  border-right: dashed 1px;
}
[dir=rtl] .mat-calendar-body-preview-end .mat-calendar-body-cell-preview {
  border-right: 0;
  border-left: dashed 1px;
}

.mat-calendar-body-disabled {
  cursor: default;
}
.mat-calendar-body-disabled > .mat-calendar-body-cell-content:not(.mat-calendar-body-selected):not(.mat-calendar-body-comparison-identical) {
  color: var(--%NS%mat-datepicker-calendar-date-disabled-state-text-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}
.mat-calendar-body-disabled > .mat-calendar-body-today:not(.mat-calendar-body-selected):not(.mat-calendar-body-comparison-identical) {
  border-color: var(--%NS%mat-datepicker-calendar-date-today-disabled-state-outline-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}
@media (forced-colors: active) {
  .mat-calendar-body-disabled {
    opacity: 0.5;
  }
}

.mat-calendar-body-cell-content {
  top: 5%;
  left: 5%;
  z-index: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  box-sizing: border-box;
  width: 90%;
  height: 90%;
  line-height: 1;
  border-width: 1px;
  border-style: solid;
  border-radius: 999px;
  color: var(--%NS%mat-datepicker-calendar-date-text-color, var(--%NS%mat-sys-on-surface));
  border-color: var(--%NS%mat-datepicker-calendar-date-outline-color, transparent);
}
.mat-calendar-body-cell-content.mat-focus-indicator {
  position: absolute;
}
.mat-calendar-body-cell-content::before {
  border-radius: 50%;
}
@media (forced-colors: active) {
  .mat-calendar-body-cell-content {
    border: none;
  }
}

.cdk-keyboard-focused .mat-calendar-body-active > .mat-calendar-body-cell-content:not(.mat-calendar-body-selected):not(.mat-calendar-body-comparison-identical), .cdk-program-focused .mat-calendar-body-active > .mat-calendar-body-cell-content:not(.mat-calendar-body-selected):not(.mat-calendar-body-comparison-identical) {
  background-color: var(--%NS%mat-datepicker-calendar-date-focus-state-background-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) calc(var(--%NS%mat-sys-focus-state-layer-opacity) * 100%), transparent));
}

@media (hover: hover) {
  .mat-calendar-body-cell:not(.mat-calendar-body-disabled):hover > .mat-calendar-body-cell-content:not(.mat-calendar-body-selected):not(.mat-calendar-body-comparison-identical) {
    background-color: var(--%NS%mat-datepicker-calendar-date-hover-state-background-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) calc(var(--%NS%mat-sys-hover-state-layer-opacity) * 100%), transparent));
  }
}
.mat-calendar-body-selected {
  background-color: var(--%NS%mat-datepicker-calendar-date-selected-state-background-color, var(--%NS%mat-sys-primary));
  color: var(--%NS%mat-datepicker-calendar-date-selected-state-text-color, var(--%NS%mat-sys-on-primary));
}
.mat-calendar-body-disabled > .mat-calendar-body-selected {
  background-color: var(--%NS%mat-datepicker-calendar-date-selected-disabled-state-background-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}
.mat-calendar-body-selected.mat-calendar-body-today {
  box-shadow: inset 0 0 0 1px var(--%NS%mat-datepicker-calendar-date-today-selected-state-outline-color, var(--%NS%mat-sys-primary));
}

.mat-calendar-body-in-range::before {
  background: var(--%NS%mat-datepicker-calendar-date-in-range-state-background-color, var(--%NS%mat-sys-primary-container));
}

.mat-calendar-body-comparison-identical,
.mat-calendar-body-in-comparison-range::before {
  background: var(--%NS%mat-datepicker-calendar-date-in-comparison-range-state-background-color, var(--%NS%mat-sys-tertiary-container));
}

.mat-calendar-body-comparison-identical,
.mat-calendar-body-in-comparison-range::before {
  background: var(--%NS%mat-datepicker-calendar-date-in-comparison-range-state-background-color, var(--%NS%mat-sys-tertiary-container));
}

.mat-calendar-body-comparison-bridge-start::before,
[dir=rtl] .mat-calendar-body-comparison-bridge-end::before {
  background: linear-gradient(to right, var(--%NS%mat-datepicker-calendar-date-in-range-state-background-color, var(--%NS%mat-sys-primary-container)) 50%, var(--%NS%mat-datepicker-calendar-date-in-comparison-range-state-background-color, var(--%NS%mat-sys-tertiary-container)) 50%);
}

.mat-calendar-body-comparison-bridge-end::before,
[dir=rtl] .mat-calendar-body-comparison-bridge-start::before {
  background: linear-gradient(to left, var(--%NS%mat-datepicker-calendar-date-in-range-state-background-color, var(--%NS%mat-sys-primary-container)) 50%, var(--%NS%mat-datepicker-calendar-date-in-comparison-range-state-background-color, var(--%NS%mat-sys-tertiary-container)) 50%);
}

.mat-calendar-body-in-range > .mat-calendar-body-comparison-identical,
.mat-calendar-body-in-comparison-range.mat-calendar-body-in-range::after {
  background: var(--%NS%mat-datepicker-calendar-date-in-overlap-range-state-background-color, var(--%NS%mat-sys-secondary-container));
}

.mat-calendar-body-comparison-identical.mat-calendar-body-selected,
.mat-calendar-body-in-comparison-range > .mat-calendar-body-selected {
  background: var(--%NS%mat-datepicker-calendar-date-in-overlap-range-selected-state-background-color, var(--%NS%mat-sys-secondary));
}

@media (forced-colors: active) {
  .mat-datepicker-popup:not(:empty),
  .mat-calendar-body-cell:not(.mat-calendar-body-in-range) .mat-calendar-body-selected {
    outline: solid 1px;
  }
  .mat-calendar-body-today {
    outline: dotted 1px;
  }
  .mat-calendar-body-cell::before,
  .mat-calendar-body-cell::after,
  .mat-calendar-body-selected {
    background: none;
  }
  .mat-calendar-body-in-range::before,
  .mat-calendar-body-comparison-bridge-start::before,
  .mat-calendar-body-comparison-bridge-end::before {
    border-top: solid 1px;
    border-bottom: solid 1px;
  }
  .mat-calendar-body-range-start::before {
    border-left: solid 1px;
  }
  [dir=rtl] .mat-calendar-body-range-start::before {
    border-left: 0;
    border-right: solid 1px;
  }
  .mat-calendar-body-range-end::before {
    border-right: solid 1px;
  }
  [dir=rtl] .mat-calendar-body-range-end::before {
    border-right: 0;
    border-left: solid 1px;
  }
  .mat-calendar-body-in-comparison-range::before {
    border-top: dashed 1px;
    border-bottom: dashed 1px;
  }
  .mat-calendar-body-comparison-start::before {
    border-left: dashed 1px;
  }
  [dir=rtl] .mat-calendar-body-comparison-start::before {
    border-left: 0;
    border-right: dashed 1px;
  }
  .mat-calendar-body-comparison-end::before {
    border-right: dashed 1px;
  }
  [dir=rtl] .mat-calendar-body-comparison-end::before {
    border-right: 0;
    border-left: dashed 1px;
  }
}
`],encapsulation:2})})()}return i})();function Nt(i){return i?.nodeName===`TD`}function Ft(i){let o;return Nt(i)?o=i:Nt(i.parentNode)?o=i.parentNode:Nt(i.parentNode?.parentNode)&&(o=i.parentNode.parentNode),o?.getAttribute(`data-mat-row`)!=null?o:null}function Rt(i,o,e){return e!==null&&o!==e&&i<e&&i===o}function Ot(i,o,e){return o!==null&&o!==e&&i>=o&&i===e}function Yt(i,o,e,t){return t&&o!==null&&e!==null&&o!==e&&i>=o&&i<=e}function Ta(i){let o=i.changedTouches[0];return document.elementFromPoint(o.clientX,o.clientY)}var O=class{start;end;_disableStructuralEquivalency;constructor(o,e){this.start=o,this.end=e}};var Ie=(()=>{class i{selection;_adapter;_selectionChanged=new ne;selectionChanged=this._selectionChanged;constructor(e,t){this.selection=e,this._adapter=t,this.selection=e}updateSelection(e,t){let a=this.selection;this.selection=e,this._selectionChanged.next({selection:e,source:t,oldValue:a})}ngOnDestroy(){this._selectionChanged.complete()}_isValidDateInstance(e){return this._adapter.isDateInstance(e)&&this._adapter.isValid(e)}static ɵfac=function(t){Ds()};static ɵprov=N({token:i,factory:i.ɵfac})}return i})();var on=(()=>{class i extends Ie{constructor(e){super(null,e)}add(e){super.updateSelection(e,this)}isValid(){return this.selection!=null&&this._isValidDateInstance(this.selection)}isComplete(){return this.selection!=null}clone(){let e=new i(this._adapter);return e.updateSelection(this.selection,this),e}static ɵfac=function(t){return new(t||i)(_$1(o))};static ɵprov=N({token:i,factory:i.ɵfac})}return i})();var La={provide:Ie,useFactory:()=>h(Ie,{optional:!0,skipSelf:!0})||new on(h(o))};var Pa=new E(`MAT_DATE_RANGE_SELECTION_STRATEGY`);var Lt=7;var sn=0;var Na=(()=>{class i{_changeDetectorRef=h(ar);_dateFormats=h(c,{optional:!0});_dateAdapter=h(o,{optional:!0});_dir=h(U$1,{optional:!0});_rangeStrategy=h(Pa,{optional:!0});_rerenderSubscription=re.EMPTY;_selectionKeyPressed=!1;get activeDate(){return this._activeDate}set activeDate(e){let t=this._activeDate,a=this._dateAdapter.getValidDateOrNull(this._dateAdapter.deserialize(e))||this._dateAdapter.today();this._activeDate=this._dateAdapter.clampDate(a,this.minDate,this.maxDate),this._hasSameMonthAndYear(t,this._activeDate)||this._init()}_activeDate;get selected(){return this._selected}set selected(e){e instanceof O?this._selected=e:this._selected=this._dateAdapter.getValidDateOrNull(this._dateAdapter.deserialize(e)),this._setRanges(this._selected)}_selected=null;get minDate(){return this._minDate}set minDate(e){this._minDate=this._dateAdapter.getValidDateOrNull(this._dateAdapter.deserialize(e))}_minDate=null;get maxDate(){return this._maxDate}set maxDate(e){this._maxDate=this._dateAdapter.getValidDateOrNull(this._dateAdapter.deserialize(e))}_maxDate=null;dateFilter;dateClass;comparisonStart=null;comparisonEnd=null;startDateAccessibleName=null;endDateAccessibleName=null;activeDrag=null;selectedChange=new Pe;_userSelection=new Pe;dragStarted=new Pe;dragEnded=new Pe;activeDateChange=new Pe;_matCalendarBody;_monthLabel=le(``);_weeks=le([]);_firstWeekOffset=le(0);_rangeStart=le(null);_rangeEnd=le(null);_comparisonRangeStart=le(null);_comparisonRangeEnd=le(null);_previewStart=le(null);_previewEnd=le(null);_isRange=le(!1);_todayDate=le(null);_weekdays=le([]);constructor(){h(q).load(K),this._activeDate=this._dateAdapter.today()}ngAfterContentInit(){this._rerenderSubscription=this._dateAdapter.localeChanges.pipe(wa(null)).subscribe(()=>this._init())}ngOnChanges(e){let t=e.comparisonStart||e.comparisonEnd;t&&!t.firstChange&&this._setRanges(this.selected),e.activeDrag&&!this.activeDrag&&this._clearPreview()}ngOnDestroy(){this._rerenderSubscription.unsubscribe()}_dateSelected(e){let t=e.value,a=this._getDateFromDayOfMonth(t),n,r;this._selected instanceof O?(n=this._getDateInCurrentMonth(this._selected.start),r=this._getDateInCurrentMonth(this._selected.end)):n=r=this._getDateInCurrentMonth(this._selected),(n!==t||r!==t)&&this.selectedChange.emit(a),this._userSelection.emit({value:a,event:e.event}),this._clearPreview(),this._changeDetectorRef.markForCheck()}_updateActiveDate(e){let t=e.value,a=this._activeDate;this.activeDate=this._getDateFromDayOfMonth(t),this._dateAdapter.compareDate(a,this.activeDate)&&this.activeDateChange.emit(this._activeDate)}_handleCalendarBodyKeydown(e){let t=this._activeDate,a=this._isRtl();switch(e.keyCode){case 37:this.activeDate=this._dateAdapter.addCalendarDays(this._activeDate,a?1:-1);break;case 39:this.activeDate=this._dateAdapter.addCalendarDays(this._activeDate,a?-1:1);break;case 38:this.activeDate=this._dateAdapter.addCalendarDays(this._activeDate,-7);break;case 40:this.activeDate=this._dateAdapter.addCalendarDays(this._activeDate,7);break;case 36:this.activeDate=this._dateAdapter.addCalendarDays(this._activeDate,1-this._dateAdapter.getDate(this._activeDate));break;case 35:this.activeDate=this._dateAdapter.addCalendarDays(this._activeDate,this._dateAdapter.getNumDaysInMonth(this._activeDate)-this._dateAdapter.getDate(this._activeDate));break;case 33:this.activeDate=e.altKey?this._dateAdapter.addCalendarYears(this._activeDate,-1):this._dateAdapter.addCalendarMonths(this._activeDate,-1);break;case 34:this.activeDate=e.altKey?this._dateAdapter.addCalendarYears(this._activeDate,1):this._dateAdapter.addCalendarMonths(this._activeDate,1);break;case 13:case 32:this._selectionKeyPressed=!0,this._canSelect(this._activeDate)&&e.preventDefault();return;case 27:this._previewEnd()!=null&&!ie(e)&&(this._clearPreview(),this.activeDrag?this.dragEnded.emit({value:null,event:e}):(this.selectedChange.emit(null),this._userSelection.emit({value:null,event:e})),e.preventDefault(),e.stopPropagation());return;default:return}this._dateAdapter.compareDate(t,this.activeDate)&&(this.activeDateChange.emit(this.activeDate),this._focusActiveCellAfterViewChecked()),e.preventDefault()}_handleCalendarBodyKeyup(e){(e.keyCode===32||e.keyCode===13)&&(this._selectionKeyPressed&&this._canSelect(this._activeDate)&&this._dateSelected({value:this._dateAdapter.getDate(this._activeDate),event:e}),this._selectionKeyPressed=!1)}_init(){this._setRanges(this.selected),this._todayDate.set(this._getCellCompareValue(this._dateAdapter.today())),this._monthLabel.set(this._dateFormats.display.monthLabel?this._dateAdapter.format(this.activeDate,this._dateFormats.display.monthLabel):this._dateAdapter.getMonthNames(`short`)[this._dateAdapter.getMonth(this.activeDate)].toLocaleUpperCase());let e=this._dateAdapter.createDate(this._dateAdapter.getYear(this.activeDate),this._dateAdapter.getMonth(this.activeDate),1);this._firstWeekOffset.set((Lt+this._dateAdapter.getDayOfWeek(e)-this._dateAdapter.getFirstDayOfWeek())%Lt),this._initWeekdays(),this._createWeekCells(),this._changeDetectorRef.markForCheck()}_focusActiveCell(e){this._matCalendarBody._focusActiveCell(e)}_focusActiveCellAfterViewChecked(){this._matCalendarBody._scheduleFocusActiveCellAfterViewChecked()}_previewChanged({event:e,value:t}){if(this._rangeStrategy){let a=t?t.rawValue:null,n=this._rangeStrategy.createPreview(a,this.selected,e);if(this._previewStart.set(this._getCellCompareValue(n.start)),this._previewEnd.set(this._getCellCompareValue(n.end)),this.activeDrag&&a){let r=this._rangeStrategy.createDrag?.(this.activeDrag.value,this.selected,a,e);r&&(this._previewStart.set(this._getCellCompareValue(r.start)),this._previewEnd.set(this._getCellCompareValue(r.end)))}}}_dragEnded(e){if(this.activeDrag)if(e.value){let t=this._rangeStrategy?.createDrag?.(this.activeDrag.value,this.selected,e.value,e.event);this.dragEnded.emit({value:t??null,event:e.event})}else this.dragEnded.emit({value:null,event:e.event})}_getDateFromDayOfMonth(e){return this._dateAdapter.createDate(this._dateAdapter.getYear(this.activeDate),this._dateAdapter.getMonth(this.activeDate),e)}_initWeekdays(){let e=this._dateAdapter.getFirstDayOfWeek(),t=this._dateAdapter.getDayOfWeekNames(`narrow`),n=this._dateAdapter.getDayOfWeekNames(`long`).map((r,m)=>({long:r,narrow:t[m],id:sn++}));this._weekdays.set(n.slice(e).concat(n.slice(0,e)))}_createWeekCells(){let e=this._dateAdapter.getNumDaysInMonth(this.activeDate),t=this._dateAdapter.getDateNames(),a=[[]];for(let n=0,r=this._firstWeekOffset();n<e;n++,r++){r==Lt&&(a.push([]),r=0);let m=this._dateAdapter.createDate(this._dateAdapter.getYear(this.activeDate),this._dateAdapter.getMonth(this.activeDate),n+1),d=this._shouldEnableDate(m),l=this._dateAdapter.format(m,this._dateFormats.display.dateA11yLabel),s=this.dateClass?this.dateClass(m,`month`):void 0;a[a.length-1].push(new xe(n+1,t[n],l,d,s,this._getCellCompareValue(m),m))}this._weeks.set(a)}_shouldEnableDate(e){return!!e&&(!this.minDate||this._dateAdapter.compareDate(e,this.minDate)>=0)&&(!this.maxDate||this._dateAdapter.compareDate(e,this.maxDate)<=0)&&(!this.dateFilter||this.dateFilter(e))}_getDateInCurrentMonth(e){return e&&this._hasSameMonthAndYear(e,this.activeDate)?this._dateAdapter.getDate(e):null}_hasSameMonthAndYear(e,t){return!!(e&&t&&this._dateAdapter.getMonth(e)==this._dateAdapter.getMonth(t)&&this._dateAdapter.getYear(e)==this._dateAdapter.getYear(t))}_getCellCompareValue(e){if(e){let t=this._dateAdapter.getYear(e),a=this._dateAdapter.getMonth(e),n=this._dateAdapter.getDate(e);return new Date(t,a,n).getTime()}return null}_isRtl(){return this._dir&&this._dir.value===`rtl`}_setRanges(e){e instanceof O?(this._rangeStart.set(this._getCellCompareValue(e.start)),this._rangeEnd.set(this._getCellCompareValue(e.end)),this._isRange.set(!0)):(this._rangeStart.set(this._getCellCompareValue(e)),this._rangeEnd.set(this._rangeStart()),this._isRange.set(!1)),this._comparisonRangeStart.set(this._getCellCompareValue(this.comparisonStart)),this._comparisonRangeEnd.set(this._getCellCompareValue(this.comparisonEnd))}_canSelect(e){return!this.dateFilter||this.dateFilter(e)}_clearPreview(){this._previewStart.set(null),this._previewEnd.set(null)}static ɵfac=function(t){return new(t||i)};static ɵcmp=(function(){let e=(a,n)=>n.id;function t(a,n){if(a&1&&(Hc(0,`th`,2)(1,`span`,6),Ex(2),yh(),Hc(3,`span`,3),Ex(4),yh()()),a&2){let r=n.$implicit;QN(2),Uw(r.long),QN(2),Uw(r.narrow)}}return dh({type:i,selectors:[[`mat-month-view`]],viewQuery:function(n,r){if(n&1&&ww(be,5),n&2){let m;Sh(m=Th())&&(r._matCalendarBody=m.first)}},inputs:{activeDate:`activeDate`,selected:`selected`,minDate:`minDate`,maxDate:`maxDate`,dateFilter:`dateFilter`,dateClass:`dateClass`,comparisonStart:`comparisonStart`,comparisonEnd:`comparisonEnd`,startDateAccessibleName:`startDateAccessibleName`,endDateAccessibleName:`endDateAccessibleName`,activeDrag:`activeDrag`},outputs:{selectedChange:`selectedChange`,_userSelection:`_userSelection`,dragStarted:`dragStarted`,dragEnded:`dragEnded`,activeDateChange:`activeDateChange`},exportAs:[`matMonthView`],features:[ln$1],decls:8,vars:14,consts:[[`role`,`grid`,1,`mat-calendar-table`],[1,`mat-calendar-table-header`],[`scope`,`col`],[`aria-hidden`,`true`],[`colspan`,`7`,1,`mat-calendar-table-header-divider`],[`mat-calendar-body`,``,3,`selectedValueChange`,`activeDateChange`,`previewChange`,`dragStarted`,`dragEnded`,`keyup`,`keydown`,`label`,`rows`,`todayValue`,`startValue`,`endValue`,`comparisonStart`,`comparisonEnd`,`previewStart`,`previewEnd`,`isRange`,`labelMinRequiredCells`,`activeCell`,`startDateAccessibleName`,`endDateAccessibleName`],[1,`cdk-visually-hidden`]],template:function(n,r){n&1&&(Hc(0,`table`,0)(1,`thead`,1)(2,`tr`),M0(3,t,5,2,`th`,2,e),yh(),Hc(5,`tr`,3),mu(6,`th`,4),yh()(),Hc(7,`tbody`,5),vu(`selectedValueChange`,function(d){return r._dateSelected(d)})(`activeDateChange`,function(d){return r._updateActiveDate(d)})(`previewChange`,function(d){return r._previewChanged(d)})(`dragStarted`,function(d){return r.dragStarted.emit(d)})(`dragEnded`,function(d){return r._dragEnded(d)})(`keyup`,function(d){return r._handleCalendarBodyKeyup(d)})(`keydown`,function(d){return r._handleCalendarBodyKeydown(d)}),yh()()),n&2&&(QN(3),N0(r._weekdays()),QN(4),dw(`label`,r._monthLabel())(`rows`,r._weeks())(`todayValue`,r._todayDate())(`startValue`,r._rangeStart())(`endValue`,r._rangeEnd())(`comparisonStart`,r._comparisonRangeStart())(`comparisonEnd`,r._comparisonRangeEnd())(`previewStart`,r._previewStart())(`previewEnd`,r._previewEnd())(`isRange`,r._isRange())(`labelMinRequiredCells`,3)(`activeCell`,r._dateAdapter.getDate(r.activeDate)-1)(`startDateAccessibleName`,r.startDateAccessibleName)(`endDateAccessibleName`,r.endDateAccessibleName))},dependencies:[be],encapsulation:2})})()}return i})();var F=24;var Pt=4;var Fa=(()=>{class i{_changeDetectorRef=h(ar);_dateAdapter=h(o,{optional:!0});_dir=h(U$1,{optional:!0});_rerenderSubscription=re.EMPTY;_selectionKeyPressed=!1;get activeDate(){return this._activeDate}set activeDate(e){let t=this._activeDate,a=this._dateAdapter.getValidDateOrNull(this._dateAdapter.deserialize(e))||this._dateAdapter.today();this._activeDate=this._dateAdapter.clampDate(a,this.minDate,this.maxDate),Ba(this._dateAdapter,t,this._activeDate,this.minDate,this.maxDate)||this._init()}_activeDate;get selected(){return this._selected}set selected(e){e instanceof O?this._selected=e:this._selected=this._dateAdapter.getValidDateOrNull(this._dateAdapter.deserialize(e)),this._setSelectedYear(e)}_selected=null;get minDate(){return this._minDate}set minDate(e){this._minDate=this._dateAdapter.getValidDateOrNull(this._dateAdapter.deserialize(e))}_minDate=null;get maxDate(){return this._maxDate}set maxDate(e){this._maxDate=this._dateAdapter.getValidDateOrNull(this._dateAdapter.deserialize(e))}_maxDate=null;dateFilter;dateClass;selectedChange=new Pe;yearSelected=new Pe;activeDateChange=new Pe;_matCalendarBody;_years=le([]);_todayYear=le(0);_selectedYear=le(null);constructor(){this._dateAdapter,this._activeDate=this._dateAdapter.today()}ngAfterContentInit(){this._rerenderSubscription=this._dateAdapter.localeChanges.pipe(wa(null)).subscribe(()=>this._init())}ngOnDestroy(){this._rerenderSubscription.unsubscribe()}_init(){this._todayYear.set(this._dateAdapter.getYear(this._dateAdapter.today()));let t=this._dateAdapter.getYear(this._activeDate)-Ae(this._dateAdapter,this.activeDate,this.minDate,this.maxDate),a=[];for(let n=0,r=[];n<F;n++)r.push(t+n),r.length==Pt&&(a.push(r.map(m=>this._createCellForYear(m))),r=[]);this._years.set(a),this._changeDetectorRef.markForCheck()}_yearSelected(e){let t=e.value,a=this._dateAdapter.createDate(t,0,1),n=this._getDateFromYear(t);this.yearSelected.emit(a),this.selectedChange.emit(n)}_updateActiveDate(e){let t=e.value,a=this._activeDate;this.activeDate=this._getDateFromYear(t),this._dateAdapter.compareDate(a,this.activeDate)&&this.activeDateChange.emit(this.activeDate)}_handleCalendarBodyKeydown(e){let t=this._activeDate,a=this._isRtl();switch(e.keyCode){case 37:this.activeDate=this._dateAdapter.addCalendarYears(this._activeDate,a?1:-1);break;case 39:this.activeDate=this._dateAdapter.addCalendarYears(this._activeDate,a?-1:1);break;case 38:this.activeDate=this._dateAdapter.addCalendarYears(this._activeDate,-Pt);break;case 40:this.activeDate=this._dateAdapter.addCalendarYears(this._activeDate,Pt);break;case 36:this.activeDate=this._dateAdapter.addCalendarYears(this._activeDate,-Ae(this._dateAdapter,this.activeDate,this.minDate,this.maxDate));break;case 35:this.activeDate=this._dateAdapter.addCalendarYears(this._activeDate,F-Ae(this._dateAdapter,this.activeDate,this.minDate,this.maxDate)-1);break;case 33:this.activeDate=this._dateAdapter.addCalendarYears(this._activeDate,e.altKey?-F*10:-F);break;case 34:this.activeDate=this._dateAdapter.addCalendarYears(this._activeDate,e.altKey?F*10:F);break;case 13:case 32:this._selectionKeyPressed=!0;break;default:return}this._dateAdapter.compareDate(t,this.activeDate)&&this.activeDateChange.emit(this.activeDate),this._focusActiveCellAfterViewChecked(),e.preventDefault()}_handleCalendarBodyKeyup(e){(e.keyCode===32||e.keyCode===13)&&(this._selectionKeyPressed&&this._yearSelected({value:this._dateAdapter.getYear(this._activeDate),event:e}),this._selectionKeyPressed=!1)}_getActiveCell(){return Ae(this._dateAdapter,this.activeDate,this.minDate,this.maxDate)}_focusActiveCell(){this._matCalendarBody._focusActiveCell()}_focusActiveCellAfterViewChecked(){this._matCalendarBody._scheduleFocusActiveCellAfterViewChecked()}_getDateFromYear(e){let t=this._dateAdapter.getMonth(this.activeDate),a=this._dateAdapter.getNumDaysInMonth(this._dateAdapter.createDate(e,t,1));return this._dateAdapter.createDate(e,t,Math.min(this._dateAdapter.getDate(this.activeDate),a))}_createCellForYear(e){let t=this._dateAdapter.createDate(e,0,1),a=this._dateAdapter.getYearName(t),n=this.dateClass?this.dateClass(t,`multi-year`):void 0;return new xe(e,a,a,this._shouldEnableYear(e),n)}_shouldEnableYear(e){if(e==null||this.maxDate&&e>this._dateAdapter.getYear(this.maxDate)||this.minDate&&e<this._dateAdapter.getYear(this.minDate))return!1;if(!this.dateFilter)return!0;let t=this._dateAdapter.createDate(e,0,1);for(let a=t;this._dateAdapter.getYear(a)==e;a=this._dateAdapter.addCalendarDays(a,1))if(this.dateFilter(a))return!0;return!1}_isRtl(){return this._dir&&this._dir.value===`rtl`}_setSelectedYear(e){if(this._selectedYear.set(null),e instanceof O){let t=e.start||e.end;t&&this._selectedYear.set(this._dateAdapter.getYear(t))}else e&&this._selectedYear.set(this._dateAdapter.getYear(e))}static ɵfac=function(t){return new(t||i)};static ɵcmp=dh({type:i,selectors:[[`mat-multi-year-view`]],viewQuery:function(t,a){if(t&1&&ww(be,5),t&2){let n;Sh(n=Th())&&(a._matCalendarBody=n.first)}},inputs:{activeDate:`activeDate`,selected:`selected`,minDate:`minDate`,maxDate:`maxDate`,dateFilter:`dateFilter`,dateClass:`dateClass`},outputs:{selectedChange:`selectedChange`,yearSelected:`yearSelected`,activeDateChange:`activeDateChange`},exportAs:[`matMultiYearView`],decls:5,vars:7,consts:[[`role`,`grid`,1,`mat-calendar-table`],[`aria-hidden`,`true`,1,`mat-calendar-table-header`],[`colspan`,`4`,1,`mat-calendar-table-header-divider`],[`mat-calendar-body`,``,3,`selectedValueChange`,`activeDateChange`,`keyup`,`keydown`,`rows`,`todayValue`,`startValue`,`endValue`,`numCols`,`cellAspectRatio`,`activeCell`]],template:function(t,a){t&1&&(Hc(0,`table`,0)(1,`thead`,1)(2,`tr`),mu(3,`th`,2),yh()(),Hc(4,`tbody`,3),vu(`selectedValueChange`,function(r){return a._yearSelected(r)})(`activeDateChange`,function(r){return a._updateActiveDate(r)})(`keyup`,function(r){return a._handleCalendarBodyKeyup(r)})(`keydown`,function(r){return a._handleCalendarBodyKeydown(r)}),yh()()),t&2&&(QN(4),dw(`rows`,a._years())(`todayValue`,a._todayYear())(`startValue`,a._selectedYear())(`endValue`,a._selectedYear())(`numCols`,4)(`cellAspectRatio`,4/7)(`activeCell`,a._getActiveCell()))},dependencies:[be],encapsulation:2})}return i})();function Ba(i,o,e,t,a){let n=i.getYear(o),r=i.getYear(e),m=za(i,t,a);return Math.floor((n-m)/F)===Math.floor((r-m)/F)}function Ae(i,o,e,t){return dn(i.getYear(o)-za(i,e,t),F)}function za(i,o,e){let t=0;return e?t=i.getYear(e)-F+1:o&&(t=i.getYear(o)),t}function dn(i,o){return(i%o+o)%o}var Ra=(()=>{class i{_changeDetectorRef=h(ar);_dateFormats=h(c,{optional:!0});_dateAdapter=h(o,{optional:!0});_dir=h(U$1,{optional:!0});_rerenderSubscription=re.EMPTY;_selectionKeyPressed=!1;get activeDate(){return this._activeDate}set activeDate(e){let t=this._activeDate,a=this._dateAdapter.getValidDateOrNull(this._dateAdapter.deserialize(e))||this._dateAdapter.today();this._activeDate=this._dateAdapter.clampDate(a,this.minDate,this.maxDate),this._dateAdapter.getYear(t)!==this._dateAdapter.getYear(this._activeDate)&&this._init()}_activeDate;get selected(){return this._selected}set selected(e){e instanceof O?this._selected=e:this._selected=this._dateAdapter.getValidDateOrNull(this._dateAdapter.deserialize(e)),this._setSelectedMonth(e)}_selected=null;get minDate(){return this._minDate}set minDate(e){this._minDate=this._dateAdapter.getValidDateOrNull(this._dateAdapter.deserialize(e))}_minDate=null;get maxDate(){return this._maxDate}set maxDate(e){this._maxDate=this._dateAdapter.getValidDateOrNull(this._dateAdapter.deserialize(e))}_maxDate=null;dateFilter;dateClass;selectedChange=new Pe;monthSelected=new Pe;activeDateChange=new Pe;_matCalendarBody;_months=le([]);_yearLabel=le(``);_todayMonth=le(null);_selectedMonth=le(null);constructor(){this._activeDate=this._dateAdapter.today()}ngAfterContentInit(){this._rerenderSubscription=this._dateAdapter.localeChanges.pipe(wa(null)).subscribe(()=>this._init())}ngOnDestroy(){this._rerenderSubscription.unsubscribe()}_monthSelected(e){let t=e.value,a=this._dateAdapter.createDate(this._dateAdapter.getYear(this.activeDate),t,1);this.monthSelected.emit(a);let n=this._getDateFromMonth(t);this.selectedChange.emit(n)}_updateActiveDate(e){let t=e.value,a=this._activeDate;this.activeDate=this._getDateFromMonth(t),this._dateAdapter.compareDate(a,this.activeDate)&&this.activeDateChange.emit(this.activeDate)}_handleCalendarBodyKeydown(e){let t=this._activeDate,a=this._isRtl();switch(e.keyCode){case 37:this.activeDate=this._dateAdapter.addCalendarMonths(this._activeDate,a?1:-1);break;case 39:this.activeDate=this._dateAdapter.addCalendarMonths(this._activeDate,a?-1:1);break;case 38:this.activeDate=this._dateAdapter.addCalendarMonths(this._activeDate,-4);break;case 40:this.activeDate=this._dateAdapter.addCalendarMonths(this._activeDate,4);break;case 36:this.activeDate=this._dateAdapter.addCalendarMonths(this._activeDate,-this._dateAdapter.getMonth(this._activeDate));break;case 35:this.activeDate=this._dateAdapter.addCalendarMonths(this._activeDate,11-this._dateAdapter.getMonth(this._activeDate));break;case 33:this.activeDate=this._dateAdapter.addCalendarYears(this._activeDate,e.altKey?-10:-1);break;case 34:this.activeDate=this._dateAdapter.addCalendarYears(this._activeDate,e.altKey?10:1);break;case 13:case 32:this._selectionKeyPressed=!0;break;default:return}this._dateAdapter.compareDate(t,this.activeDate)&&(this.activeDateChange.emit(this.activeDate),this._focusActiveCellAfterViewChecked()),e.preventDefault()}_handleCalendarBodyKeyup(e){(e.keyCode===32||e.keyCode===13)&&(this._selectionKeyPressed&&this._monthSelected({value:this._dateAdapter.getMonth(this._activeDate),event:e}),this._selectionKeyPressed=!1)}_init(){this._setSelectedMonth(this.selected),this._todayMonth.set(this._getMonthInCurrentYear(this._dateAdapter.today())),this._yearLabel.set(this._dateAdapter.getYearName(this.activeDate));let e=this._dateAdapter.getMonthNames(`short`);this._months.set([[0,1,2,3],[4,5,6,7],[8,9,10,11]].map(t=>t.map(a=>this._createCellForMonth(a,e[a])))),this._changeDetectorRef.markForCheck()}_focusActiveCell(){this._matCalendarBody._focusActiveCell()}_focusActiveCellAfterViewChecked(){this._matCalendarBody._scheduleFocusActiveCellAfterViewChecked()}_getMonthInCurrentYear(e){return e&&this._dateAdapter.getYear(e)==this._dateAdapter.getYear(this.activeDate)?this._dateAdapter.getMonth(e):null}_getDateFromMonth(e){let t=this._dateAdapter.createDate(this._dateAdapter.getYear(this.activeDate),e,1),a=this._dateAdapter.getNumDaysInMonth(t);return this._dateAdapter.createDate(this._dateAdapter.getYear(this.activeDate),e,Math.min(this._dateAdapter.getDate(this.activeDate),a))}_createCellForMonth(e,t){let a=this._dateAdapter.createDate(this._dateAdapter.getYear(this.activeDate),e,1),n=this._dateAdapter.format(a,this._dateFormats.display.monthYearA11yLabel),r=this.dateClass?this.dateClass(a,`year`):void 0;return new xe(e,t.toLocaleUpperCase(),n,this._shouldEnableMonth(e),r)}_shouldEnableMonth(e){let t=this._dateAdapter.getYear(this.activeDate);if(e==null||this._isYearAndMonthAfterMaxDate(t,e)||this._isYearAndMonthBeforeMinDate(t,e))return!1;if(!this.dateFilter)return!0;let a=this._dateAdapter.createDate(t,e,1);for(let n=a;this._dateAdapter.getMonth(n)==e;n=this._dateAdapter.addCalendarDays(n,1))if(this.dateFilter(n))return!0;return!1}_isYearAndMonthAfterMaxDate(e,t){if(this.maxDate){let a=this._dateAdapter.getYear(this.maxDate),n=this._dateAdapter.getMonth(this.maxDate);return e>a||e===a&&t>n}return!1}_isYearAndMonthBeforeMinDate(e,t){if(this.minDate){let a=this._dateAdapter.getYear(this.minDate),n=this._dateAdapter.getMonth(this.minDate);return e<a||e===a&&t<n}return!1}_isRtl(){return this._dir&&this._dir.value===`rtl`}_setSelectedMonth(e){e instanceof O?this._selectedMonth.set(this._getMonthInCurrentYear(e.start)||this._getMonthInCurrentYear(e.end)):this._selectedMonth.set(this._getMonthInCurrentYear(e))}static ɵfac=function(t){return new(t||i)};static ɵcmp=dh({type:i,selectors:[[`mat-year-view`]],viewQuery:function(t,a){if(t&1&&ww(be,5),t&2){let n;Sh(n=Th())&&(a._matCalendarBody=n.first)}},inputs:{activeDate:`activeDate`,selected:`selected`,minDate:`minDate`,maxDate:`maxDate`,dateFilter:`dateFilter`,dateClass:`dateClass`},outputs:{selectedChange:`selectedChange`,monthSelected:`monthSelected`,activeDateChange:`activeDateChange`},exportAs:[`matYearView`],decls:5,vars:9,consts:[[`role`,`grid`,1,`mat-calendar-table`],[`aria-hidden`,`true`,1,`mat-calendar-table-header`],[`colspan`,`4`,1,`mat-calendar-table-header-divider`],[`mat-calendar-body`,``,3,`selectedValueChange`,`activeDateChange`,`keyup`,`keydown`,`label`,`rows`,`todayValue`,`startValue`,`endValue`,`labelMinRequiredCells`,`numCols`,`cellAspectRatio`,`activeCell`]],template:function(t,a){t&1&&(Hc(0,`table`,0)(1,`thead`,1)(2,`tr`),mu(3,`th`,2),yh()(),Hc(4,`tbody`,3),vu(`selectedValueChange`,function(r){return a._monthSelected(r)})(`activeDateChange`,function(r){return a._updateActiveDate(r)})(`keyup`,function(r){return a._handleCalendarBodyKeyup(r)})(`keydown`,function(r){return a._handleCalendarBodyKeydown(r)}),yh()()),t&2&&(QN(4),dw(`label`,a._yearLabel())(`rows`,a._months())(`todayValue`,a._todayMonth())(`startValue`,a._selectedMonth())(`endValue`,a._selectedMonth())(`labelMinRequiredCells`,2)(`numCols`,4)(`cellAspectRatio`,4/7)(`activeCell`,a._dateAdapter.getMonth(a.activeDate)))},dependencies:[be],encapsulation:2})}return i})();var ln=(()=>{class i{_intl=h(rt);calendar=h(Bt);_dateAdapter=h(o,{optional:!0});_dateFormats=h(c,{optional:!0});_periodButtonText;_periodButtonDescription;_periodButtonLabel;_prevButtonLabel;_nextButtonLabel;constructor(){h(q).load(K);let e=h(ar);this._updateLabels(),this.calendar.stateChanges.subscribe(()=>{this._updateLabels(),e.markForCheck()})}get periodButtonText(){return this._periodButtonText}get periodButtonDescription(){return this._periodButtonDescription}get periodButtonLabel(){return this._periodButtonLabel}get prevButtonLabel(){return this._prevButtonLabel}get nextButtonLabel(){return this._nextButtonLabel}currentPeriodClicked(){this.calendar.currentView=this.calendar.currentView==`month`?`multi-year`:`month`}previousClicked(){this.previousEnabled()&&(this.calendar.activeDate=this.calendar.currentView==`month`?this._dateAdapter.addCalendarMonths(this.calendar.activeDate,-1):this._dateAdapter.addCalendarYears(this.calendar.activeDate,this.calendar.currentView==`year`?-1:-F))}nextClicked(){this.nextEnabled()&&(this.calendar.activeDate=this.calendar.currentView==`month`?this._dateAdapter.addCalendarMonths(this.calendar.activeDate,1):this._dateAdapter.addCalendarYears(this.calendar.activeDate,this.calendar.currentView==`year`?1:F))}previousEnabled(){return this.calendar.minDate?!this.calendar.minDate||!this._isSameView(this.calendar.activeDate,this.calendar.minDate):!0}nextEnabled(){return!this.calendar.maxDate||!this._isSameView(this.calendar.activeDate,this.calendar.maxDate)}_updateLabels(){let e=this.calendar,t=this._intl,a=this._dateAdapter;e.currentView===`month`?(this._periodButtonText=a.format(e.activeDate,this._dateFormats.display.monthYearLabel).toLocaleUpperCase(),this._periodButtonDescription=a.format(e.activeDate,this._dateFormats.display.monthYearLabel).toLocaleUpperCase(),this._periodButtonLabel=t.switchToMultiYearViewLabel,this._prevButtonLabel=t.prevMonthLabel,this._nextButtonLabel=t.nextMonthLabel):e.currentView===`year`?(this._periodButtonText=a.getYearName(e.activeDate),this._periodButtonDescription=a.getYearName(e.activeDate),this._periodButtonLabel=t.switchToMonthViewLabel,this._prevButtonLabel=t.prevYearLabel,this._nextButtonLabel=t.nextYearLabel):(this._periodButtonText=t.formatYearRange(...this._formatMinAndMaxYearLabels()),this._periodButtonDescription=t.formatYearRangeLabel(...this._formatMinAndMaxYearLabels()),this._periodButtonLabel=t.switchToMonthViewLabel,this._prevButtonLabel=t.prevMultiYearLabel,this._nextButtonLabel=t.nextMultiYearLabel)}_isSameView(e,t){return this.calendar.currentView==`month`?this._dateAdapter.getYear(e)==this._dateAdapter.getYear(t)&&this._dateAdapter.getMonth(e)==this._dateAdapter.getMonth(t):this.calendar.currentView==`year`?this._dateAdapter.getYear(e)==this._dateAdapter.getYear(t):Ba(this._dateAdapter,e,t,this.calendar.minDate,this.calendar.maxDate)}_formatMinAndMaxYearLabels(){let t=this._dateAdapter.getYear(this.calendar.activeDate)-Ae(this._dateAdapter,this.calendar.activeDate,this.calendar.minDate,this.calendar.maxDate),a=t+F-1;return[this._dateAdapter.getYearName(this._dateAdapter.createDate(t,0,1)),this._dateAdapter.getYearName(this._dateAdapter.createDate(a,0,1))]}_periodButtonLabelId=h(U).getId(`mat-calendar-period-label-`);static ɵfac=function(t){return new(t||i)};static ɵcmp=(function(){return dh({type:i,selectors:[[`mat-calendar-header`]],exportAs:[`matCalendarHeader`],ngContentSelectors:[`*`],decls:17,vars:13,consts:[[1,`mat-calendar-header`],[1,`mat-calendar-controls`],[`aria-live`,`polite`,1,`cdk-visually-hidden`,3,`id`],[`matButton`,``,`type`,`button`,1,`mat-calendar-period-button`,3,`click`],[`aria-hidden`,`true`],[`viewBox`,`0 0 10 5`,`focusable`,`false`,`aria-hidden`,`true`,1,`mat-calendar-arrow`],[`points`,`0,0 5,5 10,0`],[1,`mat-calendar-spacer`],[`matIconButton`,``,`type`,`button`,`disabledInteractive`,``,1,`mat-calendar-previous-button`,3,`click`,`disabled`,`matTooltip`],[`viewBox`,`0 0 24 24`,`focusable`,`false`,`aria-hidden`,`true`],[`d`,`M15.41 7.41L14 6l-6 6 6 6 1.41-1.41L10.83 12z`],[`matIconButton`,``,`type`,`button`,`disabledInteractive`,``,1,`mat-calendar-next-button`,3,`click`,`disabled`,`matTooltip`],[`d`,`M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z`]],template:function(a,n){a&1&&(z0(),Hc(0,`div`,0)(1,`div`,1)(2,`span`,2),Ex(3),yh(),Hc(4,`button`,3),vu(`click`,function(){return n.currentPeriodClicked()}),Hc(5,`span`,4),Ex(6),yh(),iv(),Hc(7,`svg`,5),mu(8,`polygon`,6),yh()(),sv(),mu(9,`div`,7),G0(10),Hc(11,`button`,8),vu(`click`,function(){return n.previousClicked()}),iv(),Hc(12,`svg`,9),mu(13,`path`,10),yh()(),sv(),Hc(14,`button`,11),vu(`click`,function(){return n.nextClicked()}),iv(),Hc(15,`svg`,9),mu(16,`path`,12),yh()()()()),a&2&&(QN(2),dw(`id`,n._periodButtonLabelId),QN(),Uw(n.periodButtonDescription),QN(),gu(`aria-label`,n.periodButtonLabel)(`aria-describedby`,n._periodButtonLabelId),QN(2),Uw(n.periodButtonText),QN(),Nw(`mat-calendar-invert`,n.calendar.currentView!==`month`),QN(4),dw(`disabled`,!n.previousEnabled())(`matTooltip`,n.prevButtonLabel),gu(`aria-label`,n.prevButtonLabel),QN(3),dw(`disabled`,!n.nextEnabled())(`matTooltip`,n.nextButtonLabel),gu(`aria-label`,n.nextButtonLabel))},dependencies:[Mn,Mt,En],encapsulation:2})})()}return i})();var Bt=(()=>{class i{_dateAdapter=h(o,{optional:!0});_dateFormats=h(c,{optional:!0});_changeDetectorRef=h(ar);_elementRef=h(It);headerComponent;_calendarHeaderPortal;_intlChanges;_moveFocusOnNextTick=!1;get startAt(){return this._startAt}set startAt(e){this._startAt=this._dateAdapter.getValidDateOrNull(this._dateAdapter.deserialize(e))}_startAt=null;startView=`month`;get selected(){return this._selected}set selected(e){e instanceof O?this._selected=e:this._selected=this._dateAdapter.getValidDateOrNull(this._dateAdapter.deserialize(e))}_selected=null;get minDate(){return this._minDate}set minDate(e){this._minDate=this._dateAdapter.getValidDateOrNull(this._dateAdapter.deserialize(e))}_minDate=null;get maxDate(){return this._maxDate}set maxDate(e){this._maxDate=this._dateAdapter.getValidDateOrNull(this._dateAdapter.deserialize(e))}_maxDate=null;dateFilter;dateClass;comparisonStart=null;comparisonEnd=null;startDateAccessibleName=null;endDateAccessibleName=null;selectedChange=new Pe;yearSelected=new Pe;monthSelected=new Pe;viewChanged=new Pe(!0);_userSelection=new Pe;_userDragDrop=new Pe;monthView;yearView;multiYearView;get activeDate(){return this._clampedActiveDate}set activeDate(e){this._clampedActiveDate=this._dateAdapter.clampDate(e,this.minDate,this.maxDate),this.stateChanges.next(),this._changeDetectorRef.markForCheck()}_clampedActiveDate;get currentView(){return this._currentView}set currentView(e){let t=this._currentView!==e?e:null;this._currentView=e,this._moveFocusOnNextTick=!0,this._changeDetectorRef.markForCheck(),t&&(this.stateChanges.next(),this.viewChanged.emit(t))}_currentView;_activeDrag=null;stateChanges=new ne;constructor(){this._intlChanges=h(rt).changes.subscribe(()=>{this._changeDetectorRef.markForCheck(),this.stateChanges.next()})}ngAfterContentInit(){this._calendarHeaderPortal=new R(this.headerComponent||ln),this.activeDate=this.startAt||this._dateAdapter.today(),this._currentView=this.startView}ngAfterViewChecked(){this._moveFocusOnNextTick&&(this._moveFocusOnNextTick=!1,this.focusActiveCell())}ngOnDestroy(){this._intlChanges.unsubscribe(),this.stateChanges.complete()}ngOnChanges(e){let t=e.minDate&&!this._dateAdapter.sameDate(e.minDate.previousValue,e.minDate.currentValue)?e.minDate:void 0,a=e.maxDate&&!this._dateAdapter.sameDate(e.maxDate.previousValue,e.maxDate.currentValue)?e.maxDate:void 0,n=t||a||e.dateFilter;if(n&&!n.firstChange){let r=this._getCurrentViewComponent();r&&(this._elementRef.nativeElement.contains($())&&(this._moveFocusOnNextTick=!0),this._changeDetectorRef.detectChanges(),r._init())}this.stateChanges.next()}focusActiveCell(){this._getCurrentViewComponent()?._focusActiveCell(!1)}updateTodaysDate(){this._getCurrentViewComponent()?._init()}_dateSelected(e){let t=e.value;(this.selected instanceof O||t&&!this._dateAdapter.sameDate(t,this.selected))&&this.selectedChange.emit(t),this._userSelection.emit(e)}_yearSelectedInMultiYearView(e){this.yearSelected.emit(e)}_monthSelectedInYearView(e){this.monthSelected.emit(e)}_goToDateInView(e,t){this.activeDate=e,this.currentView=t}_dragStarted(e){this._activeDrag=e}_dragEnded(e){this._activeDrag&&(e.value&&this._userDragDrop.emit(e),this._activeDrag=null)}_getCurrentViewComponent(){return this.monthView||this.yearView||this.multiYearView}static ɵfac=function(t){return new(t||i)};static ɵcmp=(function(){function e(r,m){}function t(r,m){if(r&1){let d=L0();Hc(0,`mat-month-view`,4),$w(`activeDateChange`,function(s){Wy(d);let h=H0();return bx(h.activeDate,s)||(h.activeDate=s),Yy(s)}),vu(`_userSelection`,function(s){Wy(d);let h=H0();return Yy(h._dateSelected(s))})(`dragStarted`,function(s){Wy(d);let h=H0();return Yy(h._dragStarted(s))})(`dragEnded`,function(s){Wy(d);let h=H0();return Yy(h._dragEnded(s))}),yh()}if(r&2){let d=H0();Hw(`activeDate`,d.activeDate),dw(`selected`,d.selected)(`dateFilter`,d.dateFilter)(`maxDate`,d.maxDate)(`minDate`,d.minDate)(`dateClass`,d.dateClass)(`comparisonStart`,d.comparisonStart)(`comparisonEnd`,d.comparisonEnd)(`startDateAccessibleName`,d.startDateAccessibleName)(`endDateAccessibleName`,d.endDateAccessibleName)(`activeDrag`,d._activeDrag)}}function a(r,m){if(r&1){let d=L0();Hc(0,`mat-year-view`,5),$w(`activeDateChange`,function(s){Wy(d);let h=H0();return bx(h.activeDate,s)||(h.activeDate=s),Yy(s)}),vu(`monthSelected`,function(s){Wy(d);let h=H0();return Yy(h._monthSelectedInYearView(s))})(`selectedChange`,function(s){Wy(d);let h=H0();return Yy(h._goToDateInView(s,`month`))}),yh()}if(r&2){let d=H0();Hw(`activeDate`,d.activeDate),dw(`selected`,d.selected)(`dateFilter`,d.dateFilter)(`maxDate`,d.maxDate)(`minDate`,d.minDate)(`dateClass`,d.dateClass)}}function n(r,m){if(r&1){let d=L0();Hc(0,`mat-multi-year-view`,6),$w(`activeDateChange`,function(s){Wy(d);let h=H0();return bx(h.activeDate,s)||(h.activeDate=s),Yy(s)}),vu(`yearSelected`,function(s){Wy(d);let h=H0();return Yy(h._yearSelectedInMultiYearView(s))})(`selectedChange`,function(s){Wy(d);let h=H0();return Yy(h._goToDateInView(s,`year`))}),yh()}if(r&2){let d=H0();Hw(`activeDate`,d.activeDate),dw(`selected`,d.selected)(`dateFilter`,d.dateFilter)(`maxDate`,d.maxDate)(`minDate`,d.minDate)(`dateClass`,d.dateClass)}}return dh({type:i,selectors:[[`mat-calendar`]],viewQuery:function(m,d){if(m&1&&ww(Na,5)(Ra,5)(Fa,5),m&2){let l;Sh(l=Th())&&(d.monthView=l.first),Sh(l=Th())&&(d.yearView=l.first),Sh(l=Th())&&(d.multiYearView=l.first)}},hostAttrs:[1,`mat-calendar`],inputs:{headerComponent:`headerComponent`,startAt:`startAt`,startView:`startView`,selected:`selected`,minDate:`minDate`,maxDate:`maxDate`,dateFilter:`dateFilter`,dateClass:`dateClass`,comparisonStart:`comparisonStart`,comparisonEnd:`comparisonEnd`,startDateAccessibleName:`startDateAccessibleName`,endDateAccessibleName:`endDateAccessibleName`},outputs:{selectedChange:`selectedChange`,yearSelected:`yearSelected`,monthSelected:`monthSelected`,viewChanged:`viewChanged`,_userSelection:`_userSelection`,_userDragDrop:`_userDragDrop`},exportAs:[`matCalendar`],features:[Ax([La]),ln$1],decls:5,vars:2,consts:[[3,`cdkPortalOutlet`],[`cdkMonitorSubtreeFocus`,``,`tabindex`,`-1`,1,`mat-calendar-content`],[3,`activeDate`,`selected`,`dateFilter`,`maxDate`,`minDate`,`dateClass`,`comparisonStart`,`comparisonEnd`,`startDateAccessibleName`,`endDateAccessibleName`,`activeDrag`],[3,`activeDate`,`selected`,`dateFilter`,`maxDate`,`minDate`,`dateClass`],[3,`activeDateChange`,`_userSelection`,`dragStarted`,`dragEnded`,`activeDate`,`selected`,`dateFilter`,`maxDate`,`minDate`,`dateClass`,`comparisonStart`,`comparisonEnd`,`startDateAccessibleName`,`endDateAccessibleName`,`activeDrag`],[3,`activeDateChange`,`monthSelected`,`selectedChange`,`activeDate`,`selected`,`dateFilter`,`maxDate`,`minDate`,`dateClass`],[3,`activeDateChange`,`yearSelected`,`selectedChange`,`activeDate`,`selected`,`dateFilter`,`maxDate`,`minDate`,`dateClass`]],template:function(m,d){if(m&1&&(ew(0,e,0,0,`ng-template`,0),Hc(1,`div`,1),C0(2,t,1,11,`mat-month-view`,2)(3,a,1,6,`mat-year-view`,3)(4,n,1,6,`mat-multi-year-view`,3),yh()),m&2){let l;dw(`cdkPortalOutlet`,d._calendarHeaderPortal),QN(2),S0((l=d.currentView)===`month`?2:l===`year`?3:l===`multi-year`?4:-1)}},dependencies:[G,qe,Na,Ra,Fa],styles:[`.mat-calendar {
  display: block;
  line-height: normal;
  font-family: var(--%NS%mat-datepicker-calendar-text-font, var(--%NS%mat-sys-body-medium-font));
  font-size: var(--%NS%mat-datepicker-calendar-text-size, var(--%NS%mat-sys-body-medium-size));
}

.mat-calendar-header {
  padding: 8px 8px 0 8px;
}

.mat-calendar-content {
  padding: 0 8px 8px 8px;
  outline: none;
}

.mat-calendar-controls {
  display: flex;
  align-items: center;
  margin: 5% calc(4.7142857143% - 16px);
}

.mat-calendar-spacer {
  flex: 1 1 auto;
}

button.mat-calendar-period-button {
  min-width: 0;
  margin: 0 8px;
  font-size: var(--%NS%mat-datepicker-calendar-period-button-text-size, var(--%NS%mat-sys-title-small-size));
  font-weight: var(--%NS%mat-datepicker-calendar-period-button-text-weight, var(--%NS%mat-sys-title-small-weight));
  --%NS%mat-button-text-label-text-color: var(--%NS%mat-datepicker-calendar-period-button-text-color, var(--%NS%mat-sys-on-surface-variant));
}

.mat-calendar-arrow {
  display: inline-block;
  width: 10px;
  height: 5px;
  margin: 0 0 0 5px;
  vertical-align: middle;
  fill: var(--%NS%mat-datepicker-calendar-period-button-icon-color, var(--%NS%mat-sys-on-surface-variant));
}
.mat-calendar-arrow.mat-calendar-invert {
  transform: rotate(180deg);
}
[dir=rtl] .mat-calendar-arrow {
  margin: 0 5px 0 0;
}
@media (forced-colors: active) {
  .mat-calendar-arrow {
    fill: CanvasText;
  }
}

.mat-datepicker-content .mat-calendar-previous-button:not(.mat-mdc-button-disabled),
.mat-datepicker-content .mat-calendar-next-button:not(.mat-mdc-button-disabled) {
  color: var(--%NS%mat-datepicker-calendar-navigation-button-icon-color, var(--%NS%mat-sys-on-surface-variant));
}
[dir=rtl] .mat-calendar-previous-button,
[dir=rtl] .mat-calendar-next-button {
  transform: rotate(180deg);
}

.mat-calendar-table {
  border-spacing: 0;
  border-collapse: collapse;
  width: 100%;
}

.mat-calendar-table-header th {
  text-align: center;
  padding: 0 0 8px 0;
  color: var(--%NS%mat-datepicker-calendar-header-text-color, var(--%NS%mat-sys-on-surface-variant));
  font-size: var(--%NS%mat-datepicker-calendar-header-text-size, var(--%NS%mat-sys-title-small-size));
  font-weight: var(--%NS%mat-datepicker-calendar-header-text-weight, var(--%NS%mat-sys-title-small-weight));
}

.mat-calendar-table-header-divider {
  position: relative;
  height: 1px;
}
.mat-calendar-table-header-divider::after {
  content: "";
  position: absolute;
  top: 0;
  left: -8px;
  right: -8px;
  height: 1px;
  background: var(--%NS%mat-datepicker-calendar-header-divider-color, transparent);
}

.mat-calendar-body-cell-content::before {
  margin: calc(calc(var(--%NS%mat-focus-indicator-border-width, 3px) + 3px) * -1);
}

.mat-calendar-body-cell:focus-visible .mat-focus-indicator::before {
  content: "";
}
`],encapsulation:2})})()}return i})();var cn=new E(`mat-datepicker-scroll-strategy`,{providedIn:`root`,factory:()=>{let i=h(ae);return()=>Et(i)}});var pn=(()=>{class i{_elementRef=h(It);_animationsDisabled=hs();_changeDetectorRef=h(ar);_globalModel=h(Ie);_dateAdapter=h(o);_ngZone=h(Te);_rangeSelectionStrategy=h(Pa,{optional:!0});_stateChanges;_model;_eventCleanups;_animationFallback;_calendar;color;datepicker;comparisonStart=null;comparisonEnd=null;startDateAccessibleName=null;endDateAccessibleName=null;_isAbove=!1;_animationDone=new ne;_isAnimating=!1;_closeButtonText;_closeButtonFocused=!1;_actionsPortal=null;_dialogLabelId=null;constructor(){if(h(q).load(K),this._closeButtonText=h(rt).closeCalendarLabel,!this._animationsDisabled){let e=this._elementRef.nativeElement,t=h(un$1);this._eventCleanups=this._ngZone.runOutsideAngular(()=>[t.listen(e,`animationstart`,this._handleAnimationEvent),t.listen(e,`animationend`,this._handleAnimationEvent),t.listen(e,`animationcancel`,this._handleAnimationEvent)])}}ngAfterViewInit(){this._stateChanges=this.datepicker.stateChanges.subscribe(()=>{this._changeDetectorRef.markForCheck()}),this._calendar.focusActiveCell()}ngOnDestroy(){clearTimeout(this._animationFallback),this._eventCleanups?.forEach(e=>e()),this._stateChanges?.unsubscribe(),this._animationDone.complete()}_handleUserSelection(e){let t=this._model.selection,a=e.value,n=t instanceof O;if(n&&this._rangeSelectionStrategy){let r=this._rangeSelectionStrategy.selectionFinished(a,t,e.event);this._model.updateSelection(r,this)}else a&&(n||!this._dateAdapter.sameDate(a,t))&&this._model.add(a);(!this._model||this._model.isComplete())&&!this._actionsPortal&&this.datepicker.close()}_handleUserDragDrop(e){this._model.updateSelection(e.value,this)}_startExitAnimation(){this._elementRef.nativeElement.classList.add(`mat-datepicker-content-exit`),this._animationsDisabled?this._animationDone.next():(clearTimeout(this._animationFallback),this._animationFallback=setTimeout(()=>{this._isAnimating||this._animationDone.next()},200))}_handleAnimationEvent=e=>{let t=this._elementRef.nativeElement;e.target!==t||!e.animationName.startsWith(`_mat-datepicker-content`)||(clearTimeout(this._animationFallback),this._isAnimating=e.type===`animationstart`,t.classList.toggle(`mat-datepicker-content-animating`,this._isAnimating),this._isAnimating||this._animationDone.next())};_getSelected(){return this._model.selection}_applyPendingSelection(){this._model!==this._globalModel&&this._globalModel.updateSelection(this._model.selection,this)}_assignActions(e,t){this._model=e?this._globalModel.clone():this._globalModel,this._actionsPortal=e,t&&this._changeDetectorRef.detectChanges()}static ɵfac=function(t){return new(t||i)};static ɵcmp=(function(){function e(t,a){}return dh({type:i,selectors:[[`mat-datepicker-content`]],viewQuery:function(a,n){if(a&1&&ww(Bt,5),a&2){let r;Sh(r=Th())&&(n._calendar=r.first)}},hostAttrs:[1,`mat-datepicker-content`],hostVars:6,hostBindings:function(a,n){a&2&&(ux(n.color?`mat-`+n.color:``),Nw(`mat-datepicker-content-touch`,n.datepicker.touchUi)(`mat-datepicker-content-animations-enabled`,!n._animationsDisabled))},inputs:{color:`color`},exportAs:[`matDatepickerContent`],decls:5,vars:26,consts:[[`cdkTrapFocus`,``,`role`,`dialog`,1,`mat-datepicker-content-container`],[3,`yearSelected`,`monthSelected`,`viewChanged`,`_userSelection`,`_userDragDrop`,`id`,`startAt`,`startView`,`minDate`,`maxDate`,`dateFilter`,`headerComponent`,`selected`,`dateClass`,`comparisonStart`,`comparisonEnd`,`startDateAccessibleName`,`endDateAccessibleName`],[3,`cdkPortalOutlet`],[`type`,`button`,`matButton`,`elevated`,1,`mat-datepicker-close-button`,3,`focus`,`blur`,`click`,`color`]],template:function(a,n){a&1&&(Hc(0,`div`,0)(1,`mat-calendar`,1),vu(`yearSelected`,function(m){return n.datepicker._selectYear(m)})(`monthSelected`,function(m){return n.datepicker._selectMonth(m)})(`viewChanged`,function(m){return n.datepicker._viewChanged(m)})(`_userSelection`,function(m){return n._handleUserSelection(m)})(`_userDragDrop`,function(m){return n._handleUserDragDrop(m)}),yh(),ew(2,e,0,0,`ng-template`,2),Hc(3,`button`,3),vu(`focus`,function(){return n._closeButtonFocused=!0})(`blur`,function(){return n._closeButtonFocused=!1})(`click`,function(){return n.datepicker.close()}),Ex(4),yh()()),a&2&&(Nw(`mat-datepicker-content-container-with-custom-header`,n.datepicker.calendarHeaderComponent)(`mat-datepicker-content-container-with-actions`,n._actionsPortal),gu(`aria-modal`,!0)(`aria-labelledby`,n._dialogLabelId??void 0),QN(),ux(n.datepicker.panelClass),dw(`id`,n.datepicker.id)(`startAt`,n.datepicker.startAt)(`startView`,n.datepicker.startView)(`minDate`,n.datepicker._getMinDate())(`maxDate`,n.datepicker._getMaxDate())(`dateFilter`,n.datepicker._getDateFilter())(`headerComponent`,n.datepicker.calendarHeaderComponent)(`selected`,n._getSelected())(`dateClass`,n.datepicker.dateClass)(`comparisonStart`,n.comparisonStart)(`comparisonEnd`,n.comparisonEnd)(`startDateAccessibleName`,n.startDateAccessibleName)(`endDateAccessibleName`,n.endDateAccessibleName),QN(),dw(`cdkPortalOutlet`,n._actionsPortal),QN(),Nw(`cdk-visually-hidden`,!n._closeButtonFocused),dw(`color`,n.color||`primary`),QN(),Uw(n._closeButtonText))},dependencies:[dt,Bt,G,Mn],styles:[`@keyframes _mat-datepicker-content-dropdown-enter {
  from {
    opacity: 0;
    transform: scaleY(0.8);
  }
  to {
    opacity: 1;
    transform: none;
  }
}
@keyframes _mat-datepicker-content-dialog-enter {
  from {
    opacity: 0;
    transform: scale(0.8);
  }
  to {
    opacity: 1;
    transform: none;
  }
}
@keyframes _mat-datepicker-content-exit {
  from {
    opacity: 1;
  }
  to {
    opacity: 0;
  }
}
.mat-datepicker-content {
  display: block;
  background-color: var(--%NS%mat-datepicker-calendar-container-background-color, var(--%NS%mat-sys-surface-container-high));
  color: var(--%NS%mat-datepicker-calendar-container-text-color, var(--%NS%mat-sys-on-surface));
  box-shadow: var(--%NS%mat-datepicker-calendar-container-elevation-shadow, 0px 0px 0px 0px rgba(0, 0, 0, 0.2), 0px 0px 0px 0px rgba(0, 0, 0, 0.14), 0px 0px 0px 0px rgba(0, 0, 0, 0.12));
  border-radius: var(--%NS%mat-datepicker-calendar-container-shape, var(--%NS%mat-sys-corner-large));
}
.mat-datepicker-content.mat-datepicker-content-animations-enabled {
  animation: _mat-datepicker-content-dropdown-enter 120ms cubic-bezier(0, 0, 0.2, 1);
}
.mat-datepicker-content .mat-calendar {
  width: 296px;
  height: 354px;
}
.mat-datepicker-content .mat-datepicker-content-container-with-custom-header .mat-calendar {
  height: auto;
}
.mat-datepicker-content .mat-datepicker-close-button {
  position: absolute;
  top: 100%;
  left: 0;
  margin-top: 8px;
}
.mat-datepicker-content-animating .mat-datepicker-content .mat-datepicker-close-button {
  display: none;
}

.mat-datepicker-content-container {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}

.mat-datepicker-content-touch {
  display: block;
  max-height: 80vh;
  box-shadow: var(--%NS%mat-datepicker-calendar-container-touch-elevation-shadow, 0px 0px 0px 0px rgba(0, 0, 0, 0.2), 0px 0px 0px 0px rgba(0, 0, 0, 0.14), 0px 0px 0px 0px rgba(0, 0, 0, 0.12));
  border-radius: var(--%NS%mat-datepicker-calendar-container-touch-shape, var(--%NS%mat-sys-corner-extra-large));
  position: relative;
  overflow: visible;
  min-height: fit-content;
}
.mat-datepicker-content-touch.mat-datepicker-content-animations-enabled {
  animation: _mat-datepicker-content-dialog-enter 150ms cubic-bezier(0, 0, 0.2, 1);
}
.mat-datepicker-content-touch .mat-datepicker-content-container {
  min-height: fit-content;
  max-height: 788px;
  min-width: 250px;
  max-width: 750px;
}
.mat-datepicker-content-touch .mat-calendar {
  width: 100%;
  height: auto;
}

.mat-datepicker-content-exit.mat-datepicker-content-animations-enabled {
  animation: _mat-datepicker-content-exit 100ms linear;
}

@media all and (orientation: landscape) {
  .mat-datepicker-content-touch .mat-datepicker-content-container {
    width: 64vh;
    height: 80vh;
  }
}
@media all and (orientation: portrait) {
  .mat-datepicker-content-touch .mat-datepicker-content-container {
    width: 80vw;
    height: 100vw;
  }
}
`],encapsulation:2})})()}return i})();var Oa=(()=>{class i{_injector=h(ae);_viewContainerRef=h(An);_dateAdapter=h(o,{optional:!0});_dir=h(U$1,{optional:!0});_model=h(Ie);_animationsDisabled=hs();_scrollStrategy=h(cn);_inputStateChanges=re.EMPTY;_document=h(Z$1);calendarHeaderComponent;get startAt(){return this._startAt||(this.datepickerInput?this.datepickerInput.getStartValue():null)}set startAt(e){this._startAt=this._dateAdapter.getValidDateOrNull(this._dateAdapter.deserialize(e))}_startAt=null;startView=`month`;get color(){return this._color||(this.datepickerInput?this.datepickerInput.getThemePalette():void 0)}set color(e){this._color=e}_color;touchUi=!1;get disabled(){return this._disabled===void 0&&this.datepickerInput?this.datepickerInput.disabled:!!this._disabled}set disabled(e){e!==this._disabled&&(this._disabled=e,this.stateChanges.next(void 0))}_disabled;xPosition=`start`;yPosition=`below`;restoreFocus=!0;yearSelected=new Pe;monthSelected=new Pe;viewChanged=new Pe(!0);dateClass;openedStream=new Pe;closedStream=new Pe;get panelClass(){return this._panelClass}set panelClass(e){this._panelClass=m(e)}_panelClass;get opened(){return this._opened}set opened(e){e?this.open():this.close()}_opened=!1;id=h(U).getId(`mat-datepicker-`);_getMinDate(){return this.datepickerInput&&this.datepickerInput.min}_getMaxDate(){return this.datepickerInput&&this.datepickerInput.max}_getDateFilter(){return this.datepickerInput&&this.datepickerInput.dateFilter}_overlayRef=null;_componentRef=null;_focusedElementBeforeOpen=null;_backdropHarnessClass=`${this.id}-backdrop`;_actionsPortal=null;datepickerInput;stateChanges=new ne;_changeDetectorRef=h(ar);constructor(){this._dateAdapter,this._model.selectionChanged.subscribe(()=>{this._changeDetectorRef.markForCheck()})}ngOnChanges(e){let t=e.xPosition||e.yPosition;if(t&&!t.firstChange&&this._overlayRef){let a=this._overlayRef.getConfig().positionStrategy;a instanceof pt&&(this._setConnectedPositions(a),this.opened&&this._overlayRef.updatePosition())}this.stateChanges.next(void 0)}ngOnDestroy(){this._destroyOverlay(),this.close(),this._inputStateChanges.unsubscribe(),this.stateChanges.complete()}select(e){this._model.add(e)}_selectYear(e){this.yearSelected.emit(e)}_selectMonth(e){this.monthSelected.emit(e)}_viewChanged(e){this.viewChanged.emit(e)}registerInput(e){return this.datepickerInput,this._inputStateChanges.unsubscribe(),this.datepickerInput=e,this._inputStateChanges=e.stateChanges.subscribe(()=>this.stateChanges.next(void 0)),this._model}registerActions(e){this._actionsPortal,this._actionsPortal=e,this._componentRef?.instance._assignActions(e,!0)}removeActions(e){e===this._actionsPortal&&(this._actionsPortal=null,this._componentRef?.instance._assignActions(null,!0))}open(){this._opened||this.disabled||this._componentRef?.instance._isAnimating||(this.datepickerInput,this._focusedElementBeforeOpen=$(),this._openOverlay(),this._opened=!0,this.openedStream.emit())}close(){if(!this._opened||this._componentRef?.instance._isAnimating)return;let e=this.restoreFocus&&this._focusedElementBeforeOpen&&typeof this._focusedElementBeforeOpen.focus==`function`,t=()=>{this._opened&&(this._opened=!1,this.closedStream.emit())};if(this._componentRef){let{instance:a,location:n}=this._componentRef;a._animationDone.pipe(pt$1(1)).subscribe(()=>{let r=this._document.activeElement;e&&(!r||r===this._document.activeElement||n.nativeElement.contains(r))&&this._focusedElementBeforeOpen.focus(),this._focusedElementBeforeOpen=null,this._destroyOverlay()}),a._startExitAnimation()}e?setTimeout(t):t()}_applyPendingSelection(){this._componentRef?.instance?._applyPendingSelection()}_forwardContentValues(e){e.datepicker=this,e.color=this.color,e._dialogLabelId=this.datepickerInput.getOverlayLabelId(),e._assignActions(this._actionsPortal,!1)}_openOverlay(){this._destroyOverlay();let e=this.touchUi,t=new R(pn,this._viewContainerRef),a=this._overlayRef=At(this._injector,new Z({positionStrategy:e?this._getDialogStrategy():this._getDropdownStrategy(),hasBackdrop:!0,backdropClass:[e?`cdk-overlay-dark-backdrop`:`mat-overlay-transparent-backdrop`,this._backdropHarnessClass],direction:this._dir||`ltr`,scrollStrategy:e?ve(this._injector):this._scrollStrategy(),panelClass:`mat-datepicker-${e?`dialog`:`popup`}`,disableAnimations:this._animationsDisabled}));this._getCloseStream(a).subscribe(n=>{n&&n.preventDefault(),this.close()}),a.keydownEvents().subscribe(n=>{let r=n.keyCode;(r===38||r===40||r===37||r===39||r===33||r===34)&&n.preventDefault()}),this._componentRef=a.attach(t),this._forwardContentValues(this._componentRef.instance),e||vs(()=>{a.updatePosition()},{injector:this._injector})}_destroyOverlay(){this._overlayRef&&(this._overlayRef.dispose(),this._overlayRef=this._componentRef=null)}_getDialogStrategy(){return Se(this._injector).centerHorizontally().centerVertically()}_getDropdownStrategy(){let e=Mt$1(this._injector,this.datepickerInput.getConnectedOverlayOrigin()).withTransformOriginOn(`.mat-datepicker-content`).withFlexibleDimensions(!1).withViewportMargin(8).withLockedPosition();return this._setConnectedPositions(e)}_setConnectedPositions(e){let t=this.xPosition===`end`?`end`:`start`,a=t===`start`?`end`:`start`,n=this.yPosition===`above`?`bottom`:`top`,r=n===`top`?`bottom`:`top`;return e.withPositions([{originX:t,originY:r,overlayX:t,overlayY:n},{originX:t,originY:n,overlayX:t,overlayY:r},{originX:a,originY:r,overlayX:a,overlayY:n},{originX:a,originY:n,overlayX:a,overlayY:r}])}_getCloseStream(e){let t=[`ctrlKey`,`shiftKey`,`metaKey`];return JT(e.backdropClick(),e.detachments(),e.keydownEvents().pipe(ke(a=>a.keyCode===27&&!ie(a)||this.datepickerInput&&ie(a,`altKey`)&&a.keyCode===38&&t.every(n=>!ie(a,n)))))}static ɵfac=function(t){return new(t||i)};static ɵdir=ct({type:i,inputs:{calendarHeaderComponent:`calendarHeaderComponent`,startAt:`startAt`,startView:`startView`,color:`color`,touchUi:[2,`touchUi`,`touchUi`,On],disabled:[2,`disabled`,`disabled`,On],xPosition:`xPosition`,yPosition:`yPosition`,restoreFocus:[2,`restoreFocus`,`restoreFocus`,On],dateClass:`dateClass`,panelClass:`panelClass`,opened:[2,`opened`,`opened`,On]},outputs:{yearSelected:`yearSelected`,monthSelected:`monthSelected`,viewChanged:`viewChanged`,openedStream:`opened`,closedStream:`closed`},features:[ln$1]})}return i})();var gr=(()=>{class i extends Oa{static ɵfac=(()=>{let e;return function(a){return(e||(e=OE(i)))(a||i)}})();static ɵcmp=dh({type:i,selectors:[[`mat-datepicker`]],exportAs:[`matDatepicker`],features:[Ax([La,{provide:Oa,useExisting:i}]),XI],decls:0,vars:0,template:function(t,a){},encapsulation:2})}return i})();var _e=class{target;targetElement;value=null;constructor(o,e){this.target=o,this.targetElement=e,this.value=this.target.value}};var un=(()=>{class i{_elementRef=h(It);_dateAdapter=h(o,{optional:!0});_dateFormats=h(c,{optional:!0});_isInitialized=!1;get value(){return this._model?this._getValueFromModel(this._model.selection):this._pendingValue}set value(e){this._assignValueProgrammatically(e,!0)}_model;get disabled(){return!!this._disabled||this._parentDisabled()}set disabled(e){let t=e,a=this._elementRef.nativeElement;this._disabled!==t&&(this._disabled=t,this.stateChanges.next(void 0)),t&&this._isInitialized&&a.blur&&a.blur()}_disabled;dateChange=new Pe;dateInput=new Pe;stateChanges=new ne;_onTouched=()=>{};_validatorOnChange=()=>{};_cvaOnChange=()=>{};_valueChangesSubscription=re.EMPTY;_localeSubscription=re.EMPTY;_pendingValue=null;_parseValidator=()=>this._lastValueValid?null:{matDatepickerParse:{text:this._elementRef.nativeElement.value}};_filterValidator=e=>{let t=this._dateAdapter.getValidDateOrNull(this._dateAdapter.deserialize(e.value));return!t||this._matchesFilter(t)?null:{matDatepickerFilter:!0}};_minValidator=e=>{let t=this._dateAdapter.getValidDateOrNull(this._dateAdapter.deserialize(e.value)),a=this._getMinDate();return!a||!t||this._dateAdapter.compareDate(a,t)<=0?null:{matDatepickerMin:{min:a,actual:t}}};_maxValidator=e=>{let t=this._dateAdapter.getValidDateOrNull(this._dateAdapter.deserialize(e.value)),a=this._getMaxDate();return!a||!t||this._dateAdapter.compareDate(a,t)>=0?null:{matDatepickerMax:{max:a,actual:t}}};_getValidators(){return[this._parseValidator,this._minValidator,this._maxValidator,this._filterValidator]}_registerModel(e){this._model=e,this._valueChangesSubscription.unsubscribe(),this._pendingValue&&this._assignValue(this._pendingValue),this._valueChangesSubscription=this._model.selectionChanged.subscribe(t=>{if(this._shouldHandleChangeEvent(t)){let a=this._getValueFromModel(t.selection);this._lastValueValid=this._isValidValue(a),this._cvaOnChange(a),this._onTouched(),this._formatValue(a),this.dateInput.emit(new _e(this,this._elementRef.nativeElement)),this.dateChange.emit(new _e(this,this._elementRef.nativeElement))}})}_lastValueValid=!1;constructor(){this._localeSubscription=this._dateAdapter.localeChanges.subscribe(()=>{this._assignValueProgrammatically(this.value,!0)})}ngAfterViewInit(){this._isInitialized=!0}ngOnChanges(e){mn(e,this._dateAdapter)&&this.stateChanges.next(void 0)}ngOnDestroy(){this._valueChangesSubscription.unsubscribe(),this._localeSubscription.unsubscribe(),this.stateChanges.complete()}registerOnValidatorChange(e){this._validatorOnChange=e}validate(e){return this._validator?this._validator(e):null}writeValue(e){this._assignValueProgrammatically(e,e!==this.value)}registerOnChange(e){this._cvaOnChange=e}registerOnTouched(e){this._onTouched=e}setDisabledState(e){this.disabled=e}_onKeydown(e){ie(e,`altKey`)&&e.keyCode===40&&[`ctrlKey`,`shiftKey`,`metaKey`].every(n=>!ie(e,n))&&!this._elementRef.nativeElement.readOnly&&(this._openPopup(),e.preventDefault())}_onInput(e){let t=e.target.value,a=this._lastValueValid,n=this._dateAdapter.parse(t,this._dateFormats.parse.dateInput);this._lastValueValid=this._isValidValue(n),n=this._dateAdapter.getValidDateOrNull(n);let r=!this._dateAdapter.sameDate(n,this.value);!n||r?this._cvaOnChange(n):t&&!this.value&&this._cvaOnChange(n),!r&&a!==this._lastValueValid&&this._validatorOnChange(),r&&(this._assignValue(n),this.dateInput.emit(new _e(this,this._elementRef.nativeElement)))}_onChange(){this.dateChange.emit(new _e(this,this._elementRef.nativeElement))}_onBlur(){this.value&&this._formatValue(this.value),this._onTouched()}_formatValue(e){this._elementRef.nativeElement.value=e!=null?this._dateAdapter.format(e,this._dateFormats.display.dateInput):``}_assignValue(e){this._model?(this._assignValueToModel(e),this._pendingValue=null):this._pendingValue=e}_isValidValue(e){return!e||this._dateAdapter.isValid(e)}_parentDisabled(){return!1}_assignValueProgrammatically(e,t){e=this._dateAdapter.deserialize(e),this._lastValueValid=this._isValidValue(e),e=this._dateAdapter.getValidDateOrNull(e),this._assignValue(e),t&&this._formatValue(e)}_matchesFilter(e){let t=this._getDateFilter();return!t||t(e)}static ɵfac=function(t){return new(t||i)};static ɵdir=ct({type:i,inputs:{value:`value`,disabled:[2,`disabled`,`disabled`,On]},outputs:{dateChange:`dateChange`,dateInput:`dateInput`},features:[ln$1]})}return i})();function mn(i,o){let e=Object.keys(i);for(let t of e){let{previousValue:a,currentValue:n}=i[t];if(o.isDateInstance(a)&&o.isDateInstance(n)){if(!o.sameDate(a,n))return!0}else return!0}return!1}var hn={provide:F$1,useExisting:Ba$1(()=>Ha),multi:!0};var _n={provide:f,useExisting:Ba$1(()=>Ha),multi:!0};var Ha=(()=>{class i extends un{_formField=h(Nt$1,{optional:!0});_closedSubscription=re.EMPTY;_openedSubscription=re.EMPTY;set matDatepicker(e){e&&(this._datepicker=e,this._ariaOwns.set(e.opened?e.id:null),this._closedSubscription=e.closedStream.subscribe(()=>{this._onTouched(),this._ariaOwns.set(null)}),this._openedSubscription=e.openedStream.subscribe(()=>{this._ariaOwns.set(e.id)}),this._registerModel(e.registerInput(this)))}_datepicker;_ariaOwns=le(null);get min(){return this._min}set min(e){let t=this._dateAdapter.getValidDateOrNull(this._dateAdapter.deserialize(e));this._dateAdapter.sameDate(t,this._min)||(this._min=t,this._validatorOnChange())}_min=null;get max(){return this._max}set max(e){let t=this._dateAdapter.getValidDateOrNull(this._dateAdapter.deserialize(e));this._dateAdapter.sameDate(t,this._max)||(this._max=t,this._validatorOnChange())}_max=null;get dateFilter(){return this._dateFilter}set dateFilter(e){let t=this._matchesFilter(this.value);this._dateFilter=e,this._matchesFilter(this.value)!==t&&this._validatorOnChange()}_dateFilter;_validator=null;constructor(){super(),this._validator=_e$1.compose(super._getValidators())}getConnectedOverlayOrigin(){return this._formField?this._formField.getConnectedOverlayOrigin():this._elementRef}getOverlayLabelId(){return this._formField?this._formField.getLabelId():this._elementRef.nativeElement.getAttribute(`aria-labelledby`)}getThemePalette(){return this._formField?this._formField.color:void 0}getStartValue(){return this.value}ngOnDestroy(){super.ngOnDestroy(),this._closedSubscription.unsubscribe(),this._openedSubscription.unsubscribe()}_openPopup(){this._datepicker&&this._datepicker.open()}_getValueFromModel(e){return e}_assignValueToModel(e){this._model&&this._model.updateSelection(e,this)}_getMinDate(){return this._min}_getMaxDate(){return this._max}_getDateFilter(){return this._dateFilter}_shouldHandleChangeEvent(e){return e.source!==this}static ɵfac=function(t){return new(t||i)};static ɵdir=ct({type:i,selectors:[[`input`,`matDatepicker`,``]],hostAttrs:[1,`mat-datepicker-input`],hostVars:6,hostBindings:function(t,a){t&1&&vu(`input`,function(r){return a._onInput(r)})(`change`,function(){return a._onChange()})(`blur`,function(){return a._onBlur()})(`keydown`,function(r){return a._onKeydown(r)}),t&2&&(vw(`disabled`,a.disabled),gu(`aria-haspopup`,a._datepicker?`dialog`:null)(`aria-owns`,a._ariaOwns())(`min`,a.min?a._dateAdapter.toIso8601(a.min):null)(`max`,a.max?a._dateAdapter.toIso8601(a.max):null)(`data-mat-calendar`,a._datepicker?a._datepicker.id:null))},inputs:{matDatepicker:`matDatepicker`,min:`min`,max:`max`,dateFilter:[0,`matDatepickerFilter`,`dateFilter`]},exportAs:[`matDatepickerInput`],features:[Ax([hn,_n,{provide:_,useExisting:i}]),XI]})}return i})();var ee=w(Tm());var Ua=w(Ia());var qa=w($a());var Qa=w(ja());var Ga=w(Va());var gn=new E(`MAT_DAYJS_DATE_ADAPTER_OPTIONS`,{providedIn:`root`,factory:fn});function fn(){return{useUtc:!1}}function Ka(i,o){let e=Array(i);for(let t=0;t<i;t++)e[t]=o(t);return e}var Wa=class extends o{constructor(o,e){super(),this.dateLocale=o,this.options=e,this.initializeParser(o)}setLocale(o){super.setLocale(o);let e=this.dayJs().localeData();this.localeData={firstDayOfWeek:e.firstDayOfWeek(),longMonths:e.months(),shortMonths:e.monthsShort(),dates:Ka(31,t=>this.createDate(2017,0,t+1).format(`D`)),longDaysOfWeek:Ka(7,t=>this.dayJs().set(`day`,t).format(`dddd`)),shortDaysOfWeek:e.weekdaysShort(),narrowDaysOfWeek:e.weekdaysMin()}}getYear(o){return this.dayJs(o).year()}getMonth(o){return this.dayJs(o).month()}getDate(o){return this.dayJs(o).date()}getDayOfWeek(o){return this.dayJs(o).day()}getMonthNames(o){return o===`long`?this.localeData.longMonths:this.localeData.shortMonths}getDateNames(){return this.localeData.dates}getDayOfWeekNames(o){return o===`long`?this.localeData.longDaysOfWeek:o===`short`?this.localeData.shortDaysOfWeek:this.localeData.narrowDaysOfWeek}getYearName(o){return this.dayJs(o).format(`YYYY`)}getFirstDayOfWeek(){return this.localeData.firstDayOfWeek}getNumDaysInMonth(o){return this.dayJs(o).daysInMonth()}clone(o){return o.clone()}createDate(o,e,t){return this.dayJs().set(`year`,o).set(`month`,e).set(`date`,t)}today(){return this.dayJs()}parse(o,e){return o&&typeof o==`string`?this.dayJs(o,e,this.locale):o?this.dayJs(o).locale(this.locale):null}format(o,e){if(!this.isValid(o))throw Error(`DayjsDateAdapter: Cannot format invalid date.`);return o.locale(this.locale).format(e)}addCalendarYears(o,e){return o.add(e,`year`)}addCalendarMonths(o,e){return o.add(e,`month`)}addCalendarDays(o,e){return o.add(e,`day`)}toIso8601(o){return o.toISOString()}deserialize(o){let e;if(o instanceof Date)e=this.dayJs(o);else if(this.isDateInstance(o))return this.clone(o);if(typeof o==`string`){if(!o)return null;e=this.dayJs(o).toISOString()}return e&&this.isValid(e)?this.dayJs(e):super.deserialize(o)}isDateInstance(o){return ee.default.isDayjs(o)}isValid(o){return this.dayJs(o).isValid()}invalid(){return this.dayJs(null)}dayJs(o,e,t){return this.shouldUseUtc?(0,ee.default)(o,{format:e,locale:t,utc:this.shouldUseUtc},t).utc():(0,ee.default)(o,{format:e,locale:t},t)}get shouldUseUtc(){let{useUtc:o}=this.options||{};return!!o}initializeParser(o){this.shouldUseUtc&&ee.default.extend(Ga.default),ee.default.extend(Qa.default),ee.default.extend(Ua.default),ee.default.extend(qa.default),this.setLocale(o)}};Wa=pj([hj(0,DM()),hj(0,EM(d)),hj(1,DM()),hj(1,EM(gn))],Wa);export{gn as a,Wa as i,Ia as n,gr as o,Va as r,Ha as t};

//# debugId=333c860d-f471-5d3f-a19c-e82082b5902d
