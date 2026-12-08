(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const a of document.querySelectorAll('link[rel="modulepreload"]'))r(a);new MutationObserver(a=>{for(const u of a)if(u.type==="childList")for(const f of u.addedNodes)f.tagName==="LINK"&&f.rel==="modulepreload"&&r(f)}).observe(document,{childList:!0,subtree:!0});function n(a){const u={};return a.integrity&&(u.integrity=a.integrity),a.referrerPolicy&&(u.referrerPolicy=a.referrerPolicy),a.crossOrigin==="use-credentials"?u.credentials="include":a.crossOrigin==="anonymous"?u.credentials="omit":u.credentials="same-origin",u}function r(a){if(a.ep)return;a.ep=!0;const u=n(a);fetch(a.href,u)}})();function Em(o){return o&&o.__esModule&&Object.prototype.hasOwnProperty.call(o,"default")?o.default:o}var cc={exports:{}},bo={},fc={exports:{}},ht={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var kh;function F_(){if(kh)return ht;kh=1;var o=Symbol.for("react.element"),e=Symbol.for("react.portal"),n=Symbol.for("react.fragment"),r=Symbol.for("react.strict_mode"),a=Symbol.for("react.profiler"),u=Symbol.for("react.provider"),f=Symbol.for("react.context"),d=Symbol.for("react.forward_ref"),p=Symbol.for("react.suspense"),m=Symbol.for("react.memo"),g=Symbol.for("react.lazy"),S=Symbol.iterator;function x(U){return U===null||typeof U!="object"?null:(U=S&&U[S]||U["@@iterator"],typeof U=="function"?U:null)}var y={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},w=Object.assign,M={};function v(U,te,Pe){this.props=U,this.context=te,this.refs=M,this.updater=Pe||y}v.prototype.isReactComponent={},v.prototype.setState=function(U,te){if(typeof U!="object"&&typeof U!="function"&&U!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,U,te,"setState")},v.prototype.forceUpdate=function(U){this.updater.enqueueForceUpdate(this,U,"forceUpdate")};function _(){}_.prototype=v.prototype;function I(U,te,Pe){this.props=U,this.context=te,this.refs=M,this.updater=Pe||y}var P=I.prototype=new _;P.constructor=I,w(P,v.prototype),P.isPureReactComponent=!0;var L=Array.isArray,Q=Object.prototype.hasOwnProperty,O={current:null},F={key:!0,ref:!0,__self:!0,__source:!0};function j(U,te,Pe){var K,ue={},ge=null,pe=null;if(te!=null)for(K in te.ref!==void 0&&(pe=te.ref),te.key!==void 0&&(ge=""+te.key),te)Q.call(te,K)&&!F.hasOwnProperty(K)&&(ue[K]=te[K]);var Le=arguments.length-2;if(Le===1)ue.children=Pe;else if(1<Le){for(var Fe=Array(Le),Ke=0;Ke<Le;Ke++)Fe[Ke]=arguments[Ke+2];ue.children=Fe}if(U&&U.defaultProps)for(K in Le=U.defaultProps,Le)ue[K]===void 0&&(ue[K]=Le[K]);return{$$typeof:o,type:U,key:ge,ref:pe,props:ue,_owner:O.current}}function R(U,te){return{$$typeof:o,type:U.type,key:te,ref:U.ref,props:U.props,_owner:U._owner}}function A(U){return typeof U=="object"&&U!==null&&U.$$typeof===o}function b(U){var te={"=":"=0",":":"=2"};return"$"+U.replace(/[=:]/g,function(Pe){return te[Pe]})}var V=/\/+/g;function W(U,te){return typeof U=="object"&&U!==null&&U.key!=null?b(""+U.key):te.toString(36)}function se(U,te,Pe,K,ue){var ge=typeof U;(ge==="undefined"||ge==="boolean")&&(U=null);var pe=!1;if(U===null)pe=!0;else switch(ge){case"string":case"number":pe=!0;break;case"object":switch(U.$$typeof){case o:case e:pe=!0}}if(pe)return pe=U,ue=ue(pe),U=K===""?"."+W(pe,0):K,L(ue)?(Pe="",U!=null&&(Pe=U.replace(V,"$&/")+"/"),se(ue,te,Pe,"",function(Ke){return Ke})):ue!=null&&(A(ue)&&(ue=R(ue,Pe+(!ue.key||pe&&pe.key===ue.key?"":(""+ue.key).replace(V,"$&/")+"/")+U)),te.push(ue)),1;if(pe=0,K=K===""?".":K+":",L(U))for(var Le=0;Le<U.length;Le++){ge=U[Le];var Fe=K+W(ge,Le);pe+=se(ge,te,Pe,Fe,ue)}else if(Fe=x(U),typeof Fe=="function")for(U=Fe.call(U),Le=0;!(ge=U.next()).done;)ge=ge.value,Fe=K+W(ge,Le++),pe+=se(ge,te,Pe,Fe,ue);else if(ge==="object")throw te=String(U),Error("Objects are not valid as a React child (found: "+(te==="[object Object]"?"object with keys {"+Object.keys(U).join(", ")+"}":te)+"). If you meant to render a collection of children, use an array instead.");return pe}function le(U,te,Pe){if(U==null)return U;var K=[],ue=0;return se(U,K,"","",function(ge){return te.call(Pe,ge,ue++)}),K}function Z(U){if(U._status===-1){var te=U._result;te=te(),te.then(function(Pe){(U._status===0||U._status===-1)&&(U._status=1,U._result=Pe)},function(Pe){(U._status===0||U._status===-1)&&(U._status=2,U._result=Pe)}),U._status===-1&&(U._status=0,U._result=te)}if(U._status===1)return U._result.default;throw U._result}var oe={current:null},B={transition:null},fe={ReactCurrentDispatcher:oe,ReactCurrentBatchConfig:B,ReactCurrentOwner:O};function ae(){throw Error("act(...) is not supported in production builds of React.")}return ht.Children={map:le,forEach:function(U,te,Pe){le(U,function(){te.apply(this,arguments)},Pe)},count:function(U){var te=0;return le(U,function(){te++}),te},toArray:function(U){return le(U,function(te){return te})||[]},only:function(U){if(!A(U))throw Error("React.Children.only expected to receive a single React element child.");return U}},ht.Component=v,ht.Fragment=n,ht.Profiler=a,ht.PureComponent=I,ht.StrictMode=r,ht.Suspense=p,ht.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=fe,ht.act=ae,ht.cloneElement=function(U,te,Pe){if(U==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+U+".");var K=w({},U.props),ue=U.key,ge=U.ref,pe=U._owner;if(te!=null){if(te.ref!==void 0&&(ge=te.ref,pe=O.current),te.key!==void 0&&(ue=""+te.key),U.type&&U.type.defaultProps)var Le=U.type.defaultProps;for(Fe in te)Q.call(te,Fe)&&!F.hasOwnProperty(Fe)&&(K[Fe]=te[Fe]===void 0&&Le!==void 0?Le[Fe]:te[Fe])}var Fe=arguments.length-2;if(Fe===1)K.children=Pe;else if(1<Fe){Le=Array(Fe);for(var Ke=0;Ke<Fe;Ke++)Le[Ke]=arguments[Ke+2];K.children=Le}return{$$typeof:o,type:U.type,key:ue,ref:ge,props:K,_owner:pe}},ht.createContext=function(U){return U={$$typeof:f,_currentValue:U,_currentValue2:U,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},U.Provider={$$typeof:u,_context:U},U.Consumer=U},ht.createElement=j,ht.createFactory=function(U){var te=j.bind(null,U);return te.type=U,te},ht.createRef=function(){return{current:null}},ht.forwardRef=function(U){return{$$typeof:d,render:U}},ht.isValidElement=A,ht.lazy=function(U){return{$$typeof:g,_payload:{_status:-1,_result:U},_init:Z}},ht.memo=function(U,te){return{$$typeof:m,type:U,compare:te===void 0?null:te}},ht.startTransition=function(U){var te=B.transition;B.transition={};try{U()}finally{B.transition=te}},ht.unstable_act=ae,ht.useCallback=function(U,te){return oe.current.useCallback(U,te)},ht.useContext=function(U){return oe.current.useContext(U)},ht.useDebugValue=function(){},ht.useDeferredValue=function(U){return oe.current.useDeferredValue(U)},ht.useEffect=function(U,te){return oe.current.useEffect(U,te)},ht.useId=function(){return oe.current.useId()},ht.useImperativeHandle=function(U,te,Pe){return oe.current.useImperativeHandle(U,te,Pe)},ht.useInsertionEffect=function(U,te){return oe.current.useInsertionEffect(U,te)},ht.useLayoutEffect=function(U,te){return oe.current.useLayoutEffect(U,te)},ht.useMemo=function(U,te){return oe.current.useMemo(U,te)},ht.useReducer=function(U,te,Pe){return oe.current.useReducer(U,te,Pe)},ht.useRef=function(U){return oe.current.useRef(U)},ht.useState=function(U){return oe.current.useState(U)},ht.useSyncExternalStore=function(U,te,Pe){return oe.current.useSyncExternalStore(U,te,Pe)},ht.useTransition=function(){return oe.current.useTransition()},ht.version="18.3.1",ht}var Bh;function af(){return Bh||(Bh=1,fc.exports=F_()),fc.exports}/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var zh;function O_(){if(zh)return bo;zh=1;var o=af(),e=Symbol.for("react.element"),n=Symbol.for("react.fragment"),r=Object.prototype.hasOwnProperty,a=o.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,u={key:!0,ref:!0,__self:!0,__source:!0};function f(d,p,m){var g,S={},x=null,y=null;m!==void 0&&(x=""+m),p.key!==void 0&&(x=""+p.key),p.ref!==void 0&&(y=p.ref);for(g in p)r.call(p,g)&&!u.hasOwnProperty(g)&&(S[g]=p[g]);if(d&&d.defaultProps)for(g in p=d.defaultProps,p)S[g]===void 0&&(S[g]=p[g]);return{$$typeof:e,type:d,key:x,ref:y,props:S,_owner:a.current}}return bo.Fragment=n,bo.jsx=f,bo.jsxs=f,bo}var Hh;function k_(){return Hh||(Hh=1,cc.exports=O_()),cc.exports}var ce=k_(),pn=af();const B_=Em(pn);var Wa={},dc={exports:{}},Rn={},hc={exports:{}},pc={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Vh;function z_(){return Vh||(Vh=1,(function(o){function e(B,fe){var ae=B.length;B.push(fe);e:for(;0<ae;){var U=ae-1>>>1,te=B[U];if(0<a(te,fe))B[U]=fe,B[ae]=te,ae=U;else break e}}function n(B){return B.length===0?null:B[0]}function r(B){if(B.length===0)return null;var fe=B[0],ae=B.pop();if(ae!==fe){B[0]=ae;e:for(var U=0,te=B.length,Pe=te>>>1;U<Pe;){var K=2*(U+1)-1,ue=B[K],ge=K+1,pe=B[ge];if(0>a(ue,ae))ge<te&&0>a(pe,ue)?(B[U]=pe,B[ge]=ae,U=ge):(B[U]=ue,B[K]=ae,U=K);else if(ge<te&&0>a(pe,ae))B[U]=pe,B[ge]=ae,U=ge;else break e}}return fe}function a(B,fe){var ae=B.sortIndex-fe.sortIndex;return ae!==0?ae:B.id-fe.id}if(typeof performance=="object"&&typeof performance.now=="function"){var u=performance;o.unstable_now=function(){return u.now()}}else{var f=Date,d=f.now();o.unstable_now=function(){return f.now()-d}}var p=[],m=[],g=1,S=null,x=3,y=!1,w=!1,M=!1,v=typeof setTimeout=="function"?setTimeout:null,_=typeof clearTimeout=="function"?clearTimeout:null,I=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function P(B){for(var fe=n(m);fe!==null;){if(fe.callback===null)r(m);else if(fe.startTime<=B)r(m),fe.sortIndex=fe.expirationTime,e(p,fe);else break;fe=n(m)}}function L(B){if(M=!1,P(B),!w)if(n(p)!==null)w=!0,Z(Q);else{var fe=n(m);fe!==null&&oe(L,fe.startTime-B)}}function Q(B,fe){w=!1,M&&(M=!1,_(j),j=-1),y=!0;var ae=x;try{for(P(fe),S=n(p);S!==null&&(!(S.expirationTime>fe)||B&&!b());){var U=S.callback;if(typeof U=="function"){S.callback=null,x=S.priorityLevel;var te=U(S.expirationTime<=fe);fe=o.unstable_now(),typeof te=="function"?S.callback=te:S===n(p)&&r(p),P(fe)}else r(p);S=n(p)}if(S!==null)var Pe=!0;else{var K=n(m);K!==null&&oe(L,K.startTime-fe),Pe=!1}return Pe}finally{S=null,x=ae,y=!1}}var O=!1,F=null,j=-1,R=5,A=-1;function b(){return!(o.unstable_now()-A<R)}function V(){if(F!==null){var B=o.unstable_now();A=B;var fe=!0;try{fe=F(!0,B)}finally{fe?W():(O=!1,F=null)}}else O=!1}var W;if(typeof I=="function")W=function(){I(V)};else if(typeof MessageChannel<"u"){var se=new MessageChannel,le=se.port2;se.port1.onmessage=V,W=function(){le.postMessage(null)}}else W=function(){v(V,0)};function Z(B){F=B,O||(O=!0,W())}function oe(B,fe){j=v(function(){B(o.unstable_now())},fe)}o.unstable_IdlePriority=5,o.unstable_ImmediatePriority=1,o.unstable_LowPriority=4,o.unstable_NormalPriority=3,o.unstable_Profiling=null,o.unstable_UserBlockingPriority=2,o.unstable_cancelCallback=function(B){B.callback=null},o.unstable_continueExecution=function(){w||y||(w=!0,Z(Q))},o.unstable_forceFrameRate=function(B){0>B||125<B?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):R=0<B?Math.floor(1e3/B):5},o.unstable_getCurrentPriorityLevel=function(){return x},o.unstable_getFirstCallbackNode=function(){return n(p)},o.unstable_next=function(B){switch(x){case 1:case 2:case 3:var fe=3;break;default:fe=x}var ae=x;x=fe;try{return B()}finally{x=ae}},o.unstable_pauseExecution=function(){},o.unstable_requestPaint=function(){},o.unstable_runWithPriority=function(B,fe){switch(B){case 1:case 2:case 3:case 4:case 5:break;default:B=3}var ae=x;x=B;try{return fe()}finally{x=ae}},o.unstable_scheduleCallback=function(B,fe,ae){var U=o.unstable_now();switch(typeof ae=="object"&&ae!==null?(ae=ae.delay,ae=typeof ae=="number"&&0<ae?U+ae:U):ae=U,B){case 1:var te=-1;break;case 2:te=250;break;case 5:te=1073741823;break;case 4:te=1e4;break;default:te=5e3}return te=ae+te,B={id:g++,callback:fe,priorityLevel:B,startTime:ae,expirationTime:te,sortIndex:-1},ae>U?(B.sortIndex=ae,e(m,B),n(p)===null&&B===n(m)&&(M?(_(j),j=-1):M=!0,oe(L,ae-U))):(B.sortIndex=te,e(p,B),w||y||(w=!0,Z(Q))),B},o.unstable_shouldYield=b,o.unstable_wrapCallback=function(B){var fe=x;return function(){var ae=x;x=fe;try{return B.apply(this,arguments)}finally{x=ae}}}})(pc)),pc}var Gh;function H_(){return Gh||(Gh=1,hc.exports=z_()),hc.exports}/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Wh;function V_(){if(Wh)return Rn;Wh=1;var o=af(),e=H_();function n(t){for(var i="https://reactjs.org/docs/error-decoder.html?invariant="+t,s=1;s<arguments.length;s++)i+="&args[]="+encodeURIComponent(arguments[s]);return"Minified React error #"+t+"; visit "+i+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var r=new Set,a={};function u(t,i){f(t,i),f(t+"Capture",i)}function f(t,i){for(a[t]=i,t=0;t<i.length;t++)r.add(i[t])}var d=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),p=Object.prototype.hasOwnProperty,m=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,g={},S={};function x(t){return p.call(S,t)?!0:p.call(g,t)?!1:m.test(t)?S[t]=!0:(g[t]=!0,!1)}function y(t,i,s,l){if(s!==null&&s.type===0)return!1;switch(typeof i){case"function":case"symbol":return!0;case"boolean":return l?!1:s!==null?!s.acceptsBooleans:(t=t.toLowerCase().slice(0,5),t!=="data-"&&t!=="aria-");default:return!1}}function w(t,i,s,l){if(i===null||typeof i>"u"||y(t,i,s,l))return!0;if(l)return!1;if(s!==null)switch(s.type){case 3:return!i;case 4:return i===!1;case 5:return isNaN(i);case 6:return isNaN(i)||1>i}return!1}function M(t,i,s,l,c,h,E){this.acceptsBooleans=i===2||i===3||i===4,this.attributeName=l,this.attributeNamespace=c,this.mustUseProperty=s,this.propertyName=t,this.type=i,this.sanitizeURL=h,this.removeEmptyString=E}var v={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(t){v[t]=new M(t,0,!1,t,null,!1,!1)}),[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(t){var i=t[0];v[i]=new M(i,1,!1,t[1],null,!1,!1)}),["contentEditable","draggable","spellCheck","value"].forEach(function(t){v[t]=new M(t,2,!1,t.toLowerCase(),null,!1,!1)}),["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(t){v[t]=new M(t,2,!1,t,null,!1,!1)}),"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(t){v[t]=new M(t,3,!1,t.toLowerCase(),null,!1,!1)}),["checked","multiple","muted","selected"].forEach(function(t){v[t]=new M(t,3,!0,t,null,!1,!1)}),["capture","download"].forEach(function(t){v[t]=new M(t,4,!1,t,null,!1,!1)}),["cols","rows","size","span"].forEach(function(t){v[t]=new M(t,6,!1,t,null,!1,!1)}),["rowSpan","start"].forEach(function(t){v[t]=new M(t,5,!1,t.toLowerCase(),null,!1,!1)});var _=/[\-:]([a-z])/g;function I(t){return t[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(t){var i=t.replace(_,I);v[i]=new M(i,1,!1,t,null,!1,!1)}),"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(t){var i=t.replace(_,I);v[i]=new M(i,1,!1,t,"http://www.w3.org/1999/xlink",!1,!1)}),["xml:base","xml:lang","xml:space"].forEach(function(t){var i=t.replace(_,I);v[i]=new M(i,1,!1,t,"http://www.w3.org/XML/1998/namespace",!1,!1)}),["tabIndex","crossOrigin"].forEach(function(t){v[t]=new M(t,1,!1,t.toLowerCase(),null,!1,!1)}),v.xlinkHref=new M("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1),["src","href","action","formAction"].forEach(function(t){v[t]=new M(t,1,!1,t.toLowerCase(),null,!0,!0)});function P(t,i,s,l){var c=v.hasOwnProperty(i)?v[i]:null;(c!==null?c.type!==0:l||!(2<i.length)||i[0]!=="o"&&i[0]!=="O"||i[1]!=="n"&&i[1]!=="N")&&(w(i,s,c,l)&&(s=null),l||c===null?x(i)&&(s===null?t.removeAttribute(i):t.setAttribute(i,""+s)):c.mustUseProperty?t[c.propertyName]=s===null?c.type===3?!1:"":s:(i=c.attributeName,l=c.attributeNamespace,s===null?t.removeAttribute(i):(c=c.type,s=c===3||c===4&&s===!0?"":""+s,l?t.setAttributeNS(l,i,s):t.setAttribute(i,s))))}var L=o.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,Q=Symbol.for("react.element"),O=Symbol.for("react.portal"),F=Symbol.for("react.fragment"),j=Symbol.for("react.strict_mode"),R=Symbol.for("react.profiler"),A=Symbol.for("react.provider"),b=Symbol.for("react.context"),V=Symbol.for("react.forward_ref"),W=Symbol.for("react.suspense"),se=Symbol.for("react.suspense_list"),le=Symbol.for("react.memo"),Z=Symbol.for("react.lazy"),oe=Symbol.for("react.offscreen"),B=Symbol.iterator;function fe(t){return t===null||typeof t!="object"?null:(t=B&&t[B]||t["@@iterator"],typeof t=="function"?t:null)}var ae=Object.assign,U;function te(t){if(U===void 0)try{throw Error()}catch(s){var i=s.stack.trim().match(/\n( *(at )?)/);U=i&&i[1]||""}return`
`+U+t}var Pe=!1;function K(t,i){if(!t||Pe)return"";Pe=!0;var s=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(i)if(i=function(){throw Error()},Object.defineProperty(i.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(i,[])}catch(ne){var l=ne}Reflect.construct(t,[],i)}else{try{i.call()}catch(ne){l=ne}t.call(i.prototype)}else{try{throw Error()}catch(ne){l=ne}t()}}catch(ne){if(ne&&l&&typeof ne.stack=="string"){for(var c=ne.stack.split(`
`),h=l.stack.split(`
`),E=c.length-1,D=h.length-1;1<=E&&0<=D&&c[E]!==h[D];)D--;for(;1<=E&&0<=D;E--,D--)if(c[E]!==h[D]){if(E!==1||D!==1)do if(E--,D--,0>D||c[E]!==h[D]){var k=`
`+c[E].replace(" at new "," at ");return t.displayName&&k.includes("<anonymous>")&&(k=k.replace("<anonymous>",t.displayName)),k}while(1<=E&&0<=D);break}}}finally{Pe=!1,Error.prepareStackTrace=s}return(t=t?t.displayName||t.name:"")?te(t):""}function ue(t){switch(t.tag){case 5:return te(t.type);case 16:return te("Lazy");case 13:return te("Suspense");case 19:return te("SuspenseList");case 0:case 2:case 15:return t=K(t.type,!1),t;case 11:return t=K(t.type.render,!1),t;case 1:return t=K(t.type,!0),t;default:return""}}function ge(t){if(t==null)return null;if(typeof t=="function")return t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case F:return"Fragment";case O:return"Portal";case R:return"Profiler";case j:return"StrictMode";case W:return"Suspense";case se:return"SuspenseList"}if(typeof t=="object")switch(t.$$typeof){case b:return(t.displayName||"Context")+".Consumer";case A:return(t._context.displayName||"Context")+".Provider";case V:var i=t.render;return t=t.displayName,t||(t=i.displayName||i.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case le:return i=t.displayName||null,i!==null?i:ge(t.type)||"Memo";case Z:i=t._payload,t=t._init;try{return ge(t(i))}catch{}}return null}function pe(t){var i=t.type;switch(t.tag){case 24:return"Cache";case 9:return(i.displayName||"Context")+".Consumer";case 10:return(i._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return t=i.render,t=t.displayName||t.name||"",i.displayName||(t!==""?"ForwardRef("+t+")":"ForwardRef");case 7:return"Fragment";case 5:return i;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return ge(i);case 8:return i===j?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof i=="function")return i.displayName||i.name||null;if(typeof i=="string")return i}return null}function Le(t){switch(typeof t){case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function Fe(t){var i=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(i==="checkbox"||i==="radio")}function Ke(t){var i=Fe(t)?"checked":"value",s=Object.getOwnPropertyDescriptor(t.constructor.prototype,i),l=""+t[i];if(!t.hasOwnProperty(i)&&typeof s<"u"&&typeof s.get=="function"&&typeof s.set=="function"){var c=s.get,h=s.set;return Object.defineProperty(t,i,{configurable:!0,get:function(){return c.call(this)},set:function(E){l=""+E,h.call(this,E)}}),Object.defineProperty(t,i,{enumerable:s.enumerable}),{getValue:function(){return l},setValue:function(E){l=""+E},stopTracking:function(){t._valueTracker=null,delete t[i]}}}}function z(t){t._valueTracker||(t._valueTracker=Ke(t))}function ot(t){if(!t)return!1;var i=t._valueTracker;if(!i)return!0;var s=i.getValue(),l="";return t&&(l=Fe(t)?t.checked?"true":"false":t.value),t=l,t!==s?(i.setValue(t),!0):!1}function nt(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function mt(t,i){var s=i.checked;return ae({},i,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:s??t._wrapperState.initialChecked})}function Ve(t,i){var s=i.defaultValue==null?"":i.defaultValue,l=i.checked!=null?i.checked:i.defaultChecked;s=Le(i.value!=null?i.value:s),t._wrapperState={initialChecked:l,initialValue:s,controlled:i.type==="checkbox"||i.type==="radio"?i.checked!=null:i.value!=null}}function at(t,i){i=i.checked,i!=null&&P(t,"checked",i,!1)}function it(t,i){at(t,i);var s=Le(i.value),l=i.type;if(s!=null)l==="number"?(s===0&&t.value===""||t.value!=s)&&(t.value=""+s):t.value!==""+s&&(t.value=""+s);else if(l==="submit"||l==="reset"){t.removeAttribute("value");return}i.hasOwnProperty("value")?At(t,i.type,s):i.hasOwnProperty("defaultValue")&&At(t,i.type,Le(i.defaultValue)),i.checked==null&&i.defaultChecked!=null&&(t.defaultChecked=!!i.defaultChecked)}function $e(t,i,s){if(i.hasOwnProperty("value")||i.hasOwnProperty("defaultValue")){var l=i.type;if(!(l!=="submit"&&l!=="reset"||i.value!==void 0&&i.value!==null))return;i=""+t._wrapperState.initialValue,s||i===t.value||(t.value=i),t.defaultValue=i}s=t.name,s!==""&&(t.name=""),t.defaultChecked=!!t._wrapperState.initialChecked,s!==""&&(t.name=s)}function At(t,i,s){(i!=="number"||nt(t.ownerDocument)!==t)&&(s==null?t.defaultValue=""+t._wrapperState.initialValue:t.defaultValue!==""+s&&(t.defaultValue=""+s))}var N=Array.isArray;function T(t,i,s,l){if(t=t.options,i){i={};for(var c=0;c<s.length;c++)i["$"+s[c]]=!0;for(s=0;s<t.length;s++)c=i.hasOwnProperty("$"+t[s].value),t[s].selected!==c&&(t[s].selected=c),c&&l&&(t[s].defaultSelected=!0)}else{for(s=""+Le(s),i=null,c=0;c<t.length;c++){if(t[c].value===s){t[c].selected=!0,l&&(t[c].defaultSelected=!0);return}i!==null||t[c].disabled||(i=t[c])}i!==null&&(i.selected=!0)}}function re(t,i){if(i.dangerouslySetInnerHTML!=null)throw Error(n(91));return ae({},i,{value:void 0,defaultValue:void 0,children:""+t._wrapperState.initialValue})}function me(t,i){var s=i.value;if(s==null){if(s=i.children,i=i.defaultValue,s!=null){if(i!=null)throw Error(n(92));if(N(s)){if(1<s.length)throw Error(n(93));s=s[0]}i=s}i==null&&(i=""),s=i}t._wrapperState={initialValue:Le(s)}}function ye(t,i){var s=Le(i.value),l=Le(i.defaultValue);s!=null&&(s=""+s,s!==t.value&&(t.value=s),i.defaultValue==null&&t.defaultValue!==s&&(t.defaultValue=s)),l!=null&&(t.defaultValue=""+l)}function ve(t){var i=t.textContent;i===t._wrapperState.initialValue&&i!==""&&i!==null&&(t.value=i)}function qe(t){switch(t){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function Ae(t,i){return t==null||t==="http://www.w3.org/1999/xhtml"?qe(i):t==="http://www.w3.org/2000/svg"&&i==="foreignObject"?"http://www.w3.org/1999/xhtml":t}var Re,st=(function(t){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(i,s,l,c){MSApp.execUnsafeLocalFunction(function(){return t(i,s,l,c)})}:t})(function(t,i){if(t.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in t)t.innerHTML=i;else{for(Re=Re||document.createElement("div"),Re.innerHTML="<svg>"+i.valueOf().toString()+"</svg>",i=Re.firstChild;t.firstChild;)t.removeChild(t.firstChild);for(;i.firstChild;)t.appendChild(i.firstChild)}});function xe(t,i){if(i){var s=t.firstChild;if(s&&s===t.lastChild&&s.nodeType===3){s.nodeValue=i;return}}t.textContent=i}var Ce={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},Je=["Webkit","ms","Moz","O"];Object.keys(Ce).forEach(function(t){Je.forEach(function(i){i=i+t.charAt(0).toUpperCase()+t.substring(1),Ce[i]=Ce[t]})});function je(t,i,s){return i==null||typeof i=="boolean"||i===""?"":s||typeof i!="number"||i===0||Ce.hasOwnProperty(t)&&Ce[t]?(""+i).trim():i+"px"}function De(t,i){t=t.style;for(var s in i)if(i.hasOwnProperty(s)){var l=s.indexOf("--")===0,c=je(s,i[s],l);s==="float"&&(s="cssFloat"),l?t.setProperty(s,c):t[s]=c}}var lt=ae({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function dt(t,i){if(i){if(lt[t]&&(i.children!=null||i.dangerouslySetInnerHTML!=null))throw Error(n(137,t));if(i.dangerouslySetInnerHTML!=null){if(i.children!=null)throw Error(n(60));if(typeof i.dangerouslySetInnerHTML!="object"||!("__html"in i.dangerouslySetInnerHTML))throw Error(n(61))}if(i.style!=null&&typeof i.style!="object")throw Error(n(62))}}function Pt(t,i){if(t.indexOf("-")===-1)return typeof i.is=="string";switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var H=null;function Ne(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var de=null,he=null,Ee=null;function et(t){if(t=mo(t)){if(typeof de!="function")throw Error(n(280));var i=t.stateNode;i&&(i=sa(i),de(t.stateNode,t.type,i))}}function _t(t){he?Ee?Ee.push(t):Ee=[t]:he=t}function Nt(){if(he){var t=he,i=Ee;if(Ee=he=null,et(t),i)for(t=0;t<i.length;t++)et(i[t])}}function Ht(t,i){return t(i)}function Et(){}var Sn=!1;function Nn(t,i,s){if(Sn)return t(i,s);Sn=!0;try{return Ht(t,i,s)}finally{Sn=!1,(he!==null||Ee!==null)&&(Et(),Nt())}}function Un(t,i){var s=t.stateNode;if(s===null)return null;var l=sa(s);if(l===null)return null;s=l[i];e:switch(i){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(l=!l.disabled)||(t=t.type,l=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!l;break e;default:t=!1}if(t)return null;if(s&&typeof s!="function")throw Error(n(231,i,typeof s));return s}var Sr=!1;if(d)try{var ki={};Object.defineProperty(ki,"passive",{get:function(){Sr=!0}}),window.addEventListener("test",ki,ki),window.removeEventListener("test",ki,ki)}catch{Sr=!1}function Vo(t,i,s,l,c,h,E,D,k){var ne=Array.prototype.slice.call(arguments,3);try{i.apply(s,ne)}catch(Se){this.onError(Se)}}var li=!1,yr=null,xi=!1,Yr=null,Go={onError:function(t){li=!0,yr=t}};function bl(t,i,s,l,c,h,E,D,k){li=!1,yr=null,Vo.apply(Go,arguments)}function Ll(t,i,s,l,c,h,E,D,k){if(bl.apply(this,arguments),li){if(li){var ne=yr;li=!1,yr=null}else throw Error(n(198));xi||(xi=!0,Yr=ne)}}function Si(t){var i=t,s=t;if(t.alternate)for(;i.return;)i=i.return;else{t=i;do i=t,(i.flags&4098)!==0&&(s=i.return),t=i.return;while(t)}return i.tag===3?s:null}function C(t){if(t.tag===13){var i=t.memoizedState;if(i===null&&(t=t.alternate,t!==null&&(i=t.memoizedState)),i!==null)return i.dehydrated}return null}function X(t){if(Si(t)!==t)throw Error(n(188))}function J(t){var i=t.alternate;if(!i){if(i=Si(t),i===null)throw Error(n(188));return i!==t?null:t}for(var s=t,l=i;;){var c=s.return;if(c===null)break;var h=c.alternate;if(h===null){if(l=c.return,l!==null){s=l;continue}break}if(c.child===h.child){for(h=c.child;h;){if(h===s)return X(c),t;if(h===l)return X(c),i;h=h.sibling}throw Error(n(188))}if(s.return!==l.return)s=c,l=h;else{for(var E=!1,D=c.child;D;){if(D===s){E=!0,s=c,l=h;break}if(D===l){E=!0,l=c,s=h;break}D=D.sibling}if(!E){for(D=h.child;D;){if(D===s){E=!0,s=h,l=c;break}if(D===l){E=!0,l=h,s=c;break}D=D.sibling}if(!E)throw Error(n(189))}}if(s.alternate!==l)throw Error(n(190))}if(s.tag!==3)throw Error(n(188));return s.stateNode.current===s?t:i}function ie(t){return t=J(t),t!==null?q(t):null}function q(t){if(t.tag===5||t.tag===6)return t;for(t=t.child;t!==null;){var i=q(t);if(i!==null)return i;t=t.sibling}return null}var we=e.unstable_scheduleCallback,Ue=e.unstable_cancelCallback,Be=e.unstable_shouldYield,We=e.unstable_requestPaint,Oe=e.unstable_now,tt=e.unstable_getCurrentPriorityLevel,Ye=e.unstable_ImmediatePriority,St=e.unstable_UserBlockingPriority,Ct=e.unstable_NormalPriority,Ut=e.unstable_LowPriority,on=e.unstable_IdlePriority,vt=null,ze=null;function tn(t){if(ze&&typeof ze.onCommitFiberRoot=="function")try{ze.onCommitFiberRoot(vt,t,void 0,(t.current.flags&128)===128)}catch{}}var ut=Math.clz32?Math.clz32:yi,$n=Math.log,Kr=Math.LN2;function yi(t){return t>>>=0,t===0?32:31-($n(t)/Kr|0)|0}var Bi=64,Ft=4194304;function yn(t){switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return t&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return t}}function zi(t,i){var s=t.pendingLanes;if(s===0)return 0;var l=0,c=t.suspendedLanes,h=t.pingedLanes,E=s&268435455;if(E!==0){var D=E&~c;D!==0?l=yn(D):(h&=E,h!==0&&(l=yn(h)))}else E=s&~c,E!==0?l=yn(E):h!==0&&(l=yn(h));if(l===0)return 0;if(i!==0&&i!==l&&(i&c)===0&&(c=l&-l,h=i&-i,c>=h||c===16&&(h&4194240)!==0))return i;if((l&4)!==0&&(l|=s&16),i=t.entangledLanes,i!==0)for(t=t.entanglements,i&=l;0<i;)s=31-ut(i),c=1<<s,l|=t[s],i&=~c;return l}function Mn(t,i){switch(t){case 1:case 2:case 4:return i+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return i+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Ys(t,i){for(var s=t.suspendedLanes,l=t.pingedLanes,c=t.expirationTimes,h=t.pendingLanes;0<h;){var E=31-ut(h),D=1<<E,k=c[E];k===-1?((D&s)===0||(D&l)!==0)&&(c[E]=Mn(D,i)):k<=i&&(t.expiredLanes|=D),h&=~D}}function Ks(t){return t=t.pendingLanes&-1073741825,t!==0?t:t&1073741824?1073741824:0}function $s(){var t=Bi;return Bi<<=1,(Bi&4194240)===0&&(Bi=64),t}function Dl(t){for(var i=[],s=0;31>s;s++)i.push(t);return i}function Zs(t,i,s){t.pendingLanes|=i,i!==536870912&&(t.suspendedLanes=0,t.pingedLanes=0),t=t.eventTimes,i=31-ut(i),t[i]=s}function ig(t,i){var s=t.pendingLanes&~i;t.pendingLanes=i,t.suspendedLanes=0,t.pingedLanes=0,t.expiredLanes&=i,t.mutableReadLanes&=i,t.entangledLanes&=i,i=t.entanglements;var l=t.eventTimes;for(t=t.expirationTimes;0<s;){var c=31-ut(s),h=1<<c;i[c]=0,l[c]=-1,t[c]=-1,s&=~h}}function Nl(t,i){var s=t.entangledLanes|=i;for(t=t.entanglements;s;){var l=31-ut(s),c=1<<l;c&i|t[l]&i&&(t[l]|=i),s&=~c}}var Tt=0;function gf(t){return t&=-t,1<t?4<t?(t&268435455)!==0?16:536870912:4:1}var _f,Ul,vf,xf,Sf,Il=!1,Wo=[],Hi=null,Vi=null,Gi=null,Qs=new Map,Js=new Map,Wi=[],rg="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function yf(t,i){switch(t){case"focusin":case"focusout":Hi=null;break;case"dragenter":case"dragleave":Vi=null;break;case"mouseover":case"mouseout":Gi=null;break;case"pointerover":case"pointerout":Qs.delete(i.pointerId);break;case"gotpointercapture":case"lostpointercapture":Js.delete(i.pointerId)}}function eo(t,i,s,l,c,h){return t===null||t.nativeEvent!==h?(t={blockedOn:i,domEventName:s,eventSystemFlags:l,nativeEvent:h,targetContainers:[c]},i!==null&&(i=mo(i),i!==null&&Ul(i)),t):(t.eventSystemFlags|=l,i=t.targetContainers,c!==null&&i.indexOf(c)===-1&&i.push(c),t)}function sg(t,i,s,l,c){switch(i){case"focusin":return Hi=eo(Hi,t,i,s,l,c),!0;case"dragenter":return Vi=eo(Vi,t,i,s,l,c),!0;case"mouseover":return Gi=eo(Gi,t,i,s,l,c),!0;case"pointerover":var h=c.pointerId;return Qs.set(h,eo(Qs.get(h)||null,t,i,s,l,c)),!0;case"gotpointercapture":return h=c.pointerId,Js.set(h,eo(Js.get(h)||null,t,i,s,l,c)),!0}return!1}function Mf(t){var i=Mr(t.target);if(i!==null){var s=Si(i);if(s!==null){if(i=s.tag,i===13){if(i=C(s),i!==null){t.blockedOn=i,Sf(t.priority,function(){vf(s)});return}}else if(i===3&&s.stateNode.current.memoizedState.isDehydrated){t.blockedOn=s.tag===3?s.stateNode.containerInfo:null;return}}}t.blockedOn=null}function Xo(t){if(t.blockedOn!==null)return!1;for(var i=t.targetContainers;0<i.length;){var s=Ol(t.domEventName,t.eventSystemFlags,i[0],t.nativeEvent);if(s===null){s=t.nativeEvent;var l=new s.constructor(s.type,s);H=l,s.target.dispatchEvent(l),H=null}else return i=mo(s),i!==null&&Ul(i),t.blockedOn=s,!1;i.shift()}return!0}function Ef(t,i,s){Xo(t)&&s.delete(i)}function og(){Il=!1,Hi!==null&&Xo(Hi)&&(Hi=null),Vi!==null&&Xo(Vi)&&(Vi=null),Gi!==null&&Xo(Gi)&&(Gi=null),Qs.forEach(Ef),Js.forEach(Ef)}function to(t,i){t.blockedOn===i&&(t.blockedOn=null,Il||(Il=!0,e.unstable_scheduleCallback(e.unstable_NormalPriority,og)))}function no(t){function i(c){return to(c,t)}if(0<Wo.length){to(Wo[0],t);for(var s=1;s<Wo.length;s++){var l=Wo[s];l.blockedOn===t&&(l.blockedOn=null)}}for(Hi!==null&&to(Hi,t),Vi!==null&&to(Vi,t),Gi!==null&&to(Gi,t),Qs.forEach(i),Js.forEach(i),s=0;s<Wi.length;s++)l=Wi[s],l.blockedOn===t&&(l.blockedOn=null);for(;0<Wi.length&&(s=Wi[0],s.blockedOn===null);)Mf(s),s.blockedOn===null&&Wi.shift()}var $r=L.ReactCurrentBatchConfig,jo=!0;function ag(t,i,s,l){var c=Tt,h=$r.transition;$r.transition=null;try{Tt=1,Fl(t,i,s,l)}finally{Tt=c,$r.transition=h}}function lg(t,i,s,l){var c=Tt,h=$r.transition;$r.transition=null;try{Tt=4,Fl(t,i,s,l)}finally{Tt=c,$r.transition=h}}function Fl(t,i,s,l){if(jo){var c=Ol(t,i,s,l);if(c===null)eu(t,i,l,qo,s),yf(t,l);else if(sg(c,t,i,s,l))l.stopPropagation();else if(yf(t,l),i&4&&-1<rg.indexOf(t)){for(;c!==null;){var h=mo(c);if(h!==null&&_f(h),h=Ol(t,i,s,l),h===null&&eu(t,i,l,qo,s),h===c)break;c=h}c!==null&&l.stopPropagation()}else eu(t,i,l,null,s)}}var qo=null;function Ol(t,i,s,l){if(qo=null,t=Ne(l),t=Mr(t),t!==null)if(i=Si(t),i===null)t=null;else if(s=i.tag,s===13){if(t=C(i),t!==null)return t;t=null}else if(s===3){if(i.stateNode.current.memoizedState.isDehydrated)return i.tag===3?i.stateNode.containerInfo:null;t=null}else i!==t&&(t=null);return qo=t,null}function Tf(t){switch(t){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(tt()){case Ye:return 1;case St:return 4;case Ct:case Ut:return 16;case on:return 536870912;default:return 16}default:return 16}}var Xi=null,kl=null,Yo=null;function wf(){if(Yo)return Yo;var t,i=kl,s=i.length,l,c="value"in Xi?Xi.value:Xi.textContent,h=c.length;for(t=0;t<s&&i[t]===c[t];t++);var E=s-t;for(l=1;l<=E&&i[s-l]===c[h-l];l++);return Yo=c.slice(t,1<l?1-l:void 0)}function Ko(t){var i=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&i===13&&(t=13)):t=i,t===10&&(t=13),32<=t||t===13?t:0}function $o(){return!0}function Af(){return!1}function In(t){function i(s,l,c,h,E){this._reactName=s,this._targetInst=c,this.type=l,this.nativeEvent=h,this.target=E,this.currentTarget=null;for(var D in t)t.hasOwnProperty(D)&&(s=t[D],this[D]=s?s(h):h[D]);return this.isDefaultPrevented=(h.defaultPrevented!=null?h.defaultPrevented:h.returnValue===!1)?$o:Af,this.isPropagationStopped=Af,this}return ae(i.prototype,{preventDefault:function(){this.defaultPrevented=!0;var s=this.nativeEvent;s&&(s.preventDefault?s.preventDefault():typeof s.returnValue!="unknown"&&(s.returnValue=!1),this.isDefaultPrevented=$o)},stopPropagation:function(){var s=this.nativeEvent;s&&(s.stopPropagation?s.stopPropagation():typeof s.cancelBubble!="unknown"&&(s.cancelBubble=!0),this.isPropagationStopped=$o)},persist:function(){},isPersistent:$o}),i}var Zr={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Bl=In(Zr),io=ae({},Zr,{view:0,detail:0}),ug=In(io),zl,Hl,ro,Zo=ae({},io,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Gl,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==ro&&(ro&&t.type==="mousemove"?(zl=t.screenX-ro.screenX,Hl=t.screenY-ro.screenY):Hl=zl=0,ro=t),zl)},movementY:function(t){return"movementY"in t?t.movementY:Hl}}),Cf=In(Zo),cg=ae({},Zo,{dataTransfer:0}),fg=In(cg),dg=ae({},io,{relatedTarget:0}),Vl=In(dg),hg=ae({},Zr,{animationName:0,elapsedTime:0,pseudoElement:0}),pg=In(hg),mg=ae({},Zr,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),gg=In(mg),_g=ae({},Zr,{data:0}),Rf=In(_g),vg={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},xg={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Sg={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function yg(t){var i=this.nativeEvent;return i.getModifierState?i.getModifierState(t):(t=Sg[t])?!!i[t]:!1}function Gl(){return yg}var Mg=ae({},io,{key:function(t){if(t.key){var i=vg[t.key]||t.key;if(i!=="Unidentified")return i}return t.type==="keypress"?(t=Ko(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?xg[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Gl,charCode:function(t){return t.type==="keypress"?Ko(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?Ko(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),Eg=In(Mg),Tg=ae({},Zo,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Pf=In(Tg),wg=ae({},io,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Gl}),Ag=In(wg),Cg=ae({},Zr,{propertyName:0,elapsedTime:0,pseudoElement:0}),Rg=In(Cg),Pg=ae({},Zo,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),bg=In(Pg),Lg=[9,13,27,32],Wl=d&&"CompositionEvent"in window,so=null;d&&"documentMode"in document&&(so=document.documentMode);var Dg=d&&"TextEvent"in window&&!so,bf=d&&(!Wl||so&&8<so&&11>=so),Lf=" ",Df=!1;function Nf(t,i){switch(t){case"keyup":return Lg.indexOf(i.keyCode)!==-1;case"keydown":return i.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Uf(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var Qr=!1;function Ng(t,i){switch(t){case"compositionend":return Uf(i);case"keypress":return i.which!==32?null:(Df=!0,Lf);case"textInput":return t=i.data,t===Lf&&Df?null:t;default:return null}}function Ug(t,i){if(Qr)return t==="compositionend"||!Wl&&Nf(t,i)?(t=wf(),Yo=kl=Xi=null,Qr=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(i.ctrlKey||i.altKey||i.metaKey)||i.ctrlKey&&i.altKey){if(i.char&&1<i.char.length)return i.char;if(i.which)return String.fromCharCode(i.which)}return null;case"compositionend":return bf&&i.locale!=="ko"?null:i.data;default:return null}}var Ig={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function If(t){var i=t&&t.nodeName&&t.nodeName.toLowerCase();return i==="input"?!!Ig[t.type]:i==="textarea"}function Ff(t,i,s,l){_t(l),i=na(i,"onChange"),0<i.length&&(s=new Bl("onChange","change",null,s,l),t.push({event:s,listeners:i}))}var oo=null,ao=null;function Fg(t){ed(t,0)}function Qo(t){var i=is(t);if(ot(i))return t}function Og(t,i){if(t==="change")return i}var Of=!1;if(d){var Xl;if(d){var jl="oninput"in document;if(!jl){var kf=document.createElement("div");kf.setAttribute("oninput","return;"),jl=typeof kf.oninput=="function"}Xl=jl}else Xl=!1;Of=Xl&&(!document.documentMode||9<document.documentMode)}function Bf(){oo&&(oo.detachEvent("onpropertychange",zf),ao=oo=null)}function zf(t){if(t.propertyName==="value"&&Qo(ao)){var i=[];Ff(i,ao,t,Ne(t)),Nn(Fg,i)}}function kg(t,i,s){t==="focusin"?(Bf(),oo=i,ao=s,oo.attachEvent("onpropertychange",zf)):t==="focusout"&&Bf()}function Bg(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return Qo(ao)}function zg(t,i){if(t==="click")return Qo(i)}function Hg(t,i){if(t==="input"||t==="change")return Qo(i)}function Vg(t,i){return t===i&&(t!==0||1/t===1/i)||t!==t&&i!==i}var Zn=typeof Object.is=="function"?Object.is:Vg;function lo(t,i){if(Zn(t,i))return!0;if(typeof t!="object"||t===null||typeof i!="object"||i===null)return!1;var s=Object.keys(t),l=Object.keys(i);if(s.length!==l.length)return!1;for(l=0;l<s.length;l++){var c=s[l];if(!p.call(i,c)||!Zn(t[c],i[c]))return!1}return!0}function Hf(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function Vf(t,i){var s=Hf(t);t=0;for(var l;s;){if(s.nodeType===3){if(l=t+s.textContent.length,t<=i&&l>=i)return{node:s,offset:i-t};t=l}e:{for(;s;){if(s.nextSibling){s=s.nextSibling;break e}s=s.parentNode}s=void 0}s=Hf(s)}}function Gf(t,i){return t&&i?t===i?!0:t&&t.nodeType===3?!1:i&&i.nodeType===3?Gf(t,i.parentNode):"contains"in t?t.contains(i):t.compareDocumentPosition?!!(t.compareDocumentPosition(i)&16):!1:!1}function Wf(){for(var t=window,i=nt();i instanceof t.HTMLIFrameElement;){try{var s=typeof i.contentWindow.location.href=="string"}catch{s=!1}if(s)t=i.contentWindow;else break;i=nt(t.document)}return i}function ql(t){var i=t&&t.nodeName&&t.nodeName.toLowerCase();return i&&(i==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||i==="textarea"||t.contentEditable==="true")}function Gg(t){var i=Wf(),s=t.focusedElem,l=t.selectionRange;if(i!==s&&s&&s.ownerDocument&&Gf(s.ownerDocument.documentElement,s)){if(l!==null&&ql(s)){if(i=l.start,t=l.end,t===void 0&&(t=i),"selectionStart"in s)s.selectionStart=i,s.selectionEnd=Math.min(t,s.value.length);else if(t=(i=s.ownerDocument||document)&&i.defaultView||window,t.getSelection){t=t.getSelection();var c=s.textContent.length,h=Math.min(l.start,c);l=l.end===void 0?h:Math.min(l.end,c),!t.extend&&h>l&&(c=l,l=h,h=c),c=Vf(s,h);var E=Vf(s,l);c&&E&&(t.rangeCount!==1||t.anchorNode!==c.node||t.anchorOffset!==c.offset||t.focusNode!==E.node||t.focusOffset!==E.offset)&&(i=i.createRange(),i.setStart(c.node,c.offset),t.removeAllRanges(),h>l?(t.addRange(i),t.extend(E.node,E.offset)):(i.setEnd(E.node,E.offset),t.addRange(i)))}}for(i=[],t=s;t=t.parentNode;)t.nodeType===1&&i.push({element:t,left:t.scrollLeft,top:t.scrollTop});for(typeof s.focus=="function"&&s.focus(),s=0;s<i.length;s++)t=i[s],t.element.scrollLeft=t.left,t.element.scrollTop=t.top}}var Wg=d&&"documentMode"in document&&11>=document.documentMode,Jr=null,Yl=null,uo=null,Kl=!1;function Xf(t,i,s){var l=s.window===s?s.document:s.nodeType===9?s:s.ownerDocument;Kl||Jr==null||Jr!==nt(l)||(l=Jr,"selectionStart"in l&&ql(l)?l={start:l.selectionStart,end:l.selectionEnd}:(l=(l.ownerDocument&&l.ownerDocument.defaultView||window).getSelection(),l={anchorNode:l.anchorNode,anchorOffset:l.anchorOffset,focusNode:l.focusNode,focusOffset:l.focusOffset}),uo&&lo(uo,l)||(uo=l,l=na(Yl,"onSelect"),0<l.length&&(i=new Bl("onSelect","select",null,i,s),t.push({event:i,listeners:l}),i.target=Jr)))}function Jo(t,i){var s={};return s[t.toLowerCase()]=i.toLowerCase(),s["Webkit"+t]="webkit"+i,s["Moz"+t]="moz"+i,s}var es={animationend:Jo("Animation","AnimationEnd"),animationiteration:Jo("Animation","AnimationIteration"),animationstart:Jo("Animation","AnimationStart"),transitionend:Jo("Transition","TransitionEnd")},$l={},jf={};d&&(jf=document.createElement("div").style,"AnimationEvent"in window||(delete es.animationend.animation,delete es.animationiteration.animation,delete es.animationstart.animation),"TransitionEvent"in window||delete es.transitionend.transition);function ea(t){if($l[t])return $l[t];if(!es[t])return t;var i=es[t],s;for(s in i)if(i.hasOwnProperty(s)&&s in jf)return $l[t]=i[s];return t}var qf=ea("animationend"),Yf=ea("animationiteration"),Kf=ea("animationstart"),$f=ea("transitionend"),Zf=new Map,Qf="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function ji(t,i){Zf.set(t,i),u(i,[t])}for(var Zl=0;Zl<Qf.length;Zl++){var Ql=Qf[Zl],Xg=Ql.toLowerCase(),jg=Ql[0].toUpperCase()+Ql.slice(1);ji(Xg,"on"+jg)}ji(qf,"onAnimationEnd"),ji(Yf,"onAnimationIteration"),ji(Kf,"onAnimationStart"),ji("dblclick","onDoubleClick"),ji("focusin","onFocus"),ji("focusout","onBlur"),ji($f,"onTransitionEnd"),f("onMouseEnter",["mouseout","mouseover"]),f("onMouseLeave",["mouseout","mouseover"]),f("onPointerEnter",["pointerout","pointerover"]),f("onPointerLeave",["pointerout","pointerover"]),u("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),u("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),u("onBeforeInput",["compositionend","keypress","textInput","paste"]),u("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),u("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),u("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var co="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),qg=new Set("cancel close invalid load scroll toggle".split(" ").concat(co));function Jf(t,i,s){var l=t.type||"unknown-event";t.currentTarget=s,Ll(l,i,void 0,t),t.currentTarget=null}function ed(t,i){i=(i&4)!==0;for(var s=0;s<t.length;s++){var l=t[s],c=l.event;l=l.listeners;e:{var h=void 0;if(i)for(var E=l.length-1;0<=E;E--){var D=l[E],k=D.instance,ne=D.currentTarget;if(D=D.listener,k!==h&&c.isPropagationStopped())break e;Jf(c,D,ne),h=k}else for(E=0;E<l.length;E++){if(D=l[E],k=D.instance,ne=D.currentTarget,D=D.listener,k!==h&&c.isPropagationStopped())break e;Jf(c,D,ne),h=k}}}if(xi)throw t=Yr,xi=!1,Yr=null,t}function bt(t,i){var s=i[ou];s===void 0&&(s=i[ou]=new Set);var l=t+"__bubble";s.has(l)||(td(i,t,2,!1),s.add(l))}function Jl(t,i,s){var l=0;i&&(l|=4),td(s,t,l,i)}var ta="_reactListening"+Math.random().toString(36).slice(2);function fo(t){if(!t[ta]){t[ta]=!0,r.forEach(function(s){s!=="selectionchange"&&(qg.has(s)||Jl(s,!1,t),Jl(s,!0,t))});var i=t.nodeType===9?t:t.ownerDocument;i===null||i[ta]||(i[ta]=!0,Jl("selectionchange",!1,i))}}function td(t,i,s,l){switch(Tf(i)){case 1:var c=ag;break;case 4:c=lg;break;default:c=Fl}s=c.bind(null,i,s,t),c=void 0,!Sr||i!=="touchstart"&&i!=="touchmove"&&i!=="wheel"||(c=!0),l?c!==void 0?t.addEventListener(i,s,{capture:!0,passive:c}):t.addEventListener(i,s,!0):c!==void 0?t.addEventListener(i,s,{passive:c}):t.addEventListener(i,s,!1)}function eu(t,i,s,l,c){var h=l;if((i&1)===0&&(i&2)===0&&l!==null)e:for(;;){if(l===null)return;var E=l.tag;if(E===3||E===4){var D=l.stateNode.containerInfo;if(D===c||D.nodeType===8&&D.parentNode===c)break;if(E===4)for(E=l.return;E!==null;){var k=E.tag;if((k===3||k===4)&&(k=E.stateNode.containerInfo,k===c||k.nodeType===8&&k.parentNode===c))return;E=E.return}for(;D!==null;){if(E=Mr(D),E===null)return;if(k=E.tag,k===5||k===6){l=h=E;continue e}D=D.parentNode}}l=l.return}Nn(function(){var ne=h,Se=Ne(s),Me=[];e:{var _e=Zf.get(t);if(_e!==void 0){var Ie=Bl,He=t;switch(t){case"keypress":if(Ko(s)===0)break e;case"keydown":case"keyup":Ie=Eg;break;case"focusin":He="focus",Ie=Vl;break;case"focusout":He="blur",Ie=Vl;break;case"beforeblur":case"afterblur":Ie=Vl;break;case"click":if(s.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":Ie=Cf;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":Ie=fg;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":Ie=Ag;break;case qf:case Yf:case Kf:Ie=pg;break;case $f:Ie=Rg;break;case"scroll":Ie=ug;break;case"wheel":Ie=bg;break;case"copy":case"cut":case"paste":Ie=gg;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":Ie=Pf}var Ge=(i&4)!==0,Vt=!Ge&&t==="scroll",Y=Ge?_e!==null?_e+"Capture":null:_e;Ge=[];for(var G=ne,$;G!==null;){$=G;var Te=$.stateNode;if($.tag===5&&Te!==null&&($=Te,Y!==null&&(Te=Un(G,Y),Te!=null&&Ge.push(ho(G,Te,$)))),Vt)break;G=G.return}0<Ge.length&&(_e=new Ie(_e,He,null,s,Se),Me.push({event:_e,listeners:Ge}))}}if((i&7)===0){e:{if(_e=t==="mouseover"||t==="pointerover",Ie=t==="mouseout"||t==="pointerout",_e&&s!==H&&(He=s.relatedTarget||s.fromElement)&&(Mr(He)||He[Mi]))break e;if((Ie||_e)&&(_e=Se.window===Se?Se:(_e=Se.ownerDocument)?_e.defaultView||_e.parentWindow:window,Ie?(He=s.relatedTarget||s.toElement,Ie=ne,He=He?Mr(He):null,He!==null&&(Vt=Si(He),He!==Vt||He.tag!==5&&He.tag!==6)&&(He=null)):(Ie=null,He=ne),Ie!==He)){if(Ge=Cf,Te="onMouseLeave",Y="onMouseEnter",G="mouse",(t==="pointerout"||t==="pointerover")&&(Ge=Pf,Te="onPointerLeave",Y="onPointerEnter",G="pointer"),Vt=Ie==null?_e:is(Ie),$=He==null?_e:is(He),_e=new Ge(Te,G+"leave",Ie,s,Se),_e.target=Vt,_e.relatedTarget=$,Te=null,Mr(Se)===ne&&(Ge=new Ge(Y,G+"enter",He,s,Se),Ge.target=$,Ge.relatedTarget=Vt,Te=Ge),Vt=Te,Ie&&He)t:{for(Ge=Ie,Y=He,G=0,$=Ge;$;$=ts($))G++;for($=0,Te=Y;Te;Te=ts(Te))$++;for(;0<G-$;)Ge=ts(Ge),G--;for(;0<$-G;)Y=ts(Y),$--;for(;G--;){if(Ge===Y||Y!==null&&Ge===Y.alternate)break t;Ge=ts(Ge),Y=ts(Y)}Ge=null}else Ge=null;Ie!==null&&nd(Me,_e,Ie,Ge,!1),He!==null&&Vt!==null&&nd(Me,Vt,He,Ge,!0)}}e:{if(_e=ne?is(ne):window,Ie=_e.nodeName&&_e.nodeName.toLowerCase(),Ie==="select"||Ie==="input"&&_e.type==="file")var Xe=Og;else if(If(_e))if(Of)Xe=Hg;else{Xe=Bg;var Ze=kg}else(Ie=_e.nodeName)&&Ie.toLowerCase()==="input"&&(_e.type==="checkbox"||_e.type==="radio")&&(Xe=zg);if(Xe&&(Xe=Xe(t,ne))){Ff(Me,Xe,s,Se);break e}Ze&&Ze(t,_e,ne),t==="focusout"&&(Ze=_e._wrapperState)&&Ze.controlled&&_e.type==="number"&&At(_e,"number",_e.value)}switch(Ze=ne?is(ne):window,t){case"focusin":(If(Ze)||Ze.contentEditable==="true")&&(Jr=Ze,Yl=ne,uo=null);break;case"focusout":uo=Yl=Jr=null;break;case"mousedown":Kl=!0;break;case"contextmenu":case"mouseup":case"dragend":Kl=!1,Xf(Me,s,Se);break;case"selectionchange":if(Wg)break;case"keydown":case"keyup":Xf(Me,s,Se)}var Qe;if(Wl)e:{switch(t){case"compositionstart":var rt="onCompositionStart";break e;case"compositionend":rt="onCompositionEnd";break e;case"compositionupdate":rt="onCompositionUpdate";break e}rt=void 0}else Qr?Nf(t,s)&&(rt="onCompositionEnd"):t==="keydown"&&s.keyCode===229&&(rt="onCompositionStart");rt&&(bf&&s.locale!=="ko"&&(Qr||rt!=="onCompositionStart"?rt==="onCompositionEnd"&&Qr&&(Qe=wf()):(Xi=Se,kl="value"in Xi?Xi.value:Xi.textContent,Qr=!0)),Ze=na(ne,rt),0<Ze.length&&(rt=new Rf(rt,t,null,s,Se),Me.push({event:rt,listeners:Ze}),Qe?rt.data=Qe:(Qe=Uf(s),Qe!==null&&(rt.data=Qe)))),(Qe=Dg?Ng(t,s):Ug(t,s))&&(ne=na(ne,"onBeforeInput"),0<ne.length&&(Se=new Rf("onBeforeInput","beforeinput",null,s,Se),Me.push({event:Se,listeners:ne}),Se.data=Qe))}ed(Me,i)})}function ho(t,i,s){return{instance:t,listener:i,currentTarget:s}}function na(t,i){for(var s=i+"Capture",l=[];t!==null;){var c=t,h=c.stateNode;c.tag===5&&h!==null&&(c=h,h=Un(t,s),h!=null&&l.unshift(ho(t,h,c)),h=Un(t,i),h!=null&&l.push(ho(t,h,c))),t=t.return}return l}function ts(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5);return t||null}function nd(t,i,s,l,c){for(var h=i._reactName,E=[];s!==null&&s!==l;){var D=s,k=D.alternate,ne=D.stateNode;if(k!==null&&k===l)break;D.tag===5&&ne!==null&&(D=ne,c?(k=Un(s,h),k!=null&&E.unshift(ho(s,k,D))):c||(k=Un(s,h),k!=null&&E.push(ho(s,k,D)))),s=s.return}E.length!==0&&t.push({event:i,listeners:E})}var Yg=/\r\n?/g,Kg=/\u0000|\uFFFD/g;function id(t){return(typeof t=="string"?t:""+t).replace(Yg,`
`).replace(Kg,"")}function ia(t,i,s){if(i=id(i),id(t)!==i&&s)throw Error(n(425))}function ra(){}var tu=null,nu=null;function iu(t,i){return t==="textarea"||t==="noscript"||typeof i.children=="string"||typeof i.children=="number"||typeof i.dangerouslySetInnerHTML=="object"&&i.dangerouslySetInnerHTML!==null&&i.dangerouslySetInnerHTML.__html!=null}var ru=typeof setTimeout=="function"?setTimeout:void 0,$g=typeof clearTimeout=="function"?clearTimeout:void 0,rd=typeof Promise=="function"?Promise:void 0,Zg=typeof queueMicrotask=="function"?queueMicrotask:typeof rd<"u"?function(t){return rd.resolve(null).then(t).catch(Qg)}:ru;function Qg(t){setTimeout(function(){throw t})}function su(t,i){var s=i,l=0;do{var c=s.nextSibling;if(t.removeChild(s),c&&c.nodeType===8)if(s=c.data,s==="/$"){if(l===0){t.removeChild(c),no(i);return}l--}else s!=="$"&&s!=="$?"&&s!=="$!"||l++;s=c}while(s);no(i)}function qi(t){for(;t!=null;t=t.nextSibling){var i=t.nodeType;if(i===1||i===3)break;if(i===8){if(i=t.data,i==="$"||i==="$!"||i==="$?")break;if(i==="/$")return null}}return t}function sd(t){t=t.previousSibling;for(var i=0;t;){if(t.nodeType===8){var s=t.data;if(s==="$"||s==="$!"||s==="$?"){if(i===0)return t;i--}else s==="/$"&&i++}t=t.previousSibling}return null}var ns=Math.random().toString(36).slice(2),ui="__reactFiber$"+ns,po="__reactProps$"+ns,Mi="__reactContainer$"+ns,ou="__reactEvents$"+ns,Jg="__reactListeners$"+ns,e_="__reactHandles$"+ns;function Mr(t){var i=t[ui];if(i)return i;for(var s=t.parentNode;s;){if(i=s[Mi]||s[ui]){if(s=i.alternate,i.child!==null||s!==null&&s.child!==null)for(t=sd(t);t!==null;){if(s=t[ui])return s;t=sd(t)}return i}t=s,s=t.parentNode}return null}function mo(t){return t=t[ui]||t[Mi],!t||t.tag!==5&&t.tag!==6&&t.tag!==13&&t.tag!==3?null:t}function is(t){if(t.tag===5||t.tag===6)return t.stateNode;throw Error(n(33))}function sa(t){return t[po]||null}var au=[],rs=-1;function Yi(t){return{current:t}}function Lt(t){0>rs||(t.current=au[rs],au[rs]=null,rs--)}function Rt(t,i){rs++,au[rs]=t.current,t.current=i}var Ki={},an=Yi(Ki),En=Yi(!1),Er=Ki;function ss(t,i){var s=t.type.contextTypes;if(!s)return Ki;var l=t.stateNode;if(l&&l.__reactInternalMemoizedUnmaskedChildContext===i)return l.__reactInternalMemoizedMaskedChildContext;var c={},h;for(h in s)c[h]=i[h];return l&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=i,t.__reactInternalMemoizedMaskedChildContext=c),c}function Tn(t){return t=t.childContextTypes,t!=null}function oa(){Lt(En),Lt(an)}function od(t,i,s){if(an.current!==Ki)throw Error(n(168));Rt(an,i),Rt(En,s)}function ad(t,i,s){var l=t.stateNode;if(i=i.childContextTypes,typeof l.getChildContext!="function")return s;l=l.getChildContext();for(var c in l)if(!(c in i))throw Error(n(108,pe(t)||"Unknown",c));return ae({},s,l)}function aa(t){return t=(t=t.stateNode)&&t.__reactInternalMemoizedMergedChildContext||Ki,Er=an.current,Rt(an,t),Rt(En,En.current),!0}function ld(t,i,s){var l=t.stateNode;if(!l)throw Error(n(169));s?(t=ad(t,i,Er),l.__reactInternalMemoizedMergedChildContext=t,Lt(En),Lt(an),Rt(an,t)):Lt(En),Rt(En,s)}var Ei=null,la=!1,lu=!1;function ud(t){Ei===null?Ei=[t]:Ei.push(t)}function t_(t){la=!0,ud(t)}function $i(){if(!lu&&Ei!==null){lu=!0;var t=0,i=Tt;try{var s=Ei;for(Tt=1;t<s.length;t++){var l=s[t];do l=l(!0);while(l!==null)}Ei=null,la=!1}catch(c){throw Ei!==null&&(Ei=Ei.slice(t+1)),we(Ye,$i),c}finally{Tt=i,lu=!1}}return null}var os=[],as=0,ua=null,ca=0,Hn=[],Vn=0,Tr=null,Ti=1,wi="";function wr(t,i){os[as++]=ca,os[as++]=ua,ua=t,ca=i}function cd(t,i,s){Hn[Vn++]=Ti,Hn[Vn++]=wi,Hn[Vn++]=Tr,Tr=t;var l=Ti;t=wi;var c=32-ut(l)-1;l&=~(1<<c),s+=1;var h=32-ut(i)+c;if(30<h){var E=c-c%5;h=(l&(1<<E)-1).toString(32),l>>=E,c-=E,Ti=1<<32-ut(i)+c|s<<c|l,wi=h+t}else Ti=1<<h|s<<c|l,wi=t}function uu(t){t.return!==null&&(wr(t,1),cd(t,1,0))}function cu(t){for(;t===ua;)ua=os[--as],os[as]=null,ca=os[--as],os[as]=null;for(;t===Tr;)Tr=Hn[--Vn],Hn[Vn]=null,wi=Hn[--Vn],Hn[Vn]=null,Ti=Hn[--Vn],Hn[Vn]=null}var Fn=null,On=null,It=!1,Qn=null;function fd(t,i){var s=jn(5,null,null,0);s.elementType="DELETED",s.stateNode=i,s.return=t,i=t.deletions,i===null?(t.deletions=[s],t.flags|=16):i.push(s)}function dd(t,i){switch(t.tag){case 5:var s=t.type;return i=i.nodeType!==1||s.toLowerCase()!==i.nodeName.toLowerCase()?null:i,i!==null?(t.stateNode=i,Fn=t,On=qi(i.firstChild),!0):!1;case 6:return i=t.pendingProps===""||i.nodeType!==3?null:i,i!==null?(t.stateNode=i,Fn=t,On=null,!0):!1;case 13:return i=i.nodeType!==8?null:i,i!==null?(s=Tr!==null?{id:Ti,overflow:wi}:null,t.memoizedState={dehydrated:i,treeContext:s,retryLane:1073741824},s=jn(18,null,null,0),s.stateNode=i,s.return=t,t.child=s,Fn=t,On=null,!0):!1;default:return!1}}function fu(t){return(t.mode&1)!==0&&(t.flags&128)===0}function du(t){if(It){var i=On;if(i){var s=i;if(!dd(t,i)){if(fu(t))throw Error(n(418));i=qi(s.nextSibling);var l=Fn;i&&dd(t,i)?fd(l,s):(t.flags=t.flags&-4097|2,It=!1,Fn=t)}}else{if(fu(t))throw Error(n(418));t.flags=t.flags&-4097|2,It=!1,Fn=t}}}function hd(t){for(t=t.return;t!==null&&t.tag!==5&&t.tag!==3&&t.tag!==13;)t=t.return;Fn=t}function fa(t){if(t!==Fn)return!1;if(!It)return hd(t),It=!0,!1;var i;if((i=t.tag!==3)&&!(i=t.tag!==5)&&(i=t.type,i=i!=="head"&&i!=="body"&&!iu(t.type,t.memoizedProps)),i&&(i=On)){if(fu(t))throw pd(),Error(n(418));for(;i;)fd(t,i),i=qi(i.nextSibling)}if(hd(t),t.tag===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(n(317));e:{for(t=t.nextSibling,i=0;t;){if(t.nodeType===8){var s=t.data;if(s==="/$"){if(i===0){On=qi(t.nextSibling);break e}i--}else s!=="$"&&s!=="$!"&&s!=="$?"||i++}t=t.nextSibling}On=null}}else On=Fn?qi(t.stateNode.nextSibling):null;return!0}function pd(){for(var t=On;t;)t=qi(t.nextSibling)}function ls(){On=Fn=null,It=!1}function hu(t){Qn===null?Qn=[t]:Qn.push(t)}var n_=L.ReactCurrentBatchConfig;function go(t,i,s){if(t=s.ref,t!==null&&typeof t!="function"&&typeof t!="object"){if(s._owner){if(s=s._owner,s){if(s.tag!==1)throw Error(n(309));var l=s.stateNode}if(!l)throw Error(n(147,t));var c=l,h=""+t;return i!==null&&i.ref!==null&&typeof i.ref=="function"&&i.ref._stringRef===h?i.ref:(i=function(E){var D=c.refs;E===null?delete D[h]:D[h]=E},i._stringRef=h,i)}if(typeof t!="string")throw Error(n(284));if(!s._owner)throw Error(n(290,t))}return t}function da(t,i){throw t=Object.prototype.toString.call(i),Error(n(31,t==="[object Object]"?"object with keys {"+Object.keys(i).join(", ")+"}":t))}function md(t){var i=t._init;return i(t._payload)}function gd(t){function i(Y,G){if(t){var $=Y.deletions;$===null?(Y.deletions=[G],Y.flags|=16):$.push(G)}}function s(Y,G){if(!t)return null;for(;G!==null;)i(Y,G),G=G.sibling;return null}function l(Y,G){for(Y=new Map;G!==null;)G.key!==null?Y.set(G.key,G):Y.set(G.index,G),G=G.sibling;return Y}function c(Y,G){return Y=rr(Y,G),Y.index=0,Y.sibling=null,Y}function h(Y,G,$){return Y.index=$,t?($=Y.alternate,$!==null?($=$.index,$<G?(Y.flags|=2,G):$):(Y.flags|=2,G)):(Y.flags|=1048576,G)}function E(Y){return t&&Y.alternate===null&&(Y.flags|=2),Y}function D(Y,G,$,Te){return G===null||G.tag!==6?(G=rc($,Y.mode,Te),G.return=Y,G):(G=c(G,$),G.return=Y,G)}function k(Y,G,$,Te){var Xe=$.type;return Xe===F?Se(Y,G,$.props.children,Te,$.key):G!==null&&(G.elementType===Xe||typeof Xe=="object"&&Xe!==null&&Xe.$$typeof===Z&&md(Xe)===G.type)?(Te=c(G,$.props),Te.ref=go(Y,G,$),Te.return=Y,Te):(Te=Fa($.type,$.key,$.props,null,Y.mode,Te),Te.ref=go(Y,G,$),Te.return=Y,Te)}function ne(Y,G,$,Te){return G===null||G.tag!==4||G.stateNode.containerInfo!==$.containerInfo||G.stateNode.implementation!==$.implementation?(G=sc($,Y.mode,Te),G.return=Y,G):(G=c(G,$.children||[]),G.return=Y,G)}function Se(Y,G,$,Te,Xe){return G===null||G.tag!==7?(G=Nr($,Y.mode,Te,Xe),G.return=Y,G):(G=c(G,$),G.return=Y,G)}function Me(Y,G,$){if(typeof G=="string"&&G!==""||typeof G=="number")return G=rc(""+G,Y.mode,$),G.return=Y,G;if(typeof G=="object"&&G!==null){switch(G.$$typeof){case Q:return $=Fa(G.type,G.key,G.props,null,Y.mode,$),$.ref=go(Y,null,G),$.return=Y,$;case O:return G=sc(G,Y.mode,$),G.return=Y,G;case Z:var Te=G._init;return Me(Y,Te(G._payload),$)}if(N(G)||fe(G))return G=Nr(G,Y.mode,$,null),G.return=Y,G;da(Y,G)}return null}function _e(Y,G,$,Te){var Xe=G!==null?G.key:null;if(typeof $=="string"&&$!==""||typeof $=="number")return Xe!==null?null:D(Y,G,""+$,Te);if(typeof $=="object"&&$!==null){switch($.$$typeof){case Q:return $.key===Xe?k(Y,G,$,Te):null;case O:return $.key===Xe?ne(Y,G,$,Te):null;case Z:return Xe=$._init,_e(Y,G,Xe($._payload),Te)}if(N($)||fe($))return Xe!==null?null:Se(Y,G,$,Te,null);da(Y,$)}return null}function Ie(Y,G,$,Te,Xe){if(typeof Te=="string"&&Te!==""||typeof Te=="number")return Y=Y.get($)||null,D(G,Y,""+Te,Xe);if(typeof Te=="object"&&Te!==null){switch(Te.$$typeof){case Q:return Y=Y.get(Te.key===null?$:Te.key)||null,k(G,Y,Te,Xe);case O:return Y=Y.get(Te.key===null?$:Te.key)||null,ne(G,Y,Te,Xe);case Z:var Ze=Te._init;return Ie(Y,G,$,Ze(Te._payload),Xe)}if(N(Te)||fe(Te))return Y=Y.get($)||null,Se(G,Y,Te,Xe,null);da(G,Te)}return null}function He(Y,G,$,Te){for(var Xe=null,Ze=null,Qe=G,rt=G=0,Qt=null;Qe!==null&&rt<$.length;rt++){Qe.index>rt?(Qt=Qe,Qe=null):Qt=Qe.sibling;var Mt=_e(Y,Qe,$[rt],Te);if(Mt===null){Qe===null&&(Qe=Qt);break}t&&Qe&&Mt.alternate===null&&i(Y,Qe),G=h(Mt,G,rt),Ze===null?Xe=Mt:Ze.sibling=Mt,Ze=Mt,Qe=Qt}if(rt===$.length)return s(Y,Qe),It&&wr(Y,rt),Xe;if(Qe===null){for(;rt<$.length;rt++)Qe=Me(Y,$[rt],Te),Qe!==null&&(G=h(Qe,G,rt),Ze===null?Xe=Qe:Ze.sibling=Qe,Ze=Qe);return It&&wr(Y,rt),Xe}for(Qe=l(Y,Qe);rt<$.length;rt++)Qt=Ie(Qe,Y,rt,$[rt],Te),Qt!==null&&(t&&Qt.alternate!==null&&Qe.delete(Qt.key===null?rt:Qt.key),G=h(Qt,G,rt),Ze===null?Xe=Qt:Ze.sibling=Qt,Ze=Qt);return t&&Qe.forEach(function(sr){return i(Y,sr)}),It&&wr(Y,rt),Xe}function Ge(Y,G,$,Te){var Xe=fe($);if(typeof Xe!="function")throw Error(n(150));if($=Xe.call($),$==null)throw Error(n(151));for(var Ze=Xe=null,Qe=G,rt=G=0,Qt=null,Mt=$.next();Qe!==null&&!Mt.done;rt++,Mt=$.next()){Qe.index>rt?(Qt=Qe,Qe=null):Qt=Qe.sibling;var sr=_e(Y,Qe,Mt.value,Te);if(sr===null){Qe===null&&(Qe=Qt);break}t&&Qe&&sr.alternate===null&&i(Y,Qe),G=h(sr,G,rt),Ze===null?Xe=sr:Ze.sibling=sr,Ze=sr,Qe=Qt}if(Mt.done)return s(Y,Qe),It&&wr(Y,rt),Xe;if(Qe===null){for(;!Mt.done;rt++,Mt=$.next())Mt=Me(Y,Mt.value,Te),Mt!==null&&(G=h(Mt,G,rt),Ze===null?Xe=Mt:Ze.sibling=Mt,Ze=Mt);return It&&wr(Y,rt),Xe}for(Qe=l(Y,Qe);!Mt.done;rt++,Mt=$.next())Mt=Ie(Qe,Y,rt,Mt.value,Te),Mt!==null&&(t&&Mt.alternate!==null&&Qe.delete(Mt.key===null?rt:Mt.key),G=h(Mt,G,rt),Ze===null?Xe=Mt:Ze.sibling=Mt,Ze=Mt);return t&&Qe.forEach(function(I_){return i(Y,I_)}),It&&wr(Y,rt),Xe}function Vt(Y,G,$,Te){if(typeof $=="object"&&$!==null&&$.type===F&&$.key===null&&($=$.props.children),typeof $=="object"&&$!==null){switch($.$$typeof){case Q:e:{for(var Xe=$.key,Ze=G;Ze!==null;){if(Ze.key===Xe){if(Xe=$.type,Xe===F){if(Ze.tag===7){s(Y,Ze.sibling),G=c(Ze,$.props.children),G.return=Y,Y=G;break e}}else if(Ze.elementType===Xe||typeof Xe=="object"&&Xe!==null&&Xe.$$typeof===Z&&md(Xe)===Ze.type){s(Y,Ze.sibling),G=c(Ze,$.props),G.ref=go(Y,Ze,$),G.return=Y,Y=G;break e}s(Y,Ze);break}else i(Y,Ze);Ze=Ze.sibling}$.type===F?(G=Nr($.props.children,Y.mode,Te,$.key),G.return=Y,Y=G):(Te=Fa($.type,$.key,$.props,null,Y.mode,Te),Te.ref=go(Y,G,$),Te.return=Y,Y=Te)}return E(Y);case O:e:{for(Ze=$.key;G!==null;){if(G.key===Ze)if(G.tag===4&&G.stateNode.containerInfo===$.containerInfo&&G.stateNode.implementation===$.implementation){s(Y,G.sibling),G=c(G,$.children||[]),G.return=Y,Y=G;break e}else{s(Y,G);break}else i(Y,G);G=G.sibling}G=sc($,Y.mode,Te),G.return=Y,Y=G}return E(Y);case Z:return Ze=$._init,Vt(Y,G,Ze($._payload),Te)}if(N($))return He(Y,G,$,Te);if(fe($))return Ge(Y,G,$,Te);da(Y,$)}return typeof $=="string"&&$!==""||typeof $=="number"?($=""+$,G!==null&&G.tag===6?(s(Y,G.sibling),G=c(G,$),G.return=Y,Y=G):(s(Y,G),G=rc($,Y.mode,Te),G.return=Y,Y=G),E(Y)):s(Y,G)}return Vt}var us=gd(!0),_d=gd(!1),ha=Yi(null),pa=null,cs=null,pu=null;function mu(){pu=cs=pa=null}function gu(t){var i=ha.current;Lt(ha),t._currentValue=i}function _u(t,i,s){for(;t!==null;){var l=t.alternate;if((t.childLanes&i)!==i?(t.childLanes|=i,l!==null&&(l.childLanes|=i)):l!==null&&(l.childLanes&i)!==i&&(l.childLanes|=i),t===s)break;t=t.return}}function fs(t,i){pa=t,pu=cs=null,t=t.dependencies,t!==null&&t.firstContext!==null&&((t.lanes&i)!==0&&(wn=!0),t.firstContext=null)}function Gn(t){var i=t._currentValue;if(pu!==t)if(t={context:t,memoizedValue:i,next:null},cs===null){if(pa===null)throw Error(n(308));cs=t,pa.dependencies={lanes:0,firstContext:t}}else cs=cs.next=t;return i}var Ar=null;function vu(t){Ar===null?Ar=[t]:Ar.push(t)}function vd(t,i,s,l){var c=i.interleaved;return c===null?(s.next=s,vu(i)):(s.next=c.next,c.next=s),i.interleaved=s,Ai(t,l)}function Ai(t,i){t.lanes|=i;var s=t.alternate;for(s!==null&&(s.lanes|=i),s=t,t=t.return;t!==null;)t.childLanes|=i,s=t.alternate,s!==null&&(s.childLanes|=i),s=t,t=t.return;return s.tag===3?s.stateNode:null}var Zi=!1;function xu(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function xd(t,i){t=t.updateQueue,i.updateQueue===t&&(i.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,effects:t.effects})}function Ci(t,i){return{eventTime:t,lane:i,tag:0,payload:null,callback:null,next:null}}function Qi(t,i,s){var l=t.updateQueue;if(l===null)return null;if(l=l.shared,(yt&2)!==0){var c=l.pending;return c===null?i.next=i:(i.next=c.next,c.next=i),l.pending=i,Ai(t,s)}return c=l.interleaved,c===null?(i.next=i,vu(l)):(i.next=c.next,c.next=i),l.interleaved=i,Ai(t,s)}function ma(t,i,s){if(i=i.updateQueue,i!==null&&(i=i.shared,(s&4194240)!==0)){var l=i.lanes;l&=t.pendingLanes,s|=l,i.lanes=s,Nl(t,s)}}function Sd(t,i){var s=t.updateQueue,l=t.alternate;if(l!==null&&(l=l.updateQueue,s===l)){var c=null,h=null;if(s=s.firstBaseUpdate,s!==null){do{var E={eventTime:s.eventTime,lane:s.lane,tag:s.tag,payload:s.payload,callback:s.callback,next:null};h===null?c=h=E:h=h.next=E,s=s.next}while(s!==null);h===null?c=h=i:h=h.next=i}else c=h=i;s={baseState:l.baseState,firstBaseUpdate:c,lastBaseUpdate:h,shared:l.shared,effects:l.effects},t.updateQueue=s;return}t=s.lastBaseUpdate,t===null?s.firstBaseUpdate=i:t.next=i,s.lastBaseUpdate=i}function ga(t,i,s,l){var c=t.updateQueue;Zi=!1;var h=c.firstBaseUpdate,E=c.lastBaseUpdate,D=c.shared.pending;if(D!==null){c.shared.pending=null;var k=D,ne=k.next;k.next=null,E===null?h=ne:E.next=ne,E=k;var Se=t.alternate;Se!==null&&(Se=Se.updateQueue,D=Se.lastBaseUpdate,D!==E&&(D===null?Se.firstBaseUpdate=ne:D.next=ne,Se.lastBaseUpdate=k))}if(h!==null){var Me=c.baseState;E=0,Se=ne=k=null,D=h;do{var _e=D.lane,Ie=D.eventTime;if((l&_e)===_e){Se!==null&&(Se=Se.next={eventTime:Ie,lane:0,tag:D.tag,payload:D.payload,callback:D.callback,next:null});e:{var He=t,Ge=D;switch(_e=i,Ie=s,Ge.tag){case 1:if(He=Ge.payload,typeof He=="function"){Me=He.call(Ie,Me,_e);break e}Me=He;break e;case 3:He.flags=He.flags&-65537|128;case 0:if(He=Ge.payload,_e=typeof He=="function"?He.call(Ie,Me,_e):He,_e==null)break e;Me=ae({},Me,_e);break e;case 2:Zi=!0}}D.callback!==null&&D.lane!==0&&(t.flags|=64,_e=c.effects,_e===null?c.effects=[D]:_e.push(D))}else Ie={eventTime:Ie,lane:_e,tag:D.tag,payload:D.payload,callback:D.callback,next:null},Se===null?(ne=Se=Ie,k=Me):Se=Se.next=Ie,E|=_e;if(D=D.next,D===null){if(D=c.shared.pending,D===null)break;_e=D,D=_e.next,_e.next=null,c.lastBaseUpdate=_e,c.shared.pending=null}}while(!0);if(Se===null&&(k=Me),c.baseState=k,c.firstBaseUpdate=ne,c.lastBaseUpdate=Se,i=c.shared.interleaved,i!==null){c=i;do E|=c.lane,c=c.next;while(c!==i)}else h===null&&(c.shared.lanes=0);Pr|=E,t.lanes=E,t.memoizedState=Me}}function yd(t,i,s){if(t=i.effects,i.effects=null,t!==null)for(i=0;i<t.length;i++){var l=t[i],c=l.callback;if(c!==null){if(l.callback=null,l=s,typeof c!="function")throw Error(n(191,c));c.call(l)}}}var _o={},ci=Yi(_o),vo=Yi(_o),xo=Yi(_o);function Cr(t){if(t===_o)throw Error(n(174));return t}function Su(t,i){switch(Rt(xo,i),Rt(vo,t),Rt(ci,_o),t=i.nodeType,t){case 9:case 11:i=(i=i.documentElement)?i.namespaceURI:Ae(null,"");break;default:t=t===8?i.parentNode:i,i=t.namespaceURI||null,t=t.tagName,i=Ae(i,t)}Lt(ci),Rt(ci,i)}function ds(){Lt(ci),Lt(vo),Lt(xo)}function Md(t){Cr(xo.current);var i=Cr(ci.current),s=Ae(i,t.type);i!==s&&(Rt(vo,t),Rt(ci,s))}function yu(t){vo.current===t&&(Lt(ci),Lt(vo))}var Ot=Yi(0);function _a(t){for(var i=t;i!==null;){if(i.tag===13){var s=i.memoizedState;if(s!==null&&(s=s.dehydrated,s===null||s.data==="$?"||s.data==="$!"))return i}else if(i.tag===19&&i.memoizedProps.revealOrder!==void 0){if((i.flags&128)!==0)return i}else if(i.child!==null){i.child.return=i,i=i.child;continue}if(i===t)break;for(;i.sibling===null;){if(i.return===null||i.return===t)return null;i=i.return}i.sibling.return=i.return,i=i.sibling}return null}var Mu=[];function Eu(){for(var t=0;t<Mu.length;t++)Mu[t]._workInProgressVersionPrimary=null;Mu.length=0}var va=L.ReactCurrentDispatcher,Tu=L.ReactCurrentBatchConfig,Rr=0,kt=null,jt=null,$t=null,xa=!1,So=!1,yo=0,i_=0;function ln(){throw Error(n(321))}function wu(t,i){if(i===null)return!1;for(var s=0;s<i.length&&s<t.length;s++)if(!Zn(t[s],i[s]))return!1;return!0}function Au(t,i,s,l,c,h){if(Rr=h,kt=i,i.memoizedState=null,i.updateQueue=null,i.lanes=0,va.current=t===null||t.memoizedState===null?a_:l_,t=s(l,c),So){h=0;do{if(So=!1,yo=0,25<=h)throw Error(n(301));h+=1,$t=jt=null,i.updateQueue=null,va.current=u_,t=s(l,c)}while(So)}if(va.current=Ma,i=jt!==null&&jt.next!==null,Rr=0,$t=jt=kt=null,xa=!1,i)throw Error(n(300));return t}function Cu(){var t=yo!==0;return yo=0,t}function fi(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return $t===null?kt.memoizedState=$t=t:$t=$t.next=t,$t}function Wn(){if(jt===null){var t=kt.alternate;t=t!==null?t.memoizedState:null}else t=jt.next;var i=$t===null?kt.memoizedState:$t.next;if(i!==null)$t=i,jt=t;else{if(t===null)throw Error(n(310));jt=t,t={memoizedState:jt.memoizedState,baseState:jt.baseState,baseQueue:jt.baseQueue,queue:jt.queue,next:null},$t===null?kt.memoizedState=$t=t:$t=$t.next=t}return $t}function Mo(t,i){return typeof i=="function"?i(t):i}function Ru(t){var i=Wn(),s=i.queue;if(s===null)throw Error(n(311));s.lastRenderedReducer=t;var l=jt,c=l.baseQueue,h=s.pending;if(h!==null){if(c!==null){var E=c.next;c.next=h.next,h.next=E}l.baseQueue=c=h,s.pending=null}if(c!==null){h=c.next,l=l.baseState;var D=E=null,k=null,ne=h;do{var Se=ne.lane;if((Rr&Se)===Se)k!==null&&(k=k.next={lane:0,action:ne.action,hasEagerState:ne.hasEagerState,eagerState:ne.eagerState,next:null}),l=ne.hasEagerState?ne.eagerState:t(l,ne.action);else{var Me={lane:Se,action:ne.action,hasEagerState:ne.hasEagerState,eagerState:ne.eagerState,next:null};k===null?(D=k=Me,E=l):k=k.next=Me,kt.lanes|=Se,Pr|=Se}ne=ne.next}while(ne!==null&&ne!==h);k===null?E=l:k.next=D,Zn(l,i.memoizedState)||(wn=!0),i.memoizedState=l,i.baseState=E,i.baseQueue=k,s.lastRenderedState=l}if(t=s.interleaved,t!==null){c=t;do h=c.lane,kt.lanes|=h,Pr|=h,c=c.next;while(c!==t)}else c===null&&(s.lanes=0);return[i.memoizedState,s.dispatch]}function Pu(t){var i=Wn(),s=i.queue;if(s===null)throw Error(n(311));s.lastRenderedReducer=t;var l=s.dispatch,c=s.pending,h=i.memoizedState;if(c!==null){s.pending=null;var E=c=c.next;do h=t(h,E.action),E=E.next;while(E!==c);Zn(h,i.memoizedState)||(wn=!0),i.memoizedState=h,i.baseQueue===null&&(i.baseState=h),s.lastRenderedState=h}return[h,l]}function Ed(){}function Td(t,i){var s=kt,l=Wn(),c=i(),h=!Zn(l.memoizedState,c);if(h&&(l.memoizedState=c,wn=!0),l=l.queue,bu(Cd.bind(null,s,l,t),[t]),l.getSnapshot!==i||h||$t!==null&&$t.memoizedState.tag&1){if(s.flags|=2048,Eo(9,Ad.bind(null,s,l,c,i),void 0,null),Zt===null)throw Error(n(349));(Rr&30)!==0||wd(s,i,c)}return c}function wd(t,i,s){t.flags|=16384,t={getSnapshot:i,value:s},i=kt.updateQueue,i===null?(i={lastEffect:null,stores:null},kt.updateQueue=i,i.stores=[t]):(s=i.stores,s===null?i.stores=[t]:s.push(t))}function Ad(t,i,s,l){i.value=s,i.getSnapshot=l,Rd(i)&&Pd(t)}function Cd(t,i,s){return s(function(){Rd(i)&&Pd(t)})}function Rd(t){var i=t.getSnapshot;t=t.value;try{var s=i();return!Zn(t,s)}catch{return!0}}function Pd(t){var i=Ai(t,1);i!==null&&ni(i,t,1,-1)}function bd(t){var i=fi();return typeof t=="function"&&(t=t()),i.memoizedState=i.baseState=t,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:Mo,lastRenderedState:t},i.queue=t,t=t.dispatch=o_.bind(null,kt,t),[i.memoizedState,t]}function Eo(t,i,s,l){return t={tag:t,create:i,destroy:s,deps:l,next:null},i=kt.updateQueue,i===null?(i={lastEffect:null,stores:null},kt.updateQueue=i,i.lastEffect=t.next=t):(s=i.lastEffect,s===null?i.lastEffect=t.next=t:(l=s.next,s.next=t,t.next=l,i.lastEffect=t)),t}function Ld(){return Wn().memoizedState}function Sa(t,i,s,l){var c=fi();kt.flags|=t,c.memoizedState=Eo(1|i,s,void 0,l===void 0?null:l)}function ya(t,i,s,l){var c=Wn();l=l===void 0?null:l;var h=void 0;if(jt!==null){var E=jt.memoizedState;if(h=E.destroy,l!==null&&wu(l,E.deps)){c.memoizedState=Eo(i,s,h,l);return}}kt.flags|=t,c.memoizedState=Eo(1|i,s,h,l)}function Dd(t,i){return Sa(8390656,8,t,i)}function bu(t,i){return ya(2048,8,t,i)}function Nd(t,i){return ya(4,2,t,i)}function Ud(t,i){return ya(4,4,t,i)}function Id(t,i){if(typeof i=="function")return t=t(),i(t),function(){i(null)};if(i!=null)return t=t(),i.current=t,function(){i.current=null}}function Fd(t,i,s){return s=s!=null?s.concat([t]):null,ya(4,4,Id.bind(null,i,t),s)}function Lu(){}function Od(t,i){var s=Wn();i=i===void 0?null:i;var l=s.memoizedState;return l!==null&&i!==null&&wu(i,l[1])?l[0]:(s.memoizedState=[t,i],t)}function kd(t,i){var s=Wn();i=i===void 0?null:i;var l=s.memoizedState;return l!==null&&i!==null&&wu(i,l[1])?l[0]:(t=t(),s.memoizedState=[t,i],t)}function Bd(t,i,s){return(Rr&21)===0?(t.baseState&&(t.baseState=!1,wn=!0),t.memoizedState=s):(Zn(s,i)||(s=$s(),kt.lanes|=s,Pr|=s,t.baseState=!0),i)}function r_(t,i){var s=Tt;Tt=s!==0&&4>s?s:4,t(!0);var l=Tu.transition;Tu.transition={};try{t(!1),i()}finally{Tt=s,Tu.transition=l}}function zd(){return Wn().memoizedState}function s_(t,i,s){var l=nr(t);if(s={lane:l,action:s,hasEagerState:!1,eagerState:null,next:null},Hd(t))Vd(i,s);else if(s=vd(t,i,s,l),s!==null){var c=vn();ni(s,t,l,c),Gd(s,i,l)}}function o_(t,i,s){var l=nr(t),c={lane:l,action:s,hasEagerState:!1,eagerState:null,next:null};if(Hd(t))Vd(i,c);else{var h=t.alternate;if(t.lanes===0&&(h===null||h.lanes===0)&&(h=i.lastRenderedReducer,h!==null))try{var E=i.lastRenderedState,D=h(E,s);if(c.hasEagerState=!0,c.eagerState=D,Zn(D,E)){var k=i.interleaved;k===null?(c.next=c,vu(i)):(c.next=k.next,k.next=c),i.interleaved=c;return}}catch{}finally{}s=vd(t,i,c,l),s!==null&&(c=vn(),ni(s,t,l,c),Gd(s,i,l))}}function Hd(t){var i=t.alternate;return t===kt||i!==null&&i===kt}function Vd(t,i){So=xa=!0;var s=t.pending;s===null?i.next=i:(i.next=s.next,s.next=i),t.pending=i}function Gd(t,i,s){if((s&4194240)!==0){var l=i.lanes;l&=t.pendingLanes,s|=l,i.lanes=s,Nl(t,s)}}var Ma={readContext:Gn,useCallback:ln,useContext:ln,useEffect:ln,useImperativeHandle:ln,useInsertionEffect:ln,useLayoutEffect:ln,useMemo:ln,useReducer:ln,useRef:ln,useState:ln,useDebugValue:ln,useDeferredValue:ln,useTransition:ln,useMutableSource:ln,useSyncExternalStore:ln,useId:ln,unstable_isNewReconciler:!1},a_={readContext:Gn,useCallback:function(t,i){return fi().memoizedState=[t,i===void 0?null:i],t},useContext:Gn,useEffect:Dd,useImperativeHandle:function(t,i,s){return s=s!=null?s.concat([t]):null,Sa(4194308,4,Id.bind(null,i,t),s)},useLayoutEffect:function(t,i){return Sa(4194308,4,t,i)},useInsertionEffect:function(t,i){return Sa(4,2,t,i)},useMemo:function(t,i){var s=fi();return i=i===void 0?null:i,t=t(),s.memoizedState=[t,i],t},useReducer:function(t,i,s){var l=fi();return i=s!==void 0?s(i):i,l.memoizedState=l.baseState=i,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:i},l.queue=t,t=t.dispatch=s_.bind(null,kt,t),[l.memoizedState,t]},useRef:function(t){var i=fi();return t={current:t},i.memoizedState=t},useState:bd,useDebugValue:Lu,useDeferredValue:function(t){return fi().memoizedState=t},useTransition:function(){var t=bd(!1),i=t[0];return t=r_.bind(null,t[1]),fi().memoizedState=t,[i,t]},useMutableSource:function(){},useSyncExternalStore:function(t,i,s){var l=kt,c=fi();if(It){if(s===void 0)throw Error(n(407));s=s()}else{if(s=i(),Zt===null)throw Error(n(349));(Rr&30)!==0||wd(l,i,s)}c.memoizedState=s;var h={value:s,getSnapshot:i};return c.queue=h,Dd(Cd.bind(null,l,h,t),[t]),l.flags|=2048,Eo(9,Ad.bind(null,l,h,s,i),void 0,null),s},useId:function(){var t=fi(),i=Zt.identifierPrefix;if(It){var s=wi,l=Ti;s=(l&~(1<<32-ut(l)-1)).toString(32)+s,i=":"+i+"R"+s,s=yo++,0<s&&(i+="H"+s.toString(32)),i+=":"}else s=i_++,i=":"+i+"r"+s.toString(32)+":";return t.memoizedState=i},unstable_isNewReconciler:!1},l_={readContext:Gn,useCallback:Od,useContext:Gn,useEffect:bu,useImperativeHandle:Fd,useInsertionEffect:Nd,useLayoutEffect:Ud,useMemo:kd,useReducer:Ru,useRef:Ld,useState:function(){return Ru(Mo)},useDebugValue:Lu,useDeferredValue:function(t){var i=Wn();return Bd(i,jt.memoizedState,t)},useTransition:function(){var t=Ru(Mo)[0],i=Wn().memoizedState;return[t,i]},useMutableSource:Ed,useSyncExternalStore:Td,useId:zd,unstable_isNewReconciler:!1},u_={readContext:Gn,useCallback:Od,useContext:Gn,useEffect:bu,useImperativeHandle:Fd,useInsertionEffect:Nd,useLayoutEffect:Ud,useMemo:kd,useReducer:Pu,useRef:Ld,useState:function(){return Pu(Mo)},useDebugValue:Lu,useDeferredValue:function(t){var i=Wn();return jt===null?i.memoizedState=t:Bd(i,jt.memoizedState,t)},useTransition:function(){var t=Pu(Mo)[0],i=Wn().memoizedState;return[t,i]},useMutableSource:Ed,useSyncExternalStore:Td,useId:zd,unstable_isNewReconciler:!1};function Jn(t,i){if(t&&t.defaultProps){i=ae({},i),t=t.defaultProps;for(var s in t)i[s]===void 0&&(i[s]=t[s]);return i}return i}function Du(t,i,s,l){i=t.memoizedState,s=s(l,i),s=s==null?i:ae({},i,s),t.memoizedState=s,t.lanes===0&&(t.updateQueue.baseState=s)}var Ea={isMounted:function(t){return(t=t._reactInternals)?Si(t)===t:!1},enqueueSetState:function(t,i,s){t=t._reactInternals;var l=vn(),c=nr(t),h=Ci(l,c);h.payload=i,s!=null&&(h.callback=s),i=Qi(t,h,c),i!==null&&(ni(i,t,c,l),ma(i,t,c))},enqueueReplaceState:function(t,i,s){t=t._reactInternals;var l=vn(),c=nr(t),h=Ci(l,c);h.tag=1,h.payload=i,s!=null&&(h.callback=s),i=Qi(t,h,c),i!==null&&(ni(i,t,c,l),ma(i,t,c))},enqueueForceUpdate:function(t,i){t=t._reactInternals;var s=vn(),l=nr(t),c=Ci(s,l);c.tag=2,i!=null&&(c.callback=i),i=Qi(t,c,l),i!==null&&(ni(i,t,l,s),ma(i,t,l))}};function Wd(t,i,s,l,c,h,E){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(l,h,E):i.prototype&&i.prototype.isPureReactComponent?!lo(s,l)||!lo(c,h):!0}function Xd(t,i,s){var l=!1,c=Ki,h=i.contextType;return typeof h=="object"&&h!==null?h=Gn(h):(c=Tn(i)?Er:an.current,l=i.contextTypes,h=(l=l!=null)?ss(t,c):Ki),i=new i(s,h),t.memoizedState=i.state!==null&&i.state!==void 0?i.state:null,i.updater=Ea,t.stateNode=i,i._reactInternals=t,l&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=c,t.__reactInternalMemoizedMaskedChildContext=h),i}function jd(t,i,s,l){t=i.state,typeof i.componentWillReceiveProps=="function"&&i.componentWillReceiveProps(s,l),typeof i.UNSAFE_componentWillReceiveProps=="function"&&i.UNSAFE_componentWillReceiveProps(s,l),i.state!==t&&Ea.enqueueReplaceState(i,i.state,null)}function Nu(t,i,s,l){var c=t.stateNode;c.props=s,c.state=t.memoizedState,c.refs={},xu(t);var h=i.contextType;typeof h=="object"&&h!==null?c.context=Gn(h):(h=Tn(i)?Er:an.current,c.context=ss(t,h)),c.state=t.memoizedState,h=i.getDerivedStateFromProps,typeof h=="function"&&(Du(t,i,h,s),c.state=t.memoizedState),typeof i.getDerivedStateFromProps=="function"||typeof c.getSnapshotBeforeUpdate=="function"||typeof c.UNSAFE_componentWillMount!="function"&&typeof c.componentWillMount!="function"||(i=c.state,typeof c.componentWillMount=="function"&&c.componentWillMount(),typeof c.UNSAFE_componentWillMount=="function"&&c.UNSAFE_componentWillMount(),i!==c.state&&Ea.enqueueReplaceState(c,c.state,null),ga(t,s,c,l),c.state=t.memoizedState),typeof c.componentDidMount=="function"&&(t.flags|=4194308)}function hs(t,i){try{var s="",l=i;do s+=ue(l),l=l.return;while(l);var c=s}catch(h){c=`
Error generating stack: `+h.message+`
`+h.stack}return{value:t,source:i,stack:c,digest:null}}function Uu(t,i,s){return{value:t,source:null,stack:s??null,digest:i??null}}function Iu(t,i){try{console.error(i.value)}catch(s){setTimeout(function(){throw s})}}var c_=typeof WeakMap=="function"?WeakMap:Map;function qd(t,i,s){s=Ci(-1,s),s.tag=3,s.payload={element:null};var l=i.value;return s.callback=function(){ba||(ba=!0,$u=l),Iu(t,i)},s}function Yd(t,i,s){s=Ci(-1,s),s.tag=3;var l=t.type.getDerivedStateFromError;if(typeof l=="function"){var c=i.value;s.payload=function(){return l(c)},s.callback=function(){Iu(t,i)}}var h=t.stateNode;return h!==null&&typeof h.componentDidCatch=="function"&&(s.callback=function(){Iu(t,i),typeof l!="function"&&(er===null?er=new Set([this]):er.add(this));var E=i.stack;this.componentDidCatch(i.value,{componentStack:E!==null?E:""})}),s}function Kd(t,i,s){var l=t.pingCache;if(l===null){l=t.pingCache=new c_;var c=new Set;l.set(i,c)}else c=l.get(i),c===void 0&&(c=new Set,l.set(i,c));c.has(s)||(c.add(s),t=T_.bind(null,t,i,s),i.then(t,t))}function $d(t){do{var i;if((i=t.tag===13)&&(i=t.memoizedState,i=i!==null?i.dehydrated!==null:!0),i)return t;t=t.return}while(t!==null);return null}function Zd(t,i,s,l,c){return(t.mode&1)===0?(t===i?t.flags|=65536:(t.flags|=128,s.flags|=131072,s.flags&=-52805,s.tag===1&&(s.alternate===null?s.tag=17:(i=Ci(-1,1),i.tag=2,Qi(s,i,1))),s.lanes|=1),t):(t.flags|=65536,t.lanes=c,t)}var f_=L.ReactCurrentOwner,wn=!1;function _n(t,i,s,l){i.child=t===null?_d(i,null,s,l):us(i,t.child,s,l)}function Qd(t,i,s,l,c){s=s.render;var h=i.ref;return fs(i,c),l=Au(t,i,s,l,h,c),s=Cu(),t!==null&&!wn?(i.updateQueue=t.updateQueue,i.flags&=-2053,t.lanes&=~c,Ri(t,i,c)):(It&&s&&uu(i),i.flags|=1,_n(t,i,l,c),i.child)}function Jd(t,i,s,l,c){if(t===null){var h=s.type;return typeof h=="function"&&!ic(h)&&h.defaultProps===void 0&&s.compare===null&&s.defaultProps===void 0?(i.tag=15,i.type=h,eh(t,i,h,l,c)):(t=Fa(s.type,null,l,i,i.mode,c),t.ref=i.ref,t.return=i,i.child=t)}if(h=t.child,(t.lanes&c)===0){var E=h.memoizedProps;if(s=s.compare,s=s!==null?s:lo,s(E,l)&&t.ref===i.ref)return Ri(t,i,c)}return i.flags|=1,t=rr(h,l),t.ref=i.ref,t.return=i,i.child=t}function eh(t,i,s,l,c){if(t!==null){var h=t.memoizedProps;if(lo(h,l)&&t.ref===i.ref)if(wn=!1,i.pendingProps=l=h,(t.lanes&c)!==0)(t.flags&131072)!==0&&(wn=!0);else return i.lanes=t.lanes,Ri(t,i,c)}return Fu(t,i,s,l,c)}function th(t,i,s){var l=i.pendingProps,c=l.children,h=t!==null?t.memoizedState:null;if(l.mode==="hidden")if((i.mode&1)===0)i.memoizedState={baseLanes:0,cachePool:null,transitions:null},Rt(ms,kn),kn|=s;else{if((s&1073741824)===0)return t=h!==null?h.baseLanes|s:s,i.lanes=i.childLanes=1073741824,i.memoizedState={baseLanes:t,cachePool:null,transitions:null},i.updateQueue=null,Rt(ms,kn),kn|=t,null;i.memoizedState={baseLanes:0,cachePool:null,transitions:null},l=h!==null?h.baseLanes:s,Rt(ms,kn),kn|=l}else h!==null?(l=h.baseLanes|s,i.memoizedState=null):l=s,Rt(ms,kn),kn|=l;return _n(t,i,c,s),i.child}function nh(t,i){var s=i.ref;(t===null&&s!==null||t!==null&&t.ref!==s)&&(i.flags|=512,i.flags|=2097152)}function Fu(t,i,s,l,c){var h=Tn(s)?Er:an.current;return h=ss(i,h),fs(i,c),s=Au(t,i,s,l,h,c),l=Cu(),t!==null&&!wn?(i.updateQueue=t.updateQueue,i.flags&=-2053,t.lanes&=~c,Ri(t,i,c)):(It&&l&&uu(i),i.flags|=1,_n(t,i,s,c),i.child)}function ih(t,i,s,l,c){if(Tn(s)){var h=!0;aa(i)}else h=!1;if(fs(i,c),i.stateNode===null)wa(t,i),Xd(i,s,l),Nu(i,s,l,c),l=!0;else if(t===null){var E=i.stateNode,D=i.memoizedProps;E.props=D;var k=E.context,ne=s.contextType;typeof ne=="object"&&ne!==null?ne=Gn(ne):(ne=Tn(s)?Er:an.current,ne=ss(i,ne));var Se=s.getDerivedStateFromProps,Me=typeof Se=="function"||typeof E.getSnapshotBeforeUpdate=="function";Me||typeof E.UNSAFE_componentWillReceiveProps!="function"&&typeof E.componentWillReceiveProps!="function"||(D!==l||k!==ne)&&jd(i,E,l,ne),Zi=!1;var _e=i.memoizedState;E.state=_e,ga(i,l,E,c),k=i.memoizedState,D!==l||_e!==k||En.current||Zi?(typeof Se=="function"&&(Du(i,s,Se,l),k=i.memoizedState),(D=Zi||Wd(i,s,D,l,_e,k,ne))?(Me||typeof E.UNSAFE_componentWillMount!="function"&&typeof E.componentWillMount!="function"||(typeof E.componentWillMount=="function"&&E.componentWillMount(),typeof E.UNSAFE_componentWillMount=="function"&&E.UNSAFE_componentWillMount()),typeof E.componentDidMount=="function"&&(i.flags|=4194308)):(typeof E.componentDidMount=="function"&&(i.flags|=4194308),i.memoizedProps=l,i.memoizedState=k),E.props=l,E.state=k,E.context=ne,l=D):(typeof E.componentDidMount=="function"&&(i.flags|=4194308),l=!1)}else{E=i.stateNode,xd(t,i),D=i.memoizedProps,ne=i.type===i.elementType?D:Jn(i.type,D),E.props=ne,Me=i.pendingProps,_e=E.context,k=s.contextType,typeof k=="object"&&k!==null?k=Gn(k):(k=Tn(s)?Er:an.current,k=ss(i,k));var Ie=s.getDerivedStateFromProps;(Se=typeof Ie=="function"||typeof E.getSnapshotBeforeUpdate=="function")||typeof E.UNSAFE_componentWillReceiveProps!="function"&&typeof E.componentWillReceiveProps!="function"||(D!==Me||_e!==k)&&jd(i,E,l,k),Zi=!1,_e=i.memoizedState,E.state=_e,ga(i,l,E,c);var He=i.memoizedState;D!==Me||_e!==He||En.current||Zi?(typeof Ie=="function"&&(Du(i,s,Ie,l),He=i.memoizedState),(ne=Zi||Wd(i,s,ne,l,_e,He,k)||!1)?(Se||typeof E.UNSAFE_componentWillUpdate!="function"&&typeof E.componentWillUpdate!="function"||(typeof E.componentWillUpdate=="function"&&E.componentWillUpdate(l,He,k),typeof E.UNSAFE_componentWillUpdate=="function"&&E.UNSAFE_componentWillUpdate(l,He,k)),typeof E.componentDidUpdate=="function"&&(i.flags|=4),typeof E.getSnapshotBeforeUpdate=="function"&&(i.flags|=1024)):(typeof E.componentDidUpdate!="function"||D===t.memoizedProps&&_e===t.memoizedState||(i.flags|=4),typeof E.getSnapshotBeforeUpdate!="function"||D===t.memoizedProps&&_e===t.memoizedState||(i.flags|=1024),i.memoizedProps=l,i.memoizedState=He),E.props=l,E.state=He,E.context=k,l=ne):(typeof E.componentDidUpdate!="function"||D===t.memoizedProps&&_e===t.memoizedState||(i.flags|=4),typeof E.getSnapshotBeforeUpdate!="function"||D===t.memoizedProps&&_e===t.memoizedState||(i.flags|=1024),l=!1)}return Ou(t,i,s,l,h,c)}function Ou(t,i,s,l,c,h){nh(t,i);var E=(i.flags&128)!==0;if(!l&&!E)return c&&ld(i,s,!1),Ri(t,i,h);l=i.stateNode,f_.current=i;var D=E&&typeof s.getDerivedStateFromError!="function"?null:l.render();return i.flags|=1,t!==null&&E?(i.child=us(i,t.child,null,h),i.child=us(i,null,D,h)):_n(t,i,D,h),i.memoizedState=l.state,c&&ld(i,s,!0),i.child}function rh(t){var i=t.stateNode;i.pendingContext?od(t,i.pendingContext,i.pendingContext!==i.context):i.context&&od(t,i.context,!1),Su(t,i.containerInfo)}function sh(t,i,s,l,c){return ls(),hu(c),i.flags|=256,_n(t,i,s,l),i.child}var ku={dehydrated:null,treeContext:null,retryLane:0};function Bu(t){return{baseLanes:t,cachePool:null,transitions:null}}function oh(t,i,s){var l=i.pendingProps,c=Ot.current,h=!1,E=(i.flags&128)!==0,D;if((D=E)||(D=t!==null&&t.memoizedState===null?!1:(c&2)!==0),D?(h=!0,i.flags&=-129):(t===null||t.memoizedState!==null)&&(c|=1),Rt(Ot,c&1),t===null)return du(i),t=i.memoizedState,t!==null&&(t=t.dehydrated,t!==null)?((i.mode&1)===0?i.lanes=1:t.data==="$!"?i.lanes=8:i.lanes=1073741824,null):(E=l.children,t=l.fallback,h?(l=i.mode,h=i.child,E={mode:"hidden",children:E},(l&1)===0&&h!==null?(h.childLanes=0,h.pendingProps=E):h=Oa(E,l,0,null),t=Nr(t,l,s,null),h.return=i,t.return=i,h.sibling=t,i.child=h,i.child.memoizedState=Bu(s),i.memoizedState=ku,t):zu(i,E));if(c=t.memoizedState,c!==null&&(D=c.dehydrated,D!==null))return d_(t,i,E,l,D,c,s);if(h){h=l.fallback,E=i.mode,c=t.child,D=c.sibling;var k={mode:"hidden",children:l.children};return(E&1)===0&&i.child!==c?(l=i.child,l.childLanes=0,l.pendingProps=k,i.deletions=null):(l=rr(c,k),l.subtreeFlags=c.subtreeFlags&14680064),D!==null?h=rr(D,h):(h=Nr(h,E,s,null),h.flags|=2),h.return=i,l.return=i,l.sibling=h,i.child=l,l=h,h=i.child,E=t.child.memoizedState,E=E===null?Bu(s):{baseLanes:E.baseLanes|s,cachePool:null,transitions:E.transitions},h.memoizedState=E,h.childLanes=t.childLanes&~s,i.memoizedState=ku,l}return h=t.child,t=h.sibling,l=rr(h,{mode:"visible",children:l.children}),(i.mode&1)===0&&(l.lanes=s),l.return=i,l.sibling=null,t!==null&&(s=i.deletions,s===null?(i.deletions=[t],i.flags|=16):s.push(t)),i.child=l,i.memoizedState=null,l}function zu(t,i){return i=Oa({mode:"visible",children:i},t.mode,0,null),i.return=t,t.child=i}function Ta(t,i,s,l){return l!==null&&hu(l),us(i,t.child,null,s),t=zu(i,i.pendingProps.children),t.flags|=2,i.memoizedState=null,t}function d_(t,i,s,l,c,h,E){if(s)return i.flags&256?(i.flags&=-257,l=Uu(Error(n(422))),Ta(t,i,E,l)):i.memoizedState!==null?(i.child=t.child,i.flags|=128,null):(h=l.fallback,c=i.mode,l=Oa({mode:"visible",children:l.children},c,0,null),h=Nr(h,c,E,null),h.flags|=2,l.return=i,h.return=i,l.sibling=h,i.child=l,(i.mode&1)!==0&&us(i,t.child,null,E),i.child.memoizedState=Bu(E),i.memoizedState=ku,h);if((i.mode&1)===0)return Ta(t,i,E,null);if(c.data==="$!"){if(l=c.nextSibling&&c.nextSibling.dataset,l)var D=l.dgst;return l=D,h=Error(n(419)),l=Uu(h,l,void 0),Ta(t,i,E,l)}if(D=(E&t.childLanes)!==0,wn||D){if(l=Zt,l!==null){switch(E&-E){case 4:c=2;break;case 16:c=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:c=32;break;case 536870912:c=268435456;break;default:c=0}c=(c&(l.suspendedLanes|E))!==0?0:c,c!==0&&c!==h.retryLane&&(h.retryLane=c,Ai(t,c),ni(l,t,c,-1))}return nc(),l=Uu(Error(n(421))),Ta(t,i,E,l)}return c.data==="$?"?(i.flags|=128,i.child=t.child,i=w_.bind(null,t),c._reactRetry=i,null):(t=h.treeContext,On=qi(c.nextSibling),Fn=i,It=!0,Qn=null,t!==null&&(Hn[Vn++]=Ti,Hn[Vn++]=wi,Hn[Vn++]=Tr,Ti=t.id,wi=t.overflow,Tr=i),i=zu(i,l.children),i.flags|=4096,i)}function ah(t,i,s){t.lanes|=i;var l=t.alternate;l!==null&&(l.lanes|=i),_u(t.return,i,s)}function Hu(t,i,s,l,c){var h=t.memoizedState;h===null?t.memoizedState={isBackwards:i,rendering:null,renderingStartTime:0,last:l,tail:s,tailMode:c}:(h.isBackwards=i,h.rendering=null,h.renderingStartTime=0,h.last=l,h.tail=s,h.tailMode=c)}function lh(t,i,s){var l=i.pendingProps,c=l.revealOrder,h=l.tail;if(_n(t,i,l.children,s),l=Ot.current,(l&2)!==0)l=l&1|2,i.flags|=128;else{if(t!==null&&(t.flags&128)!==0)e:for(t=i.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&ah(t,s,i);else if(t.tag===19)ah(t,s,i);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===i)break e;for(;t.sibling===null;){if(t.return===null||t.return===i)break e;t=t.return}t.sibling.return=t.return,t=t.sibling}l&=1}if(Rt(Ot,l),(i.mode&1)===0)i.memoizedState=null;else switch(c){case"forwards":for(s=i.child,c=null;s!==null;)t=s.alternate,t!==null&&_a(t)===null&&(c=s),s=s.sibling;s=c,s===null?(c=i.child,i.child=null):(c=s.sibling,s.sibling=null),Hu(i,!1,c,s,h);break;case"backwards":for(s=null,c=i.child,i.child=null;c!==null;){if(t=c.alternate,t!==null&&_a(t)===null){i.child=c;break}t=c.sibling,c.sibling=s,s=c,c=t}Hu(i,!0,s,null,h);break;case"together":Hu(i,!1,null,null,void 0);break;default:i.memoizedState=null}return i.child}function wa(t,i){(i.mode&1)===0&&t!==null&&(t.alternate=null,i.alternate=null,i.flags|=2)}function Ri(t,i,s){if(t!==null&&(i.dependencies=t.dependencies),Pr|=i.lanes,(s&i.childLanes)===0)return null;if(t!==null&&i.child!==t.child)throw Error(n(153));if(i.child!==null){for(t=i.child,s=rr(t,t.pendingProps),i.child=s,s.return=i;t.sibling!==null;)t=t.sibling,s=s.sibling=rr(t,t.pendingProps),s.return=i;s.sibling=null}return i.child}function h_(t,i,s){switch(i.tag){case 3:rh(i),ls();break;case 5:Md(i);break;case 1:Tn(i.type)&&aa(i);break;case 4:Su(i,i.stateNode.containerInfo);break;case 10:var l=i.type._context,c=i.memoizedProps.value;Rt(ha,l._currentValue),l._currentValue=c;break;case 13:if(l=i.memoizedState,l!==null)return l.dehydrated!==null?(Rt(Ot,Ot.current&1),i.flags|=128,null):(s&i.child.childLanes)!==0?oh(t,i,s):(Rt(Ot,Ot.current&1),t=Ri(t,i,s),t!==null?t.sibling:null);Rt(Ot,Ot.current&1);break;case 19:if(l=(s&i.childLanes)!==0,(t.flags&128)!==0){if(l)return lh(t,i,s);i.flags|=128}if(c=i.memoizedState,c!==null&&(c.rendering=null,c.tail=null,c.lastEffect=null),Rt(Ot,Ot.current),l)break;return null;case 22:case 23:return i.lanes=0,th(t,i,s)}return Ri(t,i,s)}var uh,Vu,ch,fh;uh=function(t,i){for(var s=i.child;s!==null;){if(s.tag===5||s.tag===6)t.appendChild(s.stateNode);else if(s.tag!==4&&s.child!==null){s.child.return=s,s=s.child;continue}if(s===i)break;for(;s.sibling===null;){if(s.return===null||s.return===i)return;s=s.return}s.sibling.return=s.return,s=s.sibling}},Vu=function(){},ch=function(t,i,s,l){var c=t.memoizedProps;if(c!==l){t=i.stateNode,Cr(ci.current);var h=null;switch(s){case"input":c=mt(t,c),l=mt(t,l),h=[];break;case"select":c=ae({},c,{value:void 0}),l=ae({},l,{value:void 0}),h=[];break;case"textarea":c=re(t,c),l=re(t,l),h=[];break;default:typeof c.onClick!="function"&&typeof l.onClick=="function"&&(t.onclick=ra)}dt(s,l);var E;s=null;for(ne in c)if(!l.hasOwnProperty(ne)&&c.hasOwnProperty(ne)&&c[ne]!=null)if(ne==="style"){var D=c[ne];for(E in D)D.hasOwnProperty(E)&&(s||(s={}),s[E]="")}else ne!=="dangerouslySetInnerHTML"&&ne!=="children"&&ne!=="suppressContentEditableWarning"&&ne!=="suppressHydrationWarning"&&ne!=="autoFocus"&&(a.hasOwnProperty(ne)?h||(h=[]):(h=h||[]).push(ne,null));for(ne in l){var k=l[ne];if(D=c!=null?c[ne]:void 0,l.hasOwnProperty(ne)&&k!==D&&(k!=null||D!=null))if(ne==="style")if(D){for(E in D)!D.hasOwnProperty(E)||k&&k.hasOwnProperty(E)||(s||(s={}),s[E]="");for(E in k)k.hasOwnProperty(E)&&D[E]!==k[E]&&(s||(s={}),s[E]=k[E])}else s||(h||(h=[]),h.push(ne,s)),s=k;else ne==="dangerouslySetInnerHTML"?(k=k?k.__html:void 0,D=D?D.__html:void 0,k!=null&&D!==k&&(h=h||[]).push(ne,k)):ne==="children"?typeof k!="string"&&typeof k!="number"||(h=h||[]).push(ne,""+k):ne!=="suppressContentEditableWarning"&&ne!=="suppressHydrationWarning"&&(a.hasOwnProperty(ne)?(k!=null&&ne==="onScroll"&&bt("scroll",t),h||D===k||(h=[])):(h=h||[]).push(ne,k))}s&&(h=h||[]).push("style",s);var ne=h;(i.updateQueue=ne)&&(i.flags|=4)}},fh=function(t,i,s,l){s!==l&&(i.flags|=4)};function To(t,i){if(!It)switch(t.tailMode){case"hidden":i=t.tail;for(var s=null;i!==null;)i.alternate!==null&&(s=i),i=i.sibling;s===null?t.tail=null:s.sibling=null;break;case"collapsed":s=t.tail;for(var l=null;s!==null;)s.alternate!==null&&(l=s),s=s.sibling;l===null?i||t.tail===null?t.tail=null:t.tail.sibling=null:l.sibling=null}}function un(t){var i=t.alternate!==null&&t.alternate.child===t.child,s=0,l=0;if(i)for(var c=t.child;c!==null;)s|=c.lanes|c.childLanes,l|=c.subtreeFlags&14680064,l|=c.flags&14680064,c.return=t,c=c.sibling;else for(c=t.child;c!==null;)s|=c.lanes|c.childLanes,l|=c.subtreeFlags,l|=c.flags,c.return=t,c=c.sibling;return t.subtreeFlags|=l,t.childLanes=s,i}function p_(t,i,s){var l=i.pendingProps;switch(cu(i),i.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return un(i),null;case 1:return Tn(i.type)&&oa(),un(i),null;case 3:return l=i.stateNode,ds(),Lt(En),Lt(an),Eu(),l.pendingContext&&(l.context=l.pendingContext,l.pendingContext=null),(t===null||t.child===null)&&(fa(i)?i.flags|=4:t===null||t.memoizedState.isDehydrated&&(i.flags&256)===0||(i.flags|=1024,Qn!==null&&(Ju(Qn),Qn=null))),Vu(t,i),un(i),null;case 5:yu(i);var c=Cr(xo.current);if(s=i.type,t!==null&&i.stateNode!=null)ch(t,i,s,l,c),t.ref!==i.ref&&(i.flags|=512,i.flags|=2097152);else{if(!l){if(i.stateNode===null)throw Error(n(166));return un(i),null}if(t=Cr(ci.current),fa(i)){l=i.stateNode,s=i.type;var h=i.memoizedProps;switch(l[ui]=i,l[po]=h,t=(i.mode&1)!==0,s){case"dialog":bt("cancel",l),bt("close",l);break;case"iframe":case"object":case"embed":bt("load",l);break;case"video":case"audio":for(c=0;c<co.length;c++)bt(co[c],l);break;case"source":bt("error",l);break;case"img":case"image":case"link":bt("error",l),bt("load",l);break;case"details":bt("toggle",l);break;case"input":Ve(l,h),bt("invalid",l);break;case"select":l._wrapperState={wasMultiple:!!h.multiple},bt("invalid",l);break;case"textarea":me(l,h),bt("invalid",l)}dt(s,h),c=null;for(var E in h)if(h.hasOwnProperty(E)){var D=h[E];E==="children"?typeof D=="string"?l.textContent!==D&&(h.suppressHydrationWarning!==!0&&ia(l.textContent,D,t),c=["children",D]):typeof D=="number"&&l.textContent!==""+D&&(h.suppressHydrationWarning!==!0&&ia(l.textContent,D,t),c=["children",""+D]):a.hasOwnProperty(E)&&D!=null&&E==="onScroll"&&bt("scroll",l)}switch(s){case"input":z(l),$e(l,h,!0);break;case"textarea":z(l),ve(l);break;case"select":case"option":break;default:typeof h.onClick=="function"&&(l.onclick=ra)}l=c,i.updateQueue=l,l!==null&&(i.flags|=4)}else{E=c.nodeType===9?c:c.ownerDocument,t==="http://www.w3.org/1999/xhtml"&&(t=qe(s)),t==="http://www.w3.org/1999/xhtml"?s==="script"?(t=E.createElement("div"),t.innerHTML="<script><\/script>",t=t.removeChild(t.firstChild)):typeof l.is=="string"?t=E.createElement(s,{is:l.is}):(t=E.createElement(s),s==="select"&&(E=t,l.multiple?E.multiple=!0:l.size&&(E.size=l.size))):t=E.createElementNS(t,s),t[ui]=i,t[po]=l,uh(t,i,!1,!1),i.stateNode=t;e:{switch(E=Pt(s,l),s){case"dialog":bt("cancel",t),bt("close",t),c=l;break;case"iframe":case"object":case"embed":bt("load",t),c=l;break;case"video":case"audio":for(c=0;c<co.length;c++)bt(co[c],t);c=l;break;case"source":bt("error",t),c=l;break;case"img":case"image":case"link":bt("error",t),bt("load",t),c=l;break;case"details":bt("toggle",t),c=l;break;case"input":Ve(t,l),c=mt(t,l),bt("invalid",t);break;case"option":c=l;break;case"select":t._wrapperState={wasMultiple:!!l.multiple},c=ae({},l,{value:void 0}),bt("invalid",t);break;case"textarea":me(t,l),c=re(t,l),bt("invalid",t);break;default:c=l}dt(s,c),D=c;for(h in D)if(D.hasOwnProperty(h)){var k=D[h];h==="style"?De(t,k):h==="dangerouslySetInnerHTML"?(k=k?k.__html:void 0,k!=null&&st(t,k)):h==="children"?typeof k=="string"?(s!=="textarea"||k!=="")&&xe(t,k):typeof k=="number"&&xe(t,""+k):h!=="suppressContentEditableWarning"&&h!=="suppressHydrationWarning"&&h!=="autoFocus"&&(a.hasOwnProperty(h)?k!=null&&h==="onScroll"&&bt("scroll",t):k!=null&&P(t,h,k,E))}switch(s){case"input":z(t),$e(t,l,!1);break;case"textarea":z(t),ve(t);break;case"option":l.value!=null&&t.setAttribute("value",""+Le(l.value));break;case"select":t.multiple=!!l.multiple,h=l.value,h!=null?T(t,!!l.multiple,h,!1):l.defaultValue!=null&&T(t,!!l.multiple,l.defaultValue,!0);break;default:typeof c.onClick=="function"&&(t.onclick=ra)}switch(s){case"button":case"input":case"select":case"textarea":l=!!l.autoFocus;break e;case"img":l=!0;break e;default:l=!1}}l&&(i.flags|=4)}i.ref!==null&&(i.flags|=512,i.flags|=2097152)}return un(i),null;case 6:if(t&&i.stateNode!=null)fh(t,i,t.memoizedProps,l);else{if(typeof l!="string"&&i.stateNode===null)throw Error(n(166));if(s=Cr(xo.current),Cr(ci.current),fa(i)){if(l=i.stateNode,s=i.memoizedProps,l[ui]=i,(h=l.nodeValue!==s)&&(t=Fn,t!==null))switch(t.tag){case 3:ia(l.nodeValue,s,(t.mode&1)!==0);break;case 5:t.memoizedProps.suppressHydrationWarning!==!0&&ia(l.nodeValue,s,(t.mode&1)!==0)}h&&(i.flags|=4)}else l=(s.nodeType===9?s:s.ownerDocument).createTextNode(l),l[ui]=i,i.stateNode=l}return un(i),null;case 13:if(Lt(Ot),l=i.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(It&&On!==null&&(i.mode&1)!==0&&(i.flags&128)===0)pd(),ls(),i.flags|=98560,h=!1;else if(h=fa(i),l!==null&&l.dehydrated!==null){if(t===null){if(!h)throw Error(n(318));if(h=i.memoizedState,h=h!==null?h.dehydrated:null,!h)throw Error(n(317));h[ui]=i}else ls(),(i.flags&128)===0&&(i.memoizedState=null),i.flags|=4;un(i),h=!1}else Qn!==null&&(Ju(Qn),Qn=null),h=!0;if(!h)return i.flags&65536?i:null}return(i.flags&128)!==0?(i.lanes=s,i):(l=l!==null,l!==(t!==null&&t.memoizedState!==null)&&l&&(i.child.flags|=8192,(i.mode&1)!==0&&(t===null||(Ot.current&1)!==0?qt===0&&(qt=3):nc())),i.updateQueue!==null&&(i.flags|=4),un(i),null);case 4:return ds(),Vu(t,i),t===null&&fo(i.stateNode.containerInfo),un(i),null;case 10:return gu(i.type._context),un(i),null;case 17:return Tn(i.type)&&oa(),un(i),null;case 19:if(Lt(Ot),h=i.memoizedState,h===null)return un(i),null;if(l=(i.flags&128)!==0,E=h.rendering,E===null)if(l)To(h,!1);else{if(qt!==0||t!==null&&(t.flags&128)!==0)for(t=i.child;t!==null;){if(E=_a(t),E!==null){for(i.flags|=128,To(h,!1),l=E.updateQueue,l!==null&&(i.updateQueue=l,i.flags|=4),i.subtreeFlags=0,l=s,s=i.child;s!==null;)h=s,t=l,h.flags&=14680066,E=h.alternate,E===null?(h.childLanes=0,h.lanes=t,h.child=null,h.subtreeFlags=0,h.memoizedProps=null,h.memoizedState=null,h.updateQueue=null,h.dependencies=null,h.stateNode=null):(h.childLanes=E.childLanes,h.lanes=E.lanes,h.child=E.child,h.subtreeFlags=0,h.deletions=null,h.memoizedProps=E.memoizedProps,h.memoizedState=E.memoizedState,h.updateQueue=E.updateQueue,h.type=E.type,t=E.dependencies,h.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),s=s.sibling;return Rt(Ot,Ot.current&1|2),i.child}t=t.sibling}h.tail!==null&&Oe()>gs&&(i.flags|=128,l=!0,To(h,!1),i.lanes=4194304)}else{if(!l)if(t=_a(E),t!==null){if(i.flags|=128,l=!0,s=t.updateQueue,s!==null&&(i.updateQueue=s,i.flags|=4),To(h,!0),h.tail===null&&h.tailMode==="hidden"&&!E.alternate&&!It)return un(i),null}else 2*Oe()-h.renderingStartTime>gs&&s!==1073741824&&(i.flags|=128,l=!0,To(h,!1),i.lanes=4194304);h.isBackwards?(E.sibling=i.child,i.child=E):(s=h.last,s!==null?s.sibling=E:i.child=E,h.last=E)}return h.tail!==null?(i=h.tail,h.rendering=i,h.tail=i.sibling,h.renderingStartTime=Oe(),i.sibling=null,s=Ot.current,Rt(Ot,l?s&1|2:s&1),i):(un(i),null);case 22:case 23:return tc(),l=i.memoizedState!==null,t!==null&&t.memoizedState!==null!==l&&(i.flags|=8192),l&&(i.mode&1)!==0?(kn&1073741824)!==0&&(un(i),i.subtreeFlags&6&&(i.flags|=8192)):un(i),null;case 24:return null;case 25:return null}throw Error(n(156,i.tag))}function m_(t,i){switch(cu(i),i.tag){case 1:return Tn(i.type)&&oa(),t=i.flags,t&65536?(i.flags=t&-65537|128,i):null;case 3:return ds(),Lt(En),Lt(an),Eu(),t=i.flags,(t&65536)!==0&&(t&128)===0?(i.flags=t&-65537|128,i):null;case 5:return yu(i),null;case 13:if(Lt(Ot),t=i.memoizedState,t!==null&&t.dehydrated!==null){if(i.alternate===null)throw Error(n(340));ls()}return t=i.flags,t&65536?(i.flags=t&-65537|128,i):null;case 19:return Lt(Ot),null;case 4:return ds(),null;case 10:return gu(i.type._context),null;case 22:case 23:return tc(),null;case 24:return null;default:return null}}var Aa=!1,cn=!1,g_=typeof WeakSet=="function"?WeakSet:Set,ke=null;function ps(t,i){var s=t.ref;if(s!==null)if(typeof s=="function")try{s(null)}catch(l){zt(t,i,l)}else s.current=null}function Gu(t,i,s){try{s()}catch(l){zt(t,i,l)}}var dh=!1;function __(t,i){if(tu=jo,t=Wf(),ql(t)){if("selectionStart"in t)var s={start:t.selectionStart,end:t.selectionEnd};else e:{s=(s=t.ownerDocument)&&s.defaultView||window;var l=s.getSelection&&s.getSelection();if(l&&l.rangeCount!==0){s=l.anchorNode;var c=l.anchorOffset,h=l.focusNode;l=l.focusOffset;try{s.nodeType,h.nodeType}catch{s=null;break e}var E=0,D=-1,k=-1,ne=0,Se=0,Me=t,_e=null;t:for(;;){for(var Ie;Me!==s||c!==0&&Me.nodeType!==3||(D=E+c),Me!==h||l!==0&&Me.nodeType!==3||(k=E+l),Me.nodeType===3&&(E+=Me.nodeValue.length),(Ie=Me.firstChild)!==null;)_e=Me,Me=Ie;for(;;){if(Me===t)break t;if(_e===s&&++ne===c&&(D=E),_e===h&&++Se===l&&(k=E),(Ie=Me.nextSibling)!==null)break;Me=_e,_e=Me.parentNode}Me=Ie}s=D===-1||k===-1?null:{start:D,end:k}}else s=null}s=s||{start:0,end:0}}else s=null;for(nu={focusedElem:t,selectionRange:s},jo=!1,ke=i;ke!==null;)if(i=ke,t=i.child,(i.subtreeFlags&1028)!==0&&t!==null)t.return=i,ke=t;else for(;ke!==null;){i=ke;try{var He=i.alternate;if((i.flags&1024)!==0)switch(i.tag){case 0:case 11:case 15:break;case 1:if(He!==null){var Ge=He.memoizedProps,Vt=He.memoizedState,Y=i.stateNode,G=Y.getSnapshotBeforeUpdate(i.elementType===i.type?Ge:Jn(i.type,Ge),Vt);Y.__reactInternalSnapshotBeforeUpdate=G}break;case 3:var $=i.stateNode.containerInfo;$.nodeType===1?$.textContent="":$.nodeType===9&&$.documentElement&&$.removeChild($.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(n(163))}}catch(Te){zt(i,i.return,Te)}if(t=i.sibling,t!==null){t.return=i.return,ke=t;break}ke=i.return}return He=dh,dh=!1,He}function wo(t,i,s){var l=i.updateQueue;if(l=l!==null?l.lastEffect:null,l!==null){var c=l=l.next;do{if((c.tag&t)===t){var h=c.destroy;c.destroy=void 0,h!==void 0&&Gu(i,s,h)}c=c.next}while(c!==l)}}function Ca(t,i){if(i=i.updateQueue,i=i!==null?i.lastEffect:null,i!==null){var s=i=i.next;do{if((s.tag&t)===t){var l=s.create;s.destroy=l()}s=s.next}while(s!==i)}}function Wu(t){var i=t.ref;if(i!==null){var s=t.stateNode;switch(t.tag){case 5:t=s;break;default:t=s}typeof i=="function"?i(t):i.current=t}}function hh(t){var i=t.alternate;i!==null&&(t.alternate=null,hh(i)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(i=t.stateNode,i!==null&&(delete i[ui],delete i[po],delete i[ou],delete i[Jg],delete i[e_])),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}function ph(t){return t.tag===5||t.tag===3||t.tag===4}function mh(t){e:for(;;){for(;t.sibling===null;){if(t.return===null||ph(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.flags&2||t.child===null||t.tag===4)continue e;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function Xu(t,i,s){var l=t.tag;if(l===5||l===6)t=t.stateNode,i?s.nodeType===8?s.parentNode.insertBefore(t,i):s.insertBefore(t,i):(s.nodeType===8?(i=s.parentNode,i.insertBefore(t,s)):(i=s,i.appendChild(t)),s=s._reactRootContainer,s!=null||i.onclick!==null||(i.onclick=ra));else if(l!==4&&(t=t.child,t!==null))for(Xu(t,i,s),t=t.sibling;t!==null;)Xu(t,i,s),t=t.sibling}function ju(t,i,s){var l=t.tag;if(l===5||l===6)t=t.stateNode,i?s.insertBefore(t,i):s.appendChild(t);else if(l!==4&&(t=t.child,t!==null))for(ju(t,i,s),t=t.sibling;t!==null;)ju(t,i,s),t=t.sibling}var nn=null,ei=!1;function Ji(t,i,s){for(s=s.child;s!==null;)gh(t,i,s),s=s.sibling}function gh(t,i,s){if(ze&&typeof ze.onCommitFiberUnmount=="function")try{ze.onCommitFiberUnmount(vt,s)}catch{}switch(s.tag){case 5:cn||ps(s,i);case 6:var l=nn,c=ei;nn=null,Ji(t,i,s),nn=l,ei=c,nn!==null&&(ei?(t=nn,s=s.stateNode,t.nodeType===8?t.parentNode.removeChild(s):t.removeChild(s)):nn.removeChild(s.stateNode));break;case 18:nn!==null&&(ei?(t=nn,s=s.stateNode,t.nodeType===8?su(t.parentNode,s):t.nodeType===1&&su(t,s),no(t)):su(nn,s.stateNode));break;case 4:l=nn,c=ei,nn=s.stateNode.containerInfo,ei=!0,Ji(t,i,s),nn=l,ei=c;break;case 0:case 11:case 14:case 15:if(!cn&&(l=s.updateQueue,l!==null&&(l=l.lastEffect,l!==null))){c=l=l.next;do{var h=c,E=h.destroy;h=h.tag,E!==void 0&&((h&2)!==0||(h&4)!==0)&&Gu(s,i,E),c=c.next}while(c!==l)}Ji(t,i,s);break;case 1:if(!cn&&(ps(s,i),l=s.stateNode,typeof l.componentWillUnmount=="function"))try{l.props=s.memoizedProps,l.state=s.memoizedState,l.componentWillUnmount()}catch(D){zt(s,i,D)}Ji(t,i,s);break;case 21:Ji(t,i,s);break;case 22:s.mode&1?(cn=(l=cn)||s.memoizedState!==null,Ji(t,i,s),cn=l):Ji(t,i,s);break;default:Ji(t,i,s)}}function _h(t){var i=t.updateQueue;if(i!==null){t.updateQueue=null;var s=t.stateNode;s===null&&(s=t.stateNode=new g_),i.forEach(function(l){var c=A_.bind(null,t,l);s.has(l)||(s.add(l),l.then(c,c))})}}function ti(t,i){var s=i.deletions;if(s!==null)for(var l=0;l<s.length;l++){var c=s[l];try{var h=t,E=i,D=E;e:for(;D!==null;){switch(D.tag){case 5:nn=D.stateNode,ei=!1;break e;case 3:nn=D.stateNode.containerInfo,ei=!0;break e;case 4:nn=D.stateNode.containerInfo,ei=!0;break e}D=D.return}if(nn===null)throw Error(n(160));gh(h,E,c),nn=null,ei=!1;var k=c.alternate;k!==null&&(k.return=null),c.return=null}catch(ne){zt(c,i,ne)}}if(i.subtreeFlags&12854)for(i=i.child;i!==null;)vh(i,t),i=i.sibling}function vh(t,i){var s=t.alternate,l=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(ti(i,t),di(t),l&4){try{wo(3,t,t.return),Ca(3,t)}catch(Ge){zt(t,t.return,Ge)}try{wo(5,t,t.return)}catch(Ge){zt(t,t.return,Ge)}}break;case 1:ti(i,t),di(t),l&512&&s!==null&&ps(s,s.return);break;case 5:if(ti(i,t),di(t),l&512&&s!==null&&ps(s,s.return),t.flags&32){var c=t.stateNode;try{xe(c,"")}catch(Ge){zt(t,t.return,Ge)}}if(l&4&&(c=t.stateNode,c!=null)){var h=t.memoizedProps,E=s!==null?s.memoizedProps:h,D=t.type,k=t.updateQueue;if(t.updateQueue=null,k!==null)try{D==="input"&&h.type==="radio"&&h.name!=null&&at(c,h),Pt(D,E);var ne=Pt(D,h);for(E=0;E<k.length;E+=2){var Se=k[E],Me=k[E+1];Se==="style"?De(c,Me):Se==="dangerouslySetInnerHTML"?st(c,Me):Se==="children"?xe(c,Me):P(c,Se,Me,ne)}switch(D){case"input":it(c,h);break;case"textarea":ye(c,h);break;case"select":var _e=c._wrapperState.wasMultiple;c._wrapperState.wasMultiple=!!h.multiple;var Ie=h.value;Ie!=null?T(c,!!h.multiple,Ie,!1):_e!==!!h.multiple&&(h.defaultValue!=null?T(c,!!h.multiple,h.defaultValue,!0):T(c,!!h.multiple,h.multiple?[]:"",!1))}c[po]=h}catch(Ge){zt(t,t.return,Ge)}}break;case 6:if(ti(i,t),di(t),l&4){if(t.stateNode===null)throw Error(n(162));c=t.stateNode,h=t.memoizedProps;try{c.nodeValue=h}catch(Ge){zt(t,t.return,Ge)}}break;case 3:if(ti(i,t),di(t),l&4&&s!==null&&s.memoizedState.isDehydrated)try{no(i.containerInfo)}catch(Ge){zt(t,t.return,Ge)}break;case 4:ti(i,t),di(t);break;case 13:ti(i,t),di(t),c=t.child,c.flags&8192&&(h=c.memoizedState!==null,c.stateNode.isHidden=h,!h||c.alternate!==null&&c.alternate.memoizedState!==null||(Ku=Oe())),l&4&&_h(t);break;case 22:if(Se=s!==null&&s.memoizedState!==null,t.mode&1?(cn=(ne=cn)||Se,ti(i,t),cn=ne):ti(i,t),di(t),l&8192){if(ne=t.memoizedState!==null,(t.stateNode.isHidden=ne)&&!Se&&(t.mode&1)!==0)for(ke=t,Se=t.child;Se!==null;){for(Me=ke=Se;ke!==null;){switch(_e=ke,Ie=_e.child,_e.tag){case 0:case 11:case 14:case 15:wo(4,_e,_e.return);break;case 1:ps(_e,_e.return);var He=_e.stateNode;if(typeof He.componentWillUnmount=="function"){l=_e,s=_e.return;try{i=l,He.props=i.memoizedProps,He.state=i.memoizedState,He.componentWillUnmount()}catch(Ge){zt(l,s,Ge)}}break;case 5:ps(_e,_e.return);break;case 22:if(_e.memoizedState!==null){yh(Me);continue}}Ie!==null?(Ie.return=_e,ke=Ie):yh(Me)}Se=Se.sibling}e:for(Se=null,Me=t;;){if(Me.tag===5){if(Se===null){Se=Me;try{c=Me.stateNode,ne?(h=c.style,typeof h.setProperty=="function"?h.setProperty("display","none","important"):h.display="none"):(D=Me.stateNode,k=Me.memoizedProps.style,E=k!=null&&k.hasOwnProperty("display")?k.display:null,D.style.display=je("display",E))}catch(Ge){zt(t,t.return,Ge)}}}else if(Me.tag===6){if(Se===null)try{Me.stateNode.nodeValue=ne?"":Me.memoizedProps}catch(Ge){zt(t,t.return,Ge)}}else if((Me.tag!==22&&Me.tag!==23||Me.memoizedState===null||Me===t)&&Me.child!==null){Me.child.return=Me,Me=Me.child;continue}if(Me===t)break e;for(;Me.sibling===null;){if(Me.return===null||Me.return===t)break e;Se===Me&&(Se=null),Me=Me.return}Se===Me&&(Se=null),Me.sibling.return=Me.return,Me=Me.sibling}}break;case 19:ti(i,t),di(t),l&4&&_h(t);break;case 21:break;default:ti(i,t),di(t)}}function di(t){var i=t.flags;if(i&2){try{e:{for(var s=t.return;s!==null;){if(ph(s)){var l=s;break e}s=s.return}throw Error(n(160))}switch(l.tag){case 5:var c=l.stateNode;l.flags&32&&(xe(c,""),l.flags&=-33);var h=mh(t);ju(t,h,c);break;case 3:case 4:var E=l.stateNode.containerInfo,D=mh(t);Xu(t,D,E);break;default:throw Error(n(161))}}catch(k){zt(t,t.return,k)}t.flags&=-3}i&4096&&(t.flags&=-4097)}function v_(t,i,s){ke=t,xh(t)}function xh(t,i,s){for(var l=(t.mode&1)!==0;ke!==null;){var c=ke,h=c.child;if(c.tag===22&&l){var E=c.memoizedState!==null||Aa;if(!E){var D=c.alternate,k=D!==null&&D.memoizedState!==null||cn;D=Aa;var ne=cn;if(Aa=E,(cn=k)&&!ne)for(ke=c;ke!==null;)E=ke,k=E.child,E.tag===22&&E.memoizedState!==null?Mh(c):k!==null?(k.return=E,ke=k):Mh(c);for(;h!==null;)ke=h,xh(h),h=h.sibling;ke=c,Aa=D,cn=ne}Sh(t)}else(c.subtreeFlags&8772)!==0&&h!==null?(h.return=c,ke=h):Sh(t)}}function Sh(t){for(;ke!==null;){var i=ke;if((i.flags&8772)!==0){var s=i.alternate;try{if((i.flags&8772)!==0)switch(i.tag){case 0:case 11:case 15:cn||Ca(5,i);break;case 1:var l=i.stateNode;if(i.flags&4&&!cn)if(s===null)l.componentDidMount();else{var c=i.elementType===i.type?s.memoizedProps:Jn(i.type,s.memoizedProps);l.componentDidUpdate(c,s.memoizedState,l.__reactInternalSnapshotBeforeUpdate)}var h=i.updateQueue;h!==null&&yd(i,h,l);break;case 3:var E=i.updateQueue;if(E!==null){if(s=null,i.child!==null)switch(i.child.tag){case 5:s=i.child.stateNode;break;case 1:s=i.child.stateNode}yd(i,E,s)}break;case 5:var D=i.stateNode;if(s===null&&i.flags&4){s=D;var k=i.memoizedProps;switch(i.type){case"button":case"input":case"select":case"textarea":k.autoFocus&&s.focus();break;case"img":k.src&&(s.src=k.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(i.memoizedState===null){var ne=i.alternate;if(ne!==null){var Se=ne.memoizedState;if(Se!==null){var Me=Se.dehydrated;Me!==null&&no(Me)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(n(163))}cn||i.flags&512&&Wu(i)}catch(_e){zt(i,i.return,_e)}}if(i===t){ke=null;break}if(s=i.sibling,s!==null){s.return=i.return,ke=s;break}ke=i.return}}function yh(t){for(;ke!==null;){var i=ke;if(i===t){ke=null;break}var s=i.sibling;if(s!==null){s.return=i.return,ke=s;break}ke=i.return}}function Mh(t){for(;ke!==null;){var i=ke;try{switch(i.tag){case 0:case 11:case 15:var s=i.return;try{Ca(4,i)}catch(k){zt(i,s,k)}break;case 1:var l=i.stateNode;if(typeof l.componentDidMount=="function"){var c=i.return;try{l.componentDidMount()}catch(k){zt(i,c,k)}}var h=i.return;try{Wu(i)}catch(k){zt(i,h,k)}break;case 5:var E=i.return;try{Wu(i)}catch(k){zt(i,E,k)}}}catch(k){zt(i,i.return,k)}if(i===t){ke=null;break}var D=i.sibling;if(D!==null){D.return=i.return,ke=D;break}ke=i.return}}var x_=Math.ceil,Ra=L.ReactCurrentDispatcher,qu=L.ReactCurrentOwner,Xn=L.ReactCurrentBatchConfig,yt=0,Zt=null,Gt=null,rn=0,kn=0,ms=Yi(0),qt=0,Ao=null,Pr=0,Pa=0,Yu=0,Co=null,An=null,Ku=0,gs=1/0,Pi=null,ba=!1,$u=null,er=null,La=!1,tr=null,Da=0,Ro=0,Zu=null,Na=-1,Ua=0;function vn(){return(yt&6)!==0?Oe():Na!==-1?Na:Na=Oe()}function nr(t){return(t.mode&1)===0?1:(yt&2)!==0&&rn!==0?rn&-rn:n_.transition!==null?(Ua===0&&(Ua=$s()),Ua):(t=Tt,t!==0||(t=window.event,t=t===void 0?16:Tf(t.type)),t)}function ni(t,i,s,l){if(50<Ro)throw Ro=0,Zu=null,Error(n(185));Zs(t,s,l),((yt&2)===0||t!==Zt)&&(t===Zt&&((yt&2)===0&&(Pa|=s),qt===4&&ir(t,rn)),Cn(t,l),s===1&&yt===0&&(i.mode&1)===0&&(gs=Oe()+500,la&&$i()))}function Cn(t,i){var s=t.callbackNode;Ys(t,i);var l=zi(t,t===Zt?rn:0);if(l===0)s!==null&&Ue(s),t.callbackNode=null,t.callbackPriority=0;else if(i=l&-l,t.callbackPriority!==i){if(s!=null&&Ue(s),i===1)t.tag===0?t_(Th.bind(null,t)):ud(Th.bind(null,t)),Zg(function(){(yt&6)===0&&$i()}),s=null;else{switch(gf(l)){case 1:s=Ye;break;case 4:s=St;break;case 16:s=Ct;break;case 536870912:s=on;break;default:s=Ct}s=Dh(s,Eh.bind(null,t))}t.callbackPriority=i,t.callbackNode=s}}function Eh(t,i){if(Na=-1,Ua=0,(yt&6)!==0)throw Error(n(327));var s=t.callbackNode;if(_s()&&t.callbackNode!==s)return null;var l=zi(t,t===Zt?rn:0);if(l===0)return null;if((l&30)!==0||(l&t.expiredLanes)!==0||i)i=Ia(t,l);else{i=l;var c=yt;yt|=2;var h=Ah();(Zt!==t||rn!==i)&&(Pi=null,gs=Oe()+500,Lr(t,i));do try{M_();break}catch(D){wh(t,D)}while(!0);mu(),Ra.current=h,yt=c,Gt!==null?i=0:(Zt=null,rn=0,i=qt)}if(i!==0){if(i===2&&(c=Ks(t),c!==0&&(l=c,i=Qu(t,c))),i===1)throw s=Ao,Lr(t,0),ir(t,l),Cn(t,Oe()),s;if(i===6)ir(t,l);else{if(c=t.current.alternate,(l&30)===0&&!S_(c)&&(i=Ia(t,l),i===2&&(h=Ks(t),h!==0&&(l=h,i=Qu(t,h))),i===1))throw s=Ao,Lr(t,0),ir(t,l),Cn(t,Oe()),s;switch(t.finishedWork=c,t.finishedLanes=l,i){case 0:case 1:throw Error(n(345));case 2:Dr(t,An,Pi);break;case 3:if(ir(t,l),(l&130023424)===l&&(i=Ku+500-Oe(),10<i)){if(zi(t,0)!==0)break;if(c=t.suspendedLanes,(c&l)!==l){vn(),t.pingedLanes|=t.suspendedLanes&c;break}t.timeoutHandle=ru(Dr.bind(null,t,An,Pi),i);break}Dr(t,An,Pi);break;case 4:if(ir(t,l),(l&4194240)===l)break;for(i=t.eventTimes,c=-1;0<l;){var E=31-ut(l);h=1<<E,E=i[E],E>c&&(c=E),l&=~h}if(l=c,l=Oe()-l,l=(120>l?120:480>l?480:1080>l?1080:1920>l?1920:3e3>l?3e3:4320>l?4320:1960*x_(l/1960))-l,10<l){t.timeoutHandle=ru(Dr.bind(null,t,An,Pi),l);break}Dr(t,An,Pi);break;case 5:Dr(t,An,Pi);break;default:throw Error(n(329))}}}return Cn(t,Oe()),t.callbackNode===s?Eh.bind(null,t):null}function Qu(t,i){var s=Co;return t.current.memoizedState.isDehydrated&&(Lr(t,i).flags|=256),t=Ia(t,i),t!==2&&(i=An,An=s,i!==null&&Ju(i)),t}function Ju(t){An===null?An=t:An.push.apply(An,t)}function S_(t){for(var i=t;;){if(i.flags&16384){var s=i.updateQueue;if(s!==null&&(s=s.stores,s!==null))for(var l=0;l<s.length;l++){var c=s[l],h=c.getSnapshot;c=c.value;try{if(!Zn(h(),c))return!1}catch{return!1}}}if(s=i.child,i.subtreeFlags&16384&&s!==null)s.return=i,i=s;else{if(i===t)break;for(;i.sibling===null;){if(i.return===null||i.return===t)return!0;i=i.return}i.sibling.return=i.return,i=i.sibling}}return!0}function ir(t,i){for(i&=~Yu,i&=~Pa,t.suspendedLanes|=i,t.pingedLanes&=~i,t=t.expirationTimes;0<i;){var s=31-ut(i),l=1<<s;t[s]=-1,i&=~l}}function Th(t){if((yt&6)!==0)throw Error(n(327));_s();var i=zi(t,0);if((i&1)===0)return Cn(t,Oe()),null;var s=Ia(t,i);if(t.tag!==0&&s===2){var l=Ks(t);l!==0&&(i=l,s=Qu(t,l))}if(s===1)throw s=Ao,Lr(t,0),ir(t,i),Cn(t,Oe()),s;if(s===6)throw Error(n(345));return t.finishedWork=t.current.alternate,t.finishedLanes=i,Dr(t,An,Pi),Cn(t,Oe()),null}function ec(t,i){var s=yt;yt|=1;try{return t(i)}finally{yt=s,yt===0&&(gs=Oe()+500,la&&$i())}}function br(t){tr!==null&&tr.tag===0&&(yt&6)===0&&_s();var i=yt;yt|=1;var s=Xn.transition,l=Tt;try{if(Xn.transition=null,Tt=1,t)return t()}finally{Tt=l,Xn.transition=s,yt=i,(yt&6)===0&&$i()}}function tc(){kn=ms.current,Lt(ms)}function Lr(t,i){t.finishedWork=null,t.finishedLanes=0;var s=t.timeoutHandle;if(s!==-1&&(t.timeoutHandle=-1,$g(s)),Gt!==null)for(s=Gt.return;s!==null;){var l=s;switch(cu(l),l.tag){case 1:l=l.type.childContextTypes,l!=null&&oa();break;case 3:ds(),Lt(En),Lt(an),Eu();break;case 5:yu(l);break;case 4:ds();break;case 13:Lt(Ot);break;case 19:Lt(Ot);break;case 10:gu(l.type._context);break;case 22:case 23:tc()}s=s.return}if(Zt=t,Gt=t=rr(t.current,null),rn=kn=i,qt=0,Ao=null,Yu=Pa=Pr=0,An=Co=null,Ar!==null){for(i=0;i<Ar.length;i++)if(s=Ar[i],l=s.interleaved,l!==null){s.interleaved=null;var c=l.next,h=s.pending;if(h!==null){var E=h.next;h.next=c,l.next=E}s.pending=l}Ar=null}return t}function wh(t,i){do{var s=Gt;try{if(mu(),va.current=Ma,xa){for(var l=kt.memoizedState;l!==null;){var c=l.queue;c!==null&&(c.pending=null),l=l.next}xa=!1}if(Rr=0,$t=jt=kt=null,So=!1,yo=0,qu.current=null,s===null||s.return===null){qt=1,Ao=i,Gt=null;break}e:{var h=t,E=s.return,D=s,k=i;if(i=rn,D.flags|=32768,k!==null&&typeof k=="object"&&typeof k.then=="function"){var ne=k,Se=D,Me=Se.tag;if((Se.mode&1)===0&&(Me===0||Me===11||Me===15)){var _e=Se.alternate;_e?(Se.updateQueue=_e.updateQueue,Se.memoizedState=_e.memoizedState,Se.lanes=_e.lanes):(Se.updateQueue=null,Se.memoizedState=null)}var Ie=$d(E);if(Ie!==null){Ie.flags&=-257,Zd(Ie,E,D,h,i),Ie.mode&1&&Kd(h,ne,i),i=Ie,k=ne;var He=i.updateQueue;if(He===null){var Ge=new Set;Ge.add(k),i.updateQueue=Ge}else He.add(k);break e}else{if((i&1)===0){Kd(h,ne,i),nc();break e}k=Error(n(426))}}else if(It&&D.mode&1){var Vt=$d(E);if(Vt!==null){(Vt.flags&65536)===0&&(Vt.flags|=256),Zd(Vt,E,D,h,i),hu(hs(k,D));break e}}h=k=hs(k,D),qt!==4&&(qt=2),Co===null?Co=[h]:Co.push(h),h=E;do{switch(h.tag){case 3:h.flags|=65536,i&=-i,h.lanes|=i;var Y=qd(h,k,i);Sd(h,Y);break e;case 1:D=k;var G=h.type,$=h.stateNode;if((h.flags&128)===0&&(typeof G.getDerivedStateFromError=="function"||$!==null&&typeof $.componentDidCatch=="function"&&(er===null||!er.has($)))){h.flags|=65536,i&=-i,h.lanes|=i;var Te=Yd(h,D,i);Sd(h,Te);break e}}h=h.return}while(h!==null)}Rh(s)}catch(Xe){i=Xe,Gt===s&&s!==null&&(Gt=s=s.return);continue}break}while(!0)}function Ah(){var t=Ra.current;return Ra.current=Ma,t===null?Ma:t}function nc(){(qt===0||qt===3||qt===2)&&(qt=4),Zt===null||(Pr&268435455)===0&&(Pa&268435455)===0||ir(Zt,rn)}function Ia(t,i){var s=yt;yt|=2;var l=Ah();(Zt!==t||rn!==i)&&(Pi=null,Lr(t,i));do try{y_();break}catch(c){wh(t,c)}while(!0);if(mu(),yt=s,Ra.current=l,Gt!==null)throw Error(n(261));return Zt=null,rn=0,qt}function y_(){for(;Gt!==null;)Ch(Gt)}function M_(){for(;Gt!==null&&!Be();)Ch(Gt)}function Ch(t){var i=Lh(t.alternate,t,kn);t.memoizedProps=t.pendingProps,i===null?Rh(t):Gt=i,qu.current=null}function Rh(t){var i=t;do{var s=i.alternate;if(t=i.return,(i.flags&32768)===0){if(s=p_(s,i,kn),s!==null){Gt=s;return}}else{if(s=m_(s,i),s!==null){s.flags&=32767,Gt=s;return}if(t!==null)t.flags|=32768,t.subtreeFlags=0,t.deletions=null;else{qt=6,Gt=null;return}}if(i=i.sibling,i!==null){Gt=i;return}Gt=i=t}while(i!==null);qt===0&&(qt=5)}function Dr(t,i,s){var l=Tt,c=Xn.transition;try{Xn.transition=null,Tt=1,E_(t,i,s,l)}finally{Xn.transition=c,Tt=l}return null}function E_(t,i,s,l){do _s();while(tr!==null);if((yt&6)!==0)throw Error(n(327));s=t.finishedWork;var c=t.finishedLanes;if(s===null)return null;if(t.finishedWork=null,t.finishedLanes=0,s===t.current)throw Error(n(177));t.callbackNode=null,t.callbackPriority=0;var h=s.lanes|s.childLanes;if(ig(t,h),t===Zt&&(Gt=Zt=null,rn=0),(s.subtreeFlags&2064)===0&&(s.flags&2064)===0||La||(La=!0,Dh(Ct,function(){return _s(),null})),h=(s.flags&15990)!==0,(s.subtreeFlags&15990)!==0||h){h=Xn.transition,Xn.transition=null;var E=Tt;Tt=1;var D=yt;yt|=4,qu.current=null,__(t,s),vh(s,t),Gg(nu),jo=!!tu,nu=tu=null,t.current=s,v_(s),We(),yt=D,Tt=E,Xn.transition=h}else t.current=s;if(La&&(La=!1,tr=t,Da=c),h=t.pendingLanes,h===0&&(er=null),tn(s.stateNode),Cn(t,Oe()),i!==null)for(l=t.onRecoverableError,s=0;s<i.length;s++)c=i[s],l(c.value,{componentStack:c.stack,digest:c.digest});if(ba)throw ba=!1,t=$u,$u=null,t;return(Da&1)!==0&&t.tag!==0&&_s(),h=t.pendingLanes,(h&1)!==0?t===Zu?Ro++:(Ro=0,Zu=t):Ro=0,$i(),null}function _s(){if(tr!==null){var t=gf(Da),i=Xn.transition,s=Tt;try{if(Xn.transition=null,Tt=16>t?16:t,tr===null)var l=!1;else{if(t=tr,tr=null,Da=0,(yt&6)!==0)throw Error(n(331));var c=yt;for(yt|=4,ke=t.current;ke!==null;){var h=ke,E=h.child;if((ke.flags&16)!==0){var D=h.deletions;if(D!==null){for(var k=0;k<D.length;k++){var ne=D[k];for(ke=ne;ke!==null;){var Se=ke;switch(Se.tag){case 0:case 11:case 15:wo(8,Se,h)}var Me=Se.child;if(Me!==null)Me.return=Se,ke=Me;else for(;ke!==null;){Se=ke;var _e=Se.sibling,Ie=Se.return;if(hh(Se),Se===ne){ke=null;break}if(_e!==null){_e.return=Ie,ke=_e;break}ke=Ie}}}var He=h.alternate;if(He!==null){var Ge=He.child;if(Ge!==null){He.child=null;do{var Vt=Ge.sibling;Ge.sibling=null,Ge=Vt}while(Ge!==null)}}ke=h}}if((h.subtreeFlags&2064)!==0&&E!==null)E.return=h,ke=E;else e:for(;ke!==null;){if(h=ke,(h.flags&2048)!==0)switch(h.tag){case 0:case 11:case 15:wo(9,h,h.return)}var Y=h.sibling;if(Y!==null){Y.return=h.return,ke=Y;break e}ke=h.return}}var G=t.current;for(ke=G;ke!==null;){E=ke;var $=E.child;if((E.subtreeFlags&2064)!==0&&$!==null)$.return=E,ke=$;else e:for(E=G;ke!==null;){if(D=ke,(D.flags&2048)!==0)try{switch(D.tag){case 0:case 11:case 15:Ca(9,D)}}catch(Xe){zt(D,D.return,Xe)}if(D===E){ke=null;break e}var Te=D.sibling;if(Te!==null){Te.return=D.return,ke=Te;break e}ke=D.return}}if(yt=c,$i(),ze&&typeof ze.onPostCommitFiberRoot=="function")try{ze.onPostCommitFiberRoot(vt,t)}catch{}l=!0}return l}finally{Tt=s,Xn.transition=i}}return!1}function Ph(t,i,s){i=hs(s,i),i=qd(t,i,1),t=Qi(t,i,1),i=vn(),t!==null&&(Zs(t,1,i),Cn(t,i))}function zt(t,i,s){if(t.tag===3)Ph(t,t,s);else for(;i!==null;){if(i.tag===3){Ph(i,t,s);break}else if(i.tag===1){var l=i.stateNode;if(typeof i.type.getDerivedStateFromError=="function"||typeof l.componentDidCatch=="function"&&(er===null||!er.has(l))){t=hs(s,t),t=Yd(i,t,1),i=Qi(i,t,1),t=vn(),i!==null&&(Zs(i,1,t),Cn(i,t));break}}i=i.return}}function T_(t,i,s){var l=t.pingCache;l!==null&&l.delete(i),i=vn(),t.pingedLanes|=t.suspendedLanes&s,Zt===t&&(rn&s)===s&&(qt===4||qt===3&&(rn&130023424)===rn&&500>Oe()-Ku?Lr(t,0):Yu|=s),Cn(t,i)}function bh(t,i){i===0&&((t.mode&1)===0?i=1:(i=Ft,Ft<<=1,(Ft&130023424)===0&&(Ft=4194304)));var s=vn();t=Ai(t,i),t!==null&&(Zs(t,i,s),Cn(t,s))}function w_(t){var i=t.memoizedState,s=0;i!==null&&(s=i.retryLane),bh(t,s)}function A_(t,i){var s=0;switch(t.tag){case 13:var l=t.stateNode,c=t.memoizedState;c!==null&&(s=c.retryLane);break;case 19:l=t.stateNode;break;default:throw Error(n(314))}l!==null&&l.delete(i),bh(t,s)}var Lh;Lh=function(t,i,s){if(t!==null)if(t.memoizedProps!==i.pendingProps||En.current)wn=!0;else{if((t.lanes&s)===0&&(i.flags&128)===0)return wn=!1,h_(t,i,s);wn=(t.flags&131072)!==0}else wn=!1,It&&(i.flags&1048576)!==0&&cd(i,ca,i.index);switch(i.lanes=0,i.tag){case 2:var l=i.type;wa(t,i),t=i.pendingProps;var c=ss(i,an.current);fs(i,s),c=Au(null,i,l,t,c,s);var h=Cu();return i.flags|=1,typeof c=="object"&&c!==null&&typeof c.render=="function"&&c.$$typeof===void 0?(i.tag=1,i.memoizedState=null,i.updateQueue=null,Tn(l)?(h=!0,aa(i)):h=!1,i.memoizedState=c.state!==null&&c.state!==void 0?c.state:null,xu(i),c.updater=Ea,i.stateNode=c,c._reactInternals=i,Nu(i,l,t,s),i=Ou(null,i,l,!0,h,s)):(i.tag=0,It&&h&&uu(i),_n(null,i,c,s),i=i.child),i;case 16:l=i.elementType;e:{switch(wa(t,i),t=i.pendingProps,c=l._init,l=c(l._payload),i.type=l,c=i.tag=R_(l),t=Jn(l,t),c){case 0:i=Fu(null,i,l,t,s);break e;case 1:i=ih(null,i,l,t,s);break e;case 11:i=Qd(null,i,l,t,s);break e;case 14:i=Jd(null,i,l,Jn(l.type,t),s);break e}throw Error(n(306,l,""))}return i;case 0:return l=i.type,c=i.pendingProps,c=i.elementType===l?c:Jn(l,c),Fu(t,i,l,c,s);case 1:return l=i.type,c=i.pendingProps,c=i.elementType===l?c:Jn(l,c),ih(t,i,l,c,s);case 3:e:{if(rh(i),t===null)throw Error(n(387));l=i.pendingProps,h=i.memoizedState,c=h.element,xd(t,i),ga(i,l,null,s);var E=i.memoizedState;if(l=E.element,h.isDehydrated)if(h={element:l,isDehydrated:!1,cache:E.cache,pendingSuspenseBoundaries:E.pendingSuspenseBoundaries,transitions:E.transitions},i.updateQueue.baseState=h,i.memoizedState=h,i.flags&256){c=hs(Error(n(423)),i),i=sh(t,i,l,s,c);break e}else if(l!==c){c=hs(Error(n(424)),i),i=sh(t,i,l,s,c);break e}else for(On=qi(i.stateNode.containerInfo.firstChild),Fn=i,It=!0,Qn=null,s=_d(i,null,l,s),i.child=s;s;)s.flags=s.flags&-3|4096,s=s.sibling;else{if(ls(),l===c){i=Ri(t,i,s);break e}_n(t,i,l,s)}i=i.child}return i;case 5:return Md(i),t===null&&du(i),l=i.type,c=i.pendingProps,h=t!==null?t.memoizedProps:null,E=c.children,iu(l,c)?E=null:h!==null&&iu(l,h)&&(i.flags|=32),nh(t,i),_n(t,i,E,s),i.child;case 6:return t===null&&du(i),null;case 13:return oh(t,i,s);case 4:return Su(i,i.stateNode.containerInfo),l=i.pendingProps,t===null?i.child=us(i,null,l,s):_n(t,i,l,s),i.child;case 11:return l=i.type,c=i.pendingProps,c=i.elementType===l?c:Jn(l,c),Qd(t,i,l,c,s);case 7:return _n(t,i,i.pendingProps,s),i.child;case 8:return _n(t,i,i.pendingProps.children,s),i.child;case 12:return _n(t,i,i.pendingProps.children,s),i.child;case 10:e:{if(l=i.type._context,c=i.pendingProps,h=i.memoizedProps,E=c.value,Rt(ha,l._currentValue),l._currentValue=E,h!==null)if(Zn(h.value,E)){if(h.children===c.children&&!En.current){i=Ri(t,i,s);break e}}else for(h=i.child,h!==null&&(h.return=i);h!==null;){var D=h.dependencies;if(D!==null){E=h.child;for(var k=D.firstContext;k!==null;){if(k.context===l){if(h.tag===1){k=Ci(-1,s&-s),k.tag=2;var ne=h.updateQueue;if(ne!==null){ne=ne.shared;var Se=ne.pending;Se===null?k.next=k:(k.next=Se.next,Se.next=k),ne.pending=k}}h.lanes|=s,k=h.alternate,k!==null&&(k.lanes|=s),_u(h.return,s,i),D.lanes|=s;break}k=k.next}}else if(h.tag===10)E=h.type===i.type?null:h.child;else if(h.tag===18){if(E=h.return,E===null)throw Error(n(341));E.lanes|=s,D=E.alternate,D!==null&&(D.lanes|=s),_u(E,s,i),E=h.sibling}else E=h.child;if(E!==null)E.return=h;else for(E=h;E!==null;){if(E===i){E=null;break}if(h=E.sibling,h!==null){h.return=E.return,E=h;break}E=E.return}h=E}_n(t,i,c.children,s),i=i.child}return i;case 9:return c=i.type,l=i.pendingProps.children,fs(i,s),c=Gn(c),l=l(c),i.flags|=1,_n(t,i,l,s),i.child;case 14:return l=i.type,c=Jn(l,i.pendingProps),c=Jn(l.type,c),Jd(t,i,l,c,s);case 15:return eh(t,i,i.type,i.pendingProps,s);case 17:return l=i.type,c=i.pendingProps,c=i.elementType===l?c:Jn(l,c),wa(t,i),i.tag=1,Tn(l)?(t=!0,aa(i)):t=!1,fs(i,s),Xd(i,l,c),Nu(i,l,c,s),Ou(null,i,l,!0,t,s);case 19:return lh(t,i,s);case 22:return th(t,i,s)}throw Error(n(156,i.tag))};function Dh(t,i){return we(t,i)}function C_(t,i,s,l){this.tag=t,this.key=s,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=i,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=l,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function jn(t,i,s,l){return new C_(t,i,s,l)}function ic(t){return t=t.prototype,!(!t||!t.isReactComponent)}function R_(t){if(typeof t=="function")return ic(t)?1:0;if(t!=null){if(t=t.$$typeof,t===V)return 11;if(t===le)return 14}return 2}function rr(t,i){var s=t.alternate;return s===null?(s=jn(t.tag,i,t.key,t.mode),s.elementType=t.elementType,s.type=t.type,s.stateNode=t.stateNode,s.alternate=t,t.alternate=s):(s.pendingProps=i,s.type=t.type,s.flags=0,s.subtreeFlags=0,s.deletions=null),s.flags=t.flags&14680064,s.childLanes=t.childLanes,s.lanes=t.lanes,s.child=t.child,s.memoizedProps=t.memoizedProps,s.memoizedState=t.memoizedState,s.updateQueue=t.updateQueue,i=t.dependencies,s.dependencies=i===null?null:{lanes:i.lanes,firstContext:i.firstContext},s.sibling=t.sibling,s.index=t.index,s.ref=t.ref,s}function Fa(t,i,s,l,c,h){var E=2;if(l=t,typeof t=="function")ic(t)&&(E=1);else if(typeof t=="string")E=5;else e:switch(t){case F:return Nr(s.children,c,h,i);case j:E=8,c|=8;break;case R:return t=jn(12,s,i,c|2),t.elementType=R,t.lanes=h,t;case W:return t=jn(13,s,i,c),t.elementType=W,t.lanes=h,t;case se:return t=jn(19,s,i,c),t.elementType=se,t.lanes=h,t;case oe:return Oa(s,c,h,i);default:if(typeof t=="object"&&t!==null)switch(t.$$typeof){case A:E=10;break e;case b:E=9;break e;case V:E=11;break e;case le:E=14;break e;case Z:E=16,l=null;break e}throw Error(n(130,t==null?t:typeof t,""))}return i=jn(E,s,i,c),i.elementType=t,i.type=l,i.lanes=h,i}function Nr(t,i,s,l){return t=jn(7,t,l,i),t.lanes=s,t}function Oa(t,i,s,l){return t=jn(22,t,l,i),t.elementType=oe,t.lanes=s,t.stateNode={isHidden:!1},t}function rc(t,i,s){return t=jn(6,t,null,i),t.lanes=s,t}function sc(t,i,s){return i=jn(4,t.children!==null?t.children:[],t.key,i),i.lanes=s,i.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},i}function P_(t,i,s,l,c){this.tag=i,this.containerInfo=t,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=Dl(0),this.expirationTimes=Dl(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Dl(0),this.identifierPrefix=l,this.onRecoverableError=c,this.mutableSourceEagerHydrationData=null}function oc(t,i,s,l,c,h,E,D,k){return t=new P_(t,i,s,D,k),i===1?(i=1,h===!0&&(i|=8)):i=0,h=jn(3,null,null,i),t.current=h,h.stateNode=t,h.memoizedState={element:l,isDehydrated:s,cache:null,transitions:null,pendingSuspenseBoundaries:null},xu(h),t}function b_(t,i,s){var l=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:O,key:l==null?null:""+l,children:t,containerInfo:i,implementation:s}}function Nh(t){if(!t)return Ki;t=t._reactInternals;e:{if(Si(t)!==t||t.tag!==1)throw Error(n(170));var i=t;do{switch(i.tag){case 3:i=i.stateNode.context;break e;case 1:if(Tn(i.type)){i=i.stateNode.__reactInternalMemoizedMergedChildContext;break e}}i=i.return}while(i!==null);throw Error(n(171))}if(t.tag===1){var s=t.type;if(Tn(s))return ad(t,s,i)}return i}function Uh(t,i,s,l,c,h,E,D,k){return t=oc(s,l,!0,t,c,h,E,D,k),t.context=Nh(null),s=t.current,l=vn(),c=nr(s),h=Ci(l,c),h.callback=i??null,Qi(s,h,c),t.current.lanes=c,Zs(t,c,l),Cn(t,l),t}function ka(t,i,s,l){var c=i.current,h=vn(),E=nr(c);return s=Nh(s),i.context===null?i.context=s:i.pendingContext=s,i=Ci(h,E),i.payload={element:t},l=l===void 0?null:l,l!==null&&(i.callback=l),t=Qi(c,i,E),t!==null&&(ni(t,c,E,h),ma(t,c,E)),E}function Ba(t){if(t=t.current,!t.child)return null;switch(t.child.tag){case 5:return t.child.stateNode;default:return t.child.stateNode}}function Ih(t,i){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var s=t.retryLane;t.retryLane=s!==0&&s<i?s:i}}function ac(t,i){Ih(t,i),(t=t.alternate)&&Ih(t,i)}function L_(){return null}var Fh=typeof reportError=="function"?reportError:function(t){console.error(t)};function lc(t){this._internalRoot=t}za.prototype.render=lc.prototype.render=function(t){var i=this._internalRoot;if(i===null)throw Error(n(409));ka(t,i,null,null)},za.prototype.unmount=lc.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var i=t.containerInfo;br(function(){ka(null,t,null,null)}),i[Mi]=null}};function za(t){this._internalRoot=t}za.prototype.unstable_scheduleHydration=function(t){if(t){var i=xf();t={blockedOn:null,target:t,priority:i};for(var s=0;s<Wi.length&&i!==0&&i<Wi[s].priority;s++);Wi.splice(s,0,t),s===0&&Mf(t)}};function uc(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function Ha(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11&&(t.nodeType!==8||t.nodeValue!==" react-mount-point-unstable "))}function Oh(){}function D_(t,i,s,l,c){if(c){if(typeof l=="function"){var h=l;l=function(){var ne=Ba(E);h.call(ne)}}var E=Uh(i,l,t,0,null,!1,!1,"",Oh);return t._reactRootContainer=E,t[Mi]=E.current,fo(t.nodeType===8?t.parentNode:t),br(),E}for(;c=t.lastChild;)t.removeChild(c);if(typeof l=="function"){var D=l;l=function(){var ne=Ba(k);D.call(ne)}}var k=oc(t,0,!1,null,null,!1,!1,"",Oh);return t._reactRootContainer=k,t[Mi]=k.current,fo(t.nodeType===8?t.parentNode:t),br(function(){ka(i,k,s,l)}),k}function Va(t,i,s,l,c){var h=s._reactRootContainer;if(h){var E=h;if(typeof c=="function"){var D=c;c=function(){var k=Ba(E);D.call(k)}}ka(i,E,t,c)}else E=D_(s,i,t,c,l);return Ba(E)}_f=function(t){switch(t.tag){case 3:var i=t.stateNode;if(i.current.memoizedState.isDehydrated){var s=yn(i.pendingLanes);s!==0&&(Nl(i,s|1),Cn(i,Oe()),(yt&6)===0&&(gs=Oe()+500,$i()))}break;case 13:br(function(){var l=Ai(t,1);if(l!==null){var c=vn();ni(l,t,1,c)}}),ac(t,1)}},Ul=function(t){if(t.tag===13){var i=Ai(t,134217728);if(i!==null){var s=vn();ni(i,t,134217728,s)}ac(t,134217728)}},vf=function(t){if(t.tag===13){var i=nr(t),s=Ai(t,i);if(s!==null){var l=vn();ni(s,t,i,l)}ac(t,i)}},xf=function(){return Tt},Sf=function(t,i){var s=Tt;try{return Tt=t,i()}finally{Tt=s}},de=function(t,i,s){switch(i){case"input":if(it(t,s),i=s.name,s.type==="radio"&&i!=null){for(s=t;s.parentNode;)s=s.parentNode;for(s=s.querySelectorAll("input[name="+JSON.stringify(""+i)+'][type="radio"]'),i=0;i<s.length;i++){var l=s[i];if(l!==t&&l.form===t.form){var c=sa(l);if(!c)throw Error(n(90));ot(l),it(l,c)}}}break;case"textarea":ye(t,s);break;case"select":i=s.value,i!=null&&T(t,!!s.multiple,i,!1)}},Ht=ec,Et=br;var N_={usingClientEntryPoint:!1,Events:[mo,is,sa,_t,Nt,ec]},Po={findFiberByHostInstance:Mr,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},U_={bundleType:Po.bundleType,version:Po.version,rendererPackageName:Po.rendererPackageName,rendererConfig:Po.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:L.ReactCurrentDispatcher,findHostInstanceByFiber:function(t){return t=ie(t),t===null?null:t.stateNode},findFiberByHostInstance:Po.findFiberByHostInstance||L_,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Ga=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Ga.isDisabled&&Ga.supportsFiber)try{vt=Ga.inject(U_),ze=Ga}catch{}}return Rn.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=N_,Rn.createPortal=function(t,i){var s=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!uc(i))throw Error(n(200));return b_(t,i,null,s)},Rn.createRoot=function(t,i){if(!uc(t))throw Error(n(299));var s=!1,l="",c=Fh;return i!=null&&(i.unstable_strictMode===!0&&(s=!0),i.identifierPrefix!==void 0&&(l=i.identifierPrefix),i.onRecoverableError!==void 0&&(c=i.onRecoverableError)),i=oc(t,1,!1,null,null,s,!1,l,c),t[Mi]=i.current,fo(t.nodeType===8?t.parentNode:t),new lc(i)},Rn.findDOMNode=function(t){if(t==null)return null;if(t.nodeType===1)return t;var i=t._reactInternals;if(i===void 0)throw typeof t.render=="function"?Error(n(188)):(t=Object.keys(t).join(","),Error(n(268,t)));return t=ie(i),t=t===null?null:t.stateNode,t},Rn.flushSync=function(t){return br(t)},Rn.hydrate=function(t,i,s){if(!Ha(i))throw Error(n(200));return Va(null,t,i,!0,s)},Rn.hydrateRoot=function(t,i,s){if(!uc(t))throw Error(n(405));var l=s!=null&&s.hydratedSources||null,c=!1,h="",E=Fh;if(s!=null&&(s.unstable_strictMode===!0&&(c=!0),s.identifierPrefix!==void 0&&(h=s.identifierPrefix),s.onRecoverableError!==void 0&&(E=s.onRecoverableError)),i=Uh(i,null,t,1,s??null,c,!1,h,E),t[Mi]=i.current,fo(t),l)for(t=0;t<l.length;t++)s=l[t],c=s._getVersion,c=c(s._source),i.mutableSourceEagerHydrationData==null?i.mutableSourceEagerHydrationData=[s,c]:i.mutableSourceEagerHydrationData.push(s,c);return new za(i)},Rn.render=function(t,i,s){if(!Ha(i))throw Error(n(200));return Va(null,t,i,!1,s)},Rn.unmountComponentAtNode=function(t){if(!Ha(t))throw Error(n(40));return t._reactRootContainer?(br(function(){Va(null,null,t,!1,function(){t._reactRootContainer=null,t[Mi]=null})}),!0):!1},Rn.unstable_batchedUpdates=ec,Rn.unstable_renderSubtreeIntoContainer=function(t,i,s,l){if(!Ha(s))throw Error(n(200));if(t==null||t._reactInternals===void 0)throw Error(n(38));return Va(t,i,s,!1,l)},Rn.version="18.3.1-next-f1338f8080-20240426",Rn}var Xh;function G_(){if(Xh)return dc.exports;Xh=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(e){console.error(e)}}return o(),dc.exports=V_(),dc.exports}var jh;function W_(){if(jh)return Wa;jh=1;var o=G_();return Wa.createRoot=o.createRoot,Wa.hydrateRoot=o.hydrateRoot,Wa}var X_=W_();const j_=Em(X_),q_=({onNavigate:o})=>ce.jsxs("div",{className:"home-page",children:[ce.jsxs("div",{className:"home-header",children:[ce.jsx("h1",{children:"🚀 Xưởng Chế Tạo Robot"}),ce.jsx("p",{children:"Khám phá, thiết kế và mô phỏng robot tự cân bằng ESP32"})]}),ce.jsx("div",{className:"home-content",children:ce.jsxs("div",{className:"projects-grid",children:[ce.jsxs("div",{className:"project-card",onClick:()=>o("workshop"),children:[ce.jsx("div",{className:"card-icon",children:"🤖"}),ce.jsx("h2",{children:"Robot Tự Cân Bằng"}),ce.jsx("p",{children:"Mô hình 3D tương tác với mô phỏng vật lý con lắc ngược"}),ce.jsxs("div",{className:"card-features",children:[ce.jsx("span",{children:"✓ Mô hình 3D"}),ce.jsx("span",{children:"✓ Tương tác"}),ce.jsx("span",{children:"✓ Mô phỏng PID"})]}),ce.jsx("button",{className:"card-btn",children:"Xem ngay →"})]}),ce.jsxs("div",{className:"project-card coming-soon",children:[ce.jsx("div",{className:"card-icon",children:"⚙️"}),ce.jsx("h2",{children:"Sắp ra mắt"}),ce.jsx("p",{children:"Thêm nhiều dự án robot khác đang được phát triển"}),ce.jsx("div",{className:"card-features",children:ce.jsx("span",{children:"🔄 Đang cập nhật"})}),ce.jsx("button",{className:"card-btn",disabled:!0,children:"Sắp có"})]})]})}),ce.jsx("div",{className:"home-footer",children:ce.jsx("p",{children:"© 2026 Xưởng Chế Tạo Robot - Học ESP32 từ số 0"})})]});/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const lf="165",Y_=0,qh=1,K_=2,Tm=1,wm=2,Ii=3,gr=0,Ln=1,Fi=2,pr=0,Fs=1,Yh=2,Kh=3,$h=4,$_=5,Vr=100,Z_=101,Q_=102,J_=103,ev=104,tv=200,nv=201,iv=202,rv=203,Zc=204,Qc=205,sv=206,ov=207,av=208,lv=209,uv=210,cv=211,fv=212,dv=213,hv=214,pv=0,mv=1,gv=2,gl=3,_v=4,vv=5,xv=6,Sv=7,Am=0,yv=1,Mv=2,mr=0,Ev=1,Tv=2,wv=3,Av=4,Cv=5,Rv=6,Pv=7,Cm=300,Bs=301,zs=302,Jc=303,ef=304,wl=306,tf=1e3,Xr=1001,nf=1002,Kn=1003,bv=1004,Xa=1005,oi=1006,mc=1007,jr=1008,_r=1009,Lv=1010,Dv=1011,_l=1012,Rm=1013,Hs=1014,hr=1015,Al=1016,Pm=1017,bm=1018,Vs=1020,Nv=35902,Uv=1021,Iv=1022,gi=1023,Fv=1024,Ov=1025,Os=1026,Gs=1027,kv=1028,Lm=1029,Bv=1030,Dm=1031,Nm=1033,gc=33776,_c=33777,vc=33778,xc=33779,Zh=35840,Qh=35841,Jh=35842,ep=35843,tp=36196,np=37492,ip=37496,rp=37808,sp=37809,op=37810,ap=37811,lp=37812,up=37813,cp=37814,fp=37815,dp=37816,hp=37817,pp=37818,mp=37819,gp=37820,_p=37821,Sc=36492,vp=36494,xp=36495,zv=36283,Sp=36284,yp=36285,Mp=36286,Hv=3200,Vv=3201,Um=0,Gv=1,dr="",hi="srgb",xr="srgb-linear",uf="display-p3",Cl="display-p3-linear",vl="linear",Dt="srgb",xl="rec709",Sl="p3",vs=7680,Ep=519,Wv=512,Xv=513,jv=514,Im=515,qv=516,Yv=517,Kv=518,$v=519,Tp=35044,wp="300 es",Oi=2e3,yl=2001;class Xs{addEventListener(e,n){this._listeners===void 0&&(this._listeners={});const r=this._listeners;r[e]===void 0&&(r[e]=[]),r[e].indexOf(n)===-1&&r[e].push(n)}hasEventListener(e,n){if(this._listeners===void 0)return!1;const r=this._listeners;return r[e]!==void 0&&r[e].indexOf(n)!==-1}removeEventListener(e,n){if(this._listeners===void 0)return;const a=this._listeners[e];if(a!==void 0){const u=a.indexOf(n);u!==-1&&a.splice(u,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const r=this._listeners[e.type];if(r!==void 0){e.target=this;const a=r.slice(0);for(let u=0,f=a.length;u<f;u++)a[u].call(this,e);e.target=null}}}const fn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],yc=Math.PI/180,rf=180/Math.PI;function ko(){const o=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(fn[o&255]+fn[o>>8&255]+fn[o>>16&255]+fn[o>>24&255]+"-"+fn[e&255]+fn[e>>8&255]+"-"+fn[e>>16&15|64]+fn[e>>24&255]+"-"+fn[n&63|128]+fn[n>>8&255]+"-"+fn[n>>16&255]+fn[n>>24&255]+fn[r&255]+fn[r>>8&255]+fn[r>>16&255]+fn[r>>24&255]).toLowerCase()}function bn(o,e,n){return Math.max(e,Math.min(n,o))}function Zv(o,e){return(o%e+e)%e}function Mc(o,e,n){return(1-n)*o+n*e}function Lo(o,e){switch(e.constructor){case Float32Array:return o;case Uint32Array:return o/4294967295;case Uint16Array:return o/65535;case Uint8Array:return o/255;case Int32Array:return Math.max(o/2147483647,-1);case Int16Array:return Math.max(o/32767,-1);case Int8Array:return Math.max(o/127,-1);default:throw new Error("Invalid component type.")}}function Pn(o,e){switch(e.constructor){case Float32Array:return o;case Uint32Array:return Math.round(o*4294967295);case Uint16Array:return Math.round(o*65535);case Uint8Array:return Math.round(o*255);case Int32Array:return Math.round(o*2147483647);case Int16Array:return Math.round(o*32767);case Int8Array:return Math.round(o*127);default:throw new Error("Invalid component type.")}}class gt{constructor(e=0,n=0){gt.prototype.isVector2=!0,this.x=e,this.y=n}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,n){return this.x=e,this.y=n,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const n=this.x,r=this.y,a=e.elements;return this.x=a[0]*n+a[3]*r+a[6],this.y=a[1]*n+a[4]*r+a[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,n){return this.x=Math.max(e.x,Math.min(n.x,this.x)),this.y=Math.max(e.y,Math.min(n.y,this.y)),this}clampScalar(e,n){return this.x=Math.max(e,Math.min(n,this.x)),this.y=Math.max(e,Math.min(n,this.y)),this}clampLength(e,n){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Math.max(e,Math.min(n,r)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;const r=this.dot(e)/n;return Math.acos(bn(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const n=this.x-e.x,r=this.y-e.y;return n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this}lerpVectors(e,n,r){return this.x=e.x+(n.x-e.x)*r,this.y=e.y+(n.y-e.y)*r,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this}rotateAround(e,n){const r=Math.cos(n),a=Math.sin(n),u=this.x-e.x,f=this.y-e.y;return this.x=u*r-f*a+e.x,this.y=u*a+f*r+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class ft{constructor(e,n,r,a,u,f,d,p,m){ft.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,n,r,a,u,f,d,p,m)}set(e,n,r,a,u,f,d,p,m){const g=this.elements;return g[0]=e,g[1]=a,g[2]=d,g[3]=n,g[4]=u,g[5]=p,g[6]=r,g[7]=f,g[8]=m,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const n=this.elements,r=e.elements;return n[0]=r[0],n[1]=r[1],n[2]=r[2],n[3]=r[3],n[4]=r[4],n[5]=r[5],n[6]=r[6],n[7]=r[7],n[8]=r[8],this}extractBasis(e,n,r){return e.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),r.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const n=e.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){const r=e.elements,a=n.elements,u=this.elements,f=r[0],d=r[3],p=r[6],m=r[1],g=r[4],S=r[7],x=r[2],y=r[5],w=r[8],M=a[0],v=a[3],_=a[6],I=a[1],P=a[4],L=a[7],Q=a[2],O=a[5],F=a[8];return u[0]=f*M+d*I+p*Q,u[3]=f*v+d*P+p*O,u[6]=f*_+d*L+p*F,u[1]=m*M+g*I+S*Q,u[4]=m*v+g*P+S*O,u[7]=m*_+g*L+S*F,u[2]=x*M+y*I+w*Q,u[5]=x*v+y*P+w*O,u[8]=x*_+y*L+w*F,this}multiplyScalar(e){const n=this.elements;return n[0]*=e,n[3]*=e,n[6]*=e,n[1]*=e,n[4]*=e,n[7]*=e,n[2]*=e,n[5]*=e,n[8]*=e,this}determinant(){const e=this.elements,n=e[0],r=e[1],a=e[2],u=e[3],f=e[4],d=e[5],p=e[6],m=e[7],g=e[8];return n*f*g-n*d*m-r*u*g+r*d*p+a*u*m-a*f*p}invert(){const e=this.elements,n=e[0],r=e[1],a=e[2],u=e[3],f=e[4],d=e[5],p=e[6],m=e[7],g=e[8],S=g*f-d*m,x=d*p-g*u,y=m*u-f*p,w=n*S+r*x+a*y;if(w===0)return this.set(0,0,0,0,0,0,0,0,0);const M=1/w;return e[0]=S*M,e[1]=(a*m-g*r)*M,e[2]=(d*r-a*f)*M,e[3]=x*M,e[4]=(g*n-a*p)*M,e[5]=(a*u-d*n)*M,e[6]=y*M,e[7]=(r*p-m*n)*M,e[8]=(f*n-r*u)*M,this}transpose(){let e;const n=this.elements;return e=n[1],n[1]=n[3],n[3]=e,e=n[2],n[2]=n[6],n[6]=e,e=n[5],n[5]=n[7],n[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const n=this.elements;return e[0]=n[0],e[1]=n[3],e[2]=n[6],e[3]=n[1],e[4]=n[4],e[5]=n[7],e[6]=n[2],e[7]=n[5],e[8]=n[8],this}setUvTransform(e,n,r,a,u,f,d){const p=Math.cos(u),m=Math.sin(u);return this.set(r*p,r*m,-r*(p*f+m*d)+f+e,-a*m,a*p,-a*(-m*f+p*d)+d+n,0,0,1),this}scale(e,n){return this.premultiply(Ec.makeScale(e,n)),this}rotate(e){return this.premultiply(Ec.makeRotation(-e)),this}translate(e,n){return this.premultiply(Ec.makeTranslation(e,n)),this}makeTranslation(e,n){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,n,0,0,1),this}makeRotation(e){const n=Math.cos(e),r=Math.sin(e);return this.set(n,-r,0,r,n,0,0,0,1),this}makeScale(e,n){return this.set(e,0,0,0,n,0,0,0,1),this}equals(e){const n=this.elements,r=e.elements;for(let a=0;a<9;a++)if(n[a]!==r[a])return!1;return!0}fromArray(e,n=0){for(let r=0;r<9;r++)this.elements[r]=e[r+n];return this}toArray(e=[],n=0){const r=this.elements;return e[n]=r[0],e[n+1]=r[1],e[n+2]=r[2],e[n+3]=r[3],e[n+4]=r[4],e[n+5]=r[5],e[n+6]=r[6],e[n+7]=r[7],e[n+8]=r[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Ec=new ft;function Fm(o){for(let e=o.length-1;e>=0;--e)if(o[e]>=65535)return!0;return!1}function Ml(o){return document.createElementNS("http://www.w3.org/1999/xhtml",o)}function Qv(){const o=Ml("canvas");return o.style.display="block",o}const Ap={};function Om(o){o in Ap||(Ap[o]=!0,console.warn(o))}function Jv(o,e,n){return new Promise(function(r,a){function u(){switch(o.clientWaitSync(e,o.SYNC_FLUSH_COMMANDS_BIT,0)){case o.WAIT_FAILED:a();break;case o.TIMEOUT_EXPIRED:setTimeout(u,n);break;default:r()}}setTimeout(u,n)})}const Cp=new ft().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Rp=new ft().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),ja={[xr]:{transfer:vl,primaries:xl,toReference:o=>o,fromReference:o=>o},[hi]:{transfer:Dt,primaries:xl,toReference:o=>o.convertSRGBToLinear(),fromReference:o=>o.convertLinearToSRGB()},[Cl]:{transfer:vl,primaries:Sl,toReference:o=>o.applyMatrix3(Rp),fromReference:o=>o.applyMatrix3(Cp)},[uf]:{transfer:Dt,primaries:Sl,toReference:o=>o.convertSRGBToLinear().applyMatrix3(Rp),fromReference:o=>o.applyMatrix3(Cp).convertLinearToSRGB()}},e0=new Set([xr,Cl]),wt={enabled:!0,_workingColorSpace:xr,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(o){if(!e0.has(o))throw new Error(`Unsupported working color space, "${o}".`);this._workingColorSpace=o},convert:function(o,e,n){if(this.enabled===!1||e===n||!e||!n)return o;const r=ja[e].toReference,a=ja[n].fromReference;return a(r(o))},fromWorkingColorSpace:function(o,e){return this.convert(o,this._workingColorSpace,e)},toWorkingColorSpace:function(o,e){return this.convert(o,e,this._workingColorSpace)},getPrimaries:function(o){return ja[o].primaries},getTransfer:function(o){return o===dr?vl:ja[o].transfer}};function ks(o){return o<.04045?o*.0773993808:Math.pow(o*.9478672986+.0521327014,2.4)}function Tc(o){return o<.0031308?o*12.92:1.055*Math.pow(o,.41666)-.055}let xs;class t0{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{xs===void 0&&(xs=Ml("canvas")),xs.width=e.width,xs.height=e.height;const r=xs.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),n=xs}return n.width>2048||n.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),n.toDataURL("image/jpeg",.6)):n.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const n=Ml("canvas");n.width=e.width,n.height=e.height;const r=n.getContext("2d");r.drawImage(e,0,0,e.width,e.height);const a=r.getImageData(0,0,e.width,e.height),u=a.data;for(let f=0;f<u.length;f++)u[f]=ks(u[f]/255)*255;return r.putImageData(a,0,0),n}else if(e.data){const n=e.data.slice(0);for(let r=0;r<n.length;r++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[r]=Math.floor(ks(n[r]/255)*255):n[r]=ks(n[r]);return{data:n,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let n0=0;class km{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:n0++}),this.uuid=ko(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const n=e===void 0||typeof e=="string";if(!n&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const r={uuid:this.uuid,url:""},a=this.data;if(a!==null){let u;if(Array.isArray(a)){u=[];for(let f=0,d=a.length;f<d;f++)a[f].isDataTexture?u.push(wc(a[f].image)):u.push(wc(a[f]))}else u=wc(a);r.url=u}return n||(e.images[this.uuid]=r),r}}function wc(o){return typeof HTMLImageElement<"u"&&o instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&o instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&o instanceof ImageBitmap?t0.getDataURL(o):o.data?{data:Array.from(o.data),width:o.width,height:o.height,type:o.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let i0=0;class Dn extends Xs{constructor(e=Dn.DEFAULT_IMAGE,n=Dn.DEFAULT_MAPPING,r=Xr,a=Xr,u=oi,f=jr,d=gi,p=_r,m=Dn.DEFAULT_ANISOTROPY,g=dr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:i0++}),this.uuid=ko(),this.name="",this.source=new km(e),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=a,this.magFilter=u,this.minFilter=f,this.anisotropy=m,this.format=d,this.internalFormat=null,this.type=p,this.offset=new gt(0,0),this.repeat=new gt(1,1),this.center=new gt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ft,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=g,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const n=e===void 0||typeof e=="string";if(!n&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const r={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(r.userData=this.userData),n||(e.textures[this.uuid]=r),r}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Cm)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case tf:e.x=e.x-Math.floor(e.x);break;case Xr:e.x=e.x<0?0:1;break;case nf:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case tf:e.y=e.y-Math.floor(e.y);break;case Xr:e.y=e.y<0?0:1;break;case nf:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Dn.DEFAULT_IMAGE=null;Dn.DEFAULT_MAPPING=Cm;Dn.DEFAULT_ANISOTROPY=1;class en{constructor(e=0,n=0,r=0,a=1){en.prototype.isVector4=!0,this.x=e,this.y=n,this.z=r,this.w=a}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,n,r,a){return this.x=e,this.y=n,this.z=r,this.w=a,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this.w=e.w+n.w,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this.w+=e.w*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this.w=e.w-n.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const n=this.x,r=this.y,a=this.z,u=this.w,f=e.elements;return this.x=f[0]*n+f[4]*r+f[8]*a+f[12]*u,this.y=f[1]*n+f[5]*r+f[9]*a+f[13]*u,this.z=f[2]*n+f[6]*r+f[10]*a+f[14]*u,this.w=f[3]*n+f[7]*r+f[11]*a+f[15]*u,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const n=Math.sqrt(1-e.w*e.w);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let n,r,a,u;const p=e.elements,m=p[0],g=p[4],S=p[8],x=p[1],y=p[5],w=p[9],M=p[2],v=p[6],_=p[10];if(Math.abs(g-x)<.01&&Math.abs(S-M)<.01&&Math.abs(w-v)<.01){if(Math.abs(g+x)<.1&&Math.abs(S+M)<.1&&Math.abs(w+v)<.1&&Math.abs(m+y+_-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;const P=(m+1)/2,L=(y+1)/2,Q=(_+1)/2,O=(g+x)/4,F=(S+M)/4,j=(w+v)/4;return P>L&&P>Q?P<.01?(r=0,a=.707106781,u=.707106781):(r=Math.sqrt(P),a=O/r,u=F/r):L>Q?L<.01?(r=.707106781,a=0,u=.707106781):(a=Math.sqrt(L),r=O/a,u=j/a):Q<.01?(r=.707106781,a=.707106781,u=0):(u=Math.sqrt(Q),r=F/u,a=j/u),this.set(r,a,u,n),this}let I=Math.sqrt((v-w)*(v-w)+(S-M)*(S-M)+(x-g)*(x-g));return Math.abs(I)<.001&&(I=1),this.x=(v-w)/I,this.y=(S-M)/I,this.z=(x-g)/I,this.w=Math.acos((m+y+_-1)/2),this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,n){return this.x=Math.max(e.x,Math.min(n.x,this.x)),this.y=Math.max(e.y,Math.min(n.y,this.y)),this.z=Math.max(e.z,Math.min(n.z,this.z)),this.w=Math.max(e.w,Math.min(n.w,this.w)),this}clampScalar(e,n){return this.x=Math.max(e,Math.min(n,this.x)),this.y=Math.max(e,Math.min(n,this.y)),this.z=Math.max(e,Math.min(n,this.z)),this.w=Math.max(e,Math.min(n,this.w)),this}clampLength(e,n){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Math.max(e,Math.min(n,r)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this.w+=(e.w-this.w)*n,this}lerpVectors(e,n,r){return this.x=e.x+(n.x-e.x)*r,this.y=e.y+(n.y-e.y)*r,this.z=e.z+(n.z-e.z)*r,this.w=e.w+(n.w-e.w)*r,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this.w=e[n+3],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e[n+3]=this.w,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this.w=e.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class r0 extends Xs{constructor(e=1,n=1,r={}){super(),this.isRenderTarget=!0,this.width=e,this.height=n,this.depth=1,this.scissor=new en(0,0,e,n),this.scissorTest=!1,this.viewport=new en(0,0,e,n);const a={width:e,height:n,depth:1};r=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:oi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},r);const u=new Dn(a,r.mapping,r.wrapS,r.wrapT,r.magFilter,r.minFilter,r.format,r.type,r.anisotropy,r.colorSpace);u.flipY=!1,u.generateMipmaps=r.generateMipmaps,u.internalFormat=r.internalFormat,this.textures=[];const f=r.count;for(let d=0;d<f;d++)this.textures[d]=u.clone(),this.textures[d].isRenderTargetTexture=!0;this.depthBuffer=r.depthBuffer,this.stencilBuffer=r.stencilBuffer,this.resolveDepthBuffer=r.resolveDepthBuffer,this.resolveStencilBuffer=r.resolveStencilBuffer,this.depthTexture=r.depthTexture,this.samples=r.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,n,r=1){if(this.width!==e||this.height!==n||this.depth!==r){this.width=e,this.height=n,this.depth=r;for(let a=0,u=this.textures.length;a<u;a++)this.textures[a].image.width=e,this.textures[a].image.height=n,this.textures[a].image.depth=r;this.dispose()}this.viewport.set(0,0,e,n),this.scissor.set(0,0,e,n)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let r=0,a=e.textures.length;r<a;r++)this.textures[r]=e.textures[r].clone(),this.textures[r].isRenderTargetTexture=!0;const n=Object.assign({},e.texture.image);return this.texture.source=new km(n),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class qr extends r0{constructor(e=1,n=1,r={}){super(e,n,r),this.isWebGLRenderTarget=!0}}class Bm extends Dn{constructor(e=null,n=1,r=1,a=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:n,height:r,depth:a},this.magFilter=Kn,this.minFilter=Kn,this.wrapR=Xr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class s0 extends Dn{constructor(e=null,n=1,r=1,a=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:n,height:r,depth:a},this.magFilter=Kn,this.minFilter=Kn,this.wrapR=Xr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Bo{constructor(e=0,n=0,r=0,a=1){this.isQuaternion=!0,this._x=e,this._y=n,this._z=r,this._w=a}static slerpFlat(e,n,r,a,u,f,d){let p=r[a+0],m=r[a+1],g=r[a+2],S=r[a+3];const x=u[f+0],y=u[f+1],w=u[f+2],M=u[f+3];if(d===0){e[n+0]=p,e[n+1]=m,e[n+2]=g,e[n+3]=S;return}if(d===1){e[n+0]=x,e[n+1]=y,e[n+2]=w,e[n+3]=M;return}if(S!==M||p!==x||m!==y||g!==w){let v=1-d;const _=p*x+m*y+g*w+S*M,I=_>=0?1:-1,P=1-_*_;if(P>Number.EPSILON){const Q=Math.sqrt(P),O=Math.atan2(Q,_*I);v=Math.sin(v*O)/Q,d=Math.sin(d*O)/Q}const L=d*I;if(p=p*v+x*L,m=m*v+y*L,g=g*v+w*L,S=S*v+M*L,v===1-d){const Q=1/Math.sqrt(p*p+m*m+g*g+S*S);p*=Q,m*=Q,g*=Q,S*=Q}}e[n]=p,e[n+1]=m,e[n+2]=g,e[n+3]=S}static multiplyQuaternionsFlat(e,n,r,a,u,f){const d=r[a],p=r[a+1],m=r[a+2],g=r[a+3],S=u[f],x=u[f+1],y=u[f+2],w=u[f+3];return e[n]=d*w+g*S+p*y-m*x,e[n+1]=p*w+g*x+m*S-d*y,e[n+2]=m*w+g*y+d*x-p*S,e[n+3]=g*w-d*S-p*x-m*y,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,n,r,a){return this._x=e,this._y=n,this._z=r,this._w=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,n=!0){const r=e._x,a=e._y,u=e._z,f=e._order,d=Math.cos,p=Math.sin,m=d(r/2),g=d(a/2),S=d(u/2),x=p(r/2),y=p(a/2),w=p(u/2);switch(f){case"XYZ":this._x=x*g*S+m*y*w,this._y=m*y*S-x*g*w,this._z=m*g*w+x*y*S,this._w=m*g*S-x*y*w;break;case"YXZ":this._x=x*g*S+m*y*w,this._y=m*y*S-x*g*w,this._z=m*g*w-x*y*S,this._w=m*g*S+x*y*w;break;case"ZXY":this._x=x*g*S-m*y*w,this._y=m*y*S+x*g*w,this._z=m*g*w+x*y*S,this._w=m*g*S-x*y*w;break;case"ZYX":this._x=x*g*S-m*y*w,this._y=m*y*S+x*g*w,this._z=m*g*w-x*y*S,this._w=m*g*S+x*y*w;break;case"YZX":this._x=x*g*S+m*y*w,this._y=m*y*S+x*g*w,this._z=m*g*w-x*y*S,this._w=m*g*S-x*y*w;break;case"XZY":this._x=x*g*S-m*y*w,this._y=m*y*S-x*g*w,this._z=m*g*w+x*y*S,this._w=m*g*S+x*y*w;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+f)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,n){const r=n/2,a=Math.sin(r);return this._x=e.x*a,this._y=e.y*a,this._z=e.z*a,this._w=Math.cos(r),this._onChangeCallback(),this}setFromRotationMatrix(e){const n=e.elements,r=n[0],a=n[4],u=n[8],f=n[1],d=n[5],p=n[9],m=n[2],g=n[6],S=n[10],x=r+d+S;if(x>0){const y=.5/Math.sqrt(x+1);this._w=.25/y,this._x=(g-p)*y,this._y=(u-m)*y,this._z=(f-a)*y}else if(r>d&&r>S){const y=2*Math.sqrt(1+r-d-S);this._w=(g-p)/y,this._x=.25*y,this._y=(a+f)/y,this._z=(u+m)/y}else if(d>S){const y=2*Math.sqrt(1+d-r-S);this._w=(u-m)/y,this._x=(a+f)/y,this._y=.25*y,this._z=(p+g)/y}else{const y=2*Math.sqrt(1+S-r-d);this._w=(f-a)/y,this._x=(u+m)/y,this._y=(p+g)/y,this._z=.25*y}return this._onChangeCallback(),this}setFromUnitVectors(e,n){let r=e.dot(n)+1;return r<Number.EPSILON?(r=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=r):(this._x=0,this._y=-e.z,this._z=e.y,this._w=r)):(this._x=e.y*n.z-e.z*n.y,this._y=e.z*n.x-e.x*n.z,this._z=e.x*n.y-e.y*n.x,this._w=r),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(bn(this.dot(e),-1,1)))}rotateTowards(e,n){const r=this.angleTo(e);if(r===0)return this;const a=Math.min(1,n/r);return this.slerp(e,a),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,n){const r=e._x,a=e._y,u=e._z,f=e._w,d=n._x,p=n._y,m=n._z,g=n._w;return this._x=r*g+f*d+a*m-u*p,this._y=a*g+f*p+u*d-r*m,this._z=u*g+f*m+r*p-a*d,this._w=f*g-r*d-a*p-u*m,this._onChangeCallback(),this}slerp(e,n){if(n===0)return this;if(n===1)return this.copy(e);const r=this._x,a=this._y,u=this._z,f=this._w;let d=f*e._w+r*e._x+a*e._y+u*e._z;if(d<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,d=-d):this.copy(e),d>=1)return this._w=f,this._x=r,this._y=a,this._z=u,this;const p=1-d*d;if(p<=Number.EPSILON){const y=1-n;return this._w=y*f+n*this._w,this._x=y*r+n*this._x,this._y=y*a+n*this._y,this._z=y*u+n*this._z,this.normalize(),this}const m=Math.sqrt(p),g=Math.atan2(m,d),S=Math.sin((1-n)*g)/m,x=Math.sin(n*g)/m;return this._w=f*S+this._w*x,this._x=r*S+this._x*x,this._y=a*S+this._y*x,this._z=u*S+this._z*x,this._onChangeCallback(),this}slerpQuaternions(e,n,r){return this.copy(e).slerp(n,r)}random(){const e=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),r=Math.random(),a=Math.sqrt(1-r),u=Math.sqrt(r);return this.set(a*Math.sin(e),a*Math.cos(e),u*Math.sin(n),u*Math.cos(n))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,n=0){return this._x=e[n],this._y=e[n+1],this._z=e[n+2],this._w=e[n+3],this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._w,e}fromBufferAttribute(e,n){return this._x=e.getX(n),this._y=e.getY(n),this._z=e.getZ(n),this._w=e.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class ee{constructor(e=0,n=0,r=0){ee.prototype.isVector3=!0,this.x=e,this.y=n,this.z=r}set(e,n,r){return r===void 0&&(r=this.z),this.x=e,this.y=n,this.z=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,n){return this.x=e.x*n.x,this.y=e.y*n.y,this.z=e.z*n.z,this}applyEuler(e){return this.applyQuaternion(Pp.setFromEuler(e))}applyAxisAngle(e,n){return this.applyQuaternion(Pp.setFromAxisAngle(e,n))}applyMatrix3(e){const n=this.x,r=this.y,a=this.z,u=e.elements;return this.x=u[0]*n+u[3]*r+u[6]*a,this.y=u[1]*n+u[4]*r+u[7]*a,this.z=u[2]*n+u[5]*r+u[8]*a,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const n=this.x,r=this.y,a=this.z,u=e.elements,f=1/(u[3]*n+u[7]*r+u[11]*a+u[15]);return this.x=(u[0]*n+u[4]*r+u[8]*a+u[12])*f,this.y=(u[1]*n+u[5]*r+u[9]*a+u[13])*f,this.z=(u[2]*n+u[6]*r+u[10]*a+u[14])*f,this}applyQuaternion(e){const n=this.x,r=this.y,a=this.z,u=e.x,f=e.y,d=e.z,p=e.w,m=2*(f*a-d*r),g=2*(d*n-u*a),S=2*(u*r-f*n);return this.x=n+p*m+f*S-d*g,this.y=r+p*g+d*m-u*S,this.z=a+p*S+u*g-f*m,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const n=this.x,r=this.y,a=this.z,u=e.elements;return this.x=u[0]*n+u[4]*r+u[8]*a,this.y=u[1]*n+u[5]*r+u[9]*a,this.z=u[2]*n+u[6]*r+u[10]*a,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,n){return this.x=Math.max(e.x,Math.min(n.x,this.x)),this.y=Math.max(e.y,Math.min(n.y,this.y)),this.z=Math.max(e.z,Math.min(n.z,this.z)),this}clampScalar(e,n){return this.x=Math.max(e,Math.min(n,this.x)),this.y=Math.max(e,Math.min(n,this.y)),this.z=Math.max(e,Math.min(n,this.z)),this}clampLength(e,n){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Math.max(e,Math.min(n,r)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this}lerpVectors(e,n,r){return this.x=e.x+(n.x-e.x)*r,this.y=e.y+(n.y-e.y)*r,this.z=e.z+(n.z-e.z)*r,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,n){const r=e.x,a=e.y,u=e.z,f=n.x,d=n.y,p=n.z;return this.x=a*p-u*d,this.y=u*f-r*p,this.z=r*d-a*f,this}projectOnVector(e){const n=e.lengthSq();if(n===0)return this.set(0,0,0);const r=e.dot(this)/n;return this.copy(e).multiplyScalar(r)}projectOnPlane(e){return Ac.copy(this).projectOnVector(e),this.sub(Ac)}reflect(e){return this.sub(Ac.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;const r=this.dot(e)/n;return Math.acos(bn(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const n=this.x-e.x,r=this.y-e.y,a=this.z-e.z;return n*n+r*r+a*a}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,n,r){const a=Math.sin(n)*e;return this.x=a*Math.sin(r),this.y=Math.cos(n)*e,this.z=a*Math.cos(r),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,n,r){return this.x=e*Math.sin(n),this.y=r,this.z=e*Math.cos(n),this}setFromMatrixPosition(e){const n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(e){const n=this.setFromMatrixColumn(e,0).length(),r=this.setFromMatrixColumn(e,1).length(),a=this.setFromMatrixColumn(e,2).length();return this.x=n,this.y=r,this.z=a,this}setFromMatrixColumn(e,n){return this.fromArray(e.elements,n*4)}setFromMatrix3Column(e,n){return this.fromArray(e.elements,n*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,n=Math.random()*2-1,r=Math.sqrt(1-n*n);return this.x=r*Math.cos(e),this.y=n,this.z=r*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Ac=new ee,Pp=new Bo;class zo{constructor(e=new ee(1/0,1/0,1/0),n=new ee(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=n}set(e,n){return this.min.copy(e),this.max.copy(n),this}setFromArray(e){this.makeEmpty();for(let n=0,r=e.length;n<r;n+=3)this.expandByPoint(ii.fromArray(e,n));return this}setFromBufferAttribute(e){this.makeEmpty();for(let n=0,r=e.count;n<r;n++)this.expandByPoint(ii.fromBufferAttribute(e,n));return this}setFromPoints(e){this.makeEmpty();for(let n=0,r=e.length;n<r;n++)this.expandByPoint(e[n]);return this}setFromCenterAndSize(e,n){const r=ii.copy(n).multiplyScalar(.5);return this.min.copy(e).sub(r),this.max.copy(e).add(r),this}setFromObject(e,n=!1){return this.makeEmpty(),this.expandByObject(e,n)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,n=!1){e.updateWorldMatrix(!1,!1);const r=e.geometry;if(r!==void 0){const u=r.getAttribute("position");if(n===!0&&u!==void 0&&e.isInstancedMesh!==!0)for(let f=0,d=u.count;f<d;f++)e.isMesh===!0?e.getVertexPosition(f,ii):ii.fromBufferAttribute(u,f),ii.applyMatrix4(e.matrixWorld),this.expandByPoint(ii);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),qa.copy(e.boundingBox)):(r.boundingBox===null&&r.computeBoundingBox(),qa.copy(r.boundingBox)),qa.applyMatrix4(e.matrixWorld),this.union(qa)}const a=e.children;for(let u=0,f=a.length;u<f;u++)this.expandByObject(a[u],n);return this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y||e.z<this.min.z||e.z>this.max.z)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,n){return n.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y||e.max.z<this.min.z||e.min.z>this.max.z)}intersectsSphere(e){return this.clampPoint(e.center,ii),ii.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let n,r;return e.normal.x>0?(n=e.normal.x*this.min.x,r=e.normal.x*this.max.x):(n=e.normal.x*this.max.x,r=e.normal.x*this.min.x),e.normal.y>0?(n+=e.normal.y*this.min.y,r+=e.normal.y*this.max.y):(n+=e.normal.y*this.max.y,r+=e.normal.y*this.min.y),e.normal.z>0?(n+=e.normal.z*this.min.z,r+=e.normal.z*this.max.z):(n+=e.normal.z*this.max.z,r+=e.normal.z*this.min.z),n<=-e.constant&&r>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Do),Ya.subVectors(this.max,Do),Ss.subVectors(e.a,Do),ys.subVectors(e.b,Do),Ms.subVectors(e.c,Do),or.subVectors(ys,Ss),ar.subVectors(Ms,ys),Ur.subVectors(Ss,Ms);let n=[0,-or.z,or.y,0,-ar.z,ar.y,0,-Ur.z,Ur.y,or.z,0,-or.x,ar.z,0,-ar.x,Ur.z,0,-Ur.x,-or.y,or.x,0,-ar.y,ar.x,0,-Ur.y,Ur.x,0];return!Cc(n,Ss,ys,Ms,Ya)||(n=[1,0,0,0,1,0,0,0,1],!Cc(n,Ss,ys,Ms,Ya))?!1:(Ka.crossVectors(or,ar),n=[Ka.x,Ka.y,Ka.z],Cc(n,Ss,ys,Ms,Ya))}clampPoint(e,n){return n.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ii).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ii).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(bi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),bi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),bi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),bi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),bi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),bi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),bi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),bi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(bi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const bi=[new ee,new ee,new ee,new ee,new ee,new ee,new ee,new ee],ii=new ee,qa=new zo,Ss=new ee,ys=new ee,Ms=new ee,or=new ee,ar=new ee,Ur=new ee,Do=new ee,Ya=new ee,Ka=new ee,Ir=new ee;function Cc(o,e,n,r,a){for(let u=0,f=o.length-3;u<=f;u+=3){Ir.fromArray(o,u);const d=a.x*Math.abs(Ir.x)+a.y*Math.abs(Ir.y)+a.z*Math.abs(Ir.z),p=e.dot(Ir),m=n.dot(Ir),g=r.dot(Ir);if(Math.max(-Math.max(p,m,g),Math.min(p,m,g))>d)return!1}return!0}const o0=new zo,No=new ee,Rc=new ee;class Rl{constructor(e=new ee,n=-1){this.isSphere=!0,this.center=e,this.radius=n}set(e,n){return this.center.copy(e),this.radius=n,this}setFromPoints(e,n){const r=this.center;n!==void 0?r.copy(n):o0.setFromPoints(e).getCenter(r);let a=0;for(let u=0,f=e.length;u<f;u++)a=Math.max(a,r.distanceToSquared(e[u]));return this.radius=Math.sqrt(a),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const n=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=n*n}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,n){const r=this.center.distanceToSquared(e);return n.copy(e),r>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;No.subVectors(e,this.center);const n=No.lengthSq();if(n>this.radius*this.radius){const r=Math.sqrt(n),a=(r-this.radius)*.5;this.center.addScaledVector(No,a/r),this.radius+=a}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Rc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(No.copy(e.center).add(Rc)),this.expandByPoint(No.copy(e.center).sub(Rc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Li=new ee,Pc=new ee,$a=new ee,lr=new ee,bc=new ee,Za=new ee,Lc=new ee;class cf{constructor(e=new ee,n=new ee(0,0,-1)){this.origin=e,this.direction=n}set(e,n){return this.origin.copy(e),this.direction.copy(n),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,n){return n.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Li)),this}closestPointToPoint(e,n){n.subVectors(e,this.origin);const r=n.dot(this.direction);return r<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,r)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const n=Li.subVectors(e,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(e):(Li.copy(this.origin).addScaledVector(this.direction,n),Li.distanceToSquared(e))}distanceSqToSegment(e,n,r,a){Pc.copy(e).add(n).multiplyScalar(.5),$a.copy(n).sub(e).normalize(),lr.copy(this.origin).sub(Pc);const u=e.distanceTo(n)*.5,f=-this.direction.dot($a),d=lr.dot(this.direction),p=-lr.dot($a),m=lr.lengthSq(),g=Math.abs(1-f*f);let S,x,y,w;if(g>0)if(S=f*p-d,x=f*d-p,w=u*g,S>=0)if(x>=-w)if(x<=w){const M=1/g;S*=M,x*=M,y=S*(S+f*x+2*d)+x*(f*S+x+2*p)+m}else x=u,S=Math.max(0,-(f*x+d)),y=-S*S+x*(x+2*p)+m;else x=-u,S=Math.max(0,-(f*x+d)),y=-S*S+x*(x+2*p)+m;else x<=-w?(S=Math.max(0,-(-f*u+d)),x=S>0?-u:Math.min(Math.max(-u,-p),u),y=-S*S+x*(x+2*p)+m):x<=w?(S=0,x=Math.min(Math.max(-u,-p),u),y=x*(x+2*p)+m):(S=Math.max(0,-(f*u+d)),x=S>0?u:Math.min(Math.max(-u,-p),u),y=-S*S+x*(x+2*p)+m);else x=f>0?-u:u,S=Math.max(0,-(f*x+d)),y=-S*S+x*(x+2*p)+m;return r&&r.copy(this.origin).addScaledVector(this.direction,S),a&&a.copy(Pc).addScaledVector($a,x),y}intersectSphere(e,n){Li.subVectors(e.center,this.origin);const r=Li.dot(this.direction),a=Li.dot(Li)-r*r,u=e.radius*e.radius;if(a>u)return null;const f=Math.sqrt(u-a),d=r-f,p=r+f;return p<0?null:d<0?this.at(p,n):this.at(d,n)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const n=e.normal.dot(this.direction);if(n===0)return e.distanceToPoint(this.origin)===0?0:null;const r=-(this.origin.dot(e.normal)+e.constant)/n;return r>=0?r:null}intersectPlane(e,n){const r=this.distanceToPlane(e);return r===null?null:this.at(r,n)}intersectsPlane(e){const n=e.distanceToPoint(this.origin);return n===0||e.normal.dot(this.direction)*n<0}intersectBox(e,n){let r,a,u,f,d,p;const m=1/this.direction.x,g=1/this.direction.y,S=1/this.direction.z,x=this.origin;return m>=0?(r=(e.min.x-x.x)*m,a=(e.max.x-x.x)*m):(r=(e.max.x-x.x)*m,a=(e.min.x-x.x)*m),g>=0?(u=(e.min.y-x.y)*g,f=(e.max.y-x.y)*g):(u=(e.max.y-x.y)*g,f=(e.min.y-x.y)*g),r>f||u>a||((u>r||isNaN(r))&&(r=u),(f<a||isNaN(a))&&(a=f),S>=0?(d=(e.min.z-x.z)*S,p=(e.max.z-x.z)*S):(d=(e.max.z-x.z)*S,p=(e.min.z-x.z)*S),r>p||d>a)||((d>r||r!==r)&&(r=d),(p<a||a!==a)&&(a=p),a<0)?null:this.at(r>=0?r:a,n)}intersectsBox(e){return this.intersectBox(e,Li)!==null}intersectTriangle(e,n,r,a,u){bc.subVectors(n,e),Za.subVectors(r,e),Lc.crossVectors(bc,Za);let f=this.direction.dot(Lc),d;if(f>0){if(a)return null;d=1}else if(f<0)d=-1,f=-f;else return null;lr.subVectors(this.origin,e);const p=d*this.direction.dot(Za.crossVectors(lr,Za));if(p<0)return null;const m=d*this.direction.dot(bc.cross(lr));if(m<0||p+m>f)return null;const g=-d*lr.dot(Lc);return g<0?null:this.at(g/f,u)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Bt{constructor(e,n,r,a,u,f,d,p,m,g,S,x,y,w,M,v){Bt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,n,r,a,u,f,d,p,m,g,S,x,y,w,M,v)}set(e,n,r,a,u,f,d,p,m,g,S,x,y,w,M,v){const _=this.elements;return _[0]=e,_[4]=n,_[8]=r,_[12]=a,_[1]=u,_[5]=f,_[9]=d,_[13]=p,_[2]=m,_[6]=g,_[10]=S,_[14]=x,_[3]=y,_[7]=w,_[11]=M,_[15]=v,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Bt().fromArray(this.elements)}copy(e){const n=this.elements,r=e.elements;return n[0]=r[0],n[1]=r[1],n[2]=r[2],n[3]=r[3],n[4]=r[4],n[5]=r[5],n[6]=r[6],n[7]=r[7],n[8]=r[8],n[9]=r[9],n[10]=r[10],n[11]=r[11],n[12]=r[12],n[13]=r[13],n[14]=r[14],n[15]=r[15],this}copyPosition(e){const n=this.elements,r=e.elements;return n[12]=r[12],n[13]=r[13],n[14]=r[14],this}setFromMatrix3(e){const n=e.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(e,n,r){return e.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),r.setFromMatrixColumn(this,2),this}makeBasis(e,n,r){return this.set(e.x,n.x,r.x,0,e.y,n.y,r.y,0,e.z,n.z,r.z,0,0,0,0,1),this}extractRotation(e){const n=this.elements,r=e.elements,a=1/Es.setFromMatrixColumn(e,0).length(),u=1/Es.setFromMatrixColumn(e,1).length(),f=1/Es.setFromMatrixColumn(e,2).length();return n[0]=r[0]*a,n[1]=r[1]*a,n[2]=r[2]*a,n[3]=0,n[4]=r[4]*u,n[5]=r[5]*u,n[6]=r[6]*u,n[7]=0,n[8]=r[8]*f,n[9]=r[9]*f,n[10]=r[10]*f,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(e){const n=this.elements,r=e.x,a=e.y,u=e.z,f=Math.cos(r),d=Math.sin(r),p=Math.cos(a),m=Math.sin(a),g=Math.cos(u),S=Math.sin(u);if(e.order==="XYZ"){const x=f*g,y=f*S,w=d*g,M=d*S;n[0]=p*g,n[4]=-p*S,n[8]=m,n[1]=y+w*m,n[5]=x-M*m,n[9]=-d*p,n[2]=M-x*m,n[6]=w+y*m,n[10]=f*p}else if(e.order==="YXZ"){const x=p*g,y=p*S,w=m*g,M=m*S;n[0]=x+M*d,n[4]=w*d-y,n[8]=f*m,n[1]=f*S,n[5]=f*g,n[9]=-d,n[2]=y*d-w,n[6]=M+x*d,n[10]=f*p}else if(e.order==="ZXY"){const x=p*g,y=p*S,w=m*g,M=m*S;n[0]=x-M*d,n[4]=-f*S,n[8]=w+y*d,n[1]=y+w*d,n[5]=f*g,n[9]=M-x*d,n[2]=-f*m,n[6]=d,n[10]=f*p}else if(e.order==="ZYX"){const x=f*g,y=f*S,w=d*g,M=d*S;n[0]=p*g,n[4]=w*m-y,n[8]=x*m+M,n[1]=p*S,n[5]=M*m+x,n[9]=y*m-w,n[2]=-m,n[6]=d*p,n[10]=f*p}else if(e.order==="YZX"){const x=f*p,y=f*m,w=d*p,M=d*m;n[0]=p*g,n[4]=M-x*S,n[8]=w*S+y,n[1]=S,n[5]=f*g,n[9]=-d*g,n[2]=-m*g,n[6]=y*S+w,n[10]=x-M*S}else if(e.order==="XZY"){const x=f*p,y=f*m,w=d*p,M=d*m;n[0]=p*g,n[4]=-S,n[8]=m*g,n[1]=x*S+M,n[5]=f*g,n[9]=y*S-w,n[2]=w*S-y,n[6]=d*g,n[10]=M*S+x}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(e){return this.compose(a0,e,l0)}lookAt(e,n,r){const a=this.elements;return Bn.subVectors(e,n),Bn.lengthSq()===0&&(Bn.z=1),Bn.normalize(),ur.crossVectors(r,Bn),ur.lengthSq()===0&&(Math.abs(r.z)===1?Bn.x+=1e-4:Bn.z+=1e-4,Bn.normalize(),ur.crossVectors(r,Bn)),ur.normalize(),Qa.crossVectors(Bn,ur),a[0]=ur.x,a[4]=Qa.x,a[8]=Bn.x,a[1]=ur.y,a[5]=Qa.y,a[9]=Bn.y,a[2]=ur.z,a[6]=Qa.z,a[10]=Bn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){const r=e.elements,a=n.elements,u=this.elements,f=r[0],d=r[4],p=r[8],m=r[12],g=r[1],S=r[5],x=r[9],y=r[13],w=r[2],M=r[6],v=r[10],_=r[14],I=r[3],P=r[7],L=r[11],Q=r[15],O=a[0],F=a[4],j=a[8],R=a[12],A=a[1],b=a[5],V=a[9],W=a[13],se=a[2],le=a[6],Z=a[10],oe=a[14],B=a[3],fe=a[7],ae=a[11],U=a[15];return u[0]=f*O+d*A+p*se+m*B,u[4]=f*F+d*b+p*le+m*fe,u[8]=f*j+d*V+p*Z+m*ae,u[12]=f*R+d*W+p*oe+m*U,u[1]=g*O+S*A+x*se+y*B,u[5]=g*F+S*b+x*le+y*fe,u[9]=g*j+S*V+x*Z+y*ae,u[13]=g*R+S*W+x*oe+y*U,u[2]=w*O+M*A+v*se+_*B,u[6]=w*F+M*b+v*le+_*fe,u[10]=w*j+M*V+v*Z+_*ae,u[14]=w*R+M*W+v*oe+_*U,u[3]=I*O+P*A+L*se+Q*B,u[7]=I*F+P*b+L*le+Q*fe,u[11]=I*j+P*V+L*Z+Q*ae,u[15]=I*R+P*W+L*oe+Q*U,this}multiplyScalar(e){const n=this.elements;return n[0]*=e,n[4]*=e,n[8]*=e,n[12]*=e,n[1]*=e,n[5]*=e,n[9]*=e,n[13]*=e,n[2]*=e,n[6]*=e,n[10]*=e,n[14]*=e,n[3]*=e,n[7]*=e,n[11]*=e,n[15]*=e,this}determinant(){const e=this.elements,n=e[0],r=e[4],a=e[8],u=e[12],f=e[1],d=e[5],p=e[9],m=e[13],g=e[2],S=e[6],x=e[10],y=e[14],w=e[3],M=e[7],v=e[11],_=e[15];return w*(+u*p*S-a*m*S-u*d*x+r*m*x+a*d*y-r*p*y)+M*(+n*p*y-n*m*x+u*f*x-a*f*y+a*m*g-u*p*g)+v*(+n*m*S-n*d*y-u*f*S+r*f*y+u*d*g-r*m*g)+_*(-a*d*g-n*p*S+n*d*x+a*f*S-r*f*x+r*p*g)}transpose(){const e=this.elements;let n;return n=e[1],e[1]=e[4],e[4]=n,n=e[2],e[2]=e[8],e[8]=n,n=e[6],e[6]=e[9],e[9]=n,n=e[3],e[3]=e[12],e[12]=n,n=e[7],e[7]=e[13],e[13]=n,n=e[11],e[11]=e[14],e[14]=n,this}setPosition(e,n,r){const a=this.elements;return e.isVector3?(a[12]=e.x,a[13]=e.y,a[14]=e.z):(a[12]=e,a[13]=n,a[14]=r),this}invert(){const e=this.elements,n=e[0],r=e[1],a=e[2],u=e[3],f=e[4],d=e[5],p=e[6],m=e[7],g=e[8],S=e[9],x=e[10],y=e[11],w=e[12],M=e[13],v=e[14],_=e[15],I=S*v*m-M*x*m+M*p*y-d*v*y-S*p*_+d*x*_,P=w*x*m-g*v*m-w*p*y+f*v*y+g*p*_-f*x*_,L=g*M*m-w*S*m+w*d*y-f*M*y-g*d*_+f*S*_,Q=w*S*p-g*M*p-w*d*x+f*M*x+g*d*v-f*S*v,O=n*I+r*P+a*L+u*Q;if(O===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const F=1/O;return e[0]=I*F,e[1]=(M*x*u-S*v*u-M*a*y+r*v*y+S*a*_-r*x*_)*F,e[2]=(d*v*u-M*p*u+M*a*m-r*v*m-d*a*_+r*p*_)*F,e[3]=(S*p*u-d*x*u-S*a*m+r*x*m+d*a*y-r*p*y)*F,e[4]=P*F,e[5]=(g*v*u-w*x*u+w*a*y-n*v*y-g*a*_+n*x*_)*F,e[6]=(w*p*u-f*v*u-w*a*m+n*v*m+f*a*_-n*p*_)*F,e[7]=(f*x*u-g*p*u+g*a*m-n*x*m-f*a*y+n*p*y)*F,e[8]=L*F,e[9]=(w*S*u-g*M*u-w*r*y+n*M*y+g*r*_-n*S*_)*F,e[10]=(f*M*u-w*d*u+w*r*m-n*M*m-f*r*_+n*d*_)*F,e[11]=(g*d*u-f*S*u-g*r*m+n*S*m+f*r*y-n*d*y)*F,e[12]=Q*F,e[13]=(g*M*a-w*S*a+w*r*x-n*M*x-g*r*v+n*S*v)*F,e[14]=(w*d*a-f*M*a-w*r*p+n*M*p+f*r*v-n*d*v)*F,e[15]=(f*S*a-g*d*a+g*r*p-n*S*p-f*r*x+n*d*x)*F,this}scale(e){const n=this.elements,r=e.x,a=e.y,u=e.z;return n[0]*=r,n[4]*=a,n[8]*=u,n[1]*=r,n[5]*=a,n[9]*=u,n[2]*=r,n[6]*=a,n[10]*=u,n[3]*=r,n[7]*=a,n[11]*=u,this}getMaxScaleOnAxis(){const e=this.elements,n=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],r=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],a=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(n,r,a))}makeTranslation(e,n,r){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,n,0,0,1,r,0,0,0,1),this}makeRotationX(e){const n=Math.cos(e),r=Math.sin(e);return this.set(1,0,0,0,0,n,-r,0,0,r,n,0,0,0,0,1),this}makeRotationY(e){const n=Math.cos(e),r=Math.sin(e);return this.set(n,0,r,0,0,1,0,0,-r,0,n,0,0,0,0,1),this}makeRotationZ(e){const n=Math.cos(e),r=Math.sin(e);return this.set(n,-r,0,0,r,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,n){const r=Math.cos(n),a=Math.sin(n),u=1-r,f=e.x,d=e.y,p=e.z,m=u*f,g=u*d;return this.set(m*f+r,m*d-a*p,m*p+a*d,0,m*d+a*p,g*d+r,g*p-a*f,0,m*p-a*d,g*p+a*f,u*p*p+r,0,0,0,0,1),this}makeScale(e,n,r){return this.set(e,0,0,0,0,n,0,0,0,0,r,0,0,0,0,1),this}makeShear(e,n,r,a,u,f){return this.set(1,r,u,0,e,1,f,0,n,a,1,0,0,0,0,1),this}compose(e,n,r){const a=this.elements,u=n._x,f=n._y,d=n._z,p=n._w,m=u+u,g=f+f,S=d+d,x=u*m,y=u*g,w=u*S,M=f*g,v=f*S,_=d*S,I=p*m,P=p*g,L=p*S,Q=r.x,O=r.y,F=r.z;return a[0]=(1-(M+_))*Q,a[1]=(y+L)*Q,a[2]=(w-P)*Q,a[3]=0,a[4]=(y-L)*O,a[5]=(1-(x+_))*O,a[6]=(v+I)*O,a[7]=0,a[8]=(w+P)*F,a[9]=(v-I)*F,a[10]=(1-(x+M))*F,a[11]=0,a[12]=e.x,a[13]=e.y,a[14]=e.z,a[15]=1,this}decompose(e,n,r){const a=this.elements;let u=Es.set(a[0],a[1],a[2]).length();const f=Es.set(a[4],a[5],a[6]).length(),d=Es.set(a[8],a[9],a[10]).length();this.determinant()<0&&(u=-u),e.x=a[12],e.y=a[13],e.z=a[14],ri.copy(this);const m=1/u,g=1/f,S=1/d;return ri.elements[0]*=m,ri.elements[1]*=m,ri.elements[2]*=m,ri.elements[4]*=g,ri.elements[5]*=g,ri.elements[6]*=g,ri.elements[8]*=S,ri.elements[9]*=S,ri.elements[10]*=S,n.setFromRotationMatrix(ri),r.x=u,r.y=f,r.z=d,this}makePerspective(e,n,r,a,u,f,d=Oi){const p=this.elements,m=2*u/(n-e),g=2*u/(r-a),S=(n+e)/(n-e),x=(r+a)/(r-a);let y,w;if(d===Oi)y=-(f+u)/(f-u),w=-2*f*u/(f-u);else if(d===yl)y=-f/(f-u),w=-f*u/(f-u);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+d);return p[0]=m,p[4]=0,p[8]=S,p[12]=0,p[1]=0,p[5]=g,p[9]=x,p[13]=0,p[2]=0,p[6]=0,p[10]=y,p[14]=w,p[3]=0,p[7]=0,p[11]=-1,p[15]=0,this}makeOrthographic(e,n,r,a,u,f,d=Oi){const p=this.elements,m=1/(n-e),g=1/(r-a),S=1/(f-u),x=(n+e)*m,y=(r+a)*g;let w,M;if(d===Oi)w=(f+u)*S,M=-2*S;else if(d===yl)w=u*S,M=-1*S;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+d);return p[0]=2*m,p[4]=0,p[8]=0,p[12]=-x,p[1]=0,p[5]=2*g,p[9]=0,p[13]=-y,p[2]=0,p[6]=0,p[10]=M,p[14]=-w,p[3]=0,p[7]=0,p[11]=0,p[15]=1,this}equals(e){const n=this.elements,r=e.elements;for(let a=0;a<16;a++)if(n[a]!==r[a])return!1;return!0}fromArray(e,n=0){for(let r=0;r<16;r++)this.elements[r]=e[r+n];return this}toArray(e=[],n=0){const r=this.elements;return e[n]=r[0],e[n+1]=r[1],e[n+2]=r[2],e[n+3]=r[3],e[n+4]=r[4],e[n+5]=r[5],e[n+6]=r[6],e[n+7]=r[7],e[n+8]=r[8],e[n+9]=r[9],e[n+10]=r[10],e[n+11]=r[11],e[n+12]=r[12],e[n+13]=r[13],e[n+14]=r[14],e[n+15]=r[15],e}}const Es=new ee,ri=new Bt,a0=new ee(0,0,0),l0=new ee(1,1,1),ur=new ee,Qa=new ee,Bn=new ee,bp=new Bt,Lp=new Bo;class vi{constructor(e=0,n=0,r=0,a=vi.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=n,this._z=r,this._order=a}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,n,r,a=this._order){return this._x=e,this._y=n,this._z=r,this._order=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,n=this._order,r=!0){const a=e.elements,u=a[0],f=a[4],d=a[8],p=a[1],m=a[5],g=a[9],S=a[2],x=a[6],y=a[10];switch(n){case"XYZ":this._y=Math.asin(bn(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(-g,y),this._z=Math.atan2(-f,u)):(this._x=Math.atan2(x,m),this._z=0);break;case"YXZ":this._x=Math.asin(-bn(g,-1,1)),Math.abs(g)<.9999999?(this._y=Math.atan2(d,y),this._z=Math.atan2(p,m)):(this._y=Math.atan2(-S,u),this._z=0);break;case"ZXY":this._x=Math.asin(bn(x,-1,1)),Math.abs(x)<.9999999?(this._y=Math.atan2(-S,y),this._z=Math.atan2(-f,m)):(this._y=0,this._z=Math.atan2(p,u));break;case"ZYX":this._y=Math.asin(-bn(S,-1,1)),Math.abs(S)<.9999999?(this._x=Math.atan2(x,y),this._z=Math.atan2(p,u)):(this._x=0,this._z=Math.atan2(-f,m));break;case"YZX":this._z=Math.asin(bn(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(-g,m),this._y=Math.atan2(-S,u)):(this._x=0,this._y=Math.atan2(d,y));break;case"XZY":this._z=Math.asin(-bn(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(x,m),this._y=Math.atan2(d,u)):(this._x=Math.atan2(-g,y),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,r===!0&&this._onChangeCallback(),this}setFromQuaternion(e,n,r){return bp.makeRotationFromQuaternion(e),this.setFromRotationMatrix(bp,n,r)}setFromVector3(e,n=this._order){return this.set(e.x,e.y,e.z,n)}reorder(e){return Lp.setFromEuler(this),this.setFromQuaternion(Lp,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}vi.DEFAULT_ORDER="XYZ";class ff{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let u0=0;const Dp=new ee,Ts=new Bo,Di=new Bt,Ja=new ee,Uo=new ee,c0=new ee,f0=new Bo,Np=new ee(1,0,0),Up=new ee(0,1,0),Ip=new ee(0,0,1),Fp={type:"added"},d0={type:"removed"},ws={type:"childadded",child:null},Dc={type:"childremoved",child:null};class sn extends Xs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:u0++}),this.uuid=ko(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=sn.DEFAULT_UP.clone();const e=new ee,n=new vi,r=new Bo,a=new ee(1,1,1);function u(){r.setFromEuler(n,!1)}function f(){n.setFromQuaternion(r,void 0,!1)}n._onChange(u),r._onChange(f),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:a},modelViewMatrix:{value:new Bt},normalMatrix:{value:new ft}}),this.matrix=new Bt,this.matrixWorld=new Bt,this.matrixAutoUpdate=sn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=sn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ff,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,n){this.quaternion.setFromAxisAngle(e,n)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,n){return Ts.setFromAxisAngle(e,n),this.quaternion.multiply(Ts),this}rotateOnWorldAxis(e,n){return Ts.setFromAxisAngle(e,n),this.quaternion.premultiply(Ts),this}rotateX(e){return this.rotateOnAxis(Np,e)}rotateY(e){return this.rotateOnAxis(Up,e)}rotateZ(e){return this.rotateOnAxis(Ip,e)}translateOnAxis(e,n){return Dp.copy(e).applyQuaternion(this.quaternion),this.position.add(Dp.multiplyScalar(n)),this}translateX(e){return this.translateOnAxis(Np,e)}translateY(e){return this.translateOnAxis(Up,e)}translateZ(e){return this.translateOnAxis(Ip,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Di.copy(this.matrixWorld).invert())}lookAt(e,n,r){e.isVector3?Ja.copy(e):Ja.set(e,n,r);const a=this.parent;this.updateWorldMatrix(!0,!1),Uo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Di.lookAt(Uo,Ja,this.up):Di.lookAt(Ja,Uo,this.up),this.quaternion.setFromRotationMatrix(Di),a&&(Di.extractRotation(a.matrixWorld),Ts.setFromRotationMatrix(Di),this.quaternion.premultiply(Ts.invert()))}add(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Fp),ws.child=e,this.dispatchEvent(ws),ws.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let r=0;r<arguments.length;r++)this.remove(arguments[r]);return this}const n=this.children.indexOf(e);return n!==-1&&(e.parent=null,this.children.splice(n,1),e.dispatchEvent(d0),Dc.child=e,this.dispatchEvent(Dc),Dc.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Di.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Di.multiply(e.parent.matrixWorld)),e.applyMatrix4(Di),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Fp),ws.child=e,this.dispatchEvent(ws),ws.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,n){if(this[e]===n)return this;for(let r=0,a=this.children.length;r<a;r++){const f=this.children[r].getObjectByProperty(e,n);if(f!==void 0)return f}}getObjectsByProperty(e,n,r=[]){this[e]===n&&r.push(this);const a=this.children;for(let u=0,f=a.length;u<f;u++)a[u].getObjectsByProperty(e,n,r);return r}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Uo,e,c0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Uo,f0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const n=this.matrixWorld.elements;return e.set(n[8],n[9],n[10]).normalize()}raycast(){}traverse(e){e(this);const n=this.children;for(let r=0,a=n.length;r<a;r++)n[r].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const n=this.children;for(let r=0,a=n.length;r<a;r++)n[r].traverseVisible(e)}traverseAncestors(e){const n=this.parent;n!==null&&(e(n),n.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,e=!0);const n=this.children;for(let r=0,a=n.length;r<a;r++){const u=n[r];(u.matrixWorldAutoUpdate===!0||e===!0)&&u.updateMatrixWorld(e)}}updateWorldMatrix(e,n){const r=this.parent;if(e===!0&&r!==null&&r.matrixWorldAutoUpdate===!0&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),n===!0){const a=this.children;for(let u=0,f=a.length;u<f;u++){const d=a[u];d.matrixWorldAutoUpdate===!0&&d.updateWorldMatrix(!1,!0)}}}toJSON(e){const n=e===void 0||typeof e=="string",r={};n&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},r.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const a={};a.uuid=this.uuid,a.type=this.type,this.name!==""&&(a.name=this.name),this.castShadow===!0&&(a.castShadow=!0),this.receiveShadow===!0&&(a.receiveShadow=!0),this.visible===!1&&(a.visible=!1),this.frustumCulled===!1&&(a.frustumCulled=!1),this.renderOrder!==0&&(a.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(a.userData=this.userData),a.layers=this.layers.mask,a.matrix=this.matrix.toArray(),a.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(a.matrixAutoUpdate=!1),this.isInstancedMesh&&(a.type="InstancedMesh",a.count=this.count,a.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(a.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(a.type="BatchedMesh",a.perObjectFrustumCulled=this.perObjectFrustumCulled,a.sortObjects=this.sortObjects,a.drawRanges=this._drawRanges,a.reservedRanges=this._reservedRanges,a.visibility=this._visibility,a.active=this._active,a.bounds=this._bounds.map(d=>({boxInitialized:d.boxInitialized,boxMin:d.box.min.toArray(),boxMax:d.box.max.toArray(),sphereInitialized:d.sphereInitialized,sphereRadius:d.sphere.radius,sphereCenter:d.sphere.center.toArray()})),a.maxGeometryCount=this._maxGeometryCount,a.maxVertexCount=this._maxVertexCount,a.maxIndexCount=this._maxIndexCount,a.geometryInitialized=this._geometryInitialized,a.geometryCount=this._geometryCount,a.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(a.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(a.boundingSphere={center:a.boundingSphere.center.toArray(),radius:a.boundingSphere.radius}),this.boundingBox!==null&&(a.boundingBox={min:a.boundingBox.min.toArray(),max:a.boundingBox.max.toArray()}));function u(d,p){return d[p.uuid]===void 0&&(d[p.uuid]=p.toJSON(e)),p.uuid}if(this.isScene)this.background&&(this.background.isColor?a.background=this.background.toJSON():this.background.isTexture&&(a.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(a.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){a.geometry=u(e.geometries,this.geometry);const d=this.geometry.parameters;if(d!==void 0&&d.shapes!==void 0){const p=d.shapes;if(Array.isArray(p))for(let m=0,g=p.length;m<g;m++){const S=p[m];u(e.shapes,S)}else u(e.shapes,p)}}if(this.isSkinnedMesh&&(a.bindMode=this.bindMode,a.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(u(e.skeletons,this.skeleton),a.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const d=[];for(let p=0,m=this.material.length;p<m;p++)d.push(u(e.materials,this.material[p]));a.material=d}else a.material=u(e.materials,this.material);if(this.children.length>0){a.children=[];for(let d=0;d<this.children.length;d++)a.children.push(this.children[d].toJSON(e).object)}if(this.animations.length>0){a.animations=[];for(let d=0;d<this.animations.length;d++){const p=this.animations[d];a.animations.push(u(e.animations,p))}}if(n){const d=f(e.geometries),p=f(e.materials),m=f(e.textures),g=f(e.images),S=f(e.shapes),x=f(e.skeletons),y=f(e.animations),w=f(e.nodes);d.length>0&&(r.geometries=d),p.length>0&&(r.materials=p),m.length>0&&(r.textures=m),g.length>0&&(r.images=g),S.length>0&&(r.shapes=S),x.length>0&&(r.skeletons=x),y.length>0&&(r.animations=y),w.length>0&&(r.nodes=w)}return r.object=a,r;function f(d){const p=[];for(const m in d){const g=d[m];delete g.metadata,p.push(g)}return p}}clone(e){return new this.constructor().copy(this,e)}copy(e,n=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),n===!0)for(let r=0;r<e.children.length;r++){const a=e.children[r];this.add(a.clone())}return this}}sn.DEFAULT_UP=new ee(0,1,0);sn.DEFAULT_MATRIX_AUTO_UPDATE=!0;sn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const si=new ee,Ni=new ee,Nc=new ee,Ui=new ee,As=new ee,Cs=new ee,Op=new ee,Uc=new ee,Ic=new ee,Fc=new ee;class mi{constructor(e=new ee,n=new ee,r=new ee){this.a=e,this.b=n,this.c=r}static getNormal(e,n,r,a){a.subVectors(r,n),si.subVectors(e,n),a.cross(si);const u=a.lengthSq();return u>0?a.multiplyScalar(1/Math.sqrt(u)):a.set(0,0,0)}static getBarycoord(e,n,r,a,u){si.subVectors(a,n),Ni.subVectors(r,n),Nc.subVectors(e,n);const f=si.dot(si),d=si.dot(Ni),p=si.dot(Nc),m=Ni.dot(Ni),g=Ni.dot(Nc),S=f*m-d*d;if(S===0)return u.set(0,0,0),null;const x=1/S,y=(m*p-d*g)*x,w=(f*g-d*p)*x;return u.set(1-y-w,w,y)}static containsPoint(e,n,r,a){return this.getBarycoord(e,n,r,a,Ui)===null?!1:Ui.x>=0&&Ui.y>=0&&Ui.x+Ui.y<=1}static getInterpolation(e,n,r,a,u,f,d,p){return this.getBarycoord(e,n,r,a,Ui)===null?(p.x=0,p.y=0,"z"in p&&(p.z=0),"w"in p&&(p.w=0),null):(p.setScalar(0),p.addScaledVector(u,Ui.x),p.addScaledVector(f,Ui.y),p.addScaledVector(d,Ui.z),p)}static isFrontFacing(e,n,r,a){return si.subVectors(r,n),Ni.subVectors(e,n),si.cross(Ni).dot(a)<0}set(e,n,r){return this.a.copy(e),this.b.copy(n),this.c.copy(r),this}setFromPointsAndIndices(e,n,r,a){return this.a.copy(e[n]),this.b.copy(e[r]),this.c.copy(e[a]),this}setFromAttributeAndIndices(e,n,r,a){return this.a.fromBufferAttribute(e,n),this.b.fromBufferAttribute(e,r),this.c.fromBufferAttribute(e,a),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return si.subVectors(this.c,this.b),Ni.subVectors(this.a,this.b),si.cross(Ni).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return mi.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,n){return mi.getBarycoord(e,this.a,this.b,this.c,n)}getInterpolation(e,n,r,a,u){return mi.getInterpolation(e,this.a,this.b,this.c,n,r,a,u)}containsPoint(e){return mi.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return mi.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,n){const r=this.a,a=this.b,u=this.c;let f,d;As.subVectors(a,r),Cs.subVectors(u,r),Uc.subVectors(e,r);const p=As.dot(Uc),m=Cs.dot(Uc);if(p<=0&&m<=0)return n.copy(r);Ic.subVectors(e,a);const g=As.dot(Ic),S=Cs.dot(Ic);if(g>=0&&S<=g)return n.copy(a);const x=p*S-g*m;if(x<=0&&p>=0&&g<=0)return f=p/(p-g),n.copy(r).addScaledVector(As,f);Fc.subVectors(e,u);const y=As.dot(Fc),w=Cs.dot(Fc);if(w>=0&&y<=w)return n.copy(u);const M=y*m-p*w;if(M<=0&&m>=0&&w<=0)return d=m/(m-w),n.copy(r).addScaledVector(Cs,d);const v=g*w-y*S;if(v<=0&&S-g>=0&&y-w>=0)return Op.subVectors(u,a),d=(S-g)/(S-g+(y-w)),n.copy(a).addScaledVector(Op,d);const _=1/(v+M+x);return f=M*_,d=x*_,n.copy(r).addScaledVector(As,f).addScaledVector(Cs,d)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const zm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},cr={h:0,s:0,l:0},el={h:0,s:0,l:0};function Oc(o,e,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?o+(e-o)*6*n:n<1/2?e:n<2/3?o+(e-o)*6*(2/3-n):o}class pt{constructor(e,n,r){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,n,r)}set(e,n,r){if(n===void 0&&r===void 0){const a=e;a&&a.isColor?this.copy(a):typeof a=="number"?this.setHex(a):typeof a=="string"&&this.setStyle(a)}else this.setRGB(e,n,r);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,n=hi){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,wt.toWorkingColorSpace(this,n),this}setRGB(e,n,r,a=wt.workingColorSpace){return this.r=e,this.g=n,this.b=r,wt.toWorkingColorSpace(this,a),this}setHSL(e,n,r,a=wt.workingColorSpace){if(e=Zv(e,1),n=bn(n,0,1),r=bn(r,0,1),n===0)this.r=this.g=this.b=r;else{const u=r<=.5?r*(1+n):r+n-r*n,f=2*r-u;this.r=Oc(f,u,e+1/3),this.g=Oc(f,u,e),this.b=Oc(f,u,e-1/3)}return wt.toWorkingColorSpace(this,a),this}setStyle(e,n=hi){function r(u){u!==void 0&&parseFloat(u)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let a;if(a=/^(\w+)\(([^\)]*)\)/.exec(e)){let u;const f=a[1],d=a[2];switch(f){case"rgb":case"rgba":if(u=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return r(u[4]),this.setRGB(Math.min(255,parseInt(u[1],10))/255,Math.min(255,parseInt(u[2],10))/255,Math.min(255,parseInt(u[3],10))/255,n);if(u=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return r(u[4]),this.setRGB(Math.min(100,parseInt(u[1],10))/100,Math.min(100,parseInt(u[2],10))/100,Math.min(100,parseInt(u[3],10))/100,n);break;case"hsl":case"hsla":if(u=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return r(u[4]),this.setHSL(parseFloat(u[1])/360,parseFloat(u[2])/100,parseFloat(u[3])/100,n);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(a=/^\#([A-Fa-f\d]+)$/.exec(e)){const u=a[1],f=u.length;if(f===3)return this.setRGB(parseInt(u.charAt(0),16)/15,parseInt(u.charAt(1),16)/15,parseInt(u.charAt(2),16)/15,n);if(f===6)return this.setHex(parseInt(u,16),n);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,n);return this}setColorName(e,n=hi){const r=zm[e.toLowerCase()];return r!==void 0?this.setHex(r,n):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ks(e.r),this.g=ks(e.g),this.b=ks(e.b),this}copyLinearToSRGB(e){return this.r=Tc(e.r),this.g=Tc(e.g),this.b=Tc(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=hi){return wt.fromWorkingColorSpace(dn.copy(this),e),Math.round(bn(dn.r*255,0,255))*65536+Math.round(bn(dn.g*255,0,255))*256+Math.round(bn(dn.b*255,0,255))}getHexString(e=hi){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,n=wt.workingColorSpace){wt.fromWorkingColorSpace(dn.copy(this),n);const r=dn.r,a=dn.g,u=dn.b,f=Math.max(r,a,u),d=Math.min(r,a,u);let p,m;const g=(d+f)/2;if(d===f)p=0,m=0;else{const S=f-d;switch(m=g<=.5?S/(f+d):S/(2-f-d),f){case r:p=(a-u)/S+(a<u?6:0);break;case a:p=(u-r)/S+2;break;case u:p=(r-a)/S+4;break}p/=6}return e.h=p,e.s=m,e.l=g,e}getRGB(e,n=wt.workingColorSpace){return wt.fromWorkingColorSpace(dn.copy(this),n),e.r=dn.r,e.g=dn.g,e.b=dn.b,e}getStyle(e=hi){wt.fromWorkingColorSpace(dn.copy(this),e);const n=dn.r,r=dn.g,a=dn.b;return e!==hi?`color(${e} ${n.toFixed(3)} ${r.toFixed(3)} ${a.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(r*255)},${Math.round(a*255)})`}offsetHSL(e,n,r){return this.getHSL(cr),this.setHSL(cr.h+e,cr.s+n,cr.l+r)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,n){return this.r=e.r+n.r,this.g=e.g+n.g,this.b=e.b+n.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,n){return this.r+=(e.r-this.r)*n,this.g+=(e.g-this.g)*n,this.b+=(e.b-this.b)*n,this}lerpColors(e,n,r){return this.r=e.r+(n.r-e.r)*r,this.g=e.g+(n.g-e.g)*r,this.b=e.b+(n.b-e.b)*r,this}lerpHSL(e,n){this.getHSL(cr),e.getHSL(el);const r=Mc(cr.h,el.h,n),a=Mc(cr.s,el.s,n),u=Mc(cr.l,el.l,n);return this.setHSL(r,a,u),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const n=this.r,r=this.g,a=this.b,u=e.elements;return this.r=u[0]*n+u[3]*r+u[6]*a,this.g=u[1]*n+u[4]*r+u[7]*a,this.b=u[2]*n+u[5]*r+u[8]*a,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,n=0){return this.r=e[n],this.g=e[n+1],this.b=e[n+2],this}toArray(e=[],n=0){return e[n]=this.r,e[n+1]=this.g,e[n+2]=this.b,e}fromBufferAttribute(e,n){return this.r=e.getX(n),this.g=e.getY(n),this.b=e.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const dn=new pt;pt.NAMES=zm;let h0=0;class js extends Xs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:h0++}),this.uuid=ko(),this.name="",this.type="Material",this.blending=Fs,this.side=gr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Zc,this.blendDst=Qc,this.blendEquation=Vr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new pt(0,0,0),this.blendAlpha=0,this.depthFunc=gl,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ep,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=vs,this.stencilZFail=vs,this.stencilZPass=vs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const n in e){const r=e[n];if(r===void 0){console.warn(`THREE.Material: parameter '${n}' has value of undefined.`);continue}const a=this[n];if(a===void 0){console.warn(`THREE.Material: '${n}' is not a property of THREE.${this.type}.`);continue}a&&a.isColor?a.set(r):a&&a.isVector3&&r&&r.isVector3?a.copy(r):this[n]=r}}toJSON(e){const n=e===void 0||typeof e=="string";n&&(e={textures:{},images:{}});const r={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.color&&this.color.isColor&&(r.color=this.color.getHex()),this.roughness!==void 0&&(r.roughness=this.roughness),this.metalness!==void 0&&(r.metalness=this.metalness),this.sheen!==void 0&&(r.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(r.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(r.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(r.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(r.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(r.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(r.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(r.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(r.shininess=this.shininess),this.clearcoat!==void 0&&(r.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(r.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(r.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(r.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(r.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,r.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(r.dispersion=this.dispersion),this.iridescence!==void 0&&(r.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(r.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(r.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(r.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(r.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(r.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(r.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(r.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(r.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(r.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(r.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(r.lightMap=this.lightMap.toJSON(e).uuid,r.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(r.aoMap=this.aoMap.toJSON(e).uuid,r.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(r.bumpMap=this.bumpMap.toJSON(e).uuid,r.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(r.normalMap=this.normalMap.toJSON(e).uuid,r.normalMapType=this.normalMapType,r.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(r.displacementMap=this.displacementMap.toJSON(e).uuid,r.displacementScale=this.displacementScale,r.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(r.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(r.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(r.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(r.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(r.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(r.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(r.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(r.combine=this.combine)),this.envMapRotation!==void 0&&(r.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(r.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(r.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(r.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(r.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(r.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(r.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(r.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(r.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(r.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(r.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(r.size=this.size),this.shadowSide!==null&&(r.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(r.sizeAttenuation=this.sizeAttenuation),this.blending!==Fs&&(r.blending=this.blending),this.side!==gr&&(r.side=this.side),this.vertexColors===!0&&(r.vertexColors=!0),this.opacity<1&&(r.opacity=this.opacity),this.transparent===!0&&(r.transparent=!0),this.blendSrc!==Zc&&(r.blendSrc=this.blendSrc),this.blendDst!==Qc&&(r.blendDst=this.blendDst),this.blendEquation!==Vr&&(r.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(r.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(r.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(r.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(r.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(r.blendAlpha=this.blendAlpha),this.depthFunc!==gl&&(r.depthFunc=this.depthFunc),this.depthTest===!1&&(r.depthTest=this.depthTest),this.depthWrite===!1&&(r.depthWrite=this.depthWrite),this.colorWrite===!1&&(r.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(r.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ep&&(r.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(r.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(r.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==vs&&(r.stencilFail=this.stencilFail),this.stencilZFail!==vs&&(r.stencilZFail=this.stencilZFail),this.stencilZPass!==vs&&(r.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(r.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(r.rotation=this.rotation),this.polygonOffset===!0&&(r.polygonOffset=!0),this.polygonOffsetFactor!==0&&(r.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(r.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(r.linewidth=this.linewidth),this.dashSize!==void 0&&(r.dashSize=this.dashSize),this.gapSize!==void 0&&(r.gapSize=this.gapSize),this.scale!==void 0&&(r.scale=this.scale),this.dithering===!0&&(r.dithering=!0),this.alphaTest>0&&(r.alphaTest=this.alphaTest),this.alphaHash===!0&&(r.alphaHash=!0),this.alphaToCoverage===!0&&(r.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(r.premultipliedAlpha=!0),this.forceSinglePass===!0&&(r.forceSinglePass=!0),this.wireframe===!0&&(r.wireframe=!0),this.wireframeLinewidth>1&&(r.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(r.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(r.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(r.flatShading=!0),this.visible===!1&&(r.visible=!1),this.toneMapped===!1&&(r.toneMapped=!1),this.fog===!1&&(r.fog=!1),Object.keys(this.userData).length>0&&(r.userData=this.userData);function a(u){const f=[];for(const d in u){const p=u[d];delete p.metadata,f.push(p)}return f}if(n){const u=a(e.textures),f=a(e.images);u.length>0&&(r.textures=u),f.length>0&&(r.images=f)}return r}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const n=e.clippingPlanes;let r=null;if(n!==null){const a=n.length;r=new Array(a);for(let u=0;u!==a;++u)r[u]=n[u].clone()}return this.clippingPlanes=r,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class Hm extends js{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new pt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vi,this.combine=Am,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Wt=new ee,tl=new gt;class _i{constructor(e,n,r=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=n,this.count=e!==void 0?e.length/n:0,this.normalized=r,this.usage=Tp,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=hr,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return Om("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,n,r){e*=this.itemSize,r*=n.itemSize;for(let a=0,u=this.itemSize;a<u;a++)this.array[e+a]=n.array[r+a];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let n=0,r=this.count;n<r;n++)tl.fromBufferAttribute(this,n),tl.applyMatrix3(e),this.setXY(n,tl.x,tl.y);else if(this.itemSize===3)for(let n=0,r=this.count;n<r;n++)Wt.fromBufferAttribute(this,n),Wt.applyMatrix3(e),this.setXYZ(n,Wt.x,Wt.y,Wt.z);return this}applyMatrix4(e){for(let n=0,r=this.count;n<r;n++)Wt.fromBufferAttribute(this,n),Wt.applyMatrix4(e),this.setXYZ(n,Wt.x,Wt.y,Wt.z);return this}applyNormalMatrix(e){for(let n=0,r=this.count;n<r;n++)Wt.fromBufferAttribute(this,n),Wt.applyNormalMatrix(e),this.setXYZ(n,Wt.x,Wt.y,Wt.z);return this}transformDirection(e){for(let n=0,r=this.count;n<r;n++)Wt.fromBufferAttribute(this,n),Wt.transformDirection(e),this.setXYZ(n,Wt.x,Wt.y,Wt.z);return this}set(e,n=0){return this.array.set(e,n),this}getComponent(e,n){let r=this.array[e*this.itemSize+n];return this.normalized&&(r=Lo(r,this.array)),r}setComponent(e,n,r){return this.normalized&&(r=Pn(r,this.array)),this.array[e*this.itemSize+n]=r,this}getX(e){let n=this.array[e*this.itemSize];return this.normalized&&(n=Lo(n,this.array)),n}setX(e,n){return this.normalized&&(n=Pn(n,this.array)),this.array[e*this.itemSize]=n,this}getY(e){let n=this.array[e*this.itemSize+1];return this.normalized&&(n=Lo(n,this.array)),n}setY(e,n){return this.normalized&&(n=Pn(n,this.array)),this.array[e*this.itemSize+1]=n,this}getZ(e){let n=this.array[e*this.itemSize+2];return this.normalized&&(n=Lo(n,this.array)),n}setZ(e,n){return this.normalized&&(n=Pn(n,this.array)),this.array[e*this.itemSize+2]=n,this}getW(e){let n=this.array[e*this.itemSize+3];return this.normalized&&(n=Lo(n,this.array)),n}setW(e,n){return this.normalized&&(n=Pn(n,this.array)),this.array[e*this.itemSize+3]=n,this}setXY(e,n,r){return e*=this.itemSize,this.normalized&&(n=Pn(n,this.array),r=Pn(r,this.array)),this.array[e+0]=n,this.array[e+1]=r,this}setXYZ(e,n,r,a){return e*=this.itemSize,this.normalized&&(n=Pn(n,this.array),r=Pn(r,this.array),a=Pn(a,this.array)),this.array[e+0]=n,this.array[e+1]=r,this.array[e+2]=a,this}setXYZW(e,n,r,a,u){return e*=this.itemSize,this.normalized&&(n=Pn(n,this.array),r=Pn(r,this.array),a=Pn(a,this.array),u=Pn(u,this.array)),this.array[e+0]=n,this.array[e+1]=r,this.array[e+2]=a,this.array[e+3]=u,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Tp&&(e.usage=this.usage),e}}class Vm extends _i{constructor(e,n,r){super(new Uint16Array(e),n,r)}}class Gm extends _i{constructor(e,n,r){super(new Uint32Array(e),n,r)}}class gn extends _i{constructor(e,n,r){super(new Float32Array(e),n,r)}}let p0=0;const qn=new Bt,kc=new sn,Rs=new ee,zn=new zo,Io=new zo,Jt=new ee;class ai extends Xs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:p0++}),this.uuid=ko(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Fm(e)?Gm:Vm)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,n){return this.attributes[e]=n,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,n,r=0){this.groups.push({start:e,count:n,materialIndex:r})}clearGroups(){this.groups=[]}setDrawRange(e,n){this.drawRange.start=e,this.drawRange.count=n}applyMatrix4(e){const n=this.attributes.position;n!==void 0&&(n.applyMatrix4(e),n.needsUpdate=!0);const r=this.attributes.normal;if(r!==void 0){const u=new ft().getNormalMatrix(e);r.applyNormalMatrix(u),r.needsUpdate=!0}const a=this.attributes.tangent;return a!==void 0&&(a.transformDirection(e),a.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return qn.makeRotationFromQuaternion(e),this.applyMatrix4(qn),this}rotateX(e){return qn.makeRotationX(e),this.applyMatrix4(qn),this}rotateY(e){return qn.makeRotationY(e),this.applyMatrix4(qn),this}rotateZ(e){return qn.makeRotationZ(e),this.applyMatrix4(qn),this}translate(e,n,r){return qn.makeTranslation(e,n,r),this.applyMatrix4(qn),this}scale(e,n,r){return qn.makeScale(e,n,r),this.applyMatrix4(qn),this}lookAt(e){return kc.lookAt(e),kc.updateMatrix(),this.applyMatrix4(kc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Rs).negate(),this.translate(Rs.x,Rs.y,Rs.z),this}setFromPoints(e){const n=[];for(let r=0,a=e.length;r<a;r++){const u=e[r];n.push(u.x,u.y,u.z||0)}return this.setAttribute("position",new gn(n,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new zo);const e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new ee(-1/0,-1/0,-1/0),new ee(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),n)for(let r=0,a=n.length;r<a;r++){const u=n[r];zn.setFromBufferAttribute(u),this.morphTargetsRelative?(Jt.addVectors(this.boundingBox.min,zn.min),this.boundingBox.expandByPoint(Jt),Jt.addVectors(this.boundingBox.max,zn.max),this.boundingBox.expandByPoint(Jt)):(this.boundingBox.expandByPoint(zn.min),this.boundingBox.expandByPoint(zn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Rl);const e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new ee,1/0);return}if(e){const r=this.boundingSphere.center;if(zn.setFromBufferAttribute(e),n)for(let u=0,f=n.length;u<f;u++){const d=n[u];Io.setFromBufferAttribute(d),this.morphTargetsRelative?(Jt.addVectors(zn.min,Io.min),zn.expandByPoint(Jt),Jt.addVectors(zn.max,Io.max),zn.expandByPoint(Jt)):(zn.expandByPoint(Io.min),zn.expandByPoint(Io.max))}zn.getCenter(r);let a=0;for(let u=0,f=e.count;u<f;u++)Jt.fromBufferAttribute(e,u),a=Math.max(a,r.distanceToSquared(Jt));if(n)for(let u=0,f=n.length;u<f;u++){const d=n[u],p=this.morphTargetsRelative;for(let m=0,g=d.count;m<g;m++)Jt.fromBufferAttribute(d,m),p&&(Rs.fromBufferAttribute(e,m),Jt.add(Rs)),a=Math.max(a,r.distanceToSquared(Jt))}this.boundingSphere.radius=Math.sqrt(a),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,n=this.attributes;if(e===null||n.position===void 0||n.normal===void 0||n.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const r=n.position,a=n.normal,u=n.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new _i(new Float32Array(4*r.count),4));const f=this.getAttribute("tangent"),d=[],p=[];for(let j=0;j<r.count;j++)d[j]=new ee,p[j]=new ee;const m=new ee,g=new ee,S=new ee,x=new gt,y=new gt,w=new gt,M=new ee,v=new ee;function _(j,R,A){m.fromBufferAttribute(r,j),g.fromBufferAttribute(r,R),S.fromBufferAttribute(r,A),x.fromBufferAttribute(u,j),y.fromBufferAttribute(u,R),w.fromBufferAttribute(u,A),g.sub(m),S.sub(m),y.sub(x),w.sub(x);const b=1/(y.x*w.y-w.x*y.y);isFinite(b)&&(M.copy(g).multiplyScalar(w.y).addScaledVector(S,-y.y).multiplyScalar(b),v.copy(S).multiplyScalar(y.x).addScaledVector(g,-w.x).multiplyScalar(b),d[j].add(M),d[R].add(M),d[A].add(M),p[j].add(v),p[R].add(v),p[A].add(v))}let I=this.groups;I.length===0&&(I=[{start:0,count:e.count}]);for(let j=0,R=I.length;j<R;++j){const A=I[j],b=A.start,V=A.count;for(let W=b,se=b+V;W<se;W+=3)_(e.getX(W+0),e.getX(W+1),e.getX(W+2))}const P=new ee,L=new ee,Q=new ee,O=new ee;function F(j){Q.fromBufferAttribute(a,j),O.copy(Q);const R=d[j];P.copy(R),P.sub(Q.multiplyScalar(Q.dot(R))).normalize(),L.crossVectors(O,R);const b=L.dot(p[j])<0?-1:1;f.setXYZW(j,P.x,P.y,P.z,b)}for(let j=0,R=I.length;j<R;++j){const A=I[j],b=A.start,V=A.count;for(let W=b,se=b+V;W<se;W+=3)F(e.getX(W+0)),F(e.getX(W+1)),F(e.getX(W+2))}}computeVertexNormals(){const e=this.index,n=this.getAttribute("position");if(n!==void 0){let r=this.getAttribute("normal");if(r===void 0)r=new _i(new Float32Array(n.count*3),3),this.setAttribute("normal",r);else for(let x=0,y=r.count;x<y;x++)r.setXYZ(x,0,0,0);const a=new ee,u=new ee,f=new ee,d=new ee,p=new ee,m=new ee,g=new ee,S=new ee;if(e)for(let x=0,y=e.count;x<y;x+=3){const w=e.getX(x+0),M=e.getX(x+1),v=e.getX(x+2);a.fromBufferAttribute(n,w),u.fromBufferAttribute(n,M),f.fromBufferAttribute(n,v),g.subVectors(f,u),S.subVectors(a,u),g.cross(S),d.fromBufferAttribute(r,w),p.fromBufferAttribute(r,M),m.fromBufferAttribute(r,v),d.add(g),p.add(g),m.add(g),r.setXYZ(w,d.x,d.y,d.z),r.setXYZ(M,p.x,p.y,p.z),r.setXYZ(v,m.x,m.y,m.z)}else for(let x=0,y=n.count;x<y;x+=3)a.fromBufferAttribute(n,x+0),u.fromBufferAttribute(n,x+1),f.fromBufferAttribute(n,x+2),g.subVectors(f,u),S.subVectors(a,u),g.cross(S),r.setXYZ(x+0,g.x,g.y,g.z),r.setXYZ(x+1,g.x,g.y,g.z),r.setXYZ(x+2,g.x,g.y,g.z);this.normalizeNormals(),r.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let n=0,r=e.count;n<r;n++)Jt.fromBufferAttribute(e,n),Jt.normalize(),e.setXYZ(n,Jt.x,Jt.y,Jt.z)}toNonIndexed(){function e(d,p){const m=d.array,g=d.itemSize,S=d.normalized,x=new m.constructor(p.length*g);let y=0,w=0;for(let M=0,v=p.length;M<v;M++){d.isInterleavedBufferAttribute?y=p[M]*d.data.stride+d.offset:y=p[M]*g;for(let _=0;_<g;_++)x[w++]=m[y++]}return new _i(x,g,S)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const n=new ai,r=this.index.array,a=this.attributes;for(const d in a){const p=a[d],m=e(p,r);n.setAttribute(d,m)}const u=this.morphAttributes;for(const d in u){const p=[],m=u[d];for(let g=0,S=m.length;g<S;g++){const x=m[g],y=e(x,r);p.push(y)}n.morphAttributes[d]=p}n.morphTargetsRelative=this.morphTargetsRelative;const f=this.groups;for(let d=0,p=f.length;d<p;d++){const m=f[d];n.addGroup(m.start,m.count,m.materialIndex)}return n}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const p=this.parameters;for(const m in p)p[m]!==void 0&&(e[m]=p[m]);return e}e.data={attributes:{}};const n=this.index;n!==null&&(e.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});const r=this.attributes;for(const p in r){const m=r[p];e.data.attributes[p]=m.toJSON(e.data)}const a={};let u=!1;for(const p in this.morphAttributes){const m=this.morphAttributes[p],g=[];for(let S=0,x=m.length;S<x;S++){const y=m[S];g.push(y.toJSON(e.data))}g.length>0&&(a[p]=g,u=!0)}u&&(e.data.morphAttributes=a,e.data.morphTargetsRelative=this.morphTargetsRelative);const f=this.groups;f.length>0&&(e.data.groups=JSON.parse(JSON.stringify(f)));const d=this.boundingSphere;return d!==null&&(e.data.boundingSphere={center:d.center.toArray(),radius:d.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const n={};this.name=e.name;const r=e.index;r!==null&&this.setIndex(r.clone(n));const a=e.attributes;for(const m in a){const g=a[m];this.setAttribute(m,g.clone(n))}const u=e.morphAttributes;for(const m in u){const g=[],S=u[m];for(let x=0,y=S.length;x<y;x++)g.push(S[x].clone(n));this.morphAttributes[m]=g}this.morphTargetsRelative=e.morphTargetsRelative;const f=e.groups;for(let m=0,g=f.length;m<g;m++){const S=f[m];this.addGroup(S.start,S.count,S.materialIndex)}const d=e.boundingBox;d!==null&&(this.boundingBox=d.clone());const p=e.boundingSphere;return p!==null&&(this.boundingSphere=p.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const kp=new Bt,Fr=new cf,nl=new Rl,Bp=new ee,Ps=new ee,bs=new ee,Ls=new ee,Bc=new ee,il=new ee,rl=new gt,sl=new gt,ol=new gt,zp=new ee,Hp=new ee,Vp=new ee,al=new ee,ll=new ee;class xt extends sn{constructor(e=new ai,n=new Hm){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=n,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const n=this.geometry.morphAttributes,r=Object.keys(n);if(r.length>0){const a=n[r[0]];if(a!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let u=0,f=a.length;u<f;u++){const d=a[u].name||String(u);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=u}}}}getVertexPosition(e,n){const r=this.geometry,a=r.attributes.position,u=r.morphAttributes.position,f=r.morphTargetsRelative;n.fromBufferAttribute(a,e);const d=this.morphTargetInfluences;if(u&&d){il.set(0,0,0);for(let p=0,m=u.length;p<m;p++){const g=d[p],S=u[p];g!==0&&(Bc.fromBufferAttribute(S,e),f?il.addScaledVector(Bc,g):il.addScaledVector(Bc.sub(n),g))}n.add(il)}return n}raycast(e,n){const r=this.geometry,a=this.material,u=this.matrixWorld;a!==void 0&&(r.boundingSphere===null&&r.computeBoundingSphere(),nl.copy(r.boundingSphere),nl.applyMatrix4(u),Fr.copy(e.ray).recast(e.near),!(nl.containsPoint(Fr.origin)===!1&&(Fr.intersectSphere(nl,Bp)===null||Fr.origin.distanceToSquared(Bp)>(e.far-e.near)**2))&&(kp.copy(u).invert(),Fr.copy(e.ray).applyMatrix4(kp),!(r.boundingBox!==null&&Fr.intersectsBox(r.boundingBox)===!1)&&this._computeIntersections(e,n,Fr)))}_computeIntersections(e,n,r){let a;const u=this.geometry,f=this.material,d=u.index,p=u.attributes.position,m=u.attributes.uv,g=u.attributes.uv1,S=u.attributes.normal,x=u.groups,y=u.drawRange;if(d!==null)if(Array.isArray(f))for(let w=0,M=x.length;w<M;w++){const v=x[w],_=f[v.materialIndex],I=Math.max(v.start,y.start),P=Math.min(d.count,Math.min(v.start+v.count,y.start+y.count));for(let L=I,Q=P;L<Q;L+=3){const O=d.getX(L),F=d.getX(L+1),j=d.getX(L+2);a=ul(this,_,e,r,m,g,S,O,F,j),a&&(a.faceIndex=Math.floor(L/3),a.face.materialIndex=v.materialIndex,n.push(a))}}else{const w=Math.max(0,y.start),M=Math.min(d.count,y.start+y.count);for(let v=w,_=M;v<_;v+=3){const I=d.getX(v),P=d.getX(v+1),L=d.getX(v+2);a=ul(this,f,e,r,m,g,S,I,P,L),a&&(a.faceIndex=Math.floor(v/3),n.push(a))}}else if(p!==void 0)if(Array.isArray(f))for(let w=0,M=x.length;w<M;w++){const v=x[w],_=f[v.materialIndex],I=Math.max(v.start,y.start),P=Math.min(p.count,Math.min(v.start+v.count,y.start+y.count));for(let L=I,Q=P;L<Q;L+=3){const O=L,F=L+1,j=L+2;a=ul(this,_,e,r,m,g,S,O,F,j),a&&(a.faceIndex=Math.floor(L/3),a.face.materialIndex=v.materialIndex,n.push(a))}}else{const w=Math.max(0,y.start),M=Math.min(p.count,y.start+y.count);for(let v=w,_=M;v<_;v+=3){const I=v,P=v+1,L=v+2;a=ul(this,f,e,r,m,g,S,I,P,L),a&&(a.faceIndex=Math.floor(v/3),n.push(a))}}}}function m0(o,e,n,r,a,u,f,d){let p;if(e.side===Ln?p=r.intersectTriangle(f,u,a,!0,d):p=r.intersectTriangle(a,u,f,e.side===gr,d),p===null)return null;ll.copy(d),ll.applyMatrix4(o.matrixWorld);const m=n.ray.origin.distanceTo(ll);return m<n.near||m>n.far?null:{distance:m,point:ll.clone(),object:o}}function ul(o,e,n,r,a,u,f,d,p,m){o.getVertexPosition(d,Ps),o.getVertexPosition(p,bs),o.getVertexPosition(m,Ls);const g=m0(o,e,n,r,Ps,bs,Ls,al);if(g){a&&(rl.fromBufferAttribute(a,d),sl.fromBufferAttribute(a,p),ol.fromBufferAttribute(a,m),g.uv=mi.getInterpolation(al,Ps,bs,Ls,rl,sl,ol,new gt)),u&&(rl.fromBufferAttribute(u,d),sl.fromBufferAttribute(u,p),ol.fromBufferAttribute(u,m),g.uv1=mi.getInterpolation(al,Ps,bs,Ls,rl,sl,ol,new gt)),f&&(zp.fromBufferAttribute(f,d),Hp.fromBufferAttribute(f,p),Vp.fromBufferAttribute(f,m),g.normal=mi.getInterpolation(al,Ps,bs,Ls,zp,Hp,Vp,new ee),g.normal.dot(r.direction)>0&&g.normal.multiplyScalar(-1));const S={a:d,b:p,c:m,normal:new ee,materialIndex:0};mi.getNormal(Ps,bs,Ls,S.normal),g.face=S}return g}class Xt extends ai{constructor(e=1,n=1,r=1,a=1,u=1,f=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:n,depth:r,widthSegments:a,heightSegments:u,depthSegments:f};const d=this;a=Math.floor(a),u=Math.floor(u),f=Math.floor(f);const p=[],m=[],g=[],S=[];let x=0,y=0;w("z","y","x",-1,-1,r,n,e,f,u,0),w("z","y","x",1,-1,r,n,-e,f,u,1),w("x","z","y",1,1,e,r,n,a,f,2),w("x","z","y",1,-1,e,r,-n,a,f,3),w("x","y","z",1,-1,e,n,r,a,u,4),w("x","y","z",-1,-1,e,n,-r,a,u,5),this.setIndex(p),this.setAttribute("position",new gn(m,3)),this.setAttribute("normal",new gn(g,3)),this.setAttribute("uv",new gn(S,2));function w(M,v,_,I,P,L,Q,O,F,j,R){const A=L/F,b=Q/j,V=L/2,W=Q/2,se=O/2,le=F+1,Z=j+1;let oe=0,B=0;const fe=new ee;for(let ae=0;ae<Z;ae++){const U=ae*b-W;for(let te=0;te<le;te++){const Pe=te*A-V;fe[M]=Pe*I,fe[v]=U*P,fe[_]=se,m.push(fe.x,fe.y,fe.z),fe[M]=0,fe[v]=0,fe[_]=O>0?1:-1,g.push(fe.x,fe.y,fe.z),S.push(te/F),S.push(1-ae/j),oe+=1}}for(let ae=0;ae<j;ae++)for(let U=0;U<F;U++){const te=x+U+le*ae,Pe=x+U+le*(ae+1),K=x+(U+1)+le*(ae+1),ue=x+(U+1)+le*ae;p.push(te,Pe,ue),p.push(Pe,K,ue),B+=6}d.addGroup(y,B,R),y+=B,x+=oe}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Xt(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Ws(o){const e={};for(const n in o){e[n]={};for(const r in o[n]){const a=o[n][r];a&&(a.isColor||a.isMatrix3||a.isMatrix4||a.isVector2||a.isVector3||a.isVector4||a.isTexture||a.isQuaternion)?a.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[n][r]=null):e[n][r]=a.clone():Array.isArray(a)?e[n][r]=a.slice():e[n][r]=a}}return e}function xn(o){const e={};for(let n=0;n<o.length;n++){const r=Ws(o[n]);for(const a in r)e[a]=r[a]}return e}function g0(o){const e=[];for(let n=0;n<o.length;n++)e.push(o[n].clone());return e}function Wm(o){const e=o.getRenderTarget();return e===null?o.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:wt.workingColorSpace}const _0={clone:Ws,merge:xn};var v0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,x0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class vr extends js{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=v0,this.fragmentShader=x0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ws(e.uniforms),this.uniformsGroups=g0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const n=super.toJSON(e);n.glslVersion=this.glslVersion,n.uniforms={};for(const a in this.uniforms){const f=this.uniforms[a].value;f&&f.isTexture?n.uniforms[a]={type:"t",value:f.toJSON(e).uuid}:f&&f.isColor?n.uniforms[a]={type:"c",value:f.getHex()}:f&&f.isVector2?n.uniforms[a]={type:"v2",value:f.toArray()}:f&&f.isVector3?n.uniforms[a]={type:"v3",value:f.toArray()}:f&&f.isVector4?n.uniforms[a]={type:"v4",value:f.toArray()}:f&&f.isMatrix3?n.uniforms[a]={type:"m3",value:f.toArray()}:f&&f.isMatrix4?n.uniforms[a]={type:"m4",value:f.toArray()}:n.uniforms[a]={value:f}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;const r={};for(const a in this.extensions)this.extensions[a]===!0&&(r[a]=!0);return Object.keys(r).length>0&&(n.extensions=r),n}}class Xm extends sn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Bt,this.projectionMatrix=new Bt,this.projectionMatrixInverse=new Bt,this.coordinateSystem=Oi}copy(e,n){return super.copy(e,n),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,n){super.updateWorldMatrix(e,n),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const fr=new ee,Gp=new gt,Wp=new gt;class Yn extends Xm{constructor(e=50,n=1,r=.1,a=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=r,this.far=a,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const n=.5*this.getFilmHeight()/e;this.fov=rf*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(yc*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return rf*2*Math.atan(Math.tan(yc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,n,r){fr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(fr.x,fr.y).multiplyScalar(-e/fr.z),fr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),r.set(fr.x,fr.y).multiplyScalar(-e/fr.z)}getViewSize(e,n){return this.getViewBounds(e,Gp,Wp),n.subVectors(Wp,Gp)}setViewOffset(e,n,r,a,u,f){this.aspect=e/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=r,this.view.offsetY=a,this.view.width=u,this.view.height=f,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let n=e*Math.tan(yc*.5*this.fov)/this.zoom,r=2*n,a=this.aspect*r,u=-.5*a;const f=this.view;if(this.view!==null&&this.view.enabled){const p=f.fullWidth,m=f.fullHeight;u+=f.offsetX*a/p,n-=f.offsetY*r/m,a*=f.width/p,r*=f.height/m}const d=this.filmOffset;d!==0&&(u+=e*d/this.getFilmWidth()),this.projectionMatrix.makePerspective(u,u+a,n,n-r,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const n=super.toJSON(e);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}}const Ds=-90,Ns=1;class S0 extends sn{constructor(e,n,r){super(),this.type="CubeCamera",this.renderTarget=r,this.coordinateSystem=null,this.activeMipmapLevel=0;const a=new Yn(Ds,Ns,e,n);a.layers=this.layers,this.add(a);const u=new Yn(Ds,Ns,e,n);u.layers=this.layers,this.add(u);const f=new Yn(Ds,Ns,e,n);f.layers=this.layers,this.add(f);const d=new Yn(Ds,Ns,e,n);d.layers=this.layers,this.add(d);const p=new Yn(Ds,Ns,e,n);p.layers=this.layers,this.add(p);const m=new Yn(Ds,Ns,e,n);m.layers=this.layers,this.add(m)}updateCoordinateSystem(){const e=this.coordinateSystem,n=this.children.concat(),[r,a,u,f,d,p]=n;for(const m of n)this.remove(m);if(e===Oi)r.up.set(0,1,0),r.lookAt(1,0,0),a.up.set(0,1,0),a.lookAt(-1,0,0),u.up.set(0,0,-1),u.lookAt(0,1,0),f.up.set(0,0,1),f.lookAt(0,-1,0),d.up.set(0,1,0),d.lookAt(0,0,1),p.up.set(0,1,0),p.lookAt(0,0,-1);else if(e===yl)r.up.set(0,-1,0),r.lookAt(-1,0,0),a.up.set(0,-1,0),a.lookAt(1,0,0),u.up.set(0,0,1),u.lookAt(0,1,0),f.up.set(0,0,-1),f.lookAt(0,-1,0),d.up.set(0,-1,0),d.lookAt(0,0,1),p.up.set(0,-1,0),p.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const m of n)this.add(m),m.updateMatrixWorld()}update(e,n){this.parent===null&&this.updateMatrixWorld();const{renderTarget:r,activeMipmapLevel:a}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[u,f,d,p,m,g]=this.children,S=e.getRenderTarget(),x=e.getActiveCubeFace(),y=e.getActiveMipmapLevel(),w=e.xr.enabled;e.xr.enabled=!1;const M=r.texture.generateMipmaps;r.texture.generateMipmaps=!1,e.setRenderTarget(r,0,a),e.render(n,u),e.setRenderTarget(r,1,a),e.render(n,f),e.setRenderTarget(r,2,a),e.render(n,d),e.setRenderTarget(r,3,a),e.render(n,p),e.setRenderTarget(r,4,a),e.render(n,m),r.texture.generateMipmaps=M,e.setRenderTarget(r,5,a),e.render(n,g),e.setRenderTarget(S,x,y),e.xr.enabled=w,r.texture.needsPMREMUpdate=!0}}class jm extends Dn{constructor(e,n,r,a,u,f,d,p,m,g){e=e!==void 0?e:[],n=n!==void 0?n:Bs,super(e,n,r,a,u,f,d,p,m,g),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class y0 extends qr{constructor(e=1,n={}){super(e,e,n),this.isWebGLCubeRenderTarget=!0;const r={width:e,height:e,depth:1},a=[r,r,r,r,r,r];this.texture=new jm(a,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=n.generateMipmaps!==void 0?n.generateMipmaps:!1,this.texture.minFilter=n.minFilter!==void 0?n.minFilter:oi}fromEquirectangularTexture(e,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;const r={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},a=new Xt(5,5,5),u=new vr({name:"CubemapFromEquirect",uniforms:Ws(r.uniforms),vertexShader:r.vertexShader,fragmentShader:r.fragmentShader,side:Ln,blending:pr});u.uniforms.tEquirect.value=n;const f=new xt(a,u),d=n.minFilter;return n.minFilter===jr&&(n.minFilter=oi),new S0(1,10,this).update(e,f),n.minFilter=d,f.geometry.dispose(),f.material.dispose(),this}clear(e,n,r,a){const u=e.getRenderTarget();for(let f=0;f<6;f++)e.setRenderTarget(this,f),e.clear(n,r,a);e.setRenderTarget(u)}}const zc=new ee,M0=new ee,E0=new ft;class zr{constructor(e=new ee(1,0,0),n=0){this.isPlane=!0,this.normal=e,this.constant=n}set(e,n){return this.normal.copy(e),this.constant=n,this}setComponents(e,n,r,a){return this.normal.set(e,n,r),this.constant=a,this}setFromNormalAndCoplanarPoint(e,n){return this.normal.copy(e),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(e,n,r){const a=zc.subVectors(r,n).cross(M0.subVectors(e,n)).normalize();return this.setFromNormalAndCoplanarPoint(a,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,n){return n.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,n){const r=e.delta(zc),a=this.normal.dot(r);if(a===0)return this.distanceToPoint(e.start)===0?n.copy(e.start):null;const u=-(e.start.dot(this.normal)+this.constant)/a;return u<0||u>1?null:n.copy(e.start).addScaledVector(r,u)}intersectsLine(e){const n=this.distanceToPoint(e.start),r=this.distanceToPoint(e.end);return n<0&&r>0||r<0&&n>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,n){const r=n||E0.getNormalMatrix(e),a=this.coplanarPoint(zc).applyMatrix4(e),u=this.normal.applyMatrix3(r).normalize();return this.constant=-a.dot(u),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Or=new Rl,cl=new ee;class df{constructor(e=new zr,n=new zr,r=new zr,a=new zr,u=new zr,f=new zr){this.planes=[e,n,r,a,u,f]}set(e,n,r,a,u,f){const d=this.planes;return d[0].copy(e),d[1].copy(n),d[2].copy(r),d[3].copy(a),d[4].copy(u),d[5].copy(f),this}copy(e){const n=this.planes;for(let r=0;r<6;r++)n[r].copy(e.planes[r]);return this}setFromProjectionMatrix(e,n=Oi){const r=this.planes,a=e.elements,u=a[0],f=a[1],d=a[2],p=a[3],m=a[4],g=a[5],S=a[6],x=a[7],y=a[8],w=a[9],M=a[10],v=a[11],_=a[12],I=a[13],P=a[14],L=a[15];if(r[0].setComponents(p-u,x-m,v-y,L-_).normalize(),r[1].setComponents(p+u,x+m,v+y,L+_).normalize(),r[2].setComponents(p+f,x+g,v+w,L+I).normalize(),r[3].setComponents(p-f,x-g,v-w,L-I).normalize(),r[4].setComponents(p-d,x-S,v-M,L-P).normalize(),n===Oi)r[5].setComponents(p+d,x+S,v+M,L+P).normalize();else if(n===yl)r[5].setComponents(d,S,M,P).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Or.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const n=e.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),Or.copy(n.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Or)}intersectsSprite(e){return Or.center.set(0,0,0),Or.radius=.7071067811865476,Or.applyMatrix4(e.matrixWorld),this.intersectsSphere(Or)}intersectsSphere(e){const n=this.planes,r=e.center,a=-e.radius;for(let u=0;u<6;u++)if(n[u].distanceToPoint(r)<a)return!1;return!0}intersectsBox(e){const n=this.planes;for(let r=0;r<6;r++){const a=n[r];if(cl.x=a.normal.x>0?e.max.x:e.min.x,cl.y=a.normal.y>0?e.max.y:e.min.y,cl.z=a.normal.z>0?e.max.z:e.min.z,a.distanceToPoint(cl)<0)return!1}return!0}containsPoint(e){const n=this.planes;for(let r=0;r<6;r++)if(n[r].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function qm(){let o=null,e=!1,n=null,r=null;function a(u,f){n(u,f),r=o.requestAnimationFrame(a)}return{start:function(){e!==!0&&n!==null&&(r=o.requestAnimationFrame(a),e=!0)},stop:function(){o.cancelAnimationFrame(r),e=!1},setAnimationLoop:function(u){n=u},setContext:function(u){o=u}}}function T0(o){const e=new WeakMap;function n(d,p){const m=d.array,g=d.usage,S=m.byteLength,x=o.createBuffer();o.bindBuffer(p,x),o.bufferData(p,m,g),d.onUploadCallback();let y;if(m instanceof Float32Array)y=o.FLOAT;else if(m instanceof Uint16Array)d.isFloat16BufferAttribute?y=o.HALF_FLOAT:y=o.UNSIGNED_SHORT;else if(m instanceof Int16Array)y=o.SHORT;else if(m instanceof Uint32Array)y=o.UNSIGNED_INT;else if(m instanceof Int32Array)y=o.INT;else if(m instanceof Int8Array)y=o.BYTE;else if(m instanceof Uint8Array)y=o.UNSIGNED_BYTE;else if(m instanceof Uint8ClampedArray)y=o.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+m);return{buffer:x,type:y,bytesPerElement:m.BYTES_PER_ELEMENT,version:d.version,size:S}}function r(d,p,m){const g=p.array,S=p._updateRange,x=p.updateRanges;if(o.bindBuffer(m,d),S.count===-1&&x.length===0&&o.bufferSubData(m,0,g),x.length!==0){for(let y=0,w=x.length;y<w;y++){const M=x[y];o.bufferSubData(m,M.start*g.BYTES_PER_ELEMENT,g,M.start,M.count)}p.clearUpdateRanges()}S.count!==-1&&(o.bufferSubData(m,S.offset*g.BYTES_PER_ELEMENT,g,S.offset,S.count),S.count=-1),p.onUploadCallback()}function a(d){return d.isInterleavedBufferAttribute&&(d=d.data),e.get(d)}function u(d){d.isInterleavedBufferAttribute&&(d=d.data);const p=e.get(d);p&&(o.deleteBuffer(p.buffer),e.delete(d))}function f(d,p){if(d.isGLBufferAttribute){const g=e.get(d);(!g||g.version<d.version)&&e.set(d,{buffer:d.buffer,type:d.type,bytesPerElement:d.elementSize,version:d.version});return}d.isInterleavedBufferAttribute&&(d=d.data);const m=e.get(d);if(m===void 0)e.set(d,n(d,p));else if(m.version<d.version){if(m.size!==d.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(m.buffer,d,p),m.version=d.version}}return{get:a,remove:u,update:f}}class Ho extends ai{constructor(e=1,n=1,r=1,a=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:n,widthSegments:r,heightSegments:a};const u=e/2,f=n/2,d=Math.floor(r),p=Math.floor(a),m=d+1,g=p+1,S=e/d,x=n/p,y=[],w=[],M=[],v=[];for(let _=0;_<g;_++){const I=_*x-f;for(let P=0;P<m;P++){const L=P*S-u;w.push(L,-I,0),M.push(0,0,1),v.push(P/d),v.push(1-_/p)}}for(let _=0;_<p;_++)for(let I=0;I<d;I++){const P=I+m*_,L=I+m*(_+1),Q=I+1+m*(_+1),O=I+1+m*_;y.push(P,L,O),y.push(L,Q,O)}this.setIndex(y),this.setAttribute("position",new gn(w,3)),this.setAttribute("normal",new gn(M,3)),this.setAttribute("uv",new gn(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ho(e.width,e.height,e.widthSegments,e.heightSegments)}}var w0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,A0=`#ifdef USE_ALPHAHASH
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
#endif`,C0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,R0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,P0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,b0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,L0=`#ifdef USE_AOMAP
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
#endif`,D0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,N0=`#ifdef USE_BATCHING
	attribute float batchId;
	uniform highp sampler2D batchingTexture;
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
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,U0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,I0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,F0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,O0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,k0=`#ifdef USE_IRIDESCENCE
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
#endif`,B0=`#ifdef USE_BUMPMAP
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
#endif`,z0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,H0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,V0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,G0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,W0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,X0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,j0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,q0=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( batchId );
	vColor.xyz *= batchingColor.xyz;
#endif`,Y0=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
float luminance( const in vec3 rgb ) {
	const vec3 weights = vec3( 0.2126729, 0.7151522, 0.0721750 );
	return dot( weights, rgb );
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
} // validated`,K0=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,$0=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Z0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Q0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,J0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ex=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,tx="gl_FragColor = linearToOutputTexel( gl_FragColor );",nx=`
const mat3 LINEAR_SRGB_TO_LINEAR_DISPLAY_P3 = mat3(
	vec3( 0.8224621, 0.177538, 0.0 ),
	vec3( 0.0331941, 0.9668058, 0.0 ),
	vec3( 0.0170827, 0.0723974, 0.9105199 )
);
const mat3 LINEAR_DISPLAY_P3_TO_LINEAR_SRGB = mat3(
	vec3( 1.2249401, - 0.2249404, 0.0 ),
	vec3( - 0.0420569, 1.0420571, 0.0 ),
	vec3( - 0.0196376, - 0.0786361, 1.0982735 )
);
vec4 LinearSRGBToLinearDisplayP3( in vec4 value ) {
	return vec4( value.rgb * LINEAR_SRGB_TO_LINEAR_DISPLAY_P3, value.a );
}
vec4 LinearDisplayP3ToLinearSRGB( in vec4 value ) {
	return vec4( value.rgb * LINEAR_DISPLAY_P3_TO_LINEAR_SRGB, value.a );
}
vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}
vec4 LinearToLinear( in vec4 value ) {
	return value;
}
vec4 LinearTosRGB( in vec4 value ) {
	return sRGBTransferOETF( value );
}`,ix=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,rx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,sx=`#ifdef USE_ENVMAP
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
#endif`,ox=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ax=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,lx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ux=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,cx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,dx=`#ifdef USE_GRADIENTMAP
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
}`,hx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,px=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,mx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,gx=`uniform bool receiveShadow;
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
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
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
#endif`,_x=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,vx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,xx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Sx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,yx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Mx=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,Ex=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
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
		vec3 iridescenceF0;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
		float roughness = material.clearcoatRoughness;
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
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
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
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Tx=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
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
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,wx=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Ax=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Cx=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Rx=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Px=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,bx=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Lx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Dx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Nx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Ux=`#if defined( USE_POINTS_UV )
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
#endif`,Ix=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Fx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ox=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,kx=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Bx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,zx=`#ifdef USE_MORPHTARGETS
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
#endif`,Hx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Vx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Gx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Wx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Xx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,jx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,qx=`#ifdef USE_NORMALMAP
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
#endif`,Yx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Kx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,$x=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Zx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Qx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Jx=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;
const vec3 PackFactors = vec3( 256. * 256. * 256., 256. * 256., 256. );
const vec4 UnpackFactors = UnpackDownscale / vec4( PackFactors, 1. );
const float ShiftRight8 = 1. / 256.;
vec4 packDepthToRGBA( const in float v ) {
	vec4 r = vec4( fract( v * PackFactors ), v );
	r.yzw -= r.xyz * ShiftRight8;	return r * PackUpscale;
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors );
}
vec2 packDepthToRG( in highp float v ) {
	return packDepthToRGBA( v ).yx;
}
float unpackRGToDepth( const in highp vec2 v ) {
	return unpackRGBAToDepth( vec4( v.xy, 0.0, 0.0 ) );
}
vec4 pack2HalfToRGBA( vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,eS=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,tS=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,nS=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,iS=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,rS=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,sS=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,oS=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return shadow;
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return shadow;
	}
#endif`,aS=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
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
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,lS=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,uS=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,cS=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,fS=`#ifdef USE_SKINNING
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
#endif`,dS=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,hS=`#ifdef USE_SKINNING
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
#endif`,pS=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,mS=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,gS=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,_S=`#ifndef saturate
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
vec3 OptimizedCineonToneMapping( vec3 color ) {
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,vS=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,xS=`#ifdef USE_TRANSMISSION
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
#endif`,SS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,yS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,MS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ES=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const TS=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,wS=`uniform sampler2D t2D;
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
}`,AS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,CS=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,RS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,PS=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,bS=`#include <common>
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
}`,LS=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#endif
}`,DS=`#define DISTANCE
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
}`,NS=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,US=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,IS=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,FS=`uniform float scale;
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
}`,OS=`uniform vec3 diffuse;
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
}`,kS=`#include <common>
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
}`,BS=`uniform vec3 diffuse;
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
}`,zS=`#define LAMBERT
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
}`,HS=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,VS=`#define MATCAP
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
}`,GS=`#define MATCAP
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
}`,WS=`#define NORMAL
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
}`,XS=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,jS=`#define PHONG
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
}`,qS=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
}`,YS=`#define STANDARD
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
}`,KS=`#define STANDARD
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
#ifdef USE_DISPERSION
	uniform float dispersion;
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
#include <packing>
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
#include <cube_uv_reflection_fragment>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,$S=`#define TOON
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
}`,ZS=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,QS=`uniform float size;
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
}`,JS=`uniform vec3 diffuse;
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
}`,ey=`#include <common>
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
}`,ty=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,ny=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix * vec4( 0.0, 0.0, 0.0, 1.0 );
	vec2 scale;
	scale.x = length( vec3( modelMatrix[ 0 ].x, modelMatrix[ 0 ].y, modelMatrix[ 0 ].z ) );
	scale.y = length( vec3( modelMatrix[ 1 ].x, modelMatrix[ 1 ].y, modelMatrix[ 1 ].z ) );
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
}`,iy=`uniform vec3 diffuse;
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
}`,ct={alphahash_fragment:w0,alphahash_pars_fragment:A0,alphamap_fragment:C0,alphamap_pars_fragment:R0,alphatest_fragment:P0,alphatest_pars_fragment:b0,aomap_fragment:L0,aomap_pars_fragment:D0,batching_pars_vertex:N0,batching_vertex:U0,begin_vertex:I0,beginnormal_vertex:F0,bsdfs:O0,iridescence_fragment:k0,bumpmap_pars_fragment:B0,clipping_planes_fragment:z0,clipping_planes_pars_fragment:H0,clipping_planes_pars_vertex:V0,clipping_planes_vertex:G0,color_fragment:W0,color_pars_fragment:X0,color_pars_vertex:j0,color_vertex:q0,common:Y0,cube_uv_reflection_fragment:K0,defaultnormal_vertex:$0,displacementmap_pars_vertex:Z0,displacementmap_vertex:Q0,emissivemap_fragment:J0,emissivemap_pars_fragment:ex,colorspace_fragment:tx,colorspace_pars_fragment:nx,envmap_fragment:ix,envmap_common_pars_fragment:rx,envmap_pars_fragment:sx,envmap_pars_vertex:ox,envmap_physical_pars_fragment:_x,envmap_vertex:ax,fog_vertex:lx,fog_pars_vertex:ux,fog_fragment:cx,fog_pars_fragment:fx,gradientmap_pars_fragment:dx,lightmap_pars_fragment:hx,lights_lambert_fragment:px,lights_lambert_pars_fragment:mx,lights_pars_begin:gx,lights_toon_fragment:vx,lights_toon_pars_fragment:xx,lights_phong_fragment:Sx,lights_phong_pars_fragment:yx,lights_physical_fragment:Mx,lights_physical_pars_fragment:Ex,lights_fragment_begin:Tx,lights_fragment_maps:wx,lights_fragment_end:Ax,logdepthbuf_fragment:Cx,logdepthbuf_pars_fragment:Rx,logdepthbuf_pars_vertex:Px,logdepthbuf_vertex:bx,map_fragment:Lx,map_pars_fragment:Dx,map_particle_fragment:Nx,map_particle_pars_fragment:Ux,metalnessmap_fragment:Ix,metalnessmap_pars_fragment:Fx,morphinstance_vertex:Ox,morphcolor_vertex:kx,morphnormal_vertex:Bx,morphtarget_pars_vertex:zx,morphtarget_vertex:Hx,normal_fragment_begin:Vx,normal_fragment_maps:Gx,normal_pars_fragment:Wx,normal_pars_vertex:Xx,normal_vertex:jx,normalmap_pars_fragment:qx,clearcoat_normal_fragment_begin:Yx,clearcoat_normal_fragment_maps:Kx,clearcoat_pars_fragment:$x,iridescence_pars_fragment:Zx,opaque_fragment:Qx,packing:Jx,premultiplied_alpha_fragment:eS,project_vertex:tS,dithering_fragment:nS,dithering_pars_fragment:iS,roughnessmap_fragment:rS,roughnessmap_pars_fragment:sS,shadowmap_pars_fragment:oS,shadowmap_pars_vertex:aS,shadowmap_vertex:lS,shadowmask_pars_fragment:uS,skinbase_vertex:cS,skinning_pars_vertex:fS,skinning_vertex:dS,skinnormal_vertex:hS,specularmap_fragment:pS,specularmap_pars_fragment:mS,tonemapping_fragment:gS,tonemapping_pars_fragment:_S,transmission_fragment:vS,transmission_pars_fragment:xS,uv_pars_fragment:SS,uv_pars_vertex:yS,uv_vertex:MS,worldpos_vertex:ES,background_vert:TS,background_frag:wS,backgroundCube_vert:AS,backgroundCube_frag:CS,cube_vert:RS,cube_frag:PS,depth_vert:bS,depth_frag:LS,distanceRGBA_vert:DS,distanceRGBA_frag:NS,equirect_vert:US,equirect_frag:IS,linedashed_vert:FS,linedashed_frag:OS,meshbasic_vert:kS,meshbasic_frag:BS,meshlambert_vert:zS,meshlambert_frag:HS,meshmatcap_vert:VS,meshmatcap_frag:GS,meshnormal_vert:WS,meshnormal_frag:XS,meshphong_vert:jS,meshphong_frag:qS,meshphysical_vert:YS,meshphysical_frag:KS,meshtoon_vert:$S,meshtoon_frag:ZS,points_vert:QS,points_frag:JS,shadow_vert:ey,shadow_frag:ty,sprite_vert:ny,sprite_frag:iy},be={common:{diffuse:{value:new pt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ft},alphaMap:{value:null},alphaMapTransform:{value:new ft},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ft}},envmap:{envMap:{value:null},envMapRotation:{value:new ft},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ft}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ft}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ft},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ft},normalScale:{value:new gt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ft},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ft}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ft}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ft}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new pt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new pt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ft},alphaTest:{value:0},uvTransform:{value:new ft}},sprite:{diffuse:{value:new pt(16777215)},opacity:{value:1},center:{value:new gt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ft},alphaMap:{value:null},alphaMapTransform:{value:new ft},alphaTest:{value:0}}},pi={basic:{uniforms:xn([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.fog]),vertexShader:ct.meshbasic_vert,fragmentShader:ct.meshbasic_frag},lambert:{uniforms:xn([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.fog,be.lights,{emissive:{value:new pt(0)}}]),vertexShader:ct.meshlambert_vert,fragmentShader:ct.meshlambert_frag},phong:{uniforms:xn([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.fog,be.lights,{emissive:{value:new pt(0)},specular:{value:new pt(1118481)},shininess:{value:30}}]),vertexShader:ct.meshphong_vert,fragmentShader:ct.meshphong_frag},standard:{uniforms:xn([be.common,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.roughnessmap,be.metalnessmap,be.fog,be.lights,{emissive:{value:new pt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ct.meshphysical_vert,fragmentShader:ct.meshphysical_frag},toon:{uniforms:xn([be.common,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.gradientmap,be.fog,be.lights,{emissive:{value:new pt(0)}}]),vertexShader:ct.meshtoon_vert,fragmentShader:ct.meshtoon_frag},matcap:{uniforms:xn([be.common,be.bumpmap,be.normalmap,be.displacementmap,be.fog,{matcap:{value:null}}]),vertexShader:ct.meshmatcap_vert,fragmentShader:ct.meshmatcap_frag},points:{uniforms:xn([be.points,be.fog]),vertexShader:ct.points_vert,fragmentShader:ct.points_frag},dashed:{uniforms:xn([be.common,be.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ct.linedashed_vert,fragmentShader:ct.linedashed_frag},depth:{uniforms:xn([be.common,be.displacementmap]),vertexShader:ct.depth_vert,fragmentShader:ct.depth_frag},normal:{uniforms:xn([be.common,be.bumpmap,be.normalmap,be.displacementmap,{opacity:{value:1}}]),vertexShader:ct.meshnormal_vert,fragmentShader:ct.meshnormal_frag},sprite:{uniforms:xn([be.sprite,be.fog]),vertexShader:ct.sprite_vert,fragmentShader:ct.sprite_frag},background:{uniforms:{uvTransform:{value:new ft},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ct.background_vert,fragmentShader:ct.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ft}},vertexShader:ct.backgroundCube_vert,fragmentShader:ct.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ct.cube_vert,fragmentShader:ct.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ct.equirect_vert,fragmentShader:ct.equirect_frag},distanceRGBA:{uniforms:xn([be.common,be.displacementmap,{referencePosition:{value:new ee},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ct.distanceRGBA_vert,fragmentShader:ct.distanceRGBA_frag},shadow:{uniforms:xn([be.lights,be.fog,{color:{value:new pt(0)},opacity:{value:1}}]),vertexShader:ct.shadow_vert,fragmentShader:ct.shadow_frag}};pi.physical={uniforms:xn([pi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ft},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ft},clearcoatNormalScale:{value:new gt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ft},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ft},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ft},sheen:{value:0},sheenColor:{value:new pt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ft},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ft},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ft},transmissionSamplerSize:{value:new gt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ft},attenuationDistance:{value:0},attenuationColor:{value:new pt(0)},specularColor:{value:new pt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ft},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ft},anisotropyVector:{value:new gt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ft}}]),vertexShader:ct.meshphysical_vert,fragmentShader:ct.meshphysical_frag};const fl={r:0,b:0,g:0},kr=new vi,ry=new Bt;function sy(o,e,n,r,a,u,f){const d=new pt(0);let p=u===!0?0:1,m,g,S=null,x=0,y=null;function w(I){let P=I.isScene===!0?I.background:null;return P&&P.isTexture&&(P=(I.backgroundBlurriness>0?n:e).get(P)),P}function M(I){let P=!1;const L=w(I);L===null?_(d,p):L&&L.isColor&&(_(L,1),P=!0);const Q=o.xr.getEnvironmentBlendMode();Q==="additive"?r.buffers.color.setClear(0,0,0,1,f):Q==="alpha-blend"&&r.buffers.color.setClear(0,0,0,0,f),(o.autoClear||P)&&(r.buffers.depth.setTest(!0),r.buffers.depth.setMask(!0),r.buffers.color.setMask(!0),o.clear(o.autoClearColor,o.autoClearDepth,o.autoClearStencil))}function v(I,P){const L=w(P);L&&(L.isCubeTexture||L.mapping===wl)?(g===void 0&&(g=new xt(new Xt(1,1,1),new vr({name:"BackgroundCubeMaterial",uniforms:Ws(pi.backgroundCube.uniforms),vertexShader:pi.backgroundCube.vertexShader,fragmentShader:pi.backgroundCube.fragmentShader,side:Ln,depthTest:!1,depthWrite:!1,fog:!1})),g.geometry.deleteAttribute("normal"),g.geometry.deleteAttribute("uv"),g.onBeforeRender=function(Q,O,F){this.matrixWorld.copyPosition(F.matrixWorld)},Object.defineProperty(g.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),a.update(g)),kr.copy(P.backgroundRotation),kr.x*=-1,kr.y*=-1,kr.z*=-1,L.isCubeTexture&&L.isRenderTargetTexture===!1&&(kr.y*=-1,kr.z*=-1),g.material.uniforms.envMap.value=L,g.material.uniforms.flipEnvMap.value=L.isCubeTexture&&L.isRenderTargetTexture===!1?-1:1,g.material.uniforms.backgroundBlurriness.value=P.backgroundBlurriness,g.material.uniforms.backgroundIntensity.value=P.backgroundIntensity,g.material.uniforms.backgroundRotation.value.setFromMatrix4(ry.makeRotationFromEuler(kr)),g.material.toneMapped=wt.getTransfer(L.colorSpace)!==Dt,(S!==L||x!==L.version||y!==o.toneMapping)&&(g.material.needsUpdate=!0,S=L,x=L.version,y=o.toneMapping),g.layers.enableAll(),I.unshift(g,g.geometry,g.material,0,0,null)):L&&L.isTexture&&(m===void 0&&(m=new xt(new Ho(2,2),new vr({name:"BackgroundMaterial",uniforms:Ws(pi.background.uniforms),vertexShader:pi.background.vertexShader,fragmentShader:pi.background.fragmentShader,side:gr,depthTest:!1,depthWrite:!1,fog:!1})),m.geometry.deleteAttribute("normal"),Object.defineProperty(m.material,"map",{get:function(){return this.uniforms.t2D.value}}),a.update(m)),m.material.uniforms.t2D.value=L,m.material.uniforms.backgroundIntensity.value=P.backgroundIntensity,m.material.toneMapped=wt.getTransfer(L.colorSpace)!==Dt,L.matrixAutoUpdate===!0&&L.updateMatrix(),m.material.uniforms.uvTransform.value.copy(L.matrix),(S!==L||x!==L.version||y!==o.toneMapping)&&(m.material.needsUpdate=!0,S=L,x=L.version,y=o.toneMapping),m.layers.enableAll(),I.unshift(m,m.geometry,m.material,0,0,null))}function _(I,P){I.getRGB(fl,Wm(o)),r.buffers.color.setClear(fl.r,fl.g,fl.b,P,f)}return{getClearColor:function(){return d},setClearColor:function(I,P=1){d.set(I),p=P,_(d,p)},getClearAlpha:function(){return p},setClearAlpha:function(I){p=I,_(d,p)},render:M,addToRenderList:v}}function oy(o,e){const n=o.getParameter(o.MAX_VERTEX_ATTRIBS),r={},a=x(null);let u=a,f=!1;function d(A,b,V,W,se){let le=!1;const Z=S(W,V,b);u!==Z&&(u=Z,m(u.object)),le=y(A,W,V,se),le&&w(A,W,V,se),se!==null&&e.update(se,o.ELEMENT_ARRAY_BUFFER),(le||f)&&(f=!1,L(A,b,V,W),se!==null&&o.bindBuffer(o.ELEMENT_ARRAY_BUFFER,e.get(se).buffer))}function p(){return o.createVertexArray()}function m(A){return o.bindVertexArray(A)}function g(A){return o.deleteVertexArray(A)}function S(A,b,V){const W=V.wireframe===!0;let se=r[A.id];se===void 0&&(se={},r[A.id]=se);let le=se[b.id];le===void 0&&(le={},se[b.id]=le);let Z=le[W];return Z===void 0&&(Z=x(p()),le[W]=Z),Z}function x(A){const b=[],V=[],W=[];for(let se=0;se<n;se++)b[se]=0,V[se]=0,W[se]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:b,enabledAttributes:V,attributeDivisors:W,object:A,attributes:{},index:null}}function y(A,b,V,W){const se=u.attributes,le=b.attributes;let Z=0;const oe=V.getAttributes();for(const B in oe)if(oe[B].location>=0){const ae=se[B];let U=le[B];if(U===void 0&&(B==="instanceMatrix"&&A.instanceMatrix&&(U=A.instanceMatrix),B==="instanceColor"&&A.instanceColor&&(U=A.instanceColor)),ae===void 0||ae.attribute!==U||U&&ae.data!==U.data)return!0;Z++}return u.attributesNum!==Z||u.index!==W}function w(A,b,V,W){const se={},le=b.attributes;let Z=0;const oe=V.getAttributes();for(const B in oe)if(oe[B].location>=0){let ae=le[B];ae===void 0&&(B==="instanceMatrix"&&A.instanceMatrix&&(ae=A.instanceMatrix),B==="instanceColor"&&A.instanceColor&&(ae=A.instanceColor));const U={};U.attribute=ae,ae&&ae.data&&(U.data=ae.data),se[B]=U,Z++}u.attributes=se,u.attributesNum=Z,u.index=W}function M(){const A=u.newAttributes;for(let b=0,V=A.length;b<V;b++)A[b]=0}function v(A){_(A,0)}function _(A,b){const V=u.newAttributes,W=u.enabledAttributes,se=u.attributeDivisors;V[A]=1,W[A]===0&&(o.enableVertexAttribArray(A),W[A]=1),se[A]!==b&&(o.vertexAttribDivisor(A,b),se[A]=b)}function I(){const A=u.newAttributes,b=u.enabledAttributes;for(let V=0,W=b.length;V<W;V++)b[V]!==A[V]&&(o.disableVertexAttribArray(V),b[V]=0)}function P(A,b,V,W,se,le,Z){Z===!0?o.vertexAttribIPointer(A,b,V,se,le):o.vertexAttribPointer(A,b,V,W,se,le)}function L(A,b,V,W){M();const se=W.attributes,le=V.getAttributes(),Z=b.defaultAttributeValues;for(const oe in le){const B=le[oe];if(B.location>=0){let fe=se[oe];if(fe===void 0&&(oe==="instanceMatrix"&&A.instanceMatrix&&(fe=A.instanceMatrix),oe==="instanceColor"&&A.instanceColor&&(fe=A.instanceColor)),fe!==void 0){const ae=fe.normalized,U=fe.itemSize,te=e.get(fe);if(te===void 0)continue;const Pe=te.buffer,K=te.type,ue=te.bytesPerElement,ge=K===o.INT||K===o.UNSIGNED_INT||fe.gpuType===Rm;if(fe.isInterleavedBufferAttribute){const pe=fe.data,Le=pe.stride,Fe=fe.offset;if(pe.isInstancedInterleavedBuffer){for(let Ke=0;Ke<B.locationSize;Ke++)_(B.location+Ke,pe.meshPerAttribute);A.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=pe.meshPerAttribute*pe.count)}else for(let Ke=0;Ke<B.locationSize;Ke++)v(B.location+Ke);o.bindBuffer(o.ARRAY_BUFFER,Pe);for(let Ke=0;Ke<B.locationSize;Ke++)P(B.location+Ke,U/B.locationSize,K,ae,Le*ue,(Fe+U/B.locationSize*Ke)*ue,ge)}else{if(fe.isInstancedBufferAttribute){for(let pe=0;pe<B.locationSize;pe++)_(B.location+pe,fe.meshPerAttribute);A.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=fe.meshPerAttribute*fe.count)}else for(let pe=0;pe<B.locationSize;pe++)v(B.location+pe);o.bindBuffer(o.ARRAY_BUFFER,Pe);for(let pe=0;pe<B.locationSize;pe++)P(B.location+pe,U/B.locationSize,K,ae,U*ue,U/B.locationSize*pe*ue,ge)}}else if(Z!==void 0){const ae=Z[oe];if(ae!==void 0)switch(ae.length){case 2:o.vertexAttrib2fv(B.location,ae);break;case 3:o.vertexAttrib3fv(B.location,ae);break;case 4:o.vertexAttrib4fv(B.location,ae);break;default:o.vertexAttrib1fv(B.location,ae)}}}}I()}function Q(){j();for(const A in r){const b=r[A];for(const V in b){const W=b[V];for(const se in W)g(W[se].object),delete W[se];delete b[V]}delete r[A]}}function O(A){if(r[A.id]===void 0)return;const b=r[A.id];for(const V in b){const W=b[V];for(const se in W)g(W[se].object),delete W[se];delete b[V]}delete r[A.id]}function F(A){for(const b in r){const V=r[b];if(V[A.id]===void 0)continue;const W=V[A.id];for(const se in W)g(W[se].object),delete W[se];delete V[A.id]}}function j(){R(),f=!0,u!==a&&(u=a,m(u.object))}function R(){a.geometry=null,a.program=null,a.wireframe=!1}return{setup:d,reset:j,resetDefaultState:R,dispose:Q,releaseStatesOfGeometry:O,releaseStatesOfProgram:F,initAttributes:M,enableAttribute:v,disableUnusedAttributes:I}}function ay(o,e,n){let r;function a(m){r=m}function u(m,g){o.drawArrays(r,m,g),n.update(g,r,1)}function f(m,g,S){S!==0&&(o.drawArraysInstanced(r,m,g,S),n.update(g,r,S))}function d(m,g,S){if(S===0)return;const x=e.get("WEBGL_multi_draw");if(x===null)for(let y=0;y<S;y++)this.render(m[y],g[y]);else{x.multiDrawArraysWEBGL(r,m,0,g,0,S);let y=0;for(let w=0;w<S;w++)y+=g[w];n.update(y,r,1)}}function p(m,g,S,x){if(S===0)return;const y=e.get("WEBGL_multi_draw");if(y===null)for(let w=0;w<m.length;w++)f(m[w],g[w],x[w]);else{y.multiDrawArraysInstancedWEBGL(r,m,0,g,0,x,0,S);let w=0;for(let M=0;M<S;M++)w+=g[M];for(let M=0;M<x.length;M++)n.update(w,r,x[M])}}this.setMode=a,this.render=u,this.renderInstances=f,this.renderMultiDraw=d,this.renderMultiDrawInstances=p}function ly(o,e,n,r){let a;function u(){if(a!==void 0)return a;if(e.has("EXT_texture_filter_anisotropic")===!0){const O=e.get("EXT_texture_filter_anisotropic");a=o.getParameter(O.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else a=0;return a}function f(O){return!(O!==gi&&r.convert(O)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_FORMAT))}function d(O){const F=O===Al&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(O!==_r&&r.convert(O)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_TYPE)&&O!==hr&&!F)}function p(O){if(O==="highp"){if(o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.HIGH_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.HIGH_FLOAT).precision>0)return"highp";O="mediump"}return O==="mediump"&&o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.MEDIUM_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let m=n.precision!==void 0?n.precision:"highp";const g=p(m);g!==m&&(console.warn("THREE.WebGLRenderer:",m,"not supported, using",g,"instead."),m=g);const S=n.logarithmicDepthBuffer===!0,x=o.getParameter(o.MAX_TEXTURE_IMAGE_UNITS),y=o.getParameter(o.MAX_VERTEX_TEXTURE_IMAGE_UNITS),w=o.getParameter(o.MAX_TEXTURE_SIZE),M=o.getParameter(o.MAX_CUBE_MAP_TEXTURE_SIZE),v=o.getParameter(o.MAX_VERTEX_ATTRIBS),_=o.getParameter(o.MAX_VERTEX_UNIFORM_VECTORS),I=o.getParameter(o.MAX_VARYING_VECTORS),P=o.getParameter(o.MAX_FRAGMENT_UNIFORM_VECTORS),L=y>0,Q=o.getParameter(o.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:u,getMaxPrecision:p,textureFormatReadable:f,textureTypeReadable:d,precision:m,logarithmicDepthBuffer:S,maxTextures:x,maxVertexTextures:y,maxTextureSize:w,maxCubemapSize:M,maxAttributes:v,maxVertexUniforms:_,maxVaryings:I,maxFragmentUniforms:P,vertexTextures:L,maxSamples:Q}}function uy(o){const e=this;let n=null,r=0,a=!1,u=!1;const f=new zr,d=new ft,p={value:null,needsUpdate:!1};this.uniform=p,this.numPlanes=0,this.numIntersection=0,this.init=function(S,x){const y=S.length!==0||x||r!==0||a;return a=x,r=S.length,y},this.beginShadows=function(){u=!0,g(null)},this.endShadows=function(){u=!1},this.setGlobalState=function(S,x){n=g(S,x,0)},this.setState=function(S,x,y){const w=S.clippingPlanes,M=S.clipIntersection,v=S.clipShadows,_=o.get(S);if(!a||w===null||w.length===0||u&&!v)u?g(null):m();else{const I=u?0:r,P=I*4;let L=_.clippingState||null;p.value=L,L=g(w,x,P,y);for(let Q=0;Q!==P;++Q)L[Q]=n[Q];_.clippingState=L,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=I}};function m(){p.value!==n&&(p.value=n,p.needsUpdate=r>0),e.numPlanes=r,e.numIntersection=0}function g(S,x,y,w){const M=S!==null?S.length:0;let v=null;if(M!==0){if(v=p.value,w!==!0||v===null){const _=y+M*4,I=x.matrixWorldInverse;d.getNormalMatrix(I),(v===null||v.length<_)&&(v=new Float32Array(_));for(let P=0,L=y;P!==M;++P,L+=4)f.copy(S[P]).applyMatrix4(I,d),f.normal.toArray(v,L),v[L+3]=f.constant}p.value=v,p.needsUpdate=!0}return e.numPlanes=M,e.numIntersection=0,v}}function cy(o){let e=new WeakMap;function n(f,d){return d===Jc?f.mapping=Bs:d===ef&&(f.mapping=zs),f}function r(f){if(f&&f.isTexture){const d=f.mapping;if(d===Jc||d===ef)if(e.has(f)){const p=e.get(f).texture;return n(p,f.mapping)}else{const p=f.image;if(p&&p.height>0){const m=new y0(p.height);return m.fromEquirectangularTexture(o,f),e.set(f,m),f.addEventListener("dispose",a),n(m.texture,f.mapping)}else return null}}return f}function a(f){const d=f.target;d.removeEventListener("dispose",a);const p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function u(){e=new WeakMap}return{get:r,dispose:u}}class Ym extends Xm{constructor(e=-1,n=1,r=1,a=-1,u=.1,f=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=n,this.top=r,this.bottom=a,this.near=u,this.far=f,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,n,r,a,u,f){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=r,this.view.offsetY=a,this.view.width=u,this.view.height=f,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),r=(this.right+this.left)/2,a=(this.top+this.bottom)/2;let u=r-e,f=r+e,d=a+n,p=a-n;if(this.view!==null&&this.view.enabled){const m=(this.right-this.left)/this.view.fullWidth/this.zoom,g=(this.top-this.bottom)/this.view.fullHeight/this.zoom;u+=m*this.view.offsetX,f=u+m*this.view.width,d-=g*this.view.offsetY,p=d-g*this.view.height}this.projectionMatrix.makeOrthographic(u,f,d,p,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const n=super.toJSON(e);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}}const Is=4,Xp=[.125,.215,.35,.446,.526,.582],Gr=20,Hc=new Ym,jp=new pt;let Vc=null,Gc=0,Wc=0,Xc=!1;const Hr=(1+Math.sqrt(5))/2,Us=1/Hr,qp=[new ee(-Hr,Us,0),new ee(Hr,Us,0),new ee(-Us,0,Hr),new ee(Us,0,Hr),new ee(0,Hr,-Us),new ee(0,Hr,Us),new ee(-1,1,-1),new ee(1,1,-1),new ee(-1,1,1),new ee(1,1,1)];class Yp{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,n=0,r=.1,a=100){Vc=this._renderer.getRenderTarget(),Gc=this._renderer.getActiveCubeFace(),Wc=this._renderer.getActiveMipmapLevel(),Xc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const u=this._allocateTargets();return u.depthBuffer=!0,this._sceneToCubeUV(e,r,a,u),n>0&&this._blur(u,0,0,n),this._applyPMREM(u),this._cleanup(u),u}fromEquirectangular(e,n=null){return this._fromTexture(e,n)}fromCubemap(e,n=null){return this._fromTexture(e,n)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Zp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=$p(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Vc,Gc,Wc),this._renderer.xr.enabled=Xc,e.scissorTest=!1,dl(e,0,0,e.width,e.height)}_fromTexture(e,n){e.mapping===Bs||e.mapping===zs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Vc=this._renderer.getRenderTarget(),Gc=this._renderer.getActiveCubeFace(),Wc=this._renderer.getActiveMipmapLevel(),Xc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const r=n||this._allocateTargets();return this._textureToCubeUV(e,r),this._applyPMREM(r),this._cleanup(r),r}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),n=4*this._cubeSize,r={magFilter:oi,minFilter:oi,generateMipmaps:!1,type:Al,format:gi,colorSpace:xr,depthBuffer:!1},a=Kp(e,n,r);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==n){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Kp(e,n,r);const{_lodMax:u}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=fy(u)),this._blurMaterial=dy(u,e,n)}return a}_compileMaterial(e){const n=new xt(this._lodPlanes[0],e);this._renderer.compile(n,Hc)}_sceneToCubeUV(e,n,r,a){const d=new Yn(90,1,n,r),p=[1,-1,1,1,1,1],m=[1,1,1,-1,-1,-1],g=this._renderer,S=g.autoClear,x=g.toneMapping;g.getClearColor(jp),g.toneMapping=mr,g.autoClear=!1;const y=new Hm({name:"PMREM.Background",side:Ln,depthWrite:!1,depthTest:!1}),w=new xt(new Xt,y);let M=!1;const v=e.background;v?v.isColor&&(y.color.copy(v),e.background=null,M=!0):(y.color.copy(jp),M=!0);for(let _=0;_<6;_++){const I=_%3;I===0?(d.up.set(0,p[_],0),d.lookAt(m[_],0,0)):I===1?(d.up.set(0,0,p[_]),d.lookAt(0,m[_],0)):(d.up.set(0,p[_],0),d.lookAt(0,0,m[_]));const P=this._cubeSize;dl(a,I*P,_>2?P:0,P,P),g.setRenderTarget(a),M&&g.render(w,d),g.render(e,d)}w.geometry.dispose(),w.material.dispose(),g.toneMapping=x,g.autoClear=S,e.background=v}_textureToCubeUV(e,n){const r=this._renderer,a=e.mapping===Bs||e.mapping===zs;a?(this._cubemapMaterial===null&&(this._cubemapMaterial=Zp()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=$p());const u=a?this._cubemapMaterial:this._equirectMaterial,f=new xt(this._lodPlanes[0],u),d=u.uniforms;d.envMap.value=e;const p=this._cubeSize;dl(n,0,0,3*p,2*p),r.setRenderTarget(n),r.render(f,Hc)}_applyPMREM(e){const n=this._renderer,r=n.autoClear;n.autoClear=!1;const a=this._lodPlanes.length;for(let u=1;u<a;u++){const f=Math.sqrt(this._sigmas[u]*this._sigmas[u]-this._sigmas[u-1]*this._sigmas[u-1]),d=qp[(a-u-1)%qp.length];this._blur(e,u-1,u,f,d)}n.autoClear=r}_blur(e,n,r,a,u){const f=this._pingPongRenderTarget;this._halfBlur(e,f,n,r,a,"latitudinal",u),this._halfBlur(f,e,r,r,a,"longitudinal",u)}_halfBlur(e,n,r,a,u,f,d){const p=this._renderer,m=this._blurMaterial;f!=="latitudinal"&&f!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const g=3,S=new xt(this._lodPlanes[a],m),x=m.uniforms,y=this._sizeLods[r]-1,w=isFinite(u)?Math.PI/(2*y):2*Math.PI/(2*Gr-1),M=u/w,v=isFinite(u)?1+Math.floor(g*M):Gr;v>Gr&&console.warn(`sigmaRadians, ${u}, is too large and will clip, as it requested ${v} samples when the maximum is set to ${Gr}`);const _=[];let I=0;for(let F=0;F<Gr;++F){const j=F/M,R=Math.exp(-j*j/2);_.push(R),F===0?I+=R:F<v&&(I+=2*R)}for(let F=0;F<_.length;F++)_[F]=_[F]/I;x.envMap.value=e.texture,x.samples.value=v,x.weights.value=_,x.latitudinal.value=f==="latitudinal",d&&(x.poleAxis.value=d);const{_lodMax:P}=this;x.dTheta.value=w,x.mipInt.value=P-r;const L=this._sizeLods[a],Q=3*L*(a>P-Is?a-P+Is:0),O=4*(this._cubeSize-L);dl(n,Q,O,3*L,2*L),p.setRenderTarget(n),p.render(S,Hc)}}function fy(o){const e=[],n=[],r=[];let a=o;const u=o-Is+1+Xp.length;for(let f=0;f<u;f++){const d=Math.pow(2,a);n.push(d);let p=1/d;f>o-Is?p=Xp[f-o+Is-1]:f===0&&(p=0),r.push(p);const m=1/(d-2),g=-m,S=1+m,x=[g,g,S,g,S,S,g,g,S,S,g,S],y=6,w=6,M=3,v=2,_=1,I=new Float32Array(M*w*y),P=new Float32Array(v*w*y),L=new Float32Array(_*w*y);for(let O=0;O<y;O++){const F=O%3*2/3-1,j=O>2?0:-1,R=[F,j,0,F+2/3,j,0,F+2/3,j+1,0,F,j,0,F+2/3,j+1,0,F,j+1,0];I.set(R,M*w*O),P.set(x,v*w*O);const A=[O,O,O,O,O,O];L.set(A,_*w*O)}const Q=new ai;Q.setAttribute("position",new _i(I,M)),Q.setAttribute("uv",new _i(P,v)),Q.setAttribute("faceIndex",new _i(L,_)),e.push(Q),a>Is&&a--}return{lodPlanes:e,sizeLods:n,sigmas:r}}function Kp(o,e,n){const r=new qr(o,e,n);return r.texture.mapping=wl,r.texture.name="PMREM.cubeUv",r.scissorTest=!0,r}function dl(o,e,n,r,a){o.viewport.set(e,n,r,a),o.scissor.set(e,n,r,a)}function dy(o,e,n){const r=new Float32Array(Gr),a=new ee(0,1,0);return new vr({name:"SphericalGaussianBlur",defines:{n:Gr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${o}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:r},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:a}},vertexShader:hf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:pr,depthTest:!1,depthWrite:!1})}function $p(){return new vr({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:hf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:pr,depthTest:!1,depthWrite:!1})}function Zp(){return new vr({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:hf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:pr,depthTest:!1,depthWrite:!1})}function hf(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function hy(o){let e=new WeakMap,n=null;function r(d){if(d&&d.isTexture){const p=d.mapping,m=p===Jc||p===ef,g=p===Bs||p===zs;if(m||g){let S=e.get(d);const x=S!==void 0?S.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==x)return n===null&&(n=new Yp(o)),S=m?n.fromEquirectangular(d,S):n.fromCubemap(d,S),S.texture.pmremVersion=d.pmremVersion,e.set(d,S),S.texture;if(S!==void 0)return S.texture;{const y=d.image;return m&&y&&y.height>0||g&&y&&a(y)?(n===null&&(n=new Yp(o)),S=m?n.fromEquirectangular(d):n.fromCubemap(d),S.texture.pmremVersion=d.pmremVersion,e.set(d,S),d.addEventListener("dispose",u),S.texture):null}}}return d}function a(d){let p=0;const m=6;for(let g=0;g<m;g++)d[g]!==void 0&&p++;return p===m}function u(d){const p=d.target;p.removeEventListener("dispose",u);const m=e.get(p);m!==void 0&&(e.delete(p),m.dispose())}function f(){e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:r,dispose:f}}function py(o){const e={};function n(r){if(e[r]!==void 0)return e[r];let a;switch(r){case"WEBGL_depth_texture":a=o.getExtension("WEBGL_depth_texture")||o.getExtension("MOZ_WEBGL_depth_texture")||o.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":a=o.getExtension("EXT_texture_filter_anisotropic")||o.getExtension("MOZ_EXT_texture_filter_anisotropic")||o.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":a=o.getExtension("WEBGL_compressed_texture_s3tc")||o.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||o.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":a=o.getExtension("WEBGL_compressed_texture_pvrtc")||o.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:a=o.getExtension(r)}return e[r]=a,a}return{has:function(r){return n(r)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(r){const a=n(r);return a===null&&Om("THREE.WebGLRenderer: "+r+" extension not supported."),a}}}function my(o,e,n,r){const a={},u=new WeakMap;function f(S){const x=S.target;x.index!==null&&e.remove(x.index);for(const w in x.attributes)e.remove(x.attributes[w]);for(const w in x.morphAttributes){const M=x.morphAttributes[w];for(let v=0,_=M.length;v<_;v++)e.remove(M[v])}x.removeEventListener("dispose",f),delete a[x.id];const y=u.get(x);y&&(e.remove(y),u.delete(x)),r.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,n.memory.geometries--}function d(S,x){return a[x.id]===!0||(x.addEventListener("dispose",f),a[x.id]=!0,n.memory.geometries++),x}function p(S){const x=S.attributes;for(const w in x)e.update(x[w],o.ARRAY_BUFFER);const y=S.morphAttributes;for(const w in y){const M=y[w];for(let v=0,_=M.length;v<_;v++)e.update(M[v],o.ARRAY_BUFFER)}}function m(S){const x=[],y=S.index,w=S.attributes.position;let M=0;if(y!==null){const I=y.array;M=y.version;for(let P=0,L=I.length;P<L;P+=3){const Q=I[P+0],O=I[P+1],F=I[P+2];x.push(Q,O,O,F,F,Q)}}else if(w!==void 0){const I=w.array;M=w.version;for(let P=0,L=I.length/3-1;P<L;P+=3){const Q=P+0,O=P+1,F=P+2;x.push(Q,O,O,F,F,Q)}}else return;const v=new(Fm(x)?Gm:Vm)(x,1);v.version=M;const _=u.get(S);_&&e.remove(_),u.set(S,v)}function g(S){const x=u.get(S);if(x){const y=S.index;y!==null&&x.version<y.version&&m(S)}else m(S);return u.get(S)}return{get:d,update:p,getWireframeAttribute:g}}function gy(o,e,n){let r;function a(x){r=x}let u,f;function d(x){u=x.type,f=x.bytesPerElement}function p(x,y){o.drawElements(r,y,u,x*f),n.update(y,r,1)}function m(x,y,w){w!==0&&(o.drawElementsInstanced(r,y,u,x*f,w),n.update(y,r,w))}function g(x,y,w){if(w===0)return;const M=e.get("WEBGL_multi_draw");if(M===null)for(let v=0;v<w;v++)this.render(x[v]/f,y[v]);else{M.multiDrawElementsWEBGL(r,y,0,u,x,0,w);let v=0;for(let _=0;_<w;_++)v+=y[_];n.update(v,r,1)}}function S(x,y,w,M){if(w===0)return;const v=e.get("WEBGL_multi_draw");if(v===null)for(let _=0;_<x.length;_++)m(x[_]/f,y[_],M[_]);else{v.multiDrawElementsInstancedWEBGL(r,y,0,u,x,0,M,0,w);let _=0;for(let I=0;I<w;I++)_+=y[I];for(let I=0;I<M.length;I++)n.update(_,r,M[I])}}this.setMode=a,this.setIndex=d,this.render=p,this.renderInstances=m,this.renderMultiDraw=g,this.renderMultiDrawInstances=S}function _y(o){const e={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function r(u,f,d){switch(n.calls++,f){case o.TRIANGLES:n.triangles+=d*(u/3);break;case o.LINES:n.lines+=d*(u/2);break;case o.LINE_STRIP:n.lines+=d*(u-1);break;case o.LINE_LOOP:n.lines+=d*u;break;case o.POINTS:n.points+=d*u;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",f);break}}function a(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:e,render:n,programs:null,autoReset:!0,reset:a,update:r}}function vy(o,e,n){const r=new WeakMap,a=new en;function u(f,d,p){const m=f.morphTargetInfluences,g=d.morphAttributes.position||d.morphAttributes.normal||d.morphAttributes.color,S=g!==void 0?g.length:0;let x=r.get(d);if(x===void 0||x.count!==S){let A=function(){j.dispose(),r.delete(d),d.removeEventListener("dispose",A)};var y=A;x!==void 0&&x.texture.dispose();const w=d.morphAttributes.position!==void 0,M=d.morphAttributes.normal!==void 0,v=d.morphAttributes.color!==void 0,_=d.morphAttributes.position||[],I=d.morphAttributes.normal||[],P=d.morphAttributes.color||[];let L=0;w===!0&&(L=1),M===!0&&(L=2),v===!0&&(L=3);let Q=d.attributes.position.count*L,O=1;Q>e.maxTextureSize&&(O=Math.ceil(Q/e.maxTextureSize),Q=e.maxTextureSize);const F=new Float32Array(Q*O*4*S),j=new Bm(F,Q,O,S);j.type=hr,j.needsUpdate=!0;const R=L*4;for(let b=0;b<S;b++){const V=_[b],W=I[b],se=P[b],le=Q*O*4*b;for(let Z=0;Z<V.count;Z++){const oe=Z*R;w===!0&&(a.fromBufferAttribute(V,Z),F[le+oe+0]=a.x,F[le+oe+1]=a.y,F[le+oe+2]=a.z,F[le+oe+3]=0),M===!0&&(a.fromBufferAttribute(W,Z),F[le+oe+4]=a.x,F[le+oe+5]=a.y,F[le+oe+6]=a.z,F[le+oe+7]=0),v===!0&&(a.fromBufferAttribute(se,Z),F[le+oe+8]=a.x,F[le+oe+9]=a.y,F[le+oe+10]=a.z,F[le+oe+11]=se.itemSize===4?a.w:1)}}x={count:S,texture:j,size:new gt(Q,O)},r.set(d,x),d.addEventListener("dispose",A)}if(f.isInstancedMesh===!0&&f.morphTexture!==null)p.getUniforms().setValue(o,"morphTexture",f.morphTexture,n);else{let w=0;for(let v=0;v<m.length;v++)w+=m[v];const M=d.morphTargetsRelative?1:1-w;p.getUniforms().setValue(o,"morphTargetBaseInfluence",M),p.getUniforms().setValue(o,"morphTargetInfluences",m)}p.getUniforms().setValue(o,"morphTargetsTexture",x.texture,n),p.getUniforms().setValue(o,"morphTargetsTextureSize",x.size)}return{update:u}}function xy(o,e,n,r){let a=new WeakMap;function u(p){const m=r.render.frame,g=p.geometry,S=e.get(p,g);if(a.get(S)!==m&&(e.update(S),a.set(S,m)),p.isInstancedMesh&&(p.hasEventListener("dispose",d)===!1&&p.addEventListener("dispose",d),a.get(p)!==m&&(n.update(p.instanceMatrix,o.ARRAY_BUFFER),p.instanceColor!==null&&n.update(p.instanceColor,o.ARRAY_BUFFER),a.set(p,m))),p.isSkinnedMesh){const x=p.skeleton;a.get(x)!==m&&(x.update(),a.set(x,m))}return S}function f(){a=new WeakMap}function d(p){const m=p.target;m.removeEventListener("dispose",d),n.remove(m.instanceMatrix),m.instanceColor!==null&&n.remove(m.instanceColor)}return{update:u,dispose:f}}class Km extends Dn{constructor(e,n,r,a,u,f,d,p,m,g=Os){if(g!==Os&&g!==Gs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");r===void 0&&g===Os&&(r=Hs),r===void 0&&g===Gs&&(r=Vs),super(null,a,u,f,d,p,g,r,m),this.isDepthTexture=!0,this.image={width:e,height:n},this.magFilter=d!==void 0?d:Kn,this.minFilter=p!==void 0?p:Kn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const n=super.toJSON(e);return this.compareFunction!==null&&(n.compareFunction=this.compareFunction),n}}const $m=new Dn,Zm=new Km(1,1);Zm.compareFunction=Im;const Qm=new Bm,Jm=new s0,eg=new jm,Qp=[],Jp=[],em=new Float32Array(16),tm=new Float32Array(9),nm=new Float32Array(4);function qs(o,e,n){const r=o[0];if(r<=0||r>0)return o;const a=e*n;let u=Qp[a];if(u===void 0&&(u=new Float32Array(a),Qp[a]=u),e!==0){r.toArray(u,0);for(let f=1,d=0;f!==e;++f)d+=n,o[f].toArray(u,d)}return u}function Yt(o,e){if(o.length!==e.length)return!1;for(let n=0,r=o.length;n<r;n++)if(o[n]!==e[n])return!1;return!0}function Kt(o,e){for(let n=0,r=e.length;n<r;n++)o[n]=e[n]}function Pl(o,e){let n=Jp[e];n===void 0&&(n=new Int32Array(e),Jp[e]=n);for(let r=0;r!==e;++r)n[r]=o.allocateTextureUnit();return n}function Sy(o,e){const n=this.cache;n[0]!==e&&(o.uniform1f(this.addr,e),n[0]=e)}function yy(o,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(o.uniform2f(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(Yt(n,e))return;o.uniform2fv(this.addr,e),Kt(n,e)}}function My(o,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(o.uniform3f(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else if(e.r!==void 0)(n[0]!==e.r||n[1]!==e.g||n[2]!==e.b)&&(o.uniform3f(this.addr,e.r,e.g,e.b),n[0]=e.r,n[1]=e.g,n[2]=e.b);else{if(Yt(n,e))return;o.uniform3fv(this.addr,e),Kt(n,e)}}function Ey(o,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(o.uniform4f(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(Yt(n,e))return;o.uniform4fv(this.addr,e),Kt(n,e)}}function Ty(o,e){const n=this.cache,r=e.elements;if(r===void 0){if(Yt(n,e))return;o.uniformMatrix2fv(this.addr,!1,e),Kt(n,e)}else{if(Yt(n,r))return;nm.set(r),o.uniformMatrix2fv(this.addr,!1,nm),Kt(n,r)}}function wy(o,e){const n=this.cache,r=e.elements;if(r===void 0){if(Yt(n,e))return;o.uniformMatrix3fv(this.addr,!1,e),Kt(n,e)}else{if(Yt(n,r))return;tm.set(r),o.uniformMatrix3fv(this.addr,!1,tm),Kt(n,r)}}function Ay(o,e){const n=this.cache,r=e.elements;if(r===void 0){if(Yt(n,e))return;o.uniformMatrix4fv(this.addr,!1,e),Kt(n,e)}else{if(Yt(n,r))return;em.set(r),o.uniformMatrix4fv(this.addr,!1,em),Kt(n,r)}}function Cy(o,e){const n=this.cache;n[0]!==e&&(o.uniform1i(this.addr,e),n[0]=e)}function Ry(o,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(o.uniform2i(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(Yt(n,e))return;o.uniform2iv(this.addr,e),Kt(n,e)}}function Py(o,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(o.uniform3i(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(Yt(n,e))return;o.uniform3iv(this.addr,e),Kt(n,e)}}function by(o,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(o.uniform4i(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(Yt(n,e))return;o.uniform4iv(this.addr,e),Kt(n,e)}}function Ly(o,e){const n=this.cache;n[0]!==e&&(o.uniform1ui(this.addr,e),n[0]=e)}function Dy(o,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(o.uniform2ui(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(Yt(n,e))return;o.uniform2uiv(this.addr,e),Kt(n,e)}}function Ny(o,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(o.uniform3ui(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(Yt(n,e))return;o.uniform3uiv(this.addr,e),Kt(n,e)}}function Uy(o,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(o.uniform4ui(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(Yt(n,e))return;o.uniform4uiv(this.addr,e),Kt(n,e)}}function Iy(o,e,n){const r=this.cache,a=n.allocateTextureUnit();r[0]!==a&&(o.uniform1i(this.addr,a),r[0]=a);const u=this.type===o.SAMPLER_2D_SHADOW?Zm:$m;n.setTexture2D(e||u,a)}function Fy(o,e,n){const r=this.cache,a=n.allocateTextureUnit();r[0]!==a&&(o.uniform1i(this.addr,a),r[0]=a),n.setTexture3D(e||Jm,a)}function Oy(o,e,n){const r=this.cache,a=n.allocateTextureUnit();r[0]!==a&&(o.uniform1i(this.addr,a),r[0]=a),n.setTextureCube(e||eg,a)}function ky(o,e,n){const r=this.cache,a=n.allocateTextureUnit();r[0]!==a&&(o.uniform1i(this.addr,a),r[0]=a),n.setTexture2DArray(e||Qm,a)}function By(o){switch(o){case 5126:return Sy;case 35664:return yy;case 35665:return My;case 35666:return Ey;case 35674:return Ty;case 35675:return wy;case 35676:return Ay;case 5124:case 35670:return Cy;case 35667:case 35671:return Ry;case 35668:case 35672:return Py;case 35669:case 35673:return by;case 5125:return Ly;case 36294:return Dy;case 36295:return Ny;case 36296:return Uy;case 35678:case 36198:case 36298:case 36306:case 35682:return Iy;case 35679:case 36299:case 36307:return Fy;case 35680:case 36300:case 36308:case 36293:return Oy;case 36289:case 36303:case 36311:case 36292:return ky}}function zy(o,e){o.uniform1fv(this.addr,e)}function Hy(o,e){const n=qs(e,this.size,2);o.uniform2fv(this.addr,n)}function Vy(o,e){const n=qs(e,this.size,3);o.uniform3fv(this.addr,n)}function Gy(o,e){const n=qs(e,this.size,4);o.uniform4fv(this.addr,n)}function Wy(o,e){const n=qs(e,this.size,4);o.uniformMatrix2fv(this.addr,!1,n)}function Xy(o,e){const n=qs(e,this.size,9);o.uniformMatrix3fv(this.addr,!1,n)}function jy(o,e){const n=qs(e,this.size,16);o.uniformMatrix4fv(this.addr,!1,n)}function qy(o,e){o.uniform1iv(this.addr,e)}function Yy(o,e){o.uniform2iv(this.addr,e)}function Ky(o,e){o.uniform3iv(this.addr,e)}function $y(o,e){o.uniform4iv(this.addr,e)}function Zy(o,e){o.uniform1uiv(this.addr,e)}function Qy(o,e){o.uniform2uiv(this.addr,e)}function Jy(o,e){o.uniform3uiv(this.addr,e)}function eM(o,e){o.uniform4uiv(this.addr,e)}function tM(o,e,n){const r=this.cache,a=e.length,u=Pl(n,a);Yt(r,u)||(o.uniform1iv(this.addr,u),Kt(r,u));for(let f=0;f!==a;++f)n.setTexture2D(e[f]||$m,u[f])}function nM(o,e,n){const r=this.cache,a=e.length,u=Pl(n,a);Yt(r,u)||(o.uniform1iv(this.addr,u),Kt(r,u));for(let f=0;f!==a;++f)n.setTexture3D(e[f]||Jm,u[f])}function iM(o,e,n){const r=this.cache,a=e.length,u=Pl(n,a);Yt(r,u)||(o.uniform1iv(this.addr,u),Kt(r,u));for(let f=0;f!==a;++f)n.setTextureCube(e[f]||eg,u[f])}function rM(o,e,n){const r=this.cache,a=e.length,u=Pl(n,a);Yt(r,u)||(o.uniform1iv(this.addr,u),Kt(r,u));for(let f=0;f!==a;++f)n.setTexture2DArray(e[f]||Qm,u[f])}function sM(o){switch(o){case 5126:return zy;case 35664:return Hy;case 35665:return Vy;case 35666:return Gy;case 35674:return Wy;case 35675:return Xy;case 35676:return jy;case 5124:case 35670:return qy;case 35667:case 35671:return Yy;case 35668:case 35672:return Ky;case 35669:case 35673:return $y;case 5125:return Zy;case 36294:return Qy;case 36295:return Jy;case 36296:return eM;case 35678:case 36198:case 36298:case 36306:case 35682:return tM;case 35679:case 36299:case 36307:return nM;case 35680:case 36300:case 36308:case 36293:return iM;case 36289:case 36303:case 36311:case 36292:return rM}}class oM{constructor(e,n,r){this.id=e,this.addr=r,this.cache=[],this.type=n.type,this.setValue=By(n.type)}}class aM{constructor(e,n,r){this.id=e,this.addr=r,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=sM(n.type)}}class lM{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,n,r){const a=this.seq;for(let u=0,f=a.length;u!==f;++u){const d=a[u];d.setValue(e,n[d.id],r)}}}const jc=/(\w+)(\])?(\[|\.)?/g;function im(o,e){o.seq.push(e),o.map[e.id]=e}function uM(o,e,n){const r=o.name,a=r.length;for(jc.lastIndex=0;;){const u=jc.exec(r),f=jc.lastIndex;let d=u[1];const p=u[2]==="]",m=u[3];if(p&&(d=d|0),m===void 0||m==="["&&f+2===a){im(n,m===void 0?new oM(d,o,e):new aM(d,o,e));break}else{let S=n.map[d];S===void 0&&(S=new lM(d),im(n,S)),n=S}}}class ml{constructor(e,n){this.seq=[],this.map={};const r=e.getProgramParameter(n,e.ACTIVE_UNIFORMS);for(let a=0;a<r;++a){const u=e.getActiveUniform(n,a),f=e.getUniformLocation(n,u.name);uM(u,f,this)}}setValue(e,n,r,a){const u=this.map[n];u!==void 0&&u.setValue(e,r,a)}setOptional(e,n,r){const a=n[r];a!==void 0&&this.setValue(e,r,a)}static upload(e,n,r,a){for(let u=0,f=n.length;u!==f;++u){const d=n[u],p=r[d.id];p.needsUpdate!==!1&&d.setValue(e,p.value,a)}}static seqWithValue(e,n){const r=[];for(let a=0,u=e.length;a!==u;++a){const f=e[a];f.id in n&&r.push(f)}return r}}function rm(o,e,n){const r=o.createShader(e);return o.shaderSource(r,n),o.compileShader(r),r}const cM=37297;let fM=0;function dM(o,e){const n=o.split(`
`),r=[],a=Math.max(e-6,0),u=Math.min(e+6,n.length);for(let f=a;f<u;f++){const d=f+1;r.push(`${d===e?">":" "} ${d}: ${n[f]}`)}return r.join(`
`)}function hM(o){const e=wt.getPrimaries(wt.workingColorSpace),n=wt.getPrimaries(o);let r;switch(e===n?r="":e===Sl&&n===xl?r="LinearDisplayP3ToLinearSRGB":e===xl&&n===Sl&&(r="LinearSRGBToLinearDisplayP3"),o){case xr:case Cl:return[r,"LinearTransferOETF"];case hi:case uf:return[r,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",o),[r,"LinearTransferOETF"]}}function sm(o,e,n){const r=o.getShaderParameter(e,o.COMPILE_STATUS),a=o.getShaderInfoLog(e).trim();if(r&&a==="")return"";const u=/ERROR: 0:(\d+)/.exec(a);if(u){const f=parseInt(u[1]);return n.toUpperCase()+`

`+a+`

`+dM(o.getShaderSource(e),f)}else return a}function pM(o,e){const n=hM(e);return`vec4 ${o}( vec4 value ) { return ${n[0]}( ${n[1]}( value ) ); }`}function mM(o,e){let n;switch(e){case Ev:n="Linear";break;case Tv:n="Reinhard";break;case wv:n="OptimizedCineon";break;case Av:n="ACESFilmic";break;case Rv:n="AgX";break;case Pv:n="Neutral";break;case Cv:n="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),n="Linear"}return"vec3 "+o+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}function gM(o){return[o.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",o.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Oo).join(`
`)}function _M(o){const e=[];for(const n in o){const r=o[n];r!==!1&&e.push("#define "+n+" "+r)}return e.join(`
`)}function vM(o,e){const n={},r=o.getProgramParameter(e,o.ACTIVE_ATTRIBUTES);for(let a=0;a<r;a++){const u=o.getActiveAttrib(e,a),f=u.name;let d=1;u.type===o.FLOAT_MAT2&&(d=2),u.type===o.FLOAT_MAT3&&(d=3),u.type===o.FLOAT_MAT4&&(d=4),n[f]={type:u.type,location:o.getAttribLocation(e,f),locationSize:d}}return n}function Oo(o){return o!==""}function om(o,e){const n=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return o.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function am(o,e){return o.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const xM=/^[ \t]*#include +<([\w\d./]+)>/gm;function sf(o){return o.replace(xM,yM)}const SM=new Map;function yM(o,e){let n=ct[e];if(n===void 0){const r=SM.get(e);if(r!==void 0)n=ct[r],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,r);else throw new Error("Can not resolve #include <"+e+">")}return sf(n)}const MM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function lm(o){return o.replace(MM,EM)}function EM(o,e,n,r){let a="";for(let u=parseInt(e);u<parseInt(n);u++)a+=r.replace(/\[\s*i\s*\]/g,"[ "+u+" ]").replace(/UNROLLED_LOOP_INDEX/g,u);return a}function um(o){let e=`precision ${o.precision} float;
	precision ${o.precision} int;
	precision ${o.precision} sampler2D;
	precision ${o.precision} samplerCube;
	precision ${o.precision} sampler3D;
	precision ${o.precision} sampler2DArray;
	precision ${o.precision} sampler2DShadow;
	precision ${o.precision} samplerCubeShadow;
	precision ${o.precision} sampler2DArrayShadow;
	precision ${o.precision} isampler2D;
	precision ${o.precision} isampler3D;
	precision ${o.precision} isamplerCube;
	precision ${o.precision} isampler2DArray;
	precision ${o.precision} usampler2D;
	precision ${o.precision} usampler3D;
	precision ${o.precision} usamplerCube;
	precision ${o.precision} usampler2DArray;
	`;return o.precision==="highp"?e+=`
#define HIGH_PRECISION`:o.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:o.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function TM(o){let e="SHADOWMAP_TYPE_BASIC";return o.shadowMapType===Tm?e="SHADOWMAP_TYPE_PCF":o.shadowMapType===wm?e="SHADOWMAP_TYPE_PCF_SOFT":o.shadowMapType===Ii&&(e="SHADOWMAP_TYPE_VSM"),e}function wM(o){let e="ENVMAP_TYPE_CUBE";if(o.envMap)switch(o.envMapMode){case Bs:case zs:e="ENVMAP_TYPE_CUBE";break;case wl:e="ENVMAP_TYPE_CUBE_UV";break}return e}function AM(o){let e="ENVMAP_MODE_REFLECTION";if(o.envMap)switch(o.envMapMode){case zs:e="ENVMAP_MODE_REFRACTION";break}return e}function CM(o){let e="ENVMAP_BLENDING_NONE";if(o.envMap)switch(o.combine){case Am:e="ENVMAP_BLENDING_MULTIPLY";break;case yv:e="ENVMAP_BLENDING_MIX";break;case Mv:e="ENVMAP_BLENDING_ADD";break}return e}function RM(o){const e=o.envMapCubeUVHeight;if(e===null)return null;const n=Math.log2(e)-2,r=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,n),112)),texelHeight:r,maxMip:n}}function PM(o,e,n,r){const a=o.getContext(),u=n.defines;let f=n.vertexShader,d=n.fragmentShader;const p=TM(n),m=wM(n),g=AM(n),S=CM(n),x=RM(n),y=gM(n),w=_M(u),M=a.createProgram();let v,_,I=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(v=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,w].filter(Oo).join(`
`),v.length>0&&(v+=`
`),_=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,w].filter(Oo).join(`
`),_.length>0&&(_+=`
`)):(v=[um(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,w,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+g:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+p:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Oo).join(`
`),_=[um(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,w,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+m:"",n.envMap?"#define "+g:"",n.envMap?"#define "+S:"",x?"#define CUBEUV_TEXEL_WIDTH "+x.texelWidth:"",x?"#define CUBEUV_TEXEL_HEIGHT "+x.texelHeight:"",x?"#define CUBEUV_MAX_MIP "+x.maxMip+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor||n.batchingColor?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+p:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==mr?"#define TONE_MAPPING":"",n.toneMapping!==mr?ct.tonemapping_pars_fragment:"",n.toneMapping!==mr?mM("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",ct.colorspace_pars_fragment,pM("linearToOutputTexel",n.outputColorSpace),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(Oo).join(`
`)),f=sf(f),f=om(f,n),f=am(f,n),d=sf(d),d=om(d,n),d=am(d,n),f=lm(f),d=lm(d),n.isRawShaderMaterial!==!0&&(I=`#version 300 es
`,v=[y,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,_=["#define varying in",n.glslVersion===wp?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===wp?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+_);const P=I+v+f,L=I+_+d,Q=rm(a,a.VERTEX_SHADER,P),O=rm(a,a.FRAGMENT_SHADER,L);a.attachShader(M,Q),a.attachShader(M,O),n.index0AttributeName!==void 0?a.bindAttribLocation(M,0,n.index0AttributeName):n.morphTargets===!0&&a.bindAttribLocation(M,0,"position"),a.linkProgram(M);function F(b){if(o.debug.checkShaderErrors){const V=a.getProgramInfoLog(M).trim(),W=a.getShaderInfoLog(Q).trim(),se=a.getShaderInfoLog(O).trim();let le=!0,Z=!0;if(a.getProgramParameter(M,a.LINK_STATUS)===!1)if(le=!1,typeof o.debug.onShaderError=="function")o.debug.onShaderError(a,M,Q,O);else{const oe=sm(a,Q,"vertex"),B=sm(a,O,"fragment");console.error("THREE.WebGLProgram: Shader Error "+a.getError()+" - VALIDATE_STATUS "+a.getProgramParameter(M,a.VALIDATE_STATUS)+`

Material Name: `+b.name+`
Material Type: `+b.type+`

Program Info Log: `+V+`
`+oe+`
`+B)}else V!==""?console.warn("THREE.WebGLProgram: Program Info Log:",V):(W===""||se==="")&&(Z=!1);Z&&(b.diagnostics={runnable:le,programLog:V,vertexShader:{log:W,prefix:v},fragmentShader:{log:se,prefix:_}})}a.deleteShader(Q),a.deleteShader(O),j=new ml(a,M),R=vM(a,M)}let j;this.getUniforms=function(){return j===void 0&&F(this),j};let R;this.getAttributes=function(){return R===void 0&&F(this),R};let A=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return A===!1&&(A=a.getProgramParameter(M,cM)),A},this.destroy=function(){r.releaseStatesOfProgram(this),a.deleteProgram(M),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=fM++,this.cacheKey=e,this.usedTimes=1,this.program=M,this.vertexShader=Q,this.fragmentShader=O,this}let bM=0;class LM{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const n=e.vertexShader,r=e.fragmentShader,a=this._getShaderStage(n),u=this._getShaderStage(r),f=this._getShaderCacheForMaterial(e);return f.has(a)===!1&&(f.add(a),a.usedTimes++),f.has(u)===!1&&(f.add(u),u.usedTimes++),this}remove(e){const n=this.materialCache.get(e);for(const r of n)r.usedTimes--,r.usedTimes===0&&this.shaderCache.delete(r.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const n=this.materialCache;let r=n.get(e);return r===void 0&&(r=new Set,n.set(e,r)),r}_getShaderStage(e){const n=this.shaderCache;let r=n.get(e);return r===void 0&&(r=new DM(e),n.set(e,r)),r}}class DM{constructor(e){this.id=bM++,this.code=e,this.usedTimes=0}}function NM(o,e,n,r,a,u,f){const d=new ff,p=new LM,m=new Set,g=[],S=a.logarithmicDepthBuffer,x=a.vertexTextures;let y=a.precision;const w={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function M(R){return m.add(R),R===0?"uv":`uv${R}`}function v(R,A,b,V,W){const se=V.fog,le=W.geometry,Z=R.isMeshStandardMaterial?V.environment:null,oe=(R.isMeshStandardMaterial?n:e).get(R.envMap||Z),B=oe&&oe.mapping===wl?oe.image.height:null,fe=w[R.type];R.precision!==null&&(y=a.getMaxPrecision(R.precision),y!==R.precision&&console.warn("THREE.WebGLProgram.getParameters:",R.precision,"not supported, using",y,"instead."));const ae=le.morphAttributes.position||le.morphAttributes.normal||le.morphAttributes.color,U=ae!==void 0?ae.length:0;let te=0;le.morphAttributes.position!==void 0&&(te=1),le.morphAttributes.normal!==void 0&&(te=2),le.morphAttributes.color!==void 0&&(te=3);let Pe,K,ue,ge;if(fe){const Et=pi[fe];Pe=Et.vertexShader,K=Et.fragmentShader}else Pe=R.vertexShader,K=R.fragmentShader,p.update(R),ue=p.getVertexShaderID(R),ge=p.getFragmentShaderID(R);const pe=o.getRenderTarget(),Le=W.isInstancedMesh===!0,Fe=W.isBatchedMesh===!0,Ke=!!R.map,z=!!R.matcap,ot=!!oe,nt=!!R.aoMap,mt=!!R.lightMap,Ve=!!R.bumpMap,at=!!R.normalMap,it=!!R.displacementMap,$e=!!R.emissiveMap,At=!!R.metalnessMap,N=!!R.roughnessMap,T=R.anisotropy>0,re=R.clearcoat>0,me=R.dispersion>0,ye=R.iridescence>0,ve=R.sheen>0,qe=R.transmission>0,Ae=T&&!!R.anisotropyMap,Re=re&&!!R.clearcoatMap,st=re&&!!R.clearcoatNormalMap,xe=re&&!!R.clearcoatRoughnessMap,Ce=ye&&!!R.iridescenceMap,Je=ye&&!!R.iridescenceThicknessMap,je=ve&&!!R.sheenColorMap,De=ve&&!!R.sheenRoughnessMap,lt=!!R.specularMap,dt=!!R.specularColorMap,Pt=!!R.specularIntensityMap,H=qe&&!!R.transmissionMap,Ne=qe&&!!R.thicknessMap,de=!!R.gradientMap,he=!!R.alphaMap,Ee=R.alphaTest>0,et=!!R.alphaHash,_t=!!R.extensions;let Nt=mr;R.toneMapped&&(pe===null||pe.isXRRenderTarget===!0)&&(Nt=o.toneMapping);const Ht={shaderID:fe,shaderType:R.type,shaderName:R.name,vertexShader:Pe,fragmentShader:K,defines:R.defines,customVertexShaderID:ue,customFragmentShaderID:ge,isRawShaderMaterial:R.isRawShaderMaterial===!0,glslVersion:R.glslVersion,precision:y,batching:Fe,batchingColor:Fe&&W._colorsTexture!==null,instancing:Le,instancingColor:Le&&W.instanceColor!==null,instancingMorph:Le&&W.morphTexture!==null,supportsVertexTextures:x,outputColorSpace:pe===null?o.outputColorSpace:pe.isXRRenderTarget===!0?pe.texture.colorSpace:xr,alphaToCoverage:!!R.alphaToCoverage,map:Ke,matcap:z,envMap:ot,envMapMode:ot&&oe.mapping,envMapCubeUVHeight:B,aoMap:nt,lightMap:mt,bumpMap:Ve,normalMap:at,displacementMap:x&&it,emissiveMap:$e,normalMapObjectSpace:at&&R.normalMapType===Gv,normalMapTangentSpace:at&&R.normalMapType===Um,metalnessMap:At,roughnessMap:N,anisotropy:T,anisotropyMap:Ae,clearcoat:re,clearcoatMap:Re,clearcoatNormalMap:st,clearcoatRoughnessMap:xe,dispersion:me,iridescence:ye,iridescenceMap:Ce,iridescenceThicknessMap:Je,sheen:ve,sheenColorMap:je,sheenRoughnessMap:De,specularMap:lt,specularColorMap:dt,specularIntensityMap:Pt,transmission:qe,transmissionMap:H,thicknessMap:Ne,gradientMap:de,opaque:R.transparent===!1&&R.blending===Fs&&R.alphaToCoverage===!1,alphaMap:he,alphaTest:Ee,alphaHash:et,combine:R.combine,mapUv:Ke&&M(R.map.channel),aoMapUv:nt&&M(R.aoMap.channel),lightMapUv:mt&&M(R.lightMap.channel),bumpMapUv:Ve&&M(R.bumpMap.channel),normalMapUv:at&&M(R.normalMap.channel),displacementMapUv:it&&M(R.displacementMap.channel),emissiveMapUv:$e&&M(R.emissiveMap.channel),metalnessMapUv:At&&M(R.metalnessMap.channel),roughnessMapUv:N&&M(R.roughnessMap.channel),anisotropyMapUv:Ae&&M(R.anisotropyMap.channel),clearcoatMapUv:Re&&M(R.clearcoatMap.channel),clearcoatNormalMapUv:st&&M(R.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:xe&&M(R.clearcoatRoughnessMap.channel),iridescenceMapUv:Ce&&M(R.iridescenceMap.channel),iridescenceThicknessMapUv:Je&&M(R.iridescenceThicknessMap.channel),sheenColorMapUv:je&&M(R.sheenColorMap.channel),sheenRoughnessMapUv:De&&M(R.sheenRoughnessMap.channel),specularMapUv:lt&&M(R.specularMap.channel),specularColorMapUv:dt&&M(R.specularColorMap.channel),specularIntensityMapUv:Pt&&M(R.specularIntensityMap.channel),transmissionMapUv:H&&M(R.transmissionMap.channel),thicknessMapUv:Ne&&M(R.thicknessMap.channel),alphaMapUv:he&&M(R.alphaMap.channel),vertexTangents:!!le.attributes.tangent&&(at||T),vertexColors:R.vertexColors,vertexAlphas:R.vertexColors===!0&&!!le.attributes.color&&le.attributes.color.itemSize===4,pointsUvs:W.isPoints===!0&&!!le.attributes.uv&&(Ke||he),fog:!!se,useFog:R.fog===!0,fogExp2:!!se&&se.isFogExp2,flatShading:R.flatShading===!0,sizeAttenuation:R.sizeAttenuation===!0,logarithmicDepthBuffer:S,skinning:W.isSkinnedMesh===!0,morphTargets:le.morphAttributes.position!==void 0,morphNormals:le.morphAttributes.normal!==void 0,morphColors:le.morphAttributes.color!==void 0,morphTargetsCount:U,morphTextureStride:te,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbes:A.numLightProbes,numClippingPlanes:f.numPlanes,numClipIntersection:f.numIntersection,dithering:R.dithering,shadowMapEnabled:o.shadowMap.enabled&&b.length>0,shadowMapType:o.shadowMap.type,toneMapping:Nt,decodeVideoTexture:Ke&&R.map.isVideoTexture===!0&&wt.getTransfer(R.map.colorSpace)===Dt,premultipliedAlpha:R.premultipliedAlpha,doubleSided:R.side===Fi,flipSided:R.side===Ln,useDepthPacking:R.depthPacking>=0,depthPacking:R.depthPacking||0,index0AttributeName:R.index0AttributeName,extensionClipCullDistance:_t&&R.extensions.clipCullDistance===!0&&r.has("WEBGL_clip_cull_distance"),extensionMultiDraw:_t&&R.extensions.multiDraw===!0&&r.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:r.has("KHR_parallel_shader_compile"),customProgramCacheKey:R.customProgramCacheKey()};return Ht.vertexUv1s=m.has(1),Ht.vertexUv2s=m.has(2),Ht.vertexUv3s=m.has(3),m.clear(),Ht}function _(R){const A=[];if(R.shaderID?A.push(R.shaderID):(A.push(R.customVertexShaderID),A.push(R.customFragmentShaderID)),R.defines!==void 0)for(const b in R.defines)A.push(b),A.push(R.defines[b]);return R.isRawShaderMaterial===!1&&(I(A,R),P(A,R),A.push(o.outputColorSpace)),A.push(R.customProgramCacheKey),A.join()}function I(R,A){R.push(A.precision),R.push(A.outputColorSpace),R.push(A.envMapMode),R.push(A.envMapCubeUVHeight),R.push(A.mapUv),R.push(A.alphaMapUv),R.push(A.lightMapUv),R.push(A.aoMapUv),R.push(A.bumpMapUv),R.push(A.normalMapUv),R.push(A.displacementMapUv),R.push(A.emissiveMapUv),R.push(A.metalnessMapUv),R.push(A.roughnessMapUv),R.push(A.anisotropyMapUv),R.push(A.clearcoatMapUv),R.push(A.clearcoatNormalMapUv),R.push(A.clearcoatRoughnessMapUv),R.push(A.iridescenceMapUv),R.push(A.iridescenceThicknessMapUv),R.push(A.sheenColorMapUv),R.push(A.sheenRoughnessMapUv),R.push(A.specularMapUv),R.push(A.specularColorMapUv),R.push(A.specularIntensityMapUv),R.push(A.transmissionMapUv),R.push(A.thicknessMapUv),R.push(A.combine),R.push(A.fogExp2),R.push(A.sizeAttenuation),R.push(A.morphTargetsCount),R.push(A.morphAttributeCount),R.push(A.numDirLights),R.push(A.numPointLights),R.push(A.numSpotLights),R.push(A.numSpotLightMaps),R.push(A.numHemiLights),R.push(A.numRectAreaLights),R.push(A.numDirLightShadows),R.push(A.numPointLightShadows),R.push(A.numSpotLightShadows),R.push(A.numSpotLightShadowsWithMaps),R.push(A.numLightProbes),R.push(A.shadowMapType),R.push(A.toneMapping),R.push(A.numClippingPlanes),R.push(A.numClipIntersection),R.push(A.depthPacking)}function P(R,A){d.disableAll(),A.supportsVertexTextures&&d.enable(0),A.instancing&&d.enable(1),A.instancingColor&&d.enable(2),A.instancingMorph&&d.enable(3),A.matcap&&d.enable(4),A.envMap&&d.enable(5),A.normalMapObjectSpace&&d.enable(6),A.normalMapTangentSpace&&d.enable(7),A.clearcoat&&d.enable(8),A.iridescence&&d.enable(9),A.alphaTest&&d.enable(10),A.vertexColors&&d.enable(11),A.vertexAlphas&&d.enable(12),A.vertexUv1s&&d.enable(13),A.vertexUv2s&&d.enable(14),A.vertexUv3s&&d.enable(15),A.vertexTangents&&d.enable(16),A.anisotropy&&d.enable(17),A.alphaHash&&d.enable(18),A.batching&&d.enable(19),A.dispersion&&d.enable(20),A.batchingColor&&d.enable(21),R.push(d.mask),d.disableAll(),A.fog&&d.enable(0),A.useFog&&d.enable(1),A.flatShading&&d.enable(2),A.logarithmicDepthBuffer&&d.enable(3),A.skinning&&d.enable(4),A.morphTargets&&d.enable(5),A.morphNormals&&d.enable(6),A.morphColors&&d.enable(7),A.premultipliedAlpha&&d.enable(8),A.shadowMapEnabled&&d.enable(9),A.doubleSided&&d.enable(10),A.flipSided&&d.enable(11),A.useDepthPacking&&d.enable(12),A.dithering&&d.enable(13),A.transmission&&d.enable(14),A.sheen&&d.enable(15),A.opaque&&d.enable(16),A.pointsUvs&&d.enable(17),A.decodeVideoTexture&&d.enable(18),A.alphaToCoverage&&d.enable(19),R.push(d.mask)}function L(R){const A=w[R.type];let b;if(A){const V=pi[A];b=_0.clone(V.uniforms)}else b=R.uniforms;return b}function Q(R,A){let b;for(let V=0,W=g.length;V<W;V++){const se=g[V];if(se.cacheKey===A){b=se,++b.usedTimes;break}}return b===void 0&&(b=new PM(o,A,R,u),g.push(b)),b}function O(R){if(--R.usedTimes===0){const A=g.indexOf(R);g[A]=g[g.length-1],g.pop(),R.destroy()}}function F(R){p.remove(R)}function j(){p.dispose()}return{getParameters:v,getProgramCacheKey:_,getUniforms:L,acquireProgram:Q,releaseProgram:O,releaseShaderCache:F,programs:g,dispose:j}}function UM(){let o=new WeakMap;function e(u){let f=o.get(u);return f===void 0&&(f={},o.set(u,f)),f}function n(u){o.delete(u)}function r(u,f,d){o.get(u)[f]=d}function a(){o=new WeakMap}return{get:e,remove:n,update:r,dispose:a}}function IM(o,e){return o.groupOrder!==e.groupOrder?o.groupOrder-e.groupOrder:o.renderOrder!==e.renderOrder?o.renderOrder-e.renderOrder:o.material.id!==e.material.id?o.material.id-e.material.id:o.z!==e.z?o.z-e.z:o.id-e.id}function cm(o,e){return o.groupOrder!==e.groupOrder?o.groupOrder-e.groupOrder:o.renderOrder!==e.renderOrder?o.renderOrder-e.renderOrder:o.z!==e.z?e.z-o.z:o.id-e.id}function fm(){const o=[];let e=0;const n=[],r=[],a=[];function u(){e=0,n.length=0,r.length=0,a.length=0}function f(S,x,y,w,M,v){let _=o[e];return _===void 0?(_={id:S.id,object:S,geometry:x,material:y,groupOrder:w,renderOrder:S.renderOrder,z:M,group:v},o[e]=_):(_.id=S.id,_.object=S,_.geometry=x,_.material=y,_.groupOrder=w,_.renderOrder=S.renderOrder,_.z=M,_.group=v),e++,_}function d(S,x,y,w,M,v){const _=f(S,x,y,w,M,v);y.transmission>0?r.push(_):y.transparent===!0?a.push(_):n.push(_)}function p(S,x,y,w,M,v){const _=f(S,x,y,w,M,v);y.transmission>0?r.unshift(_):y.transparent===!0?a.unshift(_):n.unshift(_)}function m(S,x){n.length>1&&n.sort(S||IM),r.length>1&&r.sort(x||cm),a.length>1&&a.sort(x||cm)}function g(){for(let S=e,x=o.length;S<x;S++){const y=o[S];if(y.id===null)break;y.id=null,y.object=null,y.geometry=null,y.material=null,y.group=null}}return{opaque:n,transmissive:r,transparent:a,init:u,push:d,unshift:p,finish:g,sort:m}}function FM(){let o=new WeakMap;function e(r,a){const u=o.get(r);let f;return u===void 0?(f=new fm,o.set(r,[f])):a>=u.length?(f=new fm,u.push(f)):f=u[a],f}function n(){o=new WeakMap}return{get:e,dispose:n}}function OM(){const o={};return{get:function(e){if(o[e.id]!==void 0)return o[e.id];let n;switch(e.type){case"DirectionalLight":n={direction:new ee,color:new pt};break;case"SpotLight":n={position:new ee,direction:new ee,color:new pt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new ee,color:new pt,distance:0,decay:0};break;case"HemisphereLight":n={direction:new ee,skyColor:new pt,groundColor:new pt};break;case"RectAreaLight":n={color:new pt,position:new ee,halfWidth:new ee,halfHeight:new ee};break}return o[e.id]=n,n}}}function kM(){const o={};return{get:function(e){if(o[e.id]!==void 0)return o[e.id];let n;switch(e.type){case"DirectionalLight":n={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gt};break;case"SpotLight":n={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gt};break;case"PointLight":n={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gt,shadowCameraNear:1,shadowCameraFar:1e3};break}return o[e.id]=n,n}}}let BM=0;function zM(o,e){return(e.castShadow?2:0)-(o.castShadow?2:0)+(e.map?1:0)-(o.map?1:0)}function HM(o){const e=new OM,n=kM(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let m=0;m<9;m++)r.probe.push(new ee);const a=new ee,u=new Bt,f=new Bt;function d(m){let g=0,S=0,x=0;for(let R=0;R<9;R++)r.probe[R].set(0,0,0);let y=0,w=0,M=0,v=0,_=0,I=0,P=0,L=0,Q=0,O=0,F=0;m.sort(zM);for(let R=0,A=m.length;R<A;R++){const b=m[R],V=b.color,W=b.intensity,se=b.distance,le=b.shadow&&b.shadow.map?b.shadow.map.texture:null;if(b.isAmbientLight)g+=V.r*W,S+=V.g*W,x+=V.b*W;else if(b.isLightProbe){for(let Z=0;Z<9;Z++)r.probe[Z].addScaledVector(b.sh.coefficients[Z],W);F++}else if(b.isDirectionalLight){const Z=e.get(b);if(Z.color.copy(b.color).multiplyScalar(b.intensity),b.castShadow){const oe=b.shadow,B=n.get(b);B.shadowBias=oe.bias,B.shadowNormalBias=oe.normalBias,B.shadowRadius=oe.radius,B.shadowMapSize=oe.mapSize,r.directionalShadow[y]=B,r.directionalShadowMap[y]=le,r.directionalShadowMatrix[y]=b.shadow.matrix,I++}r.directional[y]=Z,y++}else if(b.isSpotLight){const Z=e.get(b);Z.position.setFromMatrixPosition(b.matrixWorld),Z.color.copy(V).multiplyScalar(W),Z.distance=se,Z.coneCos=Math.cos(b.angle),Z.penumbraCos=Math.cos(b.angle*(1-b.penumbra)),Z.decay=b.decay,r.spot[M]=Z;const oe=b.shadow;if(b.map&&(r.spotLightMap[Q]=b.map,Q++,oe.updateMatrices(b),b.castShadow&&O++),r.spotLightMatrix[M]=oe.matrix,b.castShadow){const B=n.get(b);B.shadowBias=oe.bias,B.shadowNormalBias=oe.normalBias,B.shadowRadius=oe.radius,B.shadowMapSize=oe.mapSize,r.spotShadow[M]=B,r.spotShadowMap[M]=le,L++}M++}else if(b.isRectAreaLight){const Z=e.get(b);Z.color.copy(V).multiplyScalar(W),Z.halfWidth.set(b.width*.5,0,0),Z.halfHeight.set(0,b.height*.5,0),r.rectArea[v]=Z,v++}else if(b.isPointLight){const Z=e.get(b);if(Z.color.copy(b.color).multiplyScalar(b.intensity),Z.distance=b.distance,Z.decay=b.decay,b.castShadow){const oe=b.shadow,B=n.get(b);B.shadowBias=oe.bias,B.shadowNormalBias=oe.normalBias,B.shadowRadius=oe.radius,B.shadowMapSize=oe.mapSize,B.shadowCameraNear=oe.camera.near,B.shadowCameraFar=oe.camera.far,r.pointShadow[w]=B,r.pointShadowMap[w]=le,r.pointShadowMatrix[w]=b.shadow.matrix,P++}r.point[w]=Z,w++}else if(b.isHemisphereLight){const Z=e.get(b);Z.skyColor.copy(b.color).multiplyScalar(W),Z.groundColor.copy(b.groundColor).multiplyScalar(W),r.hemi[_]=Z,_++}}v>0&&(o.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=be.LTC_FLOAT_1,r.rectAreaLTC2=be.LTC_FLOAT_2):(r.rectAreaLTC1=be.LTC_HALF_1,r.rectAreaLTC2=be.LTC_HALF_2)),r.ambient[0]=g,r.ambient[1]=S,r.ambient[2]=x;const j=r.hash;(j.directionalLength!==y||j.pointLength!==w||j.spotLength!==M||j.rectAreaLength!==v||j.hemiLength!==_||j.numDirectionalShadows!==I||j.numPointShadows!==P||j.numSpotShadows!==L||j.numSpotMaps!==Q||j.numLightProbes!==F)&&(r.directional.length=y,r.spot.length=M,r.rectArea.length=v,r.point.length=w,r.hemi.length=_,r.directionalShadow.length=I,r.directionalShadowMap.length=I,r.pointShadow.length=P,r.pointShadowMap.length=P,r.spotShadow.length=L,r.spotShadowMap.length=L,r.directionalShadowMatrix.length=I,r.pointShadowMatrix.length=P,r.spotLightMatrix.length=L+Q-O,r.spotLightMap.length=Q,r.numSpotLightShadowsWithMaps=O,r.numLightProbes=F,j.directionalLength=y,j.pointLength=w,j.spotLength=M,j.rectAreaLength=v,j.hemiLength=_,j.numDirectionalShadows=I,j.numPointShadows=P,j.numSpotShadows=L,j.numSpotMaps=Q,j.numLightProbes=F,r.version=BM++)}function p(m,g){let S=0,x=0,y=0,w=0,M=0;const v=g.matrixWorldInverse;for(let _=0,I=m.length;_<I;_++){const P=m[_];if(P.isDirectionalLight){const L=r.directional[S];L.direction.setFromMatrixPosition(P.matrixWorld),a.setFromMatrixPosition(P.target.matrixWorld),L.direction.sub(a),L.direction.transformDirection(v),S++}else if(P.isSpotLight){const L=r.spot[y];L.position.setFromMatrixPosition(P.matrixWorld),L.position.applyMatrix4(v),L.direction.setFromMatrixPosition(P.matrixWorld),a.setFromMatrixPosition(P.target.matrixWorld),L.direction.sub(a),L.direction.transformDirection(v),y++}else if(P.isRectAreaLight){const L=r.rectArea[w];L.position.setFromMatrixPosition(P.matrixWorld),L.position.applyMatrix4(v),f.identity(),u.copy(P.matrixWorld),u.premultiply(v),f.extractRotation(u),L.halfWidth.set(P.width*.5,0,0),L.halfHeight.set(0,P.height*.5,0),L.halfWidth.applyMatrix4(f),L.halfHeight.applyMatrix4(f),w++}else if(P.isPointLight){const L=r.point[x];L.position.setFromMatrixPosition(P.matrixWorld),L.position.applyMatrix4(v),x++}else if(P.isHemisphereLight){const L=r.hemi[M];L.direction.setFromMatrixPosition(P.matrixWorld),L.direction.transformDirection(v),M++}}}return{setup:d,setupView:p,state:r}}function dm(o){const e=new HM(o),n=[],r=[];function a(g){m.camera=g,n.length=0,r.length=0}function u(g){n.push(g)}function f(g){r.push(g)}function d(){e.setup(n)}function p(g){e.setupView(n,g)}const m={lightsArray:n,shadowsArray:r,camera:null,lights:e,transmissionRenderTarget:{}};return{init:a,state:m,setupLights:d,setupLightsView:p,pushLight:u,pushShadow:f}}function VM(o){let e=new WeakMap;function n(a,u=0){const f=e.get(a);let d;return f===void 0?(d=new dm(o),e.set(a,[d])):u>=f.length?(d=new dm(o),f.push(d)):d=f[u],d}function r(){e=new WeakMap}return{get:n,dispose:r}}class GM extends js{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Hv,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class WM extends js{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const XM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,jM=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function qM(o,e,n){let r=new df;const a=new gt,u=new gt,f=new en,d=new GM({depthPacking:Vv}),p=new WM,m={},g=n.maxTextureSize,S={[gr]:Ln,[Ln]:gr,[Fi]:Fi},x=new vr({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new gt},radius:{value:4}},vertexShader:XM,fragmentShader:jM}),y=x.clone();y.defines.HORIZONTAL_PASS=1;const w=new ai;w.setAttribute("position",new _i(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const M=new xt(w,x),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Tm;let _=this.type;this.render=function(O,F,j){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||O.length===0)return;const R=o.getRenderTarget(),A=o.getActiveCubeFace(),b=o.getActiveMipmapLevel(),V=o.state;V.setBlending(pr),V.buffers.color.setClear(1,1,1,1),V.buffers.depth.setTest(!0),V.setScissorTest(!1);const W=_!==Ii&&this.type===Ii,se=_===Ii&&this.type!==Ii;for(let le=0,Z=O.length;le<Z;le++){const oe=O[le],B=oe.shadow;if(B===void 0){console.warn("THREE.WebGLShadowMap:",oe,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;a.copy(B.mapSize);const fe=B.getFrameExtents();if(a.multiply(fe),u.copy(B.mapSize),(a.x>g||a.y>g)&&(a.x>g&&(u.x=Math.floor(g/fe.x),a.x=u.x*fe.x,B.mapSize.x=u.x),a.y>g&&(u.y=Math.floor(g/fe.y),a.y=u.y*fe.y,B.mapSize.y=u.y)),B.map===null||W===!0||se===!0){const U=this.type!==Ii?{minFilter:Kn,magFilter:Kn}:{};B.map!==null&&B.map.dispose(),B.map=new qr(a.x,a.y,U),B.map.texture.name=oe.name+".shadowMap",B.camera.updateProjectionMatrix()}o.setRenderTarget(B.map),o.clear();const ae=B.getViewportCount();for(let U=0;U<ae;U++){const te=B.getViewport(U);f.set(u.x*te.x,u.y*te.y,u.x*te.z,u.y*te.w),V.viewport(f),B.updateMatrices(oe,U),r=B.getFrustum(),L(F,j,B.camera,oe,this.type)}B.isPointLightShadow!==!0&&this.type===Ii&&I(B,j),B.needsUpdate=!1}_=this.type,v.needsUpdate=!1,o.setRenderTarget(R,A,b)};function I(O,F){const j=e.update(M);x.defines.VSM_SAMPLES!==O.blurSamples&&(x.defines.VSM_SAMPLES=O.blurSamples,y.defines.VSM_SAMPLES=O.blurSamples,x.needsUpdate=!0,y.needsUpdate=!0),O.mapPass===null&&(O.mapPass=new qr(a.x,a.y)),x.uniforms.shadow_pass.value=O.map.texture,x.uniforms.resolution.value=O.mapSize,x.uniforms.radius.value=O.radius,o.setRenderTarget(O.mapPass),o.clear(),o.renderBufferDirect(F,null,j,x,M,null),y.uniforms.shadow_pass.value=O.mapPass.texture,y.uniforms.resolution.value=O.mapSize,y.uniforms.radius.value=O.radius,o.setRenderTarget(O.map),o.clear(),o.renderBufferDirect(F,null,j,y,M,null)}function P(O,F,j,R){let A=null;const b=j.isPointLight===!0?O.customDistanceMaterial:O.customDepthMaterial;if(b!==void 0)A=b;else if(A=j.isPointLight===!0?p:d,o.localClippingEnabled&&F.clipShadows===!0&&Array.isArray(F.clippingPlanes)&&F.clippingPlanes.length!==0||F.displacementMap&&F.displacementScale!==0||F.alphaMap&&F.alphaTest>0||F.map&&F.alphaTest>0){const V=A.uuid,W=F.uuid;let se=m[V];se===void 0&&(se={},m[V]=se);let le=se[W];le===void 0&&(le=A.clone(),se[W]=le,F.addEventListener("dispose",Q)),A=le}if(A.visible=F.visible,A.wireframe=F.wireframe,R===Ii?A.side=F.shadowSide!==null?F.shadowSide:F.side:A.side=F.shadowSide!==null?F.shadowSide:S[F.side],A.alphaMap=F.alphaMap,A.alphaTest=F.alphaTest,A.map=F.map,A.clipShadows=F.clipShadows,A.clippingPlanes=F.clippingPlanes,A.clipIntersection=F.clipIntersection,A.displacementMap=F.displacementMap,A.displacementScale=F.displacementScale,A.displacementBias=F.displacementBias,A.wireframeLinewidth=F.wireframeLinewidth,A.linewidth=F.linewidth,j.isPointLight===!0&&A.isMeshDistanceMaterial===!0){const V=o.properties.get(A);V.light=j}return A}function L(O,F,j,R,A){if(O.visible===!1)return;if(O.layers.test(F.layers)&&(O.isMesh||O.isLine||O.isPoints)&&(O.castShadow||O.receiveShadow&&A===Ii)&&(!O.frustumCulled||r.intersectsObject(O))){O.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,O.matrixWorld);const W=e.update(O),se=O.material;if(Array.isArray(se)){const le=W.groups;for(let Z=0,oe=le.length;Z<oe;Z++){const B=le[Z],fe=se[B.materialIndex];if(fe&&fe.visible){const ae=P(O,fe,R,A);O.onBeforeShadow(o,O,F,j,W,ae,B),o.renderBufferDirect(j,null,W,ae,O,B),O.onAfterShadow(o,O,F,j,W,ae,B)}}}else if(se.visible){const le=P(O,se,R,A);O.onBeforeShadow(o,O,F,j,W,le,null),o.renderBufferDirect(j,null,W,le,O,null),O.onAfterShadow(o,O,F,j,W,le,null)}}const V=O.children;for(let W=0,se=V.length;W<se;W++)L(V[W],F,j,R,A)}function Q(O){O.target.removeEventListener("dispose",Q);for(const j in m){const R=m[j],A=O.target.uuid;A in R&&(R[A].dispose(),delete R[A])}}}function YM(o){function e(){let H=!1;const Ne=new en;let de=null;const he=new en(0,0,0,0);return{setMask:function(Ee){de!==Ee&&!H&&(o.colorMask(Ee,Ee,Ee,Ee),de=Ee)},setLocked:function(Ee){H=Ee},setClear:function(Ee,et,_t,Nt,Ht){Ht===!0&&(Ee*=Nt,et*=Nt,_t*=Nt),Ne.set(Ee,et,_t,Nt),he.equals(Ne)===!1&&(o.clearColor(Ee,et,_t,Nt),he.copy(Ne))},reset:function(){H=!1,de=null,he.set(-1,0,0,0)}}}function n(){let H=!1,Ne=null,de=null,he=null;return{setTest:function(Ee){Ee?ge(o.DEPTH_TEST):pe(o.DEPTH_TEST)},setMask:function(Ee){Ne!==Ee&&!H&&(o.depthMask(Ee),Ne=Ee)},setFunc:function(Ee){if(de!==Ee){switch(Ee){case pv:o.depthFunc(o.NEVER);break;case mv:o.depthFunc(o.ALWAYS);break;case gv:o.depthFunc(o.LESS);break;case gl:o.depthFunc(o.LEQUAL);break;case _v:o.depthFunc(o.EQUAL);break;case vv:o.depthFunc(o.GEQUAL);break;case xv:o.depthFunc(o.GREATER);break;case Sv:o.depthFunc(o.NOTEQUAL);break;default:o.depthFunc(o.LEQUAL)}de=Ee}},setLocked:function(Ee){H=Ee},setClear:function(Ee){he!==Ee&&(o.clearDepth(Ee),he=Ee)},reset:function(){H=!1,Ne=null,de=null,he=null}}}function r(){let H=!1,Ne=null,de=null,he=null,Ee=null,et=null,_t=null,Nt=null,Ht=null;return{setTest:function(Et){H||(Et?ge(o.STENCIL_TEST):pe(o.STENCIL_TEST))},setMask:function(Et){Ne!==Et&&!H&&(o.stencilMask(Et),Ne=Et)},setFunc:function(Et,Sn,Nn){(de!==Et||he!==Sn||Ee!==Nn)&&(o.stencilFunc(Et,Sn,Nn),de=Et,he=Sn,Ee=Nn)},setOp:function(Et,Sn,Nn){(et!==Et||_t!==Sn||Nt!==Nn)&&(o.stencilOp(Et,Sn,Nn),et=Et,_t=Sn,Nt=Nn)},setLocked:function(Et){H=Et},setClear:function(Et){Ht!==Et&&(o.clearStencil(Et),Ht=Et)},reset:function(){H=!1,Ne=null,de=null,he=null,Ee=null,et=null,_t=null,Nt=null,Ht=null}}}const a=new e,u=new n,f=new r,d=new WeakMap,p=new WeakMap;let m={},g={},S=new WeakMap,x=[],y=null,w=!1,M=null,v=null,_=null,I=null,P=null,L=null,Q=null,O=new pt(0,0,0),F=0,j=!1,R=null,A=null,b=null,V=null,W=null;const se=o.getParameter(o.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let le=!1,Z=0;const oe=o.getParameter(o.VERSION);oe.indexOf("WebGL")!==-1?(Z=parseFloat(/^WebGL (\d)/.exec(oe)[1]),le=Z>=1):oe.indexOf("OpenGL ES")!==-1&&(Z=parseFloat(/^OpenGL ES (\d)/.exec(oe)[1]),le=Z>=2);let B=null,fe={};const ae=o.getParameter(o.SCISSOR_BOX),U=o.getParameter(o.VIEWPORT),te=new en().fromArray(ae),Pe=new en().fromArray(U);function K(H,Ne,de,he){const Ee=new Uint8Array(4),et=o.createTexture();o.bindTexture(H,et),o.texParameteri(H,o.TEXTURE_MIN_FILTER,o.NEAREST),o.texParameteri(H,o.TEXTURE_MAG_FILTER,o.NEAREST);for(let _t=0;_t<de;_t++)H===o.TEXTURE_3D||H===o.TEXTURE_2D_ARRAY?o.texImage3D(Ne,0,o.RGBA,1,1,he,0,o.RGBA,o.UNSIGNED_BYTE,Ee):o.texImage2D(Ne+_t,0,o.RGBA,1,1,0,o.RGBA,o.UNSIGNED_BYTE,Ee);return et}const ue={};ue[o.TEXTURE_2D]=K(o.TEXTURE_2D,o.TEXTURE_2D,1),ue[o.TEXTURE_CUBE_MAP]=K(o.TEXTURE_CUBE_MAP,o.TEXTURE_CUBE_MAP_POSITIVE_X,6),ue[o.TEXTURE_2D_ARRAY]=K(o.TEXTURE_2D_ARRAY,o.TEXTURE_2D_ARRAY,1,1),ue[o.TEXTURE_3D]=K(o.TEXTURE_3D,o.TEXTURE_3D,1,1),a.setClear(0,0,0,1),u.setClear(1),f.setClear(0),ge(o.DEPTH_TEST),u.setFunc(gl),Ve(!1),at(qh),ge(o.CULL_FACE),nt(pr);function ge(H){m[H]!==!0&&(o.enable(H),m[H]=!0)}function pe(H){m[H]!==!1&&(o.disable(H),m[H]=!1)}function Le(H,Ne){return g[H]!==Ne?(o.bindFramebuffer(H,Ne),g[H]=Ne,H===o.DRAW_FRAMEBUFFER&&(g[o.FRAMEBUFFER]=Ne),H===o.FRAMEBUFFER&&(g[o.DRAW_FRAMEBUFFER]=Ne),!0):!1}function Fe(H,Ne){let de=x,he=!1;if(H){de=S.get(Ne),de===void 0&&(de=[],S.set(Ne,de));const Ee=H.textures;if(de.length!==Ee.length||de[0]!==o.COLOR_ATTACHMENT0){for(let et=0,_t=Ee.length;et<_t;et++)de[et]=o.COLOR_ATTACHMENT0+et;de.length=Ee.length,he=!0}}else de[0]!==o.BACK&&(de[0]=o.BACK,he=!0);he&&o.drawBuffers(de)}function Ke(H){return y!==H?(o.useProgram(H),y=H,!0):!1}const z={[Vr]:o.FUNC_ADD,[Z_]:o.FUNC_SUBTRACT,[Q_]:o.FUNC_REVERSE_SUBTRACT};z[J_]=o.MIN,z[ev]=o.MAX;const ot={[tv]:o.ZERO,[nv]:o.ONE,[iv]:o.SRC_COLOR,[Zc]:o.SRC_ALPHA,[uv]:o.SRC_ALPHA_SATURATE,[av]:o.DST_COLOR,[sv]:o.DST_ALPHA,[rv]:o.ONE_MINUS_SRC_COLOR,[Qc]:o.ONE_MINUS_SRC_ALPHA,[lv]:o.ONE_MINUS_DST_COLOR,[ov]:o.ONE_MINUS_DST_ALPHA,[cv]:o.CONSTANT_COLOR,[fv]:o.ONE_MINUS_CONSTANT_COLOR,[dv]:o.CONSTANT_ALPHA,[hv]:o.ONE_MINUS_CONSTANT_ALPHA};function nt(H,Ne,de,he,Ee,et,_t,Nt,Ht,Et){if(H===pr){w===!0&&(pe(o.BLEND),w=!1);return}if(w===!1&&(ge(o.BLEND),w=!0),H!==$_){if(H!==M||Et!==j){if((v!==Vr||P!==Vr)&&(o.blendEquation(o.FUNC_ADD),v=Vr,P=Vr),Et)switch(H){case Fs:o.blendFuncSeparate(o.ONE,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case Yh:o.blendFunc(o.ONE,o.ONE);break;case Kh:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case $h:o.blendFuncSeparate(o.ZERO,o.SRC_COLOR,o.ZERO,o.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}else switch(H){case Fs:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case Yh:o.blendFunc(o.SRC_ALPHA,o.ONE);break;case Kh:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case $h:o.blendFunc(o.ZERO,o.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}_=null,I=null,L=null,Q=null,O.set(0,0,0),F=0,M=H,j=Et}return}Ee=Ee||Ne,et=et||de,_t=_t||he,(Ne!==v||Ee!==P)&&(o.blendEquationSeparate(z[Ne],z[Ee]),v=Ne,P=Ee),(de!==_||he!==I||et!==L||_t!==Q)&&(o.blendFuncSeparate(ot[de],ot[he],ot[et],ot[_t]),_=de,I=he,L=et,Q=_t),(Nt.equals(O)===!1||Ht!==F)&&(o.blendColor(Nt.r,Nt.g,Nt.b,Ht),O.copy(Nt),F=Ht),M=H,j=!1}function mt(H,Ne){H.side===Fi?pe(o.CULL_FACE):ge(o.CULL_FACE);let de=H.side===Ln;Ne&&(de=!de),Ve(de),H.blending===Fs&&H.transparent===!1?nt(pr):nt(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),u.setFunc(H.depthFunc),u.setTest(H.depthTest),u.setMask(H.depthWrite),a.setMask(H.colorWrite);const he=H.stencilWrite;f.setTest(he),he&&(f.setMask(H.stencilWriteMask),f.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),f.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass)),$e(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?ge(o.SAMPLE_ALPHA_TO_COVERAGE):pe(o.SAMPLE_ALPHA_TO_COVERAGE)}function Ve(H){R!==H&&(H?o.frontFace(o.CW):o.frontFace(o.CCW),R=H)}function at(H){H!==Y_?(ge(o.CULL_FACE),H!==A&&(H===qh?o.cullFace(o.BACK):H===K_?o.cullFace(o.FRONT):o.cullFace(o.FRONT_AND_BACK))):pe(o.CULL_FACE),A=H}function it(H){H!==b&&(le&&o.lineWidth(H),b=H)}function $e(H,Ne,de){H?(ge(o.POLYGON_OFFSET_FILL),(V!==Ne||W!==de)&&(o.polygonOffset(Ne,de),V=Ne,W=de)):pe(o.POLYGON_OFFSET_FILL)}function At(H){H?ge(o.SCISSOR_TEST):pe(o.SCISSOR_TEST)}function N(H){H===void 0&&(H=o.TEXTURE0+se-1),B!==H&&(o.activeTexture(H),B=H)}function T(H,Ne,de){de===void 0&&(B===null?de=o.TEXTURE0+se-1:de=B);let he=fe[de];he===void 0&&(he={type:void 0,texture:void 0},fe[de]=he),(he.type!==H||he.texture!==Ne)&&(B!==de&&(o.activeTexture(de),B=de),o.bindTexture(H,Ne||ue[H]),he.type=H,he.texture=Ne)}function re(){const H=fe[B];H!==void 0&&H.type!==void 0&&(o.bindTexture(H.type,null),H.type=void 0,H.texture=void 0)}function me(){try{o.compressedTexImage2D.apply(o,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function ye(){try{o.compressedTexImage3D.apply(o,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function ve(){try{o.texSubImage2D.apply(o,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function qe(){try{o.texSubImage3D.apply(o,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Ae(){try{o.compressedTexSubImage2D.apply(o,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Re(){try{o.compressedTexSubImage3D.apply(o,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function st(){try{o.texStorage2D.apply(o,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function xe(){try{o.texStorage3D.apply(o,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Ce(){try{o.texImage2D.apply(o,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Je(){try{o.texImage3D.apply(o,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function je(H){te.equals(H)===!1&&(o.scissor(H.x,H.y,H.z,H.w),te.copy(H))}function De(H){Pe.equals(H)===!1&&(o.viewport(H.x,H.y,H.z,H.w),Pe.copy(H))}function lt(H,Ne){let de=p.get(Ne);de===void 0&&(de=new WeakMap,p.set(Ne,de));let he=de.get(H);he===void 0&&(he=o.getUniformBlockIndex(Ne,H.name),de.set(H,he))}function dt(H,Ne){const he=p.get(Ne).get(H);d.get(Ne)!==he&&(o.uniformBlockBinding(Ne,he,H.__bindingPointIndex),d.set(Ne,he))}function Pt(){o.disable(o.BLEND),o.disable(o.CULL_FACE),o.disable(o.DEPTH_TEST),o.disable(o.POLYGON_OFFSET_FILL),o.disable(o.SCISSOR_TEST),o.disable(o.STENCIL_TEST),o.disable(o.SAMPLE_ALPHA_TO_COVERAGE),o.blendEquation(o.FUNC_ADD),o.blendFunc(o.ONE,o.ZERO),o.blendFuncSeparate(o.ONE,o.ZERO,o.ONE,o.ZERO),o.blendColor(0,0,0,0),o.colorMask(!0,!0,!0,!0),o.clearColor(0,0,0,0),o.depthMask(!0),o.depthFunc(o.LESS),o.clearDepth(1),o.stencilMask(4294967295),o.stencilFunc(o.ALWAYS,0,4294967295),o.stencilOp(o.KEEP,o.KEEP,o.KEEP),o.clearStencil(0),o.cullFace(o.BACK),o.frontFace(o.CCW),o.polygonOffset(0,0),o.activeTexture(o.TEXTURE0),o.bindFramebuffer(o.FRAMEBUFFER,null),o.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),o.bindFramebuffer(o.READ_FRAMEBUFFER,null),o.useProgram(null),o.lineWidth(1),o.scissor(0,0,o.canvas.width,o.canvas.height),o.viewport(0,0,o.canvas.width,o.canvas.height),m={},B=null,fe={},g={},S=new WeakMap,x=[],y=null,w=!1,M=null,v=null,_=null,I=null,P=null,L=null,Q=null,O=new pt(0,0,0),F=0,j=!1,R=null,A=null,b=null,V=null,W=null,te.set(0,0,o.canvas.width,o.canvas.height),Pe.set(0,0,o.canvas.width,o.canvas.height),a.reset(),u.reset(),f.reset()}return{buffers:{color:a,depth:u,stencil:f},enable:ge,disable:pe,bindFramebuffer:Le,drawBuffers:Fe,useProgram:Ke,setBlending:nt,setMaterial:mt,setFlipSided:Ve,setCullFace:at,setLineWidth:it,setPolygonOffset:$e,setScissorTest:At,activeTexture:N,bindTexture:T,unbindTexture:re,compressedTexImage2D:me,compressedTexImage3D:ye,texImage2D:Ce,texImage3D:Je,updateUBOMapping:lt,uniformBlockBinding:dt,texStorage2D:st,texStorage3D:xe,texSubImage2D:ve,texSubImage3D:qe,compressedTexSubImage2D:Ae,compressedTexSubImage3D:Re,scissor:je,viewport:De,reset:Pt}}function KM(o,e,n,r,a,u,f){const d=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,p=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),m=new gt,g=new WeakMap;let S;const x=new WeakMap;let y=!1;try{y=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function w(N,T){return y?new OffscreenCanvas(N,T):Ml("canvas")}function M(N,T,re){let me=1;const ye=At(N);if((ye.width>re||ye.height>re)&&(me=re/Math.max(ye.width,ye.height)),me<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){const ve=Math.floor(me*ye.width),qe=Math.floor(me*ye.height);S===void 0&&(S=w(ve,qe));const Ae=T?w(ve,qe):S;return Ae.width=ve,Ae.height=qe,Ae.getContext("2d").drawImage(N,0,0,ve,qe),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ye.width+"x"+ye.height+") to ("+ve+"x"+qe+")."),Ae}else return"data"in N&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ye.width+"x"+ye.height+")."),N;return N}function v(N){return N.generateMipmaps&&N.minFilter!==Kn&&N.minFilter!==oi}function _(N){o.generateMipmap(N)}function I(N,T,re,me,ye=!1){if(N!==null){if(o[N]!==void 0)return o[N];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let ve=T;if(T===o.RED&&(re===o.FLOAT&&(ve=o.R32F),re===o.HALF_FLOAT&&(ve=o.R16F),re===o.UNSIGNED_BYTE&&(ve=o.R8)),T===o.RED_INTEGER&&(re===o.UNSIGNED_BYTE&&(ve=o.R8UI),re===o.UNSIGNED_SHORT&&(ve=o.R16UI),re===o.UNSIGNED_INT&&(ve=o.R32UI),re===o.BYTE&&(ve=o.R8I),re===o.SHORT&&(ve=o.R16I),re===o.INT&&(ve=o.R32I)),T===o.RG&&(re===o.FLOAT&&(ve=o.RG32F),re===o.HALF_FLOAT&&(ve=o.RG16F),re===o.UNSIGNED_BYTE&&(ve=o.RG8)),T===o.RG_INTEGER&&(re===o.UNSIGNED_BYTE&&(ve=o.RG8UI),re===o.UNSIGNED_SHORT&&(ve=o.RG16UI),re===o.UNSIGNED_INT&&(ve=o.RG32UI),re===o.BYTE&&(ve=o.RG8I),re===o.SHORT&&(ve=o.RG16I),re===o.INT&&(ve=o.RG32I)),T===o.RGB&&re===o.UNSIGNED_INT_5_9_9_9_REV&&(ve=o.RGB9_E5),T===o.RGBA){const qe=ye?vl:wt.getTransfer(me);re===o.FLOAT&&(ve=o.RGBA32F),re===o.HALF_FLOAT&&(ve=o.RGBA16F),re===o.UNSIGNED_BYTE&&(ve=qe===Dt?o.SRGB8_ALPHA8:o.RGBA8),re===o.UNSIGNED_SHORT_4_4_4_4&&(ve=o.RGBA4),re===o.UNSIGNED_SHORT_5_5_5_1&&(ve=o.RGB5_A1)}return(ve===o.R16F||ve===o.R32F||ve===o.RG16F||ve===o.RG32F||ve===o.RGBA16F||ve===o.RGBA32F)&&e.get("EXT_color_buffer_float"),ve}function P(N,T){let re;return N?T===null||T===Hs||T===Vs?re=o.DEPTH24_STENCIL8:T===hr?re=o.DEPTH32F_STENCIL8:T===_l&&(re=o.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Hs||T===Vs?re=o.DEPTH_COMPONENT24:T===hr?re=o.DEPTH_COMPONENT32F:T===_l&&(re=o.DEPTH_COMPONENT16),re}function L(N,T){return v(N)===!0||N.isFramebufferTexture&&N.minFilter!==Kn&&N.minFilter!==oi?Math.log2(Math.max(T.width,T.height))+1:N.mipmaps!==void 0&&N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?T.mipmaps.length:1}function Q(N){const T=N.target;T.removeEventListener("dispose",Q),F(T),T.isVideoTexture&&g.delete(T)}function O(N){const T=N.target;T.removeEventListener("dispose",O),R(T)}function F(N){const T=r.get(N);if(T.__webglInit===void 0)return;const re=N.source,me=x.get(re);if(me){const ye=me[T.__cacheKey];ye.usedTimes--,ye.usedTimes===0&&j(N),Object.keys(me).length===0&&x.delete(re)}r.remove(N)}function j(N){const T=r.get(N);o.deleteTexture(T.__webglTexture);const re=N.source,me=x.get(re);delete me[T.__cacheKey],f.memory.textures--}function R(N){const T=r.get(N);if(N.depthTexture&&N.depthTexture.dispose(),N.isWebGLCubeRenderTarget)for(let me=0;me<6;me++){if(Array.isArray(T.__webglFramebuffer[me]))for(let ye=0;ye<T.__webglFramebuffer[me].length;ye++)o.deleteFramebuffer(T.__webglFramebuffer[me][ye]);else o.deleteFramebuffer(T.__webglFramebuffer[me]);T.__webglDepthbuffer&&o.deleteRenderbuffer(T.__webglDepthbuffer[me])}else{if(Array.isArray(T.__webglFramebuffer))for(let me=0;me<T.__webglFramebuffer.length;me++)o.deleteFramebuffer(T.__webglFramebuffer[me]);else o.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&o.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&o.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let me=0;me<T.__webglColorRenderbuffer.length;me++)T.__webglColorRenderbuffer[me]&&o.deleteRenderbuffer(T.__webglColorRenderbuffer[me]);T.__webglDepthRenderbuffer&&o.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const re=N.textures;for(let me=0,ye=re.length;me<ye;me++){const ve=r.get(re[me]);ve.__webglTexture&&(o.deleteTexture(ve.__webglTexture),f.memory.textures--),r.remove(re[me])}r.remove(N)}let A=0;function b(){A=0}function V(){const N=A;return N>=a.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+N+" texture units while this GPU supports only "+a.maxTextures),A+=1,N}function W(N){const T=[];return T.push(N.wrapS),T.push(N.wrapT),T.push(N.wrapR||0),T.push(N.magFilter),T.push(N.minFilter),T.push(N.anisotropy),T.push(N.internalFormat),T.push(N.format),T.push(N.type),T.push(N.generateMipmaps),T.push(N.premultiplyAlpha),T.push(N.flipY),T.push(N.unpackAlignment),T.push(N.colorSpace),T.join()}function se(N,T){const re=r.get(N);if(N.isVideoTexture&&it(N),N.isRenderTargetTexture===!1&&N.version>0&&re.__version!==N.version){const me=N.image;if(me===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(me.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Pe(re,N,T);return}}n.bindTexture(o.TEXTURE_2D,re.__webglTexture,o.TEXTURE0+T)}function le(N,T){const re=r.get(N);if(N.version>0&&re.__version!==N.version){Pe(re,N,T);return}n.bindTexture(o.TEXTURE_2D_ARRAY,re.__webglTexture,o.TEXTURE0+T)}function Z(N,T){const re=r.get(N);if(N.version>0&&re.__version!==N.version){Pe(re,N,T);return}n.bindTexture(o.TEXTURE_3D,re.__webglTexture,o.TEXTURE0+T)}function oe(N,T){const re=r.get(N);if(N.version>0&&re.__version!==N.version){K(re,N,T);return}n.bindTexture(o.TEXTURE_CUBE_MAP,re.__webglTexture,o.TEXTURE0+T)}const B={[tf]:o.REPEAT,[Xr]:o.CLAMP_TO_EDGE,[nf]:o.MIRRORED_REPEAT},fe={[Kn]:o.NEAREST,[bv]:o.NEAREST_MIPMAP_NEAREST,[Xa]:o.NEAREST_MIPMAP_LINEAR,[oi]:o.LINEAR,[mc]:o.LINEAR_MIPMAP_NEAREST,[jr]:o.LINEAR_MIPMAP_LINEAR},ae={[Wv]:o.NEVER,[$v]:o.ALWAYS,[Xv]:o.LESS,[Im]:o.LEQUAL,[jv]:o.EQUAL,[Kv]:o.GEQUAL,[qv]:o.GREATER,[Yv]:o.NOTEQUAL};function U(N,T){if(T.type===hr&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===oi||T.magFilter===mc||T.magFilter===Xa||T.magFilter===jr||T.minFilter===oi||T.minFilter===mc||T.minFilter===Xa||T.minFilter===jr)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),o.texParameteri(N,o.TEXTURE_WRAP_S,B[T.wrapS]),o.texParameteri(N,o.TEXTURE_WRAP_T,B[T.wrapT]),(N===o.TEXTURE_3D||N===o.TEXTURE_2D_ARRAY)&&o.texParameteri(N,o.TEXTURE_WRAP_R,B[T.wrapR]),o.texParameteri(N,o.TEXTURE_MAG_FILTER,fe[T.magFilter]),o.texParameteri(N,o.TEXTURE_MIN_FILTER,fe[T.minFilter]),T.compareFunction&&(o.texParameteri(N,o.TEXTURE_COMPARE_MODE,o.COMPARE_REF_TO_TEXTURE),o.texParameteri(N,o.TEXTURE_COMPARE_FUNC,ae[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Kn||T.minFilter!==Xa&&T.minFilter!==jr||T.type===hr&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||r.get(T).__currentAnisotropy){const re=e.get("EXT_texture_filter_anisotropic");o.texParameterf(N,re.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,a.getMaxAnisotropy())),r.get(T).__currentAnisotropy=T.anisotropy}}}function te(N,T){let re=!1;N.__webglInit===void 0&&(N.__webglInit=!0,T.addEventListener("dispose",Q));const me=T.source;let ye=x.get(me);ye===void 0&&(ye={},x.set(me,ye));const ve=W(T);if(ve!==N.__cacheKey){ye[ve]===void 0&&(ye[ve]={texture:o.createTexture(),usedTimes:0},f.memory.textures++,re=!0),ye[ve].usedTimes++;const qe=ye[N.__cacheKey];qe!==void 0&&(ye[N.__cacheKey].usedTimes--,qe.usedTimes===0&&j(T)),N.__cacheKey=ve,N.__webglTexture=ye[ve].texture}return re}function Pe(N,T,re){let me=o.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(me=o.TEXTURE_2D_ARRAY),T.isData3DTexture&&(me=o.TEXTURE_3D);const ye=te(N,T),ve=T.source;n.bindTexture(me,N.__webglTexture,o.TEXTURE0+re);const qe=r.get(ve);if(ve.version!==qe.__version||ye===!0){n.activeTexture(o.TEXTURE0+re);const Ae=wt.getPrimaries(wt.workingColorSpace),Re=T.colorSpace===dr?null:wt.getPrimaries(T.colorSpace),st=T.colorSpace===dr||Ae===Re?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,T.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,T.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,st);let xe=M(T.image,!1,a.maxTextureSize);xe=$e(T,xe);const Ce=u.convert(T.format,T.colorSpace),Je=u.convert(T.type);let je=I(T.internalFormat,Ce,Je,T.colorSpace,T.isVideoTexture);U(me,T);let De;const lt=T.mipmaps,dt=T.isVideoTexture!==!0,Pt=qe.__version===void 0||ye===!0,H=ve.dataReady,Ne=L(T,xe);if(T.isDepthTexture)je=P(T.format===Gs,T.type),Pt&&(dt?n.texStorage2D(o.TEXTURE_2D,1,je,xe.width,xe.height):n.texImage2D(o.TEXTURE_2D,0,je,xe.width,xe.height,0,Ce,Je,null));else if(T.isDataTexture)if(lt.length>0){dt&&Pt&&n.texStorage2D(o.TEXTURE_2D,Ne,je,lt[0].width,lt[0].height);for(let de=0,he=lt.length;de<he;de++)De=lt[de],dt?H&&n.texSubImage2D(o.TEXTURE_2D,de,0,0,De.width,De.height,Ce,Je,De.data):n.texImage2D(o.TEXTURE_2D,de,je,De.width,De.height,0,Ce,Je,De.data);T.generateMipmaps=!1}else dt?(Pt&&n.texStorage2D(o.TEXTURE_2D,Ne,je,xe.width,xe.height),H&&n.texSubImage2D(o.TEXTURE_2D,0,0,0,xe.width,xe.height,Ce,Je,xe.data)):n.texImage2D(o.TEXTURE_2D,0,je,xe.width,xe.height,0,Ce,Je,xe.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){dt&&Pt&&n.texStorage3D(o.TEXTURE_2D_ARRAY,Ne,je,lt[0].width,lt[0].height,xe.depth);for(let de=0,he=lt.length;de<he;de++)if(De=lt[de],T.format!==gi)if(Ce!==null)if(dt){if(H)if(T.layerUpdates.size>0){for(const Ee of T.layerUpdates){const et=De.width*De.height;n.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,de,0,0,Ee,De.width,De.height,1,Ce,De.data.slice(et*Ee,et*(Ee+1)),0,0)}T.clearLayerUpdates()}else n.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,de,0,0,0,De.width,De.height,xe.depth,Ce,De.data,0,0)}else n.compressedTexImage3D(o.TEXTURE_2D_ARRAY,de,je,De.width,De.height,xe.depth,0,De.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else dt?H&&n.texSubImage3D(o.TEXTURE_2D_ARRAY,de,0,0,0,De.width,De.height,xe.depth,Ce,Je,De.data):n.texImage3D(o.TEXTURE_2D_ARRAY,de,je,De.width,De.height,xe.depth,0,Ce,Je,De.data)}else{dt&&Pt&&n.texStorage2D(o.TEXTURE_2D,Ne,je,lt[0].width,lt[0].height);for(let de=0,he=lt.length;de<he;de++)De=lt[de],T.format!==gi?Ce!==null?dt?H&&n.compressedTexSubImage2D(o.TEXTURE_2D,de,0,0,De.width,De.height,Ce,De.data):n.compressedTexImage2D(o.TEXTURE_2D,de,je,De.width,De.height,0,De.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):dt?H&&n.texSubImage2D(o.TEXTURE_2D,de,0,0,De.width,De.height,Ce,Je,De.data):n.texImage2D(o.TEXTURE_2D,de,je,De.width,De.height,0,Ce,Je,De.data)}else if(T.isDataArrayTexture)if(dt){if(Pt&&n.texStorage3D(o.TEXTURE_2D_ARRAY,Ne,je,xe.width,xe.height,xe.depth),H)if(T.layerUpdates.size>0){let de;switch(Je){case o.UNSIGNED_BYTE:switch(Ce){case o.ALPHA:de=1;break;case o.LUMINANCE:de=1;break;case o.LUMINANCE_ALPHA:de=2;break;case o.RGB:de=3;break;case o.RGBA:de=4;break;default:throw new Error(`Unknown texel size for format ${Ce}.`)}break;case o.UNSIGNED_SHORT_4_4_4_4:case o.UNSIGNED_SHORT_5_5_5_1:case o.UNSIGNED_SHORT_5_6_5:de=1;break;default:throw new Error(`Unknown texel size for type ${Je}.`)}const he=xe.width*xe.height*de;for(const Ee of T.layerUpdates)n.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,Ee,xe.width,xe.height,1,Ce,Je,xe.data.slice(he*Ee,he*(Ee+1)));T.clearLayerUpdates()}else n.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,0,xe.width,xe.height,xe.depth,Ce,Je,xe.data)}else n.texImage3D(o.TEXTURE_2D_ARRAY,0,je,xe.width,xe.height,xe.depth,0,Ce,Je,xe.data);else if(T.isData3DTexture)dt?(Pt&&n.texStorage3D(o.TEXTURE_3D,Ne,je,xe.width,xe.height,xe.depth),H&&n.texSubImage3D(o.TEXTURE_3D,0,0,0,0,xe.width,xe.height,xe.depth,Ce,Je,xe.data)):n.texImage3D(o.TEXTURE_3D,0,je,xe.width,xe.height,xe.depth,0,Ce,Je,xe.data);else if(T.isFramebufferTexture){if(Pt)if(dt)n.texStorage2D(o.TEXTURE_2D,Ne,je,xe.width,xe.height);else{let de=xe.width,he=xe.height;for(let Ee=0;Ee<Ne;Ee++)n.texImage2D(o.TEXTURE_2D,Ee,je,de,he,0,Ce,Je,null),de>>=1,he>>=1}}else if(lt.length>0){if(dt&&Pt){const de=At(lt[0]);n.texStorage2D(o.TEXTURE_2D,Ne,je,de.width,de.height)}for(let de=0,he=lt.length;de<he;de++)De=lt[de],dt?H&&n.texSubImage2D(o.TEXTURE_2D,de,0,0,Ce,Je,De):n.texImage2D(o.TEXTURE_2D,de,je,Ce,Je,De);T.generateMipmaps=!1}else if(dt){if(Pt){const de=At(xe);n.texStorage2D(o.TEXTURE_2D,Ne,je,de.width,de.height)}H&&n.texSubImage2D(o.TEXTURE_2D,0,0,0,Ce,Je,xe)}else n.texImage2D(o.TEXTURE_2D,0,je,Ce,Je,xe);v(T)&&_(me),qe.__version=ve.version,T.onUpdate&&T.onUpdate(T)}N.__version=T.version}function K(N,T,re){if(T.image.length!==6)return;const me=te(N,T),ye=T.source;n.bindTexture(o.TEXTURE_CUBE_MAP,N.__webglTexture,o.TEXTURE0+re);const ve=r.get(ye);if(ye.version!==ve.__version||me===!0){n.activeTexture(o.TEXTURE0+re);const qe=wt.getPrimaries(wt.workingColorSpace),Ae=T.colorSpace===dr?null:wt.getPrimaries(T.colorSpace),Re=T.colorSpace===dr||qe===Ae?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,T.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,T.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,Re);const st=T.isCompressedTexture||T.image[0].isCompressedTexture,xe=T.image[0]&&T.image[0].isDataTexture,Ce=[];for(let he=0;he<6;he++)!st&&!xe?Ce[he]=M(T.image[he],!0,a.maxCubemapSize):Ce[he]=xe?T.image[he].image:T.image[he],Ce[he]=$e(T,Ce[he]);const Je=Ce[0],je=u.convert(T.format,T.colorSpace),De=u.convert(T.type),lt=I(T.internalFormat,je,De,T.colorSpace),dt=T.isVideoTexture!==!0,Pt=ve.__version===void 0||me===!0,H=ye.dataReady;let Ne=L(T,Je);U(o.TEXTURE_CUBE_MAP,T);let de;if(st){dt&&Pt&&n.texStorage2D(o.TEXTURE_CUBE_MAP,Ne,lt,Je.width,Je.height);for(let he=0;he<6;he++){de=Ce[he].mipmaps;for(let Ee=0;Ee<de.length;Ee++){const et=de[Ee];T.format!==gi?je!==null?dt?H&&n.compressedTexSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+he,Ee,0,0,et.width,et.height,je,et.data):n.compressedTexImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+he,Ee,lt,et.width,et.height,0,et.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):dt?H&&n.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+he,Ee,0,0,et.width,et.height,je,De,et.data):n.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+he,Ee,lt,et.width,et.height,0,je,De,et.data)}}}else{if(de=T.mipmaps,dt&&Pt){de.length>0&&Ne++;const he=At(Ce[0]);n.texStorage2D(o.TEXTURE_CUBE_MAP,Ne,lt,he.width,he.height)}for(let he=0;he<6;he++)if(xe){dt?H&&n.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,0,0,Ce[he].width,Ce[he].height,je,De,Ce[he].data):n.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,lt,Ce[he].width,Ce[he].height,0,je,De,Ce[he].data);for(let Ee=0;Ee<de.length;Ee++){const _t=de[Ee].image[he].image;dt?H&&n.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+he,Ee+1,0,0,_t.width,_t.height,je,De,_t.data):n.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+he,Ee+1,lt,_t.width,_t.height,0,je,De,_t.data)}}else{dt?H&&n.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,0,0,je,De,Ce[he]):n.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,lt,je,De,Ce[he]);for(let Ee=0;Ee<de.length;Ee++){const et=de[Ee];dt?H&&n.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+he,Ee+1,0,0,je,De,et.image[he]):n.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+he,Ee+1,lt,je,De,et.image[he])}}}v(T)&&_(o.TEXTURE_CUBE_MAP),ve.__version=ye.version,T.onUpdate&&T.onUpdate(T)}N.__version=T.version}function ue(N,T,re,me,ye,ve){const qe=u.convert(re.format,re.colorSpace),Ae=u.convert(re.type),Re=I(re.internalFormat,qe,Ae,re.colorSpace);if(!r.get(T).__hasExternalTextures){const xe=Math.max(1,T.width>>ve),Ce=Math.max(1,T.height>>ve);ye===o.TEXTURE_3D||ye===o.TEXTURE_2D_ARRAY?n.texImage3D(ye,ve,Re,xe,Ce,T.depth,0,qe,Ae,null):n.texImage2D(ye,ve,Re,xe,Ce,0,qe,Ae,null)}n.bindFramebuffer(o.FRAMEBUFFER,N),at(T)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,me,ye,r.get(re).__webglTexture,0,Ve(T)):(ye===o.TEXTURE_2D||ye>=o.TEXTURE_CUBE_MAP_POSITIVE_X&&ye<=o.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&o.framebufferTexture2D(o.FRAMEBUFFER,me,ye,r.get(re).__webglTexture,ve),n.bindFramebuffer(o.FRAMEBUFFER,null)}function ge(N,T,re){if(o.bindRenderbuffer(o.RENDERBUFFER,N),T.depthBuffer){const me=T.depthTexture,ye=me&&me.isDepthTexture?me.type:null,ve=P(T.stencilBuffer,ye),qe=T.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Ae=Ve(T);at(T)?d.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,Ae,ve,T.width,T.height):re?o.renderbufferStorageMultisample(o.RENDERBUFFER,Ae,ve,T.width,T.height):o.renderbufferStorage(o.RENDERBUFFER,ve,T.width,T.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,qe,o.RENDERBUFFER,N)}else{const me=T.textures;for(let ye=0;ye<me.length;ye++){const ve=me[ye],qe=u.convert(ve.format,ve.colorSpace),Ae=u.convert(ve.type),Re=I(ve.internalFormat,qe,Ae,ve.colorSpace),st=Ve(T);re&&at(T)===!1?o.renderbufferStorageMultisample(o.RENDERBUFFER,st,Re,T.width,T.height):at(T)?d.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,st,Re,T.width,T.height):o.renderbufferStorage(o.RENDERBUFFER,Re,T.width,T.height)}}o.bindRenderbuffer(o.RENDERBUFFER,null)}function pe(N,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(n.bindFramebuffer(o.FRAMEBUFFER,N),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!r.get(T.depthTexture).__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),se(T.depthTexture,0);const me=r.get(T.depthTexture).__webglTexture,ye=Ve(T);if(T.depthTexture.format===Os)at(T)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,me,0,ye):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,me,0);else if(T.depthTexture.format===Gs)at(T)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,me,0,ye):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,me,0);else throw new Error("Unknown depthTexture format")}function Le(N){const T=r.get(N),re=N.isWebGLCubeRenderTarget===!0;if(N.depthTexture&&!T.__autoAllocateDepthBuffer){if(re)throw new Error("target.depthTexture not supported in Cube render targets");pe(T.__webglFramebuffer,N)}else if(re){T.__webglDepthbuffer=[];for(let me=0;me<6;me++)n.bindFramebuffer(o.FRAMEBUFFER,T.__webglFramebuffer[me]),T.__webglDepthbuffer[me]=o.createRenderbuffer(),ge(T.__webglDepthbuffer[me],N,!1)}else n.bindFramebuffer(o.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer=o.createRenderbuffer(),ge(T.__webglDepthbuffer,N,!1);n.bindFramebuffer(o.FRAMEBUFFER,null)}function Fe(N,T,re){const me=r.get(N);T!==void 0&&ue(me.__webglFramebuffer,N,N.texture,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,0),re!==void 0&&Le(N)}function Ke(N){const T=N.texture,re=r.get(N),me=r.get(T);N.addEventListener("dispose",O);const ye=N.textures,ve=N.isWebGLCubeRenderTarget===!0,qe=ye.length>1;if(qe||(me.__webglTexture===void 0&&(me.__webglTexture=o.createTexture()),me.__version=T.version,f.memory.textures++),ve){re.__webglFramebuffer=[];for(let Ae=0;Ae<6;Ae++)if(T.mipmaps&&T.mipmaps.length>0){re.__webglFramebuffer[Ae]=[];for(let Re=0;Re<T.mipmaps.length;Re++)re.__webglFramebuffer[Ae][Re]=o.createFramebuffer()}else re.__webglFramebuffer[Ae]=o.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){re.__webglFramebuffer=[];for(let Ae=0;Ae<T.mipmaps.length;Ae++)re.__webglFramebuffer[Ae]=o.createFramebuffer()}else re.__webglFramebuffer=o.createFramebuffer();if(qe)for(let Ae=0,Re=ye.length;Ae<Re;Ae++){const st=r.get(ye[Ae]);st.__webglTexture===void 0&&(st.__webglTexture=o.createTexture(),f.memory.textures++)}if(N.samples>0&&at(N)===!1){re.__webglMultisampledFramebuffer=o.createFramebuffer(),re.__webglColorRenderbuffer=[],n.bindFramebuffer(o.FRAMEBUFFER,re.__webglMultisampledFramebuffer);for(let Ae=0;Ae<ye.length;Ae++){const Re=ye[Ae];re.__webglColorRenderbuffer[Ae]=o.createRenderbuffer(),o.bindRenderbuffer(o.RENDERBUFFER,re.__webglColorRenderbuffer[Ae]);const st=u.convert(Re.format,Re.colorSpace),xe=u.convert(Re.type),Ce=I(Re.internalFormat,st,xe,Re.colorSpace,N.isXRRenderTarget===!0),Je=Ve(N);o.renderbufferStorageMultisample(o.RENDERBUFFER,Je,Ce,N.width,N.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Ae,o.RENDERBUFFER,re.__webglColorRenderbuffer[Ae])}o.bindRenderbuffer(o.RENDERBUFFER,null),N.depthBuffer&&(re.__webglDepthRenderbuffer=o.createRenderbuffer(),ge(re.__webglDepthRenderbuffer,N,!0)),n.bindFramebuffer(o.FRAMEBUFFER,null)}}if(ve){n.bindTexture(o.TEXTURE_CUBE_MAP,me.__webglTexture),U(o.TEXTURE_CUBE_MAP,T);for(let Ae=0;Ae<6;Ae++)if(T.mipmaps&&T.mipmaps.length>0)for(let Re=0;Re<T.mipmaps.length;Re++)ue(re.__webglFramebuffer[Ae][Re],N,T,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,Re);else ue(re.__webglFramebuffer[Ae],N,T,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0);v(T)&&_(o.TEXTURE_CUBE_MAP),n.unbindTexture()}else if(qe){for(let Ae=0,Re=ye.length;Ae<Re;Ae++){const st=ye[Ae],xe=r.get(st);n.bindTexture(o.TEXTURE_2D,xe.__webglTexture),U(o.TEXTURE_2D,st),ue(re.__webglFramebuffer,N,st,o.COLOR_ATTACHMENT0+Ae,o.TEXTURE_2D,0),v(st)&&_(o.TEXTURE_2D)}n.unbindTexture()}else{let Ae=o.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(Ae=N.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),n.bindTexture(Ae,me.__webglTexture),U(Ae,T),T.mipmaps&&T.mipmaps.length>0)for(let Re=0;Re<T.mipmaps.length;Re++)ue(re.__webglFramebuffer[Re],N,T,o.COLOR_ATTACHMENT0,Ae,Re);else ue(re.__webglFramebuffer,N,T,o.COLOR_ATTACHMENT0,Ae,0);v(T)&&_(Ae),n.unbindTexture()}N.depthBuffer&&Le(N)}function z(N){const T=N.textures;for(let re=0,me=T.length;re<me;re++){const ye=T[re];if(v(ye)){const ve=N.isWebGLCubeRenderTarget?o.TEXTURE_CUBE_MAP:o.TEXTURE_2D,qe=r.get(ye).__webglTexture;n.bindTexture(ve,qe),_(ve),n.unbindTexture()}}}const ot=[],nt=[];function mt(N){if(N.samples>0){if(at(N)===!1){const T=N.textures,re=N.width,me=N.height;let ye=o.COLOR_BUFFER_BIT;const ve=N.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,qe=r.get(N),Ae=T.length>1;if(Ae)for(let Re=0;Re<T.length;Re++)n.bindFramebuffer(o.FRAMEBUFFER,qe.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Re,o.RENDERBUFFER,null),n.bindFramebuffer(o.FRAMEBUFFER,qe.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+Re,o.TEXTURE_2D,null,0);n.bindFramebuffer(o.READ_FRAMEBUFFER,qe.__webglMultisampledFramebuffer),n.bindFramebuffer(o.DRAW_FRAMEBUFFER,qe.__webglFramebuffer);for(let Re=0;Re<T.length;Re++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(ye|=o.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(ye|=o.STENCIL_BUFFER_BIT)),Ae){o.framebufferRenderbuffer(o.READ_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.RENDERBUFFER,qe.__webglColorRenderbuffer[Re]);const st=r.get(T[Re]).__webglTexture;o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,st,0)}o.blitFramebuffer(0,0,re,me,0,0,re,me,ye,o.NEAREST),p===!0&&(ot.length=0,nt.length=0,ot.push(o.COLOR_ATTACHMENT0+Re),N.depthBuffer&&N.resolveDepthBuffer===!1&&(ot.push(ve),nt.push(ve),o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,nt)),o.invalidateFramebuffer(o.READ_FRAMEBUFFER,ot))}if(n.bindFramebuffer(o.READ_FRAMEBUFFER,null),n.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),Ae)for(let Re=0;Re<T.length;Re++){n.bindFramebuffer(o.FRAMEBUFFER,qe.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Re,o.RENDERBUFFER,qe.__webglColorRenderbuffer[Re]);const st=r.get(T[Re]).__webglTexture;n.bindFramebuffer(o.FRAMEBUFFER,qe.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+Re,o.TEXTURE_2D,st,0)}n.bindFramebuffer(o.DRAW_FRAMEBUFFER,qe.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.resolveDepthBuffer===!1&&p){const T=N.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,[T])}}}function Ve(N){return Math.min(a.maxSamples,N.samples)}function at(N){const T=r.get(N);return N.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function it(N){const T=f.render.frame;g.get(N)!==T&&(g.set(N,T),N.update())}function $e(N,T){const re=N.colorSpace,me=N.format,ye=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||re!==xr&&re!==dr&&(wt.getTransfer(re)===Dt?(me!==gi||ye!==_r)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",re)),T}function At(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(m.width=N.naturalWidth||N.width,m.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(m.width=N.displayWidth,m.height=N.displayHeight):(m.width=N.width,m.height=N.height),m}this.allocateTextureUnit=V,this.resetTextureUnits=b,this.setTexture2D=se,this.setTexture2DArray=le,this.setTexture3D=Z,this.setTextureCube=oe,this.rebindTextures=Fe,this.setupRenderTarget=Ke,this.updateRenderTargetMipmap=z,this.updateMultisampleRenderTarget=mt,this.setupDepthRenderbuffer=Le,this.setupFrameBufferTexture=ue,this.useMultisampledRTT=at}function $M(o,e){function n(r,a=dr){let u;const f=wt.getTransfer(a);if(r===_r)return o.UNSIGNED_BYTE;if(r===Pm)return o.UNSIGNED_SHORT_4_4_4_4;if(r===bm)return o.UNSIGNED_SHORT_5_5_5_1;if(r===Nv)return o.UNSIGNED_INT_5_9_9_9_REV;if(r===Lv)return o.BYTE;if(r===Dv)return o.SHORT;if(r===_l)return o.UNSIGNED_SHORT;if(r===Rm)return o.INT;if(r===Hs)return o.UNSIGNED_INT;if(r===hr)return o.FLOAT;if(r===Al)return o.HALF_FLOAT;if(r===Uv)return o.ALPHA;if(r===Iv)return o.RGB;if(r===gi)return o.RGBA;if(r===Fv)return o.LUMINANCE;if(r===Ov)return o.LUMINANCE_ALPHA;if(r===Os)return o.DEPTH_COMPONENT;if(r===Gs)return o.DEPTH_STENCIL;if(r===kv)return o.RED;if(r===Lm)return o.RED_INTEGER;if(r===Bv)return o.RG;if(r===Dm)return o.RG_INTEGER;if(r===Nm)return o.RGBA_INTEGER;if(r===gc||r===_c||r===vc||r===xc)if(f===Dt)if(u=e.get("WEBGL_compressed_texture_s3tc_srgb"),u!==null){if(r===gc)return u.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===_c)return u.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===vc)return u.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===xc)return u.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(u=e.get("WEBGL_compressed_texture_s3tc"),u!==null){if(r===gc)return u.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===_c)return u.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===vc)return u.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===xc)return u.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===Zh||r===Qh||r===Jh||r===ep)if(u=e.get("WEBGL_compressed_texture_pvrtc"),u!==null){if(r===Zh)return u.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===Qh)return u.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===Jh)return u.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===ep)return u.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===tp||r===np||r===ip)if(u=e.get("WEBGL_compressed_texture_etc"),u!==null){if(r===tp||r===np)return f===Dt?u.COMPRESSED_SRGB8_ETC2:u.COMPRESSED_RGB8_ETC2;if(r===ip)return f===Dt?u.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:u.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===rp||r===sp||r===op||r===ap||r===lp||r===up||r===cp||r===fp||r===dp||r===hp||r===pp||r===mp||r===gp||r===_p)if(u=e.get("WEBGL_compressed_texture_astc"),u!==null){if(r===rp)return f===Dt?u.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:u.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===sp)return f===Dt?u.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:u.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===op)return f===Dt?u.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:u.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===ap)return f===Dt?u.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:u.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===lp)return f===Dt?u.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:u.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===up)return f===Dt?u.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:u.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===cp)return f===Dt?u.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:u.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===fp)return f===Dt?u.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:u.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===dp)return f===Dt?u.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:u.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===hp)return f===Dt?u.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:u.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===pp)return f===Dt?u.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:u.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===mp)return f===Dt?u.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:u.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===gp)return f===Dt?u.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:u.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===_p)return f===Dt?u.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:u.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===Sc||r===vp||r===xp)if(u=e.get("EXT_texture_compression_bptc"),u!==null){if(r===Sc)return f===Dt?u.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:u.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===vp)return u.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===xp)return u.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===zv||r===Sp||r===yp||r===Mp)if(u=e.get("EXT_texture_compression_rgtc"),u!==null){if(r===Sc)return u.COMPRESSED_RED_RGTC1_EXT;if(r===Sp)return u.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===yp)return u.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===Mp)return u.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===Vs?o.UNSIGNED_INT_24_8:o[r]!==void 0?o[r]:null}return{convert:n}}class ZM extends Yn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class mn extends sn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const QM={type:"move"};class qc{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new mn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new mn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new ee,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new ee),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new mn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new ee,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new ee),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const n=this._hand;if(n)for(const r of e.hand.values())this._getHandJoint(n,r)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,n,r){let a=null,u=null,f=null;const d=this._targetRay,p=this._grip,m=this._hand;if(e&&n.session.visibilityState!=="visible-blurred"){if(m&&e.hand){f=!0;for(const M of e.hand.values()){const v=n.getJointPose(M,r),_=this._getHandJoint(m,M);v!==null&&(_.matrix.fromArray(v.transform.matrix),_.matrix.decompose(_.position,_.rotation,_.scale),_.matrixWorldNeedsUpdate=!0,_.jointRadius=v.radius),_.visible=v!==null}const g=m.joints["index-finger-tip"],S=m.joints["thumb-tip"],x=g.position.distanceTo(S.position),y=.02,w=.005;m.inputState.pinching&&x>y+w?(m.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!m.inputState.pinching&&x<=y-w&&(m.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else p!==null&&e.gripSpace&&(u=n.getPose(e.gripSpace,r),u!==null&&(p.matrix.fromArray(u.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,u.linearVelocity?(p.hasLinearVelocity=!0,p.linearVelocity.copy(u.linearVelocity)):p.hasLinearVelocity=!1,u.angularVelocity?(p.hasAngularVelocity=!0,p.angularVelocity.copy(u.angularVelocity)):p.hasAngularVelocity=!1));d!==null&&(a=n.getPose(e.targetRaySpace,r),a===null&&u!==null&&(a=u),a!==null&&(d.matrix.fromArray(a.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,a.linearVelocity?(d.hasLinearVelocity=!0,d.linearVelocity.copy(a.linearVelocity)):d.hasLinearVelocity=!1,a.angularVelocity?(d.hasAngularVelocity=!0,d.angularVelocity.copy(a.angularVelocity)):d.hasAngularVelocity=!1,this.dispatchEvent(QM)))}return d!==null&&(d.visible=a!==null),p!==null&&(p.visible=u!==null),m!==null&&(m.visible=f!==null),this}_getHandJoint(e,n){if(e.joints[n.jointName]===void 0){const r=new mn;r.matrixAutoUpdate=!1,r.visible=!1,e.joints[n.jointName]=r,e.add(r)}return e.joints[n.jointName]}}const JM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,eE=`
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

}`;class tE{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,n,r){if(this.texture===null){const a=new Dn,u=e.properties.get(a);u.__webglTexture=n.texture,(n.depthNear!=r.depthNear||n.depthFar!=r.depthFar)&&(this.depthNear=n.depthNear,this.depthFar=n.depthFar),this.texture=a}}getMesh(e){if(this.texture!==null&&this.mesh===null){const n=e.cameras[0].viewport,r=new vr({vertexShader:JM,fragmentShader:eE,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new xt(new Ho(20,20),r)}return this.mesh}reset(){this.texture=null,this.mesh=null}}class nE extends Xs{constructor(e,n){super();const r=this;let a=null,u=1,f=null,d="local-floor",p=1,m=null,g=null,S=null,x=null,y=null,w=null;const M=new tE,v=n.getContextAttributes();let _=null,I=null;const P=[],L=[],Q=new gt;let O=null;const F=new Yn;F.layers.enable(1),F.viewport=new en;const j=new Yn;j.layers.enable(2),j.viewport=new en;const R=[F,j],A=new ZM;A.layers.enable(1),A.layers.enable(2);let b=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let ue=P[K];return ue===void 0&&(ue=new qc,P[K]=ue),ue.getTargetRaySpace()},this.getControllerGrip=function(K){let ue=P[K];return ue===void 0&&(ue=new qc,P[K]=ue),ue.getGripSpace()},this.getHand=function(K){let ue=P[K];return ue===void 0&&(ue=new qc,P[K]=ue),ue.getHandSpace()};function W(K){const ue=L.indexOf(K.inputSource);if(ue===-1)return;const ge=P[ue];ge!==void 0&&(ge.update(K.inputSource,K.frame,m||f),ge.dispatchEvent({type:K.type,data:K.inputSource}))}function se(){a.removeEventListener("select",W),a.removeEventListener("selectstart",W),a.removeEventListener("selectend",W),a.removeEventListener("squeeze",W),a.removeEventListener("squeezestart",W),a.removeEventListener("squeezeend",W),a.removeEventListener("end",se),a.removeEventListener("inputsourceschange",le);for(let K=0;K<P.length;K++){const ue=L[K];ue!==null&&(L[K]=null,P[K].disconnect(ue))}b=null,V=null,M.reset(),e.setRenderTarget(_),y=null,x=null,S=null,a=null,I=null,Pe.stop(),r.isPresenting=!1,e.setPixelRatio(O),e.setSize(Q.width,Q.height,!1),r.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){u=K,r.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){d=K,r.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return m||f},this.setReferenceSpace=function(K){m=K},this.getBaseLayer=function(){return x!==null?x:y},this.getBinding=function(){return S},this.getFrame=function(){return w},this.getSession=function(){return a},this.setSession=async function(K){if(a=K,a!==null){if(_=e.getRenderTarget(),a.addEventListener("select",W),a.addEventListener("selectstart",W),a.addEventListener("selectend",W),a.addEventListener("squeeze",W),a.addEventListener("squeezestart",W),a.addEventListener("squeezeend",W),a.addEventListener("end",se),a.addEventListener("inputsourceschange",le),v.xrCompatible!==!0&&await n.makeXRCompatible(),O=e.getPixelRatio(),e.getSize(Q),a.renderState.layers===void 0){const ue={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:u};y=new XRWebGLLayer(a,n,ue),a.updateRenderState({baseLayer:y}),e.setPixelRatio(1),e.setSize(y.framebufferWidth,y.framebufferHeight,!1),I=new qr(y.framebufferWidth,y.framebufferHeight,{format:gi,type:_r,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil})}else{let ue=null,ge=null,pe=null;v.depth&&(pe=v.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,ue=v.stencil?Gs:Os,ge=v.stencil?Vs:Hs);const Le={colorFormat:n.RGBA8,depthFormat:pe,scaleFactor:u};S=new XRWebGLBinding(a,n),x=S.createProjectionLayer(Le),a.updateRenderState({layers:[x]}),e.setPixelRatio(1),e.setSize(x.textureWidth,x.textureHeight,!1),I=new qr(x.textureWidth,x.textureHeight,{format:gi,type:_r,depthTexture:new Km(x.textureWidth,x.textureHeight,ge,void 0,void 0,void 0,void 0,void 0,void 0,ue),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:x.ignoreDepthValues===!1})}I.isXRRenderTarget=!0,this.setFoveation(p),m=null,f=await a.requestReferenceSpace(d),Pe.setContext(a),Pe.start(),r.isPresenting=!0,r.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(a!==null)return a.environmentBlendMode};function le(K){for(let ue=0;ue<K.removed.length;ue++){const ge=K.removed[ue],pe=L.indexOf(ge);pe>=0&&(L[pe]=null,P[pe].disconnect(ge))}for(let ue=0;ue<K.added.length;ue++){const ge=K.added[ue];let pe=L.indexOf(ge);if(pe===-1){for(let Fe=0;Fe<P.length;Fe++)if(Fe>=L.length){L.push(ge),pe=Fe;break}else if(L[Fe]===null){L[Fe]=ge,pe=Fe;break}if(pe===-1)break}const Le=P[pe];Le&&Le.connect(ge)}}const Z=new ee,oe=new ee;function B(K,ue,ge){Z.setFromMatrixPosition(ue.matrixWorld),oe.setFromMatrixPosition(ge.matrixWorld);const pe=Z.distanceTo(oe),Le=ue.projectionMatrix.elements,Fe=ge.projectionMatrix.elements,Ke=Le[14]/(Le[10]-1),z=Le[14]/(Le[10]+1),ot=(Le[9]+1)/Le[5],nt=(Le[9]-1)/Le[5],mt=(Le[8]-1)/Le[0],Ve=(Fe[8]+1)/Fe[0],at=Ke*mt,it=Ke*Ve,$e=pe/(-mt+Ve),At=$e*-mt;ue.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX(At),K.translateZ($e),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert();const N=Ke+$e,T=z+$e,re=at-At,me=it+(pe-At),ye=ot*z/T*N,ve=nt*z/T*N;K.projectionMatrix.makePerspective(re,me,ye,ve,N,T),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}function fe(K,ue){ue===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(ue.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(a===null)return;M.texture!==null&&(K.near=M.depthNear,K.far=M.depthFar),A.near=j.near=F.near=K.near,A.far=j.far=F.far=K.far,(b!==A.near||V!==A.far)&&(a.updateRenderState({depthNear:A.near,depthFar:A.far}),b=A.near,V=A.far,F.near=b,F.far=V,j.near=b,j.far=V,F.updateProjectionMatrix(),j.updateProjectionMatrix(),K.updateProjectionMatrix());const ue=K.parent,ge=A.cameras;fe(A,ue);for(let pe=0;pe<ge.length;pe++)fe(ge[pe],ue);ge.length===2?B(A,F,j):A.projectionMatrix.copy(F.projectionMatrix),ae(K,A,ue)};function ae(K,ue,ge){ge===null?K.matrix.copy(ue.matrixWorld):(K.matrix.copy(ge.matrixWorld),K.matrix.invert(),K.matrix.multiply(ue.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(ue.projectionMatrix),K.projectionMatrixInverse.copy(ue.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=rf*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return A},this.getFoveation=function(){if(!(x===null&&y===null))return p},this.setFoveation=function(K){p=K,x!==null&&(x.fixedFoveation=K),y!==null&&y.fixedFoveation!==void 0&&(y.fixedFoveation=K)},this.hasDepthSensing=function(){return M.texture!==null},this.getDepthSensingMesh=function(){return M.getMesh(A)};let U=null;function te(K,ue){if(g=ue.getViewerPose(m||f),w=ue,g!==null){const ge=g.views;y!==null&&(e.setRenderTargetFramebuffer(I,y.framebuffer),e.setRenderTarget(I));let pe=!1;ge.length!==A.cameras.length&&(A.cameras.length=0,pe=!0);for(let Fe=0;Fe<ge.length;Fe++){const Ke=ge[Fe];let z=null;if(y!==null)z=y.getViewport(Ke);else{const nt=S.getViewSubImage(x,Ke);z=nt.viewport,Fe===0&&(e.setRenderTargetTextures(I,nt.colorTexture,x.ignoreDepthValues?void 0:nt.depthStencilTexture),e.setRenderTarget(I))}let ot=R[Fe];ot===void 0&&(ot=new Yn,ot.layers.enable(Fe),ot.viewport=new en,R[Fe]=ot),ot.matrix.fromArray(Ke.transform.matrix),ot.matrix.decompose(ot.position,ot.quaternion,ot.scale),ot.projectionMatrix.fromArray(Ke.projectionMatrix),ot.projectionMatrixInverse.copy(ot.projectionMatrix).invert(),ot.viewport.set(z.x,z.y,z.width,z.height),Fe===0&&(A.matrix.copy(ot.matrix),A.matrix.decompose(A.position,A.quaternion,A.scale)),pe===!0&&A.cameras.push(ot)}const Le=a.enabledFeatures;if(Le&&Le.includes("depth-sensing")){const Fe=S.getDepthInformation(ge[0]);Fe&&Fe.isValid&&Fe.texture&&M.init(e,Fe,a.renderState)}}for(let ge=0;ge<P.length;ge++){const pe=L[ge],Le=P[ge];pe!==null&&Le!==void 0&&Le.update(pe,ue,m||f)}U&&U(K,ue),ue.detectedPlanes&&r.dispatchEvent({type:"planesdetected",data:ue}),w=null}const Pe=new qm;Pe.setAnimationLoop(te),this.setAnimationLoop=function(K){U=K},this.dispose=function(){}}}const Br=new vi,iE=new Bt;function rE(o,e){function n(v,_){v.matrixAutoUpdate===!0&&v.updateMatrix(),_.value.copy(v.matrix)}function r(v,_){_.color.getRGB(v.fogColor.value,Wm(o)),_.isFog?(v.fogNear.value=_.near,v.fogFar.value=_.far):_.isFogExp2&&(v.fogDensity.value=_.density)}function a(v,_,I,P,L){_.isMeshBasicMaterial||_.isMeshLambertMaterial?u(v,_):_.isMeshToonMaterial?(u(v,_),S(v,_)):_.isMeshPhongMaterial?(u(v,_),g(v,_)):_.isMeshStandardMaterial?(u(v,_),x(v,_),_.isMeshPhysicalMaterial&&y(v,_,L)):_.isMeshMatcapMaterial?(u(v,_),w(v,_)):_.isMeshDepthMaterial?u(v,_):_.isMeshDistanceMaterial?(u(v,_),M(v,_)):_.isMeshNormalMaterial?u(v,_):_.isLineBasicMaterial?(f(v,_),_.isLineDashedMaterial&&d(v,_)):_.isPointsMaterial?p(v,_,I,P):_.isSpriteMaterial?m(v,_):_.isShadowMaterial?(v.color.value.copy(_.color),v.opacity.value=_.opacity):_.isShaderMaterial&&(_.uniformsNeedUpdate=!1)}function u(v,_){v.opacity.value=_.opacity,_.color&&v.diffuse.value.copy(_.color),_.emissive&&v.emissive.value.copy(_.emissive).multiplyScalar(_.emissiveIntensity),_.map&&(v.map.value=_.map,n(_.map,v.mapTransform)),_.alphaMap&&(v.alphaMap.value=_.alphaMap,n(_.alphaMap,v.alphaMapTransform)),_.bumpMap&&(v.bumpMap.value=_.bumpMap,n(_.bumpMap,v.bumpMapTransform),v.bumpScale.value=_.bumpScale,_.side===Ln&&(v.bumpScale.value*=-1)),_.normalMap&&(v.normalMap.value=_.normalMap,n(_.normalMap,v.normalMapTransform),v.normalScale.value.copy(_.normalScale),_.side===Ln&&v.normalScale.value.negate()),_.displacementMap&&(v.displacementMap.value=_.displacementMap,n(_.displacementMap,v.displacementMapTransform),v.displacementScale.value=_.displacementScale,v.displacementBias.value=_.displacementBias),_.emissiveMap&&(v.emissiveMap.value=_.emissiveMap,n(_.emissiveMap,v.emissiveMapTransform)),_.specularMap&&(v.specularMap.value=_.specularMap,n(_.specularMap,v.specularMapTransform)),_.alphaTest>0&&(v.alphaTest.value=_.alphaTest);const I=e.get(_),P=I.envMap,L=I.envMapRotation;P&&(v.envMap.value=P,Br.copy(L),Br.x*=-1,Br.y*=-1,Br.z*=-1,P.isCubeTexture&&P.isRenderTargetTexture===!1&&(Br.y*=-1,Br.z*=-1),v.envMapRotation.value.setFromMatrix4(iE.makeRotationFromEuler(Br)),v.flipEnvMap.value=P.isCubeTexture&&P.isRenderTargetTexture===!1?-1:1,v.reflectivity.value=_.reflectivity,v.ior.value=_.ior,v.refractionRatio.value=_.refractionRatio),_.lightMap&&(v.lightMap.value=_.lightMap,v.lightMapIntensity.value=_.lightMapIntensity,n(_.lightMap,v.lightMapTransform)),_.aoMap&&(v.aoMap.value=_.aoMap,v.aoMapIntensity.value=_.aoMapIntensity,n(_.aoMap,v.aoMapTransform))}function f(v,_){v.diffuse.value.copy(_.color),v.opacity.value=_.opacity,_.map&&(v.map.value=_.map,n(_.map,v.mapTransform))}function d(v,_){v.dashSize.value=_.dashSize,v.totalSize.value=_.dashSize+_.gapSize,v.scale.value=_.scale}function p(v,_,I,P){v.diffuse.value.copy(_.color),v.opacity.value=_.opacity,v.size.value=_.size*I,v.scale.value=P*.5,_.map&&(v.map.value=_.map,n(_.map,v.uvTransform)),_.alphaMap&&(v.alphaMap.value=_.alphaMap,n(_.alphaMap,v.alphaMapTransform)),_.alphaTest>0&&(v.alphaTest.value=_.alphaTest)}function m(v,_){v.diffuse.value.copy(_.color),v.opacity.value=_.opacity,v.rotation.value=_.rotation,_.map&&(v.map.value=_.map,n(_.map,v.mapTransform)),_.alphaMap&&(v.alphaMap.value=_.alphaMap,n(_.alphaMap,v.alphaMapTransform)),_.alphaTest>0&&(v.alphaTest.value=_.alphaTest)}function g(v,_){v.specular.value.copy(_.specular),v.shininess.value=Math.max(_.shininess,1e-4)}function S(v,_){_.gradientMap&&(v.gradientMap.value=_.gradientMap)}function x(v,_){v.metalness.value=_.metalness,_.metalnessMap&&(v.metalnessMap.value=_.metalnessMap,n(_.metalnessMap,v.metalnessMapTransform)),v.roughness.value=_.roughness,_.roughnessMap&&(v.roughnessMap.value=_.roughnessMap,n(_.roughnessMap,v.roughnessMapTransform)),_.envMap&&(v.envMapIntensity.value=_.envMapIntensity)}function y(v,_,I){v.ior.value=_.ior,_.sheen>0&&(v.sheenColor.value.copy(_.sheenColor).multiplyScalar(_.sheen),v.sheenRoughness.value=_.sheenRoughness,_.sheenColorMap&&(v.sheenColorMap.value=_.sheenColorMap,n(_.sheenColorMap,v.sheenColorMapTransform)),_.sheenRoughnessMap&&(v.sheenRoughnessMap.value=_.sheenRoughnessMap,n(_.sheenRoughnessMap,v.sheenRoughnessMapTransform))),_.clearcoat>0&&(v.clearcoat.value=_.clearcoat,v.clearcoatRoughness.value=_.clearcoatRoughness,_.clearcoatMap&&(v.clearcoatMap.value=_.clearcoatMap,n(_.clearcoatMap,v.clearcoatMapTransform)),_.clearcoatRoughnessMap&&(v.clearcoatRoughnessMap.value=_.clearcoatRoughnessMap,n(_.clearcoatRoughnessMap,v.clearcoatRoughnessMapTransform)),_.clearcoatNormalMap&&(v.clearcoatNormalMap.value=_.clearcoatNormalMap,n(_.clearcoatNormalMap,v.clearcoatNormalMapTransform),v.clearcoatNormalScale.value.copy(_.clearcoatNormalScale),_.side===Ln&&v.clearcoatNormalScale.value.negate())),_.dispersion>0&&(v.dispersion.value=_.dispersion),_.iridescence>0&&(v.iridescence.value=_.iridescence,v.iridescenceIOR.value=_.iridescenceIOR,v.iridescenceThicknessMinimum.value=_.iridescenceThicknessRange[0],v.iridescenceThicknessMaximum.value=_.iridescenceThicknessRange[1],_.iridescenceMap&&(v.iridescenceMap.value=_.iridescenceMap,n(_.iridescenceMap,v.iridescenceMapTransform)),_.iridescenceThicknessMap&&(v.iridescenceThicknessMap.value=_.iridescenceThicknessMap,n(_.iridescenceThicknessMap,v.iridescenceThicknessMapTransform))),_.transmission>0&&(v.transmission.value=_.transmission,v.transmissionSamplerMap.value=I.texture,v.transmissionSamplerSize.value.set(I.width,I.height),_.transmissionMap&&(v.transmissionMap.value=_.transmissionMap,n(_.transmissionMap,v.transmissionMapTransform)),v.thickness.value=_.thickness,_.thicknessMap&&(v.thicknessMap.value=_.thicknessMap,n(_.thicknessMap,v.thicknessMapTransform)),v.attenuationDistance.value=_.attenuationDistance,v.attenuationColor.value.copy(_.attenuationColor)),_.anisotropy>0&&(v.anisotropyVector.value.set(_.anisotropy*Math.cos(_.anisotropyRotation),_.anisotropy*Math.sin(_.anisotropyRotation)),_.anisotropyMap&&(v.anisotropyMap.value=_.anisotropyMap,n(_.anisotropyMap,v.anisotropyMapTransform))),v.specularIntensity.value=_.specularIntensity,v.specularColor.value.copy(_.specularColor),_.specularColorMap&&(v.specularColorMap.value=_.specularColorMap,n(_.specularColorMap,v.specularColorMapTransform)),_.specularIntensityMap&&(v.specularIntensityMap.value=_.specularIntensityMap,n(_.specularIntensityMap,v.specularIntensityMapTransform))}function w(v,_){_.matcap&&(v.matcap.value=_.matcap)}function M(v,_){const I=e.get(_).light;v.referencePosition.value.setFromMatrixPosition(I.matrixWorld),v.nearDistance.value=I.shadow.camera.near,v.farDistance.value=I.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:a}}function sE(o,e,n,r){let a={},u={},f=[];const d=o.getParameter(o.MAX_UNIFORM_BUFFER_BINDINGS);function p(I,P){const L=P.program;r.uniformBlockBinding(I,L)}function m(I,P){let L=a[I.id];L===void 0&&(w(I),L=g(I),a[I.id]=L,I.addEventListener("dispose",v));const Q=P.program;r.updateUBOMapping(I,Q);const O=e.render.frame;u[I.id]!==O&&(x(I),u[I.id]=O)}function g(I){const P=S();I.__bindingPointIndex=P;const L=o.createBuffer(),Q=I.__size,O=I.usage;return o.bindBuffer(o.UNIFORM_BUFFER,L),o.bufferData(o.UNIFORM_BUFFER,Q,O),o.bindBuffer(o.UNIFORM_BUFFER,null),o.bindBufferBase(o.UNIFORM_BUFFER,P,L),L}function S(){for(let I=0;I<d;I++)if(f.indexOf(I)===-1)return f.push(I),I;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function x(I){const P=a[I.id],L=I.uniforms,Q=I.__cache;o.bindBuffer(o.UNIFORM_BUFFER,P);for(let O=0,F=L.length;O<F;O++){const j=Array.isArray(L[O])?L[O]:[L[O]];for(let R=0,A=j.length;R<A;R++){const b=j[R];if(y(b,O,R,Q)===!0){const V=b.__offset,W=Array.isArray(b.value)?b.value:[b.value];let se=0;for(let le=0;le<W.length;le++){const Z=W[le],oe=M(Z);typeof Z=="number"||typeof Z=="boolean"?(b.__data[0]=Z,o.bufferSubData(o.UNIFORM_BUFFER,V+se,b.__data)):Z.isMatrix3?(b.__data[0]=Z.elements[0],b.__data[1]=Z.elements[1],b.__data[2]=Z.elements[2],b.__data[3]=0,b.__data[4]=Z.elements[3],b.__data[5]=Z.elements[4],b.__data[6]=Z.elements[5],b.__data[7]=0,b.__data[8]=Z.elements[6],b.__data[9]=Z.elements[7],b.__data[10]=Z.elements[8],b.__data[11]=0):(Z.toArray(b.__data,se),se+=oe.storage/Float32Array.BYTES_PER_ELEMENT)}o.bufferSubData(o.UNIFORM_BUFFER,V,b.__data)}}}o.bindBuffer(o.UNIFORM_BUFFER,null)}function y(I,P,L,Q){const O=I.value,F=P+"_"+L;if(Q[F]===void 0)return typeof O=="number"||typeof O=="boolean"?Q[F]=O:Q[F]=O.clone(),!0;{const j=Q[F];if(typeof O=="number"||typeof O=="boolean"){if(j!==O)return Q[F]=O,!0}else if(j.equals(O)===!1)return j.copy(O),!0}return!1}function w(I){const P=I.uniforms;let L=0;const Q=16;for(let F=0,j=P.length;F<j;F++){const R=Array.isArray(P[F])?P[F]:[P[F]];for(let A=0,b=R.length;A<b;A++){const V=R[A],W=Array.isArray(V.value)?V.value:[V.value];for(let se=0,le=W.length;se<le;se++){const Z=W[se],oe=M(Z),B=L%Q;B!==0&&Q-B<oe.boundary&&(L+=Q-B),V.__data=new Float32Array(oe.storage/Float32Array.BYTES_PER_ELEMENT),V.__offset=L,L+=oe.storage}}}const O=L%Q;return O>0&&(L+=Q-O),I.__size=L,I.__cache={},this}function M(I){const P={boundary:0,storage:0};return typeof I=="number"||typeof I=="boolean"?(P.boundary=4,P.storage=4):I.isVector2?(P.boundary=8,P.storage=8):I.isVector3||I.isColor?(P.boundary=16,P.storage=12):I.isVector4?(P.boundary=16,P.storage=16):I.isMatrix3?(P.boundary=48,P.storage=48):I.isMatrix4?(P.boundary=64,P.storage=64):I.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",I),P}function v(I){const P=I.target;P.removeEventListener("dispose",v);const L=f.indexOf(P.__bindingPointIndex);f.splice(L,1),o.deleteBuffer(a[P.id]),delete a[P.id],delete u[P.id]}function _(){for(const I in a)o.deleteBuffer(a[I]);f=[],a={},u={}}return{bind:p,update:m,dispose:_}}class oE{constructor(e={}){const{canvas:n=Qv(),context:r=null,depth:a=!0,stencil:u=!1,alpha:f=!1,antialias:d=!1,premultipliedAlpha:p=!0,preserveDrawingBuffer:m=!1,powerPreference:g="default",failIfMajorPerformanceCaveat:S=!1}=e;this.isWebGLRenderer=!0;let x;if(r!==null){if(typeof WebGLRenderingContext<"u"&&r instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=r.getContextAttributes().alpha}else x=f;const y=new Uint32Array(4),w=new Int32Array(4);let M=null,v=null;const _=[],I=[];this.domElement=n,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=hi,this.toneMapping=mr,this.toneMappingExposure=1;const P=this;let L=!1,Q=0,O=0,F=null,j=-1,R=null;const A=new en,b=new en;let V=null;const W=new pt(0);let se=0,le=n.width,Z=n.height,oe=1,B=null,fe=null;const ae=new en(0,0,le,Z),U=new en(0,0,le,Z);let te=!1;const Pe=new df;let K=!1,ue=!1;const ge=new Bt,pe=new ee,Le={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Fe=!1;function Ke(){return F===null?oe:1}let z=r;function ot(C,X){return n.getContext(C,X)}try{const C={alpha:!0,depth:a,stencil:u,antialias:d,premultipliedAlpha:p,preserveDrawingBuffer:m,powerPreference:g,failIfMajorPerformanceCaveat:S};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${lf}`),n.addEventListener("webglcontextlost",Ne,!1),n.addEventListener("webglcontextrestored",de,!1),n.addEventListener("webglcontextcreationerror",he,!1),z===null){const X="webgl2";if(z=ot(X,C),z===null)throw ot(X)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let nt,mt,Ve,at,it,$e,At,N,T,re,me,ye,ve,qe,Ae,Re,st,xe,Ce,Je,je,De,lt,dt;function Pt(){nt=new py(z),nt.init(),De=new $M(z,nt),mt=new ly(z,nt,e,De),Ve=new YM(z),at=new _y(z),it=new UM,$e=new KM(z,nt,Ve,it,mt,De,at),At=new cy(P),N=new hy(P),T=new T0(z),lt=new oy(z,T),re=new my(z,T,at,lt),me=new xy(z,re,T,at),Ce=new vy(z,mt,$e),Re=new uy(it),ye=new NM(P,At,N,nt,mt,lt,Re),ve=new rE(P,it),qe=new FM,Ae=new VM(nt),xe=new sy(P,At,N,Ve,me,x,p),st=new qM(P,me,mt),dt=new sE(z,at,mt,Ve),Je=new ay(z,nt,at),je=new gy(z,nt,at),at.programs=ye.programs,P.capabilities=mt,P.extensions=nt,P.properties=it,P.renderLists=qe,P.shadowMap=st,P.state=Ve,P.info=at}Pt();const H=new nE(P,z);this.xr=H,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){const C=nt.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){const C=nt.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return oe},this.setPixelRatio=function(C){C!==void 0&&(oe=C,this.setSize(le,Z,!1))},this.getSize=function(C){return C.set(le,Z)},this.setSize=function(C,X,J=!0){if(H.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}le=C,Z=X,n.width=Math.floor(C*oe),n.height=Math.floor(X*oe),J===!0&&(n.style.width=C+"px",n.style.height=X+"px"),this.setViewport(0,0,C,X)},this.getDrawingBufferSize=function(C){return C.set(le*oe,Z*oe).floor()},this.setDrawingBufferSize=function(C,X,J){le=C,Z=X,oe=J,n.width=Math.floor(C*J),n.height=Math.floor(X*J),this.setViewport(0,0,C,X)},this.getCurrentViewport=function(C){return C.copy(A)},this.getViewport=function(C){return C.copy(ae)},this.setViewport=function(C,X,J,ie){C.isVector4?ae.set(C.x,C.y,C.z,C.w):ae.set(C,X,J,ie),Ve.viewport(A.copy(ae).multiplyScalar(oe).round())},this.getScissor=function(C){return C.copy(U)},this.setScissor=function(C,X,J,ie){C.isVector4?U.set(C.x,C.y,C.z,C.w):U.set(C,X,J,ie),Ve.scissor(b.copy(U).multiplyScalar(oe).round())},this.getScissorTest=function(){return te},this.setScissorTest=function(C){Ve.setScissorTest(te=C)},this.setOpaqueSort=function(C){B=C},this.setTransparentSort=function(C){fe=C},this.getClearColor=function(C){return C.copy(xe.getClearColor())},this.setClearColor=function(){xe.setClearColor.apply(xe,arguments)},this.getClearAlpha=function(){return xe.getClearAlpha()},this.setClearAlpha=function(){xe.setClearAlpha.apply(xe,arguments)},this.clear=function(C=!0,X=!0,J=!0){let ie=0;if(C){let q=!1;if(F!==null){const we=F.texture.format;q=we===Nm||we===Dm||we===Lm}if(q){const we=F.texture.type,Ue=we===_r||we===Hs||we===_l||we===Vs||we===Pm||we===bm,Be=xe.getClearColor(),We=xe.getClearAlpha(),Oe=Be.r,tt=Be.g,Ye=Be.b;Ue?(y[0]=Oe,y[1]=tt,y[2]=Ye,y[3]=We,z.clearBufferuiv(z.COLOR,0,y)):(w[0]=Oe,w[1]=tt,w[2]=Ye,w[3]=We,z.clearBufferiv(z.COLOR,0,w))}else ie|=z.COLOR_BUFFER_BIT}X&&(ie|=z.DEPTH_BUFFER_BIT),J&&(ie|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z.clear(ie)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){n.removeEventListener("webglcontextlost",Ne,!1),n.removeEventListener("webglcontextrestored",de,!1),n.removeEventListener("webglcontextcreationerror",he,!1),qe.dispose(),Ae.dispose(),it.dispose(),At.dispose(),N.dispose(),me.dispose(),lt.dispose(),dt.dispose(),ye.dispose(),H.dispose(),H.removeEventListener("sessionstart",Sn),H.removeEventListener("sessionend",Nn),Un.stop()};function Ne(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),L=!0}function de(){console.log("THREE.WebGLRenderer: Context Restored."),L=!1;const C=at.autoReset,X=st.enabled,J=st.autoUpdate,ie=st.needsUpdate,q=st.type;Pt(),at.autoReset=C,st.enabled=X,st.autoUpdate=J,st.needsUpdate=ie,st.type=q}function he(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function Ee(C){const X=C.target;X.removeEventListener("dispose",Ee),et(X)}function et(C){_t(C),it.remove(C)}function _t(C){const X=it.get(C).programs;X!==void 0&&(X.forEach(function(J){ye.releaseProgram(J)}),C.isShaderMaterial&&ye.releaseShaderCache(C))}this.renderBufferDirect=function(C,X,J,ie,q,we){X===null&&(X=Le);const Ue=q.isMesh&&q.matrixWorld.determinant()<0,Be=bl(C,X,J,ie,q);Ve.setMaterial(ie,Ue);let We=J.index,Oe=1;if(ie.wireframe===!0){if(We=re.getWireframeAttribute(J),We===void 0)return;Oe=2}const tt=J.drawRange,Ye=J.attributes.position;let St=tt.start*Oe,Ct=(tt.start+tt.count)*Oe;we!==null&&(St=Math.max(St,we.start*Oe),Ct=Math.min(Ct,(we.start+we.count)*Oe)),We!==null?(St=Math.max(St,0),Ct=Math.min(Ct,We.count)):Ye!=null&&(St=Math.max(St,0),Ct=Math.min(Ct,Ye.count));const Ut=Ct-St;if(Ut<0||Ut===1/0)return;lt.setup(q,ie,Be,J,We);let on,vt=Je;if(We!==null&&(on=T.get(We),vt=je,vt.setIndex(on)),q.isMesh)ie.wireframe===!0?(Ve.setLineWidth(ie.wireframeLinewidth*Ke()),vt.setMode(z.LINES)):vt.setMode(z.TRIANGLES);else if(q.isLine){let ze=ie.linewidth;ze===void 0&&(ze=1),Ve.setLineWidth(ze*Ke()),q.isLineSegments?vt.setMode(z.LINES):q.isLineLoop?vt.setMode(z.LINE_LOOP):vt.setMode(z.LINE_STRIP)}else q.isPoints?vt.setMode(z.POINTS):q.isSprite&&vt.setMode(z.TRIANGLES);if(q.isBatchedMesh)q._multiDrawInstances!==null?vt.renderMultiDrawInstances(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount,q._multiDrawInstances):vt.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else if(q.isInstancedMesh)vt.renderInstances(St,Ut,q.count);else if(J.isInstancedBufferGeometry){const ze=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,tn=Math.min(J.instanceCount,ze);vt.renderInstances(St,Ut,tn)}else vt.render(St,Ut)};function Nt(C,X,J){C.transparent===!0&&C.side===Fi&&C.forceSinglePass===!1?(C.side=Ln,C.needsUpdate=!0,xi(C,X,J),C.side=gr,C.needsUpdate=!0,xi(C,X,J),C.side=Fi):xi(C,X,J)}this.compile=function(C,X,J=null){J===null&&(J=C),v=Ae.get(J),v.init(X),I.push(v),J.traverseVisible(function(q){q.isLight&&q.layers.test(X.layers)&&(v.pushLight(q),q.castShadow&&v.pushShadow(q))}),C!==J&&C.traverseVisible(function(q){q.isLight&&q.layers.test(X.layers)&&(v.pushLight(q),q.castShadow&&v.pushShadow(q))}),v.setupLights();const ie=new Set;return C.traverse(function(q){const we=q.material;if(we)if(Array.isArray(we))for(let Ue=0;Ue<we.length;Ue++){const Be=we[Ue];Nt(Be,J,q),ie.add(Be)}else Nt(we,J,q),ie.add(we)}),I.pop(),v=null,ie},this.compileAsync=function(C,X,J=null){const ie=this.compile(C,X,J);return new Promise(q=>{function we(){if(ie.forEach(function(Ue){it.get(Ue).currentProgram.isReady()&&ie.delete(Ue)}),ie.size===0){q(C);return}setTimeout(we,10)}nt.get("KHR_parallel_shader_compile")!==null?we():setTimeout(we,10)})};let Ht=null;function Et(C){Ht&&Ht(C)}function Sn(){Un.stop()}function Nn(){Un.start()}const Un=new qm;Un.setAnimationLoop(Et),typeof self<"u"&&Un.setContext(self),this.setAnimationLoop=function(C){Ht=C,H.setAnimationLoop(C),C===null?Un.stop():Un.start()},H.addEventListener("sessionstart",Sn),H.addEventListener("sessionend",Nn),this.render=function(C,X){if(X!==void 0&&X.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),X.parent===null&&X.matrixWorldAutoUpdate===!0&&X.updateMatrixWorld(),H.enabled===!0&&H.isPresenting===!0&&(H.cameraAutoUpdate===!0&&H.updateCamera(X),X=H.getCamera()),C.isScene===!0&&C.onBeforeRender(P,C,X,F),v=Ae.get(C,I.length),v.init(X),I.push(v),ge.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),Pe.setFromProjectionMatrix(ge),ue=this.localClippingEnabled,K=Re.init(this.clippingPlanes,ue),M=qe.get(C,_.length),M.init(),_.push(M),H.enabled===!0&&H.isPresenting===!0){const we=P.xr.getDepthSensingMesh();we!==null&&Sr(we,X,-1/0,P.sortObjects)}Sr(C,X,0,P.sortObjects),M.finish(),P.sortObjects===!0&&M.sort(B,fe),Fe=H.enabled===!1||H.isPresenting===!1||H.hasDepthSensing()===!1,Fe&&xe.addToRenderList(M,C),this.info.render.frame++,K===!0&&Re.beginShadows();const J=v.state.shadowsArray;st.render(J,C,X),K===!0&&Re.endShadows(),this.info.autoReset===!0&&this.info.reset();const ie=M.opaque,q=M.transmissive;if(v.setupLights(),X.isArrayCamera){const we=X.cameras;if(q.length>0)for(let Ue=0,Be=we.length;Ue<Be;Ue++){const We=we[Ue];Vo(ie,q,C,We)}Fe&&xe.render(C);for(let Ue=0,Be=we.length;Ue<Be;Ue++){const We=we[Ue];ki(M,C,We,We.viewport)}}else q.length>0&&Vo(ie,q,C,X),Fe&&xe.render(C),ki(M,C,X);F!==null&&($e.updateMultisampleRenderTarget(F),$e.updateRenderTargetMipmap(F)),C.isScene===!0&&C.onAfterRender(P,C,X),lt.resetDefaultState(),j=-1,R=null,I.pop(),I.length>0?(v=I[I.length-1],K===!0&&Re.setGlobalState(P.clippingPlanes,v.state.camera)):v=null,_.pop(),_.length>0?M=_[_.length-1]:M=null};function Sr(C,X,J,ie){if(C.visible===!1)return;if(C.layers.test(X.layers)){if(C.isGroup)J=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(X);else if(C.isLight)v.pushLight(C),C.castShadow&&v.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||Pe.intersectsSprite(C)){ie&&pe.setFromMatrixPosition(C.matrixWorld).applyMatrix4(ge);const Ue=me.update(C),Be=C.material;Be.visible&&M.push(C,Ue,Be,J,pe.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||Pe.intersectsObject(C))){const Ue=me.update(C),Be=C.material;if(ie&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),pe.copy(C.boundingSphere.center)):(Ue.boundingSphere===null&&Ue.computeBoundingSphere(),pe.copy(Ue.boundingSphere.center)),pe.applyMatrix4(C.matrixWorld).applyMatrix4(ge)),Array.isArray(Be)){const We=Ue.groups;for(let Oe=0,tt=We.length;Oe<tt;Oe++){const Ye=We[Oe],St=Be[Ye.materialIndex];St&&St.visible&&M.push(C,Ue,St,J,pe.z,Ye)}}else Be.visible&&M.push(C,Ue,Be,J,pe.z,null)}}const we=C.children;for(let Ue=0,Be=we.length;Ue<Be;Ue++)Sr(we[Ue],X,J,ie)}function ki(C,X,J,ie){const q=C.opaque,we=C.transmissive,Ue=C.transparent;v.setupLightsView(J),K===!0&&Re.setGlobalState(P.clippingPlanes,J),ie&&Ve.viewport(A.copy(ie)),q.length>0&&li(q,X,J),we.length>0&&li(we,X,J),Ue.length>0&&li(Ue,X,J),Ve.buffers.depth.setTest(!0),Ve.buffers.depth.setMask(!0),Ve.buffers.color.setMask(!0),Ve.setPolygonOffset(!1)}function Vo(C,X,J,ie){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;v.state.transmissionRenderTarget[ie.id]===void 0&&(v.state.transmissionRenderTarget[ie.id]=new qr(1,1,{generateMipmaps:!0,type:nt.has("EXT_color_buffer_half_float")||nt.has("EXT_color_buffer_float")?Al:_r,minFilter:jr,samples:4,stencilBuffer:u,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:wt.workingColorSpace}));const we=v.state.transmissionRenderTarget[ie.id],Ue=ie.viewport||A;we.setSize(Ue.z,Ue.w);const Be=P.getRenderTarget();P.setRenderTarget(we),P.getClearColor(W),se=P.getClearAlpha(),se<1&&P.setClearColor(16777215,.5),Fe?xe.render(J):P.clear();const We=P.toneMapping;P.toneMapping=mr;const Oe=ie.viewport;if(ie.viewport!==void 0&&(ie.viewport=void 0),v.setupLightsView(ie),K===!0&&Re.setGlobalState(P.clippingPlanes,ie),li(C,J,ie),$e.updateMultisampleRenderTarget(we),$e.updateRenderTargetMipmap(we),nt.has("WEBGL_multisampled_render_to_texture")===!1){let tt=!1;for(let Ye=0,St=X.length;Ye<St;Ye++){const Ct=X[Ye],Ut=Ct.object,on=Ct.geometry,vt=Ct.material,ze=Ct.group;if(vt.side===Fi&&Ut.layers.test(ie.layers)){const tn=vt.side;vt.side=Ln,vt.needsUpdate=!0,yr(Ut,J,ie,on,vt,ze),vt.side=tn,vt.needsUpdate=!0,tt=!0}}tt===!0&&($e.updateMultisampleRenderTarget(we),$e.updateRenderTargetMipmap(we))}P.setRenderTarget(Be),P.setClearColor(W,se),Oe!==void 0&&(ie.viewport=Oe),P.toneMapping=We}function li(C,X,J){const ie=X.isScene===!0?X.overrideMaterial:null;for(let q=0,we=C.length;q<we;q++){const Ue=C[q],Be=Ue.object,We=Ue.geometry,Oe=ie===null?Ue.material:ie,tt=Ue.group;Be.layers.test(J.layers)&&yr(Be,X,J,We,Oe,tt)}}function yr(C,X,J,ie,q,we){C.onBeforeRender(P,X,J,ie,q,we),C.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),q.onBeforeRender(P,X,J,ie,C,we),q.transparent===!0&&q.side===Fi&&q.forceSinglePass===!1?(q.side=Ln,q.needsUpdate=!0,P.renderBufferDirect(J,X,ie,q,C,we),q.side=gr,q.needsUpdate=!0,P.renderBufferDirect(J,X,ie,q,C,we),q.side=Fi):P.renderBufferDirect(J,X,ie,q,C,we),C.onAfterRender(P,X,J,ie,q,we)}function xi(C,X,J){X.isScene!==!0&&(X=Le);const ie=it.get(C),q=v.state.lights,we=v.state.shadowsArray,Ue=q.state.version,Be=ye.getParameters(C,q.state,we,X,J),We=ye.getProgramCacheKey(Be);let Oe=ie.programs;ie.environment=C.isMeshStandardMaterial?X.environment:null,ie.fog=X.fog,ie.envMap=(C.isMeshStandardMaterial?N:At).get(C.envMap||ie.environment),ie.envMapRotation=ie.environment!==null&&C.envMap===null?X.environmentRotation:C.envMapRotation,Oe===void 0&&(C.addEventListener("dispose",Ee),Oe=new Map,ie.programs=Oe);let tt=Oe.get(We);if(tt!==void 0){if(ie.currentProgram===tt&&ie.lightsStateVersion===Ue)return Go(C,Be),tt}else Be.uniforms=ye.getUniforms(C),C.onBuild(J,Be,P),C.onBeforeCompile(Be,P),tt=ye.acquireProgram(Be,We),Oe.set(We,tt),ie.uniforms=Be.uniforms;const Ye=ie.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Ye.clippingPlanes=Re.uniform),Go(C,Be),ie.needsLights=Si(C),ie.lightsStateVersion=Ue,ie.needsLights&&(Ye.ambientLightColor.value=q.state.ambient,Ye.lightProbe.value=q.state.probe,Ye.directionalLights.value=q.state.directional,Ye.directionalLightShadows.value=q.state.directionalShadow,Ye.spotLights.value=q.state.spot,Ye.spotLightShadows.value=q.state.spotShadow,Ye.rectAreaLights.value=q.state.rectArea,Ye.ltc_1.value=q.state.rectAreaLTC1,Ye.ltc_2.value=q.state.rectAreaLTC2,Ye.pointLights.value=q.state.point,Ye.pointLightShadows.value=q.state.pointShadow,Ye.hemisphereLights.value=q.state.hemi,Ye.directionalShadowMap.value=q.state.directionalShadowMap,Ye.directionalShadowMatrix.value=q.state.directionalShadowMatrix,Ye.spotShadowMap.value=q.state.spotShadowMap,Ye.spotLightMatrix.value=q.state.spotLightMatrix,Ye.spotLightMap.value=q.state.spotLightMap,Ye.pointShadowMap.value=q.state.pointShadowMap,Ye.pointShadowMatrix.value=q.state.pointShadowMatrix),ie.currentProgram=tt,ie.uniformsList=null,tt}function Yr(C){if(C.uniformsList===null){const X=C.currentProgram.getUniforms();C.uniformsList=ml.seqWithValue(X.seq,C.uniforms)}return C.uniformsList}function Go(C,X){const J=it.get(C);J.outputColorSpace=X.outputColorSpace,J.batching=X.batching,J.batchingColor=X.batchingColor,J.instancing=X.instancing,J.instancingColor=X.instancingColor,J.instancingMorph=X.instancingMorph,J.skinning=X.skinning,J.morphTargets=X.morphTargets,J.morphNormals=X.morphNormals,J.morphColors=X.morphColors,J.morphTargetsCount=X.morphTargetsCount,J.numClippingPlanes=X.numClippingPlanes,J.numIntersection=X.numClipIntersection,J.vertexAlphas=X.vertexAlphas,J.vertexTangents=X.vertexTangents,J.toneMapping=X.toneMapping}function bl(C,X,J,ie,q){X.isScene!==!0&&(X=Le),$e.resetTextureUnits();const we=X.fog,Ue=ie.isMeshStandardMaterial?X.environment:null,Be=F===null?P.outputColorSpace:F.isXRRenderTarget===!0?F.texture.colorSpace:xr,We=(ie.isMeshStandardMaterial?N:At).get(ie.envMap||Ue),Oe=ie.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,tt=!!J.attributes.tangent&&(!!ie.normalMap||ie.anisotropy>0),Ye=!!J.morphAttributes.position,St=!!J.morphAttributes.normal,Ct=!!J.morphAttributes.color;let Ut=mr;ie.toneMapped&&(F===null||F.isXRRenderTarget===!0)&&(Ut=P.toneMapping);const on=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,vt=on!==void 0?on.length:0,ze=it.get(ie),tn=v.state.lights;if(K===!0&&(ue===!0||C!==R)){const Mn=C===R&&ie.id===j;Re.setState(ie,C,Mn)}let ut=!1;ie.version===ze.__version?(ze.needsLights&&ze.lightsStateVersion!==tn.state.version||ze.outputColorSpace!==Be||q.isBatchedMesh&&ze.batching===!1||!q.isBatchedMesh&&ze.batching===!0||q.isBatchedMesh&&ze.batchingColor===!0&&q.colorTexture===null||q.isBatchedMesh&&ze.batchingColor===!1&&q.colorTexture!==null||q.isInstancedMesh&&ze.instancing===!1||!q.isInstancedMesh&&ze.instancing===!0||q.isSkinnedMesh&&ze.skinning===!1||!q.isSkinnedMesh&&ze.skinning===!0||q.isInstancedMesh&&ze.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&ze.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&ze.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&ze.instancingMorph===!1&&q.morphTexture!==null||ze.envMap!==We||ie.fog===!0&&ze.fog!==we||ze.numClippingPlanes!==void 0&&(ze.numClippingPlanes!==Re.numPlanes||ze.numIntersection!==Re.numIntersection)||ze.vertexAlphas!==Oe||ze.vertexTangents!==tt||ze.morphTargets!==Ye||ze.morphNormals!==St||ze.morphColors!==Ct||ze.toneMapping!==Ut||ze.morphTargetsCount!==vt)&&(ut=!0):(ut=!0,ze.__version=ie.version);let $n=ze.currentProgram;ut===!0&&($n=xi(ie,X,q));let Kr=!1,yi=!1,Bi=!1;const Ft=$n.getUniforms(),yn=ze.uniforms;if(Ve.useProgram($n.program)&&(Kr=!0,yi=!0,Bi=!0),ie.id!==j&&(j=ie.id,yi=!0),Kr||R!==C){Ft.setValue(z,"projectionMatrix",C.projectionMatrix),Ft.setValue(z,"viewMatrix",C.matrixWorldInverse);const Mn=Ft.map.cameraPosition;Mn!==void 0&&Mn.setValue(z,pe.setFromMatrixPosition(C.matrixWorld)),mt.logarithmicDepthBuffer&&Ft.setValue(z,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(ie.isMeshPhongMaterial||ie.isMeshToonMaterial||ie.isMeshLambertMaterial||ie.isMeshBasicMaterial||ie.isMeshStandardMaterial||ie.isShaderMaterial)&&Ft.setValue(z,"isOrthographic",C.isOrthographicCamera===!0),R!==C&&(R=C,yi=!0,Bi=!0)}if(q.isSkinnedMesh){Ft.setOptional(z,q,"bindMatrix"),Ft.setOptional(z,q,"bindMatrixInverse");const Mn=q.skeleton;Mn&&(Mn.boneTexture===null&&Mn.computeBoneTexture(),Ft.setValue(z,"boneTexture",Mn.boneTexture,$e))}q.isBatchedMesh&&(Ft.setOptional(z,q,"batchingTexture"),Ft.setValue(z,"batchingTexture",q._matricesTexture,$e),Ft.setOptional(z,q,"batchingColorTexture"),q._colorsTexture!==null&&Ft.setValue(z,"batchingColorTexture",q._colorsTexture,$e));const zi=J.morphAttributes;if((zi.position!==void 0||zi.normal!==void 0||zi.color!==void 0)&&Ce.update(q,J,$n),(yi||ze.receiveShadow!==q.receiveShadow)&&(ze.receiveShadow=q.receiveShadow,Ft.setValue(z,"receiveShadow",q.receiveShadow)),ie.isMeshGouraudMaterial&&ie.envMap!==null&&(yn.envMap.value=We,yn.flipEnvMap.value=We.isCubeTexture&&We.isRenderTargetTexture===!1?-1:1),ie.isMeshStandardMaterial&&ie.envMap===null&&X.environment!==null&&(yn.envMapIntensity.value=X.environmentIntensity),yi&&(Ft.setValue(z,"toneMappingExposure",P.toneMappingExposure),ze.needsLights&&Ll(yn,Bi),we&&ie.fog===!0&&ve.refreshFogUniforms(yn,we),ve.refreshMaterialUniforms(yn,ie,oe,Z,v.state.transmissionRenderTarget[C.id]),ml.upload(z,Yr(ze),yn,$e)),ie.isShaderMaterial&&ie.uniformsNeedUpdate===!0&&(ml.upload(z,Yr(ze),yn,$e),ie.uniformsNeedUpdate=!1),ie.isSpriteMaterial&&Ft.setValue(z,"center",q.center),Ft.setValue(z,"modelViewMatrix",q.modelViewMatrix),Ft.setValue(z,"normalMatrix",q.normalMatrix),Ft.setValue(z,"modelMatrix",q.matrixWorld),ie.isShaderMaterial||ie.isRawShaderMaterial){const Mn=ie.uniformsGroups;for(let Ys=0,Ks=Mn.length;Ys<Ks;Ys++){const $s=Mn[Ys];dt.update($s,$n),dt.bind($s,$n)}}return $n}function Ll(C,X){C.ambientLightColor.needsUpdate=X,C.lightProbe.needsUpdate=X,C.directionalLights.needsUpdate=X,C.directionalLightShadows.needsUpdate=X,C.pointLights.needsUpdate=X,C.pointLightShadows.needsUpdate=X,C.spotLights.needsUpdate=X,C.spotLightShadows.needsUpdate=X,C.rectAreaLights.needsUpdate=X,C.hemisphereLights.needsUpdate=X}function Si(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return Q},this.getActiveMipmapLevel=function(){return O},this.getRenderTarget=function(){return F},this.setRenderTargetTextures=function(C,X,J){it.get(C.texture).__webglTexture=X,it.get(C.depthTexture).__webglTexture=J;const ie=it.get(C);ie.__hasExternalTextures=!0,ie.__autoAllocateDepthBuffer=J===void 0,ie.__autoAllocateDepthBuffer||nt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),ie.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(C,X){const J=it.get(C);J.__webglFramebuffer=X,J.__useDefaultFramebuffer=X===void 0},this.setRenderTarget=function(C,X=0,J=0){F=C,Q=X,O=J;let ie=!0,q=null,we=!1,Ue=!1;if(C){const We=it.get(C);We.__useDefaultFramebuffer!==void 0?(Ve.bindFramebuffer(z.FRAMEBUFFER,null),ie=!1):We.__webglFramebuffer===void 0?$e.setupRenderTarget(C):We.__hasExternalTextures&&$e.rebindTextures(C,it.get(C.texture).__webglTexture,it.get(C.depthTexture).__webglTexture);const Oe=C.texture;(Oe.isData3DTexture||Oe.isDataArrayTexture||Oe.isCompressedArrayTexture)&&(Ue=!0);const tt=it.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(tt[X])?q=tt[X][J]:q=tt[X],we=!0):C.samples>0&&$e.useMultisampledRTT(C)===!1?q=it.get(C).__webglMultisampledFramebuffer:Array.isArray(tt)?q=tt[J]:q=tt,A.copy(C.viewport),b.copy(C.scissor),V=C.scissorTest}else A.copy(ae).multiplyScalar(oe).floor(),b.copy(U).multiplyScalar(oe).floor(),V=te;if(Ve.bindFramebuffer(z.FRAMEBUFFER,q)&&ie&&Ve.drawBuffers(C,q),Ve.viewport(A),Ve.scissor(b),Ve.setScissorTest(V),we){const We=it.get(C.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+X,We.__webglTexture,J)}else if(Ue){const We=it.get(C.texture),Oe=X||0;z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,We.__webglTexture,J||0,Oe)}j=-1},this.readRenderTargetPixels=function(C,X,J,ie,q,we,Ue){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Be=it.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Ue!==void 0&&(Be=Be[Ue]),Be){Ve.bindFramebuffer(z.FRAMEBUFFER,Be);try{const We=C.texture,Oe=We.format,tt=We.type;if(!mt.textureFormatReadable(Oe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!mt.textureTypeReadable(tt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}X>=0&&X<=C.width-ie&&J>=0&&J<=C.height-q&&z.readPixels(X,J,ie,q,De.convert(Oe),De.convert(tt),we)}finally{const We=F!==null?it.get(F).__webglFramebuffer:null;Ve.bindFramebuffer(z.FRAMEBUFFER,We)}}},this.readRenderTargetPixelsAsync=async function(C,X,J,ie,q,we,Ue){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Be=it.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Ue!==void 0&&(Be=Be[Ue]),Be){Ve.bindFramebuffer(z.FRAMEBUFFER,Be);try{const We=C.texture,Oe=We.format,tt=We.type;if(!mt.textureFormatReadable(Oe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!mt.textureTypeReadable(tt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(X>=0&&X<=C.width-ie&&J>=0&&J<=C.height-q){const Ye=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,Ye),z.bufferData(z.PIXEL_PACK_BUFFER,we.byteLength,z.STREAM_READ),z.readPixels(X,J,ie,q,De.convert(Oe),De.convert(tt),0),z.flush();const St=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);await Jv(z,St,4);try{z.bindBuffer(z.PIXEL_PACK_BUFFER,Ye),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,we)}finally{z.deleteBuffer(Ye),z.deleteSync(St)}return we}}finally{const We=F!==null?it.get(F).__webglFramebuffer:null;Ve.bindFramebuffer(z.FRAMEBUFFER,We)}}},this.copyFramebufferToTexture=function(C,X=null,J=0){C.isTexture!==!0&&(console.warn("WebGLRenderer: copyFramebufferToTexture function signature has changed."),X=arguments[0]||null,C=arguments[1]);const ie=Math.pow(2,-J),q=Math.floor(C.image.width*ie),we=Math.floor(C.image.height*ie),Ue=X!==null?X.x:0,Be=X!==null?X.y:0;$e.setTexture2D(C,0),z.copyTexSubImage2D(z.TEXTURE_2D,J,0,0,Ue,Be,q,we),Ve.unbindTexture()},this.copyTextureToTexture=function(C,X,J=null,ie=null,q=0){C.isTexture!==!0&&(console.warn("WebGLRenderer: copyTextureToTexture function signature has changed."),ie=arguments[0]||null,C=arguments[1],X=arguments[2],q=arguments[3]||0,J=null);let we,Ue,Be,We,Oe,tt;J!==null?(we=J.max.x-J.min.x,Ue=J.max.y-J.min.y,Be=J.min.x,We=J.min.y):(we=C.image.width,Ue=C.image.height,Be=0,We=0),ie!==null?(Oe=ie.x,tt=ie.y):(Oe=0,tt=0);const Ye=De.convert(X.format),St=De.convert(X.type);$e.setTexture2D(X,0),z.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,X.flipY),z.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),z.pixelStorei(z.UNPACK_ALIGNMENT,X.unpackAlignment);const Ct=z.getParameter(z.UNPACK_ROW_LENGTH),Ut=z.getParameter(z.UNPACK_IMAGE_HEIGHT),on=z.getParameter(z.UNPACK_SKIP_PIXELS),vt=z.getParameter(z.UNPACK_SKIP_ROWS),ze=z.getParameter(z.UNPACK_SKIP_IMAGES),tn=C.isCompressedTexture?C.mipmaps[q]:C.image;z.pixelStorei(z.UNPACK_ROW_LENGTH,tn.width),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,tn.height),z.pixelStorei(z.UNPACK_SKIP_PIXELS,Be),z.pixelStorei(z.UNPACK_SKIP_ROWS,We),C.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,q,Oe,tt,we,Ue,Ye,St,tn.data):C.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,q,Oe,tt,tn.width,tn.height,Ye,tn.data):z.texSubImage2D(z.TEXTURE_2D,q,Oe,tt,Ye,St,tn),z.pixelStorei(z.UNPACK_ROW_LENGTH,Ct),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Ut),z.pixelStorei(z.UNPACK_SKIP_PIXELS,on),z.pixelStorei(z.UNPACK_SKIP_ROWS,vt),z.pixelStorei(z.UNPACK_SKIP_IMAGES,ze),q===0&&X.generateMipmaps&&z.generateMipmap(z.TEXTURE_2D),Ve.unbindTexture()},this.copyTextureToTexture3D=function(C,X,J=null,ie=null,q=0){C.isTexture!==!0&&(console.warn("WebGLRenderer: copyTextureToTexture3D function signature has changed."),J=arguments[0]||null,ie=arguments[1]||null,C=arguments[2],X=arguments[3],q=arguments[4]||0);let we,Ue,Be,We,Oe,tt,Ye,St,Ct;const Ut=C.isCompressedTexture?C.mipmaps[q]:C.image;J!==null?(we=J.max.x-J.min.x,Ue=J.max.y-J.min.y,Be=J.max.z-J.min.z,We=J.min.x,Oe=J.min.y,tt=J.min.z):(we=Ut.width,Ue=Ut.height,Be=Ut.depth,We=0,Oe=0,tt=0),ie!==null?(Ye=ie.x,St=ie.y,Ct=ie.z):(Ye=0,St=0,Ct=0);const on=De.convert(X.format),vt=De.convert(X.type);let ze;if(X.isData3DTexture)$e.setTexture3D(X,0),ze=z.TEXTURE_3D;else if(X.isDataArrayTexture||X.isCompressedArrayTexture)$e.setTexture2DArray(X,0),ze=z.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}z.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,X.flipY),z.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),z.pixelStorei(z.UNPACK_ALIGNMENT,X.unpackAlignment);const tn=z.getParameter(z.UNPACK_ROW_LENGTH),ut=z.getParameter(z.UNPACK_IMAGE_HEIGHT),$n=z.getParameter(z.UNPACK_SKIP_PIXELS),Kr=z.getParameter(z.UNPACK_SKIP_ROWS),yi=z.getParameter(z.UNPACK_SKIP_IMAGES);z.pixelStorei(z.UNPACK_ROW_LENGTH,Ut.width),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Ut.height),z.pixelStorei(z.UNPACK_SKIP_PIXELS,We),z.pixelStorei(z.UNPACK_SKIP_ROWS,Oe),z.pixelStorei(z.UNPACK_SKIP_IMAGES,tt),C.isDataTexture||C.isData3DTexture?z.texSubImage3D(ze,q,Ye,St,Ct,we,Ue,Be,on,vt,Ut.data):X.isCompressedArrayTexture?z.compressedTexSubImage3D(ze,q,Ye,St,Ct,we,Ue,Be,on,Ut.data):z.texSubImage3D(ze,q,Ye,St,Ct,we,Ue,Be,on,vt,Ut),z.pixelStorei(z.UNPACK_ROW_LENGTH,tn),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,ut),z.pixelStorei(z.UNPACK_SKIP_PIXELS,$n),z.pixelStorei(z.UNPACK_SKIP_ROWS,Kr),z.pixelStorei(z.UNPACK_SKIP_IMAGES,yi),q===0&&X.generateMipmaps&&z.generateMipmap(ze),Ve.unbindTexture()},this.initRenderTarget=function(C){it.get(C).__webglFramebuffer===void 0&&$e.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?$e.setTextureCube(C,0):C.isData3DTexture?$e.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?$e.setTexture2DArray(C,0):$e.setTexture2D(C,0),Ve.unbindTexture()},this.resetState=function(){Q=0,O=0,F=null,Ve.reset(),lt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Oi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const n=this.getContext();n.drawingBufferColorSpace=e===uf?"display-p3":"srgb",n.unpackColorSpace=wt.workingColorSpace===Cl?"display-p3":"srgb"}}class pf{constructor(e,n=1,r=1e3){this.isFog=!0,this.name="",this.color=new pt(e),this.near=n,this.far=r}clone(){return new pf(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class aE extends sn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new vi,this.environmentIntensity=1,this.environmentRotation=new vi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,n){return super.copy(e,n),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const n=super.toJSON(e);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(n.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(n.object.backgroundIntensity=this.backgroundIntensity),n.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(n.object.environmentIntensity=this.environmentIntensity),n.object.environmentRotation=this.environmentRotation.toArray(),n}}class mf extends js{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new pt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const El=new ee,Tl=new ee,hm=new Bt,Fo=new cf,hl=new Rl,Yc=new ee,pm=new ee;class lE extends sn{constructor(e=new ai,n=new mf){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=n,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const n=e.attributes.position,r=[0];for(let a=1,u=n.count;a<u;a++)El.fromBufferAttribute(n,a-1),Tl.fromBufferAttribute(n,a),r[a]=r[a-1],r[a]+=El.distanceTo(Tl);e.setAttribute("lineDistance",new gn(r,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,n){const r=this.geometry,a=this.matrixWorld,u=e.params.Line.threshold,f=r.drawRange;if(r.boundingSphere===null&&r.computeBoundingSphere(),hl.copy(r.boundingSphere),hl.applyMatrix4(a),hl.radius+=u,e.ray.intersectsSphere(hl)===!1)return;hm.copy(a).invert(),Fo.copy(e.ray).applyMatrix4(hm);const d=u/((this.scale.x+this.scale.y+this.scale.z)/3),p=d*d,m=this.isLineSegments?2:1,g=r.index,x=r.attributes.position;if(g!==null){const y=Math.max(0,f.start),w=Math.min(g.count,f.start+f.count);for(let M=y,v=w-1;M<v;M+=m){const _=g.getX(M),I=g.getX(M+1),P=pl(this,e,Fo,p,_,I);P&&n.push(P)}if(this.isLineLoop){const M=g.getX(w-1),v=g.getX(y),_=pl(this,e,Fo,p,M,v);_&&n.push(_)}}else{const y=Math.max(0,f.start),w=Math.min(x.count,f.start+f.count);for(let M=y,v=w-1;M<v;M+=m){const _=pl(this,e,Fo,p,M,M+1);_&&n.push(_)}if(this.isLineLoop){const M=pl(this,e,Fo,p,w-1,y);M&&n.push(M)}}}updateMorphTargets(){const n=this.geometry.morphAttributes,r=Object.keys(n);if(r.length>0){const a=n[r[0]];if(a!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let u=0,f=a.length;u<f;u++){const d=a[u].name||String(u);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=u}}}}}function pl(o,e,n,r,a,u){const f=o.geometry.attributes.position;if(El.fromBufferAttribute(f,a),Tl.fromBufferAttribute(f,u),n.distanceSqToSegment(El,Tl,Yc,pm)>r)return;Yc.applyMatrix4(o.matrixWorld);const p=e.ray.origin.distanceTo(Yc);if(!(p<e.near||p>e.far))return{distance:p,point:pm.clone().applyMatrix4(o.matrixWorld),index:a,face:null,faceIndex:null,object:o}}const mm=new ee,gm=new ee;class tg extends lE{constructor(e,n){super(e,n),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const n=e.attributes.position,r=[];for(let a=0,u=n.count;a<u;a+=2)mm.fromBufferAttribute(n,a),gm.fromBufferAttribute(n,a+1),r[a]=a===0?0:r[a-1],r[a+1]=r[a]+mm.distanceTo(gm);e.setAttribute("lineDistance",new gn(r,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Wr extends ai{constructor(e=1,n=1,r=1,a=32,u=1,f=!1,d=0,p=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:n,height:r,radialSegments:a,heightSegments:u,openEnded:f,thetaStart:d,thetaLength:p};const m=this;a=Math.floor(a),u=Math.floor(u);const g=[],S=[],x=[],y=[];let w=0;const M=[],v=r/2;let _=0;I(),f===!1&&(e>0&&P(!0),n>0&&P(!1)),this.setIndex(g),this.setAttribute("position",new gn(S,3)),this.setAttribute("normal",new gn(x,3)),this.setAttribute("uv",new gn(y,2));function I(){const L=new ee,Q=new ee;let O=0;const F=(n-e)/r;for(let j=0;j<=u;j++){const R=[],A=j/u,b=A*(n-e)+e;for(let V=0;V<=a;V++){const W=V/a,se=W*p+d,le=Math.sin(se),Z=Math.cos(se);Q.x=b*le,Q.y=-A*r+v,Q.z=b*Z,S.push(Q.x,Q.y,Q.z),L.set(le,F,Z).normalize(),x.push(L.x,L.y,L.z),y.push(W,1-A),R.push(w++)}M.push(R)}for(let j=0;j<a;j++)for(let R=0;R<u;R++){const A=M[R][j],b=M[R+1][j],V=M[R+1][j+1],W=M[R][j+1];g.push(A,b,W),g.push(b,V,W),O+=6}m.addGroup(_,O,0),_+=O}function P(L){const Q=w,O=new gt,F=new ee;let j=0;const R=L===!0?e:n,A=L===!0?1:-1;for(let V=1;V<=a;V++)S.push(0,v*A,0),x.push(0,A,0),y.push(.5,.5),w++;const b=w;for(let V=0;V<=a;V++){const se=V/a*p+d,le=Math.cos(se),Z=Math.sin(se);F.x=R*Z,F.y=v*A,F.z=R*le,S.push(F.x,F.y,F.z),x.push(0,A,0),O.x=le*.5+.5,O.y=Z*.5*A+.5,y.push(O.x,O.y),w++}for(let V=0;V<a;V++){const W=Q+V,se=b+V;L===!0?g.push(se,se+1,W):g.push(se+1,se,W),j+=3}m.addGroup(_,j,L===!0?1:2),_+=j}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Wr(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class hn extends js{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new pt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new pt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Um,this.normalScale=new gt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class ng extends sn{constructor(e,n=1){super(),this.isLight=!0,this.type="Light",this.color=new pt(e),this.intensity=n}dispose(){}copy(e,n){return super.copy(e,n),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const n=super.toJSON(e);return n.object.color=this.color.getHex(),n.object.intensity=this.intensity,this.groundColor!==void 0&&(n.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(n.object.distance=this.distance),this.angle!==void 0&&(n.object.angle=this.angle),this.decay!==void 0&&(n.object.decay=this.decay),this.penumbra!==void 0&&(n.object.penumbra=this.penumbra),this.shadow!==void 0&&(n.object.shadow=this.shadow.toJSON()),n}}const Kc=new Bt,_m=new ee,vm=new ee;class uE{constructor(e){this.camera=e,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new gt(512,512),this.map=null,this.mapPass=null,this.matrix=new Bt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new df,this._frameExtents=new gt(1,1),this._viewportCount=1,this._viewports=[new en(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const n=this.camera,r=this.matrix;_m.setFromMatrixPosition(e.matrixWorld),n.position.copy(_m),vm.setFromMatrixPosition(e.target.matrixWorld),n.lookAt(vm),n.updateMatrixWorld(),Kc.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Kc),r.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),r.multiply(Kc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class cE extends uE{constructor(){super(new Ym(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class xm extends ng{constructor(e,n){super(e,n),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(sn.DEFAULT_UP),this.updateMatrix(),this.target=new sn,this.shadow=new cE}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class fE extends ng{constructor(e,n){super(e,n),this.isAmbientLight=!0,this.type="AmbientLight"}}const Sm=new Bt;class dE{constructor(e,n,r=0,a=1/0){this.ray=new cf(e,n),this.near=r,this.far=a,this.camera=null,this.layers=new ff,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,n){this.ray.set(e,n)}setFromCamera(e,n){n.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(n.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(n).sub(this.ray.origin).normalize(),this.camera=n):n.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(n.near+n.far)/(n.near-n.far)).unproject(n),this.ray.direction.set(0,0,-1).transformDirection(n.matrixWorld),this.camera=n):console.error("THREE.Raycaster: Unsupported camera type: "+n.type)}setFromXRController(e){return Sm.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Sm),this}intersectObject(e,n=!0,r=[]){return of(e,this,r,n),r.sort(ym),r}intersectObjects(e,n=!0,r=[]){for(let a=0,u=e.length;a<u;a++)of(e[a],this,r,n);return r.sort(ym),r}}function ym(o,e){return o.distance-e.distance}function of(o,e,n,r){let a=!0;if(o.layers.test(e.layers)&&o.raycast(e,n)===!1&&(a=!1),a===!0&&r===!0){const u=o.children;for(let f=0,d=u.length;f<d;f++)of(u[f],e,n,!0)}}class hE extends tg{constructor(e=10,n=10,r=4473924,a=8947848){r=new pt(r),a=new pt(a);const u=n/2,f=e/n,d=e/2,p=[],m=[];for(let x=0,y=0,w=-d;x<=n;x++,w+=f){p.push(-d,0,w,d,0,w),p.push(w,0,-d,w,0,d);const M=x===u?r:a;M.toArray(m,y),y+=3,M.toArray(m,y),y+=3,M.toArray(m,y),y+=3,M.toArray(m,y),y+=3}const g=new ai;g.setAttribute("position",new gn(p,3)),g.setAttribute("color",new gn(m,3));const S=new mf({vertexColors:!0,toneMapped:!1});super(g,S),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}}class pE extends tg{constructor(e=1){const n=[0,0,0,e,0,0,0,0,0,0,e,0,0,0,0,0,0,e],r=[1,0,0,1,.6,0,0,1,0,.6,1,0,0,0,1,0,.6,1],a=new ai;a.setAttribute("position",new gn(n,3)),a.setAttribute("color",new gn(r,3));const u=new mf({vertexColors:!0,toneMapped:!1});super(a,u),this.type="AxesHelper"}setColors(e,n,r){const a=new pt,u=this.geometry.attributes.color.array;return a.set(e),a.toArray(u,0),a.toArray(u,3),a.set(n),a.toArray(u,6),a.toArray(u,9),a.set(r),a.toArray(u,12),a.toArray(u,15),this.geometry.attributes.color.needsUpdate=!0,this}dispose(){this.geometry.dispose(),this.material.dispose()}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:lf}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=lf);const Mm={esp32:{id:"esp32",name:"Bo mạch ESP32 DevKit V1",codeName:"ESP32-WROOM-32D / DevKit V1 30-pin",category:"electronics",role:"Bộ não xử lý trung tâm, chạy FreeRTOS real-time đọc IMU 100Hz–200Hz, giải thuật Kalman/bù và vòng lặp PID kép.",specs:{CPU:"Dual-core Tensilica Xtensa LX6 240 MHz","Bộ nhớ":"520 KB SRAM, 4 MB Flash","Giao tiếp":"I2C (MPU6050), PWM (LEDC), Hardware Timer","Điện áp logic":"3.3V (chịu áp tối đa 3.6V trên GPIO)"},location:"Tầng trên cùng (Top Plate) — tránh rung lắc cơ khí và nhiễu từ trường của motor",relatedSectionId:"sec-8",description:"Chạy hệ điều hành FreeRTOS với Task cân bằng ưu tiên cao (Priority 5, 200Hz). Điều khiển trực tiếp 2 kênh PWM tần số 20kHz không phát tiếng rít."},mpu6050:{id:"mpu6050",name:"Cảm biến góc nghiêng & gia tốc MPU6050",codeName:"InvenSense MPU-6050 (6-DOF IMU)",category:"sensor",role:"Thu thập gia tốc góc (Gyroscope) và gia tốc trọng trường (Accelerometer) để ước lượng góc nghiêng xe so với phương thẳng đứng.",specs:{"Thang đo Gyro":"±250, ±500, ±1000, ±2000 °/s","Thang đo Accel":"±2g, ±4g, ±8g, ±16g","Giao thức":"I2C Fast Mode 400 kHz (SDA: GPIO21, SCL: GPIO22)","Địa chỉ I2C":"0x68 (chân AD0 nối GND)"},location:"Tầng giữa, đặt chính xác tại tâm quay và trục trọng tâm (COG) để giảm nhiễu quán tính",relatedSectionId:"sec-3",description:"Gia tốc kế đo hướng vector trọng trường nhưng nhạy với rung động motor; Con quay hồi chuyển đo tốc độ góc tức thời nhưng bị trôi (drift). Hai tín hiệu được kết hợp qua bộ lọc bù hoặc Kalman Filter."},tb6612:{id:"tb6612",name:"Mạch điều khiển động cơ TB6612FNG",codeName:"Toshiba Dual H-Bridge Driver TB6612FNG",category:"actuator",role:"Khuếch đại tín hiệu điều khiển từ ESP32 để đảo chiều và điều tiết tốc độ 2 động cơ DC bằng băm xung PWM.",specs:{"Dòng tải liên tục":"1.2A mỗi kênh (đỉnh 3.2A)","Hiệu suất":"MOSFET nội trở thấp (vượt trội L298N cũ kỹ gây sụt áp 2V)","Điện áp VM":"2.5V – 13.5V (nối trực tiếp pin 7.4V)","Điện áp VCC":"2.7V – 5.5V (nối 3.3V từ ESP32)"},location:"Tầng giữa, nằm ngay phía trên cụm motor để dây công suất ngắn nhất có thể",relatedSectionId:"sec-5",description:"Module điều khiển động cơ cầu H hiện đại hiệu suất cao, không cần tản nhiệt to. Chân STBY kéo lên mức cao để kích hoạt driver."},motors:{id:"motors",name:"Động cơ DC có hộp số & Hall Encoder",codeName:"JGA25-370 DC Geared Motor 12V/6V (Tỉ số truyền 1:30)",category:"actuator",role:"Tạo lực mô-men đẩy bánh xe tiến/lùi để giữ xe thăng bằng và phản hồi vị trí/vận tốc quay.",specs:{"Tốc độ không tải":"330 vòng/phút tại 7.4V","Mô-men xoắn":"Khoảng 1.5 kg.cm",Encoder:"Hall 2 kênh A & B lệch pha 90°, 330 xung/vòng","Dòng hãm cực đại":"Khoảng 1.8A"},location:"Tầng đáy (Bottom Plate) — gắn chặt bằng gá nhôm chữ L",relatedSectionId:"sec-5",description:"Hai động cơ được bắt đối xứng ở trục cơ sở. Tỉ số truyền 1:30 tạo phản ứng gia tốc nhanh nhưng vẫn đủ mô-men kéo khi xe ngả góc lớn."},wheels:{id:"wheels",name:"Bánh xe cao su chống trượt D65mm",codeName:"65mm Rubber Wheel with Brass Hex Coupler",category:"chassis",role:"Tiếp xúc mặt sàn, truyền lực kéo từ động cơ thành chuyển động tịnh tiến tức thời của thân xe.",specs:{"Đường kính":"65 mm","Bề rộng lốp":"26 mm","Chất liệu":"Lốp cao su đúc rãnh gai mềm bám dính cao","Khớp nối":"Khớp nối lục giác 4mm bắt vít siết trục mạ đồng"},location:"Hai bên trục đối xứng tầng đáy",relatedSectionId:"sec-6",description:"Độ bám mặt sàn quyết định sự thành bại của robot cân bằng. Bánh cao su mềm triệt tiêu trượt vi sai khi xe đổi chiều quay liên tục ở tần số cao."},battery:{id:"battery",name:"Bộ pin nguồn Li-ion 2S 7.4V (2 x 18650)",codeName:"Sony VTC6 / Samsung 25R 2S 7.4V Pack (2600mAh)",category:"power",role:"Cung cấp năng lượng xả dòng cao (high-drain) cho động cơ và cấp nguồn cho ESP32 qua mạch buck.",specs:{"Điện áp danh định":"7.4V (đầy 8.4V, xả cạn 6.0V)","Dung lượng":"2600 mAh – 3000 mAh","Khả năng xả":"Dòng xả tức thời 20A–30A","Mạch bảo vệ":"BMS 2S 10A tích hợp chống đoản mạch"},location:"Tầng đáy hoặc giữa, kẹp sát trục bánh xe để hạ thấp trọng tâm",relatedSectionId:"sec-7",description:"Motor DC đảo chiều liên tục tạo xung dòng ngược rất lớn. Pin xả cao giúp điện áp hệ thống ổn định, tránh reset đột ngột do tụt áp."},chassis:{id:"chassis",name:"Khung nhôm định hình 3 tầng CNC",codeName:"Aviation Grade Aluminum Alloy 6061 Plates",category:"chassis",role:"Kết cấu xương sống nâng đỡ toàn bộ linh kiện, phân bố khối lượng để tạo chiều cao trọng tâm tối ưu cho bài toán con lắc ngược.",specs:{"Độ dày bản nhôm":"1.5 mm – 2.0 mm phay CNC","Kích thước mỗi tầng":"150 mm × 70 mm","Số tầng":"3 tầng (Bottom, Middle, Top)","Vật liệu":"Nhôm anode hóa chống xước và oxy hóa"},location:"Khung cấu trúc toàn thân xe",relatedSectionId:"sec-6",description:"Khoảng cách giữa các tầng được tính toán để trọng tâm nằm cao hơn trục bánh từ 6cm–9cm. Trọng tâm tối ưu giúp bộ điều khiển phản hồi êm ái."},switch:{id:"switch",name:"Công tắc nguồn an toàn Rocker Switch",codeName:"KCD1 2-Pin Mini Rocker Switch 250V/6A",category:"power",role:"Ngắt nguồn khẩn cấp tức thì khi robot mất kiểm soát hoặc rung lắc ngoài ý muốn trong quá trình tinh chỉnh PID.",specs:{"Điện áp/Dòng chịu đựng":"12V/10A DC","Tuổi thọ đóng cắt":"> 10,000 lần","Tiếp điểm":"Đồng mạ bạc điện trở tiếp xúc < 20mΩ"},location:"Tầng trên cùng (Top Plate) ở vị trí dễ chạm ngón tay nhất",relatedSectionId:"sec-10",description:"Quy tắc an toàn sống còn: Khi nạp firmware mới hoặc tinh chỉnh PID, tay luôn đặt hờ vào công tắc này để ngắt điện ngay nếu xe dao động phân kỳ."},wires:{id:"wires",name:"Hệ thống dây bện chống nhiễu & Jack cắm XH2.54",codeName:"Silicone High-Flex AWG22/24 Wire Harness",category:"electronics",role:"Dẫn điện áp nguồn và truyền tín hiệu logic, I2C, xung PWM giữa ESP32, IMU, Driver và Động cơ.",specs:{"Dây công suất":"Silicone AWG22 chịu nhiệt 200°C","Dây tín hiệu":"Cáp bện xoắn đôi (twisted-pair) giảm nhiễu EMI cho bus I2C","Đầu cốt":"Chuẩn cắm JST XH2.54mm và Dupont mạ vàng"},location:"Đi dọc theo các cọc đồng giữa 3 tầng",relatedSectionId:"sec-7",description:"Bus I2C rất dễ bị treo nếu dây SDA/SCL đi sát dây cấp nguồn motor. Các đường dây được bố trí xoắn đôi để triệt tiêu cảm ứng điện từ."},standoffs:{id:"standoffs",name:"Bộ trụ đồng lục giác M3 & ốc inox 304",codeName:"M3 Hex Brass Spacer Standoffs (35mm & 45mm)",category:"chassis",role:"Cố định khoảng cách chính xác giữa các tầng khung, đảm bảo độ cứng vững cơ khí không bị uốn cong khi gia tốc đổi chiều.",specs:{"Vật liệu":"Đồng thau nguyên khối (Solid Brass)",Ren:"M3 tiêu chuẩn bước ren 0.5mm","Chiều cao":"4 trụ tầng dưới 45mm, 4 trụ tầng trên 35mm"},location:"4 góc ở mỗi tầng",relatedSectionId:"sec-6",description:"Độ rơ hoặc lỏng ốc ở các trụ này sẽ tạo ra độ trễ cơ học làm bộ lọc quán tính IMU bị nhiễu loạn."}},$c={kp:18,ki:.5,kd:2.5},mE=()=>{const o=pn.useRef(null),[e,n]=pn.useState(null),[r,a]=pn.useState(0),[u,f]=pn.useState(!0),[d,p]=pn.useState(!0),[m,g]=pn.useState({running:!1,pitch:0,pitchRate:0,motorPWM:0,position:0,velocity:0,speed:1,integral:0,lastError:0}),[S,x]=pn.useState(0),[y,w]=pn.useState(1),M=pn.useRef({scene:null,camera:null,renderer:null,robotGroup:null,gridHelper:null,axesHelper:null,parts:{}});pn.useEffect(()=>{if(!o.current)return;const b=new aE;b.background=new pt(659226),b.fog=new pf(659226,10,50);const V=new Yn(50,o.current.parentElement.clientWidth/o.current.parentElement.clientHeight,.1,1e3);V.position.set(5,3,5),V.lookAt(0,1.5,0);const W=new oE({canvas:o.current,antialias:!0});W.setSize(o.current.parentElement.clientWidth,o.current.parentElement.clientHeight),W.shadowMap.enabled=!0,W.shadowMap.type=wm;const se=new fE(16777215,.4);b.add(se);const le=new xm(16777215,.8);le.position.set(5,10,5),le.castShadow=!0,le.shadow.mapSize.width=2048,le.shadow.mapSize.height=2048,b.add(le);const Z=new xm(6220500,.3);Z.position.set(-5,5,-5),b.add(Z);const oe=new hE(10,20,6220500,1981010);b.add(oe);const B=new pE(2);B.position.y=.01,b.add(B);const fe=new Ho(20,20),ae=new hn({color:988708,roughness:.8,metalness:.2}),U=new xt(fe,ae);U.rotation.x=-Math.PI/2,U.receiveShadow=!0,b.add(U),M.current={scene:b,camera:V,renderer:W,robotGroup:null,gridHelper:oe,axesHelper:B,parts:{}},v(b),_(o.current,V,M.current.robotGroup);let te=0;const Pe=ue=>{requestAnimationFrame(Pe);const ge=(ue-te)/1e3;te=ue,ge<.1&&m.running&&O(ge*y),W.render(b,V)};Pe(0);const K=()=>{const ue=o.current.parentElement.clientWidth,ge=o.current.parentElement.clientHeight;V.aspect=ue/ge,V.updateProjectionMatrix(),W.setSize(ue,ge)};return window.addEventListener("resize",K),()=>{window.removeEventListener("resize",K),W.dispose()}},[]),pn.useEffect(()=>{P()},[r]),pn.useEffect(()=>{M.current.gridHelper&&(M.current.gridHelper.visible=u)},[u]),pn.useEffect(()=>{M.current.axesHelper&&(M.current.axesHelper.visible=d)},[d]),pn.useEffect(()=>{e&&M.current.parts[e]?I(e):Object.values(M.current.parts).forEach(b=>{b.traverse(V=>{V instanceof xt&&V.userData.originalMaterial&&(V.material=V.userData.originalMaterial)})})},[e]);const v=b=>{const V=new mn;b.add(V);const W=new hn({color:9083304,metalness:.85,roughness:.25}),se=new hn({color:13938487,metalness:.88,roughness:.28}),le=new hn({color:1711392,roughness:.88,metalness:.08}),Z=new hn({color:3718648,metalness:.75,roughness:.3}),oe=new hn({color:13358561,metalness:.8,roughness:.3}),B=new hn({color:9741240,metalness:.7,roughness:.35}),fe=new hn({color:1982639,roughness:.5,metalness:.2}),ae=new hn({color:1316639,roughness:.55,metalness:.15}),U=new hn({color:12131356,roughness:.5,metalness:.2}),te=new hn({color:988970,roughness:.4,metalness:.3}),Pe=new hn({color:16498468,metalness:.9,roughness:.2}),K=new hn({color:1096065,roughness:.45,metalness:.1}),ue=new hn({color:988970,roughness:.6,metalness:.1}),ge=new hn({color:15680580,roughness:.4,metalness:.1}),pe=new mn,Le=new xt(new Xt(1.3,.04,.8),W);Le.position.set(0,.85,0),Le.castShadow=!0,pe.add(Le);const Fe=new xt(new Xt(1.3,.04,.8),W);Fe.position.set(0,1.65,0),Fe.castShadow=!0,pe.add(Fe);const Ke=new xt(new Xt(1.3,.04,.8),W);Ke.position.set(0,2.45,0),Ke.castShadow=!0,pe.add(Ke),pe.userData={partId:"chassis"},V.add(pe),M.current.parts.chassis=pe;const z=new mn;[[-.55,-.3],[.55,-.3],[-.55,.3],[.55,.3]].forEach(([xe,Ce])=>{const Je=new xt(new Wr(.025,.025,.76,6),se);Je.position.set(xe,1.25,Ce),Je.castShadow=!0,z.add(Je);const je=new xt(new Wr(.025,.025,.76,6),se);je.position.set(xe,2.05,Ce),je.castShadow=!0,z.add(je)}),z.userData={partId:"standoffs"},V.add(z),M.current.parts.standoffs=z;const nt=new mn;[-1,1].forEach(xe=>{const Ce=new mn,Je=new xt(new Wr(.325,.325,.26,24),le);Je.rotation.z=Math.PI/2,Je.castShadow=!0,Ce.add(Je);const je=new xt(new Wr(.2,.2,.28,24),Z);je.rotation.z=Math.PI/2,Ce.add(je),Ce.position.set(xe*.75,.65,0),nt.add(Ce)}),nt.userData={partId:"wheels"},V.add(nt),M.current.parts.wheels=nt;const mt=new mn;[-1,1].forEach(xe=>{const Ce=new mn,Je=new xt(new Wr(.12,.12,.35,16),oe);Je.rotation.z=Math.PI/2,Je.castShadow=!0,Ce.add(Je);const je=new xt(new Xt(.15,.15,.12),B);je.position.x=-.15,je.castShadow=!0,Ce.add(je),Ce.position.set(xe*.5,.65,0),mt.add(Ce)}),mt.userData={partId:"motors"},V.add(mt),M.current.parts.motors=mt;const Ve=new mn,at=new xt(new Xt(.5,.03,.28),fe);at.castShadow=!0,Ve.add(at);const it=new xt(new Xt(.18,.04,.18),te);it.position.set(0,.035,0),it.castShadow=!0,Ve.add(it),[-1,1].forEach(xe=>{const Ce=new xt(new Xt(.48,.015,.02),Pe);Ce.position.set(0,-.02,xe*.15),Ve.add(Ce)}),Ve.position.set(0,2.52,.15),Ve.userData={partId:"esp32"},V.add(Ve),M.current.parts.esp32=Ve;const $e=new mn,At=new xt(new Xt(.21,.025,.16),ae);At.castShadow=!0,$e.add(At);const N=new xt(new Xt(.08,.03,.08),te);N.position.set(0,.028,0),N.castShadow=!0,$e.add(N),$e.position.set(0,1.72,0),$e.userData={partId:"mpu6050"},V.add($e),M.current.parts.mpu6050=$e;const T=new mn,re=new xt(new Xt(.32,.03,.24),U);re.castShadow=!0,T.add(re);const me=new xt(new Xt(.1,.025,.08),te);me.position.set(-.08,.028,0),me.castShadow=!0,T.add(me);const ye=new xt(new Xt(.1,.025,.08),te);ye.position.set(.08,.028,0),ye.castShadow=!0,T.add(ye),T.position.set(0,1.08,0),T.userData={partId:"tb6612"},V.add(T),M.current.parts.tb6612=T;const ve=new mn,qe=new xt(new Xt(.7,.2,.4),K);qe.castShadow=!0,ve.add(qe),ve.position.set(0,.95,-.15),ve.userData={partId:"battery"},V.add(ve),M.current.parts.battery=ve;const Ae=new mn,Re=new xt(new Xt(.12,.06,.08),ue);Re.castShadow=!0,Ae.add(Re);const st=new xt(new Xt(.06,.03,.04),ge);st.position.set(0,.045,0),st.castShadow=!0,Ae.add(st),Ae.position.set(.4,2.52,-.25),Ae.userData={partId:"switch"},V.add(Ae),M.current.parts.switch=Ae,Object.values(M.current.parts).forEach(xe=>{xe.traverse(Ce=>{Ce instanceof xt&&(Ce.userData.partId=xe.userData.partId)})}),M.current.robotGroup=V},_=(b,V,W)=>{let se=!1,le={x:0,y:0};b.addEventListener("mousedown",Z=>{Z.button===0&&(se=!0,le={x:Z.clientX,y:Z.clientY})}),b.addEventListener("mousemove",Z=>{if(se){const oe=Z.clientX-le.x,B=Z.clientY-le.y;W.rotation.y+=oe*.005,W.rotation.x+=B*.005,W.rotation.x=Math.max(-Math.PI/3,Math.min(Math.PI/3,W.rotation.x)),le={x:Z.clientX,y:Z.clientY}}}),b.addEventListener("mouseup",()=>{se=!1}),b.addEventListener("wheel",Z=>{Z.preventDefault();const oe=Z.deltaY*.001;V.position.multiplyScalar(1+oe);const B=V.position.length();B<3&&V.position.normalize().multiplyScalar(3),B>15&&V.position.normalize().multiplyScalar(15)}),b.addEventListener("click",Z=>{if(!se){const oe=b.getBoundingClientRect(),B=new gt((Z.clientX-oe.left)/oe.width*2-1,-((Z.clientY-oe.top)/oe.height)*2+1),fe=new dE;fe.setFromCamera(B,V);const ae=fe.intersectObjects(W.children,!0);if(ae.length>0){const U=ae[0].object.userData.partId;U&&n(U)}}})},I=b=>{if(Object.values(M.current.parts).forEach(V=>{V.traverse(W=>{W instanceof xt&&W.userData.originalMaterial&&(W.material=W.userData.originalMaterial)})}),b&&M.current.parts[b]){const V=new hn({color:6220500,emissive:3003583,emissiveIntensity:.5,metalness:.5,roughness:.2});M.current.parts[b].traverse(W=>{W instanceof xt&&(W.userData.originalMaterial||(W.userData.originalMaterial=W.material),W.material=V)})}},P=()=>{M.current.parts.chassis&&M.current.parts.chassis.children[2]&&(M.current.parts.chassis.children[2].position.y=2.45+r*1),M.current.parts.chassis&&M.current.parts.chassis.children[1]&&(M.current.parts.chassis.children[1].position.y=1.65+r*.45),M.current.parts.esp32&&(M.current.parts.esp32.position.y=2.52+r*1.1),M.current.parts.switch&&(M.current.parts.switch.position.y=2.52+r*1.1),M.current.parts.mpu6050&&(M.current.parts.mpu6050.position.y=1.72+r*.5),M.current.parts.battery&&(M.current.parts.battery.position.y=.95-r*.3),M.current.parts.wheels&&M.current.parts.wheels.children.forEach((b,V)=>{b.position.x=(V===0?-.75:.75)*(1+r*.5)}),M.current.parts.motors&&M.current.parts.motors.children.forEach((b,V)=>{b.position.x=(V===0?-.5:.5)*(1+r*.4)}),M.current.parts.tb6612&&(M.current.parts.tb6612.position.z=r*.6)},L=b=>{if(!M.current.camera)return;const V=5,W={front:[0,1.5,V],back:[0,1.5,-V],left:[-V,1.5,0],right:[V,1.5,0],top:[0,V*1.2,0],perspective:[V,V*.6,V]};W[b]&&(M.current.camera.position.set(...W[b]),M.current.camera.lookAt(0,1.5,0))},Q=()=>{!M.current.camera||!M.current.robotGroup||(M.current.camera.position.set(5,3,5),M.current.camera.lookAt(0,1.5,0),M.current.robotGroup.rotation.set(0,0,0))},O=b=>{const Z=m.pitch*Math.PI/180,oe=m.pitchRate*Math.PI/180,B=Z,fe=m.integral+B*b,ae=Math.max(-10,Math.min(10,fe)),U=(B-m.lastError)/b,te=$c.kp*B+$c.ki*ae+$c.kd*U,Pe=Math.max(-100,Math.min(100,te*100)),K=.0325,ue=Pe/100*5,ge=ue*K,pe=.5*9.81*.12*Math.sin(Z),Le=-.1*oe,Ke=(-ge-pe+Le)/.0072;let z=m.pitchRate+Ke*(180/Math.PI)*b;z*=.999;let ot=m.pitch+z*b;const nt=ue/.5;let mt=m.velocity+nt*b;mt*=.98;const Ve=m.position+mt*b;ot=Math.max(-60,Math.min(60,ot));let at=m.running;if(Math.abs(ot)>50&&(at=!1),g({...m,pitch:ot,pitchRate:z,motorPWM:Pe,position:Ve,velocity:mt,integral:ae,lastError:B,running:at}),M.current.robotGroup&&(M.current.robotGroup.rotation.z=ot*Math.PI/180),M.current.parts.wheels){const it=Ve*3;M.current.parts.wheels.children.forEach($e=>{$e.rotation.x=it})}},F=()=>{g({...m,running:!0})},j=()=>{g({...m,running:!1})},R=()=>{g({running:!1,pitch:S,pitchRate:0,motorPWM:0,position:0,velocity:0,speed:y,integral:0,lastError:0}),M.current.robotGroup&&(M.current.robotGroup.rotation.z=S*Math.PI/180)},A=e?Mm[e]:null;return ce.jsxs("div",{className:"robot-showcase",children:[ce.jsxs("div",{className:"showcase-header",children:[ce.jsx("h1",{children:"🤖 Robot Tự Cân Bằng Hai Bánh - ESP32 DevKit V1"}),ce.jsx("p",{children:"Mô hình 3D tương tác với mô phỏng vật lý con lắc ngược (Inverted Pendulum)"})]}),ce.jsxs("div",{className:"showcase-layout",children:[ce.jsxs("div",{className:"showcase-sidebar-left",children:[ce.jsx("h2",{children:"Linh kiện"}),ce.jsx("div",{className:"parts-list",children:Object.entries(Mm).map(([b,V])=>ce.jsxs("div",{className:`part-item ${e===b?"active":""}`,onClick:()=>n(b),children:[ce.jsx("div",{className:"part-name",children:V.name}),ce.jsx("div",{className:"part-category",children:V.category})]},b))})]}),ce.jsxs("div",{className:"showcase-viewport",children:[ce.jsx("canvas",{ref:o,id:"canvas3d"}),ce.jsxs("div",{className:"viewport-controls",children:[ce.jsxs("div",{className:"control-group",children:[ce.jsx("h3",{children:"Camera"}),ce.jsx("button",{className:"btn-small",onClick:()=>L("perspective"),children:"Phối cảnh"}),ce.jsx("button",{className:"btn-small",onClick:()=>L("front"),children:"Phía trước"}),ce.jsx("button",{className:"btn-small",onClick:()=>L("back"),children:"Phía sau"}),ce.jsx("button",{className:"btn-small",onClick:()=>L("left"),children:"Trái"}),ce.jsx("button",{className:"btn-small",onClick:()=>L("right"),children:"Phải"}),ce.jsx("button",{className:"btn-small",onClick:()=>L("top"),children:"Từ trên"}),ce.jsx("button",{className:"btn-small",onClick:()=>Q(),children:"Reset"})]}),ce.jsxs("div",{className:"control-group",children:[ce.jsx("h3",{children:"Hiển thị"}),ce.jsx("button",{className:`btn-small ${u?"active":""}`,onClick:()=>f(!u),children:"Lưới"}),ce.jsx("button",{className:`btn-small ${d?"active":""}`,onClick:()=>p(!d),children:"Trục XYZ"})]}),ce.jsxs("div",{className:"control-group",children:[ce.jsx("h3",{children:"Explode"}),ce.jsx("input",{type:"range",min:"0",max:"100",value:r*100,onChange:b=>a(parseFloat(b.target.value)/100),className:"explode-slider"}),ce.jsx("button",{className:"btn-small",onClick:()=>a(r>0?0:1),children:"Tách"})]})]})]}),ce.jsx("div",{className:"showcase-sidebar-right",children:ce.jsx("div",{className:"info-panel",children:A?ce.jsxs(ce.Fragment,{children:[ce.jsx("h2",{children:A.name}),ce.jsx("div",{className:"code-name",children:A.codeName}),ce.jsxs("div",{className:"info-section",children:[ce.jsx("h3",{children:"Vai trò"}),ce.jsx("p",{children:A.role})]}),ce.jsxs("div",{className:"info-section",children:[ce.jsx("h3",{children:"Thông số"}),ce.jsx("ul",{children:Object.entries(A.specs).map(([b,V])=>ce.jsxs("li",{children:[ce.jsxs("strong",{children:[b,":"]})," ",V]},b))})]}),ce.jsxs("div",{className:"info-section",children:[ce.jsx("h3",{children:"Mô tả"}),ce.jsx("p",{children:A.description})]}),ce.jsxs("div",{className:"info-section",children:[ce.jsx("h3",{children:"Vị trí"}),ce.jsx("p",{children:A.location})]})]}):ce.jsxs(ce.Fragment,{children:[ce.jsx("h2",{children:"Chọn linh kiện"}),ce.jsx("p",{style:{color:"var(--text-muted)",fontSize:"0.85rem"},children:"Nhấn vào mô hình 3D hoặc danh sách bên trái."})]})})})]}),ce.jsx("div",{className:"showcase-bottom",children:ce.jsxs("div",{className:"sim-controls",children:[ce.jsxs("div",{className:"sim-group",children:[ce.jsx("h3",{children:"Điều khiển"}),ce.jsxs("div",{className:"sim-buttons",children:[ce.jsx("button",{className:`btn-sim ${m.running?"active":""}`,onClick:F,children:"▶ Start"}),ce.jsx("button",{className:`btn-sim ${!m.running&&m.pitch!==S?"active":""}`,onClick:j,children:"⏸ Pause"}),ce.jsx("button",{className:"btn-sim reset",onClick:R,children:"↻ Reset"})]})]}),ce.jsxs("div",{className:"sim-group",children:[ce.jsx("h3",{children:"Góc ban đầu"}),ce.jsxs("div",{className:"slider-group",children:[ce.jsxs("div",{className:"slider-label",children:[ce.jsx("span",{children:"Góc"}),ce.jsxs("span",{className:"slider-value",children:[S,"°"]})]}),ce.jsx("input",{type:"range",min:"-30",max:"30",value:S,onChange:b=>{const V=parseFloat(b.target.value);x(V),g({...m,pitch:V}),M.current.robotGroup&&!m.running&&(M.current.robotGroup.rotation.z=V*Math.PI/180)}})]})]}),ce.jsxs("div",{className:"sim-group",children:[ce.jsx("h3",{children:"Tốc độ"}),ce.jsxs("div",{className:"slider-group",children:[ce.jsxs("div",{className:"slider-label",children:[ce.jsx("span",{children:"Tốc độ"}),ce.jsxs("span",{className:"slider-value",children:[y.toFixed(1),"x"]})]}),ce.jsx("input",{type:"range",min:"0.1",max:"3",step:"0.1",value:y,onChange:b=>w(parseFloat(b.target.value))})]})]}),ce.jsxs("div",{className:"sim-group",children:[ce.jsx("h3",{children:"Trạng thái"}),ce.jsxs("div",{className:"status-display",children:[ce.jsxs("div",{className:"status-item",children:[ce.jsx("div",{className:"label",children:"Góc"}),ce.jsxs("div",{className:"value",children:[m.pitch.toFixed(1),"°"]})]}),ce.jsxs("div",{className:"status-item",children:[ce.jsx("div",{className:"label",children:"Tốc độ góc"}),ce.jsxs("div",{className:"value",children:[m.pitchRate.toFixed(1),"°/s"]})]}),ce.jsxs("div",{className:"status-item",children:[ce.jsx("div",{className:"label",children:"PWM"}),ce.jsxs("div",{className:"value",children:[m.motorPWM.toFixed(0),"%"]})]}),ce.jsxs("div",{className:`status-item ${Math.abs(m.pitch)>40?"danger":Math.abs(m.pitch)>20?"warning":""}`,children:[ce.jsx("div",{className:"label",children:"Trạng thái"}),ce.jsx("div",{className:"value",children:Math.abs(m.pitch)>40?"Ngã":Math.abs(m.pitch)>20?"Mất cân bằng":"Cân bằng"})]})]})]})]})})]})};function gE(){const[o,e]=pn.useState("home");return ce.jsxs("div",{className:"app",children:[o==="home"&&ce.jsx(q_,{onNavigate:e}),o==="workshop"&&ce.jsxs("div",{className:"workshop-page",children:[ce.jsx("button",{className:"back-btn",onClick:()=>e("home"),children:"← Quay lại"}),ce.jsx(mE,{})]})]})}j_.createRoot(document.getElementById("root")).render(ce.jsx(B_.StrictMode,{children:ce.jsx(gE,{})}));
