
!function(){try{var e="undefined"!=typeof window?window:"undefined"!=typeof global?global:"undefined"!=typeof globalThis?globalThis:"undefined"!=typeof self?self:{},n=(new e.Error).stack;n&&(e._sentryDebugIds=e._sentryDebugIds||{},e._sentryDebugIds[n]="6416b1bb-2cea-505e-85f2-65fa9492270f")}catch(e){}}();
import{n as ce,r as fe}from"./chunk-Ca7xltcw.js";import{n as St}from"./chunk-BdzYBu3L.js";import{t as s}from"./chunk-DmdumGvj.js";import{a as M,d as k,f as p,l as f,n as E,o as O,p as qn}from"./chunk-BamIOdqc.js";import{n as z,t as V}from"./chunk-Bzh6u3-e.js";import{f as gt}from"./chunk-D70NooL-.js";import{t as Y}from"./chunk-BkUxV5E-.js";import{c as Qi,m as lo}from"./chunk-Ba2iBtNy.js";import{C as E$1,Dn as Yy,Ei as ux,Et as Nw,Fr as ku,K as Hc,Mt as Pe$1,Nn as _0,O as Eh,Oi as vh,On as Z,Ot as OD,Pt as QN,Q as Hx,Qt as Te$1,Rn as _h,St as M0,T as EL,Ti as un,Tt as N0,Ui as yh,Un as ar,Ur as mh,Ut as S0,Vi as xu,Vt as Re$1,W as H0,Wr as mu,Xr as ng,br as h,c as Bw,gt as L0,hn as Wy,hr as g5,i as $x,j as Ex,ji as vu,l as Bx,mr as fw,nr as dw,on as Vk,rn as Uw,rt as It,tr as dh,u as C0,wn as Y0,x as Du,xn as Xk,yr as gu}from"./chunk-BmFrIUMU.js";var Se=new E$1(`MAT_PROGRESS_BAR_DEFAULT_OPTIONS`);var we=(()=>{class n{_elementRef=h(It);_ngZone=h(Te$1);_changeDetectorRef=h(ar);_renderer=h(un);_cleanupTransitionEnd;constructor(){let e=gt(),t=h(Se,{optional:!0});this._isNoopAnimation=e===`di-disabled`,e===`reduced-motion`&&this._elementRef.nativeElement.classList.add(`mat-progress-bar-reduced-motion`),t&&(t.color&&(this.color=this._defaultColor=t.color),this.mode=t.mode||this.mode)}_isNoopAnimation;get color(){return this._color||this._defaultColor}set color(e){this._color=e}_color;_defaultColor=`primary`;get value(){return this._value}set value(e){this._value=xe(e||0),this._changeDetectorRef.markForCheck()}_value=0;get bufferValue(){return this._bufferValue||0}set bufferValue(e){this._bufferValue=xe(e||0),this._changeDetectorRef.markForCheck()}_bufferValue=0;animationEnd=new Pe$1;get mode(){return this._mode}set mode(e){this._mode=e,this._changeDetectorRef.markForCheck()}_mode=`determinate`;ngAfterViewInit(){this._ngZone.runOutsideAngular(()=>{this._cleanupTransitionEnd=this._renderer.listen(this._elementRef.nativeElement,`transitionend`,this._transitionendHandler)})}ngOnDestroy(){this._cleanupTransitionEnd?.()}_getPrimaryBarTransform(){return`scaleX(${this._isIndeterminate()?1:this.value/100})`}_getBufferBarFlexBasis(){return`${this.mode===`buffer`?this.bufferValue:100}%`}_isIndeterminate(){return this.mode===`indeterminate`||this.mode===`query`}_transitionendHandler=e=>{this.animationEnd.observers.length===0||!e.target||!e.target.classList.contains(`mdc-linear-progress__primary-bar`)||(this.mode===`determinate`||this.mode===`buffer`)&&this._ngZone.run(()=>this.animationEnd.next({value:this.value}))};static ɵfac=function(t){return new(t||n)};static ɵcmp=(function(){function e(t,i){t&1&&fw(0,`div`,2)}return dh({type:n,selectors:[[`mat-progress-bar`]],hostAttrs:[`role`,`progressbar`,`aria-valuemin`,`0`,`aria-valuemax`,`100`,`tabindex`,`-1`,1,`mat-mdc-progress-bar`,`mdc-linear-progress`],hostVars:10,hostBindings:function(i,l){i&2&&(gu(`aria-valuenow`,l._isIndeterminate()?null:l.value)(`mode`,l.mode),ux(`mat-`+l.color),Nw(`_mat-animation-noopable`,l._isNoopAnimation)(`mdc-linear-progress--animation-ready`,!l._isNoopAnimation)(`mdc-linear-progress--indeterminate`,l._isIndeterminate()))},inputs:{color:`color`,value:[2,`value`,`value`,ng],bufferValue:[2,`bufferValue`,`bufferValue`,ng],mode:`mode`},outputs:{animationEnd:`animationEnd`},exportAs:[`matProgressBar`],decls:7,vars:5,consts:[[`aria-hidden`,`true`,1,`mdc-linear-progress__buffer`],[1,`mdc-linear-progress__buffer-bar`],[1,`mdc-linear-progress__buffer-dots`],[`aria-hidden`,`true`,1,`mdc-linear-progress__bar`,`mdc-linear-progress__primary-bar`],[1,`mdc-linear-progress__bar-inner`],[`aria-hidden`,`true`,1,`mdc-linear-progress__bar`,`mdc-linear-progress__secondary-bar`]],template:function(i,l){i&1&&(vh(0,`div`,0),fw(1,`div`,1),C0(2,e,1,0,`div`,2),Eh(),vh(3,`div`,3),fw(4,`span`,4),Eh(),vh(5,`div`,5),fw(6,`span`,4),Eh()),i&2&&(QN(),Du(`flex-basis`,l._getBufferBarFlexBasis()),QN(),S0(l.mode===`buffer`?2:-1),QN(),Du(`transform`,l._getPrimaryBarTransform()))},styles:[`.mat-mdc-progress-bar {
  --%NS%mat-progress-bar-animation-multiplier: 1;
  display: block;
  text-align: start;
}
.mat-mdc-progress-bar[mode=query] {
  transform: scaleX(-1);
}
.mat-mdc-progress-bar._mat-animation-noopable .mdc-linear-progress__buffer-dots,
.mat-mdc-progress-bar._mat-animation-noopable .mdc-linear-progress__primary-bar,
.mat-mdc-progress-bar._mat-animation-noopable .mdc-linear-progress__secondary-bar,
.mat-mdc-progress-bar._mat-animation-noopable .mdc-linear-progress__bar-inner.mdc-linear-progress__bar-inner {
  animation: none;
}
.mat-mdc-progress-bar._mat-animation-noopable .mdc-linear-progress__primary-bar,
.mat-mdc-progress-bar._mat-animation-noopable .mdc-linear-progress__buffer-bar {
  transition: transform 1ms;
}

.mat-progress-bar-reduced-motion {
  --%NS%mat-progress-bar-animation-multiplier: 2;
}

.mdc-linear-progress {
  position: relative;
  width: 100%;
  transform: translateZ(0);
  outline: 1px solid transparent;
  overflow-x: hidden;
  transition: opacity 250ms 0ms cubic-bezier(0.4, 0, 0.6, 1);
  height: max(var(--%NS%mat-progress-bar-track-height, 4px), var(--%NS%mat-progress-bar-active-indicator-height, 4px));
}
@media (forced-colors: active) {
  .mdc-linear-progress {
    outline-color: CanvasText;
  }
}

.mdc-linear-progress__bar {
  position: absolute;
  top: 0;
  bottom: 0;
  margin: auto 0;
  width: 100%;
  animation: none;
  transform-origin: top left;
  transition: transform 250ms 0ms cubic-bezier(0.4, 0, 0.6, 1);
  height: var(--%NS%mat-progress-bar-active-indicator-height, 4px);
}
.mdc-linear-progress--indeterminate .mdc-linear-progress__bar {
  transition: none;
}
[dir=rtl] .mdc-linear-progress__bar {
  right: 0;
  transform-origin: center right;
}

.mdc-linear-progress__bar-inner {
  display: inline-block;
  position: absolute;
  width: 100%;
  animation: none;
  border-top-style: solid;
  border-color: var(--%NS%mat-progress-bar-active-indicator-color, var(--%NS%mat-sys-primary));
  border-top-width: var(--%NS%mat-progress-bar-active-indicator-height, 4px);
}

.mdc-linear-progress__buffer {
  display: flex;
  position: absolute;
  top: 0;
  bottom: 0;
  margin: auto 0;
  width: 100%;
  overflow: hidden;
  height: var(--%NS%mat-progress-bar-track-height, 4px);
  border-radius: var(--%NS%mat-progress-bar-track-shape, var(--%NS%mat-sys-corner-none));
}

.mdc-linear-progress__buffer-dots {
  background-image: radial-gradient(circle, var(--%NS%mat-progress-bar-track-color, var(--%NS%mat-sys-surface-variant)) calc(var(--%NS%mat-progress-bar-track-height, 4px) / 2), transparent 0);
  background-repeat: repeat-x;
  background-size: calc(calc(var(--%NS%mat-progress-bar-track-height, 4px) / 2) * 5);
  background-position: left;
  flex: auto;
  transform: rotate(180deg);
  animation: mdc-linear-progress-buffering calc(250ms * var(--%NS%mat-progress-bar-animation-multiplier)) infinite linear;
}
@media (forced-colors: active) {
  .mdc-linear-progress__buffer-dots {
    background-color: ButtonBorder;
  }
}
[dir=rtl] .mdc-linear-progress__buffer-dots {
  animation: mdc-linear-progress-buffering-reverse calc(250ms * var(--%NS%mat-progress-bar-animation-multiplier)) infinite linear;
  transform: rotate(0);
}

.mdc-linear-progress__buffer-bar {
  flex: 0 1 100%;
  transition: flex-basis 250ms 0ms cubic-bezier(0.4, 0, 0.6, 1);
  background-color: var(--%NS%mat-progress-bar-track-color, var(--%NS%mat-sys-surface-variant));
}

.mdc-linear-progress__primary-bar {
  transform: scaleX(0);
}
.mdc-linear-progress--indeterminate .mdc-linear-progress__primary-bar {
  left: -145.166611%;
}
.mdc-linear-progress--indeterminate.mdc-linear-progress--animation-ready .mdc-linear-progress__primary-bar {
  animation: mdc-linear-progress-primary-indeterminate-translate calc(2s * var(--%NS%mat-progress-bar-animation-multiplier)) infinite linear;
}
.mdc-linear-progress--indeterminate.mdc-linear-progress--animation-ready .mdc-linear-progress__primary-bar > .mdc-linear-progress__bar-inner {
  animation: mdc-linear-progress-primary-indeterminate-scale calc(2s * var(--%NS%mat-progress-bar-animation-multiplier)) infinite linear;
}
[dir=rtl] .mdc-linear-progress.mdc-linear-progress--animation-ready .mdc-linear-progress__primary-bar {
  animation-name: mdc-linear-progress-primary-indeterminate-translate-reverse;
}
[dir=rtl] .mdc-linear-progress.mdc-linear-progress--indeterminate .mdc-linear-progress__primary-bar {
  right: -145.166611%;
  left: auto;
}

.mdc-linear-progress__secondary-bar {
  display: none;
}
.mdc-linear-progress--indeterminate .mdc-linear-progress__secondary-bar {
  left: -54.888891%;
  display: block;
}
.mdc-linear-progress--indeterminate.mdc-linear-progress--animation-ready .mdc-linear-progress__secondary-bar {
  animation: mdc-linear-progress-secondary-indeterminate-translate calc(2s * var(--%NS%mat-progress-bar-animation-multiplier)) infinite linear;
}
.mdc-linear-progress--indeterminate.mdc-linear-progress--animation-ready .mdc-linear-progress__secondary-bar > .mdc-linear-progress__bar-inner {
  animation: mdc-linear-progress-secondary-indeterminate-scale calc(2s * var(--%NS%mat-progress-bar-animation-multiplier)) infinite linear;
}
[dir=rtl] .mdc-linear-progress.mdc-linear-progress--animation-ready .mdc-linear-progress__secondary-bar {
  animation-name: mdc-linear-progress-secondary-indeterminate-translate-reverse;
}
[dir=rtl] .mdc-linear-progress.mdc-linear-progress--indeterminate .mdc-linear-progress__secondary-bar {
  right: -54.888891%;
  left: auto;
}

@keyframes mdc-linear-progress-buffering {
  from {
    transform: rotate(180deg) translateX(calc(var(--%NS%mat-progress-bar-track-height, 4px) * -2.5));
  }
}
@keyframes mdc-linear-progress-primary-indeterminate-translate {
  0% {
    transform: translateX(0);
  }
  20% {
    animation-timing-function: cubic-bezier(0.5, 0, 0.701732, 0.495819);
    transform: translateX(0);
  }
  59.15% {
    animation-timing-function: cubic-bezier(0.302435, 0.381352, 0.55, 0.956352);
    transform: translateX(83.67142%);
  }
  100% {
    transform: translateX(200.611057%);
  }
}
@keyframes mdc-linear-progress-primary-indeterminate-scale {
  0% {
    transform: scaleX(0.08);
  }
  36.65% {
    animation-timing-function: cubic-bezier(0.334731, 0.12482, 0.785844, 1);
    transform: scaleX(0.08);
  }
  69.15% {
    animation-timing-function: cubic-bezier(0.06, 0.11, 0.6, 1);
    transform: scaleX(0.661479);
  }
  100% {
    transform: scaleX(0.08);
  }
}
@keyframes mdc-linear-progress-secondary-indeterminate-translate {
  0% {
    animation-timing-function: cubic-bezier(0.15, 0, 0.515058, 0.409685);
    transform: translateX(0);
  }
  25% {
    animation-timing-function: cubic-bezier(0.31033, 0.284058, 0.8, 0.733712);
    transform: translateX(37.651913%);
  }
  48.35% {
    animation-timing-function: cubic-bezier(0.4, 0.627035, 0.6, 0.902026);
    transform: translateX(84.386165%);
  }
  100% {
    transform: translateX(160.277782%);
  }
}
@keyframes mdc-linear-progress-secondary-indeterminate-scale {
  0% {
    animation-timing-function: cubic-bezier(0.205028, 0.057051, 0.57661, 0.453971);
    transform: scaleX(0.08);
  }
  19.15% {
    animation-timing-function: cubic-bezier(0.152313, 0.196432, 0.648374, 1.004315);
    transform: scaleX(0.457104);
  }
  44.15% {
    animation-timing-function: cubic-bezier(0.257759, -0.003163, 0.211762, 1.38179);
    transform: scaleX(0.72796);
  }
  100% {
    transform: scaleX(0.08);
  }
}
@keyframes mdc-linear-progress-primary-indeterminate-translate-reverse {
  0% {
    transform: translateX(0);
  }
  20% {
    animation-timing-function: cubic-bezier(0.5, 0, 0.701732, 0.495819);
    transform: translateX(0);
  }
  59.15% {
    animation-timing-function: cubic-bezier(0.302435, 0.381352, 0.55, 0.956352);
    transform: translateX(-83.67142%);
  }
  100% {
    transform: translateX(-200.611057%);
  }
}
@keyframes mdc-linear-progress-secondary-indeterminate-translate-reverse {
  0% {
    animation-timing-function: cubic-bezier(0.15, 0, 0.515058, 0.409685);
    transform: translateX(0);
  }
  25% {
    animation-timing-function: cubic-bezier(0.31033, 0.284058, 0.8, 0.733712);
    transform: translateX(-37.651913%);
  }
  48.35% {
    animation-timing-function: cubic-bezier(0.4, 0.627035, 0.6, 0.902026);
    transform: translateX(-84.386165%);
  }
  100% {
    transform: translateX(-160.277782%);
  }
}
@keyframes mdc-linear-progress-buffering-reverse {
  from {
    transform: translateX(-10px);
  }
}
`],encapsulation:2})})()}return n})();function xe(n,u=0,e=100){return Math.max(u,Math.min(e,n))}function ke(n,u){if(n&1&&(Hc(0,`p`),Ex(1,`Note that:`),yh(),Hc(2,`ul`)(3,`li`),Ex(4,`The video must be a complement to the written report, not an alternative.`),yh(),Hc(5,`li`),Ex(6,`Incomplete reports will not be accepted.`),yh(),Hc(7,`li`),Ex(8,`Video must not contain PII (Personally Identifiable Information).`),yh()(),mu(9,`hr`),Hc(10,`p`),Ex(11,`Please accept the recording authorizations to live record your screen.`),yh(),Hc(12,`p`),Ex(13,`The recording will stop after reaching 100MB.`),yh(),mu(14,`mat-progress-bar`,11),Bx(15,`async`),Hc(16,`p`,12),Ex(17),Bx(18,`async`),Bx(19,`number`),yh()),n&2){let e=H0(2);QN(14),dw(`value`,100*(Hx(15,2,e.currentSize$)??0)/100),QN(3),_h(``,$x(19,6,Hx(18,4,e.currentSize$),`1.0-2`),`MB`)}}function De(n,u){n&1&&(Hc(0,`ywh-alert`,13)(1,`ywh-alert-title`),Ex(2,`Size limit reached`),yh(),Hc(3,`ywh-alert-content`)(4,`p`,16),Ex(5,`Your recording reached the 100MB limit.`),yh(),Hc(6,`p`,17),Ex(7,`Only the first section of your recording has been saved.`),yh()()())}function Fe(n,u){if(n&1&&(C0(0,De,8,0,`ywh-alert`,13),Hc(1,`p`),Ex(2,`You can preview your recording before sending your attachment.`),yh(),Hc(3,`div`,14),mu(4,`video`,15),Bx(5,`async`),yh()),n&2){let e=H0(2);S0(e.maxSizeStop?0:-1),QN(4),dw(`src`,Hx(5,2,e.dataVideo$))}}function Ne(n,u){if(n&1&&(C0(0,ke,20,9),Bx(1,`async`),C0(2,Fe,6,4),Bx(3,`async`)),n&2){let e=H0();S0(Hx(1,2,e.dataVideo$)===null?0:-1),QN(2),S0(Hx(3,4,e.dataVideo$)?2:-1)}}function Ee(n,u){if(n&1&&(Hc(0,`ywh-alert`,5)(1,`ywh-alert-title`),Ex(2,`Live recording error`),yh(),Hc(3,`ywh-alert-content`)(4,`p`,17),Ex(5),Bx(6,`async`),yh()()()),n&2){let e=H0();QN(5),Uw(Hx(6,1,e.error$))}}function Te(n,u){if(n&1){let e=L0();Hc(0,`button`,18),vu(`click`,function(){Wy(e);let i=H0();return Yy(i.startRecording())}),Ex(1,`Record again`),yh()}}function Me(n,u){if(n&1){let e=L0();Hc(0,`button`,19),Bx(1,`async`),vu(`click`,function(){Wy(e);let i=H0();return Yy(i.stopRecording())}),Ex(2,`Stop recording`),yh()}if(n&2){let e=H0();dw(`disabled`,Hx(1,1,e.isInLive$)===!1)}}function Ve(n,u){if(n&1){let e=L0();Hc(0,`button`,20),vu(`click`,function(){Wy(e);let i=H0();return Yy(i.uploadVideo())}),Ex(1,`Upload video`),yh()}}var Ce=(()=>{class n{constructor(){this.dialogRef=h(p),this.sanitizer=h(EL),this.cdr=h(ar),this.ngZone=h(Te$1),this.document=h(Z),this.currentSize$=new Re$1(0),this.dataVideo$=new Re$1(null),this.error$=new Re$1(null),this.maxSizeStop=!1,this.isInLive$=new Re$1(!1),this.maxSizeBytes=0,this.mediaUrl=null}ngOnInit(){this.subscription=this.isInLive$.subscribe(e=>this.dialogRef.disableClose=e),this.startRecording()}ngOnDestroy(){this.mediaUrl&&(this.document.defaultView?.URL.revokeObjectURL(this.mediaUrl),this.dataVideo$.next(null),this.mediaUrl=null),this.cdr.detach(),this.subscription?.unsubscribe()}async startRecording(){this.resetRecordingValues();try{let e=await navigator.mediaDevices.getDisplayMedia({video:{width:{ideal:1920,max:1920},height:{ideal:1080,max:1080}},audio:!0}),i={mimeType:[`video/webm;codecs=vp9`,`video/webm;codecs=vp8`,`video/webm`].find(l=>MediaRecorder.isTypeSupported(l))};this.currentRecord=new MediaRecorder(e,i),this.addCurrentRecordEvents(e),this.currentRecord.start(500),this.isInLive$.next(!0)}catch(e){this.error$.next(e.message),this.resetRecordingValues(),this.cdr.detectChanges()}}stopRecording(){this.currentRecord&&this.currentRecord.stop()}uploadVideo(){this.ngZone.run(()=>{this.dialogRef.close(this.currentFile)})}resetRecordingValues(){this.maxSizeStop=!1,this.currentSize$.next(0),this.isInLive$.next(!1),this.currentFile=null,this.maxSizeBytes=99e6,this.mediaUrl&&(this.document.defaultView?.URL.revokeObjectURL(this.mediaUrl),this.dataVideo$.next(null),this.mediaUrl=null),this.cdr.detectChanges()}addCurrentRecordEvents(e){let t=[],i=0;this.currentRecord.ondataavailable=l=>{t.push(l.data),i+=l.data.size,this.currentSize$.next(i/1e6),i>this.maxSizeBytes&&(this.maxSizeStop=!0,this.currentSize$.next(this.maxSizeBytes/1e6),this.currentRecord.stop()),this.cdr.detectChanges()},this.currentRecord.onstop=()=>{this.isInLive$.next(!1);let l=new Blob(t,{type:t[0].type});e.getVideoTracks()[0].stop();let L=`recording_${(/* @__PURE__ */ new Date()).toISOString()}`,P=this.document.defaultView;P&&(this.mediaUrl=P.URL.createObjectURL(l),this.dataVideo$.next(this.sanitizer.bypassSecurityTrustUrl(this.mediaUrl))),this.currentFile=new File([l],L,{type:`video/webm`}),this.cdr.detectChanges()}}static{this.ɵfac=function(t){return new(t||n)}}static{this.ɵcmp=dh({type:n,selectors:[[`ywh-recording-dialog`]],decls:22,vars:23,consts:[[`id`,`live-recording-dialog`,`aria-label`,`Live recording dialog`],[`mat-dialog-title`,``],[`aria-label`,`Live recording Dialog title`,`id`,`live-recording-dialog-title`],[`mat-dialog-close`,``,`type`,`button`,`id`,`live-recording-dialog-header-close-button`,`aria-label`,`Close this dialog`,`title`,`Close`,`ywh-button`,``,`icon-only`,``,`icon`,`close-filled`,1,`close`,3,`disabled`],[`mat-dialog-content`,``],[`colored`,``,`icon`,`error-filled`,1,`is-error`],[`mat-dialog-actions`,``],[`ywh-button`,``,`small`,``,`neutral`,``,`outlined`,``,`type`,`button`,`id`,`privacy-policy-dialog-footer-close-button`,`mat-dialog-close`,``,3,`disabled`],[`ywh-button`,``,`small`,``,`outlined`,``,`id`,`recording-dialog-record-again-button`],[`ywh-button`,``,`small`,``,`id`,`recording-dialog-stop-recording-button`,3,`disabled`],[`ywh-button`,``,`small`,``,`id`,`recording-dialog-upload-video-button`,1,`selected`],[`mode`,`determinate`,1,`progress-bar`,3,`value`],[1,`u-text-right`,`u-bold`,`mb-0`],[`icon`,`warning`,1,`is-warning`],[1,`preview-video`],[`controls`,``,3,`src`],[1,`mt-0`,`mb-1`],[1,`m-0`],[`ywh-button`,``,`small`,``,`outlined`,``,`id`,`recording-dialog-record-again-button`,3,`click`],[`ywh-button`,``,`small`,``,`id`,`recording-dialog-stop-recording-button`,3,`click`,`disabled`],[`ywh-button`,``,`small`,``,`id`,`recording-dialog-upload-video-button`,1,`selected`,3,`click`]],template:function(t,i){t&1&&(Hc(0,`section`,0)(1,`header`,1)(2,`span`,2),Ex(3,`Live recording`),yh(),mu(4,`button`,3),Bx(5,`async`),yh(),Hc(6,`article`,4),C0(7,Ne,4,6),Bx(8,`async`),mh(9,Ee,7,3,`ywh-alert`,5),yh(),Hc(10,`footer`,6)(11,`button`,7),Bx(12,`async`),Ex(13),Bx(14,`async`),yh(),C0(15,Te,2,0,`button`,8),Bx(16,`async`),Bx(17,`async`),C0(18,Me,3,3,`button`,9),Bx(19,`async`),C0(20,Ve,2,0,`button`,10),Bx(21,`async`),yh()()),t&2&&(QN(4),dw(`disabled`,Hx(5,7,i.isInLive$)),QN(3),S0(Hx(8,9,i.error$)===null?7:9),QN(4),dw(`disabled`,Hx(12,11,i.isInLive$)),QN(2),_h(` `,Hx(14,13,i.dataVideo$)?`Cancel`:`Close`,` `),QN(2),S0(Hx(16,15,i.isInLive$)===!1&&Hx(17,17,i.dataVideo$)?15:-1),QN(3),S0(Hx(19,19,i.dataVideo$)===null?18:-1),QN(2),S0(Hx(21,21,i.dataVideo$)?20:-1))},dependencies:[k,O,Y,M,we,z,s,V,E,Vk,Xk],styles:[`.preview-video[_ngcontent-%COMP%]{display:flex}.preview-video[_ngcontent-%COMP%]   video[_ngcontent-%COMP%]{margin:0 auto;max-width:100%;max-height:450px}`]})}}return n})();function Re(n,u){if(n&1&&(Hc(0,`div`,9)(1,`span`),Ex(2),yh()()),n&2){let e=H0(2);QN(2),Uw(e.placeholder())}}function Be(n,u){if(n&1){let e=L0();Hc(0,`label`,6),Bx(1,`async`),vu(`filesDropped`,function(i){Wy(e);let l=H0();return Yy(l.add(i))})(`filesDragOver`,function(){Wy(e);let i=H0();return Yy(i.isDraggingOver$.next(!0))})(`filesDragLeave`,function(){Wy(e);let i=H0();return Yy(i.isDraggingOver$.next(!1))}),Hc(2,`div`,7),mu(3,`ywh-icon`,8),C0(4,Re,3,1,`div`,9),Hc(5,`p`,10)(6,`span`,11),Ex(7,`Click to upload`),yh(),Hc(8,`span`,12),Ex(9,`\xA0or drag and drop`),yh()(),Hc(10,`p`,13),Ex(11),yh(),Hc(12,`input`,14),vu(`change`,function(i){Wy(e);let l=H0();return Yy(l.add(i))}),yh()()()}if(n&2){let e=H0();Nw(`drag-over`,Hx(1,10,e.isDraggingOver$)&&!e.disabled()),dw(`for`,`attachments-field-`+e.id()),QN(3),dw(`width`,24)(`height`,24),QN(),S0(e.placeholder()?4:-1),QN(7),Uw(e.subtitle()),QN(),dw(`id`,`attachments-field-`+e.id())(`accept`,e.supportedMimeType())(`disabled`,e.disabled())}}function ze(n,u){if(n&1&&(Hc(0,`div`,16)(1,`span`),Ex(2),yh()()),n&2){let e=H0(2);QN(2),Uw(e.placeholder())}}function Xe(n,u){if(n&1){let e=L0();Hc(0,`div`,15),Bx(1,`async`),vu(`filesDropped`,function(i){Wy(e);let l=H0();return Yy(l.add(i))})(`filesDragOver`,function(){Wy(e);let i=H0();return Yy(i.isDraggingOver$.next(!0))})(`filesDragLeave`,function(){Wy(e);let i=H0();return Yy(i.isDraggingOver$.next(!1))}),C0(2,ze,3,1,`div`,16),Hc(3,`input`,17,0),vu(`change`,function(i){Wy(e);let l=H0();return Yy(l.add(i))}),yh(),Hc(5,`button`,18),vu(`click`,function(){Wy(e);let i=Y0(4);return Yy(i.click())}),Ex(6,`Upload`),yh()()}if(n&2){let e=H0();Nw(`disabled`,e.disabled())(`drag-over`,Hx(1,8,e.isDraggingOver$)&&!e.disabled()),QN(2),S0(e.placeholder()?2:-1),QN(),dw(`accept`,e.supportedMimeType())(`disabled`,e.disabled()),QN(2),gu(`id`,e.id()+`-upload-button`)}}function $e(n,u){if(n&1){let e=L0();Hc(0,`div`,5)(1,`button`,19),vu(`click`,function(){Wy(e);let i=H0();return Yy(i.openRecordingDialog())}),Ex(2,`Live recording`),yh()()}if(n&2){let e=H0();QN(),gu(`id`,e.id()+`-live-recording-button`)}}function Ie(n,u){if(n&1){let e=L0();Hc(0,`span`)(1,`a`,27),vu(`click`,function(i){Wy(e);let l=H0().$implicit;return H0().openFileModal(l.attachment.url,l.attachment.mime_type,l.attachment.original_name),Yy(i.preventDefault())}),Ex(2),yh()()}if(n&2){let e=H0(),t=e.$implicit,i=e.$index,l=H0();QN(),dw(`href`,t.attachment.url,OD),gu(`id`,l.id()+`-`+i+`-file-button`)(`download`,t.attachment.original_name),QN(),_h(` `,t.attachment.original_name,` `)}}function Ae(n,u){if(n&1&&(Hc(0,`span`,22),Ex(1),yh()),n&2){let e=H0().$implicit;QN(),Uw(e.attachment.original_name)}}function Le(n,u){if(n&1&&(Hc(0,`span`),Ex(1,`:`),yh(),Hc(2,`span`,28),Ex(3),yh()),n&2){let e=H0().$implicit,t=H0();QN(3),Bw(``,t.filePrefix(),``,e.id)}}function Pe(n,u){if(n&1&&mu(0,`ywh-copy-to-clipboard`,24),n&2){let e=H0().$implicit,t=H0();dw(`content`,`{`+t.filePrefix()+e.id+`}`)}}function Oe(n,u){if(n&1){let e=L0();Hc(0,`button`,29),vu(`click`,function(){Wy(e);let i=H0().$implicit,l=H0();return Yy(l.remove(i))}),yh()}if(n&2){let e=H0().$index,t=H0();gu(`id`,t.id()+`-`+e+`-remove-button`)}}function Ue(n,u){if(n&1&&(Hc(0,`li`)(1,`article`,20)(2,`div`,21),C0(3,Ie,3,4,`span`),C0(4,Ae,2,1,`span`,22),Hc(5,`div`,23),C0(6,Le,4,2),C0(7,Pe,1,1,`ywh-copy-to-clipboard`,24),yh()(),Hc(8,`div`,25),C0(9,Oe,1,1,`button`,26),yh()()()),n&2){let e=H0();QN(3),S0(e.fileLink()?3:-1),QN(),S0(e.fileLink()?-1:4),QN(2),S0(e.fileLink()&&e.filePrefix()?6:-1),QN(),S0(e.fileLink()?7:-1),QN(2),S0(e.disableRemove()?-1:9)}}var En=(()=>{class n{constructor(){this.userInterfaceService=h(qn),this.fileAttachmentService=h(ce),this.fileLink=ku(!0),this.filePrefix=ku(),this.id=ku(`default`),this.files=ku(),this.placeholder=ku(),this.subtitle=ku(),this.supportedMimeType=ku([`image/jpeg`,`image/png`,`image/jpg`,`.jpeg`,`.jpg`,`.png`]),this.disabled=ku(!1),this.tooltipMessage=ku(``),this.disableRemove=ku(!1),this.videosAllowed=ku(!1),this.addFile=g5(),this.removeFile=g5(),this.isDraggingOver$=new Re$1(!1),this.isLight$=new Re$1(!1);let e=h(new xu(`light`),{optional:!0});this.isLight$.next(e!==null)}add(e){this.isDraggingOver$.next(!1);let t=e instanceof FileList?e:null;e instanceof Event&&e.target&&(t=e.target.files),t&&t.length&&(Array.prototype.forEach.call(t,i=>{this.addFile.emit(i)}),e instanceof Event&&e.target&&(e.target.value=``))}remove(e){this.removeFile.emit(e)}openFileModal(e,t,i){this.fileAttachmentService.openFile({link:e,fileType:t,fileName:i})}openRecordingDialog(){this.userInterfaceService.openDialog(Ce,{},f.small).afterClosed().subscribe(e=>{e&&this.addFile.emit(e)})}static{this.ɵfac=function(t){return new(t||n)}}static{this.ɵcmp=dh({type:n,selectors:[[`ywh-field-file`]],hostAttrs:[`translate`,`no`,1,`notranslate`],inputs:{fileLink:[1,`fileLink`],filePrefix:[1,`filePrefix`],id:[1,`id`],files:[1,`files`],placeholder:[1,`placeholder`],subtitle:[1,`subtitle`],supportedMimeType:[1,`supportedMimeType`],disabled:[1,`disabled`],tooltipMessage:[1,`tooltipMessage`],disableRemove:[1,`disableRemove`],videosAllowed:[1,`videosAllowed`]},outputs:{addFile:`addFile`,removeFile:`removeFile`},decls:10,vars:9,consts:[[`inputFile`,``],[3,`ywhTooltip`,`tooltipDisabled`],[`ywhFileDrop`,``,1,`container-file`,3,`for`,`drag-over`],[1,`d-flex`,`gap-2`,`align-items-center`],[`ywhFileDrop`,``,1,`input-button`,`d-flex`,`flex-grow-1`,3,`disabled`,`drag-over`],[1,`d-inline-flex`,`recording-button`],[`ywhFileDrop`,``,1,`container-file`,3,`filesDropped`,`filesDragOver`,`filesDragLeave`,`for`],[1,`label-content`],[`icon`,`upload-filled`,3,`width`,`height`],[1,`placeholder`,`text-center`],[1,`mb-0`],[1,`upload-label`],[1,`text-neutral-subtle`],[1,`subtitle`,`text-neutral-subtle`,`my-0`],[`multiple`,``,`type`,`file`,`name`,`attachments`,`aria-label`,`Add files`,1,`attachments-field`,3,`change`,`id`,`accept`,`disabled`],[`ywhFileDrop`,``,1,`input-button`,`d-flex`,`flex-grow-1`,3,`filesDropped`,`filesDragOver`,`filesDragLeave`],[1,`placeholder`],[`multiple`,``,`type`,`file`,`id`,`attachments-field-light`,`name`,`attachments`,`aria-label`,`Add files`,1,`attachments-field`,3,`change`,`accept`,`disabled`],[`type`,`button`,1,`upload-button`,3,`click`],[`ywh-button`,``,`small`,``,`outlined`,``,`type`,`button`,`icon`,`live`,3,`click`],[1,`file-uploaded`],[1,`d-flex`,`align-items-center`],[1,`my-2`],[1,`file-details`],[3,`content`],[1,`file-action`],[`ywh-button`,``,`small`,``,`icon-only`,``,`type`,`button`,`icon`,`delete`,`aria-label`,`Remove this file`],[`rel`,`noopener noreferrer`,3,`click`,`href`],[1,`file-reference`],[`ywh-button`,``,`small`,``,`icon-only`,``,`type`,`button`,`icon`,`delete`,`aria-label`,`Remove this file`,3,`click`]],template:function(t,i){t&1&&(Hc(0,`section`,1),C0(1,Be,13,12,`label`,2),Bx(2,`async`),Hc(3,`div`,3),C0(4,Xe,7,10,`div`,4),Bx(5,`async`),C0(6,$e,3,1,`div`,5),yh()(),Hc(7,`ul`),M0(8,Ue,10,5,`li`,null,_0),yh()),t&2&&(dw(`ywhTooltip`,i.tooltipMessage())(`tooltipDisabled`,!i.disabled()),QN(),S0(Hx(2,5,i.isLight$)===!1?1:-1),QN(3),S0(Hx(5,7,i.isLight$)?4:-1),QN(2),S0(i.videosAllowed()?6:-1),QN(2),N0(i.files()))},dependencies:[Qi,fe,lo,Y,St,Vk],styles:[`ywh-field-file .attachments-field{width:0;height:0;opacity:0}ywh-field-file .label-content{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;flex:1 0 0;align-self:stretch}ywh-field-file .container-file{display:block;width:100%;height:155px;padding:30px;cursor:pointer;position:relative;border:1px solid var(--%NS%stroke-divider, rgba(0, 0, 0, .12));border-radius:8px;background:var(--%NS%fill-surface-subtle);box-shadow:0 1px 2px #1018280d;font-size:14px;font-style:normal;font-weight:400;line-height:normal}ywh-field-file .container-file>div{margin:0 auto}ywh-field-file .container-file>div .subtitle{font-size:12px;font-style:normal;font-weight:400;line-height:170%}ywh-field-file .container-file::placeholder{color:var(--%NS%information-background-action-active, rgba(0, 0, 0, .54))}ywh-field-file .container-file:hover{border:1px solid var(--%NS%stroke-secondary-normal)}ywh-field-file .container-file:focus-within{border:1px solid var(--%NS%stroke-secondary-normal);box-shadow:0 1px 2px #1018280d}ywh-field-file .container-file [ywh-button]{position:absolute;right:0;border-left:1px solid var(--%NS%stroke-divider);border-radius:8px}ywh-field-file .container-file [ywh-button]:before{transform:unset}ywh-field-file .container-file .placeholder{overflow:hidden;text-overflow:ellipsis}ywh-field-file .container-file ywh-icon{color:var(--%NS%text-neutral-normal)}ywh-field-file .file-uploaded{display:flex;align-items:center;gap:8px;flex:1 0 0;align-self:stretch;width:100%;padding:4px 8px 4px 16px;position:relative;border:1px solid var(--%NS%stroke-divider);border-radius:8px;background:transparent;box-shadow:0 1px 2px #1018280d;font-size:14px;font-style:normal;font-weight:400;line-height:normal}ywh-field-file .file-uploaded .icon-file{color:var(--%NS%text-neutral-normal)}ywh-field-file .upload-label{color:var(--%NS%text-primary-subtle);text-decoration:underline}ywh-field-file .upload-button{border-width:0 0 0 1px!important}ywh-field-file .file-reference{margin:0 8px;font-weight:600}ywh-field-file .file-action{margin-left:auto}ywh-field-file .file-details{display:flex;align-items:center}ywh-field-file>ul{list-style:none;padding:0;margin:0}ywh-field-file>ul>li{margin-top:8px;padding-left:0;margin-bottom:0}ywh-field-file>ul>li:before{content:none}ywh-field.has-error ywh-field-file .container-file{border:1px solid var(--%NS%stroke-error-normal);background:var(--%NS%undefined-background-paper)}ywh-field-file .drag-over{border:1px solid var(--%NS%stroke-secondary-normal);background:var(--%NS%fill-secondary-shades-normal);box-shadow:0 1px 2px #1018280d}ywh-field-file .input-button{display:flex;height:42px;position:relative;border-radius:8px;border:1px solid var(--%NS%stroke-neutral-subtle);background:var(--%NS%fill-surface-subtle);color:var(--%NS%text-neutral-normal);box-shadow:0 1px 2px #1018280d}ywh-field-file .input-button.drag-over{border:1px solid var(--%NS%stroke-secondary-normal, rgba(30, 114, 167, .5));background:var(--%NS%fill-secondary-shades-normal, rgba(30, 114, 167, .04));box-shadow:0 1px 2px #1018280d}ywh-field-file .input-button:hover{border:1px solid var(--%NS%stroke-secondary-normal)}ywh-field-file .input-button:focus-within{border:1px solid var(--%NS%stroke-secondary-normal);box-shadow:0 1px 2px #1018280d}ywh-field-file .input-button .placeholder{position:absolute;top:0;bottom:0;display:flex;align-items:center;left:10px;color:var(--%NS%text-neutral-subtle);white-space:nowrap;width:calc(100% - 120px)}ywh-field-file .input-button .placeholder span{text-overflow:ellipsis;overflow:hidden}ywh-field-file .input-button input{padding:8px 10px;border-radius:8px;border:none;flex-grow:2;height:42px}ywh-field-file .input-button button{cursor:pointer;color:var(--%NS%text-neutral-normal);font-size:14px;border:1px solid var(--%NS%stroke-divider);text-transform:uppercase;border-radius:0 8px 8px 0;height:41px;font-weight:600;appearance:none;padding:0 16px}ywh-field-file .input-button button:focus,ywh-field-file .input-button button:hover{background:var(--%NS%fill-neutral-shades-normal)}ywh-field-file .input-button.disabled{border:1px solid var(--%NS%stroke-disabled);background:var(--%NS%fill-disabled);box-shadow:none;color:var(--%NS%text-disabled);cursor:not-allowed}ywh-field-file .input-button.disabled input{cursor:not-allowed}ywh-field-file .input-button.disabled button{cursor:not-allowed;color:var(--%NS%text-disabled)}ywh-field-file .input-button.disabled button:focus,ywh-field-file .input-button.disabled button:hover{background:none}ywh-field-file .input-button.disabled .placeholder{color:var(--%NS%text-disabled)}ywh-field.has-error ywh-field-file .input-button{border:1px solid var(--%NS%stroke-error-normal)}
`],encapsulation:2})}}return n})();export{En as n,Ce as t};

//# debugId=6416b1bb-2cea-505e-85f2-65fa9492270f
