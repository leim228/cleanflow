(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const a of s.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&i(a)}).observe(document,{childList:!0,subtree:!0});function n(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(r){if(r.ep)return;r.ep=!0;const s=n(r);fetch(r.href,s)}})();var hx={exports:{}},Au={},px={exports:{}},nt={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var gl=Symbol.for("react.element"),uy=Symbol.for("react.portal"),dy=Symbol.for("react.fragment"),fy=Symbol.for("react.strict_mode"),hy=Symbol.for("react.profiler"),py=Symbol.for("react.provider"),my=Symbol.for("react.context"),gy=Symbol.for("react.forward_ref"),xy=Symbol.for("react.suspense"),vy=Symbol.for("react.memo"),_y=Symbol.for("react.lazy"),zm=Symbol.iterator;function yy(t){return t===null||typeof t!="object"?null:(t=zm&&t[zm]||t["@@iterator"],typeof t=="function"?t:null)}var mx={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},gx=Object.assign,xx={};function Ya(t,e,n){this.props=t,this.context=e,this.refs=xx,this.updater=n||mx}Ya.prototype.isReactComponent={};Ya.prototype.setState=function(t,e){if(typeof t!="object"&&typeof t!="function"&&t!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,t,e,"setState")};Ya.prototype.forceUpdate=function(t){this.updater.enqueueForceUpdate(this,t,"forceUpdate")};function vx(){}vx.prototype=Ya.prototype;function Yh(t,e,n){this.props=t,this.context=e,this.refs=xx,this.updater=n||mx}var Kh=Yh.prototype=new vx;Kh.constructor=Yh;gx(Kh,Ya.prototype);Kh.isPureReactComponent=!0;var Bm=Array.isArray,_x=Object.prototype.hasOwnProperty,Zh={current:null},yx={key:!0,ref:!0,__self:!0,__source:!0};function Sx(t,e,n){var i,r={},s=null,a=null;if(e!=null)for(i in e.ref!==void 0&&(a=e.ref),e.key!==void 0&&(s=""+e.key),e)_x.call(e,i)&&!yx.hasOwnProperty(i)&&(r[i]=e[i]);var l=arguments.length-2;if(l===1)r.children=n;else if(1<l){for(var c=Array(l),u=0;u<l;u++)c[u]=arguments[u+2];r.children=c}if(t&&t.defaultProps)for(i in l=t.defaultProps,l)r[i]===void 0&&(r[i]=l[i]);return{$$typeof:gl,type:t,key:s,ref:a,props:r,_owner:Zh.current}}function Sy(t,e){return{$$typeof:gl,type:t.type,key:e,ref:t.ref,props:t.props,_owner:t._owner}}function Jh(t){return typeof t=="object"&&t!==null&&t.$$typeof===gl}function My(t){var e={"=":"=0",":":"=2"};return"$"+t.replace(/[=:]/g,function(n){return e[n]})}var jm=/\/+/g;function qu(t,e){return typeof t=="object"&&t!==null&&t.key!=null?My(""+t.key):e.toString(36)}function Mc(t,e,n,i,r){var s=typeof t;(s==="undefined"||s==="boolean")&&(t=null);var a=!1;if(t===null)a=!0;else switch(s){case"string":case"number":a=!0;break;case"object":switch(t.$$typeof){case gl:case uy:a=!0}}if(a)return a=t,r=r(a),t=i===""?"."+qu(a,0):i,Bm(r)?(n="",t!=null&&(n=t.replace(jm,"$&/")+"/"),Mc(r,e,n,"",function(u){return u})):r!=null&&(Jh(r)&&(r=Sy(r,n+(!r.key||a&&a.key===r.key?"":(""+r.key).replace(jm,"$&/")+"/")+t)),e.push(r)),1;if(a=0,i=i===""?".":i+":",Bm(t))for(var l=0;l<t.length;l++){s=t[l];var c=i+qu(s,l);a+=Mc(s,e,n,c,r)}else if(c=yy(t),typeof c=="function")for(t=c.call(t),l=0;!(s=t.next()).done;)s=s.value,c=i+qu(s,l++),a+=Mc(s,e,n,c,r);else if(s==="object")throw e=String(t),Error("Objects are not valid as a React child (found: "+(e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)+"). If you meant to render a collection of children, use an array instead.");return a}function Dl(t,e,n){if(t==null)return t;var i=[],r=0;return Mc(t,i,"","",function(s){return e.call(n,s,r++)}),i}function Ey(t){if(t._status===-1){var e=t._result;e=e(),e.then(function(n){(t._status===0||t._status===-1)&&(t._status=1,t._result=n)},function(n){(t._status===0||t._status===-1)&&(t._status=2,t._result=n)}),t._status===-1&&(t._status=0,t._result=e)}if(t._status===1)return t._result.default;throw t._result}var Un={current:null},Ec={transition:null},wy={ReactCurrentDispatcher:Un,ReactCurrentBatchConfig:Ec,ReactCurrentOwner:Zh};function Mx(){throw Error("act(...) is not supported in production builds of React.")}nt.Children={map:Dl,forEach:function(t,e,n){Dl(t,function(){e.apply(this,arguments)},n)},count:function(t){var e=0;return Dl(t,function(){e++}),e},toArray:function(t){return Dl(t,function(e){return e})||[]},only:function(t){if(!Jh(t))throw Error("React.Children.only expected to receive a single React element child.");return t}};nt.Component=Ya;nt.Fragment=dy;nt.Profiler=hy;nt.PureComponent=Yh;nt.StrictMode=fy;nt.Suspense=xy;nt.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=wy;nt.act=Mx;nt.cloneElement=function(t,e,n){if(t==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+t+".");var i=gx({},t.props),r=t.key,s=t.ref,a=t._owner;if(e!=null){if(e.ref!==void 0&&(s=e.ref,a=Zh.current),e.key!==void 0&&(r=""+e.key),t.type&&t.type.defaultProps)var l=t.type.defaultProps;for(c in e)_x.call(e,c)&&!yx.hasOwnProperty(c)&&(i[c]=e[c]===void 0&&l!==void 0?l[c]:e[c])}var c=arguments.length-2;if(c===1)i.children=n;else if(1<c){l=Array(c);for(var u=0;u<c;u++)l[u]=arguments[u+2];i.children=l}return{$$typeof:gl,type:t.type,key:r,ref:s,props:i,_owner:a}};nt.createContext=function(t){return t={$$typeof:my,_currentValue:t,_currentValue2:t,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},t.Provider={$$typeof:py,_context:t},t.Consumer=t};nt.createElement=Sx;nt.createFactory=function(t){var e=Sx.bind(null,t);return e.type=t,e};nt.createRef=function(){return{current:null}};nt.forwardRef=function(t){return{$$typeof:gy,render:t}};nt.isValidElement=Jh;nt.lazy=function(t){return{$$typeof:_y,_payload:{_status:-1,_result:t},_init:Ey}};nt.memo=function(t,e){return{$$typeof:vy,type:t,compare:e===void 0?null:e}};nt.startTransition=function(t){var e=Ec.transition;Ec.transition={};try{t()}finally{Ec.transition=e}};nt.unstable_act=Mx;nt.useCallback=function(t,e){return Un.current.useCallback(t,e)};nt.useContext=function(t){return Un.current.useContext(t)};nt.useDebugValue=function(){};nt.useDeferredValue=function(t){return Un.current.useDeferredValue(t)};nt.useEffect=function(t,e){return Un.current.useEffect(t,e)};nt.useId=function(){return Un.current.useId()};nt.useImperativeHandle=function(t,e,n){return Un.current.useImperativeHandle(t,e,n)};nt.useInsertionEffect=function(t,e){return Un.current.useInsertionEffect(t,e)};nt.useLayoutEffect=function(t,e){return Un.current.useLayoutEffect(t,e)};nt.useMemo=function(t,e){return Un.current.useMemo(t,e)};nt.useReducer=function(t,e,n){return Un.current.useReducer(t,e,n)};nt.useRef=function(t){return Un.current.useRef(t)};nt.useState=function(t){return Un.current.useState(t)};nt.useSyncExternalStore=function(t,e,n){return Un.current.useSyncExternalStore(t,e,n)};nt.useTransition=function(){return Un.current.useTransition()};nt.version="18.3.1";px.exports=nt;var oe=px.exports;/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Ty=oe,by=Symbol.for("react.element"),Ay=Symbol.for("react.fragment"),Ry=Object.prototype.hasOwnProperty,Cy=Ty.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,Ny={key:!0,ref:!0,__self:!0,__source:!0};function Ex(t,e,n){var i,r={},s=null,a=null;n!==void 0&&(s=""+n),e.key!==void 0&&(s=""+e.key),e.ref!==void 0&&(a=e.ref);for(i in e)Ry.call(e,i)&&!Ny.hasOwnProperty(i)&&(r[i]=e[i]);if(t&&t.defaultProps)for(i in e=t.defaultProps,e)r[i]===void 0&&(r[i]=e[i]);return{$$typeof:by,type:t,key:s,ref:a,props:r,_owner:Cy.current}}Au.Fragment=Ay;Au.jsx=Ex;Au.jsxs=Ex;hx.exports=Au;var o=hx.exports,wx={exports:{}},li={},Tx={exports:{}},bx={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */(function(t){function e(V,F){var X=V.length;V.push(F);e:for(;0<X;){var Z=X-1>>>1,ue=V[Z];if(0<r(ue,F))V[Z]=F,V[X]=ue,X=Z;else break e}}function n(V){return V.length===0?null:V[0]}function i(V){if(V.length===0)return null;var F=V[0],X=V.pop();if(X!==F){V[0]=X;e:for(var Z=0,ue=V.length,C=ue>>>1;Z<C;){var O=2*(Z+1)-1,ee=V[O],ce=O+1,Ce=V[ce];if(0>r(ee,X))ce<ue&&0>r(Ce,ee)?(V[Z]=Ce,V[ce]=X,Z=ce):(V[Z]=ee,V[O]=X,Z=O);else if(ce<ue&&0>r(Ce,X))V[Z]=Ce,V[ce]=X,Z=ce;else break e}}return F}function r(V,F){var X=V.sortIndex-F.sortIndex;return X!==0?X:V.id-F.id}if(typeof performance=="object"&&typeof performance.now=="function"){var s=performance;t.unstable_now=function(){return s.now()}}else{var a=Date,l=a.now();t.unstable_now=function(){return a.now()-l}}var c=[],u=[],h=1,p=null,f=3,g=!1,y=!1,T=!1,_=typeof setTimeout=="function"?setTimeout:null,d=typeof clearTimeout=="function"?clearTimeout:null,m=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function S(V){for(var F=n(u);F!==null;){if(F.callback===null)i(u);else if(F.startTime<=V)i(u),F.sortIndex=F.expirationTime,e(c,F);else break;F=n(u)}}function M(V){if(T=!1,S(V),!y)if(n(c)!==null)y=!0,q(R);else{var F=n(u);F!==null&&W(M,F.startTime-V)}}function R(V,F){y=!1,T&&(T=!1,d(w),w=-1),g=!0;var X=f;try{for(S(F),p=n(c);p!==null&&(!(p.expirationTime>F)||V&&!U());){var Z=p.callback;if(typeof Z=="function"){p.callback=null,f=p.priorityLevel;var ue=Z(p.expirationTime<=F);F=t.unstable_now(),typeof ue=="function"?p.callback=ue:p===n(c)&&i(c),S(F)}else i(c);p=n(c)}if(p!==null)var C=!0;else{var O=n(u);O!==null&&W(M,O.startTime-F),C=!1}return C}finally{p=null,f=X,g=!1}}var A=!1,x=null,w=-1,L=5,P=-1;function U(){return!(t.unstable_now()-P<L)}function j(){if(x!==null){var V=t.unstable_now();P=V;var F=!0;try{F=x(!0,V)}finally{F?Q():(A=!1,x=null)}}else A=!1}var Q;if(typeof m=="function")Q=function(){m(j)};else if(typeof MessageChannel<"u"){var I=new MessageChannel,K=I.port2;I.port1.onmessage=j,Q=function(){K.postMessage(null)}}else Q=function(){_(j,0)};function q(V){x=V,A||(A=!0,Q())}function W(V,F){w=_(function(){V(t.unstable_now())},F)}t.unstable_IdlePriority=5,t.unstable_ImmediatePriority=1,t.unstable_LowPriority=4,t.unstable_NormalPriority=3,t.unstable_Profiling=null,t.unstable_UserBlockingPriority=2,t.unstable_cancelCallback=function(V){V.callback=null},t.unstable_continueExecution=function(){y||g||(y=!0,q(R))},t.unstable_forceFrameRate=function(V){0>V||125<V?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):L=0<V?Math.floor(1e3/V):5},t.unstable_getCurrentPriorityLevel=function(){return f},t.unstable_getFirstCallbackNode=function(){return n(c)},t.unstable_next=function(V){switch(f){case 1:case 2:case 3:var F=3;break;default:F=f}var X=f;f=F;try{return V()}finally{f=X}},t.unstable_pauseExecution=function(){},t.unstable_requestPaint=function(){},t.unstable_runWithPriority=function(V,F){switch(V){case 1:case 2:case 3:case 4:case 5:break;default:V=3}var X=f;f=V;try{return F()}finally{f=X}},t.unstable_scheduleCallback=function(V,F,X){var Z=t.unstable_now();switch(typeof X=="object"&&X!==null?(X=X.delay,X=typeof X=="number"&&0<X?Z+X:Z):X=Z,V){case 1:var ue=-1;break;case 2:ue=250;break;case 5:ue=1073741823;break;case 4:ue=1e4;break;default:ue=5e3}return ue=X+ue,V={id:h++,callback:F,priorityLevel:V,startTime:X,expirationTime:ue,sortIndex:-1},X>Z?(V.sortIndex=X,e(u,V),n(c)===null&&V===n(u)&&(T?(d(w),w=-1):T=!0,W(M,X-Z))):(V.sortIndex=ue,e(c,V),y||g||(y=!0,q(R))),V},t.unstable_shouldYield=U,t.unstable_wrapCallback=function(V){var F=f;return function(){var X=f;f=F;try{return V.apply(this,arguments)}finally{f=X}}}})(bx);Tx.exports=bx;var Py=Tx.exports;/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Ly=oe,oi=Py;function me(t){for(var e="https://reactjs.org/docs/error-decoder.html?invariant="+t,n=1;n<arguments.length;n++)e+="&args[]="+encodeURIComponent(arguments[n]);return"Minified React error #"+t+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var Ax=new Set,Go={};function Hs(t,e){ka(t,e),ka(t+"Capture",e)}function ka(t,e){for(Go[t]=e,t=0;t<e.length;t++)Ax.add(e[t])}var Mr=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),rf=Object.prototype.hasOwnProperty,Dy=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,Hm={},Gm={};function Iy(t){return rf.call(Gm,t)?!0:rf.call(Hm,t)?!1:Dy.test(t)?Gm[t]=!0:(Hm[t]=!0,!1)}function Uy(t,e,n,i){if(n!==null&&n.type===0)return!1;switch(typeof e){case"function":case"symbol":return!0;case"boolean":return i?!1:n!==null?!n.acceptsBooleans:(t=t.toLowerCase().slice(0,5),t!=="data-"&&t!=="aria-");default:return!1}}function ky(t,e,n,i){if(e===null||typeof e>"u"||Uy(t,e,n,i))return!0;if(i)return!1;if(n!==null)switch(n.type){case 3:return!e;case 4:return e===!1;case 5:return isNaN(e);case 6:return isNaN(e)||1>e}return!1}function kn(t,e,n,i,r,s,a){this.acceptsBooleans=e===2||e===3||e===4,this.attributeName=i,this.attributeNamespace=r,this.mustUseProperty=n,this.propertyName=t,this.type=e,this.sanitizeURL=s,this.removeEmptyString=a}var _n={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(t){_n[t]=new kn(t,0,!1,t,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(t){var e=t[0];_n[e]=new kn(e,1,!1,t[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(t){_n[t]=new kn(t,2,!1,t.toLowerCase(),null,!1,!1)});["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(t){_n[t]=new kn(t,2,!1,t,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(t){_n[t]=new kn(t,3,!1,t.toLowerCase(),null,!1,!1)});["checked","multiple","muted","selected"].forEach(function(t){_n[t]=new kn(t,3,!0,t,null,!1,!1)});["capture","download"].forEach(function(t){_n[t]=new kn(t,4,!1,t,null,!1,!1)});["cols","rows","size","span"].forEach(function(t){_n[t]=new kn(t,6,!1,t,null,!1,!1)});["rowSpan","start"].forEach(function(t){_n[t]=new kn(t,5,!1,t.toLowerCase(),null,!1,!1)});var Qh=/[\-:]([a-z])/g;function ep(t){return t[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(t){var e=t.replace(Qh,ep);_n[e]=new kn(e,1,!1,t,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(t){var e=t.replace(Qh,ep);_n[e]=new kn(e,1,!1,t,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(t){var e=t.replace(Qh,ep);_n[e]=new kn(e,1,!1,t,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(t){_n[t]=new kn(t,1,!1,t.toLowerCase(),null,!1,!1)});_n.xlinkHref=new kn("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(t){_n[t]=new kn(t,1,!1,t.toLowerCase(),null,!0,!0)});function tp(t,e,n,i){var r=_n.hasOwnProperty(e)?_n[e]:null;(r!==null?r.type!==0:i||!(2<e.length)||e[0]!=="o"&&e[0]!=="O"||e[1]!=="n"&&e[1]!=="N")&&(ky(e,n,r,i)&&(n=null),i||r===null?Iy(e)&&(n===null?t.removeAttribute(e):t.setAttribute(e,""+n)):r.mustUseProperty?t[r.propertyName]=n===null?r.type===3?!1:"":n:(e=r.attributeName,i=r.attributeNamespace,n===null?t.removeAttribute(e):(r=r.type,n=r===3||r===4&&n===!0?"":""+n,i?t.setAttributeNS(i,e,n):t.setAttribute(e,n))))}var br=Ly.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,Il=Symbol.for("react.element"),ha=Symbol.for("react.portal"),pa=Symbol.for("react.fragment"),np=Symbol.for("react.strict_mode"),sf=Symbol.for("react.profiler"),Rx=Symbol.for("react.provider"),Cx=Symbol.for("react.context"),ip=Symbol.for("react.forward_ref"),af=Symbol.for("react.suspense"),of=Symbol.for("react.suspense_list"),rp=Symbol.for("react.memo"),Ur=Symbol.for("react.lazy"),Nx=Symbol.for("react.offscreen"),Vm=Symbol.iterator;function oo(t){return t===null||typeof t!="object"?null:(t=Vm&&t[Vm]||t["@@iterator"],typeof t=="function"?t:null)}var Ot=Object.assign,Yu;function So(t){if(Yu===void 0)try{throw Error()}catch(n){var e=n.stack.trim().match(/\n( *(at )?)/);Yu=e&&e[1]||""}return`
`+Yu+t}var Ku=!1;function Zu(t,e){if(!t||Ku)return"";Ku=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(e)if(e=function(){throw Error()},Object.defineProperty(e.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(e,[])}catch(u){var i=u}Reflect.construct(t,[],e)}else{try{e.call()}catch(u){i=u}t.call(e.prototype)}else{try{throw Error()}catch(u){i=u}t()}}catch(u){if(u&&i&&typeof u.stack=="string"){for(var r=u.stack.split(`
`),s=i.stack.split(`
`),a=r.length-1,l=s.length-1;1<=a&&0<=l&&r[a]!==s[l];)l--;for(;1<=a&&0<=l;a--,l--)if(r[a]!==s[l]){if(a!==1||l!==1)do if(a--,l--,0>l||r[a]!==s[l]){var c=`
`+r[a].replace(" at new "," at ");return t.displayName&&c.includes("<anonymous>")&&(c=c.replace("<anonymous>",t.displayName)),c}while(1<=a&&0<=l);break}}}finally{Ku=!1,Error.prepareStackTrace=n}return(t=t?t.displayName||t.name:"")?So(t):""}function Fy(t){switch(t.tag){case 5:return So(t.type);case 16:return So("Lazy");case 13:return So("Suspense");case 19:return So("SuspenseList");case 0:case 2:case 15:return t=Zu(t.type,!1),t;case 11:return t=Zu(t.type.render,!1),t;case 1:return t=Zu(t.type,!0),t;default:return""}}function lf(t){if(t==null)return null;if(typeof t=="function")return t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case pa:return"Fragment";case ha:return"Portal";case sf:return"Profiler";case np:return"StrictMode";case af:return"Suspense";case of:return"SuspenseList"}if(typeof t=="object")switch(t.$$typeof){case Cx:return(t.displayName||"Context")+".Consumer";case Rx:return(t._context.displayName||"Context")+".Provider";case ip:var e=t.render;return t=t.displayName,t||(t=e.displayName||e.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case rp:return e=t.displayName||null,e!==null?e:lf(t.type)||"Memo";case Ur:e=t._payload,t=t._init;try{return lf(t(e))}catch{}}return null}function Oy(t){var e=t.type;switch(t.tag){case 24:return"Cache";case 9:return(e.displayName||"Context")+".Consumer";case 10:return(e._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return t=e.render,t=t.displayName||t.name||"",e.displayName||(t!==""?"ForwardRef("+t+")":"ForwardRef");case 7:return"Fragment";case 5:return e;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return lf(e);case 8:return e===np?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e}return null}function es(t){switch(typeof t){case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function Px(t){var e=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(e==="checkbox"||e==="radio")}function zy(t){var e=Px(t)?"checked":"value",n=Object.getOwnPropertyDescriptor(t.constructor.prototype,e),i=""+t[e];if(!t.hasOwnProperty(e)&&typeof n<"u"&&typeof n.get=="function"&&typeof n.set=="function"){var r=n.get,s=n.set;return Object.defineProperty(t,e,{configurable:!0,get:function(){return r.call(this)},set:function(a){i=""+a,s.call(this,a)}}),Object.defineProperty(t,e,{enumerable:n.enumerable}),{getValue:function(){return i},setValue:function(a){i=""+a},stopTracking:function(){t._valueTracker=null,delete t[e]}}}}function Ul(t){t._valueTracker||(t._valueTracker=zy(t))}function Lx(t){if(!t)return!1;var e=t._valueTracker;if(!e)return!0;var n=e.getValue(),i="";return t&&(i=Px(t)?t.checked?"true":"false":t.value),t=i,t!==n?(e.setValue(t),!0):!1}function Vc(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function cf(t,e){var n=e.checked;return Ot({},e,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:n??t._wrapperState.initialChecked})}function Wm(t,e){var n=e.defaultValue==null?"":e.defaultValue,i=e.checked!=null?e.checked:e.defaultChecked;n=es(e.value!=null?e.value:n),t._wrapperState={initialChecked:i,initialValue:n,controlled:e.type==="checkbox"||e.type==="radio"?e.checked!=null:e.value!=null}}function Dx(t,e){e=e.checked,e!=null&&tp(t,"checked",e,!1)}function uf(t,e){Dx(t,e);var n=es(e.value),i=e.type;if(n!=null)i==="number"?(n===0&&t.value===""||t.value!=n)&&(t.value=""+n):t.value!==""+n&&(t.value=""+n);else if(i==="submit"||i==="reset"){t.removeAttribute("value");return}e.hasOwnProperty("value")?df(t,e.type,n):e.hasOwnProperty("defaultValue")&&df(t,e.type,es(e.defaultValue)),e.checked==null&&e.defaultChecked!=null&&(t.defaultChecked=!!e.defaultChecked)}function Xm(t,e,n){if(e.hasOwnProperty("value")||e.hasOwnProperty("defaultValue")){var i=e.type;if(!(i!=="submit"&&i!=="reset"||e.value!==void 0&&e.value!==null))return;e=""+t._wrapperState.initialValue,n||e===t.value||(t.value=e),t.defaultValue=e}n=t.name,n!==""&&(t.name=""),t.defaultChecked=!!t._wrapperState.initialChecked,n!==""&&(t.name=n)}function df(t,e,n){(e!=="number"||Vc(t.ownerDocument)!==t)&&(n==null?t.defaultValue=""+t._wrapperState.initialValue:t.defaultValue!==""+n&&(t.defaultValue=""+n))}var Mo=Array.isArray;function ba(t,e,n,i){if(t=t.options,e){e={};for(var r=0;r<n.length;r++)e["$"+n[r]]=!0;for(n=0;n<t.length;n++)r=e.hasOwnProperty("$"+t[n].value),t[n].selected!==r&&(t[n].selected=r),r&&i&&(t[n].defaultSelected=!0)}else{for(n=""+es(n),e=null,r=0;r<t.length;r++){if(t[r].value===n){t[r].selected=!0,i&&(t[r].defaultSelected=!0);return}e!==null||t[r].disabled||(e=t[r])}e!==null&&(e.selected=!0)}}function ff(t,e){if(e.dangerouslySetInnerHTML!=null)throw Error(me(91));return Ot({},e,{value:void 0,defaultValue:void 0,children:""+t._wrapperState.initialValue})}function $m(t,e){var n=e.value;if(n==null){if(n=e.children,e=e.defaultValue,n!=null){if(e!=null)throw Error(me(92));if(Mo(n)){if(1<n.length)throw Error(me(93));n=n[0]}e=n}e==null&&(e=""),n=e}t._wrapperState={initialValue:es(n)}}function Ix(t,e){var n=es(e.value),i=es(e.defaultValue);n!=null&&(n=""+n,n!==t.value&&(t.value=n),e.defaultValue==null&&t.defaultValue!==n&&(t.defaultValue=n)),i!=null&&(t.defaultValue=""+i)}function qm(t){var e=t.textContent;e===t._wrapperState.initialValue&&e!==""&&e!==null&&(t.value=e)}function Ux(t){switch(t){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function hf(t,e){return t==null||t==="http://www.w3.org/1999/xhtml"?Ux(e):t==="http://www.w3.org/2000/svg"&&e==="foreignObject"?"http://www.w3.org/1999/xhtml":t}var kl,kx=function(t){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(e,n,i,r){MSApp.execUnsafeLocalFunction(function(){return t(e,n,i,r)})}:t}(function(t,e){if(t.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in t)t.innerHTML=e;else{for(kl=kl||document.createElement("div"),kl.innerHTML="<svg>"+e.valueOf().toString()+"</svg>",e=kl.firstChild;t.firstChild;)t.removeChild(t.firstChild);for(;e.firstChild;)t.appendChild(e.firstChild)}});function Vo(t,e){if(e){var n=t.firstChild;if(n&&n===t.lastChild&&n.nodeType===3){n.nodeValue=e;return}}t.textContent=e}var Ao={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},By=["Webkit","ms","Moz","O"];Object.keys(Ao).forEach(function(t){By.forEach(function(e){e=e+t.charAt(0).toUpperCase()+t.substring(1),Ao[e]=Ao[t]})});function Fx(t,e,n){return e==null||typeof e=="boolean"||e===""?"":n||typeof e!="number"||e===0||Ao.hasOwnProperty(t)&&Ao[t]?(""+e).trim():e+"px"}function Ox(t,e){t=t.style;for(var n in e)if(e.hasOwnProperty(n)){var i=n.indexOf("--")===0,r=Fx(n,e[n],i);n==="float"&&(n="cssFloat"),i?t.setProperty(n,r):t[n]=r}}var jy=Ot({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function pf(t,e){if(e){if(jy[t]&&(e.children!=null||e.dangerouslySetInnerHTML!=null))throw Error(me(137,t));if(e.dangerouslySetInnerHTML!=null){if(e.children!=null)throw Error(me(60));if(typeof e.dangerouslySetInnerHTML!="object"||!("__html"in e.dangerouslySetInnerHTML))throw Error(me(61))}if(e.style!=null&&typeof e.style!="object")throw Error(me(62))}}function mf(t,e){if(t.indexOf("-")===-1)return typeof e.is=="string";switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var gf=null;function sp(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var xf=null,Aa=null,Ra=null;function Ym(t){if(t=_l(t)){if(typeof xf!="function")throw Error(me(280));var e=t.stateNode;e&&(e=Lu(e),xf(t.stateNode,t.type,e))}}function zx(t){Aa?Ra?Ra.push(t):Ra=[t]:Aa=t}function Bx(){if(Aa){var t=Aa,e=Ra;if(Ra=Aa=null,Ym(t),e)for(t=0;t<e.length;t++)Ym(e[t])}}function jx(t,e){return t(e)}function Hx(){}var Ju=!1;function Gx(t,e,n){if(Ju)return t(e,n);Ju=!0;try{return jx(t,e,n)}finally{Ju=!1,(Aa!==null||Ra!==null)&&(Hx(),Bx())}}function Wo(t,e){var n=t.stateNode;if(n===null)return null;var i=Lu(n);if(i===null)return null;n=i[e];e:switch(e){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(i=!i.disabled)||(t=t.type,i=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!i;break e;default:t=!1}if(t)return null;if(n&&typeof n!="function")throw Error(me(231,e,typeof n));return n}var vf=!1;if(Mr)try{var lo={};Object.defineProperty(lo,"passive",{get:function(){vf=!0}}),window.addEventListener("test",lo,lo),window.removeEventListener("test",lo,lo)}catch{vf=!1}function Hy(t,e,n,i,r,s,a,l,c){var u=Array.prototype.slice.call(arguments,3);try{e.apply(n,u)}catch(h){this.onError(h)}}var Ro=!1,Wc=null,Xc=!1,_f=null,Gy={onError:function(t){Ro=!0,Wc=t}};function Vy(t,e,n,i,r,s,a,l,c){Ro=!1,Wc=null,Hy.apply(Gy,arguments)}function Wy(t,e,n,i,r,s,a,l,c){if(Vy.apply(this,arguments),Ro){if(Ro){var u=Wc;Ro=!1,Wc=null}else throw Error(me(198));Xc||(Xc=!0,_f=u)}}function Gs(t){var e=t,n=t;if(t.alternate)for(;e.return;)e=e.return;else{t=e;do e=t,e.flags&4098&&(n=e.return),t=e.return;while(t)}return e.tag===3?n:null}function Vx(t){if(t.tag===13){var e=t.memoizedState;if(e===null&&(t=t.alternate,t!==null&&(e=t.memoizedState)),e!==null)return e.dehydrated}return null}function Km(t){if(Gs(t)!==t)throw Error(me(188))}function Xy(t){var e=t.alternate;if(!e){if(e=Gs(t),e===null)throw Error(me(188));return e!==t?null:t}for(var n=t,i=e;;){var r=n.return;if(r===null)break;var s=r.alternate;if(s===null){if(i=r.return,i!==null){n=i;continue}break}if(r.child===s.child){for(s=r.child;s;){if(s===n)return Km(r),t;if(s===i)return Km(r),e;s=s.sibling}throw Error(me(188))}if(n.return!==i.return)n=r,i=s;else{for(var a=!1,l=r.child;l;){if(l===n){a=!0,n=r,i=s;break}if(l===i){a=!0,i=r,n=s;break}l=l.sibling}if(!a){for(l=s.child;l;){if(l===n){a=!0,n=s,i=r;break}if(l===i){a=!0,i=s,n=r;break}l=l.sibling}if(!a)throw Error(me(189))}}if(n.alternate!==i)throw Error(me(190))}if(n.tag!==3)throw Error(me(188));return n.stateNode.current===n?t:e}function Wx(t){return t=Xy(t),t!==null?Xx(t):null}function Xx(t){if(t.tag===5||t.tag===6)return t;for(t=t.child;t!==null;){var e=Xx(t);if(e!==null)return e;t=t.sibling}return null}var $x=oi.unstable_scheduleCallback,Zm=oi.unstable_cancelCallback,$y=oi.unstable_shouldYield,qy=oi.unstable_requestPaint,Xt=oi.unstable_now,Yy=oi.unstable_getCurrentPriorityLevel,ap=oi.unstable_ImmediatePriority,qx=oi.unstable_UserBlockingPriority,$c=oi.unstable_NormalPriority,Ky=oi.unstable_LowPriority,Yx=oi.unstable_IdlePriority,Ru=null,Yi=null;function Zy(t){if(Yi&&typeof Yi.onCommitFiberRoot=="function")try{Yi.onCommitFiberRoot(Ru,t,void 0,(t.current.flags&128)===128)}catch{}}var Ni=Math.clz32?Math.clz32:eS,Jy=Math.log,Qy=Math.LN2;function eS(t){return t>>>=0,t===0?32:31-(Jy(t)/Qy|0)|0}var Fl=64,Ol=4194304;function Eo(t){switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return t&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return t}}function qc(t,e){var n=t.pendingLanes;if(n===0)return 0;var i=0,r=t.suspendedLanes,s=t.pingedLanes,a=n&268435455;if(a!==0){var l=a&~r;l!==0?i=Eo(l):(s&=a,s!==0&&(i=Eo(s)))}else a=n&~r,a!==0?i=Eo(a):s!==0&&(i=Eo(s));if(i===0)return 0;if(e!==0&&e!==i&&!(e&r)&&(r=i&-i,s=e&-e,r>=s||r===16&&(s&4194240)!==0))return e;if(i&4&&(i|=n&16),e=t.entangledLanes,e!==0)for(t=t.entanglements,e&=i;0<e;)n=31-Ni(e),r=1<<n,i|=t[n],e&=~r;return i}function tS(t,e){switch(t){case 1:case 2:case 4:return e+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function nS(t,e){for(var n=t.suspendedLanes,i=t.pingedLanes,r=t.expirationTimes,s=t.pendingLanes;0<s;){var a=31-Ni(s),l=1<<a,c=r[a];c===-1?(!(l&n)||l&i)&&(r[a]=tS(l,e)):c<=e&&(t.expiredLanes|=l),s&=~l}}function yf(t){return t=t.pendingLanes&-1073741825,t!==0?t:t&1073741824?1073741824:0}function Kx(){var t=Fl;return Fl<<=1,!(Fl&4194240)&&(Fl=64),t}function Qu(t){for(var e=[],n=0;31>n;n++)e.push(t);return e}function xl(t,e,n){t.pendingLanes|=e,e!==536870912&&(t.suspendedLanes=0,t.pingedLanes=0),t=t.eventTimes,e=31-Ni(e),t[e]=n}function iS(t,e){var n=t.pendingLanes&~e;t.pendingLanes=e,t.suspendedLanes=0,t.pingedLanes=0,t.expiredLanes&=e,t.mutableReadLanes&=e,t.entangledLanes&=e,e=t.entanglements;var i=t.eventTimes;for(t=t.expirationTimes;0<n;){var r=31-Ni(n),s=1<<r;e[r]=0,i[r]=-1,t[r]=-1,n&=~s}}function op(t,e){var n=t.entangledLanes|=e;for(t=t.entanglements;n;){var i=31-Ni(n),r=1<<i;r&e|t[i]&e&&(t[i]|=e),n&=~r}}var yt=0;function Zx(t){return t&=-t,1<t?4<t?t&268435455?16:536870912:4:1}var Jx,lp,Qx,ev,tv,Sf=!1,zl=[],Xr=null,$r=null,qr=null,Xo=new Map,$o=new Map,Or=[],rS="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function Jm(t,e){switch(t){case"focusin":case"focusout":Xr=null;break;case"dragenter":case"dragleave":$r=null;break;case"mouseover":case"mouseout":qr=null;break;case"pointerover":case"pointerout":Xo.delete(e.pointerId);break;case"gotpointercapture":case"lostpointercapture":$o.delete(e.pointerId)}}function co(t,e,n,i,r,s){return t===null||t.nativeEvent!==s?(t={blockedOn:e,domEventName:n,eventSystemFlags:i,nativeEvent:s,targetContainers:[r]},e!==null&&(e=_l(e),e!==null&&lp(e)),t):(t.eventSystemFlags|=i,e=t.targetContainers,r!==null&&e.indexOf(r)===-1&&e.push(r),t)}function sS(t,e,n,i,r){switch(e){case"focusin":return Xr=co(Xr,t,e,n,i,r),!0;case"dragenter":return $r=co($r,t,e,n,i,r),!0;case"mouseover":return qr=co(qr,t,e,n,i,r),!0;case"pointerover":var s=r.pointerId;return Xo.set(s,co(Xo.get(s)||null,t,e,n,i,r)),!0;case"gotpointercapture":return s=r.pointerId,$o.set(s,co($o.get(s)||null,t,e,n,i,r)),!0}return!1}function nv(t){var e=Ts(t.target);if(e!==null){var n=Gs(e);if(n!==null){if(e=n.tag,e===13){if(e=Vx(n),e!==null){t.blockedOn=e,tv(t.priority,function(){Qx(n)});return}}else if(e===3&&n.stateNode.current.memoizedState.isDehydrated){t.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}t.blockedOn=null}function wc(t){if(t.blockedOn!==null)return!1;for(var e=t.targetContainers;0<e.length;){var n=Mf(t.domEventName,t.eventSystemFlags,e[0],t.nativeEvent);if(n===null){n=t.nativeEvent;var i=new n.constructor(n.type,n);gf=i,n.target.dispatchEvent(i),gf=null}else return e=_l(n),e!==null&&lp(e),t.blockedOn=n,!1;e.shift()}return!0}function Qm(t,e,n){wc(t)&&n.delete(e)}function aS(){Sf=!1,Xr!==null&&wc(Xr)&&(Xr=null),$r!==null&&wc($r)&&($r=null),qr!==null&&wc(qr)&&(qr=null),Xo.forEach(Qm),$o.forEach(Qm)}function uo(t,e){t.blockedOn===e&&(t.blockedOn=null,Sf||(Sf=!0,oi.unstable_scheduleCallback(oi.unstable_NormalPriority,aS)))}function qo(t){function e(r){return uo(r,t)}if(0<zl.length){uo(zl[0],t);for(var n=1;n<zl.length;n++){var i=zl[n];i.blockedOn===t&&(i.blockedOn=null)}}for(Xr!==null&&uo(Xr,t),$r!==null&&uo($r,t),qr!==null&&uo(qr,t),Xo.forEach(e),$o.forEach(e),n=0;n<Or.length;n++)i=Or[n],i.blockedOn===t&&(i.blockedOn=null);for(;0<Or.length&&(n=Or[0],n.blockedOn===null);)nv(n),n.blockedOn===null&&Or.shift()}var Ca=br.ReactCurrentBatchConfig,Yc=!0;function oS(t,e,n,i){var r=yt,s=Ca.transition;Ca.transition=null;try{yt=1,cp(t,e,n,i)}finally{yt=r,Ca.transition=s}}function lS(t,e,n,i){var r=yt,s=Ca.transition;Ca.transition=null;try{yt=4,cp(t,e,n,i)}finally{yt=r,Ca.transition=s}}function cp(t,e,n,i){if(Yc){var r=Mf(t,e,n,i);if(r===null)cd(t,e,i,Kc,n),Jm(t,i);else if(sS(r,t,e,n,i))i.stopPropagation();else if(Jm(t,i),e&4&&-1<rS.indexOf(t)){for(;r!==null;){var s=_l(r);if(s!==null&&Jx(s),s=Mf(t,e,n,i),s===null&&cd(t,e,i,Kc,n),s===r)break;r=s}r!==null&&i.stopPropagation()}else cd(t,e,i,null,n)}}var Kc=null;function Mf(t,e,n,i){if(Kc=null,t=sp(i),t=Ts(t),t!==null)if(e=Gs(t),e===null)t=null;else if(n=e.tag,n===13){if(t=Vx(e),t!==null)return t;t=null}else if(n===3){if(e.stateNode.current.memoizedState.isDehydrated)return e.tag===3?e.stateNode.containerInfo:null;t=null}else e!==t&&(t=null);return Kc=t,null}function iv(t){switch(t){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(Yy()){case ap:return 1;case qx:return 4;case $c:case Ky:return 16;case Yx:return 536870912;default:return 16}default:return 16}}var jr=null,up=null,Tc=null;function rv(){if(Tc)return Tc;var t,e=up,n=e.length,i,r="value"in jr?jr.value:jr.textContent,s=r.length;for(t=0;t<n&&e[t]===r[t];t++);var a=n-t;for(i=1;i<=a&&e[n-i]===r[s-i];i++);return Tc=r.slice(t,1<i?1-i:void 0)}function bc(t){var e=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&e===13&&(t=13)):t=e,t===10&&(t=13),32<=t||t===13?t:0}function Bl(){return!0}function e0(){return!1}function ci(t){function e(n,i,r,s,a){this._reactName=n,this._targetInst=r,this.type=i,this.nativeEvent=s,this.target=a,this.currentTarget=null;for(var l in t)t.hasOwnProperty(l)&&(n=t[l],this[l]=n?n(s):s[l]);return this.isDefaultPrevented=(s.defaultPrevented!=null?s.defaultPrevented:s.returnValue===!1)?Bl:e0,this.isPropagationStopped=e0,this}return Ot(e.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=Bl)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=Bl)},persist:function(){},isPersistent:Bl}),e}var Ka={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},dp=ci(Ka),vl=Ot({},Ka,{view:0,detail:0}),cS=ci(vl),ed,td,fo,Cu=Ot({},vl,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:fp,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==fo&&(fo&&t.type==="mousemove"?(ed=t.screenX-fo.screenX,td=t.screenY-fo.screenY):td=ed=0,fo=t),ed)},movementY:function(t){return"movementY"in t?t.movementY:td}}),t0=ci(Cu),uS=Ot({},Cu,{dataTransfer:0}),dS=ci(uS),fS=Ot({},vl,{relatedTarget:0}),nd=ci(fS),hS=Ot({},Ka,{animationName:0,elapsedTime:0,pseudoElement:0}),pS=ci(hS),mS=Ot({},Ka,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),gS=ci(mS),xS=Ot({},Ka,{data:0}),n0=ci(xS),vS={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},_S={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},yS={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function SS(t){var e=this.nativeEvent;return e.getModifierState?e.getModifierState(t):(t=yS[t])?!!e[t]:!1}function fp(){return SS}var MS=Ot({},vl,{key:function(t){if(t.key){var e=vS[t.key]||t.key;if(e!=="Unidentified")return e}return t.type==="keypress"?(t=bc(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?_S[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:fp,charCode:function(t){return t.type==="keypress"?bc(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?bc(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),ES=ci(MS),wS=Ot({},Cu,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),i0=ci(wS),TS=Ot({},vl,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:fp}),bS=ci(TS),AS=Ot({},Ka,{propertyName:0,elapsedTime:0,pseudoElement:0}),RS=ci(AS),CS=Ot({},Cu,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),NS=ci(CS),PS=[9,13,27,32],hp=Mr&&"CompositionEvent"in window,Co=null;Mr&&"documentMode"in document&&(Co=document.documentMode);var LS=Mr&&"TextEvent"in window&&!Co,sv=Mr&&(!hp||Co&&8<Co&&11>=Co),r0=" ",s0=!1;function av(t,e){switch(t){case"keyup":return PS.indexOf(e.keyCode)!==-1;case"keydown":return e.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function ov(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var ma=!1;function DS(t,e){switch(t){case"compositionend":return ov(e);case"keypress":return e.which!==32?null:(s0=!0,r0);case"textInput":return t=e.data,t===r0&&s0?null:t;default:return null}}function IS(t,e){if(ma)return t==="compositionend"||!hp&&av(t,e)?(t=rv(),Tc=up=jr=null,ma=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(e.ctrlKey||e.altKey||e.metaKey)||e.ctrlKey&&e.altKey){if(e.char&&1<e.char.length)return e.char;if(e.which)return String.fromCharCode(e.which)}return null;case"compositionend":return sv&&e.locale!=="ko"?null:e.data;default:return null}}var US={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function a0(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e==="input"?!!US[t.type]:e==="textarea"}function lv(t,e,n,i){zx(i),e=Zc(e,"onChange"),0<e.length&&(n=new dp("onChange","change",null,n,i),t.push({event:n,listeners:e}))}var No=null,Yo=null;function kS(t){_v(t,0)}function Nu(t){var e=va(t);if(Lx(e))return t}function FS(t,e){if(t==="change")return e}var cv=!1;if(Mr){var id;if(Mr){var rd="oninput"in document;if(!rd){var o0=document.createElement("div");o0.setAttribute("oninput","return;"),rd=typeof o0.oninput=="function"}id=rd}else id=!1;cv=id&&(!document.documentMode||9<document.documentMode)}function l0(){No&&(No.detachEvent("onpropertychange",uv),Yo=No=null)}function uv(t){if(t.propertyName==="value"&&Nu(Yo)){var e=[];lv(e,Yo,t,sp(t)),Gx(kS,e)}}function OS(t,e,n){t==="focusin"?(l0(),No=e,Yo=n,No.attachEvent("onpropertychange",uv)):t==="focusout"&&l0()}function zS(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return Nu(Yo)}function BS(t,e){if(t==="click")return Nu(e)}function jS(t,e){if(t==="input"||t==="change")return Nu(e)}function HS(t,e){return t===e&&(t!==0||1/t===1/e)||t!==t&&e!==e}var Li=typeof Object.is=="function"?Object.is:HS;function Ko(t,e){if(Li(t,e))return!0;if(typeof t!="object"||t===null||typeof e!="object"||e===null)return!1;var n=Object.keys(t),i=Object.keys(e);if(n.length!==i.length)return!1;for(i=0;i<n.length;i++){var r=n[i];if(!rf.call(e,r)||!Li(t[r],e[r]))return!1}return!0}function c0(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function u0(t,e){var n=c0(t);t=0;for(var i;n;){if(n.nodeType===3){if(i=t+n.textContent.length,t<=e&&i>=e)return{node:n,offset:e-t};t=i}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=c0(n)}}function dv(t,e){return t&&e?t===e?!0:t&&t.nodeType===3?!1:e&&e.nodeType===3?dv(t,e.parentNode):"contains"in t?t.contains(e):t.compareDocumentPosition?!!(t.compareDocumentPosition(e)&16):!1:!1}function fv(){for(var t=window,e=Vc();e instanceof t.HTMLIFrameElement;){try{var n=typeof e.contentWindow.location.href=="string"}catch{n=!1}if(n)t=e.contentWindow;else break;e=Vc(t.document)}return e}function pp(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e&&(e==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||e==="textarea"||t.contentEditable==="true")}function GS(t){var e=fv(),n=t.focusedElem,i=t.selectionRange;if(e!==n&&n&&n.ownerDocument&&dv(n.ownerDocument.documentElement,n)){if(i!==null&&pp(n)){if(e=i.start,t=i.end,t===void 0&&(t=e),"selectionStart"in n)n.selectionStart=e,n.selectionEnd=Math.min(t,n.value.length);else if(t=(e=n.ownerDocument||document)&&e.defaultView||window,t.getSelection){t=t.getSelection();var r=n.textContent.length,s=Math.min(i.start,r);i=i.end===void 0?s:Math.min(i.end,r),!t.extend&&s>i&&(r=i,i=s,s=r),r=u0(n,s);var a=u0(n,i);r&&a&&(t.rangeCount!==1||t.anchorNode!==r.node||t.anchorOffset!==r.offset||t.focusNode!==a.node||t.focusOffset!==a.offset)&&(e=e.createRange(),e.setStart(r.node,r.offset),t.removeAllRanges(),s>i?(t.addRange(e),t.extend(a.node,a.offset)):(e.setEnd(a.node,a.offset),t.addRange(e)))}}for(e=[],t=n;t=t.parentNode;)t.nodeType===1&&e.push({element:t,left:t.scrollLeft,top:t.scrollTop});for(typeof n.focus=="function"&&n.focus(),n=0;n<e.length;n++)t=e[n],t.element.scrollLeft=t.left,t.element.scrollTop=t.top}}var VS=Mr&&"documentMode"in document&&11>=document.documentMode,ga=null,Ef=null,Po=null,wf=!1;function d0(t,e,n){var i=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;wf||ga==null||ga!==Vc(i)||(i=ga,"selectionStart"in i&&pp(i)?i={start:i.selectionStart,end:i.selectionEnd}:(i=(i.ownerDocument&&i.ownerDocument.defaultView||window).getSelection(),i={anchorNode:i.anchorNode,anchorOffset:i.anchorOffset,focusNode:i.focusNode,focusOffset:i.focusOffset}),Po&&Ko(Po,i)||(Po=i,i=Zc(Ef,"onSelect"),0<i.length&&(e=new dp("onSelect","select",null,e,n),t.push({event:e,listeners:i}),e.target=ga)))}function jl(t,e){var n={};return n[t.toLowerCase()]=e.toLowerCase(),n["Webkit"+t]="webkit"+e,n["Moz"+t]="moz"+e,n}var xa={animationend:jl("Animation","AnimationEnd"),animationiteration:jl("Animation","AnimationIteration"),animationstart:jl("Animation","AnimationStart"),transitionend:jl("Transition","TransitionEnd")},sd={},hv={};Mr&&(hv=document.createElement("div").style,"AnimationEvent"in window||(delete xa.animationend.animation,delete xa.animationiteration.animation,delete xa.animationstart.animation),"TransitionEvent"in window||delete xa.transitionend.transition);function Pu(t){if(sd[t])return sd[t];if(!xa[t])return t;var e=xa[t],n;for(n in e)if(e.hasOwnProperty(n)&&n in hv)return sd[t]=e[n];return t}var pv=Pu("animationend"),mv=Pu("animationiteration"),gv=Pu("animationstart"),xv=Pu("transitionend"),vv=new Map,f0="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function ss(t,e){vv.set(t,e),Hs(e,[t])}for(var ad=0;ad<f0.length;ad++){var od=f0[ad],WS=od.toLowerCase(),XS=od[0].toUpperCase()+od.slice(1);ss(WS,"on"+XS)}ss(pv,"onAnimationEnd");ss(mv,"onAnimationIteration");ss(gv,"onAnimationStart");ss("dblclick","onDoubleClick");ss("focusin","onFocus");ss("focusout","onBlur");ss(xv,"onTransitionEnd");ka("onMouseEnter",["mouseout","mouseover"]);ka("onMouseLeave",["mouseout","mouseover"]);ka("onPointerEnter",["pointerout","pointerover"]);ka("onPointerLeave",["pointerout","pointerover"]);Hs("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));Hs("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));Hs("onBeforeInput",["compositionend","keypress","textInput","paste"]);Hs("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));Hs("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));Hs("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var wo="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),$S=new Set("cancel close invalid load scroll toggle".split(" ").concat(wo));function h0(t,e,n){var i=t.type||"unknown-event";t.currentTarget=n,Wy(i,e,void 0,t),t.currentTarget=null}function _v(t,e){e=(e&4)!==0;for(var n=0;n<t.length;n++){var i=t[n],r=i.event;i=i.listeners;e:{var s=void 0;if(e)for(var a=i.length-1;0<=a;a--){var l=i[a],c=l.instance,u=l.currentTarget;if(l=l.listener,c!==s&&r.isPropagationStopped())break e;h0(r,l,u),s=c}else for(a=0;a<i.length;a++){if(l=i[a],c=l.instance,u=l.currentTarget,l=l.listener,c!==s&&r.isPropagationStopped())break e;h0(r,l,u),s=c}}}if(Xc)throw t=_f,Xc=!1,_f=null,t}function Tt(t,e){var n=e[Cf];n===void 0&&(n=e[Cf]=new Set);var i=t+"__bubble";n.has(i)||(yv(e,t,2,!1),n.add(i))}function ld(t,e,n){var i=0;e&&(i|=4),yv(n,t,i,e)}var Hl="_reactListening"+Math.random().toString(36).slice(2);function Zo(t){if(!t[Hl]){t[Hl]=!0,Ax.forEach(function(n){n!=="selectionchange"&&($S.has(n)||ld(n,!1,t),ld(n,!0,t))});var e=t.nodeType===9?t:t.ownerDocument;e===null||e[Hl]||(e[Hl]=!0,ld("selectionchange",!1,e))}}function yv(t,e,n,i){switch(iv(e)){case 1:var r=oS;break;case 4:r=lS;break;default:r=cp}n=r.bind(null,e,n,t),r=void 0,!vf||e!=="touchstart"&&e!=="touchmove"&&e!=="wheel"||(r=!0),i?r!==void 0?t.addEventListener(e,n,{capture:!0,passive:r}):t.addEventListener(e,n,!0):r!==void 0?t.addEventListener(e,n,{passive:r}):t.addEventListener(e,n,!1)}function cd(t,e,n,i,r){var s=i;if(!(e&1)&&!(e&2)&&i!==null)e:for(;;){if(i===null)return;var a=i.tag;if(a===3||a===4){var l=i.stateNode.containerInfo;if(l===r||l.nodeType===8&&l.parentNode===r)break;if(a===4)for(a=i.return;a!==null;){var c=a.tag;if((c===3||c===4)&&(c=a.stateNode.containerInfo,c===r||c.nodeType===8&&c.parentNode===r))return;a=a.return}for(;l!==null;){if(a=Ts(l),a===null)return;if(c=a.tag,c===5||c===6){i=s=a;continue e}l=l.parentNode}}i=i.return}Gx(function(){var u=s,h=sp(n),p=[];e:{var f=vv.get(t);if(f!==void 0){var g=dp,y=t;switch(t){case"keypress":if(bc(n)===0)break e;case"keydown":case"keyup":g=ES;break;case"focusin":y="focus",g=nd;break;case"focusout":y="blur",g=nd;break;case"beforeblur":case"afterblur":g=nd;break;case"click":if(n.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":g=t0;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":g=dS;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":g=bS;break;case pv:case mv:case gv:g=pS;break;case xv:g=RS;break;case"scroll":g=cS;break;case"wheel":g=NS;break;case"copy":case"cut":case"paste":g=gS;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":g=i0}var T=(e&4)!==0,_=!T&&t==="scroll",d=T?f!==null?f+"Capture":null:f;T=[];for(var m=u,S;m!==null;){S=m;var M=S.stateNode;if(S.tag===5&&M!==null&&(S=M,d!==null&&(M=Wo(m,d),M!=null&&T.push(Jo(m,M,S)))),_)break;m=m.return}0<T.length&&(f=new g(f,y,null,n,h),p.push({event:f,listeners:T}))}}if(!(e&7)){e:{if(f=t==="mouseover"||t==="pointerover",g=t==="mouseout"||t==="pointerout",f&&n!==gf&&(y=n.relatedTarget||n.fromElement)&&(Ts(y)||y[Er]))break e;if((g||f)&&(f=h.window===h?h:(f=h.ownerDocument)?f.defaultView||f.parentWindow:window,g?(y=n.relatedTarget||n.toElement,g=u,y=y?Ts(y):null,y!==null&&(_=Gs(y),y!==_||y.tag!==5&&y.tag!==6)&&(y=null)):(g=null,y=u),g!==y)){if(T=t0,M="onMouseLeave",d="onMouseEnter",m="mouse",(t==="pointerout"||t==="pointerover")&&(T=i0,M="onPointerLeave",d="onPointerEnter",m="pointer"),_=g==null?f:va(g),S=y==null?f:va(y),f=new T(M,m+"leave",g,n,h),f.target=_,f.relatedTarget=S,M=null,Ts(h)===u&&(T=new T(d,m+"enter",y,n,h),T.target=S,T.relatedTarget=_,M=T),_=M,g&&y)t:{for(T=g,d=y,m=0,S=T;S;S=Ys(S))m++;for(S=0,M=d;M;M=Ys(M))S++;for(;0<m-S;)T=Ys(T),m--;for(;0<S-m;)d=Ys(d),S--;for(;m--;){if(T===d||d!==null&&T===d.alternate)break t;T=Ys(T),d=Ys(d)}T=null}else T=null;g!==null&&p0(p,f,g,T,!1),y!==null&&_!==null&&p0(p,_,y,T,!0)}}e:{if(f=u?va(u):window,g=f.nodeName&&f.nodeName.toLowerCase(),g==="select"||g==="input"&&f.type==="file")var R=FS;else if(a0(f))if(cv)R=jS;else{R=zS;var A=OS}else(g=f.nodeName)&&g.toLowerCase()==="input"&&(f.type==="checkbox"||f.type==="radio")&&(R=BS);if(R&&(R=R(t,u))){lv(p,R,n,h);break e}A&&A(t,f,u),t==="focusout"&&(A=f._wrapperState)&&A.controlled&&f.type==="number"&&df(f,"number",f.value)}switch(A=u?va(u):window,t){case"focusin":(a0(A)||A.contentEditable==="true")&&(ga=A,Ef=u,Po=null);break;case"focusout":Po=Ef=ga=null;break;case"mousedown":wf=!0;break;case"contextmenu":case"mouseup":case"dragend":wf=!1,d0(p,n,h);break;case"selectionchange":if(VS)break;case"keydown":case"keyup":d0(p,n,h)}var x;if(hp)e:{switch(t){case"compositionstart":var w="onCompositionStart";break e;case"compositionend":w="onCompositionEnd";break e;case"compositionupdate":w="onCompositionUpdate";break e}w=void 0}else ma?av(t,n)&&(w="onCompositionEnd"):t==="keydown"&&n.keyCode===229&&(w="onCompositionStart");w&&(sv&&n.locale!=="ko"&&(ma||w!=="onCompositionStart"?w==="onCompositionEnd"&&ma&&(x=rv()):(jr=h,up="value"in jr?jr.value:jr.textContent,ma=!0)),A=Zc(u,w),0<A.length&&(w=new n0(w,t,null,n,h),p.push({event:w,listeners:A}),x?w.data=x:(x=ov(n),x!==null&&(w.data=x)))),(x=LS?DS(t,n):IS(t,n))&&(u=Zc(u,"onBeforeInput"),0<u.length&&(h=new n0("onBeforeInput","beforeinput",null,n,h),p.push({event:h,listeners:u}),h.data=x))}_v(p,e)})}function Jo(t,e,n){return{instance:t,listener:e,currentTarget:n}}function Zc(t,e){for(var n=e+"Capture",i=[];t!==null;){var r=t,s=r.stateNode;r.tag===5&&s!==null&&(r=s,s=Wo(t,n),s!=null&&i.unshift(Jo(t,s,r)),s=Wo(t,e),s!=null&&i.push(Jo(t,s,r))),t=t.return}return i}function Ys(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5);return t||null}function p0(t,e,n,i,r){for(var s=e._reactName,a=[];n!==null&&n!==i;){var l=n,c=l.alternate,u=l.stateNode;if(c!==null&&c===i)break;l.tag===5&&u!==null&&(l=u,r?(c=Wo(n,s),c!=null&&a.unshift(Jo(n,c,l))):r||(c=Wo(n,s),c!=null&&a.push(Jo(n,c,l)))),n=n.return}a.length!==0&&t.push({event:e,listeners:a})}var qS=/\r\n?/g,YS=/\u0000|\uFFFD/g;function m0(t){return(typeof t=="string"?t:""+t).replace(qS,`
`).replace(YS,"")}function Gl(t,e,n){if(e=m0(e),m0(t)!==e&&n)throw Error(me(425))}function Jc(){}var Tf=null,bf=null;function Af(t,e){return t==="textarea"||t==="noscript"||typeof e.children=="string"||typeof e.children=="number"||typeof e.dangerouslySetInnerHTML=="object"&&e.dangerouslySetInnerHTML!==null&&e.dangerouslySetInnerHTML.__html!=null}var Rf=typeof setTimeout=="function"?setTimeout:void 0,KS=typeof clearTimeout=="function"?clearTimeout:void 0,g0=typeof Promise=="function"?Promise:void 0,ZS=typeof queueMicrotask=="function"?queueMicrotask:typeof g0<"u"?function(t){return g0.resolve(null).then(t).catch(JS)}:Rf;function JS(t){setTimeout(function(){throw t})}function ud(t,e){var n=e,i=0;do{var r=n.nextSibling;if(t.removeChild(n),r&&r.nodeType===8)if(n=r.data,n==="/$"){if(i===0){t.removeChild(r),qo(e);return}i--}else n!=="$"&&n!=="$?"&&n!=="$!"||i++;n=r}while(n);qo(e)}function Yr(t){for(;t!=null;t=t.nextSibling){var e=t.nodeType;if(e===1||e===3)break;if(e===8){if(e=t.data,e==="$"||e==="$!"||e==="$?")break;if(e==="/$")return null}}return t}function x0(t){t=t.previousSibling;for(var e=0;t;){if(t.nodeType===8){var n=t.data;if(n==="$"||n==="$!"||n==="$?"){if(e===0)return t;e--}else n==="/$"&&e++}t=t.previousSibling}return null}var Za=Math.random().toString(36).slice(2),Vi="__reactFiber$"+Za,Qo="__reactProps$"+Za,Er="__reactContainer$"+Za,Cf="__reactEvents$"+Za,QS="__reactListeners$"+Za,eM="__reactHandles$"+Za;function Ts(t){var e=t[Vi];if(e)return e;for(var n=t.parentNode;n;){if(e=n[Er]||n[Vi]){if(n=e.alternate,e.child!==null||n!==null&&n.child!==null)for(t=x0(t);t!==null;){if(n=t[Vi])return n;t=x0(t)}return e}t=n,n=t.parentNode}return null}function _l(t){return t=t[Vi]||t[Er],!t||t.tag!==5&&t.tag!==6&&t.tag!==13&&t.tag!==3?null:t}function va(t){if(t.tag===5||t.tag===6)return t.stateNode;throw Error(me(33))}function Lu(t){return t[Qo]||null}var Nf=[],_a=-1;function as(t){return{current:t}}function bt(t){0>_a||(t.current=Nf[_a],Nf[_a]=null,_a--)}function wt(t,e){_a++,Nf[_a]=t.current,t.current=e}var ts={},Cn=as(ts),Wn=as(!1),Ls=ts;function Fa(t,e){var n=t.type.contextTypes;if(!n)return ts;var i=t.stateNode;if(i&&i.__reactInternalMemoizedUnmaskedChildContext===e)return i.__reactInternalMemoizedMaskedChildContext;var r={},s;for(s in n)r[s]=e[s];return i&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=e,t.__reactInternalMemoizedMaskedChildContext=r),r}function Xn(t){return t=t.childContextTypes,t!=null}function Qc(){bt(Wn),bt(Cn)}function v0(t,e,n){if(Cn.current!==ts)throw Error(me(168));wt(Cn,e),wt(Wn,n)}function Sv(t,e,n){var i=t.stateNode;if(e=e.childContextTypes,typeof i.getChildContext!="function")return n;i=i.getChildContext();for(var r in i)if(!(r in e))throw Error(me(108,Oy(t)||"Unknown",r));return Ot({},n,i)}function eu(t){return t=(t=t.stateNode)&&t.__reactInternalMemoizedMergedChildContext||ts,Ls=Cn.current,wt(Cn,t),wt(Wn,Wn.current),!0}function _0(t,e,n){var i=t.stateNode;if(!i)throw Error(me(169));n?(t=Sv(t,e,Ls),i.__reactInternalMemoizedMergedChildContext=t,bt(Wn),bt(Cn),wt(Cn,t)):bt(Wn),wt(Wn,n)}var ur=null,Du=!1,dd=!1;function Mv(t){ur===null?ur=[t]:ur.push(t)}function tM(t){Du=!0,Mv(t)}function os(){if(!dd&&ur!==null){dd=!0;var t=0,e=yt;try{var n=ur;for(yt=1;t<n.length;t++){var i=n[t];do i=i(!0);while(i!==null)}ur=null,Du=!1}catch(r){throw ur!==null&&(ur=ur.slice(t+1)),$x(ap,os),r}finally{yt=e,dd=!1}}return null}var ya=[],Sa=0,tu=null,nu=0,fi=[],hi=0,Ds=null,pr=1,mr="";function Ms(t,e){ya[Sa++]=nu,ya[Sa++]=tu,tu=t,nu=e}function Ev(t,e,n){fi[hi++]=pr,fi[hi++]=mr,fi[hi++]=Ds,Ds=t;var i=pr;t=mr;var r=32-Ni(i)-1;i&=~(1<<r),n+=1;var s=32-Ni(e)+r;if(30<s){var a=r-r%5;s=(i&(1<<a)-1).toString(32),i>>=a,r-=a,pr=1<<32-Ni(e)+r|n<<r|i,mr=s+t}else pr=1<<s|n<<r|i,mr=t}function mp(t){t.return!==null&&(Ms(t,1),Ev(t,1,0))}function gp(t){for(;t===tu;)tu=ya[--Sa],ya[Sa]=null,nu=ya[--Sa],ya[Sa]=null;for(;t===Ds;)Ds=fi[--hi],fi[hi]=null,mr=fi[--hi],fi[hi]=null,pr=fi[--hi],fi[hi]=null}var ai=null,si=null,Pt=!1,Ai=null;function wv(t,e){var n=pi(5,null,null,0);n.elementType="DELETED",n.stateNode=e,n.return=t,e=t.deletions,e===null?(t.deletions=[n],t.flags|=16):e.push(n)}function y0(t,e){switch(t.tag){case 5:var n=t.type;return e=e.nodeType!==1||n.toLowerCase()!==e.nodeName.toLowerCase()?null:e,e!==null?(t.stateNode=e,ai=t,si=Yr(e.firstChild),!0):!1;case 6:return e=t.pendingProps===""||e.nodeType!==3?null:e,e!==null?(t.stateNode=e,ai=t,si=null,!0):!1;case 13:return e=e.nodeType!==8?null:e,e!==null?(n=Ds!==null?{id:pr,overflow:mr}:null,t.memoizedState={dehydrated:e,treeContext:n,retryLane:1073741824},n=pi(18,null,null,0),n.stateNode=e,n.return=t,t.child=n,ai=t,si=null,!0):!1;default:return!1}}function Pf(t){return(t.mode&1)!==0&&(t.flags&128)===0}function Lf(t){if(Pt){var e=si;if(e){var n=e;if(!y0(t,e)){if(Pf(t))throw Error(me(418));e=Yr(n.nextSibling);var i=ai;e&&y0(t,e)?wv(i,n):(t.flags=t.flags&-4097|2,Pt=!1,ai=t)}}else{if(Pf(t))throw Error(me(418));t.flags=t.flags&-4097|2,Pt=!1,ai=t}}}function S0(t){for(t=t.return;t!==null&&t.tag!==5&&t.tag!==3&&t.tag!==13;)t=t.return;ai=t}function Vl(t){if(t!==ai)return!1;if(!Pt)return S0(t),Pt=!0,!1;var e;if((e=t.tag!==3)&&!(e=t.tag!==5)&&(e=t.type,e=e!=="head"&&e!=="body"&&!Af(t.type,t.memoizedProps)),e&&(e=si)){if(Pf(t))throw Tv(),Error(me(418));for(;e;)wv(t,e),e=Yr(e.nextSibling)}if(S0(t),t.tag===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(me(317));e:{for(t=t.nextSibling,e=0;t;){if(t.nodeType===8){var n=t.data;if(n==="/$"){if(e===0){si=Yr(t.nextSibling);break e}e--}else n!=="$"&&n!=="$!"&&n!=="$?"||e++}t=t.nextSibling}si=null}}else si=ai?Yr(t.stateNode.nextSibling):null;return!0}function Tv(){for(var t=si;t;)t=Yr(t.nextSibling)}function Oa(){si=ai=null,Pt=!1}function xp(t){Ai===null?Ai=[t]:Ai.push(t)}var nM=br.ReactCurrentBatchConfig;function ho(t,e,n){if(t=n.ref,t!==null&&typeof t!="function"&&typeof t!="object"){if(n._owner){if(n=n._owner,n){if(n.tag!==1)throw Error(me(309));var i=n.stateNode}if(!i)throw Error(me(147,t));var r=i,s=""+t;return e!==null&&e.ref!==null&&typeof e.ref=="function"&&e.ref._stringRef===s?e.ref:(e=function(a){var l=r.refs;a===null?delete l[s]:l[s]=a},e._stringRef=s,e)}if(typeof t!="string")throw Error(me(284));if(!n._owner)throw Error(me(290,t))}return t}function Wl(t,e){throw t=Object.prototype.toString.call(e),Error(me(31,t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t))}function M0(t){var e=t._init;return e(t._payload)}function bv(t){function e(d,m){if(t){var S=d.deletions;S===null?(d.deletions=[m],d.flags|=16):S.push(m)}}function n(d,m){if(!t)return null;for(;m!==null;)e(d,m),m=m.sibling;return null}function i(d,m){for(d=new Map;m!==null;)m.key!==null?d.set(m.key,m):d.set(m.index,m),m=m.sibling;return d}function r(d,m){return d=Qr(d,m),d.index=0,d.sibling=null,d}function s(d,m,S){return d.index=S,t?(S=d.alternate,S!==null?(S=S.index,S<m?(d.flags|=2,m):S):(d.flags|=2,m)):(d.flags|=1048576,m)}function a(d){return t&&d.alternate===null&&(d.flags|=2),d}function l(d,m,S,M){return m===null||m.tag!==6?(m=vd(S,d.mode,M),m.return=d,m):(m=r(m,S),m.return=d,m)}function c(d,m,S,M){var R=S.type;return R===pa?h(d,m,S.props.children,M,S.key):m!==null&&(m.elementType===R||typeof R=="object"&&R!==null&&R.$$typeof===Ur&&M0(R)===m.type)?(M=r(m,S.props),M.ref=ho(d,m,S),M.return=d,M):(M=Dc(S.type,S.key,S.props,null,d.mode,M),M.ref=ho(d,m,S),M.return=d,M)}function u(d,m,S,M){return m===null||m.tag!==4||m.stateNode.containerInfo!==S.containerInfo||m.stateNode.implementation!==S.implementation?(m=_d(S,d.mode,M),m.return=d,m):(m=r(m,S.children||[]),m.return=d,m)}function h(d,m,S,M,R){return m===null||m.tag!==7?(m=Ns(S,d.mode,M,R),m.return=d,m):(m=r(m,S),m.return=d,m)}function p(d,m,S){if(typeof m=="string"&&m!==""||typeof m=="number")return m=vd(""+m,d.mode,S),m.return=d,m;if(typeof m=="object"&&m!==null){switch(m.$$typeof){case Il:return S=Dc(m.type,m.key,m.props,null,d.mode,S),S.ref=ho(d,null,m),S.return=d,S;case ha:return m=_d(m,d.mode,S),m.return=d,m;case Ur:var M=m._init;return p(d,M(m._payload),S)}if(Mo(m)||oo(m))return m=Ns(m,d.mode,S,null),m.return=d,m;Wl(d,m)}return null}function f(d,m,S,M){var R=m!==null?m.key:null;if(typeof S=="string"&&S!==""||typeof S=="number")return R!==null?null:l(d,m,""+S,M);if(typeof S=="object"&&S!==null){switch(S.$$typeof){case Il:return S.key===R?c(d,m,S,M):null;case ha:return S.key===R?u(d,m,S,M):null;case Ur:return R=S._init,f(d,m,R(S._payload),M)}if(Mo(S)||oo(S))return R!==null?null:h(d,m,S,M,null);Wl(d,S)}return null}function g(d,m,S,M,R){if(typeof M=="string"&&M!==""||typeof M=="number")return d=d.get(S)||null,l(m,d,""+M,R);if(typeof M=="object"&&M!==null){switch(M.$$typeof){case Il:return d=d.get(M.key===null?S:M.key)||null,c(m,d,M,R);case ha:return d=d.get(M.key===null?S:M.key)||null,u(m,d,M,R);case Ur:var A=M._init;return g(d,m,S,A(M._payload),R)}if(Mo(M)||oo(M))return d=d.get(S)||null,h(m,d,M,R,null);Wl(m,M)}return null}function y(d,m,S,M){for(var R=null,A=null,x=m,w=m=0,L=null;x!==null&&w<S.length;w++){x.index>w?(L=x,x=null):L=x.sibling;var P=f(d,x,S[w],M);if(P===null){x===null&&(x=L);break}t&&x&&P.alternate===null&&e(d,x),m=s(P,m,w),A===null?R=P:A.sibling=P,A=P,x=L}if(w===S.length)return n(d,x),Pt&&Ms(d,w),R;if(x===null){for(;w<S.length;w++)x=p(d,S[w],M),x!==null&&(m=s(x,m,w),A===null?R=x:A.sibling=x,A=x);return Pt&&Ms(d,w),R}for(x=i(d,x);w<S.length;w++)L=g(x,d,w,S[w],M),L!==null&&(t&&L.alternate!==null&&x.delete(L.key===null?w:L.key),m=s(L,m,w),A===null?R=L:A.sibling=L,A=L);return t&&x.forEach(function(U){return e(d,U)}),Pt&&Ms(d,w),R}function T(d,m,S,M){var R=oo(S);if(typeof R!="function")throw Error(me(150));if(S=R.call(S),S==null)throw Error(me(151));for(var A=R=null,x=m,w=m=0,L=null,P=S.next();x!==null&&!P.done;w++,P=S.next()){x.index>w?(L=x,x=null):L=x.sibling;var U=f(d,x,P.value,M);if(U===null){x===null&&(x=L);break}t&&x&&U.alternate===null&&e(d,x),m=s(U,m,w),A===null?R=U:A.sibling=U,A=U,x=L}if(P.done)return n(d,x),Pt&&Ms(d,w),R;if(x===null){for(;!P.done;w++,P=S.next())P=p(d,P.value,M),P!==null&&(m=s(P,m,w),A===null?R=P:A.sibling=P,A=P);return Pt&&Ms(d,w),R}for(x=i(d,x);!P.done;w++,P=S.next())P=g(x,d,w,P.value,M),P!==null&&(t&&P.alternate!==null&&x.delete(P.key===null?w:P.key),m=s(P,m,w),A===null?R=P:A.sibling=P,A=P);return t&&x.forEach(function(j){return e(d,j)}),Pt&&Ms(d,w),R}function _(d,m,S,M){if(typeof S=="object"&&S!==null&&S.type===pa&&S.key===null&&(S=S.props.children),typeof S=="object"&&S!==null){switch(S.$$typeof){case Il:e:{for(var R=S.key,A=m;A!==null;){if(A.key===R){if(R=S.type,R===pa){if(A.tag===7){n(d,A.sibling),m=r(A,S.props.children),m.return=d,d=m;break e}}else if(A.elementType===R||typeof R=="object"&&R!==null&&R.$$typeof===Ur&&M0(R)===A.type){n(d,A.sibling),m=r(A,S.props),m.ref=ho(d,A,S),m.return=d,d=m;break e}n(d,A);break}else e(d,A);A=A.sibling}S.type===pa?(m=Ns(S.props.children,d.mode,M,S.key),m.return=d,d=m):(M=Dc(S.type,S.key,S.props,null,d.mode,M),M.ref=ho(d,m,S),M.return=d,d=M)}return a(d);case ha:e:{for(A=S.key;m!==null;){if(m.key===A)if(m.tag===4&&m.stateNode.containerInfo===S.containerInfo&&m.stateNode.implementation===S.implementation){n(d,m.sibling),m=r(m,S.children||[]),m.return=d,d=m;break e}else{n(d,m);break}else e(d,m);m=m.sibling}m=_d(S,d.mode,M),m.return=d,d=m}return a(d);case Ur:return A=S._init,_(d,m,A(S._payload),M)}if(Mo(S))return y(d,m,S,M);if(oo(S))return T(d,m,S,M);Wl(d,S)}return typeof S=="string"&&S!==""||typeof S=="number"?(S=""+S,m!==null&&m.tag===6?(n(d,m.sibling),m=r(m,S),m.return=d,d=m):(n(d,m),m=vd(S,d.mode,M),m.return=d,d=m),a(d)):n(d,m)}return _}var za=bv(!0),Av=bv(!1),iu=as(null),ru=null,Ma=null,vp=null;function _p(){vp=Ma=ru=null}function yp(t){var e=iu.current;bt(iu),t._currentValue=e}function Df(t,e,n){for(;t!==null;){var i=t.alternate;if((t.childLanes&e)!==e?(t.childLanes|=e,i!==null&&(i.childLanes|=e)):i!==null&&(i.childLanes&e)!==e&&(i.childLanes|=e),t===n)break;t=t.return}}function Na(t,e){ru=t,vp=Ma=null,t=t.dependencies,t!==null&&t.firstContext!==null&&(t.lanes&e&&(Gn=!0),t.firstContext=null)}function gi(t){var e=t._currentValue;if(vp!==t)if(t={context:t,memoizedValue:e,next:null},Ma===null){if(ru===null)throw Error(me(308));Ma=t,ru.dependencies={lanes:0,firstContext:t}}else Ma=Ma.next=t;return e}var bs=null;function Sp(t){bs===null?bs=[t]:bs.push(t)}function Rv(t,e,n,i){var r=e.interleaved;return r===null?(n.next=n,Sp(e)):(n.next=r.next,r.next=n),e.interleaved=n,wr(t,i)}function wr(t,e){t.lanes|=e;var n=t.alternate;for(n!==null&&(n.lanes|=e),n=t,t=t.return;t!==null;)t.childLanes|=e,n=t.alternate,n!==null&&(n.childLanes|=e),n=t,t=t.return;return n.tag===3?n.stateNode:null}var kr=!1;function Mp(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function Cv(t,e){t=t.updateQueue,e.updateQueue===t&&(e.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,effects:t.effects})}function vr(t,e){return{eventTime:t,lane:e,tag:0,payload:null,callback:null,next:null}}function Kr(t,e,n){var i=t.updateQueue;if(i===null)return null;if(i=i.shared,pt&2){var r=i.pending;return r===null?e.next=e:(e.next=r.next,r.next=e),i.pending=e,wr(t,n)}return r=i.interleaved,r===null?(e.next=e,Sp(i)):(e.next=r.next,r.next=e),i.interleaved=e,wr(t,n)}function Ac(t,e,n){if(e=e.updateQueue,e!==null&&(e=e.shared,(n&4194240)!==0)){var i=e.lanes;i&=t.pendingLanes,n|=i,e.lanes=n,op(t,n)}}function E0(t,e){var n=t.updateQueue,i=t.alternate;if(i!==null&&(i=i.updateQueue,n===i)){var r=null,s=null;if(n=n.firstBaseUpdate,n!==null){do{var a={eventTime:n.eventTime,lane:n.lane,tag:n.tag,payload:n.payload,callback:n.callback,next:null};s===null?r=s=a:s=s.next=a,n=n.next}while(n!==null);s===null?r=s=e:s=s.next=e}else r=s=e;n={baseState:i.baseState,firstBaseUpdate:r,lastBaseUpdate:s,shared:i.shared,effects:i.effects},t.updateQueue=n;return}t=n.lastBaseUpdate,t===null?n.firstBaseUpdate=e:t.next=e,n.lastBaseUpdate=e}function su(t,e,n,i){var r=t.updateQueue;kr=!1;var s=r.firstBaseUpdate,a=r.lastBaseUpdate,l=r.shared.pending;if(l!==null){r.shared.pending=null;var c=l,u=c.next;c.next=null,a===null?s=u:a.next=u,a=c;var h=t.alternate;h!==null&&(h=h.updateQueue,l=h.lastBaseUpdate,l!==a&&(l===null?h.firstBaseUpdate=u:l.next=u,h.lastBaseUpdate=c))}if(s!==null){var p=r.baseState;a=0,h=u=c=null,l=s;do{var f=l.lane,g=l.eventTime;if((i&f)===f){h!==null&&(h=h.next={eventTime:g,lane:0,tag:l.tag,payload:l.payload,callback:l.callback,next:null});e:{var y=t,T=l;switch(f=e,g=n,T.tag){case 1:if(y=T.payload,typeof y=="function"){p=y.call(g,p,f);break e}p=y;break e;case 3:y.flags=y.flags&-65537|128;case 0:if(y=T.payload,f=typeof y=="function"?y.call(g,p,f):y,f==null)break e;p=Ot({},p,f);break e;case 2:kr=!0}}l.callback!==null&&l.lane!==0&&(t.flags|=64,f=r.effects,f===null?r.effects=[l]:f.push(l))}else g={eventTime:g,lane:f,tag:l.tag,payload:l.payload,callback:l.callback,next:null},h===null?(u=h=g,c=p):h=h.next=g,a|=f;if(l=l.next,l===null){if(l=r.shared.pending,l===null)break;f=l,l=f.next,f.next=null,r.lastBaseUpdate=f,r.shared.pending=null}}while(!0);if(h===null&&(c=p),r.baseState=c,r.firstBaseUpdate=u,r.lastBaseUpdate=h,e=r.shared.interleaved,e!==null){r=e;do a|=r.lane,r=r.next;while(r!==e)}else s===null&&(r.shared.lanes=0);Us|=a,t.lanes=a,t.memoizedState=p}}function w0(t,e,n){if(t=e.effects,e.effects=null,t!==null)for(e=0;e<t.length;e++){var i=t[e],r=i.callback;if(r!==null){if(i.callback=null,i=n,typeof r!="function")throw Error(me(191,r));r.call(i)}}}var yl={},Ki=as(yl),el=as(yl),tl=as(yl);function As(t){if(t===yl)throw Error(me(174));return t}function Ep(t,e){switch(wt(tl,e),wt(el,t),wt(Ki,yl),t=e.nodeType,t){case 9:case 11:e=(e=e.documentElement)?e.namespaceURI:hf(null,"");break;default:t=t===8?e.parentNode:e,e=t.namespaceURI||null,t=t.tagName,e=hf(e,t)}bt(Ki),wt(Ki,e)}function Ba(){bt(Ki),bt(el),bt(tl)}function Nv(t){As(tl.current);var e=As(Ki.current),n=hf(e,t.type);e!==n&&(wt(el,t),wt(Ki,n))}function wp(t){el.current===t&&(bt(Ki),bt(el))}var It=as(0);function au(t){for(var e=t;e!==null;){if(e.tag===13){var n=e.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||n.data==="$?"||n.data==="$!"))return e}else if(e.tag===19&&e.memoizedProps.revealOrder!==void 0){if(e.flags&128)return e}else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return null;e=e.return}e.sibling.return=e.return,e=e.sibling}return null}var fd=[];function Tp(){for(var t=0;t<fd.length;t++)fd[t]._workInProgressVersionPrimary=null;fd.length=0}var Rc=br.ReactCurrentDispatcher,hd=br.ReactCurrentBatchConfig,Is=0,kt=null,an=null,dn=null,ou=!1,Lo=!1,nl=0,iM=0;function Sn(){throw Error(me(321))}function bp(t,e){if(e===null)return!1;for(var n=0;n<e.length&&n<t.length;n++)if(!Li(t[n],e[n]))return!1;return!0}function Ap(t,e,n,i,r,s){if(Is=s,kt=e,e.memoizedState=null,e.updateQueue=null,e.lanes=0,Rc.current=t===null||t.memoizedState===null?oM:lM,t=n(i,r),Lo){s=0;do{if(Lo=!1,nl=0,25<=s)throw Error(me(301));s+=1,dn=an=null,e.updateQueue=null,Rc.current=cM,t=n(i,r)}while(Lo)}if(Rc.current=lu,e=an!==null&&an.next!==null,Is=0,dn=an=kt=null,ou=!1,e)throw Error(me(300));return t}function Rp(){var t=nl!==0;return nl=0,t}function Hi(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return dn===null?kt.memoizedState=dn=t:dn=dn.next=t,dn}function xi(){if(an===null){var t=kt.alternate;t=t!==null?t.memoizedState:null}else t=an.next;var e=dn===null?kt.memoizedState:dn.next;if(e!==null)dn=e,an=t;else{if(t===null)throw Error(me(310));an=t,t={memoizedState:an.memoizedState,baseState:an.baseState,baseQueue:an.baseQueue,queue:an.queue,next:null},dn===null?kt.memoizedState=dn=t:dn=dn.next=t}return dn}function il(t,e){return typeof e=="function"?e(t):e}function pd(t){var e=xi(),n=e.queue;if(n===null)throw Error(me(311));n.lastRenderedReducer=t;var i=an,r=i.baseQueue,s=n.pending;if(s!==null){if(r!==null){var a=r.next;r.next=s.next,s.next=a}i.baseQueue=r=s,n.pending=null}if(r!==null){s=r.next,i=i.baseState;var l=a=null,c=null,u=s;do{var h=u.lane;if((Is&h)===h)c!==null&&(c=c.next={lane:0,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null}),i=u.hasEagerState?u.eagerState:t(i,u.action);else{var p={lane:h,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null};c===null?(l=c=p,a=i):c=c.next=p,kt.lanes|=h,Us|=h}u=u.next}while(u!==null&&u!==s);c===null?a=i:c.next=l,Li(i,e.memoizedState)||(Gn=!0),e.memoizedState=i,e.baseState=a,e.baseQueue=c,n.lastRenderedState=i}if(t=n.interleaved,t!==null){r=t;do s=r.lane,kt.lanes|=s,Us|=s,r=r.next;while(r!==t)}else r===null&&(n.lanes=0);return[e.memoizedState,n.dispatch]}function md(t){var e=xi(),n=e.queue;if(n===null)throw Error(me(311));n.lastRenderedReducer=t;var i=n.dispatch,r=n.pending,s=e.memoizedState;if(r!==null){n.pending=null;var a=r=r.next;do s=t(s,a.action),a=a.next;while(a!==r);Li(s,e.memoizedState)||(Gn=!0),e.memoizedState=s,e.baseQueue===null&&(e.baseState=s),n.lastRenderedState=s}return[s,i]}function Pv(){}function Lv(t,e){var n=kt,i=xi(),r=e(),s=!Li(i.memoizedState,r);if(s&&(i.memoizedState=r,Gn=!0),i=i.queue,Cp(Uv.bind(null,n,i,t),[t]),i.getSnapshot!==e||s||dn!==null&&dn.memoizedState.tag&1){if(n.flags|=2048,rl(9,Iv.bind(null,n,i,r,e),void 0,null),fn===null)throw Error(me(349));Is&30||Dv(n,e,r)}return r}function Dv(t,e,n){t.flags|=16384,t={getSnapshot:e,value:n},e=kt.updateQueue,e===null?(e={lastEffect:null,stores:null},kt.updateQueue=e,e.stores=[t]):(n=e.stores,n===null?e.stores=[t]:n.push(t))}function Iv(t,e,n,i){e.value=n,e.getSnapshot=i,kv(e)&&Fv(t)}function Uv(t,e,n){return n(function(){kv(e)&&Fv(t)})}function kv(t){var e=t.getSnapshot;t=t.value;try{var n=e();return!Li(t,n)}catch{return!0}}function Fv(t){var e=wr(t,1);e!==null&&Pi(e,t,1,-1)}function T0(t){var e=Hi();return typeof t=="function"&&(t=t()),e.memoizedState=e.baseState=t,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:il,lastRenderedState:t},e.queue=t,t=t.dispatch=aM.bind(null,kt,t),[e.memoizedState,t]}function rl(t,e,n,i){return t={tag:t,create:e,destroy:n,deps:i,next:null},e=kt.updateQueue,e===null?(e={lastEffect:null,stores:null},kt.updateQueue=e,e.lastEffect=t.next=t):(n=e.lastEffect,n===null?e.lastEffect=t.next=t:(i=n.next,n.next=t,t.next=i,e.lastEffect=t)),t}function Ov(){return xi().memoizedState}function Cc(t,e,n,i){var r=Hi();kt.flags|=t,r.memoizedState=rl(1|e,n,void 0,i===void 0?null:i)}function Iu(t,e,n,i){var r=xi();i=i===void 0?null:i;var s=void 0;if(an!==null){var a=an.memoizedState;if(s=a.destroy,i!==null&&bp(i,a.deps)){r.memoizedState=rl(e,n,s,i);return}}kt.flags|=t,r.memoizedState=rl(1|e,n,s,i)}function b0(t,e){return Cc(8390656,8,t,e)}function Cp(t,e){return Iu(2048,8,t,e)}function zv(t,e){return Iu(4,2,t,e)}function Bv(t,e){return Iu(4,4,t,e)}function jv(t,e){if(typeof e=="function")return t=t(),e(t),function(){e(null)};if(e!=null)return t=t(),e.current=t,function(){e.current=null}}function Hv(t,e,n){return n=n!=null?n.concat([t]):null,Iu(4,4,jv.bind(null,e,t),n)}function Np(){}function Gv(t,e){var n=xi();e=e===void 0?null:e;var i=n.memoizedState;return i!==null&&e!==null&&bp(e,i[1])?i[0]:(n.memoizedState=[t,e],t)}function Vv(t,e){var n=xi();e=e===void 0?null:e;var i=n.memoizedState;return i!==null&&e!==null&&bp(e,i[1])?i[0]:(t=t(),n.memoizedState=[t,e],t)}function Wv(t,e,n){return Is&21?(Li(n,e)||(n=Kx(),kt.lanes|=n,Us|=n,t.baseState=!0),e):(t.baseState&&(t.baseState=!1,Gn=!0),t.memoizedState=n)}function rM(t,e){var n=yt;yt=n!==0&&4>n?n:4,t(!0);var i=hd.transition;hd.transition={};try{t(!1),e()}finally{yt=n,hd.transition=i}}function Xv(){return xi().memoizedState}function sM(t,e,n){var i=Jr(t);if(n={lane:i,action:n,hasEagerState:!1,eagerState:null,next:null},$v(t))qv(e,n);else if(n=Rv(t,e,n,i),n!==null){var r=Ln();Pi(n,t,i,r),Yv(n,e,i)}}function aM(t,e,n){var i=Jr(t),r={lane:i,action:n,hasEagerState:!1,eagerState:null,next:null};if($v(t))qv(e,r);else{var s=t.alternate;if(t.lanes===0&&(s===null||s.lanes===0)&&(s=e.lastRenderedReducer,s!==null))try{var a=e.lastRenderedState,l=s(a,n);if(r.hasEagerState=!0,r.eagerState=l,Li(l,a)){var c=e.interleaved;c===null?(r.next=r,Sp(e)):(r.next=c.next,c.next=r),e.interleaved=r;return}}catch{}finally{}n=Rv(t,e,r,i),n!==null&&(r=Ln(),Pi(n,t,i,r),Yv(n,e,i))}}function $v(t){var e=t.alternate;return t===kt||e!==null&&e===kt}function qv(t,e){Lo=ou=!0;var n=t.pending;n===null?e.next=e:(e.next=n.next,n.next=e),t.pending=e}function Yv(t,e,n){if(n&4194240){var i=e.lanes;i&=t.pendingLanes,n|=i,e.lanes=n,op(t,n)}}var lu={readContext:gi,useCallback:Sn,useContext:Sn,useEffect:Sn,useImperativeHandle:Sn,useInsertionEffect:Sn,useLayoutEffect:Sn,useMemo:Sn,useReducer:Sn,useRef:Sn,useState:Sn,useDebugValue:Sn,useDeferredValue:Sn,useTransition:Sn,useMutableSource:Sn,useSyncExternalStore:Sn,useId:Sn,unstable_isNewReconciler:!1},oM={readContext:gi,useCallback:function(t,e){return Hi().memoizedState=[t,e===void 0?null:e],t},useContext:gi,useEffect:b0,useImperativeHandle:function(t,e,n){return n=n!=null?n.concat([t]):null,Cc(4194308,4,jv.bind(null,e,t),n)},useLayoutEffect:function(t,e){return Cc(4194308,4,t,e)},useInsertionEffect:function(t,e){return Cc(4,2,t,e)},useMemo:function(t,e){var n=Hi();return e=e===void 0?null:e,t=t(),n.memoizedState=[t,e],t},useReducer:function(t,e,n){var i=Hi();return e=n!==void 0?n(e):e,i.memoizedState=i.baseState=e,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:e},i.queue=t,t=t.dispatch=sM.bind(null,kt,t),[i.memoizedState,t]},useRef:function(t){var e=Hi();return t={current:t},e.memoizedState=t},useState:T0,useDebugValue:Np,useDeferredValue:function(t){return Hi().memoizedState=t},useTransition:function(){var t=T0(!1),e=t[0];return t=rM.bind(null,t[1]),Hi().memoizedState=t,[e,t]},useMutableSource:function(){},useSyncExternalStore:function(t,e,n){var i=kt,r=Hi();if(Pt){if(n===void 0)throw Error(me(407));n=n()}else{if(n=e(),fn===null)throw Error(me(349));Is&30||Dv(i,e,n)}r.memoizedState=n;var s={value:n,getSnapshot:e};return r.queue=s,b0(Uv.bind(null,i,s,t),[t]),i.flags|=2048,rl(9,Iv.bind(null,i,s,n,e),void 0,null),n},useId:function(){var t=Hi(),e=fn.identifierPrefix;if(Pt){var n=mr,i=pr;n=(i&~(1<<32-Ni(i)-1)).toString(32)+n,e=":"+e+"R"+n,n=nl++,0<n&&(e+="H"+n.toString(32)),e+=":"}else n=iM++,e=":"+e+"r"+n.toString(32)+":";return t.memoizedState=e},unstable_isNewReconciler:!1},lM={readContext:gi,useCallback:Gv,useContext:gi,useEffect:Cp,useImperativeHandle:Hv,useInsertionEffect:zv,useLayoutEffect:Bv,useMemo:Vv,useReducer:pd,useRef:Ov,useState:function(){return pd(il)},useDebugValue:Np,useDeferredValue:function(t){var e=xi();return Wv(e,an.memoizedState,t)},useTransition:function(){var t=pd(il)[0],e=xi().memoizedState;return[t,e]},useMutableSource:Pv,useSyncExternalStore:Lv,useId:Xv,unstable_isNewReconciler:!1},cM={readContext:gi,useCallback:Gv,useContext:gi,useEffect:Cp,useImperativeHandle:Hv,useInsertionEffect:zv,useLayoutEffect:Bv,useMemo:Vv,useReducer:md,useRef:Ov,useState:function(){return md(il)},useDebugValue:Np,useDeferredValue:function(t){var e=xi();return an===null?e.memoizedState=t:Wv(e,an.memoizedState,t)},useTransition:function(){var t=md(il)[0],e=xi().memoizedState;return[t,e]},useMutableSource:Pv,useSyncExternalStore:Lv,useId:Xv,unstable_isNewReconciler:!1};function wi(t,e){if(t&&t.defaultProps){e=Ot({},e),t=t.defaultProps;for(var n in t)e[n]===void 0&&(e[n]=t[n]);return e}return e}function If(t,e,n,i){e=t.memoizedState,n=n(i,e),n=n==null?e:Ot({},e,n),t.memoizedState=n,t.lanes===0&&(t.updateQueue.baseState=n)}var Uu={isMounted:function(t){return(t=t._reactInternals)?Gs(t)===t:!1},enqueueSetState:function(t,e,n){t=t._reactInternals;var i=Ln(),r=Jr(t),s=vr(i,r);s.payload=e,n!=null&&(s.callback=n),e=Kr(t,s,r),e!==null&&(Pi(e,t,r,i),Ac(e,t,r))},enqueueReplaceState:function(t,e,n){t=t._reactInternals;var i=Ln(),r=Jr(t),s=vr(i,r);s.tag=1,s.payload=e,n!=null&&(s.callback=n),e=Kr(t,s,r),e!==null&&(Pi(e,t,r,i),Ac(e,t,r))},enqueueForceUpdate:function(t,e){t=t._reactInternals;var n=Ln(),i=Jr(t),r=vr(n,i);r.tag=2,e!=null&&(r.callback=e),e=Kr(t,r,i),e!==null&&(Pi(e,t,i,n),Ac(e,t,i))}};function A0(t,e,n,i,r,s,a){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(i,s,a):e.prototype&&e.prototype.isPureReactComponent?!Ko(n,i)||!Ko(r,s):!0}function Kv(t,e,n){var i=!1,r=ts,s=e.contextType;return typeof s=="object"&&s!==null?s=gi(s):(r=Xn(e)?Ls:Cn.current,i=e.contextTypes,s=(i=i!=null)?Fa(t,r):ts),e=new e(n,s),t.memoizedState=e.state!==null&&e.state!==void 0?e.state:null,e.updater=Uu,t.stateNode=e,e._reactInternals=t,i&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=r,t.__reactInternalMemoizedMaskedChildContext=s),e}function R0(t,e,n,i){t=e.state,typeof e.componentWillReceiveProps=="function"&&e.componentWillReceiveProps(n,i),typeof e.UNSAFE_componentWillReceiveProps=="function"&&e.UNSAFE_componentWillReceiveProps(n,i),e.state!==t&&Uu.enqueueReplaceState(e,e.state,null)}function Uf(t,e,n,i){var r=t.stateNode;r.props=n,r.state=t.memoizedState,r.refs={},Mp(t);var s=e.contextType;typeof s=="object"&&s!==null?r.context=gi(s):(s=Xn(e)?Ls:Cn.current,r.context=Fa(t,s)),r.state=t.memoizedState,s=e.getDerivedStateFromProps,typeof s=="function"&&(If(t,e,s,n),r.state=t.memoizedState),typeof e.getDerivedStateFromProps=="function"||typeof r.getSnapshotBeforeUpdate=="function"||typeof r.UNSAFE_componentWillMount!="function"&&typeof r.componentWillMount!="function"||(e=r.state,typeof r.componentWillMount=="function"&&r.componentWillMount(),typeof r.UNSAFE_componentWillMount=="function"&&r.UNSAFE_componentWillMount(),e!==r.state&&Uu.enqueueReplaceState(r,r.state,null),su(t,n,r,i),r.state=t.memoizedState),typeof r.componentDidMount=="function"&&(t.flags|=4194308)}function ja(t,e){try{var n="",i=e;do n+=Fy(i),i=i.return;while(i);var r=n}catch(s){r=`
Error generating stack: `+s.message+`
`+s.stack}return{value:t,source:e,stack:r,digest:null}}function gd(t,e,n){return{value:t,source:null,stack:n??null,digest:e??null}}function kf(t,e){try{console.error(e.value)}catch(n){setTimeout(function(){throw n})}}var uM=typeof WeakMap=="function"?WeakMap:Map;function Zv(t,e,n){n=vr(-1,n),n.tag=3,n.payload={element:null};var i=e.value;return n.callback=function(){uu||(uu=!0,Xf=i),kf(t,e)},n}function Jv(t,e,n){n=vr(-1,n),n.tag=3;var i=t.type.getDerivedStateFromError;if(typeof i=="function"){var r=e.value;n.payload=function(){return i(r)},n.callback=function(){kf(t,e)}}var s=t.stateNode;return s!==null&&typeof s.componentDidCatch=="function"&&(n.callback=function(){kf(t,e),typeof i!="function"&&(Zr===null?Zr=new Set([this]):Zr.add(this));var a=e.stack;this.componentDidCatch(e.value,{componentStack:a!==null?a:""})}),n}function C0(t,e,n){var i=t.pingCache;if(i===null){i=t.pingCache=new uM;var r=new Set;i.set(e,r)}else r=i.get(e),r===void 0&&(r=new Set,i.set(e,r));r.has(n)||(r.add(n),t=wM.bind(null,t,e,n),e.then(t,t))}function N0(t){do{var e;if((e=t.tag===13)&&(e=t.memoizedState,e=e!==null?e.dehydrated!==null:!0),e)return t;t=t.return}while(t!==null);return null}function P0(t,e,n,i,r){return t.mode&1?(t.flags|=65536,t.lanes=r,t):(t===e?t.flags|=65536:(t.flags|=128,n.flags|=131072,n.flags&=-52805,n.tag===1&&(n.alternate===null?n.tag=17:(e=vr(-1,1),e.tag=2,Kr(n,e,1))),n.lanes|=1),t)}var dM=br.ReactCurrentOwner,Gn=!1;function Pn(t,e,n,i){e.child=t===null?Av(e,null,n,i):za(e,t.child,n,i)}function L0(t,e,n,i,r){n=n.render;var s=e.ref;return Na(e,r),i=Ap(t,e,n,i,s,r),n=Rp(),t!==null&&!Gn?(e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~r,Tr(t,e,r)):(Pt&&n&&mp(e),e.flags|=1,Pn(t,e,i,r),e.child)}function D0(t,e,n,i,r){if(t===null){var s=n.type;return typeof s=="function"&&!Op(s)&&s.defaultProps===void 0&&n.compare===null&&n.defaultProps===void 0?(e.tag=15,e.type=s,Qv(t,e,s,i,r)):(t=Dc(n.type,null,i,e,e.mode,r),t.ref=e.ref,t.return=e,e.child=t)}if(s=t.child,!(t.lanes&r)){var a=s.memoizedProps;if(n=n.compare,n=n!==null?n:Ko,n(a,i)&&t.ref===e.ref)return Tr(t,e,r)}return e.flags|=1,t=Qr(s,i),t.ref=e.ref,t.return=e,e.child=t}function Qv(t,e,n,i,r){if(t!==null){var s=t.memoizedProps;if(Ko(s,i)&&t.ref===e.ref)if(Gn=!1,e.pendingProps=i=s,(t.lanes&r)!==0)t.flags&131072&&(Gn=!0);else return e.lanes=t.lanes,Tr(t,e,r)}return Ff(t,e,n,i,r)}function e_(t,e,n){var i=e.pendingProps,r=i.children,s=t!==null?t.memoizedState:null;if(i.mode==="hidden")if(!(e.mode&1))e.memoizedState={baseLanes:0,cachePool:null,transitions:null},wt(wa,ni),ni|=n;else{if(!(n&1073741824))return t=s!==null?s.baseLanes|n:n,e.lanes=e.childLanes=1073741824,e.memoizedState={baseLanes:t,cachePool:null,transitions:null},e.updateQueue=null,wt(wa,ni),ni|=t,null;e.memoizedState={baseLanes:0,cachePool:null,transitions:null},i=s!==null?s.baseLanes:n,wt(wa,ni),ni|=i}else s!==null?(i=s.baseLanes|n,e.memoizedState=null):i=n,wt(wa,ni),ni|=i;return Pn(t,e,r,n),e.child}function t_(t,e){var n=e.ref;(t===null&&n!==null||t!==null&&t.ref!==n)&&(e.flags|=512,e.flags|=2097152)}function Ff(t,e,n,i,r){var s=Xn(n)?Ls:Cn.current;return s=Fa(e,s),Na(e,r),n=Ap(t,e,n,i,s,r),i=Rp(),t!==null&&!Gn?(e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~r,Tr(t,e,r)):(Pt&&i&&mp(e),e.flags|=1,Pn(t,e,n,r),e.child)}function I0(t,e,n,i,r){if(Xn(n)){var s=!0;eu(e)}else s=!1;if(Na(e,r),e.stateNode===null)Nc(t,e),Kv(e,n,i),Uf(e,n,i,r),i=!0;else if(t===null){var a=e.stateNode,l=e.memoizedProps;a.props=l;var c=a.context,u=n.contextType;typeof u=="object"&&u!==null?u=gi(u):(u=Xn(n)?Ls:Cn.current,u=Fa(e,u));var h=n.getDerivedStateFromProps,p=typeof h=="function"||typeof a.getSnapshotBeforeUpdate=="function";p||typeof a.UNSAFE_componentWillReceiveProps!="function"&&typeof a.componentWillReceiveProps!="function"||(l!==i||c!==u)&&R0(e,a,i,u),kr=!1;var f=e.memoizedState;a.state=f,su(e,i,a,r),c=e.memoizedState,l!==i||f!==c||Wn.current||kr?(typeof h=="function"&&(If(e,n,h,i),c=e.memoizedState),(l=kr||A0(e,n,l,i,f,c,u))?(p||typeof a.UNSAFE_componentWillMount!="function"&&typeof a.componentWillMount!="function"||(typeof a.componentWillMount=="function"&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount=="function"&&a.UNSAFE_componentWillMount()),typeof a.componentDidMount=="function"&&(e.flags|=4194308)):(typeof a.componentDidMount=="function"&&(e.flags|=4194308),e.memoizedProps=i,e.memoizedState=c),a.props=i,a.state=c,a.context=u,i=l):(typeof a.componentDidMount=="function"&&(e.flags|=4194308),i=!1)}else{a=e.stateNode,Cv(t,e),l=e.memoizedProps,u=e.type===e.elementType?l:wi(e.type,l),a.props=u,p=e.pendingProps,f=a.context,c=n.contextType,typeof c=="object"&&c!==null?c=gi(c):(c=Xn(n)?Ls:Cn.current,c=Fa(e,c));var g=n.getDerivedStateFromProps;(h=typeof g=="function"||typeof a.getSnapshotBeforeUpdate=="function")||typeof a.UNSAFE_componentWillReceiveProps!="function"&&typeof a.componentWillReceiveProps!="function"||(l!==p||f!==c)&&R0(e,a,i,c),kr=!1,f=e.memoizedState,a.state=f,su(e,i,a,r);var y=e.memoizedState;l!==p||f!==y||Wn.current||kr?(typeof g=="function"&&(If(e,n,g,i),y=e.memoizedState),(u=kr||A0(e,n,u,i,f,y,c)||!1)?(h||typeof a.UNSAFE_componentWillUpdate!="function"&&typeof a.componentWillUpdate!="function"||(typeof a.componentWillUpdate=="function"&&a.componentWillUpdate(i,y,c),typeof a.UNSAFE_componentWillUpdate=="function"&&a.UNSAFE_componentWillUpdate(i,y,c)),typeof a.componentDidUpdate=="function"&&(e.flags|=4),typeof a.getSnapshotBeforeUpdate=="function"&&(e.flags|=1024)):(typeof a.componentDidUpdate!="function"||l===t.memoizedProps&&f===t.memoizedState||(e.flags|=4),typeof a.getSnapshotBeforeUpdate!="function"||l===t.memoizedProps&&f===t.memoizedState||(e.flags|=1024),e.memoizedProps=i,e.memoizedState=y),a.props=i,a.state=y,a.context=c,i=u):(typeof a.componentDidUpdate!="function"||l===t.memoizedProps&&f===t.memoizedState||(e.flags|=4),typeof a.getSnapshotBeforeUpdate!="function"||l===t.memoizedProps&&f===t.memoizedState||(e.flags|=1024),i=!1)}return Of(t,e,n,i,s,r)}function Of(t,e,n,i,r,s){t_(t,e);var a=(e.flags&128)!==0;if(!i&&!a)return r&&_0(e,n,!1),Tr(t,e,s);i=e.stateNode,dM.current=e;var l=a&&typeof n.getDerivedStateFromError!="function"?null:i.render();return e.flags|=1,t!==null&&a?(e.child=za(e,t.child,null,s),e.child=za(e,null,l,s)):Pn(t,e,l,s),e.memoizedState=i.state,r&&_0(e,n,!0),e.child}function n_(t){var e=t.stateNode;e.pendingContext?v0(t,e.pendingContext,e.pendingContext!==e.context):e.context&&v0(t,e.context,!1),Ep(t,e.containerInfo)}function U0(t,e,n,i,r){return Oa(),xp(r),e.flags|=256,Pn(t,e,n,i),e.child}var zf={dehydrated:null,treeContext:null,retryLane:0};function Bf(t){return{baseLanes:t,cachePool:null,transitions:null}}function i_(t,e,n){var i=e.pendingProps,r=It.current,s=!1,a=(e.flags&128)!==0,l;if((l=a)||(l=t!==null&&t.memoizedState===null?!1:(r&2)!==0),l?(s=!0,e.flags&=-129):(t===null||t.memoizedState!==null)&&(r|=1),wt(It,r&1),t===null)return Lf(e),t=e.memoizedState,t!==null&&(t=t.dehydrated,t!==null)?(e.mode&1?t.data==="$!"?e.lanes=8:e.lanes=1073741824:e.lanes=1,null):(a=i.children,t=i.fallback,s?(i=e.mode,s=e.child,a={mode:"hidden",children:a},!(i&1)&&s!==null?(s.childLanes=0,s.pendingProps=a):s=Ou(a,i,0,null),t=Ns(t,i,n,null),s.return=e,t.return=e,s.sibling=t,e.child=s,e.child.memoizedState=Bf(n),e.memoizedState=zf,t):Pp(e,a));if(r=t.memoizedState,r!==null&&(l=r.dehydrated,l!==null))return fM(t,e,a,i,l,r,n);if(s){s=i.fallback,a=e.mode,r=t.child,l=r.sibling;var c={mode:"hidden",children:i.children};return!(a&1)&&e.child!==r?(i=e.child,i.childLanes=0,i.pendingProps=c,e.deletions=null):(i=Qr(r,c),i.subtreeFlags=r.subtreeFlags&14680064),l!==null?s=Qr(l,s):(s=Ns(s,a,n,null),s.flags|=2),s.return=e,i.return=e,i.sibling=s,e.child=i,i=s,s=e.child,a=t.child.memoizedState,a=a===null?Bf(n):{baseLanes:a.baseLanes|n,cachePool:null,transitions:a.transitions},s.memoizedState=a,s.childLanes=t.childLanes&~n,e.memoizedState=zf,i}return s=t.child,t=s.sibling,i=Qr(s,{mode:"visible",children:i.children}),!(e.mode&1)&&(i.lanes=n),i.return=e,i.sibling=null,t!==null&&(n=e.deletions,n===null?(e.deletions=[t],e.flags|=16):n.push(t)),e.child=i,e.memoizedState=null,i}function Pp(t,e){return e=Ou({mode:"visible",children:e},t.mode,0,null),e.return=t,t.child=e}function Xl(t,e,n,i){return i!==null&&xp(i),za(e,t.child,null,n),t=Pp(e,e.pendingProps.children),t.flags|=2,e.memoizedState=null,t}function fM(t,e,n,i,r,s,a){if(n)return e.flags&256?(e.flags&=-257,i=gd(Error(me(422))),Xl(t,e,a,i)):e.memoizedState!==null?(e.child=t.child,e.flags|=128,null):(s=i.fallback,r=e.mode,i=Ou({mode:"visible",children:i.children},r,0,null),s=Ns(s,r,a,null),s.flags|=2,i.return=e,s.return=e,i.sibling=s,e.child=i,e.mode&1&&za(e,t.child,null,a),e.child.memoizedState=Bf(a),e.memoizedState=zf,s);if(!(e.mode&1))return Xl(t,e,a,null);if(r.data==="$!"){if(i=r.nextSibling&&r.nextSibling.dataset,i)var l=i.dgst;return i=l,s=Error(me(419)),i=gd(s,i,void 0),Xl(t,e,a,i)}if(l=(a&t.childLanes)!==0,Gn||l){if(i=fn,i!==null){switch(a&-a){case 4:r=2;break;case 16:r=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:r=32;break;case 536870912:r=268435456;break;default:r=0}r=r&(i.suspendedLanes|a)?0:r,r!==0&&r!==s.retryLane&&(s.retryLane=r,wr(t,r),Pi(i,t,r,-1))}return Fp(),i=gd(Error(me(421))),Xl(t,e,a,i)}return r.data==="$?"?(e.flags|=128,e.child=t.child,e=TM.bind(null,t),r._reactRetry=e,null):(t=s.treeContext,si=Yr(r.nextSibling),ai=e,Pt=!0,Ai=null,t!==null&&(fi[hi++]=pr,fi[hi++]=mr,fi[hi++]=Ds,pr=t.id,mr=t.overflow,Ds=e),e=Pp(e,i.children),e.flags|=4096,e)}function k0(t,e,n){t.lanes|=e;var i=t.alternate;i!==null&&(i.lanes|=e),Df(t.return,e,n)}function xd(t,e,n,i,r){var s=t.memoizedState;s===null?t.memoizedState={isBackwards:e,rendering:null,renderingStartTime:0,last:i,tail:n,tailMode:r}:(s.isBackwards=e,s.rendering=null,s.renderingStartTime=0,s.last=i,s.tail=n,s.tailMode=r)}function r_(t,e,n){var i=e.pendingProps,r=i.revealOrder,s=i.tail;if(Pn(t,e,i.children,n),i=It.current,i&2)i=i&1|2,e.flags|=128;else{if(t!==null&&t.flags&128)e:for(t=e.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&k0(t,n,e);else if(t.tag===19)k0(t,n,e);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break e;for(;t.sibling===null;){if(t.return===null||t.return===e)break e;t=t.return}t.sibling.return=t.return,t=t.sibling}i&=1}if(wt(It,i),!(e.mode&1))e.memoizedState=null;else switch(r){case"forwards":for(n=e.child,r=null;n!==null;)t=n.alternate,t!==null&&au(t)===null&&(r=n),n=n.sibling;n=r,n===null?(r=e.child,e.child=null):(r=n.sibling,n.sibling=null),xd(e,!1,r,n,s);break;case"backwards":for(n=null,r=e.child,e.child=null;r!==null;){if(t=r.alternate,t!==null&&au(t)===null){e.child=r;break}t=r.sibling,r.sibling=n,n=r,r=t}xd(e,!0,n,null,s);break;case"together":xd(e,!1,null,null,void 0);break;default:e.memoizedState=null}return e.child}function Nc(t,e){!(e.mode&1)&&t!==null&&(t.alternate=null,e.alternate=null,e.flags|=2)}function Tr(t,e,n){if(t!==null&&(e.dependencies=t.dependencies),Us|=e.lanes,!(n&e.childLanes))return null;if(t!==null&&e.child!==t.child)throw Error(me(153));if(e.child!==null){for(t=e.child,n=Qr(t,t.pendingProps),e.child=n,n.return=e;t.sibling!==null;)t=t.sibling,n=n.sibling=Qr(t,t.pendingProps),n.return=e;n.sibling=null}return e.child}function hM(t,e,n){switch(e.tag){case 3:n_(e),Oa();break;case 5:Nv(e);break;case 1:Xn(e.type)&&eu(e);break;case 4:Ep(e,e.stateNode.containerInfo);break;case 10:var i=e.type._context,r=e.memoizedProps.value;wt(iu,i._currentValue),i._currentValue=r;break;case 13:if(i=e.memoizedState,i!==null)return i.dehydrated!==null?(wt(It,It.current&1),e.flags|=128,null):n&e.child.childLanes?i_(t,e,n):(wt(It,It.current&1),t=Tr(t,e,n),t!==null?t.sibling:null);wt(It,It.current&1);break;case 19:if(i=(n&e.childLanes)!==0,t.flags&128){if(i)return r_(t,e,n);e.flags|=128}if(r=e.memoizedState,r!==null&&(r.rendering=null,r.tail=null,r.lastEffect=null),wt(It,It.current),i)break;return null;case 22:case 23:return e.lanes=0,e_(t,e,n)}return Tr(t,e,n)}var s_,jf,a_,o_;s_=function(t,e){for(var n=e.child;n!==null;){if(n.tag===5||n.tag===6)t.appendChild(n.stateNode);else if(n.tag!==4&&n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return;n=n.return}n.sibling.return=n.return,n=n.sibling}};jf=function(){};a_=function(t,e,n,i){var r=t.memoizedProps;if(r!==i){t=e.stateNode,As(Ki.current);var s=null;switch(n){case"input":r=cf(t,r),i=cf(t,i),s=[];break;case"select":r=Ot({},r,{value:void 0}),i=Ot({},i,{value:void 0}),s=[];break;case"textarea":r=ff(t,r),i=ff(t,i),s=[];break;default:typeof r.onClick!="function"&&typeof i.onClick=="function"&&(t.onclick=Jc)}pf(n,i);var a;n=null;for(u in r)if(!i.hasOwnProperty(u)&&r.hasOwnProperty(u)&&r[u]!=null)if(u==="style"){var l=r[u];for(a in l)l.hasOwnProperty(a)&&(n||(n={}),n[a]="")}else u!=="dangerouslySetInnerHTML"&&u!=="children"&&u!=="suppressContentEditableWarning"&&u!=="suppressHydrationWarning"&&u!=="autoFocus"&&(Go.hasOwnProperty(u)?s||(s=[]):(s=s||[]).push(u,null));for(u in i){var c=i[u];if(l=r!=null?r[u]:void 0,i.hasOwnProperty(u)&&c!==l&&(c!=null||l!=null))if(u==="style")if(l){for(a in l)!l.hasOwnProperty(a)||c&&c.hasOwnProperty(a)||(n||(n={}),n[a]="");for(a in c)c.hasOwnProperty(a)&&l[a]!==c[a]&&(n||(n={}),n[a]=c[a])}else n||(s||(s=[]),s.push(u,n)),n=c;else u==="dangerouslySetInnerHTML"?(c=c?c.__html:void 0,l=l?l.__html:void 0,c!=null&&l!==c&&(s=s||[]).push(u,c)):u==="children"?typeof c!="string"&&typeof c!="number"||(s=s||[]).push(u,""+c):u!=="suppressContentEditableWarning"&&u!=="suppressHydrationWarning"&&(Go.hasOwnProperty(u)?(c!=null&&u==="onScroll"&&Tt("scroll",t),s||l===c||(s=[])):(s=s||[]).push(u,c))}n&&(s=s||[]).push("style",n);var u=s;(e.updateQueue=u)&&(e.flags|=4)}};o_=function(t,e,n,i){n!==i&&(e.flags|=4)};function po(t,e){if(!Pt)switch(t.tailMode){case"hidden":e=t.tail;for(var n=null;e!==null;)e.alternate!==null&&(n=e),e=e.sibling;n===null?t.tail=null:n.sibling=null;break;case"collapsed":n=t.tail;for(var i=null;n!==null;)n.alternate!==null&&(i=n),n=n.sibling;i===null?e||t.tail===null?t.tail=null:t.tail.sibling=null:i.sibling=null}}function Mn(t){var e=t.alternate!==null&&t.alternate.child===t.child,n=0,i=0;if(e)for(var r=t.child;r!==null;)n|=r.lanes|r.childLanes,i|=r.subtreeFlags&14680064,i|=r.flags&14680064,r.return=t,r=r.sibling;else for(r=t.child;r!==null;)n|=r.lanes|r.childLanes,i|=r.subtreeFlags,i|=r.flags,r.return=t,r=r.sibling;return t.subtreeFlags|=i,t.childLanes=n,e}function pM(t,e,n){var i=e.pendingProps;switch(gp(e),e.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Mn(e),null;case 1:return Xn(e.type)&&Qc(),Mn(e),null;case 3:return i=e.stateNode,Ba(),bt(Wn),bt(Cn),Tp(),i.pendingContext&&(i.context=i.pendingContext,i.pendingContext=null),(t===null||t.child===null)&&(Vl(e)?e.flags|=4:t===null||t.memoizedState.isDehydrated&&!(e.flags&256)||(e.flags|=1024,Ai!==null&&(Yf(Ai),Ai=null))),jf(t,e),Mn(e),null;case 5:wp(e);var r=As(tl.current);if(n=e.type,t!==null&&e.stateNode!=null)a_(t,e,n,i,r),t.ref!==e.ref&&(e.flags|=512,e.flags|=2097152);else{if(!i){if(e.stateNode===null)throw Error(me(166));return Mn(e),null}if(t=As(Ki.current),Vl(e)){i=e.stateNode,n=e.type;var s=e.memoizedProps;switch(i[Vi]=e,i[Qo]=s,t=(e.mode&1)!==0,n){case"dialog":Tt("cancel",i),Tt("close",i);break;case"iframe":case"object":case"embed":Tt("load",i);break;case"video":case"audio":for(r=0;r<wo.length;r++)Tt(wo[r],i);break;case"source":Tt("error",i);break;case"img":case"image":case"link":Tt("error",i),Tt("load",i);break;case"details":Tt("toggle",i);break;case"input":Wm(i,s),Tt("invalid",i);break;case"select":i._wrapperState={wasMultiple:!!s.multiple},Tt("invalid",i);break;case"textarea":$m(i,s),Tt("invalid",i)}pf(n,s),r=null;for(var a in s)if(s.hasOwnProperty(a)){var l=s[a];a==="children"?typeof l=="string"?i.textContent!==l&&(s.suppressHydrationWarning!==!0&&Gl(i.textContent,l,t),r=["children",l]):typeof l=="number"&&i.textContent!==""+l&&(s.suppressHydrationWarning!==!0&&Gl(i.textContent,l,t),r=["children",""+l]):Go.hasOwnProperty(a)&&l!=null&&a==="onScroll"&&Tt("scroll",i)}switch(n){case"input":Ul(i),Xm(i,s,!0);break;case"textarea":Ul(i),qm(i);break;case"select":case"option":break;default:typeof s.onClick=="function"&&(i.onclick=Jc)}i=r,e.updateQueue=i,i!==null&&(e.flags|=4)}else{a=r.nodeType===9?r:r.ownerDocument,t==="http://www.w3.org/1999/xhtml"&&(t=Ux(n)),t==="http://www.w3.org/1999/xhtml"?n==="script"?(t=a.createElement("div"),t.innerHTML="<script><\/script>",t=t.removeChild(t.firstChild)):typeof i.is=="string"?t=a.createElement(n,{is:i.is}):(t=a.createElement(n),n==="select"&&(a=t,i.multiple?a.multiple=!0:i.size&&(a.size=i.size))):t=a.createElementNS(t,n),t[Vi]=e,t[Qo]=i,s_(t,e,!1,!1),e.stateNode=t;e:{switch(a=mf(n,i),n){case"dialog":Tt("cancel",t),Tt("close",t),r=i;break;case"iframe":case"object":case"embed":Tt("load",t),r=i;break;case"video":case"audio":for(r=0;r<wo.length;r++)Tt(wo[r],t);r=i;break;case"source":Tt("error",t),r=i;break;case"img":case"image":case"link":Tt("error",t),Tt("load",t),r=i;break;case"details":Tt("toggle",t),r=i;break;case"input":Wm(t,i),r=cf(t,i),Tt("invalid",t);break;case"option":r=i;break;case"select":t._wrapperState={wasMultiple:!!i.multiple},r=Ot({},i,{value:void 0}),Tt("invalid",t);break;case"textarea":$m(t,i),r=ff(t,i),Tt("invalid",t);break;default:r=i}pf(n,r),l=r;for(s in l)if(l.hasOwnProperty(s)){var c=l[s];s==="style"?Ox(t,c):s==="dangerouslySetInnerHTML"?(c=c?c.__html:void 0,c!=null&&kx(t,c)):s==="children"?typeof c=="string"?(n!=="textarea"||c!=="")&&Vo(t,c):typeof c=="number"&&Vo(t,""+c):s!=="suppressContentEditableWarning"&&s!=="suppressHydrationWarning"&&s!=="autoFocus"&&(Go.hasOwnProperty(s)?c!=null&&s==="onScroll"&&Tt("scroll",t):c!=null&&tp(t,s,c,a))}switch(n){case"input":Ul(t),Xm(t,i,!1);break;case"textarea":Ul(t),qm(t);break;case"option":i.value!=null&&t.setAttribute("value",""+es(i.value));break;case"select":t.multiple=!!i.multiple,s=i.value,s!=null?ba(t,!!i.multiple,s,!1):i.defaultValue!=null&&ba(t,!!i.multiple,i.defaultValue,!0);break;default:typeof r.onClick=="function"&&(t.onclick=Jc)}switch(n){case"button":case"input":case"select":case"textarea":i=!!i.autoFocus;break e;case"img":i=!0;break e;default:i=!1}}i&&(e.flags|=4)}e.ref!==null&&(e.flags|=512,e.flags|=2097152)}return Mn(e),null;case 6:if(t&&e.stateNode!=null)o_(t,e,t.memoizedProps,i);else{if(typeof i!="string"&&e.stateNode===null)throw Error(me(166));if(n=As(tl.current),As(Ki.current),Vl(e)){if(i=e.stateNode,n=e.memoizedProps,i[Vi]=e,(s=i.nodeValue!==n)&&(t=ai,t!==null))switch(t.tag){case 3:Gl(i.nodeValue,n,(t.mode&1)!==0);break;case 5:t.memoizedProps.suppressHydrationWarning!==!0&&Gl(i.nodeValue,n,(t.mode&1)!==0)}s&&(e.flags|=4)}else i=(n.nodeType===9?n:n.ownerDocument).createTextNode(i),i[Vi]=e,e.stateNode=i}return Mn(e),null;case 13:if(bt(It),i=e.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(Pt&&si!==null&&e.mode&1&&!(e.flags&128))Tv(),Oa(),e.flags|=98560,s=!1;else if(s=Vl(e),i!==null&&i.dehydrated!==null){if(t===null){if(!s)throw Error(me(318));if(s=e.memoizedState,s=s!==null?s.dehydrated:null,!s)throw Error(me(317));s[Vi]=e}else Oa(),!(e.flags&128)&&(e.memoizedState=null),e.flags|=4;Mn(e),s=!1}else Ai!==null&&(Yf(Ai),Ai=null),s=!0;if(!s)return e.flags&65536?e:null}return e.flags&128?(e.lanes=n,e):(i=i!==null,i!==(t!==null&&t.memoizedState!==null)&&i&&(e.child.flags|=8192,e.mode&1&&(t===null||It.current&1?on===0&&(on=3):Fp())),e.updateQueue!==null&&(e.flags|=4),Mn(e),null);case 4:return Ba(),jf(t,e),t===null&&Zo(e.stateNode.containerInfo),Mn(e),null;case 10:return yp(e.type._context),Mn(e),null;case 17:return Xn(e.type)&&Qc(),Mn(e),null;case 19:if(bt(It),s=e.memoizedState,s===null)return Mn(e),null;if(i=(e.flags&128)!==0,a=s.rendering,a===null)if(i)po(s,!1);else{if(on!==0||t!==null&&t.flags&128)for(t=e.child;t!==null;){if(a=au(t),a!==null){for(e.flags|=128,po(s,!1),i=a.updateQueue,i!==null&&(e.updateQueue=i,e.flags|=4),e.subtreeFlags=0,i=n,n=e.child;n!==null;)s=n,t=i,s.flags&=14680066,a=s.alternate,a===null?(s.childLanes=0,s.lanes=t,s.child=null,s.subtreeFlags=0,s.memoizedProps=null,s.memoizedState=null,s.updateQueue=null,s.dependencies=null,s.stateNode=null):(s.childLanes=a.childLanes,s.lanes=a.lanes,s.child=a.child,s.subtreeFlags=0,s.deletions=null,s.memoizedProps=a.memoizedProps,s.memoizedState=a.memoizedState,s.updateQueue=a.updateQueue,s.type=a.type,t=a.dependencies,s.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),n=n.sibling;return wt(It,It.current&1|2),e.child}t=t.sibling}s.tail!==null&&Xt()>Ha&&(e.flags|=128,i=!0,po(s,!1),e.lanes=4194304)}else{if(!i)if(t=au(a),t!==null){if(e.flags|=128,i=!0,n=t.updateQueue,n!==null&&(e.updateQueue=n,e.flags|=4),po(s,!0),s.tail===null&&s.tailMode==="hidden"&&!a.alternate&&!Pt)return Mn(e),null}else 2*Xt()-s.renderingStartTime>Ha&&n!==1073741824&&(e.flags|=128,i=!0,po(s,!1),e.lanes=4194304);s.isBackwards?(a.sibling=e.child,e.child=a):(n=s.last,n!==null?n.sibling=a:e.child=a,s.last=a)}return s.tail!==null?(e=s.tail,s.rendering=e,s.tail=e.sibling,s.renderingStartTime=Xt(),e.sibling=null,n=It.current,wt(It,i?n&1|2:n&1),e):(Mn(e),null);case 22:case 23:return kp(),i=e.memoizedState!==null,t!==null&&t.memoizedState!==null!==i&&(e.flags|=8192),i&&e.mode&1?ni&1073741824&&(Mn(e),e.subtreeFlags&6&&(e.flags|=8192)):Mn(e),null;case 24:return null;case 25:return null}throw Error(me(156,e.tag))}function mM(t,e){switch(gp(e),e.tag){case 1:return Xn(e.type)&&Qc(),t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 3:return Ba(),bt(Wn),bt(Cn),Tp(),t=e.flags,t&65536&&!(t&128)?(e.flags=t&-65537|128,e):null;case 5:return wp(e),null;case 13:if(bt(It),t=e.memoizedState,t!==null&&t.dehydrated!==null){if(e.alternate===null)throw Error(me(340));Oa()}return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 19:return bt(It),null;case 4:return Ba(),null;case 10:return yp(e.type._context),null;case 22:case 23:return kp(),null;case 24:return null;default:return null}}var $l=!1,bn=!1,gM=typeof WeakSet=="function"?WeakSet:Set,Pe=null;function Ea(t,e){var n=t.ref;if(n!==null)if(typeof n=="function")try{n(null)}catch(i){Ht(t,e,i)}else n.current=null}function Hf(t,e,n){try{n()}catch(i){Ht(t,e,i)}}var F0=!1;function xM(t,e){if(Tf=Yc,t=fv(),pp(t)){if("selectionStart"in t)var n={start:t.selectionStart,end:t.selectionEnd};else e:{n=(n=t.ownerDocument)&&n.defaultView||window;var i=n.getSelection&&n.getSelection();if(i&&i.rangeCount!==0){n=i.anchorNode;var r=i.anchorOffset,s=i.focusNode;i=i.focusOffset;try{n.nodeType,s.nodeType}catch{n=null;break e}var a=0,l=-1,c=-1,u=0,h=0,p=t,f=null;t:for(;;){for(var g;p!==n||r!==0&&p.nodeType!==3||(l=a+r),p!==s||i!==0&&p.nodeType!==3||(c=a+i),p.nodeType===3&&(a+=p.nodeValue.length),(g=p.firstChild)!==null;)f=p,p=g;for(;;){if(p===t)break t;if(f===n&&++u===r&&(l=a),f===s&&++h===i&&(c=a),(g=p.nextSibling)!==null)break;p=f,f=p.parentNode}p=g}n=l===-1||c===-1?null:{start:l,end:c}}else n=null}n=n||{start:0,end:0}}else n=null;for(bf={focusedElem:t,selectionRange:n},Yc=!1,Pe=e;Pe!==null;)if(e=Pe,t=e.child,(e.subtreeFlags&1028)!==0&&t!==null)t.return=e,Pe=t;else for(;Pe!==null;){e=Pe;try{var y=e.alternate;if(e.flags&1024)switch(e.tag){case 0:case 11:case 15:break;case 1:if(y!==null){var T=y.memoizedProps,_=y.memoizedState,d=e.stateNode,m=d.getSnapshotBeforeUpdate(e.elementType===e.type?T:wi(e.type,T),_);d.__reactInternalSnapshotBeforeUpdate=m}break;case 3:var S=e.stateNode.containerInfo;S.nodeType===1?S.textContent="":S.nodeType===9&&S.documentElement&&S.removeChild(S.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(me(163))}}catch(M){Ht(e,e.return,M)}if(t=e.sibling,t!==null){t.return=e.return,Pe=t;break}Pe=e.return}return y=F0,F0=!1,y}function Do(t,e,n){var i=e.updateQueue;if(i=i!==null?i.lastEffect:null,i!==null){var r=i=i.next;do{if((r.tag&t)===t){var s=r.destroy;r.destroy=void 0,s!==void 0&&Hf(e,n,s)}r=r.next}while(r!==i)}}function ku(t,e){if(e=e.updateQueue,e=e!==null?e.lastEffect:null,e!==null){var n=e=e.next;do{if((n.tag&t)===t){var i=n.create;n.destroy=i()}n=n.next}while(n!==e)}}function Gf(t){var e=t.ref;if(e!==null){var n=t.stateNode;switch(t.tag){case 5:t=n;break;default:t=n}typeof e=="function"?e(t):e.current=t}}function l_(t){var e=t.alternate;e!==null&&(t.alternate=null,l_(e)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(e=t.stateNode,e!==null&&(delete e[Vi],delete e[Qo],delete e[Cf],delete e[QS],delete e[eM])),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}function c_(t){return t.tag===5||t.tag===3||t.tag===4}function O0(t){e:for(;;){for(;t.sibling===null;){if(t.return===null||c_(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.flags&2||t.child===null||t.tag===4)continue e;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function Vf(t,e,n){var i=t.tag;if(i===5||i===6)t=t.stateNode,e?n.nodeType===8?n.parentNode.insertBefore(t,e):n.insertBefore(t,e):(n.nodeType===8?(e=n.parentNode,e.insertBefore(t,n)):(e=n,e.appendChild(t)),n=n._reactRootContainer,n!=null||e.onclick!==null||(e.onclick=Jc));else if(i!==4&&(t=t.child,t!==null))for(Vf(t,e,n),t=t.sibling;t!==null;)Vf(t,e,n),t=t.sibling}function Wf(t,e,n){var i=t.tag;if(i===5||i===6)t=t.stateNode,e?n.insertBefore(t,e):n.appendChild(t);else if(i!==4&&(t=t.child,t!==null))for(Wf(t,e,n),t=t.sibling;t!==null;)Wf(t,e,n),t=t.sibling}var pn=null,Ti=!1;function Cr(t,e,n){for(n=n.child;n!==null;)u_(t,e,n),n=n.sibling}function u_(t,e,n){if(Yi&&typeof Yi.onCommitFiberUnmount=="function")try{Yi.onCommitFiberUnmount(Ru,n)}catch{}switch(n.tag){case 5:bn||Ea(n,e);case 6:var i=pn,r=Ti;pn=null,Cr(t,e,n),pn=i,Ti=r,pn!==null&&(Ti?(t=pn,n=n.stateNode,t.nodeType===8?t.parentNode.removeChild(n):t.removeChild(n)):pn.removeChild(n.stateNode));break;case 18:pn!==null&&(Ti?(t=pn,n=n.stateNode,t.nodeType===8?ud(t.parentNode,n):t.nodeType===1&&ud(t,n),qo(t)):ud(pn,n.stateNode));break;case 4:i=pn,r=Ti,pn=n.stateNode.containerInfo,Ti=!0,Cr(t,e,n),pn=i,Ti=r;break;case 0:case 11:case 14:case 15:if(!bn&&(i=n.updateQueue,i!==null&&(i=i.lastEffect,i!==null))){r=i=i.next;do{var s=r,a=s.destroy;s=s.tag,a!==void 0&&(s&2||s&4)&&Hf(n,e,a),r=r.next}while(r!==i)}Cr(t,e,n);break;case 1:if(!bn&&(Ea(n,e),i=n.stateNode,typeof i.componentWillUnmount=="function"))try{i.props=n.memoizedProps,i.state=n.memoizedState,i.componentWillUnmount()}catch(l){Ht(n,e,l)}Cr(t,e,n);break;case 21:Cr(t,e,n);break;case 22:n.mode&1?(bn=(i=bn)||n.memoizedState!==null,Cr(t,e,n),bn=i):Cr(t,e,n);break;default:Cr(t,e,n)}}function z0(t){var e=t.updateQueue;if(e!==null){t.updateQueue=null;var n=t.stateNode;n===null&&(n=t.stateNode=new gM),e.forEach(function(i){var r=bM.bind(null,t,i);n.has(i)||(n.add(i),i.then(r,r))})}}function yi(t,e){var n=e.deletions;if(n!==null)for(var i=0;i<n.length;i++){var r=n[i];try{var s=t,a=e,l=a;e:for(;l!==null;){switch(l.tag){case 5:pn=l.stateNode,Ti=!1;break e;case 3:pn=l.stateNode.containerInfo,Ti=!0;break e;case 4:pn=l.stateNode.containerInfo,Ti=!0;break e}l=l.return}if(pn===null)throw Error(me(160));u_(s,a,r),pn=null,Ti=!1;var c=r.alternate;c!==null&&(c.return=null),r.return=null}catch(u){Ht(r,e,u)}}if(e.subtreeFlags&12854)for(e=e.child;e!==null;)d_(e,t),e=e.sibling}function d_(t,e){var n=t.alternate,i=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(yi(e,t),Oi(t),i&4){try{Do(3,t,t.return),ku(3,t)}catch(T){Ht(t,t.return,T)}try{Do(5,t,t.return)}catch(T){Ht(t,t.return,T)}}break;case 1:yi(e,t),Oi(t),i&512&&n!==null&&Ea(n,n.return);break;case 5:if(yi(e,t),Oi(t),i&512&&n!==null&&Ea(n,n.return),t.flags&32){var r=t.stateNode;try{Vo(r,"")}catch(T){Ht(t,t.return,T)}}if(i&4&&(r=t.stateNode,r!=null)){var s=t.memoizedProps,a=n!==null?n.memoizedProps:s,l=t.type,c=t.updateQueue;if(t.updateQueue=null,c!==null)try{l==="input"&&s.type==="radio"&&s.name!=null&&Dx(r,s),mf(l,a);var u=mf(l,s);for(a=0;a<c.length;a+=2){var h=c[a],p=c[a+1];h==="style"?Ox(r,p):h==="dangerouslySetInnerHTML"?kx(r,p):h==="children"?Vo(r,p):tp(r,h,p,u)}switch(l){case"input":uf(r,s);break;case"textarea":Ix(r,s);break;case"select":var f=r._wrapperState.wasMultiple;r._wrapperState.wasMultiple=!!s.multiple;var g=s.value;g!=null?ba(r,!!s.multiple,g,!1):f!==!!s.multiple&&(s.defaultValue!=null?ba(r,!!s.multiple,s.defaultValue,!0):ba(r,!!s.multiple,s.multiple?[]:"",!1))}r[Qo]=s}catch(T){Ht(t,t.return,T)}}break;case 6:if(yi(e,t),Oi(t),i&4){if(t.stateNode===null)throw Error(me(162));r=t.stateNode,s=t.memoizedProps;try{r.nodeValue=s}catch(T){Ht(t,t.return,T)}}break;case 3:if(yi(e,t),Oi(t),i&4&&n!==null&&n.memoizedState.isDehydrated)try{qo(e.containerInfo)}catch(T){Ht(t,t.return,T)}break;case 4:yi(e,t),Oi(t);break;case 13:yi(e,t),Oi(t),r=t.child,r.flags&8192&&(s=r.memoizedState!==null,r.stateNode.isHidden=s,!s||r.alternate!==null&&r.alternate.memoizedState!==null||(Ip=Xt())),i&4&&z0(t);break;case 22:if(h=n!==null&&n.memoizedState!==null,t.mode&1?(bn=(u=bn)||h,yi(e,t),bn=u):yi(e,t),Oi(t),i&8192){if(u=t.memoizedState!==null,(t.stateNode.isHidden=u)&&!h&&t.mode&1)for(Pe=t,h=t.child;h!==null;){for(p=Pe=h;Pe!==null;){switch(f=Pe,g=f.child,f.tag){case 0:case 11:case 14:case 15:Do(4,f,f.return);break;case 1:Ea(f,f.return);var y=f.stateNode;if(typeof y.componentWillUnmount=="function"){i=f,n=f.return;try{e=i,y.props=e.memoizedProps,y.state=e.memoizedState,y.componentWillUnmount()}catch(T){Ht(i,n,T)}}break;case 5:Ea(f,f.return);break;case 22:if(f.memoizedState!==null){j0(p);continue}}g!==null?(g.return=f,Pe=g):j0(p)}h=h.sibling}e:for(h=null,p=t;;){if(p.tag===5){if(h===null){h=p;try{r=p.stateNode,u?(s=r.style,typeof s.setProperty=="function"?s.setProperty("display","none","important"):s.display="none"):(l=p.stateNode,c=p.memoizedProps.style,a=c!=null&&c.hasOwnProperty("display")?c.display:null,l.style.display=Fx("display",a))}catch(T){Ht(t,t.return,T)}}}else if(p.tag===6){if(h===null)try{p.stateNode.nodeValue=u?"":p.memoizedProps}catch(T){Ht(t,t.return,T)}}else if((p.tag!==22&&p.tag!==23||p.memoizedState===null||p===t)&&p.child!==null){p.child.return=p,p=p.child;continue}if(p===t)break e;for(;p.sibling===null;){if(p.return===null||p.return===t)break e;h===p&&(h=null),p=p.return}h===p&&(h=null),p.sibling.return=p.return,p=p.sibling}}break;case 19:yi(e,t),Oi(t),i&4&&z0(t);break;case 21:break;default:yi(e,t),Oi(t)}}function Oi(t){var e=t.flags;if(e&2){try{e:{for(var n=t.return;n!==null;){if(c_(n)){var i=n;break e}n=n.return}throw Error(me(160))}switch(i.tag){case 5:var r=i.stateNode;i.flags&32&&(Vo(r,""),i.flags&=-33);var s=O0(t);Wf(t,s,r);break;case 3:case 4:var a=i.stateNode.containerInfo,l=O0(t);Vf(t,l,a);break;default:throw Error(me(161))}}catch(c){Ht(t,t.return,c)}t.flags&=-3}e&4096&&(t.flags&=-4097)}function vM(t,e,n){Pe=t,f_(t)}function f_(t,e,n){for(var i=(t.mode&1)!==0;Pe!==null;){var r=Pe,s=r.child;if(r.tag===22&&i){var a=r.memoizedState!==null||$l;if(!a){var l=r.alternate,c=l!==null&&l.memoizedState!==null||bn;l=$l;var u=bn;if($l=a,(bn=c)&&!u)for(Pe=r;Pe!==null;)a=Pe,c=a.child,a.tag===22&&a.memoizedState!==null?H0(r):c!==null?(c.return=a,Pe=c):H0(r);for(;s!==null;)Pe=s,f_(s),s=s.sibling;Pe=r,$l=l,bn=u}B0(t)}else r.subtreeFlags&8772&&s!==null?(s.return=r,Pe=s):B0(t)}}function B0(t){for(;Pe!==null;){var e=Pe;if(e.flags&8772){var n=e.alternate;try{if(e.flags&8772)switch(e.tag){case 0:case 11:case 15:bn||ku(5,e);break;case 1:var i=e.stateNode;if(e.flags&4&&!bn)if(n===null)i.componentDidMount();else{var r=e.elementType===e.type?n.memoizedProps:wi(e.type,n.memoizedProps);i.componentDidUpdate(r,n.memoizedState,i.__reactInternalSnapshotBeforeUpdate)}var s=e.updateQueue;s!==null&&w0(e,s,i);break;case 3:var a=e.updateQueue;if(a!==null){if(n=null,e.child!==null)switch(e.child.tag){case 5:n=e.child.stateNode;break;case 1:n=e.child.stateNode}w0(e,a,n)}break;case 5:var l=e.stateNode;if(n===null&&e.flags&4){n=l;var c=e.memoizedProps;switch(e.type){case"button":case"input":case"select":case"textarea":c.autoFocus&&n.focus();break;case"img":c.src&&(n.src=c.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(e.memoizedState===null){var u=e.alternate;if(u!==null){var h=u.memoizedState;if(h!==null){var p=h.dehydrated;p!==null&&qo(p)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(me(163))}bn||e.flags&512&&Gf(e)}catch(f){Ht(e,e.return,f)}}if(e===t){Pe=null;break}if(n=e.sibling,n!==null){n.return=e.return,Pe=n;break}Pe=e.return}}function j0(t){for(;Pe!==null;){var e=Pe;if(e===t){Pe=null;break}var n=e.sibling;if(n!==null){n.return=e.return,Pe=n;break}Pe=e.return}}function H0(t){for(;Pe!==null;){var e=Pe;try{switch(e.tag){case 0:case 11:case 15:var n=e.return;try{ku(4,e)}catch(c){Ht(e,n,c)}break;case 1:var i=e.stateNode;if(typeof i.componentDidMount=="function"){var r=e.return;try{i.componentDidMount()}catch(c){Ht(e,r,c)}}var s=e.return;try{Gf(e)}catch(c){Ht(e,s,c)}break;case 5:var a=e.return;try{Gf(e)}catch(c){Ht(e,a,c)}}}catch(c){Ht(e,e.return,c)}if(e===t){Pe=null;break}var l=e.sibling;if(l!==null){l.return=e.return,Pe=l;break}Pe=e.return}}var _M=Math.ceil,cu=br.ReactCurrentDispatcher,Lp=br.ReactCurrentOwner,mi=br.ReactCurrentBatchConfig,pt=0,fn=null,Zt=null,gn=0,ni=0,wa=as(0),on=0,sl=null,Us=0,Fu=0,Dp=0,Io=null,Hn=null,Ip=0,Ha=1/0,cr=null,uu=!1,Xf=null,Zr=null,ql=!1,Hr=null,du=0,Uo=0,$f=null,Pc=-1,Lc=0;function Ln(){return pt&6?Xt():Pc!==-1?Pc:Pc=Xt()}function Jr(t){return t.mode&1?pt&2&&gn!==0?gn&-gn:nM.transition!==null?(Lc===0&&(Lc=Kx()),Lc):(t=yt,t!==0||(t=window.event,t=t===void 0?16:iv(t.type)),t):1}function Pi(t,e,n,i){if(50<Uo)throw Uo=0,$f=null,Error(me(185));xl(t,n,i),(!(pt&2)||t!==fn)&&(t===fn&&(!(pt&2)&&(Fu|=n),on===4&&zr(t,gn)),$n(t,i),n===1&&pt===0&&!(e.mode&1)&&(Ha=Xt()+500,Du&&os()))}function $n(t,e){var n=t.callbackNode;nS(t,e);var i=qc(t,t===fn?gn:0);if(i===0)n!==null&&Zm(n),t.callbackNode=null,t.callbackPriority=0;else if(e=i&-i,t.callbackPriority!==e){if(n!=null&&Zm(n),e===1)t.tag===0?tM(G0.bind(null,t)):Mv(G0.bind(null,t)),ZS(function(){!(pt&6)&&os()}),n=null;else{switch(Zx(i)){case 1:n=ap;break;case 4:n=qx;break;case 16:n=$c;break;case 536870912:n=Yx;break;default:n=$c}n=y_(n,h_.bind(null,t))}t.callbackPriority=e,t.callbackNode=n}}function h_(t,e){if(Pc=-1,Lc=0,pt&6)throw Error(me(327));var n=t.callbackNode;if(Pa()&&t.callbackNode!==n)return null;var i=qc(t,t===fn?gn:0);if(i===0)return null;if(i&30||i&t.expiredLanes||e)e=fu(t,i);else{e=i;var r=pt;pt|=2;var s=m_();(fn!==t||gn!==e)&&(cr=null,Ha=Xt()+500,Cs(t,e));do try{MM();break}catch(l){p_(t,l)}while(!0);_p(),cu.current=s,pt=r,Zt!==null?e=0:(fn=null,gn=0,e=on)}if(e!==0){if(e===2&&(r=yf(t),r!==0&&(i=r,e=qf(t,r))),e===1)throw n=sl,Cs(t,0),zr(t,i),$n(t,Xt()),n;if(e===6)zr(t,i);else{if(r=t.current.alternate,!(i&30)&&!yM(r)&&(e=fu(t,i),e===2&&(s=yf(t),s!==0&&(i=s,e=qf(t,s))),e===1))throw n=sl,Cs(t,0),zr(t,i),$n(t,Xt()),n;switch(t.finishedWork=r,t.finishedLanes=i,e){case 0:case 1:throw Error(me(345));case 2:Es(t,Hn,cr);break;case 3:if(zr(t,i),(i&130023424)===i&&(e=Ip+500-Xt(),10<e)){if(qc(t,0)!==0)break;if(r=t.suspendedLanes,(r&i)!==i){Ln(),t.pingedLanes|=t.suspendedLanes&r;break}t.timeoutHandle=Rf(Es.bind(null,t,Hn,cr),e);break}Es(t,Hn,cr);break;case 4:if(zr(t,i),(i&4194240)===i)break;for(e=t.eventTimes,r=-1;0<i;){var a=31-Ni(i);s=1<<a,a=e[a],a>r&&(r=a),i&=~s}if(i=r,i=Xt()-i,i=(120>i?120:480>i?480:1080>i?1080:1920>i?1920:3e3>i?3e3:4320>i?4320:1960*_M(i/1960))-i,10<i){t.timeoutHandle=Rf(Es.bind(null,t,Hn,cr),i);break}Es(t,Hn,cr);break;case 5:Es(t,Hn,cr);break;default:throw Error(me(329))}}}return $n(t,Xt()),t.callbackNode===n?h_.bind(null,t):null}function qf(t,e){var n=Io;return t.current.memoizedState.isDehydrated&&(Cs(t,e).flags|=256),t=fu(t,e),t!==2&&(e=Hn,Hn=n,e!==null&&Yf(e)),t}function Yf(t){Hn===null?Hn=t:Hn.push.apply(Hn,t)}function yM(t){for(var e=t;;){if(e.flags&16384){var n=e.updateQueue;if(n!==null&&(n=n.stores,n!==null))for(var i=0;i<n.length;i++){var r=n[i],s=r.getSnapshot;r=r.value;try{if(!Li(s(),r))return!1}catch{return!1}}}if(n=e.child,e.subtreeFlags&16384&&n!==null)n.return=e,e=n;else{if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return!0;e=e.return}e.sibling.return=e.return,e=e.sibling}}return!0}function zr(t,e){for(e&=~Dp,e&=~Fu,t.suspendedLanes|=e,t.pingedLanes&=~e,t=t.expirationTimes;0<e;){var n=31-Ni(e),i=1<<n;t[n]=-1,e&=~i}}function G0(t){if(pt&6)throw Error(me(327));Pa();var e=qc(t,0);if(!(e&1))return $n(t,Xt()),null;var n=fu(t,e);if(t.tag!==0&&n===2){var i=yf(t);i!==0&&(e=i,n=qf(t,i))}if(n===1)throw n=sl,Cs(t,0),zr(t,e),$n(t,Xt()),n;if(n===6)throw Error(me(345));return t.finishedWork=t.current.alternate,t.finishedLanes=e,Es(t,Hn,cr),$n(t,Xt()),null}function Up(t,e){var n=pt;pt|=1;try{return t(e)}finally{pt=n,pt===0&&(Ha=Xt()+500,Du&&os())}}function ks(t){Hr!==null&&Hr.tag===0&&!(pt&6)&&Pa();var e=pt;pt|=1;var n=mi.transition,i=yt;try{if(mi.transition=null,yt=1,t)return t()}finally{yt=i,mi.transition=n,pt=e,!(pt&6)&&os()}}function kp(){ni=wa.current,bt(wa)}function Cs(t,e){t.finishedWork=null,t.finishedLanes=0;var n=t.timeoutHandle;if(n!==-1&&(t.timeoutHandle=-1,KS(n)),Zt!==null)for(n=Zt.return;n!==null;){var i=n;switch(gp(i),i.tag){case 1:i=i.type.childContextTypes,i!=null&&Qc();break;case 3:Ba(),bt(Wn),bt(Cn),Tp();break;case 5:wp(i);break;case 4:Ba();break;case 13:bt(It);break;case 19:bt(It);break;case 10:yp(i.type._context);break;case 22:case 23:kp()}n=n.return}if(fn=t,Zt=t=Qr(t.current,null),gn=ni=e,on=0,sl=null,Dp=Fu=Us=0,Hn=Io=null,bs!==null){for(e=0;e<bs.length;e++)if(n=bs[e],i=n.interleaved,i!==null){n.interleaved=null;var r=i.next,s=n.pending;if(s!==null){var a=s.next;s.next=r,i.next=a}n.pending=i}bs=null}return t}function p_(t,e){do{var n=Zt;try{if(_p(),Rc.current=lu,ou){for(var i=kt.memoizedState;i!==null;){var r=i.queue;r!==null&&(r.pending=null),i=i.next}ou=!1}if(Is=0,dn=an=kt=null,Lo=!1,nl=0,Lp.current=null,n===null||n.return===null){on=1,sl=e,Zt=null;break}e:{var s=t,a=n.return,l=n,c=e;if(e=gn,l.flags|=32768,c!==null&&typeof c=="object"&&typeof c.then=="function"){var u=c,h=l,p=h.tag;if(!(h.mode&1)&&(p===0||p===11||p===15)){var f=h.alternate;f?(h.updateQueue=f.updateQueue,h.memoizedState=f.memoizedState,h.lanes=f.lanes):(h.updateQueue=null,h.memoizedState=null)}var g=N0(a);if(g!==null){g.flags&=-257,P0(g,a,l,s,e),g.mode&1&&C0(s,u,e),e=g,c=u;var y=e.updateQueue;if(y===null){var T=new Set;T.add(c),e.updateQueue=T}else y.add(c);break e}else{if(!(e&1)){C0(s,u,e),Fp();break e}c=Error(me(426))}}else if(Pt&&l.mode&1){var _=N0(a);if(_!==null){!(_.flags&65536)&&(_.flags|=256),P0(_,a,l,s,e),xp(ja(c,l));break e}}s=c=ja(c,l),on!==4&&(on=2),Io===null?Io=[s]:Io.push(s),s=a;do{switch(s.tag){case 3:s.flags|=65536,e&=-e,s.lanes|=e;var d=Zv(s,c,e);E0(s,d);break e;case 1:l=c;var m=s.type,S=s.stateNode;if(!(s.flags&128)&&(typeof m.getDerivedStateFromError=="function"||S!==null&&typeof S.componentDidCatch=="function"&&(Zr===null||!Zr.has(S)))){s.flags|=65536,e&=-e,s.lanes|=e;var M=Jv(s,l,e);E0(s,M);break e}}s=s.return}while(s!==null)}x_(n)}catch(R){e=R,Zt===n&&n!==null&&(Zt=n=n.return);continue}break}while(!0)}function m_(){var t=cu.current;return cu.current=lu,t===null?lu:t}function Fp(){(on===0||on===3||on===2)&&(on=4),fn===null||!(Us&268435455)&&!(Fu&268435455)||zr(fn,gn)}function fu(t,e){var n=pt;pt|=2;var i=m_();(fn!==t||gn!==e)&&(cr=null,Cs(t,e));do try{SM();break}catch(r){p_(t,r)}while(!0);if(_p(),pt=n,cu.current=i,Zt!==null)throw Error(me(261));return fn=null,gn=0,on}function SM(){for(;Zt!==null;)g_(Zt)}function MM(){for(;Zt!==null&&!$y();)g_(Zt)}function g_(t){var e=__(t.alternate,t,ni);t.memoizedProps=t.pendingProps,e===null?x_(t):Zt=e,Lp.current=null}function x_(t){var e=t;do{var n=e.alternate;if(t=e.return,e.flags&32768){if(n=mM(n,e),n!==null){n.flags&=32767,Zt=n;return}if(t!==null)t.flags|=32768,t.subtreeFlags=0,t.deletions=null;else{on=6,Zt=null;return}}else if(n=pM(n,e,ni),n!==null){Zt=n;return}if(e=e.sibling,e!==null){Zt=e;return}Zt=e=t}while(e!==null);on===0&&(on=5)}function Es(t,e,n){var i=yt,r=mi.transition;try{mi.transition=null,yt=1,EM(t,e,n,i)}finally{mi.transition=r,yt=i}return null}function EM(t,e,n,i){do Pa();while(Hr!==null);if(pt&6)throw Error(me(327));n=t.finishedWork;var r=t.finishedLanes;if(n===null)return null;if(t.finishedWork=null,t.finishedLanes=0,n===t.current)throw Error(me(177));t.callbackNode=null,t.callbackPriority=0;var s=n.lanes|n.childLanes;if(iS(t,s),t===fn&&(Zt=fn=null,gn=0),!(n.subtreeFlags&2064)&&!(n.flags&2064)||ql||(ql=!0,y_($c,function(){return Pa(),null})),s=(n.flags&15990)!==0,n.subtreeFlags&15990||s){s=mi.transition,mi.transition=null;var a=yt;yt=1;var l=pt;pt|=4,Lp.current=null,xM(t,n),d_(n,t),GS(bf),Yc=!!Tf,bf=Tf=null,t.current=n,vM(n),qy(),pt=l,yt=a,mi.transition=s}else t.current=n;if(ql&&(ql=!1,Hr=t,du=r),s=t.pendingLanes,s===0&&(Zr=null),Zy(n.stateNode),$n(t,Xt()),e!==null)for(i=t.onRecoverableError,n=0;n<e.length;n++)r=e[n],i(r.value,{componentStack:r.stack,digest:r.digest});if(uu)throw uu=!1,t=Xf,Xf=null,t;return du&1&&t.tag!==0&&Pa(),s=t.pendingLanes,s&1?t===$f?Uo++:(Uo=0,$f=t):Uo=0,os(),null}function Pa(){if(Hr!==null){var t=Zx(du),e=mi.transition,n=yt;try{if(mi.transition=null,yt=16>t?16:t,Hr===null)var i=!1;else{if(t=Hr,Hr=null,du=0,pt&6)throw Error(me(331));var r=pt;for(pt|=4,Pe=t.current;Pe!==null;){var s=Pe,a=s.child;if(Pe.flags&16){var l=s.deletions;if(l!==null){for(var c=0;c<l.length;c++){var u=l[c];for(Pe=u;Pe!==null;){var h=Pe;switch(h.tag){case 0:case 11:case 15:Do(8,h,s)}var p=h.child;if(p!==null)p.return=h,Pe=p;else for(;Pe!==null;){h=Pe;var f=h.sibling,g=h.return;if(l_(h),h===u){Pe=null;break}if(f!==null){f.return=g,Pe=f;break}Pe=g}}}var y=s.alternate;if(y!==null){var T=y.child;if(T!==null){y.child=null;do{var _=T.sibling;T.sibling=null,T=_}while(T!==null)}}Pe=s}}if(s.subtreeFlags&2064&&a!==null)a.return=s,Pe=a;else e:for(;Pe!==null;){if(s=Pe,s.flags&2048)switch(s.tag){case 0:case 11:case 15:Do(9,s,s.return)}var d=s.sibling;if(d!==null){d.return=s.return,Pe=d;break e}Pe=s.return}}var m=t.current;for(Pe=m;Pe!==null;){a=Pe;var S=a.child;if(a.subtreeFlags&2064&&S!==null)S.return=a,Pe=S;else e:for(a=m;Pe!==null;){if(l=Pe,l.flags&2048)try{switch(l.tag){case 0:case 11:case 15:ku(9,l)}}catch(R){Ht(l,l.return,R)}if(l===a){Pe=null;break e}var M=l.sibling;if(M!==null){M.return=l.return,Pe=M;break e}Pe=l.return}}if(pt=r,os(),Yi&&typeof Yi.onPostCommitFiberRoot=="function")try{Yi.onPostCommitFiberRoot(Ru,t)}catch{}i=!0}return i}finally{yt=n,mi.transition=e}}return!1}function V0(t,e,n){e=ja(n,e),e=Zv(t,e,1),t=Kr(t,e,1),e=Ln(),t!==null&&(xl(t,1,e),$n(t,e))}function Ht(t,e,n){if(t.tag===3)V0(t,t,n);else for(;e!==null;){if(e.tag===3){V0(e,t,n);break}else if(e.tag===1){var i=e.stateNode;if(typeof e.type.getDerivedStateFromError=="function"||typeof i.componentDidCatch=="function"&&(Zr===null||!Zr.has(i))){t=ja(n,t),t=Jv(e,t,1),e=Kr(e,t,1),t=Ln(),e!==null&&(xl(e,1,t),$n(e,t));break}}e=e.return}}function wM(t,e,n){var i=t.pingCache;i!==null&&i.delete(e),e=Ln(),t.pingedLanes|=t.suspendedLanes&n,fn===t&&(gn&n)===n&&(on===4||on===3&&(gn&130023424)===gn&&500>Xt()-Ip?Cs(t,0):Dp|=n),$n(t,e)}function v_(t,e){e===0&&(t.mode&1?(e=Ol,Ol<<=1,!(Ol&130023424)&&(Ol=4194304)):e=1);var n=Ln();t=wr(t,e),t!==null&&(xl(t,e,n),$n(t,n))}function TM(t){var e=t.memoizedState,n=0;e!==null&&(n=e.retryLane),v_(t,n)}function bM(t,e){var n=0;switch(t.tag){case 13:var i=t.stateNode,r=t.memoizedState;r!==null&&(n=r.retryLane);break;case 19:i=t.stateNode;break;default:throw Error(me(314))}i!==null&&i.delete(e),v_(t,n)}var __;__=function(t,e,n){if(t!==null)if(t.memoizedProps!==e.pendingProps||Wn.current)Gn=!0;else{if(!(t.lanes&n)&&!(e.flags&128))return Gn=!1,hM(t,e,n);Gn=!!(t.flags&131072)}else Gn=!1,Pt&&e.flags&1048576&&Ev(e,nu,e.index);switch(e.lanes=0,e.tag){case 2:var i=e.type;Nc(t,e),t=e.pendingProps;var r=Fa(e,Cn.current);Na(e,n),r=Ap(null,e,i,t,r,n);var s=Rp();return e.flags|=1,typeof r=="object"&&r!==null&&typeof r.render=="function"&&r.$$typeof===void 0?(e.tag=1,e.memoizedState=null,e.updateQueue=null,Xn(i)?(s=!0,eu(e)):s=!1,e.memoizedState=r.state!==null&&r.state!==void 0?r.state:null,Mp(e),r.updater=Uu,e.stateNode=r,r._reactInternals=e,Uf(e,i,t,n),e=Of(null,e,i,!0,s,n)):(e.tag=0,Pt&&s&&mp(e),Pn(null,e,r,n),e=e.child),e;case 16:i=e.elementType;e:{switch(Nc(t,e),t=e.pendingProps,r=i._init,i=r(i._payload),e.type=i,r=e.tag=RM(i),t=wi(i,t),r){case 0:e=Ff(null,e,i,t,n);break e;case 1:e=I0(null,e,i,t,n);break e;case 11:e=L0(null,e,i,t,n);break e;case 14:e=D0(null,e,i,wi(i.type,t),n);break e}throw Error(me(306,i,""))}return e;case 0:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:wi(i,r),Ff(t,e,i,r,n);case 1:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:wi(i,r),I0(t,e,i,r,n);case 3:e:{if(n_(e),t===null)throw Error(me(387));i=e.pendingProps,s=e.memoizedState,r=s.element,Cv(t,e),su(e,i,null,n);var a=e.memoizedState;if(i=a.element,s.isDehydrated)if(s={element:i,isDehydrated:!1,cache:a.cache,pendingSuspenseBoundaries:a.pendingSuspenseBoundaries,transitions:a.transitions},e.updateQueue.baseState=s,e.memoizedState=s,e.flags&256){r=ja(Error(me(423)),e),e=U0(t,e,i,n,r);break e}else if(i!==r){r=ja(Error(me(424)),e),e=U0(t,e,i,n,r);break e}else for(si=Yr(e.stateNode.containerInfo.firstChild),ai=e,Pt=!0,Ai=null,n=Av(e,null,i,n),e.child=n;n;)n.flags=n.flags&-3|4096,n=n.sibling;else{if(Oa(),i===r){e=Tr(t,e,n);break e}Pn(t,e,i,n)}e=e.child}return e;case 5:return Nv(e),t===null&&Lf(e),i=e.type,r=e.pendingProps,s=t!==null?t.memoizedProps:null,a=r.children,Af(i,r)?a=null:s!==null&&Af(i,s)&&(e.flags|=32),t_(t,e),Pn(t,e,a,n),e.child;case 6:return t===null&&Lf(e),null;case 13:return i_(t,e,n);case 4:return Ep(e,e.stateNode.containerInfo),i=e.pendingProps,t===null?e.child=za(e,null,i,n):Pn(t,e,i,n),e.child;case 11:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:wi(i,r),L0(t,e,i,r,n);case 7:return Pn(t,e,e.pendingProps,n),e.child;case 8:return Pn(t,e,e.pendingProps.children,n),e.child;case 12:return Pn(t,e,e.pendingProps.children,n),e.child;case 10:e:{if(i=e.type._context,r=e.pendingProps,s=e.memoizedProps,a=r.value,wt(iu,i._currentValue),i._currentValue=a,s!==null)if(Li(s.value,a)){if(s.children===r.children&&!Wn.current){e=Tr(t,e,n);break e}}else for(s=e.child,s!==null&&(s.return=e);s!==null;){var l=s.dependencies;if(l!==null){a=s.child;for(var c=l.firstContext;c!==null;){if(c.context===i){if(s.tag===1){c=vr(-1,n&-n),c.tag=2;var u=s.updateQueue;if(u!==null){u=u.shared;var h=u.pending;h===null?c.next=c:(c.next=h.next,h.next=c),u.pending=c}}s.lanes|=n,c=s.alternate,c!==null&&(c.lanes|=n),Df(s.return,n,e),l.lanes|=n;break}c=c.next}}else if(s.tag===10)a=s.type===e.type?null:s.child;else if(s.tag===18){if(a=s.return,a===null)throw Error(me(341));a.lanes|=n,l=a.alternate,l!==null&&(l.lanes|=n),Df(a,n,e),a=s.sibling}else a=s.child;if(a!==null)a.return=s;else for(a=s;a!==null;){if(a===e){a=null;break}if(s=a.sibling,s!==null){s.return=a.return,a=s;break}a=a.return}s=a}Pn(t,e,r.children,n),e=e.child}return e;case 9:return r=e.type,i=e.pendingProps.children,Na(e,n),r=gi(r),i=i(r),e.flags|=1,Pn(t,e,i,n),e.child;case 14:return i=e.type,r=wi(i,e.pendingProps),r=wi(i.type,r),D0(t,e,i,r,n);case 15:return Qv(t,e,e.type,e.pendingProps,n);case 17:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:wi(i,r),Nc(t,e),e.tag=1,Xn(i)?(t=!0,eu(e)):t=!1,Na(e,n),Kv(e,i,r),Uf(e,i,r,n),Of(null,e,i,!0,t,n);case 19:return r_(t,e,n);case 22:return e_(t,e,n)}throw Error(me(156,e.tag))};function y_(t,e){return $x(t,e)}function AM(t,e,n,i){this.tag=t,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=e,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=i,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function pi(t,e,n,i){return new AM(t,e,n,i)}function Op(t){return t=t.prototype,!(!t||!t.isReactComponent)}function RM(t){if(typeof t=="function")return Op(t)?1:0;if(t!=null){if(t=t.$$typeof,t===ip)return 11;if(t===rp)return 14}return 2}function Qr(t,e){var n=t.alternate;return n===null?(n=pi(t.tag,e,t.key,t.mode),n.elementType=t.elementType,n.type=t.type,n.stateNode=t.stateNode,n.alternate=t,t.alternate=n):(n.pendingProps=e,n.type=t.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=t.flags&14680064,n.childLanes=t.childLanes,n.lanes=t.lanes,n.child=t.child,n.memoizedProps=t.memoizedProps,n.memoizedState=t.memoizedState,n.updateQueue=t.updateQueue,e=t.dependencies,n.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext},n.sibling=t.sibling,n.index=t.index,n.ref=t.ref,n}function Dc(t,e,n,i,r,s){var a=2;if(i=t,typeof t=="function")Op(t)&&(a=1);else if(typeof t=="string")a=5;else e:switch(t){case pa:return Ns(n.children,r,s,e);case np:a=8,r|=8;break;case sf:return t=pi(12,n,e,r|2),t.elementType=sf,t.lanes=s,t;case af:return t=pi(13,n,e,r),t.elementType=af,t.lanes=s,t;case of:return t=pi(19,n,e,r),t.elementType=of,t.lanes=s,t;case Nx:return Ou(n,r,s,e);default:if(typeof t=="object"&&t!==null)switch(t.$$typeof){case Rx:a=10;break e;case Cx:a=9;break e;case ip:a=11;break e;case rp:a=14;break e;case Ur:a=16,i=null;break e}throw Error(me(130,t==null?t:typeof t,""))}return e=pi(a,n,e,r),e.elementType=t,e.type=i,e.lanes=s,e}function Ns(t,e,n,i){return t=pi(7,t,i,e),t.lanes=n,t}function Ou(t,e,n,i){return t=pi(22,t,i,e),t.elementType=Nx,t.lanes=n,t.stateNode={isHidden:!1},t}function vd(t,e,n){return t=pi(6,t,null,e),t.lanes=n,t}function _d(t,e,n){return e=pi(4,t.children!==null?t.children:[],t.key,e),e.lanes=n,e.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},e}function CM(t,e,n,i,r){this.tag=e,this.containerInfo=t,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=Qu(0),this.expirationTimes=Qu(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Qu(0),this.identifierPrefix=i,this.onRecoverableError=r,this.mutableSourceEagerHydrationData=null}function zp(t,e,n,i,r,s,a,l,c){return t=new CM(t,e,n,l,c),e===1?(e=1,s===!0&&(e|=8)):e=0,s=pi(3,null,null,e),t.current=s,s.stateNode=t,s.memoizedState={element:i,isDehydrated:n,cache:null,transitions:null,pendingSuspenseBoundaries:null},Mp(s),t}function NM(t,e,n){var i=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:ha,key:i==null?null:""+i,children:t,containerInfo:e,implementation:n}}function S_(t){if(!t)return ts;t=t._reactInternals;e:{if(Gs(t)!==t||t.tag!==1)throw Error(me(170));var e=t;do{switch(e.tag){case 3:e=e.stateNode.context;break e;case 1:if(Xn(e.type)){e=e.stateNode.__reactInternalMemoizedMergedChildContext;break e}}e=e.return}while(e!==null);throw Error(me(171))}if(t.tag===1){var n=t.type;if(Xn(n))return Sv(t,n,e)}return e}function M_(t,e,n,i,r,s,a,l,c){return t=zp(n,i,!0,t,r,s,a,l,c),t.context=S_(null),n=t.current,i=Ln(),r=Jr(n),s=vr(i,r),s.callback=e??null,Kr(n,s,r),t.current.lanes=r,xl(t,r,i),$n(t,i),t}function zu(t,e,n,i){var r=e.current,s=Ln(),a=Jr(r);return n=S_(n),e.context===null?e.context=n:e.pendingContext=n,e=vr(s,a),e.payload={element:t},i=i===void 0?null:i,i!==null&&(e.callback=i),t=Kr(r,e,a),t!==null&&(Pi(t,r,a,s),Ac(t,r,a)),a}function hu(t){if(t=t.current,!t.child)return null;switch(t.child.tag){case 5:return t.child.stateNode;default:return t.child.stateNode}}function W0(t,e){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var n=t.retryLane;t.retryLane=n!==0&&n<e?n:e}}function Bp(t,e){W0(t,e),(t=t.alternate)&&W0(t,e)}function PM(){return null}var E_=typeof reportError=="function"?reportError:function(t){console.error(t)};function jp(t){this._internalRoot=t}Bu.prototype.render=jp.prototype.render=function(t){var e=this._internalRoot;if(e===null)throw Error(me(409));zu(t,e,null,null)};Bu.prototype.unmount=jp.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var e=t.containerInfo;ks(function(){zu(null,t,null,null)}),e[Er]=null}};function Bu(t){this._internalRoot=t}Bu.prototype.unstable_scheduleHydration=function(t){if(t){var e=ev();t={blockedOn:null,target:t,priority:e};for(var n=0;n<Or.length&&e!==0&&e<Or[n].priority;n++);Or.splice(n,0,t),n===0&&nv(t)}};function Hp(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function ju(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11&&(t.nodeType!==8||t.nodeValue!==" react-mount-point-unstable "))}function X0(){}function LM(t,e,n,i,r){if(r){if(typeof i=="function"){var s=i;i=function(){var u=hu(a);s.call(u)}}var a=M_(e,i,t,0,null,!1,!1,"",X0);return t._reactRootContainer=a,t[Er]=a.current,Zo(t.nodeType===8?t.parentNode:t),ks(),a}for(;r=t.lastChild;)t.removeChild(r);if(typeof i=="function"){var l=i;i=function(){var u=hu(c);l.call(u)}}var c=zp(t,0,!1,null,null,!1,!1,"",X0);return t._reactRootContainer=c,t[Er]=c.current,Zo(t.nodeType===8?t.parentNode:t),ks(function(){zu(e,c,n,i)}),c}function Hu(t,e,n,i,r){var s=n._reactRootContainer;if(s){var a=s;if(typeof r=="function"){var l=r;r=function(){var c=hu(a);l.call(c)}}zu(e,a,t,r)}else a=LM(n,e,t,r,i);return hu(a)}Jx=function(t){switch(t.tag){case 3:var e=t.stateNode;if(e.current.memoizedState.isDehydrated){var n=Eo(e.pendingLanes);n!==0&&(op(e,n|1),$n(e,Xt()),!(pt&6)&&(Ha=Xt()+500,os()))}break;case 13:ks(function(){var i=wr(t,1);if(i!==null){var r=Ln();Pi(i,t,1,r)}}),Bp(t,1)}};lp=function(t){if(t.tag===13){var e=wr(t,134217728);if(e!==null){var n=Ln();Pi(e,t,134217728,n)}Bp(t,134217728)}};Qx=function(t){if(t.tag===13){var e=Jr(t),n=wr(t,e);if(n!==null){var i=Ln();Pi(n,t,e,i)}Bp(t,e)}};ev=function(){return yt};tv=function(t,e){var n=yt;try{return yt=t,e()}finally{yt=n}};xf=function(t,e,n){switch(e){case"input":if(uf(t,n),e=n.name,n.type==="radio"&&e!=null){for(n=t;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll("input[name="+JSON.stringify(""+e)+'][type="radio"]'),e=0;e<n.length;e++){var i=n[e];if(i!==t&&i.form===t.form){var r=Lu(i);if(!r)throw Error(me(90));Lx(i),uf(i,r)}}}break;case"textarea":Ix(t,n);break;case"select":e=n.value,e!=null&&ba(t,!!n.multiple,e,!1)}};jx=Up;Hx=ks;var DM={usingClientEntryPoint:!1,Events:[_l,va,Lu,zx,Bx,Up]},mo={findFiberByHostInstance:Ts,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},IM={bundleType:mo.bundleType,version:mo.version,rendererPackageName:mo.rendererPackageName,rendererConfig:mo.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:br.ReactCurrentDispatcher,findHostInstanceByFiber:function(t){return t=Wx(t),t===null?null:t.stateNode},findFiberByHostInstance:mo.findFiberByHostInstance||PM,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Yl=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Yl.isDisabled&&Yl.supportsFiber)try{Ru=Yl.inject(IM),Yi=Yl}catch{}}li.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=DM;li.createPortal=function(t,e){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!Hp(e))throw Error(me(200));return NM(t,e,null,n)};li.createRoot=function(t,e){if(!Hp(t))throw Error(me(299));var n=!1,i="",r=E_;return e!=null&&(e.unstable_strictMode===!0&&(n=!0),e.identifierPrefix!==void 0&&(i=e.identifierPrefix),e.onRecoverableError!==void 0&&(r=e.onRecoverableError)),e=zp(t,1,!1,null,null,n,!1,i,r),t[Er]=e.current,Zo(t.nodeType===8?t.parentNode:t),new jp(e)};li.findDOMNode=function(t){if(t==null)return null;if(t.nodeType===1)return t;var e=t._reactInternals;if(e===void 0)throw typeof t.render=="function"?Error(me(188)):(t=Object.keys(t).join(","),Error(me(268,t)));return t=Wx(e),t=t===null?null:t.stateNode,t};li.flushSync=function(t){return ks(t)};li.hydrate=function(t,e,n){if(!ju(e))throw Error(me(200));return Hu(null,t,e,!0,n)};li.hydrateRoot=function(t,e,n){if(!Hp(t))throw Error(me(405));var i=n!=null&&n.hydratedSources||null,r=!1,s="",a=E_;if(n!=null&&(n.unstable_strictMode===!0&&(r=!0),n.identifierPrefix!==void 0&&(s=n.identifierPrefix),n.onRecoverableError!==void 0&&(a=n.onRecoverableError)),e=M_(e,null,t,1,n??null,r,!1,s,a),t[Er]=e.current,Zo(t),i)for(t=0;t<i.length;t++)n=i[t],r=n._getVersion,r=r(n._source),e.mutableSourceEagerHydrationData==null?e.mutableSourceEagerHydrationData=[n,r]:e.mutableSourceEagerHydrationData.push(n,r);return new Bu(e)};li.render=function(t,e,n){if(!ju(e))throw Error(me(200));return Hu(null,t,e,!1,n)};li.unmountComponentAtNode=function(t){if(!ju(t))throw Error(me(40));return t._reactRootContainer?(ks(function(){Hu(null,null,t,!1,function(){t._reactRootContainer=null,t[Er]=null})}),!0):!1};li.unstable_batchedUpdates=Up;li.unstable_renderSubtreeIntoContainer=function(t,e,n,i){if(!ju(n))throw Error(me(200));if(t==null||t._reactInternals===void 0)throw Error(me(38));return Hu(t,e,n,!1,i)};li.version="18.3.1-next-f1338f8080-20240426";function w_(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(w_)}catch(t){console.error(t)}}w_(),wx.exports=li;var UM=wx.exports,T_,$0=UM;T_=$0.createRoot,$0.hydrateRoot;/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const kM=t=>t.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),b_=(...t)=>t.filter((e,n,i)=>!!e&&e.trim()!==""&&i.indexOf(e)===n).join(" ").trim();/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var FM={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const OM=oe.forwardRef(({color:t="currentColor",size:e=24,strokeWidth:n=2,absoluteStrokeWidth:i,className:r="",children:s,iconNode:a,...l},c)=>oe.createElement("svg",{ref:c,...FM,width:e,height:e,stroke:t,strokeWidth:i?Number(n)*24/Number(e):n,className:b_("lucide",r),...l},[...a.map(([u,h])=>oe.createElement(u,h)),...Array.isArray(s)?s:[s]]));/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const be=(t,e)=>{const n=oe.forwardRef(({className:i,...r},s)=>oe.createElement(OM,{ref:s,iconNode:e,className:b_(`lucide-${kM(t)}`,i),...r}));return n.displayName=`${t}`,n};/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const zM=be("AppWindow",[["rect",{x:"2",y:"4",width:"20",height:"16",rx:"2",key:"izxlao"}],["path",{d:"M10 4v4",key:"pp8u80"}],["path",{d:"M2 8h20",key:"d11cs7"}],["path",{d:"M6 4v4",key:"1svtjw"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const q0=be("Archive",[["rect",{width:"20",height:"5",x:"2",y:"3",rx:"1",key:"1wp1u1"}],["path",{d:"M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8",key:"1s80jp"}],["path",{d:"M10 12h4",key:"a56b0p"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const yd=be("Armchair",[["path",{d:"M19 9V6a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v3",key:"irtipd"}],["path",{d:"M3 16a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-5a2 2 0 0 0-4 0v1.5a.5.5 0 0 1-.5.5h-9a.5.5 0 0 1-.5-.5V11a2 2 0 0 0-4 0z",key:"1qyhux"}],["path",{d:"M5 18v2",key:"ppbyun"}],["path",{d:"M19 18v2",key:"gy7782"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Kl=be("ArrowLeft",[["path",{d:"m12 19-7-7 7-7",key:"1l729n"}],["path",{d:"M19 12H5",key:"x3x0zl"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Zl=be("ArrowRight",[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"m12 5 7 7-7 7",key:"xquz4c"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const BM=be("BadgeCheck",[["path",{d:"M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z",key:"3c2336"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const A_=be("BadgePercent",[["path",{d:"M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z",key:"3c2336"}],["path",{d:"m15 9-6 6",key:"1uzhvr"}],["path",{d:"M9 9h.01",key:"1q5me6"}],["path",{d:"M15 15h.01",key:"lqbp3k"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Rs=be("Banknote",[["rect",{width:"20",height:"12",x:"2",y:"6",rx:"2",key:"9lu3g6"}],["circle",{cx:"12",cy:"12",r:"2",key:"1c9p78"}],["path",{d:"M6 12h.01M18 12h.01",key:"113zkx"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const R_=be("Bath",[["path",{d:"M10 4 8 6",key:"1rru8s"}],["path",{d:"M17 19v2",key:"ts1sot"}],["path",{d:"M2 12h20",key:"9i4pu4"}],["path",{d:"M7 19v2",key:"12npes"}],["path",{d:"M9 5 7.621 3.621A2.121 2.121 0 0 0 4 5v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-5",key:"14ym8i"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const C_=be("BedDouble",[["path",{d:"M2 20v-8a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v8",key:"1k78r4"}],["path",{d:"M4 10V6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v4",key:"fb3tl2"}],["path",{d:"M12 4v6",key:"1dcgq2"}],["path",{d:"M2 18h20",key:"ajqnye"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ws=be("Box",[["path",{d:"M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z",key:"hh9hay"}],["path",{d:"m3.3 7 8.7 5 8.7-5",key:"g66t2b"}],["path",{d:"M12 22V12",key:"d0xqtd"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Kf=be("Briefcase",[["path",{d:"M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16",key:"jecpp"}],["rect",{width:"20",height:"14",x:"2",y:"6",rx:"2",key:"i6l2r4"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const jM=be("Brush",[["path",{d:"m9.06 11.9 8.07-8.06a2.85 2.85 0 1 1 4.03 4.03l-8.06 8.08",key:"1styjt"}],["path",{d:"M7.07 14.94c-1.66 0-3 1.35-3 3.02 0 1.33-2.5 1.52-2 2.02 1.08 1.1 2.49 2.02 4 2.02 2.2 0 4-1.8 4-4.04a3.01 3.01 0 0 0-3-3.02z",key:"z0l1mu"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const HM=be("Building2",[["path",{d:"M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z",key:"1b4qmf"}],["path",{d:"M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2",key:"i71pzd"}],["path",{d:"M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2",key:"10jefs"}],["path",{d:"M10 6h4",key:"1itunk"}],["path",{d:"M10 10h4",key:"tcdvrf"}],["path",{d:"M10 14h4",key:"kelpxr"}],["path",{d:"M10 18h4",key:"1ulq68"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Gp=be("CalendarDays",[["path",{d:"M8 2v4",key:"1cmpym"}],["path",{d:"M16 2v4",key:"4m81vk"}],["rect",{width:"18",height:"18",x:"3",y:"4",rx:"2",key:"1hopcy"}],["path",{d:"M3 10h18",key:"8toen8"}],["path",{d:"M8 14h.01",key:"6423bh"}],["path",{d:"M12 14h.01",key:"1etili"}],["path",{d:"M16 14h.01",key:"1gbofw"}],["path",{d:"M8 18h.01",key:"lrp35t"}],["path",{d:"M12 18h.01",key:"mhygvu"}],["path",{d:"M16 18h.01",key:"kzsmim"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const N_=be("Camera",[["path",{d:"M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z",key:"1tc9qg"}],["circle",{cx:"12",cy:"13",r:"3",key:"1vg3eu"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const GM=be("Car",[["path",{d:"M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2",key:"5owen"}],["circle",{cx:"7",cy:"17",r:"2",key:"u2ysq9"}],["path",{d:"M9 17h6",key:"r8uit2"}],["circle",{cx:"17",cy:"17",r:"2",key:"axvx0g"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Kt=be("Check",[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const VM=be("ChevronDown",[["path",{d:"m6 9 6 6 6-6",key:"qrunsl"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const WM=be("ChevronLeft",[["path",{d:"m15 18-6-6 6-6",key:"1wnfg3"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ga=be("CircleAlert",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["line",{x1:"12",x2:"12",y1:"8",y2:"12",key:"1pkeuh"}],["line",{x1:"12",x2:"12.01",y1:"16",y2:"16",key:"4dfq90"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const XM=be("ClipboardList",[["rect",{width:"8",height:"4",x:"8",y:"2",rx:"1",ry:"1",key:"tgr4d6"}],["path",{d:"M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2",key:"116196"}],["path",{d:"M12 11h4",key:"1jrz19"}],["path",{d:"M12 16h4",key:"n85exb"}],["path",{d:"M8 11h.01",key:"1dfujw"}],["path",{d:"M8 16h.01",key:"18s6g9"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const gr=be("Clock",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["polyline",{points:"12 6 12 12 16 14",key:"68esgv"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $M=be("Coffee",[["path",{d:"M10 2v2",key:"7u0qdc"}],["path",{d:"M14 2v2",key:"6buw04"}],["path",{d:"M16 8a1 1 0 0 1 1 1v8a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V9a1 1 0 0 1 1-1h14a4 4 0 1 1 0 8h-1",key:"pwadti"}],["path",{d:"M6 2v2",key:"colzsn"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const qM=be("CookingPot",[["path",{d:"M2 12h20",key:"9i4pu4"}],["path",{d:"M20 12v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-8",key:"u0tga0"}],["path",{d:"m4 8 16-4",key:"16g0ng"}],["path",{d:"m8.86 6.78-.45-1.81a2 2 0 0 1 1.45-2.43l1.94-.48a2 2 0 0 1 2.43 1.46l.45 1.8",key:"12cejc"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Zf=be("Copy",[["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2",key:"17jyea"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2",key:"zix9uf"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const YM=be("CreditCard",[["rect",{width:"20",height:"14",x:"2",y:"5",rx:"2",key:"ynyp8z"}],["line",{x1:"2",x2:"22",y1:"10",y2:"10",key:"1b3vmo"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Jf=be("DoorClosed",[["path",{d:"M18 20V6a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v14",key:"36qu9e"}],["path",{d:"M2 20h20",key:"owomy5"}],["path",{d:"M14 12v.01",key:"xfcn54"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ko=be("Droplets",[["path",{d:"M7 16.3c2.2 0 4-1.83 4-4.05 0-1.16-.57-2.26-1.71-3.19S7.29 6.75 7 5.3c-.29 1.45-1.14 2.84-2.29 3.76S3 11.1 3 12.25c0 2.22 1.8 4.05 4 4.05z",key:"1ptgy4"}],["path",{d:"M12.56 6.6A10.97 10.97 0 0 0 14 3.02c.5 2.5 2 4.9 4 6.5s3 3.5 3 5.5a6.98 6.98 0 0 1-11.91 4.97",key:"1sl1rz"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const KM=be("ExternalLink",[["path",{d:"M15 3h6v6",key:"1q9fwt"}],["path",{d:"M10 14 21 3",key:"gplh6r"}],["path",{d:"M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6",key:"a6xqqp"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ZM=be("FileDown",[["path",{d:"M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z",key:"1rqfz7"}],["path",{d:"M14 2v4a2 2 0 0 0 2 2h4",key:"tnqrlb"}],["path",{d:"M12 18v-6",key:"17g6i2"}],["path",{d:"m9 15 3 3 3-3",key:"1npd3o"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const JM=be("Flame",[["path",{d:"M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z",key:"96xj49"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const QM=be("Frame",[["line",{x1:"22",x2:"2",y1:"6",y2:"6",key:"15w7dq"}],["line",{x1:"22",x2:"2",y1:"18",y2:"18",key:"1ip48p"}],["line",{x1:"6",x2:"6",y1:"2",y2:"22",key:"a2lnyx"}],["line",{x1:"18",x2:"18",y1:"2",y2:"22",key:"8vb6jd"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const eE=be("GlassWater",[["path",{d:"M5.116 4.104A1 1 0 0 1 6.11 3h11.78a1 1 0 0 1 .994 1.105L17.19 20.21A2 2 0 0 1 15.2 22H8.8a2 2 0 0 1-2-1.79z",key:"p55z4y"}],["path",{d:"M6 12a5 5 0 0 1 6 0 5 5 0 0 0 6 0",key:"mjntcy"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Qf=be("Grid3x3",[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",key:"afitv7"}],["path",{d:"M3 9h18",key:"1pudct"}],["path",{d:"M3 15h18",key:"5xshup"}],["path",{d:"M9 3v18",key:"fh3hqa"}],["path",{d:"M15 3v18",key:"14nvp0"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const P_=be("House",[["path",{d:"M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8",key:"5wwlr5"}],["path",{d:"M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z",key:"1d0kgt"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Y0=be("Inbox",[["polyline",{points:"22 12 16 12 14 15 10 15 8 12 2 12",key:"o97t9d"}],["path",{d:"M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z",key:"oot6mr"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const dr=be("Info",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"M12 16v-4",key:"1dtifu"}],["path",{d:"M12 8h.01",key:"e9boi3"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const tE=be("Laptop",[["path",{d:"M20 16V7a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v9m16 0H4m16 0 1.28 2.55a1 1 0 0 1-.9 1.45H3.62a1 1 0 0 1-.9-1.45L4 16",key:"tarvll"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const nE=be("Library",[["path",{d:"m16 6 4 14",key:"ji33uf"}],["path",{d:"M12 6v14",key:"1n7gus"}],["path",{d:"M8 8v12",key:"1gg7y9"}],["path",{d:"M4 4v16",key:"6qkkli"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const iE=be("ListChecks",[["path",{d:"m3 17 2 2 4-4",key:"1jhpwq"}],["path",{d:"m3 7 2 2 4-4",key:"1obspn"}],["path",{d:"M13 6h8",key:"15sg57"}],["path",{d:"M13 12h8",key:"h98zly"}],["path",{d:"M13 18h8",key:"oe0vm4"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const rE=be("LoaderCircle",[["path",{d:"M21 12a9 9 0 1 1-6.219-8.56",key:"13zald"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Gu=be("MapPin",[["path",{d:"M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0",key:"1r0f0z"}],["circle",{cx:"12",cy:"10",r:"3",key:"ilqhr7"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const L_=be("MessageSquare",[["path",{d:"M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z",key:"1lielz"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ks=be("Minus",[["path",{d:"M5 12h14",key:"1ays0h"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const sE=be("Monitor",[["rect",{width:"20",height:"14",x:"2",y:"3",rx:"2",key:"48i651"}],["line",{x1:"8",x2:"16",y1:"21",y2:"21",key:"1svkeh"}],["line",{x1:"12",x2:"12",y1:"17",y2:"21",key:"vw1qmm"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const aE=be("MoveUpRight",[["path",{d:"M13 5H19V11",key:"1n1gyv"}],["path",{d:"M19 5L5 19",key:"72u4yj"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const pu=be("Package",[["path",{d:"M11 21.73a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73z",key:"1a0edw"}],["path",{d:"M12 22V12",key:"d0xqtd"}],["path",{d:"m3.3 7 7.703 4.734a2 2 0 0 0 1.994 0L20.7 7",key:"yx3hmr"}],["path",{d:"m7.5 4.27 9 5.15",key:"1c824w"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const K0=be("Pencil",[["path",{d:"M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z",key:"1a8usu"}],["path",{d:"m15 5 4 4",key:"1mk7zo"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const D_=be("Phone",[["path",{d:"M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z",key:"foiqr5"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Zn=be("Plus",[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"M12 5v14",key:"s699le"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const al=be("QrCode",[["rect",{width:"5",height:"5",x:"3",y:"3",rx:"1",key:"1tu5fj"}],["rect",{width:"5",height:"5",x:"16",y:"3",rx:"1",key:"1v8r4q"}],["rect",{width:"5",height:"5",x:"3",y:"16",rx:"1",key:"1x03jg"}],["path",{d:"M21 16h-3a2 2 0 0 0-2 2v3",key:"177gqh"}],["path",{d:"M21 21v.01",key:"ents32"}],["path",{d:"M12 7v3a2 2 0 0 1-2 2H7",key:"8crl2c"}],["path",{d:"M3 12h.01",key:"nlz23k"}],["path",{d:"M12 3h.01",key:"n36tog"}],["path",{d:"M12 16v.01",key:"133mhm"}],["path",{d:"M16 12h1",key:"1slzba"}],["path",{d:"M21 12v.01",key:"1lwtk9"}],["path",{d:"M12 21v-1",key:"1880an"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const oE=be("Refrigerator",[["path",{d:"M5 6a4 4 0 0 1 4-4h6a4 4 0 0 1 4 4v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6Z",key:"fpq118"}],["path",{d:"M5 10h14",key:"elsbfy"}],["path",{d:"M15 7v6",key:"1nx30x"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const lE=be("Ruler",[["path",{d:"M21.3 15.3a2.4 2.4 0 0 1 0 3.4l-2.6 2.6a2.4 2.4 0 0 1-3.4 0L2.7 8.7a2.41 2.41 0 0 1 0-3.4l2.6-2.6a2.41 2.41 0 0 1 3.4 0Z",key:"icamh8"}],["path",{d:"m14.5 12.5 2-2",key:"inckbg"}],["path",{d:"m11.5 9.5 2-2",key:"fmmyf7"}],["path",{d:"m8.5 6.5 2-2",key:"vc6u1g"}],["path",{d:"m17.5 15.5 2-2",key:"wo5hmg"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const eh=be("ShieldCheck",[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",key:"oel41y"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const cE=be("Shirt",[["path",{d:"M20.38 3.46 16 2a4 4 0 0 1-8 0L3.62 3.46a2 2 0 0 0-1.34 2.23l.58 3.47a1 1 0 0 0 .99.84H6v10c0 1.1.9 2 2 2h8a2 2 0 0 0 2-2V10h2.15a1 1 0 0 0 .99-.84l.58-3.47a2 2 0 0 0-1.34-2.23z",key:"1wgbhj"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const uE=be("ShowerHead",[["path",{d:"m4 4 2.5 2.5",key:"uv2vmf"}],["path",{d:"M13.5 6.5a4.95 4.95 0 0 0-7 7",key:"frdkwv"}],["path",{d:"M15 5 5 15",key:"1ag8rq"}],["path",{d:"M14 17v.01",key:"eokfpp"}],["path",{d:"M10 16v.01",key:"14uyyl"}],["path",{d:"M13 13v.01",key:"1v1k97"}],["path",{d:"M16 10v.01",key:"5169yg"}],["path",{d:"M11 20v.01",key:"cj92p8"}],["path",{d:"M17 14v.01",key:"11cswd"}],["path",{d:"M20 11v.01",key:"19e0od"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Vp=be("Sofa",[["path",{d:"M20 9V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v3",key:"1dgpiv"}],["path",{d:"M2 16a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-5a2 2 0 0 0-4 0v1.5a.5.5 0 0 1-.5.5h-11a.5.5 0 0 1-.5-.5V11a2 2 0 0 0-4 0z",key:"xacw8m"}],["path",{d:"M4 18v2",key:"jwo5n2"}],["path",{d:"M20 18v2",key:"1ar1qi"}],["path",{d:"M12 4v9",key:"oqhhn3"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Z0=be("Sparkles",[["path",{d:"M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z",key:"4pj2yx"}],["path",{d:"M20 3v4",key:"1olli1"}],["path",{d:"M22 5h-4",key:"1gvqau"}],["path",{d:"M4 17v2",key:"vumght"}],["path",{d:"M5 18H3",key:"zchphs"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Wp=be("SprayCan",[["path",{d:"M3 3h.01",key:"159qn6"}],["path",{d:"M7 5h.01",key:"1hq22a"}],["path",{d:"M11 7h.01",key:"1osv80"}],["path",{d:"M3 7h.01",key:"1xzrh3"}],["path",{d:"M7 9h.01",key:"19b3jx"}],["path",{d:"M3 11h.01",key:"1eifu7"}],["rect",{width:"4",height:"4",x:"15",y:"5",key:"mri9e4"}],["path",{d:"m19 9 2 2v10c0 .6-.4 1-1 1h-6c-.6 0-1-.4-1-1V11l2-2",key:"aib6hk"}],["path",{d:"m13 14 8-2",key:"1d7bmk"}],["path",{d:"m13 19 8-2",key:"1y2vml"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Va=be("Store",[["path",{d:"m2 7 4.41-4.41A2 2 0 0 1 7.83 2h8.34a2 2 0 0 1 1.42.59L22 7",key:"ztvudi"}],["path",{d:"M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8",key:"1b2hhj"}],["path",{d:"M15 22v-4a2 2 0 0 0-2-2h-2a2 2 0 0 0-2 2v4",key:"2ebpfo"}],["path",{d:"M2 7h20",key:"1fcdvo"}],["path",{d:"M22 7v3a2 2 0 0 1-2 2a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 16 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 12 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 8 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 4 12a2 2 0 0 1-2-2V7",key:"6c3vgh"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const dE=be("Sun",[["circle",{cx:"12",cy:"12",r:"4",key:"4exip2"}],["path",{d:"M12 2v2",key:"tus03m"}],["path",{d:"M12 20v2",key:"1lh1kg"}],["path",{d:"m4.93 4.93 1.41 1.41",key:"149t6j"}],["path",{d:"m17.66 17.66 1.41 1.41",key:"ptbguv"}],["path",{d:"M2 12h2",key:"1t8f8n"}],["path",{d:"M20 12h2",key:"1q8mjw"}],["path",{d:"m6.34 17.66-1.41 1.41",key:"1m8zz5"}],["path",{d:"m19.07 4.93-1.41 1.41",key:"1shlcs"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const J0=be("Table",[["path",{d:"M12 3v18",key:"108xh3"}],["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",key:"afitv7"}],["path",{d:"M3 9h18",key:"1pudct"}],["path",{d:"M3 15h18",key:"5xshup"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const fE=be("Trash2",[["path",{d:"M3 6h18",key:"d0wm0j"}],["path",{d:"M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6",key:"4alrt4"}],["path",{d:"M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2",key:"v07s0e"}],["line",{x1:"10",x2:"10",y1:"11",y2:"17",key:"1uufr5"}],["line",{x1:"14",x2:"14",y1:"11",y2:"17",key:"xtxkd"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const I_=be("TreePine",[["path",{d:"m17 14 3 3.3a1 1 0 0 1-.7 1.7H4.7a1 1 0 0 1-.7-1.7L7 14h-.3a1 1 0 0 1-.7-1.7L9 9h-.2A1 1 0 0 1 8 7.3L12 3l4 4.3a1 1 0 0 1-.8 1.7H15l3 3.3a1 1 0 0 1-.7 1.7H17Z",key:"cpyugq"}],["path",{d:"M12 22v-3",key:"kmzjlo"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const hE=be("TriangleAlert",[["path",{d:"m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3",key:"wmoenq"}],["path",{d:"M12 9v4",key:"juzpu7"}],["path",{d:"M12 17h.01",key:"p32p05"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const pE=be("Tv",[["rect",{width:"20",height:"15",x:"2",y:"7",rx:"2",ry:"2",key:"10ag99"}],["polyline",{points:"17 2 12 7 7 2",key:"11pgbg"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const mu=be("Upload",[["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",key:"ih7n3h"}],["polyline",{points:"17 8 12 3 7 8",key:"t8dd8p"}],["line",{x1:"12",x2:"12",y1:"3",y2:"15",key:"widbto"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Q0=be("User",[["path",{d:"M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2",key:"975kel"}],["circle",{cx:"12",cy:"7",r:"4",key:"17ys0d"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const mE=be("Users",[["path",{d:"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2",key:"1yyitq"}],["circle",{cx:"9",cy:"7",r:"4",key:"nufk8"}],["path",{d:"M22 21v-2a4 4 0 0 0-3-3.87",key:"kshegd"}],["path",{d:"M16 3.13a4 4 0 0 1 0 7.75",key:"1da9ce"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const U_=be("UtensilsCrossed",[["path",{d:"m16 2-2.3 2.3a3 3 0 0 0 0 4.2l1.8 1.8a3 3 0 0 0 4.2 0L22 8",key:"n7qcjb"}],["path",{d:"M15 15 3.3 3.3a4.2 4.2 0 0 0 0 6l7.3 7.3c.7.7 2 .7 2.8 0L15 15Zm0 0 7 7",key:"d0u48b"}],["path",{d:"m2.1 21.8 6.4-6.3",key:"yn04lh"}],["path",{d:"m19 5-7 7",key:"194lzd"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const gE=be("Utensils",[["path",{d:"M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2",key:"cjf0a3"}],["path",{d:"M7 2v20",key:"1473qp"}],["path",{d:"M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7",key:"j28e5"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const k_=be("Wallet",[["path",{d:"M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1",key:"18etb6"}],["path",{d:"M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4",key:"xoc0q4"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const xE=be("Warehouse",[["path",{d:"M22 8.35V20a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8.35A2 2 0 0 1 3.26 6.5l8-3.2a2 2 0 0 1 1.48 0l8 3.2A2 2 0 0 1 22 8.35Z",key:"gksnxg"}],["path",{d:"M6 18h12",key:"9pbo8z"}],["path",{d:"M6 14h12",key:"4cwo0f"}],["rect",{width:"12",height:"12",x:"6",y:"10",key:"apd30q"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const vE=be("Wind",[["path",{d:"M12.8 19.6A2 2 0 1 0 14 16H2",key:"148xed"}],["path",{d:"M17.5 8a2.5 2.5 0 1 1 2 4H2",key:"1u4tom"}],["path",{d:"M9.8 4.4A2 2 0 1 1 11 8H2",key:"75valh"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const F_=be("Wrench",[["path",{d:"M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z",key:"cbrjhi"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const bi=be("X",[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _E=be("Zap",[["path",{d:"M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z",key:"1xq2db"}]]),Sd={light:{label:"Лёгкое",k:1},medium:{label:"Среднее",k:1.25},heavy:{label:"Сильное",k:1.6}},th=[{id:"kitchen",name:"Кухня",icon:"kitchen",area:12,tagline:"жир и поверхности",items:[{id:"stove",name:"Плита",icon:"flame",kind:"appliance",defaultCount:1,dims:[.6,.85,.6],baseMin:5,rate:.4},{id:"k-table",name:"Обеденный стол",icon:"table",kind:"surface",defaultCount:1,dims:[1.2,.75,.8],baseMin:2,rate:.55},{id:"k-chair",name:"Стул",icon:"chair",kind:"surface",defaultCount:4,surface:.5,baseMin:1,rate:.6},{id:"fridge",name:"Холодильник",icon:"fridge",kind:"appliance",defaultCount:1,dims:[.7,1.8,.7],baseMin:3,rate:.5},{id:"sink",name:"Мойка",icon:"sink",kind:"plumbing",defaultCount:1,surface:.8,baseMin:4,rate:.4},{id:"apron",name:"Фартук и стены",icon:"brush",kind:"surface",defaultCount:1,surface:2.5,baseMin:3,rate:.6}]},{id:"bathroom",name:"Ванная",icon:"bath",area:6,tagline:"сантехника и плитка",items:[{id:"basin",name:"Раковина",icon:"basin",kind:"plumbing",defaultCount:1,surface:.6,baseMin:4,rate:.4},{id:"toilet",name:"Унитаз",icon:"toilet",kind:"plumbing",defaultCount:1,surface:.8,baseMin:5,rate:.4},{id:"bath",name:"Ванна",icon:"bath",kind:"plumbing",defaultCount:1,dims:[1.7,.6,.75],baseMin:6,rate:.5},{id:"shower",name:"Душевая кабина",icon:"shower",kind:"plumbing",defaultCount:1,dims:[.9,2,.9],baseMin:5,rate:.4},{id:"mirror",name:"Зеркало",icon:"mirror",kind:"glass",defaultCount:1,surface:.8,baseMin:2,rate:.8},{id:"tile",name:"Плитка стен",icon:"tile",kind:"surface",defaultCount:1,surface:4,baseMin:4,rate:.5},{id:"textile",name:"Полотенца и текстиль",icon:"textile",kind:"textile",defaultCount:1,surface:1.2,baseMin:2,rate:.5}]},{id:"bedroom",name:"Спальня",icon:"bed",area:16,tagline:"кровать, шкаф, пыль",items:[{id:"bed",name:"Кровать",icon:"bed",kind:"textile",defaultCount:1,dims:[1.6,.6,2],baseMin:5,rate:.5},{id:"wardrobe",name:"Шкаф",icon:"wardrobe",kind:"surface",defaultCount:1,dims:[1.8,2.2,.6],baseMin:3,rate:.55},{id:"nightstand",name:"Тумба",icon:"nightstand",kind:"surface",defaultCount:2,dims:[.5,.6,.45],baseMin:1.5,rate:.55},{id:"dresser",name:"Комод",icon:"dresser",kind:"surface",defaultCount:1,dims:[1,.9,.5],baseMin:2,rate:.55},{id:"b-mirror",name:"Зеркало",icon:"mirror",kind:"glass",defaultCount:1,surface:.8,baseMin:2,rate:.8},{id:"rug",name:"Ковёр",icon:"rug",kind:"floor",defaultCount:1,dims:[2,.02,3],baseMin:3,rate:.9}]},{id:"living",name:"Гостиная",icon:"sofa",area:24,tagline:"диван, полки, окна",items:[{id:"sofa",name:"Диван",icon:"sofa",kind:"textile",defaultCount:1,dims:[2.1,.9,.95],baseMin:4,rate:.55},{id:"armchair",name:"Кресло",icon:"armchair",kind:"textile",defaultCount:1,dims:[.9,.95,.9],baseMin:2.5,rate:.55},{id:"coffee",name:"Журнальный стол",icon:"coffee",kind:"surface",defaultCount:1,dims:[1,.45,.6],baseMin:1.5,rate:.6},{id:"tv",name:"ТВ-тумба",icon:"tv",kind:"surface",defaultCount:1,dims:[1.6,.5,.4],baseMin:2,rate:.55},{id:"shelf",name:"Стеллаж",icon:"shelf",kind:"surface",defaultCount:1,dims:[1.2,1.8,.35],baseMin:4,rate:.5},{id:"l-window",name:"Окно",icon:"window",kind:"glass",defaultCount:1,surface:1.5,baseMin:5,rate:.7}]},{id:"office",name:"Офис",icon:"office",area:30,tagline:"столы, техника, полы",items:[{id:"desk",name:"Рабочий стол",icon:"desk",kind:"surface",defaultCount:1,dims:[1.4,.75,.7],baseMin:2,rate:.55},{id:"o-chair",name:"Офисное кресло",icon:"officeChair",kind:"textile",defaultCount:2,surface:1,baseMin:1.5,rate:.55},{id:"o-shelf",name:"Стеллаж",icon:"shelf",kind:"surface",defaultCount:1,dims:[1.2,1.8,.35],baseMin:4,rate:.5},{id:"tech",name:"Техника",icon:"tech",kind:"appliance",defaultCount:3,surface:.5,baseMin:1.5,rate:.7},{id:"cooler",name:"Кулер",icon:"cooler",kind:"appliance",defaultCount:1,surface:.6,baseMin:2,rate:.6},{id:"o-window",name:"Окно",icon:"window",kind:"glass",defaultCount:1,surface:1.5,baseMin:5,rate:.7},{id:"o-box",name:"Коробки и хлам",icon:"box",kind:"surface",defaultCount:1,surface:1,baseMin:3,rate:.5}]},{id:"hall",name:"Прихожая",icon:"hall",area:8,tagline:"обувь, верхняя одежда, дверь",items:[{id:"h-shoe",name:"Обувница",icon:"box",kind:"surface",defaultCount:1,surface:1,baseMin:2,rate:.55},{id:"h-door",name:"Входная дверь",icon:"door",kind:"surface",defaultCount:1,surface:1.2,baseMin:3,rate:.5},{id:"h-mirror",name:"Зеркало",icon:"mirror",kind:"glass",defaultCount:1,surface:.8,baseMin:2,rate:.8},{id:"h-hanger",name:"Вешалка",icon:"wardrobe",kind:"surface",defaultCount:1,surface:1,baseMin:2,rate:.5}]},{id:"stairs",name:"Лестница",icon:"stairs",area:6,tagline:"ступени и перила",items:[{id:"st-steps",name:"Ступени",icon:"tile",kind:"surface",defaultCount:1,surface:8,baseMin:4,rate:.5},{id:"st-rail",name:"Перила",icon:"window",kind:"surface",defaultCount:1,surface:4,baseMin:3,rate:.5}]},{id:"utility",name:"Хозблок",icon:"utility",area:8,tagline:"стиральная, котёл, хранение",items:[{id:"u-washer",name:"Стиральная машина",icon:"tech",kind:"appliance",defaultCount:1,surface:.6,baseMin:3,rate:.5},{id:"u-boiler",name:"Котёл / бойлер",icon:"box",kind:"appliance",defaultCount:1,surface:.8,baseMin:3,rate:.5},{id:"u-shelf",name:"Стеллаж",icon:"shelf",kind:"surface",defaultCount:1,dims:[1,1.8,.4],baseMin:3,rate:.5}]},{id:"bath2",name:"Санузел №2",icon:"bath",area:5,tagline:"второй этаж, гости",items:[{id:"b2-basin",name:"Раковина",icon:"basin",kind:"plumbing",defaultCount:1,surface:.6,baseMin:4,rate:.4},{id:"b2-toilet",name:"Унитаз",icon:"toilet",kind:"plumbing",defaultCount:1,surface:.8,baseMin:5,rate:.4},{id:"b2-shower",name:"Душевая кабина",icon:"shower",kind:"plumbing",defaultCount:1,dims:[.9,2,.9],baseMin:5,rate:.4},{id:"b2-tile",name:"Плитка стен",icon:"tile",kind:"surface",defaultCount:1,surface:3,baseMin:3,rate:.5}]},{id:"terrace",name:"Терраса",icon:"terrace",area:20,tagline:"мебель, перила, пол",items:[{id:"t-table",name:"Садовая мебель",icon:"table",kind:"surface",defaultCount:1,surface:2,baseMin:3,rate:.5},{id:"t-rail",name:"Перила и окна",icon:"window",kind:"glass",defaultCount:1,surface:8,baseMin:5,rate:.7}]},{id:"garage",name:"Гараж",icon:"garage",area:25,tagline:"стеллажи, верстак, пол",items:[{id:"g-shelf",name:"Стеллажи",icon:"shelf",kind:"surface",defaultCount:2,dims:[1,1.8,.4],baseMin:3,rate:.5},{id:"g-bench",name:"Верстак",icon:"desk",kind:"surface",defaultCount:1,surface:1.5,baseMin:3,rate:.5},{id:"g-floor",name:"Пол (масло, пыль)",icon:"tile",kind:"surface",defaultCount:1,surface:22,baseMin:8,rate:.4}]},{id:"openspace",name:"Оупен-спейс",icon:"openspace",area:60,tagline:"рабочие места, техника, полы",items:[{id:"os-desk",name:"Рабочий стол",icon:"desk",kind:"surface",defaultCount:8,dims:[1.4,.75,.7],baseMin:2,rate:.55},{id:"os-chair",name:"Кресло",icon:"officeChair",kind:"textile",defaultCount:8,surface:1,baseMin:1.5,rate:.55},{id:"os-tech",name:"Техника",icon:"tech",kind:"appliance",defaultCount:6,surface:.5,baseMin:1.5,rate:.7},{id:"os-printer",name:"Принтер / МФУ",icon:"tech",kind:"appliance",defaultCount:1,surface:.8,baseMin:3,rate:.5},{id:"os-cooler",name:"Кулер",icon:"cooler",kind:"appliance",defaultCount:1,surface:.6,baseMin:2,rate:.6},{id:"os-trash",name:"Мусорные корзины",icon:"trash",kind:"surface",defaultCount:8,surface:.3,baseMin:1,rate:.5}]},{id:"meeting",name:"Переговорная",icon:"meeting",area:20,tagline:"стол, кресла, доска",items:[{id:"m-table",name:"Переговорный стол",icon:"table",kind:"surface",defaultCount:1,surface:3,baseMin:4,rate:.55},{id:"m-chair",name:"Кресла",icon:"officeChair",kind:"textile",defaultCount:6,surface:1,baseMin:1.5,rate:.55},{id:"m-tv",name:"ТВ / панель",icon:"tv",kind:"appliance",defaultCount:1,surface:.8,baseMin:2,rate:.6},{id:"m-board",name:"Доска / маркерная стена",icon:"tile",kind:"surface",defaultCount:1,surface:3,baseMin:3,rate:.6}]},{id:"shopfloor",name:"Торговый зал",icon:"shop",area:80,tagline:"стеллажи, витрины, касса",items:[{id:"sh-rack",name:"Стеллажи",icon:"shelf",kind:"surface",defaultCount:6,dims:[1,1.8,.5],baseMin:4,rate:.5},{id:"sh-show",name:"Витрины",icon:"window",kind:"glass",defaultCount:3,surface:2,baseMin:4,rate:.7},{id:"sh-desk",name:"Кассовая зона",icon:"desk",kind:"surface",defaultCount:1,surface:2,baseMin:4,rate:.55},{id:"sh-entry",name:"Входная группа",icon:"window",kind:"glass",defaultCount:1,surface:3,baseMin:4,rate:.7}]},{id:"canteen",name:"Кофе-поинт / кухня",icon:"canteen",area:15,tagline:"мойка, техника, посуда",items:[{id:"c-sink",name:"Мойка",icon:"sink",kind:"plumbing",defaultCount:2,surface:.8,baseMin:4,rate:.4},{id:"c-fridge",name:"Холодильник",icon:"fridge",kind:"appliance",defaultCount:1,dims:[.7,1.8,.7],baseMin:3,rate:.5},{id:"c-micro",name:"СВЧ / кофемашина",icon:"flame",kind:"appliance",defaultCount:2,surface:.4,baseMin:3,rate:.5},{id:"c-table",name:"Столы",icon:"table",kind:"surface",defaultCount:2,dims:[1.2,.75,.8],baseMin:2,rate:.55},{id:"c-dishes",name:"Посуда",icon:"dishes",kind:"surface",defaultCount:1,surface:1,baseMin:5,rate:.6}]},{id:"washroom",name:"Санузел (обществ.)",icon:"washroom",area:10,tagline:"унитазы, писсуары, раковины",items:[{id:"w-toilet",name:"Унитаз",icon:"toilet",kind:"plumbing",defaultCount:3,surface:.8,baseMin:5,rate:.4},{id:"w-urinal",name:"Писсуар",icon:"basin",kind:"plumbing",defaultCount:2,surface:.6,baseMin:4,rate:.4},{id:"w-basin",name:"Раковина",icon:"basin",kind:"plumbing",defaultCount:3,surface:.6,baseMin:3,rate:.4},{id:"w-mirror",name:"Зеркала",icon:"mirror",kind:"glass",defaultCount:2,surface:.8,baseMin:2,rate:.8},{id:"w-tile",name:"Плитка стен",icon:"tile",kind:"surface",defaultCount:1,surface:12,baseMin:6,rate:.5}]},{id:"warehouse",name:"Склад / цех",icon:"warehouse",area:120,tagline:"стеллажи, подсобка, пол",items:[{id:"wh-rack",name:"Стеллажи",icon:"shelf",kind:"surface",defaultCount:4,dims:[2,2.2,.6],baseMin:5,rate:.45},{id:"wh-desk",name:"Подсобный кабинет",icon:"desk",kind:"surface",defaultCount:1,surface:2,baseMin:4,rate:.55},{id:"wh-floor",name:"Пол (пыль, мусор)",icon:"tile",kind:"surface",defaultCount:1,surface:110,baseMin:15,rate:.35}]}],Ic=[{id:"home",name:"Квартира",tagline:"городская квартира",rooms:["kitchen","bathroom","bedroom","living","office"]},{id:"house",name:"Дом / коттедж",tagline:"загородный дом",rooms:["kitchen","living","bedroom","bathroom","bath2","hall","stairs","utility","terrace","garage"]},{id:"commercial",name:"Коммерческое помещение",tagline:"офис, магазин, кафе",rooms:["openspace","meeting","office","shopfloor","canteen","washroom","warehouse"]}];function eg(t){const e=Ic.find(n=>n.id===t);return e?e.rooms.map(n=>th.find(i=>i.id===n)).filter(n=>!!n):th}function tg(t,e={}){const n=th.find(i=>i.id===t);return n?[...n.items,...e[t]??[]]:[]}const yE={stove:"Снять решётки, обезжирить варочную панель и ручки","k-table":"Протереть столешницу, ножки и края","k-chair":"Протереть сиденья, спинки и ножки",fridge:"Протереть корпус, ручки и уплотнители снаружи",sink:"Почистить чашу, смеситель и слив",apron:"Обезжирить фартук и стены у плиты",basin:"Почистить чашу, кран и слив",toilet:"Вымыть с дезинфекцией, включая бачок и швы",bath:"Вымыть чашу, борта и слив, снять налёт",shower:"Вымыть кабину, стекло и поддон, прочистить слив",mirror:"Вымыть стекло без разводов, протереть раму",tile:"Вымыть плитку и швы от налёта",textile:"Заменить полотенца, простирать и развесить",bed:"Сменить постельное бельё и заправить кровать",wardrobe:"Протереть фасады, ручки и полки внутри",nightstand:"Протереть столешницу, ящики и ручки",dresser:"Протереть фасады и столешницу, выдвинуть ящики","b-mirror":"Вымыть стекло без разводов",rug:"Пропылесосить и почистить пятна",sofa:"Пропылесосить сиденья, спинку и щели под подушками",armchair:"Пропылесосить обивку и щели",coffee:"Протереть столешницу и полки",tv:"Протереть тумбу и экран сухой салфеткой",shelf:"Протереть полки и убрать пыль с предметов","l-window":"Вымыть стёкла, рамы и подоконник",desk:"Протереть столешницу и края, убрать пыль","o-chair":"Пропылесосить сиденье и спинку","o-shelf":"Протереть полки и папки от пыли",tech:"Протереть корпуса и экраны, обдуть клавиатуру",cooler:"Протереть корпус и поддон","o-window":"Вымыть стёкла, рамы и подоконник","o-box":"Собрать мусор, вынести и протереть полки"},SE={surface:"Протереть поверхность и убрать пыль",plumbing:"Почистить и продезинфицировать",glass:"Вымыть стекло без разводов",textile:"Пропылесосить и освежить текстиль",appliance:"Протереть корпус и панели",floor:"Пропылесосить и почистить"};function ME(t){return yE[t.id]??SE[t.kind]??"Убрать и протереть"}function O_(t,e){const n=e??t.dims;if(!n)return t.surface??1;const[i,r,s]=n;return t.kind==="floor"?Math.max(.2,i*s):Math.max(.05,2*(i*r+i*s+r*s)*.4)}function ng(t,e,n,i){const r=O_(t,n),s=t.kind==="floor"?i.floor:i.surface;return t.baseMin*e+r*e*60/Math.max(1,s)}function Jl(t,e){return t*60/Math.max(1,e.floor)}function Jn(t){const e=Math.round(t);if(e<60)return`${e} мин`;const n=Math.floor(e/60),i=e%60;return i?`${n} ч ${i} мин`:`${n} ч`}function Zs(t,e,n,i){const r=t%10,s=t%100;return r===1&&s!==11?e:r>=2&&r<=4&&(s<10||s>=20)?n:i}const EE=[{id:"dust",name:"Пыль",icon:"dust",unit:"комната",minutes:12,defaultCount:1,hint:"полки, окна, техника"},{id:"floors",name:"Полы",icon:"floor",unit:"м²",minutes:1.4,defaultCount:20,hint:"мытьё с моющим"},{id:"trash",name:"Мусор",icon:"trash",unit:"комната",minutes:7,defaultCount:1,hint:"собрать, вынести"},{id:"dishes",name:"Посуда",icon:"dishes",unit:"комплект",minutes:9,defaultCount:1,hint:"раковина, столешница"},{id:"windows",name:"Окна",icon:"window",unit:"шт",minutes:14,defaultCount:1,hint:"стёкла, подоконник"},{id:"kitchen",name:"Кухня",icon:"flame",unit:"шт",minutes:22,defaultCount:1,hint:"плита, вытяжка"},{id:"bed",name:"Кровать",icon:"bed",unit:"шт",minutes:7,defaultCount:1,hint:"сменить бельё"},{id:"appliance",name:"Уборка техники",icon:"tech",unit:"шт",minutes:8,defaultCount:1,hint:"холодильник, СВЧ, снаружи",homeOnly:!0},{id:"ironing",name:"Глажка",icon:"textile",unit:"комплект",minutes:11,defaultCount:1,hint:"бельё, одежда"},{id:"balcony",name:"Балкон",icon:"box",unit:"шт",minutes:26,defaultCount:1,hint:"подмести, протереть"}],wE=[{id:"floors",name:"Полы",icon:"floor",unit:"м²",minutes:1.4,defaultCount:40,hint:"мытьё по площади, с моющим"},{id:"dust",name:"Пыль",icon:"dust",unit:"комната",minutes:12,defaultCount:1,hint:"столы, полки, техника"},{id:"glass",name:"Стёкла и витрины",icon:"window",unit:"шт",minutes:16,defaultCount:1,hint:"витрины, зеркала, двери"},{id:"sanitary",name:"Санузлы",icon:"toilet",unit:"комплект",minutes:25,defaultCount:1,hint:"унитаз, раковина, дезинфекция"},{id:"coffee",name:"Кухня и кофе-поинт",icon:"coffee",unit:"шт",minutes:20,defaultCount:1,hint:"мойка, СВЧ, кофемашина"},{id:"trash",name:"Вынос мусора",icon:"trash",unit:"комната",minutes:7,defaultCount:1,hint:"корзины, контейнеры"},{id:"carpet",name:"Ковры и покрытия",icon:"rug",unit:"шт",minutes:18,defaultCount:1,hint:"промышленный пылесос"}],nh=[{id:"dc-sofa",name:"Диван",icon:"sofa",unit:"шт",price:2500,minutes:80,hint:"3 места, Extraction-метод"},{id:"dc-armchair",name:"Кресло",icon:"armchair",unit:"шт",price:1200,minutes:45,hint:"мягкое кресло"},{id:"dc-chair",name:"Стул мягкий",icon:"officeChair",unit:"шт",price:500,minutes:25,hint:"обивка сиденья и спинки"},{id:"dc-mattress",name:"Матрас",icon:"bed",unit:"шт",price:2200,minutes:70,hint:"с двух сторон, от запахов"},{id:"dc-carpet",name:"Ковёр",icon:"rug",unit:"м²",price:450,minutes:8,hint:"ковры и ковровые покрытия"}],ig=[{id:"svc-ozone",name:"Озонирование",icon:"ozone",unit:"комната",price:3e3,minutes:60,defaultCount:1,hint:"устранение запахов, плесени · после ремонта от 4 500 ₽"},{id:"svc-disinfect",name:"Дезинфекция",icon:"disinfect",unit:"комната",price:1900,minutes:40,defaultCount:1,hint:"поверхности и воздух · 1-комн. от 2 400 ₽"},{id:"svc-handyman",name:"Муж на час",icon:"handyman",unit:"час",price:1050,minutes:60,defaultCount:2,hint:"сантехника, электрика, ремонт · вызов от 1 500 ₽"},{id:"svc-territory",name:"Уборка территории",icon:"territory",unit:"м²",price:28,minutes:2,defaultCount:50,hint:"дорожки, входная группа, урны"}];function TE(t,e,n){return{id:`dry-${Date.now().toString(36)}`,name:t,icon:"custom",unit:"шт",price:Math.max(0,Math.round(e)||0),minutes:Math.max(1,Math.round(n)||1),hint:"свой вариант"}}function bE(t,e){return{id:`work-${Date.now().toString(36)}`,name:t,icon:"custom",unit:"шт",minutes:Math.max(1,Math.round(e)||1),defaultCount:1,hint:"свой вариант"}}const Wi={floor:45,surface:33},Ta=[{id:"sbp",name:"СБП по QR-коду",note:"перевод по номеру телефона"},{id:"cash",name:"Наличные",note:"оплата после уборки"}],z_=[{id:"now",name:"Сразу, по СБП",note:"перевод + скриншот до уборки"},{id:"meet",name:"При встрече",note:"наличные или СБП после уборки"},{id:"any",name:"Как удобно покупателю",note:"покупатель сам выберет"}],B_=[{id:"time",name:"По времени",note:"ставка в час × время работы"},{id:"fixed",name:"Сдельная",note:"фикс за уборку, без часов"},{id:"both",name:"Оба варианта",note:"покупатель выбирает способ"}],Tn={v:1,brand:"CleanFlow",contact:"+7 900 000-00-00",rate:900,currency:"₽",dirt:{light:1,medium:1.25,heavy:1.6},payments:["sbp","cash"],payTiming:"any",dealMode:"both",fixedGeneral:4900,fixedRegular:2900,note:"Выезд в день заказа, уборка после оплаты.",speed:{...Wi},payPhone:"+7 900 000-00-00",payBank:"Т-Банк",houseRate:0,commRate:0,sqm:{person:90,legal:120,renovation:180},commTiers:[{max:40,price:12e3},{max:60,price:2e4},{max:100,price:25e3}],sub:{on:!0,percent:10},promo:{on:!0,percent:15,until:"2026-12-31",label:"Новогодняя акция",firstOnly:!0}};function rg(t){return Ta.find(e=>e.id===t)}function sg(t,e){return!e||!e.length||t<=0?null:[...e].sort((i,r)=>i.max-r.max).find(i=>t<=i.max)??null}function AE(t,e,n){const i=t==null?void 0:t.sqm;if(!i)return 0;if(n&&i.renovation>0)return i.renovation;const r=e==="legal"?i.legal:i.person;return r>0?r:0}const ji=4;function RE(t,e=new Date){if(!t||!t.on||t.percent<=0)return!1;if(!t.until)return!0;const n=new Date(`${t.until}T23:59:59`);return!isNaN(n.getTime())&&e<=n}const ih="cf:promo-ordered:v1";function CE(t){return`${t.brand}|${t.contact}`}function NE(t){try{const e=localStorage.getItem(ih);if(!e)return!1;const n=JSON.parse(e);return Array.isArray(n)&&n.includes(t)}catch{return!1}}function PE(t){try{const e=localStorage.getItem(ih),n=Array.isArray(JSON.parse(e||"[]"))?JSON.parse(e||"[]"):[];n.includes(t)||(n.push(t),localStorage.setItem(ih,JSON.stringify(n)))}catch{}}function LE(t,e,n=new Date){return!(!RE(t,n)||t!=null&&t.firstOnly&&NE(e))}function DE(t){try{const e=new Date(`${t}T12:00:00`);return isNaN(e.getTime())?"":e.toLocaleDateString("ru-RU",{day:"numeric",month:"long"})}catch{return""}}const j_=["₽","₹","$","€","₸","₽ (BYN)"],H_=["now","meet","any"],G_=["time","fixed","both"],V_=["dc-sofa","dc-armchair","dc-chair","dc-mattress","dc-carpet"],W_=[...new Set([..."АБВГДЕЖЗИЙКЛМНОПРСТУФХЦЧШЩЪЫЬЭЮЯЁабвгдежзийклмнопрстуфхцчшщъыьэюяё№—…•🎄🧽✨💧🛒🏠🧴🪣🧹"])],ag=new Map(W_.map((t,e)=>[t,e+128]));function ms(t){const e=[];for(const n of t){const i=n.codePointAt(0);i<128?e.push(i):ag.has(n)?e.push(ag.get(n)):i<=65535?e.push(254,i>>8&255,i&255):e.push(253,i>>16&255,i>>8&255,i&255)}return e}function gs(t,e){const n=t[e++],i=e+n;let r="";for(let s=e;s<i;s++){const a=t[s];a<128?r+=String.fromCharCode(a):a===254?(r+=String.fromCharCode(t[s+1]<<8|t[s+2]),s+=2):a===253?(r+=String.fromCodePoint(t[s+1]<<16|t[s+2]<<8|t[s+3]),s+=3):r+=W_[a-128]??""}return[r,i]}function xs(t,e){t.push(e.length);for(const n of e)t.push(n)}function nn(t,e){e=Math.max(0,Math.round(e));do{let n=e&127;e>>>=7,e&&(n|=128),t.push(n)}while(e)}function rn(t,e){let n=0,i=0,r=e;for(;r<t.length;){const s=t[r++];if(n|=(s&127)<<i,i+=7,!(s&128))break}return[n,r]}const Js=(t,e)=>JSON.stringify(t)===JSON.stringify(e);function IE(t){var u,h,p;const e=Tn,n=[1];let i=0,r=0,s=0;t.currency!==e.currency&&(i|=1),t.payTiming!==e.payTiming&&(i|=2),t.dealMode!==e.dealMode&&(i|=4),(t.fixedGeneral||0)!==(e.fixedGeneral||0)&&(i|=8),(t.fixedRegular||0)!==(e.fixedRegular||0)&&(i|=16),t.brand!==e.brand&&t.brand&&(i|=32),t.contact!==e.contact&&t.contact&&(i|=64),(t.note||"")!==(e.note||"")&&(i|=128),t.rate!==e.rate&&(r|=1),Js(t.speed,e.speed)||(r|=2),(t.payPhone||"")!==(e.payPhone||"")&&(r|=4),(t.payBank||"")!==(e.payBank||"")&&(r|=8),(t.houseRate||0)!==(e.houseRate||0)&&(r|=16),(t.commRate||0)!==(e.commRate||0)&&(r|=32),Js(t.sqm,e.sqm)||(r|=64),Js(t.dirt,e.dirt)||(r|=128);const a=t.dryPrices||{},l=Object.keys(a);if(l.length&&(s|=1),Js(t.commTiers,e.commTiers)||(s|=2),Js(t.sub,e.sub)||(s|=4),Js(t.promo,e.promo)||(s|=8),n.push(i,r,s),i&1&&n.push(Math.max(0,j_.indexOf(t.currency))),i&2&&n.push(Math.max(0,H_.indexOf(t.payTiming||"any"))),i&4&&n.push(Math.max(0,G_.indexOf(t.dealMode||"both"))),i&8&&nn(n,t.fixedGeneral||0),i&16&&nn(n,t.fixedRegular||0),i&32&&xs(n,ms(t.brand)),i&64&&xs(n,ms(t.contact)),i&128&&xs(n,ms(t.note||"")),r&1&&nn(n,t.rate),r&2&&(nn(n,((u=t.speed)==null?void 0:u.floor)??Wi.floor),nn(n,((h=t.speed)==null?void 0:h.surface)??Wi.surface)),r&4&&xs(n,ms(t.payPhone||"")),r&8&&xs(n,ms(t.payBank||"")),r&16&&nn(n,t.houseRate||0),r&32&&nn(n,t.commRate||0),r&64){const f=t.sqm||{person:0,legal:0,renovation:0};nn(n,f.person),nn(n,f.legal),nn(n,f.renovation)}if(r&128){const f=t.dirt||e.dirt;nn(n,Math.round(f.light*100)),nn(n,Math.round(f.medium*100)),nn(n,Math.round(f.heavy*100))}let c=0;for(const f of t.payments){const g=["sbp","cash"].indexOf(f);g>=0&&(c|=1<<g)}if(n.push(c),s&1){n.push(l.length);for(const f of l){const g=V_.indexOf(f);g<0?(n.push(255),xs(n,ms(f))):n.push(g),nn(n,a[f]||0)}}if(s&2){const f=t.commTiers||[];n.push(f.length);for(const g of f)nn(n,g.max),nn(n,g.price)}if(s&4){const f=t.sub||{on:!1,percent:0};n.push(f.on?1:0),nn(n,f.percent)}if(s&8){const f=t.promo||{on:!1,percent:0,until:""};n.push((f.on?1:0)|(f.firstOnly===!1?2:0)),nn(n,f.percent);const g=/^\d{4}-\d{2}-\d{2}$/.test(f.until||"")?Math.round(Date.parse(`${f.until}T00:00:00Z`)/864e5)-18e3:0;nn(n,g),(f.label||"")!==(((p=Tn.promo)==null?void 0:p.label)||"")&&xs(n,ms(f.label||""))}return Uint8Array.from(n)}function UE(t){var e;try{let n=0;if(t[n++]!==1)return null;const i=t[n++],r=t[n++],s=t[n++];if(i===void 0||r===void 0||s===void 0)return null;const a=JSON.parse(JSON.stringify(Tn));if(i&1&&(a.currency=j_[t[n++]]??a.currency),i&2){const u=H_[t[n++]];u&&(a.payTiming=u)}if(i&4){const u=G_[t[n++]];u&&(a.dealMode=u)}if(i&8){const[u,h]=rn(t,n);n=h,a.fixedGeneral=u}if(i&16){const[u,h]=rn(t,n);n=h,a.fixedRegular=u}if(i&32){const[u,h]=gs(t,n);n=h,a.brand=u}if(i&64){const[u,h]=gs(t,n);n=h,a.contact=u}if(i&128){const[u,h]=gs(t,n);n=h,a.note=u||void 0}if(r&1){const[u,h]=rn(t,n);n=h,a.rate=u}if(r&2){const[u,h]=rn(t,n);n=h;const[p,f]=rn(t,n);n=f,a.speed={floor:u,surface:p}}if(r&4){const[u,h]=gs(t,n);n=h,a.payPhone=u||void 0}if(r&8){const[u,h]=gs(t,n);n=h,a.payBank=u||void 0}if(r&16){const[u,h]=rn(t,n);n=h,a.houseRate=u}if(r&32){const[u,h]=rn(t,n);n=h,a.commRate=u}if(r&64){const[u,h]=rn(t,n);n=h;const[p,f]=rn(t,n);n=f;const[g,y]=rn(t,n);n=y,a.sqm={person:u,legal:p,renovation:g}}if(r&128){const[u,h]=rn(t,n);n=h;const[p,f]=rn(t,n);n=f;const[g,y]=rn(t,n);n=y,a.dirt={light:u/100,medium:p/100,heavy:g/100}}const l=t[n++],c=[];if(l&1&&c.push("sbp"),l&2&&c.push("cash"),a.payments=c,s&1){const u=t[n++],h={};for(let p=0;p<u;p++){const f=t[n++];let g;if(f===255){const[_,d]=gs(t,n);n=d,g=_}else g=V_[f];const[y,T]=rn(t,n);n=T,g&&y>0&&(h[g]=y)}a.dryPrices=Object.keys(h).length?h:void 0}if(s&2){const u=t[n++],h=[];for(let p=0;p<u;p++){const[f,g]=rn(t,n);n=g;const[y,T]=rn(t,n);n=T,h.push({max:f,price:y})}a.commTiers=h}if(s&4){const u=t[n++]===1,[h,p]=rn(t,n);n=p,a.sub={on:u,percent:h}}if(s&8){const u=t[n++],[h,p]=rn(t,n);n=p;const[f,g]=rn(t,n);n=g;let y=(e=a.promo)==null?void 0:e.label;if(n<t.length){const[T,_]=gs(t,n);n=_,y=T||void 0}a.promo={on:!!(u&1),percent:h,until:f?new Date((f+18e3)*864e5).toISOString().slice(0,10):"",label:y,firstOnly:!(u&2)}}return $_(a)}catch{return null}}const kE={v:"v",brand:"b",contact:"c",rate:"r",currency:"cur",dirt:"d",light:"l",medium:"m",heavy:"h",payments:"pm",payTiming:"pt",dealMode:"dm",fixedGeneral:"fg",fixedRegular:"fr",note:"n",speed:"sp",floor:"f",surface:"s",payPhone:"pp",payBank:"pb",houseRate:"hr",commRate:"cr",sqm:"sq",person:"p",legal:"g",renovation:"w",dryPrices:"dp",commTiers:"ct",max:"x",price:"y",sub:"su",on:"o",percent:"pct",promo:"pro",until:"u",label:"lb",firstOnly:"fo"},FE=Object.fromEntries(Object.entries(kE).map(([t,e])=>[e,t]));function rh(t){if(Array.isArray(t))return t.map(rh);if(t&&typeof t=="object"){const e={};for(const[n,i]of Object.entries(t))e[FE[n]||n]=rh(i);return e}return t}function OE(t){let e="";for(const n of t)e+=String.fromCharCode(n);return btoa(e).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"")}function og(t){const e=t.replace(/-/g,"+").replace(/_/g,"/"),n=e+"=".repeat((4-e.length%4)%4),i=atob(n);return Uint8Array.from(i,r=>r.charCodeAt(0))}async function zE(t){const e=new Blob([t]).stream().pipeThrough(new DecompressionStream("deflate-raw"));return new Uint8Array(await new Response(e).arrayBuffer())}async function BE(t){return`b${OE(IE(t))}`}function X_(){try{const t=window.__CF_API__;if(typeof t=="string"&&t)return t.replace(/\/+$/,"");const e=document.querySelector('meta[name="cf-api"]'),n=e==null?void 0:e.getAttribute("content");if(n)return n.replace(/\/+$/,"")}catch{}return""}async function jE(t){const e=X_();if(!e)return null;try{const n=await fetch(`${e}/api/config`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(t),signal:AbortSignal.timeout(6e3)});if(!n.ok)return null;const i=await n.json();return typeof(i==null?void 0:i.code)=="string"&&i.code?i.code:null}catch{return null}}async function HE(t){const e=X_();if(!e||!/^[a-z0-9]{4,12}$/.test(t))return null;try{const n=await fetch(`${e}/api/config/${encodeURIComponent(t)}?t=${Date.now()}`,{cache:"no-store",signal:AbortSignal.timeout(6e3)});return n.ok?Xp(await n.json()):null}catch{return null}}function $_(t){var e,n,i,r,s;return!t||t.v!==1||!Array.isArray(t.payments)||typeof t.rate!="number"||!isFinite(t.rate)||!t.dirt||typeof t.dirt!="object"?null:{v:1,brand:String(t.brand||"CleanFlow"),contact:String(t.contact||""),rate:Math.max(0,t.rate),currency:String(t.currency||"₽"),dirt:{light:Number(t.dirt.light)||1,medium:Number(t.dirt.medium)||1.25,heavy:Number(t.dirt.heavy)||1.6},payments:t.payments.filter(a=>Ta.some(l=>l.id===a)),payTiming:z_.some(a=>a.id===t.payTiming)?t.payTiming:"any",dealMode:B_.some(a=>a.id===t.dealMode)?t.dealMode:"both",fixedGeneral:Math.max(0,Number(t.fixedGeneral)||0),fixedRegular:Math.max(0,Number(t.fixedRegular)||0),note:t.note?String(t.note):void 0,speed:{floor:Math.max(1,Number((e=t.speed)==null?void 0:e.floor)||Wi.floor),surface:Math.max(1,Number((n=t.speed)==null?void 0:n.surface)||Wi.surface)},payPhone:t.payPhone?String(t.payPhone):void 0,payBank:t.payBank?String(t.payBank):void 0,houseRate:Math.max(0,Number(t.houseRate)||0),commRate:Math.max(0,Number(t.commRate)||0),sqm:{person:Math.max(0,Number((i=t.sqm)==null?void 0:i.person)||0),legal:Math.max(0,Number((r=t.sqm)==null?void 0:r.legal)||0),renovation:Math.max(0,Number((s=t.sqm)==null?void 0:s.renovation)||0)},dryPrices:t.dryPrices&&typeof t.dryPrices=="object"?Object.fromEntries(Object.entries(t.dryPrices).map(([a,l])=>[String(a),Math.max(0,Number(l)||0)]).filter(([,a])=>a>0)):void 0,commTiers:Array.isArray(t.commTiers)?t.commTiers.map(a=>({max:Math.max(1,Math.round(Number(a==null?void 0:a.max)||0)),price:Math.max(0,Math.round(Number(a==null?void 0:a.price)||0))})).filter(a=>a.max>=1&&a.price>0).sort((a,l)=>a.max-l.max):void 0,sub:t.sub&&typeof t.sub=="object"?{on:!!t.sub.on,percent:Math.min(90,Math.max(0,Number(t.sub.percent)||0))}:void 0,promo:t.promo&&typeof t.promo=="object"?{on:!!t.promo.on,percent:Math.min(90,Math.max(0,Number(t.promo.percent)||0)),until:/^\d{4}-\d{2}-\d{2}$/.test(String(t.promo.until))?String(t.promo.until):"",label:t.promo.label?String(t.promo.label).slice(0,60):void 0,firstOnly:t.promo.firstOnly!==!1}:void 0}}function Xp(t){try{return $_(t)}catch{return null}}function GE(t){try{const e=t.replace(/-/g,"+").replace(/_/g,"/"),n=e+"=".repeat((4-e.length%4)%4),i=atob(n),r=Uint8Array.from(i,s=>s.charCodeAt(0));return Xp(JSON.parse(new TextDecoder().decode(r)))}catch{return null}}async function VE(t){try{const e=t[0];if(e==="b"){const n=UE(og(t.slice(1)));if(n)return n}if(e==="z"||e==="p"){const n=og(t.slice(1)),i=e==="z"?new TextDecoder().decode(await zE(n)):new TextDecoder().decode(n),r=Xp(rh(JSON.parse(i)));if(r)return r}}catch{}return GE(t)}async function WE(t){return`${`${window.location.origin}${window.location.pathname}`}#s=${await BE(t)}`}function lg(t){return`${`${window.location.origin}${window.location.pathname}`}#k=${t}`}const cg=new Map;async function XE(t){const e=JSON.stringify(t),n=cg.get(e);if(n)return{url:lg(n),short:!0};const i=await jE(t);return i?(cg.set(e,i),{url:lg(i),short:!0}):{url:await WE(t),short:!1}}const $E={sbp:al,cash:Rs};function qE(t){if(!t)return"";const e=new Date(t+"T00:00:00");return Number.isNaN(e.getTime())?t:e.toLocaleDateString("ru-RU",{day:"numeric",month:"long"})}function YE({id:t,price:e,currency:n,minutes:i,brand:r,contact:s,payments:a,payWhen:l="any",payPhone:c,payBank:u,address:h,date:p,slot:f,onClose:g,onChosen:y,onProofSent:T}){var X;const _=l==="meet",d=l==="now",m=_?a.filter(Z=>Z!=="sbp"):a,S=a.includes("cash")?["cash","sbp"]:["sbp"],[M,R]=oe.useState(m[0]??null),[A,x]=oe.useState("choose"),[w,L]=oe.useState(!1),[P,U]=oe.useState(void 0),[j,Q]=oe.useState(""),I=c||s;oe.useEffect(()=>{const Z=ue=>{ue.key==="Escape"&&A!=="sent"&&g()};return window.addEventListener("keydown",Z),document.body.style.overflow="hidden",()=>{window.removeEventListener("keydown",Z),document.body.style.overflow=""}},[g,A]);function K(Z){if(!Z)return;const ue=new FileReader;ue.onload=()=>U(typeof ue.result=="string"?ue.result:void 0),ue.readAsDataURL(Z)}function q(){if(!(!M||A!=="choose")){if(M==="cash"){y==null||y("cash"),x("done");return}U(void 0),Q(""),x("sbp-transfer")}}function W(){!P||!M||(T==null||T(M,P,j.trim()||void 0),x("sent"))}function V(){var ue;const Z=I.replace(/[^\d+]/g,"");(ue=navigator.clipboard)==null||ue.writeText(Z).catch(()=>{}),L(!0),setTimeout(()=>L(!1),1800)}const F=`${n}${e.toLocaleString("ru-RU")}`;return o.jsx("div",{className:"checkout-backdrop",role:"dialog","aria-modal":"true","aria-label":"Оплата",children:o.jsxs("div",{className:"checkout",children:[o.jsx("button",{className:"checkout-x",onClick:g,"aria-label":"Закрыть",disabled:A==="sent",children:o.jsx(bi,{size:18})}),A==="done"?o.jsxs("div",{className:"checkout-done",children:[o.jsx("span",{className:"done-mark",children:o.jsx(Kt,{size:30,strokeWidth:3})}),o.jsxs("h3",{children:["Заказ ",t," принят"]}),o.jsxs("p",{className:"hint",children:["Наличные ",F," — передайте клинеру после уборки"]}),o.jsxs("p",{className:"checkout-contact",children:[r," свяжется с вами: ",o.jsx("b",{children:s})]}),o.jsx("button",{className:"btn btn-primary",onClick:g,children:"Готово"})]}):A==="sent"?o.jsxs("div",{className:"checkout-done","data-testid":"checkout-sent",children:[o.jsx("span",{className:"done-mark sent",children:o.jsx(mu,{size:26,strokeWidth:2.5})}),o.jsx("h3",{children:"Скриншот отправлен продавцу"}),o.jsxs("p",{className:"hint",children:[(X=rg(M))==null?void 0:X.name," · ",F,". Как только продавец проверит перевод, статус заказа изменится на «Оплачен»."]}),P&&o.jsx("img",{src:P,alt:"Отправленный скриншот",className:"proof-image small"}),o.jsxs("p",{className:"checkout-contact",children:[r," свяжется с вами: ",o.jsx("b",{children:s})]}),o.jsx("button",{className:"btn btn-primary",onClick:g,children:"Понятно"})]}):A==="sbp-transfer"||A==="sbp-proof"?o.jsxs("div",{className:"checkout-sbp","data-testid":"checkout-sbp",children:[o.jsxs("div",{className:"sbp-head",children:[o.jsxs("span",{className:"sbp-badge",children:[o.jsx(al,{size:13})," Переведите ",F]}),o.jsx("h3",{children:_?"Оплата при встрече по СБП":"Оплата по СБП"}),o.jsx("p",{className:"hint",children:"Переведите деньги на номер и приложите скриншот перевода — продавец подтвердит оплату."})]}),o.jsxs("div",{className:"sbp-phone",children:[o.jsxs("div",{children:[o.jsx("small",{children:"Перевод по номеру"}),o.jsx("b",{"data-testid":"sbp-phone",children:I})]}),o.jsx("button",{className:"btn btn-ghost btn-sm",onClick:V,children:w?o.jsxs(o.Fragment,{children:[o.jsx(Kt,{size:14})," Скопировано"]}):o.jsxs(o.Fragment,{children:[o.jsx(Zf,{size:14})," Копировать"]})})]}),o.jsxs("div",{className:"sbp-sum",children:["Банк получателя ",o.jsx("b",{children:u||"любой банк"})," · сумма ",o.jsx("b",{children:F})]}),o.jsxs("div",{className:"sbp-proof","data-testid":"sbp-proof",children:[o.jsxs("span",{className:"label",children:[o.jsx(N_,{size:13})," Скриншот перевода"]}),o.jsx("label",{className:"ff",children:o.jsx("input",{type:"file",accept:"image/*",onChange:Z=>{var ue;return K((ue=Z.target.files)==null?void 0:ue[0])},"data-testid":"sbp-proof-file"})}),P&&o.jsx("img",{src:P,alt:"Предпросмотр скриншота",className:"proof-image small"}),o.jsx("input",{className:"sbp-proof-note",value:j,onChange:Z=>Q(Z.target.value),placeholder:"Комментарий (необязательно): перевёл 600 ₽ в 14:05","data-testid":"sbp-proof-note"}),o.jsxs("button",{className:"btn btn-primary",disabled:!P,onClick:W,"data-testid":"sbp-proof-send",children:[o.jsx(mu,{size:16})," Отправить подтверждение продавцу"]}),o.jsxs("p",{className:"checkout-demo",children:[o.jsx(dr,{size:12})," Пока продавец не подтвердит скриншот, заказ не считается оплаченным."]})]}),o.jsxs("div",{className:"sbp-track","data-testid":"sbp-track",children:[o.jsxs("span",{className:"sbp-track-item done",children:[o.jsx(Kt,{size:12})," Реквизиты получены"]}),o.jsx("span",{className:"sbp-track-line"}),o.jsxs("span",{className:`sbp-track-item ${P?"active":""}`,children:[P?o.jsx(rE,{size:12,className:"spin"}):o.jsx(gr,{size:12})," Скриншот перевода"]}),o.jsx("span",{className:"sbp-track-line"}),o.jsxs("span",{className:"sbp-track-item",children:[o.jsx(eh,{size:12})," Подтверждение продавца"]})]})]}):o.jsxs(o.Fragment,{children:[o.jsxs("div",{className:"checkout-head",children:[o.jsx("span",{className:"checkout-badge",children:_?o.jsxs(o.Fragment,{children:[o.jsx(Rs,{size:13})," Оплата после уборки"]}):o.jsxs(o.Fragment,{children:[o.jsx(eh,{size:13})," Безопасная оплата"]})}),o.jsx("h3",{children:_?"Оплата при встрече":"Оплата уборки"}),o.jsxs("div",{className:"checkout-sum",children:[F,o.jsxs("span",{children:["≈ ",Math.round(i)," мин работы"]})]}),(h||p||f)&&o.jsxs("ul",{className:"checkout-when",children:[h&&o.jsxs("li",{children:[o.jsx(Gu,{size:13})," ",h]}),p&&o.jsxs("li",{children:[o.jsx(Gp,{size:13})," ",qE(p)]}),f&&o.jsxs("li",{children:[o.jsx(gr,{size:13})," ",f]})]})]}),o.jsxs("div",{className:"checkout-body",children:[o.jsx("span",{className:"label",children:_?"Чем удобнее рассчитаться после уборки?":"Выберите способ оплаты"}),_&&o.jsxs("p",{className:"checkout-timing",children:[o.jsx(Ga,{size:13})," ",r," просит оплату при встрече — деньги передаёте после уборки."]}),d&&o.jsxs("p",{className:"checkout-timing",children:[o.jsx(Ga,{size:13})," ",r," просит предоплату по СБП до начала уборки."]}),(_?S:m).length===0?o.jsxs("p",{className:"checkout-empty",children:["Продавец не указал способы оплаты. Свяжитесь с ним: ",o.jsx("b",{children:s})]}):o.jsx("div",{className:"pay-list",role:"radiogroup","aria-label":"Способ оплаты",children:(_?S:m).map(Z=>{const ue=rg(Z);if(!ue)return null;const C=$E[Z]??al,O=M===Z;return o.jsxs("button",{className:`pay-item ${O?"on":""}`,onClick:()=>R(Z),role:"radio","aria-checked":O,"data-testid":`pay-${Z}`,children:[o.jsx("span",{className:"pay-ico",children:o.jsx(C,{size:19,strokeWidth:1.8})}),o.jsxs("span",{className:"pay-text",children:[o.jsx("b",{children:ue.name}),o.jsx("small",{children:_&&Z==="sbp"?"перевод по номеру после уборки":_&&Z==="cash"?"передать наличными клинеру":ue.note})]}),o.jsx("span",{className:`pay-radio ${O?"on":""}`,children:O&&o.jsx(Kt,{size:12,strokeWidth:3})})]},Z)})})]}),o.jsxs("div",{className:"checkout-foot",children:[o.jsx("button",{className:"btn btn-primary checkout-pay",disabled:!M||A!=="choose",onClick:q,"data-testid":"pay-confirm",children:M==="cash"?o.jsxs(o.Fragment,{children:["Оставил(а) наличные на ",F]}):o.jsxs(o.Fragment,{children:["Перевести ",F," по СБП"]})}),o.jsxs("p",{className:"checkout-demo",children:[o.jsx(dr,{size:12})," Демо-режим: реальные платежи подключаются на сервере."]})]})]})]})})}function KE({playKey:t,children:e}){const[n,i]=oe.useState(!1),r=oe.useRef(!0);oe.useEffect(()=>{if(r.current){r.current=!1;return}i(!0);const a=setTimeout(()=>i(!1),700);return()=>clearTimeout(a)},[t]);const s=oe.useMemo(()=>{const a=[];for(let l=0;l<18;l++)a.push({left:Math.random()*100,size:14+Math.random()*52,delay:Math.random()*.1,dur:.38+Math.random()*.22,drift:-30+Math.random()*60});return a},[t]);return o.jsxs("div",{className:"bubble-wrap",children:[o.jsx("div",{className:"bubble-stage",children:e},t),n&&o.jsxs("div",{className:"bubble-overlay","aria-hidden":"true",children:[o.jsx("div",{className:"bubble-wave"}),s.map((a,l)=>o.jsx("span",{className:"bubble",style:{left:`${a.left}%`,width:a.size,height:a.size,animationDelay:`${a.delay}s`,animationDuration:`${a.dur}s`,"--drift":`${a.drift}px`}},l))]})]})}/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const $p="187",ZE=0,ug=1,JE=2,Uc=1,q_=2,To=3,Fs=0,Dn=1,fr=2,La=0,Fo=1,dg=2,fg=3,hg=4,QE=5,fa=100,e2=101,t2=102,n2=103,i2=104,r2=200,s2=201,a2=202,o2=203,Y_=204,K_=205,l2=206,c2=207,u2=208,d2=209,f2=210,h2=211,p2=212,m2=213,g2=214,sh=0,ah=1,oh=2,ol=3,lh=4,ch=5,uh=6,dh=7,Z_=0,x2=1,v2=2,_r=0,J_=1,Q_=2,e1=3,qp=4,t1=5,n1=6,i1=7,r1=300,Wa=301,ll=302,Md=303,Ed=304,fh=1e3,xr=1001,hh=1002,mn=1003,_2=1004,Ql=1005,Vn=1006,wd=1007,Gr=1008,ri=1009,s1=1010,a1=1011,cl=1012,Yp=1013,Ji=1014,Xi=1015,Qi=1016,Kp=1017,Zp=1018,Xa=1020,o1=35902,l1=35899,c1=1021,u1=1022,$i=1023,ns=1026,Vr=1027,d1=1028,Jp=1029,Os=1030,Qp=1031,em=1033,kc=33776,Fc=33777,Oc=33778,zc=33779,ph=35840,mh=35841,gh=35842,xh=35843,vh=36196,_h=37492,yh=37496,Sh=37488,Mh=37489,gu=37490,Eh=37491,wh=37808,Th=37809,bh=37810,Ah=37811,Rh=37812,Ch=37813,Nh=37814,Ph=37815,Lh=37816,Dh=37817,Ih=37818,Uh=37819,kh=37820,Fh=37821,Oh=36492,zh=36494,Bh=36495,jh=36283,Hh=36284,xu=36285,Gh=36286,y2=3200,Vh=0,S2=1,Br="",di="srgb",vu="srgb-linear",_u="linear",_t="srgb",Td=7680,M2=519,E2=512,w2=513,T2=514,f1=515,b2=516,A2=517,h1=518,p1=519,R2=35044,pg="300 es",Ci=2e3,ul=2001;function C2(t){for(let e=t.length-1;e>=0;--e)if(t[e]>=65535)return!0;return!1}function yu(t){return document.createElementNS("http://www.w3.org/1999/xhtml",t)}function N2(){const t=yu("canvas");return t.style.display="block",t}const mg={};function gg(...t){const e="THREE."+t.shift();console.log(e,...t)}function m1(t){const e=t[0];if(typeof e=="string"&&e.startsWith("TSL:")){const n=t[1];n&&n.isStackTrace?t[0]+=" "+n.getLocation():t[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return t}function Ge(...t){t=m1(t);const e="THREE."+t.shift();{const n=t[0];n&&n.isStackTrace?console.warn(n.getError(e)):console.warn(e,...t)}}function mt(...t){t=m1(t);const e="THREE."+t.shift();{const n=t[0];n&&n.isStackTrace?console.error(n.getError(e)):console.error(e,...t)}}function Da(...t){const e=t.join(" ");e in mg||(mg[e]=!0,Ge(...t))}function P2(t,e,n){return new Promise(function(i,r){function s(){switch(t.clientWaitSync(e,t.SYNC_FLUSH_COMMANDS_BIT,0)){case t.WAIT_FAILED:r();break;case t.TIMEOUT_EXPIRED:setTimeout(s,n);break;default:i()}}setTimeout(s,n)})}const L2={[sh]:sh,[oh]:uh,[lh]:lh,[ol]:ch,[ah]:ah,[uh]:oh,[dh]:dh,[ch]:ol};class Vs{addEventListener(e,n){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(n)===-1&&i[e].push(n)}hasEventListener(e,n){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(n)!==-1}removeEventListener(e,n){const i=this._listeners;if(i===void 0)return;const r=i[e];if(r!==void 0){const s=r.indexOf(n);s!==-1&&r.splice(s,1)}}dispatchEvent(e){const n=this._listeners;if(n===void 0)return;const i=n[e.type];if(i!==void 0){e.target=this;const r=i.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}}const En=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let xg=1234567;const Oo=Math.PI/180,dl=180/Math.PI;function Ja(){const t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(En[t&255]+En[t>>8&255]+En[t>>16&255]+En[t>>24&255]+"-"+En[e&255]+En[e>>8&255]+"-"+En[e>>16&15|64]+En[e>>24&255]+"-"+En[n&63|128]+En[n>>8&255]+"-"+En[n>>16&255]+En[n>>24&255]+En[i&255]+En[i>>8&255]+En[i>>16&255]+En[i>>24&255]).toLowerCase()}function et(t,e,n){return Math.max(e,Math.min(n,t))}function tm(t,e){return(t%e+e)%e}function D2(t,e,n,i,r){return i+(t-e)*(r-i)/(n-e)}function I2(t,e,n){return t!==e?(n-t)/(e-t):0}function zo(t,e,n){return(1-n)*t+n*e}function U2(t,e,n,i){return zo(t,e,1-Math.exp(-n*i))}function k2(t,e=1){return e-Math.abs(tm(t,e*2)-e)}function F2(t,e,n){return t<=e?0:t>=n?1:(t=(t-e)/(n-e),t*t*(3-2*t))}function O2(t,e,n){return t<=e?0:t>=n?1:(t=(t-e)/(n-e),t*t*t*(t*(t*6-15)+10))}function z2(t,e){return t+Math.floor(Math.random()*(e-t+1))}function B2(t,e){return t+Math.random()*(e-t)}function j2(t){return t*(.5-Math.random())}function H2(t){t!==void 0&&(xg=t);let e=xg+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function G2(t){return t*Oo}function V2(t){return t*dl}function W2(t){return t>0&&Number.isInteger(t)&&2**Math.round(Math.log2(t))===t}function X2(t){return Math.pow(2,Math.ceil(Math.log(t)/Math.LN2))}function g1(t){return Math.pow(2,Math.floor(Math.log(t)/Math.LN2))}function $2(t,e,n,i,r){const s=Math.cos,a=Math.sin,l=s(n/2),c=a(n/2),u=s((e+i)/2),h=a((e+i)/2),p=s((e-i)/2),f=a((e-i)/2),g=s((i-e)/2),y=a((i-e)/2);switch(r){case"XYX":t.set(l*h,c*p,c*f,l*u);break;case"YZY":t.set(c*f,l*h,c*p,l*u);break;case"ZXZ":t.set(c*p,c*f,l*h,l*u);break;case"XZX":t.set(l*h,c*y,c*g,l*u);break;case"YXY":t.set(c*g,l*h,c*y,l*u);break;case"ZYZ":t.set(c*y,c*g,l*h,l*u);break;default:Ge("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function nm(t){switch(t.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function x1(t,e){if(e.constructor===Float32Array)return t;const n=nm(e);if(n===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(t/n,-1)}function v1(t,e){if(e.constructor===Float32Array)return t;const n=nm(e);if(n===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(t*n)}const q2={DEG2RAD:Oo,RAD2DEG:dl,generateUUID:Ja,clamp:et,euclideanModulo:tm,mapLinear:D2,inverseLerp:I2,lerp:zo,damp:U2,pingpong:k2,smoothstep:F2,smootherstep:O2,randInt:z2,randFloat:B2,randFloatSpread:j2,seededRandom:H2,degToRad:G2,radToDeg:V2,isPowerOfTwo:W2,ceilPowerOfTwo:X2,floorPowerOfTwo:g1,setQuaternionFromProperEuler:$2,normalize:v1,denormalize:x1},gm=class gm{constructor(e=0,n=0){this.x=e,this.y=n}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,n){return this.x=e,this.y=n,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const n=this.x,i=this.y,r=e.elements;return this.x=r[0]*n+r[3]*i+r[6],this.y=r[1]*n+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,n){return this.x=et(this.x,e.x,n.x),this.y=et(this.y,e.y,n.y),this}clampScalar(e,n){return this.x=et(this.x,e,n),this.y=et(this.y,e,n),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(et(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;const i=this.dot(e)/n;return Math.acos(et(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const n=this.x-e.x,i=this.y-e.y;return n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this}rotateAround(e,n){const i=Math.cos(n),r=Math.sin(n),s=this.x-e.x,a=this.y-e.y;return this.x=s*i-a*r+e.x,this.y=s*r+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};gm.prototype.isVector2=!0;let Je=gm;class Qa{constructor(e=0,n=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=n,this._z=i,this._w=r}static slerpFlat(e,n,i,r,s,a,l){let c=i[r+0],u=i[r+1],h=i[r+2],p=i[r+3],f=s[a+0],g=s[a+1],y=s[a+2],T=s[a+3];if(p!==T||c!==f||u!==g||h!==y){let _=c*f+u*g+h*y+p*T;_<0&&(f=-f,g=-g,y=-y,T=-T,_=-_);let d=1-l;if(_<.9995){const m=Math.acos(_),S=Math.sin(m);d=Math.sin(d*m)/S,l=Math.sin(l*m)/S,c=c*d+f*l,u=u*d+g*l,h=h*d+y*l,p=p*d+T*l}else{c=c*d+f*l,u=u*d+g*l,h=h*d+y*l,p=p*d+T*l;const m=1/Math.sqrt(c*c+u*u+h*h+p*p);c*=m,u*=m,h*=m,p*=m}}e[n]=c,e[n+1]=u,e[n+2]=h,e[n+3]=p}static multiplyQuaternionsFlat(e,n,i,r,s,a){const l=i[r],c=i[r+1],u=i[r+2],h=i[r+3],p=s[a],f=s[a+1],g=s[a+2],y=s[a+3];return e[n]=l*y+h*p+c*g-u*f,e[n+1]=c*y+h*f+u*p-l*g,e[n+2]=u*y+h*g+l*f-c*p,e[n+3]=h*y-l*p-c*f-u*g,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,n,i,r){return this._x=e,this._y=n,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,n=!0){const i=e._x,r=e._y,s=e._z,a=e._order,l=Math.cos,c=Math.sin,u=l(i/2),h=l(r/2),p=l(s/2),f=c(i/2),g=c(r/2),y=c(s/2);switch(a){case"XYZ":this._x=f*h*p+u*g*y,this._y=u*g*p-f*h*y,this._z=u*h*y+f*g*p,this._w=u*h*p-f*g*y;break;case"YXZ":this._x=f*h*p+u*g*y,this._y=u*g*p-f*h*y,this._z=u*h*y-f*g*p,this._w=u*h*p+f*g*y;break;case"ZXY":this._x=f*h*p-u*g*y,this._y=u*g*p+f*h*y,this._z=u*h*y+f*g*p,this._w=u*h*p-f*g*y;break;case"ZYX":this._x=f*h*p-u*g*y,this._y=u*g*p+f*h*y,this._z=u*h*y-f*g*p,this._w=u*h*p+f*g*y;break;case"YZX":this._x=f*h*p+u*g*y,this._y=u*g*p+f*h*y,this._z=u*h*y-f*g*p,this._w=u*h*p-f*g*y;break;case"XZY":this._x=f*h*p-u*g*y,this._y=u*g*p-f*h*y,this._z=u*h*y+f*g*p,this._w=u*h*p+f*g*y;break;default:Ge("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,n){const i=n/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const n=e.elements,i=n[0],r=n[4],s=n[8],a=n[1],l=n[5],c=n[9],u=n[2],h=n[6],p=n[10],f=i+l+p;if(f>0){const g=.5/Math.sqrt(f+1);this._w=.25/g,this._x=(h-c)*g,this._y=(s-u)*g,this._z=(a-r)*g}else if(i>l&&i>p){const g=2*Math.sqrt(1+i-l-p);this._w=(h-c)/g,this._x=.25*g,this._y=(r+a)/g,this._z=(s+u)/g}else if(l>p){const g=2*Math.sqrt(1+l-i-p);this._w=(s-u)/g,this._x=(r+a)/g,this._y=.25*g,this._z=(c+h)/g}else{const g=2*Math.sqrt(1+p-i-l);this._w=(a-r)/g,this._x=(s+u)/g,this._y=(c+h)/g,this._z=.25*g}return this._onChangeCallback(),this}setFromUnitVectors(e,n){let i=e.dot(n)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*n.z-e.z*n.y,this._y=e.z*n.x-e.x*n.z,this._z=e.x*n.y-e.y*n.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(et(this.dot(e),-1,1)))}rotateTowards(e,n){const i=this.angleTo(e);if(i===0)return this;const r=Math.min(1,n/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,n){const i=e._x,r=e._y,s=e._z,a=e._w,l=n._x,c=n._y,u=n._z,h=n._w;return this._x=i*h+a*l+r*u-s*c,this._y=r*h+a*c+s*l-i*u,this._z=s*h+a*u+i*c-r*l,this._w=a*h-i*l-r*c-s*u,this._onChangeCallback(),this}slerp(e,n){let i=e._x,r=e._y,s=e._z,a=e._w,l=this.dot(e);l<0&&(i=-i,r=-r,s=-s,a=-a,l=-l);let c=1-n;if(l<.9995){const u=Math.acos(l),h=Math.sin(u);c=Math.sin(c*u)/h,n=Math.sin(n*u)/h,this._x=this._x*c+i*n,this._y=this._y*c+r*n,this._z=this._z*c+s*n,this._w=this._w*c+a*n,this._onChangeCallback()}else this._x=this._x*c+i*n,this._y=this._y*c+r*n,this._z=this._z*c+s*n,this._w=this._w*c+a*n,this.normalize();return this}slerpQuaternions(e,n,i){return this.copy(e).slerp(n,i)}random(){const e=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(n),s*Math.cos(n))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,n=0){return this._x=e[n],this._y=e[n+1],this._z=e[n+2],this._w=e[n+3],this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._w,e}fromBufferAttribute(e,n){return this._x=e.getX(n),this._y=e.getY(n),this._z=e.getZ(n),this._w=e.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const xm=class xm{constructor(e=0,n=0,i=0){this.x=e,this.y=n,this.z=i}set(e,n,i){return i===void 0&&(i=this.z),this.x=e,this.y=n,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,n){return this.x=e.x*n.x,this.y=e.y*n.y,this.z=e.z*n.z,this}applyEuler(e){return this.applyQuaternion(vg.setFromEuler(e))}applyAxisAngle(e,n){return this.applyQuaternion(vg.setFromAxisAngle(e,n))}applyMatrix3(e){const n=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*n+s[3]*i+s[6]*r,this.y=s[1]*n+s[4]*i+s[7]*r,this.z=s[2]*n+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const n=this.x,i=this.y,r=this.z,s=e.elements,a=1/(s[3]*n+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*n+s[4]*i+s[8]*r+s[12])*a,this.y=(s[1]*n+s[5]*i+s[9]*r+s[13])*a,this.z=(s[2]*n+s[6]*i+s[10]*r+s[14])*a,this}applyQuaternion(e){const n=this.x,i=this.y,r=this.z,s=e.x,a=e.y,l=e.z,c=e.w,u=2*(a*r-l*i),h=2*(l*n-s*r),p=2*(s*i-a*n);return this.x=n+c*u+a*p-l*h,this.y=i+c*h+l*u-s*p,this.z=r+c*p+s*h-a*u,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const n=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*n+s[4]*i+s[8]*r,this.y=s[1]*n+s[5]*i+s[9]*r,this.z=s[2]*n+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,n){return this.x=et(this.x,e.x,n.x),this.y=et(this.y,e.y,n.y),this.z=et(this.z,e.z,n.z),this}clampScalar(e,n){return this.x=et(this.x,e,n),this.y=et(this.y,e,n),this.z=et(this.z,e,n),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(et(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,n){const i=e.x,r=e.y,s=e.z,a=n.x,l=n.y,c=n.z;return this.x=r*c-s*l,this.y=s*a-i*c,this.z=i*l-r*a,this}projectOnVector(e){const n=e.lengthSq();if(n===0)return this.set(0,0,0);const i=e.dot(this)/n;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return bd.copy(this).projectOnVector(e),this.sub(bd)}reflect(e){return this.sub(bd.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;const i=this.dot(e)/n;return Math.acos(et(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const n=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return n*n+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,n,i){const r=Math.sin(n)*e;return this.x=r*Math.sin(i),this.y=Math.cos(n)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,n,i){return this.x=e*Math.sin(n),this.y=i,this.z=e*Math.cos(n),this}setFromMatrixPosition(e){const n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(e){const n=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=n,this.y=i,this.z=r,this}setFromMatrixColumn(e,n){return this.fromArray(e.elements,n*4)}setFromMatrix3Column(e,n){return this.fromArray(e.elements,n*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,n=Math.random()*2-1,i=Math.sqrt(1-n*n);return this.x=i*Math.cos(e),this.y=n,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};xm.prototype.isVector3=!0;let Y=xm;const bd=new Y,vg=new Qa,vm=class vm{constructor(e,n,i,r,s,a,l,c,u){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,n,i,r,s,a,l,c,u)}set(e,n,i,r,s,a,l,c,u){const h=this.elements;return h[0]=e,h[1]=r,h[2]=l,h[3]=n,h[4]=s,h[5]=c,h[6]=i,h[7]=a,h[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],this}extractBasis(e,n,i){return e.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const n=e.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){const i=e.elements,r=n.elements,s=this.elements,a=i[0],l=i[3],c=i[6],u=i[1],h=i[4],p=i[7],f=i[2],g=i[5],y=i[8],T=r[0],_=r[3],d=r[6],m=r[1],S=r[4],M=r[7],R=r[2],A=r[5],x=r[8];return s[0]=a*T+l*m+c*R,s[3]=a*_+l*S+c*A,s[6]=a*d+l*M+c*x,s[1]=u*T+h*m+p*R,s[4]=u*_+h*S+p*A,s[7]=u*d+h*M+p*x,s[2]=f*T+g*m+y*R,s[5]=f*_+g*S+y*A,s[8]=f*d+g*M+y*x,this}multiplyScalar(e){const n=this.elements;return n[0]*=e,n[3]*=e,n[6]*=e,n[1]*=e,n[4]*=e,n[7]*=e,n[2]*=e,n[5]*=e,n[8]*=e,this}determinant(){const e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],a=e[4],l=e[5],c=e[6],u=e[7],h=e[8];return n*a*h-n*l*u-i*s*h+i*l*c+r*s*u-r*a*c}invert(){const e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],a=e[4],l=e[5],c=e[6],u=e[7],h=e[8],p=h*a-l*u,f=l*c-h*s,g=u*s-a*c,y=n*p+i*f+r*g;if(y===0)return this.set(0,0,0,0,0,0,0,0,0);const T=1/y;return e[0]=p*T,e[1]=(r*u-h*i)*T,e[2]=(l*i-r*a)*T,e[3]=f*T,e[4]=(h*n-r*c)*T,e[5]=(r*s-l*n)*T,e[6]=g*T,e[7]=(i*c-u*n)*T,e[8]=(a*n-i*s)*T,this}transpose(){let e;const n=this.elements;return e=n[1],n[1]=n[3],n[3]=e,e=n[2],n[2]=n[6],n[6]=e,e=n[5],n[5]=n[7],n[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const n=this.elements;return e[0]=n[0],e[1]=n[3],e[2]=n[6],e[3]=n[1],e[4]=n[4],e[5]=n[7],e[6]=n[2],e[7]=n[5],e[8]=n[8],this}setUvTransform(e,n,i,r,s,a,l){const c=Math.cos(s),u=Math.sin(s);return this.set(i*c,i*u,-i*(c*a+u*l)+a+e,-r*u,r*c,-r*(-u*a+c*l)+l+n,0,0,1),this}scale(e,n){return Da("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ad.makeScale(e,n)),this}rotate(e){return Da("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ad.makeRotation(-e)),this}translate(e,n){return Da("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ad.makeTranslation(e,n)),this}makeTranslation(e,n){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,n,0,0,1),this}makeRotation(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,i,n,0,0,0,1),this}makeScale(e,n){return this.set(e,0,0,0,n,0,0,0,1),this}equals(e){const n=this.elements,i=e.elements;for(let r=0;r<9;r++)if(n[r]!==i[r])return!1;return!0}fromArray(e,n=0){for(let i=0;i<9;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){const i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};vm.prototype.isMatrix3=!0;let $e=vm;const Ad=new $e,_g=new $e().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),yg=new $e().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Y2(){const t={enabled:!0,workingColorSpace:vu,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===_t&&(r.r=yr(r.r),r.g=yr(r.g),r.b=yr(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===_t&&(r.r=Ia(r.r),r.g=Ia(r.g),r.b=Ia(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Br?_u:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[a].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],i=[.3127,.329];return t.define({[vu]:{primaries:e,whitePoint:i,transfer:_u,toXYZ:_g,fromXYZ:yg,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:di},outputColorSpaceConfig:{drawingBufferColorSpace:di}},[di]:{primaries:e,whitePoint:i,transfer:_t,toXYZ:_g,fromXYZ:yg,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:di}}}),t}const st=Y2();function yr(t){return t<.04045?t*.0773993808:Math.pow(t*.9478672986+.0521327014,2.4)}function Ia(t){return t<.0031308?t*12.92:1.055*Math.pow(t,.41666)-.055}let Qs;class K2{static getDataURL(e,n="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Qs===void 0&&(Qs=yu("canvas")),Qs.width=e.width,Qs.height=e.height;const r=Qs.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=Qs}return i.toDataURL(n)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const n=yu("canvas");n.width=e.width,n.height=e.height;const i=n.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=yr(s[a]/255)*255;return i.putImageData(r,0,0),n}else if(e.data){const n=e.data.slice(0);for(let i=0;i<n.length;i++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[i]=Math.floor(yr(n[i]/255)*255):n[i]=yr(n[i]);return{data:n,width:e.width,height:e.height}}else return Ge("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Z2=0;class im{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Z2++}),this.uuid=Ja(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const n=this.data;return typeof HTMLVideoElement<"u"&&n instanceof HTMLVideoElement?e.set(n.videoWidth,n.videoHeight,0):typeof VideoFrame<"u"&&n instanceof VideoFrame?e.set(n.displayWidth,n.displayHeight,0):n!==null?e.set(n.width||0,n.height||0,n.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const n=e===void 0||typeof e=="string";if(!n&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,l=r.length;a<l;a++)r[a].isDataTexture?s.push(Rd(r[a].image)):s.push(Rd(r[a]))}else s=Rd(r);i.url=s}return n||(e.images[this.uuid]=i),i}}function Rd(t){return typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap?K2.getDataURL(t):t.data?{data:Array.from(t.data),width:t.width,height:t.height,type:t.data.constructor.name}:(Ge("Texture: Unable to serialize Texture."),{})}let J2=0;const Cd=new Y;class In extends Vs{constructor(e=In.DEFAULT_IMAGE,n=In.DEFAULT_MAPPING,i=xr,r=xr,s=Vn,a=Gr,l=$i,c=ri,u=In.DEFAULT_ANISOTROPY,h=Br){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:J2++}),this.uuid=Ja(),this.name="",this.source=new im(e),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=u,this.format=l,this.internalFormat=null,this.type=c,this.offset=new Je(0,0),this.repeat=new Je(1,1),this.center=new Je(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new $e,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Cd).x}get height(){return this.source.getSize(Cd).y}get depth(){return this.source.getSize(Cd).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const n in e){const i=e[n];if(i===void 0){Ge(`Texture.setValues(): parameter '${n}' has value of undefined.`);continue}const r=this[n];if(r===void 0){Ge(`Texture.setValues(): property '${n}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[n]=i}}toJSON(e){const n=e===void 0||typeof e=="string";if(!n&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),n||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==r1)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case fh:e.x=e.x-Math.floor(e.x);break;case xr:e.x=e.x<0?0:1;break;case hh:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case fh:e.y=e.y-Math.floor(e.y);break;case xr:e.y=e.y<0?0:1;break;case hh:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}In.DEFAULT_IMAGE=null;In.DEFAULT_MAPPING=r1;In.DEFAULT_ANISOTROPY=1;const _m=class _m{constructor(e=0,n=0,i=0,r=1){this.x=e,this.y=n,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,n,i,r){return this.x=e,this.y=n,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this.w=e.w+n.w,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this.w+=e.w*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this.w=e.w-n.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const n=this.x,i=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*n+a[4]*i+a[8]*r+a[12]*s,this.y=a[1]*n+a[5]*i+a[9]*r+a[13]*s,this.z=a[2]*n+a[6]*i+a[10]*r+a[14]*s,this.w=a[3]*n+a[7]*i+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const n=Math.sqrt(1-e.w*e.w);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let n,i,r,s;const c=e.elements,u=c[0],h=c[4],p=c[8],f=c[1],g=c[5],y=c[9],T=c[2],_=c[6],d=c[10];if(Math.abs(h-f)<.01&&Math.abs(p-T)<.01&&Math.abs(y-_)<.01){if(Math.abs(h+f)<.1&&Math.abs(p+T)<.1&&Math.abs(y+_)<.1&&Math.abs(u+g+d-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;const S=(u+1)/2,M=(g+1)/2,R=(d+1)/2,A=(h+f)/4,x=(p+T)/4,w=(y+_)/4;return S>M&&S>R?S<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(S),r=A/i,s=x/i):M>R?M<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(M),i=A/r,s=w/r):R<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(R),i=x/s,r=w/s),this.set(i,r,s,n),this}let m=Math.sqrt((_-y)*(_-y)+(p-T)*(p-T)+(f-h)*(f-h));return Math.abs(m)<.001&&(m=1),this.x=(_-y)/m,this.y=(p-T)/m,this.z=(f-h)/m,this.w=Math.acos((u+g+d-1)/2),this}setFromMatrixPosition(e){const n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this.w=n[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,n){return this.x=et(this.x,e.x,n.x),this.y=et(this.y,e.y,n.y),this.z=et(this.z,e.z,n.z),this.w=et(this.w,e.w,n.w),this}clampScalar(e,n){return this.x=et(this.x,e,n),this.y=et(this.y,e,n),this.z=et(this.z,e,n),this.w=et(this.w,e,n),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(et(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this.w+=(e.w-this.w)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this.w=e.w+(n.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this.w=e[n+3],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e[n+3]=this.w,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this.w=e.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};_m.prototype.isVector4=!0;let Ut=_m;class Q2 extends Vs{constructor(e=1,n=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Vn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=n,this.depth=i.depth,this.scissor=new Ut(0,0,e,n),this.scissorTest=!1,this.viewport=new Ut(0,0,e,n),this.textures=[];const r=i.count;for(let s=0;s<r;s++)this.textures[s]=new In({width:e,height:n,depth:i.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){const n={minFilter:Vn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(n.mapping=e.mapping),e.wrapS!==void 0&&(n.wrapS=e.wrapS),e.wrapT!==void 0&&(n.wrapT=e.wrapT),e.wrapR!==void 0&&(n.wrapR=e.wrapR),e.magFilter!==void 0&&(n.magFilter=e.magFilter),e.minFilter!==void 0&&(n.minFilter=e.minFilter),e.format!==void 0&&(n.format=e.format),e.type!==void 0&&(n.type=e.type),e.anisotropy!==void 0&&(n.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(n.colorSpace=e.colorSpace),e.flipY!==void 0&&(n.flipY=e.flipY),e.generateMipmaps!==void 0&&(n.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(n.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(n.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(n)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,n,i=1){if(this.width!==e||this.height!==n||this.depth!==i){this.width=e,this.height=n,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=n,this.textures[r].image.depth=i,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,n),this.scissor.set(0,0,e,n)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,i=e.textures.length;n<i;n++){this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;const r=Object.assign({},e.textures[n].image);this.textures[n].source=new im(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const n=e.depthTexture.clone();n.renderTarget=null,this.depthTexture=n}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Zi extends Q2{constructor(e=1,n=1,i={}){super(e,n,i),this.isWebGLRenderTarget=!0}}class _1 extends In{constructor(e=null,n=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:n,height:i,depth:r},this.magFilter=mn,this.minFilter=mn,this.wrapR=xr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class ew extends In{constructor(e=null,n=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:n,height:i,depth:r},this.magFilter=mn,this.minFilter=mn,this.wrapR=xr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const bu=class bu{constructor(e,n,i,r,s,a,l,c,u,h,p,f,g,y,T,_){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,n,i,r,s,a,l,c,u,h,p,f,g,y,T,_)}set(e,n,i,r,s,a,l,c,u,h,p,f,g,y,T,_){const d=this.elements;return d[0]=e,d[4]=n,d[8]=i,d[12]=r,d[1]=s,d[5]=a,d[9]=l,d[13]=c,d[2]=u,d[6]=h,d[10]=p,d[14]=f,d[3]=g,d[7]=y,d[11]=T,d[15]=_,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new bu().fromArray(this.elements)}copy(e){const n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],n[9]=i[9],n[10]=i[10],n[11]=i[11],n[12]=i[12],n[13]=i[13],n[14]=i[14],n[15]=i[15],this}copyPosition(e){const n=this.elements,i=e.elements;return n[12]=i[12],n[13]=i[13],n[14]=i[14],this}setFromMatrix3(e){const n=e.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(e,n,i){return this.determinantAffine()===0?(e.set(1,0,0),n.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,n,i){return this.set(e.x,n.x,i.x,0,e.y,n.y,i.y,0,e.z,n.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const n=this.elements,i=e.elements,r=1/ea.setFromMatrixColumn(e,0).length(),s=1/ea.setFromMatrixColumn(e,1).length(),a=1/ea.setFromMatrixColumn(e,2).length();return n[0]=i[0]*r,n[1]=i[1]*r,n[2]=i[2]*r,n[3]=0,n[4]=i[4]*s,n[5]=i[5]*s,n[6]=i[6]*s,n[7]=0,n[8]=i[8]*a,n[9]=i[9]*a,n[10]=i[10]*a,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(e){const n=this.elements,i=e.x,r=e.y,s=e.z,a=Math.cos(i),l=Math.sin(i),c=Math.cos(r),u=Math.sin(r),h=Math.cos(s),p=Math.sin(s);if(e.order==="XYZ"){const f=a*h,g=a*p,y=l*h,T=l*p;n[0]=c*h,n[4]=-c*p,n[8]=u,n[1]=g+y*u,n[5]=f-T*u,n[9]=-l*c,n[2]=T-f*u,n[6]=y+g*u,n[10]=a*c}else if(e.order==="YXZ"){const f=c*h,g=c*p,y=u*h,T=u*p;n[0]=f+T*l,n[4]=y*l-g,n[8]=a*u,n[1]=a*p,n[5]=a*h,n[9]=-l,n[2]=g*l-y,n[6]=T+f*l,n[10]=a*c}else if(e.order==="ZXY"){const f=c*h,g=c*p,y=u*h,T=u*p;n[0]=f-T*l,n[4]=-a*p,n[8]=y+g*l,n[1]=g+y*l,n[5]=a*h,n[9]=T-f*l,n[2]=-a*u,n[6]=l,n[10]=a*c}else if(e.order==="ZYX"){const f=a*h,g=a*p,y=l*h,T=l*p;n[0]=c*h,n[4]=y*u-g,n[8]=f*u+T,n[1]=c*p,n[5]=T*u+f,n[9]=g*u-y,n[2]=-u,n[6]=l*c,n[10]=a*c}else if(e.order==="YZX"){const f=a*c,g=a*u,y=l*c,T=l*u;n[0]=c*h,n[4]=T-f*p,n[8]=y*p+g,n[1]=p,n[5]=a*h,n[9]=-l*h,n[2]=-u*h,n[6]=g*p+y,n[10]=f-T*p}else if(e.order==="XZY"){const f=a*c,g=a*u,y=l*c,T=l*u;n[0]=c*h,n[4]=-p,n[8]=u*h,n[1]=f*p+T,n[5]=a*h,n[9]=g*p-y,n[2]=y*p-g,n[6]=l*h,n[10]=T*p+f}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(e){return this.compose(tw,e,nw)}lookAt(e,n,i){const r=this.elements;return Qn.subVectors(e,n),Qn.lengthSq()===0&&(Qn.z=1),Qn.normalize(),Nr.crossVectors(i,Qn),Nr.lengthSq()===0&&(Math.abs(i.z)===1?Qn.x+=1e-4:Qn.z+=1e-4,Qn.normalize(),Nr.crossVectors(i,Qn)),Nr.normalize(),ec.crossVectors(Qn,Nr),r[0]=Nr.x,r[4]=ec.x,r[8]=Qn.x,r[1]=Nr.y,r[5]=ec.y,r[9]=Qn.y,r[2]=Nr.z,r[6]=ec.z,r[10]=Qn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){const i=e.elements,r=n.elements,s=this.elements,a=i[0],l=i[4],c=i[8],u=i[12],h=i[1],p=i[5],f=i[9],g=i[13],y=i[2],T=i[6],_=i[10],d=i[14],m=i[3],S=i[7],M=i[11],R=i[15],A=r[0],x=r[4],w=r[8],L=r[12],P=r[1],U=r[5],j=r[9],Q=r[13],I=r[2],K=r[6],q=r[10],W=r[14],V=r[3],F=r[7],X=r[11],Z=r[15];return s[0]=a*A+l*P+c*I+u*V,s[4]=a*x+l*U+c*K+u*F,s[8]=a*w+l*j+c*q+u*X,s[12]=a*L+l*Q+c*W+u*Z,s[1]=h*A+p*P+f*I+g*V,s[5]=h*x+p*U+f*K+g*F,s[9]=h*w+p*j+f*q+g*X,s[13]=h*L+p*Q+f*W+g*Z,s[2]=y*A+T*P+_*I+d*V,s[6]=y*x+T*U+_*K+d*F,s[10]=y*w+T*j+_*q+d*X,s[14]=y*L+T*Q+_*W+d*Z,s[3]=m*A+S*P+M*I+R*V,s[7]=m*x+S*U+M*K+R*F,s[11]=m*w+S*j+M*q+R*X,s[15]=m*L+S*Q+M*W+R*Z,this}multiplyScalar(e){const n=this.elements;return n[0]*=e,n[4]*=e,n[8]*=e,n[12]*=e,n[1]*=e,n[5]*=e,n[9]*=e,n[13]*=e,n[2]*=e,n[6]*=e,n[10]*=e,n[14]*=e,n[3]*=e,n[7]*=e,n[11]*=e,n[15]*=e,this}determinant(){const e=this.elements,n=e[0],i=e[4],r=e[8],s=e[12],a=e[1],l=e[5],c=e[9],u=e[13],h=e[2],p=e[6],f=e[10],g=e[14],y=e[3],T=e[7],_=e[11],d=e[15],m=c*g-u*f,S=l*g-u*p,M=l*f-c*p,R=a*g-u*h,A=a*f-c*h,x=a*p-l*h;return n*(T*m-_*S+d*M)-i*(y*m-_*R+d*A)+r*(y*S-T*R+d*x)-s*(y*M-T*A+_*x)}determinantAffine(){const e=this.elements,n=e[0],i=e[4],r=e[8],s=e[1],a=e[5],l=e[9],c=e[2],u=e[6],h=e[10];return n*(a*h-l*u)-i*(s*h-l*c)+r*(s*u-a*c)}transpose(){const e=this.elements;let n;return n=e[1],e[1]=e[4],e[4]=n,n=e[2],e[2]=e[8],e[8]=n,n=e[6],e[6]=e[9],e[9]=n,n=e[3],e[3]=e[12],e[12]=n,n=e[7],e[7]=e[13],e[13]=n,n=e[11],e[11]=e[14],e[14]=n,this}setPosition(e,n,i){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=n,r[14]=i),this}invert(){const e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],a=e[4],l=e[5],c=e[6],u=e[7],h=e[8],p=e[9],f=e[10],g=e[11],y=e[12],T=e[13],_=e[14],d=e[15],m=n*l-i*a,S=n*c-r*a,M=n*u-s*a,R=i*c-r*l,A=i*u-s*l,x=r*u-s*c,w=h*T-p*y,L=h*_-f*y,P=h*d-g*y,U=p*_-f*T,j=p*d-g*T,Q=f*d-g*_,I=m*Q-S*j+M*U+R*P-A*L+x*w;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const K=1/I;return e[0]=(l*Q-c*j+u*U)*K,e[1]=(r*j-i*Q-s*U)*K,e[2]=(T*x-_*A+d*R)*K,e[3]=(f*A-p*x-g*R)*K,e[4]=(c*P-a*Q-u*L)*K,e[5]=(n*Q-r*P+s*L)*K,e[6]=(_*M-y*x-d*S)*K,e[7]=(h*x-f*M+g*S)*K,e[8]=(a*j-l*P+u*w)*K,e[9]=(i*P-n*j-s*w)*K,e[10]=(y*A-T*M+d*m)*K,e[11]=(p*M-h*A-g*m)*K,e[12]=(l*L-a*U-c*w)*K,e[13]=(n*U-i*L+r*w)*K,e[14]=(T*S-y*R-_*m)*K,e[15]=(h*R-p*S+f*m)*K,this}scale(e){const n=this.elements,i=e.x,r=e.y,s=e.z;return n[0]*=i,n[4]*=r,n[8]*=s,n[1]*=i,n[5]*=r,n[9]*=s,n[2]*=i,n[6]*=r,n[10]*=s,n[3]*=i,n[7]*=r,n[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,n=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(n,i,r))}makeTranslation(e,n,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,n,0,0,1,i,0,0,0,1),this}makeRotationX(e){const n=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,n,-i,0,0,i,n,0,0,0,0,1),this}makeRotationY(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,0,i,0,0,1,0,0,-i,0,n,0,0,0,0,1),this}makeRotationZ(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,0,i,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,n){const i=Math.cos(n),r=Math.sin(n),s=1-i,a=e.x,l=e.y,c=e.z,u=s*a,h=s*l;return this.set(u*a+i,u*l-r*c,u*c+r*l,0,u*l+r*c,h*l+i,h*c-r*a,0,u*c-r*l,h*c+r*a,s*c*c+i,0,0,0,0,1),this}makeScale(e,n,i){return this.set(e,0,0,0,0,n,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,n,i,r,s,a){return this.set(1,i,s,0,e,1,a,0,n,r,1,0,0,0,0,1),this}compose(e,n,i){const r=this.elements,s=n._x,a=n._y,l=n._z,c=n._w,u=s+s,h=a+a,p=l+l,f=s*u,g=s*h,y=s*p,T=a*h,_=a*p,d=l*p,m=c*u,S=c*h,M=c*p,R=i.x,A=i.y,x=i.z;return r[0]=(1-(T+d))*R,r[1]=(g+M)*R,r[2]=(y-S)*R,r[3]=0,r[4]=(g-M)*A,r[5]=(1-(f+d))*A,r[6]=(_+m)*A,r[7]=0,r[8]=(y+S)*x,r[9]=(_-m)*x,r[10]=(1-(f+T))*x,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,n,i){const r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];const s=this.determinantAffine();if(s===0)return i.set(1,1,1),n.identity(),this;let a=ea.set(r[0],r[1],r[2]).length();const l=ea.set(r[4],r[5],r[6]).length(),c=ea.set(r[8],r[9],r[10]).length();s<0&&(a=-a),Si.copy(this);const u=1/a,h=1/l,p=1/c;return Si.elements[0]*=u,Si.elements[1]*=u,Si.elements[2]*=u,Si.elements[4]*=h,Si.elements[5]*=h,Si.elements[6]*=h,Si.elements[8]*=p,Si.elements[9]*=p,Si.elements[10]*=p,n.setFromRotationMatrix(Si),i.x=a,i.y=l,i.z=c,this}makePerspective(e,n,i,r,s,a,l=Ci,c=!1){const u=this.elements,h=2*s/(n-e),p=2*s/(i-r),f=(n+e)/(n-e),g=(i+r)/(i-r);let y,T;if(c)y=s/(a-s),T=a*s/(a-s);else if(l===Ci)y=-(a+s)/(a-s),T=-2*a*s/(a-s);else if(l===ul)y=-a/(a-s),T=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return u[0]=h,u[4]=0,u[8]=f,u[12]=0,u[1]=0,u[5]=p,u[9]=g,u[13]=0,u[2]=0,u[6]=0,u[10]=y,u[14]=T,u[3]=0,u[7]=0,u[11]=-1,u[15]=0,this}makeOrthographic(e,n,i,r,s,a,l=Ci,c=!1){const u=this.elements,h=2/(n-e),p=2/(i-r),f=-(n+e)/(n-e),g=-(i+r)/(i-r);let y,T;if(c)y=1/(a-s),T=a/(a-s);else if(l===Ci)y=-2/(a-s),T=-(a+s)/(a-s);else if(l===ul)y=-1/(a-s),T=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return u[0]=h,u[4]=0,u[8]=0,u[12]=f,u[1]=0,u[5]=p,u[9]=0,u[13]=g,u[2]=0,u[6]=0,u[10]=y,u[14]=T,u[3]=0,u[7]=0,u[11]=0,u[15]=1,this}equals(e){const n=this.elements,i=e.elements;for(let r=0;r<16;r++)if(n[r]!==i[r])return!1;return!0}fromArray(e,n=0){for(let i=0;i<16;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){const i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e[n+9]=i[9],e[n+10]=i[10],e[n+11]=i[11],e[n+12]=i[12],e[n+13]=i[13],e[n+14]=i[14],e[n+15]=i[15],e}};bu.prototype.isMatrix4=!0;let Ft=bu;const ea=new Y,Si=new Ft,tw=new Y(0,0,0),nw=new Y(1,1,1),Nr=new Y,ec=new Y,Qn=new Y,Sg=new Ft,Mg=new Qa;class is{constructor(e=0,n=0,i=0,r=is.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=n,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,n,i,r=this._order){return this._x=e,this._y=n,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,n=this._order,i=!0){const r=e.elements,s=r[0],a=r[4],l=r[8],c=r[1],u=r[5],h=r[9],p=r[2],f=r[6],g=r[10];switch(n){case"XYZ":this._y=Math.asin(et(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,g),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(f,u),this._z=0);break;case"YXZ":this._x=Math.asin(-et(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(l,g),this._z=Math.atan2(c,u)):(this._y=Math.atan2(-p,s),this._z=0);break;case"ZXY":this._x=Math.asin(et(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-p,g),this._z=Math.atan2(-a,u)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-et(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(f,g),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-a,u));break;case"YZX":this._z=Math.asin(et(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,u),this._y=Math.atan2(-p,s)):(this._x=0,this._y=Math.atan2(l,g));break;case"XZY":this._z=Math.asin(-et(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,u),this._y=Math.atan2(l,s)):(this._x=Math.atan2(-h,g),this._y=0);break;default:Ge("Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,n,i){return Sg.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Sg,n,i)}setFromVector3(e,n=this._order){return this.set(e.x,e.y,e.z,n)}reorder(e){return Mg.setFromEuler(this),this.setFromQuaternion(Mg,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}is.DEFAULT_ORDER="XYZ";class y1{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let iw=0;const Eg=new Y,ta=new Qa,rr=new Ft,tc=new Y,go=new Y,rw=new Y,sw=new Qa,wg=new Y(1,0,0),Tg=new Y(0,1,0),bg=new Y(0,0,1),Ag={type:"added"},aw={type:"removed"},na={type:"childadded",child:null},Nd={type:"childremoved",child:null};class xn extends Vs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:iw++}),this.uuid=Ja(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=xn.DEFAULT_UP.clone();const e=new Y,n=new is,i=new Qa,r=new Y(1,1,1);function s(){i.setFromEuler(n,!1)}function a(){n.setFromQuaternion(i,void 0,!1)}n._onChange(s),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Ft},normalMatrix:{value:new $e}}),this.matrix=new Ft,this.matrixWorld=new Ft,this.matrixAutoUpdate=xn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=xn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new y1,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,n){this.quaternion.setFromAxisAngle(e,n)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,n){return ta.setFromAxisAngle(e,n),this.quaternion.multiply(ta),this}rotateOnWorldAxis(e,n){return ta.setFromAxisAngle(e,n),this.quaternion.premultiply(ta),this}rotateX(e){return this.rotateOnAxis(wg,e)}rotateY(e){return this.rotateOnAxis(Tg,e)}rotateZ(e){return this.rotateOnAxis(bg,e)}translateOnAxis(e,n){return Eg.copy(e).applyQuaternion(this.quaternion),this.position.add(Eg.multiplyScalar(n)),this}translateX(e){return this.translateOnAxis(wg,e)}translateY(e){return this.translateOnAxis(Tg,e)}translateZ(e){return this.translateOnAxis(bg,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(rr.copy(this.matrixWorld).invert())}lookAt(e,n,i){e.isVector3?tc.copy(e):tc.set(e,n,i);const r=this.parent;this.updateWorldMatrix(!0,!1),go.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?rr.lookAt(go,tc,this.up):rr.lookAt(tc,go,this.up),this.quaternion.setFromRotationMatrix(rr),r&&(rr.extractRotation(r.matrixWorld),ta.setFromRotationMatrix(rr),this.quaternion.premultiply(ta.invert()))}add(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return e===this?(mt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Ag),na.child=e,this.dispatchEvent(na),na.child=null):mt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const n=this.children.indexOf(e);return n!==-1&&(e.parent=null,this.children.splice(n,1),e.dispatchEvent(aw),Nd.child=e,this.dispatchEvent(Nd),Nd.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),rr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),rr.multiply(e.parent.matrixWorld)),e.applyMatrix4(rr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Ag),na.child=e,this.dispatchEvent(na),na.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,n){if(this[e]===n)return this;for(let i=0,r=this.children.length;i<r;i++){const a=this.children[i].getObjectByProperty(e,n);if(a!==void 0)return a}}getObjectsByProperty(e,n,i=[]){this[e]===n&&i.push(this);const r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,n,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(go,e,rw),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(go,sw,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const n=this.matrixWorld.elements;return e.set(n[8],n[9],n[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].traverseVisible(e)}traverseAncestors(e){const n=this.parent;n!==null&&(e(n),n.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const n=e.x,i=e.y,r=e.z,s=this.matrix.elements;s[12]+=n-s[0]*n-s[4]*i-s[8]*r,s[13]+=i-s[1]*n-s[5]*i-s[9]*r,s[14]+=r-s[2]*n-s[6]*i-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].updateMatrixWorld(e)}updateWorldMatrix(e,n,i=!1){const r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),n===!0){const s=this.children;for(let a=0,l=s.length;a<l;a++)s[a].updateWorldMatrix(!1,!0,i)}}toJSON(e){const n=e===void 0||typeof e=="string",i={};n&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(l=>({...l})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(l,c){return l[c.uuid]===void 0&&(l[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){const c=l.shapes;if(Array.isArray(c))for(let u=0,h=c.length;u<h;u++){const p=c[u];s(e.shapes,p)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const l=[];for(let c=0,u=this.material.length;c<u;c++)l.push(s(e.materials,this.material[c]));r.material=l}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let l=0;l<this.children.length;l++)r.children.push(this.children[l].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let l=0;l<this.animations.length;l++){const c=this.animations[l];r.animations.push(s(e.animations,c))}}if(n){const l=a(e.geometries),c=a(e.materials),u=a(e.textures),h=a(e.images),p=a(e.shapes),f=a(e.skeletons),g=a(e.animations),y=a(e.nodes);l.length>0&&(i.geometries=l),c.length>0&&(i.materials=c),u.length>0&&(i.textures=u),h.length>0&&(i.images=h),p.length>0&&(i.shapes=p),f.length>0&&(i.skeletons=f),g.length>0&&(i.animations=g),y.length>0&&(i.nodes=y)}return i.object=r,i;function a(l){const c=[];for(const u in l){const h=l[u];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,n=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),n===!0)for(let i=0;i<e.children.length;i++){const r=e.children[i];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}xn.DEFAULT_UP=new Y(0,1,0);xn.DEFAULT_MATRIX_AUTO_UPDATE=!0;xn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class An extends xn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const ow={type:"move"};class Pd{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new An,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new An,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Y,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Y),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new An,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Y,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Y,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const n=this._hand;if(n)for(const i of e.hand.values())this._getHandJoint(n,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,n,i){let r=null,s=null,a=null;const l=this._targetRay,c=this._grip,u=this._hand;if(e&&n.session.visibilityState!=="visible-blurred"){if(u&&e.hand){a=!0;for(const T of e.hand.values()){const _=n.getJointPose(T,i),d=this._getHandJoint(u,T);_!==null&&(d.matrix.fromArray(_.transform.matrix),d.matrix.decompose(d.position,d.quaternion,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=_.radius),d.visible=_!==null}const h=u.joints["index-finger-tip"],p=u.joints["thumb-tip"],f=h.position.distanceTo(p.position),g=.02,y=.005;u.inputState.pinching&&f>g+y?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!u.inputState.pinching&&f<=g-y&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(s=n.getPose(e.gripSpace,i),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));l!==null&&(r=n.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(ow)))}return l!==null&&(l.visible=r!==null),c!==null&&(c.visible=s!==null),u!==null&&(u.visible=a!==null),this}_getHandJoint(e,n){if(e.joints[n.jointName]===void 0){const i=new An;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[n.jointName]=i,e.add(i)}return e.joints[n.jointName]}}const S1={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Pr={h:0,s:0,l:0},nc={h:0,s:0,l:0};function Ld(t,e,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?t+(e-t)*6*n:n<1/2?e:n<2/3?t+(e-t)*6*(2/3-n):t}class Ze{constructor(e,n,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,n,i)}set(e,n,i){if(n===void 0&&i===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,n,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,n=di){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,st.colorSpaceToWorking(this,n),this}setRGB(e,n,i,r=st.workingColorSpace){return this.r=e,this.g=n,this.b=i,st.colorSpaceToWorking(this,r),this}setHSL(e,n,i,r=st.workingColorSpace){if(e=tm(e,1),n=et(n,0,1),i=et(i,0,1),n===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+n):i+n-i*n,a=2*i-s;this.r=Ld(a,s,e+1/3),this.g=Ld(a,s,e),this.b=Ld(a,s,e-1/3)}return st.colorSpaceToWorking(this,r),this}setStyle(e,n=di){function i(s){s!==void 0&&parseFloat(s)<1&&Ge("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const a=r[1],l=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,n);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return i(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,n);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,n);break;default:Ge("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,n);if(a===6)return this.setHex(parseInt(s,16),n);Ge("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,n);return this}setColorName(e,n=di){const i=S1[e.toLowerCase()];return i!==void 0?this.setHex(i,n):Ge("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=yr(e.r),this.g=yr(e.g),this.b=yr(e.b),this}copyLinearToSRGB(e){return this.r=Ia(e.r),this.g=Ia(e.g),this.b=Ia(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=di){return st.workingToColorSpace(wn.copy(this),e),Math.round(et(wn.r*255,0,255))*65536+Math.round(et(wn.g*255,0,255))*256+Math.round(et(wn.b*255,0,255))}getHexString(e=di){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,n=st.workingColorSpace){st.workingToColorSpace(wn.copy(this),n);const i=wn.r,r=wn.g,s=wn.b,a=Math.max(i,r,s),l=Math.min(i,r,s);let c,u;const h=(l+a)/2;if(l===a)c=0,u=0;else{const p=a-l;switch(u=h<=.5?p/(a+l):p/(2-a-l),a){case i:c=(r-s)/p+(r<s?6:0);break;case r:c=(s-i)/p+2;break;case s:c=(i-r)/p+4;break}c/=6}return e.h=c,e.s=u,e.l=h,e}getRGB(e,n=st.workingColorSpace){return st.workingToColorSpace(wn.copy(this),n),e.r=wn.r,e.g=wn.g,e.b=wn.b,e}getStyle(e=di){st.workingToColorSpace(wn.copy(this),e);const n=wn.r,i=wn.g,r=wn.b;return e!==di?`color(${e} ${n.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,n,i){return this.getHSL(Pr),this.setHSL(Pr.h+e,Pr.s+n,Pr.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,n){return this.r=e.r+n.r,this.g=e.g+n.g,this.b=e.b+n.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,n){return this.r+=(e.r-this.r)*n,this.g+=(e.g-this.g)*n,this.b+=(e.b-this.b)*n,this}lerpColors(e,n,i){return this.r=e.r+(n.r-e.r)*i,this.g=e.g+(n.g-e.g)*i,this.b=e.b+(n.b-e.b)*i,this}lerpHSL(e,n){this.getHSL(Pr),e.getHSL(nc);const i=zo(Pr.h,nc.h,n),r=zo(Pr.s,nc.s,n),s=zo(Pr.l,nc.l,n);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const n=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*n+s[3]*i+s[6]*r,this.g=s[1]*n+s[4]*i+s[7]*r,this.b=s[2]*n+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,n=0){return this.r=e[n],this.g=e[n+1],this.b=e[n+2],this}toArray(e=[],n=0){return e[n]=this.r,e[n+1]=this.g,e[n+2]=this.b,e}fromBufferAttribute(e,n){return this.r=e.getX(n),this.g=e.getY(n),this.b=e.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const wn=new Ze;Ze.NAMES=S1;class Wh extends xn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new is,this.environmentIntensity=1,this.environmentRotation=new is,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,n){return super.copy(e,n),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const n=super.toJSON(e);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),n.object.backgroundBlurriness=this.backgroundBlurriness,n.object.backgroundIntensity=this.backgroundIntensity,n.object.backgroundRotation=this.backgroundRotation.toArray(),n.object.environmentIntensity=this.environmentIntensity,n.object.environmentRotation=this.environmentRotation.toArray(),n}}const Mi=new Y,sr=new Y,Dd=new Y,ar=new Y,ia=new Y,ra=new Y,Rg=new Y,Id=new Y,Ud=new Y,kd=new Y,Fd=new Ut,Od=new Ut,zd=new Ut;class Ri{constructor(e=new Y,n=new Y,i=new Y){this.a=e,this.b=n,this.c=i}static getNormal(e,n,i,r){r.subVectors(i,n),Mi.subVectors(e,n),r.cross(Mi);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,n,i,r,s){Mi.subVectors(r,n),sr.subVectors(i,n),Dd.subVectors(e,n);const a=Mi.dot(Mi),l=Mi.dot(sr),c=Mi.dot(Dd),u=sr.dot(sr),h=sr.dot(Dd),p=a*u-l*l;if(p===0)return s.set(0,0,0),null;const f=1/p,g=(u*c-l*h)*f,y=(a*h-l*c)*f;return s.set(1-g-y,y,g)}static containsPoint(e,n,i,r){return this.getBarycoord(e,n,i,r,ar)===null?!1:ar.x>=0&&ar.y>=0&&ar.x+ar.y<=1}static getInterpolation(e,n,i,r,s,a,l,c){return this.getBarycoord(e,n,i,r,ar)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,ar.x),c.addScaledVector(a,ar.y),c.addScaledVector(l,ar.z),c)}static getInterpolatedAttribute(e,n,i,r,s,a){return Fd.setScalar(0),Od.setScalar(0),zd.setScalar(0),Fd.fromBufferAttribute(e,n),Od.fromBufferAttribute(e,i),zd.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(Fd,s.x),a.addScaledVector(Od,s.y),a.addScaledVector(zd,s.z),a}static isFrontFacing(e,n,i,r){return Mi.subVectors(i,n),sr.subVectors(e,n),Mi.cross(sr).dot(r)<0}set(e,n,i){return this.a.copy(e),this.b.copy(n),this.c.copy(i),this}setFromPointsAndIndices(e,n,i,r){return this.a.copy(e[n]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,n,i,r){return this.a.fromBufferAttribute(e,n),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Mi.subVectors(this.c,this.b),sr.subVectors(this.a,this.b),Mi.cross(sr).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Ri.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,n){return Ri.getBarycoord(e,this.a,this.b,this.c,n)}getInterpolation(e,n,i,r,s){return Ri.getInterpolation(e,this.a,this.b,this.c,n,i,r,s)}containsPoint(e){return Ri.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Ri.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,n){const i=this.a,r=this.b,s=this.c;let a,l;ia.subVectors(r,i),ra.subVectors(s,i),Id.subVectors(e,i);const c=ia.dot(Id),u=ra.dot(Id);if(c<=0&&u<=0)return n.copy(i);Ud.subVectors(e,r);const h=ia.dot(Ud),p=ra.dot(Ud);if(h>=0&&p<=h)return n.copy(r);const f=c*p-h*u;if(f<=0&&c>=0&&h<=0&&c-h>0)return a=c/(c-h),n.copy(i).addScaledVector(ia,a);kd.subVectors(e,s);const g=ia.dot(kd),y=ra.dot(kd);if(y>=0&&g<=y)return n.copy(s);const T=g*u-c*y;if(T<=0&&u>=0&&y<=0)return l=u/(u-y),n.copy(i).addScaledVector(ra,l);const _=h*y-g*p;if(_<=0&&p-h>=0&&g-y>=0)return Rg.subVectors(s,r),l=(p-h)/(p-h+(g-y)),n.copy(r).addScaledVector(Rg,l);const d=1/(_+T+f);return a=T*d,l=f*d,n.copy(i).addScaledVector(ia,a).addScaledVector(ra,l)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class Sl{constructor(e=new Y(1/0,1/0,1/0),n=new Y(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=n}set(e,n){return this.min.copy(e),this.max.copy(n),this}setFromArray(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n+=3)this.expandByPoint(Ei.fromArray(e,n));return this}setFromBufferAttribute(e){this.makeEmpty();for(let n=0,i=e.count;n<i;n++)this.expandByPoint(Ei.fromBufferAttribute(e,n));return this}setFromPoints(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n++)this.expandByPoint(e[n]);return this}setFromCenterAndSize(e,n){const i=Ei.copy(n).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,n=!1){return this.makeEmpty(),this.expandByObject(e,n)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,n=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const s=i.getAttribute("position");if(n===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,l=s.count;a<l;a++)e.isMesh===!0?e.getVertexPosition(a,Ei):Ei.fromBufferAttribute(s,a),Ei.applyMatrix4(e.matrixWorld),this.expandByPoint(Ei);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ic.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ic.copy(i.boundingBox)),ic.applyMatrix4(e.matrixWorld),this.union(ic)}const r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],n);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,n){return n.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ei),Ei.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let n,i;return e.normal.x>0?(n=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(n=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(n+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(n+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(n+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(n+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),n<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(xo),rc.subVectors(this.max,xo),sa.subVectors(e.a,xo),aa.subVectors(e.b,xo),oa.subVectors(e.c,xo),Lr.subVectors(aa,sa),Dr.subVectors(oa,aa),vs.subVectors(sa,oa);let n=[0,-Lr.z,Lr.y,0,-Dr.z,Dr.y,0,-vs.z,vs.y,Lr.z,0,-Lr.x,Dr.z,0,-Dr.x,vs.z,0,-vs.x,-Lr.y,Lr.x,0,-Dr.y,Dr.x,0,-vs.y,vs.x,0];return!Bd(n,sa,aa,oa,rc)||(n=[1,0,0,0,1,0,0,0,1],!Bd(n,sa,aa,oa,rc))?!1:(sc.crossVectors(Lr,Dr),n=[sc.x,sc.y,sc.z],Bd(n,sa,aa,oa,rc))}clampPoint(e,n){return n.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ei).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ei).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(or[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),or[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),or[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),or[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),or[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),or[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),or[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),or[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(or),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const or=[new Y,new Y,new Y,new Y,new Y,new Y,new Y,new Y],Ei=new Y,ic=new Sl,sa=new Y,aa=new Y,oa=new Y,Lr=new Y,Dr=new Y,vs=new Y,xo=new Y,rc=new Y,sc=new Y,_s=new Y;function Bd(t,e,n,i,r){for(let s=0,a=t.length-3;s<=a;s+=3){_s.fromArray(t,s);const l=r.x*Math.abs(_s.x)+r.y*Math.abs(_s.y)+r.z*Math.abs(_s.z),c=e.dot(_s),u=n.dot(_s),h=i.dot(_s);if(Math.max(-Math.max(c,u,h),Math.min(c,u,h))>l)return!1}return!0}const Yt=new Y,ac=new Je;let lw=0;class Ps extends Vs{constructor(e,n,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:lw++}),this.name="",this.array=e,this.itemSize=n,this.count=e!==void 0?e.length/n:0,this.normalized=i,this.usage=R2,this.updateRanges=[],this.gpuType=Xi,this.version=0,this._normalizationScale=e!==void 0?nm(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,n,i){e*=this.itemSize,i*=n.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=n.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let n=0,i=this.count;n<i;n++)ac.fromBufferAttribute(this,n),ac.applyMatrix3(e),this.setXY(n,ac.x,ac.y);else if(this.itemSize===3)for(let n=0,i=this.count;n<i;n++)Yt.fromBufferAttribute(this,n),Yt.applyMatrix3(e),this.setXYZ(n,Yt.x,Yt.y,Yt.z);return this}applyMatrix4(e){for(let n=0,i=this.count;n<i;n++)Yt.fromBufferAttribute(this,n),Yt.applyMatrix4(e),this.setXYZ(n,Yt.x,Yt.y,Yt.z);return this}applyNormalMatrix(e){for(let n=0,i=this.count;n<i;n++)Yt.fromBufferAttribute(this,n),Yt.applyNormalMatrix(e),this.setXYZ(n,Yt.x,Yt.y,Yt.z);return this}transformDirection(e){for(let n=0,i=this.count;n<i;n++)Yt.fromBufferAttribute(this,n),Yt.transformDirection(e),this.setXYZ(n,Yt.x,Yt.y,Yt.z);return this}set(e,n=0){return this.array.set(e,n),this}getComponent(e,n){let i=this.array[e*this.itemSize+n];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,n,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+n]=i,this}getX(e){let n=this.array[e*this.itemSize];return this.normalized&&(n=this._denormalize(n)),n}setX(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize]=n,this}getY(e){let n=this.array[e*this.itemSize+1];return this.normalized&&(n=this._denormalize(n)),n}setY(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+1]=n,this}getZ(e){let n=this.array[e*this.itemSize+2];return this.normalized&&(n=this._denormalize(n)),n}setZ(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+2]=n,this}getW(e){let n=this.array[e*this.itemSize+3];return this.normalized&&(n=this._denormalize(n)),n}setW(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+3]=n,this}setXY(e,n,i){return e*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i)),this.array[e+0]=n,this.array[e+1]=i,this}setXYZ(e,n,i,r){return e*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,n,i,r,s){return e*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const n=this._normalizationScale;return n!==void 0?Math.max(e/n,-1):x1(e,this.array)}_normalize(e){const n=this._normalizationScale;return n!==void 0?Math.round(e*n):v1(e,this.array)}}class M1 extends Ps{constructor(e,n,i){super(new Uint16Array(e),n,i)}}class E1 extends Ps{constructor(e,n,i){super(new Uint32Array(e),n,i)}}class At extends Ps{constructor(e,n,i){super(new Float32Array(e),n,i)}}const cw=new Sl,vo=new Y,jd=new Y;class rm{constructor(e=new Y,n=-1){this.isSphere=!0,this.center=e,this.radius=n}set(e,n){return this.center.copy(e),this.radius=n,this}setFromPoints(e,n){const i=this.center;n!==void 0?i.copy(n):cw.setFromPoints(e).getCenter(i);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const n=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=n*n}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,n){const i=this.center.distanceToSquared(e);return n.copy(e),i>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;vo.subVectors(e,this.center);const n=vo.lengthSq();if(n>this.radius*this.radius){const i=Math.sqrt(n),r=(i-this.radius)*.5;this.center.addScaledVector(vo,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(jd.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(vo.copy(e.center).add(jd)),this.expandByPoint(vo.copy(e.center).sub(jd))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let uw=0;const ui=new Ft,Hd=new xn,la=new Y,ei=new Sl,_o=new Sl,un=new Y;class vi extends Vs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:uw++}),this.uuid=Ja(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(C2(e)?E1:M1)(e,1):this.index=e,this}setIndirect(e,n=0){return this.indirect=e,this.indirectOffset=n,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,n){return this.attributes[e]=n,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,n,i=0){this.groups.push({start:e,count:n,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,n){this.drawRange.start=e,this.drawRange.count=n}applyMatrix4(e){const n=this.attributes.position;n!==void 0&&(n.applyMatrix4(e),n.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new $e().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ui.makeRotationFromQuaternion(e),this.applyMatrix4(ui),this}rotateX(e){return ui.makeRotationX(e),this.applyMatrix4(ui),this}rotateY(e){return ui.makeRotationY(e),this.applyMatrix4(ui),this}rotateZ(e){return ui.makeRotationZ(e),this.applyMatrix4(ui),this}translate(e,n,i){return ui.makeTranslation(e,n,i),this.applyMatrix4(ui),this}scale(e,n,i){return ui.makeScale(e,n,i),this.applyMatrix4(ui),this}lookAt(e){return Hd.lookAt(e),Hd.updateMatrix(),this.applyMatrix4(Hd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(la).negate(),this.translate(la.x,la.y,la.z),this}setFromPoints(e){const n=this.getAttribute("position");if(n===void 0){const i=[];for(let r=0,s=e.length;r<s;r++){const a=e[r];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new At(i,3))}else{const i=Math.min(e.length,n.count);for(let r=0;r<i;r++){const s=e[r];n.setXYZ(r,s.x,s.y,s.z||0)}e.length>n.count&&Ge("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),n.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Sl);const e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){mt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Y(-1/0,-1/0,-1/0),new Y(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),n)for(let i=0,r=n.length;i<r;i++){const s=n[i];ei.setFromBufferAttribute(s),this.morphTargetsRelative?(un.addVectors(this.boundingBox.min,ei.min),this.boundingBox.expandByPoint(un),un.addVectors(this.boundingBox.max,ei.max),this.boundingBox.expandByPoint(un)):(this.boundingBox.expandByPoint(ei.min),this.boundingBox.expandByPoint(ei.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&mt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new rm);const e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){mt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Y,1/0);return}if(e){const i=this.boundingSphere.center;if(ei.setFromBufferAttribute(e),n)for(let s=0,a=n.length;s<a;s++){const l=n[s];_o.setFromBufferAttribute(l),this.morphTargetsRelative?(un.addVectors(ei.min,_o.min),ei.expandByPoint(un),un.addVectors(ei.max,_o.max),ei.expandByPoint(un)):(ei.expandByPoint(_o.min),ei.expandByPoint(_o.max))}ei.getCenter(i);let r=0;for(let s=0,a=e.count;s<a;s++)un.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(un));if(n)for(let s=0,a=n.length;s<a;s++){const l=n[s],c=this.morphTargetsRelative;for(let u=0,h=l.count;u<h;u++)un.fromBufferAttribute(l,u),c&&(la.fromBufferAttribute(e,u),un.add(la)),r=Math.max(r,i.distanceToSquared(un))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&mt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,n=this.attributes;if(e===null||n.position===void 0||n.normal===void 0||n.uv===void 0){mt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=n.position,r=n.normal,s=n.uv;let a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new Ps(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));const l=[],c=[],u=new Uint8Array(i.count);for(let L=0;L<i.count;L++)l[L]=new Y,c[L]=new Y;const h=new Y,p=new Y,f=new Y,g=new Je,y=new Je,T=new Je,_=new Y,d=new Y;function m(L,P,U){u[L]=u[P]=u[U]=1,h.fromBufferAttribute(i,L),p.fromBufferAttribute(i,P),f.fromBufferAttribute(i,U),g.fromBufferAttribute(s,L),y.fromBufferAttribute(s,P),T.fromBufferAttribute(s,U),p.sub(h),f.sub(h),y.sub(g),T.sub(g);const j=1/(y.x*T.y-T.x*y.y);isFinite(j)&&(_.copy(p).multiplyScalar(T.y).addScaledVector(f,-y.y).multiplyScalar(j),d.copy(f).multiplyScalar(y.x).addScaledVector(p,-T.x).multiplyScalar(j),l[L].add(_),l[P].add(_),l[U].add(_),c[L].add(d),c[P].add(d),c[U].add(d))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let L=0,P=S.length;L<P;++L){const U=S[L],j=U.start,Q=U.count;for(let I=j,K=j+Q;I<K;I+=3)m(e.getX(I+0),e.getX(I+1),e.getX(I+2))}const M=new Y,R=new Y,A=new Y,x=new Y;function w(L){A.fromBufferAttribute(r,L),x.copy(A);const P=l[L];M.copy(P),M.sub(A.multiplyScalar(A.dot(P))).normalize(),R.crossVectors(x,P);const j=R.dot(c[L])<0?-1:1;a.setXYZW(L,M.x,M.y,M.z,j)}for(let L=0,P=i.count;L<P;++L)u[L]&&w(L);this._transformed=!0}computeVertexNormals(){const e=this.index,n=this.getAttribute("position");if(n!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==n.count)i=new Ps(new Float32Array(n.count*3),3),this.setAttribute("normal",i);else for(let f=0,g=i.count;f<g;f++)i.setXYZ(f,0,0,0);const r=new Y,s=new Y,a=new Y,l=new Y,c=new Y,u=new Y,h=new Y,p=new Y;if(e)for(let f=0,g=e.count;f<g;f+=3){const y=e.getX(f+0),T=e.getX(f+1),_=e.getX(f+2);r.fromBufferAttribute(n,y),s.fromBufferAttribute(n,T),a.fromBufferAttribute(n,_),h.subVectors(a,s),p.subVectors(r,s),h.cross(p),l.fromBufferAttribute(i,y),c.fromBufferAttribute(i,T),u.fromBufferAttribute(i,_),l.add(h),c.add(h),u.add(h),i.setXYZ(y,l.x,l.y,l.z),i.setXYZ(T,c.x,c.y,c.z),i.setXYZ(_,u.x,u.y,u.z)}else for(let f=0,g=n.count;f<g;f+=3)r.fromBufferAttribute(n,f+0),s.fromBufferAttribute(n,f+1),a.fromBufferAttribute(n,f+2),h.subVectors(a,s),p.subVectors(r,s),h.cross(p),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let n=0,i=e.count;n<i;n++)un.fromBufferAttribute(e,n),un.normalize(),e.setXYZ(n,un.x,un.y,un.z)}toNonIndexed(){function e(l,c){const u=l.array,h=l.itemSize,p=l.normalized,f=new u.constructor(c.length*h);let g=0,y=0;for(let T=0,_=c.length;T<_;T++){l.isInterleavedBufferAttribute?g=c[T]*l.data.stride+l.offset:g=c[T]*h;for(let d=0;d<h;d++)f[y++]=u[g++]}return new Ps(f,h,p)}if(this.index===null)return Ge("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const n=new vi,i=this.index.array,r=this.attributes;for(const l in r){const c=r[l],u=e(c,i);n.setAttribute(l,u)}const s=this.morphAttributes;for(const l in s){const c=[],u=s[l];for(let h=0,p=u.length;h<p;h++){const f=u[h],g=e(f,i);c.push(g)}n.morphAttributes[l]=c}n.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let l=0,c=a.length;l<c;l++){const u=a[l];n.addGroup(u.start,u.count,u.materialIndex)}return n}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const c=this.parameters;for(const u in c)c[u]!==void 0&&(e[u]=c[u]);return e}e.data={attributes:{}};const n=this.index;n!==null&&(e.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});const i=this.attributes;for(const c in i){const u=i[c];e.data.attributes[c]=u.toJSON(e.data)}const r={};let s=!1;for(const c in this.morphAttributes){const u=this.morphAttributes[c],h=[];for(let p=0,f=u.length;p<f;p++){const g=u[p];h.push(g.toJSON(e.data))}h.length>0&&(r[c]=h,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const l=this.boundingSphere;return l!==null&&(e.data.boundingSphere=l.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const n={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const r=e.attributes;for(const u in r){const h=r[u];this.setAttribute(u,h.clone(n))}const s=e.morphAttributes;for(const u in s){const h=[],p=s[u];for(let f=0,g=p.length;f<g;f++)h.push(p[f].clone(n));this.morphAttributes[u]=h}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let u=0,h=a.length;u<h;u++){const p=a[u];this.addGroup(p.start,p.count,p.materialIndex)}const l=e.boundingBox;l!==null&&(this.boundingBox=l.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Gd=new Y,dw=new Y,fw=new $e;class Fr{constructor(e=new Y(1,0,0),n=0){this.isPlane=!0,this.normal=e,this.constant=n}set(e,n){return this.normal.copy(e),this.constant=n,this}setComponents(e,n,i,r){return this.normal.set(e,n,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,n){return this.normal.copy(e),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(e,n,i){const r=Gd.subVectors(i,n).cross(dw.subVectors(e,n)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,n){return n.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,n,i=!0){const r=e.delta(Gd),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?n.copy(e.start):null;const a=-(e.start.dot(this.normal)+this.constant)/s;return i===!0&&(a<0||a>1)?null:n.copy(e.start).addScaledVector(r,a)}intersectsLine(e){const n=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return n<0&&i>0||i<0&&n>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,n){const i=n||fw.getNormalMatrix(e),r=this.coplanarPoint(Gd).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let hw=0;class Ml extends Vs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:hw++}),this.uuid=Ja(),this.name="",this.type="Material",this.blending=Fo,this.side=Fs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Y_,this.blendDst=K_,this.blendEquation=fa,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ze(0,0,0),this.blendAlpha=0,this.depthFunc=ol,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=M2,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Td,this.stencilZFail=Td,this.stencilZPass=Td,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const n in e){const i=e[n];if(i===void 0){Ge(`Material: parameter '${n}' has value of undefined.`);continue}const r=this[n];if(r===void 0){Ge(`Material: '${n}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[n]=i}}toJSON(e){const n=e===void 0||typeof e=="string";n&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){const a=[];for(const l in s){const c=s[l];delete c.metadata,a.push(c)}return a}if(n){const s=r(e.textures),a=r(e.images);s.length>0&&(i.textures=s),a.length>0&&(i.images=a)}return i}fromJSON(e,n){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ze().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Fr().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=n[e.map]||null),e.matcap!==void 0&&(this.matcap=n[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=n[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=n[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=n[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Je().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=n[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=n[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=n[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=n[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=n[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=n[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=n[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=n[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=n[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=n[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=n[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=n[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=n[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=n[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Je().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=n[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=n[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=n[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=n[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=n[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=n[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=n[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=n[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const n=e.clippingPlanes;let i=null;if(n!==null){const r=n.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=n[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const lr=new Y,Vd=new Y,oc=new Y,lc=new Y;class pw{constructor(e=new Y,n=new Y(0,0,-1)){this.origin=e,this.direction=n}set(e,n){return this.origin.copy(e),this.direction.copy(n),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,n){return n.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,lr)),this}closestPointToPoint(e,n){n.subVectors(e,this.origin);const i=n.dot(this.direction);return i<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const n=lr.subVectors(e,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(e):(lr.copy(this.origin).addScaledVector(this.direction,n),lr.distanceToSquared(e))}distanceSqToSegment(e,n,i,r){Vd.copy(e).add(n).multiplyScalar(.5),oc.copy(n).sub(e).normalize(),lc.copy(this.origin).sub(Vd);const s=e.distanceTo(n)*.5,a=-this.direction.dot(oc),l=lc.dot(this.direction),c=-lc.dot(oc),u=lc.lengthSq(),h=Math.abs(1-a*a);let p,f,g,y;if(h>0)if(p=a*c-l,f=a*l-c,y=s*h,p>=0)if(f>=-y)if(f<=y){const T=1/h;p*=T,f*=T,g=p*(p+a*f+2*l)+f*(a*p+f+2*c)+u}else f=s,p=Math.max(0,-(a*f+l)),g=-p*p+f*(f+2*c)+u;else f=-s,p=Math.max(0,-(a*f+l)),g=-p*p+f*(f+2*c)+u;else f<=-y?(p=Math.max(0,-(-a*s+l)),f=p>0?-s:Math.min(Math.max(-s,-c),s),g=-p*p+f*(f+2*c)+u):f<=y?(p=0,f=Math.min(Math.max(-s,-c),s),g=f*(f+2*c)+u):(p=Math.max(0,-(a*s+l)),f=p>0?s:Math.min(Math.max(-s,-c),s),g=-p*p+f*(f+2*c)+u);else f=a>0?-s:s,p=Math.max(0,-(a*f+l)),g=-p*p+f*(f+2*c)+u;return i&&i.copy(this.origin).addScaledVector(this.direction,p),r&&r.copy(Vd).addScaledVector(oc,f),g}intersectSphere(e,n){if(e.radius<0)return null;lr.subVectors(e.center,this.origin);const i=lr.dot(this.direction),r=lr.dot(lr)-i*i,s=e.radius*e.radius;if(r>s)return null;const a=Math.sqrt(s-r),l=i-a,c=i+a;return c<0?null:l<0?this.at(c,n):this.at(l,n)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const n=e.normal.dot(this.direction);if(n===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/n;return i>=0?i:null}intersectPlane(e,n){const i=this.distanceToPlane(e);return i===null?null:this.at(i,n)}intersectsPlane(e){const n=e.distanceToPoint(this.origin);return n===0||e.normal.dot(this.direction)*n<0}intersectBox(e,n){let i,r,s,a,l,c;const u=1/this.direction.x,h=1/this.direction.y,p=1/this.direction.z,f=this.origin;return u>=0?(i=(e.min.x-f.x)*u,r=(e.max.x-f.x)*u):(i=(e.max.x-f.x)*u,r=(e.min.x-f.x)*u),h>=0?(s=(e.min.y-f.y)*h,a=(e.max.y-f.y)*h):(s=(e.max.y-f.y)*h,a=(e.min.y-f.y)*h),i>a||s>r||((s>i||isNaN(i))&&(i=s),(a<r||isNaN(r))&&(r=a),p>=0?(l=(e.min.z-f.z)*p,c=(e.max.z-f.z)*p):(l=(e.max.z-f.z)*p,c=(e.min.z-f.z)*p),i>c||l>r)||((l>i||i!==i)&&(i=l),(c<r||r!==r)&&(r=c),r<0)?null:this.at(i>=0?i:r,n)}intersectsBox(e){return this.intersectBox(e,lr)!==null}intersectTriangle(e,n,i,r,s){const a=this.origin,l=this.direction,c=l.x,u=l.y,h=l.z,p=e.x-a.x,f=e.y-a.y,g=e.z-a.z,y=n.x-a.x,T=n.y-a.y,_=n.z-a.z,d=i.x-a.x,m=i.y-a.y,S=i.z-a.z,M=Math.abs(c),R=Math.abs(u),A=Math.abs(h);let x,w,L,P,U,j,Q,I,K,q,W,V;if(M>=R&&M>=A?(L=c,j=p,K=y,V=d,c>=0?(x=u,w=h,P=f,U=g,Q=T,I=_,q=m,W=S):(x=h,w=u,P=g,U=f,Q=_,I=T,q=S,W=m)):R>=A?(L=u,j=f,K=T,V=m,u>=0?(x=h,w=c,P=g,U=p,Q=_,I=y,q=S,W=d):(x=c,w=h,P=p,U=g,Q=y,I=_,q=d,W=S)):(L=h,j=g,K=_,V=S,h>=0?(x=c,w=u,P=p,U=f,Q=y,I=T,q=d,W=m):(x=u,w=c,P=f,U=p,Q=T,I=y,q=m,W=d)),L===0)return null;const F=x/L,X=w/L,Z=1/L,ue=P-F*j,C=U-X*j,O=Q-F*K,ee=I-X*K,ce=q-F*V,Ce=W-X*V,Me=ce*ee-Ce*O,ze=ue*Ce-C*ce,at=O*C-ee*ue;if(r){if(Me<0||ze<0||at<0)return null}else if((Me<0||ze<0||at<0)&&(Me>0||ze>0||at>0))return null;const Fe=Me+ze+at;if(Fe===0)return null;const Qe=Z*(Me*j+ze*K+at*V);return(Fe>0?Qe<0:Qe>0)?null:this.at(Qe/Fe,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class w1 extends Ml{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ze(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new is,this.combine=Z_,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Cg=new Ft,ys=new pw,cc=new rm,Ng=new Y,uc=new Y,dc=new Y,fc=new Y,Wd=new Y,hc=new Y,Pg=new Y,pc=new Y;class tt extends xn{constructor(e=new vi,n=new w1){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){const r=n[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const l=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=s}}}}getVertexPosition(e,n){const i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,a=i.morphTargetsRelative;n.fromBufferAttribute(r,e);const l=this.morphTargetInfluences;if(s&&l){hc.set(0,0,0);for(let c=0,u=s.length;c<u;c++){const h=l[c],p=s[c];h!==0&&(Wd.fromBufferAttribute(p,e),a?hc.addScaledVector(Wd,h):hc.addScaledVector(Wd.sub(n),h))}n.add(hc)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,n){const i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),cc.copy(i.boundingSphere),cc.applyMatrix4(s),ys.copy(e.ray).recast(e.near),!(cc.containsPoint(ys.origin)===!1&&(ys.intersectSphere(cc,Ng)===null||ys.origin.distanceToSquared(Ng)>(e.far-e.near)**2))&&(Cg.copy(s).invert(),ys.copy(e.ray).applyMatrix4(Cg),!(i.boundingBox!==null&&ys.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,n,ys)))}_computeIntersections(e,n,i){let r;const s=this.geometry,a=this.material,l=s.index,c=s.attributes.position,u=s.attributes.uv,h=s.attributes.uv1,p=s.attributes.normal,f=s.groups,g=s.drawRange;if(l!==null)if(Array.isArray(a))for(let y=0,T=f.length;y<T;y++){const _=f[y],d=a[_.materialIndex],m=Math.max(_.start,g.start),S=Math.min(l.count,Math.min(_.start+_.count,g.start+g.count));for(let M=m,R=S;M<R;M+=3){const A=l.getX(M),x=l.getX(M+1),w=l.getX(M+2);r=mc(this,d,e,i,u,h,p,A,x,w),r&&(r.faceIndex=Math.floor(M/3),r.face.materialIndex=_.materialIndex,n.push(r))}}else{const y=Math.max(0,g.start),T=Math.min(l.count,g.start+g.count);for(let _=y,d=T;_<d;_+=3){const m=l.getX(_),S=l.getX(_+1),M=l.getX(_+2);r=mc(this,a,e,i,u,h,p,m,S,M),r&&(r.faceIndex=Math.floor(_/3),n.push(r))}}else if(c!==void 0)if(Array.isArray(a))for(let y=0,T=f.length;y<T;y++){const _=f[y],d=a[_.materialIndex],m=Math.max(_.start,g.start),S=Math.min(c.count,Math.min(_.start+_.count,g.start+g.count));for(let M=m,R=S;M<R;M+=3){const A=M,x=M+1,w=M+2;r=mc(this,d,e,i,u,h,p,A,x,w),r&&(r.faceIndex=Math.floor(M/3),r.face.materialIndex=_.materialIndex,n.push(r))}}else{const y=Math.max(0,g.start),T=Math.min(c.count,g.start+g.count);for(let _=y,d=T;_<d;_+=3){const m=_,S=_+1,M=_+2;r=mc(this,a,e,i,u,h,p,m,S,M),r&&(r.faceIndex=Math.floor(_/3),n.push(r))}}}}function mw(t,e,n,i,r,s,a,l){let c;if(e.side===Dn?c=i.intersectTriangle(a,s,r,!0,l):c=i.intersectTriangle(r,s,a,e.side===Fs,l),c===null)return null;pc.copy(l),pc.applyMatrix4(t.matrixWorld);const u=n.ray.origin.distanceTo(pc);return u<n.near||u>n.far?null:{distance:u,point:pc.clone(),object:t}}function mc(t,e,n,i,r,s,a,l,c,u){t.getVertexPosition(l,uc),t.getVertexPosition(c,dc),t.getVertexPosition(u,fc);const h=mw(t,e,n,i,uc,dc,fc,Pg);if(h){const p=new Y;Ri.getBarycoord(Pg,uc,dc,fc,p),r&&(h.uv=Ri.getInterpolatedAttribute(r,l,c,u,p,new Je)),s&&(h.uv1=Ri.getInterpolatedAttribute(s,l,c,u,p,new Je)),a&&(h.normal=Ri.getInterpolatedAttribute(a,l,c,u,p,new Y),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));const f={a:l,b:c,c:u,normal:new Y,materialIndex:0};Ri.getNormal(uc,dc,fc,f.normal),h.face=f,h.barycoord=p}return h}class gw extends In{constructor(e=null,n=1,i=1,r,s,a,l,c,u=mn,h=mn,p,f){super(null,a,l,c,u,h,r,s,p,f),this.isDataTexture=!0,this.image={data:e,width:n,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Ss=new rm,xw=new Je(.5,.5),gc=new Y;class fl{constructor(e=new Fr,n=new Fr,i=new Fr,r=new Fr,s=new Fr,a=new Fr){this.planes=[e,n,i,r,s,a]}set(e,n,i,r,s,a){const l=this.planes;return l[0].copy(e),l[1].copy(n),l[2].copy(i),l[3].copy(r),l[4].copy(s),l[5].copy(a),this}copy(e){const n=this.planes;for(let i=0;i<6;i++)n[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,n=Ci,i=!1){const r=this.planes,s=e.elements,a=s[0],l=s[1],c=s[2],u=s[3],h=s[4],p=s[5],f=s[6],g=s[7],y=s[8],T=s[9],_=s[10],d=s[11],m=s[12],S=s[13],M=s[14],R=s[15];if(r[0].setComponents(u-a,g-h,d-y,R-m).normalize(),r[1].setComponents(u+a,g+h,d+y,R+m).normalize(),r[2].setComponents(u+l,g+p,d+T,R+S).normalize(),r[3].setComponents(u-l,g-p,d-T,R-S).normalize(),i)r[4].setComponents(c,f,_,M).normalize(),r[5].setComponents(u-c,g-f,d-_,R-M).normalize();else if(r[4].setComponents(u-c,g-f,d-_,R-M).normalize(),n===Ci)r[5].setComponents(u+c,g+f,d+_,R+M).normalize();else if(n===ul)r[5].setComponents(c,f,_,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ss.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const n=e.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),Ss.copy(n.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ss)}intersectsSprite(e){Ss.center.set(0,0,0);const n=xw.distanceTo(e.center);return Ss.radius=.7071067811865476+n,Ss.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ss)}intersectsSphere(e){const n=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(n[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){const n=this.planes;for(let i=0;i<6;i++){const r=n[i];if(gc.x=r.normal.x>0?e.max.x:e.min.x,gc.y=r.normal.y>0?e.max.y:e.min.y,gc.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(gc)<0)return!1}return!0}containsPoint(e){const n=this.planes;for(let i=0;i<6;i++)if(n[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const Lg=new Ft;class sm{constructor(){this.coordinateSystem=Ci,this._frustums=[],this._count=0}setFromArrayCamera(e){const n=e.cameras,i=this._frustums;for(let r=0;r<n.length;r++){const s=n[r];Lg.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),i[r]===void 0&&(i[r]=new fl),i[r].setFromProjectionMatrix(Lg,s.coordinateSystem,s.reversedDepth)}return this._count=n.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsBox(e))return!0;return!1}containsPoint(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const n=this._frustums,i=e._frustums;for(let r=0;r<e._count;r++)n[r]===void 0&&(n[r]=new fl),n[r].copy(i[r]);return this._count=e._count,this}clone(){return new sm().copy(this)}}class T1 extends In{constructor(e=[],n=Wa,i,r,s,a,l,c,u,h){super(e,n,i,r,s,a,l,c,u,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class $a extends In{constructor(e,n,i=Ji,r,s,a,l=mn,c=mn,u,h=ns,p=1){if(h!==ns&&h!==Vr)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:e,height:n,depth:p};super(f,r,s,a,l,c,h,i,u),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new im(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const n=super.toJSON(e);return n.compareFunction=this.compareFunction,n}}class b1 extends $a{constructor(e,n=Ji,i=Wa,r,s,a=mn,l=mn,c,u=ns){const h={width:e,height:e,depth:1},p=[h,h,h,h,h,h];super(e,e,n,i,r,s,a,l,c,u),this.image=p,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class A1 extends In{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class ls extends vi{constructor(e=1,n=1,i=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:n,depth:i,widthSegments:r,heightSegments:s,depthSegments:a};const l=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);const c=[],u=[],h=[],p=[];let f=0,g=0;y("z","y","x",-1,-1,i,n,e,a,s,0),y("z","y","x",1,-1,i,n,-e,a,s,1),y("x","z","y",1,1,e,i,n,r,a,2),y("x","z","y",1,-1,e,i,-n,r,a,3),y("x","y","z",1,-1,e,n,i,r,s,4),y("x","y","z",-1,-1,e,n,-i,r,s,5),this.setIndex(c),this.setAttribute("position",new At(u,3)),this.setAttribute("normal",new At(h,3)),this.setAttribute("uv",new At(p,2));function y(T,_,d,m,S,M,R,A,x,w,L){const P=M/x,U=R/w,j=M/2,Q=R/2,I=A/2,K=x+1,q=w+1;let W=0,V=0;const F=new Y;for(let X=0;X<q;X++){const Z=X*U-Q;for(let ue=0;ue<K;ue++){const C=ue*P-j;F[T]=C*m,F[_]=Z*S,F[d]=I,u.push(F.x,F.y,F.z),F[T]=0,F[_]=0,F[d]=A>0?1:-1,h.push(F.x,F.y,F.z),p.push(ue/x),p.push(1-X/w),W+=1}}for(let X=0;X<w;X++)for(let Z=0;Z<x;Z++){const ue=f+Z+K*X,C=f+Z+K*(X+1),O=f+(Z+1)+K*(X+1),ee=f+(Z+1)+K*X;c.push(ue,C,ee),c.push(C,O,ee),V+=6}l.addGroup(g,V,L),g+=V,f+=W}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ls(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class am extends vi{constructor(e=1,n=32,i=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:n,thetaStart:i,thetaLength:r},n=Math.max(3,n);const s=[],a=[],l=[],c=[],u=new Y,h=new Je;a.push(0,0,0),l.push(0,0,1),c.push(.5,.5);for(let p=0,f=3;p<=n;p++,f+=3){const g=i+p/n*r;u.x=e*Math.cos(g),u.y=e*Math.sin(g),a.push(u.x,u.y,u.z),l.push(0,0,1),h.x=(a[f]/e+1)/2,h.y=(a[f+1]/e+1)/2,c.push(h.x,h.y)}for(let p=1;p<=n;p++)s.push(p,p+1,0);this.setIndex(s),this.setAttribute("position",new At(a,3)),this.setAttribute("normal",new At(l,3)),this.setAttribute("uv",new At(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new am(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class vn extends vi{constructor(e=1,n=1,i=1,r=32,s=1,a=!1,l=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:n,height:i,radialSegments:r,heightSegments:s,openEnded:a,thetaStart:l,thetaLength:c};const u=this;r=Math.floor(r),s=Math.floor(s);const h=[],p=[],f=[],g=[];let y=0;const T=[],_=i/2;let d=0;m(),a===!1&&(e>0&&S(!0),n>0&&S(!1)),this.setIndex(h),this.setAttribute("position",new At(p,3)),this.setAttribute("normal",new At(f,3)),this.setAttribute("uv",new At(g,2));function m(){const M=new Y,R=new Y;let A=0;const x=(n-e)/i;for(let w=0;w<=s;w++){const L=[],P=w/s,U=P*(n-e)+e;for(let j=0;j<=r;j++){const Q=j/r,I=Q*c+l,K=Math.sin(I),q=Math.cos(I);R.x=U*K,R.y=-P*i+_,R.z=U*q,p.push(R.x,R.y,R.z),M.set(K,x,q).normalize(),f.push(M.x,M.y,M.z),g.push(Q,1-P),L.push(y++)}T.push(L)}for(let w=0;w<r;w++)for(let L=0;L<s;L++){const P=T[L][w],U=T[L+1][w],j=T[L+1][w+1],Q=T[L][w+1];(e>0||L!==0)&&(h.push(P,U,Q),A+=3),(n>0||L!==s-1)&&(h.push(U,j,Q),A+=3)}u.addGroup(d,A,0),d+=A}function S(M){const R=y,A=new Je,x=new Y;let w=0;const L=M===!0?e:n,P=M===!0?1:-1;for(let j=1;j<=r;j++)p.push(0,_*P,0),f.push(0,P,0),g.push(.5,.5),y++;const U=y;for(let j=0;j<=r;j++){const I=j/r*c+l,K=Math.cos(I),q=Math.sin(I);x.x=L*q,x.y=_*P,x.z=L*K,p.push(x.x,x.y,x.z),f.push(0,P,0),A.x=K*.5+.5,A.y=q*.5*P+.5,g.push(A.x,A.y),y++}for(let j=0;j<r;j++){const Q=R+j,I=U+j;M===!0?h.push(I,I+1,Q):h.push(I+1,I,Q),w+=3}u.addGroup(d,w,M===!0?1:2),d+=w}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new vn(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class om extends vn{constructor(e=1,n=1,i=32,r=1,s=!1,a=0,l=Math.PI*2){super(0,e,n,i,r,s,a,l),this.type="ConeGeometry",this.parameters={radius:e,height:n,radialSegments:i,heightSegments:r,openEnded:s,thetaStart:a,thetaLength:l}}static fromJSON(e){return new om(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class lm extends vi{constructor(e=[],n=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:n,radius:i,detail:r};const s=[],a=[];l(r),u(i),h(),this.setAttribute("position",new At(s,3)),this.setAttribute("normal",new At(s.slice(),3)),this.setAttribute("uv",new At(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function l(m){const S=new Y,M=new Y,R=new Y;for(let A=0;A<n.length;A+=3)g(n[A+0],S),g(n[A+1],M),g(n[A+2],R),c(S,M,R,m)}function c(m,S,M,R){const A=R+1,x=[];for(let w=0;w<=A;w++){x[w]=[];const L=m.clone().lerp(M,w/A),P=S.clone().lerp(M,w/A),U=A-w;for(let j=0;j<=U;j++)j===0&&w===A?x[w][j]=L:x[w][j]=L.clone().lerp(P,j/U)}for(let w=0;w<A;w++)for(let L=0;L<2*(A-w)-1;L++){const P=Math.floor(L/2);L%2===0?(f(x[w][P+1]),f(x[w+1][P]),f(x[w][P])):(f(x[w][P+1]),f(x[w+1][P+1]),f(x[w+1][P]))}}function u(m){const S=new Y;for(let M=0;M<s.length;M+=3)S.x=s[M+0],S.y=s[M+1],S.z=s[M+2],S.normalize().multiplyScalar(m),s[M+0]=S.x,s[M+1]=S.y,s[M+2]=S.z}function h(){const m=new Y;for(let S=0;S<s.length;S+=3){m.x=s[S+0],m.y=s[S+1],m.z=s[S+2];const M=_(m)/2/Math.PI+.5,R=d(m)/Math.PI+.5;a.push(M,1-R)}y(),p()}function p(){for(let m=0;m<a.length;m+=6){const S=a[m+0],M=a[m+2],R=a[m+4],A=Math.max(S,M,R),x=Math.min(S,M,R);A>.9&&x<.1&&(S<.2&&(a[m+0]+=1),M<.2&&(a[m+2]+=1),R<.2&&(a[m+4]+=1))}}function f(m){s.push(m.x,m.y,m.z)}function g(m,S){const M=m*3;S.x=e[M+0],S.y=e[M+1],S.z=e[M+2]}function y(){const m=new Y,S=new Y,M=new Y,R=new Y,A=new Je,x=new Je,w=new Je;for(let L=0,P=0;L<s.length;L+=9,P+=6){m.set(s[L+0],s[L+1],s[L+2]),S.set(s[L+3],s[L+4],s[L+5]),M.set(s[L+6],s[L+7],s[L+8]),A.set(a[P+0],a[P+1]),x.set(a[P+2],a[P+3]),w.set(a[P+4],a[P+5]),R.copy(m).add(S).add(M).divideScalar(3);const U=_(R);T(A,P+0,m,U),T(x,P+2,S,U),T(w,P+4,M,U)}}function T(m,S,M,R){R<0&&m.x===1&&(a[S]=m.x-1),M.x===0&&M.z===0&&(a[S]=R/2/Math.PI+.5)}function _(m){return Math.atan2(m.z,-m.x)}function d(m){return Math.atan2(-m.y,Math.sqrt(m.x*m.x+m.z*m.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new lm(e.vertices,e.indices,e.radius,e.detail)}}class cm extends lm{constructor(e=1,n=0){const i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],r=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,r,e,n),this.type="OctahedronGeometry",this.parameters={radius:e,detail:n}}static fromJSON(e){return new cm(e.radius,e.detail)}}class eo extends vi{constructor(e=1,n=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:n,widthSegments:i,heightSegments:r};const s=e/2,a=n/2,l=Math.floor(i),c=Math.floor(r),u=l+1,h=c+1,p=e/l,f=n/c,g=[],y=[],T=[],_=[];for(let d=0;d<h;d++){const m=d*f-a;for(let S=0;S<u;S++){const M=S*p-s;y.push(M,-m,0),T.push(0,0,1),_.push(S/l),_.push(1-d/c)}}for(let d=0;d<c;d++)for(let m=0;m<l;m++){const S=m+u*d,M=m+u*(d+1),R=m+1+u*(d+1),A=m+1+u*d;g.push(S,M,A),g.push(M,R,A)}this.setIndex(g),this.setAttribute("position",new At(y,3)),this.setAttribute("normal",new At(T,3)),this.setAttribute("uv",new At(_,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new eo(e.width,e.height,e.widthSegments,e.heightSegments)}}class zs extends vi{constructor(e=1,n=32,i=16,r=0,s=Math.PI*2,a=0,l=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:n,heightSegments:i,phiStart:r,phiLength:s,thetaStart:a,thetaLength:l},n=Math.max(3,Math.floor(n)),i=Math.max(2,Math.floor(i));const c=Math.min(a+l,Math.PI);let u=0;const h=[],p=new Y,f=new Y,g=[],y=[],T=[],_=[];for(let d=0;d<=i;d++){const m=[],S=d/i,M=a+S*l,R=e*Math.cos(M),A=Math.sqrt(e*e-R*R);let x=0;d===0&&a===0?x=.5/n:d===i&&c===Math.PI&&(x=-.5/n);for(let w=0;w<=n;w++){const L=w/n,P=r+L*s;p.x=-A*Math.cos(P),p.y=R,p.z=A*Math.sin(P),y.push(p.x,p.y,p.z),f.copy(p).normalize(),T.push(f.x,f.y,f.z),_.push(L+x,1-S),m.push(u++)}h.push(m)}for(let d=0;d<i;d++)for(let m=0;m<n;m++){const S=h[d][m+1],M=h[d][m],R=h[d+1][m],A=h[d+1][m+1];(d!==0||a>0)&&g.push(S,M,A),(d!==i-1||c<Math.PI)&&g.push(M,R,A)}this.setIndex(g),this.setAttribute("position",new At(y,3)),this.setAttribute("normal",new At(T,3)),this.setAttribute("uv",new At(_,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new zs(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class hl extends vi{constructor(e=1,n=.4,i=12,r=48,s=Math.PI*2,a=0,l=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:n,radialSegments:i,tubularSegments:r,arc:s,thetaStart:a,thetaLength:l},i=Math.floor(i),r=Math.floor(r);const c=[],u=[],h=[],p=[],f=new Y,g=new Y,y=new Y;for(let T=0;T<=i;T++){const _=a+T/i*l;for(let d=0;d<=r;d++){const m=d/r*s;g.x=(e+n*Math.cos(_))*Math.cos(m),g.y=(e+n*Math.cos(_))*Math.sin(m),g.z=n*Math.sin(_),u.push(g.x,g.y,g.z),f.x=e*Math.cos(m),f.y=e*Math.sin(m),y.subVectors(g,f).normalize(),h.push(y.x,y.y,y.z),p.push(d/r),p.push(T/i)}}for(let T=1;T<=i;T++)for(let _=1;_<=r;_++){const d=(r+1)*T+_-1,m=(r+1)*(T-1)+_-1,S=(r+1)*(T-1)+_,M=(r+1)*T+_;c.push(d,m,M),c.push(m,S,M)}this.setIndex(c),this.setAttribute("position",new At(u,3)),this.setAttribute("normal",new At(h,3)),this.setAttribute("uv",new At(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new hl(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}function qa(t){const e={};for(const n in t){e[n]={};for(const i in t[n]){const r=t[n][i];if(Dg(r))r.isRenderTargetTexture?(Ge("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[n][i]=null):e[n][i]=r.clone();else if(Array.isArray(r))if(Dg(r[0])){const s=[];for(let a=0,l=r.length;a<l;a++)s[a]=r[a].clone();e[n][i]=s}else e[n][i]=r.slice();else e[n][i]=r}}return e}function Nn(t){const e={};for(let n=0;n<t.length;n++){const i=qa(t[n]);for(const r in i)e[r]=i[r]}return e}function Dg(t){return t&&(t.isColor||t.isMatrix3||t.isMatrix4||t.isVector2||t.isVector3||t.isVector4||t.isTexture||t.isQuaternion)}function vw(t){const e=[];for(let n=0;n<t.length;n++)e.push(t[n].clone());return e}function R1(t){const e=t.getRenderTarget();return e===null?t.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:st.workingColorSpace}const _w={clone:qa,merge:Nn};var yw=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Sw=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Bs extends Ml{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=yw,this.fragmentShader=Sw,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=qa(e.uniforms),this.uniformsGroups=vw(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const n=super.toJSON(e);n.glslVersion=this.glslVersion,n.uniforms={};for(const r in this.uniforms){const a=this.uniforms[r].value;a&&a.isTexture?n.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?n.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?n.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?n.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?n.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?n.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?n.uniforms[r]={type:"m4",value:a.toArray()}:n.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(n.extensions=i),n}fromJSON(e,n){if(super.fromJSON(e,n),e.uniforms!==void 0)for(const i in e.uniforms){const r=e.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=n[r.value]||null;break;case"c":this.uniforms[i].value=new Ze().setHex(r.value);break;case"v2":this.uniforms[i].value=new Je().fromArray(r.value);break;case"v3":this.uniforms[i].value=new Y().fromArray(r.value);break;case"v4":this.uniforms[i].value=new Ut().fromArray(r.value);break;case"m3":this.uniforms[i].value=new $e().fromArray(r.value);break;case"m4":this.uniforms[i].value=new Ft().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class Mw extends Bs{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Ws extends Ml{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ze(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ze(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Vh,this.normalScale=new Je(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new is,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class El extends Ws{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Je(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return et(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(n){this.ior=(1+.4*n)/(1-.4*n)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Ze(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ze(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ze(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Da('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Da('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class Ew extends Ml{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=y2,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class ww extends Ml{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class Vu extends xn{static registerNode(e){this.prototype._lightNode=e}constructor(e,n=1){super(),this.isLight=!0,this.type="Light",this.color=new Ze(e),this.intensity=n}copy(e,n){return super.copy(e,n),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const n=super.toJSON(e);return n.object.color=this.color.getHex(),n.object.intensity=this.intensity,n}}class Tw extends Vu{constructor(e,n,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(xn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ze(n)}copy(e,n){return super.copy(e,n),this.groundColor.copy(e.groundColor),this}toJSON(e){const n=super.toJSON(e);return n.object.groundColor=this.groundColor.getHex(),n}}const Xd=new Ft,Ig=new Y,Ug=new Y;class C1{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Je(512,512),this.mapType=ri,this.map=null,this.mapPass=null,this.matrix=new Ft,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new fl,this._frameExtents=new Je(1,1),this._viewportCount=1,this._viewports=[new Ut(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const n=this.camera;Ig.setFromMatrixPosition(e.matrixWorld),n.position.copy(Ig),Ug.setFromMatrixPosition(e.target.matrixWorld),n.lookAt(Ug),n.updateMatrixWorld(),this._updateMatrix(n,this.matrix,this._frustum)}_updateMatrix(e,n,i,r){Xd.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(Xd,e.coordinateSystem,e.reversedDepth);const s=this._frameExtents,a=r?r.z/s.x:1,l=r?r.w/s.y:1,c=r?r.x/s.x:0,u=r?r.y/s.y:0;e.coordinateSystem===ul||e.reversedDepth?n.set(.5*a,0,0,.5*a+c,0,.5*l,0,.5*l+u,0,0,1,0,0,0,0,1):n.set(.5*a,0,0,.5*a+c,0,.5*l,0,.5*l+u,0,0,.5,.5,0,0,0,1),n.multiply(Xd)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const xc=new Y,vc=new Qa,zi=new Y;class N1 extends xn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ft,this.projectionMatrix=new Ft,this.projectionMatrixInverse=new Ft,this.coordinateSystem=Ci,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,n){return super.copy(e,n),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(xc,vc,zi),zi.x===1&&zi.y===1&&zi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(xc,vc,zi.set(1,1,1)).invert()}updateWorldMatrix(e,n,i=!1){super.updateWorldMatrix(e,n,i),this.matrixWorld.decompose(xc,vc,zi),zi.x===1&&zi.y===1&&zi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(xc,vc,zi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const Ir=new Y,kg=new Je,Fg=new Je;class ii extends N1{constructor(e=50,n=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const n=.5*this.getFilmHeight()/e;this.fov=dl*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Oo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return dl*2*Math.atan(Math.tan(Oo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,n,i){Ir.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ir.x,Ir.y).multiplyScalar(-e/Ir.z),Ir.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ir.x,Ir.y).multiplyScalar(-e/Ir.z)}getViewSize(e,n){return this.getViewBounds(e,kg,Fg),n.subVectors(Fg,kg)}setViewOffset(e,n,i,r,s,a){this.aspect=e/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let n=e*Math.tan(Oo*.5*this.fov)/this.zoom,i=2*n,r=this.aspect*i,s=-.5*r;const a=this.view;if(this.view!==null&&this.view.enabled){const c=a.fullWidth,u=a.fullHeight;s+=a.offsetX*r/c,n-=a.offsetY*i/u,r*=a.width/c,i*=a.height/u}const l=this.filmOffset;l!==0&&(s+=e*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,n,n-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const n=super.toJSON(e);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}}class bw extends C1{constructor(){super(new ii(90,1,.5,500)),this.isPointLightShadow=!0}}class Og extends Vu{constructor(e,n,i=0,r=2){super(e,n),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new bw}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,n){return super.copy(e,n),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const n=super.toJSON(e);return n.object.distance=this.distance,n.object.decay=this.decay,n.object.shadow=this.shadow.toJSON(),n}}class P1 extends N1{constructor(e=-1,n=1,i=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=n,this.top=i,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,n,i,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=i-e,a=i+e,l=r+n,c=r-n;if(this.view!==null&&this.view.enabled){const u=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=u*this.view.offsetX,a=s+u*this.view.width,l-=h*this.view.offsetY,c=l-h*this.view.height}this.projectionMatrix.makeOrthographic(s,a,l,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const n=super.toJSON(e);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}}class Aw extends C1{constructor(){super(new P1(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Bo extends Vu{constructor(e,n){super(e,n),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(xn.DEFAULT_UP),this.updateMatrix(),this.target=new xn,this.shadow=new Aw}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const n=super.toJSON(e);return n.object.shadow=this.shadow.toJSON(),n.object.target=this.target.uuid,n}}class Rw extends Vu{constructor(e,n){super(e,n),this.isAmbientLight=!0,this.type="AmbientLight"}}const ca=-90,ua=1;class Xh extends xn{constructor(e,n,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new ii(ca,ua,e,n);r.layers=this.layers,this.add(r);const s=new ii(ca,ua,e,n);s.layers=this.layers,this.add(s);const a=new ii(ca,ua,e,n);a.layers=this.layers,this.add(a);const l=new ii(ca,ua,e,n);l.layers=this.layers,this.add(l);const c=new ii(ca,ua,e,n);c.layers=this.layers,this.add(c);const u=new ii(ca,ua,e,n);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){const e=this.coordinateSystem,n=this.children.concat(),[i,r,s,a,l,c]=n;for(const u of n)this.remove(u);if(e===Ci)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===ul)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const u of n)this.add(u),u.updateMatrixWorld()}update(e,n){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,a,l,c,u,h]=this.children,p=e.getRenderTarget(),f=e.getActiveCubeFace(),g=e.getActiveMipmapLevel(),y=e.xr.enabled;e.xr.enabled=!1;const T=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let _=!1;e.isWebGLRenderer===!0?_=e.state.buffers.depth.getReversed():_=e.reversedDepthBuffer,e.setRenderTarget(i,0,r),_&&e.autoClear===!1&&e.clearDepth(),e.render(n,s),e.setRenderTarget(i,1,r),_&&e.autoClear===!1&&e.clearDepth(),e.render(n,a),e.setRenderTarget(i,2,r),_&&e.autoClear===!1&&e.clearDepth(),e.render(n,l),e.setRenderTarget(i,3,r),_&&e.autoClear===!1&&e.clearDepth(),e.render(n,c),e.setRenderTarget(i,4,r),_&&e.autoClear===!1&&e.clearDepth(),e.render(n,u),i.texture.mipmapsAutoUpdate=T,e.setRenderTarget(i,5,r),_&&e.autoClear===!1&&e.clearDepth(),e.render(n,h),e.setRenderTarget(p,f,g),e.xr.enabled=y,i.texture.needsPMREMUpdate=!0}}class Cw extends ii{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}class L1{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1,Ge("Clock: This module has been deprecated. Please use THREE.Timer instead.")}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const n=performance.now();e=(n-this.oldTime)/1e3,this.oldTime=n,this.elapsedTime+=e}return e}}function zg(t,e,n,i){const r=Nw(i);switch(n){case c1:return t*e;case d1:return t*e/r.components*r.byteLength;case Jp:return t*e/r.components*r.byteLength;case Os:return t*e*2/r.components*r.byteLength;case Qp:return t*e*2/r.components*r.byteLength;case u1:return t*e*3/r.components*r.byteLength;case $i:return t*e*4/r.components*r.byteLength;case em:return t*e*4/r.components*r.byteLength;case kc:case Fc:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case Oc:case zc:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case mh:case xh:return Math.max(t,16)*Math.max(e,8)/4;case ph:case gh:return Math.max(t,8)*Math.max(e,8)/2;case vh:case _h:case Sh:case Mh:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case yh:case gu:case Eh:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case wh:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case Th:return Math.floor((t+4)/5)*Math.floor((e+3)/4)*16;case bh:return Math.floor((t+4)/5)*Math.floor((e+4)/5)*16;case Ah:return Math.floor((t+5)/6)*Math.floor((e+4)/5)*16;case Rh:return Math.floor((t+5)/6)*Math.floor((e+5)/6)*16;case Ch:return Math.floor((t+7)/8)*Math.floor((e+4)/5)*16;case Nh:return Math.floor((t+7)/8)*Math.floor((e+5)/6)*16;case Ph:return Math.floor((t+7)/8)*Math.floor((e+7)/8)*16;case Lh:return Math.floor((t+9)/10)*Math.floor((e+4)/5)*16;case Dh:return Math.floor((t+9)/10)*Math.floor((e+5)/6)*16;case Ih:return Math.floor((t+9)/10)*Math.floor((e+7)/8)*16;case Uh:return Math.floor((t+9)/10)*Math.floor((e+9)/10)*16;case kh:return Math.floor((t+11)/12)*Math.floor((e+9)/10)*16;case Fh:return Math.floor((t+11)/12)*Math.floor((e+11)/12)*16;case Oh:case zh:case Bh:return Math.ceil(t/4)*Math.ceil(e/4)*16;case jh:case Hh:return Math.ceil(t/4)*Math.ceil(e/4)*8;case xu:case Gh:return Math.ceil(t/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${n} format.`)}function Nw(t){switch(t){case ri:case s1:return{byteLength:1,components:1};case cl:case a1:case Qi:return{byteLength:2,components:1};case Kp:case Zp:return{byteLength:2,components:4};case Ji:case Yp:case Xi:return{byteLength:4,components:1};case o1:case l1:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${t}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:$p}}));typeof window<"u"&&(window.__THREE__?Ge("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=$p);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function D1(){let t=null,e=!1,n=null,i=null;function r(s,a){i=t.requestAnimationFrame(r),n(s,a)}return{start:function(){e!==!0&&n!==null&&t!==null&&(i=t.requestAnimationFrame(r),e=!0)},stop:function(){t!==null&&t.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){n=s},setContext:function(s){t=s}}}function Pw(t){const e=new WeakMap;function n(l,c){const u=l.array,h=l.usage,p=u.byteLength,f=t.createBuffer();t.bindBuffer(c,f),t.bufferData(c,u,h),l.onUploadCallback();let g;if(u instanceof Float32Array)g=t.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)g=t.HALF_FLOAT;else if(u instanceof Uint16Array)l.isFloat16BufferAttribute?g=t.HALF_FLOAT:g=t.UNSIGNED_SHORT;else if(u instanceof Int16Array)g=t.SHORT;else if(u instanceof Uint32Array)g=t.UNSIGNED_INT;else if(u instanceof Int32Array)g=t.INT;else if(u instanceof Int8Array)g=t.BYTE;else if(u instanceof Uint8Array)g=t.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)g=t.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:f,type:g,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:p}}function i(l,c,u){const h=c.array,p=c.updateRanges;if(t.bindBuffer(u,l),p.length===0)t.bufferSubData(u,0,h);else{p.sort((g,y)=>g.start-y.start);let f=0;for(let g=1;g<p.length;g++){const y=p[f],T=p[g];T.start<=y.start+y.count+1?y.count=Math.max(y.count,T.start+T.count-y.start):(++f,p[f]=T)}p.length=f+1;for(let g=0,y=p.length;g<y;g++){const T=p[g];t.bufferSubData(u,T.start*h.BYTES_PER_ELEMENT,h,T.start,T.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function s(l){l.isInterleavedBufferAttribute&&(l=l.data);const c=e.get(l);c&&(t.deleteBuffer(c.buffer),e.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){const h=e.get(l);(!h||h.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}const u=e.get(l);if(u===void 0)e.set(l,n(l,c));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,l,c),u.version=l.version}}return{get:r,remove:s,update:a}}var Lw=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Dw=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Iw=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Uw=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,kw=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Fw=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ow=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,zw=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Bw=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,jw=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Hw=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Gw=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Vw=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Ww=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Xw=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,$w=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,qw=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Yw=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Kw=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Zw=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Jw=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Qw=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,eT=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,tT=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,nT=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,iT=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,rT=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,sT=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,aT=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,oT="gl_FragColor = linearToOutputTexel( gl_FragColor );",lT=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,cT=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,uT=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,dT=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,fT=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,hT=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,pT=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,mT=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,gT=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,xT=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,vT=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,_T=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,yT=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ST=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,MT=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,ET=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,wT=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,TT=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,bT=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,AT=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,RT=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,CT=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,NT=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,PT=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,LT=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,DT=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,IT=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,UT=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,kT=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,FT=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,OT=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,zT=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,BT=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,jT=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,HT=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,GT=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,VT=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,WT=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,XT=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,$T=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,qT=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,YT=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,KT=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,ZT=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,JT=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,QT=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,eb=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,tb=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,nb=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ib=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,rb=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,sb=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ab=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,ob=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,lb=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,cb=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ub=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,db=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,fb=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,hb=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,pb=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,mb=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,gb=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,xb=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,vb=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,_b=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,yb=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Sb=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Mb=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Eb=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,wb=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Tb=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,bb=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Ab=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Rb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Cb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Nb=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Pb=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Lb=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Db=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ib=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ub=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,kb=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Fb=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Ob=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,zb=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Bb=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,jb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Hb=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Gb=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Vb=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Wb=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Xb=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,$b=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,qb=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Yb=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Kb=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Zb=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Jb=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Qb=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,eA=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,tA=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,nA=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,iA=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,rA=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,sA=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,aA=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,oA=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,lA=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,cA=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,uA=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Ke={alphahash_fragment:Lw,alphahash_pars_fragment:Dw,alphamap_fragment:Iw,alphamap_pars_fragment:Uw,alphatest_fragment:kw,alphatest_pars_fragment:Fw,aomap_fragment:Ow,aomap_pars_fragment:zw,batching_pars_vertex:Bw,batching_vertex:jw,begin_vertex:Hw,beginnormal_vertex:Gw,bsdfs:Vw,iridescence_fragment:Ww,bumpmap_pars_fragment:Xw,clipping_planes_fragment:$w,clipping_planes_pars_fragment:qw,clipping_planes_pars_vertex:Yw,clipping_planes_vertex:Kw,color_fragment:Zw,color_pars_fragment:Jw,color_pars_vertex:Qw,color_vertex:eT,common:tT,defaultnormal_vertex:nT,displacementmap_pars_vertex:iT,displacementmap_vertex:rT,emissivemap_fragment:sT,emissivemap_pars_fragment:aT,colorspace_fragment:oT,colorspace_pars_fragment:lT,envmap_fragment:cT,envmap_common_pars_fragment:uT,envmap_pars_fragment:dT,envmap_pars_vertex:fT,envmap_physical_pars_fragment:ET,envmap_vertex:hT,fog_vertex:pT,fog_pars_vertex:mT,fog_fragment:gT,fog_pars_fragment:xT,gradientmap_pars_fragment:vT,lightmap_pars_fragment:_T,lights_lambert_fragment:yT,lights_lambert_pars_fragment:ST,lights_pars_begin:MT,lights_toon_fragment:wT,lights_toon_pars_fragment:TT,lights_phong_fragment:bT,lights_phong_pars_fragment:AT,lights_physical_fragment:RT,lights_physical_pars_fragment:CT,lights_fragment_begin:NT,lights_fragment_maps:PT,lights_fragment_end:LT,lightprobes_pars_fragment:DT,logdepthbuf_fragment:IT,logdepthbuf_pars_fragment:UT,logdepthbuf_pars_vertex:kT,logdepthbuf_vertex:FT,map_fragment:OT,map_pars_fragment:zT,map_particle_fragment:BT,map_particle_pars_fragment:jT,metalnessmap_fragment:HT,metalnessmap_pars_fragment:GT,morphinstance_vertex:VT,morphcolor_vertex:WT,morphnormal_vertex:XT,morphtarget_pars_vertex:$T,morphtarget_vertex:qT,normal_fragment_begin:YT,normal_fragment_maps:KT,normal_pars_fragment:ZT,normal_pars_vertex:JT,normal_vertex:QT,normalmap_pars_fragment:eb,clearcoat_normal_fragment_begin:tb,clearcoat_normal_fragment_maps:nb,clearcoat_pars_fragment:ib,iridescence_pars_fragment:rb,opaque_fragment:sb,packing:ab,premultiplied_alpha_fragment:ob,project_vertex:lb,dithering_fragment:cb,dithering_pars_fragment:ub,roughnessmap_fragment:db,roughnessmap_pars_fragment:fb,shadowmap_pars_fragment:hb,shadowmap_pars_vertex:pb,shadowmap_vertex:mb,shadowmask_pars_fragment:gb,skinbase_vertex:xb,skinning_pars_vertex:vb,skinning_vertex:_b,skinnormal_vertex:yb,specularmap_fragment:Sb,specularmap_pars_fragment:Mb,tonemapping_fragment:Eb,tonemapping_pars_fragment:wb,transmission_fragment:Tb,transmission_pars_fragment:bb,uv_pars_fragment:Ab,uv_pars_vertex:Rb,uv_vertex:Cb,worldpos_vertex:Nb,background_vert:Pb,background_frag:Lb,backgroundCube_vert:Db,backgroundCube_frag:Ib,cube_vert:Ub,cube_frag:kb,depth_vert:Fb,depth_frag:Ob,distance_vert:zb,distance_frag:Bb,equirect_vert:jb,equirect_frag:Hb,linedashed_vert:Gb,linedashed_frag:Vb,meshbasic_vert:Wb,meshbasic_frag:Xb,meshlambert_vert:$b,meshlambert_frag:qb,meshmatcap_vert:Yb,meshmatcap_frag:Kb,meshnormal_vert:Zb,meshnormal_frag:Jb,meshphong_vert:Qb,meshphong_frag:eA,meshphysical_vert:tA,meshphysical_frag:nA,meshtoon_vert:iA,meshtoon_frag:rA,points_vert:sA,points_frag:aA,shadow_vert:oA,shadow_frag:lA,sprite_vert:cA,sprite_frag:uA},Re={common:{diffuse:{value:new Ze(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new $e},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new $e}},envmap:{envMap:{value:null},envMapRotation:{value:new $e},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new $e}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new $e}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new $e},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new $e},normalScale:{value:new Je(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new $e},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new $e}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new $e}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new $e}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ze(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ze(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0},uvTransform:{value:new $e}},sprite:{diffuse:{value:new Ze(16777215)},opacity:{value:1},center:{value:new Je(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new $e},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0}}},Gi={basic:{uniforms:Nn([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.fog]),vertexShader:Ke.meshbasic_vert,fragmentShader:Ke.meshbasic_frag},lambert:{uniforms:Nn([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,Re.lights,{emissive:{value:new Ze(0)},envMapIntensity:{value:1}}]),vertexShader:Ke.meshlambert_vert,fragmentShader:Ke.meshlambert_frag},phong:{uniforms:Nn([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,Re.lights,{emissive:{value:new Ze(0)},specular:{value:new Ze(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ke.meshphong_vert,fragmentShader:Ke.meshphong_frag},standard:{uniforms:Nn([Re.common,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.roughnessmap,Re.metalnessmap,Re.fog,Re.lights,{emissive:{value:new Ze(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ke.meshphysical_vert,fragmentShader:Ke.meshphysical_frag},toon:{uniforms:Nn([Re.common,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.gradientmap,Re.fog,Re.lights,{emissive:{value:new Ze(0)}}]),vertexShader:Ke.meshtoon_vert,fragmentShader:Ke.meshtoon_frag},matcap:{uniforms:Nn([Re.common,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,{matcap:{value:null}}]),vertexShader:Ke.meshmatcap_vert,fragmentShader:Ke.meshmatcap_frag},points:{uniforms:Nn([Re.points,Re.fog]),vertexShader:Ke.points_vert,fragmentShader:Ke.points_frag},dashed:{uniforms:Nn([Re.common,Re.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ke.linedashed_vert,fragmentShader:Ke.linedashed_frag},depth:{uniforms:Nn([Re.common,Re.displacementmap]),vertexShader:Ke.depth_vert,fragmentShader:Ke.depth_frag},normal:{uniforms:Nn([Re.common,Re.bumpmap,Re.normalmap,Re.displacementmap,{opacity:{value:1}}]),vertexShader:Ke.meshnormal_vert,fragmentShader:Ke.meshnormal_frag},sprite:{uniforms:Nn([Re.sprite,Re.fog]),vertexShader:Ke.sprite_vert,fragmentShader:Ke.sprite_frag},background:{uniforms:{uvTransform:{value:new $e},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ke.background_vert,fragmentShader:Ke.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new $e}},vertexShader:Ke.backgroundCube_vert,fragmentShader:Ke.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ke.cube_vert,fragmentShader:Ke.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ke.equirect_vert,fragmentShader:Ke.equirect_frag},distance:{uniforms:Nn([Re.common,Re.displacementmap,{referencePosition:{value:new Y},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ke.distance_vert,fragmentShader:Ke.distance_frag},shadow:{uniforms:Nn([Re.lights,Re.fog,{color:{value:new Ze(0)},opacity:{value:1}}]),vertexShader:Ke.shadow_vert,fragmentShader:Ke.shadow_frag}};Gi.physical={uniforms:Nn([Gi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new $e},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new $e},clearcoatNormalScale:{value:new Je(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new $e},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new $e},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new $e},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new $e},sheen:{value:0},sheenColor:{value:new Ze(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new $e},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new $e},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new $e},transmissionSamplerSize:{value:new Je},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new $e},attenuationDistance:{value:0},attenuationColor:{value:new Ze(0)},specularColor:{value:new Ze(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new $e},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new $e},anisotropyVector:{value:new Je},anisotropyMap:{value:null},anisotropyMapTransform:{value:new $e}}]),vertexShader:Ke.meshphysical_vert,fragmentShader:Ke.meshphysical_frag};const _c={r:0,b:0,g:0},dA=new Ft,I1=new $e;I1.set(-1,0,0,0,1,0,0,0,1);function fA(t,e,n,i,r,s){const a=new Ze(0);let l=r===!0?0:1,c,u,h=null,p=0,f=null;function g(m){let S=m.isScene===!0?m.background:null;if(S&&S.isTexture){const M=m.backgroundBlurriness>0;S=e.get(S,M)}return S}function y(m){let S=!1;const M=g(m);M===null?_(a,l):M&&M.isColor&&(_(M,1),S=!0);const R=t.xr.getEnvironmentBlendMode();R==="additive"?n.buffers.color.setClear(0,0,0,1,s):R==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,s),(t.autoClear||S)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil))}function T(m,S){const M=g(S);M&&M.isCubeTexture?(u===void 0&&(u=new tt(new ls(1,1,1),new Bs({name:"BackgroundCubeMaterial",uniforms:qa(Gi.backgroundCube.uniforms),vertexShader:Gi.backgroundCube.vertexShader,fragmentShader:Gi.backgroundCube.fragmentShader,side:Dn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(R,A,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),u.material.uniforms.envMap.value=M,u.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(dA.makeRotationFromEuler(S.backgroundRotation)).transpose(),M.isRenderTargetTexture===!1&&u.material.uniforms.backgroundRotation.value.premultiply(I1),u.material.toneMapped=st.getTransfer(M.colorSpace)!==_t,(h!==M||p!==M.version||f!==t.toneMapping)&&(u.material.needsUpdate=!0,h=M,p=M.version,f=t.toneMapping),u.layers.enableAll(),m.unshift(u,u.geometry,u.material,0,0,null)):M&&M.isTexture&&(c===void 0&&(c=new tt(new eo(2,2),new Bs({name:"BackgroundMaterial",uniforms:qa(Gi.background.uniforms),vertexShader:Gi.background.vertexShader,fragmentShader:Gi.background.fragmentShader,side:Fs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=M,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.toneMapped=st.getTransfer(M.colorSpace)!==_t,M.matrixAutoUpdate===!0&&M.updateMatrix(),c.material.uniforms.uvTransform.value.copy(M.matrix),(h!==M||p!==M.version||f!==t.toneMapping)&&(c.material.needsUpdate=!0,h=M,p=M.version,f=t.toneMapping),c.layers.enableAll(),m.unshift(c,c.geometry,c.material,0,0,null))}function _(m,S){m.getRGB(_c,R1(t)),n.buffers.color.setClear(_c.r,_c.g,_c.b,S,s)}function d(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(m,S=1){a.set(m),l=S,_(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(m){l=m,_(a,l)},render:y,addToRenderList:T,dispose:d}}function hA(t,e){const n=t.getParameter(t.MAX_VERTEX_ATTRIBS),i={},r=f(null);let s=r,a=!1;function l(U,j,Q,I,K){let q=!1;const W=p(U,I,Q,j);s!==W&&(s=W,u(s.object)),q=g(U,I,Q,K),q&&y(U,I,Q,K),K!==null&&e.update(K,t.ELEMENT_ARRAY_BUFFER),(q||a)&&(a=!1,M(U,j,Q,I),K!==null&&t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,e.get(K).buffer))}function c(){return t.createVertexArray()}function u(U){return t.bindVertexArray(U)}function h(U){return t.deleteVertexArray(U)}function p(U,j,Q,I){const K=I.wireframe===!0;let q=i[j.id];q===void 0&&(q={},i[j.id]=q);const W=U.isInstancedMesh===!0?U.id:0;let V=q[W];V===void 0&&(V={},q[W]=V);let F=V[Q.id];F===void 0&&(F={},V[Q.id]=F);let X=F[K];return X===void 0&&(X=f(c()),F[K]=X),X}function f(U){const j=[],Q=[],I=[];for(let K=0;K<n;K++)j[K]=0,Q[K]=0,I[K]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:j,enabledAttributes:Q,attributeDivisors:I,object:U,attributes:{},index:null}}function g(U,j,Q,I){const K=s.attributes,q=j.attributes;let W=0;const V=Q.getAttributes();for(const F in V)if(V[F].location>=0){const Z=K[F];let ue=q[F];if(ue===void 0&&(F==="instanceMatrix"&&U.instanceMatrix&&(ue=U.instanceMatrix),F==="instanceColor"&&U.instanceColor&&(ue=U.instanceColor)),Z===void 0||Z.attribute!==ue||ue&&Z.data!==ue.data)return!0;W++}return s.attributesNum!==W||s.index!==I}function y(U,j,Q,I){const K={},q=j.attributes;let W=0;const V=Q.getAttributes();for(const F in V)if(V[F].location>=0){let Z=q[F];Z===void 0&&(F==="instanceMatrix"&&U.instanceMatrix&&(Z=U.instanceMatrix),F==="instanceColor"&&U.instanceColor&&(Z=U.instanceColor));const ue={};ue.attribute=Z,Z&&Z.data&&(ue.data=Z.data),K[F]=ue,W++}s.attributes=K,s.attributesNum=W,s.index=I}function T(){const U=s.newAttributes;for(let j=0,Q=U.length;j<Q;j++)U[j]=0}function _(U){d(U,0)}function d(U,j){const Q=s.newAttributes,I=s.enabledAttributes,K=s.attributeDivisors;Q[U]=1,I[U]===0&&(t.enableVertexAttribArray(U),I[U]=1),K[U]!==j&&(t.vertexAttribDivisor(U,j),K[U]=j)}function m(){const U=s.newAttributes,j=s.enabledAttributes;for(let Q=0,I=j.length;Q<I;Q++)j[Q]!==U[Q]&&(t.disableVertexAttribArray(Q),j[Q]=0)}function S(U,j,Q,I,K,q,W){W===!0?t.vertexAttribIPointer(U,j,Q,K,q):t.vertexAttribPointer(U,j,Q,I,K,q)}function M(U,j,Q,I){T();const K=I.attributes,q=Q.getAttributes(),W=j.defaultAttributeValues;for(const V in q){const F=q[V];if(F.location>=0){let X=K[V];if(X===void 0&&(V==="instanceMatrix"&&U.instanceMatrix&&(X=U.instanceMatrix),V==="instanceColor"&&U.instanceColor&&(X=U.instanceColor)),X!==void 0){const Z=X.normalized,ue=X.itemSize,C=e.get(X);if(C===void 0)continue;const O=C.buffer,ee=C.type,ce=C.bytesPerElement,Ce=ee===t.INT||ee===t.UNSIGNED_INT||X.gpuType===Yp;if(X.isInterleavedBufferAttribute){const Me=X.data,ze=Me.isInterleavedBuffer===!0?Me.stride:Me.itemSize,at=X.offset;if(Me.isInstancedInterleavedBuffer||Me.isInstancedBufferAttribute){for(let Fe=0;Fe<F.locationSize;Fe++)d(F.location+Fe,Me.meshPerAttribute);U.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=Me.meshPerAttribute*Me.count)}else for(let Fe=0;Fe<F.locationSize;Fe++)_(F.location+Fe);t.bindBuffer(t.ARRAY_BUFFER,O);for(let Fe=0;Fe<F.locationSize;Fe++)S(F.location+Fe,ue/F.locationSize,ee,Z,ze*ce,(at+ue/F.locationSize*Fe)*ce,Ce)}else{if(X.isInstancedBufferAttribute){for(let Me=0;Me<F.locationSize;Me++)d(F.location+Me,X.meshPerAttribute);U.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=X.meshPerAttribute*X.count)}else for(let Me=0;Me<F.locationSize;Me++)_(F.location+Me);t.bindBuffer(t.ARRAY_BUFFER,O);for(let Me=0;Me<F.locationSize;Me++)S(F.location+Me,ue/F.locationSize,ee,Z,ue*ce,ue/F.locationSize*Me*ce,Ce)}}else if(W!==void 0){const Z=W[V];if(Z!==void 0)switch(Z.length){case 2:t.vertexAttrib2fv(F.location,Z);break;case 3:t.vertexAttrib3fv(F.location,Z);break;case 4:t.vertexAttrib4fv(F.location,Z);break;default:t.vertexAttrib1fv(F.location,Z)}}}}m()}function R(){L();for(const U in i){const j=i[U];for(const Q in j){const I=j[Q];for(const K in I){const q=I[K];for(const W in q)h(q[W].object),delete q[W];delete I[K]}}delete i[U]}}function A(U){if(i[U.id]===void 0)return;const j=i[U.id];for(const Q in j){const I=j[Q];for(const K in I){const q=I[K];for(const W in q)h(q[W].object),delete q[W];delete I[K]}}delete i[U.id]}function x(U){for(const j in i){const Q=i[j];for(const I in Q){const K=Q[I];if(K[U.id]===void 0)continue;const q=K[U.id];for(const W in q)h(q[W].object),delete q[W];delete K[U.id]}}}function w(U){for(const j in i){const Q=i[j],I=U.isInstancedMesh===!0?U.id:0,K=Q[I];if(K!==void 0){for(const q in K){const W=K[q];for(const V in W)h(W[V].object),delete W[V];delete K[q]}delete Q[I],Object.keys(Q).length===0&&delete i[j]}}}function L(){P(),a=!0,s!==r&&(s=r,u(s.object))}function P(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:l,reset:L,resetDefaultState:P,dispose:R,releaseStatesOfGeometry:A,releaseStatesOfObject:w,releaseStatesOfProgram:x,initAttributes:T,enableAttribute:_,disableUnusedAttributes:m}}function pA(t,e,n){let i;function r(c){i=c}function s(c,u){t.drawArrays(i,c,u),n.update(u,i,1)}function a(c,u,h){h!==0&&(t.drawArraysInstanced(i,c,u,h),n.update(u,i,h))}function l(c,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,u,0,h);let f=0;for(let g=0;g<h;g++)f+=u[g];n.update(f,i,1)}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=l}function mA(t,e,n,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const x=e.get("EXT_texture_filter_anisotropic");r=t.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(x){return!(x!==$i&&i.convert(x)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(x){const w=x===Qi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==ri&&x!==Xi&&!w&&i.convert(x)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_TYPE))}function c(x){if(x==="highp"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.HIGH_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.MEDIUM_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=n.precision!==void 0?n.precision:"highp";const h=c(u);h!==u&&(Ge("WebGLRenderer:",u,"not supported, using",h,"instead."),u=h);const p=n.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=n.logarithmicDepthBuffer===!0&&p===!1;n.reversedDepthBuffer===!0&&p===!1&&Ge("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),n.logarithmicDepthBuffer===!0&&p===!0&&Ge("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const g=t.getParameter(t.MAX_TEXTURE_IMAGE_UNITS),y=t.getParameter(t.MAX_VERTEX_TEXTURE_IMAGE_UNITS),T=t.getParameter(t.MAX_TEXTURE_SIZE),_=t.getParameter(t.MAX_CUBE_MAP_TEXTURE_SIZE),d=t.getParameter(t.MAX_VERTEX_ATTRIBS),m=t.getParameter(t.MAX_VERTEX_UNIFORM_VECTORS),S=t.getParameter(t.MAX_VARYING_VECTORS),M=t.getParameter(t.MAX_FRAGMENT_UNIFORM_VECTORS),R=t.getParameter(t.MAX_SAMPLES),A=t.getParameter(t.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:l,precision:u,logarithmicDepthBuffer:f,reversedDepthBuffer:p,maxTextures:g,maxVertexTextures:y,maxTextureSize:T,maxCubemapSize:_,maxAttributes:d,maxVertexUniforms:m,maxVaryings:S,maxFragmentUniforms:M,maxSamples:R,samples:A}}function gA(t){const e=this;let n=null,i=0,r=!1,s=!1;const a=new Fr,l=new $e,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(p,f){const g=p.length!==0||f||i!==0||r;return r=f,i=p.length,g},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(p,f){n=h(p,f,0)},this.setState=function(p,f,g){const y=p.clippingPlanes,T=p.clipIntersection,_=p.clipShadows,d=t.get(p);if(!r||y===null||y.length===0||s&&!_)s?h(null):u();else{const m=s?0:i,S=m*4;let M=d.clippingState||null;c.value=M,M=h(y,f,S,g);for(let R=0;R!==S;++R)M[R]=n[R];d.clippingState=M,this.numIntersection=T?this.numPlanes:0,this.numPlanes+=m}};function u(){c.value!==n&&(c.value=n,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(p,f,g,y){const T=p!==null?p.length:0;let _=null;if(T!==0){if(_=c.value,y!==!0||_===null){const d=g+T*4,m=f.matrixWorldInverse;l.getNormalMatrix(m),(_===null||_.length<d)&&(_=new Float32Array(d));for(let S=0,M=g;S!==T;++S,M+=4)a.copy(p[S]).applyMatrix4(m,l),a.normal.toArray(_,M),_[M+3]=a.constant}c.value=_,c.needsUpdate=!0}return e.numPlanes=T,e.numIntersection=0,_}}class um extends Zi{constructor(e=1,n={}){super(e,e,n),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new T1(r),this._setTextureOptions(n),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new ls(5,5,5),s=new Bs({name:"CubemapFromEquirect",uniforms:qa(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Dn,blending:La});s.uniforms.tEquirect.value=n;const a=new tt(r,s),l=n.minFilter;return n.minFilter===Gr&&(n.minFilter=Vn),new Xh(1,10,this).update(e,a),n.minFilter=l,a.geometry.dispose(),a.material.dispose(),this}clear(e,n=!0,i=!0,r=!0){const s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(n,i,r);e.setRenderTarget(s)}}const Bg=256,xA=3,vA=20,U1=256,k1=16,_A=3,yA=new Y,SA=new Ze;class pl{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Xh(1,10,null),this._boxMesh=new tt(new ls(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,n=0,i=.1,r=100,s={}){const{size:a=256,position:l=yA}=s,c=this._renderer;this._setSize(a);const u=this._allocateTarget(),h=this._getSourceTarget(!0);n>0&&(h.texture.mipmapsAutoUpdate=!1);const p=c.autoClear,f=c.autoClearColor,g=c.autoClearDepth,y=c.autoClearStencil,T=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,T===null&&(e.background=c.getClearColor(SA));const _=new Xh(i,r,h);return _.position.copy(l),_.update(c,e),c.autoClear=p,c.autoClearColor=f,c.autoClearDepth=g,c.autoClearStencil=y,e.background=T,n>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(u,n)),this._applyPMREM(u),u}fromEquirectangular(e,n=null){return this._fromTexture(e,n)}fromCubemap(e,n=null){return this._fromTexture(e,n)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Gg(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Hg(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,n){return n>0?1-Math.sqrt(1-e/n):0}_setSize(e){this._cubeSize=Math.max(Bg,g1(e))}_fromTexture(e,n){e.mapping===Wa||e.mapping===ll?this._setSize(e.image.length===0?Bg:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const i=n||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){const e=this._cubeSize,n=jg(e,!1,!1),i=Math.log2(e)-xA;for(let r=0;r<=i;r++)n.texture.mipmaps.push({width:e>>r,height:e>>r});return n.texture.name="PMREM",n.texture.isPMREMTexture=!0,n}_getSourceTarget(e=!1){const n=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==n||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=jg(n,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,n,i){const r=this._boxMesh,s=this._cubeCamera;r.material=i,s.renderTarget=e,s.activeMipmapLevel=n;const a=e.width>>n;e.viewport.set(0,0,a,a),s.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let n;e.mapping===Wa||e.mapping===ll?(this._cubemapMaterial===null&&(this._cubemapMaterial=Gg()),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Hg()),n=this._equirectMaterial),n.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,n)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=MA(),this._integrationMaterial=EA());const n=this._cubeSize,i=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;const s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(n/k1);for(let a=0;a<=i;a++){const l=pl.lodToRoughness(a,i);if(a>i-_A)s.roughness.value=l,this._renderCube(e,a,this._integrationMaterial);else{const c=l>0?Math.log2(n)+.5*Math.log2(6/(U1*Math.pow(l,4)))+.5:0;r.roughness.value=l,r.lodBias.value=c,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,n){this._blurMaterial===null&&(this._blurMaterial=wA());const i=this._blurMaterial,r=i.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(n,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._renderCube(e,0,i),r.envMap.value=e.texture,this._renderCube(s,0,i)}}function jg(t,e,n){return new um(t,{minFilter:Gr,generateMipmaps:e,type:Qi,colorSpace:vu,depthBuffer:n})}function wl(t,e,n){return new Bs({name:t,uniforms:e,vertexShader:Ke.cube_vert,fragmentShader:n,side:Dn,blending:La,depthTest:!1,depthWrite:!1})}function MA(){return wl("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${U1}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function EA(){return wl("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:k1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function wA(){return wl("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${vA}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function Hg(){return wl("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Gg(){return wl("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function TA(t){let e=new WeakMap,n=new WeakMap,i=null;function r(f,g=!1){return f==null?null:g?a(f):s(f)}function s(f){if(f&&f.isTexture){const g=f.mapping;if(g===Md||g===Ed)if(e.has(f)){const y=e.get(f).texture;return l(y,f.mapping)}else{const y=f.image;if(y&&y.height>0){const T=new um(y.height);return T.fromEquirectangularTexture(t,f),e.set(f,T),f.addEventListener("dispose",u),l(T.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){const g=f.mapping,y=g===Md||g===Ed,T=g===Wa||g===ll;if(y||T){let _=n.get(f);const d=_!==void 0?_.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==d)return i===null&&(i=new pl(t)),_=y?i.fromEquirectangular(f,_):i.fromCubemap(f,_),_.texture.pmremVersion=f.pmremVersion,n.set(f,_),_.texture;if(_!==void 0)return _.texture;{const m=f.image;return y&&m&&m.height>0||T&&m&&c(m)?(i===null&&(i=new pl(t)),_=y?i.fromEquirectangular(f):i.fromCubemap(f),_.texture.pmremVersion=f.pmremVersion,n.set(f,_),f.addEventListener("dispose",h),_.texture):null}}}return f}function l(f,g){return g===Md?f.mapping=Wa:g===Ed&&(f.mapping=ll),f}function c(f){let g=0;const y=6;for(let T=0;T<y;T++)f[T]!==void 0&&g++;return g===y}function u(f){const g=f.target;g.removeEventListener("dispose",u);const y=e.get(g);y!==void 0&&(e.delete(g),y.dispose())}function h(f){const g=f.target;g.removeEventListener("dispose",h);const y=n.get(g);y!==void 0&&(n.delete(g),y.dispose())}function p(){e=new WeakMap,n=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:p}}function bA(t){const e={};function n(i){if(e[i]!==void 0)return e[i];const r=t.getExtension(i);return e[i]=r,r}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){const r=n(i);return r===null&&Da("WebGLRenderer: "+i+" extension not supported."),r}}}function AA(t,e,n,i){const r={},s=new WeakMap,a=new FinalizationRegistry(y=>delete r[y]);function l(y){c(y.target)}function c(y){y.index!==null&&e.remove(y.index);for(const _ in y.attributes)e.remove(y.attributes[_]);y.removeEventListener("dispose",l),delete r[y.id],a.unregister(y);const T=s.get(y);T&&(e.remove(T),s.delete(y)),i.releaseStatesOfGeometry(y),y.isInstancedBufferGeometry===!0&&delete y._maxInstanceCount,n.memory.geometries--}function u(y,T){return r[T.id]!==void 0||(T.addEventListener("dispose",l),r[T.id]=new WeakRef(T),a.register(T,T.id,T),n.memory.geometries++),T}function h(y){const T=y.attributes;for(const _ in T)e.update(T[_],t.ARRAY_BUFFER)}function p(y){const T=y.index,_=y.attributes.position;let d=0;if(_===void 0)return;const m=T!==null?T.array.length:_.array.length/3-1,S=_.count>=65535?E1:M1,M=new S(Math.ceil(m/3)*6,1),R=M.array;if(T!==null){const x=T.array;d=T.version;for(let w=0,L=0;w<m;w+=3){const P=x[w+0],U=x[w+1],j=x[w+2];R[L++]=P,R[L++]=U,R[L++]=U,R[L++]=j,R[L++]=j,R[L++]=P}}else{d=_.version;for(let x=0,w=0;x<m;x+=3){const L=x+0,P=x+1,U=x+2;R[w++]=L,R[w++]=P,R[w++]=P,R[w++]=U,R[w++]=U,R[w++]=L}}M.version=d;const A=s.get(y);A&&e.remove(A),s.set(y,M)}function f(y){const T=s.get(y);if(T){const _=y.index;_!==null&&T.version<_.version&&p(y)}else p(y);return s.get(y)}function g(){for(const y in r){const T=r[y].deref();T!==void 0&&c(T)}}return{get:u,update:h,getWireframeAttribute:f,dispose:g}}function RA(t,e,n){let i;function r(p){i=p}let s,a;function l(p){s=p.type,a=p.bytesPerElement}function c(p,f){t.drawElements(i,f,s,p*a),n.update(f,i,1)}function u(p,f,g){g!==0&&(t.drawElementsInstanced(i,f,s,p*a,g),n.update(f,i,g))}function h(p,f,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,s,p,0,g);let T=0;for(let _=0;_<g;_++)T+=f[_];n.update(T,i,1)}this.setMode=r,this.setIndex=l,this.render=c,this.renderInstances=u,this.renderMultiDraw=h}function CA(t){const e={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,a,l){switch(n.calls++,a){case t.TRIANGLES:n.triangles+=l*(s/3);break;case t.LINES:n.lines+=l*(s/2);break;case t.LINE_STRIP:n.lines+=l*(s-1);break;case t.LINE_LOOP:n.lines+=l*s;break;case t.POINTS:n.points+=l*s;break;default:mt("WebGLInfo: Unknown draw mode:",a);break}}function r(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:e,render:n,programs:null,autoReset:!0,reset:r,update:i}}function NA(t,e,n){const i=new WeakMap,r=new Ut;function s(a,l,c){const u=a.morphTargetInfluences,h=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,p=h!==void 0?h.length:0;let f=i.get(l);if(f===void 0||f.count!==p){let P=function(){w.dispose(),i.delete(l),l.removeEventListener("dispose",P)};var g=P;f!==void 0&&f.texture.dispose();const y=l.morphAttributes.position!==void 0,T=l.morphAttributes.normal!==void 0,_=l.morphAttributes.color!==void 0,d=l.morphAttributes.position||[],m=l.morphAttributes.normal||[],S=l.morphAttributes.color||[];let M=0;y===!0&&(M=1),T===!0&&(M=2),_===!0&&(M=3);let R=l.attributes.position.count*M,A=1;R>e.maxTextureSize&&(A=Math.ceil(R/e.maxTextureSize),R=e.maxTextureSize);const x=new Float32Array(R*A*4*p),w=new _1(x,R,A,p);w.type=Xi,w.needsUpdate=!0;const L=M*4;for(let U=0;U<p;U++){const j=d[U],Q=m[U],I=S[U],K=R*A*4*U;for(let q=0;q<j.count;q++){const W=q*L;y===!0&&(r.fromBufferAttribute(j,q),x[K+W+0]=r.x,x[K+W+1]=r.y,x[K+W+2]=r.z,x[K+W+3]=0),T===!0&&(r.fromBufferAttribute(Q,q),x[K+W+4]=r.x,x[K+W+5]=r.y,x[K+W+6]=r.z,x[K+W+7]=0),_===!0&&(r.fromBufferAttribute(I,q),x[K+W+8]=r.x,x[K+W+9]=r.y,x[K+W+10]=r.z,x[K+W+11]=I.itemSize===4?r.w:1)}}f={count:p,texture:w,size:new Je(R,A)},i.set(l,f),l.addEventListener("dispose",P)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(t,"morphTexture",a.morphTexture,n);else{let y=0;for(let _=0;_<u.length;_++)y+=u[_];const T=l.morphTargetsRelative?1:1-y;c.getUniforms().setValue(t,"morphTargetBaseInfluence",T),c.getUniforms().setValue(t,"morphTargetInfluences",u)}c.getUniforms().setValue(t,"morphTargetsTexture",f.texture,n),c.getUniforms().setValue(t,"morphTargetsTextureSize",f.size)}return{update:s}}function PA(t,e,n,i,r){let s=new WeakMap;function a(u){const h=r.render.frame,p=u.geometry,f=e.get(u,p);if(s.get(f)!==h&&(e.update(f),s.set(f,h)),u.isInstancedMesh&&(u.hasEventListener("dispose",c)===!1&&u.addEventListener("dispose",c),s.get(u)!==h&&(n.update(u.instanceMatrix,t.ARRAY_BUFFER),u.instanceColor!==null&&n.update(u.instanceColor,t.ARRAY_BUFFER),s.set(u,h))),u.isSkinnedMesh){const g=u.skeleton;s.get(g)!==h&&(g.update(),s.set(g,h))}return f}function l(){s=new WeakMap}function c(u){const h=u.target;h.removeEventListener("dispose",c),i.releaseStatesOfObject(h),n.remove(h.instanceMatrix),h.instanceColor!==null&&n.remove(h.instanceColor)}return{update:a,dispose:l}}const LA={[J_]:"LINEAR_TONE_MAPPING",[Q_]:"REINHARD_TONE_MAPPING",[e1]:"CINEON_TONE_MAPPING",[qp]:"ACES_FILMIC_TONE_MAPPING",[n1]:"AGX_TONE_MAPPING",[i1]:"NEUTRAL_TONE_MAPPING",[t1]:"CUSTOM_TONE_MAPPING"};function DA(t,e,n,i,r,s){const a=new Zi(e,n,{type:t,depthBuffer:r,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let l=null,c=null,u=null;const h=new vi;h.setAttribute("position",new At([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new At([0,2,0,0,2,0],2));const p=new Mw({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new tt(h,p),g=new P1(-1,1,1,-1,0,1);let y=null,T=null,_=!1,d,m=null,S=[],M=!1;this.setSize=function(R,A){a.setSize(R,A),l!==null&&l.setSize(R,A),c!==null&&c.setSize(R,A);for(let x=0;x<S.length;x++){const w=S[x];w.setSize&&w.setSize(R,A)}},this.setEffects=function(R){S=R,M=S.length>0&&S[0].isRenderPass===!0;const A=a.width,x=a.height;S.length>0&&l===null&&(l=new Zi(A,x,{type:Qi,depthBuffer:!1,stencilBuffer:!1}),c=new Zi(A,x,{type:Qi,depthBuffer:!1,stencilBuffer:!1}));const w=r===!0&&S.some(L=>L.needsDepthTexture===!0);w!==(a.depthTexture!==null)&&(w===!0&&u===null&&(u=new $a(A,x),s===!0&&(u.format=Vr,u.type=Xa)),a.dispose(),a.depthTexture=w?u:null,a.resolveDepthBuffer=w,a.storeMultisampledDepthBuffer=w);for(let L=0;L<S.length;L++){const P=S[L];P.setSize&&P.setSize(A,x),w&&P.needsDepthTexture===!0&&P.setDepthTexture&&P.setDepthTexture(u)}},this.begin=function(R,A){if(_||R.toneMapping===_r&&S.length===0)return!1;if(m=A,A!==null){const x=A.width,w=A.height;(a.width!==x||a.height!==w)&&this.setSize(x,w)}return M===!1&&R.setRenderTarget(a),d=R.toneMapping,R.toneMapping=_r,!0},this.hasRenderPass=function(){return M},this.end=function(R,A){R.toneMapping=d,_=!0;let x=a,w=l;for(let L=0;L<S.length;L++){const P=S[L];P.enabled!==!1&&(P.render(R,w,x,A),P.needsSwap!==!1&&(x=w,w=w===l?c:l))}if(y!==R.outputColorSpace||T!==R.toneMapping){y=R.outputColorSpace,T=R.toneMapping,p.defines={},st.getTransfer(y)===_t&&(p.defines.SRGB_TRANSFER="");const L=LA[T];L&&(p.defines[L]=""),p.needsUpdate=!0}p.uniforms.tDiffuse.value=x.texture,R.setRenderTarget(m),R.render(f,g),m=null,_=!1},this.isCompositing=function(){return _},this.dispose=function(){a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),p.dispose()}}const F1=new In,O1=new $a(1,1),z1=new b1(1),B1=new _1,j1=new ew,H1=new T1,Vg=[],Wg=[],Xg=new Float32Array(16),$g=new Float32Array(9),qg=new Float32Array(4);function to(t,e,n){const i=t[0];if(i<=0||i>0)return t;const r=e*n;let s=Vg[r];if(s===void 0&&(s=new Float32Array(r),Vg[r]=s),e!==0){i.toArray(s,0);for(let a=1,l=0;a!==e;++a)l+=n,t[a].toArray(s,l)}return s}function ln(t,e){if(t.length!==e.length)return!1;for(let n=0,i=t.length;n<i;n++)if(t[n]!==e[n])return!1;return!0}function cn(t,e){for(let n=0,i=e.length;n<i;n++)t[n]=e[n]}function Wu(t,e){let n=Wg[e];n===void 0&&(n=new Int32Array(e),Wg[e]=n);for(let i=0;i!==e;++i)n[i]=t.allocateTextureUnit();return n}function IA(t,e){const n=this.cache;n[0]!==e&&(t.uniform1f(this.addr,e),n[0]=e)}function UA(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2f(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(ln(n,e))return;t.uniform2fv(this.addr,e),cn(n,e)}}function kA(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3f(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else if(e.r!==void 0)(n[0]!==e.r||n[1]!==e.g||n[2]!==e.b)&&(t.uniform3f(this.addr,e.r,e.g,e.b),n[0]=e.r,n[1]=e.g,n[2]=e.b);else{if(ln(n,e))return;t.uniform3fv(this.addr,e),cn(n,e)}}function FA(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4f(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(ln(n,e))return;t.uniform4fv(this.addr,e),cn(n,e)}}function OA(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(ln(n,e))return;t.uniformMatrix2fv(this.addr,!1,e),cn(n,e)}else{if(ln(n,i))return;qg.set(i),t.uniformMatrix2fv(this.addr,!1,qg),cn(n,i)}}function zA(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(ln(n,e))return;t.uniformMatrix3fv(this.addr,!1,e),cn(n,e)}else{if(ln(n,i))return;$g.set(i),t.uniformMatrix3fv(this.addr,!1,$g),cn(n,i)}}function BA(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(ln(n,e))return;t.uniformMatrix4fv(this.addr,!1,e),cn(n,e)}else{if(ln(n,i))return;Xg.set(i),t.uniformMatrix4fv(this.addr,!1,Xg),cn(n,i)}}function jA(t,e){const n=this.cache;n[0]!==e&&(t.uniform1i(this.addr,e),n[0]=e)}function HA(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2i(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(ln(n,e))return;t.uniform2iv(this.addr,e),cn(n,e)}}function GA(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3i(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(ln(n,e))return;t.uniform3iv(this.addr,e),cn(n,e)}}function VA(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4i(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(ln(n,e))return;t.uniform4iv(this.addr,e),cn(n,e)}}function WA(t,e){const n=this.cache;n[0]!==e&&(t.uniform1ui(this.addr,e),n[0]=e)}function XA(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2ui(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(ln(n,e))return;t.uniform2uiv(this.addr,e),cn(n,e)}}function $A(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3ui(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(ln(n,e))return;t.uniform3uiv(this.addr,e),cn(n,e)}}function qA(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4ui(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(ln(n,e))return;t.uniform4uiv(this.addr,e),cn(n,e)}}function Xu(t){return t.version===0&&(t.compareFunction=p1,t.needsUpdate=!0),t}function YA(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r);let s;this.type===t.SAMPLER_2D_SHADOW?s=Xu(O1):s=F1,n.setTexture2D(e||s,r)}function KA(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTexture3D(e||j1,r)}function ZA(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r);let s;this.type===t.SAMPLER_CUBE_SHADOW?s=Xu(z1):s=H1,n.setTextureCube(e||s,r)}function JA(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTexture2DArray(e||B1,r)}function QA(t){switch(t){case 5126:return IA;case 35664:return UA;case 35665:return kA;case 35666:return FA;case 35674:return OA;case 35675:return zA;case 35676:return BA;case 5124:case 35670:return jA;case 35667:case 35671:return HA;case 35668:case 35672:return GA;case 35669:case 35673:return VA;case 5125:return WA;case 36294:return XA;case 36295:return $A;case 36296:return qA;case 35678:case 36198:case 36298:case 36306:case 35682:return YA;case 35679:case 36299:case 36307:return KA;case 35680:case 36300:case 36308:case 36293:return ZA;case 36289:case 36303:case 36311:case 36292:return JA}}function eR(t,e){t.uniform1fv(this.addr,e)}function tR(t,e){const n=to(e,this.size,2);t.uniform2fv(this.addr,n)}function nR(t,e){const n=to(e,this.size,3);t.uniform3fv(this.addr,n)}function iR(t,e){const n=to(e,this.size,4);t.uniform4fv(this.addr,n)}function rR(t,e){const n=to(e,this.size,4);t.uniformMatrix2fv(this.addr,!1,n)}function sR(t,e){const n=to(e,this.size,9);t.uniformMatrix3fv(this.addr,!1,n)}function aR(t,e){const n=to(e,this.size,16);t.uniformMatrix4fv(this.addr,!1,n)}function oR(t,e){t.uniform1iv(this.addr,e)}function lR(t,e){t.uniform2iv(this.addr,e)}function cR(t,e){t.uniform3iv(this.addr,e)}function uR(t,e){t.uniform4iv(this.addr,e)}function dR(t,e){t.uniform1uiv(this.addr,e)}function fR(t,e){t.uniform2uiv(this.addr,e)}function hR(t,e){t.uniform3uiv(this.addr,e)}function pR(t,e){t.uniform4uiv(this.addr,e)}function mR(t,e,n){const i=this.cache,r=e.length,s=Wu(n,r);ln(i,s)||(t.uniform1iv(this.addr,s),cn(i,s));let a;this.type===t.SAMPLER_2D_SHADOW?a=Xu(O1):a=F1;for(let l=0;l!==r;++l)n.setTexture2D(e[l]||a,s[l])}function gR(t,e,n){const i=this.cache,r=e.length,s=Wu(n,r);ln(i,s)||(t.uniform1iv(this.addr,s),cn(i,s));for(let a=0;a!==r;++a)n.setTexture3D(e[a]||j1,s[a])}function xR(t,e,n){const i=this.cache,r=e.length,s=Wu(n,r);ln(i,s)||(t.uniform1iv(this.addr,s),cn(i,s));let a;this.type===t.SAMPLER_CUBE_SHADOW?a=Xu(z1):a=H1;for(let l=0;l!==r;++l)n.setTextureCube(e[l]||a,s[l])}function vR(t,e,n){const i=this.cache,r=e.length,s=Wu(n,r);ln(i,s)||(t.uniform1iv(this.addr,s),cn(i,s));for(let a=0;a!==r;++a)n.setTexture2DArray(e[a]||B1,s[a])}function _R(t){switch(t){case 5126:return eR;case 35664:return tR;case 35665:return nR;case 35666:return iR;case 35674:return rR;case 35675:return sR;case 35676:return aR;case 5124:case 35670:return oR;case 35667:case 35671:return lR;case 35668:case 35672:return cR;case 35669:case 35673:return uR;case 5125:return dR;case 36294:return fR;case 36295:return hR;case 36296:return pR;case 35678:case 36198:case 36298:case 36306:case 35682:return mR;case 35679:case 36299:case 36307:return gR;case 35680:case 36300:case 36308:case 36293:return xR;case 36289:case 36303:case 36311:case 36292:return vR}}class yR{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.setValue=QA(n.type)}}class SR{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=_R(n.type)}}class MR{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,n,i){const r=this.seq;for(let s=0,a=r.length;s!==a;++s){const l=r[s];l.setValue(e,n[l.id],i)}}}const $d=/(\w+)(\])?(\[|\.)?/g;function Yg(t,e){t.seq.push(e),t.map[e.id]=e}function ER(t,e,n){const i=t.name,r=i.length;for($d.lastIndex=0;;){const s=$d.exec(i),a=$d.lastIndex;let l=s[1];const c=s[2]==="]",u=s[3];if(c&&(l=l|0),u===void 0||u==="["&&a+2===r){Yg(n,u===void 0?new yR(l,t,e):new SR(l,t,e));break}else{let p=n.map[l];p===void 0&&(p=new MR(l),Yg(n,p)),n=p}}}class Bc{constructor(e,n){this.seq=[],this.map={};const i=e.getProgramParameter(n,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){const l=e.getActiveUniform(n,a),c=e.getUniformLocation(n,l.name);ER(l,c,this)}const r=[],s=[];for(const a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(a):s.push(a);r.length>0&&(this.seq=r.concat(s))}setValue(e,n,i,r){const s=this.map[n];s!==void 0&&s.setValue(e,i,r)}setOptional(e,n,i){const r=n[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,n,i,r){for(let s=0,a=n.length;s!==a;++s){const l=n[s],c=i[l.id];c.needsUpdate!==!1&&l.setValue(e,c.value,r)}}static seqWithValue(e,n){const i=[];for(let r=0,s=e.length;r!==s;++r){const a=e[r];a.id in n&&i.push(a)}return i}}function Kg(t,e,n){const i=t.createShader(e);return t.shaderSource(i,n),t.compileShader(i),i}const wR=37297;let TR=0;function bR(t,e){const n=t.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,n.length);for(let a=r;a<s;a++){const l=a+1;i.push(`${l===e?">":" "} ${l}: ${n[a]}`)}return i.join(`
`)}const Zg=new $e;function AR(t){st._getMatrix(Zg,st.workingColorSpace,t);const e=`mat3( ${Zg.elements.map(n=>n.toFixed(4))} )`;switch(st.getTransfer(t)){case _u:return[e,"LinearTransferOETF"];case _t:return[e,"sRGBTransferOETF"];default:return Ge("WebGLProgram: Unsupported color space: ",t),[e,"LinearTransferOETF"]}}function Jg(t,e,n){const i=t.getShaderParameter(e,t.COMPILE_STATUS),s=(t.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";const a=/ERROR: 0:(\d+)/.exec(s);if(a){const l=parseInt(a[1]);return n.toUpperCase()+`

`+s+`

`+bR(t.getShaderSource(e),l)}else return s}function RR(t,e){const n=AR(e);return[`vec4 ${t}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const CR={[J_]:"Linear",[Q_]:"Reinhard",[e1]:"Cineon",[qp]:"ACESFilmic",[n1]:"AgX",[i1]:"Neutral",[t1]:"Custom"};function NR(t,e){const n=CR[e];return n===void 0?(Ge("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+t+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+t+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}const yc=new Y;function PR(){st.getLuminanceCoefficients(yc);const t=yc.x.toFixed(4),e=yc.y.toFixed(4),n=yc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${t}, ${e}, ${n} );`,"	return dot( weights, rgb );","}"].join(`
`)}function LR(t){return[t.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",t.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(bo).join(`
`)}function DR(t){const e=[];for(const n in t){const i=t[n];i!==!1&&e.push("#define "+n+" "+i)}return e.join(`
`)}function IR(t,e){const n={},i=t.getProgramParameter(e,t.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const s=t.getActiveAttrib(e,r),a=s.name;let l=1;s.type===t.FLOAT_MAT2&&(l=2),s.type===t.FLOAT_MAT3&&(l=3),s.type===t.FLOAT_MAT4&&(l=4),n[a]={type:s.type,location:t.getAttribLocation(e,a),locationSize:l}}return n}function bo(t){return t!==""}function Qg(t,e){const n=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return t.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function ex(t,e){return t.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const UR=/^[ \t]*#include +<([\w\d./]+)>/gm;function $h(t){return t.replace(UR,kR)}function kR(t,e){const n=Ke[e];if(n===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return $h(n)}const FR=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function tx(t){return t.replace(FR,OR)}function OR(t,e,n,i){let r="";for(let s=parseInt(e);s<parseInt(n);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function nx(t){let e=`precision ${t.precision} float;
	precision ${t.precision} int;
	precision ${t.precision} sampler2D;
	precision ${t.precision} samplerCube;
	precision ${t.precision} sampler3D;
	precision ${t.precision} sampler2DArray;
	precision ${t.precision} sampler2DShadow;
	precision ${t.precision} samplerCubeShadow;
	precision ${t.precision} sampler2DArrayShadow;
	precision ${t.precision} isampler2D;
	precision ${t.precision} isampler3D;
	precision ${t.precision} isamplerCube;
	precision ${t.precision} isampler2DArray;
	precision ${t.precision} usampler2D;
	precision ${t.precision} usampler3D;
	precision ${t.precision} usamplerCube;
	precision ${t.precision} usampler2DArray;
	`;return t.precision==="highp"?e+=`
#define HIGH_PRECISION`:t.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:t.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}const zR={[Uc]:"SHADOWMAP_TYPE_PCF",[To]:"SHADOWMAP_TYPE_VSM"};function BR(t){return zR[t.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const jR={[ll]:"ENVMAP_MODE_REFRACTION"};function HR(t){return t.envMap===!1?"ENVMAP_MODE_REFLECTION":jR[t.envMapMode]||"ENVMAP_MODE_REFLECTION"}const GR={[Z_]:"ENVMAP_BLENDING_MULTIPLY",[x2]:"ENVMAP_BLENDING_MIX",[v2]:"ENVMAP_BLENDING_ADD"};function VR(t){return t.envMap===!1?"ENVMAP_BLENDING_NONE":GR[t.combine]||"ENVMAP_BLENDING_NONE"}function WR(t,e,n,i){const r=t.getContext(),s=n.defines;let a=n.vertexShader,l=n.fragmentShader;const c=BR(n),u=n.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=HR(n),p=VR(n),f=LR(n),g=DR(s),y=r.createProgram();let T,_,d=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(T=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g].filter(bo).join(`
`),T.length>0&&(T+=`
`),_=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g].filter(bo).join(`
`),_.length>0&&(_+=`
`)):(T=[nx(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+h:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+n.diffuseRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexNormals?"#define HAS_NORMAL":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+c:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(bo).join(`
`),_=[nx(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+u:"",n.envMap?"#define "+h:"",n.envMap?"#define "+p:"",n.envMapPMREM?"#define ENVMAP_MAX_LOD "+n.envMapMaxLod+".0":"",n.envMapPMREM?"#define ENVMAP_SIZE "+n.envMapSize+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.retroreflection?"#define USE_RETROREFLECTION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor?"#define USE_COLOR":"",n.vertexAlphas||n.batchingColor?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+c:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==_r?"#define TONE_MAPPING":"",n.toneMapping!==_r?Ke.tonemapping_pars_fragment:"",n.toneMapping!==_r?NR("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",Ke.colorspace_pars_fragment,RR("linearToOutputTexel",n.outputColorSpace),PR(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(bo).join(`
`)),a=$h(a),a=Qg(a,n),a=ex(a,n),l=$h(l),l=Qg(l,n),l=ex(l,n),a=tx(a),l=tx(l),n.isRawShaderMaterial!==!0&&(d=`#version 300 es
`,T=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+T,_=["#define varying in",n.glslVersion===pg?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===pg?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+_);const m=d+T+a,S=d+_+l,M=Kg(r,r.VERTEX_SHADER,m),R=Kg(r,r.FRAGMENT_SHADER,S);r.attachShader(y,M),r.attachShader(y,R),n.index0AttributeName!==void 0?r.bindAttribLocation(y,0,n.index0AttributeName):n.hasPositionAttribute===!0&&r.bindAttribLocation(y,0,"position"),r.linkProgram(y);function A(P){if(t.debug.checkShaderErrors){const U=r.getProgramInfoLog(y)||"",j=r.getShaderInfoLog(M)||"",Q=r.getShaderInfoLog(R)||"",I=U.trim(),K=j.trim(),q=Q.trim();let W=!0,V=!0;if(r.getProgramParameter(y,r.LINK_STATUS)===!1)if(W=!1,typeof t.debug.onShaderError=="function")t.debug.onShaderError(r,y,M,R);else{const F=Jg(r,M,"vertex"),X=Jg(r,R,"fragment");mt("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(y,r.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+I+`
`+F+`
`+X)}else I!==""?Ge("WebGLProgram: Program Info Log:",I):(K===""||q==="")&&(V=!1);V&&(P.diagnostics={runnable:W,programLog:I,vertexShader:{log:K,prefix:T},fragmentShader:{log:q,prefix:_}})}r.deleteShader(M),r.deleteShader(R),x=new Bc(r,y),w=IR(r,y)}let x;this.getUniforms=function(){return x===void 0&&A(this),x};let w;this.getAttributes=function(){return w===void 0&&A(this),w};let L=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=r.getProgramParameter(y,wR)),L},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(y),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=TR++,this.cacheKey=e,this.usedTimes=1,this.program=y,this.vertexShader=M,this.fragmentShader=R,this}let XR=0;class $R{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,n,i){const r=this._getShaderCacheForMaterial(e);return r.has(n)===!1&&(r.add(n),n.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(e){const n=this.materialCache.get(e);for(const i of n)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const n=this.materialCache;let i=n.get(e);return i===void 0&&(i=new Set,n.set(e,i)),i}_getShaderStage(e){const n=this.shaderCache;let i=n.get(e);return i===void 0&&(i=new qR(e),n.set(e,i)),i}}class qR{constructor(e){this.id=XR++,this.code=e,this.usedTimes=0}}function YR(t){return t===Os||t===gu||t===xu}function KR(t,e,n,i,r,s){const a=new y1,l=new $R,c=new Set,u=[],h=new Map,p=i.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(x){return c.add(x),x===0?"uv":`uv${x}`}function y(x,w,L,P,U,j){const Q=P.fog,I=U.geometry,K=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?P.environment:null,q=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,W=e.get(x.envMap||K,q),V=f[x.type];let F=i.precision;x.precision!==null&&(F=i.getMaxPrecision(x.precision),F!==x.precision&&Ge("WebGLProgram.getParameters:",x.precision,"not supported, using",F,"instead."));const X=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,Z=X!==void 0?X.length:0;let ue=0;I.morphAttributes.position!==void 0&&(ue=1),I.morphAttributes.normal!==void 0&&(ue=2),I.morphAttributes.color!==void 0&&(ue=3);let C,O,ee,ce;if(V){const Ee=Gi[V];C=Ee.vertexShader,O=Ee.fragmentShader}else{C=x.vertexShader,O=x.fragmentShader;const Ee=l.getVertexShaderStage(x),ft=l.getFragmentShaderStage(x);l.update(x,Ee,ft),ee=Ee.id,ce=ft.id}const Ce=t.getRenderTarget(),Me=t.state.buffers.depth.getReversed(),ze=U.isInstancedMesh===!0,at=U.isBatchedMesh===!0,Fe=!!x.map,Qe=!!x.matcap,it=!!W,We=it&&W.isPMREMTexture===!0,zt=!!x.aoMap,Rt=!!x.lightMap,Et=!!x.bumpMap&&x.wireframe===!1,Mt=!!x.normalMap,Gt=!!x.displacementMap,Lt=!!x.emissiveMap,Bt=!!x.metalnessMap,yn=!!x.roughnessMap,Jt=x.anisotropy>0,z=x.clearcoat>0,$t=x.diffuseRoughness>0,gt=x.dispersion>0,dt=x.retroreflectivity>0,we=x.iridescence>0,St=x.sheen>0,ke=x.transmission>0,Oe=Jt&&!!x.anisotropyMap,N=z&&!!x.clearcoatMap,v=z&&!!x.clearcoatNormalMap,B=z&&!!x.clearcoatRoughnessMap,le=$t&&!!x.diffuseRoughnessMap,se=we&&!!x.iridescenceMap,de=we&&!!x.iridescenceThicknessMap,he=St&&!!x.sheenColorMap,ie=St&&!!x.sheenRoughnessMap,re=!!x.specularMap,ye=!!x.specularColorMap,D=!!x.specularIntensityMap,ae=ke&&!!x.transmissionMap,ne=ke&&!!x.thicknessMap,xe=!!x.gradientMap,ge=!!x.alphaMap,ve=x.alphaTest>0,Ie=!!x.alphaHash,He=!!x.extensions;let fe=_r;x.toneMapped&&(Ce===null||Ce.isXRRenderTarget===!0)&&(fe=t.toneMapping);const Ue=We?W.isCompressedCubeTexture?W.image[0].mipmaps:W.mipmaps:null,Be={shaderID:V,shaderType:x.type,shaderName:x.name,vertexShader:C,fragmentShader:O,defines:x.defines,customVertexShaderID:ee,customFragmentShaderID:ce,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:F,batching:at,batchingColor:at&&U._colorsTexture!==null,instancing:ze,instancingColor:ze&&U.instanceColor!==null,instancingMorph:ze&&U.morphTexture!==null,outputColorSpace:Ce===null?t.outputColorSpace:Ce.isXRRenderTarget===!0?Ce.texture.colorSpace:st.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Fe,matcap:Qe,envMap:it,envMapMode:it&&W.mapping,envMapPMREM:We,envMapMaxLod:We?Ue.length-1:null,envMapSize:We?Ue[0].width:null,aoMap:zt,lightMap:Rt,bumpMap:Et,normalMap:Mt,displacementMap:Gt,emissiveMap:Lt,normalMapObjectSpace:Mt&&x.normalMapType===S2,normalMapTangentSpace:Mt&&x.normalMapType===Vh,packedNormalMap:Mt&&x.normalMapType===Vh&&YR(x.normalMap.format),metalnessMap:Bt,roughnessMap:yn,anisotropy:Jt,anisotropyMap:Oe,clearcoat:z,clearcoatMap:N,clearcoatNormalMap:v,clearcoatRoughnessMap:B,diffuseRoughness:$t,diffuseRoughnessMap:le,dispersion:gt,retroreflection:dt,iridescence:we,iridescenceMap:se,iridescenceThicknessMap:de,sheen:St,sheenColorMap:he,sheenRoughnessMap:ie,specularMap:re,specularColorMap:ye,specularIntensityMap:D,transmission:ke,transmissionMap:ae,thicknessMap:ne,gradientMap:xe,opaque:x.transparent===!1&&x.blending===Fo&&x.alphaToCoverage===!1,alphaMap:ge,alphaTest:ve,alphaHash:Ie,combine:x.combine,mapUv:Fe&&g(x.map.channel),aoMapUv:zt&&g(x.aoMap.channel),lightMapUv:Rt&&g(x.lightMap.channel),bumpMapUv:Et&&g(x.bumpMap.channel),normalMapUv:Mt&&g(x.normalMap.channel),displacementMapUv:Gt&&g(x.displacementMap.channel),emissiveMapUv:Lt&&g(x.emissiveMap.channel),metalnessMapUv:Bt&&g(x.metalnessMap.channel),roughnessMapUv:yn&&g(x.roughnessMap.channel),anisotropyMapUv:Oe&&g(x.anisotropyMap.channel),clearcoatMapUv:N&&g(x.clearcoatMap.channel),clearcoatNormalMapUv:v&&g(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:B&&g(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:le&&g(x.diffuseRoughnessMap.channel),iridescenceMapUv:se&&g(x.iridescenceMap.channel),iridescenceThicknessMapUv:de&&g(x.iridescenceThicknessMap.channel),sheenColorMapUv:he&&g(x.sheenColorMap.channel),sheenRoughnessMapUv:ie&&g(x.sheenRoughnessMap.channel),specularMapUv:re&&g(x.specularMap.channel),specularColorMapUv:ye&&g(x.specularColorMap.channel),specularIntensityMapUv:D&&g(x.specularIntensityMap.channel),transmissionMapUv:ae&&g(x.transmissionMap.channel),thicknessMapUv:ne&&g(x.thicknessMap.channel),alphaMapUv:ge&&g(x.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(Mt||Jt),vertexNormals:!!I.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!I.attributes.uv&&(Fe||ge),fog:!!Q,useFog:x.fog===!0,fogExp2:!!Q&&Q.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||I.attributes.normal===void 0&&Mt===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:Me,skinning:U.isSkinnedMesh===!0,hasPositionAttribute:I.attributes.position!==void 0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:Z,morphTextureStride:ue,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numLightProbeGrids:j.filter(Ee=>Ee.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:x.dithering,shadowMapEnabled:t.shadowMap.enabled&&L.length>0,shadowMapType:t.shadowMap.type,toneMapping:fe,decodeVideoTexture:Fe&&x.map.isVideoTexture===!0&&st.getTransfer(x.map.colorSpace)===_t,decodeVideoTextureEmissive:Lt&&x.emissiveMap.isVideoTexture===!0&&st.getTransfer(x.emissiveMap.colorSpace)===_t,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===fr,flipSided:x.side===Dn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:He&&x.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(He&&x.extensions.multiDraw===!0||at)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Be.vertexUv1s=c.has(1),Be.vertexUv2s=c.has(2),Be.vertexUv3s=c.has(3),c.clear(),Be}function T(x){const w=[];if(x.shaderID?w.push(x.shaderID):(w.push(x.customVertexShaderID),w.push(x.customFragmentShaderID)),x.defines!==void 0)for(const L in x.defines)w.push(L),w.push(x.defines[L]);return x.isRawShaderMaterial===!1&&(_(w,x),d(w,x),w.push(t.outputColorSpace)),w.push(x.customProgramCacheKey),w.join()}function _(x,w){x.push(w.precision),x.push(w.outputColorSpace),x.push(w.envMapMode),x.push(w.envMapPMREM),x.push(w.envMapMaxLod),x.push(w.envMapSize),x.push(w.mapUv),x.push(w.alphaMapUv),x.push(w.lightMapUv),x.push(w.aoMapUv),x.push(w.bumpMapUv),x.push(w.normalMapUv),x.push(w.displacementMapUv),x.push(w.emissiveMapUv),x.push(w.metalnessMapUv),x.push(w.roughnessMapUv),x.push(w.anisotropyMapUv),x.push(w.clearcoatMapUv),x.push(w.clearcoatNormalMapUv),x.push(w.clearcoatRoughnessMapUv),x.push(w.diffuseRoughnessMapUv),x.push(w.iridescenceMapUv),x.push(w.iridescenceThicknessMapUv),x.push(w.sheenColorMapUv),x.push(w.sheenRoughnessMapUv),x.push(w.specularMapUv),x.push(w.specularColorMapUv),x.push(w.specularIntensityMapUv),x.push(w.transmissionMapUv),x.push(w.thicknessMapUv),x.push(w.combine),x.push(w.fogExp2),x.push(w.sizeAttenuation),x.push(w.morphTargetsCount),x.push(w.numSunLights),x.push(w.numDirLights),x.push(w.numPointLights),x.push(w.numSpotLights),x.push(w.numSpotLightMaps),x.push(w.numHemiLights),x.push(w.numRectAreaLights),x.push(w.numSunLightShadows),x.push(w.numDirLightShadows),x.push(w.numPointLightShadows),x.push(w.numSpotLightShadows),x.push(w.numSpotLightShadowsWithMaps),x.push(w.numLightProbes),x.push(w.numLightProbeGrids),x.push(w.shadowMapType),x.push(w.toneMapping),x.push(w.numClippingPlanes),x.push(w.numClipIntersection),x.push(w.depthPacking)}function d(x,w){a.disableAll(),w.instancing&&a.enable(0),w.instancingColor&&a.enable(1),w.instancingMorph&&a.enable(2),w.matcap&&a.enable(3),w.envMap&&a.enable(4),w.normalMapObjectSpace&&a.enable(5),w.normalMapTangentSpace&&a.enable(6),w.clearcoat&&a.enable(7),w.iridescence&&a.enable(8),w.alphaTest&&a.enable(9),w.vertexColors&&a.enable(10),w.vertexAlphas&&a.enable(11),w.vertexUv1s&&a.enable(12),w.vertexUv2s&&a.enable(13),w.vertexUv3s&&a.enable(14),w.vertexTangents&&a.enable(15),w.anisotropy&&a.enable(16),w.alphaHash&&a.enable(17),w.batching&&a.enable(18),w.dispersion&&a.enable(19),w.retroreflection&&a.enable(24),w.diffuseRoughness&&a.enable(25),w.batchingColor&&a.enable(20),w.gradientMap&&a.enable(21),w.packedNormalMap&&a.enable(22),w.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),w.numLightProbeGrids>0&&a.enable(22),w.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function m(x){const w=f[x.type];let L;if(w){const P=Gi[w];L=_w.clone(P.uniforms)}else L=x.uniforms;return L}function S(x,w){let L=h.get(w);return L!==void 0?++L.usedTimes:(L=new WR(t,w,x,r),u.push(L),h.set(w,L)),L}function M(x){if(--x.usedTimes===0){const w=u.indexOf(x);u[w]=u[u.length-1],u.pop(),h.delete(x.cacheKey),x.destroy()}}function R(x){l.remove(x)}function A(){l.dispose()}return{getParameters:y,getProgramCacheKey:T,getUniforms:m,acquireProgram:S,releaseProgram:M,releaseShaderCache:R,programs:u,dispose:A}}function ZR(){let t=new WeakMap;function e(a){return t.has(a)}function n(a){let l=t.get(a);return l===void 0&&(l={},t.set(a,l)),l}function i(a){t.delete(a)}function r(a,l,c){t.get(a)[l]=c}function s(){t=new WeakMap}return{has:e,get:n,remove:i,update:r,dispose:s}}function JR(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.material.id!==e.material.id?t.material.id-e.material.id:t.materialVariant!==e.materialVariant?t.materialVariant-e.materialVariant:t.z!==e.z?t.z-e.z:t.id-e.id}function ix(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.z!==e.z?e.z-t.z:t.id-e.id}function rx(){const t=[];let e=0;const n=[],i=[],r=[];function s(){e=0,n.length=0,i.length=0,r.length=0}function a(f){let g=0;return f.isInstancedMesh&&(g+=2),f.isSkinnedMesh&&(g+=1),g}function l(f,g,y,T,_,d){let m=t[e];return m===void 0?(m={id:f.id,object:f,geometry:g,material:y,materialVariant:a(f),groupOrder:T,renderOrder:f.renderOrder,z:_,group:d},t[e]=m):(m.id=f.id,m.object=f,m.geometry=g,m.material=y,m.materialVariant=a(f),m.groupOrder=T,m.renderOrder=f.renderOrder,m.z=_,m.group=d),e++,m}function c(f,g,y,T,_,d,m){m.reversedDepth===!0&&(_=-_);const S=l(f,g,y,T,_,d);y.transmission>0?i.push(S):y.transparent===!0?r.push(S):n.push(S)}function u(f,g,y,T,_,d){const m=l(f,g,y,T,_,d);y.transmission>0?i.unshift(m):y.transparent===!0?r.unshift(m):n.unshift(m)}function h(f,g){n.length>1&&n.sort(f||JR),i.length>1&&i.sort(g||ix),r.length>1&&r.sort(g||ix)}function p(){for(let f=e,g=t.length;f<g;f++){const y=t[f];if(y.id===null)break;y.id=null,y.object=null,y.geometry=null,y.material=null,y.group=null}}return{opaque:n,transmissive:i,transparent:r,init:s,push:c,unshift:u,finish:p,sort:h}}function QR(){let t=new WeakMap;function e(i,r){const s=t.get(i);let a;return s===void 0?(a=new rx,t.set(i,[a])):r>=s.length?(a=new rx,s.push(a)):a=s[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}function eC(){const t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"SunLight":case"DirectionalLight":n={direction:new Y,color:new Ze};break;case"SpotLight":n={position:new Y,direction:new Y,color:new Ze,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new Y,color:new Ze,distance:0,decay:0};break;case"HemisphereLight":n={direction:new Y,skyColor:new Ze,groundColor:new Ze};break;case"RectAreaLight":n={color:new Ze,position:new Y,halfWidth:new Y,halfHeight:new Y};break}return t[e.id]=n,n}}}function tC(){const t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"SunLight":case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Je};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Je};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Je,shadowCameraNear:1,shadowCameraFar:1e3};break}return t[e.id]=n,n}}}let nC=0;function iC(t,e){return(e.castShadow?2:0)-(t.castShadow?2:0)+(e.map?1:0)-(t.map?1:0)}function rC(t){const e=new eC,n=tC(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)i.probe.push(new Y);const r=new Y,s=new Ft,a=new Ft;function l(u){let h=0,p=0,f=0;for(let j=0;j<9;j++)i.probe[j].set(0,0,0);let g=0,y=0,T=0,_=0,d=0,m=0,S=0,M=0,R=0,A=0,x=0,w=0,L=0,P=0;u.sort(iC);for(let j=0,Q=u.length;j<Q;j++){const I=u[j],K=I.color,q=I.intensity,W=I.distance;let V=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===Os?V=I.shadow.map.texture:V=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)h+=K.r*q,p+=K.g*q,f+=K.b*q;else if(I.isLightProbe){for(let F=0;F<9;F++)i.probe[F].addScaledVector(I.sh.coefficients[F],q);P++}else if(I.isSunLight){const F=e.get(I);if(F.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){const X=I.shadow,Z=n.get(I);Z.shadowIntensity=X.intensity,Z.shadowBias=X.bias,Z.shadowNormalBias=X.normalBias,Z.shadowRadius=X.radius,Z.shadowMapSize.copy(X.mapSize).multiply(X.getFrameExtents()),i.sunShadow[y]=Z,i.sunShadowMap[y]=V;const ue=X.getViewportCount();for(let C=0;C<ue;C++)i.sunShadowMatrix[T+C]=X.getMatrix(C),i.sunShadowCascade[T+C]=X._cascadeData[C];T+=ue,y++}i.sun[g]=F,g++}else if(I.isDirectionalLight){const F=e.get(I);if(F.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){const X=I.shadow,Z=n.get(I);Z.shadowIntensity=X.intensity,Z.shadowBias=X.bias,Z.shadowNormalBias=X.normalBias,Z.shadowRadius=X.radius,Z.shadowMapSize=X.mapSize,i.directionalShadow[_]=Z,i.directionalShadowMap[_]=V,i.directionalShadowMatrix[_]=I.shadow.matrix,R++}i.directional[_]=F,_++}else if(I.isSpotLight){const F=e.get(I);F.position.setFromMatrixPosition(I.matrixWorld),F.color.copy(K).multiplyScalar(q),F.distance=W,F.coneCos=Math.cos(I.angle),F.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),F.decay=I.decay,i.spot[m]=F;const X=I.shadow;if(I.map&&(i.spotLightMap[w]=I.map,w++,X.updateMatrices(I),I.castShadow&&L++),i.spotLightMatrix[m]=X.matrix,I.castShadow){const Z=n.get(I);Z.shadowIntensity=X.intensity,Z.shadowBias=X.bias,Z.shadowNormalBias=X.normalBias,Z.shadowRadius=X.radius,Z.shadowMapSize=X.mapSize,i.spotShadow[m]=Z,i.spotShadowMap[m]=V,x++}m++}else if(I.isRectAreaLight){const F=e.get(I);F.color.copy(K).multiplyScalar(q),F.halfWidth.set(I.width*.5,0,0),F.halfHeight.set(0,I.height*.5,0),i.rectArea[S]=F,S++}else if(I.isPointLight){const F=e.get(I);if(F.color.copy(I.color).multiplyScalar(I.intensity),F.distance=I.distance,F.decay=I.decay,I.castShadow){const X=I.shadow,Z=n.get(I);Z.shadowIntensity=X.intensity,Z.shadowBias=X.bias,Z.shadowNormalBias=X.normalBias,Z.shadowRadius=X.radius,Z.shadowMapSize=X.mapSize,Z.shadowCameraNear=X.camera.near,Z.shadowCameraFar=X.camera.far,i.pointShadow[d]=Z,i.pointShadowMap[d]=V,i.pointShadowMatrix[d]=I.shadow.matrix,A++}i.point[d]=F,d++}else if(I.isHemisphereLight){const F=e.get(I);F.skyColor.copy(I.color).multiplyScalar(q),F.groundColor.copy(I.groundColor).multiplyScalar(q),i.hemi[M]=F,M++}}S>0&&(t.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Re.LTC_FLOAT_1,i.rectAreaLTC2=Re.LTC_FLOAT_2):(i.rectAreaLTC1=Re.LTC_HALF_1,i.rectAreaLTC2=Re.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=p,i.ambient[2]=f;const U=i.hash;(U.sunLength!==g||U.directionalLength!==_||U.pointLength!==d||U.spotLength!==m||U.rectAreaLength!==S||U.hemiLength!==M||U.numSunShadows!==y||U.numDirectionalShadows!==R||U.numPointShadows!==A||U.numSpotShadows!==x||U.numSpotMaps!==w||U.numLightProbes!==P)&&(i.sun.length=g,i.directional.length=_,i.spot.length=m,i.rectArea.length=S,i.point.length=d,i.hemi.length=M,i.sunShadow.length=y,i.sunShadowMap.length=y,i.sunShadowMatrix.length=T,i.sunShadowCascade.length=T,i.directionalShadow.length=R,i.directionalShadowMap.length=R,i.directionalShadowMatrix.length=R,i.pointShadow.length=A,i.pointShadowMap.length=A,i.pointShadowMatrix.length=A,i.spotShadow.length=x,i.spotShadowMap.length=x,i.spotLightMatrix.length=x+w-L,i.spotLightMap.length=w,i.numSpotLightShadowsWithMaps=L,i.numLightProbes=P,U.sunLength=g,U.directionalLength=_,U.pointLength=d,U.spotLength=m,U.rectAreaLength=S,U.hemiLength=M,U.numSunShadows=y,U.numDirectionalShadows=R,U.numPointShadows=A,U.numSpotShadows=x,U.numSpotMaps=w,U.numLightProbes=P,i.version=nC++)}function c(u,h){let p=0,f=0,g=0,y=0,T=0,_=0;const d=h.matrixWorldInverse;for(let m=0,S=u.length;m<S;m++){const M=u[m];if(M.isSunLight){const R=i.sun[p];R.direction.setFromMatrixPosition(M.matrixWorld),R.direction.transformDirection(d),p++}else if(M.isDirectionalLight){const R=i.directional[f];R.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),R.direction.sub(r),R.direction.transformDirection(d),f++}else if(M.isSpotLight){const R=i.spot[y];R.position.setFromMatrixPosition(M.matrixWorld),R.position.applyMatrix4(d),R.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),R.direction.sub(r),R.direction.transformDirection(d),y++}else if(M.isRectAreaLight){const R=i.rectArea[T];R.position.setFromMatrixPosition(M.matrixWorld),R.position.applyMatrix4(d),a.identity(),s.copy(M.matrixWorld),s.premultiply(d),a.extractRotation(s),R.halfWidth.set(M.width*.5,0,0),R.halfHeight.set(0,M.height*.5,0),R.halfWidth.applyMatrix4(a),R.halfHeight.applyMatrix4(a),T++}else if(M.isPointLight){const R=i.point[g];R.position.setFromMatrixPosition(M.matrixWorld),R.position.applyMatrix4(d),g++}else if(M.isHemisphereLight){const R=i.hemi[_];R.direction.setFromMatrixPosition(M.matrixWorld),R.direction.transformDirection(d),_++}}}return{setup:l,setupView:c,state:i}}function sx(t){const e=new rC(t),n=[],i=[],r=[];function s(p){h.camera=p,n.length=0,i.length=0,r.length=0}function a(p){p.isLightProbeGrid?r.push(p):n.push(p)}function l(p){i.push(p)}function c(){e.setup(n),r.sort((p,f)=>p.priority-f.priority||p.id-f.id)}function u(p){e.setupView(n,p)}const h={lightsArray:n,shadowsArray:i,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:h,setupLights:c,setupLightsView:u,pushLight:a,pushShadow:l}}function sC(t){let e=new WeakMap;function n(r,s=0){const a=e.get(r);let l;return a===void 0?(l=new sx(t),e.set(r,[l])):s>=a.length?(l=new sx(t),a.push(l)):l=a[s],l}function i(){e=new WeakMap}return{get:n,dispose:i}}const aC=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,oC=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,lC=[new Y(1,0,0),new Y(-1,0,0),new Y(0,1,0),new Y(0,-1,0),new Y(0,0,1),new Y(0,0,-1)],cC=[new Y(0,-1,0),new Y(0,-1,0),new Y(0,0,1),new Y(0,0,-1),new Y(0,-1,0),new Y(0,-1,0)],ax=new Ft,yo=new Y,qd=new Y;function uC(t,e,n){let i=new fl;const r=new Je,s=new Je,a=new Ut,l=new Ew,c=new ww,u={},h=n.maxTextureSize,p={[Fs]:Dn,[Dn]:Fs,[fr]:fr},f=new Bs({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Je},radius:{value:4}},vertexShader:aC,fragmentShader:oC}),g=f.clone();g.defines.HORIZONTAL_PASS=1;const y=new vi;y.setAttribute("position",new Ps(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const T=new tt(y,f),_=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Uc;let d=this.type;this.render=function(A,x,w){if(_.enabled===!1||_.autoUpdate===!1&&_.needsUpdate===!1||A.length===0)return;this.type===q_&&(Ge("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Uc);const L=t.getRenderTarget(),P=t.getActiveCubeFace(),U=t.getActiveMipmapLevel(),j=t.state;j.setBlending(La),j.buffers.depth.getReversed()===!0?j.buffers.color.setClear(0,0,0,0):j.buffers.color.setClear(1,1,1,1),j.buffers.depth.setTest(!0),j.setScissorTest(!1);const Q=d!==this.type;Q&&x.traverse(function(I){I.material&&(Array.isArray(I.material)?I.material.forEach(K=>K.needsUpdate=!0):I.material.needsUpdate=!0)});for(let I=0,K=A.length;I<K;I++){const q=A[I],W=q.shadow;if(W===void 0){Ge("WebGLShadowMap:",q,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;r.copy(W.mapSize);const V=W.getFrameExtents();r.multiply(V),s.copy(W.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(s.x=Math.floor(h/V.x),r.x=s.x*V.x,W.mapSize.x=s.x),r.y>h&&(s.y=Math.floor(h/V.y),r.y=s.y*V.y,W.mapSize.y=s.y));const F=t.state.buffers.depth.getReversed();if(W.camera._reversedDepth=F,W.map===null||Q===!0){if(W.map!==null&&(W.map.depthTexture!==null&&(W.map.depthTexture.dispose(),W.map.depthTexture=null),W.map.dispose()),this.type===To){if(q.isPointLight){Ge("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}W.map=new Zi(r.x,r.y,{format:Os,type:Qi,minFilter:Vn,magFilter:Vn,generateMipmaps:!1}),W.map.texture.name=q.name+".shadowMap",W.map.depthTexture=new $a(r.x,r.y,Xi),W.map.depthTexture.name=q.name+".shadowMapDepth",W.map.depthTexture.format=ns,W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=mn,W.map.depthTexture.magFilter=mn}else q.isPointLight?(W.map=new um(r.x),W.map.depthTexture=new b1(r.x,Ji)):(W.map=new Zi(r.x,r.y),W.map.depthTexture=new $a(r.x,r.y,Ji)),W.map.depthTexture.name=q.name+".shadowMap",W.map.depthTexture.format=ns,this.type===Uc?(W.map.depthTexture.compareFunction=F?h1:f1,W.map.depthTexture.minFilter=Vn,W.map.depthTexture.magFilter=Vn):(W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=mn,W.map.depthTexture.magFilter=mn);W.camera.updateProjectionMatrix()}W.map.isWebGLCubeRenderTarget!==!0&&(W.map.width!==r.x||W.map.height!==r.y)&&W.map.setSize(r.x,r.y);const X=W.map.isWebGLCubeRenderTarget?6:W.getViewportCount();q.isPointLight!==!0&&W.updateMatrices(q,w);const Z=W.camera.layers.mask&4294967294?W.camera.layers:w.layers;for(let ue=0;ue<X;ue++){const C=W.getCamera(ue);if(q.isPointLight){const O=W.camera,ee=W.matrix,ce=q.distance||O.far;ce!==O.far&&(O.far=ce,O.updateProjectionMatrix()),yo.setFromMatrixPosition(q.matrixWorld),O.position.copy(yo),qd.copy(O.position),qd.add(lC[ue]),O.up.copy(cC[ue]),O.lookAt(qd),O.updateMatrixWorld(),ee.makeTranslation(-yo.x,-yo.y,-yo.z),ax.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),W._frustum.setFromProjectionMatrix(ax,O.coordinateSystem,O.reversedDepth)}if(W.map.isWebGLCubeRenderTarget)t.setRenderTarget(W.map,ue),t.clear();else{ue===0&&(t.setRenderTarget(W.map),t.clear());const O=W.getViewport(ue);a.set(s.x*O.x,s.y*O.y,s.x*O.z,s.y*O.w),j.viewport(a)}i=W.getFrustum(ue),M(x,w,C,q,Z,this.type)}W.isPointLightShadow!==!0&&this.type===To&&m(W,w),W.needsUpdate=!1}d=this.type,_.needsUpdate=!1,t.setRenderTarget(L,P,U)};function m(A,x){const w=e.update(T);f.defines.VSM_SAMPLES!==A.blurSamples&&(f.defines.VSM_SAMPLES=A.blurSamples,g.defines.VSM_SAMPLES=A.blurSamples,f.needsUpdate=!0,g.needsUpdate=!0),A.mapPass===null?A.mapPass=new Zi(r.x,r.y,{format:Os,type:Qi}):(A.mapPass.width!==A.map.width||A.mapPass.height!==A.map.height)&&A.mapPass.setSize(A.map.width,A.map.height),f.uniforms.shadow_pass.value=A.map.depthTexture,f.uniforms.resolution.value.set(A.map.width,A.map.height),f.uniforms.radius.value=A.radius,t.setRenderTarget(A.mapPass),t.clear(),t.renderBufferDirect(x,null,w,f,T,null),g.uniforms.shadow_pass.value=A.mapPass.texture,g.uniforms.resolution.value.set(A.map.width,A.map.height),g.uniforms.radius.value=A.radius,t.setRenderTarget(A.map),t.clear(),t.renderBufferDirect(x,null,w,g,T,null)}function S(A,x,w,L){let P=null;const U=w.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(U!==void 0)P=U;else if(P=w.isPointLight===!0?c:l,t.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){const j=P.uuid,Q=x.uuid;let I=u[j];I===void 0&&(I={},u[j]=I);let K=I[Q];K===void 0&&(K=P.clone(),I[Q]=K,x.addEventListener("dispose",R)),P=K}if(P.visible=x.visible,P.wireframe=x.wireframe,L===To?P.side=x.shadowSide!==null?x.shadowSide:x.side:P.side=x.shadowSide!==null?x.shadowSide:p[x.side],P.alphaMap=x.alphaMap,P.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,P.map=x.map,P.clipShadows=x.clipShadows,P.clippingPlanes=x.clippingPlanes,P.clipIntersection=x.clipIntersection,P.displacementMap=x.displacementMap,P.displacementScale=x.displacementScale,P.displacementBias=x.displacementBias,P.wireframeLinewidth=x.wireframeLinewidth,P.linewidth=x.linewidth,w.isPointLight===!0&&P.isMeshDistanceMaterial===!0){const j=t.properties.get(P);j.light=w}return P}function M(A,x,w,L,P,U){if(A.visible===!1)return;if(A.layers.test(P)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&U===To)&&(!A.frustumCulled||A.intersectsFrustum(i))){A.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,A.matrixWorld);const I=e.update(A),K=A.material;if(Array.isArray(K)){const q=I.groups;for(let W=0,V=q.length;W<V;W++){const F=q[W],X=K[F.materialIndex];if(X&&X.visible){const Z=S(A,X,L,U);A.onBeforeShadow(t,A,x,w,I,Z,F),t.renderBufferDirect(w,null,I,Z,A,F),A.onAfterShadow(t,A,x,w,I,Z,F)}}}else if(K.visible){const q=S(A,K,L,U);A.onBeforeShadow(t,A,x,w,I,q,null),t.renderBufferDirect(w,null,I,q,A,null),A.onAfterShadow(t,A,x,w,I,q,null)}}const Q=A.children;for(let I=0,K=Q.length;I<K;I++)M(Q[I],x,w,L,P,U)}function R(A){A.target.removeEventListener("dispose",R);for(const w in u){const L=u[w],P=A.target.uuid;P in L&&(L[P].dispose(),delete L[P])}}}function dC(t,e){function n(){let D=!1;const ae=new Ut;let ne=null;const xe=new Ut(0,0,0,0);return{setMask:function(ge){ne!==ge&&!D&&(t.colorMask(ge,ge,ge,ge),ne=ge)},setLocked:function(ge){D=ge},setClear:function(ge,ve,Ie,He,fe){fe===!0&&(ge*=He,ve*=He,Ie*=He),ae.set(ge,ve,Ie,He),xe.equals(ae)===!1&&(t.clearColor(ge,ve,Ie,He),xe.copy(ae))},reset:function(){D=!1,ne=null,xe.set(-1,0,0,0)}}}function i(){let D=!1,ae=!1,ne=null,xe=null,ge=null;return{setReversed:function(ve){if(ae!==ve){const Ie=e.get("EXT_clip_control");ve?Ie.clipControlEXT(Ie.LOWER_LEFT_EXT,Ie.ZERO_TO_ONE_EXT):Ie.clipControlEXT(Ie.LOWER_LEFT_EXT,Ie.NEGATIVE_ONE_TO_ONE_EXT),ae=ve;const He=ge;ge=null,this.setClear(He)}},getReversed:function(){return ae},setTest:function(ve){ve?Me(t.DEPTH_TEST):ze(t.DEPTH_TEST)},setMask:function(ve){ne!==ve&&!D&&(t.depthMask(ve),ne=ve)},setFunc:function(ve){if(ae&&(ve=L2[ve]),xe!==ve){switch(ve){case sh:t.depthFunc(t.NEVER);break;case ah:t.depthFunc(t.ALWAYS);break;case oh:t.depthFunc(t.LESS);break;case ol:t.depthFunc(t.LEQUAL);break;case lh:t.depthFunc(t.EQUAL);break;case ch:t.depthFunc(t.GEQUAL);break;case uh:t.depthFunc(t.GREATER);break;case dh:t.depthFunc(t.NOTEQUAL);break;default:t.depthFunc(t.LEQUAL)}xe=ve}},setLocked:function(ve){D=ve},setClear:function(ve){ge!==ve&&(ge=ve,ae&&(ve=1-ve),t.clearDepth(ve))},reset:function(){D=!1,ne=null,xe=null,ge=null,ae=!1}}}function r(){let D=!1,ae=null,ne=null,xe=null,ge=null,ve=null,Ie=null,He=null,fe=null;return{setTest:function(Ue){D||(Ue?Me(t.STENCIL_TEST):ze(t.STENCIL_TEST))},setMask:function(Ue){ae!==Ue&&!D&&(t.stencilMask(Ue),ae=Ue)},setFunc:function(Ue,Be,Ee){(ne!==Ue||xe!==Be||ge!==Ee)&&(t.stencilFunc(Ue,Be,Ee),ne=Ue,xe=Be,ge=Ee)},setOp:function(Ue,Be,Ee){(ve!==Ue||Ie!==Be||He!==Ee)&&(t.stencilOp(Ue,Be,Ee),ve=Ue,Ie=Be,He=Ee)},setLocked:function(Ue){D=Ue},setClear:function(Ue){fe!==Ue&&(t.clearStencil(Ue),fe=Ue)},reset:function(){D=!1,ae=null,ne=null,xe=null,ge=null,ve=null,Ie=null,He=null,fe=null}}}const s=new n,a=new i,l=new r;let c={};const u=new WeakMap;let h={},p={},f={},g=new WeakMap,y=[],T=null,_=!1,d=null,m=null,S=null,M=null,R=null,A=null,x=null,w=new Ze(0,0,0),L=0,P=!1,U=null,j=null,Q=null,I=null,K=null;const q=t.getParameter(t.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let W=!1,V=0;const F=t.getParameter(t.VERSION);F.indexOf("WebGL")!==-1?(V=parseFloat(/^WebGL (\d)/.exec(F)[1]),W=V>=1):F.indexOf("OpenGL ES")!==-1&&(V=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),W=V>=2);let X=null,Z={};const ue=t.getParameter(t.SCISSOR_BOX),C=t.getParameter(t.VIEWPORT),O=new Ut().fromArray(ue),ee=new Ut().fromArray(C);function ce(D,ae,ne,xe){const ge=new Uint8Array(4),ve=t.createTexture();t.bindTexture(D,ve),t.texParameteri(D,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(D,t.TEXTURE_MAG_FILTER,t.NEAREST);for(let Ie=0;Ie<ne;Ie++)D===t.TEXTURE_3D||D===t.TEXTURE_2D_ARRAY?t.texImage3D(ae,0,t.RGBA,1,1,xe,0,t.RGBA,t.UNSIGNED_BYTE,ge):t.texImage2D(ae+Ie,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,ge);return ve}const Ce={};Ce[t.TEXTURE_2D]=ce(t.TEXTURE_2D,t.TEXTURE_2D,1),Ce[t.TEXTURE_CUBE_MAP]=ce(t.TEXTURE_CUBE_MAP,t.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ce[t.TEXTURE_2D_ARRAY]=ce(t.TEXTURE_2D_ARRAY,t.TEXTURE_2D_ARRAY,1,1),Ce[t.TEXTURE_3D]=ce(t.TEXTURE_3D,t.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),l.setClear(0),Me(t.DEPTH_TEST),a.setFunc(ol),Et(!1),Mt(ug),Me(t.CULL_FACE),zt(La);function Me(D){h[D]!==!0&&(t.enable(D),h[D]=!0)}function ze(D){h[D]!==!1&&(t.disable(D),h[D]=!1)}function at(D,ae){return f[D]!==ae?(t.bindFramebuffer(D,ae),f[D]=ae,D===t.DRAW_FRAMEBUFFER&&(f[t.FRAMEBUFFER]=ae),D===t.FRAMEBUFFER&&(f[t.DRAW_FRAMEBUFFER]=ae),!0):!1}function Fe(D,ae){let ne=y,xe=!1;if(D){ne=g.get(ae),ne===void 0&&(ne=[],g.set(ae,ne));const ge=D.textures;if(ne.length!==ge.length||ne[0]!==t.COLOR_ATTACHMENT0){for(let ve=0,Ie=ge.length;ve<Ie;ve++)ne[ve]=t.COLOR_ATTACHMENT0+ve;ne.length=ge.length,xe=!0}}else ne[0]!==t.BACK&&(ne[0]=t.BACK,xe=!0);xe&&t.drawBuffers(ne)}function Qe(D){return T!==D?(t.useProgram(D),T=D,!0):!1}const it={[fa]:t.FUNC_ADD,[e2]:t.FUNC_SUBTRACT,[t2]:t.FUNC_REVERSE_SUBTRACT};it[n2]=t.MIN,it[i2]=t.MAX;const We={[r2]:t.ZERO,[s2]:t.ONE,[a2]:t.SRC_COLOR,[Y_]:t.SRC_ALPHA,[f2]:t.SRC_ALPHA_SATURATE,[u2]:t.DST_COLOR,[l2]:t.DST_ALPHA,[o2]:t.ONE_MINUS_SRC_COLOR,[K_]:t.ONE_MINUS_SRC_ALPHA,[d2]:t.ONE_MINUS_DST_COLOR,[c2]:t.ONE_MINUS_DST_ALPHA,[h2]:t.CONSTANT_COLOR,[p2]:t.ONE_MINUS_CONSTANT_COLOR,[m2]:t.CONSTANT_ALPHA,[g2]:t.ONE_MINUS_CONSTANT_ALPHA};function zt(D,ae,ne,xe,ge,ve,Ie,He,fe,Ue){if(D===La){_===!0&&(ze(t.BLEND),_=!1);return}if(_===!1&&(Me(t.BLEND),_=!0),D!==QE){if(D!==d||Ue!==P){if((m!==fa||R!==fa)&&(t.blendEquation(t.FUNC_ADD),m=fa,R=fa),Ue)switch(D){case Fo:t.blendFuncSeparate(t.ONE,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case dg:t.blendFunc(t.ONE,t.ONE);break;case fg:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case hg:t.blendFuncSeparate(t.DST_COLOR,t.ONE_MINUS_SRC_ALPHA,t.ZERO,t.ONE);break;default:mt("WebGLState: Invalid blending: ",D);break}else switch(D){case Fo:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case dg:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE,t.ONE,t.ONE);break;case fg:mt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case hg:mt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:mt("WebGLState: Invalid blending: ",D);break}S=null,M=null,A=null,x=null,w.set(0,0,0),L=0,d=D,P=Ue}return}ge=ge||ae,ve=ve||ne,Ie=Ie||xe,(ae!==m||ge!==R)&&(t.blendEquationSeparate(it[ae],it[ge]),m=ae,R=ge),(ne!==S||xe!==M||ve!==A||Ie!==x)&&(t.blendFuncSeparate(We[ne],We[xe],We[ve],We[Ie]),S=ne,M=xe,A=ve,x=Ie),(He.equals(w)===!1||fe!==L)&&(t.blendColor(He.r,He.g,He.b,fe),w.copy(He),L=fe),d=D,P=!1}function Rt(D,ae){D.side===fr?ze(t.CULL_FACE):Me(t.CULL_FACE);let ne=D.side===Dn;ae&&(ne=!ne),Et(ne),D.blending===Fo&&D.transparent===!1?zt(La):zt(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),a.setFunc(D.depthFunc),a.setTest(D.depthTest),a.setMask(D.depthWrite),s.setMask(D.colorWrite);const xe=D.stencilWrite;l.setTest(xe),xe&&(l.setMask(D.stencilWriteMask),l.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),l.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),Lt(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?Me(t.SAMPLE_ALPHA_TO_COVERAGE):ze(t.SAMPLE_ALPHA_TO_COVERAGE)}function Et(D){U!==D&&(D?t.frontFace(t.CW):t.frontFace(t.CCW),U=D)}function Mt(D){D!==ZE?(Me(t.CULL_FACE),D!==j&&(D===ug?t.cullFace(t.BACK):D===JE?t.cullFace(t.FRONT):t.cullFace(t.FRONT_AND_BACK))):ze(t.CULL_FACE),j=D}function Gt(D){D!==Q&&(W&&t.lineWidth(D),Q=D)}function Lt(D,ae,ne){D?(Me(t.POLYGON_OFFSET_FILL),(I!==ae||K!==ne)&&(I=ae,K=ne,a.getReversed()&&(ae=-ae,ne=-ne),t.polygonOffset(ae,ne))):ze(t.POLYGON_OFFSET_FILL)}function Bt(D){D?Me(t.SCISSOR_TEST):ze(t.SCISSOR_TEST)}function yn(D){D===void 0&&(D=t.TEXTURE0+q-1),X!==D&&(t.activeTexture(D),X=D)}function Jt(D,ae,ne){ne===void 0&&(X===null?ne=t.TEXTURE0+q-1:ne=X);let xe=Z[ne];xe===void 0&&(xe={type:void 0,texture:void 0},Z[ne]=xe),(xe.type!==D||xe.texture!==ae)&&(X!==ne&&(t.activeTexture(ne),X=ne),t.bindTexture(D,ae||Ce[D]),xe.type=D,xe.texture=ae)}function z(){const D=Z[X];D!==void 0&&D.type!==void 0&&(t.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function $t(){try{t.compressedTexImage2D(...arguments)}catch(D){mt("WebGLState:",D)}}function gt(){try{t.compressedTexImage3D(...arguments)}catch(D){mt("WebGLState:",D)}}function dt(){try{t.texSubImage2D(...arguments)}catch(D){mt("WebGLState:",D)}}function we(){try{t.texSubImage3D(...arguments)}catch(D){mt("WebGLState:",D)}}function St(){try{t.compressedTexSubImage2D(...arguments)}catch(D){mt("WebGLState:",D)}}function ke(){try{t.compressedTexSubImage3D(...arguments)}catch(D){mt("WebGLState:",D)}}function Oe(){try{t.texStorage2D(...arguments)}catch(D){mt("WebGLState:",D)}}function N(){try{t.texStorage3D(...arguments)}catch(D){mt("WebGLState:",D)}}function v(){try{t.texImage2D(...arguments)}catch(D){mt("WebGLState:",D)}}function B(){try{t.texImage3D(...arguments)}catch(D){mt("WebGLState:",D)}}function le(D){return p[D]!==void 0?p[D]:t.getParameter(D)}function se(D,ae){p[D]!==ae&&(t.pixelStorei(D,ae),p[D]=ae)}function de(D){O.equals(D)===!1&&(t.scissor(D.x,D.y,D.z,D.w),O.copy(D))}function he(D){ee.equals(D)===!1&&(t.viewport(D.x,D.y,D.z,D.w),ee.copy(D))}function ie(D,ae){let ne=u.get(ae);ne===void 0&&(ne=new WeakMap,u.set(ae,ne));let xe=ne.get(D);xe===void 0&&(xe=t.getUniformBlockIndex(ae,D.name),t.uniformBlockBinding(ae,xe,xe),ne.set(D,xe))}function re(D,ae,ne){const ge=u.get(ae).get(D);c[ge]!==ne&&(t.bindBufferBase(t.UNIFORM_BUFFER,ge,ne),c[ge]=ne)}function ye(){t.disable(t.BLEND),t.disable(t.CULL_FACE),t.disable(t.DEPTH_TEST),t.disable(t.POLYGON_OFFSET_FILL),t.disable(t.SCISSOR_TEST),t.disable(t.STENCIL_TEST),t.disable(t.SAMPLE_ALPHA_TO_COVERAGE),t.blendEquation(t.FUNC_ADD),t.blendFunc(t.ONE,t.ZERO),t.blendFuncSeparate(t.ONE,t.ZERO,t.ONE,t.ZERO),t.blendColor(0,0,0,0),t.colorMask(!0,!0,!0,!0),t.clearColor(0,0,0,0),t.depthMask(!0),t.depthFunc(t.LESS),a.setReversed(!1),t.clearDepth(1),t.stencilMask(4294967295),t.stencilFunc(t.ALWAYS,0,4294967295),t.stencilOp(t.KEEP,t.KEEP,t.KEEP),t.clearStencil(0),t.cullFace(t.BACK),t.frontFace(t.CCW),t.polygonOffset(0,0),t.activeTexture(t.TEXTURE0),t.bindFramebuffer(t.FRAMEBUFFER,null),t.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),t.bindFramebuffer(t.READ_FRAMEBUFFER,null),t.useProgram(null),t.lineWidth(1),t.scissor(0,0,t.canvas.width,t.canvas.height),t.viewport(0,0,t.canvas.width,t.canvas.height),t.pixelStorei(t.PACK_ALIGNMENT,4),t.pixelStorei(t.UNPACK_ALIGNMENT,4),t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,!1),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,t.BROWSER_DEFAULT_WEBGL),t.pixelStorei(t.PACK_ROW_LENGTH,0),t.pixelStorei(t.PACK_SKIP_PIXELS,0),t.pixelStorei(t.PACK_SKIP_ROWS,0),t.pixelStorei(t.UNPACK_ROW_LENGTH,0),t.pixelStorei(t.UNPACK_IMAGE_HEIGHT,0),t.pixelStorei(t.UNPACK_SKIP_PIXELS,0),t.pixelStorei(t.UNPACK_SKIP_ROWS,0),t.pixelStorei(t.UNPACK_SKIP_IMAGES,0),h={},p={},X=null,Z={},f={},c={},g=new WeakMap,y=[],T=null,_=!1,d=null,m=null,S=null,M=null,R=null,A=null,x=null,w=new Ze(0,0,0),L=0,P=!1,U=null,j=null,Q=null,I=null,K=null,O.set(0,0,t.canvas.width,t.canvas.height),ee.set(0,0,t.canvas.width,t.canvas.height),s.reset(),a.reset(),l.reset()}return{buffers:{color:s,depth:a,stencil:l},enable:Me,disable:ze,bindFramebuffer:at,drawBuffers:Fe,useProgram:Qe,setBlending:zt,setMaterial:Rt,setFlipSided:Et,setCullFace:Mt,setLineWidth:Gt,setPolygonOffset:Lt,setScissorTest:Bt,activeTexture:yn,bindTexture:Jt,unbindTexture:z,compressedTexImage2D:$t,compressedTexImage3D:gt,texImage2D:v,texImage3D:B,pixelStorei:se,getParameter:le,updateUBOMapping:ie,uniformBlockBinding:re,texStorage2D:Oe,texStorage3D:N,texSubImage2D:dt,texSubImage3D:we,compressedTexSubImage2D:St,compressedTexSubImage3D:ke,scissor:de,viewport:he,reset:ye}}function fC(t,e,n,i,r,s,a){const l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new Je,h=new WeakMap,p=new Set;let f;const g=new WeakMap,y=new Set,T=new FinalizationRegistry(N=>y.delete(N));let _=!1;try{_=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function d(N,v){return _?new OffscreenCanvas(N,v):yu("canvas")}function m(N,v,B){let le=1;const se=Oe(N);if((se.width>B||se.height>B)&&(le=B/Math.max(se.width,se.height)),le<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){const de=Math.floor(le*se.width),he=Math.floor(le*se.height);f===void 0&&(f=d(de,he));const ie=v?d(de,he):f;return ie.width=de,ie.height=he,ie.getContext("2d").drawImage(N,0,0,de,he),Ge("WebGLRenderer: Texture has been resized from ("+se.width+"x"+se.height+") to ("+de+"x"+he+")."),ie}else return"data"in N&&Ge("WebGLRenderer: Image in DataTexture is too big ("+se.width+"x"+se.height+")."),N;return N}function S(N){return N.generateMipmaps}function M(N){t.generateMipmap(N)}function R(N){return N.isWebGLCubeRenderTarget?t.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?t.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?t.TEXTURE_2D_ARRAY:t.TEXTURE_2D}function A(N,v,B,le,se,de=!1){if(N!==null){if(t[N]!==void 0)return t[N];Ge("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let he;le&&(he=e.get("EXT_texture_norm16"),he||Ge("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ie=v;if(v===t.RED&&(B===t.FLOAT&&(ie=t.R32F),B===t.HALF_FLOAT&&(ie=t.R16F),B===t.UNSIGNED_BYTE&&(ie=t.R8),B===t.UNSIGNED_SHORT&&he&&(ie=he.R16_EXT),B===t.SHORT&&he&&(ie=he.R16_SNORM_EXT)),v===t.RED_INTEGER&&(B===t.UNSIGNED_BYTE&&(ie=t.R8UI),B===t.UNSIGNED_SHORT&&(ie=t.R16UI),B===t.UNSIGNED_INT&&(ie=t.R32UI),B===t.BYTE&&(ie=t.R8I),B===t.SHORT&&(ie=t.R16I),B===t.INT&&(ie=t.R32I)),v===t.RG&&(B===t.FLOAT&&(ie=t.RG32F),B===t.HALF_FLOAT&&(ie=t.RG16F),B===t.UNSIGNED_BYTE&&(ie=t.RG8),B===t.UNSIGNED_SHORT&&he&&(ie=he.RG16_EXT),B===t.SHORT&&he&&(ie=he.RG16_SNORM_EXT)),v===t.RG_INTEGER&&(B===t.UNSIGNED_BYTE&&(ie=t.RG8UI),B===t.UNSIGNED_SHORT&&(ie=t.RG16UI),B===t.UNSIGNED_INT&&(ie=t.RG32UI),B===t.BYTE&&(ie=t.RG8I),B===t.SHORT&&(ie=t.RG16I),B===t.INT&&(ie=t.RG32I)),v===t.RGB_INTEGER&&(B===t.UNSIGNED_BYTE&&(ie=t.RGB8UI),B===t.UNSIGNED_SHORT&&(ie=t.RGB16UI),B===t.UNSIGNED_INT&&(ie=t.RGB32UI),B===t.BYTE&&(ie=t.RGB8I),B===t.SHORT&&(ie=t.RGB16I),B===t.INT&&(ie=t.RGB32I)),v===t.RGBA_INTEGER&&(B===t.UNSIGNED_BYTE&&(ie=t.RGBA8UI),B===t.UNSIGNED_SHORT&&(ie=t.RGBA16UI),B===t.UNSIGNED_INT&&(ie=t.RGBA32UI),B===t.BYTE&&(ie=t.RGBA8I),B===t.SHORT&&(ie=t.RGBA16I),B===t.INT&&(ie=t.RGBA32I)),v===t.RGB&&(B===t.UNSIGNED_SHORT&&he&&(ie=he.RGB16_EXT),B===t.SHORT&&he&&(ie=he.RGB16_SNORM_EXT),B===t.UNSIGNED_INT_5_9_9_9_REV&&(ie=t.RGB9_E5),B===t.UNSIGNED_INT_10F_11F_11F_REV&&(ie=t.R11F_G11F_B10F)),v===t.RGBA){const re=de?_u:st.getTransfer(se);B===t.FLOAT&&(ie=t.RGBA32F),B===t.HALF_FLOAT&&(ie=t.RGBA16F),B===t.UNSIGNED_BYTE&&(ie=re===_t?t.SRGB8_ALPHA8:t.RGBA8),B===t.UNSIGNED_SHORT&&he&&(ie=he.RGBA16_EXT),B===t.SHORT&&he&&(ie=he.RGBA16_SNORM_EXT),B===t.UNSIGNED_SHORT_4_4_4_4&&(ie=t.RGBA4),B===t.UNSIGNED_SHORT_5_5_5_1&&(ie=t.RGB5_A1)}return(ie===t.R16F||ie===t.R32F||ie===t.RG16F||ie===t.RG32F||ie===t.RGBA16F||ie===t.RGBA32F)&&e.get("EXT_color_buffer_float"),ie}function x(N,v){let B;return N?v===null||v===Ji||v===Xa?B=t.DEPTH24_STENCIL8:v===Xi?B=t.DEPTH32F_STENCIL8:v===cl&&(B=t.DEPTH24_STENCIL8,Ge("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===Ji||v===Xa?B=t.DEPTH_COMPONENT24:v===Xi?B=t.DEPTH_COMPONENT32F:v===cl&&(B=t.DEPTH_COMPONENT16),B}function w(N,v){return S(N)===!0||N.isFramebufferTexture&&N.minFilter!==mn&&N.minFilter!==Vn?Math.log2(Math.max(v.width,v.height))+1:N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?v.mipmaps.length:1}function L(N){const v=new WeakRef(N);i.get(N).__ref=v,y.add(v),T.register(N,v,v)}function P(N){const v=i.get(N).__ref;v!==void 0&&(y.delete(v),T.unregister(v))}function U(N){Q(N.target)}function j(N){I(N.target)}function Q(N){N.removeEventListener("dispose",U),P(N),q(N),N.isVideoTexture&&h.delete(N),N.isHTMLTexture&&p.delete(N)}function I(N){N.removeEventListener("dispose",j),P(N),V(N)}function K(){for(const N of y){const v=N.deref();v!==void 0&&(v.isRenderTarget===!0?I(v):Q(v))}y.clear(),p.clear()}function q(N){const v=i.get(N);if(v.__webglInit===void 0)return;const B=N.source,le=g.get(B);if(le){const se=le[v.__cacheKey];se.usedTimes--,se.usedTimes===0&&W(N),Object.keys(le).length===0&&g.delete(B)}i.remove(N)}function W(N){const v=i.get(N);t.deleteTexture(v.__webglTexture);const B=N.source,le=g.get(B);delete le[v.__cacheKey],a.memory.textures--}function V(N){const v=i.get(N);v.__depthDisposeCallback&&v.__depthDisposeCallback();const B=N.depthTexture;if(B&&B.renderTarget===N&&Q(B),N.isWebGLCubeRenderTarget)for(let se=0;se<6;se++){if(Array.isArray(v.__webglFramebuffer[se]))for(let de=0;de<v.__webglFramebuffer[se].length;de++)t.deleteFramebuffer(v.__webglFramebuffer[se][de]);else t.deleteFramebuffer(v.__webglFramebuffer[se]);v.__webglDepthbuffer&&t.deleteRenderbuffer(v.__webglDepthbuffer[se])}else{if(Array.isArray(v.__webglFramebuffer))for(let se=0;se<v.__webglFramebuffer.length;se++)t.deleteFramebuffer(v.__webglFramebuffer[se]);else t.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&t.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&t.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let se=0;se<v.__webglColorRenderbuffer.length;se++)v.__webglColorRenderbuffer[se]&&t.deleteRenderbuffer(v.__webglColorRenderbuffer[se]);v.__webglDepthRenderbuffer&&t.deleteRenderbuffer(v.__webglDepthRenderbuffer)}const le=N.textures;for(let se=0,de=le.length;se<de;se++){const he=i.get(le[se]);he.__webglTexture&&(t.deleteTexture(he.__webglTexture),a.memory.textures--),i.remove(le[se])}i.remove(N)}let F=0;function X(){F=0}function Z(){return F}function ue(N){F=N}function C(){const N=F;return N>=r.maxTextures&&Ge("WebGLTextures: Trying to use "+(N+1)+" texture units while this GPU supports only "+r.maxTextures),F+=1,N}function O(N){const v=[];return v.push(N.wrapS),v.push(N.wrapT),v.push(N.wrapR||0),v.push(N.magFilter),v.push(N.minFilter),v.push(N.anisotropy),v.push(N.internalFormat),v.push(N.format),v.push(N.type),v.push(N.generateMipmaps),v.push(N.mipmapsAutoUpdate),v.push(N.premultiplyAlpha),v.push(N.flipY),v.push(N.unpackAlignment),v.push(N.colorSpace),v.join()}function ee(N,v){const B=i.get(N);if(N.isVideoTexture&&St(N),N.isRenderTargetTexture===!1&&N.isExternalTexture!==!0&&N.version>0&&B.__version!==N.version){const le=N.image;if(le===null)Ge("WebGLRenderer: Texture marked for update but no image data found.");else if(le.complete===!1)Ge("WebGLRenderer: Texture marked for update but image is incomplete");else{Rt(B,N,v);return}}else N.isExternalTexture&&(B.__webglTexture=N.sourceTexture?N.sourceTexture:null);n.bindTexture(t.TEXTURE_2D,B.__webglTexture,t.TEXTURE0+v)}function ce(N,v){const B=i.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&B.__version!==N.version){Rt(B,N,v);return}else N.isExternalTexture&&(B.__webglTexture=N.sourceTexture?N.sourceTexture:null);n.bindTexture(t.TEXTURE_2D_ARRAY,B.__webglTexture,t.TEXTURE0+v)}function Ce(N,v){const B=i.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&B.__version!==N.version){Rt(B,N,v);return}n.bindTexture(t.TEXTURE_3D,B.__webglTexture,t.TEXTURE0+v)}function Me(N,v){const B=i.get(N);if(N.version>0&&B.__version!==N.version){Et(B,N,v);return}n.bindTexture(t.TEXTURE_CUBE_MAP,B.__webglTexture,t.TEXTURE0+v)}const ze={[fh]:t.REPEAT,[xr]:t.CLAMP_TO_EDGE,[hh]:t.MIRRORED_REPEAT},at={[mn]:t.NEAREST,[_2]:t.NEAREST_MIPMAP_NEAREST,[Ql]:t.NEAREST_MIPMAP_LINEAR,[Vn]:t.LINEAR,[wd]:t.LINEAR_MIPMAP_NEAREST,[Gr]:t.LINEAR_MIPMAP_LINEAR},Fe={[E2]:t.NEVER,[p1]:t.ALWAYS,[w2]:t.LESS,[f1]:t.LEQUAL,[T2]:t.EQUAL,[h1]:t.GEQUAL,[b2]:t.GREATER,[A2]:t.NOTEQUAL};function Qe(N,v){if(v.type===Xi&&e.has("OES_texture_float_linear")===!1&&(v.magFilter===Vn||v.magFilter===wd||v.magFilter===Ql||v.magFilter===Gr||v.minFilter===Vn||v.minFilter===wd||v.minFilter===Ql||v.minFilter===Gr)&&Ge("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),t.texParameteri(N,t.TEXTURE_WRAP_S,ze[v.wrapS]),t.texParameteri(N,t.TEXTURE_WRAP_T,ze[v.wrapT]),(N===t.TEXTURE_3D||N===t.TEXTURE_2D_ARRAY)&&t.texParameteri(N,t.TEXTURE_WRAP_R,ze[v.wrapR]),t.texParameteri(N,t.TEXTURE_MAG_FILTER,at[v.magFilter]),t.texParameteri(N,t.TEXTURE_MIN_FILTER,at[v.minFilter]),v.compareFunction&&(t.texParameteri(N,t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE),t.texParameteri(N,t.TEXTURE_COMPARE_FUNC,Fe[v.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===mn||v.minFilter!==Ql&&v.minFilter!==Gr||v.type===Xi&&e.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||i.get(v).__currentAnisotropy){const B=e.get("EXT_texture_filter_anisotropic");t.texParameterf(N,B.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,r.getMaxAnisotropy())),i.get(v).__currentAnisotropy=v.anisotropy}}}function it(N,v){let B=!1;N.__webglInit===void 0&&(N.__webglInit=!0,v.addEventListener("dispose",U),L(v));const le=v.source;let se=g.get(le);se===void 0&&(se={},g.set(le,se));const de=O(v);if(de!==N.__cacheKey){se[de]===void 0&&(se[de]={texture:t.createTexture(),usedTimes:0},a.memory.textures++,B=!0),se[de].usedTimes++;const he=se[N.__cacheKey];he!==void 0&&(se[N.__cacheKey].usedTimes--,he.usedTimes===0&&W(v)),N.__cacheKey=de,N.__webglTexture=se[de].texture}return B}function We(N,v,B){return Math.floor(Math.floor(N/B)/v)}function zt(N,v,B,le){const de=N.updateRanges;if(de.length===0)n.texSubImage2D(t.TEXTURE_2D,0,0,0,v.width,v.height,B,le,v.data);else{de.sort((D,ae)=>D.start-ae.start);let he=0;for(let D=1;D<de.length;D++){const ae=de[he],ne=de[D],xe=ae.start+ae.count,ge=We(ne.start,v.width,4),ve=We(ae.start,v.width,4);ne.start<=xe+1&&ge===ve&&We(ne.start+ne.count-1,v.width,4)===ge?ae.count=Math.max(ae.count,ne.start+ne.count-ae.start):(++he,de[he]=ne)}de.length=he+1;const ie=n.getParameter(t.UNPACK_ROW_LENGTH),re=n.getParameter(t.UNPACK_SKIP_PIXELS),ye=n.getParameter(t.UNPACK_SKIP_ROWS);n.pixelStorei(t.UNPACK_ROW_LENGTH,v.width);for(let D=0,ae=de.length;D<ae;D++){const ne=de[D],xe=Math.floor(ne.start/4),ge=Math.ceil(ne.count/4),ve=xe%v.width,Ie=Math.floor(xe/v.width),He=ge,fe=1;n.pixelStorei(t.UNPACK_SKIP_PIXELS,ve),n.pixelStorei(t.UNPACK_SKIP_ROWS,Ie),n.texSubImage2D(t.TEXTURE_2D,0,ve,Ie,He,fe,B,le,v.data)}N.clearUpdateRanges(),n.pixelStorei(t.UNPACK_ROW_LENGTH,ie),n.pixelStorei(t.UNPACK_SKIP_PIXELS,re),n.pixelStorei(t.UNPACK_SKIP_ROWS,ye)}}function Rt(N,v,B){let le=t.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(le=t.TEXTURE_2D_ARRAY),v.isData3DTexture&&(le=t.TEXTURE_3D);const se=it(N,v),de=v.source;n.bindTexture(le,N.__webglTexture,t.TEXTURE0+B);const he=i.get(de);if(de.version!==he.__version||se===!0){if(n.activeTexture(t.TEXTURE0+B),(typeof ImageBitmap<"u"&&v.image instanceof ImageBitmap)===!1){const fe=st.getPrimaries(st.workingColorSpace),Ue=v.colorSpace===Br?null:st.getPrimaries(v.colorSpace),Be=v.colorSpace===Br||fe===Ue?t.NONE:t.BROWSER_DEFAULT_WEBGL;n.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,v.flipY),n.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),n.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,Be)}n.pixelStorei(t.UNPACK_ALIGNMENT,v.unpackAlignment);let re=m(v.image,!1,r.maxTextureSize);re=ke(v,re);const ye=s.convert(v.format,v.colorSpace),D=s.convert(v.type);let ae=A(v.internalFormat,ye,D,v.normalized,v.colorSpace,v.isVideoTexture);Qe(le,v);let ne;const xe=v.mipmaps,ge=v.isVideoTexture!==!0,ve=he.__version===void 0||se===!0,Ie=de.dataReady,He=w(v,re);if(v.isDepthTexture)ae=x(v.format===Vr,v.type),ve&&(ge?n.texStorage2D(t.TEXTURE_2D,1,ae,re.width,re.height):n.texImage2D(t.TEXTURE_2D,0,ae,re.width,re.height,0,ye,D,null));else if(v.isDataTexture)if(xe.length>0){ge&&ve&&n.texStorage2D(t.TEXTURE_2D,He,ae,xe[0].width,xe[0].height);for(let fe=0,Ue=xe.length;fe<Ue;fe++)ne=xe[fe],ge?Ie&&n.texSubImage2D(t.TEXTURE_2D,fe,0,0,ne.width,ne.height,ye,D,ne.data):n.texImage2D(t.TEXTURE_2D,fe,ae,ne.width,ne.height,0,ye,D,ne.data);v.generateMipmaps=!1}else ge?(ve&&n.texStorage2D(t.TEXTURE_2D,He,ae,re.width,re.height),Ie&&zt(v,re,ye,D)):n.texImage2D(t.TEXTURE_2D,0,ae,re.width,re.height,0,ye,D,re.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){ge&&ve&&n.texStorage3D(t.TEXTURE_2D_ARRAY,He,ae,xe[0].width,xe[0].height,re.depth);for(let fe=0,Ue=xe.length;fe<Ue;fe++)if(ne=xe[fe],v.format!==$i)if(ye!==null)if(ge){if(Ie)if(v.layerUpdates.size>0){const Be=zg(ne.width,ne.height,v.format,v.type);for(const Ee of v.layerUpdates){const ft=ne.data.subarray(Ee*Be/ne.data.BYTES_PER_ELEMENT,(Ee+1)*Be/ne.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,fe,0,0,Ee,ne.width,ne.height,1,ye,ft)}}else n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,fe,0,0,0,ne.width,ne.height,re.depth,ye,ne.data)}else n.compressedTexImage3D(t.TEXTURE_2D_ARRAY,fe,ae,ne.width,ne.height,re.depth,0,ne.data,0,0);else Ge("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ge?Ie&&n.texSubImage3D(t.TEXTURE_2D_ARRAY,fe,0,0,0,ne.width,ne.height,re.depth,ye,D,ne.data):n.texImage3D(t.TEXTURE_2D_ARRAY,fe,ae,ne.width,ne.height,re.depth,0,ye,D,ne.data);v.layerUpdates.size>0&&v.clearLayerUpdates()}else{ge&&ve&&n.texStorage2D(t.TEXTURE_2D,He,ae,xe[0].width,xe[0].height);for(let fe=0,Ue=xe.length;fe<Ue;fe++)ne=xe[fe],v.format!==$i?ye!==null?ge?Ie&&n.compressedTexSubImage2D(t.TEXTURE_2D,fe,0,0,ne.width,ne.height,ye,ne.data):n.compressedTexImage2D(t.TEXTURE_2D,fe,ae,ne.width,ne.height,0,ne.data):Ge("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ge?Ie&&n.texSubImage2D(t.TEXTURE_2D,fe,0,0,ne.width,ne.height,ye,D,ne.data):n.texImage2D(t.TEXTURE_2D,fe,ae,ne.width,ne.height,0,ye,D,ne.data)}else if(v.isDataArrayTexture)if(ge){if(ve&&n.texStorage3D(t.TEXTURE_2D_ARRAY,He,ae,re.width,re.height,re.depth),Ie)if(v.layerUpdates.size>0){const fe=zg(re.width,re.height,v.format,v.type);for(const Ue of v.layerUpdates){const Be=re.data.subarray(Ue*fe/re.data.BYTES_PER_ELEMENT,(Ue+1)*fe/re.data.BYTES_PER_ELEMENT);n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,Ue,re.width,re.height,1,ye,D,Be)}v.clearLayerUpdates()}else n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,0,re.width,re.height,re.depth,ye,D,re.data)}else n.texImage3D(t.TEXTURE_2D_ARRAY,0,ae,re.width,re.height,re.depth,0,ye,D,re.data);else if(v.isData3DTexture)ge?(ve&&n.texStorage3D(t.TEXTURE_3D,He,ae,re.width,re.height,re.depth),Ie&&n.texSubImage3D(t.TEXTURE_3D,0,0,0,0,re.width,re.height,re.depth,ye,D,re.data)):n.texImage3D(t.TEXTURE_3D,0,ae,re.width,re.height,re.depth,0,ye,D,re.data);else if(v.isFramebufferTexture){if(ve)if(ge)n.texStorage2D(t.TEXTURE_2D,He,ae,re.width,re.height);else{let fe=re.width,Ue=re.height;for(let Be=0;Be<He;Be++)n.texImage2D(t.TEXTURE_2D,Be,ae,fe,Ue,0,ye,D,null),fe>>=1,Ue>>=1}}else if(v.isHTMLTexture){if("texElementImage2D"in t){const fe=t.canvas;if(fe.hasAttribute("layoutsubtree")||fe.setAttribute("layoutsubtree","true"),re.parentNode!==fe){fe.appendChild(re),p.add(v),fe.onpaint=Ue=>{const Be=Ue.changedElements;for(const Ee of p)Be.includes(Ee.image)&&(Ee.needsUpdate=!0)},fe.requestPaint();return}if(t.texElementImage2D.length===3)t.texElementImage2D(t.TEXTURE_2D,t.RGBA8,re);else{const Be=t.RGBA,Ee=t.RGBA,ft=t.UNSIGNED_BYTE;t.texElementImage2D(t.TEXTURE_2D,0,Be,Ee,ft,re)}t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE)}}else if(xe.length>0){if(ge&&ve){const fe=Oe(xe[0]);n.texStorage2D(t.TEXTURE_2D,He,ae,fe.width,fe.height)}for(let fe=0,Ue=xe.length;fe<Ue;fe++)ne=xe[fe],ge?Ie&&n.texSubImage2D(t.TEXTURE_2D,fe,0,0,ye,D,ne):n.texImage2D(t.TEXTURE_2D,fe,ae,ye,D,ne);v.generateMipmaps=!1}else if(ge){if(ve){const fe=Oe(re);n.texStorage2D(t.TEXTURE_2D,He,ae,fe.width,fe.height)}Ie&&n.texSubImage2D(t.TEXTURE_2D,0,0,0,ye,D,re)}else n.texImage2D(t.TEXTURE_2D,0,ae,ye,D,re);S(v)&&v.mipmapsAutoUpdate===!0&&M(le),he.__version=de.version,v.onUpdate&&v.onUpdate(v)}N.__version=v.version}function Et(N,v,B){if(v.image.length!==6)return;const le=it(N,v),se=v.source;n.bindTexture(t.TEXTURE_CUBE_MAP,N.__webglTexture,t.TEXTURE0+B);const de=i.get(se);if(se.version!==de.__version||le===!0){n.activeTexture(t.TEXTURE0+B);const he=st.getPrimaries(st.workingColorSpace),ie=v.colorSpace===Br?null:st.getPrimaries(v.colorSpace),re=v.colorSpace===Br||he===ie?t.NONE:t.BROWSER_DEFAULT_WEBGL;n.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,v.flipY),n.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),n.pixelStorei(t.UNPACK_ALIGNMENT,v.unpackAlignment),n.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,re);const ye=v.isCompressedTexture||v.image[0].isCompressedTexture,D=v.image[0]&&v.image[0].isDataTexture,ae=[];for(let Ee=0;Ee<6;Ee++)!ye&&!D?ae[Ee]=m(v.image[Ee],!0,r.maxCubemapSize):ae[Ee]=D?v.image[Ee].image:v.image[Ee],ae[Ee]=ke(v,ae[Ee]);const ne=ae[0],xe=s.convert(v.format,v.colorSpace),ge=s.convert(v.type);let ve=A(v.internalFormat,xe,ge,v.normalized,v.colorSpace);const Ie=v.isVideoTexture!==!0,He=de.__version===void 0||le===!0,fe=se.dataReady;let Ue=w(v,ne);Qe(t.TEXTURE_CUBE_MAP,v);let Be;if(v.isDepthTexture){if(ve=x(v.format===Vr,v.type),He)if(Ie)n.texStorage2D(t.TEXTURE_CUBE_MAP,1,ve,ne.width,ne.height);else for(let Ee=0;Ee<6;Ee++)n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,ve,ne.width,ne.height,0,xe,ge,null)}else if(ye){Ie&&He&&n.texStorage2D(t.TEXTURE_CUBE_MAP,Ue,ve,ne.width,ne.height);for(let Ee=0;Ee<6;Ee++){Be=ae[Ee].mipmaps;for(let ft=0;ft<Be.length;ft++){const Vt=Be[ft];v.format!==$i?xe!==null?Ie?fe&&n.compressedTexSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,ft,0,0,Vt.width,Vt.height,xe,Vt.data):n.compressedTexImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,ft,ve,Vt.width,Vt.height,0,Vt.data):Ge("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ie?fe&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,ft,0,0,Vt.width,Vt.height,xe,ge,Vt.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,ft,ve,Vt.width,Vt.height,0,xe,ge,Vt.data)}}}else{if(Be=v.mipmaps,Ie&&He){Be.length>0&&Ue++;const Ee=Oe(ae[0]);n.texStorage2D(t.TEXTURE_CUBE_MAP,Ue,ve,Ee.width,Ee.height)}for(let Ee=0;Ee<6;Ee++)if(D){Ie?fe&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,0,0,ae[Ee].width,ae[Ee].height,xe,ge,ae[Ee].data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,ve,ae[Ee].width,ae[Ee].height,0,xe,ge,ae[Ee].data);for(let ft=0;ft<Be.length;ft++){const Fn=Be[ft].image[Ee].image;Ie?fe&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,ft+1,0,0,Fn.width,Fn.height,xe,ge,Fn.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,ft+1,ve,Fn.width,Fn.height,0,xe,ge,Fn.data)}}else{Ie?fe&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,0,0,xe,ge,ae[Ee]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,ve,xe,ge,ae[Ee]);for(let ft=0;ft<Be.length;ft++){const Vt=Be[ft];Ie?fe&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,ft+1,0,0,xe,ge,Vt.image[Ee]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,ft+1,ve,xe,ge,Vt.image[Ee])}}}S(v)&&v.mipmapsAutoUpdate===!0&&M(t.TEXTURE_CUBE_MAP),de.__version=se.version,v.onUpdate&&v.onUpdate(v)}N.__version=v.version}function Mt(N,v,B,le,se,de){const he=s.convert(B.format,B.colorSpace),ie=s.convert(B.type),re=A(B.internalFormat,he,ie,B.normalized,B.colorSpace),ye=i.get(v),D=i.get(B);if(D.__renderTarget=v,!ye.__hasExternalTextures){const ae=Math.max(1,v.width>>de),ne=Math.max(1,v.height>>de);se===t.TEXTURE_3D||se===t.TEXTURE_2D_ARRAY?n.texImage3D(se,de,re,ae,ne,v.depth,0,he,ie,null):n.texImage2D(se,de,re,ae,ne,0,he,ie,null)}n.bindFramebuffer(t.FRAMEBUFFER,N),we(v)?l.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,le,se,D.__webglTexture,0,dt(v)):(se===t.TEXTURE_2D||se>=t.TEXTURE_CUBE_MAP_POSITIVE_X&&se<=t.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&t.framebufferTexture2D(t.FRAMEBUFFER,le,se,D.__webglTexture,de),n.bindFramebuffer(t.FRAMEBUFFER,null)}function Gt(N,v,B){if(t.bindRenderbuffer(t.RENDERBUFFER,N),v.depthBuffer){const le=v.depthTexture,se=le&&le.isDepthTexture?le.type:null,de=x(v.stencilBuffer,se),he=v.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;we(v)?l.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,dt(v),de,v.width,v.height):B?t.renderbufferStorageMultisample(t.RENDERBUFFER,dt(v),de,v.width,v.height):t.renderbufferStorage(t.RENDERBUFFER,de,v.width,v.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,he,t.RENDERBUFFER,N)}else{const le=v.textures;for(let se=0;se<le.length;se++){const de=le[se],he=s.convert(de.format,de.colorSpace),ie=s.convert(de.type),re=A(de.internalFormat,he,ie,de.normalized,de.colorSpace);we(v)?l.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,dt(v),re,v.width,v.height):B?t.renderbufferStorageMultisample(t.RENDERBUFFER,dt(v),re,v.width,v.height):t.renderbufferStorage(t.RENDERBUFFER,re,v.width,v.height)}}t.bindRenderbuffer(t.RENDERBUFFER,null)}function Lt(N,v,B){const le=v.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(t.FRAMEBUFFER,N),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const se=i.get(v.depthTexture);se.__renderTarget=v;const de=le?v.depthTexture.image[0]:v.depthTexture.image;(!se.__webglTexture||de.width!==v.width||de.height!==v.height)&&(de.width=v.width,de.height=v.height,v.depthTexture.needsUpdate=!0),le?Me(v.depthTexture,0):ee(v.depthTexture,0);const he=se.__webglTexture,ie=dt(v),re=le?t.TEXTURE_CUBE_MAP_POSITIVE_X+B:t.TEXTURE_2D,ye=v.depthTexture.format===Vr?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;if(v.depthTexture.format===ns)we(v)?l.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,ye,re,he,0,ie):t.framebufferTexture2D(t.FRAMEBUFFER,ye,re,he,0);else if(v.depthTexture.format===Vr)we(v)?l.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,ye,re,he,0,ie):t.framebufferTexture2D(t.FRAMEBUFFER,ye,re,he,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Bt(N){const v=i.get(N),B=N.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==N.depthTexture){const le=N.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),le){const se=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,le.removeEventListener("dispose",se)};le.addEventListener("dispose",se),v.__depthDisposeCallback=se}v.__boundDepthTexture=le}if(N.depthTexture&&!v.__autoAllocateDepthBuffer)if(B)for(let le=0;le<6;le++)Lt(v.__webglFramebuffer[le],N,le);else N.texture.mipmaps.length>0?Lt(v.__webglFramebuffer[0],N,0):Lt(v.__webglFramebuffer,N,0);else if(B){v.__webglDepthbuffer=[];for(let le=0;le<6;le++)if(n.bindFramebuffer(t.FRAMEBUFFER,v.__webglFramebuffer[le]),v.__webglDepthbuffer[le]===void 0)v.__webglDepthbuffer[le]=t.createRenderbuffer(),Gt(v.__webglDepthbuffer[le],N,!1);else{const se=N.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,de=v.__webglDepthbuffer[le];t.bindRenderbuffer(t.RENDERBUFFER,de),t.framebufferRenderbuffer(t.FRAMEBUFFER,se,t.RENDERBUFFER,de)}}else if(N.texture.mipmaps.length>0?n.bindFramebuffer(t.FRAMEBUFFER,v.__webglFramebuffer[0]):n.bindFramebuffer(t.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=t.createRenderbuffer(),Gt(v.__webglDepthbuffer,N,!1);else{const se=N.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,de=v.__webglDepthbuffer;t.bindRenderbuffer(t.RENDERBUFFER,de),t.framebufferRenderbuffer(t.FRAMEBUFFER,se,t.RENDERBUFFER,de)}n.bindFramebuffer(t.FRAMEBUFFER,null)}function yn(N,v,B){const le=i.get(N);v!==void 0&&Mt(le.__webglFramebuffer,N,N.texture,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,0),B!==void 0&&Bt(N)}function Jt(N){const v=N.texture,B=i.get(N),le=i.get(v);N.addEventListener("dispose",j),L(N);const se=N.textures,de=N.isWebGLCubeRenderTarget===!0,he=se.length>1;if(he||(le.__webglTexture===void 0&&(le.__webglTexture=t.createTexture()),le.__version=v.version,a.memory.textures++),de){B.__webglFramebuffer=[];for(let ie=0;ie<6;ie++)if(v.mipmaps.length>0){B.__webglFramebuffer[ie]=[];for(let re=0;re<v.mipmaps.length;re++)B.__webglFramebuffer[ie][re]=t.createFramebuffer()}else B.__webglFramebuffer[ie]=t.createFramebuffer()}else{if(v.mipmaps.length>0){B.__webglFramebuffer=[];for(let ie=0;ie<v.mipmaps.length;ie++)B.__webglFramebuffer[ie]=t.createFramebuffer()}else B.__webglFramebuffer=t.createFramebuffer();if(he)for(let ie=0,re=se.length;ie<re;ie++){const ye=i.get(se[ie]);ye.__webglTexture===void 0&&(ye.__webglTexture=t.createTexture(),a.memory.textures++)}if(N.samples>0&&we(N)===!1){B.__webglMultisampledFramebuffer=t.createFramebuffer(),B.__webglColorRenderbuffer=[],n.bindFramebuffer(t.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let ie=0;ie<se.length;ie++){const re=se[ie];B.__webglColorRenderbuffer[ie]=t.createRenderbuffer(),t.bindRenderbuffer(t.RENDERBUFFER,B.__webglColorRenderbuffer[ie]);const ye=s.convert(re.format,re.colorSpace),D=s.convert(re.type),ae=A(re.internalFormat,ye,D,re.normalized,re.colorSpace,N.isXRRenderTarget===!0),ne=dt(N);t.renderbufferStorageMultisample(t.RENDERBUFFER,ne,ae,N.width,N.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+ie,t.RENDERBUFFER,B.__webglColorRenderbuffer[ie])}t.bindRenderbuffer(t.RENDERBUFFER,null),N.depthBuffer&&(B.__webglDepthRenderbuffer=t.createRenderbuffer(),Gt(B.__webglDepthRenderbuffer,N,!0)),n.bindFramebuffer(t.FRAMEBUFFER,null)}}if(de){n.bindTexture(t.TEXTURE_CUBE_MAP,le.__webglTexture),Qe(t.TEXTURE_CUBE_MAP,v);for(let ie=0;ie<6;ie++)if(v.mipmaps.length>0)for(let re=0;re<v.mipmaps.length;re++)Mt(B.__webglFramebuffer[ie][re],N,v,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+ie,re);else Mt(B.__webglFramebuffer[ie],N,v,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0);S(v)?M(t.TEXTURE_CUBE_MAP):v.mipmaps.length>0&&t.texParameteri(t.TEXTURE_CUBE_MAP,t.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),n.unbindTexture()}else if(he){for(let ie=0,re=se.length;ie<re;ie++){const ye=se[ie],D=i.get(ye);let ae=t.TEXTURE_2D;(N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(ae=N.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),n.bindTexture(ae,D.__webglTexture),Qe(ae,ye),Mt(B.__webglFramebuffer,N,ye,t.COLOR_ATTACHMENT0+ie,ae,0),S(ye)&&M(ae)}n.unbindTexture()}else{let ie=t.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(ie=N.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),n.bindTexture(ie,le.__webglTexture),Qe(ie,v),v.mipmaps.length>0)for(let re=0;re<v.mipmaps.length;re++)Mt(B.__webglFramebuffer[re],N,v,t.COLOR_ATTACHMENT0,ie,re);else Mt(B.__webglFramebuffer,N,v,t.COLOR_ATTACHMENT0,ie,0);S(v)?M(ie):v.mipmaps.length>0&&t.texParameteri(ie,t.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),n.unbindTexture()}N.depthBuffer&&Bt(N)}function z(N){const v=N.textures;for(let B=0,le=v.length;B<le;B++){const se=v[B];if(S(se)&&se.mipmapsAutoUpdate===!0){const de=R(N),he=i.get(se).__webglTexture;n.bindTexture(de,he),M(de),n.unbindTexture()}}}const $t=[];function gt(N){if(N.samples>0){if(we(N)===!1){const v=N.textures,B=N.width,le=N.height;let se=t.COLOR_BUFFER_BIT;const de=N.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,he=i.get(N),ie=v.length>1;if(ie)for(let ye=0;ye<v.length;ye++)n.bindFramebuffer(t.FRAMEBUFFER,he.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+ye,t.RENDERBUFFER,null),n.bindFramebuffer(t.FRAMEBUFFER,he.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+ye,t.TEXTURE_2D,null,0);n.bindFramebuffer(t.READ_FRAMEBUFFER,he.__webglMultisampledFramebuffer),N.texture.mipmaps.length>0?n.bindFramebuffer(t.DRAW_FRAMEBUFFER,he.__webglFramebuffer[0]):n.bindFramebuffer(t.DRAW_FRAMEBUFFER,he.__webglFramebuffer);for(let ye=0;ye<v.length;ye++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(se|=t.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(se|=t.STENCIL_BUFFER_BIT)),ie){t.framebufferRenderbuffer(t.READ_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.RENDERBUFFER,he.__webglColorRenderbuffer[ye]);const D=i.get(v[ye]).__webglTexture;t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,D,0)}t.blitFramebuffer(0,0,B,le,0,0,B,le,se,t.NEAREST),c===!0&&($t.length=0,$t.push(t.COLOR_ATTACHMENT0+ye),N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&$t.push(de),t.invalidateFramebuffer(t.READ_FRAMEBUFFER,$t))}if(n.bindFramebuffer(t.READ_FRAMEBUFFER,null),n.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),ie)for(let ye=0;ye<v.length;ye++){n.bindFramebuffer(t.FRAMEBUFFER,he.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+ye,t.RENDERBUFFER,he.__webglColorRenderbuffer[ye]);const D=i.get(v[ye]).__webglTexture;n.bindFramebuffer(t.FRAMEBUFFER,he.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+ye,t.TEXTURE_2D,D,0)}n.bindFramebuffer(t.DRAW_FRAMEBUFFER,he.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&c){const v=N.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,[v])}}}function dt(N){return Math.min(r.maxSamples,N.samples)}function we(N){const v=i.get(N);return N.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function St(N){const v=a.render.frame;h.get(N)!==v&&(h.set(N,v),N.update())}function ke(N,v){const B=N.colorSpace,le=N.format,se=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||B!==vu&&B!==Br&&(st.getTransfer(B)===_t?(le!==$i||se!==ri)&&Ge("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):mt("WebGLTextures: Unsupported texture color space:",B)),v}function Oe(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(u.width=N.naturalWidth||N.width,u.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(u.width=N.displayWidth,u.height=N.displayHeight):(u.width=N.width,u.height=N.height),u}this.allocateTextureUnit=C,this.resetTextureUnits=X,this.getTextureUnits=Z,this.setTextureUnits=ue,this.setTexture2D=ee,this.setTexture2DArray=ce,this.setTexture3D=Ce,this.setTextureCube=Me,this.rebindTextures=yn,this.setupRenderTarget=Jt,this.updateRenderTargetMipmap=z,this.updateMultisampleRenderTarget=gt,this.setupDepthRenderbuffer=Bt,this.setupFrameBufferTexture=Mt,this.useMultisampledRTT=we,this.dispose=K}function hC(t,e){function n(i,r=Br){let s;const a=st.getTransfer(r);if(i===ri)return t.UNSIGNED_BYTE;if(i===Kp)return t.UNSIGNED_SHORT_4_4_4_4;if(i===Zp)return t.UNSIGNED_SHORT_5_5_5_1;if(i===o1)return t.UNSIGNED_INT_5_9_9_9_REV;if(i===l1)return t.UNSIGNED_INT_10F_11F_11F_REV;if(i===s1)return t.BYTE;if(i===a1)return t.SHORT;if(i===cl)return t.UNSIGNED_SHORT;if(i===Yp)return t.INT;if(i===Ji)return t.UNSIGNED_INT;if(i===Xi)return t.FLOAT;if(i===Qi)return t.HALF_FLOAT;if(i===c1)return t.ALPHA;if(i===u1)return t.RGB;if(i===$i)return t.RGBA;if(i===ns)return t.DEPTH_COMPONENT;if(i===Vr)return t.DEPTH_STENCIL;if(i===d1)return t.RED;if(i===Jp)return t.RED_INTEGER;if(i===Os)return t.RG;if(i===Qp)return t.RG_INTEGER;if(i===em)return t.RGBA_INTEGER;if(i===kc||i===Fc||i===Oc||i===zc)if(a===_t)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===kc)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Fc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Oc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===zc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===kc)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Fc)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Oc)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===zc)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===ph||i===mh||i===gh||i===xh)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===ph)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===mh)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===gh)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===xh)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===vh||i===_h||i===yh||i===Sh||i===Mh||i===gu||i===Eh)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===vh||i===_h)return a===_t?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===yh)return a===_t?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===Sh)return s.COMPRESSED_R11_EAC;if(i===Mh)return s.COMPRESSED_SIGNED_R11_EAC;if(i===gu)return s.COMPRESSED_RG11_EAC;if(i===Eh)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===wh||i===Th||i===bh||i===Ah||i===Rh||i===Ch||i===Nh||i===Ph||i===Lh||i===Dh||i===Ih||i===Uh||i===kh||i===Fh)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===wh)return a===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Th)return a===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===bh)return a===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Ah)return a===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Rh)return a===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Ch)return a===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Nh)return a===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Ph)return a===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Lh)return a===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Dh)return a===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Ih)return a===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Uh)return a===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===kh)return a===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Fh)return a===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Oh||i===zh||i===Bh)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===Oh)return a===_t?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===zh)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Bh)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===jh||i===Hh||i===xu||i===Gh)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===jh)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Hh)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===xu)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Gh)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Xa?t.UNSIGNED_INT_24_8:t[i]!==void 0?t[i]:null}return{convert:n}}const pC=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,mC=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class gC{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,n){if(this.texture===null){const i=new A1(e.texture);(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const n=e.cameras[0].viewport,i=new Bs({vertexShader:pC,fragmentShader:mC,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new tt(new eo(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class xC extends Vs{constructor(e,n){super();const i=this;let r=null,s=1,a=null,l="local-floor",c=1,u=null,h=null,p=null,f=null,g=null,y=null;const T=typeof XRWebGLBinding<"u",_=new gC,d={},m=n.getContextAttributes();let S=null,M=null;const R=[],A=[],x=new Je;let w=null,L=null;const P=new ii;P.viewport=new Ut;const U=new ii;U.viewport=new Ut;const j=[P,U],Q=new Cw;let I=null,K=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(O){let ee=R[O];return ee===void 0&&(ee=new Pd,R[O]=ee),ee.getTargetRaySpace()},this.getControllerGrip=function(O){let ee=R[O];return ee===void 0&&(ee=new Pd,R[O]=ee),ee.getGripSpace()},this.getHand=function(O){let ee=R[O];return ee===void 0&&(ee=new Pd,R[O]=ee),ee.getHandSpace()};function q(O){const ee=A.indexOf(O.inputSource);if(ee===-1)return;const ce=R[ee];ce!==void 0&&(ce.update(O.inputSource,O.frame,u||a),ce.dispatchEvent({type:O.type,data:O.inputSource}))}function W(){r.removeEventListener("select",q),r.removeEventListener("selectstart",q),r.removeEventListener("selectend",q),r.removeEventListener("squeeze",q),r.removeEventListener("squeezestart",q),r.removeEventListener("squeezeend",q),r.removeEventListener("end",W),r.removeEventListener("inputsourceschange",V);for(let O=0;O<R.length;O++){const ee=A[O];ee!==null&&(A[O]=null,R[O].disconnect(ee))}I=null,K=null,_.reset();for(const O in d)delete d[O];if(e.setRenderTarget(S),g=null,f=null,p=null,r=null,M=null,C.stop(),i.isPresenting=!1,e.setPixelRatio(w),e.setSize(x.width,x.height,!1),L!==null){const O=L.camera;O.fov=L.fov,O.zoom=L.zoom,O.updateProjectionMatrix(),L=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(O){s=O,i.isPresenting===!0&&Ge("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(O){l=O,i.isPresenting===!0&&Ge("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||a},this.setReferenceSpace=function(O){u=O},this.getBaseLayer=function(){return f!==null?f:g},this.getBinding=function(){return p===null&&T&&(p=new XRWebGLBinding(r,n)),p},this.getFrame=function(){return y},this.getSession=function(){return r},this.setSession=async function(O){if(r=O,r!==null){if(S=e.getRenderTarget(),r.addEventListener("select",q),r.addEventListener("selectstart",q),r.addEventListener("selectend",q),r.addEventListener("squeeze",q),r.addEventListener("squeezestart",q),r.addEventListener("squeezeend",q),r.addEventListener("end",W),r.addEventListener("inputsourceschange",V),m.xrCompatible!==!0&&await n.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(x),T&&"createProjectionLayer"in XRWebGLBinding.prototype){let ce=null,Ce=null,Me=null;m.depth&&(Me=m.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,ce=m.stencil?Vr:ns,Ce=m.stencil?Xa:Ji);const ze={colorFormat:n.RGBA8,depthFormat:Me,scaleFactor:s};p=this.getBinding(),f=p.createProjectionLayer(ze),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),M=new Zi(f.textureWidth,f.textureHeight,{format:$i,type:ri,depthTexture:new $a(f.textureWidth,f.textureHeight,Ce,void 0,void 0,void 0,void 0,void 0,void 0,ce),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{const ce={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};g=new XRWebGLLayer(r,n,ce),r.updateRenderState({baseLayer:g}),e.setPixelRatio(1),e.setSize(g.framebufferWidth,g.framebufferHeight,!1),M=new Zi(g.framebufferWidth,g.framebufferHeight,{format:$i,type:ri,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1,storeMultisampledDepthBuffer:g.ignoreDepthValues===!1,storeMultisampledStencilBuffer:g.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(c),u=null,a=await r.requestReferenceSpace(l),C.setContext(r),C.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function V(O){for(let ee=0;ee<O.removed.length;ee++){const ce=O.removed[ee],Ce=A.indexOf(ce);Ce>=0&&(A[Ce]=null,R[Ce].disconnect(ce))}for(let ee=0;ee<O.added.length;ee++){const ce=O.added[ee];let Ce=A.indexOf(ce);if(Ce===-1){for(let ze=0;ze<R.length;ze++)if(ze>=A.length){A.push(ce),Ce=ze;break}else if(A[ze]===null){A[ze]=ce,Ce=ze;break}if(Ce===-1)break}const Me=R[Ce];Me&&Me.connect(ce)}}function F(O,ee){ee===null?O.matrixWorld.copy(O.matrix):O.matrixWorld.multiplyMatrices(ee.matrixWorld,O.matrix),O.matrixWorldInverse.copy(O.matrixWorld).invert()}this.updateCamera=function(O){if(r===null)return;let ee=O.near,ce=O.far;_.texture!==null&&(_.depthNear>0&&(ee=_.depthNear),_.depthFar>0&&(ce=_.depthFar)),Q.near=U.near=P.near=ee,Q.far=U.far=P.far=ce,(I!==Q.near||K!==Q.far)&&(r.updateRenderState({depthNear:Q.near,depthFar:Q.far}),I=Q.near,K=Q.far),Q.layers.mask=O.layers.mask|6,P.layers.mask=Q.layers.mask&-5,U.layers.mask=Q.layers.mask&-3;const Ce=O.parent,Me=Q.cameras;F(Q,Ce);for(let ze=0;ze<Me.length;ze++)F(Me[ze],Ce);Q.projectionMatrix.copy(P.projectionMatrix),Q.projectionMatrixInverse.copy(P.projectionMatrixInverse),L===null&&O.isPerspectiveCamera&&(L={camera:O,fov:O.fov,zoom:O.zoom}),X(O,Q,Ce)};function X(O,ee,ce){ce===null?O.matrix.copy(ee.matrixWorld):(O.matrix.copy(ce.matrixWorld),O.matrix.invert(),O.matrix.multiply(ee.matrixWorld)),O.matrix.decompose(O.position,O.quaternion,O.scale),O.updateMatrixWorld(!0),O.projectionMatrix.copy(ee.projectionMatrix),O.projectionMatrixInverse.copy(ee.projectionMatrixInverse),O.isPerspectiveCamera&&(O.fov=dl*2*Math.atan(1/O.projectionMatrix.elements[5]),O.zoom=1)}this.getCamera=function(){return Q},this.getFoveation=function(){if(!(f===null&&g===null))return c},this.setFoveation=function(O){c=O,f!==null&&(f.fixedFoveation=O),g!==null&&g.fixedFoveation!==void 0&&(g.fixedFoveation=O)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(Q)},this.getCameraTexture=function(O){return d[O]};let Z=null;function ue(O,ee){if(h=ee.getViewerPose(u||a),y=ee,h!==null){const ce=h.views;g!==null&&(e.setRenderTargetFramebuffer(M,g.framebuffer),e.setRenderTarget(M));let Ce=!1;ce.length!==Q.cameras.length&&(Q.cameras.length=0,Ce=!0);for(let Fe=0;Fe<ce.length;Fe++){const Qe=ce[Fe];let it=null;if(g!==null)it=g.getViewport(Qe);else{const zt=p.getViewSubImage(f,Qe);it=zt.viewport,Fe===0&&(e.setRenderTargetTextures(M,zt.colorTexture,zt.depthStencilTexture),e.setRenderTarget(M))}let We=j[Fe];We===void 0&&(We=new ii,We.layers.enable(Fe),We.viewport=new Ut,j[Fe]=We),We.matrix.fromArray(Qe.transform.matrix),We.matrix.decompose(We.position,We.quaternion,We.scale),We.projectionMatrix.fromArray(Qe.projectionMatrix),We.projectionMatrixInverse.copy(We.projectionMatrix).invert(),We.viewport.set(it.x,it.y,it.width,it.height),Fe===0&&(Q.matrix.copy(We.matrix),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale)),Ce===!0&&Q.cameras.push(We)}const Me=r.enabledFeatures;if(Me&&Me.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&T){p=i.getBinding();const Fe=p.getDepthInformation(ce[0]);Fe&&Fe.isValid&&Fe.texture&&_.init(Fe,r.renderState)}if(Me&&Me.includes("camera-access")&&T){e.state.unbindTexture(),p=i.getBinding();for(let Fe=0;Fe<ce.length;Fe++){const Qe=ce[Fe].camera;if(Qe){let it=d[Qe];it||(it=new A1,d[Qe]=it);const We=p.getCameraImage(Qe);it.sourceTexture=We}}}}for(let ce=0;ce<R.length;ce++){const Ce=A[ce],Me=R[ce];Ce!==null&&Me!==void 0&&Me.update(Ce,ee,u||a)}Z&&Z(O,ee),ee.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ee}),y=null}const C=new D1;C.setAnimationLoop(ue),this.setAnimationLoop=function(O){Z=O},this.dispose=function(){}}}const vC=new Ft,G1=new $e;G1.set(-1,0,0,0,1,0,0,0,1);function _C(t,e){function n(_,d){_.matrixAutoUpdate===!0&&_.updateMatrix(),d.value.copy(_.matrix)}function i(_,d){d.color.getRGB(_.fogColor.value,R1(t)),d.isFog?(_.fogNear.value=d.near,_.fogFar.value=d.far):d.isFogExp2&&(_.fogDensity.value=d.density)}function r(_,d,m,S,M){d.isNodeMaterial?d.uniformsNeedUpdate=!1:d.isMeshBasicMaterial?s(_,d):d.isMeshLambertMaterial?(s(_,d),d.envMap&&(_.envMapIntensity.value=d.envMapIntensity)):d.isMeshToonMaterial?(s(_,d),p(_,d)):d.isMeshPhongMaterial?(s(_,d),h(_,d),d.envMap&&(_.envMapIntensity.value=d.envMapIntensity)):d.isMeshStandardMaterial?(s(_,d),f(_,d),d.isMeshPhysicalMaterial&&g(_,d,M)):d.isMeshMatcapMaterial?(s(_,d),y(_,d)):d.isMeshDepthMaterial?s(_,d):d.isMeshDistanceMaterial?(s(_,d),T(_,d)):d.isMeshNormalMaterial?s(_,d):d.isLineBasicMaterial?(a(_,d),d.isLineDashedMaterial&&l(_,d)):d.isPointsMaterial?c(_,d,m,S):d.isSpriteMaterial?u(_,d):d.isShadowMaterial?(_.color.value.copy(d.color),_.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function s(_,d){_.opacity.value=d.opacity,d.color&&_.diffuse.value.copy(d.color),d.emissive&&_.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(_.map.value=d.map,n(d.map,_.mapTransform)),d.alphaMap&&(_.alphaMap.value=d.alphaMap,n(d.alphaMap,_.alphaMapTransform)),d.bumpMap&&(_.bumpMap.value=d.bumpMap,n(d.bumpMap,_.bumpMapTransform),_.bumpScale.value=d.bumpScale,d.side===Dn&&(_.bumpScale.value*=-1)),d.normalMap&&(_.normalMap.value=d.normalMap,n(d.normalMap,_.normalMapTransform),_.normalScale.value.copy(d.normalScale),d.side===Dn&&_.normalScale.value.negate()),d.displacementMap&&(_.displacementMap.value=d.displacementMap,n(d.displacementMap,_.displacementMapTransform),_.displacementScale.value=d.displacementScale,_.displacementBias.value=d.displacementBias),d.emissiveMap&&(_.emissiveMap.value=d.emissiveMap,n(d.emissiveMap,_.emissiveMapTransform)),d.specularMap&&(_.specularMap.value=d.specularMap,n(d.specularMap,_.specularMapTransform)),d.alphaTest>0&&(_.alphaTest.value=d.alphaTest);const m=e.get(d),S=m.envMap,M=m.envMapRotation;S&&(_.envMap.value=S,_.envMapRotation.value.setFromMatrix4(vC.makeRotationFromEuler(M)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&_.envMapRotation.value.premultiply(G1),_.reflectivity.value=d.reflectivity,_.ior.value=d.ior,_.refractionRatio.value=d.refractionRatio),d.lightMap&&(_.lightMap.value=d.lightMap,_.lightMapIntensity.value=d.lightMapIntensity,n(d.lightMap,_.lightMapTransform)),d.aoMap&&(_.aoMap.value=d.aoMap,_.aoMapIntensity.value=d.aoMapIntensity,n(d.aoMap,_.aoMapTransform))}function a(_,d){_.diffuse.value.copy(d.color),_.opacity.value=d.opacity,d.map&&(_.map.value=d.map,n(d.map,_.mapTransform))}function l(_,d){_.dashSize.value=d.dashSize,_.totalSize.value=d.dashSize+d.gapSize,_.scale.value=d.scale}function c(_,d,m,S){_.diffuse.value.copy(d.color),_.opacity.value=d.opacity,_.size.value=d.size*m,_.scale.value=S*.5,d.map&&(_.map.value=d.map,n(d.map,_.uvTransform)),d.alphaMap&&(_.alphaMap.value=d.alphaMap,n(d.alphaMap,_.alphaMapTransform)),d.alphaTest>0&&(_.alphaTest.value=d.alphaTest)}function u(_,d){_.diffuse.value.copy(d.color),_.opacity.value=d.opacity,_.rotation.value=d.rotation,d.map&&(_.map.value=d.map,n(d.map,_.mapTransform)),d.alphaMap&&(_.alphaMap.value=d.alphaMap,n(d.alphaMap,_.alphaMapTransform)),d.alphaTest>0&&(_.alphaTest.value=d.alphaTest)}function h(_,d){_.specular.value.copy(d.specular),_.shininess.value=Math.max(d.shininess,1e-4)}function p(_,d){d.gradientMap&&(_.gradientMap.value=d.gradientMap)}function f(_,d){_.metalness.value=d.metalness,d.metalnessMap&&(_.metalnessMap.value=d.metalnessMap,n(d.metalnessMap,_.metalnessMapTransform)),_.roughness.value=d.roughness,d.roughnessMap&&(_.roughnessMap.value=d.roughnessMap,n(d.roughnessMap,_.roughnessMapTransform)),d.envMap&&(_.envMapIntensity.value=d.envMapIntensity)}function g(_,d,m){_.ior.value=d.ior,d.diffuseRoughness>0&&(_.diffuseRoughness.value=d.diffuseRoughness,d.diffuseRoughnessMap&&(_.diffuseRoughnessMap.value=d.diffuseRoughnessMap,n(d.diffuseRoughnessMap,_.diffuseRoughnessMapTransform))),d.sheen>0&&(_.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),_.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(_.sheenColorMap.value=d.sheenColorMap,n(d.sheenColorMap,_.sheenColorMapTransform)),d.sheenRoughnessMap&&(_.sheenRoughnessMap.value=d.sheenRoughnessMap,n(d.sheenRoughnessMap,_.sheenRoughnessMapTransform))),d.clearcoat>0&&(_.clearcoat.value=d.clearcoat,_.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(_.clearcoatMap.value=d.clearcoatMap,n(d.clearcoatMap,_.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(_.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,n(d.clearcoatRoughnessMap,_.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(_.clearcoatNormalMap.value=d.clearcoatNormalMap,n(d.clearcoatNormalMap,_.clearcoatNormalMapTransform),_.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Dn&&_.clearcoatNormalScale.value.negate())),d.dispersion>0&&(_.dispersion.value=d.dispersion),d.retroreflectivity>0&&(_.retroreflectivity.value=d.retroreflectivity),d.iridescence>0&&(_.iridescence.value=d.iridescence,_.iridescenceIOR.value=d.iridescenceIOR,_.iridescenceThicknessMinimum.value=d.iridescenceThicknessMinimum,_.iridescenceThicknessMaximum.value=d.iridescenceThicknessMaximum,d.iridescenceMap&&(_.iridescenceMap.value=d.iridescenceMap,n(d.iridescenceMap,_.iridescenceMapTransform)),d.iridescenceThicknessMap&&(_.iridescenceThicknessMap.value=d.iridescenceThicknessMap,n(d.iridescenceThicknessMap,_.iridescenceThicknessMapTransform))),d.transmission>0&&(_.transmission.value=d.transmission,_.transmissionSamplerMap.value=m.texture,_.transmissionSamplerSize.value.set(m.width,m.height),d.transmissionMap&&(_.transmissionMap.value=d.transmissionMap,n(d.transmissionMap,_.transmissionMapTransform)),_.thickness.value=d.thickness,d.thicknessMap&&(_.thicknessMap.value=d.thicknessMap,n(d.thicknessMap,_.thicknessMapTransform)),_.attenuationDistance.value=d.attenuationDistance,_.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(_.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(_.anisotropyMap.value=d.anisotropyMap,n(d.anisotropyMap,_.anisotropyMapTransform))),_.specularIntensity.value=d.specularIntensity,_.specularColor.value.copy(d.specularColor),d.specularColorMap&&(_.specularColorMap.value=d.specularColorMap,n(d.specularColorMap,_.specularColorMapTransform)),d.specularIntensityMap&&(_.specularIntensityMap.value=d.specularIntensityMap,n(d.specularIntensityMap,_.specularIntensityMapTransform))}function y(_,d){d.matcap&&(_.matcap.value=d.matcap)}function T(_,d){const m=e.get(d).light;_.referencePosition.value.setFromMatrixPosition(m.matrixWorld),_.nearDistance.value=m.shadow.camera.near,_.farDistance.value=m.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function yC(t,e,n,i){let r={},s={};function a(m,S){const M=S.program;i.uniformBlockBinding(m,M,r[m.id])}function l(m,S){let M=r[m.id];M===void 0&&(y(m),M=c(m),r[m.id]=M,m.addEventListener("dispose",_));const R=S.program;i.updateUBOMapping(m,R);const A=e.render.frame;s[m.id]!==A&&(u(m),s[m.id]=A)}function c(m){const S=t.createBuffer(),M=m.__size,R=m.usage;return t.bindBuffer(t.UNIFORM_BUFFER,S),t.bufferData(t.UNIFORM_BUFFER,M,R),t.bindBuffer(t.UNIFORM_BUFFER,null),S}function u(m){const S=r[m.id],M=m.uniforms,R=m.__cache;t.bindBuffer(t.UNIFORM_BUFFER,S);for(let A=0,x=M.length;A<x;A++){const w=M[A];if(Array.isArray(w))for(let L=0,P=w.length;L<P;L++)h(w[L],A,L,R);else h(w,A,0,R)}t.bindBuffer(t.UNIFORM_BUFFER,null)}function h(m,S,M,R){if(f(m,S,M,R)===!0){const A=m.__offset,x=m.value;if(Array.isArray(x)){let w=0;for(let L=0;L<x.length;L++){const P=x[L],U=T(P,!0);p(P,m.__data,w),w+=U.storage/Float32Array.BYTES_PER_ELEMENT}}else p(x,m.__data,0);t.bufferSubData(t.UNIFORM_BUFFER,A,m.__data)}}function p(m,S,M){typeof m=="number"||typeof m=="boolean"?S[M]=m:m.isMatrix3?(S[M]=m.elements[0],S[M+1]=m.elements[1],S[M+2]=m.elements[2],S[M+3]=0,S[M+4]=m.elements[3],S[M+5]=m.elements[4],S[M+6]=m.elements[5],S[M+7]=0,S[M+8]=m.elements[6],S[M+9]=m.elements[7],S[M+10]=m.elements[8],S[M+11]=0):ArrayBuffer.isView(m)?S.set(m.subarray(0,S.length-M),M):m.toArray(S,M)}function f(m,S,M,R){const A=m.value,x=S+"_"+M;if(Array.isArray(A)){R[x]===void 0&&(R[x]=[]);const w=R[x];let L=!1;for(let P=0;P<A.length;P++)g(A[P],w,P)===!0&&(L=!0);return L}return g(A,R,x)}function g(m,S,M){if(S[M]===void 0)return typeof m=="number"||typeof m=="boolean"?S[M]=m:ArrayBuffer.isView(m)?S[M]=m.slice():S[M]=m.clone(),!0;{const R=S[M];if(typeof m=="number"||typeof m=="boolean"){if(R!==m)return S[M]=m,!0}else{if(ArrayBuffer.isView(m))return!0;if(R.equals(m)===!1)return R.copy(m),!0}}return!1}function y(m){const S=m.uniforms;let M=0;const R=16;for(let x=0,w=S.length;x<w;x++){const L=Array.isArray(S[x])?S[x]:[S[x]];for(let P=0,U=L.length;P<U;P++){const j=L[P],Q=Array.isArray(j.value)?j.value:[j.value],I=Array.isArray(S[x])||Array.isArray(j.value);let K=M;for(let W=0,V=Q.length;W<V;W++){const F=Q[W],X=T(F,I),Z=M%R,ue=Z%X.boundary,C=Z+ue;M+=ue,C!==0&&R-C<X.storage&&(M+=R-C),W===0&&(K=M),M+=X.storage}const q=j.type==="int"?Int32Array:j.type==="uint"?Uint32Array:Float32Array;j.__data=new q((M-K)/Float32Array.BYTES_PER_ELEMENT),j.__offset=K}}const A=M%R;return A>0&&(M+=R-A),m.__size=M,m.__cache={},this}function T(m,S){const M={boundary:0,storage:0};return typeof m=="number"||typeof m=="boolean"?(M.boundary=4,M.storage=4):m.isVector2?(M.boundary=8,M.storage=8):m.isVector3||m.isColor?(M.boundary=16,M.storage=12):m.isVector4?(M.boundary=16,M.storage=16):m.isMatrix3?(M.boundary=16,M.storage=48):m.isMatrix4?(M.boundary=16,M.storage=64):m.isTexture?Ge("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(m)?(M.boundary=16,M.storage=m.byteLength):Ge("WebGLRenderer: Unsupported uniform value type.",m),S===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function _(m){const S=m.target;S.removeEventListener("dispose",_),t.deleteBuffer(r[S.id]),delete r[S.id],delete s[S.id]}function d(){for(const m in r)t.deleteBuffer(r[m]);r={},s={}}return{bind:a,update:l,dispose:d}}const SC=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Bi=null;function MC(){return Bi===null&&(Bi=new gw(SC,16,16,Os,Qi),Bi.name="DFG_LUT",Bi.minFilter=Vn,Bi.magFilter=Vn,Bi.wrapS=xr,Bi.wrapT=xr,Bi.generateMipmaps=!1,Bi.needsUpdate=!0),Bi}class V1{constructor(e={}){const{canvas:n=N2(),context:i=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:l=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:u=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:f=!1,outputBufferType:g=ri}=e;this.isWebGLRenderer=!0;let y;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");y=i.getContextAttributes().alpha}else y=a;const T=g,_=new Set([em,Qp,Jp]),d=new Set([ri,Ji,cl,Xa,Kp,Zp]),m=new Uint32Array(4),S=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[]};let R=null,A=null;const x=[],w=[];let L=null;this.domElement=n,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=_r,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const P=this;let U=!1,j=null,Q=null,I=null,K=null;this._outputColorSpace=di;let q=0,W=0,V=null,F=-1,X=null;const Z=new Ut,ue=new Ut;let C=null;const O=new Ze(0);let ee=0,ce=n.width,Ce=n.height,Me=1,ze=null,at=null;const Fe=new Ut(0,0,ce,Ce),Qe=new Ut(0,0,ce,Ce);let it=!1;const We=new fl,zt=new sm;let Rt=!1,Et=!1;const Mt=new Ft,Gt=new Y,Lt=new Ut,Bt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let yn=!1;function Jt(){return V===null?Me:1}let z=i;function $t(b,k){return n.getContext(b,k)}let gt,dt,we,St,ke,Oe,N,v,B,le,se,de,he,ie,re,ye,D,ae,ne,xe,ge,ve,Ie;try{const b={alpha:!0,depth:r,stencil:s,antialias:l,premultipliedAlpha:c,preserveDrawingBuffer:u,powerPreference:h,failIfMajorPerformanceCaveat:p};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${$p}`),n.addEventListener("webglcontextlost",Ue,!1),n.addEventListener("webglcontextrestored",Be,!1),n.addEventListener("webglcontextcreationerror",Ee,!1),z===null){const k="webgl2";if(z=$t(k,b),z===null)throw $t(k)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}He()}catch(b){throw n.removeEventListener("webglcontextlost",Ue,!1),n.removeEventListener("webglcontextrestored",Be,!1),n.removeEventListener("webglcontextcreationerror",Ee,!1),mt("WebGLRenderer: "+b.message),b}function He(){gt=new bA(z),gt.init(),ge=new hC(z,gt),dt=new mA(z,gt,e,ge),we=new dC(z,gt),dt.reversedDepthBuffer&&f&&we.buffers.depth.setReversed(!0),Q=z.createFramebuffer(),I=z.createFramebuffer(),K=z.createFramebuffer(),St=new CA(z),ke=new ZR,Oe=new fC(z,gt,we,ke,dt,ge,St),N=new TA(P),v=new Pw(z),ve=new hA(z,v),B=new AA(z,v,St,ve),le=new PA(z,B,v,ve,St),ae=new NA(z,dt,Oe),re=new gA(ke),se=new KR(P,N,gt,dt,ve,re),de=new _C(P,ke),he=new QR,ie=new sC(gt),D=new fA(P,N,we,le,y,c),ye=new uC(P,le,dt),Ie=new yC(z,St,dt,we),ne=new pA(z,gt,St),xe=new RA(z,gt,St),St.programs=se.programs,P.capabilities=dt,P.extensions=gt,P.properties=ke,P.renderLists=he,P.shadowMap=ye,P.state=we,P.info=St}T!==ri&&(L=new DA(T,n.width,n.height,l,r,s));const fe=new xC(P,z);this.xr=fe,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){const b=gt.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){const b=gt.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return Me},this.setPixelRatio=function(b){b!==void 0&&(Me=b,this.setSize(ce,Ce,!1))},this.getSize=function(b){return b.set(ce,Ce)},this.setSize=function(b,k,J=!0){if(fe.isPresenting){Ge("WebGLRenderer: Can't change size while VR device is presenting.");return}ce=b,Ce=k,n.width=Math.floor(b*Me),n.height=Math.floor(k*Me),J===!0&&(n.style.width=b+"px",n.style.height=k+"px"),L!==null&&L.setSize(n.width,n.height),this.setViewport(0,0,b,k)},this.getDrawingBufferSize=function(b){return b.set(ce*Me,Ce*Me).floor()},this.setDrawingBufferSize=function(b,k,J){ce=b,Ce=k,Me=J,n.width=Math.floor(b*J),n.height=Math.floor(k*J),this.setViewport(0,0,b,k)},this.setEffects=function(b){if(T===ri){mt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(b){for(let k=0;k<b.length;k++)if(b[k].isOutputPass===!0){Ge("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}L.setEffects(b||[])},this.getCurrentViewport=function(b){return b.copy(Z)},this.getViewport=function(b){return b.copy(Fe)},this.setViewport=function(b,k,J,G){b.isVector4?Fe.set(b.x,b.y,b.z,b.w):Fe.set(b,k,J,G),we.viewport(Z.copy(Fe).multiplyScalar(Jt()).round())},this.getScissor=function(b){return b.copy(Qe)},this.setScissor=function(b,k,J,G){b.isVector4?Qe.set(b.x,b.y,b.z,b.w):Qe.set(b,k,J,G),we.scissor(ue.copy(Qe).multiplyScalar(Jt()).round())},this.getScissorTest=function(){return it},this.setScissorTest=function(b){we.setScissorTest(it=b)},this.setOpaqueSort=function(b){ze=b},this.setTransparentSort=function(b){at=b},this.getClearColor=function(b){return b.copy(D.getClearColor())},this.setClearColor=function(){D.setClearColor(...arguments)},this.getClearAlpha=function(){return D.getClearAlpha()},this.setClearAlpha=function(){D.setClearAlpha(...arguments)},this.clear=function(b=!0,k=!0,J=!0){let G=0;if(b){let $=!1;if(V!==null){const Se=V.texture.format;$=_.has(Se)}if($){const Se=V.texture.type,Te=d.has(Se),_e=D.getClearColor(),Ae=D.getClearAlpha(),De=_e.r,Ve=_e.g,qe=_e.b;Te?(m[0]=De,m[1]=Ve,m[2]=qe,m[3]=Ae,z.clearBufferuiv(z.COLOR,0,m)):(S[0]=De,S[1]=Ve,S[2]=qe,S[3]=Ae,z.clearBufferiv(z.COLOR,0,S))}else G|=z.COLOR_BUFFER_BIT}k&&(G|=z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),J&&(G|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G!==0&&z.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(b){b.setRenderer(this),j=b},this.dispose=function(){n.removeEventListener("webglcontextlost",Ue,!1),n.removeEventListener("webglcontextrestored",Be,!1),n.removeEventListener("webglcontextcreationerror",Ee,!1),D.dispose(),he.dispose(),ie.dispose(),Oe.dispose(),ke.dispose(),N.dispose(),le.dispose(),B.dispose(),ve.dispose(),Ie.dispose(),se.dispose(),fe.dispose(),fe.removeEventListener("sessionstart",Xs),fe.removeEventListener("sessionend",On),Di.stop()};function Ue(b){b.preventDefault(),gg("WebGLRenderer: Context Lost."),U=!0}function Be(){gg("WebGLRenderer: Context Restored."),U=!1;const b=St.autoReset,k=ye.enabled,J=ye.autoUpdate,G=ye.needsUpdate,$=ye.type;He(),St.autoReset=b,ye.enabled=k,ye.autoUpdate=J,ye.needsUpdate=G,ye.type=$}function Ee(b){mt("WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function ft(b){const k=b.target;k.removeEventListener("dispose",ft),Vt(k)}function Vt(b){Fn(b),ke.remove(b)}function Fn(b){const k=ke.get(b).programs;k!==void 0&&(k.forEach(function(J){se.releaseProgram(J)}),b.isShaderMaterial&&se.releaseShaderCache(b))}this.renderBufferDirect=function(b,k,J,G,$,Se){k===null&&(k=Bt);const Te=$.isMesh&&$.matrixWorld.determinantAffine()<0,_e=er(b,k,J,G,$);we.setMaterial(G,Te);let Ae=J.index,De=1;if(G.wireframe===!0){if(Ae=B.getWireframeAttribute(J),Ae===void 0)return;De=2}const Ve=J.drawRange,qe=J.attributes.position;let Ne=Ve.start*De,Ye=(Ve.start+Ve.count)*De;Se!==null&&(Ne=Math.max(Ne,Se.start*De),Ye=Math.min(Ye,(Se.start+Se.count)*De)),Ae!==null?(Ne=Math.max(Ne,0),Ye=Math.min(Ye,Ae.count)):qe!=null&&(Ne=Math.max(Ne,0),Ye=Math.min(Ye,qe.count));const ht=Ye-Ne;if(ht<0||ht===1/0)return;ve.setup($,G,_e,J,Ae);let xt,vt=ne;if(Ae!==null&&(xt=v.get(Ae),vt=xe,vt.setIndex(xt)),$.isMesh)G.wireframe===!0?(we.setLineWidth(G.wireframeLinewidth*Jt()),vt.setMode(z.LINES)):vt.setMode(z.TRIANGLES);else if($.isLine){let Qt=G.linewidth;Qt===void 0&&(Qt=1),we.setLineWidth(Qt*Jt()),$.isLineSegments?vt.setMode(z.LINES):$.isLineLoop?vt.setMode(z.LINE_LOOP):vt.setMode(z.LINE_STRIP)}else $.isPoints?vt.setMode(z.POINTS):$.isSprite&&vt.setMode(z.TRIANGLES);if($.isBatchedMesh)if(gt.get("WEBGL_multi_draw"))vt.renderMultiDraw($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount);else{const Qt=$._multiDrawStarts,Le=$._multiDrawCounts,hn=$._multiDrawCount,lt=Ae?v.get(Ae).bytesPerElement:1,tr=ke.get(G).currentProgram.getUniforms();for(let en=0;en<hn;en++)tr.setValue(z,"_gl_DrawID",en),vt.render(Qt[en]/lt,Le[en])}else if($.isInstancedMesh)vt.renderInstances(Ne,ht,$.count);else if(J.isInstancedBufferGeometry){const Qt=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,Le=Math.min(J.instanceCount,Qt);vt.renderInstances(Ne,ht,Le)}else vt.render(Ne,ht)};function Yn(b,k,J,G){j!==null&&b.isNodeMaterial&&j.setObject(G,b),Rt===!0&&re.setState(b,J,!1),b.transparent===!0&&b.side===fr&&b.forceSinglePass===!1?(b.side=Dn,b.needsUpdate=!0,zn(b,k,G),b.side=Fs,b.needsUpdate=!0,zn(b,k,G),b.side=fr):zn(b,k,G)}this.compile=function(b,k,J=null){J===null&&(J=b),j!==null&&j.renderStart(b,k,J),A=ie.get(J),A.init(k),w.push(A),J.traverseVisible(function($){$.isLight&&$.layers.test(k.layers)&&(A.pushLight($),$.castShadow&&A.pushShadow($))}),b!==J&&b.traverseVisible(function($){$.isLight&&$.layers.test(k.layers)&&(A.pushLight($),$.castShadow&&A.pushShadow($))}),A.setupLights(),j!==null&&j.updateLights(A.state.lightsArray),Et=this.localClippingEnabled,Rt=re.init(this.clippingPlanes,Et),Rt===!0&&re.setGlobalState(this.clippingPlanes,k),j!==null&&ye.render(A.state.shadowsArray,J,k);const G=new Set;return b.traverse(function($){if(!($.isMesh||$.isPoints||$.isLine||$.isSprite))return;const Se=$.material;if(Se)if(Array.isArray(Se))for(let Te=0;Te<Se.length;Te++){const _e=Se[Te];Yn(_e,J,k,$),G.add(_e)}else Yn(Se,J,k,$),G.add(Se)}),A=w.pop(),j!==null&&j.renderEnd(),G},this.compileAsync=function(b,k,J=null){const G=this.compile(b,k,J);return new Promise($=>{function Se(){if(G.forEach(function(Te){const Ae=ke.get(Te).currentProgram;(Ae===void 0||Ae.isReady())&&G.delete(Te)}),G.size===0){$(b);return}setTimeout(Se,10)}gt.get("KHR_parallel_shader_compile")!==null?Se():setTimeout(Se,10)})};let io=null;function us(b){io&&io(b)}function Xs(){Di.stop()}function On(){Di.start()}const Di=new D1;Di.setAnimationLoop(us),typeof self<"u"&&Di.setContext(self),this.setAnimationLoop=function(b){io=b,fe.setAnimationLoop(b),b===null?Di.stop():Di.start()},fe.addEventListener("sessionstart",Xs),fe.addEventListener("sessionend",On),this.render=function(b,k){if(k!==void 0&&k.isCamera!==!0){mt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;j!==null&&j.renderStart(b,k);const J=fe.enabled===!0&&fe.isPresenting===!0,G=L!==null&&(V===null||J)&&L.begin(P,V);if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),fe.enabled===!0&&fe.isPresenting===!0&&(L===null||L.isCompositing()===!1)&&(fe.cameraAutoUpdate===!0&&fe.updateCamera(k),k=fe.getCamera()),b.isScene===!0&&b.onBeforeRender(P,b,k,V),A=ie.get(b,w.length),A.init(k),A.state.textureUnits=Oe.getTextureUnits(),w.push(A),Mt.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),k.isArrayCamera?zt.setFromArrayCamera(k):We.setFromProjectionMatrix(Mt,Ci,k.reversedDepth),Et=this.localClippingEnabled,Rt=re.init(this.clippingPlanes,Et),R=he.get(b,x.length),R.init(),x.push(R),this.info.render.frame++,fe.enabled===!0&&fe.isPresenting===!0){const Te=P.xr.getDepthSensingMesh();Te!==null&&Ar(Te,k,-1/0,P.sortObjects)}Ar(b,k,0,P.sortObjects),R.finish(),j!==null&&j.updateLights(A.state.lightsArray),P.sortObjects===!0&&R.sort(ze,at),yn=fe.enabled===!1||fe.isPresenting===!1||fe.hasDepthSensing()===!1,yn&&D.addToRenderList(R,b),this.info.autoReset===!0&&this.info.reset(),Rt===!0&&re.beginShadows();const $=A.state.shadowsArray;if(ye.render($,b,k),Rt===!0&&re.endShadows(),(G&&L.hasRenderPass())===!1){const Te=R.opaque,_e=R.transmissive;if(A.setupLights(),k.isArrayCamera){const Ae=k.cameras;if(_e.length>0)for(let De=0,Ve=Ae.length;De<Ve;De++){const qe=Ae[De];bl(Te,_e,b,qe)}yn&&D.render(b);for(let De=0,Ve=Ae.length;De<Ve;De++){const qe=Ae[De];Tl(R,b,qe,qe.viewport)}}else _e.length>0&&bl(Te,_e,b,k),yn&&D.render(b),Tl(R,b,k)}V!==null&&W===0&&(Oe.updateMultisampleRenderTarget(V),Oe.updateRenderTargetMipmap(V)),G&&L.end(P),b.isScene===!0&&b.onAfterRender(P,b,k),ve.resetDefaultState(),F=-1,X=null,w.pop(),w.length>0?(A=w[w.length-1],Oe.setTextureUnits(A.state.textureUnits),Rt===!0&&re.setGlobalState(P.clippingPlanes,A.state.camera)):A=null,x.pop(),x.length>0?R=x[x.length-1]:R=null,j!==null&&j.renderEnd()};function Ar(b,k,J,G){if(b.visible===!1)return;if(b.layers.test(k.layers)){if(b.isGroup)J=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(k);else if(b.isLight)A.pushLight(b),b.castShadow&&A.pushShadow(b);else if(b.isSprite){const Te=k.isArrayCamera?zt:We;if(!b.frustumCulled||b.intersectsFrustum(Te)){G&&Lt.setFromMatrixPosition(b.matrixWorld).applyMatrix4(Mt);const _e=le.update(b),Ae=b.material;Ae.visible&&R.push(b,_e,Ae,J,Lt.z,null,k)}}else if(b.isMesh||b.isLine||b.isPoints){const Te=k.isArrayCamera?zt:We;if(!b.frustumCulled||b.intersectsFrustum(Te)){const _e=le.update(b),Ae=b.material;if(G&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),Lt.copy(b.boundingSphere.center)):(_e.boundingSphere===null&&_e.computeBoundingSphere(),Lt.copy(_e.boundingSphere.center)),Lt.applyMatrix4(b.matrixWorld).applyMatrix4(Mt)),Array.isArray(Ae)){const De=_e.groups;for(let Ve=0,qe=De.length;Ve<qe;Ve++){const Ne=De[Ve],Ye=Ae[Ne.materialIndex];Ye&&Ye.visible&&R.push(b,_e,Ye,J,Lt.z,Ne,k)}}else Ae.visible&&R.push(b,_e,Ae,J,Lt.z,null,k)}}}const Se=b.children;for(let Te=0,_e=Se.length;Te<_e;Te++)Ar(Se[Te],k,J,G)}function Tl(b,k,J,G){const{opaque:$,transmissive:Se,transparent:Te}=b;A.setupLightsView(J),Rt===!0&&re.setGlobalState(P.clippingPlanes,J),G&&we.viewport(Z.copy(G)),$.length>0&&Ii($,k,J),Se.length>0&&Ii(Se,k,J),Te.length>0&&Ii(Te,k,J),we.buffers.depth.setTest(!0),we.buffers.depth.setMask(!0),we.buffers.color.setMask(!0),we.setPolygonOffset(!1)}function bl(b,k,J,G){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[G.id]===void 0){const Ne=gt.has("EXT_color_buffer_half_float")||gt.has("EXT_color_buffer_float");A.state.transmissionRenderTarget[G.id]=new Zi(1,1,{generateMipmaps:!0,type:Ne?Qi:ri,minFilter:Gr,samples:Math.max(4,dt.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:st.workingColorSpace})}const Se=A.state.transmissionRenderTarget[G.id],Te=G.viewport||Z;Se.setSize(Te.z*P.transmissionResolutionScale,Te.w*P.transmissionResolutionScale);const _e=P.getRenderTarget(),Ae=P.getActiveCubeFace(),De=P.getActiveMipmapLevel();P.setRenderTarget(Se),P.getClearColor(O),ee=P.getClearAlpha(),ee<1&&P.setClearColor(16777215,.5),P.clear(),yn&&D.render(J);const Ve=P.toneMapping;P.toneMapping=_r;const qe=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),A.setupLightsView(G),Rt===!0&&re.setGlobalState(P.clippingPlanes,G),Ii(b,J,G),Oe.updateMultisampleRenderTarget(Se),Oe.updateRenderTargetMipmap(Se),gt.has("WEBGL_multisampled_render_to_texture")===!1){let Ne=!1;for(let Ye=0,ht=k.length;Ye<ht;Ye++){const xt=k[Ye],{object:vt,geometry:Qt,material:Le,group:hn}=xt;if(Le.side===fr&&vt.layers.test(G.layers)){const lt=Le.side;Le.side=Dn,Le.needsUpdate=!0,Ui(vt,J,G,Qt,Le,hn),Le.side=lt,Le.needsUpdate=!0,Ne=!0}}Ne===!0&&(Oe.updateMultisampleRenderTarget(Se),Oe.updateRenderTargetMipmap(Se))}P.setRenderTarget(_e,Ae,De),P.setClearColor(O,ee),qe!==void 0&&(G.viewport=qe),P.toneMapping=Ve}function Ii(b,k,J){const G=k.isScene===!0?k.overrideMaterial:null;for(let $=0,Se=b.length;$<Se;$++){const Te=b[$],{object:_e,geometry:Ae,group:De}=Te;let Ve=Te.material;Ve.allowOverride===!0&&G!==null&&(Ve=G),_e.layers.test(J.layers)&&Ui(_e,k,J,Ae,Ve,De)}}function Ui(b,k,J,G,$,Se){j!==null&&$.isNodeMaterial&&j.setObject(b,$),b.onBeforeRender(P,k,J,G,$,Se),b.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),$.onBeforeRender(P,k,J,G,b,Se),$.transparent===!0&&$.side===fr&&$.forceSinglePass===!1?($.side=Dn,$.needsUpdate=!0,P.renderBufferDirect(J,k,G,$,b,Se),$.side=Fs,$.needsUpdate=!0,P.renderBufferDirect(J,k,G,$,b,Se),$.side=fr):P.renderBufferDirect(J,k,G,$,b,Se),b.onAfterRender(P,k,J,G,$,Se)}function ot(b){let k=0;for(const J of b)J.texture!==null&&k++;return k}function zn(b,k,J){k.isScene!==!0&&(k=Bt);const G=ke.get(b),$=A.state.lights,Se=A.state.shadowsArray,Te=$.state.version,_e=se.getParameters(b,$.state,Se,k,J,A.state.lightProbeGridArray),Ae=se.getProgramCacheKey(_e);let De=G.programs;G.environment=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?k.environment:null,G.fog=k.fog;const Ve=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap;G.envMap=N.get(b.envMap||G.environment,Ve),G.envMapRotation=G.environment!==null&&b.envMap===null?k.environmentRotation:b.envMapRotation,De===void 0&&(b.addEventListener("dispose",ft),De=new Map,G.programs=De,G.programVariants=new Map);let qe=De.get(Ae);if(qe!==void 0){if(G.currentProgram===qe&&G.lightsStateVersion===Te)return Rr(b,_e),qe}else _e.uniforms=se.getUniforms(b),j!==null&&b.isNodeMaterial&&j.build(b,J,_e),b.onBeforeCompile(_e,P),qe=se.acquireProgram(_e,Ae),De.set(Ae,qe),G.uniforms=_e.uniforms;const Ne=G.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(Ne.clippingPlanes=re.uniform),Rr(b,_e),G.needsLights=fs(b),G.lightsStateVersion=Te,G.needsLights&&(Ne.ambientLightColor.value=$.state.ambient,Ne.lightProbe.value=$.state.probe,Ne.sunLights.value=$.state.sun,Ne.sunLightShadows.value=$.state.sunShadow,Ne.directionalLights.value=$.state.directional,Ne.directionalLightShadows.value=$.state.directionalShadow,Ne.spotLights.value=$.state.spot,Ne.spotLightShadows.value=$.state.spotShadow,Ne.rectAreaLights.value=$.state.rectArea,Ne.ltc_1.value=$.state.rectAreaLTC1,Ne.ltc_2.value=$.state.rectAreaLTC2,Ne.pointLights.value=$.state.point,Ne.pointLightShadows.value=$.state.pointShadow,Ne.hemisphereLights.value=$.state.hemi,Ne.sunShadowMatrix.value=$.state.sunShadowMatrix,Ne.sunShadowCascade.value=$.state.sunShadowCascade,Ne.directionalShadowMatrix.value=$.state.directionalShadowMatrix,Ne.spotLightMatrix.value=$.state.spotLightMatrix,Ne.spotLightMap.value=$.state.spotLightMap,Ne.pointShadowMatrix.value=$.state.pointShadowMatrix),G.numLightProbeGrids=ot(A.state.lightProbeGridArray),G.currentProgram=qe,G.uniformsList=null,qe}function Al(b,k,J,G,$){const Se=ke.get(b),Te=Se.currentProgram.id+","+G+","+$;let _e=Se.programVariants.get(Te);return _e===void 0?(_e=zn(b,k,J),Se.programVariants.set(Te,_e)):(Se.currentProgram=_e,Se.uniformsList=null,Se.outputColorSpace=G,Se.toneMapping=$),_e}function ds(b){if(b.uniformsList===null){const k=b.currentProgram.getUniforms();b.uniformsList=Bc.seqWithValue(k.seq,b.uniforms)}return b.uniformsList}function Rr(b,k){const J=ke.get(b);J.outputColorSpace=k.outputColorSpace,J.batching=k.batching,J.batchingColor=k.batchingColor,J.instancing=k.instancing,J.instancingColor=k.instancingColor,J.instancingMorph=k.instancingMorph,J.skinning=k.skinning,J.morphTargets=k.morphTargets,J.morphNormals=k.morphNormals,J.morphColors=k.morphColors,J.morphTargetsCount=k.morphTargetsCount,J.numClippingPlanes=k.numClippingPlanes,J.numIntersection=k.numClipIntersection,J.vertexAlphas=k.vertexAlphas,J.vertexTangents=k.vertexTangents,J.toneMapping=k.toneMapping}function er(b,k,J,G,$){k.isScene!==!0&&(k=Bt),Oe.resetTextureUnits();const Se=k.fog,Te=G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial?k.environment:null,_e=V===null?P.outputColorSpace:V.isXRRenderTarget===!0?V.texture.colorSpace:st.workingColorSpace,Ae=G.isMeshStandardMaterial||G.isMeshLambertMaterial&&!G.envMap||G.isMeshPhongMaterial&&!G.envMap,De=N.get(G.envMap||Te,Ae),Ve=G.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,qe=!!J.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),Ne=!!J.morphAttributes.position,Ye=!!J.morphAttributes.normal,ht=!!J.morphAttributes.color;let xt=_r;G.toneMapped&&(V===null||V.isXRRenderTarget===!0)&&(xt=P.toneMapping);const vt=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,Qt=vt!==void 0?vt.length:0,Le=ke.get(G),hn=A.state.lights;if(Rt===!0&&(Et===!0||b!==X)){const ct=b===X&&G.id===F;re.setState(G,b,ct)}let lt=!1,tr=!1;G.version===Le.__version?Le.needsLights&&Le.lightsStateVersion!==hn.state.version||$.isBatchedMesh&&Le.batching===!1||!$.isBatchedMesh&&Le.batching===!0||$.isBatchedMesh&&Le.batchingColor===!0&&$._colorsTexture===null||$.isBatchedMesh&&Le.batchingColor===!1&&$._colorsTexture!==null||$.isInstancedMesh&&Le.instancing===!1||!$.isInstancedMesh&&Le.instancing===!0||$.isSkinnedMesh&&Le.skinning===!1||!$.isSkinnedMesh&&Le.skinning===!0||$.isInstancedMesh&&Le.instancingColor===!0&&$.instanceColor===null||$.isInstancedMesh&&Le.instancingColor===!1&&$.instanceColor!==null||$.isInstancedMesh&&Le.instancingMorph===!0&&$.morphTexture===null||$.isInstancedMesh&&Le.instancingMorph===!1&&$.morphTexture!==null||Le.envMap!==De||G.fog===!0&&Le.fog!==Se||Le.numClippingPlanes!==void 0&&(Le.numClippingPlanes!==re.numPlanes||Le.numIntersection!==re.numIntersection)||Le.vertexAlphas!==Ve||Le.vertexTangents!==qe||Le.morphTargets!==Ne||Le.morphNormals!==Ye||Le.morphColors!==ht||Le.morphTargetsCount!==Qt||Le.numLightProbeGrids!==ot(A.state.lightProbeGridArray)?lt=!0:(Le.outputColorSpace!==_e||Le.toneMapping!==xt)&&(tr=!0):(lt=!0,Le.__version=G.version);let en=Le.currentProgram;(lt===!0||tr===!0)&&(en=tr===!0?Al(G,k,$,_e,xt):zn(G,k,$),j&&G.isNodeMaterial&&j.onUpdateProgram(G,en,Le));let nr=!1,ki=!1,ir=!1;const rt=en.getUniforms(),tn=Le.uniforms;if(we.useProgram(en.program)&&(nr=!0,ki=!0,ir=!0),G.id!==F&&(F=G.id,ki=!0),nr||X!==b){we.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),rt.setValue(z,"projectionMatrix",b.projectionMatrix),rt.setValue(z,"viewMatrix",b.matrixWorldInverse);const Ct=rt.map.cameraPosition;Ct!==void 0&&Ct.setValue(z,Gt.setFromMatrixPosition(b.matrixWorld)),dt.logarithmicDepthBuffer&&rt.setValue(z,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&rt.setValue(z,"isOrthographic",b.isOrthographicCamera===!0),X!==b&&(X=b,ki=!0,ir=!0)}if(Le.needsLights&&(hn.state.sunShadowMap.length>0&&rt.setValue(z,"sunShadowMap",hn.state.sunShadowMap,Oe),hn.state.directionalShadowMap.length>0&&rt.setValue(z,"directionalShadowMap",hn.state.directionalShadowMap,Oe),hn.state.spotShadowMap.length>0&&rt.setValue(z,"spotShadowMap",hn.state.spotShadowMap,Oe),hn.state.pointShadowMap.length>0&&rt.setValue(z,"pointShadowMap",hn.state.pointShadowMap,Oe)),$.isSkinnedMesh){rt.setOptional(z,$,"bindMatrix"),rt.setOptional(z,$,"bindMatrixInverse");const ct=$.skeleton;ct&&(ct.boneTexture===null&&ct.computeBoneTexture(),rt.setValue(z,"boneTexture",ct.boneTexture,Oe))}$.isBatchedMesh&&(rt.setOptional(z,$,"batchingTexture"),rt.setValue(z,"batchingTexture",$._matricesTexture,Oe),rt.setOptional(z,$,"batchingIdTexture"),rt.setValue(z,"batchingIdTexture",$._indirectTexture,Oe),rt.setOptional(z,$,"batchingColorTexture"),$._colorsTexture!==null&&rt.setValue(z,"batchingColorTexture",$._colorsTexture,Oe));const Bn=J.morphAttributes;if((Bn.position!==void 0||Bn.normal!==void 0||Bn.color!==void 0)&&ae.update($,J,en),(ki||Le.receiveShadow!==$.receiveShadow)&&(Le.receiveShadow=$.receiveShadow,rt.setValue(z,"receiveShadow",$.receiveShadow)),(G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial)&&G.envMap===null&&k.environment!==null&&(tn.envMapIntensity.value=k.environmentIntensity),tn.dfgLUT!==void 0&&(tn.dfgLUT.value=MC()),ki){if(rt.setValue(z,"toneMappingExposure",P.toneMappingExposure),Le.needsLights&&Rl(tn,ir),Se&&G.fog===!0&&de.refreshFogUniforms(tn,Se),de.refreshMaterialUniforms(tn,G,Me,Ce,A.state.transmissionRenderTarget[b.id]),Le.needsLights&&Le.numLightProbeGrids>0){const ct=M;let Ct=0;for(const _i of A.state.lightProbeGridArray)_i.texture!==null&&(ct.textures[Ct]=_i.texture,ct.min[Ct]=_i.boundingBox.min,ct.max[Ct]=_i.boundingBox.max,ct.resolution[Ct]=_i.resolution,Ct++);for(const _i in ct)ct[_i].length=Ct;tn.probesSH.value=ct.textures,tn.probesMin.value=ct.min,tn.probesMax.value=ct.max,tn.probesResolution.value=ct.resolution}Bc.upload(z,ds(Le),tn,Oe)}if(G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(Bc.upload(z,ds(Le),tn,Oe),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&rt.setValue(z,"center",$.center),rt.setValue(z,"modelViewMatrix",$.modelViewMatrix),rt.setValue(z,"normalMatrix",$.normalMatrix),rt.setValue(z,"modelMatrix",$.matrixWorld),G.uniformsGroups!==void 0){const ct=G.uniformsGroups;for(let Ct=0,_i=ct.length;Ct<_i;Ct++){const $s=ct[Ct];Ie.update($s,en),Ie.bind($s,en)}}return en}function Rl(b,k){b.ambientLightColor.needsUpdate=k,b.lightProbe.needsUpdate=k,b.sunLights.needsUpdate=k,b.sunLightShadows.needsUpdate=k,b.directionalLights.needsUpdate=k,b.directionalLightShadows.needsUpdate=k,b.pointLights.needsUpdate=k,b.pointLightShadows.needsUpdate=k,b.spotLights.needsUpdate=k,b.spotLightShadows.needsUpdate=k,b.rectAreaLights.needsUpdate=k,b.hemisphereLights.needsUpdate=k}function fs(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return q},this.getActiveMipmapLevel=function(){return W},this.getRenderTarget=function(){return V},this.setRenderTargetTextures=function(b,k,J){const G=ke.get(b);G.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,G.__autoAllocateDepthBuffer===!1&&(G.__useRenderToTexture=!1),ke.get(b.texture).__webglTexture=k,ke.get(b.depthTexture).__webglTexture=G.__autoAllocateDepthBuffer?void 0:J,G.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,k){const J=ke.get(b);J.__webglFramebuffer=k,J.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(b,k=0,J=0){V=b,q=k,W=J;let G=null,$=!1,Se=!1;if(b){const _e=ke.get(b);if(_e.__useDefaultFramebuffer!==void 0){we.bindFramebuffer(z.FRAMEBUFFER,_e.__webglFramebuffer),Z.copy(b.viewport),ue.copy(b.scissor),C=b.scissorTest,we.viewport(Z),we.scissor(ue),we.setScissorTest(C),F=-1;return}else if(_e.__webglFramebuffer===void 0)Oe.setupRenderTarget(b);else if(_e.__hasExternalTextures)Oe.rebindTextures(b,ke.get(b.texture).__webglTexture,ke.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){const Ve=b.depthTexture;if(_e.__boundDepthTexture!==Ve){if(Ve!==null&&ke.has(Ve)&&(b.width!==Ve.image.width||b.height!==Ve.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Oe.setupDepthRenderbuffer(b)}}const Ae=b.texture;(Ae.isData3DTexture||Ae.isDataArrayTexture||Ae.isCompressedArrayTexture)&&(Se=!0);const De=ke.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(De[k])?G=De[k][J]:G=De[k],$=!0):b.samples>0&&Oe.useMultisampledRTT(b)===!1?G=ke.get(b).__webglMultisampledFramebuffer:Array.isArray(De)?G=De[J]:G=De,Z.copy(b.viewport),ue.copy(b.scissor),C=b.scissorTest}else Z.copy(Fe).multiplyScalar(Me).floor(),ue.copy(Qe).multiplyScalar(Me).floor(),C=it;if(J!==0&&(G=Q),we.bindFramebuffer(z.FRAMEBUFFER,G)&&we.drawBuffers(b,G),we.viewport(Z),we.scissor(ue),we.setScissorTest(C),$){const _e=ke.get(b.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+k,_e.__webglTexture,J)}else if(Se){const _e=k;for(let Ae=0;Ae<b.textures.length;Ae++){const De=ke.get(b.textures[Ae]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+Ae,De.__webglTexture,J,_e)}}else if(b!==null&&J!==0){const _e=ke.get(b.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,_e.__webglTexture,J)}F=-1};function Cl(b){const k=ke.get(b);return(k.__readFormat!==b.format||k.__readType!==b.type)&&(k.__readFormat=b.format,k.__readType=b.type,k.__formatReadable=dt.textureFormatReadable(b.format),k.__typeReadable=dt.textureTypeReadable(b.type)),k}this.readRenderTargetPixels=function(b,k,J,G,$,Se,Te,_e=0){if(!(b&&b.isWebGLRenderTarget)){mt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ae=ke.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Te!==void 0&&(Ae=Ae[Te],Array.isArray(Ae)&&(Ae=Ae[0])),Ae){we.bindFramebuffer(z.FRAMEBUFFER,Ae);try{const De=b.textures[_e],Ve=De.format,qe=De.type;b.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+_e);const Ne=Cl(De);if(Ne.__formatReadable===!1){mt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ne.__typeReadable===!1){mt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=b.width-G&&J>=0&&J<=b.height-$&&z.readPixels(k,J,G,$,ge.convert(Ve),ge.convert(qe),Se)}finally{const De=V!==null?ke.get(V).__webglFramebuffer:null;we.bindFramebuffer(z.FRAMEBUFFER,De)}}},this.readRenderTargetPixelsAsync=async function(b,k,J,G,$,Se,Te,_e=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ae=ke.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Te!==void 0&&(Ae=Ae[Te],Array.isArray(Ae)&&(Ae=Ae[0])),Ae)if(k>=0&&k<=b.width-G&&J>=0&&J<=b.height-$){we.bindFramebuffer(z.FRAMEBUFFER,Ae);const De=b.textures[_e],Ve=De.format,qe=De.type;b.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+_e);const Ne=Cl(De);if(Ne.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ne.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Ye=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,Ye),z.bufferData(z.PIXEL_PACK_BUFFER,Se.byteLength,z.STREAM_READ),z.readPixels(k,J,G,$,ge.convert(Ve),ge.convert(qe),0),z.bindBuffer(z.PIXEL_PACK_BUFFER,null);const ht=V!==null?ke.get(V).__webglFramebuffer:null;we.bindFramebuffer(z.FRAMEBUFFER,ht);const xt=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await P2(z,xt,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,Ye),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,Se),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),z.deleteBuffer(Ye),z.deleteSync(xt),Se}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,k=null,J=0){const G=Math.pow(2,-J),$=Math.floor(b.image.width*G),Se=Math.floor(b.image.height*G),Te=k!==null?k.x:0,_e=k!==null?k.y:0;Oe.setTexture2D(b,0),z.copyTexSubImage2D(z.TEXTURE_2D,J,0,0,Te,_e,$,Se),we.unbindTexture()},this.copyTextureToTexture=function(b,k,J=null,G=null,$=0,Se=0){let Te,_e,Ae,De,Ve,qe,Ne,Ye,ht;const xt=b.isCompressedTexture?b.mipmaps[Se]:b.image;if(J!==null)Te=J.max.x-J.min.x,_e=J.max.y-J.min.y,Ae=J.isBox3?J.max.z-J.min.z:1,De=J.min.x,Ve=J.min.y,qe=J.isBox3?J.min.z:0;else{const rt=Math.pow(2,-$);Te=Math.floor(xt.width*rt),_e=Math.floor(xt.height*rt),b.isDataArrayTexture?Ae=xt.depth:b.isData3DTexture?Ae=Math.floor(xt.depth*rt):Ae=1,De=0,Ve=0,qe=0}G!==null?(Ne=G.x,Ye=G.y,ht=G.z):(Ne=0,Ye=0,ht=0);const vt=ge.convert(k.format),Qt=ge.convert(k.type);let Le;k.isData3DTexture?(Oe.setTexture3D(k,0),Le=z.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(Oe.setTexture2DArray(k,0),Le=z.TEXTURE_2D_ARRAY):(Oe.setTexture2D(k,0),Le=z.TEXTURE_2D),we.activeTexture(z.TEXTURE0),we.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,k.flipY),we.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),we.pixelStorei(z.UNPACK_ALIGNMENT,k.unpackAlignment);const hn=we.getParameter(z.UNPACK_ROW_LENGTH),lt=we.getParameter(z.UNPACK_IMAGE_HEIGHT),tr=we.getParameter(z.UNPACK_SKIP_PIXELS),en=we.getParameter(z.UNPACK_SKIP_ROWS),nr=we.getParameter(z.UNPACK_SKIP_IMAGES);we.pixelStorei(z.UNPACK_ROW_LENGTH,xt.width),we.pixelStorei(z.UNPACK_IMAGE_HEIGHT,xt.height),we.pixelStorei(z.UNPACK_SKIP_PIXELS,De),we.pixelStorei(z.UNPACK_SKIP_ROWS,Ve),we.pixelStorei(z.UNPACK_SKIP_IMAGES,qe);const ki=b.isDataArrayTexture||b.isData3DTexture,ir=k.isDataArrayTexture||k.isData3DTexture;if(b.isDepthTexture){const rt=ke.get(b),tn=ke.get(k),Bn=ke.get(rt.__renderTarget),ct=ke.get(tn.__renderTarget);we.bindFramebuffer(z.READ_FRAMEBUFFER,Bn.__webglFramebuffer),we.bindFramebuffer(z.DRAW_FRAMEBUFFER,ct.__webglFramebuffer);for(let Ct=0;Ct<Ae;Ct++)ki&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,ke.get(b).__webglTexture,$,qe+Ct),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,ke.get(k).__webglTexture,Se,ht+Ct)),z.blitFramebuffer(De,Ve,De+Te,Ve+_e,Ne,Ye,Ne+Te,Ye+_e,z.DEPTH_BUFFER_BIT,z.NEAREST);we.bindFramebuffer(z.READ_FRAMEBUFFER,null),we.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if($!==0||b.isRenderTargetTexture||ke.has(b)){const rt=ke.get(b),tn=ke.get(k);we.bindFramebuffer(z.READ_FRAMEBUFFER,I),we.bindFramebuffer(z.DRAW_FRAMEBUFFER,K);for(let Bn=0;Bn<Ae;Bn++)ki?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,rt.__webglTexture,$,qe+Bn):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,rt.__webglTexture,$),ir?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,tn.__webglTexture,Se,ht+Bn):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,tn.__webglTexture,Se),$!==0?z.blitFramebuffer(De,Ve,De+Te,Ve+_e,Ne,Ye,Ne+Te,Ye+_e,z.COLOR_BUFFER_BIT,z.NEAREST):ir?z.copyTexSubImage3D(Le,Se,Ne,Ye,ht+Bn,De,Ve,Te,_e):z.copyTexSubImage2D(Le,Se,Ne,Ye,De,Ve,Te,_e);we.bindFramebuffer(z.READ_FRAMEBUFFER,null),we.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else ir?b.isDataTexture||b.isData3DTexture?z.texSubImage3D(Le,Se,Ne,Ye,ht,Te,_e,Ae,vt,Qt,xt.data):k.isCompressedArrayTexture?z.compressedTexSubImage3D(Le,Se,Ne,Ye,ht,Te,_e,Ae,vt,xt.data):z.texSubImage3D(Le,Se,Ne,Ye,ht,Te,_e,Ae,vt,Qt,xt):b.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,Se,Ne,Ye,Te,_e,vt,Qt,xt.data):b.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,Se,Ne,Ye,xt.width,xt.height,vt,xt.data):z.texSubImage2D(z.TEXTURE_2D,Se,Ne,Ye,Te,_e,vt,Qt,xt);we.pixelStorei(z.UNPACK_ROW_LENGTH,hn),we.pixelStorei(z.UNPACK_IMAGE_HEIGHT,lt),we.pixelStorei(z.UNPACK_SKIP_PIXELS,tr),we.pixelStorei(z.UNPACK_SKIP_ROWS,en),we.pixelStorei(z.UNPACK_SKIP_IMAGES,nr),Se===0&&k.generateMipmaps===!0&&k.mipmapsAutoUpdate===!0&&z.generateMipmap(Le),we.unbindTexture()},this.initRenderTarget=function(b){ke.get(b).__webglFramebuffer===void 0&&Oe.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?Oe.setTextureCube(b,0):b.isData3DTexture?Oe.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?Oe.setTexture2DArray(b,0):Oe.setTexture2D(b,0),we.unbindTexture()},this.resetState=function(){q=0,W=0,V=null,we.reset(),ve.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ci}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const n=this.getContext();n.drawingBufferColorSpace=st._getDrawingBufferColorSpace(e),n.unpackColorSpace=st._getUnpackColorSpace()}}const dm=t=>new Ws({color:t,roughness:.9,transparent:!0,opacity:1}),qn=(t,e={})=>new Ws({color:t,roughness:.55,metalness:.05,...e});function ut(t,e,n,i,r=0,s=0,a=0){const l=new tt(new ls(t,e,n),i);return l.position.set(r,s,a),l}function js(t,e,n=0,i=0,r=0){const s=new tt(new zs(t,24,18),e);return s.position.set(n,i,r),s}const Rn=qn(15990013),W1=qn(8246268),cs=qn(3718648),$u=qn(6220500),no=qn(14742270),Sr=qn(1985879),X1=new El({color:12248829,roughness:.08,metalness:0,transmission:.55,transparent:!0,opacity:.8});function Wr(t,e,n,i){const r=new tt(new zs(t,20,14),new El({color:14743551,transparent:!0,opacity:.35,roughness:.05,metalness:0,clearcoat:1,clearcoatRoughness:.1}));return r.position.set(e,n,i),r}const EC=({add:t})=>{t(ut(1.6,.1,.6,cs,0,-.1,0)),t(ut(.12,.55,.4,Rn,-.55,.23,0)),t(ut(.12,.45,.4,$u,-.38,.18,0)),t(ut(.12,.5,.4,W1,-.22,.2,0));const e=[];for(let n=0;n<7;n++){const i=js(.045+n%3*.02,no,-.6+n*.2,.5+n%2*.25,n%3*.15-.1);e.push(i),t(i)}return n=>e.forEach((i,r)=>{i.position.y=.55+Math.sin(n*1.4+r*1.7)*.16,i.position.x+=Math.sin(n*.8+r)*6e-4})},wC=({add:t})=>{const e=new tt(new eo(2,1.2),new El({color:10090212,roughness:.05,transparent:!0,opacity:.5}));e.rotation.x=-Math.PI/2,e.position.y=-.49,t(e);const n=new An,i=new tt(new vn(.045,.045,1.5,12),Sr);i.position.y=.35,n.add(i);const r=ut(.5,.12,.24,Rn,0,-.42,0);n.add(r);for(let u=0;u<5;u++)n.add(ut(.06,.18,.1,no,-.2+u*.1,-.56,0));n.rotation.z=.32,n.position.set(.25,.05,0),t(n);const s=new tt(new vn(.28,.22,.42,20),cs);s.position.set(-.55,-.28,.1),t(s);const a=new tt(new vn(.25,.25,.03,20),X1);a.position.set(-.55,-.1,.1),t(a);const l=Wr(.09,-.45,.05,.2),c=Wr(.06,-.68,.15,.05);return t(l,c),u=>{n.rotation.z=.32+Math.sin(u*1.6)*.14,n.position.x=.25+Math.cos(u*1.6)*.12,l.position.y=.05+Math.sin(u*1.2)*.05,c.position.y=.15+Math.cos(u*1.5)*.05}},TC=({add:t})=>{const e=new tt(new vn(.42,.34,.8,20),qn(5995141));e.position.y=-.15,t(e);const n=new tt(new vn(.38,.3,.3,20),Rn);n.position.y=.22,t(n);const i=new tt(new vn(.46,.46,.07,20),qn(4154736));i.position.set(-.35,.55,0),i.rotation.z=-.9,t(i);const r=[],s=[16020150,16498468,3462041];for(let a=0;a<3;a++){const l=ut(.14,.1,.05,qn(s[a]),0,.6+a*.16,(a-1)*.18);r.push(l),t(l)}return a=>r.forEach((l,c)=>{l.position.y=.62+Math.abs(Math.sin(a*1.8+c*2))*.3,l.rotation.set(a*(1+c*.3),a*(.6+c*.2),0)})},bC=({add:t})=>{const e=[cs,Rn,$u];for(let s=0;s<3;s++){const a=new tt(new vn(.42-s*.03,.3-s*.03,.09,28),e[s]);a.position.y=-.42+s*.1,t(a)}const n=new An;n.add(new tt(new vn(.03,.03,.5,10),qn(12114400,{metalness:.6,roughness:.25})));const i=new tt(new zs(.11,16,10),qn(12114400,{metalness:.6,roughness:.25}));i.scale.y=.45,i.position.y=-.3,n.add(i),n.position.set(.5,-.18,.15),n.rotation.z=-.5,t(n);const r=[Wr(.1,-.4,.15,.2),Wr(.07,-.25,.4,0),Wr(.12,.15,.5,.25),Wr(.06,.4,.3,-.15)];return r.forEach(s=>t(s)),s=>r.forEach((a,l)=>{a.position.y+=.0025,a.position.y>.9&&(a.position.y=-.2),a.position.x+=Math.sin(s*2+l*1.9)*.001})},AC=({add:t})=>{const e=ut(1.5,1.5,.12,Rn);t(e);const n=new tt(new eo(1.3,1.3),X1);n.position.z=.07,t(n);const i=ut(.07,1.34,.16,Rn,0,0,.03),r=ut(1.34,.07,.16,Rn,0,0,.03);t(i,r);const s=js(.07,qn(16639626,{emissive:16498468,emissiveIntensity:.7}),-.45,.45,.12);t(s);const a=new An;return a.add(ut(.26,.26,.09,$u)),a.add(ut(.1,.1,.12,cs,.02,.02,.06)),a.position.set(.32,-.32,.16),t(a),l=>{const c=l*1.7;a.position.x=Math.cos(c)*.4,a.position.y=Math.sin(c*1.3)*.35,s.scale.setScalar(1+Math.sin(l*4)*.25)}},RC=({add:t})=>{t(ut(1.3,.7,.8,Rn,0,-.2,0)),t(ut(1.32,.08,.82,Sr,0,.16,0));for(const[r,s]of[[-.32,-.16],[.32,-.16],[-.32,.18],[.32,.18]]){const a=new tt(new hl(.12,.025,10,24),Sr);a.rotation.x=Math.PI/2,a.position.set(r,.21,s),t(a)}const e=new tt(new vn(.2,.19,.24,20),cs);e.position.set(.32,.33,-.16),t(e);const n=new tt(new vn(.21,.21,.04,20),Sr);n.position.set(.32,.47,-.16),t(n);const i=[];for(let r=0;r<3;r++){const s=js(.06+r*.015,dm(14742270),.3+r*.05,.6,-.16);i.push(s),t(s)}return r=>i.forEach((s,a)=>{const l=(r*.35+a*.33)%1;s.position.y=.6+l*.6,s.material.opacity=1-l})},CC=({add:t})=>{t(ut(1.5,.62,.14,cs,0,.05,-.55)),t(ut(1.5,.26,1.25,Rn,0,-.18,0));const e=ut(1.52,.16,.8,$u,0,-.05,.24);t(e);const n=ut(1.52,.06,.2,no,0,.06,-.14);t(n);const i=ut(.5,.14,.3,Rn,-.32,.03,-.36);i.rotation.x=-.15,t(i);for(const r of[-.68,.68])t(ut(.09,.28,.09,Sr,r,-.44,.5));return r=>{e.position.z=.24+Math.sin(r*1.2)*.03,n.position.z=-.14+Math.sin(r*1.2)*.03}},NC=({add:t})=>{const e=ut(1.6,.09,.6,no,0,-.05,0);t(e);for(const c of[-.5,.5]){const u=ut(.06,.7,.06,Sr,c,-.44,0);u.rotation.z=c>0?.16:-.16,t(u)}const n=ut(.8,.045,.42,Rn,-.15,.02,0);t(n);const i=new An,r=ut(.42,.16,.24,cs);i.add(r);const s=ut(.44,.04,.25,Sr,0,-.09,0);i.add(s);const a=ut(.3,.05,.06,Sr,-.02,.13,0);i.add(a),i.position.set(.45,.13,0),t(i);const l=[];for(let c=0;c<4;c++){const u=js(.05,dm(14742270),.28+c*.05,.25,c%2*.1-.05);l.push(u),t(u)}return c=>{i.position.x=.35+Math.sin(c*1.9)*.22,n.scale.x=1+Math.sin(c*1.9)*.02,l.forEach((u,h)=>{const p=(c*.5+h*.25)%1;u.position.y=.25+p*.5,u.material.opacity=1-p})}},PC=({add:t})=>{t(ut(1.7,.1,.9,no,0,-.45,0)),t(ut(.07,.9,.07,Rn,-.8,0,.4)),t(ut(.07,.9,.07,Rn,.8,0,.4)),t(ut(1.7,.07,.07,Rn,0,.42,.4)),t(ut(1.7,.05,.05,Rn,0,.12,.4));const e=new tt(new vn(.14,.1,.18,16),qn(16622767));e.position.set(.6,-.31,.15),t(e);const n=js(.16,qn(4906624),.6,-.12,.15);n.scale.y=1.3,t(n);const i=ut(.55,.7,.06,W1,-.45,.3,.42);t(i);const r=[];for(let s=0;s<4;s++){const a=js(.035,dm(14742270),-.45,.1,.5);r.push(a),t(a)}return s=>{i.rotation.z=Math.sin(s*2.4)*.18,r.forEach((a,l)=>{const c=(s*1.2+l*.5)%1;a.position.y=.15-c*.5,a.position.x=-.45+Math.sin(l*2.1)*.25*c,a.material.opacity=1-c})}},LC=({add:t})=>{const e=new An,n=new tt(new vn(.06,.06,.8,14),cs);n.rotation.z=Math.PI/2,e.add(n);const i=ut(.3,.16,.3,Sr,.45,-.05,0);e.add(i);for(let a=0;a<3;a++)for(let l=0;l<3;l++)e.add(ut(.045,.14,.045,Rn,.36+a*.09,-.19,-.09+l*.09));e.position.set(-.2,.05,0),t(e);const r=[];for(let a=0;a<5;a++){const l=js(.08+a%2*.05,no,.25+a*.12,-.2,a%3*.1-.1);r.push(l),t(l)}const s=[Wr(.11,-.35,.4,.1),Wr(.07,.1,.55,.2)];return s.forEach(a=>t(a)),a=>{e.rotation.z=Math.sin(a*1.7)*.12,r.forEach((l,c)=>{l.position.y=-.2+Math.abs(Math.sin(a*1.5+c))*.1}),s.forEach((l,c)=>{l.position.y=.4+c*.15+Math.sin(a*1.1+c*2)*.08})}},DC={dust:EC,floors:wC,trash:TC,dishes:bC,window:AC,flame:RC,bed:CC,textile:NC,box:PC,custom:LC},Su=new Map;function IC(t,e){Su.has(t)||Su.set(t,e)}Object.entries(DC).forEach(([t,e])=>IC(t,e));function UC(t){return Su.has(t)}const Mu=new Set;let Ua=0;function kC(){if(Ua)return;const t=new L1,e=()=>{const n=t.getElapsedTime();Mu.forEach(i=>i(n)),Ua=requestAnimationFrame(e)};Ua=requestAnimationFrame(e)}function FC(){Mu.size===0&&Ua&&(cancelAnimationFrame(Ua),Ua=0)}const OC=oe.memo(function({modelId:e,className:n}){const i=oe.useRef(null);return oe.useEffect(()=>{const r=i.current,s=Su.get(e);if(!r||!s)return;const a=r.clientWidth||120,l=r.clientHeight||120,c=new Wh,u=new An;c.add(u);const h={scene:c,group:u,add:(...M)=>u.add(...M)},p=new tt(new am(1.3,40),new Ws({color:15400187,roughness:.9}));p.rotation.x=-Math.PI/2,p.position.y=-.62,h.add(p);const f=s(h),g=new ii(38,a/l,.1,20);g.position.set(0,1.15,3.1),g.lookAt(0,.05,0);const y=new V1({antialias:!0,alpha:!0});y.setPixelRatio(Math.min(window.devicePixelRatio,2)),y.setSize(a,l),r.appendChild(y.domElement);const T=()=>{const M=r.clientWidth||120,R=r.clientHeight||120;y.setPixelRatio(Math.min(window.devicePixelRatio,2)),y.setSize(M,R,!1),g.aspect=M/Math.max(1,R),g.updateProjectionMatrix()};T();const _=new ResizeObserver(T);_.observe(r),window.addEventListener("resize",T),c.add(new Rw(16777215,.85));const d=new Bo(16777215,1.6);d.position.set(2.5,4,3),c.add(d);const m=new Bo(8246268,.8);m.position.set(-3,1.5,-2),c.add(m);const S=M=>{u.rotation.y=Math.sin(M*.55)*.4,u.position.y=Math.sin(M*1.1)*.03,f&&f(M),y.render(c,g)};return Mu.add(S),kC(),()=>{Mu.delete(S),FC(),_.disconnect(),window.removeEventListener("resize",T),y.dispose(),c.traverse(M=>{const R=M;R.geometry&&R.geometry.dispose();const A=R.material;Array.isArray(A)?A.forEach(x=>x.dispose()):A&&A.dispose()}),r.removeChild(y.domElement)}},[e]),o.jsx("div",{ref:i,className:`work3d ${n??""}`,"aria-hidden":"true"})});function sn(t,e=.5,n=0){return new Ws({color:t,roughness:e,metalness:n})}function Yd(t,e=.5){return new Ws({color:t,emissive:t,emissiveIntensity:e,roughness:.45})}function zC(){return new El({color:8246268,roughness:.05,metalness:0,transparent:!0,opacity:.5,clearcoat:1,clearcoatRoughness:.05})}function BC(){return new El({color:14743551,transparent:!0,opacity:.4,roughness:.02,metalness:0,clearcoat:1,clearcoatRoughness:.04,ior:1.35})}function ti(t,e,n,i,r=0,s=0,a=0){const l=new tt(new ls(t,e,n),i);return l.position.set(r,s,a),l}function da(t,e,n,i,r,s=0,a=0,l=0){const c=new tt(new vn(t,e,n,i),r);return c.position.set(s,a,l),c}const jC=oe.memo(function({className:e}){const n=oe.useRef(null);return oe.useEffect(()=>{const i=n.current;if(!i)return;const r=i.clientWidth||320,s=i.clientHeight||220,a=new Wh,l=new ii(34,r/s,.1,60),c=new V1({antialias:!0,alpha:!0,powerPreference:"high-performance"});c.setPixelRatio(Math.min(window.devicePixelRatio,2)),c.setSize(r,s,!1),c.toneMapping=qp,c.toneMappingExposure=1.22,c.shadowMap.enabled=!0,c.shadowMap.type=q_,i.appendChild(c.domElement);const u=new Wh,h=new zs(12,32,24),p=[],f=h.getAttribute("position"),g=new Ze(16777215),y=new Ze(8825524),T=new Ze;for(let v=0;v<f.count;v++){const B=q2.clamp((f.getY(v)/12+1)/2,0,1);T.copy(y).lerp(g,Math.pow(B,.7)),p.push(T.r,T.g,T.b)}h.setAttribute("color",new At(p,3));const _=new tt(h,new w1({vertexColors:!0,side:Dn}));u.add(_);const d=new pl(c);a.environment=d.fromScene(u,.04).texture,a.environmentIntensity=.35,d.dispose(),h.dispose(),_.material.dispose();const m=new Tw(16777215,12114400,.75);a.add(m);const S=new Bo(16777215,2.6);S.position.set(4.5,7,4),S.castShadow=!0,S.shadow.mapSize.set(1024,1024),S.shadow.camera.near=1,S.shadow.camera.far=20,S.shadow.camera.left=-6,S.shadow.camera.right=6,S.shadow.camera.top=6,S.shadow.camera.bottom=-6,S.shadow.bias=-4e-4,S.shadow.normalBias=.02,a.add(S);const M=new Bo(8246268,1.3);M.position.set(-5,2.5,-3),a.add(M);const R=new Bo(16639626,.8);R.position.set(0,3,-6),a.add(R);const A=new An;a.add(A);const x=new tt(new vn(3.3,3.5,.26,64),sn(12114400,.8));x.position.y=-1.38,x.receiveShadow=!0,A.add(x);const w=new tt(new hl(3.4,.06,12,64),sn(12248829,.4));w.rotation.x=Math.PI/2,w.position.y=-1.25,A.add(w);const L=new An;L.position.set(-1.05,-.54,0),A.add(L);const P=sn(16448767,.75),U=ti(2.5,2,.14,P,0,.32,-.92);U.castShadow=U.receiveShadow=!0,L.add(U);const j=ti(.14,2,2,P,-1.18,.32,0);j.castShadow=j.receiveShadow=!0,L.add(j);const Q=ti(2.5,.14,2,sn(14742270,.7),0,-.64,0);Q.receiveShadow=!0,L.add(Q);const I=new tt(new om(2,1,4),sn(959977,.35));I.rotation.y=Math.PI/4,I.position.y=1.84,I.castShadow=!0,L.add(I);const K=new tt(new ls(2.5,.08,2.5),sn(165063,.4));K.position.y=1.35,L.add(K);const q=ti(.74,.74,.08,Yd(6220500,.6),.5,.6,-.84);L.add(q);const W=ti(.82,.82,.05,sn(16777215,.5),.5,.6,-.87);L.add(W);const V=new Og(10090212,.8,2.5);V.position.set(.5,.6,-.6),L.add(V);const F=new An;F.position.set(-.35,-.35,.1),L.add(F);const X=ti(1.2,.24,.72,sn(16777215,.7));X.castShadow=!0,F.add(X);const Z=ti(1.22,.14,.46,Yd(3003583,.18),0,.21,.13);Z.castShadow=!0,F.add(Z);const ue=ti(1.22,.06,.14,sn(12248829,.5),0,.31,-.08);F.add(ue);const C=ti(.34,.12,.26,sn(15267577,.65),-.36,.24,-.13);C.castShadow=!0,F.add(C);const O=ti(.12,.64,.74,sn(3718648,.45),-.66,.16,0);O.castShadow=!0,F.add(O);const ee=new An;ee.position.set(.78,-.38,-.2),L.add(ee);const ce=ti(.54,.08,.44,sn(12248829,.4));ce.castShadow=!0,ee.add(ce);const Ce=da(.04,.04,.52,14,sn(8246268,.35),0,-.3,0);Ce.castShadow=!0,ee.add(Ce);const Me=da(.1,.17,.16,18,Yd(16639626,.7),0,.22,0);Me.castShadow=!0,ee.add(Me);const ze=new Og(16639626,1.2,1.8);ze.position.set(0,.18,0),ee.add(ze);const at=new An;at.position.set(1.22,-.22,.55),A.add(at);const Fe=da(.05,.05,2.2,14,sn(735810,.4),0,.42,0);Fe.castShadow=!0,at.add(Fe);const Qe=da(.07,.07,.22,14,sn(165063,.3),0,1.56,0);at.add(Qe);const it=ti(.66,.13,.28,sn(13888239,.5),0,-.74,0);it.castShadow=!0,at.add(it);for(let v=0;v<7;v++){const B=ti(.08,.32,.11,sn(8246268,.55),-.27+v*.09,-.96,0);B.castShadow=!0,at.add(B)}const We=new An;We.position.set(.4,-.94,1.4),A.add(We);const zt=da(.36,.27,.52,28,sn(959977,.3));zt.castShadow=!0,We.add(zt);const Rt=da(.31,.31,.04,28,zC(),0,.24,0);We.add(Rt);const Et=new tt(new hl(.36,.025,10,28,Math.PI),sn(3718648,.35));Et.rotation.y=Math.PI/2,Et.position.y=.28,We.add(Et);const Mt=new cm(.14),Gt=new Ws({color:16498468,emissive:16096779,emissiveIntensity:.9,roughness:.25}),Lt=[];for(const[v,B,le]of[[-2.3,1.15,.7],[.15,1.6,.9],[2.15,.75,-.6],[1.1,1.9,.4]]){const se=new tt(Mt,Gt);se.position.set(v,B,le),Lt.push(se),A.add(se)}const Bt=40,yn=new zs(1,16,12),Jt=BC(),z=[],$t=[],gt=[],dt=[];for(let v=0;v<Bt;v++){const B=.05+Math.random()*.22,le=new tt(yn,Jt);le.scale.setScalar(B),le.position.set(-3.2+Math.random()*6.4,-1.3+Math.random()*3.6,-1.4+Math.random()*2.8),le.userData.base=B,z.push(le),$t.push(.1+Math.random()*.3),gt.push(Math.random()*Math.PI*2),dt.push(.25+Math.random()*.5),A.add(le)}const we=new L1;let St=0;const ke=()=>{const v=i.clientWidth||320,B=i.clientHeight||220;c.setPixelRatio(Math.min(window.devicePixelRatio,2)),c.setSize(v,B,!1),l.aspect=v/Math.max(1,B),l.updateProjectionMatrix()};ke();const Oe=new ResizeObserver(ke);Oe.observe(i),window.addEventListener("resize",ke);const N=()=>{const v=we.getElapsedTime();A.rotation.y=Math.sin(v*.22)*.46;const B=Math.max(.6,i.clientWidth/Math.max(1,i.clientHeight)),le=l.fov*Math.PI/180,se=Math.max(7.6,4.6/(Math.tan(le/2)*B));l.position.set(Math.sin(v*.18)*1.1,1.55+Math.sin(v*.4)*.14,se),l.lookAt(0,-.05,0),at.rotation.z=Math.sin(v*1.2)*.08,Lt.forEach((de,he)=>{de.rotation.set(v*(.8+he*.2),v*(.6+he*.1),0),de.scale.setScalar(1+Math.sin(v*3+he*2)*.22)}),z.forEach((de,he)=>{const ie=de.userData.base||.1,re=gt[he];de.position.y+=$t[he]*.016,de.position.x+=Math.sin(v*dt[he]+re)*.0016,de.position.z+=Math.cos(v*dt[he]*.8+re)*.0012,de.scale.setScalar(ie*(1+Math.sin(v*1.7+re)*.12)),de.position.y>2.6&&(de.position.y=-1.35,de.position.x=-3.2+Math.random()*6.4,de.position.z=-1.4+Math.random()*2.8)}),c.render(a,l),St=requestAnimationFrame(N)};return N(),()=>{cancelAnimationFrame(St),Oe.disconnect(),window.removeEventListener("resize",ke),c.dispose(),a.traverse(v=>{const B=v;B.geometry&&B.geometry.dispose();const le=B.material;Array.isArray(le)?le.forEach(se=>se.dispose()):le&&le.dispose()}),c.domElement.parentElement===i&&i.removeChild(c.domElement)}},[]),o.jsx("div",{ref:n,className:`hero3d ${e??""}`,"aria-hidden":"true"})}),fm="cf:orders:v1",ox="cf:orders";function HC(){try{const t=window.__CF_API__;if(typeof t=="string"&&t)return t.replace(/\/+$/,"");const e=document.querySelector('meta[name="cf-api"]'),n=e==null?void 0:e.getAttribute("content");if(n)return n.replace(/\/+$/,"")}catch{}return""}const Eu=HC(),hm=Eu?`${Eu}/api/orders`:"/api/orders",GC=Eu?`${Eu}/api/health`:"/api/health",VC=4e3;let rs="api",lx=!1,qi=[],wu="";const jc=new Set;async function pm(){if(!lx){lx=!0;try{const t=await fetch(GC,{cache:"no-store"}),e=await t.json().catch(()=>null);(!t.ok||(e==null?void 0:e.ok)!==!0)&&(rs="local")}catch{rs="local"}}}function mm(){jc.forEach(t=>{try{t()}catch{}})}function Hc(t){qi=t;const e=JSON.stringify(t);e!==wu&&(wu=e,mm())}async function jo(){if(await pm(),rs==="local"){Hc(Tu());return}try{const t=await fetch(`${hm}?t=${Date.now()}`,{cache:"no-store"});if(!t.ok)throw new Error(String(t.status));const e=await t.json();Hc(Array.isArray(e)?e.filter(n=>n&&typeof n.id=="string"):[])}catch{rs="local",Hc(Tu())}}function Tu(){try{const t=localStorage.getItem(fm);if(!t)return[];const e=JSON.parse(t);return Array.isArray(e)?e.filter(n=>n&&typeof n.id=="string"):[]}catch{return[]}}function $1(t){try{localStorage.setItem(fm,JSON.stringify(t))}catch{}Hc(t)}function cx(){return qi}async function q1(){await jo()}function WC(){const t=new Date,e=String(t.getFullYear()).slice(2),n=String(t.getMonth()+1).padStart(2,"0"),i=String(t.getDate()).padStart(2,"0"),r=Math.floor(1e3+Math.random()*9e3);return`CF-${e}${n}${i}-${r}`}async function XC(t){const e={...t,id:t.id??WC(),createdAt:Date.now(),status:"requested"};if(await pm(),rs==="api"){try{const i=await fetch(hm,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(e)});if(i.ok){const r=await i.json();return qi=[r,...qi.filter(s=>s.id!==r.id)],wu=JSON.stringify(qi),mm(),r}}catch{}rs="local"}const n=Tu();return n.unshift(e),$1(n),e}function Kd(t){return qi.find(e=>e.id===t)}async function hr(t,e){if(await pm(),rs==="api"){try{const r=await fetch(`${hm}/${encodeURIComponent(t)}`,{method:"PATCH",headers:{"Content-Type":"application/json"},body:JSON.stringify(e)});if(r.ok){const s=await r.json();return qi=qi.map(a=>a.id===t?s:a),wu=JSON.stringify(qi),mm(),s}}catch{}if(qi.some(r=>r.id===t))return;rs="local"}const n=Tu(),i=n.findIndex(r=>r.id===t);if(!(i<0))return n[i]={...n[i],...e},$1(n),n[i]}let Ho=null;function $C(){Ho===null&&(Ho=window.setInterval(()=>{jo()},VC))}function Y1(t){jc.add(t),jo(),$C();const e=i=>{i.key===fm&&jo()},n=()=>{document.visibilityState==="visible"&&jo()};return window.addEventListener("storage",e),window.addEventListener(ox,t),document.addEventListener("visibilitychange",n),()=>{jc.delete(t),jc.size===0&&Ho!==null&&(window.clearInterval(Ho),Ho=null),window.removeEventListener("storage",e),window.removeEventListener(ox,t),document.removeEventListener("visibilitychange",n)}}const ux={kitchen:"img/kitchen.jpg",bathroom:"img/bath.jpg",bedroom:"img/bed.jpg",living:"img/sofa.jpg",office:"img/office.jpg",bath2:"img/bath2.jpg",hall:"img/hall.jpg",stairs:"img/stairs.jpg",utility:"img/utility.jpg",terrace:"img/terrace.jpg",garage:"img/garage.jpg",openspace:"img/openspace.jpg",meeting:"img/meeting.jpg",shopfloor:"img/shop.jpg",canteen:"img/canteen.jpg",washroom:"img/washroom.jpg",warehouse:"img/warehouse.jpg"},Zd={flame:JM,table:J0,chair:yd,fridge:oE,sink:ko,brush:jM,basin:ko,toilet:ko,bath:R_,shower:uE,mirror:QM,tile:Qf,textile:cE,bed:C_,wardrobe:Jf,nightstand:q0,dresser:q0,rug:Qf,sofa:Vp,armchair:yd,coffee:$M,tv:pE,shelf:nE,window:zM,desk:J0,officeChair:yd,tech:sE,cooler:eE,box:ws,dust:vE,floor:Wp,dishes:U_,trash:fE,custom:ws,door:Jf,disinfect:eh,ozone:_E,handyman:F_,territory:I_},qC={kitchen:qM,bath:R_,bed:C_,sofa:Vp,office:Kf,hall:Jf,stairs:aE,utility:F_,terrace:dE,garage:GM,openspace:tE,meeting:mE,shop:Va,canteen:gE,washroom:ko,warehouse:xE},YC={home:P_,house:HM,commercial:Va,dry:Wp},dx=["08:00–10:00","10:00–12:00","12:00–14:00","14:00–16:00","16:00–18:00","18:00–20:00"];function Jd(t=0){const e=new Date;e.setDate(e.getDate()+t);const n=String(e.getMonth()+1).padStart(2,"0"),i=String(e.getDate()).padStart(2,"0");return`${e.getFullYear()}-${n}-${i}`}function Qd(t){if(!t)return"";const e=new Date(t+"T00:00:00");return Number.isNaN(e.getTime())?t:e.toLocaleDateString("ru-RU",{day:"numeric",month:"long",weekday:"short"})}function KC(t){return t.map(e=>Math.round(e*100)).join(" × ")+" см"}function ZC(){const t=oe.useMemo(()=>Array.from({length:36},(e,n)=>{const i=r=>(Math.sin(n*127.1+r*311.7)*43758.5453%1+1)%1;return{left:i(1)*100,size:5+i(2)*9,delay:-i(3)*14,dur:9+i(4)*12,drift:(i(5)-.5)*120,opacity:.35+i(6)*.5}}),[]);return o.jsx("div",{className:"snowfall","aria-hidden":"true",children:t.map((e,n)=>o.jsx("span",{style:{left:`${e.left}%`,width:`${e.size}px`,height:`${e.size}px`,animationDelay:`${e.delay}s`,animationDuration:`${e.dur}s`,opacity:e.opacity,"--drift":`${e.drift}px`}},n))})}function JC({percent:t,until:e,label:n,firstOnly:i}){const r=DE(e);return o.jsxs("div",{className:"promo-banner","data-testid":"promo-banner",children:[o.jsxs("span",{className:"promo-lights","aria-hidden":"true",children:[o.jsx("i",{}),o.jsx("i",{}),o.jsx("i",{}),o.jsx("i",{}),o.jsx("i",{}),o.jsx("i",{}),o.jsx("i",{}),o.jsx("i",{})]}),o.jsxs("div",{className:"promo-inner",children:[o.jsx("b",{children:n||(i?"Скидка на первую покупку":"Новогодняя акция")}),o.jsxs("span",{children:["скидка ",o.jsxs("em",{children:["−",t,"%"]})," ",i?"на первый заказ":"на уборку",r?` — до ${r}`:""]})]}),o.jsxs("span",{className:"promo-lights","aria-hidden":"true",children:[o.jsx("i",{}),o.jsx("i",{}),o.jsx("i",{}),o.jsx("i",{}),o.jsx("i",{}),o.jsx("i",{}),o.jsx("i",{}),o.jsx("i",{})]})]})}function QC({value:t}){const[e,n]=oe.useState(t),i=oe.useRef(t);return oe.useEffect(()=>{const r=i.current,s=t;if(r===s)return;const a=performance.now(),l=450;let c=0;const u=h=>{const p=Math.min(1,(h-a)/l),f=1-Math.pow(1-p,3);n(r+(s-r)*f),p<1?c=requestAnimationFrame(u):i.current=s};return c=requestAnimationFrame(u),()=>cancelAnimationFrame(c)},[t]),o.jsx(o.Fragment,{children:Math.round(e).toLocaleString("ru-RU")})}function e3({onAdd:t}){const[e,n]=oe.useState(""),[i,r]=oe.useState("100"),[s,a]=oe.useState("80"),[l,c]=oe.useState("50"),u=e.trim().length>0&&Number(i)>0&&Number(s)>0&&Number(l)>0;return o.jsxs("div",{className:"custom-form",children:[o.jsx("input",{value:e,onChange:h=>n(h.target.value),placeholder:"Название объекта","data-testid":"custom-name"}),o.jsxs("div",{className:"dims-fields",children:[o.jsxs("label",{className:"field",children:[o.jsx("span",{children:"Ш, см"}),o.jsx("input",{type:"number",value:i,onChange:h=>r(h.target.value)})]}),o.jsxs("label",{className:"field",children:[o.jsx("span",{children:"В, см"}),o.jsx("input",{type:"number",value:s,onChange:h=>a(h.target.value)})]}),o.jsxs("label",{className:"field",children:[o.jsx("span",{children:"Г, см"}),o.jsx("input",{type:"number",value:l,onChange:h=>c(h.target.value)})]})]}),o.jsx("button",{className:"btn btn-primary",disabled:!u,onClick:()=>{u&&(t(e.trim(),[Number(i)/100,Number(s)/100,Number(l)/100]),n(""),r("100"),a("80"),c("50"))},children:"Добавить"})]})}function t3({onAdd:t}){const[e,n]=oe.useState(""),[i,r]=oe.useState("12"),s=e.trim().length>0&&Number(i)>0;return o.jsxs("div",{className:"custom-form",children:[o.jsx("input",{value:e,onChange:a=>n(a.target.value),placeholder:"Название комнаты","data-testid":"custom-room-name"}),o.jsx("div",{className:"dims-fields single",children:o.jsxs("label",{className:"field",children:[o.jsx("span",{children:"Площадь, м²"}),o.jsx("input",{type:"number",min:1,max:500,value:i,onChange:a=>r(a.target.value),"data-testid":"custom-room-area"})]})}),o.jsx("button",{className:"btn btn-primary",disabled:!s,onClick:()=>{s&&(t(e.trim(),Math.max(1,Math.min(500,Number(i)||1))),n(""),r("12"))},"data-testid":"custom-room-add",children:"Добавить комнату"})]})}function n3({onAdd:t}){const[e,n]=oe.useState(""),[i,r]=oe.useState("15"),s=e.trim().length>0&&Number(i)>0;return o.jsxs("div",{className:"custom-form",children:[o.jsx("input",{value:e,onChange:a=>n(a.target.value),placeholder:"Название работы","data-testid":"custom-work-name"}),o.jsx("div",{className:"dims-fields single",children:o.jsxs("label",{className:"field",children:[o.jsx("span",{children:"Минут"}),o.jsx("input",{type:"number",min:1,max:600,value:i,onChange:a=>r(a.target.value),"data-testid":"custom-work-min"})]})}),o.jsx("button",{className:"btn btn-primary",disabled:!s,onClick:()=>{s&&(t(e.trim(),Number(i)),n(""),r("15"))},"data-testid":"custom-work-add",children:"Добавить работу"})]})}function i3({onAdd:t}){const[e,n]=oe.useState(""),[i,r]=oe.useState(""),[s,a]=oe.useState("45"),l=e.trim().length>0&&Number(i)>0&&Number(s)>0;return o.jsxs("div",{className:"custom-form",children:[o.jsx("input",{value:e,onChange:c=>n(c.target.value),placeholder:"Название услуги","data-testid":"custom-dry-name"}),o.jsxs("div",{className:"dims-fields",children:[o.jsxs("label",{className:"field",children:[o.jsx("span",{children:"Цена, ₽"}),o.jsx("input",{type:"number",min:1,max:5e5,value:i,onChange:c=>r(c.target.value),placeholder:"2000","data-testid":"custom-dry-price"})]}),o.jsxs("label",{className:"field",children:[o.jsx("span",{children:"Минут"}),o.jsx("input",{type:"number",min:1,max:600,value:s,onChange:c=>a(c.target.value),"data-testid":"custom-dry-min"})]})]}),o.jsx("button",{className:"btn btn-primary",disabled:!l,onClick:()=>{l&&(t(e.trim(),Number(i),Number(s)),n(""),r(""),a("45"))},"data-testid":"custom-dry-add",children:"Добавить услугу"})]})}function ml({initialStep:t=1,preset:e,initialMode:n="rooms",sellerConfig:i}={}){var Am,Rm,Cm,Nm,Pm,Lm,Dm,Im,Um,km;const[r,s]=oe.useState(t),[a,l]=oe.useState("__works"),c=a==="__works"?"works":a==="__dry"?"dry":"rooms",[u,h]=oe.useState(n),[p,f]=oe.useState("home"),g=oe.useMemo(()=>eg(p),[p]),[y,T]=oe.useState((e==null?void 0:e.rooms)??[]),[_,d]=oe.useState((e==null?void 0:e.state)??{}),[m,S]=oe.useState(((Am=e==null?void 0:e.rooms)==null?void 0:Am[0])??""),[M,R]=oe.useState({}),[A,x]=oe.useState({}),[w,L]=oe.useState(null),[P,U]=oe.useState(!1),[j,Q]=oe.useState("medium"),[I,K]=oe.useState((i==null?void 0:i.rate)??900),[q,W]=oe.useState((i==null?void 0:i.currency)??"₽"),V=p==="house"?(i==null?void 0:i.houseRate)??0:p==="commercial"?(i==null?void 0:i.commRate)??0:0,F=V>0?V:I,X=(i??Tn).sqm,Z=AE(i??Tn,w??"person",P),ue=(i==null?void 0:i.dealMode)??"both",C=(i==null?void 0:i.fixedGeneral)??0,O=(i==null?void 0:i.fixedRegular)??0,ee=j==="heavy"?C:O,[ce]=oe.useState(((i==null?void 0:i.dealMode)??"both")==="fixed"?"fixed":"time"),[Ce,Me]=oe.useState(null),[ze,at]=oe.useState(!1),[Fe,Qe]=oe.useState(!1),[it,We]=oe.useState(!1),[zt,Rt]=oe.useState(!1),[Et,Mt]=oe.useState(""),[Gt,Lt]=oe.useState(Jd(1)),[Bt,yn]=oe.useState(dx[1]),[Jt,z]=oe.useState(""),[$t,gt]=oe.useState(""),[dt,we]=oe.useState(""),[St,ke]=oe.useState(""),[Oe,N]=oe.useState(null),[v,B]=oe.useState(null),[le,se]=oe.useState(!1),[de,he]=oe.useState(!1),[ie,re]=oe.useState([]),[ye,D]=oe.useState(!1),[ae,ne]=oe.useState(""),[xe,ge]=oe.useState(void 0),[ve,Ie]=oe.useState([]),[He,fe]=oe.useState({}),Ue=oe.useMemo(()=>[...p==="commercial"?wE:EE,...ve],[ve,p]),[Be,Ee]=oe.useState({}),[ft,Vt]=oe.useState([]),Fn=oe.useMemo(()=>[...nh,...ig,...ft],[ft]),[Yn,io]=oe.useState(0),[us,Xs]=oe.useState(""),[On,Di]=oe.useState([]),Ar=`${r}:${u}:${m}`,[Tl,bl]=oe.useState(0);oe.useEffect(()=>{bl(E=>E+1)},[r]),oe.useEffect(()=>{if(!Ce)return;const E=setTimeout(()=>Me(null),2800);return()=>clearTimeout(E)},[Ce]),oe.useEffect(()=>{y.length&&!y.includes(m)&&S(y[0]),y.length||S("")},[y]),oe.useEffect(()=>{let E=!0;try{const te=window.location.hash.slice(1).match(/^o=([^&]+)/);if(te){const pe=te[1],je=Kd(pe);je&&(B(je),N(je.id),s(5)),q1().then(()=>{if(!E)return;const Xe=Kd(pe);Xe&&(B(Xe),N(Xe.id),s(5))})}}catch{}return()=>{E=!1}},[]),oe.useEffect(()=>Y1(()=>{if(Oe){const H=Kd(Oe);H&&B(H)}}),[Oe]);const Ii=m,Ui=(i==null?void 0:i.speed)??Wi,ot=oe.useMemo(()=>{var Fm;let E=0,H=0;const te=[];let pe=0;for(const qt of y){const Wt=g.find(ps=>ps.id===qt),Dt=On.find(ps=>ps.id===qt);if(!Wt&&!Dt)continue;const jn=_[qt]??{area:(Wt==null?void 0:Wt.area)??(Dt==null?void 0:Dt.area)??0,items:{}};pe+=jn.area||0;let so=Jl(jn.area||0,Ui);const ao=[{label:`Мытьё пола · ${jn.area} м²`,min:so}];for(const ps of tg(qt,A)){const qs=jn.items[ps.id];if(!qs||qs.count<=0)continue;const Om=ng(ps,qs.count,qs.dims,Ui);so+=Om,H+=qs.count,ao.push({label:`${ps.name} × ${qs.count}`,min:Om})}E+=so,te.push({id:qt,name:(Wt==null?void 0:Wt.name)??(Dt==null?void 0:Dt.name)??qt,min:so,lines:ao})}{let qt=0;const Wt=[];for(const Dt of Ue){const jn=He[Dt.id];if(!jn||jn.count<=0)continue;const ao=(Dt.id==="floors"?Jl(jn.count,Ui):jn.minutes)*(Dt.id==="floors"?1:jn.count);qt+=ao,H+=jn.count,Wt.push({label:`${Dt.name} × ${jn.count} ${Dt.unit==="шт"?"шт":Dt.unit==="м²"?"м²":Dt.unit==="комплект"?"комплект":Dt.unit==="час"?"час":"комн."}`,min:ao})}Wt.length&&(E+=qt,te.push({id:"__works",name:"Работы",min:qt,lines:Wt}))}let je=0,Xe=0;{const qt=[];for(const Wt of Fn){const Dt=Be[Wt.id]??0;if(Dt<=0)continue;je+=Wt.minutes*Dt;const jn=(((Fm=i==null?void 0:i.dryPrices)==null?void 0:Fm[Wt.id])||Wt.price)*Dt;Xe+=jn,H+=Dt,qt.push({label:`${Wt.name} × ${Dt}`,min:Wt.minutes*Dt})}qt.length&&te.push({id:"__dry",name:"Отдельные услуги",min:je,fixed:!0,price:Xe,lines:qt})}const Nt=i?i.dirt[j]:Sd[j].k,Kn=E*Nt,jt=p==="commercial"&&E<=0&&Yn>0?Math.max(30,Math.round(Yn*.5)):0,hs=Kn+je+jt,Fi=p==="commercial"?Yn:Math.round(pe),Ll=!(p==="commercial"?sg(Fi,(i==null?void 0:i.commTiers)??Tn.commTiers):null)&&Z>0&&Fi>0&&(E>0||jt>0)?Math.round(Fi*Z):0;return{base:E,total:hs,objects:H,dryPrice:Xe,area:Fi,sqmRate:Ll>0?Z:0,areaPrice:Ll,byRoom:te.map(qt=>qt.fixed?qt:{...qt,min:qt.min*Nt,lines:qt.lines.map(Wt=>({...Wt,min:Wt.min*Nt}))}),price:Math.round(((Ll>0?Ll:Kn/60*F)+Xe)/10)*10}},[y,_,A,j,F,i,Ue,He,Ui,On,g,Be,Fn,p,Yn,Z]),zn=(i==null?void 0:i.promo)??Tn.promo,Al=CE(i??Tn),ds=LE(zn,Al),Rr=ds&&zn?zn.percent:0,er=p==="commercial"?sg(ot.area,(i==null?void 0:i.commTiers)??Tn.commTiers):null,Rl=y.length>0||Object.values(He).some(E=>E.count>0)||p==="commercial"&&Yn>0,fs=Rl&&(ue==="fixed"||ue==="both"&&ce==="fixed"&&ee>0),Cl=E=>Rr>0&&E>0?Math.round(E*(100-Rr)/100/10)*10:Math.round(E),b=Math.round(er?er.price+ot.dryPrice:fs?ee+ot.dryPrice:ot.price),k=Rr>0&&b>0?b-Cl(b):0,J=Math.max(0,b-k),[G,$]=oe.useState(!1),Se=(i==null?void 0:i.sub)??Tn.sub,Te=Se!=null&&Se.on&&Se.percent||0,_e=Te>0?Math.round(J*ji*(100-Te)/100/10)*10:0,Ae=G?_e:0,De=J*ji,Ve=_e>0?De-_e:0,qe=G&&Ae>0?Ae:J,Ne=g.find(E=>E.id===m),Ye=m?_[m]:void 0,ht=Ue.filter(E=>{var H;return(((H=He[E.id])==null?void 0:H.count)??0)>0}),xt=[...y.map(E=>{var H,te;return{id:E,name:((H=g.find(pe=>pe.id===E))==null?void 0:H.name)??((te=On.find(pe=>pe.id===E))==null?void 0:te.name)??E,kind:"rooms"}}),...ht.length>0?[{id:"__works",name:"Работы",kind:"works"}]:[]];Fn.some(E=>(Be[E.id]??0)>0)&&xt.push({id:"__dry",name:"Отдельные услуги",kind:"dry"});const vt=c==="works"?((Rm=ot.byRoom.find(E=>E.id==="__works"))==null?void 0:Rm.min)??0:c==="dry"?((Cm=ot.byRoom.find(E=>E.id==="__dry"))==null?void 0:Cm.min)??0:((Nm=ot.byRoom.find(E=>E.id===Ii))==null?void 0:Nm.min)??0,Qt=c==="rooms"?(Ne==null?void 0:Ne.name)??((Pm=On.find(E=>E.id===m))==null?void 0:Pm.name)??"—":c==="dry"?"Отдельные услуги":"Работы",Le=c==="rooms"&&!Ne&&On.some(E=>E.id===m),hn=c==="rooms"?tg(m,A):[],lt=(Ye==null?void 0:Ye.area)??0,tr=ht.reduce((E,H)=>{const te=He[H.id],pe=H.id==="floors"?Jl(te.count,Ui):te.minutes;return E+pe*(H.id==="floors"?1:te.count)},0);function en(E){fe(H=>{const te=H[E.id],pe=!!te&&te.count>0,je=p==="commercial"?Yn:y.reduce((Xe,Nt)=>{const Kn=g.find(Fi=>Fi.id===Nt),jt=On.find(Fi=>Fi.id===Nt),hs=_[Nt]??{area:(Kn==null?void 0:Kn.area)??(jt==null?void 0:jt.area)??0};return Xe+(hs.area||0)},0);return{...H,[E.id]:pe?{count:0,minutes:te.minutes}:{count:E.id==="floors"?Math.max(1,Math.round(je)||E.defaultCount):(te==null?void 0:te.count)||E.defaultCount,minutes:(te==null?void 0:te.minutes)??E.minutes}}})}oe.useEffect(()=>{fe(E=>{const H=E.floors;if(!H||H.count<=0)return E;const te=Math.round(p==="commercial"?Yn:y.reduce((pe,je)=>{const Xe=g.find(jt=>jt.id===je),Nt=On.find(jt=>jt.id===je),Kn=_[je]??{area:(Xe==null?void 0:Xe.area)??(Nt==null?void 0:Nt.area)??0};return pe+(Kn.area||0)},0));return te<=0||te===H.count?E:{...E,floors:{...H,count:te}}})},[p,Yn,y,_,On,g]);function nr(E,H){fe(te=>({...te,[E.id]:{count:1,minutes:E.minutes,...te[E.id],...H}}))}function ki(E,H){const te=bE(E,H);Ie(pe=>[...pe,te]),fe(pe=>({...pe,[te.id]:{count:1,minutes:te.minutes}})),Qe(!1)}function ir(E){Ie(H=>H.filter(te=>te.id!==E)),fe(H=>{const te={...H};return delete te[E],te})}function rt(E,H,te){const pe=TE(E,H,te);Vt(je=>[...je,pe]),Ee(je=>({...je,[pe.id]:1})),We(!1)}function tn(E){Vt(H=>H.filter(te=>te.id!==E)),Ee(H=>{const te={...H};return delete te[E],te})}function Bn(E,H){Ee(te=>({...te,[E]:Math.max(0,Math.min(99,H))}))}const ct=Fn.filter(E=>(Be[E.id]??0)>0),Ct=E=>{var H;return((H=i==null?void 0:i.dryPrices)==null?void 0:H[E.id])||E.price},_i=ct.reduce((E,H)=>E+H.minutes*(Be[H.id]??0),0),$s=!!X&&(X.person>0||X.legal>0||X.renovation>0);function ym(E){(Be[E.id]??0)>0?Ee(te=>({...te,[E.id]:0})):Ee(te=>({...te,[E.id]:E.defaultCount??1}))}function Nl(E,H){Ee(te=>({...te,[E.id]:Math.max(0,Math.min(99,(te[E.id]??0)+H))}))}function Sm(E){const H=Be[E.id]??0,te=Zd[E.icon]??ws;return o.jsxs("div",{className:`work-card ${H>0?"on":""}`,role:"button",tabIndex:0,onClick:()=>ym(E),onKeyDown:pe=>{(pe.key==="Enter"||pe.key===" ")&&(pe.preventDefault(),ym(E))},"data-testid":`dry-${E.id}`,"aria-pressed":H>0,children:[o.jsx("span",{className:"work-ico",children:o.jsx(te,{size:19,strokeWidth:1.8})}),o.jsxs("span",{className:"work-text",children:[o.jsx("b",{children:E.name}),o.jsx("small",{children:E.hint}),H>0&&o.jsxs("small",{className:"work-sum",children:[q,Ct(E).toLocaleString("ru-RU")," × ",H," = ",q,(Ct(E)*H).toLocaleString("ru-RU")]})]}),H>0&&E.unit==="м²"?o.jsxs("span",{className:"counter counter-sm",onClick:pe=>pe.stopPropagation(),children:[o.jsx("button",{onClick:()=>Nl(E,-5),"aria-label":"Уменьшить",children:o.jsx(Ks,{size:14})}),o.jsx("input",{type:"number",min:1,max:999,value:H,onChange:pe=>Ee(je=>({...je,[E.id]:Math.max(1,Math.min(999,Number(pe.target.value)||1))})),"data-testid":`dry-count-${E.id}`,"aria-label":"Количество"}),o.jsx("span",{children:E.unit}),o.jsx("button",{onClick:()=>Nl(E,5),"aria-label":"Увеличить",children:o.jsx(Zn,{size:14})})]}):H>0?o.jsxs("span",{className:"counter counter-sm",onClick:pe=>pe.stopPropagation(),children:[o.jsx("button",{onClick:()=>Nl(E,-1),"aria-label":"Уменьшить",children:o.jsx(Ks,{size:14})}),o.jsxs("span",{children:[H," ",E.unit]}),o.jsx("button",{onClick:()=>Nl(E,1),"aria-label":"Увеличить",children:o.jsx(Zn,{size:14})})]}):o.jsxs("span",{className:"work-meta",children:[q,Ct(E).toLocaleString("ru-RU")," / ",E.unit]}),o.jsx("span",{className:"check",children:o.jsx(Kt,{size:11})}),ft.some(pe=>pe.id===E.id)&&o.jsx("span",{className:"work-del",role:"button","aria-label":"Удалить свою услугу",onClick:pe=>{pe.stopPropagation(),tn(E.id)},children:o.jsx(bi,{size:12})})]},E.id)}function K1(){const E=[];return Et.trim()||E.push("Укажите адрес уборки."),Gt||E.push("Выберите дату."),Bt||E.push("Выберите время."),Jt.trim()||E.push("Укажите имя."),$s&&!w&&E.push("Укажите, кто заказывает: физлицо или организация."),$t.trim()||E.push("Укажите телефон для связи."),E}function Z1(){const E=K1();re(E),he(!0)}function J1(){if(!Et.trim()||!Gt||!Bt)return;const E=i??Tn;(async()=>{var te;const H=await XC({brand:E.brand,contact:E.contact,clientName:Jt.trim(),clientPhone:$t.trim(),address:Et.trim(),date:Gt,slot:Bt,comment:[dt.trim(),St.trim()].filter(Boolean).join(`
`)||void 0,price:qe,currency:q,minutes:Math.round(ot.total),summary:ot.byRoom.map(pe=>({label:pe.name,min:pe.min,lines:pe.lines})),payments:E.payments,payWhen:E.payTiming??"any",deal:fs?"fixed":"time",fixedPrice:ee||void 0,payPhone:E.payPhone,payBank:E.payBank,promoPct:Rr||void 0,promoOff:k||void 0,priceFull:b!==J?b:void 0,objType:((te=Ic.find(pe=>pe.id===p))==null?void 0:te.name)+(p==="commercial"&&us?` · ${{office:"Офис",shop:"Магазин",cafe:"Кафе"}[us]}`:"")+(w?w==="legal"?" · Юрлицо":" · Физлицо":"")+(P&&(p==="home"||p==="house")?" · После ремонта":""),subPct:G&&Te>0?Te:void 0,subCount:G&&Te>0?ji:void 0});PE(Al),N(H.id),B(H),he(!1),window.location.hash=`o=${H.id}`,s(5)})()}function Mm(){if(!v)return;const E={status:"cancelled",cancelledAt:Date.now()};hr(v.id,E),B({...v,...E})}function Q1(E="cash"){if(!v)return;const H=Date.now(),te={image:xe,note:ae.trim()||void 0,sentAt:H};hr(v.id,{status:"awaiting-proof",method:E,proof:te}),B({...v,status:"awaiting-proof",method:E,proof:te}),D(!1),ne(""),ge(void 0)}function ey(E){if(!E)return;const H=new FileReader;H.onload=()=>ge(typeof H.result=="string"?H.result:void 0),H.readAsDataURL(E)}function ty(){v&&se(!0)}function Em(E,H){const te=Math.max(0,Math.min(500,Math.round(H)||0));d(pe=>{const je=g.find(Nt=>Nt.id===E),Xe=pe[E]??{area:(je==null?void 0:je.area)??0,items:{}};return{...pe,[E]:{...Xe,area:te}}})}function wm(E){if(y.includes(E)){const H=y.filter(te=>te!==E);T(H),m===E&&S(H[0]??"")}else T([...y,E]),d(H=>{var te;return H[E]?H:{...H,[E]:{area:((te=g.find(pe=>pe.id===E))==null?void 0:te.area)??0,items:{}}}}),m||S(E)}function ny(E){if(E===p)return;f(E);const H=eg(E),te=y.filter(pe=>H.some(je=>je.id===pe)||On.some(je=>je.id===pe));T(te),te.includes(m)||S(te[0]??""),h(E==="commercial"?"works":"rooms")}function iy(){T(g.map(E=>E.id)),d(E=>{const H={...E};for(const te of g){const pe=H[te.id]??{area:te.area,items:{}},je={...pe.items};for(const Xe of te.items)je[Xe.id]={...je[Xe.id]??{count:0},count:Xe.defaultCount};H[te.id]={...pe,items:je}}return H}),m||S(g[0].id)}function ry(E,H){const te=`custom-room-${Date.now().toString(36)}`;Di(pe=>[...pe,{id:te,name:E,area:H}]),T(pe=>[...pe,te]),d(pe=>({...pe,[te]:{area:H,items:{}}})),S(te),Rt(!1)}function sy(E){Di(H=>H.filter(te=>te.id!==E)),T(H=>H.filter(te=>te!==E)),d(H=>{const te={...H};return delete te[E],te}),m===E&&S("")}function Tm(E,H,te){d(pe=>{const je=g.find(Nt=>Nt.id===E),Xe=pe[E]??{area:(je==null?void 0:je.area)??0,items:{}};return{...pe,[E]:{...Xe,items:{...Xe.items,[H]:{...Xe.items[H]??{count:0},...te}}}}})}function ro(E){var H;return(H=_[m])==null?void 0:H.items[E]}function Pl(E,H){m&&Tm(m,E,H)}function bm(E){const H=ro(E.id),te=!!H&&H.count>0;Pl(E.id,{count:te?0:E.defaultCount})}function ay(E){var te;const H=((te=ro(E.id))==null?void 0:te.count)??0;Pl(E.id,{count:Math.min(99,H+1)})}function oy(E){var te;const H=((te=ro(E.id))==null?void 0:te.count)??0;Pl(E.id,{count:Math.max(0,H-1)})}function ly(E,H,te){const pe=ro(E.id),je=[...(pe==null?void 0:pe.dims)??E.dims??[1,1,1]];je[H]=Math.max(5,Math.min(500,Math.round(te)||5))/100,Pl(E.id,{dims:je})}function cy(E,H,te){const pe=`custom-${Date.now().toString(36)}`,je={id:pe,name:H,icon:"box",kind:"surface",defaultCount:1,dims:te,baseMin:2,rate:.55};x(Xe=>({...Xe,[E]:[...Xe[E]??[],je]})),Tm(E,pe,{count:1,dims:te}),at(!1)}return o.jsxs("div",{className:`app${ds?" app-holiday":""}`,children:[ds&&o.jsx(ZC,{}),o.jsxs("header",{className:"topbar",children:[o.jsxs("div",{className:"brand",children:[o.jsx("span",{className:"brand-mark",children:o.jsx(ko,{size:18})}),o.jsxs("div",{children:[o.jsx("b",{children:(i==null?void 0:i.brand)||"CleanFlow"}),o.jsx("small",{children:i?"расчёт по тарифу продавца":"планировщик уборки"})]})]}),i!=null&&i.contact?o.jsx("span",{className:"seller-chip","data-testid":"buyer-contact",children:i.contact}):o.jsxs("div",{className:"topbar-right",children:[o.jsx("span",{className:"badge",children:"прототип"}),o.jsxs("a",{className:"btn btn-ghost btn-sm",href:"#seller","data-testid":"open-seller",children:[o.jsx(Va,{size:15})," Кабинет продавца"]})]})]}),ds&&zn&&o.jsx(JC,{percent:zn.percent,until:zn.until,label:zn.label,firstOnly:!!zn.firstOnly}),o.jsx("div",{className:"steps",children:["Выбор","Объекты","Смета"].map((E,H)=>{const te=H+1,pe=te<r?"done":te===r?"active":"";return o.jsxs(oe.Fragment,{children:[H>0&&o.jsx("span",{className:`step-line ${r>H?"done":""}`}),o.jsxs("div",{className:`step ${pe}`,children:[o.jsx("span",{className:"step-dot",children:te<r?o.jsx(Kt,{size:13}):te}),o.jsx("span",{className:"step-label",children:E})]})]},E)})}),o.jsx("main",{className:"main",children:o.jsxs(KE,{playKey:Tl,children:[r===1&&o.jsxs("section",{className:"screen",children:[o.jsxs("div",{className:"hero hero-clean",children:[o.jsxs("div",{className:"hero-copy",children:[o.jsxs("span",{className:"hero-eyebrow",children:[o.jsx(Z0,{size:13,"aria-hidden":"true"}),"Шаг 1 — выбор уборки"]}),o.jsxs("h1",{children:["Что нужно ",o.jsx("em",{children:"убрать?"})]}),o.jsx("p",{children:"Выберите комнаты, объекты или отдельные работы."})]}),o.jsx(jC,{})]}),o.jsx("div",{className:"obj-types",role:"radiogroup","aria-label":"Тип объекта","data-testid":"obj-types",children:Ic.map(E=>{const H=YC[E.id];return o.jsxs("button",{className:`obj-type-card ${p===E.id?"on":""}`,role:"radio","aria-checked":p===E.id,onClick:()=>ny(E.id),"data-testid":`obj-${E.id}`,children:[o.jsx(H,{size:18}),o.jsx("b",{children:E.name}),o.jsx("small",{children:E.tagline})]},E.id)})}),p==="commercial"&&o.jsxs("div",{className:"card comm-area","data-testid":"comm-area-card",children:[o.jsxs("div",{className:"card-head",children:[o.jsx("h3",{children:"Площадь помещения"}),o.jsx("span",{className:"hint",children:"по ней считаем цену"})]}),o.jsxs("div",{className:"area-row",children:[o.jsx("span",{children:"Общая площадь"}),o.jsxs("div",{className:"area-input",children:[o.jsx("input",{type:"number",min:1,max:500,value:Yn||"",placeholder:"напр. 45",onChange:E=>io(Math.max(0,Math.min(500,Number(E.target.value)||0))),"data-testid":"commercial-area"}),o.jsx("span",{children:"м²"})]})]}),o.jsxs("p",{className:"field-hint","data-testid":"comm-tier-hint",children:[((i==null?void 0:i.commTiers)??Tn.commTiers??[]).map(E=>`до ${E.max} м² — ${q}${E.price.toLocaleString("ru-RU")}`).join(" · "),". Больше ",Math.max(...((i==null?void 0:i.commTiers)??Tn.commTiers??[{max:0}]).map(E=>E.max))," м² — по ставке за час."]}),o.jsx("span",{className:"label",children:"Тип помещения"}),o.jsxs("div",{className:"segmented","data-testid":"comm-kind",children:[o.jsxs("button",{className:us==="office"?"on":"",onClick:()=>Xs("office"),children:[o.jsx(Kf,{size:13})," Офис"]}),o.jsxs("button",{className:us==="shop"?"on":"",onClick:()=>Xs("shop"),children:[o.jsx(Va,{size:13})," Магазин"]}),o.jsxs("button",{className:us==="cafe"?"on":"",onClick:()=>Xs("cafe"),children:[o.jsx(U_,{size:13})," Кафе"]})]})]}),o.jsxs("div",{className:"screen-1-grid",children:[p!=="commercial"&&o.jsxs(o.Fragment,{children:[o.jsxs("div",{className:"room-grid",children:[g.map(E=>{const H=y.includes(E.id),te=qC[E.icon]??ws,pe=ux[E.id]??ux[E.icon];return o.jsxs("button",{className:`room-card ${H?"on":""} ${pe?"has-photo":""}`,onClick:()=>wm(E.id),"data-testid":`room-${E.id}`,"aria-pressed":H,children:[o.jsxs("span",{className:"room-top",children:[pe?o.jsx("span",{className:`room-photo ${pe.endsWith(".svg")?"room-photo-svg":""}`,children:o.jsx("img",{src:pe,alt:E.name,loading:"lazy",decoding:"async"})}):o.jsx("span",{className:"room-photo room-photo-fallback"}),o.jsx("span",{className:"room-icon",children:o.jsx(te,{size:24,strokeWidth:1.8})})]}),o.jsx("span",{className:"room-name",children:E.name}),o.jsxs("span",{className:"room-meta",children:[E.area," м² · ",E.tagline]}),o.jsx("span",{className:"check",children:o.jsx(Kt,{size:13})})]},E.id)}),On.map(E=>{var te;const H=y.includes(E.id);return o.jsxs("button",{className:`room-card has-photo ${H?"on":""}`,onClick:()=>wm(E.id),"data-testid":`room-${E.id}`,"aria-pressed":H,children:[o.jsxs("span",{className:"room-top",children:[o.jsx("span",{className:"room-photo room-photo-fallback"}),o.jsx("span",{className:"room-icon",children:o.jsx(ws,{size:24,strokeWidth:1.8})})]}),o.jsx("span",{className:"room-name",children:E.name}),o.jsxs("span",{className:"room-meta",children:[((te=_[E.id])==null?void 0:te.area)??E.area," м² · своя комната"]}),o.jsx("span",{className:"check",children:o.jsx(Kt,{size:13})}),o.jsx("span",{className:"work-del",role:"button","aria-label":"Удалить свою комнату",onClick:pe=>{pe.stopPropagation(),sy(E.id)},children:o.jsx(bi,{size:12})})]},E.id)})]}),o.jsxs("div",{className:"room-extra",children:[o.jsxs("button",{className:"add-custom room-full",onClick:iy,"data-testid":"rooms-full",children:[o.jsx(Qf,{size:16})," Полностью — все комнаты и все объекты"]}),o.jsxs("button",{className:"add-custom",onClick:()=>Rt(E=>!E),"data-testid":"room-add-toggle",children:[o.jsx(Zn,{size:16})," Свой выбор — своя комната"]})]}),zt&&o.jsx(t3,{onAdd:ry}),y.length>0&&o.jsxs("div",{className:"card areas",children:[o.jsxs("div",{className:"card-head",children:[o.jsx("h3",{children:"Площадь комнат"}),o.jsx("span",{className:"hint",children:"можно уточнить"})]}),y.map(E=>{const H=g.find(pe=>pe.id===E)??On.find(pe=>pe.id===E);if(!H)return null;const te=_[E];return o.jsxs("div",{className:"area-row",children:[o.jsx("span",{children:H.name}),o.jsxs("div",{className:"area-input",children:[o.jsx("input",{type:"number",min:1,max:300,value:(te==null?void 0:te.area)??H.area,onChange:pe=>Em(E,Number(pe.target.value)),"data-testid":`area-${E}`}),o.jsx("span",{children:"м²"})]})]},E)})]})]}),o.jsxs(o.Fragment,{children:[o.jsx("div",{className:"work-grid",children:Ue.map(E=>{const H=He[E.id],te=((H==null?void 0:H.count)??0)>0,pe=Zd[E.icon]??ws,je=E.unit==="м²";return o.jsxs("div",{className:`work-card ${te?"on":""}`,role:"button",tabIndex:0,onClick:()=>en(E),onKeyDown:Xe=>{(Xe.key==="Enter"||Xe.key===" ")&&(Xe.preventDefault(),en(E))},"data-testid":`work-${E.id}`,"aria-pressed":te,children:[o.jsx("span",{className:"work-ico",children:o.jsx(pe,{size:19,strokeWidth:1.8})}),o.jsxs("span",{className:"work-text",children:[o.jsx("b",{children:E.name}),o.jsx("small",{children:E.hint})]}),te&&!je?o.jsxs("span",{className:"counter counter-sm",onClick:Xe=>Xe.stopPropagation(),children:[o.jsx("button",{onClick:()=>nr(E,{count:Math.max(0,((H==null?void 0:H.count)??1)-1)}),"aria-label":"Меньше",children:o.jsx(Ks,{size:14})}),o.jsx("span",{children:(H==null?void 0:H.count)??1}),o.jsx("button",{onClick:()=>nr(E,{count:Math.min(99,((H==null?void 0:H.count)??1)+1)}),"aria-label":"Больше",children:o.jsx(Zn,{size:14})})]}):te&&je?o.jsxs("span",{className:"work-meta auto",children:["≈ ",Math.round((H==null?void 0:H.count)??0)," м² · из площади"]}):o.jsxs("span",{className:"work-meta",children:["≈ ",Math.round(E.minutes)," мин / ",E.unit]}),o.jsx("span",{className:"check",children:o.jsx(Kt,{size:11})}),ve.some(Xe=>Xe.id===E.id)&&o.jsx("span",{className:"work-del",role:"button","aria-label":"Удалить свою работу",onClick:Xe=>{Xe.stopPropagation(),ir(E.id)},children:o.jsx(bi,{size:12})})]},E.id)})}),o.jsxs("button",{className:"add-custom",onClick:()=>Qe(E=>!E),"data-testid":"work-add-toggle",children:[o.jsx(Zn,{size:16})," Свой вариант"]}),Fe&&o.jsx(n3,{onAdd:ki})]})]}),o.jsxs("div",{className:"svc-block","data-testid":"services-section",children:[o.jsxs("div",{className:"svc-group",children:[o.jsxs("div",{className:"svc-group-head",children:[o.jsxs("h3",{children:[o.jsx(Vp,{size:15})," Химчистка"]}),o.jsx("span",{className:"hint",children:"мебель, матрасы, ковры — по прайсу"})]}),o.jsx("div",{className:"work-grid",children:Fn.filter(E=>!E.id.startsWith("svc-")).map(E=>Sm(E))}),o.jsxs("button",{className:"add-custom",onClick:()=>We(E=>!E),"data-testid":"dry-add-toggle",children:[o.jsx(Zn,{size:16})," Свой вариант"]}),it&&o.jsx(i3,{onAdd:rt})]}),o.jsxs("div",{className:"svc-group",children:[o.jsxs("div",{className:"svc-group-head",children:[o.jsxs("h3",{children:[o.jsx(Z0,{size:15})," Бытовые услуги"]}),o.jsx("span",{className:"hint",children:"озонирование, дезинфекция, муж на час, территория"})]}),o.jsx("div",{className:"work-grid",children:ig.map(E=>Sm(E))})]}),o.jsx("p",{className:"field-hint",children:"Отдельные услуги идут по фиксированному прайсу и не зависят от ставки за час. Их можно взять вместе с уборкой или отдельно."})]})]},`s1-${r}`),r===2&&o.jsxs("section",{className:"screen",children:[o.jsx("div",{className:"tabs",children:xt.map(E=>o.jsx("button",{className:`tab ${(E.kind==="rooms"?E.id===Ii:a===E.id)?"on":""}`,onClick:()=>{l(E.id),E.kind==="rooms"&&S(E.id)},"data-testid":`tab-${E.id}`,children:E.name},E.id))}),c==="works"?o.jsxs(o.Fragment,{children:[o.jsxs("div",{className:"room-head",children:[o.jsxs("div",{children:[o.jsx("h2",{children:"Работы"}),o.jsx("p",{className:"hint",children:"Уточните количество — время посчитаем автоматически"})]}),o.jsxs("button",{className:"btn btn-ghost btn-sm",onClick:()=>s(1),"data-testid":"works-add-more",children:[o.jsx(Zn,{size:15})," Добавить"]})]}),ht.length===0?o.jsxs("div",{className:"card works-empty",children:[o.jsx(iE,{size:22}),o.jsx("b",{children:"Пока ничего не выбрано"}),o.jsx("span",{children:"Вернитесь на шаг назад и отметьте работы."})]}):o.jsxs("div",{className:"works-list",children:[ht.map(E=>{const H=He[E.id];return o.jsxs("div",{className:"work-row","data-testid":`work-row-${E.id}`,children:[o.jsx("span",{className:"work-3d",children:UC(E.icon)?o.jsx(OC,{modelId:E.icon}):null}),o.jsxs("div",{className:"work-row-text",children:[o.jsx("b",{children:E.name}),o.jsx("small",{children:E.hint})]}),o.jsxs("div",{className:"work-row-tools",children:[E.unit==="м²"?o.jsxs("span",{className:"work-area-badge","data-testid":`work-area-${E.id}`,children:[Math.round(H.count)," м² · из площади"]}):o.jsxs("div",{className:"counter",children:[o.jsx("button",{onClick:()=>nr(E,{count:Math.max(0,H.count-1)}),"aria-label":"Меньше",children:o.jsx(Ks,{size:15})}),o.jsx("span",{children:H.count}),o.jsx("button",{onClick:()=>nr(E,{count:Math.min(99,H.count+1)}),"aria-label":"Больше",children:o.jsx(Zn,{size:15})})]}),o.jsxs("span",{className:"work-sum",children:["≈ ",Math.round(E.unit==="м²"?Jl(H.count,Ui):H.minutes*H.count)," мин"]})]})]},E.id)}),o.jsxs("div",{className:"room-total",children:[o.jsx("span",{children:"Итого по работам"}),o.jsxs("b",{children:["≈ ",Jn(tr)]})]})]})]}):c==="dry"?o.jsxs(o.Fragment,{children:[o.jsxs("div",{className:"room-head",children:[o.jsxs("div",{children:[o.jsx("h2",{children:"Отдельные услуги"}),o.jsx("p",{className:"hint",children:"Фиксированный прайс, считается отдельно от уборки"})]}),o.jsxs("button",{className:"btn btn-ghost btn-sm",onClick:()=>s(1),"data-testid":"dry-add-more",children:[o.jsx(Zn,{size:15})," Добавить"]})]}),ct.length===0?o.jsxs("div",{className:"card works-empty",children:[o.jsx(Wp,{size:22}),o.jsx("b",{children:"Пока ничего не выбрано"}),o.jsx("span",{children:"Вернитесь на шаг назад и отметьте услуги химчистки."})]}):o.jsxs("div",{className:"works-list",children:[ct.map(E=>{const H=Be[E.id]??0;return o.jsxs("div",{className:"work-row","data-testid":`dry-row-${E.id}`,children:[o.jsxs("div",{className:"work-row-text",children:[o.jsx("b",{children:E.name}),o.jsxs("small",{children:[E.hint," · ",q,Ct(E).toLocaleString("ru-RU")," / ",E.unit]})]}),o.jsxs("div",{className:"work-row-tools",children:[o.jsxs("div",{className:"counter",children:[o.jsx("button",{onClick:()=>Bn(E.id,H-1),"aria-label":"Меньше",children:o.jsx(Ks,{size:15})}),o.jsx("span",{children:H}),o.jsx("button",{onClick:()=>Bn(E.id,H+1),"aria-label":"Больше",children:o.jsx(Zn,{size:15})})]}),o.jsxs("span",{className:"work-sum",children:[q,(Ct(E)*H).toLocaleString("ru-RU")," · ≈ ",Math.round(E.minutes*H)," мин"]})]})]},E.id)}),o.jsxs("div",{className:"room-total",children:[o.jsx("span",{children:"Итого химчистка"}),o.jsxs("b",{children:[q,ot.dryPrice.toLocaleString("ru-RU")," · ≈ ",Jn(_i)]})]})]})]}):Ii&&o.jsxs(o.Fragment,{children:[o.jsxs("div",{className:"room-head",children:[o.jsxs("div",{children:[o.jsx("h2",{children:Qt}),o.jsx("p",{className:"hint",children:"Отметьте предметы и укажите количество"})]}),o.jsx("div",{className:"head-tools",children:o.jsxs("label",{className:"area-inline",children:[o.jsx("span",{children:"Площадь"}),o.jsx("input",{type:"number",min:1,max:500,value:lt,onChange:E=>Em(m,Number(E.target.value)),"data-testid":"area-active"}),o.jsx("span",{children:"м²"})]})})]}),o.jsx("div",{className:"workspace",children:o.jsxs(o.Fragment,{children:[Le?o.jsxs("div",{className:"card works-empty",children:[o.jsx(P_,{size:22}),o.jsx("b",{children:"Своя комната"}),o.jsxs("span",{children:["Уборка считается по площади — ",lt," м². Добавьте «Свой объект» ниже, если нужно убрать что-то конкретное."]})]}):o.jsx("div",{className:"items-grid",children:hn.map(E=>{const H=ro(E.id),te=!!H&&H.count>0,pe=`${Ii}:${E.id}`,je=!!M[pe],Xe=(H==null?void 0:H.dims)??E.dims,Nt=te?ng(E,H.count,H.dims,Ui):0,Kn=Zd[E.icon]??ws;return o.jsxs("div",{className:`item-card ${te?"on":""}`,children:[o.jsxs("div",{className:"item-top",role:"button",tabIndex:0,onClick:()=>bm(E),onKeyDown:jt=>{(jt.key==="Enter"||jt.key===" ")&&(jt.preventDefault(),bm(E))},"data-testid":`item-${E.id}`,children:[o.jsx("span",{className:"item-icon",children:o.jsx(Kn,{size:21,strokeWidth:1.8})}),o.jsxs("div",{className:"item-titles",children:[o.jsx("b",{children:E.name}),o.jsx("small",{className:"item-task",children:ME(E)}),o.jsx("small",{className:"item-dims",children:Xe?KC(Xe):`≈ ${E.surface??1} м²`})]}),o.jsx("span",{className:`item-check ${te?"on":""}`,children:te?o.jsx(Kt,{size:15}):o.jsx(Zn,{size:15})})]}),te&&o.jsxs("div",{className:"item-body",children:[o.jsxs("div",{className:"item-row",children:[o.jsxs("div",{className:"counter",children:[o.jsx("button",{onClick:()=>oy(E),"aria-label":"Меньше","data-testid":`minus-${E.id}`,children:o.jsx(Ks,{size:15})}),o.jsx("span",{children:H.count}),o.jsx("button",{onClick:()=>ay(E),"aria-label":"Больше","data-testid":`plus-${E.id}`,children:o.jsx(Zn,{size:15})})]}),o.jsxs("span",{className:"item-time",children:[o.jsx(gr,{size:13})," ≈ ",Math.round(Nt)," мин"]})]}),o.jsxs("button",{className:`dims-toggle ${je?"open":""}`,onClick:()=>R(jt=>({...jt,[pe]:!je})),"data-testid":`dims-${E.id}`,children:[o.jsx(lE,{size:14})," Габариты ",o.jsx(VM,{size:14,className:"chev"})]}),o.jsx("div",{className:`dims ${je?"open":""}`,children:o.jsxs("div",{className:"dims-inner",children:[o.jsx("div",{className:"dims-fields",children:["w","h","d"].map((jt,hs)=>o.jsxs("label",{className:"field",children:[o.jsxs("span",{children:[["Ш","В","Г"][hs],", см"]}),o.jsx("input",{type:"number",min:5,max:500,value:Xe?Math.round(Xe[hs]*100):"",onChange:Fi=>ly(E,hs,Number(Fi.target.value)),"data-testid":`dim-${E.id}-${jt}`})]},jt))}),o.jsxs("p",{className:"dims-hint",children:["Площадь обработки ≈ ",O_(E,H.dims??E.dims).toFixed(1)," м²"]})]})})]})]},E.id)})},`${u}-${Ii}`),c==="rooms"&&o.jsxs(o.Fragment,{children:[o.jsxs("button",{className:"add-custom",onClick:()=>at(E=>!E),children:[o.jsx(Zn,{size:16})," Свой объект"]}),ze&&o.jsx(e3,{onAdd:(E,H)=>cy(m,E,H)})]}),o.jsxs("div",{className:"room-total",children:[o.jsx("span",{children:"Итого по комнате"}),o.jsxs("b",{children:["≈ ",Jn(vt)]})]})]})})]})]},`s2-${Ar}`),r===3&&o.jsxs("section",{className:"screen",children:[o.jsxs("div",{className:"estimate-layout",children:[o.jsxs("div",{children:[o.jsxs("div",{className:"estimate-hero",children:[o.jsxs("span",{className:"hero-badge",children:[o.jsx(Kt,{size:13})," Смета готова"]}),o.jsxs("div",{className:"hero-time",children:[o.jsx(QC,{value:Math.round(ot.total)}),o.jsx("span",{children:"мин"})]}),o.jsxs("div",{className:"hero-sub",children:["≈ ",Jn(ot.total)," · ",ot.objects," ",Zs(ot.objects,"объект","объекта","объектов")]}),o.jsxs("div",{className:"hero-price",children:[k>0&&!G&&o.jsxs("span",{className:"hero-price-old",children:[q,b.toLocaleString("ru-RU")]}),G&&Te>0&&o.jsxs("span",{className:"hero-price-old",children:[q,De.toLocaleString("ru-RU")]}),q,qe.toLocaleString("ru-RU")]}),k>0&&!G&&o.jsxs("div",{className:"hero-discount","data-testid":"hero-discount",children:[o.jsx(A_,{size:14})," Скидка на первый заказ −",Rr,"% — ваша экономия ",q,k.toLocaleString("ru-RU")]}),G&&Te>0&&o.jsxs("div",{className:"hero-discount","data-testid":"hero-sub",children:[o.jsx(pu,{size:14})," Абонемент ×",ji," −",Te,"% — экономия ",q,Ve.toLocaleString("ru-RU")," при предоплате"]}),o.jsx("div",{className:"hero-note",children:G&&Te>0?`предоплата за ${ji} одинаковые уборки`:er?`коммерческое здание до ${er.max} м² — фиксированная цена`:fs?"фикс за уборку — сдельная сделка":Rl?ot.areaPrice>0?`уборка по площади — ${ot.area} м²`:`при ставке ${q}${F} / час`:"только химчистка — фиксированный прайс"})]}),Te>0&&J>0&&o.jsxs("div",{className:"card sub-choice","data-testid":"sub-choice",children:[o.jsxs("div",{className:"card-head",children:[o.jsxs("h3",{children:[o.jsx(pu,{size:16})," Абонемент"]}),o.jsx("span",{className:"hint",children:"предоплата выгоднее"})]}),o.jsxs("div",{className:"segmented",children:[o.jsxs("button",{className:G?"":"on",onClick:()=>$(!1),"data-testid":"sub-off",children:["Разовая уборка",o.jsxs("small",{children:[q,J.toLocaleString("ru-RU")]})]}),o.jsxs("button",{className:G?"on":"",onClick:()=>$(!0),"data-testid":"sub-on",children:["Абонемент ×",ji," −",Te,"%",o.jsxs("small",{children:[q,_e.toLocaleString("ru-RU")]})]})]}),o.jsxs("p",{className:"field-hint",children:["Абонемент — предоплата за ",ji," одинаковые уборки со скидкой ",Te,"%.",G&&` Итого ${q}${Ae.toLocaleString("ru-RU")} вместо ${q}${De.toLocaleString("ru-RU")} — экономия ${q}${Ve.toLocaleString("ru-RU")}.`]})]}),o.jsxs("div",{className:"card settings",children:[o.jsx("h3",{children:"Условия уборки"}),o.jsx("span",{className:"label",children:"Степень загрязнения"}),o.jsx("div",{className:"segmented",children:Object.keys(Sd).map(E=>o.jsx("button",{className:j===E?"on":"",onClick:()=>Q(E),"data-testid":`dirt-${E}`,children:Sd[E].label},E))}),er?o.jsxs(o.Fragment,{children:[o.jsx("span",{className:"label",children:"Тариф для коммерческого здания"}),o.jsxs("div",{className:"rate-input",children:[o.jsx("input",{type:"number",value:er.price,disabled:!0,readOnly:!0,"data-testid":"rate"}),o.jsxs("span",{children:[q," · до ",er.max," м² (площадь: ",ot.area," м²)"]})]})]}):ot.areaPrice>0?o.jsxs(o.Fragment,{children:[o.jsx("span",{className:"label",children:"Расчёт по площади"}),o.jsxs("div",{className:"rate-input",children:[o.jsx("input",{type:"text",value:`${ot.area} м²`,disabled:!0,readOnly:!0,"data-testid":"rate"}),o.jsx("span",{children:"цена установлена продавцом"})]})]}):o.jsxs(o.Fragment,{children:[o.jsx("span",{className:"label",children:"Ставка"}),o.jsxs("div",{className:"rate-input",children:[o.jsx("input",{type:"number",min:0,step:50,value:i?F:I,disabled:!!i,onChange:E=>K(Math.max(0,Number(E.target.value)||0)),"data-testid":"rate"}),o.jsxs("select",{value:q,disabled:!!i,onChange:E=>W(E.target.value),"aria-label":"Валюта",children:[o.jsx("option",{children:"₽"}),o.jsx("option",{children:"₹"}),o.jsx("option",{children:"$"}),o.jsx("option",{children:"€"})]}),o.jsx("span",{children:"в час"})]})]}),i&&o.jsxs("p",{className:"seller-locked",children:[o.jsx(dr,{size:13})," Ставку и коэффициенты задал продавец — цена окончательная.",ot.areaPrice>0?` Уборка считается по площади объекта (${ot.area} м²).`:V>0?` Ставка для «${(Lm=Ic.find(E=>E.id===p))==null?void 0:Lm.name}» — ${q}${F}/час.`:""]})]})]}),o.jsxs("div",{className:"card plan",children:[o.jsxs("div",{className:"card-head",children:[o.jsx("h3",{children:"План работ"}),o.jsxs("span",{className:"hint",children:[ot.byRoom.length," ",p!=="commercial"?Zs(ot.byRoom.length,"комната","комнаты","комнат"):Zs(ot.byRoom.length,"раздел","раздела","разделов")]})]}),ot.byRoom.map(E=>o.jsxs("div",{className:"plan-group",children:[o.jsxs("div",{className:"plan-room",children:[o.jsx("b",{children:E.name}),E.fixed&&E.price?o.jsxs("span",{children:[q,E.price.toLocaleString("ru-RU")," · ≈ ",Jn(E.min)]}):o.jsxs("span",{children:["≈ ",Jn(E.min)]})]}),E.lines.map((H,te)=>o.jsxs("div",{className:"plan-line",children:[o.jsx("span",{className:"plan-dot"}),o.jsx("span",{children:H.label}),o.jsxs("span",{className:"plan-min",children:[Math.round(H.min)," мин"]})]},te))]},E.id)),o.jsxs("p",{className:"disclaimer",children:[o.jsx(dr,{size:13})," Ориентировочный расчёт: 45 м²/ч для полов, 33 м²/ч для поверхностей."]})]})]}),o.jsxs("div",{className:"actions",children:[o.jsxs("button",{className:"btn btn-ghost",onClick:()=>s(2),children:[o.jsx(Kl,{size:16})," Назад"]}),o.jsxs("button",{className:"btn btn-ghost",onClick:()=>Me("Это прототип: PDF не формируется"),"data-testid":"download",children:[o.jsx(ZM,{size:16})," Скачать смету"]})]})]},`s3-${Ar}`),r===4&&o.jsxs("section",{className:"screen",children:[o.jsxs("div",{className:"hero",children:[o.jsx("h1",{children:"Когда и куда приехать?"}),o.jsx("p",{children:"Оставьте адрес и удобное время — продавец подтвердит заказ."})]}),o.jsxs("div",{className:"order-layout",children:[o.jsxs("div",{className:"card order-form",children:[o.jsx("div",{className:"card-head",children:o.jsxs("h3",{children:[o.jsx(Gu,{size:15})," Адрес"]})}),o.jsxs("label",{className:"ff",children:[o.jsx("span",{children:"Город и адрес"}),o.jsx("input",{value:Et,onChange:E=>Mt(E.target.value),placeholder:"Например: Москва, ул. Ленина, 15, кв. 42","data-testid":"order-address"})]}),o.jsxs("label",{className:"ff",children:[o.jsx("span",{children:"Комментарий для клинера"}),o.jsx("input",{value:dt,maxLength:200,onChange:E=>we(E.target.value),placeholder:"Код домофона, где ключи, животные","data-testid":"order-comment"})]}),o.jsxs("label",{className:"ff",children:[o.jsx("span",{children:"Дополнительные пожелания"}),o.jsx("textarea",{className:"wish-input",value:St,maxLength:500,onChange:E=>ke(E.target.value),placeholder:"Например: не трогать рабочий стол, полить цветы, использовать моющие средства без запаха",rows:3,"data-testid":"order-wish"}),o.jsxs("span",{className:"char-count",children:[St.length,"/500"]})]}),o.jsx("div",{className:"card-head spaced",children:o.jsxs("h3",{children:[o.jsx(Gp,{size:15})," Дата"]})}),o.jsx("input",{type:"date",className:"date-input",value:Gt,min:Jd(),max:Jd(60),onChange:E=>Lt(E.target.value),"data-testid":"order-date"}),o.jsx("span",{className:"label ff-label",children:"Время"}),o.jsx("div",{className:"slot-grid",children:dx.map(E=>o.jsxs("button",{className:`slot ${Bt===E?"on":""}`,onClick:()=>yn(E),"data-testid":`slot-${E}`,children:[o.jsx(gr,{size:13})," ",E]},E))}),o.jsx("div",{className:"card-head spaced",children:o.jsxs("h3",{children:[o.jsx(Q0,{size:15})," Контакты"]})}),o.jsxs("div",{className:"ff-row",children:[o.jsxs("label",{className:"ff",children:[o.jsx("span",{children:"Ваше имя"}),o.jsx("input",{value:Jt,onChange:E=>z(E.target.value),placeholder:"Как к вам обращаться","data-testid":"order-name"})]}),o.jsxs("label",{className:"ff",children:[o.jsx("span",{children:"Телефон"}),o.jsx("input",{value:$t,onChange:E=>gt(E.target.value),placeholder:"+7 900 123-45-67","data-testid":"order-phone"})]})]})]}),o.jsxs("div",{className:"card order-summary",children:[o.jsx("div",{className:"card-head",children:o.jsx("h3",{children:"Заявка"})}),o.jsxs("div",{className:"order-summary-row",children:[o.jsx("span",{children:"Работа"}),o.jsx("b",{children:Jn(ot.total)})]}),o.jsxs("div",{className:"order-summary-row",children:[o.jsx("span",{children:"Объектов"}),o.jsx("b",{children:ot.objects})]}),o.jsxs("div",{className:"order-summary-row",children:[o.jsx("span",{children:"Дата"}),o.jsx("b",{children:Gt?Qd(Gt):"—"})]}),o.jsxs("div",{className:"order-summary-row",children:[o.jsx("span",{children:"Время"}),o.jsx("b",{children:Bt})]}),o.jsxs("div",{className:"order-summary-row",children:[o.jsx("span",{children:"Адрес"}),o.jsx("b",{className:"wrap",children:Et||"—"})]}),o.jsxs("div",{className:"order-summary-total",children:[o.jsx("span",{children:G&&Te>0?`Абонемент ×${ji}`:fs?"Фикс за уборку":"Цена"}),o.jsxs("b",{children:[q,qe.toLocaleString("ru-RU")]})]}),o.jsxs("p",{className:"disclaimer",children:[o.jsx(dr,{size:13})," Оплата откроется после того, как продавец подтвердит заказ."]}),o.jsxs("button",{className:"btn btn-primary",disabled:!Et.trim()||!Gt||!Bt,onClick:Z1,"data-testid":"order-submit",children:[o.jsx(Zl,{size:16})," Отправить запрос"]})]})]})]},`s4-${Ar}`),r===5&&v&&(()=>{var te,pe,je,Xe;const E=v.offer?{minutes:v.offer.minutes,price:v.offer.price,date:v.offer.date,slot:v.offer.slot}:{minutes:v.minutes,price:v.price,date:v.date,slot:v.slot},H=((te=v.proof)==null?void 0:te.verdict)==="retry";return o.jsx("section",{className:"screen",children:o.jsxs("div",{className:"order-status-wrap",children:[o.jsxs("div",{className:"order-status-hero",children:[o.jsxs("span",{className:`order-status-badge ${v.status}`,children:[v.status==="requested"&&o.jsxs(o.Fragment,{children:[o.jsx(gr,{size:14})," Отправили продавцу"]}),v.status==="offers"&&o.jsxs(o.Fragment,{children:[o.jsx(L_,{size:14})," Продавец предложил условия"]}),v.status==="confirmed"&&o.jsxs(o.Fragment,{children:[o.jsx(Kt,{size:14})," Заказ принят"]}),v.status==="awaiting-proof"&&o.jsxs(o.Fragment,{children:[o.jsx(Rs,{size:14})," Ждём подтверждения оплаты"]}),v.status==="paid"&&o.jsxs(o.Fragment,{children:[o.jsx(Kt,{size:14})," Оплачено"]}),v.status==="declined"&&o.jsxs(o.Fragment,{children:[o.jsx(bi,{size:14})," Заказ отклонён"]}),v.status==="cancelled"&&o.jsxs(o.Fragment,{children:[o.jsx(bi,{size:14})," Заявка отменена"]})]}),o.jsxs("h1",{children:["Заявка ",v.id]}),o.jsxs("p",{className:"hint",children:[v.status==="requested"&&"Мы отправили заявку продавцу. Как только он её посмотрит и предложит условия — вы увидите это здесь.",v.status==="offers"&&"Продавец уточнил время и цену. Выберите, как удобнее оплатить.",v.status==="confirmed"&&(v.payWhen==="now"?"Заказ принят. Переведите деньги по СБП и пришлите скриншот — продавец подтвердит оплату.":"Заказ принят. Когда встретитесь с клинером, рассчитайтесь и пришлите скриншот перевода (или передайте наличные)."),v.status==="awaiting-proof"&&"Мы передали скриншот продавцу. Он подтвердит перевод, и заказ закроется.",v.status==="paid"&&"Спасибо! Оплата подтверждена, клинер приедет по указанному адресу.",v.status==="declined"&&"Продавец не смог взять заказ. Попробуйте выбрать другое время.",v.status==="cancelled"&&"Вы отменили заявку. Можно оформить новую в любой момент."]})]}),H&&o.jsxs("div",{className:"card offer-note warn","data-testid":"buyer-proof-retry",children:[o.jsx(Ga,{size:15}),o.jsxs("span",{children:[o.jsx("b",{children:"Продавец не увидел перевод."})," ",((pe=v.proof)==null?void 0:pe.verdictNote)||"Проверьте перевод и пришлите скриншот ещё раз."]})]}),((je=v.offer)==null?void 0:je.note)&&o.jsxs("div",{className:"card offer-note","data-testid":"buyer-offer-note",children:[o.jsx(dr,{size:15})," ",v.offer.note]}),o.jsxs("div",{className:"card order-details","data-testid":"buyer-order-details",children:[o.jsxs("div",{className:"order-summary-row",children:[o.jsx("span",{children:"Дата"}),o.jsx("b",{children:Qd(E.date)})]}),o.jsxs("div",{className:"order-summary-row",children:[o.jsx("span",{children:"Время"}),o.jsx("b",{children:E.slot})]}),o.jsxs("div",{className:"order-summary-row",children:[o.jsx("span",{children:"Адрес"}),o.jsx("b",{className:"wrap",children:v.address})]}),o.jsxs("div",{className:"order-summary-row",children:[o.jsx("span",{children:"Имя и телефон"}),o.jsxs("b",{className:"wrap",children:[v.clientName||"—"," · ",v.clientPhone||"—"]})]}),v.comment&&o.jsxs("div",{className:"order-summary-row",children:[o.jsx("span",{children:"Пожелания"}),o.jsx("b",{className:"wrap pre",children:v.comment})]}),o.jsxs("div",{className:"order-summary-row",children:[o.jsx("span",{children:"Примерное время работы"}),o.jsxs("b",{children:["≈ ",Jn(E.minutes)]})]}),v.summary.map(Nt=>o.jsxs("div",{className:"order-summary-row sub",children:[o.jsx("span",{children:Nt.label}),o.jsx("b",{children:Jn(Nt.min)})]},Nt.label)),o.jsxs("div",{className:"order-summary-total",children:[o.jsx("span",{children:"К оплате"}),o.jsxs("b",{children:[v.currency,E.price.toLocaleString("ru-RU")]})]})]}),v.status==="confirmed"&&v.method==="cash"&&o.jsxs("div",{className:"card meet-pay","data-testid":"meet-pay",children:[o.jsxs("div",{className:"meet-pay-head",children:[o.jsx(Rs,{size:16})," ",o.jsx("b",{children:"Оплата при встрече"})]}),o.jsxs("p",{className:"field-hint","data-testid":"meet-cash-hint",children:["Рассчитайтесь с клинером наличными после уборки —"," ",o.jsxs("b",{children:[v.currency,E.price.toLocaleString("ru-RU")]}),". Дополнительных действий не требуется, продавец подтвердит оплату сам."]})]}),(v.status==="confirmed"&&v.method==="sbp"||v.status==="awaiting-proof")&&!ye&&o.jsxs("div",{className:"card meet-pay","data-testid":"meet-pay",children:[o.jsxs("div",{className:"meet-pay-head",children:[o.jsx(al,{size:16})," ",o.jsx("b",{children:"Оплата по СБП"})]}),o.jsxs("div",{className:"meet-pay-row",children:[o.jsx("span",{children:"Перевод на номер"}),o.jsx("b",{"data-testid":"meet-pay-phone",children:v.payPhone||v.contact})]}),o.jsxs("div",{className:"meet-pay-row",children:[o.jsx("span",{children:"Банк получателя"}),o.jsx("b",{"data-testid":"meet-pay-bank",children:v.payBank||"любой банк"})]}),o.jsxs("div",{className:"meet-pay-row",children:[o.jsx("span",{children:"Сумма"}),o.jsxs("b",{children:[v.currency,E.price.toLocaleString("ru-RU")]})]}),(Xe=v.proof)!=null&&Xe.image&&v.status==="awaiting-proof"?o.jsxs("div",{className:"proof-sent",children:[o.jsx("img",{src:v.proof.image,alt:"Отправленный скриншот",className:"proof-image small"}),o.jsx("span",{className:"hint",children:"Скриншот отправлен, ждём подтверждения продавца."})]}):o.jsxs("button",{className:"btn btn-primary",onClick:()=>D(!0),"data-testid":"open-cash-proof",children:[o.jsx(N_,{size:16})," Я перевёл(а) — приложить скриншот"]})]}),o.jsxs("div",{className:"actions center",children:[v.status==="requested"&&o.jsxs(o.Fragment,{children:[o.jsxs("button",{className:"btn btn-ghost",disabled:!0,children:[o.jsx(gr,{size:16})," Ждём ответа продавца…"]}),o.jsxs("button",{className:"btn btn-ghost danger",onClick:Mm,"data-testid":"order-cancel",children:[o.jsx(bi,{size:16})," Отменить заявку"]})]}),v.status==="offers"&&(()=>{const Nt=v.payWhen??"any",Kn=Nt!=="meet"&&v.payments.includes("sbp"),jt=Nt!=="now"&&(v.payments.includes("cash")||v.payments.includes("sbp"));return o.jsxs("div",{className:"pay-choice",children:[Kn&&o.jsxs("button",{className:"pay-choice-btn",onClick:ty,"data-testid":"buyer-pay-sbp",children:[o.jsx("span",{className:"pay-choice-ico",children:o.jsx(YM,{size:20})}),o.jsxs("span",{className:"pay-choice-text",children:[o.jsx("b",{children:"Оплатить сейчас по СБП"}),o.jsxs("small",{children:[v.currency,E.price.toLocaleString("ru-RU")," · перевод + скриншот"]})]})]}),jt&&o.jsxs("button",{className:"pay-choice-btn",onClick:()=>{hr(v.id,{status:"confirmed",method:"cash"}),B({...v,status:"confirmed",method:"cash"})},"data-testid":"buyer-pay-cash",children:[o.jsx("span",{className:"pay-choice-ico",children:o.jsx(Rs,{size:20})}),o.jsxs("span",{className:"pay-choice-text",children:[o.jsx("b",{children:"Оплатить при встрече"}),o.jsxs("small",{children:[v.currency,E.price.toLocaleString("ru-RU")," · наличные или перевод"]})]})]}),!Kn&&!jt&&o.jsxs("p",{className:"hint",children:["Продавец не указал способы оплаты. Свяжитесь с ним: ",v.contact]}),o.jsxs("button",{className:"btn btn-ghost danger",onClick:Mm,"data-testid":"order-cancel-offered",children:[o.jsx(bi,{size:16})," Отклонить предложение"]})]})})(),H&&o.jsxs("button",{className:"btn btn-primary",onClick:()=>D(!0),"data-testid":"buyer-proof-retry-btn",children:[o.jsx(mu,{size:16})," Приложить скриншот заново"]}),o.jsx("button",{className:"btn btn-ghost",onClick:()=>{N(null),B(null),s(1),window.location.hash=""},children:"Новая заявка"})]})]})},`s5-${Ar}`)})()]})}),r===1&&o.jsx("div",{className:"footer",children:o.jsxs("div",{className:"footer-inner",children:[o.jsxs("div",{className:"summary",children:[y.length>0&&o.jsxs(o.Fragment,{children:[o.jsx("b",{children:y.length})," ",Zs(y.length,"комната","комнаты","комнат")]}),y.length>0&&ht.length>0&&o.jsx("span",{className:"dot",children:"·"}),ht.length>0&&o.jsxs(o.Fragment,{children:[o.jsx("b",{children:ht.length})," ",Zs(ht.length,"работа","работы","работ")]}),(y.length>0||ht.length>0)&&ct.length>0&&o.jsx("span",{className:"dot",children:"·"}),ct.length>0&&o.jsxs(o.Fragment,{children:[o.jsx("b",{children:ct.length})," ",Zs(ct.length,"услуга","услуги","услуг")]}),o.jsx("span",{className:"dot",children:"·"}),o.jsxs("span",{className:"summary-time",children:[o.jsxs("b",{children:["≈ ",Jn(ot.total)]}),o.jsx("small",{children:"время предполагаемое, в реальности может быть иначе"})]}),(y.length>0||ht.length>0||ct.length>0)&&o.jsxs(o.Fragment,{children:[o.jsx("span",{className:"dot",children:"·"}),o.jsxs("b",{children:[q,qe.toLocaleString("ru-RU")]})]})]}),o.jsxs("button",{className:"btn btn-primary",disabled:y.length===0&&ht.length===0&&ct.length===0&&!(p==="commercial"&&Yn>0)||$s&&!w,onClick:()=>{p!=="commercial"&&y.length===0&&l(ct.length>0&&ht.length===0?"__dry":"__works"),s(2)},"data-testid":"next-1",children:["Далее ",o.jsx(Zl,{size:18})]})]})}),r===1&&$s&&o.jsxs("div",{className:"card client-kind client-kind-bottom","data-testid":"client-kind-card",children:[o.jsxs("div",{className:"card-head",children:[o.jsxs("h3",{children:["Кто заказывает ",o.jsx("span",{className:"req-mark",children:"обязательно"})]}),o.jsx("span",{className:"hint",children:"от этого зависит цена за м²"})]}),o.jsxs("div",{className:"segmented",children:[o.jsxs("button",{className:w==="person"?"on":"",onClick:()=>L("person"),"data-testid":"client-person","aria-pressed":w==="person",children:[o.jsxs("b",{children:[o.jsx(Q0,{size:14})," Физлицо"]}),o.jsx("small",{children:"уборка для дома"})]}),o.jsxs("button",{className:w==="legal"?"on":"",onClick:()=>L("legal"),"data-testid":"client-legal","aria-pressed":w==="legal",children:[o.jsxs("b",{children:[o.jsx(Kf,{size:14})," Юрлицо"]}),o.jsx("small",{children:"с договором и счёт-фактурой"})]})]}),(p==="home"||p==="house")&&o.jsxs("label",{className:"repair-toggle","data-testid":"after-repair-label",children:[o.jsx("input",{type:"checkbox",checked:P,onChange:E=>U(E.target.checked),"data-testid":"after-repair"}),o.jsx("span",{children:"Квартира после ремонта"})]}),!w&&o.jsx("p",{className:"field-hint client-kind-warn","data-testid":"client-kind-warn",children:"Выберите вариант — без этого нельзя перейти дальше."})]}),r===2&&o.jsx("div",{className:"footer",children:o.jsxs("div",{className:"footer-inner",children:[o.jsxs("div",{className:"summary",children:[o.jsx("b",{children:Qt}),o.jsx("span",{className:"dot",children:"·"}),o.jsxs("b",{children:["всего ≈ ",Jn(ot.total)]})]}),o.jsxs("div",{className:"footer-actions",children:[o.jsxs("button",{className:"btn btn-ghost",onClick:()=>s(1),children:[o.jsx(Kl,{size:16})," Назад"]}),o.jsxs("button",{className:"btn btn-primary",onClick:()=>s(3),"data-testid":"to-estimate",children:["К смете ",o.jsx(Zl,{size:18})]})]})]})}),r===3&&o.jsx("div",{className:"footer",children:o.jsxs("div",{className:"footer-inner",children:[o.jsxs("div",{className:"summary",children:[o.jsxs("b",{children:[q,qe.toLocaleString("ru-RU")]}),o.jsx("span",{className:"dot",children:"·"}),o.jsxs("span",{className:"summary-time",children:[o.jsxs("b",{children:["≈ ",Jn(ot.total)]}),o.jsx("small",{children:"время предполагаемое, в реальности может быть иначе"})]})]}),o.jsxs("div",{className:"footer-actions",children:[o.jsxs("button",{className:"btn btn-ghost",onClick:()=>s(2),children:[o.jsx(Kl,{size:16})," Назад"]}),o.jsxs("button",{className:"btn btn-primary",onClick:()=>s(4),"data-testid":"to-order",children:["Оформить заказ ",o.jsx(Zl,{size:18})]})]})]})}),Ce&&o.jsxs("div",{className:"toast",children:[o.jsx(dr,{size:16})," ",Ce]}),le&&v&&o.jsx(YE,{id:v.id,price:((Dm=v.offer)==null?void 0:Dm.price)??v.price,currency:v.currency,minutes:((Im=v.offer)==null?void 0:Im.minutes)??v.minutes,brand:v.brand,contact:v.contact,payments:v.payments,payWhen:v.payWhen??"any",payPhone:v.payPhone,payBank:v.payBank,address:v.address,date:((Um=v.offer)==null?void 0:Um.date)??v.date,slot:((km=v.offer)==null?void 0:km.slot)??v.slot,onClose:()=>se(!1),onChosen:E=>{hr(v.id,{status:"confirmed",method:E}),B({...v,status:"confirmed",method:E})},onProofSent:(E,H,te)=>{const pe={image:H,note:te,sentAt:Date.now()};hr(v.id,{status:"awaiting-proof",method:E,proof:pe}),B({...v,status:"awaiting-proof",method:E,proof:pe})}}),de&&o.jsx("div",{className:"modal-backdrop",onClick:()=>he(!1),children:o.jsxs("div",{className:"modal-card",onClick:E=>E.stopPropagation(),"data-testid":"confirm-modal",children:[o.jsx("h3",{children:"Проверьте заявку"}),o.jsx("p",{className:"hint",children:"Всё верно? Продавец увидит эти данные."}),ie.length>0&&o.jsx("div",{className:"modal-errors","data-testid":"confirm-errors",children:ie.map(E=>o.jsxs("div",{children:[o.jsx(Ga,{size:13})," ",E]},E))}),o.jsxs("div",{className:"modal-rows",children:[o.jsxs("div",{children:[o.jsx("span",{children:"Дата и время"}),o.jsxs("b",{children:[Qd(Gt),", ",Bt]})]}),o.jsxs("div",{children:[o.jsx("span",{children:"Адрес"}),o.jsx("b",{className:"wrap",children:Et||"—"})]}),o.jsxs("div",{children:[o.jsx("span",{children:"Имя"}),o.jsx("b",{children:Jt||"—"})]}),o.jsxs("div",{children:[o.jsx("span",{children:"Телефон"}),o.jsx("b",{children:$t||"—"})]}),dt.trim()&&o.jsxs("div",{children:[o.jsx("span",{children:"Комментарий"}),o.jsx("b",{className:"wrap pre",children:dt.trim()})]}),St.trim()&&o.jsxs("div",{children:[o.jsx("span",{children:"Пожелания"}),o.jsx("b",{className:"wrap pre",children:St.trim()})]}),o.jsxs("div",{children:[o.jsx("span",{children:"Примерное время"}),o.jsxs("b",{children:["≈ ",Jn(ot.total)]})]}),o.jsxs("div",{children:[o.jsx("span",{children:G&&Te>0?`Абонемент ×${ji}`:fs?"Фикс за уборку":"Цена"}),o.jsxs("b",{children:[q,qe.toLocaleString("ru-RU")]})]})]}),o.jsxs("div",{className:"modal-actions",children:[o.jsxs("button",{className:"btn btn-ghost",onClick:()=>he(!1),"data-testid":"confirm-back",children:[o.jsx(Kl,{size:16})," Исправить"]}),ie.length===0?o.jsxs("button",{className:"btn btn-primary",onClick:J1,"data-testid":"confirm-send",children:[o.jsx(Kt,{size:16})," Всё верно, отправить"]}):o.jsx("button",{className:"btn btn-primary",disabled:!0,"data-testid":"confirm-send-disabled",children:"Заполните все поля"})]})]})}),ye&&v&&o.jsx("div",{className:"modal-backdrop",onClick:()=>D(!1),children:o.jsxs("div",{className:"modal-card",onClick:E=>E.stopPropagation(),"data-testid":"cash-proof-modal",children:[o.jsxs("h3",{children:[o.jsx(Rs,{size:18})," Подтверждение перевода"]}),o.jsx("p",{className:"hint",children:"Переведите сумму на номер и приложите скриншот — продавец проверит."}),o.jsx("div",{className:"planet","data-testid":"cash-proof-info",children:o.jsxs("div",{className:"modal-rows",children:[o.jsxs("div",{children:[o.jsx("span",{children:"Номер получателя"}),o.jsx("b",{children:v.payPhone||v.contact})]}),o.jsxs("div",{children:[o.jsx("span",{children:"Банк"}),o.jsx("b",{children:v.payBank||"любой банк"})]}),o.jsxs("div",{children:[o.jsx("span",{children:"Сумма"}),o.jsxs("b",{children:[v.currency,r3(v).toLocaleString("ru-RU")]})]})]})}),o.jsxs("label",{className:"ff",children:[o.jsx("span",{children:"Скриншот перевода"}),o.jsx("input",{type:"file",accept:"image/*",onChange:E=>{var H;return ey((H=E.target.files)==null?void 0:H[0])},"data-testid":"cash-proof-file"})]}),xe&&o.jsx("img",{src:xe,alt:"Предпросмотр скриншота",className:"proof-image"}),o.jsxs("label",{className:"ff",children:[o.jsx("span",{children:"Комментарий (необязательно)"}),o.jsx("input",{value:ae,onChange:E=>ne(E.target.value),placeholder:"Например: перевёл 600 ₽ в 14:05","data-testid":"cash-proof-note"})]}),o.jsxs("div",{className:"modal-actions",children:[o.jsx("button",{className:"btn btn-ghost",onClick:()=>D(!1),children:"Отмена"}),o.jsxs("button",{className:"btn btn-primary",disabled:!xe,onClick:()=>Q1(v.method??"cash"),"data-testid":"cash-proof-send",children:[o.jsx(mu,{size:16})," Отправить продавцу"]})]})]})})]})}function r3(t){var e;return((e=t.offer)==null?void 0:e.price)??t.price}const fx={sbp:al,cash:Rs},ef={offers:"Ждём выбора покупателя",paid:"Оплачен · подтверждён",declined:"Отклонён"};function Sc(t){if(!t)return"";const e=new Date(t+"T00:00:00");return Number.isNaN(e.getTime())?t:e.toLocaleDateString("ru-RU",{day:"numeric",month:"long"})}const s3=["₽","₹","$","€","₸","₽ (BYN)"];function tf(t){const e=Math.round(t);if(e<60)return`${e} мин`;const n=Math.floor(e/60),i=e%60;return i?`${n} ч ${i} мин`:`${n} ч`}function nf({o:t,effMinutes:e,effPrice:n}){const[i,r]=oe.useState(!1);return o.jsxs("div",{className:"order-details-box","data-testid":`details-${t.id}`,children:[o.jsxs("button",{className:"order-details-toggle",onClick:()=>r(s=>!s),"aria-expanded":i,"data-testid":`details-toggle-${t.id}`,children:[o.jsx(XM,{size:14}),i?"Свернуть состав заказа":`Показать состав заказа (${t.summary.length})`]}),i&&o.jsxs("div",{className:"order-details-list",children:[t.summary.map(s=>{var a;return o.jsxs("div",{className:"order-details-group",children:[o.jsxs("div",{className:"order-details-row",children:[o.jsx("span",{children:o.jsx("b",{className:"grp",children:s.label})}),o.jsx("b",{children:tf(s.min)})]}),(a=s.lines)==null?void 0:a.map(l=>o.jsxs("div",{className:"order-details-row sub",children:[o.jsx("span",{children:l.label}),o.jsx("b",{children:tf(l.min)})]},s.label+l.label))]},s.label)}),o.jsxs("div",{className:"order-details-row total",children:[o.jsx("span",{children:"Итого работа"}),o.jsxs("b",{children:["≈ ",tf(e)]})]}),t.address&&o.jsxs("div",{className:"order-details-row",children:[o.jsx(Gu,{size:12})," ",o.jsx("span",{className:"wrap",children:t.address})]}),(t.clientName||t.clientPhone)&&o.jsxs("div",{className:"order-details-row",children:[o.jsx(D_,{size:12})," ",o.jsxs("span",{children:[t.clientName||"—"," · ",t.clientPhone||"—"]})]}),t.comment&&o.jsxs("div",{className:"order-details-row pre",children:[o.jsx(L_,{size:12})," ",o.jsx("span",{className:"wrap pre",children:t.comment})]}),t.deal==="fixed"&&o.jsxs("div",{className:"order-details-row deal",children:[o.jsx(k_,{size:12}),o.jsx("span",{children:"Сдельная сделка: фикс за уборку, время не оплачивается"})]}),o.jsxs("div",{className:"order-details-row total",children:[o.jsx("span",{children:t.deal==="fixed"?"Фикс за уборку":"К оплате"}),o.jsxs("b",{children:[t.currency,n.toLocaleString("ru-RU")]})]})]})]})}function a3({onExit:t}){var P,U,j,Q,I,K,q,W,V,F,X,Z,ue;const[e,n]=oe.useState(Tn),[i,r]=oe.useState(!1),[s,a]=oe.useState(()=>cx());oe.useEffect(()=>{const C=()=>a(cx());return C(),Y1(C)},[]),oe.useEffect(()=>{const C=window.setInterval(()=>{document.visibilityState==="visible"&&q1()},5e3);return()=>window.clearInterval(C)},[]);const l=s.filter(C=>C.status==="requested"),c=s.filter(C=>C.status==="offers"),u=s.filter(C=>C.status==="confirmed"||C.status==="awaiting-proof"),h=s.filter(C=>C.status==="paid"),p=s.filter(C=>C.status==="declined"||C.status==="cancelled"),[f,g]=oe.useState(null),[y,T]=oe.useState({minutes:0,price:0,date:"",slot:"",note:""});function _(C){var O,ee,ce,Ce;g(C.id),T({minutes:C.minutes,price:((O=C.offer)==null?void 0:O.price)??(C.deal==="fixed"?C.fixedPrice??C.price:C.price),date:((ee=C.offer)==null?void 0:ee.date)??C.date,slot:((ce=C.offer)==null?void 0:ce.slot)??C.slot,note:((Ce=C.offer)==null?void 0:Ce.note)??""})}function d(){if(!f)return;const C=s.find(ee=>ee.id===f),O=(C==null?void 0:C.deal)==="fixed";hr(f,{status:"offers",offer:{minutes:O&&C?C.minutes:Math.max(1,Math.round(y.minutes)),price:Math.max(0,Math.round(y.price)),date:y.date,slot:y.slot,note:y.note.trim()||void 0}}),g(null)}function m(C){hr(C,{status:"declined"}),g(null)}const[S,M]=oe.useState(null);oe.useEffect(()=>{let C=!0;return M(null),XE(e).then(O=>{C&&M(O)}),()=>{C=!1}},[JSON.stringify(e)]);const R=(S==null?void 0:S.url)??"",A=e.brand.trim().length>0&&e.rate>0&&e.payments.length>0;function x(C){n(O=>({...O,...C}))}function w(C){n(O=>({...O,payments:O.payments.includes(C)?O.payments.filter(ee=>ee!==C):[...O.payments,C]}))}async function L(){try{await navigator.clipboard.writeText(R)}catch{const C=document.createElement("textarea");C.value=R,document.body.appendChild(C),C.select(),document.execCommand("copy"),document.body.removeChild(C)}r(!0),setTimeout(()=>r(!1),2e3)}return o.jsxs("div",{className:"app seller-app",children:[o.jsxs("header",{className:"topbar",children:[o.jsxs("div",{className:"brand",children:[o.jsx("span",{className:"brand-mark",children:o.jsx(Va,{size:18})}),o.jsxs("div",{children:[o.jsx("b",{children:"CleanFlow"}),o.jsx("small",{children:"кабинет продавца"})]})]}),o.jsxs("button",{className:"btn btn-ghost btn-sm",onClick:t,"data-testid":"seller-exit",children:[o.jsx(WM,{size:16})," Витрина"]})]}),o.jsx("main",{className:"main",children:o.jsxs("section",{className:"screen seller-grid",children:[o.jsxs("div",{className:"seller-form",children:[o.jsxs("div",{className:"hero",children:[o.jsx("h1",{children:"Ваши расценки"}),o.jsx("p",{children:"Заполните один раз — и отправляйте покупателям ссылку с вашей ценой."})]}),o.jsxs("div",{className:"card orders-card","data-testid":"seller-orders",children:[o.jsxs("div",{className:"card-head",children:[o.jsxs("h3",{children:[o.jsx(Y0,{size:15})," Заказы"]}),o.jsx("span",{className:"hint",children:l.length>0?`${l.length} ждёт решения`:u.length>0?`${u.length} ждёт оплаты`:"пока пусто"})]}),s.length===0&&o.jsxs("div",{className:"orders-empty",children:[o.jsx(Y0,{size:20}),o.jsx("b",{children:"Заказов пока нет"}),o.jsx("span",{children:"Когда покупатель отправит заявку, она появится здесь."})]}),l.length>0&&o.jsx("div",{className:"orders-list",children:l.map(C=>o.jsxs("div",{className:"order","data-testid":`order-${C.id}`,children:[o.jsxs("div",{className:"order-top",children:[o.jsx("b",{children:C.clientName||"Покупатель"}),o.jsx("span",{className:"order-id",children:C.id})]}),o.jsxs("ul",{className:"order-meta",children:[C.address&&o.jsxs("li",{children:[o.jsx(Gu,{size:13})," ",C.address]}),C.date&&o.jsxs("li",{children:[o.jsx(Gp,{size:13})," ",Sc(C.date)]}),C.slot&&o.jsxs("li",{children:[o.jsx(gr,{size:13})," ",C.slot]}),C.clientPhone&&o.jsxs("li",{children:[o.jsx(D_,{size:13})," ",C.clientPhone]})]}),C.comment&&o.jsx("p",{className:"order-note",children:C.comment}),o.jsx(nf,{o:C,effMinutes:C.minutes,effPrice:C.price}),o.jsxs("div",{className:"order-sum",children:[o.jsxs("span",{children:[C.minutes," мин · ",C.summary.length," раздел.",C.objType?o.jsx("em",{className:"order-objtype",title:"Тип объекта покупателя",children:C.objType}):null,C.subPct&&C.subCount?o.jsxs("em",{className:"order-sub",title:`Абонемент: предоплата за ${C.subCount} уборки, скидка ${C.subPct}%`,children:[o.jsx(pu,{size:12})," ×",C.subCount," −",C.subPct,"%"]}):null,C.promoPct?o.jsxs("em",{className:"order-promo",title:`Новогодняя скидка −${C.promoPct}% (до скидки ${C.currency}${(C.priceFull??C.price).toLocaleString("ru-RU")})`,children:[o.jsx(A_,{size:12})," −",C.promoPct,"%"]}):null]}),o.jsxs("b",{children:[C.currency,C.price.toLocaleString("ru-RU")]})]}),o.jsxs("div",{className:"order-actions",children:[o.jsxs("button",{className:"btn btn-primary btn-sm",onClick:()=>_(C),"data-testid":`order-edit-${C.id}`,children:[o.jsx(K0,{size:14})," Изменить и предложить"]}),o.jsxs("button",{className:"btn btn-ghost btn-sm",onClick:()=>m(C.id),"data-testid":`order-decline-${C.id}`,children:[o.jsx(bi,{size:14})," Отказ"]})]})]},C.id))}),c.length>0&&o.jsxs(o.Fragment,{children:[o.jsx("span",{className:"label ff-label",children:"Предложено"}),o.jsx("div",{className:"orders-list",children:c.map(C=>{var O,ee,ce,Ce,Me;return o.jsxs("div",{className:"order compact","data-testid":`offered-${C.id}`,children:[o.jsxs("div",{className:"order-top",children:[o.jsxs("b",{children:[C.id," · ",Sc(C.date)," ",C.slot]}),o.jsx("span",{className:"order-status offers",children:ef.offers})]}),o.jsx("span",{className:"order-addr",children:C.address}),o.jsx(nf,{o:C,effMinutes:((O=C.offer)==null?void 0:O.minutes)??C.minutes,effPrice:((ee=C.offer)==null?void 0:ee.price)??C.price}),o.jsxs("div",{className:"order-sum",children:[o.jsx("span",{children:C.deal==="fixed"?o.jsxs(o.Fragment,{children:["фикс ",C.currency,((ce=C.offer)==null?void 0:ce.price)??C.price]}):o.jsxs(o.Fragment,{children:[(Ce=C.offer)==null?void 0:Ce.minutes," мин · ",C.currency,((Me=C.offer)==null?void 0:Me.price)??C.price]})}),o.jsx("span",{className:"order-phone",children:C.clientPhone})]}),o.jsxs("div",{className:"order-actions",children:[o.jsxs("button",{className:"btn btn-ghost btn-sm",onClick:()=>_(C),"data-testid":`order-edit-offered-${C.id}`,children:[o.jsx(K0,{size:14})," Редактировать"]}),o.jsxs("button",{className:"btn btn-ghost btn-sm",onClick:()=>m(C.id),children:[o.jsx(bi,{size:14})," Отказ"]})]})]},C.id)})})]}),u.length>0&&o.jsxs(o.Fragment,{children:[o.jsxs("span",{className:"label ff-label",style:{color:"#a16207"},children:[o.jsx(hE,{size:13})," Требуется ваше действие"]}),o.jsx("div",{className:"orders-list",children:u.map(C=>{var ce,Ce,Me,ze,at,Fe,Qe;const O=C.status==="confirmed",ee=((ce=C.proof)==null?void 0:ce.sentAt)!=null;return o.jsxs("div",{className:"order compact awaiting","data-testid":`awaiting-${C.id}`,children:[o.jsxs("div",{className:"order-top",children:[o.jsxs("b",{children:[C.id," · ",Sc(C.date)," ",C.slot]}),o.jsx("span",{className:`order-status ${C.status}`,children:C.status==="confirmed"?"Ждём перевод":"Проверка перевода"})]}),o.jsx("span",{className:"order-addr",children:C.address}),o.jsx(nf,{o:C,effMinutes:((Ce=C.offer)==null?void 0:Ce.minutes)??C.minutes,effPrice:((Me=C.offer)==null?void 0:Me.price)??C.price}),o.jsxs("div",{className:"order-sum",children:[o.jsxs("span",{children:[C.currency,C.price.toLocaleString("ru-RU")]}),o.jsx("span",{className:"order-phone",children:C.clientPhone})]}),C.method&&o.jsxs("div",{className:"awaiting-method",children:["Оплата: ",((ze=Ta.find(it=>it.id===C.method))==null?void 0:ze.name)??C.method,C.method==="cash"?" (при встрече)":""]}),O&&!ee&&o.jsxs("div",{className:"awaiting-notice","data-testid":"awaiting-transfer-info",children:[o.jsx(Ga,{size:14}),o.jsx("span",{children:C.method==="cash"?"Покупатель выбрал наличные при встрече. После уборки ждём перевод на "+(C.payPhone||"—")+" — пришлите нам скриншот.":"Переводите на "+(C.payPhone||"—")+" (банк "+(C.payBank||"—")+"). Ждём скриншот от покупателя."})]}),ee&&((at=C.proof)==null?void 0:at.sentAt)!=null&&!((Fe=C.proof)!=null&&Fe.verdict)&&o.jsxs("div",{className:"awaiting-proof","data-testid":"awaiting-proof",children:[C.proof.image&&o.jsx("img",{src:C.proof.image,alt:"Скриншот перевода",className:"proof-image","data-testid":"proof-image"}),C.proof.note&&o.jsx("p",{className:"proof-note",children:C.proof.note}),o.jsxs("div",{className:"proof-actions",children:[o.jsxs("button",{className:"btn btn-primary btn-sm",onClick:()=>void hr(C.id,{status:"paid",proof:{...C.proof,sentAt:C.proof.sentAt,verdict:"ok",verdictNote:void 0}}),"data-testid":`proof-ok-${C.id}`,children:[o.jsx(Kt,{size:14})," Подтвердить"]}),o.jsxs("button",{className:"btn btn-ghost btn-sm",onClick:()=>{const it=prompt("Почему не прошло? Напишите причину:");hr(C.id,{proof:{...C.proof,sentAt:C.proof.sentAt,verdict:"retry",verdictNote:it||void 0}})},"data-testid":`proof-retry-${C.id}`,children:[o.jsx(bi,{size:14})," Запросить снова"]})]})]}),ee&&((Qe=C.proof)==null?void 0:Qe.verdict)==="retry"&&o.jsxs("div",{className:"awaiting-retry","data-testid":"awaiting-retry",children:[o.jsx(Ga,{size:14}),o.jsxs("span",{children:[o.jsx("b",{children:"Перевод не прошёл:"})," ",C.proof.verdictNote||"Не указано",o.jsx("br",{}),o.jsx("small",{children:"Ожидается новый скриншот от покупателя."})]})]})]},C.id)})})]}),h.length>0&&o.jsxs(o.Fragment,{children:[o.jsx("span",{className:"label ff-label",children:"Оплачено"}),o.jsx("div",{className:"orders-list",children:h.map(C=>{var O,ee;return o.jsxs("div",{className:"order compact","data-testid":`paid-${C.id}`,children:[o.jsxs("div",{className:"order-top",children:[o.jsxs("b",{children:[C.id," · ",Sc(C.date)," ",C.slot]}),o.jsxs("span",{className:"order-status paid",children:[o.jsx(BM,{size:12})," ",ef.paid]})]}),o.jsx("span",{className:"order-addr",children:C.address}),o.jsxs("div",{className:"order-sum",children:[o.jsx("span",{children:C.method?((O=Ta.find(ce=>ce.id===C.method))==null?void 0:O.name)??"—":"—"}),o.jsxs("b",{children:[C.currency,C.price.toLocaleString("ru-RU")]})]}),((ee=C.proof)==null?void 0:ee.verdict)==="ok"&&o.jsxs("div",{className:"proof-ok-badge","data-testid":"proof-ok-badge",children:[o.jsx(Kt,{size:12})," Пруф подтверждён"]})]},C.id)})})]}),p.length>0&&o.jsxs(o.Fragment,{children:[o.jsx("span",{className:"label ff-label",children:"Отклонено"}),o.jsx("div",{className:"orders-list muted",children:p.map(C=>o.jsx("div",{className:"order compact",children:o.jsxs("div",{className:"order-top",children:[o.jsx("b",{children:C.id}),o.jsx("span",{className:"order-status declined",children:ef.declined})]})},C.id))})]}),f&&(()=>{const C=s.find(ee=>ee.id===f),O=(C==null?void 0:C.deal)==="fixed";return o.jsxs("div",{className:"order-editor","data-testid":"order-editor",children:[o.jsx("h4",{children:"Предложить покупателю"}),O&&o.jsx("p",{className:"field-hint",children:"Сдельная сделка: время не оплачивается — предложите свою цену за уборку."}),o.jsxs("div",{className:"ff-row",children:[!O&&o.jsxs("label",{className:"ff",children:[o.jsx("span",{children:"Время, мин"}),o.jsx("input",{type:"number",min:10,value:y.minutes,onChange:ee=>T(ce=>({...ce,minutes:Number(ee.target.value)||0})),"data-testid":"editor-minutes"})]}),o.jsxs("label",{className:"ff",children:[o.jsx("span",{children:O?`Цена за уборку, ${e.currency}`:`Цена, ${e.currency}`}),o.jsx("input",{type:"number",min:0,step:50,value:y.price,onChange:ee=>T(ce=>({...ce,price:Number(ee.target.value)||0})),"data-testid":"editor-price"})]})]}),o.jsxs("div",{className:"ff-row",children:[o.jsxs("label",{className:"ff",children:[o.jsx("span",{children:"Дата"}),o.jsx("input",{type:"date",value:y.date,onChange:ee=>T(ce=>({...ce,date:ee.target.value})),"data-testid":"editor-date"})]}),o.jsxs("label",{className:"ff",children:[o.jsx("span",{children:"Слот"}),o.jsx("select",{value:y.slot,onChange:ee=>T(ce=>({...ce,slot:ee.target.value})),"data-testid":"editor-slot",children:["09:00–12:00","12:00–15:00","15:00–18:00","18:00–21:00"].map(ee=>o.jsx("option",{children:ee},ee))})]})]}),o.jsxs("label",{className:"ff",children:[o.jsx("span",{children:"Примечание"}),o.jsx("input",{value:y.note,onChange:ee=>T(ce=>({...ce,note:ee.target.value})),placeholder:"Комментарий к предложению","data-testid":"editor-note"})]}),o.jsxs("div",{className:"order-actions",children:[o.jsxs("button",{className:"btn btn-primary",onClick:d,"data-testid":"editor-save",children:[o.jsx(Kt,{size:16})," Отправить предложение"]}),o.jsx("button",{className:"btn btn-ghost",onClick:()=>g(null),"data-testid":"editor-cancel",children:"Отмена"})]})]})})()]}),o.jsxs("div",{className:"card",children:[o.jsx("div",{className:"card-head",children:o.jsx("h3",{children:"О компании"})}),o.jsxs("label",{className:"ff",children:[o.jsx("span",{children:"Название"}),o.jsx("input",{value:e.brand,maxLength:60,onChange:C=>x({brand:C.target.value}),placeholder:"Например, Клининг «Сияние»","data-testid":"seller-brand"})]}),o.jsxs("label",{className:"ff",children:[o.jsx("span",{children:"Контакт для связи"}),o.jsx("input",{value:e.contact,onChange:C=>x({contact:C.target.value}),placeholder:"Телефон, Telegram или WhatsApp","data-testid":"seller-contact"})]}),o.jsxs("label",{className:"ff",children:[o.jsx("span",{children:"Условие оплаты"}),o.jsx("input",{value:e.note??"",maxLength:280,onChange:C=>x({note:C.target.value}),placeholder:"Например, предоплата 50%"}),o.jsxs("span",{className:"char-count",children:[(e.note??"").length,"/280"]})]}),o.jsx("span",{className:"label ff-label",children:"Куда переводить деньги"}),o.jsxs("div",{className:"ff-row",children:[o.jsxs("label",{className:"ff",children:[o.jsx("span",{children:"Телефон для перевода"}),o.jsx("input",{value:e.payPhone??"",onChange:C=>x({payPhone:C.target.value}),placeholder:"+7 900 000-00-00","data-testid":"seller-pay-phone"})]}),o.jsxs("label",{className:"ff",children:[o.jsx("span",{children:"Банк получателя"}),o.jsx("input",{value:e.payBank??"",onChange:C=>x({payBank:C.target.value}),placeholder:"Сбербанк, Т-Банк, Альфа…","data-testid":"seller-pay-bank"})]})]}),o.jsx("p",{className:"field-hint",children:"Покупатель увидит номер и банк на экране оплаты и пришлёт скриншот перевода — вы проверите его в заказе."})]}),o.jsxs("div",{className:"card",children:[o.jsxs("div",{className:"card-head",children:[o.jsxs("h3",{children:[o.jsx(gr,{size:15})," Тариф"]}),o.jsx("span",{className:"hint",children:"по нему покупатель увидит цену"})]}),o.jsxs("div",{className:"ff-row",children:[o.jsxs("label",{className:"ff",children:[o.jsx("span",{children:"Ставка за час"}),o.jsx("input",{type:"number",min:0,step:50,value:e.rate,onChange:C=>x({rate:Math.max(0,Number(C.target.value)||0)}),"data-testid":"seller-rate"})]}),o.jsxs("label",{className:"ff",children:[o.jsx("span",{children:"Валюта"}),o.jsx("select",{value:e.currency,onChange:C=>x({currency:C.target.value}),"data-testid":"seller-currency",children:s3.map(C=>o.jsx("option",{children:C},C))})]})]}),o.jsxs("div",{className:"ff-row",children:[o.jsxs("label",{className:"ff",children:[o.jsx("span",{children:"Ставка: дом/коттедж"}),o.jsx("input",{type:"number",min:0,step:50,value:e.houseRate??0,onChange:C=>x({houseRate:Math.max(0,Number(C.target.value)||0)}),"data-testid":"seller-house-rate"})]}),o.jsxs("label",{className:"ff",children:[o.jsx("span",{children:"Ставка: комм. здание"}),o.jsx("input",{type:"number",min:0,step:50,value:e.commRate??0,onChange:C=>x({commRate:Math.max(0,Number(C.target.value)||0)}),"data-testid":"seller-comm-rate"})]})]}),o.jsx("p",{className:"field-hint",children:"0 — считать по базовой ставке. Отдельные ставки действуют для домов и коммерческих объектов."}),o.jsx("span",{className:"label ff-label",children:"Цена за м² уборки"}),o.jsxs("div",{className:"dirt-grid",children:[o.jsxs("label",{className:"ff dirt-cell",children:[o.jsxs("span",{children:["Физлица, ",e.currency," / м²"]}),o.jsx("input",{type:"number",min:0,step:10,value:((P=e.sqm)==null?void 0:P.person)??0,onChange:C=>{var O,ee;return x({sqm:{person:Math.max(0,Number(C.target.value)||0),legal:((O=e.sqm)==null?void 0:O.legal)??0,renovation:((ee=e.sqm)==null?void 0:ee.renovation)??0}})},"data-testid":"seller-sqm-person"})]}),o.jsxs("label",{className:"ff dirt-cell",children:[o.jsxs("span",{children:["Юрлица, ",e.currency," / м²"]}),o.jsx("input",{type:"number",min:0,step:10,value:((U=e.sqm)==null?void 0:U.legal)??0,onChange:C=>{var O,ee;return x({sqm:{person:((O=e.sqm)==null?void 0:O.person)??0,legal:Math.max(0,Number(C.target.value)||0),renovation:((ee=e.sqm)==null?void 0:ee.renovation)??0}})},"data-testid":"seller-sqm-legal"})]}),o.jsxs("label",{className:"ff dirt-cell",children:[o.jsxs("span",{children:["После ремонта, ",e.currency," / м²"]}),o.jsx("input",{type:"number",min:0,step:10,value:((j=e.sqm)==null?void 0:j.renovation)??0,onChange:C=>{var O,ee;return x({sqm:{person:((O=e.sqm)==null?void 0:O.person)??0,legal:((ee=e.sqm)==null?void 0:ee.legal)??0,renovation:Math.max(0,Number(C.target.value)||0)}})},"data-testid":"seller-sqm-renovation"})]})]}),o.jsx("p",{className:"field-hint",children:"Покупатель выбирает, кто заказывает — физлицо или юрлицо, — и отмечает «квартира после ремонта». Цена уборки считается как площадь × цена за м². 0 — считать по времени."}),o.jsx("span",{className:"label ff-label",children:"Тарифы для коммерческих помещений"}),o.jsx("div",{className:"dirt-grid",children:(e.commTiers??Tn.commTiers??[]).map((C,O)=>o.jsxs("label",{className:"ff dirt-cell",children:[o.jsxs("span",{children:["до ",C.max," м², ",e.currency]}),o.jsx("input",{type:"number",min:0,step:500,value:C.price,onChange:ee=>{const ce=[...e.commTiers??Tn.commTiers??[]];ce[O]={...ce[O],price:Math.max(0,Number(ee.target.value)||0)},x({commTiers:ce})},"data-testid":`seller-comm-tier-${O}`})]},O))}),o.jsx("p",{className:"field-hint",children:"Коммерческим объектам цена берётся по площади: до 40 м² — одна, до 60 — другая и т. д. Если площадь больше всех тарифов — расчёт по ставке за час."}),o.jsx("span",{className:"label ff-label",children:"Цены химчистки (фикс за единицу)"}),o.jsx("div",{className:"dirt-grid dry-grid",children:nh.map(C=>{var O;return o.jsxs("label",{className:"ff dirt-cell",children:[o.jsxs("span",{children:[C.name,", ",e.currency," / ",C.unit]}),o.jsx("input",{type:"number",min:0,step:50,value:((O=e.dryPrices)==null?void 0:O[C.id])??C.price,onChange:ee=>x({dryPrices:{...e.dryPrices??Object.fromEntries(nh.map(ce=>[ce.id,ce.price])),[C.id]:Math.max(0,Number(ee.target.value)||0)}}),"data-testid":`seller-dry-${C.id}`})]},C.id)})}),o.jsx("p",{className:"field-hint",children:"Химчистка — отдельная вкладка у покупателя: считается по этим ценам и добавляется к уборке сверху."}),o.jsx("span",{className:"label ff-label",children:"Коэффициент по загрязнению"}),o.jsx("div",{className:"dirt-grid",children:["light","medium","heavy"].map(C=>o.jsxs("label",{className:"ff dirt-cell",children:[o.jsx("span",{children:{light:"Лёгкое",medium:"Среднее",heavy:"Сильное"}[C]}),o.jsx("input",{type:"number",min:.5,max:3,step:.05,value:e.dirt[C],onChange:O=>x({dirt:{...e.dirt,[C]:Math.min(3,Math.max(.5,Number(O.target.value)||1))}}),"data-testid":`seller-dirt-${C}`})]},C))}),o.jsx("p",{className:"field-hint",children:"1.25 значит «средняя уборка дороже лёгкой на 25%»."}),o.jsx("span",{className:"label ff-label",children:"Сдельная работа (фикс за уборку)"}),o.jsx("div",{className:"segmented deal-seg",children:B_.map(C=>o.jsxs("button",{type:"button",className:(e.dealMode??"both")===C.id?"on":"",onClick:()=>x({dealMode:C.id}),"data-testid":`seller-deal-${C.id}`,children:[o.jsx("b",{children:C.name}),o.jsx("small",{children:C.note})]},C.id))}),(e.dealMode??"both")!=="time"&&o.jsxs("div",{className:"ff-row",children:[o.jsxs("label",{className:"ff",children:[o.jsxs("span",{children:["Фикс, регулярная уборка (",e.currency,")"]}),o.jsx("input",{type:"number",min:0,step:100,value:e.fixedRegular??0,onChange:C=>x({fixedRegular:Math.max(0,Number(C.target.value)||0)}),"data-testid":"seller-fixed-regular"})]}),o.jsxs("label",{className:"ff",children:[o.jsxs("span",{children:["Фикс, генеральная (",e.currency,")"]}),o.jsx("input",{type:"number",min:0,step:100,value:e.fixedGeneral??0,onChange:C=>x({fixedGeneral:Math.max(0,Number(C.target.value)||0)}),"data-testid":"seller-fixed-general"})]})]}),o.jsx("p",{className:"field-hint",children:"Сдельная сделка: покупатель платит фикс за уборку, а не за часы. При «Оба варианта» покупатель сам выбирает — по времени или фикс."})]}),o.jsxs("div",{className:"card","data-testid":"seller-promo",children:[o.jsxs("div",{className:"card-head",children:[o.jsxs("h3",{children:[o.jsx(I_,{size:16})," Новогодняя акция"]}),o.jsx("span",{className:"hint",children:"скидка для покупателя на сайте"})]}),o.jsxs("label",{className:"ff ff-check",children:[o.jsx("input",{type:"checkbox",checked:!!((Q=e.promo)!=null&&Q.on),onChange:C=>{var O,ee,ce;return x({promo:{on:C.target.checked,percent:((O=e.promo)==null?void 0:O.percent)||15,until:((ee=e.promo)==null?void 0:ee.until)||"",label:((ce=e.promo)==null?void 0:ce.label)||"Новогодняя акция"}})},"data-testid":"seller-promo-on"}),o.jsx("span",{children:"Показывать баннер и скидку покупателю"})]}),((I=e.promo)==null?void 0:I.on)&&o.jsxs("div",{className:"ff-row",children:[o.jsxs("label",{className:"ff",children:[o.jsx("span",{children:"Скидка, %"}),o.jsx("input",{type:"number",min:1,max:90,step:5,value:((K=e.promo)==null?void 0:K.percent)??15,onChange:C=>x({promo:{...e.promo,percent:Math.min(90,Math.max(1,Number(C.target.value)||15))}}),"data-testid":"seller-promo-percent"})]}),o.jsxs("label",{className:"ff",children:[o.jsx("span",{children:"Действует до"}),o.jsx("input",{type:"date",value:((q=e.promo)==null?void 0:q.until)??"",onChange:C=>x({promo:{...e.promo,until:C.target.value}}),"data-testid":"seller-promo-until"})]})]}),((W=e.promo)==null?void 0:W.on)&&o.jsxs("label",{className:"ff ff-check",children:[o.jsx("input",{type:"checkbox",checked:((V=e.promo)==null?void 0:V.firstOnly)!==!1,onChange:C=>x({promo:{...e.promo,firstOnly:C.target.checked}}),"data-testid":"seller-promo-first"}),o.jsx("span",{children:"Только для новых покупателей"})]}),o.jsx("p",{className:"field-hint",children:(F=e.promo)!=null&&F.on?"Покупатель увидит баннер и строку скидки в смете. Если включено «только для новых» — повторно скидка тому же покупателю не начисляется (считается по его устройству). После даты акция отключается сама.":"Акция выключена — покупатель видит обычную цену."}),o.jsxs("div",{className:"ff-row",style:{marginTop:10},children:[o.jsxs("label",{className:"ff ff-check",children:[o.jsx("input",{type:"checkbox",checked:!!((X=e.sub)!=null&&X.on),onChange:C=>x({sub:{...e.sub??{on:!1,percent:10},on:C.target.checked}}),"data-testid":"seller-sub-on"}),o.jsxs("span",{children:[o.jsx(pu,{size:14})," Абонемент ×4 (предоплата)"]})]}),((Z=e.sub)==null?void 0:Z.on)&&o.jsxs("label",{className:"ff",children:[o.jsx("span",{children:"Скидка абонемента, %"}),o.jsx("input",{type:"number",min:0,max:90,step:1,value:e.sub.percent,onChange:C=>x({sub:{...e.sub,percent:Math.max(0,Math.min(90,Number(C.target.value)||0))}}),"data-testid":"seller-sub-percent"})]})]}),((ue=e.sub)==null?void 0:ue.on)&&o.jsxs("p",{className:"field-hint",children:["Покупатель может оплатить сразу ",ji," одинаковые уборки со скидкой ",e.sub.percent,"%."]})]}),o.jsxs("div",{className:"card","data-testid":"seller-speed",children:[o.jsxs("div",{className:"card-head",children:[o.jsxs("h3",{children:[o.jsx(gr,{size:15})," Время работы"]}),o.jsx("span",{className:"hint",children:"ваши нормативы"})]}),o.jsx("p",{className:"field-hint",children:"Сколько квадратов вы успеваете за час. По этим числам покупатель видит примерное время, а вы уже уточняете его в заказе."}),o.jsxs("div",{className:"ff-row",children:[o.jsxs("label",{className:"ff",children:[o.jsx("span",{children:"Полы, м²/час"}),o.jsx("input",{type:"number",min:5,max:300,step:5,value:(e.speed??Wi).floor,onChange:C=>x({speed:{floor:Math.max(5,Math.min(300,Number(C.target.value)||5)),surface:(e.speed??Wi).surface}}),"data-testid":"seller-speed-floor"})]}),o.jsxs("label",{className:"ff",children:[o.jsx("span",{children:"Поверхности, м²/час"}),o.jsx("input",{type:"number",min:5,max:300,step:5,value:(e.speed??Wi).surface,onChange:C=>x({speed:{floor:(e.speed??Wi).floor,surface:Math.max(5,Math.min(300,Number(C.target.value)||5))}}),"data-testid":"seller-speed-surface"})]})]})]}),o.jsxs("div",{className:"card",children:[o.jsxs("div",{className:"card-head",children:[o.jsx("h3",{children:"Способы оплаты"}),o.jsx("span",{className:"hint",children:"выберет покупатель"})]}),o.jsxs("span",{className:"label ff-label",children:[o.jsx(k_,{size:13})," Когда вам удобнее получить деньги"]}),o.jsx("div",{className:"pay-grid timing-grid",children:z_.map(C=>{const O=(e.payTiming??"any")===C.id;return o.jsxs("button",{className:`pay-check ${O?"on":""}`,onClick:()=>x({payTiming:C.id}),"aria-pressed":O,"data-testid":`seller-timing-${C.id}`,children:[o.jsxs("span",{className:"pay-text",children:[o.jsx("b",{children:C.name}),o.jsx("small",{children:C.note})]}),o.jsx("span",{className:"pay-radio",children:O&&o.jsx(Kt,{size:12,strokeWidth:3})})]},C.id)})}),o.jsx("div",{className:"pay-grid",children:Ta.map(C=>{const O=e.payments.includes(C.id),ee=fx[C.id];return o.jsxs("button",{className:`pay-check ${O?"on":""}`,onClick:()=>w(C.id),"aria-pressed":O,"data-testid":`seller-pay-${C.id}`,children:[o.jsx("span",{className:"pay-ico",children:o.jsx(ee,{size:18,strokeWidth:1.8})}),o.jsxs("span",{className:"pay-text",children:[o.jsx("b",{children:C.name}),o.jsx("small",{children:C.note})]}),o.jsx("span",{className:"pay-radio",children:O&&o.jsx(Kt,{size:12,strokeWidth:3})})]},C.id)})})]})]}),o.jsx("aside",{className:"seller-link",children:o.jsxs("div",{className:"link-card",children:[o.jsxs("div",{className:"link-head",children:[o.jsx(Va,{size:16}),o.jsx("b",{children:"Ссылка для покупателя"})]}),A?S?o.jsxs(o.Fragment,{children:[o.jsxs("p",{className:"link-hint",children:["Отправьте её покупателю — он откроет витрину с вашей ценой"," ",o.jsxs("b",{children:[e.currency,e.rate,"/час"]})," и оплатит удобным способом."]}),S.short?o.jsx("textarea",{className:"link-box",readOnly:!0,value:R,"data-testid":"seller-link",rows:2}):o.jsx("textarea",{className:"link-box link-box-long",readOnly:!0,value:R,"data-testid":"seller-link",rows:4}),o.jsxs("div",{className:"link-actions",children:[o.jsx("button",{className:"btn btn-primary",onClick:L,"data-testid":"seller-copy",children:i?o.jsxs(o.Fragment,{children:[o.jsx(Kt,{size:16})," Скопировано"]}):o.jsxs(o.Fragment,{children:[o.jsx(Zf,{size:16})," Копировать"]})}),o.jsxs("button",{className:"btn btn-ghost",onClick:()=>window.open(R,"_blank","noopener"),"data-testid":"seller-open",children:[o.jsx(KM,{size:16})," Открыть как покупатель"]})]}),o.jsxs("div",{className:"link-summary",children:[o.jsx("b",{children:e.brand}),o.jsx("span",{children:e.contact}),e.note&&o.jsx("span",{className:"link-note",children:e.note}),o.jsx("div",{className:"link-pays",children:e.payments.map(C=>{var ee;const O=fx[C];return o.jsxs("span",{className:"link-pay",children:[o.jsx(O,{size:13})," ",(ee=Ta.find(ce=>ce.id===C))==null?void 0:ee.name]},C)})})]}),o.jsxs("p",{className:"link-demo",children:[o.jsx(dr,{size:12})," ",S.short?"Цена и настройки хранятся на сервере — ссылка короткая и красивая.":"Сервер недоступен, ссылка длинная."]})]}):o.jsxs("div",{className:"link-loading",children:[o.jsx(Zf,{size:16,className:"link-spinner"}),o.jsx("span",{children:"Готовим короткую ссылку…"})]}):o.jsxs("p",{className:"link-warn",children:[o.jsx(dr,{size:14}),"Заполните название, ставку и хотя бы один способ оплаты."]})]})})]})})]})}const o3=".btn, .obj-type-card";let Gc=null,qh=0;function l3(){if(qh=0,!Gc)return;const{el:t,x:e,y:n}=Gc;Gc=null;const i=t.getBoundingClientRect();!i.width||!i.height||(t.style.setProperty("--mx",`${((e-i.left)/i.width*100).toFixed(2)}%`),t.style.setProperty("--my",`${((n-i.top)/i.height*100).toFixed(2)}%`))}function c3(t){var n;if(t.pointerType==="touch")return;const e=(n=t.target)==null?void 0:n.closest(o3);e&&(Gc={el:e,x:t.clientX,y:t.clientY},qh||(qh=requestAnimationFrame(l3)))}function u3(){typeof window>"u"||!window.matchMedia("(hover: hover)").matches||document.addEventListener("pointermove",c3,{passive:!0})}u3();function d3({code:t}){const[e,n]=oe.useState(void 0);return oe.useEffect(()=>{let i=!0;return HE(t).then(r=>{i&&n(r)}),()=>{i=!1}},[t]),e===void 0?o.jsx("div",{className:"boot-note",children:"Загрузка…"}):e===null?o.jsx(ml,{},"fallback"):o.jsx(ml,{sellerConfig:e},t)}function f3({raw:t}){const[e,n]=oe.useState(void 0);return oe.useEffect(()=>{let i=!0;return VE(t).then(r=>{i&&n(r)}),()=>{i=!1}},[t]),e===void 0?o.jsx("div",{className:"boot-note",children:"Загрузка…"}):e===null?o.jsx(ml,{},"fallback"):o.jsx(ml,{sellerConfig:e},t)}function h3(){const[t,e]=oe.useState(()=>window.location.hash);return oe.useEffect(()=>{const n=()=>e(window.location.hash);return window.addEventListener("hashchange",n),()=>window.removeEventListener("hashchange",n)},[]),t.startsWith("#k=")?o.jsx(oe.StrictMode,{children:o.jsx(d3,{code:t.slice(3)},t)}):t==="#seller"?o.jsx(oe.StrictMode,{children:o.jsx(a3,{onExit:()=>{window.location.hash=""}})}):t.startsWith("#s=")?o.jsx(oe.StrictMode,{children:o.jsx(f3,{raw:t.slice(3)},t)}):o.jsx(oe.StrictMode,{children:o.jsx(ml,{})})}T_(document.getElementById("root")).render(o.jsx(h3,{}));
