(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function n(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(s){if(s.ep)return;s.ep=!0;const r=n(s);fetch(s.href,r)}})();function Lf(e){const t=Object.create(null);for(const n of e.split(","))t[n]=1;return n=>n in t}const Ee={},lo=[],Bi=()=>{},ag=()=>!1,gc=e=>e.charCodeAt(0)===111&&e.charCodeAt(1)===110&&(e.charCodeAt(2)>122||e.charCodeAt(2)<97),Df=e=>e.startsWith("onUpdate:"),gn=Object.assign,If=(e,t)=>{const n=e.indexOf(t);n>-1&&e.splice(n,1)},av=Object.prototype.hasOwnProperty,de=(e,t)=>av.call(e,t),$t=Array.isArray,co=e=>_c(e)==="[object Map]",lg=e=>_c(e)==="[object Set]",Jt=e=>typeof e=="function",$e=e=>typeof e=="string",Ks=e=>typeof e=="symbol",Ue=e=>e!==null&&typeof e=="object",cg=e=>(Ue(e)||Jt(e))&&Jt(e.then)&&Jt(e.catch),ug=Object.prototype.toString,_c=e=>ug.call(e),lv=e=>_c(e).slice(8,-1),hg=e=>_c(e)==="[object Object]",Uf=e=>$e(e)&&e!=="NaN"&&e[0]!=="-"&&""+parseInt(e,10)===e,xa=Lf(",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"),xc=e=>{const t=Object.create(null);return(n=>t[n]||(t[n]=e(n)))},cv=/-\w/g,Hs=xc(e=>e.replace(cv,t=>t.slice(1).toUpperCase())),uv=/\B([A-Z])/g,Ar=xc(e=>e.replace(uv,"-$1").toLowerCase()),fg=xc(e=>e.charAt(0).toUpperCase()+e.slice(1)),eu=xc(e=>e?`on${fg(e)}`:""),Vs=(e,t)=>!Object.is(e,t),zl=(e,...t)=>{for(let n=0;n<e.length;n++)e[n](...t)},dg=(e,t,n,i=!1)=>{Object.defineProperty(e,t,{configurable:!0,enumerable:!1,writable:i,value:n})},Nf=e=>{const t=parseFloat(e);return isNaN(t)?e:t};let bp;const vc=()=>bp||(bp=typeof globalThis<"u"?globalThis:typeof self<"u"?self:typeof window<"u"?window:typeof global<"u"?global:{});function Ff(e){if($t(e)){const t={};for(let n=0;n<e.length;n++){const i=e[n],s=$e(i)?pv(i):Ff(i);if(s)for(const r in s)t[r]=s[r]}return t}else if($e(e)||Ue(e))return e}const hv=/;(?![^(]*\))/g,fv=/:([^]+)/,dv=/\/\*[^]*?\*\//g;function pv(e){const t={};return e.replace(dv,"").split(hv).forEach(n=>{if(n){const i=n.split(fv);i.length>1&&(t[i[0].trim()]=i[1].trim())}}),t}function Of(e){let t="";if($e(e))t=e;else if($t(e))for(let n=0;n<e.length;n++){const i=Of(e[n]);i&&(t+=i+" ")}else if(Ue(e))for(const n in e)e[n]&&(t+=n+" ");return t.trim()}const mv="itemscope,allowfullscreen,formnovalidate,ismap,nomodule,novalidate,readonly",gv=Lf(mv);function pg(e){return!!e||e===""}const mg=e=>!!(e&&e.__v_isRef===!0),ih=e=>$e(e)?e:e==null?"":$t(e)||Ue(e)&&(e.toString===ug||!Jt(e.toString))?mg(e)?ih(e.value):JSON.stringify(e,gg,2):String(e),gg=(e,t)=>mg(t)?gg(e,t.value):co(t)?{[`Map(${t.size})`]:[...t.entries()].reduce((n,[i,s],r)=>(n[nu(i,r)+" =>"]=s,n),{})}:lg(t)?{[`Set(${t.size})`]:[...t.values()].map(n=>nu(n))}:Ks(t)?nu(t):Ue(t)&&!$t(t)&&!hg(t)?String(t):t,nu=(e,t="")=>{var n;return Ks(e)?`Symbol(${(n=e.description)!=null?n:t})`:e};let Pn;class _v{constructor(t=!1){this.detached=t,this._active=!0,this._on=0,this.effects=[],this.cleanups=[],this._isPaused=!1,this.parent=Pn,!t&&Pn&&(this.index=(Pn.scopes||(Pn.scopes=[])).push(this)-1)}get active(){return this._active}pause(){if(this._active){this._isPaused=!0;let t,n;if(this.scopes)for(t=0,n=this.scopes.length;t<n;t++)this.scopes[t].pause();for(t=0,n=this.effects.length;t<n;t++)this.effects[t].pause()}}resume(){if(this._active&&this._isPaused){this._isPaused=!1;let t,n;if(this.scopes)for(t=0,n=this.scopes.length;t<n;t++)this.scopes[t].resume();for(t=0,n=this.effects.length;t<n;t++)this.effects[t].resume()}}run(t){if(this._active){const n=Pn;try{return Pn=this,t()}finally{Pn=n}}}on(){++this._on===1&&(this.prevScope=Pn,Pn=this)}off(){this._on>0&&--this._on===0&&(Pn=this.prevScope,this.prevScope=void 0)}stop(t){if(this._active){this._active=!1;let n,i;for(n=0,i=this.effects.length;n<i;n++)this.effects[n].stop();for(this.effects.length=0,n=0,i=this.cleanups.length;n<i;n++)this.cleanups[n]();if(this.cleanups.length=0,this.scopes){for(n=0,i=this.scopes.length;n<i;n++)this.scopes[n].stop(!0);this.scopes.length=0}if(!this.detached&&this.parent&&!t){const s=this.parent.scopes.pop();s&&s!==this&&(this.parent.scopes[this.index]=s,s.index=this.index)}this.parent=void 0}}}function xv(){return Pn}let Ae;const iu=new WeakSet;class _g{constructor(t){this.fn=t,this.deps=void 0,this.depsTail=void 0,this.flags=5,this.next=void 0,this.cleanup=void 0,this.scheduler=void 0,Pn&&Pn.active&&Pn.effects.push(this)}pause(){this.flags|=64}resume(){this.flags&64&&(this.flags&=-65,iu.has(this)&&(iu.delete(this),this.trigger()))}notify(){this.flags&2&&!(this.flags&32)||this.flags&8||vg(this)}run(){if(!(this.flags&1))return this.fn();this.flags|=2,Tp(this),Mg(this);const t=Ae,n=_i;Ae=this,_i=!0;try{return this.fn()}finally{Sg(this),Ae=t,_i=n,this.flags&=-3}}stop(){if(this.flags&1){for(let t=this.deps;t;t=t.nextDep)zf(t);this.deps=this.depsTail=void 0,Tp(this),this.onStop&&this.onStop(),this.flags&=-2}}trigger(){this.flags&64?iu.add(this):this.scheduler?this.scheduler():this.runIfDirty()}runIfDirty(){sh(this)&&this.run()}get dirty(){return sh(this)}}let xg=0,va,Ma;function vg(e,t=!1){if(e.flags|=8,t){e.next=Ma,Ma=e;return}e.next=va,va=e}function Bf(){xg++}function kf(){if(--xg>0)return;if(Ma){let t=Ma;for(Ma=void 0;t;){const n=t.next;t.next=void 0,t.flags&=-9,t=n}}let e;for(;va;){let t=va;for(va=void 0;t;){const n=t.next;if(t.next=void 0,t.flags&=-9,t.flags&1)try{t.trigger()}catch(i){e||(e=i)}t=n}}if(e)throw e}function Mg(e){for(let t=e.deps;t;t=t.nextDep)t.version=-1,t.prevActiveLink=t.dep.activeLink,t.dep.activeLink=t}function Sg(e){let t,n=e.depsTail,i=n;for(;i;){const s=i.prevDep;i.version===-1?(i===n&&(n=s),zf(i),vv(i)):t=i,i.dep.activeLink=i.prevActiveLink,i.prevActiveLink=void 0,i=s}e.deps=t,e.depsTail=n}function sh(e){for(let t=e.deps;t;t=t.nextDep)if(t.dep.version!==t.version||t.dep.computed&&(yg(t.dep.computed)||t.dep.version!==t.version))return!0;return!!e._dirty}function yg(e){if(e.flags&4&&!(e.flags&16)||(e.flags&=-17,e.globalVersion===Pa)||(e.globalVersion=Pa,!e.isSSR&&e.flags&128&&(!e.deps&&!e._dirty||!sh(e))))return;e.flags|=2;const t=e.dep,n=Ae,i=_i;Ae=e,_i=!0;try{Mg(e);const s=e.fn(e._value);(t.version===0||Vs(s,e._value))&&(e.flags|=128,e._value=s,t.version++)}catch(s){throw t.version++,s}finally{Ae=n,_i=i,Sg(e),e.flags&=-3}}function zf(e,t=!1){const{dep:n,prevSub:i,nextSub:s}=e;if(i&&(i.nextSub=s,e.prevSub=void 0),s&&(s.prevSub=i,e.nextSub=void 0),n.subs===e&&(n.subs=i,!i&&n.computed)){n.computed.flags&=-5;for(let r=n.computed.deps;r;r=r.nextDep)zf(r,!0)}!t&&!--n.sc&&n.map&&n.map.delete(n.key)}function vv(e){const{prevDep:t,nextDep:n}=e;t&&(t.nextDep=n,e.prevDep=void 0),n&&(n.prevDep=t,e.nextDep=void 0)}let _i=!0;const Eg=[];function fs(){Eg.push(_i),_i=!1}function ds(){const e=Eg.pop();_i=e===void 0?!0:e}function Tp(e){const{cleanup:t}=e;if(e.cleanup=void 0,t){const n=Ae;Ae=void 0;try{t()}finally{Ae=n}}}let Pa=0;class Mv{constructor(t,n){this.sub=t,this.dep=n,this.version=n.version,this.nextDep=this.prevDep=this.nextSub=this.prevSub=this.prevActiveLink=void 0}}class Vf{constructor(t){this.computed=t,this.version=0,this.activeLink=void 0,this.subs=void 0,this.map=void 0,this.key=void 0,this.sc=0,this.__v_skip=!0}track(t){if(!Ae||!_i||Ae===this.computed)return;let n=this.activeLink;if(n===void 0||n.sub!==Ae)n=this.activeLink=new Mv(Ae,this),Ae.deps?(n.prevDep=Ae.depsTail,Ae.depsTail.nextDep=n,Ae.depsTail=n):Ae.deps=Ae.depsTail=n,bg(n);else if(n.version===-1&&(n.version=this.version,n.nextDep)){const i=n.nextDep;i.prevDep=n.prevDep,n.prevDep&&(n.prevDep.nextDep=i),n.prevDep=Ae.depsTail,n.nextDep=void 0,Ae.depsTail.nextDep=n,Ae.depsTail=n,Ae.deps===n&&(Ae.deps=i)}return n}trigger(t){this.version++,Pa++,this.notify(t)}notify(t){Bf();try{for(let n=this.subs;n;n=n.prevSub)n.sub.notify()&&n.sub.dep.notify()}finally{kf()}}}function bg(e){if(e.dep.sc++,e.sub.flags&4){const t=e.dep.computed;if(t&&!e.dep.subs){t.flags|=20;for(let i=t.deps;i;i=i.nextDep)bg(i)}const n=e.dep.subs;n!==e&&(e.prevSub=n,n&&(n.nextSub=e)),e.dep.subs=e}}const rh=new WeakMap,gr=Symbol(""),oh=Symbol(""),La=Symbol("");function fn(e,t,n){if(_i&&Ae){let i=rh.get(e);i||rh.set(e,i=new Map);let s=i.get(n);s||(i.set(n,s=new Vf),s.map=i,s.key=n),s.track()}}function ss(e,t,n,i,s,r){const o=rh.get(e);if(!o){Pa++;return}const a=l=>{l&&l.trigger()};if(Bf(),t==="clear")o.forEach(a);else{const l=$t(e),c=l&&Uf(n);if(l&&n==="length"){const u=Number(i);o.forEach((h,f)=>{(f==="length"||f===La||!Ks(f)&&f>=u)&&a(h)})}else switch((n!==void 0||o.has(void 0))&&a(o.get(n)),c&&a(o.get(La)),t){case"add":l?c&&a(o.get("length")):(a(o.get(gr)),co(e)&&a(o.get(oh)));break;case"delete":l||(a(o.get(gr)),co(e)&&a(o.get(oh)));break;case"set":co(e)&&a(o.get(gr));break}}kf()}function Dr(e){const t=fe(e);return t===e?t:(fn(t,"iterate",La),xi(e)?t:t.map(ps))}function Gf(e){return fn(e=fe(e),"iterate",La),e}function Ds(e,t){return Ws(e)?Da(uo(e)?ps(t):t):ps(t)}const Sv={__proto__:null,[Symbol.iterator](){return su(this,Symbol.iterator,e=>Ds(this,e))},concat(...e){return Dr(this).concat(...e.map(t=>$t(t)?Dr(t):t))},entries(){return su(this,"entries",e=>(e[1]=Ds(this,e[1]),e))},every(e,t){return Zi(this,"every",e,t,void 0,arguments)},filter(e,t){return Zi(this,"filter",e,t,n=>n.map(i=>Ds(this,i)),arguments)},find(e,t){return Zi(this,"find",e,t,n=>Ds(this,n),arguments)},findIndex(e,t){return Zi(this,"findIndex",e,t,void 0,arguments)},findLast(e,t){return Zi(this,"findLast",e,t,n=>Ds(this,n),arguments)},findLastIndex(e,t){return Zi(this,"findLastIndex",e,t,void 0,arguments)},forEach(e,t){return Zi(this,"forEach",e,t,void 0,arguments)},includes(...e){return ru(this,"includes",e)},indexOf(...e){return ru(this,"indexOf",e)},join(e){return Dr(this).join(e)},lastIndexOf(...e){return ru(this,"lastIndexOf",e)},map(e,t){return Zi(this,"map",e,t,void 0,arguments)},pop(){return Qo(this,"pop")},push(...e){return Qo(this,"push",e)},reduce(e,...t){return Ap(this,"reduce",e,t)},reduceRight(e,...t){return Ap(this,"reduceRight",e,t)},shift(){return Qo(this,"shift")},some(e,t){return Zi(this,"some",e,t,void 0,arguments)},splice(...e){return Qo(this,"splice",e)},toReversed(){return Dr(this).toReversed()},toSorted(e){return Dr(this).toSorted(e)},toSpliced(...e){return Dr(this).toSpliced(...e)},unshift(...e){return Qo(this,"unshift",e)},values(){return su(this,"values",e=>Ds(this,e))}};function su(e,t,n){const i=Gf(e),s=i[t]();return i!==e&&!xi(e)&&(s._next=s.next,s.next=()=>{const r=s._next();return r.done||(r.value=n(r.value)),r}),s}const yv=Array.prototype;function Zi(e,t,n,i,s,r){const o=Gf(e),a=o!==e&&!xi(e),l=o[t];if(l!==yv[t]){const h=l.apply(e,r);return a?ps(h):h}let c=n;o!==e&&(a?c=function(h,f){return n.call(this,Ds(e,h),f,e)}:n.length>2&&(c=function(h,f){return n.call(this,h,f,e)}));const u=l.call(o,c,i);return a&&s?s(u):u}function Ap(e,t,n,i){const s=Gf(e);let r=n;return s!==e&&(xi(e)?n.length>3&&(r=function(o,a,l){return n.call(this,o,a,l,e)}):r=function(o,a,l){return n.call(this,o,Ds(e,a),l,e)}),s[t](r,...i)}function ru(e,t,n){const i=fe(e);fn(i,"iterate",La);const s=i[t](...n);return(s===-1||s===!1)&&qf(n[0])?(n[0]=fe(n[0]),i[t](...n)):s}function Qo(e,t,n=[]){fs(),Bf();const i=fe(e)[t].apply(e,n);return kf(),ds(),i}const Ev=Lf("__proto__,__v_isRef,__isVue"),Tg=new Set(Object.getOwnPropertyNames(Symbol).filter(e=>e!=="arguments"&&e!=="caller").map(e=>Symbol[e]).filter(Ks));function bv(e){Ks(e)||(e=String(e));const t=fe(this);return fn(t,"has",e),t.hasOwnProperty(e)}class Ag{constructor(t=!1,n=!1){this._isReadonly=t,this._isShallow=n}get(t,n,i){if(n==="__v_skip")return t.__v_skip;const s=this._isReadonly,r=this._isShallow;if(n==="__v_isReactive")return!s;if(n==="__v_isReadonly")return s;if(n==="__v_isShallow")return r;if(n==="__v_raw")return i===(s?r?Uv:Pg:r?Cg:Rg).get(t)||Object.getPrototypeOf(t)===Object.getPrototypeOf(i)?t:void 0;const o=$t(t);if(!s){let l;if(o&&(l=Sv[n]))return l;if(n==="hasOwnProperty")return bv}const a=Reflect.get(t,n,pn(t)?t:i);if((Ks(n)?Tg.has(n):Ev(n))||(s||fn(t,"get",n),r))return a;if(pn(a)){const l=o&&Uf(n)?a:a.value;return s&&Ue(l)?lh(l):l}return Ue(a)?s?lh(a):Wf(a):a}}class wg extends Ag{constructor(t=!1){super(!1,t)}set(t,n,i,s){let r=t[n];const o=$t(t)&&Uf(n);if(!this._isShallow){const c=Ws(r);if(!xi(i)&&!Ws(i)&&(r=fe(r),i=fe(i)),!o&&pn(r)&&!pn(i))return c||(r.value=i),!0}const a=o?Number(n)<t.length:de(t,n),l=Reflect.set(t,n,i,pn(t)?t:s);return t===fe(s)&&(a?Vs(i,r)&&ss(t,"set",n,i):ss(t,"add",n,i)),l}deleteProperty(t,n){const i=de(t,n);t[n];const s=Reflect.deleteProperty(t,n);return s&&i&&ss(t,"delete",n,void 0),s}has(t,n){const i=Reflect.has(t,n);return(!Ks(n)||!Tg.has(n))&&fn(t,"has",n),i}ownKeys(t){return fn(t,"iterate",$t(t)?"length":gr),Reflect.ownKeys(t)}}class Tv extends Ag{constructor(t=!1){super(!0,t)}set(t,n){return!0}deleteProperty(t,n){return!0}}const Av=new wg,wv=new Tv,Rv=new wg(!0);const ah=e=>e,al=e=>Reflect.getPrototypeOf(e);function Cv(e,t,n){return function(...i){const s=this.__v_raw,r=fe(s),o=co(r),a=e==="entries"||e===Symbol.iterator&&o,l=e==="keys"&&o,c=s[e](...i),u=n?ah:t?Da:ps;return!t&&fn(r,"iterate",l?oh:gr),gn(Object.create(c),{next(){const{value:h,done:f}=c.next();return f?{value:h,done:f}:{value:a?[u(h[0]),u(h[1])]:u(h),done:f}}})}}function ll(e){return function(...t){return e==="delete"?!1:e==="clear"?void 0:this}}function Pv(e,t){const n={get(s){const r=this.__v_raw,o=fe(r),a=fe(s);e||(Vs(s,a)&&fn(o,"get",s),fn(o,"get",a));const{has:l}=al(o),c=t?ah:e?Da:ps;if(l.call(o,s))return c(r.get(s));if(l.call(o,a))return c(r.get(a));r!==o&&r.get(s)},get size(){const s=this.__v_raw;return!e&&fn(fe(s),"iterate",gr),s.size},has(s){const r=this.__v_raw,o=fe(r),a=fe(s);return e||(Vs(s,a)&&fn(o,"has",s),fn(o,"has",a)),s===a?r.has(s):r.has(s)||r.has(a)},forEach(s,r){const o=this,a=o.__v_raw,l=fe(a),c=t?ah:e?Da:ps;return!e&&fn(l,"iterate",gr),a.forEach((u,h)=>s.call(r,c(u),c(h),o))}};return gn(n,e?{add:ll("add"),set:ll("set"),delete:ll("delete"),clear:ll("clear")}:{add(s){!t&&!xi(s)&&!Ws(s)&&(s=fe(s));const r=fe(this);return al(r).has.call(r,s)||(r.add(s),ss(r,"add",s,s)),this},set(s,r){!t&&!xi(r)&&!Ws(r)&&(r=fe(r));const o=fe(this),{has:a,get:l}=al(o);let c=a.call(o,s);c||(s=fe(s),c=a.call(o,s));const u=l.call(o,s);return o.set(s,r),c?Vs(r,u)&&ss(o,"set",s,r):ss(o,"add",s,r),this},delete(s){const r=fe(this),{has:o,get:a}=al(r);let l=o.call(r,s);l||(s=fe(s),l=o.call(r,s)),a&&a.call(r,s);const c=r.delete(s);return l&&ss(r,"delete",s,void 0),c},clear(){const s=fe(this),r=s.size!==0,o=s.clear();return r&&ss(s,"clear",void 0,void 0),o}}),["keys","values","entries",Symbol.iterator].forEach(s=>{n[s]=Cv(s,e,t)}),n}function Hf(e,t){const n=Pv(e,t);return(i,s,r)=>s==="__v_isReactive"?!e:s==="__v_isReadonly"?e:s==="__v_raw"?i:Reflect.get(de(n,s)&&s in i?n:i,s,r)}const Lv={get:Hf(!1,!1)},Dv={get:Hf(!1,!0)},Iv={get:Hf(!0,!1)};const Rg=new WeakMap,Cg=new WeakMap,Pg=new WeakMap,Uv=new WeakMap;function Nv(e){switch(e){case"Object":case"Array":return 1;case"Map":case"Set":case"WeakMap":case"WeakSet":return 2;default:return 0}}function Fv(e){return e.__v_skip||!Object.isExtensible(e)?0:Nv(lv(e))}function Wf(e){return Ws(e)?e:Xf(e,!1,Av,Lv,Rg)}function Ov(e){return Xf(e,!1,Rv,Dv,Cg)}function lh(e){return Xf(e,!0,wv,Iv,Pg)}function Xf(e,t,n,i,s){if(!Ue(e)||e.__v_raw&&!(t&&e.__v_isReactive))return e;const r=Fv(e);if(r===0)return e;const o=s.get(e);if(o)return o;const a=new Proxy(e,r===2?i:n);return s.set(e,a),a}function uo(e){return Ws(e)?uo(e.__v_raw):!!(e&&e.__v_isReactive)}function Ws(e){return!!(e&&e.__v_isReadonly)}function xi(e){return!!(e&&e.__v_isShallow)}function qf(e){return e?!!e.__v_raw:!1}function fe(e){const t=e&&e.__v_raw;return t?fe(t):e}function Bv(e){return!de(e,"__v_skip")&&Object.isExtensible(e)&&dg(e,"__v_skip",!0),e}const ps=e=>Ue(e)?Wf(e):e,Da=e=>Ue(e)?lh(e):e;function pn(e){return e?e.__v_isRef===!0:!1}function ti(e){return Lg(e,!1)}function kv(e){return Lg(e,!0)}function Lg(e,t){return pn(e)?e:new zv(e,t)}class zv{constructor(t,n){this.dep=new Vf,this.__v_isRef=!0,this.__v_isShallow=!1,this._rawValue=n?t:fe(t),this._value=n?t:ps(t),this.__v_isShallow=n}get value(){return this.dep.track(),this._value}set value(t){const n=this._rawValue,i=this.__v_isShallow||xi(t)||Ws(t);t=i?t:fe(t),Vs(t,n)&&(this._rawValue=t,this._value=i?t:ps(t),this.dep.trigger())}}function Vv(e){return pn(e)?e.value:e}const Gv={get:(e,t,n)=>t==="__v_raw"?e:Vv(Reflect.get(e,t,n)),set:(e,t,n,i)=>{const s=e[t];return pn(s)&&!pn(n)?(s.value=n,!0):Reflect.set(e,t,n,i)}};function Dg(e){return uo(e)?e:new Proxy(e,Gv)}class Hv{constructor(t,n,i){this.fn=t,this.setter=n,this._value=void 0,this.dep=new Vf(this),this.__v_isRef=!0,this.deps=void 0,this.depsTail=void 0,this.flags=16,this.globalVersion=Pa-1,this.next=void 0,this.effect=this,this.__v_isReadonly=!n,this.isSSR=i}notify(){if(this.flags|=16,!(this.flags&8)&&Ae!==this)return vg(this,!0),!0}get value(){const t=this.dep.track();return yg(this),t&&(t.version=this.dep.version),this._value}set value(t){this.setter&&this.setter(t)}}function Wv(e,t,n=!1){let i,s;return Jt(e)?i=e:(i=e.get,s=e.set),new Hv(i,s,n)}const cl={},Ql=new WeakMap;let lr;function Xv(e,t=!1,n=lr){if(n){let i=Ql.get(n);i||Ql.set(n,i=[]),i.push(e)}}function qv(e,t,n=Ee){const{immediate:i,deep:s,once:r,scheduler:o,augmentJob:a,call:l}=n,c=E=>s?E:xi(E)||s===!1||s===0?rs(E,1):rs(E);let u,h,f,p,_=!1,M=!1;if(pn(e)?(h=()=>e.value,_=xi(e)):uo(e)?(h=()=>c(e),_=!0):$t(e)?(M=!0,_=e.some(E=>uo(E)||xi(E)),h=()=>e.map(E=>{if(pn(E))return E.value;if(uo(E))return c(E);if(Jt(E))return l?l(E,2):E()})):Jt(e)?t?h=l?()=>l(e,2):e:h=()=>{if(f){fs();try{f()}finally{ds()}}const E=lr;lr=u;try{return l?l(e,3,[p]):e(p)}finally{lr=E}}:h=Bi,t&&s){const E=h,w=s===!0?1/0:s;h=()=>rs(E(),w)}const g=xv(),d=()=>{u.stop(),g&&g.active&&If(g.effects,u)};if(r&&t){const E=t;t=(...w)=>{E(...w),d()}}let S=M?new Array(e.length).fill(cl):cl;const T=E=>{if(!(!(u.flags&1)||!u.dirty&&!E))if(t){const w=u.run();if(s||_||(M?w.some((R,L)=>Vs(R,S[L])):Vs(w,S))){f&&f();const R=lr;lr=u;try{const L=[w,S===cl?void 0:M&&S[0]===cl?[]:S,p];S=w,l?l(t,3,L):t(...L)}finally{lr=R}}}else u.run()};return a&&a(T),u=new _g(h),u.scheduler=o?()=>o(T,!1):T,p=E=>Xv(E,!1,u),f=u.onStop=()=>{const E=Ql.get(u);if(E){if(l)l(E,4);else for(const w of E)w();Ql.delete(u)}},t?i?T(!0):S=u.run():o?o(T.bind(null,!0),!0):u.run(),d.pause=u.pause.bind(u),d.resume=u.resume.bind(u),d.stop=d,d}function rs(e,t=1/0,n){if(t<=0||!Ue(e)||e.__v_skip||(n=n||new Map,(n.get(e)||0)>=t))return e;if(n.set(e,t),t--,pn(e))rs(e.value,t,n);else if($t(e))for(let i=0;i<e.length;i++)rs(e[i],t,n);else if(lg(e)||co(e))e.forEach(i=>{rs(i,t,n)});else if(hg(e)){for(const i in e)rs(e[i],t,n);for(const i of Object.getOwnPropertySymbols(e))Object.prototype.propertyIsEnumerable.call(e,i)&&rs(e[i],t,n)}return e}function Ya(e,t,n,i){try{return i?e(...i):e()}catch(s){Mc(s,t,n)}}function Gi(e,t,n,i){if(Jt(e)){const s=Ya(e,t,n,i);return s&&cg(s)&&s.catch(r=>{Mc(r,t,n)}),s}if($t(e)){const s=[];for(let r=0;r<e.length;r++)s.push(Gi(e[r],t,n,i));return s}}function Mc(e,t,n,i=!0){const s=t?t.vnode:null,{errorHandler:r,throwUnhandledErrorInProduction:o}=t&&t.appContext.config||Ee;if(t){let a=t.parent;const l=t.proxy,c=`https://vuejs.org/error-reference/#runtime-${n}`;for(;a;){const u=a.ec;if(u){for(let h=0;h<u.length;h++)if(u[h](e,l,c)===!1)return}a=a.parent}if(r){fs(),Ya(r,null,10,[e,l,c]),ds();return}}Yv(e,n,s,i,o)}function Yv(e,t,n,i=!0,s=!1){if(s)throw e;console.error(e)}const Sn=[];let Pi=-1;const ho=[];let Is=null,eo=0;const Ig=Promise.resolve();let tc=null;function jv(e){const t=tc||Ig;return e?t.then(this?e.bind(this):e):t}function Kv(e){let t=Pi+1,n=Sn.length;for(;t<n;){const i=t+n>>>1,s=Sn[i],r=Ia(s);r<e||r===e&&s.flags&2?t=i+1:n=i}return t}function Yf(e){if(!(e.flags&1)){const t=Ia(e),n=Sn[Sn.length-1];!n||!(e.flags&2)&&t>=Ia(n)?Sn.push(e):Sn.splice(Kv(t),0,e),e.flags|=1,Ug()}}function Ug(){tc||(tc=Ig.then(Fg))}function $v(e){$t(e)?ho.push(...e):Is&&e.id===-1?Is.splice(eo+1,0,e):e.flags&1||(ho.push(e),e.flags|=1),Ug()}function wp(e,t,n=Pi+1){for(;n<Sn.length;n++){const i=Sn[n];if(i&&i.flags&2){if(e&&i.id!==e.uid)continue;Sn.splice(n,1),n--,i.flags&4&&(i.flags&=-2),i(),i.flags&4||(i.flags&=-2)}}}function Ng(e){if(ho.length){const t=[...new Set(ho)].sort((n,i)=>Ia(n)-Ia(i));if(ho.length=0,Is){Is.push(...t);return}for(Is=t,eo=0;eo<Is.length;eo++){const n=Is[eo];n.flags&4&&(n.flags&=-2),n.flags&8||n(),n.flags&=-2}Is=null,eo=0}}const Ia=e=>e.id==null?e.flags&2?-1:1/0:e.id;function Fg(e){try{for(Pi=0;Pi<Sn.length;Pi++){const t=Sn[Pi];t&&!(t.flags&8)&&(t.flags&4&&(t.flags&=-2),Ya(t,t.i,t.i?15:14),t.flags&4||(t.flags&=-2))}}finally{for(;Pi<Sn.length;Pi++){const t=Sn[Pi];t&&(t.flags&=-2)}Pi=-1,Sn.length=0,Ng(),tc=null,(Sn.length||ho.length)&&Fg()}}let oi=null,Og=null;function ec(e){const t=oi;return oi=e,Og=e&&e.type.__scopeId||null,t}function Zv(e,t=oi,n){if(!t||e._n)return e;const i=(...s)=>{i._d&&Op(-1);const r=ec(t);let o;try{o=e(...s)}finally{ec(r),i._d&&Op(1)}return o};return i._n=!0,i._c=!0,i._d=!0,i}function Jv(e,t){if(oi===null)return e;const n=bc(oi),i=e.dirs||(e.dirs=[]);for(let s=0;s<t.length;s++){let[r,o,a,l=Ee]=t[s];r&&(Jt(r)&&(r={mounted:r,updated:r}),r.deep&&rs(o),i.push({dir:r,instance:n,value:o,oldValue:void 0,arg:a,modifiers:l}))}return e}function Qs(e,t,n,i){const s=e.dirs,r=t&&t.dirs;for(let o=0;o<s.length;o++){const a=s[o];r&&(a.oldValue=r[o].value);let l=a.dir[i];l&&(fs(),Gi(l,n,8,[e.el,a,e,t]),ds())}}function Qv(e,t){if(yn){let n=yn.provides;const i=yn.parent&&yn.parent.provides;i===n&&(n=yn.provides=Object.create(i)),n[e]=t}}function Vl(e,t,n=!1){const i=Z2();if(i||fo){let s=fo?fo._context.provides:i?i.parent==null||i.ce?i.vnode.appContext&&i.vnode.appContext.provides:i.parent.provides:void 0;if(s&&e in s)return s[e];if(arguments.length>1)return n&&Jt(t)?t.call(i&&i.proxy):t}}const t2=Symbol.for("v-scx"),e2=()=>Vl(t2);function ou(e,t,n){return Bg(e,t,n)}function Bg(e,t,n=Ee){const{immediate:i,deep:s,flush:r,once:o}=n,a=gn({},n),l=t&&i||!t&&r!=="post";let c;if(Na){if(r==="sync"){const p=e2();c=p.__watcherHandles||(p.__watcherHandles=[])}else if(!l){const p=()=>{};return p.stop=Bi,p.resume=Bi,p.pause=Bi,p}}const u=yn;a.call=(p,_,M)=>Gi(p,u,_,M);let h=!1;r==="post"?a.scheduler=p=>{Vn(p,u&&u.suspense)}:r!=="sync"&&(h=!0,a.scheduler=(p,_)=>{_?p():Yf(p)}),a.augmentJob=p=>{t&&(p.flags|=4),h&&(p.flags|=2,u&&(p.id=u.uid,p.i=u))};const f=qv(e,t,a);return Na&&(c?c.push(f):l&&f()),f}function n2(e,t,n){const i=this.proxy,s=$e(e)?e.includes(".")?kg(i,e):()=>i[e]:e.bind(i,i);let r;Jt(t)?r=t:(r=t.handler,n=t);const o=ja(this),a=Bg(s,r.bind(i),n);return o(),a}function kg(e,t){const n=t.split(".");return()=>{let i=e;for(let s=0;s<n.length&&i;s++)i=i[n[s]];return i}}const i2=Symbol("_vte"),s2=e=>e.__isTeleport,r2=Symbol("_leaveCb");function jf(e,t){e.shapeFlag&6&&e.component?(e.transition=t,jf(e.component.subTree,t)):e.shapeFlag&128?(e.ssContent.transition=t.clone(e.ssContent),e.ssFallback.transition=t.clone(e.ssFallback)):e.transition=t}function zg(e){e.ids=[e.ids[0]+e.ids[2]+++"-",0,0]}const nc=new WeakMap;function Sa(e,t,n,i,s=!1){if($t(e)){e.forEach((_,M)=>Sa(_,t&&($t(t)?t[M]:t),n,i,s));return}if(ya(i)&&!s){i.shapeFlag&512&&i.type.__asyncResolved&&i.component.subTree.component&&Sa(e,t,n,i.component.subTree);return}const r=i.shapeFlag&4?bc(i.component):i.el,o=s?null:r,{i:a,r:l}=e,c=t&&t.r,u=a.refs===Ee?a.refs={}:a.refs,h=a.setupState,f=fe(h),p=h===Ee?ag:_=>de(f,_);if(c!=null&&c!==l){if(Rp(t),$e(c))u[c]=null,p(c)&&(h[c]=null);else if(pn(c)){c.value=null;const _=t;_.k&&(u[_.k]=null)}}if(Jt(l))Ya(l,a,12,[o,u]);else{const _=$e(l),M=pn(l);if(_||M){const g=()=>{if(e.f){const d=_?p(l)?h[l]:u[l]:l.value;if(s)$t(d)&&If(d,r);else if($t(d))d.includes(r)||d.push(r);else if(_)u[l]=[r],p(l)&&(h[l]=u[l]);else{const S=[r];l.value=S,e.k&&(u[e.k]=S)}}else _?(u[l]=o,p(l)&&(h[l]=o)):M&&(l.value=o,e.k&&(u[e.k]=o))};if(o){const d=()=>{g(),nc.delete(e)};d.id=-1,nc.set(e,d),Vn(d,n)}else Rp(e),g()}}}function Rp(e){const t=nc.get(e);t&&(t.flags|=8,nc.delete(e))}vc().requestIdleCallback;vc().cancelIdleCallback;const ya=e=>!!e.type.__asyncLoader,Vg=e=>e.type.__isKeepAlive;function o2(e,t){Gg(e,"a",t)}function a2(e,t){Gg(e,"da",t)}function Gg(e,t,n=yn){const i=e.__wdc||(e.__wdc=()=>{let s=n;for(;s;){if(s.isDeactivated)return;s=s.parent}return e()});if(Sc(t,i,n),n){let s=n.parent;for(;s&&s.parent;)Vg(s.parent.vnode)&&l2(i,t,n,s),s=s.parent}}function l2(e,t,n,i){const s=Sc(t,e,i,!0);Kf(()=>{If(i[t],s)},n)}function Sc(e,t,n=yn,i=!1){if(n){const s=n[e]||(n[e]=[]),r=t.__weh||(t.__weh=(...o)=>{fs();const a=ja(n),l=Gi(t,n,e,o);return a(),ds(),l});return i?s.unshift(r):s.push(r),r}}const Es=e=>(t,n=yn)=>{(!Na||e==="sp")&&Sc(e,(...i)=>t(...i),n)},c2=Es("bm"),Hg=Es("m"),u2=Es("bu"),h2=Es("u"),f2=Es("bum"),Kf=Es("um"),d2=Es("sp"),p2=Es("rtg"),m2=Es("rtc");function g2(e,t=yn){Sc("ec",e,t)}const _2=Symbol.for("v-ndc"),ch=e=>e?u_(e)?bc(e):ch(e.parent):null,Ea=gn(Object.create(null),{$:e=>e,$el:e=>e.vnode.el,$data:e=>e.data,$props:e=>e.props,$attrs:e=>e.attrs,$slots:e=>e.slots,$refs:e=>e.refs,$parent:e=>ch(e.parent),$root:e=>ch(e.root),$host:e=>e.ce,$emit:e=>e.emit,$options:e=>Xg(e),$forceUpdate:e=>e.f||(e.f=()=>{Yf(e.update)}),$nextTick:e=>e.n||(e.n=jv.bind(e.proxy)),$watch:e=>n2.bind(e)}),au=(e,t)=>e!==Ee&&!e.__isScriptSetup&&de(e,t),x2={get({_:e},t){if(t==="__v_skip")return!0;const{ctx:n,setupState:i,data:s,props:r,accessCache:o,type:a,appContext:l}=e;if(t[0]!=="$"){const f=o[t];if(f!==void 0)switch(f){case 1:return i[t];case 2:return s[t];case 4:return n[t];case 3:return r[t]}else{if(au(i,t))return o[t]=1,i[t];if(s!==Ee&&de(s,t))return o[t]=2,s[t];if(de(r,t))return o[t]=3,r[t];if(n!==Ee&&de(n,t))return o[t]=4,n[t];uh&&(o[t]=0)}}const c=Ea[t];let u,h;if(c)return t==="$attrs"&&fn(e.attrs,"get",""),c(e);if((u=a.__cssModules)&&(u=u[t]))return u;if(n!==Ee&&de(n,t))return o[t]=4,n[t];if(h=l.config.globalProperties,de(h,t))return h[t]},set({_:e},t,n){const{data:i,setupState:s,ctx:r}=e;return au(s,t)?(s[t]=n,!0):i!==Ee&&de(i,t)?(i[t]=n,!0):de(e.props,t)||t[0]==="$"&&t.slice(1)in e?!1:(r[t]=n,!0)},has({_:{data:e,setupState:t,accessCache:n,ctx:i,appContext:s,props:r,type:o}},a){let l;return!!(n[a]||e!==Ee&&a[0]!=="$"&&de(e,a)||au(t,a)||de(r,a)||de(i,a)||de(Ea,a)||de(s.config.globalProperties,a)||(l=o.__cssModules)&&l[a])},defineProperty(e,t,n){return n.get!=null?e._.accessCache[t]=0:de(n,"value")&&this.set(e,t,n.value,null),Reflect.defineProperty(e,t,n)}};function Cp(e){return $t(e)?e.reduce((t,n)=>(t[n]=null,t),{}):e}let uh=!0;function v2(e){const t=Xg(e),n=e.proxy,i=e.ctx;uh=!1,t.beforeCreate&&Pp(t.beforeCreate,e,"bc");const{data:s,computed:r,methods:o,watch:a,provide:l,inject:c,created:u,beforeMount:h,mounted:f,beforeUpdate:p,updated:_,activated:M,deactivated:g,beforeDestroy:d,beforeUnmount:S,destroyed:T,unmounted:E,render:w,renderTracked:R,renderTriggered:L,errorCaptured:O,serverPrefetch:v,expose:b,inheritAttrs:U,components:j,directives:q,filters:V}=t;if(c&&M2(c,i,null),o)for(const G in o){const tt=o[G];Jt(tt)&&(i[G]=tt.bind(n))}if(s){const G=s.call(n,n);Ue(G)&&(e.data=Wf(G))}if(uh=!0,r)for(const G in r){const tt=r[G],dt=Jt(tt)?tt.bind(n,n):Jt(tt.get)?tt.get.bind(n,n):Bi,ft=!Jt(tt)&&Jt(tt.set)?tt.set.bind(n):Bi,pt=Hl({get:dt,set:ft});Object.defineProperty(i,G,{enumerable:!0,configurable:!0,get:()=>pt.value,set:Bt=>pt.value=Bt})}if(a)for(const G in a)Wg(a[G],i,n,G);if(l){const G=Jt(l)?l.call(n):l;Reflect.ownKeys(G).forEach(tt=>{Qv(tt,G[tt])})}u&&Pp(u,e,"c");function $(G,tt){$t(tt)?tt.forEach(dt=>G(dt.bind(n))):tt&&G(tt.bind(n))}if($(c2,h),$(Hg,f),$(u2,p),$(h2,_),$(o2,M),$(a2,g),$(g2,O),$(m2,R),$(p2,L),$(f2,S),$(Kf,E),$(d2,v),$t(b))if(b.length){const G=e.exposed||(e.exposed={});b.forEach(tt=>{Object.defineProperty(G,tt,{get:()=>n[tt],set:dt=>n[tt]=dt,enumerable:!0})})}else e.exposed||(e.exposed={});w&&e.render===Bi&&(e.render=w),U!=null&&(e.inheritAttrs=U),j&&(e.components=j),q&&(e.directives=q),v&&zg(e)}function M2(e,t,n=Bi){$t(e)&&(e=hh(e));for(const i in e){const s=e[i];let r;Ue(s)?"default"in s?r=Vl(s.from||i,s.default,!0):r=Vl(s.from||i):r=Vl(s),pn(r)?Object.defineProperty(t,i,{enumerable:!0,configurable:!0,get:()=>r.value,set:o=>r.value=o}):t[i]=r}}function Pp(e,t,n){Gi($t(e)?e.map(i=>i.bind(t.proxy)):e.bind(t.proxy),t,n)}function Wg(e,t,n,i){let s=i.includes(".")?kg(n,i):()=>n[i];if($e(e)){const r=t[e];Jt(r)&&ou(s,r)}else if(Jt(e))ou(s,e.bind(n));else if(Ue(e))if($t(e))e.forEach(r=>Wg(r,t,n,i));else{const r=Jt(e.handler)?e.handler.bind(n):t[e.handler];Jt(r)&&ou(s,r,e)}}function Xg(e){const t=e.type,{mixins:n,extends:i}=t,{mixins:s,optionsCache:r,config:{optionMergeStrategies:o}}=e.appContext,a=r.get(t);let l;return a?l=a:!s.length&&!n&&!i?l=t:(l={},s.length&&s.forEach(c=>ic(l,c,o,!0)),ic(l,t,o)),Ue(t)&&r.set(t,l),l}function ic(e,t,n,i=!1){const{mixins:s,extends:r}=t;r&&ic(e,r,n,!0),s&&s.forEach(o=>ic(e,o,n,!0));for(const o in t)if(!(i&&o==="expose")){const a=S2[o]||n&&n[o];e[o]=a?a(e[o],t[o]):t[o]}return e}const S2={data:Lp,props:Dp,emits:Dp,methods:da,computed:da,beforeCreate:vn,created:vn,beforeMount:vn,mounted:vn,beforeUpdate:vn,updated:vn,beforeDestroy:vn,beforeUnmount:vn,destroyed:vn,unmounted:vn,activated:vn,deactivated:vn,errorCaptured:vn,serverPrefetch:vn,components:da,directives:da,watch:E2,provide:Lp,inject:y2};function Lp(e,t){return t?e?function(){return gn(Jt(e)?e.call(this,this):e,Jt(t)?t.call(this,this):t)}:t:e}function y2(e,t){return da(hh(e),hh(t))}function hh(e){if($t(e)){const t={};for(let n=0;n<e.length;n++)t[e[n]]=e[n];return t}return e}function vn(e,t){return e?[...new Set([].concat(e,t))]:t}function da(e,t){return e?gn(Object.create(null),e,t):t}function Dp(e,t){return e?$t(e)&&$t(t)?[...new Set([...e,...t])]:gn(Object.create(null),Cp(e),Cp(t??{})):t}function E2(e,t){if(!e)return t;if(!t)return e;const n=gn(Object.create(null),e);for(const i in t)n[i]=vn(e[i],t[i]);return n}function qg(){return{app:null,config:{isNativeTag:ag,performance:!1,globalProperties:{},optionMergeStrategies:{},errorHandler:void 0,warnHandler:void 0,compilerOptions:{}},mixins:[],components:{},directives:{},provides:Object.create(null),optionsCache:new WeakMap,propsCache:new WeakMap,emitsCache:new WeakMap}}let b2=0;function T2(e,t){return function(i,s=null){Jt(i)||(i=gn({},i)),s!=null&&!Ue(s)&&(s=null);const r=qg(),o=new WeakSet,a=[];let l=!1;const c=r.app={_uid:b2++,_component:i,_props:s,_container:null,_context:r,_instance:null,version:i3,get config(){return r.config},set config(u){},use(u,...h){return o.has(u)||(u&&Jt(u.install)?(o.add(u),u.install(c,...h)):Jt(u)&&(o.add(u),u(c,...h))),c},mixin(u){return r.mixins.includes(u)||r.mixins.push(u),c},component(u,h){return h?(r.components[u]=h,c):r.components[u]},directive(u,h){return h?(r.directives[u]=h,c):r.directives[u]},mount(u,h,f){if(!l){const p=c._ceVNode||ls(i,s);return p.appContext=r,f===!0?f="svg":f===!1&&(f=void 0),e(p,u,f),l=!0,c._container=u,u.__vue_app__=c,bc(p.component)}},onUnmount(u){a.push(u)},unmount(){l&&(Gi(a,c._instance,16),e(null,c._container),delete c._container.__vue_app__)},provide(u,h){return r.provides[u]=h,c},runWithContext(u){const h=fo;fo=c;try{return u()}finally{fo=h}}};return c}}let fo=null;const A2=(e,t)=>t==="modelValue"||t==="model-value"?e.modelModifiers:e[`${t}Modifiers`]||e[`${Hs(t)}Modifiers`]||e[`${Ar(t)}Modifiers`];function w2(e,t,...n){if(e.isUnmounted)return;const i=e.vnode.props||Ee;let s=n;const r=t.startsWith("update:"),o=r&&A2(i,t.slice(7));o&&(o.trim&&(s=n.map(u=>$e(u)?u.trim():u)),o.number&&(s=n.map(Nf)));let a,l=i[a=eu(t)]||i[a=eu(Hs(t))];!l&&r&&(l=i[a=eu(Ar(t))]),l&&Gi(l,e,6,s);const c=i[a+"Once"];if(c){if(!e.emitted)e.emitted={};else if(e.emitted[a])return;e.emitted[a]=!0,Gi(c,e,6,s)}}const R2=new WeakMap;function Yg(e,t,n=!1){const i=n?R2:t.emitsCache,s=i.get(e);if(s!==void 0)return s;const r=e.emits;let o={},a=!1;if(!Jt(e)){const l=c=>{const u=Yg(c,t,!0);u&&(a=!0,gn(o,u))};!n&&t.mixins.length&&t.mixins.forEach(l),e.extends&&l(e.extends),e.mixins&&e.mixins.forEach(l)}return!r&&!a?(Ue(e)&&i.set(e,null),null):($t(r)?r.forEach(l=>o[l]=null):gn(o,r),Ue(e)&&i.set(e,o),o)}function yc(e,t){return!e||!gc(t)?!1:(t=t.slice(2).replace(/Once$/,""),de(e,t[0].toLowerCase()+t.slice(1))||de(e,Ar(t))||de(e,t))}function Ip(e){const{type:t,vnode:n,proxy:i,withProxy:s,propsOptions:[r],slots:o,attrs:a,emit:l,render:c,renderCache:u,props:h,data:f,setupState:p,ctx:_,inheritAttrs:M}=e,g=ec(e);let d,S;try{if(n.shapeFlag&4){const E=s||i,w=E;d=Di(c.call(w,E,u,h,p,f,_)),S=a}else{const E=t;d=Di(E.length>1?E(h,{attrs:a,slots:o,emit:l}):E(h,null)),S=t.props?a:C2(a)}}catch(E){ba.length=0,Mc(E,e,1),d=ls(Xs)}let T=d;if(S&&M!==!1){const E=Object.keys(S),{shapeFlag:w}=T;E.length&&w&7&&(r&&E.some(Df)&&(S=P2(S,r)),T=vo(T,S,!1,!0))}return n.dirs&&(T=vo(T,null,!1,!0),T.dirs=T.dirs?T.dirs.concat(n.dirs):n.dirs),n.transition&&jf(T,n.transition),d=T,ec(g),d}const C2=e=>{let t;for(const n in e)(n==="class"||n==="style"||gc(n))&&((t||(t={}))[n]=e[n]);return t},P2=(e,t)=>{const n={};for(const i in e)(!Df(i)||!(i.slice(9)in t))&&(n[i]=e[i]);return n};function L2(e,t,n){const{props:i,children:s,component:r}=e,{props:o,children:a,patchFlag:l}=t,c=r.emitsOptions;if(t.dirs||t.transition)return!0;if(n&&l>=0){if(l&1024)return!0;if(l&16)return i?Up(i,o,c):!!o;if(l&8){const u=t.dynamicProps;for(let h=0;h<u.length;h++){const f=u[h];if(o[f]!==i[f]&&!yc(c,f))return!0}}}else return(s||a)&&(!a||!a.$stable)?!0:i===o?!1:i?o?Up(i,o,c):!0:!!o;return!1}function Up(e,t,n){const i=Object.keys(t);if(i.length!==Object.keys(e).length)return!0;for(let s=0;s<i.length;s++){const r=i[s];if(t[r]!==e[r]&&!yc(n,r))return!0}return!1}function D2({vnode:e,parent:t},n){for(;t;){const i=t.subTree;if(i.suspense&&i.suspense.activeBranch===e&&(i.el=e.el),i===e)(e=t.vnode).el=n,t=t.parent;else break}}const jg={},Kg=()=>Object.create(jg),$g=e=>Object.getPrototypeOf(e)===jg;function I2(e,t,n,i=!1){const s={},r=Kg();e.propsDefaults=Object.create(null),Zg(e,t,s,r);for(const o in e.propsOptions[0])o in s||(s[o]=void 0);n?e.props=i?s:Ov(s):e.type.props?e.props=s:e.props=r,e.attrs=r}function U2(e,t,n,i){const{props:s,attrs:r,vnode:{patchFlag:o}}=e,a=fe(s),[l]=e.propsOptions;let c=!1;if((i||o>0)&&!(o&16)){if(o&8){const u=e.vnode.dynamicProps;for(let h=0;h<u.length;h++){let f=u[h];if(yc(e.emitsOptions,f))continue;const p=t[f];if(l)if(de(r,f))p!==r[f]&&(r[f]=p,c=!0);else{const _=Hs(f);s[_]=fh(l,a,_,p,e,!1)}else p!==r[f]&&(r[f]=p,c=!0)}}}else{Zg(e,t,s,r)&&(c=!0);let u;for(const h in a)(!t||!de(t,h)&&((u=Ar(h))===h||!de(t,u)))&&(l?n&&(n[h]!==void 0||n[u]!==void 0)&&(s[h]=fh(l,a,h,void 0,e,!0)):delete s[h]);if(r!==a)for(const h in r)(!t||!de(t,h))&&(delete r[h],c=!0)}c&&ss(e.attrs,"set","")}function Zg(e,t,n,i){const[s,r]=e.propsOptions;let o=!1,a;if(t)for(let l in t){if(xa(l))continue;const c=t[l];let u;s&&de(s,u=Hs(l))?!r||!r.includes(u)?n[u]=c:(a||(a={}))[u]=c:yc(e.emitsOptions,l)||(!(l in i)||c!==i[l])&&(i[l]=c,o=!0)}if(r){const l=fe(n),c=a||Ee;for(let u=0;u<r.length;u++){const h=r[u];n[h]=fh(s,l,h,c[h],e,!de(c,h))}}return o}function fh(e,t,n,i,s,r){const o=e[n];if(o!=null){const a=de(o,"default");if(a&&i===void 0){const l=o.default;if(o.type!==Function&&!o.skipFactory&&Jt(l)){const{propsDefaults:c}=s;if(n in c)i=c[n];else{const u=ja(s);i=c[n]=l.call(null,t),u()}}else i=l;s.ce&&s.ce._setProp(n,i)}o[0]&&(r&&!a?i=!1:o[1]&&(i===""||i===Ar(n))&&(i=!0))}return i}const N2=new WeakMap;function Jg(e,t,n=!1){const i=n?N2:t.propsCache,s=i.get(e);if(s)return s;const r=e.props,o={},a=[];let l=!1;if(!Jt(e)){const u=h=>{l=!0;const[f,p]=Jg(h,t,!0);gn(o,f),p&&a.push(...p)};!n&&t.mixins.length&&t.mixins.forEach(u),e.extends&&u(e.extends),e.mixins&&e.mixins.forEach(u)}if(!r&&!l)return Ue(e)&&i.set(e,lo),lo;if($t(r))for(let u=0;u<r.length;u++){const h=Hs(r[u]);Np(h)&&(o[h]=Ee)}else if(r)for(const u in r){const h=Hs(u);if(Np(h)){const f=r[u],p=o[h]=$t(f)||Jt(f)?{type:f}:gn({},f),_=p.type;let M=!1,g=!0;if($t(_))for(let d=0;d<_.length;++d){const S=_[d],T=Jt(S)&&S.name;if(T==="Boolean"){M=!0;break}else T==="String"&&(g=!1)}else M=Jt(_)&&_.name==="Boolean";p[0]=M,p[1]=g,(M||de(p,"default"))&&a.push(h)}}const c=[o,a];return Ue(e)&&i.set(e,c),c}function Np(e){return e[0]!=="$"&&!xa(e)}const $f=e=>e==="_"||e==="_ctx"||e==="$stable",Zf=e=>$t(e)?e.map(Di):[Di(e)],F2=(e,t,n)=>{if(t._n)return t;const i=Zv((...s)=>Zf(t(...s)),n);return i._c=!1,i},Qg=(e,t,n)=>{const i=e._ctx;for(const s in e){if($f(s))continue;const r=e[s];if(Jt(r))t[s]=F2(s,r,i);else if(r!=null){const o=Zf(r);t[s]=()=>o}}},t_=(e,t)=>{const n=Zf(t);e.slots.default=()=>n},e_=(e,t,n)=>{for(const i in t)(n||!$f(i))&&(e[i]=t[i])},O2=(e,t,n)=>{const i=e.slots=Kg();if(e.vnode.shapeFlag&32){const s=t._;s?(e_(i,t,n),n&&dg(i,"_",s,!0)):Qg(t,i)}else t&&t_(e,t)},B2=(e,t,n)=>{const{vnode:i,slots:s}=e;let r=!0,o=Ee;if(i.shapeFlag&32){const a=t._;a?n&&a===1?r=!1:e_(s,t,n):(r=!t.$stable,Qg(t,s)),o=t}else t&&(t_(e,t),o={default:1});if(r)for(const a in s)!$f(a)&&o[a]==null&&delete s[a]},Vn=H2;function k2(e){return z2(e)}function z2(e,t){const n=vc();n.__VUE__=!0;const{insert:i,remove:s,patchProp:r,createElement:o,createText:a,createComment:l,setText:c,setElementText:u,parentNode:h,nextSibling:f,setScopeId:p=Bi,insertStaticContent:_}=e,M=(C,D,Y,z=null,N=null,I=null,A=void 0,rt=null,it=!!D.dynamicChildren)=>{if(C===D)return;C&&!ta(C,D)&&(z=ot(C),Bt(C,N,I,!0),C=null),D.patchFlag===-2&&(it=!1,D.dynamicChildren=null);const{type:et,ref:st,shapeFlag:x}=D;switch(et){case Ec:g(C,D,Y,z);break;case Xs:d(C,D,Y,z);break;case cu:C==null&&S(D,Y,z,A);break;case Li:j(C,D,Y,z,N,I,A,rt,it);break;default:x&1?w(C,D,Y,z,N,I,A,rt,it):x&6?q(C,D,Y,z,N,I,A,rt,it):(x&64||x&128)&&et.process(C,D,Y,z,N,I,A,rt,it,bt)}st!=null&&N?Sa(st,C&&C.ref,I,D||C,!D):st==null&&C&&C.ref!=null&&Sa(C.ref,null,I,C,!0)},g=(C,D,Y,z)=>{if(C==null)i(D.el=a(D.children),Y,z);else{const N=D.el=C.el;D.children!==C.children&&c(N,D.children)}},d=(C,D,Y,z)=>{C==null?i(D.el=l(D.children||""),Y,z):D.el=C.el},S=(C,D,Y,z)=>{[C.el,C.anchor]=_(C.children,D,Y,z,C.el,C.anchor)},T=({el:C,anchor:D},Y,z)=>{let N;for(;C&&C!==D;)N=f(C),i(C,Y,z),C=N;i(D,Y,z)},E=({el:C,anchor:D})=>{let Y;for(;C&&C!==D;)Y=f(C),s(C),C=Y;s(D)},w=(C,D,Y,z,N,I,A,rt,it)=>{if(D.type==="svg"?A="svg":D.type==="math"&&(A="mathml"),C==null)R(D,Y,z,N,I,A,rt,it);else{const et=C.el&&C.el._isVueCE?C.el:null;try{et&&et._beginPatch(),v(C,D,N,I,A,rt,it)}finally{et&&et._endPatch()}}},R=(C,D,Y,z,N,I,A,rt)=>{let it,et;const{props:st,shapeFlag:x,transition:m,dirs:P}=C;if(it=C.el=o(C.type,I,st&&st.is,st),x&8?u(it,C.children):x&16&&O(C.children,it,null,z,N,lu(C,I),A,rt),P&&Qs(C,null,z,"created"),L(it,C,C.scopeId,A,z),st){for(const J in st)J!=="value"&&!xa(J)&&r(it,J,null,st[J],I,z);"value"in st&&r(it,"value",null,st.value,I),(et=st.onVnodeBeforeMount)&&Ai(et,z,C)}P&&Qs(C,null,z,"beforeMount");const W=V2(N,m);W&&m.beforeEnter(it),i(it,D,Y),((et=st&&st.onVnodeMounted)||W||P)&&Vn(()=>{et&&Ai(et,z,C),W&&m.enter(it),P&&Qs(C,null,z,"mounted")},N)},L=(C,D,Y,z,N)=>{if(Y&&p(C,Y),z)for(let I=0;I<z.length;I++)p(C,z[I]);if(N){let I=N.subTree;if(D===I||r_(I.type)&&(I.ssContent===D||I.ssFallback===D)){const A=N.vnode;L(C,A,A.scopeId,A.slotScopeIds,N.parent)}}},O=(C,D,Y,z,N,I,A,rt,it=0)=>{for(let et=it;et<C.length;et++){const st=C[et]=rt?Ns(C[et]):Di(C[et]);M(null,st,D,Y,z,N,I,A,rt)}},v=(C,D,Y,z,N,I,A)=>{const rt=D.el=C.el;let{patchFlag:it,dynamicChildren:et,dirs:st}=D;it|=C.patchFlag&16;const x=C.props||Ee,m=D.props||Ee;let P;if(Y&&tr(Y,!1),(P=m.onVnodeBeforeUpdate)&&Ai(P,Y,D,C),st&&Qs(D,C,Y,"beforeUpdate"),Y&&tr(Y,!0),(x.innerHTML&&m.innerHTML==null||x.textContent&&m.textContent==null)&&u(rt,""),et?b(C.dynamicChildren,et,rt,Y,z,lu(D,N),I):A||tt(C,D,rt,null,Y,z,lu(D,N),I,!1),it>0){if(it&16)U(rt,x,m,Y,N);else if(it&2&&x.class!==m.class&&r(rt,"class",null,m.class,N),it&4&&r(rt,"style",x.style,m.style,N),it&8){const W=D.dynamicProps;for(let J=0;J<W.length;J++){const H=W[J],xt=x[H],ct=m[H];(ct!==xt||H==="value")&&r(rt,H,xt,ct,N,Y)}}it&1&&C.children!==D.children&&u(rt,D.children)}else!A&&et==null&&U(rt,x,m,Y,N);((P=m.onVnodeUpdated)||st)&&Vn(()=>{P&&Ai(P,Y,D,C),st&&Qs(D,C,Y,"updated")},z)},b=(C,D,Y,z,N,I,A)=>{for(let rt=0;rt<D.length;rt++){const it=C[rt],et=D[rt],st=it.el&&(it.type===Li||!ta(it,et)||it.shapeFlag&198)?h(it.el):Y;M(it,et,st,null,z,N,I,A,!0)}},U=(C,D,Y,z,N)=>{if(D!==Y){if(D!==Ee)for(const I in D)!xa(I)&&!(I in Y)&&r(C,I,D[I],null,N,z);for(const I in Y){if(xa(I))continue;const A=Y[I],rt=D[I];A!==rt&&I!=="value"&&r(C,I,rt,A,N,z)}"value"in Y&&r(C,"value",D.value,Y.value,N)}},j=(C,D,Y,z,N,I,A,rt,it)=>{const et=D.el=C?C.el:a(""),st=D.anchor=C?C.anchor:a("");let{patchFlag:x,dynamicChildren:m,slotScopeIds:P}=D;P&&(rt=rt?rt.concat(P):P),C==null?(i(et,Y,z),i(st,Y,z),O(D.children||[],Y,st,N,I,A,rt,it)):x>0&&x&64&&m&&C.dynamicChildren&&C.dynamicChildren.length===m.length?(b(C.dynamicChildren,m,Y,N,I,A,rt),(D.key!=null||N&&D===N.subTree)&&n_(C,D,!0)):tt(C,D,Y,st,N,I,A,rt,it)},q=(C,D,Y,z,N,I,A,rt,it)=>{D.slotScopeIds=rt,C==null?D.shapeFlag&512?N.ctx.activate(D,Y,z,A,it):V(D,Y,z,N,I,A,it):Q(C,D,it)},V=(C,D,Y,z,N,I,A)=>{const rt=C.component=$2(C,z,N);if(Vg(C)&&(rt.ctx.renderer=bt),J2(rt,!1,A),rt.asyncDep){if(N&&N.registerDep(rt,$,A),!C.el){const it=rt.subTree=ls(Xs);d(null,it,D,Y),C.placeholder=it.el}}else $(rt,C,D,Y,N,I,A)},Q=(C,D,Y)=>{const z=D.component=C.component;if(L2(C,D,Y))if(z.asyncDep&&!z.asyncResolved){G(z,D,Y);return}else z.next=D,z.update();else D.el=C.el,z.vnode=D},$=(C,D,Y,z,N,I,A)=>{const rt=()=>{if(C.isMounted){let{next:x,bu:m,u:P,parent:W,vnode:J}=C;{const Dt=i_(C);if(Dt){x&&(x.el=J.el,G(C,x,A)),Dt.asyncDep.then(()=>{C.isUnmounted||rt()});return}}let H=x,xt;tr(C,!1),x?(x.el=J.el,G(C,x,A)):x=J,m&&zl(m),(xt=x.props&&x.props.onVnodeBeforeUpdate)&&Ai(xt,W,x,J),tr(C,!0);const ct=Ip(C),At=C.subTree;C.subTree=ct,M(At,ct,h(At.el),ot(At),C,N,I),x.el=ct.el,H===null&&D2(C,ct.el),P&&Vn(P,N),(xt=x.props&&x.props.onVnodeUpdated)&&Vn(()=>Ai(xt,W,x,J),N)}else{let x;const{el:m,props:P}=D,{bm:W,m:J,parent:H,root:xt,type:ct}=C,At=ya(D);tr(C,!1),W&&zl(W),!At&&(x=P&&P.onVnodeBeforeMount)&&Ai(x,H,D),tr(C,!0);{xt.ce&&xt.ce._def.shadowRoot!==!1&&xt.ce._injectChildStyle(ct);const Dt=C.subTree=Ip(C);M(null,Dt,Y,z,C,N,I),D.el=Dt.el}if(J&&Vn(J,N),!At&&(x=P&&P.onVnodeMounted)){const Dt=D;Vn(()=>Ai(x,H,Dt),N)}(D.shapeFlag&256||H&&ya(H.vnode)&&H.vnode.shapeFlag&256)&&C.a&&Vn(C.a,N),C.isMounted=!0,D=Y=z=null}};C.scope.on();const it=C.effect=new _g(rt);C.scope.off();const et=C.update=it.run.bind(it),st=C.job=it.runIfDirty.bind(it);st.i=C,st.id=C.uid,it.scheduler=()=>Yf(st),tr(C,!0),et()},G=(C,D,Y)=>{D.component=C;const z=C.vnode.props;C.vnode=D,C.next=null,U2(C,D.props,z,Y),B2(C,D.children,Y),fs(),wp(C),ds()},tt=(C,D,Y,z,N,I,A,rt,it=!1)=>{const et=C&&C.children,st=C?C.shapeFlag:0,x=D.children,{patchFlag:m,shapeFlag:P}=D;if(m>0){if(m&128){ft(et,x,Y,z,N,I,A,rt,it);return}else if(m&256){dt(et,x,Y,z,N,I,A,rt,it);return}}P&8?(st&16&&nt(et,N,I),x!==et&&u(Y,x)):st&16?P&16?ft(et,x,Y,z,N,I,A,rt,it):nt(et,N,I,!0):(st&8&&u(Y,""),P&16&&O(x,Y,z,N,I,A,rt,it))},dt=(C,D,Y,z,N,I,A,rt,it)=>{C=C||lo,D=D||lo;const et=C.length,st=D.length,x=Math.min(et,st);let m;for(m=0;m<x;m++){const P=D[m]=it?Ns(D[m]):Di(D[m]);M(C[m],P,Y,null,N,I,A,rt,it)}et>st?nt(C,N,I,!0,!1,x):O(D,Y,z,N,I,A,rt,it,x)},ft=(C,D,Y,z,N,I,A,rt,it)=>{let et=0;const st=D.length;let x=C.length-1,m=st-1;for(;et<=x&&et<=m;){const P=C[et],W=D[et]=it?Ns(D[et]):Di(D[et]);if(ta(P,W))M(P,W,Y,null,N,I,A,rt,it);else break;et++}for(;et<=x&&et<=m;){const P=C[x],W=D[m]=it?Ns(D[m]):Di(D[m]);if(ta(P,W))M(P,W,Y,null,N,I,A,rt,it);else break;x--,m--}if(et>x){if(et<=m){const P=m+1,W=P<st?D[P].el:z;for(;et<=m;)M(null,D[et]=it?Ns(D[et]):Di(D[et]),Y,W,N,I,A,rt,it),et++}}else if(et>m)for(;et<=x;)Bt(C[et],N,I,!0),et++;else{const P=et,W=et,J=new Map;for(et=W;et<=m;et++){const vt=D[et]=it?Ns(D[et]):Di(D[et]);vt.key!=null&&J.set(vt.key,et)}let H,xt=0;const ct=m-W+1;let At=!1,Dt=0;const lt=new Array(ct);for(et=0;et<ct;et++)lt[et]=0;for(et=P;et<=x;et++){const vt=C[et];if(xt>=ct){Bt(vt,N,I,!0);continue}let wt;if(vt.key!=null)wt=J.get(vt.key);else for(H=W;H<=m;H++)if(lt[H-W]===0&&ta(vt,D[H])){wt=H;break}wt===void 0?Bt(vt,N,I,!0):(lt[wt-W]=et+1,wt>=Dt?Dt=wt:At=!0,M(vt,D[wt],Y,null,N,I,A,rt,it),xt++)}const gt=At?G2(lt):lo;for(H=gt.length-1,et=ct-1;et>=0;et--){const vt=W+et,wt=D[vt],mt=D[vt+1],Kt=vt+1<st?mt.el||s_(mt):z;lt[et]===0?M(null,wt,Y,Kt,N,I,A,rt,it):At&&(H<0||et!==gt[H]?pt(wt,Y,Kt,2):H--)}}},pt=(C,D,Y,z,N=null)=>{const{el:I,type:A,transition:rt,children:it,shapeFlag:et}=C;if(et&6){pt(C.component.subTree,D,Y,z);return}if(et&128){C.suspense.move(D,Y,z);return}if(et&64){A.move(C,D,Y,bt);return}if(A===Li){i(I,D,Y);for(let x=0;x<it.length;x++)pt(it[x],D,Y,z);i(C.anchor,D,Y);return}if(A===cu){T(C,D,Y);return}if(z!==2&&et&1&&rt)if(z===0)rt.beforeEnter(I),i(I,D,Y),Vn(()=>rt.enter(I),N);else{const{leave:x,delayLeave:m,afterLeave:P}=rt,W=()=>{C.ctx.isUnmounted?s(I):i(I,D,Y)},J=()=>{I._isLeaving&&I[r2](!0),x(I,()=>{W(),P&&P()})};m?m(I,W,J):J()}else i(I,D,Y)},Bt=(C,D,Y,z=!1,N=!1)=>{const{type:I,props:A,ref:rt,children:it,dynamicChildren:et,shapeFlag:st,patchFlag:x,dirs:m,cacheIndex:P}=C;if(x===-2&&(N=!1),rt!=null&&(fs(),Sa(rt,null,Y,C,!0),ds()),P!=null&&(D.renderCache[P]=void 0),st&256){D.ctx.deactivate(C);return}const W=st&1&&m,J=!ya(C);let H;if(J&&(H=A&&A.onVnodeBeforeUnmount)&&Ai(H,D,C),st&6)ie(C.component,Y,z);else{if(st&128){C.suspense.unmount(Y,z);return}W&&Qs(C,null,D,"beforeUnmount"),st&64?C.type.remove(C,D,Y,bt,z):et&&!et.hasOnce&&(I!==Li||x>0&&x&64)?nt(et,D,Y,!1,!0):(I===Li&&x&384||!N&&st&16)&&nt(it,D,Y),z&&qt(C)}(J&&(H=A&&A.onVnodeUnmounted)||W)&&Vn(()=>{H&&Ai(H,D,C),W&&Qs(C,null,D,"unmounted")},Y)},qt=C=>{const{type:D,el:Y,anchor:z,transition:N}=C;if(D===Li){pe(Y,z);return}if(D===cu){E(C);return}const I=()=>{s(Y),N&&!N.persisted&&N.afterLeave&&N.afterLeave()};if(C.shapeFlag&1&&N&&!N.persisted){const{leave:A,delayLeave:rt}=N,it=()=>A(Y,I);rt?rt(C.el,I,it):it()}else I()},pe=(C,D)=>{let Y;for(;C!==D;)Y=f(C),s(C),C=Y;s(D)},ie=(C,D,Y)=>{const{bum:z,scope:N,job:I,subTree:A,um:rt,m:it,a:et}=C;Fp(it),Fp(et),z&&zl(z),N.stop(),I&&(I.flags|=8,Bt(A,C,D,Y)),rt&&Vn(rt,D),Vn(()=>{C.isUnmounted=!0},D)},nt=(C,D,Y,z=!1,N=!1,I=0)=>{for(let A=I;A<C.length;A++)Bt(C[A],D,Y,z,N)},ot=C=>{if(C.shapeFlag&6)return ot(C.component.subTree);if(C.shapeFlag&128)return C.suspense.next();const D=f(C.anchor||C.el),Y=D&&D[i2];return Y?f(Y):D};let Et=!1;const Xt=(C,D,Y)=>{let z;C==null?D._vnode&&(Bt(D._vnode,null,null,!0),z=D._vnode.component):M(D._vnode||null,C,D,null,null,null,Y),D._vnode=C,Et||(Et=!0,wp(z),Ng(),Et=!1)},bt={p:M,um:Bt,m:pt,r:qt,mt:V,mc:O,pc:tt,pbc:b,n:ot,o:e};return{render:Xt,hydrate:void 0,createApp:T2(Xt)}}function lu({type:e,props:t},n){return n==="svg"&&e==="foreignObject"||n==="mathml"&&e==="annotation-xml"&&t&&t.encoding&&t.encoding.includes("html")?void 0:n}function tr({effect:e,job:t},n){n?(e.flags|=32,t.flags|=4):(e.flags&=-33,t.flags&=-5)}function V2(e,t){return(!e||e&&!e.pendingBranch)&&t&&!t.persisted}function n_(e,t,n=!1){const i=e.children,s=t.children;if($t(i)&&$t(s))for(let r=0;r<i.length;r++){const o=i[r];let a=s[r];a.shapeFlag&1&&!a.dynamicChildren&&((a.patchFlag<=0||a.patchFlag===32)&&(a=s[r]=Ns(s[r]),a.el=o.el),!n&&a.patchFlag!==-2&&n_(o,a)),a.type===Ec&&(a.patchFlag!==-1?a.el=o.el:a.__elIndex=r+(e.type===Li?1:0)),a.type===Xs&&!a.el&&(a.el=o.el)}}function G2(e){const t=e.slice(),n=[0];let i,s,r,o,a;const l=e.length;for(i=0;i<l;i++){const c=e[i];if(c!==0){if(s=n[n.length-1],e[s]<c){t[i]=s,n.push(i);continue}for(r=0,o=n.length-1;r<o;)a=r+o>>1,e[n[a]]<c?r=a+1:o=a;c<e[n[r]]&&(r>0&&(t[i]=n[r-1]),n[r]=i)}}for(r=n.length,o=n[r-1];r-- >0;)n[r]=o,o=t[o];return n}function i_(e){const t=e.subTree.component;if(t)return t.asyncDep&&!t.asyncResolved?t:i_(t)}function Fp(e){if(e)for(let t=0;t<e.length;t++)e[t].flags|=8}function s_(e){if(e.placeholder)return e.placeholder;const t=e.component;return t?s_(t.subTree):null}const r_=e=>e.__isSuspense;function H2(e,t){t&&t.pendingBranch?$t(e)?t.effects.push(...e):t.effects.push(e):$v(e)}const Li=Symbol.for("v-fgt"),Ec=Symbol.for("v-txt"),Xs=Symbol.for("v-cmt"),cu=Symbol.for("v-stc"),ba=[];let Wn=null;function Us(e=!1){ba.push(Wn=e?null:[])}function W2(){ba.pop(),Wn=ba[ba.length-1]||null}let Ua=1;function Op(e,t=!1){Ua+=e,e<0&&Wn&&t&&(Wn.hasOnce=!0)}function o_(e){return e.dynamicChildren=Ua>0?Wn||lo:null,W2(),Ua>0&&Wn&&Wn.push(e),e}function Ir(e,t,n,i,s,r){return o_(Vt(e,t,n,i,s,r,!0))}function a_(e,t,n,i,s){return o_(ls(e,t,n,i,s,!0))}function l_(e){return e?e.__v_isVNode===!0:!1}function ta(e,t){return e.type===t.type&&e.key===t.key}const c_=({key:e})=>e??null,Gl=({ref:e,ref_key:t,ref_for:n})=>(typeof e=="number"&&(e=""+e),e!=null?$e(e)||pn(e)||Jt(e)?{i:oi,r:e,k:t,f:!!n}:e:null);function Vt(e,t=null,n=null,i=0,s=null,r=e===Li?0:1,o=!1,a=!1){const l={__v_isVNode:!0,__v_skip:!0,type:e,props:t,key:t&&c_(t),ref:t&&Gl(t),scopeId:Og,slotScopeIds:null,children:n,component:null,suspense:null,ssContent:null,ssFallback:null,dirs:null,transition:null,el:null,anchor:null,target:null,targetStart:null,targetAnchor:null,staticCount:0,shapeFlag:r,patchFlag:i,dynamicProps:s,dynamicChildren:null,appContext:null,ctx:oi};return a?(Jf(l,n),r&128&&e.normalize(l)):n&&(l.shapeFlag|=$e(n)?8:16),Ua>0&&!o&&Wn&&(l.patchFlag>0||r&6)&&l.patchFlag!==32&&Wn.push(l),l}const ls=X2;function X2(e,t=null,n=null,i=0,s=null,r=!1){if((!e||e===_2)&&(e=Xs),l_(e)){const a=vo(e,t,!0);return n&&Jf(a,n),Ua>0&&!r&&Wn&&(a.shapeFlag&6?Wn[Wn.indexOf(e)]=a:Wn.push(a)),a.patchFlag=-2,a}if(n3(e)&&(e=e.__vccOpts),t){t=q2(t);let{class:a,style:l}=t;a&&!$e(a)&&(t.class=Of(a)),Ue(l)&&(qf(l)&&!$t(l)&&(l=gn({},l)),t.style=Ff(l))}const o=$e(e)?1:r_(e)?128:s2(e)?64:Ue(e)?4:Jt(e)?2:0;return Vt(e,t,n,i,s,o,r,!0)}function q2(e){return e?qf(e)||$g(e)?gn({},e):e:null}function vo(e,t,n=!1,i=!1){const{props:s,ref:r,patchFlag:o,children:a,transition:l}=e,c=t?Y2(s||{},t):s,u={__v_isVNode:!0,__v_skip:!0,type:e.type,props:c,key:c&&c_(c),ref:t&&t.ref?n&&r?$t(r)?r.concat(Gl(t)):[r,Gl(t)]:Gl(t):r,scopeId:e.scopeId,slotScopeIds:e.slotScopeIds,children:a,target:e.target,targetStart:e.targetStart,targetAnchor:e.targetAnchor,staticCount:e.staticCount,shapeFlag:e.shapeFlag,patchFlag:t&&e.type!==Li?o===-1?16:o|16:o,dynamicProps:e.dynamicProps,dynamicChildren:e.dynamicChildren,appContext:e.appContext,dirs:e.dirs,transition:l,component:e.component,suspense:e.suspense,ssContent:e.ssContent&&vo(e.ssContent),ssFallback:e.ssFallback&&vo(e.ssFallback),placeholder:e.placeholder,el:e.el,anchor:e.anchor,ctx:e.ctx,ce:e.ce};return l&&i&&jf(u,l.clone(u)),u}function no(e=" ",t=0){return ls(Ec,null,e,t)}function uu(e="",t=!1){return t?(Us(),a_(Xs,null,e)):ls(Xs,null,e)}function Di(e){return e==null||typeof e=="boolean"?ls(Xs):$t(e)?ls(Li,null,e.slice()):l_(e)?Ns(e):ls(Ec,null,String(e))}function Ns(e){return e.el===null&&e.patchFlag!==-1||e.memo?e:vo(e)}function Jf(e,t){let n=0;const{shapeFlag:i}=e;if(t==null)t=null;else if($t(t))n=16;else if(typeof t=="object")if(i&65){const s=t.default;s&&(s._c&&(s._d=!1),Jf(e,s()),s._c&&(s._d=!0));return}else{n=32;const s=t._;!s&&!$g(t)?t._ctx=oi:s===3&&oi&&(oi.slots._===1?t._=1:(t._=2,e.patchFlag|=1024))}else Jt(t)?(t={default:t,_ctx:oi},n=32):(t=String(t),i&64?(n=16,t=[no(t)]):n=8);e.children=t,e.shapeFlag|=n}function Y2(...e){const t={};for(let n=0;n<e.length;n++){const i=e[n];for(const s in i)if(s==="class")t.class!==i.class&&(t.class=Of([t.class,i.class]));else if(s==="style")t.style=Ff([t.style,i.style]);else if(gc(s)){const r=t[s],o=i[s];o&&r!==o&&!($t(r)&&r.includes(o))&&(t[s]=r?[].concat(r,o):o)}else s!==""&&(t[s]=i[s])}return t}function Ai(e,t,n,i=null){Gi(e,t,7,[n,i])}const j2=qg();let K2=0;function $2(e,t,n){const i=e.type,s=(t?t.appContext:e.appContext)||j2,r={uid:K2++,vnode:e,type:i,parent:t,appContext:s,root:null,next:null,subTree:null,effect:null,update:null,job:null,scope:new _v(!0),render:null,proxy:null,exposed:null,exposeProxy:null,withProxy:null,provides:t?t.provides:Object.create(s.provides),ids:t?t.ids:["",0,0],accessCache:null,renderCache:[],components:null,directives:null,propsOptions:Jg(i,s),emitsOptions:Yg(i,s),emit:null,emitted:null,propsDefaults:Ee,inheritAttrs:i.inheritAttrs,ctx:Ee,data:Ee,props:Ee,attrs:Ee,slots:Ee,refs:Ee,setupState:Ee,setupContext:null,suspense:n,suspenseId:n?n.pendingId:0,asyncDep:null,asyncResolved:!1,isMounted:!1,isUnmounted:!1,isDeactivated:!1,bc:null,c:null,bm:null,m:null,bu:null,u:null,um:null,bum:null,da:null,a:null,rtg:null,rtc:null,ec:null,sp:null};return r.ctx={_:r},r.root=t?t.root:r,r.emit=w2.bind(null,r),e.ce&&e.ce(r),r}let yn=null;const Z2=()=>yn||oi;let sc,dh;{const e=vc(),t=(n,i)=>{let s;return(s=e[n])||(s=e[n]=[]),s.push(i),r=>{s.length>1?s.forEach(o=>o(r)):s[0](r)}};sc=t("__VUE_INSTANCE_SETTERS__",n=>yn=n),dh=t("__VUE_SSR_SETTERS__",n=>Na=n)}const ja=e=>{const t=yn;return sc(e),e.scope.on(),()=>{e.scope.off(),sc(t)}},Bp=()=>{yn&&yn.scope.off(),sc(null)};function u_(e){return e.vnode.shapeFlag&4}let Na=!1;function J2(e,t=!1,n=!1){t&&dh(t);const{props:i,children:s}=e.vnode,r=u_(e);I2(e,i,r,t),O2(e,s,n||t);const o=r?Q2(e,t):void 0;return t&&dh(!1),o}function Q2(e,t){const n=e.type;e.accessCache=Object.create(null),e.proxy=new Proxy(e.ctx,x2);const{setup:i}=n;if(i){fs();const s=e.setupContext=i.length>1?e3(e):null,r=ja(e),o=Ya(i,e,0,[e.props,s]),a=cg(o);if(ds(),r(),(a||e.sp)&&!ya(e)&&zg(e),a){if(o.then(Bp,Bp),t)return o.then(l=>{kp(e,l)}).catch(l=>{Mc(l,e,0)});e.asyncDep=o}else kp(e,o)}else h_(e)}function kp(e,t,n){Jt(t)?e.type.__ssrInlineRender?e.ssrRender=t:e.render=t:Ue(t)&&(e.setupState=Dg(t)),h_(e)}function h_(e,t,n){const i=e.type;e.render||(e.render=i.render||Bi);{const s=ja(e);fs();try{v2(e)}finally{ds(),s()}}}const t3={get(e,t){return fn(e,"get",""),e[t]}};function e3(e){const t=n=>{e.exposed=n||{}};return{attrs:new Proxy(e.attrs,t3),slots:e.slots,emit:e.emit,expose:t}}function bc(e){return e.exposed?e.exposeProxy||(e.exposeProxy=new Proxy(Dg(Bv(e.exposed)),{get(t,n){if(n in t)return t[n];if(n in Ea)return Ea[n](e)},has(t,n){return n in t||n in Ea}})):e.proxy}function n3(e){return Jt(e)&&"__vccOpts"in e}const Hl=(e,t)=>Wv(e,t,Na),i3="3.5.27";let ph;const zp=typeof window<"u"&&window.trustedTypes;if(zp)try{ph=zp.createPolicy("vue",{createHTML:e=>e})}catch{}const f_=ph?e=>ph.createHTML(e):e=>e,s3="http://www.w3.org/2000/svg",r3="http://www.w3.org/1998/Math/MathML",is=typeof document<"u"?document:null,Vp=is&&is.createElement("template"),o3={insert:(e,t,n)=>{t.insertBefore(e,n||null)},remove:e=>{const t=e.parentNode;t&&t.removeChild(e)},createElement:(e,t,n,i)=>{const s=t==="svg"?is.createElementNS(s3,e):t==="mathml"?is.createElementNS(r3,e):n?is.createElement(e,{is:n}):is.createElement(e);return e==="select"&&i&&i.multiple!=null&&s.setAttribute("multiple",i.multiple),s},createText:e=>is.createTextNode(e),createComment:e=>is.createComment(e),setText:(e,t)=>{e.nodeValue=t},setElementText:(e,t)=>{e.textContent=t},parentNode:e=>e.parentNode,nextSibling:e=>e.nextSibling,querySelector:e=>is.querySelector(e),setScopeId(e,t){e.setAttribute(t,"")},insertStaticContent(e,t,n,i,s,r){const o=n?n.previousSibling:t.lastChild;if(s&&(s===r||s.nextSibling))for(;t.insertBefore(s.cloneNode(!0),n),!(s===r||!(s=s.nextSibling)););else{Vp.innerHTML=f_(i==="svg"?`<svg>${e}</svg>`:i==="mathml"?`<math>${e}</math>`:e);const a=Vp.content;if(i==="svg"||i==="mathml"){const l=a.firstChild;for(;l.firstChild;)a.appendChild(l.firstChild);a.removeChild(l)}t.insertBefore(a,n)}return[o?o.nextSibling:t.firstChild,n?n.previousSibling:t.lastChild]}},a3=Symbol("_vtc");function l3(e,t,n){const i=e[a3];i&&(t=(t?[t,...i]:[...i]).join(" ")),t==null?e.removeAttribute("class"):n?e.setAttribute("class",t):e.className=t}const Gp=Symbol("_vod"),c3=Symbol("_vsh"),u3=Symbol(""),h3=/(?:^|;)\s*display\s*:/;function f3(e,t,n){const i=e.style,s=$e(n);let r=!1;if(n&&!s){if(t)if($e(t))for(const o of t.split(";")){const a=o.slice(0,o.indexOf(":")).trim();n[a]==null&&Wl(i,a,"")}else for(const o in t)n[o]==null&&Wl(i,o,"");for(const o in n)o==="display"&&(r=!0),Wl(i,o,n[o])}else if(s){if(t!==n){const o=i[u3];o&&(n+=";"+o),i.cssText=n,r=h3.test(n)}}else t&&e.removeAttribute("style");Gp in e&&(e[Gp]=r?i.display:"",e[c3]&&(i.display="none"))}const Hp=/\s*!important$/;function Wl(e,t,n){if($t(n))n.forEach(i=>Wl(e,t,i));else if(n==null&&(n=""),t.startsWith("--"))e.setProperty(t,n);else{const i=d3(e,t);Hp.test(n)?e.setProperty(Ar(i),n.replace(Hp,""),"important"):e[i]=n}}const Wp=["Webkit","Moz","ms"],hu={};function d3(e,t){const n=hu[t];if(n)return n;let i=Hs(t);if(i!=="filter"&&i in e)return hu[t]=i;i=fg(i);for(let s=0;s<Wp.length;s++){const r=Wp[s]+i;if(r in e)return hu[t]=r}return t}const Xp="http://www.w3.org/1999/xlink";function qp(e,t,n,i,s,r=gv(t)){i&&t.startsWith("xlink:")?n==null?e.removeAttributeNS(Xp,t.slice(6,t.length)):e.setAttributeNS(Xp,t,n):n==null||r&&!pg(n)?e.removeAttribute(t):e.setAttribute(t,r?"":Ks(n)?String(n):n)}function Yp(e,t,n,i,s){if(t==="innerHTML"||t==="textContent"){n!=null&&(e[t]=t==="innerHTML"?f_(n):n);return}const r=e.tagName;if(t==="value"&&r!=="PROGRESS"&&!r.includes("-")){const a=r==="OPTION"?e.getAttribute("value")||"":e.value,l=n==null?e.type==="checkbox"?"on":"":String(n);(a!==l||!("_value"in e))&&(e.value=l),n==null&&e.removeAttribute(t),e._value=n;return}let o=!1;if(n===""||n==null){const a=typeof e[t];a==="boolean"?n=pg(n):n==null&&a==="string"?(n="",o=!0):a==="number"&&(n=0,o=!0)}try{e[t]=n}catch{}o&&e.removeAttribute(s||t)}function io(e,t,n,i){e.addEventListener(t,n,i)}function p3(e,t,n,i){e.removeEventListener(t,n,i)}const jp=Symbol("_vei");function m3(e,t,n,i,s=null){const r=e[jp]||(e[jp]={}),o=r[t];if(i&&o)o.value=i;else{const[a,l]=g3(t);if(i){const c=r[t]=v3(i,s);io(e,a,c,l)}else o&&(p3(e,a,o,l),r[t]=void 0)}}const Kp=/(?:Once|Passive|Capture)$/;function g3(e){let t;if(Kp.test(e)){t={};let i;for(;i=e.match(Kp);)e=e.slice(0,e.length-i[0].length),t[i[0].toLowerCase()]=!0}return[e[2]===":"?e.slice(3):Ar(e.slice(2)),t]}let fu=0;const _3=Promise.resolve(),x3=()=>fu||(_3.then(()=>fu=0),fu=Date.now());function v3(e,t){const n=i=>{if(!i._vts)i._vts=Date.now();else if(i._vts<=n.attached)return;Gi(M3(i,n.value),t,5,[i])};return n.value=e,n.attached=x3(),n}function M3(e,t){if($t(t)){const n=e.stopImmediatePropagation;return e.stopImmediatePropagation=()=>{n.call(e),e._stopped=!0},t.map(i=>s=>!s._stopped&&i&&i(s))}else return t}const $p=e=>e.charCodeAt(0)===111&&e.charCodeAt(1)===110&&e.charCodeAt(2)>96&&e.charCodeAt(2)<123,S3=(e,t,n,i,s,r)=>{const o=s==="svg";t==="class"?l3(e,i,o):t==="style"?f3(e,n,i):gc(t)?Df(t)||m3(e,t,n,i,r):(t[0]==="."?(t=t.slice(1),!0):t[0]==="^"?(t=t.slice(1),!1):y3(e,t,i,o))?(Yp(e,t,i),!e.tagName.includes("-")&&(t==="value"||t==="checked"||t==="selected")&&qp(e,t,i,o,r,t!=="value")):e._isVueCE&&(/[A-Z]/.test(t)||!$e(i))?Yp(e,Hs(t),i,r,t):(t==="true-value"?e._trueValue=i:t==="false-value"&&(e._falseValue=i),qp(e,t,i,o))};function y3(e,t,n,i){if(i)return!!(t==="innerHTML"||t==="textContent"||t in e&&$p(t)&&Jt(n));if(t==="spellcheck"||t==="draggable"||t==="translate"||t==="autocorrect"||t==="sandbox"&&e.tagName==="IFRAME"||t==="form"||t==="list"&&e.tagName==="INPUT"||t==="type"&&e.tagName==="TEXTAREA")return!1;if(t==="width"||t==="height"){const s=e.tagName;if(s==="IMG"||s==="VIDEO"||s==="CANVAS"||s==="SOURCE")return!1}return $p(t)&&$e(n)?!1:t in e}const Zp=e=>{const t=e.props["onUpdate:modelValue"]||!1;return $t(t)?n=>zl(t,n):t};function E3(e){e.target.composing=!0}function Jp(e){const t=e.target;t.composing&&(t.composing=!1,t.dispatchEvent(new Event("input")))}const du=Symbol("_assign");function Qp(e,t,n){return t&&(e=e.trim()),n&&(e=Nf(e)),e}const b3={created(e,{modifiers:{lazy:t,trim:n,number:i}},s){e[du]=Zp(s);const r=i||s.props&&s.props.type==="number";io(e,t?"change":"input",o=>{o.target.composing||e[du](Qp(e.value,n,r))}),(n||r)&&io(e,"change",()=>{e.value=Qp(e.value,n,r)}),t||(io(e,"compositionstart",E3),io(e,"compositionend",Jp),io(e,"change",Jp))},mounted(e,{value:t}){e.value=t??""},beforeUpdate(e,{value:t,oldValue:n,modifiers:{lazy:i,trim:s,number:r}},o){if(e[du]=Zp(o),e.composing)return;const a=(r||e.type==="number")&&!/^0\d/.test(e.value)?Nf(e.value):e.value,l=t??"";a!==l&&(document.activeElement===e&&e.type!=="range"&&(i&&t===n||s&&e.value.trim()===l)||(e.value=l))}},T3=gn({patchProp:S3},o3);let tm;function A3(){return tm||(tm=k2(T3))}const w3=((...e)=>{const t=A3().createApp(...e),{mount:n}=t;return t.mount=i=>{const s=C3(i);if(!s)return;const r=t._component;!Jt(r)&&!r.render&&!r.template&&(r.template=s.innerHTML),s.nodeType===1&&(s.textContent="");const o=n(s,!1,R3(s));return s instanceof Element&&(s.removeAttribute("v-cloak"),s.setAttribute("data-v-app","")),o},t});function R3(e){if(e instanceof SVGElement)return"svg";if(typeof MathMLElement=="function"&&e instanceof MathMLElement)return"mathml"}function C3(e){return $e(e)?document.querySelector(e):e}const Qf="182",po={ROTATE:0,DOLLY:1,PAN:2},ro={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},P3=0,em=1,L3=2,Xl=1,D3=2,pa=3,qs=0,Dn=1,Ui=2,cs=0,mo=1,mh=2,nm=3,im=4,I3=5,ur=100,U3=101,N3=102,F3=103,O3=104,B3=200,k3=201,z3=202,V3=203,gh=204,_h=205,G3=206,H3=207,W3=208,X3=209,q3=210,Y3=211,j3=212,K3=213,$3=214,xh=0,vh=1,Mh=2,Mo=3,Sh=4,yh=5,Eh=6,bh=7,d_=0,Z3=1,J3=2,ki=0,p_=1,m_=2,g_=3,__=4,x_=5,v_=6,M_=7,S_=300,yr=301,So=302,Th=303,Ah=304,Tc=306,wh=1e3,as=1001,Rh=1002,on=1003,Q3=1004,ul=1005,dn=1006,pu=1007,fr=1008,Hn=1009,y_=1010,E_=1011,Fa=1012,td=1013,Hi=1014,Ni=1015,ms=1016,ed=1017,nd=1018,Oa=1020,b_=35902,T_=35899,A_=1021,w_=1022,gi=1023,gs=1026,dr=1027,R_=1028,id=1029,yo=1030,sd=1031,rd=1033,ql=33776,Yl=33777,jl=33778,Kl=33779,Ch=35840,Ph=35841,Lh=35842,Dh=35843,Ih=36196,Uh=37492,Nh=37496,Fh=37488,Oh=37489,Bh=37490,kh=37491,zh=37808,Vh=37809,Gh=37810,Hh=37811,Wh=37812,Xh=37813,qh=37814,Yh=37815,jh=37816,Kh=37817,$h=37818,Zh=37819,Jh=37820,Qh=37821,tf=36492,ef=36494,nf=36495,sf=36283,rf=36284,of=36285,af=36286,tM=3200,C_=0,eM=1,Bs="",Ln="srgb",Eo="srgb-linear",rc="linear",_e="srgb",Ur=7680,sm=519,nM=512,iM=513,sM=514,od=515,rM=516,oM=517,ad=518,aM=519,lf=35044,rm="300 es",Fi=2e3,oc=2001;function P_(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function Ba(e){return document.createElementNS("http://www.w3.org/1999/xhtml",e)}function lM(){const e=Ba("canvas");return e.style.display="block",e}const om={};function ac(...e){const t="THREE."+e.shift();console.log(t,...e)}function Yt(...e){const t="THREE."+e.shift();console.warn(t,...e)}function oe(...e){const t="THREE."+e.shift();console.error(t,...e)}function ka(...e){const t=e.join(" ");t in om||(om[t]=!0,Yt(...e))}function cM(e,t,n){return new Promise(function(i,s){function r(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:s();break;case e.TIMEOUT_EXPIRED:setTimeout(r,n);break;default:i()}}setTimeout(r,n)})}class wr{addEventListener(t,n){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(n)===-1&&i[t].push(n)}hasEventListener(t,n){const i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(n)!==-1}removeEventListener(t,n){const i=this._listeners;if(i===void 0)return;const s=i[t];if(s!==void 0){const r=s.indexOf(n);r!==-1&&s.splice(r,1)}}dispatchEvent(t){const n=this._listeners;if(n===void 0)return;const i=n[t.type];if(i!==void 0){t.target=this;const s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}}const cn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let am=1234567;const Ta=Math.PI/180,za=180/Math.PI;function us(){const e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(cn[e&255]+cn[e>>8&255]+cn[e>>16&255]+cn[e>>24&255]+"-"+cn[t&255]+cn[t>>8&255]+"-"+cn[t>>16&15|64]+cn[t>>24&255]+"-"+cn[n&63|128]+cn[n>>8&255]+"-"+cn[n>>16&255]+cn[n>>24&255]+cn[i&255]+cn[i>>8&255]+cn[i>>16&255]+cn[i>>24&255]).toLowerCase()}function ne(e,t,n){return Math.max(t,Math.min(n,e))}function ld(e,t){return(e%t+t)%t}function uM(e,t,n,i,s){return i+(e-t)*(s-i)/(n-t)}function hM(e,t,n){return e!==t?(n-e)/(t-e):0}function Aa(e,t,n){return(1-n)*e+n*t}function fM(e,t,n,i){return Aa(e,t,1-Math.exp(-n*i))}function dM(e,t=1){return t-Math.abs(ld(e,t*2)-t)}function pM(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*(3-2*e))}function mM(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*e*(e*(e*6-15)+10))}function gM(e,t){return e+Math.floor(Math.random()*(t-e+1))}function _M(e,t){return e+Math.random()*(t-e)}function xM(e){return e*(.5-Math.random())}function vM(e){e!==void 0&&(am=e);let t=am+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function MM(e){return e*Ta}function SM(e){return e*za}function yM(e){return(e&e-1)===0&&e!==0}function EM(e){return Math.pow(2,Math.ceil(Math.log(e)/Math.LN2))}function bM(e){return Math.pow(2,Math.floor(Math.log(e)/Math.LN2))}function TM(e,t,n,i,s){const r=Math.cos,o=Math.sin,a=r(n/2),l=o(n/2),c=r((t+i)/2),u=o((t+i)/2),h=r((t-i)/2),f=o((t-i)/2),p=r((i-t)/2),_=o((i-t)/2);switch(s){case"XYX":e.set(a*u,l*h,l*f,a*c);break;case"YZY":e.set(l*f,a*u,l*h,a*c);break;case"ZXZ":e.set(l*h,l*f,a*u,a*c);break;case"XZX":e.set(a*u,l*_,l*p,a*c);break;case"YXY":e.set(l*p,a*u,l*_,a*c);break;case"ZYZ":e.set(l*_,l*p,a*u,a*c);break;default:Yt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function mi(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return e/4294967295;case Uint16Array:return e/65535;case Uint8Array:return e/255;case Int32Array:return Math.max(e/2147483647,-1);case Int16Array:return Math.max(e/32767,-1);case Int8Array:return Math.max(e/127,-1);default:throw new Error("Invalid component type.")}}function xe(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return Math.round(e*4294967295);case Uint16Array:return Math.round(e*65535);case Uint8Array:return Math.round(e*255);case Int32Array:return Math.round(e*2147483647);case Int16Array:return Math.round(e*32767);case Int8Array:return Math.round(e*127);default:throw new Error("Invalid component type.")}}const cf={DEG2RAD:Ta,RAD2DEG:za,generateUUID:us,clamp:ne,euclideanModulo:ld,mapLinear:uM,inverseLerp:hM,lerp:Aa,damp:fM,pingpong:dM,smoothstep:pM,smootherstep:mM,randInt:gM,randFloat:_M,randFloatSpread:xM,seededRandom:vM,degToRad:MM,radToDeg:SM,isPowerOfTwo:yM,ceilPowerOfTwo:EM,floorPowerOfTwo:bM,setQuaternionFromProperEuler:TM,normalize:xe,denormalize:mi};class Gt{constructor(t=0,n=0){Gt.prototype.isVector2=!0,this.x=t,this.y=n}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,n){return this.x=t,this.y=n,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const n=this.x,i=this.y,s=t.elements;return this.x=s[0]*n+s[3]*i+s[6],this.y=s[1]*n+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,n){return this.x=ne(this.x,t.x,n.x),this.y=ne(this.y,t.y,n.y),this}clampScalar(t,n){return this.x=ne(this.x,t,n),this.y=ne(this.y,t,n),this}clampLength(t,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ne(i,t,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const n=Math.sqrt(this.lengthSq()*t.lengthSq());if(n===0)return Math.PI/2;const i=this.dot(t)/n;return Math.acos(ne(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const n=this.x-t.x,i=this.y-t.y;return n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this}lerpVectors(t,n,i){return this.x=t.x+(n.x-t.x)*i,this.y=t.y+(n.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this}rotateAround(t,n){const i=Math.cos(n),s=Math.sin(n),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class _s{constructor(t=0,n=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=n,this._z=i,this._w=s}static slerpFlat(t,n,i,s,r,o,a){let l=i[s+0],c=i[s+1],u=i[s+2],h=i[s+3],f=r[o+0],p=r[o+1],_=r[o+2],M=r[o+3];if(a<=0){t[n+0]=l,t[n+1]=c,t[n+2]=u,t[n+3]=h;return}if(a>=1){t[n+0]=f,t[n+1]=p,t[n+2]=_,t[n+3]=M;return}if(h!==M||l!==f||c!==p||u!==_){let g=l*f+c*p+u*_+h*M;g<0&&(f=-f,p=-p,_=-_,M=-M,g=-g);let d=1-a;if(g<.9995){const S=Math.acos(g),T=Math.sin(S);d=Math.sin(d*S)/T,a=Math.sin(a*S)/T,l=l*d+f*a,c=c*d+p*a,u=u*d+_*a,h=h*d+M*a}else{l=l*d+f*a,c=c*d+p*a,u=u*d+_*a,h=h*d+M*a;const S=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=S,c*=S,u*=S,h*=S}}t[n]=l,t[n+1]=c,t[n+2]=u,t[n+3]=h}static multiplyQuaternionsFlat(t,n,i,s,r,o){const a=i[s],l=i[s+1],c=i[s+2],u=i[s+3],h=r[o],f=r[o+1],p=r[o+2],_=r[o+3];return t[n]=a*_+u*h+l*p-c*f,t[n+1]=l*_+u*f+c*h-a*p,t[n+2]=c*_+u*p+a*f-l*h,t[n+3]=u*_-a*h-l*f-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,n,i,s){return this._x=t,this._y=n,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,n=!0){const i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),u=a(s/2),h=a(r/2),f=l(i/2),p=l(s/2),_=l(r/2);switch(o){case"XYZ":this._x=f*u*h+c*p*_,this._y=c*p*h-f*u*_,this._z=c*u*_+f*p*h,this._w=c*u*h-f*p*_;break;case"YXZ":this._x=f*u*h+c*p*_,this._y=c*p*h-f*u*_,this._z=c*u*_-f*p*h,this._w=c*u*h+f*p*_;break;case"ZXY":this._x=f*u*h-c*p*_,this._y=c*p*h+f*u*_,this._z=c*u*_+f*p*h,this._w=c*u*h-f*p*_;break;case"ZYX":this._x=f*u*h-c*p*_,this._y=c*p*h+f*u*_,this._z=c*u*_-f*p*h,this._w=c*u*h+f*p*_;break;case"YZX":this._x=f*u*h+c*p*_,this._y=c*p*h+f*u*_,this._z=c*u*_-f*p*h,this._w=c*u*h-f*p*_;break;case"XZY":this._x=f*u*h-c*p*_,this._y=c*p*h-f*u*_,this._z=c*u*_+f*p*h,this._w=c*u*h+f*p*_;break;default:Yt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,n){const i=n/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const n=t.elements,i=n[0],s=n[4],r=n[8],o=n[1],a=n[5],l=n[9],c=n[2],u=n[6],h=n[10],f=i+a+h;if(f>0){const p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(u-l)*p,this._y=(r-c)*p,this._z=(o-s)*p}else if(i>a&&i>h){const p=2*Math.sqrt(1+i-a-h);this._w=(u-l)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+c)/p}else if(a>h){const p=2*Math.sqrt(1+a-i-h);this._w=(r-c)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(l+u)/p}else{const p=2*Math.sqrt(1+h-i-a);this._w=(o-s)/p,this._x=(r+c)/p,this._y=(l+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,n){let i=t.dot(n)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*n.z-t.z*n.y,this._y=t.z*n.x-t.x*n.z,this._z=t.x*n.y-t.y*n.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ne(this.dot(t),-1,1)))}rotateTowards(t,n){const i=this.angleTo(t);if(i===0)return this;const s=Math.min(1,n/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,n){const i=t._x,s=t._y,r=t._z,o=t._w,a=n._x,l=n._y,c=n._z,u=n._w;return this._x=i*u+o*a+s*c-r*l,this._y=s*u+o*l+r*a-i*c,this._z=r*u+o*c+i*l-s*a,this._w=o*u-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,n){if(n<=0)return this;if(n>=1)return this.copy(t);let i=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(i=-i,s=-s,r=-r,o=-o,a=-a);let l=1-n;if(a<.9995){const c=Math.acos(a),u=Math.sin(c);l=Math.sin(l*c)/u,n=Math.sin(n*c)/u,this._x=this._x*l+i*n,this._y=this._y*l+s*n,this._z=this._z*l+r*n,this._w=this._w*l+o*n,this._onChangeCallback()}else this._x=this._x*l+i*n,this._y=this._y*l+s*n,this._z=this._z*l+r*n,this._w=this._w*l+o*n,this.normalize();return this}slerpQuaternions(t,n,i){return this.copy(t).slerp(n,i)}random(){const t=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(n),r*Math.cos(n))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,n=0){return this._x=t[n],this._y=t[n+1],this._z=t[n+2],this._w=t[n+3],this._onChangeCallback(),this}toArray(t=[],n=0){return t[n]=this._x,t[n+1]=this._y,t[n+2]=this._z,t[n+3]=this._w,t}fromBufferAttribute(t,n){return this._x=t.getX(n),this._y=t.getY(n),this._z=t.getZ(n),this._w=t.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class B{constructor(t=0,n=0,i=0){B.prototype.isVector3=!0,this.x=t,this.y=n,this.z=i}set(t,n,i){return i===void 0&&(i=this.z),this.x=t,this.y=n,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this.z=t.z+n.z,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this.z+=t.z*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this.z=t.z-n.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,n){return this.x=t.x*n.x,this.y=t.y*n.y,this.z=t.z*n.z,this}applyEuler(t){return this.applyQuaternion(lm.setFromEuler(t))}applyAxisAngle(t,n){return this.applyQuaternion(lm.setFromAxisAngle(t,n))}applyMatrix3(t){const n=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*n+r[3]*i+r[6]*s,this.y=r[1]*n+r[4]*i+r[7]*s,this.z=r[2]*n+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const n=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*n+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*n+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*n+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*n+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){const n=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*i),u=2*(a*n-r*s),h=2*(r*i-o*n);return this.x=n+l*c+o*h-a*u,this.y=i+l*u+a*c-r*h,this.z=s+l*h+r*u-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const n=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*n+r[4]*i+r[8]*s,this.y=r[1]*n+r[5]*i+r[9]*s,this.z=r[2]*n+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,n){return this.x=ne(this.x,t.x,n.x),this.y=ne(this.y,t.y,n.y),this.z=ne(this.z,t.z,n.z),this}clampScalar(t,n){return this.x=ne(this.x,t,n),this.y=ne(this.y,t,n),this.z=ne(this.z,t,n),this}clampLength(t,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ne(i,t,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this.z+=(t.z-this.z)*n,this}lerpVectors(t,n,i){return this.x=t.x+(n.x-t.x)*i,this.y=t.y+(n.y-t.y)*i,this.z=t.z+(n.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,n){const i=t.x,s=t.y,r=t.z,o=n.x,a=n.y,l=n.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(t){const n=t.lengthSq();if(n===0)return this.set(0,0,0);const i=t.dot(this)/n;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return mu.copy(this).projectOnVector(t),this.sub(mu)}reflect(t){return this.sub(mu.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const n=Math.sqrt(this.lengthSq()*t.lengthSq());if(n===0)return Math.PI/2;const i=this.dot(t)/n;return Math.acos(ne(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const n=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return n*n+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,n,i){const s=Math.sin(n)*t;return this.x=s*Math.sin(i),this.y=Math.cos(n)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,n,i){return this.x=t*Math.sin(n),this.y=i,this.z=t*Math.cos(n),this}setFromMatrixPosition(t){const n=t.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(t){const n=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=n,this.y=i,this.z=s,this}setFromMatrixColumn(t,n){return this.fromArray(t.elements,n*4)}setFromMatrix3Column(t,n){return this.fromArray(t.elements,n*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this.z=t[n+2],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t[n+2]=this.z,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this.z=t.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,n=Math.random()*2-1,i=Math.sqrt(1-n*n);return this.x=i*Math.cos(t),this.y=n,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const mu=new B,lm=new _s;class Zt{constructor(t,n,i,s,r,o,a,l,c){Zt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,n,i,s,r,o,a,l,c)}set(t,n,i,s,r,o,a,l,c){const u=this.elements;return u[0]=t,u[1]=s,u[2]=a,u[3]=n,u[4]=r,u[5]=l,u[6]=i,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const n=this.elements,i=t.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],this}extractBasis(t,n,i){return t.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const n=t.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,n){const i=t.elements,s=n.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],u=i[4],h=i[7],f=i[2],p=i[5],_=i[8],M=s[0],g=s[3],d=s[6],S=s[1],T=s[4],E=s[7],w=s[2],R=s[5],L=s[8];return r[0]=o*M+a*S+l*w,r[3]=o*g+a*T+l*R,r[6]=o*d+a*E+l*L,r[1]=c*M+u*S+h*w,r[4]=c*g+u*T+h*R,r[7]=c*d+u*E+h*L,r[2]=f*M+p*S+_*w,r[5]=f*g+p*T+_*R,r[8]=f*d+p*E+_*L,this}multiplyScalar(t){const n=this.elements;return n[0]*=t,n[3]*=t,n[6]*=t,n[1]*=t,n[4]*=t,n[7]*=t,n[2]*=t,n[5]*=t,n[8]*=t,this}determinant(){const t=this.elements,n=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8];return n*o*u-n*a*c-i*r*u+i*a*l+s*r*c-s*o*l}invert(){const t=this.elements,n=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],h=u*o-a*c,f=a*l-u*r,p=c*r-o*l,_=n*h+i*f+s*p;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);const M=1/_;return t[0]=h*M,t[1]=(s*c-u*i)*M,t[2]=(a*i-s*o)*M,t[3]=f*M,t[4]=(u*n-s*l)*M,t[5]=(s*r-a*n)*M,t[6]=p*M,t[7]=(i*l-c*n)*M,t[8]=(o*n-i*r)*M,this}transpose(){let t;const n=this.elements;return t=n[1],n[1]=n[3],n[3]=t,t=n[2],n[2]=n[6],n[6]=t,t=n[5],n[5]=n[7],n[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const n=this.elements;return t[0]=n[0],t[1]=n[3],t[2]=n[6],t[3]=n[1],t[4]=n[4],t[5]=n[7],t[6]=n[2],t[7]=n[5],t[8]=n[8],this}setUvTransform(t,n,i,s,r,o,a){const l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+n,0,0,1),this}scale(t,n){return this.premultiply(gu.makeScale(t,n)),this}rotate(t){return this.premultiply(gu.makeRotation(-t)),this}translate(t,n){return this.premultiply(gu.makeTranslation(t,n)),this}makeTranslation(t,n){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,n,0,0,1),this}makeRotation(t){const n=Math.cos(t),i=Math.sin(t);return this.set(n,-i,0,i,n,0,0,0,1),this}makeScale(t,n){return this.set(t,0,0,0,n,0,0,0,1),this}equals(t){const n=this.elements,i=t.elements;for(let s=0;s<9;s++)if(n[s]!==i[s])return!1;return!0}fromArray(t,n=0){for(let i=0;i<9;i++)this.elements[i]=t[i+n];return this}toArray(t=[],n=0){const i=this.elements;return t[n]=i[0],t[n+1]=i[1],t[n+2]=i[2],t[n+3]=i[3],t[n+4]=i[4],t[n+5]=i[5],t[n+6]=i[6],t[n+7]=i[7],t[n+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const gu=new Zt,cm=new Zt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),um=new Zt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function AM(){const e={enabled:!0,workingColorSpace:Eo,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===_e&&(s.r=hs(s.r),s.g=hs(s.g),s.b=hs(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===_e&&(s.r=go(s.r),s.g=go(s.g),s.b=go(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Bs?rc:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return ka("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),e.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return ka("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),e.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],i=[.3127,.329];return e.define({[Eo]:{primaries:t,whitePoint:i,transfer:rc,toXYZ:cm,fromXYZ:um,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:Ln},outputColorSpaceConfig:{drawingBufferColorSpace:Ln}},[Ln]:{primaries:t,whitePoint:i,transfer:_e,toXYZ:cm,fromXYZ:um,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:Ln}}}),e}const ae=AM();function hs(e){return e<.04045?e*.0773993808:Math.pow(e*.9478672986+.0521327014,2.4)}function go(e){return e<.0031308?e*12.92:1.055*Math.pow(e,.41666)-.055}let Nr;class wM{static getDataURL(t,n="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Nr===void 0&&(Nr=Ba("canvas")),Nr.width=t.width,Nr.height=t.height;const s=Nr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=Nr}return i.toDataURL(n)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const n=Ba("canvas");n.width=t.width,n.height=t.height;const i=n.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=hs(r[o]/255)*255;return i.putImageData(s,0,0),n}else if(t.data){const n=t.data.slice(0);for(let i=0;i<n.length;i++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[i]=Math.floor(hs(n[i]/255)*255):n[i]=hs(n[i]);return{data:n,width:t.width,height:t.height}}else return Yt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let RM=0;class cd{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:RM++}),this.uuid=us(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const n=this.data;return typeof HTMLVideoElement<"u"&&n instanceof HTMLVideoElement?t.set(n.videoWidth,n.videoHeight,0):typeof VideoFrame<"u"&&n instanceof VideoFrame?t.set(n.displayHeight,n.displayWidth,0):n!==null?t.set(n.width,n.height,n.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const n=t===void 0||typeof t=="string";if(!n&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(_u(s[o].image)):r.push(_u(s[o]))}else r=_u(s);i.url=r}return n||(t.images[this.uuid]=i),i}}function _u(e){return typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap?wM.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(Yt("Texture: Unable to serialize Texture."),{})}let CM=0;const xu=new B;class an extends wr{constructor(t=an.DEFAULT_IMAGE,n=an.DEFAULT_MAPPING,i=as,s=as,r=dn,o=fr,a=gi,l=Hn,c=an.DEFAULT_ANISOTROPY,u=Bs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:CM++}),this.uuid=us(),this.name="",this.source=new cd(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Gt(0,0),this.repeat=new Gt(1,1),this.center=new Gt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Zt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(xu).x}get height(){return this.source.getSize(xu).y}get depth(){return this.source.getSize(xu).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,n){this.updateRanges.push({start:t,count:n})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const n in t){const i=t[n];if(i===void 0){Yt(`Texture.setValues(): parameter '${n}' has value of undefined.`);continue}const s=this[n];if(s===void 0){Yt(`Texture.setValues(): property '${n}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[n]=i}}toJSON(t){const n=t===void 0||typeof t=="string";if(!n&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),n||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==S_)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case wh:t.x=t.x-Math.floor(t.x);break;case as:t.x=t.x<0?0:1;break;case Rh:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case wh:t.y=t.y-Math.floor(t.y);break;case as:t.y=t.y<0?0:1;break;case Rh:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}an.DEFAULT_IMAGE=null;an.DEFAULT_MAPPING=S_;an.DEFAULT_ANISOTROPY=1;class Be{constructor(t=0,n=0,i=0,s=1){Be.prototype.isVector4=!0,this.x=t,this.y=n,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,n,i,s){return this.x=t,this.y=n,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this.z=t.z+n.z,this.w=t.w+n.w,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this.z+=t.z*n,this.w+=t.w*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this.z=t.z-n.z,this.w=t.w-n.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const n=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*n+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*n+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*n+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*n+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const n=Math.sqrt(1-t.w*t.w);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let n,i,s,r;const l=t.elements,c=l[0],u=l[4],h=l[8],f=l[1],p=l[5],_=l[9],M=l[2],g=l[6],d=l[10];if(Math.abs(u-f)<.01&&Math.abs(h-M)<.01&&Math.abs(_-g)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+M)<.1&&Math.abs(_+g)<.1&&Math.abs(c+p+d-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;const T=(c+1)/2,E=(p+1)/2,w=(d+1)/2,R=(u+f)/4,L=(h+M)/4,O=(_+g)/4;return T>E&&T>w?T<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(T),s=R/i,r=L/i):E>w?E<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(E),i=R/s,r=O/s):w<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),i=L/r,s=O/r),this.set(i,s,r,n),this}let S=Math.sqrt((g-_)*(g-_)+(h-M)*(h-M)+(f-u)*(f-u));return Math.abs(S)<.001&&(S=1),this.x=(g-_)/S,this.y=(h-M)/S,this.z=(f-u)/S,this.w=Math.acos((c+p+d-1)/2),this}setFromMatrixPosition(t){const n=t.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this.w=n[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,n){return this.x=ne(this.x,t.x,n.x),this.y=ne(this.y,t.y,n.y),this.z=ne(this.z,t.z,n.z),this.w=ne(this.w,t.w,n.w),this}clampScalar(t,n){return this.x=ne(this.x,t,n),this.y=ne(this.y,t,n),this.z=ne(this.z,t,n),this.w=ne(this.w,t,n),this}clampLength(t,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ne(i,t,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this.z+=(t.z-this.z)*n,this.w+=(t.w-this.w)*n,this}lerpVectors(t,n,i){return this.x=t.x+(n.x-t.x)*i,this.y=t.y+(n.y-t.y)*i,this.z=t.z+(n.z-t.z)*i,this.w=t.w+(n.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this.z=t[n+2],this.w=t[n+3],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t[n+2]=this.z,t[n+3]=this.w,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this.z=t.getZ(n),this.w=t.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class PM extends wr{constructor(t=1,n=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:dn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=t,this.height=n,this.depth=i.depth,this.scissor=new Be(0,0,t,n),this.scissorTest=!1,this.viewport=new Be(0,0,t,n);const s={width:t,height:n,depth:i.depth},r=new an(s);this.textures=[];const o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(t={}){const n={minFilter:dn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(n.mapping=t.mapping),t.wrapS!==void 0&&(n.wrapS=t.wrapS),t.wrapT!==void 0&&(n.wrapT=t.wrapT),t.wrapR!==void 0&&(n.wrapR=t.wrapR),t.magFilter!==void 0&&(n.magFilter=t.magFilter),t.minFilter!==void 0&&(n.minFilter=t.minFilter),t.format!==void 0&&(n.format=t.format),t.type!==void 0&&(n.type=t.type),t.anisotropy!==void 0&&(n.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(n.colorSpace=t.colorSpace),t.flipY!==void 0&&(n.flipY=t.flipY),t.generateMipmaps!==void 0&&(n.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(n.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(n)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,n,i=1){if(this.width!==t||this.height!==n||this.depth!==i){this.width=t,this.height=n,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=n,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,n),this.scissor.set(0,0,t,n)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,i=t.textures.length;n<i;n++){this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;const s=Object.assign({},t.textures[n].image);this.textures[n].source=new cd(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class zi extends PM{constructor(t=1,n=1,i={}){super(t,n,i),this.isWebGLRenderTarget=!0}}class L_ extends an{constructor(t=null,n=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:n,height:i,depth:s},this.magFilter=on,this.minFilter=on,this.wrapR=as,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class LM extends an{constructor(t=null,n=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:n,height:i,depth:s},this.magFilter=on,this.minFilter=on,this.wrapR=as,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ka{constructor(t=new B(1/0,1/0,1/0),n=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=n}set(t,n){return this.min.copy(t),this.max.copy(n),this}setFromArray(t){this.makeEmpty();for(let n=0,i=t.length;n<i;n+=3)this.expandByPoint(fi.fromArray(t,n));return this}setFromBufferAttribute(t){this.makeEmpty();for(let n=0,i=t.count;n<i;n++)this.expandByPoint(fi.fromBufferAttribute(t,n));return this}setFromPoints(t){this.makeEmpty();for(let n=0,i=t.length;n<i;n++)this.expandByPoint(t[n]);return this}setFromCenterAndSize(t,n){const i=fi.copy(n).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,n=!1){return this.makeEmpty(),this.expandByObject(t,n)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,n=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const r=i.getAttribute("position");if(n===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,fi):fi.fromBufferAttribute(r,o),fi.applyMatrix4(t.matrixWorld),this.expandByPoint(fi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),hl.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),hl.copy(i.boundingBox)),hl.applyMatrix4(t.matrixWorld),this.union(hl)}const s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],n);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,n){return n.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,fi),fi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let n,i;return t.normal.x>0?(n=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(n=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(n+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(n+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(n+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(n+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),n<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ea),fl.subVectors(this.max,ea),Fr.subVectors(t.a,ea),Or.subVectors(t.b,ea),Br.subVectors(t.c,ea),bs.subVectors(Or,Fr),Ts.subVectors(Br,Or),er.subVectors(Fr,Br);let n=[0,-bs.z,bs.y,0,-Ts.z,Ts.y,0,-er.z,er.y,bs.z,0,-bs.x,Ts.z,0,-Ts.x,er.z,0,-er.x,-bs.y,bs.x,0,-Ts.y,Ts.x,0,-er.y,er.x,0];return!vu(n,Fr,Or,Br,fl)||(n=[1,0,0,0,1,0,0,0,1],!vu(n,Fr,Or,Br,fl))?!1:(dl.crossVectors(bs,Ts),n=[dl.x,dl.y,dl.z],vu(n,Fr,Or,Br,fl))}clampPoint(t,n){return n.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,fi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(fi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ji[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ji[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ji[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ji[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ji[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ji[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ji[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ji[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ji),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const Ji=[new B,new B,new B,new B,new B,new B,new B,new B],fi=new B,hl=new Ka,Fr=new B,Or=new B,Br=new B,bs=new B,Ts=new B,er=new B,ea=new B,fl=new B,dl=new B,nr=new B;function vu(e,t,n,i,s){for(let r=0,o=e.length-3;r<=o;r+=3){nr.fromArray(e,r);const a=s.x*Math.abs(nr.x)+s.y*Math.abs(nr.y)+s.z*Math.abs(nr.z),l=t.dot(nr),c=n.dot(nr),u=i.dot(nr);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}const DM=new Ka,na=new B,Mu=new B;class ud{constructor(t=new B,n=-1){this.isSphere=!0,this.center=t,this.radius=n}set(t,n){return this.center.copy(t),this.radius=n,this}setFromPoints(t,n){const i=this.center;n!==void 0?i.copy(n):DM.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const n=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=n*n}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,n){const i=this.center.distanceToSquared(t);return n.copy(t),i>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;na.subVectors(t,this.center);const n=na.lengthSq();if(n>this.radius*this.radius){const i=Math.sqrt(n),s=(i-this.radius)*.5;this.center.addScaledVector(na,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Mu.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(na.copy(t.center).add(Mu)),this.expandByPoint(na.copy(t.center).sub(Mu))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const Qi=new B,Su=new B,pl=new B,As=new B,yu=new B,ml=new B,Eu=new B;class D_{constructor(t=new B,n=new B(0,0,-1)){this.origin=t,this.direction=n}set(t,n){return this.origin.copy(t),this.direction.copy(n),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,n){return n.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Qi)),this}closestPointToPoint(t,n){n.subVectors(t,this.origin);const i=n.dot(this.direction);return i<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const n=Qi.subVectors(t,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(t):(Qi.copy(this.origin).addScaledVector(this.direction,n),Qi.distanceToSquared(t))}distanceSqToSegment(t,n,i,s){Su.copy(t).add(n).multiplyScalar(.5),pl.copy(n).sub(t).normalize(),As.copy(this.origin).sub(Su);const r=t.distanceTo(n)*.5,o=-this.direction.dot(pl),a=As.dot(this.direction),l=-As.dot(pl),c=As.lengthSq(),u=Math.abs(1-o*o);let h,f,p,_;if(u>0)if(h=o*l-a,f=o*a-l,_=r*u,h>=0)if(f>=-_)if(f<=_){const M=1/u;h*=M,f*=M,p=h*(h+o*f+2*a)+f*(o*h+f+2*l)+c}else f=r,h=Math.max(0,-(o*f+a)),p=-h*h+f*(f+2*l)+c;else f=-r,h=Math.max(0,-(o*f+a)),p=-h*h+f*(f+2*l)+c;else f<=-_?(h=Math.max(0,-(-o*r+a)),f=h>0?-r:Math.min(Math.max(-r,-l),r),p=-h*h+f*(f+2*l)+c):f<=_?(h=0,f=Math.min(Math.max(-r,-l),r),p=f*(f+2*l)+c):(h=Math.max(0,-(o*r+a)),f=h>0?r:Math.min(Math.max(-r,-l),r),p=-h*h+f*(f+2*l)+c);else f=o>0?-r:r,h=Math.max(0,-(o*f+a)),p=-h*h+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Su).addScaledVector(pl,f),p}intersectSphere(t,n){Qi.subVectors(t.center,this.origin);const i=Qi.dot(this.direction),s=Qi.dot(Qi)-i*i,r=t.radius*t.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,n):this.at(a,n)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const n=t.normal.dot(this.direction);if(n===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/n;return i>=0?i:null}intersectPlane(t,n){const i=this.distanceToPlane(t);return i===null?null:this.at(i,n)}intersectsPlane(t){const n=t.distanceToPoint(this.origin);return n===0||t.normal.dot(this.direction)*n<0}intersectBox(t,n){let i,s,r,o,a,l;const c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return c>=0?(i=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(i=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),u>=0?(r=(t.min.y-f.y)*u,o=(t.max.y-f.y)*u):(r=(t.max.y-f.y)*u,o=(t.min.y-f.y)*u),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(t.min.z-f.z)*h,l=(t.max.z-f.z)*h):(a=(t.max.z-f.z)*h,l=(t.min.z-f.z)*h),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,n)}intersectsBox(t){return this.intersectBox(t,Qi)!==null}intersectTriangle(t,n,i,s,r){yu.subVectors(n,t),ml.subVectors(i,t),Eu.crossVectors(yu,ml);let o=this.direction.dot(Eu),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;As.subVectors(this.origin,t);const l=a*this.direction.dot(ml.crossVectors(As,ml));if(l<0)return null;const c=a*this.direction.dot(yu.cross(As));if(c<0||l+c>o)return null;const u=-a*As.dot(Eu);return u<0?null:this.at(u/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class De{constructor(t,n,i,s,r,o,a,l,c,u,h,f,p,_,M,g){De.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,n,i,s,r,o,a,l,c,u,h,f,p,_,M,g)}set(t,n,i,s,r,o,a,l,c,u,h,f,p,_,M,g){const d=this.elements;return d[0]=t,d[4]=n,d[8]=i,d[12]=s,d[1]=r,d[5]=o,d[9]=a,d[13]=l,d[2]=c,d[6]=u,d[10]=h,d[14]=f,d[3]=p,d[7]=_,d[11]=M,d[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new De().fromArray(this.elements)}copy(t){const n=this.elements,i=t.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],n[9]=i[9],n[10]=i[10],n[11]=i[11],n[12]=i[12],n[13]=i[13],n[14]=i[14],n[15]=i[15],this}copyPosition(t){const n=this.elements,i=t.elements;return n[12]=i[12],n[13]=i[13],n[14]=i[14],this}setFromMatrix3(t){const n=t.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(t,n,i){return this.determinant()===0?(t.set(1,0,0),n.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,n,i){return this.set(t.x,n.x,i.x,0,t.y,n.y,i.y,0,t.z,n.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinant()===0)return this.identity();const n=this.elements,i=t.elements,s=1/kr.setFromMatrixColumn(t,0).length(),r=1/kr.setFromMatrixColumn(t,1).length(),o=1/kr.setFromMatrixColumn(t,2).length();return n[0]=i[0]*s,n[1]=i[1]*s,n[2]=i[2]*s,n[3]=0,n[4]=i[4]*r,n[5]=i[5]*r,n[6]=i[6]*r,n[7]=0,n[8]=i[8]*o,n[9]=i[9]*o,n[10]=i[10]*o,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(t){const n=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){const f=o*u,p=o*h,_=a*u,M=a*h;n[0]=l*u,n[4]=-l*h,n[8]=c,n[1]=p+_*c,n[5]=f-M*c,n[9]=-a*l,n[2]=M-f*c,n[6]=_+p*c,n[10]=o*l}else if(t.order==="YXZ"){const f=l*u,p=l*h,_=c*u,M=c*h;n[0]=f+M*a,n[4]=_*a-p,n[8]=o*c,n[1]=o*h,n[5]=o*u,n[9]=-a,n[2]=p*a-_,n[6]=M+f*a,n[10]=o*l}else if(t.order==="ZXY"){const f=l*u,p=l*h,_=c*u,M=c*h;n[0]=f-M*a,n[4]=-o*h,n[8]=_+p*a,n[1]=p+_*a,n[5]=o*u,n[9]=M-f*a,n[2]=-o*c,n[6]=a,n[10]=o*l}else if(t.order==="ZYX"){const f=o*u,p=o*h,_=a*u,M=a*h;n[0]=l*u,n[4]=_*c-p,n[8]=f*c+M,n[1]=l*h,n[5]=M*c+f,n[9]=p*c-_,n[2]=-c,n[6]=a*l,n[10]=o*l}else if(t.order==="YZX"){const f=o*l,p=o*c,_=a*l,M=a*c;n[0]=l*u,n[4]=M-f*h,n[8]=_*h+p,n[1]=h,n[5]=o*u,n[9]=-a*u,n[2]=-c*u,n[6]=p*h+_,n[10]=f-M*h}else if(t.order==="XZY"){const f=o*l,p=o*c,_=a*l,M=a*c;n[0]=l*u,n[4]=-h,n[8]=c*u,n[1]=f*h+M,n[5]=o*u,n[9]=p*h-_,n[2]=_*h-p,n[6]=a*u,n[10]=M*h+f}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(t){return this.compose(IM,t,UM)}lookAt(t,n,i){const s=this.elements;return Fn.subVectors(t,n),Fn.lengthSq()===0&&(Fn.z=1),Fn.normalize(),ws.crossVectors(i,Fn),ws.lengthSq()===0&&(Math.abs(i.z)===1?Fn.x+=1e-4:Fn.z+=1e-4,Fn.normalize(),ws.crossVectors(i,Fn)),ws.normalize(),gl.crossVectors(Fn,ws),s[0]=ws.x,s[4]=gl.x,s[8]=Fn.x,s[1]=ws.y,s[5]=gl.y,s[9]=Fn.y,s[2]=ws.z,s[6]=gl.z,s[10]=Fn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,n){const i=t.elements,s=n.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],u=i[1],h=i[5],f=i[9],p=i[13],_=i[2],M=i[6],g=i[10],d=i[14],S=i[3],T=i[7],E=i[11],w=i[15],R=s[0],L=s[4],O=s[8],v=s[12],b=s[1],U=s[5],j=s[9],q=s[13],V=s[2],Q=s[6],$=s[10],G=s[14],tt=s[3],dt=s[7],ft=s[11],pt=s[15];return r[0]=o*R+a*b+l*V+c*tt,r[4]=o*L+a*U+l*Q+c*dt,r[8]=o*O+a*j+l*$+c*ft,r[12]=o*v+a*q+l*G+c*pt,r[1]=u*R+h*b+f*V+p*tt,r[5]=u*L+h*U+f*Q+p*dt,r[9]=u*O+h*j+f*$+p*ft,r[13]=u*v+h*q+f*G+p*pt,r[2]=_*R+M*b+g*V+d*tt,r[6]=_*L+M*U+g*Q+d*dt,r[10]=_*O+M*j+g*$+d*ft,r[14]=_*v+M*q+g*G+d*pt,r[3]=S*R+T*b+E*V+w*tt,r[7]=S*L+T*U+E*Q+w*dt,r[11]=S*O+T*j+E*$+w*ft,r[15]=S*v+T*q+E*G+w*pt,this}multiplyScalar(t){const n=this.elements;return n[0]*=t,n[4]*=t,n[8]*=t,n[12]*=t,n[1]*=t,n[5]*=t,n[9]*=t,n[13]*=t,n[2]*=t,n[6]*=t,n[10]*=t,n[14]*=t,n[3]*=t,n[7]*=t,n[11]*=t,n[15]*=t,this}determinant(){const t=this.elements,n=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],u=t[2],h=t[6],f=t[10],p=t[14],_=t[3],M=t[7],g=t[11],d=t[15],S=l*p-c*f,T=a*p-c*h,E=a*f-l*h,w=o*p-c*u,R=o*f-l*u,L=o*h-a*u;return n*(M*S-g*T+d*E)-i*(_*S-g*w+d*R)+s*(_*T-M*w+d*L)-r*(_*E-M*R+g*L)}transpose(){const t=this.elements;let n;return n=t[1],t[1]=t[4],t[4]=n,n=t[2],t[2]=t[8],t[8]=n,n=t[6],t[6]=t[9],t[9]=n,n=t[3],t[3]=t[12],t[12]=n,n=t[7],t[7]=t[13],t[13]=n,n=t[11],t[11]=t[14],t[14]=n,this}setPosition(t,n,i){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=n,s[14]=i),this}invert(){const t=this.elements,n=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],h=t[9],f=t[10],p=t[11],_=t[12],M=t[13],g=t[14],d=t[15],S=h*g*c-M*f*c+M*l*p-a*g*p-h*l*d+a*f*d,T=_*f*c-u*g*c-_*l*p+o*g*p+u*l*d-o*f*d,E=u*M*c-_*h*c+_*a*p-o*M*p-u*a*d+o*h*d,w=_*h*l-u*M*l-_*a*f+o*M*f+u*a*g-o*h*g,R=n*S+i*T+s*E+r*w;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const L=1/R;return t[0]=S*L,t[1]=(M*f*r-h*g*r-M*s*p+i*g*p+h*s*d-i*f*d)*L,t[2]=(a*g*r-M*l*r+M*s*c-i*g*c-a*s*d+i*l*d)*L,t[3]=(h*l*r-a*f*r-h*s*c+i*f*c+a*s*p-i*l*p)*L,t[4]=T*L,t[5]=(u*g*r-_*f*r+_*s*p-n*g*p-u*s*d+n*f*d)*L,t[6]=(_*l*r-o*g*r-_*s*c+n*g*c+o*s*d-n*l*d)*L,t[7]=(o*f*r-u*l*r+u*s*c-n*f*c-o*s*p+n*l*p)*L,t[8]=E*L,t[9]=(_*h*r-u*M*r-_*i*p+n*M*p+u*i*d-n*h*d)*L,t[10]=(o*M*r-_*a*r+_*i*c-n*M*c-o*i*d+n*a*d)*L,t[11]=(u*a*r-o*h*r-u*i*c+n*h*c+o*i*p-n*a*p)*L,t[12]=w*L,t[13]=(u*M*s-_*h*s+_*i*f-n*M*f-u*i*g+n*h*g)*L,t[14]=(_*a*s-o*M*s-_*i*l+n*M*l+o*i*g-n*a*g)*L,t[15]=(o*h*s-u*a*s+u*i*l-n*h*l-o*i*f+n*a*f)*L,this}scale(t){const n=this.elements,i=t.x,s=t.y,r=t.z;return n[0]*=i,n[4]*=s,n[8]*=r,n[1]*=i,n[5]*=s,n[9]*=r,n[2]*=i,n[6]*=s,n[10]*=r,n[3]*=i,n[7]*=s,n[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,n=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(n,i,s))}makeTranslation(t,n,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,n,0,0,1,i,0,0,0,1),this}makeRotationX(t){const n=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,n,-i,0,0,i,n,0,0,0,0,1),this}makeRotationY(t){const n=Math.cos(t),i=Math.sin(t);return this.set(n,0,i,0,0,1,0,0,-i,0,n,0,0,0,0,1),this}makeRotationZ(t){const n=Math.cos(t),i=Math.sin(t);return this.set(n,-i,0,0,i,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,n){const i=Math.cos(n),s=Math.sin(n),r=1-i,o=t.x,a=t.y,l=t.z,c=r*o,u=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,u*a+i,u*l-s*o,0,c*l-s*a,u*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(t,n,i){return this.set(t,0,0,0,0,n,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,n,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,n,s,1,0,0,0,0,1),this}compose(t,n,i){const s=this.elements,r=n._x,o=n._y,a=n._z,l=n._w,c=r+r,u=o+o,h=a+a,f=r*c,p=r*u,_=r*h,M=o*u,g=o*h,d=a*h,S=l*c,T=l*u,E=l*h,w=i.x,R=i.y,L=i.z;return s[0]=(1-(M+d))*w,s[1]=(p+E)*w,s[2]=(_-T)*w,s[3]=0,s[4]=(p-E)*R,s[5]=(1-(f+d))*R,s[6]=(g+S)*R,s[7]=0,s[8]=(_+T)*L,s[9]=(g-S)*L,s[10]=(1-(f+M))*L,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,n,i){const s=this.elements;if(t.x=s[12],t.y=s[13],t.z=s[14],this.determinant()===0)return i.set(1,1,1),n.identity(),this;let r=kr.set(s[0],s[1],s[2]).length();const o=kr.set(s[4],s[5],s[6]).length(),a=kr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),di.copy(this);const c=1/r,u=1/o,h=1/a;return di.elements[0]*=c,di.elements[1]*=c,di.elements[2]*=c,di.elements[4]*=u,di.elements[5]*=u,di.elements[6]*=u,di.elements[8]*=h,di.elements[9]*=h,di.elements[10]*=h,n.setFromRotationMatrix(di),i.x=r,i.y=o,i.z=a,this}makePerspective(t,n,i,s,r,o,a=Fi,l=!1){const c=this.elements,u=2*r/(n-t),h=2*r/(i-s),f=(n+t)/(n-t),p=(i+s)/(i-s);let _,M;if(l)_=r/(o-r),M=o*r/(o-r);else if(a===Fi)_=-(o+r)/(o-r),M=-2*o*r/(o-r);else if(a===oc)_=-o/(o-r),M=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=h,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=_,c[14]=M,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,n,i,s,r,o,a=Fi,l=!1){const c=this.elements,u=2/(n-t),h=2/(i-s),f=-(n+t)/(n-t),p=-(i+s)/(i-s);let _,M;if(l)_=1/(o-r),M=o/(o-r);else if(a===Fi)_=-2/(o-r),M=-(o+r)/(o-r);else if(a===oc)_=-1/(o-r),M=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=h,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=_,c[14]=M,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const n=this.elements,i=t.elements;for(let s=0;s<16;s++)if(n[s]!==i[s])return!1;return!0}fromArray(t,n=0){for(let i=0;i<16;i++)this.elements[i]=t[i+n];return this}toArray(t=[],n=0){const i=this.elements;return t[n]=i[0],t[n+1]=i[1],t[n+2]=i[2],t[n+3]=i[3],t[n+4]=i[4],t[n+5]=i[5],t[n+6]=i[6],t[n+7]=i[7],t[n+8]=i[8],t[n+9]=i[9],t[n+10]=i[10],t[n+11]=i[11],t[n+12]=i[12],t[n+13]=i[13],t[n+14]=i[14],t[n+15]=i[15],t}}const kr=new B,di=new De,IM=new B(0,0,0),UM=new B(1,1,1),ws=new B,gl=new B,Fn=new B,hm=new De,fm=new _s;class Si{constructor(t=0,n=0,i=0,s=Si.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,n,i,s=this._order){return this._x=t,this._y=n,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,n=this._order,i=!0){const s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],u=s[9],h=s[2],f=s[6],p=s[10];switch(n){case"XYZ":this._y=Math.asin(ne(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ne(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(ne(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ne(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ne(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-ne(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,p),this._y=0);break;default:Yt("Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,n,i){return hm.makeRotationFromQuaternion(t),this.setFromRotationMatrix(hm,n,i)}setFromVector3(t,n=this._order){return this.set(t.x,t.y,t.z,n)}reorder(t){return fm.setFromEuler(this),this.setFromQuaternion(fm,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],n=0){return t[n]=this._x,t[n+1]=this._y,t[n+2]=this._z,t[n+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Si.DEFAULT_ORDER="XYZ";class I_{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let NM=0;const dm=new B,zr=new _s,ts=new De,_l=new B,ia=new B,FM=new B,OM=new _s,pm=new B(1,0,0),mm=new B(0,1,0),gm=new B(0,0,1),_m={type:"added"},BM={type:"removed"},Vr={type:"childadded",child:null},bu={type:"childremoved",child:null};class mn extends wr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:NM++}),this.uuid=us(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=mn.DEFAULT_UP.clone();const t=new B,n=new Si,i=new _s,s=new B(1,1,1);function r(){i.setFromEuler(n,!1)}function o(){n.setFromQuaternion(i,void 0,!1)}n._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new De},normalMatrix:{value:new Zt}}),this.matrix=new De,this.matrixWorld=new De,this.matrixAutoUpdate=mn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=mn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new I_,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,n){this.quaternion.setFromAxisAngle(t,n)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,n){return zr.setFromAxisAngle(t,n),this.quaternion.multiply(zr),this}rotateOnWorldAxis(t,n){return zr.setFromAxisAngle(t,n),this.quaternion.premultiply(zr),this}rotateX(t){return this.rotateOnAxis(pm,t)}rotateY(t){return this.rotateOnAxis(mm,t)}rotateZ(t){return this.rotateOnAxis(gm,t)}translateOnAxis(t,n){return dm.copy(t).applyQuaternion(this.quaternion),this.position.add(dm.multiplyScalar(n)),this}translateX(t){return this.translateOnAxis(pm,t)}translateY(t){return this.translateOnAxis(mm,t)}translateZ(t){return this.translateOnAxis(gm,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ts.copy(this.matrixWorld).invert())}lookAt(t,n,i){t.isVector3?_l.copy(t):_l.set(t,n,i);const s=this.parent;this.updateWorldMatrix(!0,!1),ia.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ts.lookAt(ia,_l,this.up):ts.lookAt(_l,ia,this.up),this.quaternion.setFromRotationMatrix(ts),s&&(ts.extractRotation(s.matrixWorld),zr.setFromRotationMatrix(ts),this.quaternion.premultiply(zr.invert()))}add(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return t===this?(oe("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(_m),Vr.child=t,this.dispatchEvent(Vr),Vr.child=null):oe("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const n=this.children.indexOf(t);return n!==-1&&(t.parent=null,this.children.splice(n,1),t.dispatchEvent(BM),bu.child=t,this.dispatchEvent(bu),bu.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ts.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ts.multiply(t.parent.matrixWorld)),t.applyMatrix4(ts),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(_m),Vr.child=t,this.dispatchEvent(Vr),Vr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,n){if(this[t]===n)return this;for(let i=0,s=this.children.length;i<s;i++){const o=this.children[i].getObjectByProperty(t,n);if(o!==void 0)return o}}getObjectsByProperty(t,n,i=[]){this[t]===n&&i.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,n,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ia,t,FM),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ia,OM,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const n=this.matrixWorld.elements;return t.set(n[8],n[9],n[10]).normalize()}raycast(){}traverse(t){t(this);const n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].traverseVisible(t)}traverseAncestors(t){const n=this.parent;n!==null&&(t(n),n.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].updateMatrixWorld(t)}updateWorldMatrix(t,n){const i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),n===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const n=t===void 0||typeof t=="string",i={};n&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const h=l[c];r(t.shapes,h)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];s.animations.push(r(t.animations,l))}}if(n){const a=o(t.geometries),l=o(t.materials),c=o(t.textures),u=o(t.images),h=o(t.shapes),f=o(t.skeletons),p=o(t.animations),_=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),f.length>0&&(i.skeletons=f),p.length>0&&(i.animations=p),_.length>0&&(i.nodes=_)}return i.object=s,i;function o(a){const l=[];for(const c in a){const u=a[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,n=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),n===!0)for(let i=0;i<t.children.length;i++){const s=t.children[i];this.add(s.clone())}return this}}mn.DEFAULT_UP=new B(0,1,0);mn.DEFAULT_MATRIX_AUTO_UPDATE=!0;mn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const pi=new B,es=new B,Tu=new B,ns=new B,Gr=new B,Hr=new B,xm=new B,Au=new B,wu=new B,Ru=new B,Cu=new Be,Pu=new Be,Lu=new Be;class ri{constructor(t=new B,n=new B,i=new B){this.a=t,this.b=n,this.c=i}static getNormal(t,n,i,s){s.subVectors(i,n),pi.subVectors(t,n),s.cross(pi);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,n,i,s,r){pi.subVectors(s,n),es.subVectors(i,n),Tu.subVectors(t,n);const o=pi.dot(pi),a=pi.dot(es),l=pi.dot(Tu),c=es.dot(es),u=es.dot(Tu),h=o*c-a*a;if(h===0)return r.set(0,0,0),null;const f=1/h,p=(c*l-a*u)*f,_=(o*u-a*l)*f;return r.set(1-p-_,_,p)}static containsPoint(t,n,i,s){return this.getBarycoord(t,n,i,s,ns)===null?!1:ns.x>=0&&ns.y>=0&&ns.x+ns.y<=1}static getInterpolation(t,n,i,s,r,o,a,l){return this.getBarycoord(t,n,i,s,ns)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ns.x),l.addScaledVector(o,ns.y),l.addScaledVector(a,ns.z),l)}static getInterpolatedAttribute(t,n,i,s,r,o){return Cu.setScalar(0),Pu.setScalar(0),Lu.setScalar(0),Cu.fromBufferAttribute(t,n),Pu.fromBufferAttribute(t,i),Lu.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Cu,r.x),o.addScaledVector(Pu,r.y),o.addScaledVector(Lu,r.z),o}static isFrontFacing(t,n,i,s){return pi.subVectors(i,n),es.subVectors(t,n),pi.cross(es).dot(s)<0}set(t,n,i){return this.a.copy(t),this.b.copy(n),this.c.copy(i),this}setFromPointsAndIndices(t,n,i,s){return this.a.copy(t[n]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,n,i,s){return this.a.fromBufferAttribute(t,n),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return pi.subVectors(this.c,this.b),es.subVectors(this.a,this.b),pi.cross(es).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return ri.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return ri.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,i,s,r){return ri.getInterpolation(t,this.a,this.b,this.c,n,i,s,r)}containsPoint(t){return ri.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return ri.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,n){const i=this.a,s=this.b,r=this.c;let o,a;Gr.subVectors(s,i),Hr.subVectors(r,i),Au.subVectors(t,i);const l=Gr.dot(Au),c=Hr.dot(Au);if(l<=0&&c<=0)return n.copy(i);wu.subVectors(t,s);const u=Gr.dot(wu),h=Hr.dot(wu);if(u>=0&&h<=u)return n.copy(s);const f=l*h-u*c;if(f<=0&&l>=0&&u<=0)return o=l/(l-u),n.copy(i).addScaledVector(Gr,o);Ru.subVectors(t,r);const p=Gr.dot(Ru),_=Hr.dot(Ru);if(_>=0&&p<=_)return n.copy(r);const M=p*c-l*_;if(M<=0&&c>=0&&_<=0)return a=c/(c-_),n.copy(i).addScaledVector(Hr,a);const g=u*_-p*h;if(g<=0&&h-u>=0&&p-_>=0)return xm.subVectors(r,s),a=(h-u)/(h-u+(p-_)),n.copy(s).addScaledVector(xm,a);const d=1/(g+M+f);return o=M*d,a=f*d,n.copy(i).addScaledVector(Gr,o).addScaledVector(Hr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const U_={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Rs={h:0,s:0,l:0},xl={h:0,s:0,l:0};function Du(e,t,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?e+(t-e)*6*n:n<1/2?t:n<2/3?e+(t-e)*6*(2/3-n):e}class re{constructor(t,n,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,n,i)}set(t,n,i){if(n===void 0&&i===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,n,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,n=Ln){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ae.colorSpaceToWorking(this,n),this}setRGB(t,n,i,s=ae.workingColorSpace){return this.r=t,this.g=n,this.b=i,ae.colorSpaceToWorking(this,s),this}setHSL(t,n,i,s=ae.workingColorSpace){if(t=ld(t,1),n=ne(n,0,1),i=ne(i,0,1),n===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+n):i+n-i*n,o=2*i-r;this.r=Du(o,r,t+1/3),this.g=Du(o,r,t),this.b=Du(o,r,t-1/3)}return ae.colorSpaceToWorking(this,s),this}setStyle(t,n=Ln){function i(r){r!==void 0&&parseFloat(r)<1&&Yt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,n);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,n);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,n);break;default:Yt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,n);if(o===6)return this.setHex(parseInt(r,16),n);Yt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,n);return this}setColorName(t,n=Ln){const i=U_[t.toLowerCase()];return i!==void 0?this.setHex(i,n):Yt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=hs(t.r),this.g=hs(t.g),this.b=hs(t.b),this}copyLinearToSRGB(t){return this.r=go(t.r),this.g=go(t.g),this.b=go(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ln){return ae.workingToColorSpace(un.copy(this),t),Math.round(ne(un.r*255,0,255))*65536+Math.round(ne(un.g*255,0,255))*256+Math.round(ne(un.b*255,0,255))}getHexString(t=Ln){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,n=ae.workingColorSpace){ae.workingToColorSpace(un.copy(this),n);const i=un.r,s=un.g,r=un.b,o=Math.max(i,s,r),a=Math.min(i,s,r);let l,c;const u=(a+o)/2;if(a===o)l=0,c=0;else{const h=o-a;switch(c=u<=.5?h/(o+a):h/(2-o-a),o){case i:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-i)/h+2;break;case r:l=(i-s)/h+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,n=ae.workingColorSpace){return ae.workingToColorSpace(un.copy(this),n),t.r=un.r,t.g=un.g,t.b=un.b,t}getStyle(t=Ln){ae.workingToColorSpace(un.copy(this),t);const n=un.r,i=un.g,s=un.b;return t!==Ln?`color(${t} ${n.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,n,i){return this.getHSL(Rs),this.setHSL(Rs.h+t,Rs.s+n,Rs.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,n){return this.r=t.r+n.r,this.g=t.g+n.g,this.b=t.b+n.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,n){return this.r+=(t.r-this.r)*n,this.g+=(t.g-this.g)*n,this.b+=(t.b-this.b)*n,this}lerpColors(t,n,i){return this.r=t.r+(n.r-t.r)*i,this.g=t.g+(n.g-t.g)*i,this.b=t.b+(n.b-t.b)*i,this}lerpHSL(t,n){this.getHSL(Rs),t.getHSL(xl);const i=Aa(Rs.h,xl.h,n),s=Aa(Rs.s,xl.s,n),r=Aa(Rs.l,xl.l,n);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const n=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*n+r[3]*i+r[6]*s,this.g=r[1]*n+r[4]*i+r[7]*s,this.b=r[2]*n+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,n=0){return this.r=t[n],this.g=t[n+1],this.b=t[n+2],this}toArray(t=[],n=0){return t[n]=this.r,t[n+1]=this.g,t[n+2]=this.b,t}fromBufferAttribute(t,n){return this.r=t.getX(n),this.g=t.getY(n),this.b=t.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const un=new re;re.NAMES=U_;let kM=0;class Oo extends wr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:kM++}),this.uuid=us(),this.name="",this.type="Material",this.blending=mo,this.side=qs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=gh,this.blendDst=_h,this.blendEquation=ur,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new re(0,0,0),this.blendAlpha=0,this.depthFunc=Mo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=sm,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ur,this.stencilZFail=Ur,this.stencilZPass=Ur,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const n in t){const i=t[n];if(i===void 0){Yt(`Material: parameter '${n}' has value of undefined.`);continue}const s=this[n];if(s===void 0){Yt(`Material: '${n}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[n]=i}}toJSON(t){const n=t===void 0||typeof t=="string";n&&(t={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==mo&&(i.blending=this.blending),this.side!==qs&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==gh&&(i.blendSrc=this.blendSrc),this.blendDst!==_h&&(i.blendDst=this.blendDst),this.blendEquation!==ur&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Mo&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==sm&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ur&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Ur&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Ur&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.allowOverride===!1&&(i.allowOverride=!1),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){const o=[];for(const a in r){const l=r[a];delete l.metadata,o.push(l)}return o}if(n){const r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const n=t.clippingPlanes;let i=null;if(n!==null){const s=n.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=n[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class hd extends Oo{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new re(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Si,this.combine=d_,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const He=new B,vl=new Gt;let zM=0;class vi{constructor(t,n,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:zM++}),this.name="",this.array=t,this.itemSize=n,this.count=t!==void 0?t.length/n:0,this.normalized=i,this.usage=lf,this.updateRanges=[],this.gpuType=Ni,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,n){this.updateRanges.push({start:t,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,n,i){t*=this.itemSize,i*=n.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=n.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let n=0,i=this.count;n<i;n++)vl.fromBufferAttribute(this,n),vl.applyMatrix3(t),this.setXY(n,vl.x,vl.y);else if(this.itemSize===3)for(let n=0,i=this.count;n<i;n++)He.fromBufferAttribute(this,n),He.applyMatrix3(t),this.setXYZ(n,He.x,He.y,He.z);return this}applyMatrix4(t){for(let n=0,i=this.count;n<i;n++)He.fromBufferAttribute(this,n),He.applyMatrix4(t),this.setXYZ(n,He.x,He.y,He.z);return this}applyNormalMatrix(t){for(let n=0,i=this.count;n<i;n++)He.fromBufferAttribute(this,n),He.applyNormalMatrix(t),this.setXYZ(n,He.x,He.y,He.z);return this}transformDirection(t){for(let n=0,i=this.count;n<i;n++)He.fromBufferAttribute(this,n),He.transformDirection(t),this.setXYZ(n,He.x,He.y,He.z);return this}set(t,n=0){return this.array.set(t,n),this}getComponent(t,n){let i=this.array[t*this.itemSize+n];return this.normalized&&(i=mi(i,this.array)),i}setComponent(t,n,i){return this.normalized&&(i=xe(i,this.array)),this.array[t*this.itemSize+n]=i,this}getX(t){let n=this.array[t*this.itemSize];return this.normalized&&(n=mi(n,this.array)),n}setX(t,n){return this.normalized&&(n=xe(n,this.array)),this.array[t*this.itemSize]=n,this}getY(t){let n=this.array[t*this.itemSize+1];return this.normalized&&(n=mi(n,this.array)),n}setY(t,n){return this.normalized&&(n=xe(n,this.array)),this.array[t*this.itemSize+1]=n,this}getZ(t){let n=this.array[t*this.itemSize+2];return this.normalized&&(n=mi(n,this.array)),n}setZ(t,n){return this.normalized&&(n=xe(n,this.array)),this.array[t*this.itemSize+2]=n,this}getW(t){let n=this.array[t*this.itemSize+3];return this.normalized&&(n=mi(n,this.array)),n}setW(t,n){return this.normalized&&(n=xe(n,this.array)),this.array[t*this.itemSize+3]=n,this}setXY(t,n,i){return t*=this.itemSize,this.normalized&&(n=xe(n,this.array),i=xe(i,this.array)),this.array[t+0]=n,this.array[t+1]=i,this}setXYZ(t,n,i,s){return t*=this.itemSize,this.normalized&&(n=xe(n,this.array),i=xe(i,this.array),s=xe(s,this.array)),this.array[t+0]=n,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,n,i,s,r){return t*=this.itemSize,this.normalized&&(n=xe(n,this.array),i=xe(i,this.array),s=xe(s,this.array),r=xe(r,this.array)),this.array[t+0]=n,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==lf&&(t.usage=this.usage),t}}class N_ extends vi{constructor(t,n,i){super(new Uint16Array(t),n,i)}}class F_ extends vi{constructor(t,n,i){super(new Uint32Array(t),n,i)}}class En extends vi{constructor(t,n,i){super(new Float32Array(t),n,i)}}let VM=0;const ei=new De,Iu=new mn,Wr=new B,On=new Ka,sa=new Ka,tn=new B;class ci extends wr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:VM++}),this.uuid=us(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(P_(t)?F_:N_)(t,1):this.index=t,this}setIndirect(t,n=0){return this.indirect=t,this.indirectOffset=n,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,n){return this.attributes[t]=n,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,n,i=0){this.groups.push({start:t,count:n,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,n){this.drawRange.start=t,this.drawRange.count=n}applyMatrix4(t){const n=this.attributes.position;n!==void 0&&(n.applyMatrix4(t),n.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new Zt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return ei.makeRotationFromQuaternion(t),this.applyMatrix4(ei),this}rotateX(t){return ei.makeRotationX(t),this.applyMatrix4(ei),this}rotateY(t){return ei.makeRotationY(t),this.applyMatrix4(ei),this}rotateZ(t){return ei.makeRotationZ(t),this.applyMatrix4(ei),this}translate(t,n,i){return ei.makeTranslation(t,n,i),this.applyMatrix4(ei),this}scale(t,n,i){return ei.makeScale(t,n,i),this.applyMatrix4(ei),this}lookAt(t){return Iu.lookAt(t),Iu.updateMatrix(),this.applyMatrix4(Iu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Wr).negate(),this.translate(Wr.x,Wr.y,Wr.z),this}setFromPoints(t){const n=this.getAttribute("position");if(n===void 0){const i=[];for(let s=0,r=t.length;s<r;s++){const o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new En(i,3))}else{const i=Math.min(t.length,n.count);for(let s=0;s<i;s++){const r=t[s];n.setXYZ(s,r.x,r.y,r.z||0)}t.length>n.count&&Yt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),n.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ka);const t=this.attributes.position,n=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){oe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),n)for(let i=0,s=n.length;i<s;i++){const r=n[i];On.setFromBufferAttribute(r),this.morphTargetsRelative?(tn.addVectors(this.boundingBox.min,On.min),this.boundingBox.expandByPoint(tn),tn.addVectors(this.boundingBox.max,On.max),this.boundingBox.expandByPoint(tn)):(this.boundingBox.expandByPoint(On.min),this.boundingBox.expandByPoint(On.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&oe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ud);const t=this.attributes.position,n=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){oe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(t){const i=this.boundingSphere.center;if(On.setFromBufferAttribute(t),n)for(let r=0,o=n.length;r<o;r++){const a=n[r];sa.setFromBufferAttribute(a),this.morphTargetsRelative?(tn.addVectors(On.min,sa.min),On.expandByPoint(tn),tn.addVectors(On.max,sa.max),On.expandByPoint(tn)):(On.expandByPoint(sa.min),On.expandByPoint(sa.max))}On.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)tn.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(tn));if(n)for(let r=0,o=n.length;r<o;r++){const a=n[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)tn.fromBufferAttribute(a,c),l&&(Wr.fromBufferAttribute(t,c),tn.add(Wr)),s=Math.max(s,i.distanceToSquared(tn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&oe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,n=this.attributes;if(t===null||n.position===void 0||n.normal===void 0||n.uv===void 0){oe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=n.position,s=n.normal,r=n.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new vi(new Float32Array(4*i.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let O=0;O<i.count;O++)a[O]=new B,l[O]=new B;const c=new B,u=new B,h=new B,f=new Gt,p=new Gt,_=new Gt,M=new B,g=new B;function d(O,v,b){c.fromBufferAttribute(i,O),u.fromBufferAttribute(i,v),h.fromBufferAttribute(i,b),f.fromBufferAttribute(r,O),p.fromBufferAttribute(r,v),_.fromBufferAttribute(r,b),u.sub(c),h.sub(c),p.sub(f),_.sub(f);const U=1/(p.x*_.y-_.x*p.y);isFinite(U)&&(M.copy(u).multiplyScalar(_.y).addScaledVector(h,-p.y).multiplyScalar(U),g.copy(h).multiplyScalar(p.x).addScaledVector(u,-_.x).multiplyScalar(U),a[O].add(M),a[v].add(M),a[b].add(M),l[O].add(g),l[v].add(g),l[b].add(g))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let O=0,v=S.length;O<v;++O){const b=S[O],U=b.start,j=b.count;for(let q=U,V=U+j;q<V;q+=3)d(t.getX(q+0),t.getX(q+1),t.getX(q+2))}const T=new B,E=new B,w=new B,R=new B;function L(O){w.fromBufferAttribute(s,O),R.copy(w);const v=a[O];T.copy(v),T.sub(w.multiplyScalar(w.dot(v))).normalize(),E.crossVectors(R,v);const U=E.dot(l[O])<0?-1:1;o.setXYZW(O,T.x,T.y,T.z,U)}for(let O=0,v=S.length;O<v;++O){const b=S[O],U=b.start,j=b.count;for(let q=U,V=U+j;q<V;q+=3)L(t.getX(q+0)),L(t.getX(q+1)),L(t.getX(q+2))}}computeVertexNormals(){const t=this.index,n=this.getAttribute("position");if(n!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new vi(new Float32Array(n.count*3),3),this.setAttribute("normal",i);else for(let f=0,p=i.count;f<p;f++)i.setXYZ(f,0,0,0);const s=new B,r=new B,o=new B,a=new B,l=new B,c=new B,u=new B,h=new B;if(t)for(let f=0,p=t.count;f<p;f+=3){const _=t.getX(f+0),M=t.getX(f+1),g=t.getX(f+2);s.fromBufferAttribute(n,_),r.fromBufferAttribute(n,M),o.fromBufferAttribute(n,g),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),a.fromBufferAttribute(i,_),l.fromBufferAttribute(i,M),c.fromBufferAttribute(i,g),a.add(u),l.add(u),c.add(u),i.setXYZ(_,a.x,a.y,a.z),i.setXYZ(M,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let f=0,p=n.count;f<p;f+=3)s.fromBufferAttribute(n,f+0),r.fromBufferAttribute(n,f+1),o.fromBufferAttribute(n,f+2),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),i.setXYZ(f+0,u.x,u.y,u.z),i.setXYZ(f+1,u.x,u.y,u.z),i.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let n=0,i=t.count;n<i;n++)tn.fromBufferAttribute(t,n),tn.normalize(),t.setXYZ(n,tn.x,tn.y,tn.z)}toNonIndexed(){function t(a,l){const c=a.array,u=a.itemSize,h=a.normalized,f=new c.constructor(l.length*u);let p=0,_=0;for(let M=0,g=l.length;M<g;M++){a.isInterleavedBufferAttribute?p=l[M]*a.data.stride+a.offset:p=l[M]*u;for(let d=0;d<u;d++)f[_++]=c[p++]}return new vi(f,u,h)}if(this.index===null)return Yt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const n=new ci,i=this.index.array,s=this.attributes;for(const a in s){const l=s[a],c=t(l,i);n.setAttribute(a,c)}const r=this.morphAttributes;for(const a in r){const l=[],c=r[a];for(let u=0,h=c.length;u<h;u++){const f=c[u],p=t(f,i);l.push(p)}n.morphAttributes[a]=l}n.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];n.addGroup(c.start,c.count,c.materialIndex)}return n}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const n=this.index;n!==null&&(t.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});const i=this.attributes;for(const l in i){const c=i[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let h=0,f=c.length;h<f;h++){const p=c[h];u.push(p.toJSON(t.data))}u.length>0&&(s[l]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const n={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone());const s=t.attributes;for(const c in s){const u=s[c];this.setAttribute(c,u.clone(n))}const r=t.morphAttributes;for(const c in r){const u=[],h=r[c];for(let f=0,p=h.length;f<p;f++)u.push(h[f].clone(n));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let c=0,u=o.length;c<u;c++){const h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const vm=new De,ir=new D_,Ml=new ud,Mm=new B,Sl=new B,yl=new B,El=new B,Uu=new B,bl=new B,Sm=new B,Tl=new B;class li extends mn{constructor(t=new ci,n=new hd){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,n){return super.copy(t,n),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){const s=n[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,n){const i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;n.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(r&&a){bl.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const u=a[l],h=r[l];u!==0&&(Uu.fromBufferAttribute(h,t),o?bl.addScaledVector(Uu,u):bl.addScaledVector(Uu.sub(n),u))}n.add(bl)}return n}raycast(t,n){const i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ml.copy(i.boundingSphere),Ml.applyMatrix4(r),ir.copy(t.ray).recast(t.near),!(Ml.containsPoint(ir.origin)===!1&&(ir.intersectSphere(Ml,Mm)===null||ir.origin.distanceToSquared(Mm)>(t.far-t.near)**2))&&(vm.copy(r).invert(),ir.copy(t.ray).applyMatrix4(vm),!(i.boundingBox!==null&&ir.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,n,ir)))}_computeIntersections(t,n,i){let s;const r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,f=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let _=0,M=f.length;_<M;_++){const g=f[_],d=o[g.materialIndex],S=Math.max(g.start,p.start),T=Math.min(a.count,Math.min(g.start+g.count,p.start+p.count));for(let E=S,w=T;E<w;E+=3){const R=a.getX(E),L=a.getX(E+1),O=a.getX(E+2);s=Al(this,d,t,i,c,u,h,R,L,O),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=g.materialIndex,n.push(s))}}else{const _=Math.max(0,p.start),M=Math.min(a.count,p.start+p.count);for(let g=_,d=M;g<d;g+=3){const S=a.getX(g),T=a.getX(g+1),E=a.getX(g+2);s=Al(this,o,t,i,c,u,h,S,T,E),s&&(s.faceIndex=Math.floor(g/3),n.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let _=0,M=f.length;_<M;_++){const g=f[_],d=o[g.materialIndex],S=Math.max(g.start,p.start),T=Math.min(l.count,Math.min(g.start+g.count,p.start+p.count));for(let E=S,w=T;E<w;E+=3){const R=E,L=E+1,O=E+2;s=Al(this,d,t,i,c,u,h,R,L,O),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=g.materialIndex,n.push(s))}}else{const _=Math.max(0,p.start),M=Math.min(l.count,p.start+p.count);for(let g=_,d=M;g<d;g+=3){const S=g,T=g+1,E=g+2;s=Al(this,o,t,i,c,u,h,S,T,E),s&&(s.faceIndex=Math.floor(g/3),n.push(s))}}}}function GM(e,t,n,i,s,r,o,a){let l;if(t.side===Dn?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,t.side===qs,a),l===null)return null;Tl.copy(a),Tl.applyMatrix4(e.matrixWorld);const c=n.ray.origin.distanceTo(Tl);return c<n.near||c>n.far?null:{distance:c,point:Tl.clone(),object:e}}function Al(e,t,n,i,s,r,o,a,l,c){e.getVertexPosition(a,Sl),e.getVertexPosition(l,yl),e.getVertexPosition(c,El);const u=GM(e,t,n,i,Sl,yl,El,Sm);if(u){const h=new B;ri.getBarycoord(Sm,Sl,yl,El,h),s&&(u.uv=ri.getInterpolatedAttribute(s,a,l,c,h,new Gt)),r&&(u.uv1=ri.getInterpolatedAttribute(r,a,l,c,h,new Gt)),o&&(u.normal=ri.getInterpolatedAttribute(o,a,l,c,h,new B),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));const f={a,b:l,c,normal:new B,materialIndex:0};ri.getNormal(Sl,yl,El,f.normal),u.face=f,u.barycoord=h}return u}class Bo extends ci{constructor(t=1,n=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:n,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const l=[],c=[],u=[],h=[];let f=0,p=0;_("z","y","x",-1,-1,i,n,t,o,r,0),_("z","y","x",1,-1,i,n,-t,o,r,1),_("x","z","y",1,1,t,i,n,s,o,2),_("x","z","y",1,-1,t,i,-n,s,o,3),_("x","y","z",1,-1,t,n,i,s,r,4),_("x","y","z",-1,-1,t,n,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new En(c,3)),this.setAttribute("normal",new En(u,3)),this.setAttribute("uv",new En(h,2));function _(M,g,d,S,T,E,w,R,L,O,v){const b=E/L,U=w/O,j=E/2,q=w/2,V=R/2,Q=L+1,$=O+1;let G=0,tt=0;const dt=new B;for(let ft=0;ft<$;ft++){const pt=ft*U-q;for(let Bt=0;Bt<Q;Bt++){const qt=Bt*b-j;dt[M]=qt*S,dt[g]=pt*T,dt[d]=V,c.push(dt.x,dt.y,dt.z),dt[M]=0,dt[g]=0,dt[d]=R>0?1:-1,u.push(dt.x,dt.y,dt.z),h.push(Bt/L),h.push(1-ft/O),G+=1}}for(let ft=0;ft<O;ft++)for(let pt=0;pt<L;pt++){const Bt=f+pt+Q*ft,qt=f+pt+Q*(ft+1),pe=f+(pt+1)+Q*(ft+1),ie=f+(pt+1)+Q*ft;l.push(Bt,qt,ie),l.push(qt,pe,ie),tt+=6}a.addGroup(p,tt,v),p+=tt,f+=G}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Bo(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function bo(e){const t={};for(const n in e){t[n]={};for(const i in e[n]){const s=e[n][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(Yt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[n][i]=null):t[n][i]=s.clone():Array.isArray(s)?t[n][i]=s.slice():t[n][i]=s}}return t}function Mn(e){const t={};for(let n=0;n<e.length;n++){const i=bo(e[n]);for(const s in i)t[s]=i[s]}return t}function HM(e){const t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function O_(e){const t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ae.workingColorSpace}const WM={clone:bo,merge:Mn};var XM=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,qM=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Wi extends Oo{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=XM,this.fragmentShader=qM,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=bo(t.uniforms),this.uniformsGroups=HM(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){const n=super.toJSON(t);n.glslVersion=this.glslVersion,n.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?n.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?n.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?n.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?n.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?n.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?n.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?n.uniforms[s]={type:"m4",value:o.toArray()}:n.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(n.extensions=i),n}}class B_ extends mn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new De,this.projectionMatrix=new De,this.projectionMatrixInverse=new De,this.coordinateSystem=Fi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,n){return super.copy(t,n),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,n){super.updateWorldMatrix(t,n),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Cs=new B,ym=new Gt,Em=new Gt;class Gn extends B_{constructor(t=50,n=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,n){return super.copy(t,n),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const n=.5*this.getFilmHeight()/t;this.fov=za*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Ta*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return za*2*Math.atan(Math.tan(Ta*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,n,i){Cs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Cs.x,Cs.y).multiplyScalar(-t/Cs.z),Cs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Cs.x,Cs.y).multiplyScalar(-t/Cs.z)}getViewSize(t,n){return this.getViewBounds(t,ym,Em),n.subVectors(Em,ym)}setViewOffset(t,n,i,s,r,o){this.aspect=t/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let n=t*Math.tan(Ta*.5*this.fov)/this.zoom,i=2*n,s=this.aspect*i,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,n-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,n,n-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const n=super.toJSON(t);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}}const Xr=-90,qr=1;class YM extends mn{constructor(t,n,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Gn(Xr,qr,t,n);s.layers=this.layers,this.add(s);const r=new Gn(Xr,qr,t,n);r.layers=this.layers,this.add(r);const o=new Gn(Xr,qr,t,n);o.layers=this.layers,this.add(o);const a=new Gn(Xr,qr,t,n);a.layers=this.layers,this.add(a);const l=new Gn(Xr,qr,t,n);l.layers=this.layers,this.add(l);const c=new Gn(Xr,qr,t,n);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,n=this.children.concat(),[i,s,r,o,a,l]=n;for(const c of n)this.remove(c);if(t===Fi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===oc)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of n)this.add(c),c.updateMatrixWorld()}update(t,n){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,l,c,u]=this.children,h=t.getRenderTarget(),f=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),_=t.xr.enabled;t.xr.enabled=!1;const M=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(n,r),t.setRenderTarget(i,1,s),t.render(n,o),t.setRenderTarget(i,2,s),t.render(n,a),t.setRenderTarget(i,3,s),t.render(n,l),t.setRenderTarget(i,4,s),t.render(n,c),i.texture.generateMipmaps=M,t.setRenderTarget(i,5,s),t.render(n,u),t.setRenderTarget(h,f,p),t.xr.enabled=_,i.texture.needsPMREMUpdate=!0}}class k_ extends an{constructor(t=[],n=yr,i,s,r,o,a,l,c,u){super(t,n,i,s,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class z_ extends zi{constructor(t=1,n={}){super(t,t,n),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new k_(s),this._setTextureOptions(n),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Bo(5,5,5),r=new Wi({name:"CubemapFromEquirect",uniforms:bo(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Dn,blending:cs});r.uniforms.tEquirect.value=n;const o=new li(s,r),a=n.minFilter;return n.minFilter===fr&&(n.minFilter=dn),new YM(1,10,this).update(t,o),n.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,n=!0,i=!0,s=!0){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(n,i,s);t.setRenderTarget(r)}}class oo extends mn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const jM={type:"move"};class Nu{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new oo,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new oo,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new oo,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const n=this._hand;if(n)for(const i of t.hand.values())this._getHandJoint(n,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,n,i){let s=null,r=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(t&&n.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(const M of t.hand.values()){const g=n.getJointPose(M,i),d=this._getHandJoint(c,M);g!==null&&(d.matrix.fromArray(g.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=g.radius),d.visible=g!==null}const u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],f=u.position.distanceTo(h.position),p=.02,_=.005;c.inputState.pinching&&f>p+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=p-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=n.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=n.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(jM)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,n){if(t.joints[n.jointName]===void 0){const i=new oo;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[n.jointName]=i,t.add(i)}return t.joints[n.jointName]}}class fd{constructor(t,n=25e-5){this.isFogExp2=!0,this.name="",this.color=new re(t),this.density=n}clone(){return new fd(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class KM extends mn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Si,this.environmentIntensity=1,this.environmentRotation=new Si,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,n){return super.copy(t,n),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const n=super.toJSON(t);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(n.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(n.object.backgroundIntensity=this.backgroundIntensity),n.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(n.object.environmentIntensity=this.environmentIntensity),n.object.environmentRotation=this.environmentRotation.toArray(),n}}class $M{constructor(t,n){this.isInterleavedBuffer=!0,this.array=t,this.stride=n,this.count=t!==void 0?t.length/n:0,this.usage=lf,this.updateRanges=[],this.version=0,this.uuid=us()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,n){this.updateRanges.push({start:t,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,n,i){t*=this.stride,i*=n.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=n.array[i+s];return this}set(t,n=0){return this.array.set(t,n),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=us()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const n=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(n,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=us()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const xn=new B;class lc{constructor(t,n,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=n,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let n=0,i=this.data.count;n<i;n++)xn.fromBufferAttribute(this,n),xn.applyMatrix4(t),this.setXYZ(n,xn.x,xn.y,xn.z);return this}applyNormalMatrix(t){for(let n=0,i=this.count;n<i;n++)xn.fromBufferAttribute(this,n),xn.applyNormalMatrix(t),this.setXYZ(n,xn.x,xn.y,xn.z);return this}transformDirection(t){for(let n=0,i=this.count;n<i;n++)xn.fromBufferAttribute(this,n),xn.transformDirection(t),this.setXYZ(n,xn.x,xn.y,xn.z);return this}getComponent(t,n){let i=this.array[t*this.data.stride+this.offset+n];return this.normalized&&(i=mi(i,this.array)),i}setComponent(t,n,i){return this.normalized&&(i=xe(i,this.array)),this.data.array[t*this.data.stride+this.offset+n]=i,this}setX(t,n){return this.normalized&&(n=xe(n,this.array)),this.data.array[t*this.data.stride+this.offset]=n,this}setY(t,n){return this.normalized&&(n=xe(n,this.array)),this.data.array[t*this.data.stride+this.offset+1]=n,this}setZ(t,n){return this.normalized&&(n=xe(n,this.array)),this.data.array[t*this.data.stride+this.offset+2]=n,this}setW(t,n){return this.normalized&&(n=xe(n,this.array)),this.data.array[t*this.data.stride+this.offset+3]=n,this}getX(t){let n=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(n=mi(n,this.array)),n}getY(t){let n=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(n=mi(n,this.array)),n}getZ(t){let n=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(n=mi(n,this.array)),n}getW(t){let n=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(n=mi(n,this.array)),n}setXY(t,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(n=xe(n,this.array),i=xe(i,this.array)),this.data.array[t+0]=n,this.data.array[t+1]=i,this}setXYZ(t,n,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(n=xe(n,this.array),i=xe(i,this.array),s=xe(s,this.array)),this.data.array[t+0]=n,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,n,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(n=xe(n,this.array),i=xe(i,this.array),s=xe(s,this.array),r=xe(r,this.array)),this.data.array[t+0]=n,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){ac("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const n=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)n.push(this.data.array[s+r])}return new vi(new this.array.constructor(n),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new lc(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){ac("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const n=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)n.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:n,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class dd extends Oo{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new re(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let Yr;const ra=new B,jr=new B,Kr=new B,$r=new Gt,oa=new Gt,V_=new De,wl=new B,aa=new B,Rl=new B,bm=new Gt,Fu=new Gt,Tm=new Gt;class G_ extends mn{constructor(t=new dd){if(super(),this.isSprite=!0,this.type="Sprite",Yr===void 0){Yr=new ci;const n=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new $M(n,5);Yr.setIndex([0,1,2,0,2,3]),Yr.setAttribute("position",new lc(i,3,0,!1)),Yr.setAttribute("uv",new lc(i,2,3,!1))}this.geometry=Yr,this.material=t,this.center=new Gt(.5,.5),this.count=1}raycast(t,n){t.camera===null&&oe('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),jr.setFromMatrixScale(this.matrixWorld),V_.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Kr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&jr.multiplyScalar(-Kr.z);const i=this.material.rotation;let s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));const o=this.center;Cl(wl.set(-.5,-.5,0),Kr,o,jr,s,r),Cl(aa.set(.5,-.5,0),Kr,o,jr,s,r),Cl(Rl.set(.5,.5,0),Kr,o,jr,s,r),bm.set(0,0),Fu.set(1,0),Tm.set(1,1);let a=t.ray.intersectTriangle(wl,aa,Rl,!1,ra);if(a===null&&(Cl(aa.set(-.5,.5,0),Kr,o,jr,s,r),Fu.set(0,1),a=t.ray.intersectTriangle(wl,Rl,aa,!1,ra),a===null))return;const l=t.ray.origin.distanceTo(ra);l<t.near||l>t.far||n.push({distance:l,point:ra.clone(),uv:ri.getInterpolation(ra,wl,aa,Rl,bm,Fu,Tm,new Gt),face:null,object:this})}copy(t,n){return super.copy(t,n),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function Cl(e,t,n,i,s,r){$r.subVectors(e,n).addScalar(.5).multiply(i),s!==void 0?(oa.x=r*$r.x-s*$r.y,oa.y=s*$r.x+r*$r.y):oa.copy($r),e.copy(t),e.x+=oa.x,e.y+=oa.y,e.applyMatrix4(V_)}class ZM extends an{constructor(t=null,n=1,i=1,s,r,o,a,l,c=on,u=on,h,f){super(null,o,a,l,c,u,s,r,h,f),this.isDataTexture=!0,this.image={data:t,width:n,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Ou=new B,JM=new B,QM=new Zt;class Fs{constructor(t=new B(1,0,0),n=0){this.isPlane=!0,this.normal=t,this.constant=n}set(t,n){return this.normal.copy(t),this.constant=n,this}setComponents(t,n,i,s){return this.normal.set(t,n,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,n){return this.normal.copy(t),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(t,n,i){const s=Ou.subVectors(i,n).cross(JM.subVectors(t,n)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,n){return n.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,n){const i=t.delta(Ou),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?n.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:n.copy(t.start).addScaledVector(i,r)}intersectsLine(t){const n=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return n<0&&i>0||i<0&&n>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,n){const i=n||QM.getNormalMatrix(t),s=this.coplanarPoint(Ou).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const sr=new ud,tS=new Gt(.5,.5),Pl=new B;class pd{constructor(t=new Fs,n=new Fs,i=new Fs,s=new Fs,r=new Fs,o=new Fs){this.planes=[t,n,i,s,r,o]}set(t,n,i,s,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(n),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){const n=this.planes;for(let i=0;i<6;i++)n[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,n=Fi,i=!1){const s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],u=r[4],h=r[5],f=r[6],p=r[7],_=r[8],M=r[9],g=r[10],d=r[11],S=r[12],T=r[13],E=r[14],w=r[15];if(s[0].setComponents(c-o,p-u,d-_,w-S).normalize(),s[1].setComponents(c+o,p+u,d+_,w+S).normalize(),s[2].setComponents(c+a,p+h,d+M,w+T).normalize(),s[3].setComponents(c-a,p-h,d-M,w-T).normalize(),i)s[4].setComponents(l,f,g,E).normalize(),s[5].setComponents(c-l,p-f,d-g,w-E).normalize();else if(s[4].setComponents(c-l,p-f,d-g,w-E).normalize(),n===Fi)s[5].setComponents(c+l,p+f,d+g,w+E).normalize();else if(n===oc)s[5].setComponents(l,f,g,E).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),sr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const n=t.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),sr.copy(n.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(sr)}intersectsSprite(t){sr.center.set(0,0,0);const n=tS.distanceTo(t.center);return sr.radius=.7071067811865476+n,sr.applyMatrix4(t.matrixWorld),this.intersectsSphere(sr)}intersectsSphere(t){const n=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(n[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){const n=this.planes;for(let i=0;i<6;i++){const s=n[i];if(Pl.x=s.normal.x>0?t.max.x:t.min.x,Pl.y=s.normal.y>0?t.max.y:t.min.y,Pl.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Pl)<0)return!1}return!0}containsPoint(t){const n=this.planes;for(let i=0;i<6;i++)if(n[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class md extends an{constructor(t,n,i,s,r,o,a,l,c){super(t,n,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Va extends an{constructor(t,n,i=Hi,s,r,o,a=on,l=on,c,u=gs,h=1){if(u!==gs&&u!==dr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:t,height:n,depth:h};super(f,s,r,o,a,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new cd(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const n=super.toJSON(t);return this.compareFunction!==null&&(n.compareFunction=this.compareFunction),n}}class eS extends Va{constructor(t,n=Hi,i=yr,s,r,o=on,a=on,l,c=gs){const u={width:t,height:t,depth:1},h=[u,u,u,u,u,u];super(t,t,n,i,s,r,o,a,l,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}}class H_ extends an{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class gd extends ci{constructor(t=[],n=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:n,radius:i,detail:s};const r=[],o=[];a(s),c(i),u(),this.setAttribute("position",new En(r,3)),this.setAttribute("normal",new En(r.slice(),3)),this.setAttribute("uv",new En(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(S){const T=new B,E=new B,w=new B;for(let R=0;R<n.length;R+=3)p(n[R+0],T),p(n[R+1],E),p(n[R+2],w),l(T,E,w,S)}function l(S,T,E,w){const R=w+1,L=[];for(let O=0;O<=R;O++){L[O]=[];const v=S.clone().lerp(E,O/R),b=T.clone().lerp(E,O/R),U=R-O;for(let j=0;j<=U;j++)j===0&&O===R?L[O][j]=v:L[O][j]=v.clone().lerp(b,j/U)}for(let O=0;O<R;O++)for(let v=0;v<2*(R-O)-1;v++){const b=Math.floor(v/2);v%2===0?(f(L[O][b+1]),f(L[O+1][b]),f(L[O][b])):(f(L[O][b+1]),f(L[O+1][b+1]),f(L[O+1][b]))}}function c(S){const T=new B;for(let E=0;E<r.length;E+=3)T.x=r[E+0],T.y=r[E+1],T.z=r[E+2],T.normalize().multiplyScalar(S),r[E+0]=T.x,r[E+1]=T.y,r[E+2]=T.z}function u(){const S=new B;for(let T=0;T<r.length;T+=3){S.x=r[T+0],S.y=r[T+1],S.z=r[T+2];const E=g(S)/2/Math.PI+.5,w=d(S)/Math.PI+.5;o.push(E,1-w)}_(),h()}function h(){for(let S=0;S<o.length;S+=6){const T=o[S+0],E=o[S+2],w=o[S+4],R=Math.max(T,E,w),L=Math.min(T,E,w);R>.9&&L<.1&&(T<.2&&(o[S+0]+=1),E<.2&&(o[S+2]+=1),w<.2&&(o[S+4]+=1))}}function f(S){r.push(S.x,S.y,S.z)}function p(S,T){const E=S*3;T.x=t[E+0],T.y=t[E+1],T.z=t[E+2]}function _(){const S=new B,T=new B,E=new B,w=new B,R=new Gt,L=new Gt,O=new Gt;for(let v=0,b=0;v<r.length;v+=9,b+=6){S.set(r[v+0],r[v+1],r[v+2]),T.set(r[v+3],r[v+4],r[v+5]),E.set(r[v+6],r[v+7],r[v+8]),R.set(o[b+0],o[b+1]),L.set(o[b+2],o[b+3]),O.set(o[b+4],o[b+5]),w.copy(S).add(T).add(E).divideScalar(3);const U=g(w);M(R,b+0,S,U),M(L,b+2,T,U),M(O,b+4,E,U)}}function M(S,T,E,w){w<0&&S.x===1&&(o[T]=S.x-1),E.x===0&&E.z===0&&(o[T]=w/2/Math.PI+.5)}function g(S){return Math.atan2(S.z,-S.x)}function d(S){return Math.atan2(-S.y,Math.sqrt(S.x*S.x+S.z*S.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new gd(t.vertices,t.indices,t.radius,t.detail)}}class $a extends ci{constructor(t=1,n=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:n,widthSegments:i,heightSegments:s};const r=t/2,o=n/2,a=Math.floor(i),l=Math.floor(s),c=a+1,u=l+1,h=t/a,f=n/l,p=[],_=[],M=[],g=[];for(let d=0;d<u;d++){const S=d*f-o;for(let T=0;T<c;T++){const E=T*h-r;_.push(E,-S,0),M.push(0,0,1),g.push(T/a),g.push(1-d/l)}}for(let d=0;d<l;d++)for(let S=0;S<a;S++){const T=S+c*d,E=S+c*(d+1),w=S+1+c*(d+1),R=S+1+c*d;p.push(T,E,R),p.push(E,w,R)}this.setIndex(p),this.setAttribute("position",new En(_,3)),this.setAttribute("normal",new En(M,3)),this.setAttribute("uv",new En(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new $a(t.width,t.height,t.widthSegments,t.heightSegments)}}class Ac extends ci{constructor(t=1,n=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:n,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},n=Math.max(3,Math.floor(n)),i=Math.max(2,Math.floor(i));const l=Math.min(o+a,Math.PI);let c=0;const u=[],h=new B,f=new B,p=[],_=[],M=[],g=[];for(let d=0;d<=i;d++){const S=[],T=d/i;let E=0;d===0&&o===0?E=.5/n:d===i&&l===Math.PI&&(E=-.5/n);for(let w=0;w<=n;w++){const R=w/n;h.x=-t*Math.cos(s+R*r)*Math.sin(o+T*a),h.y=t*Math.cos(o+T*a),h.z=t*Math.sin(s+R*r)*Math.sin(o+T*a),_.push(h.x,h.y,h.z),f.copy(h).normalize(),M.push(f.x,f.y,f.z),g.push(R+E,1-T),S.push(c++)}u.push(S)}for(let d=0;d<i;d++)for(let S=0;S<n;S++){const T=u[d][S+1],E=u[d][S],w=u[d+1][S],R=u[d+1][S+1];(d!==0||o>0)&&p.push(T,E,R),(d!==i-1||l<Math.PI)&&p.push(E,w,R)}this.setIndex(p),this.setAttribute("position",new En(_,3)),this.setAttribute("normal",new En(M,3)),this.setAttribute("uv",new En(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ac(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class _d extends gd{constructor(t=1,n=0){const i=[1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],s=[2,1,0,0,3,2,1,3,0,2,3,1];super(i,s,t,n),this.type="TetrahedronGeometry",this.parameters={radius:t,detail:n}}static fromJSON(t){return new _d(t.radius,t.detail)}}class nS extends Wi{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class so extends Oo{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new re(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new re(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=C_,this.normalScale=new Gt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Si,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class iS extends Oo{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=tM,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class sS extends Oo{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const Bu={enabled:!1,files:{},add:function(e,t){this.enabled!==!1&&(this.files[e]=t)},get:function(e){if(this.enabled!==!1)return this.files[e]},remove:function(e){delete this.files[e]},clear:function(){this.files={}}};class rS{constructor(t,n,i){const s=this;let r=!1,o=0,a=0,l;const c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=n,this.onError=i,this._abortController=null,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){const h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=c.length;h<f;h+=2){const p=c[h],_=c[h+1];if(p.global&&(p.lastIndex=0),p.test(u))return _}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}}const oS=new rS;class xd{constructor(t){this.manager=t!==void 0?t:oS,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,n){const i=this;return new Promise(function(s,r){i.load(t,s,n,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}}xd.DEFAULT_MATERIAL_NAME="__DEFAULT";const Zr=new WeakMap;class aS extends xd{constructor(t){super(t)}load(t,n,i,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const r=this,o=Bu.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(t),setTimeout(function(){n&&n(o),r.manager.itemEnd(t)},0);else{let h=Zr.get(o);h===void 0&&(h=[],Zr.set(o,h)),h.push({onLoad:n,onError:s})}return o}const a=Ba("img");function l(){u(),n&&n(this);const h=Zr.get(this)||[];for(let f=0;f<h.length;f++){const p=h[f];p.onLoad&&p.onLoad(this)}Zr.delete(this),r.manager.itemEnd(t)}function c(h){u(),s&&s(h),Bu.remove(`image:${t}`);const f=Zr.get(this)||[];for(let p=0;p<f.length;p++){const _=f[p];_.onError&&_.onError(h)}Zr.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function u(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Bu.add(`image:${t}`,a),r.manager.itemStart(t),a.src=t,a}}class Am extends xd{constructor(t){super(t)}load(t,n,i,s){const r=new an,o=new aS(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,n!==void 0&&n(r)},i,s),r}}class W_ extends mn{constructor(t,n=1){super(),this.isLight=!0,this.type="Light",this.color=new re(t),this.intensity=n}dispose(){this.dispatchEvent({type:"dispose"})}copy(t,n){return super.copy(t,n),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const n=super.toJSON(t);return n.object.color=this.color.getHex(),n.object.intensity=this.intensity,n}}const ku=new De,wm=new B,Rm=new B;class lS{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Gt(512,512),this.mapType=Hn,this.map=null,this.mapPass=null,this.matrix=new De,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new pd,this._frameExtents=new Gt(1,1),this._viewportCount=1,this._viewports=[new Be(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const n=this.camera,i=this.matrix;wm.setFromMatrixPosition(t.matrixWorld),n.position.copy(wm),Rm.setFromMatrixPosition(t.target.matrixWorld),n.lookAt(Rm),n.updateMatrixWorld(),ku.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ku,n.coordinateSystem,n.reversedDepth),n.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(ku)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class cS extends lS{constructor(){super(new Gn(90,1,.5,500)),this.isPointLightShadow=!0}}class Cm extends W_{constructor(t,n,i=0,s=2){super(t,n),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new cS}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,n){return super.copy(t,n),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){const n=super.toJSON(t);return n.object.distance=this.distance,n.object.decay=this.decay,n.object.shadow=this.shadow.toJSON(),n}}class X_ extends B_{constructor(t=-1,n=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=n,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,n){return super.copy(t,n),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,n,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=i-t,o=i+t,a=s+n,l=s-n;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const n=super.toJSON(t);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}}class uS extends W_{constructor(t,n){super(t,n),this.isAmbientLight=!0,this.type="AmbientLight"}}class hS extends Gn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}class Pm{constructor(t=1,n=0,i=0){this.radius=t,this.phi=n,this.theta=i}set(t,n,i){return this.radius=t,this.phi=n,this.theta=i,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=ne(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,n,i){return this.radius=Math.sqrt(t*t+n*n+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,i),this.phi=Math.acos(ne(n/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class fS extends wr{constructor(t,n=null){super(),this.object=t,this.domElement=n,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){if(t===void 0){Yt("Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}}function Lm(e,t,n,i){const s=dS(i);switch(n){case A_:return e*t;case R_:return e*t/s.components*s.byteLength;case id:return e*t/s.components*s.byteLength;case yo:return e*t*2/s.components*s.byteLength;case sd:return e*t*2/s.components*s.byteLength;case w_:return e*t*3/s.components*s.byteLength;case gi:return e*t*4/s.components*s.byteLength;case rd:return e*t*4/s.components*s.byteLength;case ql:case Yl:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case jl:case Kl:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Ph:case Dh:return Math.max(e,16)*Math.max(t,8)/4;case Ch:case Lh:return Math.max(e,8)*Math.max(t,8)/2;case Ih:case Uh:case Fh:case Oh:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case Nh:case Bh:case kh:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case zh:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Vh:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case Gh:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case Hh:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case Wh:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case Xh:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case qh:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case Yh:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case jh:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case Kh:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case $h:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case Zh:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case Jh:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case Qh:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case tf:case ef:case nf:return Math.ceil(e/4)*Math.ceil(t/4)*16;case sf:case rf:return Math.ceil(e/4)*Math.ceil(t/4)*8;case of:case af:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${n} format.`)}function dS(e){switch(e){case Hn:case y_:return{byteLength:1,components:1};case Fa:case E_:case ms:return{byteLength:2,components:1};case ed:case nd:return{byteLength:2,components:4};case Hi:case td:case Ni:return{byteLength:4,components:1};case b_:case T_:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Qf}}));typeof window<"u"&&(window.__THREE__?Yt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Qf);function q_(){let e=null,t=!1,n=null,i=null;function s(r,o){n(r,o),i=e.requestAnimationFrame(s)}return{start:function(){t!==!0&&n!==null&&(i=e.requestAnimationFrame(s),t=!0)},stop:function(){e.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){n=r},setContext:function(r){e=r}}}function pS(e){const t=new WeakMap;function n(a,l){const c=a.array,u=a.usage,h=c.byteLength,f=e.createBuffer();e.bindBuffer(l,f),e.bufferData(l,c,u),a.onUploadCallback();let p;if(c instanceof Float32Array)p=e.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=e.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?p=e.HALF_FLOAT:p=e.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=e.SHORT;else if(c instanceof Uint32Array)p=e.UNSIGNED_INT;else if(c instanceof Int32Array)p=e.INT;else if(c instanceof Int8Array)p=e.BYTE;else if(c instanceof Uint8Array)p=e.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=e.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:h}}function i(a,l,c){const u=l.array,h=l.updateRanges;if(e.bindBuffer(c,a),h.length===0)e.bufferSubData(c,0,u);else{h.sort((p,_)=>p.start-_.start);let f=0;for(let p=1;p<h.length;p++){const _=h[f],M=h[p];M.start<=_.start+_.count+1?_.count=Math.max(_.count,M.start+M.count-_.start):(++f,h[f]=M)}h.length=f+1;for(let p=0,_=h.length;p<_;p++){const M=h[p];e.bufferSubData(c,M.start*u.BYTES_PER_ELEMENT,u,M.start,M.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=t.get(a);l&&(e.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const u=t.get(a);(!u||u.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=t.get(a);if(c===void 0)t.set(a,n(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var mS=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,gS=`#ifdef USE_ALPHAHASH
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
#endif`,_S=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,xS=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,vS=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,MS=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,SS=`#ifdef USE_AOMAP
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
#endif`,yS=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ES=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,bS=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,TS=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,AS=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,wS=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,RS=`#ifdef USE_IRIDESCENCE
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
#endif`,CS=`#ifdef USE_BUMPMAP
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
#endif`,PS=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,LS=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,DS=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,IS=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,US=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,NS=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,FS=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,OS=`#if defined( USE_COLOR_ALPHA )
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
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,BS=`#define PI 3.141592653589793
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
} // validated`,kS=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,zS=`vec3 transformedNormal = objectNormal;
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
#endif`,VS=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,GS=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,HS=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,WS=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,XS="gl_FragColor = linearToOutputTexel( gl_FragColor );",qS=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,YS=`#ifdef USE_ENVMAP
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
#endif`,jS=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,KS=`#ifdef USE_ENVMAP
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
#endif`,$S=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ZS=`#ifdef USE_ENVMAP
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
#endif`,JS=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,QS=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ty=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ey=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ny=`#ifdef USE_GRADIENTMAP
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
}`,iy=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,sy=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ry=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,oy=`uniform bool receiveShadow;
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
#endif`,ay=`#ifdef USE_ENVMAP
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
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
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
#endif`,ly=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,cy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,uy=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,hy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,fy=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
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
#endif`,dy=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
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
		vec3 iridescenceFresnelDielectric;
		vec3 iridescenceFresnelMetallic;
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
		return v;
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
	vec3 f0 = material.specularColorBlended;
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
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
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
vec3 BRDF_GGX_Multiscatter( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 singleScatter = BRDF_GGX( lightDir, viewDir, normal, material );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 dfgV = texture2D( dfgLUT, vec2( material.roughness, dotNV ) ).rg;
	vec2 dfgL = texture2D( dfgLUT, vec2( material.roughness, dotNL ) ).rg;
	vec3 FssEss_V = material.specularColorBlended * dfgV.x + material.specularF90 * dfgV.y;
	vec3 FssEss_L = material.specularColorBlended * dfgL.x + material.specularF90 * dfgL.y;
	float Ess_V = dfgV.x + dfgV.y;
	float Ess_L = dfgL.x + dfgL.y;
	float Ems_V = 1.0 - Ess_V;
	float Ems_L = 1.0 - Ess_L;
	vec3 Favg = material.specularColorBlended + ( 1.0 - material.specularColorBlended ) * 0.047619;
	vec3 Fms = FssEss_V * FssEss_L * Favg / ( 1.0 - Ems_V * Ems_L * Favg + EPSILON );
	float compensationFactor = Ems_V * Ems_L;
	vec3 multiScatter = Fms * compensationFactor;
	return singleScatter + multiScatter;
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
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( vec3( 1.0 ) - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	reflectedLight.directSpecular += irradiance * BRDF_GGX_Multiscatter( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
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
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnelDielectric, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceFresnelMetallic, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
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
}`,py=`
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
		material.iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( material.iridescenceFresnelDielectric, material.iridescenceFresnelMetallic, material.metalness );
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
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,my=`#if defined( RE_IndirectDiffuse )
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
#endif`,gy=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,_y=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,xy=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,vy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,My=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Sy=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,yy=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ey=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,by=`#if defined( USE_POINTS_UV )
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
#endif`,Ty=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ay=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,wy=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Ry=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Cy=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Py=`#ifdef USE_MORPHTARGETS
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
#endif`,Ly=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Dy=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Iy=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Uy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ny=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Fy=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Oy=`#ifdef USE_NORMALMAP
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
#endif`,By=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ky=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,zy=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Vy=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Gy=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Hy=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Wy=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Xy=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,qy=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Yy=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,jy=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ky=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,$y=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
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
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				float radius = shadowRadius * texelSize.x;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * 6.28318530718;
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
			shadowCoord.z += shadowBias;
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
			shadowCoord.z += shadowBias;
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * 6.28318530718;
			shadow = (
				texture( shadowMap, vec4( bd3D + ( tangent * vogelDiskSample( 0, 5, phi ).x + bitangent * vogelDiskSample( 0, 5, phi ).y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * vogelDiskSample( 1, 5, phi ).x + bitangent * vogelDiskSample( 1, 5, phi ).y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * vogelDiskSample( 2, 5, phi ).x + bitangent * vogelDiskSample( 2, 5, phi ).y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * vogelDiskSample( 3, 5, phi ).x + bitangent * vogelDiskSample( 3, 5, phi ).y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * vogelDiskSample( 4, 5, phi ).x + bitangent * vogelDiskSample( 4, 5, phi ).y ) * texelSize, dp ) )
			) * 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadow = step( depth, dp );
			#else
				shadow = step( dp, depth );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,Zy=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,Jy=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Qy=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
}`,tE=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,eE=`#ifdef USE_SKINNING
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
#endif`,nE=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,iE=`#ifdef USE_SKINNING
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
#endif`,sE=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,rE=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,oE=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,aE=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,lE=`#ifdef USE_TRANSMISSION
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
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,cE=`#ifdef USE_TRANSMISSION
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
#endif`,uE=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hE=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,fE=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,dE=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const pE=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,mE=`uniform sampler2D t2D;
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
}`,gE=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_E=`#ifdef ENVMAP_TYPE_CUBE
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
}`,xE=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,vE=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ME=`#include <common>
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
}`,SE=`#if DEPTH_PACKING == 3200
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
}`,yE=`#define DISTANCE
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
}`,EE=`#define DISTANCE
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
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,bE=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,TE=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,AE=`uniform float scale;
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
}`,wE=`uniform vec3 diffuse;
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
}`,RE=`#include <common>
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
}`,CE=`uniform vec3 diffuse;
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
}`,PE=`#define LAMBERT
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
}`,LE=`#define LAMBERT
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
}`,DE=`#define MATCAP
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
}`,IE=`#define MATCAP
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
}`,UE=`#define NORMAL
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
}`,NE=`#define NORMAL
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
}`,FE=`#define PHONG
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
}`,OE=`#define PHONG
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
}`,BE=`#define STANDARD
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
}`,kE=`#define STANDARD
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
}`,zE=`#define TOON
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
}`,VE=`#define TOON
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
}`,GE=`uniform float size;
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
}`,HE=`uniform vec3 diffuse;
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
}`,WE=`#include <common>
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
}`,XE=`uniform vec3 color;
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
}`,qE=`uniform float rotation;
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
}`,YE=`uniform vec3 diffuse;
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
}`,Qt={alphahash_fragment:mS,alphahash_pars_fragment:gS,alphamap_fragment:_S,alphamap_pars_fragment:xS,alphatest_fragment:vS,alphatest_pars_fragment:MS,aomap_fragment:SS,aomap_pars_fragment:yS,batching_pars_vertex:ES,batching_vertex:bS,begin_vertex:TS,beginnormal_vertex:AS,bsdfs:wS,iridescence_fragment:RS,bumpmap_pars_fragment:CS,clipping_planes_fragment:PS,clipping_planes_pars_fragment:LS,clipping_planes_pars_vertex:DS,clipping_planes_vertex:IS,color_fragment:US,color_pars_fragment:NS,color_pars_vertex:FS,color_vertex:OS,common:BS,cube_uv_reflection_fragment:kS,defaultnormal_vertex:zS,displacementmap_pars_vertex:VS,displacementmap_vertex:GS,emissivemap_fragment:HS,emissivemap_pars_fragment:WS,colorspace_fragment:XS,colorspace_pars_fragment:qS,envmap_fragment:YS,envmap_common_pars_fragment:jS,envmap_pars_fragment:KS,envmap_pars_vertex:$S,envmap_physical_pars_fragment:ay,envmap_vertex:ZS,fog_vertex:JS,fog_pars_vertex:QS,fog_fragment:ty,fog_pars_fragment:ey,gradientmap_pars_fragment:ny,lightmap_pars_fragment:iy,lights_lambert_fragment:sy,lights_lambert_pars_fragment:ry,lights_pars_begin:oy,lights_toon_fragment:ly,lights_toon_pars_fragment:cy,lights_phong_fragment:uy,lights_phong_pars_fragment:hy,lights_physical_fragment:fy,lights_physical_pars_fragment:dy,lights_fragment_begin:py,lights_fragment_maps:my,lights_fragment_end:gy,logdepthbuf_fragment:_y,logdepthbuf_pars_fragment:xy,logdepthbuf_pars_vertex:vy,logdepthbuf_vertex:My,map_fragment:Sy,map_pars_fragment:yy,map_particle_fragment:Ey,map_particle_pars_fragment:by,metalnessmap_fragment:Ty,metalnessmap_pars_fragment:Ay,morphinstance_vertex:wy,morphcolor_vertex:Ry,morphnormal_vertex:Cy,morphtarget_pars_vertex:Py,morphtarget_vertex:Ly,normal_fragment_begin:Dy,normal_fragment_maps:Iy,normal_pars_fragment:Uy,normal_pars_vertex:Ny,normal_vertex:Fy,normalmap_pars_fragment:Oy,clearcoat_normal_fragment_begin:By,clearcoat_normal_fragment_maps:ky,clearcoat_pars_fragment:zy,iridescence_pars_fragment:Vy,opaque_fragment:Gy,packing:Hy,premultiplied_alpha_fragment:Wy,project_vertex:Xy,dithering_fragment:qy,dithering_pars_fragment:Yy,roughnessmap_fragment:jy,roughnessmap_pars_fragment:Ky,shadowmap_pars_fragment:$y,shadowmap_pars_vertex:Zy,shadowmap_vertex:Jy,shadowmask_pars_fragment:Qy,skinbase_vertex:tE,skinning_pars_vertex:eE,skinning_vertex:nE,skinnormal_vertex:iE,specularmap_fragment:sE,specularmap_pars_fragment:rE,tonemapping_fragment:oE,tonemapping_pars_fragment:aE,transmission_fragment:lE,transmission_pars_fragment:cE,uv_pars_fragment:uE,uv_pars_vertex:hE,uv_vertex:fE,worldpos_vertex:dE,background_vert:pE,background_frag:mE,backgroundCube_vert:gE,backgroundCube_frag:_E,cube_vert:xE,cube_frag:vE,depth_vert:ME,depth_frag:SE,distance_vert:yE,distance_frag:EE,equirect_vert:bE,equirect_frag:TE,linedashed_vert:AE,linedashed_frag:wE,meshbasic_vert:RE,meshbasic_frag:CE,meshlambert_vert:PE,meshlambert_frag:LE,meshmatcap_vert:DE,meshmatcap_frag:IE,meshnormal_vert:UE,meshnormal_frag:NE,meshphong_vert:FE,meshphong_frag:OE,meshphysical_vert:BE,meshphysical_frag:kE,meshtoon_vert:zE,meshtoon_frag:VE,points_vert:GE,points_frag:HE,shadow_vert:WE,shadow_frag:XE,sprite_vert:qE,sprite_frag:YE},St={common:{diffuse:{value:new re(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Zt},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Zt}},envmap:{envMap:{value:null},envMapRotation:{value:new Zt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Zt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Zt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Zt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Zt},normalScale:{value:new Gt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Zt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Zt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Zt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Zt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new re(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new re(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0},uvTransform:{value:new Zt}},sprite:{diffuse:{value:new re(16777215)},opacity:{value:1},center:{value:new Gt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Zt},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0}}},Ii={basic:{uniforms:Mn([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.fog]),vertexShader:Qt.meshbasic_vert,fragmentShader:Qt.meshbasic_frag},lambert:{uniforms:Mn([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.fog,St.lights,{emissive:{value:new re(0)}}]),vertexShader:Qt.meshlambert_vert,fragmentShader:Qt.meshlambert_frag},phong:{uniforms:Mn([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.fog,St.lights,{emissive:{value:new re(0)},specular:{value:new re(1118481)},shininess:{value:30}}]),vertexShader:Qt.meshphong_vert,fragmentShader:Qt.meshphong_frag},standard:{uniforms:Mn([St.common,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.roughnessmap,St.metalnessmap,St.fog,St.lights,{emissive:{value:new re(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Qt.meshphysical_vert,fragmentShader:Qt.meshphysical_frag},toon:{uniforms:Mn([St.common,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.gradientmap,St.fog,St.lights,{emissive:{value:new re(0)}}]),vertexShader:Qt.meshtoon_vert,fragmentShader:Qt.meshtoon_frag},matcap:{uniforms:Mn([St.common,St.bumpmap,St.normalmap,St.displacementmap,St.fog,{matcap:{value:null}}]),vertexShader:Qt.meshmatcap_vert,fragmentShader:Qt.meshmatcap_frag},points:{uniforms:Mn([St.points,St.fog]),vertexShader:Qt.points_vert,fragmentShader:Qt.points_frag},dashed:{uniforms:Mn([St.common,St.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Qt.linedashed_vert,fragmentShader:Qt.linedashed_frag},depth:{uniforms:Mn([St.common,St.displacementmap]),vertexShader:Qt.depth_vert,fragmentShader:Qt.depth_frag},normal:{uniforms:Mn([St.common,St.bumpmap,St.normalmap,St.displacementmap,{opacity:{value:1}}]),vertexShader:Qt.meshnormal_vert,fragmentShader:Qt.meshnormal_frag},sprite:{uniforms:Mn([St.sprite,St.fog]),vertexShader:Qt.sprite_vert,fragmentShader:Qt.sprite_frag},background:{uniforms:{uvTransform:{value:new Zt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Qt.background_vert,fragmentShader:Qt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Zt}},vertexShader:Qt.backgroundCube_vert,fragmentShader:Qt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Qt.cube_vert,fragmentShader:Qt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Qt.equirect_vert,fragmentShader:Qt.equirect_frag},distance:{uniforms:Mn([St.common,St.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Qt.distance_vert,fragmentShader:Qt.distance_frag},shadow:{uniforms:Mn([St.lights,St.fog,{color:{value:new re(0)},opacity:{value:1}}]),vertexShader:Qt.shadow_vert,fragmentShader:Qt.shadow_frag}};Ii.physical={uniforms:Mn([Ii.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Zt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Zt},clearcoatNormalScale:{value:new Gt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Zt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Zt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Zt},sheen:{value:0},sheenColor:{value:new re(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Zt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Zt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Zt},transmissionSamplerSize:{value:new Gt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Zt},attenuationDistance:{value:0},attenuationColor:{value:new re(0)},specularColor:{value:new re(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Zt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Zt},anisotropyVector:{value:new Gt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Zt}}]),vertexShader:Qt.meshphysical_vert,fragmentShader:Qt.meshphysical_frag};const Ll={r:0,b:0,g:0},rr=new Si,jE=new De;function KE(e,t,n,i,s,r,o){const a=new re(0);let l=r===!0?0:1,c,u,h=null,f=0,p=null;function _(T){let E=T.isScene===!0?T.background:null;return E&&E.isTexture&&(E=(T.backgroundBlurriness>0?n:t).get(E)),E}function M(T){let E=!1;const w=_(T);w===null?d(a,l):w&&w.isColor&&(d(w,1),E=!0);const R=e.xr.getEnvironmentBlendMode();R==="additive"?i.buffers.color.setClear(0,0,0,1,o):R==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(e.autoClear||E)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function g(T,E){const w=_(E);w&&(w.isCubeTexture||w.mapping===Tc)?(u===void 0&&(u=new li(new Bo(1,1,1),new Wi({name:"BackgroundCubeMaterial",uniforms:bo(Ii.backgroundCube.uniforms),vertexShader:Ii.backgroundCube.vertexShader,fragmentShader:Ii.backgroundCube.fragmentShader,side:Dn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(R,L,O){this.matrixWorld.copyPosition(O.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),rr.copy(E.backgroundRotation),rr.x*=-1,rr.y*=-1,rr.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(rr.y*=-1,rr.z*=-1),u.material.uniforms.envMap.value=w,u.material.uniforms.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(jE.makeRotationFromEuler(rr)),u.material.toneMapped=ae.getTransfer(w.colorSpace)!==_e,(h!==w||f!==w.version||p!==e.toneMapping)&&(u.material.needsUpdate=!0,h=w,f=w.version,p=e.toneMapping),u.layers.enableAll(),T.unshift(u,u.geometry,u.material,0,0,null)):w&&w.isTexture&&(c===void 0&&(c=new li(new $a(2,2),new Wi({name:"BackgroundMaterial",uniforms:bo(Ii.background.uniforms),vertexShader:Ii.background.vertexShader,fragmentShader:Ii.background.fragmentShader,side:qs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=w,c.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,c.material.toneMapped=ae.getTransfer(w.colorSpace)!==_e,w.matrixAutoUpdate===!0&&w.updateMatrix(),c.material.uniforms.uvTransform.value.copy(w.matrix),(h!==w||f!==w.version||p!==e.toneMapping)&&(c.material.needsUpdate=!0,h=w,f=w.version,p=e.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null))}function d(T,E){T.getRGB(Ll,O_(e)),i.buffers.color.setClear(Ll.r,Ll.g,Ll.b,E,o)}function S(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(T,E=1){a.set(T),l=E,d(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(T){l=T,d(a,l)},render:M,addToRenderList:g,dispose:S}}function $E(e,t){const n=e.getParameter(e.MAX_VERTEX_ATTRIBS),i={},s=f(null);let r=s,o=!1;function a(b,U,j,q,V){let Q=!1;const $=h(q,j,U);r!==$&&(r=$,c(r.object)),Q=p(b,q,j,V),Q&&_(b,q,j,V),V!==null&&t.update(V,e.ELEMENT_ARRAY_BUFFER),(Q||o)&&(o=!1,E(b,U,j,q),V!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(V).buffer))}function l(){return e.createVertexArray()}function c(b){return e.bindVertexArray(b)}function u(b){return e.deleteVertexArray(b)}function h(b,U,j){const q=j.wireframe===!0;let V=i[b.id];V===void 0&&(V={},i[b.id]=V);let Q=V[U.id];Q===void 0&&(Q={},V[U.id]=Q);let $=Q[q];return $===void 0&&($=f(l()),Q[q]=$),$}function f(b){const U=[],j=[],q=[];for(let V=0;V<n;V++)U[V]=0,j[V]=0,q[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:j,attributeDivisors:q,object:b,attributes:{},index:null}}function p(b,U,j,q){const V=r.attributes,Q=U.attributes;let $=0;const G=j.getAttributes();for(const tt in G)if(G[tt].location>=0){const ft=V[tt];let pt=Q[tt];if(pt===void 0&&(tt==="instanceMatrix"&&b.instanceMatrix&&(pt=b.instanceMatrix),tt==="instanceColor"&&b.instanceColor&&(pt=b.instanceColor)),ft===void 0||ft.attribute!==pt||pt&&ft.data!==pt.data)return!0;$++}return r.attributesNum!==$||r.index!==q}function _(b,U,j,q){const V={},Q=U.attributes;let $=0;const G=j.getAttributes();for(const tt in G)if(G[tt].location>=0){let ft=Q[tt];ft===void 0&&(tt==="instanceMatrix"&&b.instanceMatrix&&(ft=b.instanceMatrix),tt==="instanceColor"&&b.instanceColor&&(ft=b.instanceColor));const pt={};pt.attribute=ft,ft&&ft.data&&(pt.data=ft.data),V[tt]=pt,$++}r.attributes=V,r.attributesNum=$,r.index=q}function M(){const b=r.newAttributes;for(let U=0,j=b.length;U<j;U++)b[U]=0}function g(b){d(b,0)}function d(b,U){const j=r.newAttributes,q=r.enabledAttributes,V=r.attributeDivisors;j[b]=1,q[b]===0&&(e.enableVertexAttribArray(b),q[b]=1),V[b]!==U&&(e.vertexAttribDivisor(b,U),V[b]=U)}function S(){const b=r.newAttributes,U=r.enabledAttributes;for(let j=0,q=U.length;j<q;j++)U[j]!==b[j]&&(e.disableVertexAttribArray(j),U[j]=0)}function T(b,U,j,q,V,Q,$){$===!0?e.vertexAttribIPointer(b,U,j,V,Q):e.vertexAttribPointer(b,U,j,q,V,Q)}function E(b,U,j,q){M();const V=q.attributes,Q=j.getAttributes(),$=U.defaultAttributeValues;for(const G in Q){const tt=Q[G];if(tt.location>=0){let dt=V[G];if(dt===void 0&&(G==="instanceMatrix"&&b.instanceMatrix&&(dt=b.instanceMatrix),G==="instanceColor"&&b.instanceColor&&(dt=b.instanceColor)),dt!==void 0){const ft=dt.normalized,pt=dt.itemSize,Bt=t.get(dt);if(Bt===void 0)continue;const qt=Bt.buffer,pe=Bt.type,ie=Bt.bytesPerElement,nt=pe===e.INT||pe===e.UNSIGNED_INT||dt.gpuType===td;if(dt.isInterleavedBufferAttribute){const ot=dt.data,Et=ot.stride,Xt=dt.offset;if(ot.isInstancedInterleavedBuffer){for(let bt=0;bt<tt.locationSize;bt++)d(tt.location+bt,ot.meshPerAttribute);b.isInstancedMesh!==!0&&q._maxInstanceCount===void 0&&(q._maxInstanceCount=ot.meshPerAttribute*ot.count)}else for(let bt=0;bt<tt.locationSize;bt++)g(tt.location+bt);e.bindBuffer(e.ARRAY_BUFFER,qt);for(let bt=0;bt<tt.locationSize;bt++)T(tt.location+bt,pt/tt.locationSize,pe,ft,Et*ie,(Xt+pt/tt.locationSize*bt)*ie,nt)}else{if(dt.isInstancedBufferAttribute){for(let ot=0;ot<tt.locationSize;ot++)d(tt.location+ot,dt.meshPerAttribute);b.isInstancedMesh!==!0&&q._maxInstanceCount===void 0&&(q._maxInstanceCount=dt.meshPerAttribute*dt.count)}else for(let ot=0;ot<tt.locationSize;ot++)g(tt.location+ot);e.bindBuffer(e.ARRAY_BUFFER,qt);for(let ot=0;ot<tt.locationSize;ot++)T(tt.location+ot,pt/tt.locationSize,pe,ft,pt*ie,pt/tt.locationSize*ot*ie,nt)}}else if($!==void 0){const ft=$[G];if(ft!==void 0)switch(ft.length){case 2:e.vertexAttrib2fv(tt.location,ft);break;case 3:e.vertexAttrib3fv(tt.location,ft);break;case 4:e.vertexAttrib4fv(tt.location,ft);break;default:e.vertexAttrib1fv(tt.location,ft)}}}}S()}function w(){O();for(const b in i){const U=i[b];for(const j in U){const q=U[j];for(const V in q)u(q[V].object),delete q[V];delete U[j]}delete i[b]}}function R(b){if(i[b.id]===void 0)return;const U=i[b.id];for(const j in U){const q=U[j];for(const V in q)u(q[V].object),delete q[V];delete U[j]}delete i[b.id]}function L(b){for(const U in i){const j=i[U];if(j[b.id]===void 0)continue;const q=j[b.id];for(const V in q)u(q[V].object),delete q[V];delete j[b.id]}}function O(){v(),o=!0,r!==s&&(r=s,c(r.object))}function v(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:O,resetDefaultState:v,dispose:w,releaseStatesOfGeometry:R,releaseStatesOfProgram:L,initAttributes:M,enableAttribute:g,disableUnusedAttributes:S}}function ZE(e,t,n){let i;function s(c){i=c}function r(c,u){e.drawArrays(i,c,u),n.update(u,i,1)}function o(c,u,h){h!==0&&(e.drawArraysInstanced(i,c,u,h),n.update(u,i,h))}function a(c,u,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,u,0,h);let p=0;for(let _=0;_<h;_++)p+=u[_];n.update(p,i,1)}function l(c,u,h,f){if(h===0)return;const p=t.get("WEBGL_multi_draw");if(p===null)for(let _=0;_<c.length;_++)o(c[_],u[_],f[_]);else{p.multiDrawArraysInstancedWEBGL(i,c,0,u,0,f,0,h);let _=0;for(let M=0;M<h;M++)_+=u[M]*f[M];n.update(_,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function JE(e,t,n,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const L=t.get("EXT_texture_filter_anisotropic");s=e.getParameter(L.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(L){return!(L!==gi&&i.convert(L)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(L){const O=L===ms&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(L!==Hn&&i.convert(L)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE)&&L!==Ni&&!O)}function l(L){if(L==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";L="mediump"}return L==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=n.precision!==void 0?n.precision:"highp";const u=l(c);u!==c&&(Yt("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const h=n.logarithmicDepthBuffer===!0,f=n.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),_=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),d=e.getParameter(e.MAX_VERTEX_ATTRIBS),S=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),T=e.getParameter(e.MAX_VARYING_VECTORS),E=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),w=e.getParameter(e.MAX_SAMPLES),R=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:p,maxVertexTextures:_,maxTextureSize:M,maxCubemapSize:g,maxAttributes:d,maxVertexUniforms:S,maxVaryings:T,maxFragmentUniforms:E,maxSamples:w,samples:R}}function QE(e){const t=this;let n=null,i=0,s=!1,r=!1;const o=new Fs,a=new Zt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){const p=h.length!==0||f||i!==0||s;return s=f,i=h.length,p},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){n=u(h,f,0)},this.setState=function(h,f,p){const _=h.clippingPlanes,M=h.clipIntersection,g=h.clipShadows,d=e.get(h);if(!s||_===null||_.length===0||r&&!g)r?u(null):c();else{const S=r?0:i,T=S*4;let E=d.clippingState||null;l.value=E,E=u(_,f,T,p);for(let w=0;w!==T;++w)E[w]=n[w];d.clippingState=E,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=S}};function c(){l.value!==n&&(l.value=n,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function u(h,f,p,_){const M=h!==null?h.length:0;let g=null;if(M!==0){if(g=l.value,_!==!0||g===null){const d=p+M*4,S=f.matrixWorldInverse;a.getNormalMatrix(S),(g===null||g.length<d)&&(g=new Float32Array(d));for(let T=0,E=p;T!==M;++T,E+=4)o.copy(h[T]).applyMatrix4(S,a),o.normal.toArray(g,E),g[E+3]=o.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=M,t.numIntersection=0,g}}function tb(e){let t=new WeakMap;function n(o,a){return a===Th?o.mapping=yr:a===Ah&&(o.mapping=So),o}function i(o){if(o&&o.isTexture){const a=o.mapping;if(a===Th||a===Ah)if(t.has(o)){const l=t.get(o).texture;return n(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new z_(l.height);return c.fromEquirectangularTexture(e,o),t.set(o,c),o.addEventListener("dispose",s),n(c.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}const zs=4,Dm=[.125,.215,.35,.446,.526,.582],hr=20,eb=256,la=new X_,Im=new re;let zu=null,Vu=0,Gu=0,Hu=!1;const nb=new B;class Um{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(t,n=0,i=.1,s=100,r={}){const{size:o=256,position:a=nb}=r;zu=this._renderer.getRenderTarget(),Vu=this._renderer.getActiveCubeFace(),Gu=this._renderer.getActiveMipmapLevel(),Hu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,i,s,l,a),n>0&&this._blur(l,0,0,n),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,n=null){return this._fromTexture(t,n)}fromCubemap(t,n=null){return this._fromTexture(t,n)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Om(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Fm(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodMeshes.length;t++)this._lodMeshes[t].geometry.dispose()}_cleanup(t){this._renderer.setRenderTarget(zu,Vu,Gu),this._renderer.xr.enabled=Hu,t.scissorTest=!1,Jr(t,0,0,t.width,t.height)}_fromTexture(t,n){t.mapping===yr||t.mapping===So?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),zu=this._renderer.getRenderTarget(),Vu=this._renderer.getActiveCubeFace(),Gu=this._renderer.getActiveMipmapLevel(),Hu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=n||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),n=4*this._cubeSize,i={magFilter:dn,minFilter:dn,generateMipmaps:!1,type:ms,format:gi,colorSpace:Eo,depthBuffer:!1},s=Nm(t,n,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==n){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Nm(t,n,i);const{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=ib(r)),this._blurMaterial=rb(r,t,n),this._ggxMaterial=sb(r,t,n)}return s}_compileMaterial(t){const n=new li(new ci,t);this._renderer.compile(n,la)}_sceneToCubeUV(t,n,i,s,r){const l=new Gn(90,1,n,i),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,p=h.toneMapping;h.getClearColor(Im),h.toneMapping=ki,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(s),h.clearDepth(),h.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new li(new Bo,new hd({name:"PMREM.Background",side:Dn,depthWrite:!1,depthTest:!1})));const M=this._backgroundBox,g=M.material;let d=!1;const S=t.background;S?S.isColor&&(g.color.copy(S),t.background=null,d=!0):(g.color.copy(Im),d=!0);for(let T=0;T<6;T++){const E=T%3;E===0?(l.up.set(0,c[T],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+u[T],r.y,r.z)):E===1?(l.up.set(0,0,c[T]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+u[T],r.z)):(l.up.set(0,c[T],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+u[T]));const w=this._cubeSize;Jr(s,E*w,T>2?w:0,w,w),h.setRenderTarget(s),d&&h.render(M,l),h.render(t,l)}h.toneMapping=p,h.autoClear=f,t.background=S}_textureToCubeUV(t,n){const i=this._renderer,s=t.mapping===yr||t.mapping===So;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Om()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Fm());const r=s?this._cubemapMaterial:this._equirectMaterial,o=this._lodMeshes[0];o.material=r;const a=r.uniforms;a.envMap.value=t;const l=this._cubeSize;Jr(n,0,0,3*l,2*l),i.setRenderTarget(n),i.render(o,la)}_applyPMREM(t){const n=this._renderer,i=n.autoClear;n.autoClear=!1;const s=this._lodMeshes.length;for(let r=1;r<s;r++)this._applyGGXFilter(t,r-1,r);n.autoClear=i}_applyGGXFilter(t,n,i){const s=this._renderer,r=this._pingPongRenderTarget,o=this._ggxMaterial,a=this._lodMeshes[i];a.material=o;const l=o.uniforms,c=i/(this._lodMeshes.length-1),u=n/(this._lodMeshes.length-1),h=Math.sqrt(c*c-u*u),f=0+c*1.25,p=h*f,{_lodMax:_}=this,M=this._sizeLods[i],g=3*M*(i>_-zs?i-_+zs:0),d=4*(this._cubeSize-M);l.envMap.value=t.texture,l.roughness.value=p,l.mipInt.value=_-n,Jr(r,g,d,3*M,2*M),s.setRenderTarget(r),s.render(a,la),l.envMap.value=r.texture,l.roughness.value=0,l.mipInt.value=_-i,Jr(t,g,d,3*M,2*M),s.setRenderTarget(t),s.render(a,la)}_blur(t,n,i,s,r){const o=this._pingPongRenderTarget;this._halfBlur(t,o,n,i,s,"latitudinal",r),this._halfBlur(o,t,i,i,s,"longitudinal",r)}_halfBlur(t,n,i,s,r,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&oe("blur direction must be either latitudinal or longitudinal!");const u=3,h=this._lodMeshes[s];h.material=c;const f=c.uniforms,p=this._sizeLods[i]-1,_=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*hr-1),M=r/_,g=isFinite(r)?1+Math.floor(u*M):hr;g>hr&&Yt(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${hr}`);const d=[];let S=0;for(let L=0;L<hr;++L){const O=L/M,v=Math.exp(-O*O/2);d.push(v),L===0?S+=v:L<g&&(S+=2*v)}for(let L=0;L<d.length;L++)d[L]=d[L]/S;f.envMap.value=t.texture,f.samples.value=g,f.weights.value=d,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);const{_lodMax:T}=this;f.dTheta.value=_,f.mipInt.value=T-i;const E=this._sizeLods[s],w=3*E*(s>T-zs?s-T+zs:0),R=4*(this._cubeSize-E);Jr(n,w,R,3*E,2*E),l.setRenderTarget(n),l.render(h,la)}}function ib(e){const t=[],n=[],i=[];let s=e;const r=e-zs+1+Dm.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);t.push(a);let l=1/a;o>e-zs?l=Dm[o-e+zs-1]:o===0&&(l=0),n.push(l);const c=1/(a-2),u=-c,h=1+c,f=[u,u,h,u,h,h,u,u,h,h,u,h],p=6,_=6,M=3,g=2,d=1,S=new Float32Array(M*_*p),T=new Float32Array(g*_*p),E=new Float32Array(d*_*p);for(let R=0;R<p;R++){const L=R%3*2/3-1,O=R>2?0:-1,v=[L,O,0,L+2/3,O,0,L+2/3,O+1,0,L,O,0,L+2/3,O+1,0,L,O+1,0];S.set(v,M*_*R),T.set(f,g*_*R);const b=[R,R,R,R,R,R];E.set(b,d*_*R)}const w=new ci;w.setAttribute("position",new vi(S,M)),w.setAttribute("uv",new vi(T,g)),w.setAttribute("faceIndex",new vi(E,d)),i.push(new li(w,null)),s>zs&&s--}return{lodMeshes:i,sizeLods:t,sigmas:n}}function Nm(e,t,n){const i=new zi(e,t,n);return i.texture.mapping=Tc,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Jr(e,t,n,i,s){e.viewport.set(t,n,i,s),e.scissor.set(t,n,i,s)}function sb(e,t,n){return new Wi({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:eb,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:wc(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 3.2: Transform view direction to hemisphere configuration
				vec3 Vh = normalize(vec3(alpha * V.x, alpha * V.y, V.z));

				// Section 4.1: Orthonormal basis
				float lensq = Vh.x * Vh.x + Vh.y * Vh.y;
				vec3 T1 = lensq > 0.0 ? vec3(-Vh.y, Vh.x, 0.0) / sqrt(lensq) : vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(Vh, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + Vh.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * Vh;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:cs,depthTest:!1,depthWrite:!1})}function rb(e,t,n){const i=new Float32Array(hr),s=new B(0,1,0);return new Wi({name:"SphericalGaussianBlur",defines:{n:hr,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:wc(),fragmentShader:`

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
		`,blending:cs,depthTest:!1,depthWrite:!1})}function Fm(){return new Wi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:wc(),fragmentShader:`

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
		`,blending:cs,depthTest:!1,depthWrite:!1})}function Om(){return new Wi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:wc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:cs,depthTest:!1,depthWrite:!1})}function wc(){return`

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
	`}function ob(e){let t=new WeakMap,n=null;function i(a){if(a&&a.isTexture){const l=a.mapping,c=l===Th||l===Ah,u=l===yr||l===So;if(c||u){let h=t.get(a);const f=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return n===null&&(n=new Um(e)),h=c?n.fromEquirectangular(a,h):n.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),h.texture;if(h!==void 0)return h.texture;{const p=a.image;return c&&p&&p.height>0||u&&p&&s(p)?(n===null&&(n=new Um(e)),h=c?n.fromEquirectangular(a):n.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),a.addEventListener("dispose",r),h.texture):null}}}return a}function s(a){let l=0;const c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function r(a){const l=a.target;l.removeEventListener("dispose",r);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:o}}function ab(e){const t={};function n(i){if(t[i]!==void 0)return t[i];const s=e.getExtension(i);return t[i]=s,s}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){const s=n(i);return s===null&&ka("WebGLRenderer: "+i+" extension not supported."),s}}}function lb(e,t,n,i){const s={},r=new WeakMap;function o(h){const f=h.target;f.index!==null&&t.remove(f.index);for(const _ in f.attributes)t.remove(f.attributes[_]);f.removeEventListener("dispose",o),delete s[f.id];const p=r.get(f);p&&(t.remove(p),r.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,n.memory.geometries--}function a(h,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,n.memory.geometries++),f}function l(h){const f=h.attributes;for(const p in f)t.update(f[p],e.ARRAY_BUFFER)}function c(h){const f=[],p=h.index,_=h.attributes.position;let M=0;if(p!==null){const S=p.array;M=p.version;for(let T=0,E=S.length;T<E;T+=3){const w=S[T+0],R=S[T+1],L=S[T+2];f.push(w,R,R,L,L,w)}}else if(_!==void 0){const S=_.array;M=_.version;for(let T=0,E=S.length/3-1;T<E;T+=3){const w=T+0,R=T+1,L=T+2;f.push(w,R,R,L,L,w)}}else return;const g=new(P_(f)?F_:N_)(f,1);g.version=M;const d=r.get(h);d&&t.remove(d),r.set(h,g)}function u(h){const f=r.get(h);if(f){const p=h.index;p!==null&&f.version<p.version&&c(h)}else c(h);return r.get(h)}return{get:a,update:l,getWireframeAttribute:u}}function cb(e,t,n){let i;function s(f){i=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,p){e.drawElements(i,p,r,f*o),n.update(p,i,1)}function c(f,p,_){_!==0&&(e.drawElementsInstanced(i,p,r,f*o,_),n.update(p,i,_))}function u(f,p,_){if(_===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,r,f,0,_);let g=0;for(let d=0;d<_;d++)g+=p[d];n.update(g,i,1)}function h(f,p,_,M){if(_===0)return;const g=t.get("WEBGL_multi_draw");if(g===null)for(let d=0;d<f.length;d++)c(f[d]/o,p[d],M[d]);else{g.multiDrawElementsInstancedWEBGL(i,p,0,r,f,0,M,0,_);let d=0;for(let S=0;S<_;S++)d+=p[S]*M[S];n.update(d,i,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function ub(e){const t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(n.calls++,o){case e.TRIANGLES:n.triangles+=a*(r/3);break;case e.LINES:n.lines+=a*(r/2);break;case e.LINE_STRIP:n.lines+=a*(r-1);break;case e.LINE_LOOP:n.lines+=a*r;break;case e.POINTS:n.points+=a*r;break;default:oe("WebGLInfo: Unknown draw mode:",o);break}}function s(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:s,update:i}}function hb(e,t,n){const i=new WeakMap,s=new Be;function r(o,a,l){const c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0;let f=i.get(a);if(f===void 0||f.count!==h){let b=function(){O.dispose(),i.delete(a),a.removeEventListener("dispose",b)};var p=b;f!==void 0&&f.texture.dispose();const _=a.morphAttributes.position!==void 0,M=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,d=a.morphAttributes.position||[],S=a.morphAttributes.normal||[],T=a.morphAttributes.color||[];let E=0;_===!0&&(E=1),M===!0&&(E=2),g===!0&&(E=3);let w=a.attributes.position.count*E,R=1;w>t.maxTextureSize&&(R=Math.ceil(w/t.maxTextureSize),w=t.maxTextureSize);const L=new Float32Array(w*R*4*h),O=new L_(L,w,R,h);O.type=Ni,O.needsUpdate=!0;const v=E*4;for(let U=0;U<h;U++){const j=d[U],q=S[U],V=T[U],Q=w*R*4*U;for(let $=0;$<j.count;$++){const G=$*v;_===!0&&(s.fromBufferAttribute(j,$),L[Q+G+0]=s.x,L[Q+G+1]=s.y,L[Q+G+2]=s.z,L[Q+G+3]=0),M===!0&&(s.fromBufferAttribute(q,$),L[Q+G+4]=s.x,L[Q+G+5]=s.y,L[Q+G+6]=s.z,L[Q+G+7]=0),g===!0&&(s.fromBufferAttribute(V,$),L[Q+G+8]=s.x,L[Q+G+9]=s.y,L[Q+G+10]=s.z,L[Q+G+11]=V.itemSize===4?s.w:1)}}f={count:h,texture:O,size:new Gt(w,R)},i.set(a,f),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(e,"morphTexture",o.morphTexture,n);else{let _=0;for(let g=0;g<c.length;g++)_+=c[g];const M=a.morphTargetsRelative?1:1-_;l.getUniforms().setValue(e,"morphTargetBaseInfluence",M),l.getUniforms().setValue(e,"morphTargetInfluences",c)}l.getUniforms().setValue(e,"morphTargetsTexture",f.texture,n),l.getUniforms().setValue(e,"morphTargetsTextureSize",f.size)}return{update:r}}function fb(e,t,n,i){let s=new WeakMap;function r(l){const c=i.render.frame,u=l.geometry,h=t.get(l,u);if(s.get(h)!==c&&(t.update(h),s.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(n.update(l.instanceMatrix,e.ARRAY_BUFFER),l.instanceColor!==null&&n.update(l.instanceColor,e.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return h}function o(){s=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),n.remove(c.instanceMatrix),c.instanceColor!==null&&n.remove(c.instanceColor)}return{update:r,dispose:o}}const db={[p_]:"LINEAR_TONE_MAPPING",[m_]:"REINHARD_TONE_MAPPING",[g_]:"CINEON_TONE_MAPPING",[__]:"ACES_FILMIC_TONE_MAPPING",[v_]:"AGX_TONE_MAPPING",[M_]:"NEUTRAL_TONE_MAPPING",[x_]:"CUSTOM_TONE_MAPPING"};function pb(e,t,n,i,s){const r=new zi(t,n,{type:e,depthBuffer:i,stencilBuffer:s}),o=new zi(t,n,{type:ms,depthBuffer:!1,stencilBuffer:!1}),a=new ci;a.setAttribute("position",new En([-1,3,0,-1,-1,0,3,-1,0],3)),a.setAttribute("uv",new En([0,2,0,0,2,0],2));const l=new nS({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),c=new li(a,l),u=new X_(-1,1,1,-1,0,1);let h=null,f=null,p=!1,_,M=null,g=[],d=!1;this.setSize=function(S,T){r.setSize(S,T),o.setSize(S,T);for(let E=0;E<g.length;E++){const w=g[E];w.setSize&&w.setSize(S,T)}},this.setEffects=function(S){g=S,d=g.length>0&&g[0].isRenderPass===!0;const T=r.width,E=r.height;for(let w=0;w<g.length;w++){const R=g[w];R.setSize&&R.setSize(T,E)}},this.begin=function(S,T){if(p||S.toneMapping===ki&&g.length===0)return!1;if(M=T,T!==null){const E=T.width,w=T.height;(r.width!==E||r.height!==w)&&this.setSize(E,w)}return d===!1&&S.setRenderTarget(r),_=S.toneMapping,S.toneMapping=ki,!0},this.hasRenderPass=function(){return d},this.end=function(S,T){S.toneMapping=_,p=!0;let E=r,w=o;for(let R=0;R<g.length;R++){const L=g[R];if(L.enabled!==!1&&(L.render(S,w,E,T),L.needsSwap!==!1)){const O=E;E=w,w=O}}if(h!==S.outputColorSpace||f!==S.toneMapping){h=S.outputColorSpace,f=S.toneMapping,l.defines={},ae.getTransfer(h)===_e&&(l.defines.SRGB_TRANSFER="");const R=db[f];R&&(l.defines[R]=""),l.needsUpdate=!0}l.uniforms.tDiffuse.value=E.texture,S.setRenderTarget(M),S.render(c,u),M=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){r.dispose(),o.dispose(),a.dispose(),l.dispose()}}const Y_=new an,uf=new Va(1,1),j_=new L_,K_=new LM,$_=new k_,Bm=[],km=[],zm=new Float32Array(16),Vm=new Float32Array(9),Gm=new Float32Array(4);function ko(e,t,n){const i=e[0];if(i<=0||i>0)return e;const s=t*n;let r=Bm[s];if(r===void 0&&(r=new Float32Array(s),Bm[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=n,e[o].toArray(r,a)}return r}function Ze(e,t){if(e.length!==t.length)return!1;for(let n=0,i=e.length;n<i;n++)if(e[n]!==t[n])return!1;return!0}function Je(e,t){for(let n=0,i=t.length;n<i;n++)e[n]=t[n]}function Rc(e,t){let n=km[t];n===void 0&&(n=new Int32Array(t),km[t]=n);for(let i=0;i!==t;++i)n[i]=e.allocateTextureUnit();return n}function mb(e,t){const n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function gb(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Ze(n,t))return;e.uniform2fv(this.addr,t),Je(n,t)}}function _b(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(Ze(n,t))return;e.uniform3fv(this.addr,t),Je(n,t)}}function xb(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Ze(n,t))return;e.uniform4fv(this.addr,t),Je(n,t)}}function vb(e,t){const n=this.cache,i=t.elements;if(i===void 0){if(Ze(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),Je(n,t)}else{if(Ze(n,i))return;Gm.set(i),e.uniformMatrix2fv(this.addr,!1,Gm),Je(n,i)}}function Mb(e,t){const n=this.cache,i=t.elements;if(i===void 0){if(Ze(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),Je(n,t)}else{if(Ze(n,i))return;Vm.set(i),e.uniformMatrix3fv(this.addr,!1,Vm),Je(n,i)}}function Sb(e,t){const n=this.cache,i=t.elements;if(i===void 0){if(Ze(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),Je(n,t)}else{if(Ze(n,i))return;zm.set(i),e.uniformMatrix4fv(this.addr,!1,zm),Je(n,i)}}function yb(e,t){const n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function Eb(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Ze(n,t))return;e.uniform2iv(this.addr,t),Je(n,t)}}function bb(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Ze(n,t))return;e.uniform3iv(this.addr,t),Je(n,t)}}function Tb(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Ze(n,t))return;e.uniform4iv(this.addr,t),Je(n,t)}}function Ab(e,t){const n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function wb(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Ze(n,t))return;e.uniform2uiv(this.addr,t),Je(n,t)}}function Rb(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Ze(n,t))return;e.uniform3uiv(this.addr,t),Je(n,t)}}function Cb(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Ze(n,t))return;e.uniform4uiv(this.addr,t),Je(n,t)}}function Pb(e,t,n){const i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(e.uniform1i(this.addr,s),i[0]=s);let r;this.type===e.SAMPLER_2D_SHADOW?(uf.compareFunction=n.isReversedDepthBuffer()?ad:od,r=uf):r=Y_,n.setTexture2D(t||r,s)}function Lb(e,t,n){const i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(e.uniform1i(this.addr,s),i[0]=s),n.setTexture3D(t||K_,s)}function Db(e,t,n){const i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(e.uniform1i(this.addr,s),i[0]=s),n.setTextureCube(t||$_,s)}function Ib(e,t,n){const i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(e.uniform1i(this.addr,s),i[0]=s),n.setTexture2DArray(t||j_,s)}function Ub(e){switch(e){case 5126:return mb;case 35664:return gb;case 35665:return _b;case 35666:return xb;case 35674:return vb;case 35675:return Mb;case 35676:return Sb;case 5124:case 35670:return yb;case 35667:case 35671:return Eb;case 35668:case 35672:return bb;case 35669:case 35673:return Tb;case 5125:return Ab;case 36294:return wb;case 36295:return Rb;case 36296:return Cb;case 35678:case 36198:case 36298:case 36306:case 35682:return Pb;case 35679:case 36299:case 36307:return Lb;case 35680:case 36300:case 36308:case 36293:return Db;case 36289:case 36303:case 36311:case 36292:return Ib}}function Nb(e,t){e.uniform1fv(this.addr,t)}function Fb(e,t){const n=ko(t,this.size,2);e.uniform2fv(this.addr,n)}function Ob(e,t){const n=ko(t,this.size,3);e.uniform3fv(this.addr,n)}function Bb(e,t){const n=ko(t,this.size,4);e.uniform4fv(this.addr,n)}function kb(e,t){const n=ko(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function zb(e,t){const n=ko(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function Vb(e,t){const n=ko(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function Gb(e,t){e.uniform1iv(this.addr,t)}function Hb(e,t){e.uniform2iv(this.addr,t)}function Wb(e,t){e.uniform3iv(this.addr,t)}function Xb(e,t){e.uniform4iv(this.addr,t)}function qb(e,t){e.uniform1uiv(this.addr,t)}function Yb(e,t){e.uniform2uiv(this.addr,t)}function jb(e,t){e.uniform3uiv(this.addr,t)}function Kb(e,t){e.uniform4uiv(this.addr,t)}function $b(e,t,n){const i=this.cache,s=t.length,r=Rc(n,s);Ze(i,r)||(e.uniform1iv(this.addr,r),Je(i,r));let o;this.type===e.SAMPLER_2D_SHADOW?o=uf:o=Y_;for(let a=0;a!==s;++a)n.setTexture2D(t[a]||o,r[a])}function Zb(e,t,n){const i=this.cache,s=t.length,r=Rc(n,s);Ze(i,r)||(e.uniform1iv(this.addr,r),Je(i,r));for(let o=0;o!==s;++o)n.setTexture3D(t[o]||K_,r[o])}function Jb(e,t,n){const i=this.cache,s=t.length,r=Rc(n,s);Ze(i,r)||(e.uniform1iv(this.addr,r),Je(i,r));for(let o=0;o!==s;++o)n.setTextureCube(t[o]||$_,r[o])}function Qb(e,t,n){const i=this.cache,s=t.length,r=Rc(n,s);Ze(i,r)||(e.uniform1iv(this.addr,r),Je(i,r));for(let o=0;o!==s;++o)n.setTexture2DArray(t[o]||j_,r[o])}function tT(e){switch(e){case 5126:return Nb;case 35664:return Fb;case 35665:return Ob;case 35666:return Bb;case 35674:return kb;case 35675:return zb;case 35676:return Vb;case 5124:case 35670:return Gb;case 35667:case 35671:return Hb;case 35668:case 35672:return Wb;case 35669:case 35673:return Xb;case 5125:return qb;case 36294:return Yb;case 36295:return jb;case 36296:return Kb;case 35678:case 36198:case 36298:case 36306:case 35682:return $b;case 35679:case 36299:case 36307:return Zb;case 35680:case 36300:case 36308:case 36293:return Jb;case 36289:case 36303:case 36311:case 36292:return Qb}}class eT{constructor(t,n,i){this.id=t,this.addr=i,this.cache=[],this.type=n.type,this.setValue=Ub(n.type)}}class nT{constructor(t,n,i){this.id=t,this.addr=i,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=tT(n.type)}}class iT{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,n,i){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(t,n[a.id],i)}}}const Wu=/(\w+)(\])?(\[|\.)?/g;function Hm(e,t){e.seq.push(t),e.map[t.id]=t}function sT(e,t,n){const i=e.name,s=i.length;for(Wu.lastIndex=0;;){const r=Wu.exec(i),o=Wu.lastIndex;let a=r[1];const l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Hm(n,c===void 0?new eT(a,e,t):new nT(a,e,t));break}else{let h=n.map[a];h===void 0&&(h=new iT(a),Hm(n,h)),n=h}}}class $l{constructor(t,n){this.seq=[],this.map={};const i=t.getProgramParameter(n,t.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){const a=t.getActiveUniform(n,o),l=t.getUniformLocation(n,a.name);sT(a,l,this)}const s=[],r=[];for(const o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,n,i,s){const r=this.map[n];r!==void 0&&r.setValue(t,i,s)}setOptional(t,n,i){const s=n[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,n,i,s){for(let r=0,o=n.length;r!==o;++r){const a=n[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,n){const i=[];for(let s=0,r=t.length;s!==r;++s){const o=t[s];o.id in n&&i.push(o)}return i}}function Wm(e,t,n){const i=e.createShader(t);return e.shaderSource(i,n),e.compileShader(i),i}const rT=37297;let oT=0;function aT(e,t){const n=e.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,n.length);for(let o=s;o<r;o++){const a=o+1;i.push(`${a===t?">":" "} ${a}: ${n[o]}`)}return i.join(`
`)}const Xm=new Zt;function lT(e){ae._getMatrix(Xm,ae.workingColorSpace,e);const t=`mat3( ${Xm.elements.map(n=>n.toFixed(4))} )`;switch(ae.getTransfer(e)){case rc:return[t,"LinearTransferOETF"];case _e:return[t,"sRGBTransferOETF"];default:return Yt("WebGLProgram: Unsupported color space: ",e),[t,"LinearTransferOETF"]}}function qm(e,t,n){const i=e.getShaderParameter(t,e.COMPILE_STATUS),r=(e.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";const o=/ERROR: 0:(\d+)/.exec(r);if(o){const a=parseInt(o[1]);return n.toUpperCase()+`

`+r+`

`+aT(e.getShaderSource(t),a)}else return r}function cT(e,t){const n=lT(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( value.rgb * ${n[0]}, value.a ) );`,"}"].join(`
`)}const uT={[p_]:"Linear",[m_]:"Reinhard",[g_]:"Cineon",[__]:"ACESFilmic",[v_]:"AgX",[M_]:"Neutral",[x_]:"Custom"};function hT(e,t){const n=uT[t];return n===void 0?(Yt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+e+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+e+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}const Dl=new B;function fT(){ae.getLuminanceCoefficients(Dl);const e=Dl.x.toFixed(4),t=Dl.y.toFixed(4),n=Dl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${t}, ${n} );`,"	return dot( weights, rgb );","}"].join(`
`)}function dT(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ma).join(`
`)}function pT(e){const t=[];for(const n in e){const i=e[n];i!==!1&&t.push("#define "+n+" "+i)}return t.join(`
`)}function mT(e,t){const n={},i=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const r=e.getActiveAttrib(t,s),o=r.name;let a=1;r.type===e.FLOAT_MAT2&&(a=2),r.type===e.FLOAT_MAT3&&(a=3),r.type===e.FLOAT_MAT4&&(a=4),n[o]={type:r.type,location:e.getAttribLocation(t,o),locationSize:a}}return n}function ma(e){return e!==""}function Ym(e,t){const n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function jm(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const gT=/^[ \t]*#include +<([\w\d./]+)>/gm;function hf(e){return e.replace(gT,xT)}const _T=new Map;function xT(e,t){let n=Qt[t];if(n===void 0){const i=_T.get(t);if(i!==void 0)n=Qt[i],Yt('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return hf(n)}const vT=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Km(e){return e.replace(vT,MT)}function MT(e,t,n,i){let s="";for(let r=parseInt(t);r<parseInt(n);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function $m(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision==="highp"?t+=`
#define HIGH_PRECISION`:e.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:e.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}const ST={[Xl]:"SHADOWMAP_TYPE_PCF",[pa]:"SHADOWMAP_TYPE_VSM"};function yT(e){return ST[e.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const ET={[yr]:"ENVMAP_TYPE_CUBE",[So]:"ENVMAP_TYPE_CUBE",[Tc]:"ENVMAP_TYPE_CUBE_UV"};function bT(e){return e.envMap===!1?"ENVMAP_TYPE_CUBE":ET[e.envMapMode]||"ENVMAP_TYPE_CUBE"}const TT={[So]:"ENVMAP_MODE_REFRACTION"};function AT(e){return e.envMap===!1?"ENVMAP_MODE_REFLECTION":TT[e.envMapMode]||"ENVMAP_MODE_REFLECTION"}const wT={[d_]:"ENVMAP_BLENDING_MULTIPLY",[Z3]:"ENVMAP_BLENDING_MIX",[J3]:"ENVMAP_BLENDING_ADD"};function RT(e){return e.envMap===!1?"ENVMAP_BLENDING_NONE":wT[e.combine]||"ENVMAP_BLENDING_NONE"}function CT(e){const t=e.envMapCubeUVHeight;if(t===null)return null;const n=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,n),112)),texelHeight:i,maxMip:n}}function PT(e,t,n,i){const s=e.getContext(),r=n.defines;let o=n.vertexShader,a=n.fragmentShader;const l=yT(n),c=bT(n),u=AT(n),h=RT(n),f=CT(n),p=dT(n),_=pT(r),M=s.createProgram();let g,d,S=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(g=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,_].filter(ma).join(`
`),g.length>0&&(g+=`
`),d=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,_].filter(ma).join(`
`),d.length>0&&(d+=`
`)):(g=[$m(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,_,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+u:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ma).join(`
`),d=[$m(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,_,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+c:"",n.envMap?"#define "+u:"",n.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor||n.batchingColor?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==ki?"#define TONE_MAPPING":"",n.toneMapping!==ki?Qt.tonemapping_pars_fragment:"",n.toneMapping!==ki?hT("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",Qt.colorspace_pars_fragment,cT("linearToOutputTexel",n.outputColorSpace),fT(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(ma).join(`
`)),o=hf(o),o=Ym(o,n),o=jm(o,n),a=hf(a),a=Ym(a,n),a=jm(a,n),o=Km(o),a=Km(a),n.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,g=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,d=["#define varying in",n.glslVersion===rm?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===rm?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);const T=S+g+o,E=S+d+a,w=Wm(s,s.VERTEX_SHADER,T),R=Wm(s,s.FRAGMENT_SHADER,E);s.attachShader(M,w),s.attachShader(M,R),n.index0AttributeName!==void 0?s.bindAttribLocation(M,0,n.index0AttributeName):n.morphTargets===!0&&s.bindAttribLocation(M,0,"position"),s.linkProgram(M);function L(U){if(e.debug.checkShaderErrors){const j=s.getProgramInfoLog(M)||"",q=s.getShaderInfoLog(w)||"",V=s.getShaderInfoLog(R)||"",Q=j.trim(),$=q.trim(),G=V.trim();let tt=!0,dt=!0;if(s.getProgramParameter(M,s.LINK_STATUS)===!1)if(tt=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(s,M,w,R);else{const ft=qm(s,w,"vertex"),pt=qm(s,R,"fragment");oe("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(M,s.VALIDATE_STATUS)+`

Material Name: `+U.name+`
Material Type: `+U.type+`

Program Info Log: `+Q+`
`+ft+`
`+pt)}else Q!==""?Yt("WebGLProgram: Program Info Log:",Q):($===""||G==="")&&(dt=!1);dt&&(U.diagnostics={runnable:tt,programLog:Q,vertexShader:{log:$,prefix:g},fragmentShader:{log:G,prefix:d}})}s.deleteShader(w),s.deleteShader(R),O=new $l(s,M),v=mT(s,M)}let O;this.getUniforms=function(){return O===void 0&&L(this),O};let v;this.getAttributes=function(){return v===void 0&&L(this),v};let b=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=s.getProgramParameter(M,rT)),b},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(M),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=oT++,this.cacheKey=t,this.usedTimes=1,this.program=M,this.vertexShader=w,this.fragmentShader=R,this}let LT=0;class DT{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const n=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(n),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){const n=this.materialCache.get(t);for(const i of n)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const n=this.materialCache;let i=n.get(t);return i===void 0&&(i=new Set,n.set(t,i)),i}_getShaderStage(t){const n=this.shaderCache;let i=n.get(t);return i===void 0&&(i=new IT(t),n.set(t,i)),i}}class IT{constructor(t){this.id=LT++,this.code=t,this.usedTimes=0}}function UT(e,t,n,i,s,r,o){const a=new I_,l=new DT,c=new Set,u=[],h=new Map,f=s.logarithmicDepthBuffer;let p=s.precision;const _={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function M(v){return c.add(v),v===0?"uv":`uv${v}`}function g(v,b,U,j,q){const V=j.fog,Q=q.geometry,$=v.isMeshStandardMaterial?j.environment:null,G=(v.isMeshStandardMaterial?n:t).get(v.envMap||$),tt=G&&G.mapping===Tc?G.image.height:null,dt=_[v.type];v.precision!==null&&(p=s.getMaxPrecision(v.precision),p!==v.precision&&Yt("WebGLProgram.getParameters:",v.precision,"not supported, using",p,"instead."));const ft=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,pt=ft!==void 0?ft.length:0;let Bt=0;Q.morphAttributes.position!==void 0&&(Bt=1),Q.morphAttributes.normal!==void 0&&(Bt=2),Q.morphAttributes.color!==void 0&&(Bt=3);let qt,pe,ie,nt;if(dt){const me=Ii[dt];qt=me.vertexShader,pe=me.fragmentShader}else qt=v.vertexShader,pe=v.fragmentShader,l.update(v),ie=l.getVertexShaderID(v),nt=l.getFragmentShaderID(v);const ot=e.getRenderTarget(),Et=e.state.buffers.depth.getReversed(),Xt=q.isInstancedMesh===!0,bt=q.isBatchedMesh===!0,te=!!v.map,C=!!v.matcap,D=!!G,Y=!!v.aoMap,z=!!v.lightMap,N=!!v.bumpMap,I=!!v.normalMap,A=!!v.displacementMap,rt=!!v.emissiveMap,it=!!v.metalnessMap,et=!!v.roughnessMap,st=v.anisotropy>0,x=v.clearcoat>0,m=v.dispersion>0,P=v.iridescence>0,W=v.sheen>0,J=v.transmission>0,H=st&&!!v.anisotropyMap,xt=x&&!!v.clearcoatMap,ct=x&&!!v.clearcoatNormalMap,At=x&&!!v.clearcoatRoughnessMap,Dt=P&&!!v.iridescenceMap,lt=P&&!!v.iridescenceThicknessMap,gt=W&&!!v.sheenColorMap,vt=W&&!!v.sheenRoughnessMap,wt=!!v.specularMap,mt=!!v.specularColorMap,Kt=!!v.specularIntensityMap,F=J&&!!v.transmissionMap,Tt=J&&!!v.thicknessMap,ht=!!v.gradientMap,Rt=!!v.alphaMap,ut=v.alphaTest>0,at=!!v.alphaHash,_t=!!v.extensions;let jt=ki;v.toneMapped&&(ot===null||ot.isXRRenderTarget===!0)&&(jt=e.toneMapping);const be={shaderID:dt,shaderType:v.type,shaderName:v.name,vertexShader:qt,fragmentShader:pe,defines:v.defines,customVertexShaderID:ie,customFragmentShaderID:nt,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:p,batching:bt,batchingColor:bt&&q._colorsTexture!==null,instancing:Xt,instancingColor:Xt&&q.instanceColor!==null,instancingMorph:Xt&&q.morphTexture!==null,outputColorSpace:ot===null?e.outputColorSpace:ot.isXRRenderTarget===!0?ot.texture.colorSpace:Eo,alphaToCoverage:!!v.alphaToCoverage,map:te,matcap:C,envMap:D,envMapMode:D&&G.mapping,envMapCubeUVHeight:tt,aoMap:Y,lightMap:z,bumpMap:N,normalMap:I,displacementMap:A,emissiveMap:rt,normalMapObjectSpace:I&&v.normalMapType===eM,normalMapTangentSpace:I&&v.normalMapType===C_,metalnessMap:it,roughnessMap:et,anisotropy:st,anisotropyMap:H,clearcoat:x,clearcoatMap:xt,clearcoatNormalMap:ct,clearcoatRoughnessMap:At,dispersion:m,iridescence:P,iridescenceMap:Dt,iridescenceThicknessMap:lt,sheen:W,sheenColorMap:gt,sheenRoughnessMap:vt,specularMap:wt,specularColorMap:mt,specularIntensityMap:Kt,transmission:J,transmissionMap:F,thicknessMap:Tt,gradientMap:ht,opaque:v.transparent===!1&&v.blending===mo&&v.alphaToCoverage===!1,alphaMap:Rt,alphaTest:ut,alphaHash:at,combine:v.combine,mapUv:te&&M(v.map.channel),aoMapUv:Y&&M(v.aoMap.channel),lightMapUv:z&&M(v.lightMap.channel),bumpMapUv:N&&M(v.bumpMap.channel),normalMapUv:I&&M(v.normalMap.channel),displacementMapUv:A&&M(v.displacementMap.channel),emissiveMapUv:rt&&M(v.emissiveMap.channel),metalnessMapUv:it&&M(v.metalnessMap.channel),roughnessMapUv:et&&M(v.roughnessMap.channel),anisotropyMapUv:H&&M(v.anisotropyMap.channel),clearcoatMapUv:xt&&M(v.clearcoatMap.channel),clearcoatNormalMapUv:ct&&M(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:At&&M(v.clearcoatRoughnessMap.channel),iridescenceMapUv:Dt&&M(v.iridescenceMap.channel),iridescenceThicknessMapUv:lt&&M(v.iridescenceThicknessMap.channel),sheenColorMapUv:gt&&M(v.sheenColorMap.channel),sheenRoughnessMapUv:vt&&M(v.sheenRoughnessMap.channel),specularMapUv:wt&&M(v.specularMap.channel),specularColorMapUv:mt&&M(v.specularColorMap.channel),specularIntensityMapUv:Kt&&M(v.specularIntensityMap.channel),transmissionMapUv:F&&M(v.transmissionMap.channel),thicknessMapUv:Tt&&M(v.thicknessMap.channel),alphaMapUv:Rt&&M(v.alphaMap.channel),vertexTangents:!!Q.attributes.tangent&&(I||st),vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,pointsUvs:q.isPoints===!0&&!!Q.attributes.uv&&(te||Rt),fog:!!V,useFog:v.fog===!0,fogExp2:!!V&&V.isFogExp2,flatShading:v.flatShading===!0&&v.wireframe===!1,sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:Et,skinning:q.isSkinnedMesh===!0,morphTargets:Q.morphAttributes.position!==void 0,morphNormals:Q.morphAttributes.normal!==void 0,morphColors:Q.morphAttributes.color!==void 0,morphTargetsCount:pt,morphTextureStride:Bt,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:v.dithering,shadowMapEnabled:e.shadowMap.enabled&&U.length>0,shadowMapType:e.shadowMap.type,toneMapping:jt,decodeVideoTexture:te&&v.map.isVideoTexture===!0&&ae.getTransfer(v.map.colorSpace)===_e,decodeVideoTextureEmissive:rt&&v.emissiveMap.isVideoTexture===!0&&ae.getTransfer(v.emissiveMap.colorSpace)===_e,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Ui,flipSided:v.side===Dn,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:_t&&v.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(_t&&v.extensions.multiDraw===!0||bt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return be.vertexUv1s=c.has(1),be.vertexUv2s=c.has(2),be.vertexUv3s=c.has(3),c.clear(),be}function d(v){const b=[];if(v.shaderID?b.push(v.shaderID):(b.push(v.customVertexShaderID),b.push(v.customFragmentShaderID)),v.defines!==void 0)for(const U in v.defines)b.push(U),b.push(v.defines[U]);return v.isRawShaderMaterial===!1&&(S(b,v),T(b,v),b.push(e.outputColorSpace)),b.push(v.customProgramCacheKey),b.join()}function S(v,b){v.push(b.precision),v.push(b.outputColorSpace),v.push(b.envMapMode),v.push(b.envMapCubeUVHeight),v.push(b.mapUv),v.push(b.alphaMapUv),v.push(b.lightMapUv),v.push(b.aoMapUv),v.push(b.bumpMapUv),v.push(b.normalMapUv),v.push(b.displacementMapUv),v.push(b.emissiveMapUv),v.push(b.metalnessMapUv),v.push(b.roughnessMapUv),v.push(b.anisotropyMapUv),v.push(b.clearcoatMapUv),v.push(b.clearcoatNormalMapUv),v.push(b.clearcoatRoughnessMapUv),v.push(b.iridescenceMapUv),v.push(b.iridescenceThicknessMapUv),v.push(b.sheenColorMapUv),v.push(b.sheenRoughnessMapUv),v.push(b.specularMapUv),v.push(b.specularColorMapUv),v.push(b.specularIntensityMapUv),v.push(b.transmissionMapUv),v.push(b.thicknessMapUv),v.push(b.combine),v.push(b.fogExp2),v.push(b.sizeAttenuation),v.push(b.morphTargetsCount),v.push(b.morphAttributeCount),v.push(b.numDirLights),v.push(b.numPointLights),v.push(b.numSpotLights),v.push(b.numSpotLightMaps),v.push(b.numHemiLights),v.push(b.numRectAreaLights),v.push(b.numDirLightShadows),v.push(b.numPointLightShadows),v.push(b.numSpotLightShadows),v.push(b.numSpotLightShadowsWithMaps),v.push(b.numLightProbes),v.push(b.shadowMapType),v.push(b.toneMapping),v.push(b.numClippingPlanes),v.push(b.numClipIntersection),v.push(b.depthPacking)}function T(v,b){a.disableAll(),b.instancing&&a.enable(0),b.instancingColor&&a.enable(1),b.instancingMorph&&a.enable(2),b.matcap&&a.enable(3),b.envMap&&a.enable(4),b.normalMapObjectSpace&&a.enable(5),b.normalMapTangentSpace&&a.enable(6),b.clearcoat&&a.enable(7),b.iridescence&&a.enable(8),b.alphaTest&&a.enable(9),b.vertexColors&&a.enable(10),b.vertexAlphas&&a.enable(11),b.vertexUv1s&&a.enable(12),b.vertexUv2s&&a.enable(13),b.vertexUv3s&&a.enable(14),b.vertexTangents&&a.enable(15),b.anisotropy&&a.enable(16),b.alphaHash&&a.enable(17),b.batching&&a.enable(18),b.dispersion&&a.enable(19),b.batchingColor&&a.enable(20),b.gradientMap&&a.enable(21),v.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),v.push(a.mask)}function E(v){const b=_[v.type];let U;if(b){const j=Ii[b];U=WM.clone(j.uniforms)}else U=v.uniforms;return U}function w(v,b){let U=h.get(b);return U!==void 0?++U.usedTimes:(U=new PT(e,b,v,r),u.push(U),h.set(b,U)),U}function R(v){if(--v.usedTimes===0){const b=u.indexOf(v);u[b]=u[u.length-1],u.pop(),h.delete(v.cacheKey),v.destroy()}}function L(v){l.remove(v)}function O(){l.dispose()}return{getParameters:g,getProgramCacheKey:d,getUniforms:E,acquireProgram:w,releaseProgram:R,releaseShaderCache:L,programs:u,dispose:O}}function NT(){let e=new WeakMap;function t(o){return e.has(o)}function n(o){let a=e.get(o);return a===void 0&&(a={},e.set(o,a)),a}function i(o){e.delete(o)}function s(o,a,l){e.get(o)[a]=l}function r(){e=new WeakMap}return{has:t,get:n,remove:i,update:s,dispose:r}}function FT(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.material.id!==t.material.id?e.material.id-t.material.id:e.z!==t.z?e.z-t.z:e.id-t.id}function Zm(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.z!==t.z?t.z-e.z:e.id-t.id}function Jm(){const e=[];let t=0;const n=[],i=[],s=[];function r(){t=0,n.length=0,i.length=0,s.length=0}function o(h,f,p,_,M,g){let d=e[t];return d===void 0?(d={id:h.id,object:h,geometry:f,material:p,groupOrder:_,renderOrder:h.renderOrder,z:M,group:g},e[t]=d):(d.id=h.id,d.object=h,d.geometry=f,d.material=p,d.groupOrder=_,d.renderOrder=h.renderOrder,d.z=M,d.group=g),t++,d}function a(h,f,p,_,M,g){const d=o(h,f,p,_,M,g);p.transmission>0?i.push(d):p.transparent===!0?s.push(d):n.push(d)}function l(h,f,p,_,M,g){const d=o(h,f,p,_,M,g);p.transmission>0?i.unshift(d):p.transparent===!0?s.unshift(d):n.unshift(d)}function c(h,f){n.length>1&&n.sort(h||FT),i.length>1&&i.sort(f||Zm),s.length>1&&s.sort(f||Zm)}function u(){for(let h=t,f=e.length;h<f;h++){const p=e[h];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:n,transmissive:i,transparent:s,init:r,push:a,unshift:l,finish:u,sort:c}}function OT(){let e=new WeakMap;function t(i,s){const r=e.get(i);let o;return r===void 0?(o=new Jm,e.set(i,[o])):s>=r.length?(o=new Jm,r.push(o)):o=r[s],o}function n(){e=new WeakMap}return{get:t,dispose:n}}function BT(){const e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"DirectionalLight":n={direction:new B,color:new re};break;case"SpotLight":n={position:new B,direction:new B,color:new re,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new B,color:new re,distance:0,decay:0};break;case"HemisphereLight":n={direction:new B,skyColor:new re,groundColor:new re};break;case"RectAreaLight":n={color:new re,position:new B,halfWidth:new B,halfHeight:new B};break}return e[t.id]=n,n}}}function kT(){const e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Gt};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Gt};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Gt,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[t.id]=n,n}}}let zT=0;function VT(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+(t.map?1:0)-(e.map?1:0)}function GT(e){const t=new BT,n=kT(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new B);const s=new B,r=new De,o=new De;function a(c){let u=0,h=0,f=0;for(let v=0;v<9;v++)i.probe[v].set(0,0,0);let p=0,_=0,M=0,g=0,d=0,S=0,T=0,E=0,w=0,R=0,L=0;c.sort(VT);for(let v=0,b=c.length;v<b;v++){const U=c[v],j=U.color,q=U.intensity,V=U.distance;let Q=null;if(U.shadow&&U.shadow.map&&(U.shadow.map.texture.format===yo?Q=U.shadow.map.texture:Q=U.shadow.map.depthTexture||U.shadow.map.texture),U.isAmbientLight)u+=j.r*q,h+=j.g*q,f+=j.b*q;else if(U.isLightProbe){for(let $=0;$<9;$++)i.probe[$].addScaledVector(U.sh.coefficients[$],q);L++}else if(U.isDirectionalLight){const $=t.get(U);if($.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){const G=U.shadow,tt=n.get(U);tt.shadowIntensity=G.intensity,tt.shadowBias=G.bias,tt.shadowNormalBias=G.normalBias,tt.shadowRadius=G.radius,tt.shadowMapSize=G.mapSize,i.directionalShadow[p]=tt,i.directionalShadowMap[p]=Q,i.directionalShadowMatrix[p]=U.shadow.matrix,S++}i.directional[p]=$,p++}else if(U.isSpotLight){const $=t.get(U);$.position.setFromMatrixPosition(U.matrixWorld),$.color.copy(j).multiplyScalar(q),$.distance=V,$.coneCos=Math.cos(U.angle),$.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),$.decay=U.decay,i.spot[M]=$;const G=U.shadow;if(U.map&&(i.spotLightMap[w]=U.map,w++,G.updateMatrices(U),U.castShadow&&R++),i.spotLightMatrix[M]=G.matrix,U.castShadow){const tt=n.get(U);tt.shadowIntensity=G.intensity,tt.shadowBias=G.bias,tt.shadowNormalBias=G.normalBias,tt.shadowRadius=G.radius,tt.shadowMapSize=G.mapSize,i.spotShadow[M]=tt,i.spotShadowMap[M]=Q,E++}M++}else if(U.isRectAreaLight){const $=t.get(U);$.color.copy(j).multiplyScalar(q),$.halfWidth.set(U.width*.5,0,0),$.halfHeight.set(0,U.height*.5,0),i.rectArea[g]=$,g++}else if(U.isPointLight){const $=t.get(U);if($.color.copy(U.color).multiplyScalar(U.intensity),$.distance=U.distance,$.decay=U.decay,U.castShadow){const G=U.shadow,tt=n.get(U);tt.shadowIntensity=G.intensity,tt.shadowBias=G.bias,tt.shadowNormalBias=G.normalBias,tt.shadowRadius=G.radius,tt.shadowMapSize=G.mapSize,tt.shadowCameraNear=G.camera.near,tt.shadowCameraFar=G.camera.far,i.pointShadow[_]=tt,i.pointShadowMap[_]=Q,i.pointShadowMatrix[_]=U.shadow.matrix,T++}i.point[_]=$,_++}else if(U.isHemisphereLight){const $=t.get(U);$.skyColor.copy(U.color).multiplyScalar(q),$.groundColor.copy(U.groundColor).multiplyScalar(q),i.hemi[d]=$,d++}}g>0&&(e.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=St.LTC_FLOAT_1,i.rectAreaLTC2=St.LTC_FLOAT_2):(i.rectAreaLTC1=St.LTC_HALF_1,i.rectAreaLTC2=St.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=h,i.ambient[2]=f;const O=i.hash;(O.directionalLength!==p||O.pointLength!==_||O.spotLength!==M||O.rectAreaLength!==g||O.hemiLength!==d||O.numDirectionalShadows!==S||O.numPointShadows!==T||O.numSpotShadows!==E||O.numSpotMaps!==w||O.numLightProbes!==L)&&(i.directional.length=p,i.spot.length=M,i.rectArea.length=g,i.point.length=_,i.hemi.length=d,i.directionalShadow.length=S,i.directionalShadowMap.length=S,i.pointShadow.length=T,i.pointShadowMap.length=T,i.spotShadow.length=E,i.spotShadowMap.length=E,i.directionalShadowMatrix.length=S,i.pointShadowMatrix.length=T,i.spotLightMatrix.length=E+w-R,i.spotLightMap.length=w,i.numSpotLightShadowsWithMaps=R,i.numLightProbes=L,O.directionalLength=p,O.pointLength=_,O.spotLength=M,O.rectAreaLength=g,O.hemiLength=d,O.numDirectionalShadows=S,O.numPointShadows=T,O.numSpotShadows=E,O.numSpotMaps=w,O.numLightProbes=L,i.version=zT++)}function l(c,u){let h=0,f=0,p=0,_=0,M=0;const g=u.matrixWorldInverse;for(let d=0,S=c.length;d<S;d++){const T=c[d];if(T.isDirectionalLight){const E=i.directional[h];E.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(g),h++}else if(T.isSpotLight){const E=i.spot[p];E.position.setFromMatrixPosition(T.matrixWorld),E.position.applyMatrix4(g),E.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(g),p++}else if(T.isRectAreaLight){const E=i.rectArea[_];E.position.setFromMatrixPosition(T.matrixWorld),E.position.applyMatrix4(g),o.identity(),r.copy(T.matrixWorld),r.premultiply(g),o.extractRotation(r),E.halfWidth.set(T.width*.5,0,0),E.halfHeight.set(0,T.height*.5,0),E.halfWidth.applyMatrix4(o),E.halfHeight.applyMatrix4(o),_++}else if(T.isPointLight){const E=i.point[f];E.position.setFromMatrixPosition(T.matrixWorld),E.position.applyMatrix4(g),f++}else if(T.isHemisphereLight){const E=i.hemi[M];E.direction.setFromMatrixPosition(T.matrixWorld),E.direction.transformDirection(g),M++}}}return{setup:a,setupView:l,state:i}}function Qm(e){const t=new GT(e),n=[],i=[];function s(u){c.camera=u,n.length=0,i.length=0}function r(u){n.push(u)}function o(u){i.push(u)}function a(){t.setup(n)}function l(u){t.setupView(n,u)}const c={lightsArray:n,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function HT(e){let t=new WeakMap;function n(s,r=0){const o=t.get(s);let a;return o===void 0?(a=new Qm(e),t.set(s,[a])):r>=o.length?(a=new Qm(e),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:n,dispose:i}}const WT=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,XT=`uniform sampler2D shadow_pass;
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
}`,qT=[new B(1,0,0),new B(-1,0,0),new B(0,1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1)],YT=[new B(0,-1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1),new B(0,-1,0),new B(0,-1,0)],t0=new De,ca=new B,Xu=new B;function jT(e,t,n){let i=new pd;const s=new Gt,r=new Gt,o=new Be,a=new iS,l=new sS,c={},u=n.maxTextureSize,h={[qs]:Dn,[Dn]:qs,[Ui]:Ui},f=new Wi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Gt},radius:{value:4}},vertexShader:WT,fragmentShader:XT}),p=f.clone();p.defines.HORIZONTAL_PASS=1;const _=new ci;_.setAttribute("position",new vi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const M=new li(_,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Xl;let d=this.type;this.render=function(R,L,O){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||R.length===0)return;R.type===D3&&(Yt("WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead."),R.type=Xl);const v=e.getRenderTarget(),b=e.getActiveCubeFace(),U=e.getActiveMipmapLevel(),j=e.state;j.setBlending(cs),j.buffers.depth.getReversed()===!0?j.buffers.color.setClear(0,0,0,0):j.buffers.color.setClear(1,1,1,1),j.buffers.depth.setTest(!0),j.setScissorTest(!1);const q=d!==this.type;q&&L.traverse(function(V){V.material&&(Array.isArray(V.material)?V.material.forEach(Q=>Q.needsUpdate=!0):V.material.needsUpdate=!0)});for(let V=0,Q=R.length;V<Q;V++){const $=R[V],G=$.shadow;if(G===void 0){Yt("WebGLShadowMap:",$,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;s.copy(G.mapSize);const tt=G.getFrameExtents();if(s.multiply(tt),r.copy(G.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/tt.x),s.x=r.x*tt.x,G.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/tt.y),s.y=r.y*tt.y,G.mapSize.y=r.y)),G.map===null||q===!0){if(G.map!==null&&(G.map.depthTexture!==null&&(G.map.depthTexture.dispose(),G.map.depthTexture=null),G.map.dispose()),this.type===pa){if($.isPointLight){Yt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}G.map=new zi(s.x,s.y,{format:yo,type:ms,minFilter:dn,magFilter:dn,generateMipmaps:!1}),G.map.texture.name=$.name+".shadowMap",G.map.depthTexture=new Va(s.x,s.y,Ni),G.map.depthTexture.name=$.name+".shadowMapDepth",G.map.depthTexture.format=gs,G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=on,G.map.depthTexture.magFilter=on}else{$.isPointLight?(G.map=new z_(s.x),G.map.depthTexture=new eS(s.x,Hi)):(G.map=new zi(s.x,s.y),G.map.depthTexture=new Va(s.x,s.y,Hi)),G.map.depthTexture.name=$.name+".shadowMap",G.map.depthTexture.format=gs;const ft=e.state.buffers.depth.getReversed();this.type===Xl?(G.map.depthTexture.compareFunction=ft?ad:od,G.map.depthTexture.minFilter=dn,G.map.depthTexture.magFilter=dn):(G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=on,G.map.depthTexture.magFilter=on)}G.camera.updateProjectionMatrix()}const dt=G.map.isWebGLCubeRenderTarget?6:1;for(let ft=0;ft<dt;ft++){if(G.map.isWebGLCubeRenderTarget)e.setRenderTarget(G.map,ft),e.clear();else{ft===0&&(e.setRenderTarget(G.map),e.clear());const pt=G.getViewport(ft);o.set(r.x*pt.x,r.y*pt.y,r.x*pt.z,r.y*pt.w),j.viewport(o)}if($.isPointLight){const pt=G.camera,Bt=G.matrix,qt=$.distance||pt.far;qt!==pt.far&&(pt.far=qt,pt.updateProjectionMatrix()),ca.setFromMatrixPosition($.matrixWorld),pt.position.copy(ca),Xu.copy(pt.position),Xu.add(qT[ft]),pt.up.copy(YT[ft]),pt.lookAt(Xu),pt.updateMatrixWorld(),Bt.makeTranslation(-ca.x,-ca.y,-ca.z),t0.multiplyMatrices(pt.projectionMatrix,pt.matrixWorldInverse),G._frustum.setFromProjectionMatrix(t0,pt.coordinateSystem,pt.reversedDepth)}else G.updateMatrices($);i=G.getFrustum(),E(L,O,G.camera,$,this.type)}G.isPointLightShadow!==!0&&this.type===pa&&S(G,O),G.needsUpdate=!1}d=this.type,g.needsUpdate=!1,e.setRenderTarget(v,b,U)};function S(R,L){const O=t.update(M);f.defines.VSM_SAMPLES!==R.blurSamples&&(f.defines.VSM_SAMPLES=R.blurSamples,p.defines.VSM_SAMPLES=R.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),R.mapPass===null&&(R.mapPass=new zi(s.x,s.y,{format:yo,type:ms})),f.uniforms.shadow_pass.value=R.map.depthTexture,f.uniforms.resolution.value=R.mapSize,f.uniforms.radius.value=R.radius,e.setRenderTarget(R.mapPass),e.clear(),e.renderBufferDirect(L,null,O,f,M,null),p.uniforms.shadow_pass.value=R.mapPass.texture,p.uniforms.resolution.value=R.mapSize,p.uniforms.radius.value=R.radius,e.setRenderTarget(R.map),e.clear(),e.renderBufferDirect(L,null,O,p,M,null)}function T(R,L,O,v){let b=null;const U=O.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(U!==void 0)b=U;else if(b=O.isPointLight===!0?l:a,e.localClippingEnabled&&L.clipShadows===!0&&Array.isArray(L.clippingPlanes)&&L.clippingPlanes.length!==0||L.displacementMap&&L.displacementScale!==0||L.alphaMap&&L.alphaTest>0||L.map&&L.alphaTest>0||L.alphaToCoverage===!0){const j=b.uuid,q=L.uuid;let V=c[j];V===void 0&&(V={},c[j]=V);let Q=V[q];Q===void 0&&(Q=b.clone(),V[q]=Q,L.addEventListener("dispose",w)),b=Q}if(b.visible=L.visible,b.wireframe=L.wireframe,v===pa?b.side=L.shadowSide!==null?L.shadowSide:L.side:b.side=L.shadowSide!==null?L.shadowSide:h[L.side],b.alphaMap=L.alphaMap,b.alphaTest=L.alphaToCoverage===!0?.5:L.alphaTest,b.map=L.map,b.clipShadows=L.clipShadows,b.clippingPlanes=L.clippingPlanes,b.clipIntersection=L.clipIntersection,b.displacementMap=L.displacementMap,b.displacementScale=L.displacementScale,b.displacementBias=L.displacementBias,b.wireframeLinewidth=L.wireframeLinewidth,b.linewidth=L.linewidth,O.isPointLight===!0&&b.isMeshDistanceMaterial===!0){const j=e.properties.get(b);j.light=O}return b}function E(R,L,O,v,b){if(R.visible===!1)return;if(R.layers.test(L.layers)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&b===pa)&&(!R.frustumCulled||i.intersectsObject(R))){R.modelViewMatrix.multiplyMatrices(O.matrixWorldInverse,R.matrixWorld);const q=t.update(R),V=R.material;if(Array.isArray(V)){const Q=q.groups;for(let $=0,G=Q.length;$<G;$++){const tt=Q[$],dt=V[tt.materialIndex];if(dt&&dt.visible){const ft=T(R,dt,v,b);R.onBeforeShadow(e,R,L,O,q,ft,tt),e.renderBufferDirect(O,null,q,ft,R,tt),R.onAfterShadow(e,R,L,O,q,ft,tt)}}}else if(V.visible){const Q=T(R,V,v,b);R.onBeforeShadow(e,R,L,O,q,Q,null),e.renderBufferDirect(O,null,q,Q,R,null),R.onAfterShadow(e,R,L,O,q,Q,null)}}const j=R.children;for(let q=0,V=j.length;q<V;q++)E(j[q],L,O,v,b)}function w(R){R.target.removeEventListener("dispose",w);for(const O in c){const v=c[O],b=R.target.uuid;b in v&&(v[b].dispose(),delete v[b])}}}const KT={[xh]:vh,[Mh]:Eh,[Sh]:bh,[Mo]:yh,[vh]:xh,[Eh]:Mh,[bh]:Sh,[yh]:Mo};function $T(e,t){function n(){let F=!1;const Tt=new Be;let ht=null;const Rt=new Be(0,0,0,0);return{setMask:function(ut){ht!==ut&&!F&&(e.colorMask(ut,ut,ut,ut),ht=ut)},setLocked:function(ut){F=ut},setClear:function(ut,at,_t,jt,be){be===!0&&(ut*=jt,at*=jt,_t*=jt),Tt.set(ut,at,_t,jt),Rt.equals(Tt)===!1&&(e.clearColor(ut,at,_t,jt),Rt.copy(Tt))},reset:function(){F=!1,ht=null,Rt.set(-1,0,0,0)}}}function i(){let F=!1,Tt=!1,ht=null,Rt=null,ut=null;return{setReversed:function(at){if(Tt!==at){const _t=t.get("EXT_clip_control");at?_t.clipControlEXT(_t.LOWER_LEFT_EXT,_t.ZERO_TO_ONE_EXT):_t.clipControlEXT(_t.LOWER_LEFT_EXT,_t.NEGATIVE_ONE_TO_ONE_EXT),Tt=at;const jt=ut;ut=null,this.setClear(jt)}},getReversed:function(){return Tt},setTest:function(at){at?ot(e.DEPTH_TEST):Et(e.DEPTH_TEST)},setMask:function(at){ht!==at&&!F&&(e.depthMask(at),ht=at)},setFunc:function(at){if(Tt&&(at=KT[at]),Rt!==at){switch(at){case xh:e.depthFunc(e.NEVER);break;case vh:e.depthFunc(e.ALWAYS);break;case Mh:e.depthFunc(e.LESS);break;case Mo:e.depthFunc(e.LEQUAL);break;case Sh:e.depthFunc(e.EQUAL);break;case yh:e.depthFunc(e.GEQUAL);break;case Eh:e.depthFunc(e.GREATER);break;case bh:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}Rt=at}},setLocked:function(at){F=at},setClear:function(at){ut!==at&&(Tt&&(at=1-at),e.clearDepth(at),ut=at)},reset:function(){F=!1,ht=null,Rt=null,ut=null,Tt=!1}}}function s(){let F=!1,Tt=null,ht=null,Rt=null,ut=null,at=null,_t=null,jt=null,be=null;return{setTest:function(me){F||(me?ot(e.STENCIL_TEST):Et(e.STENCIL_TEST))},setMask:function(me){Tt!==me&&!F&&(e.stencilMask(me),Tt=me)},setFunc:function(me,Ti,$i){(ht!==me||Rt!==Ti||ut!==$i)&&(e.stencilFunc(me,Ti,$i),ht=me,Rt=Ti,ut=$i)},setOp:function(me,Ti,$i){(at!==me||_t!==Ti||jt!==$i)&&(e.stencilOp(me,Ti,$i),at=me,_t=Ti,jt=$i)},setLocked:function(me){F=me},setClear:function(me){be!==me&&(e.clearStencil(me),be=me)},reset:function(){F=!1,Tt=null,ht=null,Rt=null,ut=null,at=null,_t=null,jt=null,be=null}}}const r=new n,o=new i,a=new s,l=new WeakMap,c=new WeakMap;let u={},h={},f=new WeakMap,p=[],_=null,M=!1,g=null,d=null,S=null,T=null,E=null,w=null,R=null,L=new re(0,0,0),O=0,v=!1,b=null,U=null,j=null,q=null,V=null;const Q=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let $=!1,G=0;const tt=e.getParameter(e.VERSION);tt.indexOf("WebGL")!==-1?(G=parseFloat(/^WebGL (\d)/.exec(tt)[1]),$=G>=1):tt.indexOf("OpenGL ES")!==-1&&(G=parseFloat(/^OpenGL ES (\d)/.exec(tt)[1]),$=G>=2);let dt=null,ft={};const pt=e.getParameter(e.SCISSOR_BOX),Bt=e.getParameter(e.VIEWPORT),qt=new Be().fromArray(pt),pe=new Be().fromArray(Bt);function ie(F,Tt,ht,Rt){const ut=new Uint8Array(4),at=e.createTexture();e.bindTexture(F,at),e.texParameteri(F,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(F,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let _t=0;_t<ht;_t++)F===e.TEXTURE_3D||F===e.TEXTURE_2D_ARRAY?e.texImage3D(Tt,0,e.RGBA,1,1,Rt,0,e.RGBA,e.UNSIGNED_BYTE,ut):e.texImage2D(Tt+_t,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,ut);return at}const nt={};nt[e.TEXTURE_2D]=ie(e.TEXTURE_2D,e.TEXTURE_2D,1),nt[e.TEXTURE_CUBE_MAP]=ie(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),nt[e.TEXTURE_2D_ARRAY]=ie(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),nt[e.TEXTURE_3D]=ie(e.TEXTURE_3D,e.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ot(e.DEPTH_TEST),o.setFunc(Mo),N(!1),I(em),ot(e.CULL_FACE),Y(cs);function ot(F){u[F]!==!0&&(e.enable(F),u[F]=!0)}function Et(F){u[F]!==!1&&(e.disable(F),u[F]=!1)}function Xt(F,Tt){return h[F]!==Tt?(e.bindFramebuffer(F,Tt),h[F]=Tt,F===e.DRAW_FRAMEBUFFER&&(h[e.FRAMEBUFFER]=Tt),F===e.FRAMEBUFFER&&(h[e.DRAW_FRAMEBUFFER]=Tt),!0):!1}function bt(F,Tt){let ht=p,Rt=!1;if(F){ht=f.get(Tt),ht===void 0&&(ht=[],f.set(Tt,ht));const ut=F.textures;if(ht.length!==ut.length||ht[0]!==e.COLOR_ATTACHMENT0){for(let at=0,_t=ut.length;at<_t;at++)ht[at]=e.COLOR_ATTACHMENT0+at;ht.length=ut.length,Rt=!0}}else ht[0]!==e.BACK&&(ht[0]=e.BACK,Rt=!0);Rt&&e.drawBuffers(ht)}function te(F){return _!==F?(e.useProgram(F),_=F,!0):!1}const C={[ur]:e.FUNC_ADD,[U3]:e.FUNC_SUBTRACT,[N3]:e.FUNC_REVERSE_SUBTRACT};C[F3]=e.MIN,C[O3]=e.MAX;const D={[B3]:e.ZERO,[k3]:e.ONE,[z3]:e.SRC_COLOR,[gh]:e.SRC_ALPHA,[q3]:e.SRC_ALPHA_SATURATE,[W3]:e.DST_COLOR,[G3]:e.DST_ALPHA,[V3]:e.ONE_MINUS_SRC_COLOR,[_h]:e.ONE_MINUS_SRC_ALPHA,[X3]:e.ONE_MINUS_DST_COLOR,[H3]:e.ONE_MINUS_DST_ALPHA,[Y3]:e.CONSTANT_COLOR,[j3]:e.ONE_MINUS_CONSTANT_COLOR,[K3]:e.CONSTANT_ALPHA,[$3]:e.ONE_MINUS_CONSTANT_ALPHA};function Y(F,Tt,ht,Rt,ut,at,_t,jt,be,me){if(F===cs){M===!0&&(Et(e.BLEND),M=!1);return}if(M===!1&&(ot(e.BLEND),M=!0),F!==I3){if(F!==g||me!==v){if((d!==ur||E!==ur)&&(e.blendEquation(e.FUNC_ADD),d=ur,E=ur),me)switch(F){case mo:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case mh:e.blendFunc(e.ONE,e.ONE);break;case nm:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case im:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:oe("WebGLState: Invalid blending: ",F);break}else switch(F){case mo:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case mh:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case nm:oe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case im:oe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:oe("WebGLState: Invalid blending: ",F);break}S=null,T=null,w=null,R=null,L.set(0,0,0),O=0,g=F,v=me}return}ut=ut||Tt,at=at||ht,_t=_t||Rt,(Tt!==d||ut!==E)&&(e.blendEquationSeparate(C[Tt],C[ut]),d=Tt,E=ut),(ht!==S||Rt!==T||at!==w||_t!==R)&&(e.blendFuncSeparate(D[ht],D[Rt],D[at],D[_t]),S=ht,T=Rt,w=at,R=_t),(jt.equals(L)===!1||be!==O)&&(e.blendColor(jt.r,jt.g,jt.b,be),L.copy(jt),O=be),g=F,v=!1}function z(F,Tt){F.side===Ui?Et(e.CULL_FACE):ot(e.CULL_FACE);let ht=F.side===Dn;Tt&&(ht=!ht),N(ht),F.blending===mo&&F.transparent===!1?Y(cs):Y(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),o.setFunc(F.depthFunc),o.setTest(F.depthTest),o.setMask(F.depthWrite),r.setMask(F.colorWrite);const Rt=F.stencilWrite;a.setTest(Rt),Rt&&(a.setMask(F.stencilWriteMask),a.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),a.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),rt(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?ot(e.SAMPLE_ALPHA_TO_COVERAGE):Et(e.SAMPLE_ALPHA_TO_COVERAGE)}function N(F){b!==F&&(F?e.frontFace(e.CW):e.frontFace(e.CCW),b=F)}function I(F){F!==P3?(ot(e.CULL_FACE),F!==U&&(F===em?e.cullFace(e.BACK):F===L3?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))):Et(e.CULL_FACE),U=F}function A(F){F!==j&&($&&e.lineWidth(F),j=F)}function rt(F,Tt,ht){F?(ot(e.POLYGON_OFFSET_FILL),(q!==Tt||V!==ht)&&(e.polygonOffset(Tt,ht),q=Tt,V=ht)):Et(e.POLYGON_OFFSET_FILL)}function it(F){F?ot(e.SCISSOR_TEST):Et(e.SCISSOR_TEST)}function et(F){F===void 0&&(F=e.TEXTURE0+Q-1),dt!==F&&(e.activeTexture(F),dt=F)}function st(F,Tt,ht){ht===void 0&&(dt===null?ht=e.TEXTURE0+Q-1:ht=dt);let Rt=ft[ht];Rt===void 0&&(Rt={type:void 0,texture:void 0},ft[ht]=Rt),(Rt.type!==F||Rt.texture!==Tt)&&(dt!==ht&&(e.activeTexture(ht),dt=ht),e.bindTexture(F,Tt||nt[F]),Rt.type=F,Rt.texture=Tt)}function x(){const F=ft[dt];F!==void 0&&F.type!==void 0&&(e.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function m(){try{e.compressedTexImage2D(...arguments)}catch(F){oe("WebGLState:",F)}}function P(){try{e.compressedTexImage3D(...arguments)}catch(F){oe("WebGLState:",F)}}function W(){try{e.texSubImage2D(...arguments)}catch(F){oe("WebGLState:",F)}}function J(){try{e.texSubImage3D(...arguments)}catch(F){oe("WebGLState:",F)}}function H(){try{e.compressedTexSubImage2D(...arguments)}catch(F){oe("WebGLState:",F)}}function xt(){try{e.compressedTexSubImage3D(...arguments)}catch(F){oe("WebGLState:",F)}}function ct(){try{e.texStorage2D(...arguments)}catch(F){oe("WebGLState:",F)}}function At(){try{e.texStorage3D(...arguments)}catch(F){oe("WebGLState:",F)}}function Dt(){try{e.texImage2D(...arguments)}catch(F){oe("WebGLState:",F)}}function lt(){try{e.texImage3D(...arguments)}catch(F){oe("WebGLState:",F)}}function gt(F){qt.equals(F)===!1&&(e.scissor(F.x,F.y,F.z,F.w),qt.copy(F))}function vt(F){pe.equals(F)===!1&&(e.viewport(F.x,F.y,F.z,F.w),pe.copy(F))}function wt(F,Tt){let ht=c.get(Tt);ht===void 0&&(ht=new WeakMap,c.set(Tt,ht));let Rt=ht.get(F);Rt===void 0&&(Rt=e.getUniformBlockIndex(Tt,F.name),ht.set(F,Rt))}function mt(F,Tt){const Rt=c.get(Tt).get(F);l.get(Tt)!==Rt&&(e.uniformBlockBinding(Tt,Rt,F.__bindingPointIndex),l.set(Tt,Rt))}function Kt(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),u={},dt=null,ft={},h={},f=new WeakMap,p=[],_=null,M=!1,g=null,d=null,S=null,T=null,E=null,w=null,R=null,L=new re(0,0,0),O=0,v=!1,b=null,U=null,j=null,q=null,V=null,qt.set(0,0,e.canvas.width,e.canvas.height),pe.set(0,0,e.canvas.width,e.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ot,disable:Et,bindFramebuffer:Xt,drawBuffers:bt,useProgram:te,setBlending:Y,setMaterial:z,setFlipSided:N,setCullFace:I,setLineWidth:A,setPolygonOffset:rt,setScissorTest:it,activeTexture:et,bindTexture:st,unbindTexture:x,compressedTexImage2D:m,compressedTexImage3D:P,texImage2D:Dt,texImage3D:lt,updateUBOMapping:wt,uniformBlockBinding:mt,texStorage2D:ct,texStorage3D:At,texSubImage2D:W,texSubImage3D:J,compressedTexSubImage2D:H,compressedTexSubImage3D:xt,scissor:gt,viewport:vt,reset:Kt}}function ZT(e,t,n,i,s,r,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Gt,u=new WeakMap;let h;const f=new WeakMap;let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(x,m){return p?new OffscreenCanvas(x,m):Ba("canvas")}function M(x,m,P){let W=1;const J=st(x);if((J.width>P||J.height>P)&&(W=P/Math.max(J.width,J.height)),W<1)if(typeof HTMLImageElement<"u"&&x instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&x instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&x instanceof ImageBitmap||typeof VideoFrame<"u"&&x instanceof VideoFrame){const H=Math.floor(W*J.width),xt=Math.floor(W*J.height);h===void 0&&(h=_(H,xt));const ct=m?_(H,xt):h;return ct.width=H,ct.height=xt,ct.getContext("2d").drawImage(x,0,0,H,xt),Yt("WebGLRenderer: Texture has been resized from ("+J.width+"x"+J.height+") to ("+H+"x"+xt+")."),ct}else return"data"in x&&Yt("WebGLRenderer: Image in DataTexture is too big ("+J.width+"x"+J.height+")."),x;return x}function g(x){return x.generateMipmaps}function d(x){e.generateMipmap(x)}function S(x){return x.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:x.isWebGL3DRenderTarget?e.TEXTURE_3D:x.isWebGLArrayRenderTarget||x.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function T(x,m,P,W,J=!1){if(x!==null){if(e[x]!==void 0)return e[x];Yt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+x+"'")}let H=m;if(m===e.RED&&(P===e.FLOAT&&(H=e.R32F),P===e.HALF_FLOAT&&(H=e.R16F),P===e.UNSIGNED_BYTE&&(H=e.R8)),m===e.RED_INTEGER&&(P===e.UNSIGNED_BYTE&&(H=e.R8UI),P===e.UNSIGNED_SHORT&&(H=e.R16UI),P===e.UNSIGNED_INT&&(H=e.R32UI),P===e.BYTE&&(H=e.R8I),P===e.SHORT&&(H=e.R16I),P===e.INT&&(H=e.R32I)),m===e.RG&&(P===e.FLOAT&&(H=e.RG32F),P===e.HALF_FLOAT&&(H=e.RG16F),P===e.UNSIGNED_BYTE&&(H=e.RG8)),m===e.RG_INTEGER&&(P===e.UNSIGNED_BYTE&&(H=e.RG8UI),P===e.UNSIGNED_SHORT&&(H=e.RG16UI),P===e.UNSIGNED_INT&&(H=e.RG32UI),P===e.BYTE&&(H=e.RG8I),P===e.SHORT&&(H=e.RG16I),P===e.INT&&(H=e.RG32I)),m===e.RGB_INTEGER&&(P===e.UNSIGNED_BYTE&&(H=e.RGB8UI),P===e.UNSIGNED_SHORT&&(H=e.RGB16UI),P===e.UNSIGNED_INT&&(H=e.RGB32UI),P===e.BYTE&&(H=e.RGB8I),P===e.SHORT&&(H=e.RGB16I),P===e.INT&&(H=e.RGB32I)),m===e.RGBA_INTEGER&&(P===e.UNSIGNED_BYTE&&(H=e.RGBA8UI),P===e.UNSIGNED_SHORT&&(H=e.RGBA16UI),P===e.UNSIGNED_INT&&(H=e.RGBA32UI),P===e.BYTE&&(H=e.RGBA8I),P===e.SHORT&&(H=e.RGBA16I),P===e.INT&&(H=e.RGBA32I)),m===e.RGB&&(P===e.UNSIGNED_INT_5_9_9_9_REV&&(H=e.RGB9_E5),P===e.UNSIGNED_INT_10F_11F_11F_REV&&(H=e.R11F_G11F_B10F)),m===e.RGBA){const xt=J?rc:ae.getTransfer(W);P===e.FLOAT&&(H=e.RGBA32F),P===e.HALF_FLOAT&&(H=e.RGBA16F),P===e.UNSIGNED_BYTE&&(H=xt===_e?e.SRGB8_ALPHA8:e.RGBA8),P===e.UNSIGNED_SHORT_4_4_4_4&&(H=e.RGBA4),P===e.UNSIGNED_SHORT_5_5_5_1&&(H=e.RGB5_A1)}return(H===e.R16F||H===e.R32F||H===e.RG16F||H===e.RG32F||H===e.RGBA16F||H===e.RGBA32F)&&t.get("EXT_color_buffer_float"),H}function E(x,m){let P;return x?m===null||m===Hi||m===Oa?P=e.DEPTH24_STENCIL8:m===Ni?P=e.DEPTH32F_STENCIL8:m===Fa&&(P=e.DEPTH24_STENCIL8,Yt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):m===null||m===Hi||m===Oa?P=e.DEPTH_COMPONENT24:m===Ni?P=e.DEPTH_COMPONENT32F:m===Fa&&(P=e.DEPTH_COMPONENT16),P}function w(x,m){return g(x)===!0||x.isFramebufferTexture&&x.minFilter!==on&&x.minFilter!==dn?Math.log2(Math.max(m.width,m.height))+1:x.mipmaps!==void 0&&x.mipmaps.length>0?x.mipmaps.length:x.isCompressedTexture&&Array.isArray(x.image)?m.mipmaps.length:1}function R(x){const m=x.target;m.removeEventListener("dispose",R),O(m),m.isVideoTexture&&u.delete(m)}function L(x){const m=x.target;m.removeEventListener("dispose",L),b(m)}function O(x){const m=i.get(x);if(m.__webglInit===void 0)return;const P=x.source,W=f.get(P);if(W){const J=W[m.__cacheKey];J.usedTimes--,J.usedTimes===0&&v(x),Object.keys(W).length===0&&f.delete(P)}i.remove(x)}function v(x){const m=i.get(x);e.deleteTexture(m.__webglTexture);const P=x.source,W=f.get(P);delete W[m.__cacheKey],o.memory.textures--}function b(x){const m=i.get(x);if(x.depthTexture&&(x.depthTexture.dispose(),i.remove(x.depthTexture)),x.isWebGLCubeRenderTarget)for(let W=0;W<6;W++){if(Array.isArray(m.__webglFramebuffer[W]))for(let J=0;J<m.__webglFramebuffer[W].length;J++)e.deleteFramebuffer(m.__webglFramebuffer[W][J]);else e.deleteFramebuffer(m.__webglFramebuffer[W]);m.__webglDepthbuffer&&e.deleteRenderbuffer(m.__webglDepthbuffer[W])}else{if(Array.isArray(m.__webglFramebuffer))for(let W=0;W<m.__webglFramebuffer.length;W++)e.deleteFramebuffer(m.__webglFramebuffer[W]);else e.deleteFramebuffer(m.__webglFramebuffer);if(m.__webglDepthbuffer&&e.deleteRenderbuffer(m.__webglDepthbuffer),m.__webglMultisampledFramebuffer&&e.deleteFramebuffer(m.__webglMultisampledFramebuffer),m.__webglColorRenderbuffer)for(let W=0;W<m.__webglColorRenderbuffer.length;W++)m.__webglColorRenderbuffer[W]&&e.deleteRenderbuffer(m.__webglColorRenderbuffer[W]);m.__webglDepthRenderbuffer&&e.deleteRenderbuffer(m.__webglDepthRenderbuffer)}const P=x.textures;for(let W=0,J=P.length;W<J;W++){const H=i.get(P[W]);H.__webglTexture&&(e.deleteTexture(H.__webglTexture),o.memory.textures--),i.remove(P[W])}i.remove(x)}let U=0;function j(){U=0}function q(){const x=U;return x>=s.maxTextures&&Yt("WebGLTextures: Trying to use "+x+" texture units while this GPU supports only "+s.maxTextures),U+=1,x}function V(x){const m=[];return m.push(x.wrapS),m.push(x.wrapT),m.push(x.wrapR||0),m.push(x.magFilter),m.push(x.minFilter),m.push(x.anisotropy),m.push(x.internalFormat),m.push(x.format),m.push(x.type),m.push(x.generateMipmaps),m.push(x.premultiplyAlpha),m.push(x.flipY),m.push(x.unpackAlignment),m.push(x.colorSpace),m.join()}function Q(x,m){const P=i.get(x);if(x.isVideoTexture&&it(x),x.isRenderTargetTexture===!1&&x.isExternalTexture!==!0&&x.version>0&&P.__version!==x.version){const W=x.image;if(W===null)Yt("WebGLRenderer: Texture marked for update but no image data found.");else if(W.complete===!1)Yt("WebGLRenderer: Texture marked for update but image is incomplete");else{nt(P,x,m);return}}else x.isExternalTexture&&(P.__webglTexture=x.sourceTexture?x.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,P.__webglTexture,e.TEXTURE0+m)}function $(x,m){const P=i.get(x);if(x.isRenderTargetTexture===!1&&x.version>0&&P.__version!==x.version){nt(P,x,m);return}else x.isExternalTexture&&(P.__webglTexture=x.sourceTexture?x.sourceTexture:null);n.bindTexture(e.TEXTURE_2D_ARRAY,P.__webglTexture,e.TEXTURE0+m)}function G(x,m){const P=i.get(x);if(x.isRenderTargetTexture===!1&&x.version>0&&P.__version!==x.version){nt(P,x,m);return}n.bindTexture(e.TEXTURE_3D,P.__webglTexture,e.TEXTURE0+m)}function tt(x,m){const P=i.get(x);if(x.isCubeDepthTexture!==!0&&x.version>0&&P.__version!==x.version){ot(P,x,m);return}n.bindTexture(e.TEXTURE_CUBE_MAP,P.__webglTexture,e.TEXTURE0+m)}const dt={[wh]:e.REPEAT,[as]:e.CLAMP_TO_EDGE,[Rh]:e.MIRRORED_REPEAT},ft={[on]:e.NEAREST,[Q3]:e.NEAREST_MIPMAP_NEAREST,[ul]:e.NEAREST_MIPMAP_LINEAR,[dn]:e.LINEAR,[pu]:e.LINEAR_MIPMAP_NEAREST,[fr]:e.LINEAR_MIPMAP_LINEAR},pt={[nM]:e.NEVER,[aM]:e.ALWAYS,[iM]:e.LESS,[od]:e.LEQUAL,[sM]:e.EQUAL,[ad]:e.GEQUAL,[rM]:e.GREATER,[oM]:e.NOTEQUAL};function Bt(x,m){if(m.type===Ni&&t.has("OES_texture_float_linear")===!1&&(m.magFilter===dn||m.magFilter===pu||m.magFilter===ul||m.magFilter===fr||m.minFilter===dn||m.minFilter===pu||m.minFilter===ul||m.minFilter===fr)&&Yt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),e.texParameteri(x,e.TEXTURE_WRAP_S,dt[m.wrapS]),e.texParameteri(x,e.TEXTURE_WRAP_T,dt[m.wrapT]),(x===e.TEXTURE_3D||x===e.TEXTURE_2D_ARRAY)&&e.texParameteri(x,e.TEXTURE_WRAP_R,dt[m.wrapR]),e.texParameteri(x,e.TEXTURE_MAG_FILTER,ft[m.magFilter]),e.texParameteri(x,e.TEXTURE_MIN_FILTER,ft[m.minFilter]),m.compareFunction&&(e.texParameteri(x,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(x,e.TEXTURE_COMPARE_FUNC,pt[m.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(m.magFilter===on||m.minFilter!==ul&&m.minFilter!==fr||m.type===Ni&&t.has("OES_texture_float_linear")===!1)return;if(m.anisotropy>1||i.get(m).__currentAnisotropy){const P=t.get("EXT_texture_filter_anisotropic");e.texParameterf(x,P.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(m.anisotropy,s.getMaxAnisotropy())),i.get(m).__currentAnisotropy=m.anisotropy}}}function qt(x,m){let P=!1;x.__webglInit===void 0&&(x.__webglInit=!0,m.addEventListener("dispose",R));const W=m.source;let J=f.get(W);J===void 0&&(J={},f.set(W,J));const H=V(m);if(H!==x.__cacheKey){J[H]===void 0&&(J[H]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,P=!0),J[H].usedTimes++;const xt=J[x.__cacheKey];xt!==void 0&&(J[x.__cacheKey].usedTimes--,xt.usedTimes===0&&v(m)),x.__cacheKey=H,x.__webglTexture=J[H].texture}return P}function pe(x,m,P){return Math.floor(Math.floor(x/P)/m)}function ie(x,m,P,W){const H=x.updateRanges;if(H.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,m.width,m.height,P,W,m.data);else{H.sort((lt,gt)=>lt.start-gt.start);let xt=0;for(let lt=1;lt<H.length;lt++){const gt=H[xt],vt=H[lt],wt=gt.start+gt.count,mt=pe(vt.start,m.width,4),Kt=pe(gt.start,m.width,4);vt.start<=wt+1&&mt===Kt&&pe(vt.start+vt.count-1,m.width,4)===mt?gt.count=Math.max(gt.count,vt.start+vt.count-gt.start):(++xt,H[xt]=vt)}H.length=xt+1;const ct=e.getParameter(e.UNPACK_ROW_LENGTH),At=e.getParameter(e.UNPACK_SKIP_PIXELS),Dt=e.getParameter(e.UNPACK_SKIP_ROWS);e.pixelStorei(e.UNPACK_ROW_LENGTH,m.width);for(let lt=0,gt=H.length;lt<gt;lt++){const vt=H[lt],wt=Math.floor(vt.start/4),mt=Math.ceil(vt.count/4),Kt=wt%m.width,F=Math.floor(wt/m.width),Tt=mt,ht=1;e.pixelStorei(e.UNPACK_SKIP_PIXELS,Kt),e.pixelStorei(e.UNPACK_SKIP_ROWS,F),n.texSubImage2D(e.TEXTURE_2D,0,Kt,F,Tt,ht,P,W,m.data)}x.clearUpdateRanges(),e.pixelStorei(e.UNPACK_ROW_LENGTH,ct),e.pixelStorei(e.UNPACK_SKIP_PIXELS,At),e.pixelStorei(e.UNPACK_SKIP_ROWS,Dt)}}function nt(x,m,P){let W=e.TEXTURE_2D;(m.isDataArrayTexture||m.isCompressedArrayTexture)&&(W=e.TEXTURE_2D_ARRAY),m.isData3DTexture&&(W=e.TEXTURE_3D);const J=qt(x,m),H=m.source;n.bindTexture(W,x.__webglTexture,e.TEXTURE0+P);const xt=i.get(H);if(H.version!==xt.__version||J===!0){n.activeTexture(e.TEXTURE0+P);const ct=ae.getPrimaries(ae.workingColorSpace),At=m.colorSpace===Bs?null:ae.getPrimaries(m.colorSpace),Dt=m.colorSpace===Bs||ct===At?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,m.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,m.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,m.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,Dt);let lt=M(m.image,!1,s.maxTextureSize);lt=et(m,lt);const gt=r.convert(m.format,m.colorSpace),vt=r.convert(m.type);let wt=T(m.internalFormat,gt,vt,m.colorSpace,m.isVideoTexture);Bt(W,m);let mt;const Kt=m.mipmaps,F=m.isVideoTexture!==!0,Tt=xt.__version===void 0||J===!0,ht=H.dataReady,Rt=w(m,lt);if(m.isDepthTexture)wt=E(m.format===dr,m.type),Tt&&(F?n.texStorage2D(e.TEXTURE_2D,1,wt,lt.width,lt.height):n.texImage2D(e.TEXTURE_2D,0,wt,lt.width,lt.height,0,gt,vt,null));else if(m.isDataTexture)if(Kt.length>0){F&&Tt&&n.texStorage2D(e.TEXTURE_2D,Rt,wt,Kt[0].width,Kt[0].height);for(let ut=0,at=Kt.length;ut<at;ut++)mt=Kt[ut],F?ht&&n.texSubImage2D(e.TEXTURE_2D,ut,0,0,mt.width,mt.height,gt,vt,mt.data):n.texImage2D(e.TEXTURE_2D,ut,wt,mt.width,mt.height,0,gt,vt,mt.data);m.generateMipmaps=!1}else F?(Tt&&n.texStorage2D(e.TEXTURE_2D,Rt,wt,lt.width,lt.height),ht&&ie(m,lt,gt,vt)):n.texImage2D(e.TEXTURE_2D,0,wt,lt.width,lt.height,0,gt,vt,lt.data);else if(m.isCompressedTexture)if(m.isCompressedArrayTexture){F&&Tt&&n.texStorage3D(e.TEXTURE_2D_ARRAY,Rt,wt,Kt[0].width,Kt[0].height,lt.depth);for(let ut=0,at=Kt.length;ut<at;ut++)if(mt=Kt[ut],m.format!==gi)if(gt!==null)if(F){if(ht)if(m.layerUpdates.size>0){const _t=Lm(mt.width,mt.height,m.format,m.type);for(const jt of m.layerUpdates){const be=mt.data.subarray(jt*_t/mt.data.BYTES_PER_ELEMENT,(jt+1)*_t/mt.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,ut,0,0,jt,mt.width,mt.height,1,gt,be)}m.clearLayerUpdates()}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,ut,0,0,0,mt.width,mt.height,lt.depth,gt,mt.data)}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,ut,wt,mt.width,mt.height,lt.depth,0,mt.data,0,0);else Yt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else F?ht&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,ut,0,0,0,mt.width,mt.height,lt.depth,gt,vt,mt.data):n.texImage3D(e.TEXTURE_2D_ARRAY,ut,wt,mt.width,mt.height,lt.depth,0,gt,vt,mt.data)}else{F&&Tt&&n.texStorage2D(e.TEXTURE_2D,Rt,wt,Kt[0].width,Kt[0].height);for(let ut=0,at=Kt.length;ut<at;ut++)mt=Kt[ut],m.format!==gi?gt!==null?F?ht&&n.compressedTexSubImage2D(e.TEXTURE_2D,ut,0,0,mt.width,mt.height,gt,mt.data):n.compressedTexImage2D(e.TEXTURE_2D,ut,wt,mt.width,mt.height,0,mt.data):Yt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):F?ht&&n.texSubImage2D(e.TEXTURE_2D,ut,0,0,mt.width,mt.height,gt,vt,mt.data):n.texImage2D(e.TEXTURE_2D,ut,wt,mt.width,mt.height,0,gt,vt,mt.data)}else if(m.isDataArrayTexture)if(F){if(Tt&&n.texStorage3D(e.TEXTURE_2D_ARRAY,Rt,wt,lt.width,lt.height,lt.depth),ht)if(m.layerUpdates.size>0){const ut=Lm(lt.width,lt.height,m.format,m.type);for(const at of m.layerUpdates){const _t=lt.data.subarray(at*ut/lt.data.BYTES_PER_ELEMENT,(at+1)*ut/lt.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,at,lt.width,lt.height,1,gt,vt,_t)}m.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,lt.width,lt.height,lt.depth,gt,vt,lt.data)}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,wt,lt.width,lt.height,lt.depth,0,gt,vt,lt.data);else if(m.isData3DTexture)F?(Tt&&n.texStorage3D(e.TEXTURE_3D,Rt,wt,lt.width,lt.height,lt.depth),ht&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,lt.width,lt.height,lt.depth,gt,vt,lt.data)):n.texImage3D(e.TEXTURE_3D,0,wt,lt.width,lt.height,lt.depth,0,gt,vt,lt.data);else if(m.isFramebufferTexture){if(Tt)if(F)n.texStorage2D(e.TEXTURE_2D,Rt,wt,lt.width,lt.height);else{let ut=lt.width,at=lt.height;for(let _t=0;_t<Rt;_t++)n.texImage2D(e.TEXTURE_2D,_t,wt,ut,at,0,gt,vt,null),ut>>=1,at>>=1}}else if(Kt.length>0){if(F&&Tt){const ut=st(Kt[0]);n.texStorage2D(e.TEXTURE_2D,Rt,wt,ut.width,ut.height)}for(let ut=0,at=Kt.length;ut<at;ut++)mt=Kt[ut],F?ht&&n.texSubImage2D(e.TEXTURE_2D,ut,0,0,gt,vt,mt):n.texImage2D(e.TEXTURE_2D,ut,wt,gt,vt,mt);m.generateMipmaps=!1}else if(F){if(Tt){const ut=st(lt);n.texStorage2D(e.TEXTURE_2D,Rt,wt,ut.width,ut.height)}ht&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,gt,vt,lt)}else n.texImage2D(e.TEXTURE_2D,0,wt,gt,vt,lt);g(m)&&d(W),xt.__version=H.version,m.onUpdate&&m.onUpdate(m)}x.__version=m.version}function ot(x,m,P){if(m.image.length!==6)return;const W=qt(x,m),J=m.source;n.bindTexture(e.TEXTURE_CUBE_MAP,x.__webglTexture,e.TEXTURE0+P);const H=i.get(J);if(J.version!==H.__version||W===!0){n.activeTexture(e.TEXTURE0+P);const xt=ae.getPrimaries(ae.workingColorSpace),ct=m.colorSpace===Bs?null:ae.getPrimaries(m.colorSpace),At=m.colorSpace===Bs||xt===ct?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,m.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,m.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,m.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,At);const Dt=m.isCompressedTexture||m.image[0].isCompressedTexture,lt=m.image[0]&&m.image[0].isDataTexture,gt=[];for(let at=0;at<6;at++)!Dt&&!lt?gt[at]=M(m.image[at],!0,s.maxCubemapSize):gt[at]=lt?m.image[at].image:m.image[at],gt[at]=et(m,gt[at]);const vt=gt[0],wt=r.convert(m.format,m.colorSpace),mt=r.convert(m.type),Kt=T(m.internalFormat,wt,mt,m.colorSpace),F=m.isVideoTexture!==!0,Tt=H.__version===void 0||W===!0,ht=J.dataReady;let Rt=w(m,vt);Bt(e.TEXTURE_CUBE_MAP,m);let ut;if(Dt){F&&Tt&&n.texStorage2D(e.TEXTURE_CUBE_MAP,Rt,Kt,vt.width,vt.height);for(let at=0;at<6;at++){ut=gt[at].mipmaps;for(let _t=0;_t<ut.length;_t++){const jt=ut[_t];m.format!==gi?wt!==null?F?ht&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+at,_t,0,0,jt.width,jt.height,wt,jt.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+at,_t,Kt,jt.width,jt.height,0,jt.data):Yt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):F?ht&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+at,_t,0,0,jt.width,jt.height,wt,mt,jt.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+at,_t,Kt,jt.width,jt.height,0,wt,mt,jt.data)}}}else{if(ut=m.mipmaps,F&&Tt){ut.length>0&&Rt++;const at=st(gt[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,Rt,Kt,at.width,at.height)}for(let at=0;at<6;at++)if(lt){F?ht&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,0,0,gt[at].width,gt[at].height,wt,mt,gt[at].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,Kt,gt[at].width,gt[at].height,0,wt,mt,gt[at].data);for(let _t=0;_t<ut.length;_t++){const be=ut[_t].image[at].image;F?ht&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+at,_t+1,0,0,be.width,be.height,wt,mt,be.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+at,_t+1,Kt,be.width,be.height,0,wt,mt,be.data)}}else{F?ht&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,0,0,wt,mt,gt[at]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,Kt,wt,mt,gt[at]);for(let _t=0;_t<ut.length;_t++){const jt=ut[_t];F?ht&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+at,_t+1,0,0,wt,mt,jt.image[at]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+at,_t+1,Kt,wt,mt,jt.image[at])}}}g(m)&&d(e.TEXTURE_CUBE_MAP),H.__version=J.version,m.onUpdate&&m.onUpdate(m)}x.__version=m.version}function Et(x,m,P,W,J,H){const xt=r.convert(P.format,P.colorSpace),ct=r.convert(P.type),At=T(P.internalFormat,xt,ct,P.colorSpace),Dt=i.get(m),lt=i.get(P);if(lt.__renderTarget=m,!Dt.__hasExternalTextures){const gt=Math.max(1,m.width>>H),vt=Math.max(1,m.height>>H);J===e.TEXTURE_3D||J===e.TEXTURE_2D_ARRAY?n.texImage3D(J,H,At,gt,vt,m.depth,0,xt,ct,null):n.texImage2D(J,H,At,gt,vt,0,xt,ct,null)}n.bindFramebuffer(e.FRAMEBUFFER,x),rt(m)?a.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,W,J,lt.__webglTexture,0,A(m)):(J===e.TEXTURE_2D||J>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&J<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,W,J,lt.__webglTexture,H),n.bindFramebuffer(e.FRAMEBUFFER,null)}function Xt(x,m,P){if(e.bindRenderbuffer(e.RENDERBUFFER,x),m.depthBuffer){const W=m.depthTexture,J=W&&W.isDepthTexture?W.type:null,H=E(m.stencilBuffer,J),xt=m.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;rt(m)?a.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,A(m),H,m.width,m.height):P?e.renderbufferStorageMultisample(e.RENDERBUFFER,A(m),H,m.width,m.height):e.renderbufferStorage(e.RENDERBUFFER,H,m.width,m.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,xt,e.RENDERBUFFER,x)}else{const W=m.textures;for(let J=0;J<W.length;J++){const H=W[J],xt=r.convert(H.format,H.colorSpace),ct=r.convert(H.type),At=T(H.internalFormat,xt,ct,H.colorSpace);rt(m)?a.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,A(m),At,m.width,m.height):P?e.renderbufferStorageMultisample(e.RENDERBUFFER,A(m),At,m.width,m.height):e.renderbufferStorage(e.RENDERBUFFER,At,m.width,m.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function bt(x,m,P){const W=m.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,x),!(m.depthTexture&&m.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const J=i.get(m.depthTexture);if(J.__renderTarget=m,(!J.__webglTexture||m.depthTexture.image.width!==m.width||m.depthTexture.image.height!==m.height)&&(m.depthTexture.image.width=m.width,m.depthTexture.image.height=m.height,m.depthTexture.needsUpdate=!0),W){if(J.__webglInit===void 0&&(J.__webglInit=!0,m.depthTexture.addEventListener("dispose",R)),J.__webglTexture===void 0){J.__webglTexture=e.createTexture(),n.bindTexture(e.TEXTURE_CUBE_MAP,J.__webglTexture),Bt(e.TEXTURE_CUBE_MAP,m.depthTexture);const Dt=r.convert(m.depthTexture.format),lt=r.convert(m.depthTexture.type);let gt;m.depthTexture.format===gs?gt=e.DEPTH_COMPONENT24:m.depthTexture.format===dr&&(gt=e.DEPTH24_STENCIL8);for(let vt=0;vt<6;vt++)e.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,gt,m.width,m.height,0,Dt,lt,null)}}else Q(m.depthTexture,0);const H=J.__webglTexture,xt=A(m),ct=W?e.TEXTURE_CUBE_MAP_POSITIVE_X+P:e.TEXTURE_2D,At=m.depthTexture.format===dr?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(m.depthTexture.format===gs)rt(m)?a.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,At,ct,H,0,xt):e.framebufferTexture2D(e.FRAMEBUFFER,At,ct,H,0);else if(m.depthTexture.format===dr)rt(m)?a.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,At,ct,H,0,xt):e.framebufferTexture2D(e.FRAMEBUFFER,At,ct,H,0);else throw new Error("Unknown depthTexture format")}function te(x){const m=i.get(x),P=x.isWebGLCubeRenderTarget===!0;if(m.__boundDepthTexture!==x.depthTexture){const W=x.depthTexture;if(m.__depthDisposeCallback&&m.__depthDisposeCallback(),W){const J=()=>{delete m.__boundDepthTexture,delete m.__depthDisposeCallback,W.removeEventListener("dispose",J)};W.addEventListener("dispose",J),m.__depthDisposeCallback=J}m.__boundDepthTexture=W}if(x.depthTexture&&!m.__autoAllocateDepthBuffer)if(P)for(let W=0;W<6;W++)bt(m.__webglFramebuffer[W],x,W);else{const W=x.texture.mipmaps;W&&W.length>0?bt(m.__webglFramebuffer[0],x,0):bt(m.__webglFramebuffer,x,0)}else if(P){m.__webglDepthbuffer=[];for(let W=0;W<6;W++)if(n.bindFramebuffer(e.FRAMEBUFFER,m.__webglFramebuffer[W]),m.__webglDepthbuffer[W]===void 0)m.__webglDepthbuffer[W]=e.createRenderbuffer(),Xt(m.__webglDepthbuffer[W],x,!1);else{const J=x.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,H=m.__webglDepthbuffer[W];e.bindRenderbuffer(e.RENDERBUFFER,H),e.framebufferRenderbuffer(e.FRAMEBUFFER,J,e.RENDERBUFFER,H)}}else{const W=x.texture.mipmaps;if(W&&W.length>0?n.bindFramebuffer(e.FRAMEBUFFER,m.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,m.__webglFramebuffer),m.__webglDepthbuffer===void 0)m.__webglDepthbuffer=e.createRenderbuffer(),Xt(m.__webglDepthbuffer,x,!1);else{const J=x.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,H=m.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,H),e.framebufferRenderbuffer(e.FRAMEBUFFER,J,e.RENDERBUFFER,H)}}n.bindFramebuffer(e.FRAMEBUFFER,null)}function C(x,m,P){const W=i.get(x);m!==void 0&&Et(W.__webglFramebuffer,x,x.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),P!==void 0&&te(x)}function D(x){const m=x.texture,P=i.get(x),W=i.get(m);x.addEventListener("dispose",L);const J=x.textures,H=x.isWebGLCubeRenderTarget===!0,xt=J.length>1;if(xt||(W.__webglTexture===void 0&&(W.__webglTexture=e.createTexture()),W.__version=m.version,o.memory.textures++),H){P.__webglFramebuffer=[];for(let ct=0;ct<6;ct++)if(m.mipmaps&&m.mipmaps.length>0){P.__webglFramebuffer[ct]=[];for(let At=0;At<m.mipmaps.length;At++)P.__webglFramebuffer[ct][At]=e.createFramebuffer()}else P.__webglFramebuffer[ct]=e.createFramebuffer()}else{if(m.mipmaps&&m.mipmaps.length>0){P.__webglFramebuffer=[];for(let ct=0;ct<m.mipmaps.length;ct++)P.__webglFramebuffer[ct]=e.createFramebuffer()}else P.__webglFramebuffer=e.createFramebuffer();if(xt)for(let ct=0,At=J.length;ct<At;ct++){const Dt=i.get(J[ct]);Dt.__webglTexture===void 0&&(Dt.__webglTexture=e.createTexture(),o.memory.textures++)}if(x.samples>0&&rt(x)===!1){P.__webglMultisampledFramebuffer=e.createFramebuffer(),P.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,P.__webglMultisampledFramebuffer);for(let ct=0;ct<J.length;ct++){const At=J[ct];P.__webglColorRenderbuffer[ct]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,P.__webglColorRenderbuffer[ct]);const Dt=r.convert(At.format,At.colorSpace),lt=r.convert(At.type),gt=T(At.internalFormat,Dt,lt,At.colorSpace,x.isXRRenderTarget===!0),vt=A(x);e.renderbufferStorageMultisample(e.RENDERBUFFER,vt,gt,x.width,x.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+ct,e.RENDERBUFFER,P.__webglColorRenderbuffer[ct])}e.bindRenderbuffer(e.RENDERBUFFER,null),x.depthBuffer&&(P.__webglDepthRenderbuffer=e.createRenderbuffer(),Xt(P.__webglDepthRenderbuffer,x,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(H){n.bindTexture(e.TEXTURE_CUBE_MAP,W.__webglTexture),Bt(e.TEXTURE_CUBE_MAP,m);for(let ct=0;ct<6;ct++)if(m.mipmaps&&m.mipmaps.length>0)for(let At=0;At<m.mipmaps.length;At++)Et(P.__webglFramebuffer[ct][At],x,m,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+ct,At);else Et(P.__webglFramebuffer[ct],x,m,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0);g(m)&&d(e.TEXTURE_CUBE_MAP),n.unbindTexture()}else if(xt){for(let ct=0,At=J.length;ct<At;ct++){const Dt=J[ct],lt=i.get(Dt);let gt=e.TEXTURE_2D;(x.isWebGL3DRenderTarget||x.isWebGLArrayRenderTarget)&&(gt=x.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(gt,lt.__webglTexture),Bt(gt,Dt),Et(P.__webglFramebuffer,x,Dt,e.COLOR_ATTACHMENT0+ct,gt,0),g(Dt)&&d(gt)}n.unbindTexture()}else{let ct=e.TEXTURE_2D;if((x.isWebGL3DRenderTarget||x.isWebGLArrayRenderTarget)&&(ct=x.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(ct,W.__webglTexture),Bt(ct,m),m.mipmaps&&m.mipmaps.length>0)for(let At=0;At<m.mipmaps.length;At++)Et(P.__webglFramebuffer[At],x,m,e.COLOR_ATTACHMENT0,ct,At);else Et(P.__webglFramebuffer,x,m,e.COLOR_ATTACHMENT0,ct,0);g(m)&&d(ct),n.unbindTexture()}x.depthBuffer&&te(x)}function Y(x){const m=x.textures;for(let P=0,W=m.length;P<W;P++){const J=m[P];if(g(J)){const H=S(x),xt=i.get(J).__webglTexture;n.bindTexture(H,xt),d(H),n.unbindTexture()}}}const z=[],N=[];function I(x){if(x.samples>0){if(rt(x)===!1){const m=x.textures,P=x.width,W=x.height;let J=e.COLOR_BUFFER_BIT;const H=x.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,xt=i.get(x),ct=m.length>1;if(ct)for(let Dt=0;Dt<m.length;Dt++)n.bindFramebuffer(e.FRAMEBUFFER,xt.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+Dt,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,xt.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+Dt,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,xt.__webglMultisampledFramebuffer);const At=x.texture.mipmaps;At&&At.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,xt.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,xt.__webglFramebuffer);for(let Dt=0;Dt<m.length;Dt++){if(x.resolveDepthBuffer&&(x.depthBuffer&&(J|=e.DEPTH_BUFFER_BIT),x.stencilBuffer&&x.resolveStencilBuffer&&(J|=e.STENCIL_BUFFER_BIT)),ct){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,xt.__webglColorRenderbuffer[Dt]);const lt=i.get(m[Dt]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,lt,0)}e.blitFramebuffer(0,0,P,W,0,0,P,W,J,e.NEAREST),l===!0&&(z.length=0,N.length=0,z.push(e.COLOR_ATTACHMENT0+Dt),x.depthBuffer&&x.resolveDepthBuffer===!1&&(z.push(H),N.push(H),e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,N)),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,z))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),ct)for(let Dt=0;Dt<m.length;Dt++){n.bindFramebuffer(e.FRAMEBUFFER,xt.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+Dt,e.RENDERBUFFER,xt.__webglColorRenderbuffer[Dt]);const lt=i.get(m[Dt]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,xt.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+Dt,e.TEXTURE_2D,lt,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,xt.__webglMultisampledFramebuffer)}else if(x.depthBuffer&&x.resolveDepthBuffer===!1&&l){const m=x.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[m])}}}function A(x){return Math.min(s.maxSamples,x.samples)}function rt(x){const m=i.get(x);return x.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&m.__useRenderToTexture!==!1}function it(x){const m=o.render.frame;u.get(x)!==m&&(u.set(x,m),x.update())}function et(x,m){const P=x.colorSpace,W=x.format,J=x.type;return x.isCompressedTexture===!0||x.isVideoTexture===!0||P!==Eo&&P!==Bs&&(ae.getTransfer(P)===_e?(W!==gi||J!==Hn)&&Yt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):oe("WebGLTextures: Unsupported texture color space:",P)),m}function st(x){return typeof HTMLImageElement<"u"&&x instanceof HTMLImageElement?(c.width=x.naturalWidth||x.width,c.height=x.naturalHeight||x.height):typeof VideoFrame<"u"&&x instanceof VideoFrame?(c.width=x.displayWidth,c.height=x.displayHeight):(c.width=x.width,c.height=x.height),c}this.allocateTextureUnit=q,this.resetTextureUnits=j,this.setTexture2D=Q,this.setTexture2DArray=$,this.setTexture3D=G,this.setTextureCube=tt,this.rebindTextures=C,this.setupRenderTarget=D,this.updateRenderTargetMipmap=Y,this.updateMultisampleRenderTarget=I,this.setupDepthRenderbuffer=te,this.setupFrameBufferTexture=Et,this.useMultisampledRTT=rt,this.isReversedDepthBuffer=function(){return n.buffers.depth.getReversed()}}function JT(e,t){function n(i,s=Bs){let r;const o=ae.getTransfer(s);if(i===Hn)return e.UNSIGNED_BYTE;if(i===ed)return e.UNSIGNED_SHORT_4_4_4_4;if(i===nd)return e.UNSIGNED_SHORT_5_5_5_1;if(i===b_)return e.UNSIGNED_INT_5_9_9_9_REV;if(i===T_)return e.UNSIGNED_INT_10F_11F_11F_REV;if(i===y_)return e.BYTE;if(i===E_)return e.SHORT;if(i===Fa)return e.UNSIGNED_SHORT;if(i===td)return e.INT;if(i===Hi)return e.UNSIGNED_INT;if(i===Ni)return e.FLOAT;if(i===ms)return e.HALF_FLOAT;if(i===A_)return e.ALPHA;if(i===w_)return e.RGB;if(i===gi)return e.RGBA;if(i===gs)return e.DEPTH_COMPONENT;if(i===dr)return e.DEPTH_STENCIL;if(i===R_)return e.RED;if(i===id)return e.RED_INTEGER;if(i===yo)return e.RG;if(i===sd)return e.RG_INTEGER;if(i===rd)return e.RGBA_INTEGER;if(i===ql||i===Yl||i===jl||i===Kl)if(o===_e)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===ql)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Yl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===jl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Kl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===ql)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Yl)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===jl)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Kl)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Ch||i===Ph||i===Lh||i===Dh)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Ch)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Ph)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Lh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Dh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Ih||i===Uh||i===Nh||i===Fh||i===Oh||i===Bh||i===kh)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Ih||i===Uh)return o===_e?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Nh)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Fh)return r.COMPRESSED_R11_EAC;if(i===Oh)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Bh)return r.COMPRESSED_RG11_EAC;if(i===kh)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===zh||i===Vh||i===Gh||i===Hh||i===Wh||i===Xh||i===qh||i===Yh||i===jh||i===Kh||i===$h||i===Zh||i===Jh||i===Qh)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===zh)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Vh)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Gh)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Hh)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Wh)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Xh)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===qh)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Yh)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===jh)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Kh)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===$h)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Zh)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Jh)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Qh)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===tf||i===ef||i===nf)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===tf)return o===_e?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===ef)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===nf)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===sf||i===rf||i===of||i===af)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===sf)return r.COMPRESSED_RED_RGTC1_EXT;if(i===rf)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===of)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===af)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Oa?e.UNSIGNED_INT_24_8:e[i]!==void 0?e[i]:null}return{convert:n}}const QT=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,tA=`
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

}`;class eA{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,n){if(this.texture===null){const i=new H_(t.texture);(t.depthNear!==n.depthNear||t.depthFar!==n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const n=t.cameras[0].viewport,i=new Wi({vertexShader:QT,fragmentShader:tA,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new li(new $a(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class nA extends wr{constructor(t,n){super();const i=this;let s=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,h=null,f=null,p=null,_=null;const M=typeof XRWebGLBinding<"u",g=new eA,d={},S=n.getContextAttributes();let T=null,E=null;const w=[],R=[],L=new Gt;let O=null;const v=new Gn;v.viewport=new Be;const b=new Gn;b.viewport=new Be;const U=[v,b],j=new hS;let q=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(nt){let ot=w[nt];return ot===void 0&&(ot=new Nu,w[nt]=ot),ot.getTargetRaySpace()},this.getControllerGrip=function(nt){let ot=w[nt];return ot===void 0&&(ot=new Nu,w[nt]=ot),ot.getGripSpace()},this.getHand=function(nt){let ot=w[nt];return ot===void 0&&(ot=new Nu,w[nt]=ot),ot.getHandSpace()};function Q(nt){const ot=R.indexOf(nt.inputSource);if(ot===-1)return;const Et=w[ot];Et!==void 0&&(Et.update(nt.inputSource,nt.frame,c||o),Et.dispatchEvent({type:nt.type,data:nt.inputSource}))}function $(){s.removeEventListener("select",Q),s.removeEventListener("selectstart",Q),s.removeEventListener("selectend",Q),s.removeEventListener("squeeze",Q),s.removeEventListener("squeezestart",Q),s.removeEventListener("squeezeend",Q),s.removeEventListener("end",$),s.removeEventListener("inputsourceschange",G);for(let nt=0;nt<w.length;nt++){const ot=R[nt];ot!==null&&(R[nt]=null,w[nt].disconnect(ot))}q=null,V=null,g.reset();for(const nt in d)delete d[nt];t.setRenderTarget(T),p=null,f=null,h=null,s=null,E=null,ie.stop(),i.isPresenting=!1,t.setPixelRatio(O),t.setSize(L.width,L.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(nt){r=nt,i.isPresenting===!0&&Yt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(nt){a=nt,i.isPresenting===!0&&Yt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(nt){c=nt},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return h===null&&M&&(h=new XRWebGLBinding(s,n)),h},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(nt){if(s=nt,s!==null){if(T=t.getRenderTarget(),s.addEventListener("select",Q),s.addEventListener("selectstart",Q),s.addEventListener("selectend",Q),s.addEventListener("squeeze",Q),s.addEventListener("squeezestart",Q),s.addEventListener("squeezeend",Q),s.addEventListener("end",$),s.addEventListener("inputsourceschange",G),S.xrCompatible!==!0&&await n.makeXRCompatible(),O=t.getPixelRatio(),t.getSize(L),M&&"createProjectionLayer"in XRWebGLBinding.prototype){let Et=null,Xt=null,bt=null;S.depth&&(bt=S.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,Et=S.stencil?dr:gs,Xt=S.stencil?Oa:Hi);const te={colorFormat:n.RGBA8,depthFormat:bt,scaleFactor:r};h=this.getBinding(),f=h.createProjectionLayer(te),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),E=new zi(f.textureWidth,f.textureHeight,{format:gi,type:Hn,depthTexture:new Va(f.textureWidth,f.textureHeight,Xt,void 0,void 0,void 0,void 0,void 0,void 0,Et),stencilBuffer:S.stencil,colorSpace:t.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{const Et={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,n,Et),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),E=new zi(p.framebufferWidth,p.framebufferHeight,{format:gi,type:Hn,colorSpace:t.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),ie.setContext(s),ie.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function G(nt){for(let ot=0;ot<nt.removed.length;ot++){const Et=nt.removed[ot],Xt=R.indexOf(Et);Xt>=0&&(R[Xt]=null,w[Xt].disconnect(Et))}for(let ot=0;ot<nt.added.length;ot++){const Et=nt.added[ot];let Xt=R.indexOf(Et);if(Xt===-1){for(let te=0;te<w.length;te++)if(te>=R.length){R.push(Et),Xt=te;break}else if(R[te]===null){R[te]=Et,Xt=te;break}if(Xt===-1)break}const bt=w[Xt];bt&&bt.connect(Et)}}const tt=new B,dt=new B;function ft(nt,ot,Et){tt.setFromMatrixPosition(ot.matrixWorld),dt.setFromMatrixPosition(Et.matrixWorld);const Xt=tt.distanceTo(dt),bt=ot.projectionMatrix.elements,te=Et.projectionMatrix.elements,C=bt[14]/(bt[10]-1),D=bt[14]/(bt[10]+1),Y=(bt[9]+1)/bt[5],z=(bt[9]-1)/bt[5],N=(bt[8]-1)/bt[0],I=(te[8]+1)/te[0],A=C*N,rt=C*I,it=Xt/(-N+I),et=it*-N;if(ot.matrixWorld.decompose(nt.position,nt.quaternion,nt.scale),nt.translateX(et),nt.translateZ(it),nt.matrixWorld.compose(nt.position,nt.quaternion,nt.scale),nt.matrixWorldInverse.copy(nt.matrixWorld).invert(),bt[10]===-1)nt.projectionMatrix.copy(ot.projectionMatrix),nt.projectionMatrixInverse.copy(ot.projectionMatrixInverse);else{const st=C+it,x=D+it,m=A-et,P=rt+(Xt-et),W=Y*D/x*st,J=z*D/x*st;nt.projectionMatrix.makePerspective(m,P,W,J,st,x),nt.projectionMatrixInverse.copy(nt.projectionMatrix).invert()}}function pt(nt,ot){ot===null?nt.matrixWorld.copy(nt.matrix):nt.matrixWorld.multiplyMatrices(ot.matrixWorld,nt.matrix),nt.matrixWorldInverse.copy(nt.matrixWorld).invert()}this.updateCamera=function(nt){if(s===null)return;let ot=nt.near,Et=nt.far;g.texture!==null&&(g.depthNear>0&&(ot=g.depthNear),g.depthFar>0&&(Et=g.depthFar)),j.near=b.near=v.near=ot,j.far=b.far=v.far=Et,(q!==j.near||V!==j.far)&&(s.updateRenderState({depthNear:j.near,depthFar:j.far}),q=j.near,V=j.far),j.layers.mask=nt.layers.mask|6,v.layers.mask=j.layers.mask&3,b.layers.mask=j.layers.mask&5;const Xt=nt.parent,bt=j.cameras;pt(j,Xt);for(let te=0;te<bt.length;te++)pt(bt[te],Xt);bt.length===2?ft(j,v,b):j.projectionMatrix.copy(v.projectionMatrix),Bt(nt,j,Xt)};function Bt(nt,ot,Et){Et===null?nt.matrix.copy(ot.matrixWorld):(nt.matrix.copy(Et.matrixWorld),nt.matrix.invert(),nt.matrix.multiply(ot.matrixWorld)),nt.matrix.decompose(nt.position,nt.quaternion,nt.scale),nt.updateMatrixWorld(!0),nt.projectionMatrix.copy(ot.projectionMatrix),nt.projectionMatrixInverse.copy(ot.projectionMatrixInverse),nt.isPerspectiveCamera&&(nt.fov=za*2*Math.atan(1/nt.projectionMatrix.elements[5]),nt.zoom=1)}this.getCamera=function(){return j},this.getFoveation=function(){if(!(f===null&&p===null))return l},this.setFoveation=function(nt){l=nt,f!==null&&(f.fixedFoveation=nt),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=nt)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(j)},this.getCameraTexture=function(nt){return d[nt]};let qt=null;function pe(nt,ot){if(u=ot.getViewerPose(c||o),_=ot,u!==null){const Et=u.views;p!==null&&(t.setRenderTargetFramebuffer(E,p.framebuffer),t.setRenderTarget(E));let Xt=!1;Et.length!==j.cameras.length&&(j.cameras.length=0,Xt=!0);for(let D=0;D<Et.length;D++){const Y=Et[D];let z=null;if(p!==null)z=p.getViewport(Y);else{const I=h.getViewSubImage(f,Y);z=I.viewport,D===0&&(t.setRenderTargetTextures(E,I.colorTexture,I.depthStencilTexture),t.setRenderTarget(E))}let N=U[D];N===void 0&&(N=new Gn,N.layers.enable(D),N.viewport=new Be,U[D]=N),N.matrix.fromArray(Y.transform.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale),N.projectionMatrix.fromArray(Y.projectionMatrix),N.projectionMatrixInverse.copy(N.projectionMatrix).invert(),N.viewport.set(z.x,z.y,z.width,z.height),D===0&&(j.matrix.copy(N.matrix),j.matrix.decompose(j.position,j.quaternion,j.scale)),Xt===!0&&j.cameras.push(N)}const bt=s.enabledFeatures;if(bt&&bt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&M){h=i.getBinding();const D=h.getDepthInformation(Et[0]);D&&D.isValid&&D.texture&&g.init(D,s.renderState)}if(bt&&bt.includes("camera-access")&&M){t.state.unbindTexture(),h=i.getBinding();for(let D=0;D<Et.length;D++){const Y=Et[D].camera;if(Y){let z=d[Y];z||(z=new H_,d[Y]=z);const N=h.getCameraImage(Y);z.sourceTexture=N}}}}for(let Et=0;Et<w.length;Et++){const Xt=R[Et],bt=w[Et];Xt!==null&&bt!==void 0&&bt.update(Xt,ot,c||o)}qt&&qt(nt,ot),ot.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ot}),_=null}const ie=new q_;ie.setAnimationLoop(pe),this.setAnimationLoop=function(nt){qt=nt},this.dispose=function(){}}}const or=new Si,iA=new De;function sA(e,t){function n(g,d){g.matrixAutoUpdate===!0&&g.updateMatrix(),d.value.copy(g.matrix)}function i(g,d){d.color.getRGB(g.fogColor.value,O_(e)),d.isFog?(g.fogNear.value=d.near,g.fogFar.value=d.far):d.isFogExp2&&(g.fogDensity.value=d.density)}function s(g,d,S,T,E){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(g,d):d.isMeshToonMaterial?(r(g,d),h(g,d)):d.isMeshPhongMaterial?(r(g,d),u(g,d)):d.isMeshStandardMaterial?(r(g,d),f(g,d),d.isMeshPhysicalMaterial&&p(g,d,E)):d.isMeshMatcapMaterial?(r(g,d),_(g,d)):d.isMeshDepthMaterial?r(g,d):d.isMeshDistanceMaterial?(r(g,d),M(g,d)):d.isMeshNormalMaterial?r(g,d):d.isLineBasicMaterial?(o(g,d),d.isLineDashedMaterial&&a(g,d)):d.isPointsMaterial?l(g,d,S,T):d.isSpriteMaterial?c(g,d):d.isShadowMaterial?(g.color.value.copy(d.color),g.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(g,d){g.opacity.value=d.opacity,d.color&&g.diffuse.value.copy(d.color),d.emissive&&g.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(g.map.value=d.map,n(d.map,g.mapTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,n(d.alphaMap,g.alphaMapTransform)),d.bumpMap&&(g.bumpMap.value=d.bumpMap,n(d.bumpMap,g.bumpMapTransform),g.bumpScale.value=d.bumpScale,d.side===Dn&&(g.bumpScale.value*=-1)),d.normalMap&&(g.normalMap.value=d.normalMap,n(d.normalMap,g.normalMapTransform),g.normalScale.value.copy(d.normalScale),d.side===Dn&&g.normalScale.value.negate()),d.displacementMap&&(g.displacementMap.value=d.displacementMap,n(d.displacementMap,g.displacementMapTransform),g.displacementScale.value=d.displacementScale,g.displacementBias.value=d.displacementBias),d.emissiveMap&&(g.emissiveMap.value=d.emissiveMap,n(d.emissiveMap,g.emissiveMapTransform)),d.specularMap&&(g.specularMap.value=d.specularMap,n(d.specularMap,g.specularMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest);const S=t.get(d),T=S.envMap,E=S.envMapRotation;T&&(g.envMap.value=T,or.copy(E),or.x*=-1,or.y*=-1,or.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(or.y*=-1,or.z*=-1),g.envMapRotation.value.setFromMatrix4(iA.makeRotationFromEuler(or)),g.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=d.reflectivity,g.ior.value=d.ior,g.refractionRatio.value=d.refractionRatio),d.lightMap&&(g.lightMap.value=d.lightMap,g.lightMapIntensity.value=d.lightMapIntensity,n(d.lightMap,g.lightMapTransform)),d.aoMap&&(g.aoMap.value=d.aoMap,g.aoMapIntensity.value=d.aoMapIntensity,n(d.aoMap,g.aoMapTransform))}function o(g,d){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,d.map&&(g.map.value=d.map,n(d.map,g.mapTransform))}function a(g,d){g.dashSize.value=d.dashSize,g.totalSize.value=d.dashSize+d.gapSize,g.scale.value=d.scale}function l(g,d,S,T){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,g.size.value=d.size*S,g.scale.value=T*.5,d.map&&(g.map.value=d.map,n(d.map,g.uvTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,n(d.alphaMap,g.alphaMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest)}function c(g,d){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,g.rotation.value=d.rotation,d.map&&(g.map.value=d.map,n(d.map,g.mapTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,n(d.alphaMap,g.alphaMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest)}function u(g,d){g.specular.value.copy(d.specular),g.shininess.value=Math.max(d.shininess,1e-4)}function h(g,d){d.gradientMap&&(g.gradientMap.value=d.gradientMap)}function f(g,d){g.metalness.value=d.metalness,d.metalnessMap&&(g.metalnessMap.value=d.metalnessMap,n(d.metalnessMap,g.metalnessMapTransform)),g.roughness.value=d.roughness,d.roughnessMap&&(g.roughnessMap.value=d.roughnessMap,n(d.roughnessMap,g.roughnessMapTransform)),d.envMap&&(g.envMapIntensity.value=d.envMapIntensity)}function p(g,d,S){g.ior.value=d.ior,d.sheen>0&&(g.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),g.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(g.sheenColorMap.value=d.sheenColorMap,n(d.sheenColorMap,g.sheenColorMapTransform)),d.sheenRoughnessMap&&(g.sheenRoughnessMap.value=d.sheenRoughnessMap,n(d.sheenRoughnessMap,g.sheenRoughnessMapTransform))),d.clearcoat>0&&(g.clearcoat.value=d.clearcoat,g.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(g.clearcoatMap.value=d.clearcoatMap,n(d.clearcoatMap,g.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,n(d.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(g.clearcoatNormalMap.value=d.clearcoatNormalMap,n(d.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Dn&&g.clearcoatNormalScale.value.negate())),d.dispersion>0&&(g.dispersion.value=d.dispersion),d.iridescence>0&&(g.iridescence.value=d.iridescence,g.iridescenceIOR.value=d.iridescenceIOR,g.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(g.iridescenceMap.value=d.iridescenceMap,n(d.iridescenceMap,g.iridescenceMapTransform)),d.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=d.iridescenceThicknessMap,n(d.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),d.transmission>0&&(g.transmission.value=d.transmission,g.transmissionSamplerMap.value=S.texture,g.transmissionSamplerSize.value.set(S.width,S.height),d.transmissionMap&&(g.transmissionMap.value=d.transmissionMap,n(d.transmissionMap,g.transmissionMapTransform)),g.thickness.value=d.thickness,d.thicknessMap&&(g.thicknessMap.value=d.thicknessMap,n(d.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=d.attenuationDistance,g.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(g.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(g.anisotropyMap.value=d.anisotropyMap,n(d.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=d.specularIntensity,g.specularColor.value.copy(d.specularColor),d.specularColorMap&&(g.specularColorMap.value=d.specularColorMap,n(d.specularColorMap,g.specularColorMapTransform)),d.specularIntensityMap&&(g.specularIntensityMap.value=d.specularIntensityMap,n(d.specularIntensityMap,g.specularIntensityMapTransform))}function _(g,d){d.matcap&&(g.matcap.value=d.matcap)}function M(g,d){const S=t.get(d).light;g.referencePosition.value.setFromMatrixPosition(S.matrixWorld),g.nearDistance.value=S.shadow.camera.near,g.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function rA(e,t,n,i){let s={},r={},o=[];const a=e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS);function l(S,T){const E=T.program;i.uniformBlockBinding(S,E)}function c(S,T){let E=s[S.id];E===void 0&&(_(S),E=u(S),s[S.id]=E,S.addEventListener("dispose",g));const w=T.program;i.updateUBOMapping(S,w);const R=t.render.frame;r[S.id]!==R&&(f(S),r[S.id]=R)}function u(S){const T=h();S.__bindingPointIndex=T;const E=e.createBuffer(),w=S.__size,R=S.usage;return e.bindBuffer(e.UNIFORM_BUFFER,E),e.bufferData(e.UNIFORM_BUFFER,w,R),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,T,E),E}function h(){for(let S=0;S<a;S++)if(o.indexOf(S)===-1)return o.push(S),S;return oe("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(S){const T=s[S.id],E=S.uniforms,w=S.__cache;e.bindBuffer(e.UNIFORM_BUFFER,T);for(let R=0,L=E.length;R<L;R++){const O=Array.isArray(E[R])?E[R]:[E[R]];for(let v=0,b=O.length;v<b;v++){const U=O[v];if(p(U,R,v,w)===!0){const j=U.__offset,q=Array.isArray(U.value)?U.value:[U.value];let V=0;for(let Q=0;Q<q.length;Q++){const $=q[Q],G=M($);typeof $=="number"||typeof $=="boolean"?(U.__data[0]=$,e.bufferSubData(e.UNIFORM_BUFFER,j+V,U.__data)):$.isMatrix3?(U.__data[0]=$.elements[0],U.__data[1]=$.elements[1],U.__data[2]=$.elements[2],U.__data[3]=0,U.__data[4]=$.elements[3],U.__data[5]=$.elements[4],U.__data[6]=$.elements[5],U.__data[7]=0,U.__data[8]=$.elements[6],U.__data[9]=$.elements[7],U.__data[10]=$.elements[8],U.__data[11]=0):($.toArray(U.__data,V),V+=G.storage/Float32Array.BYTES_PER_ELEMENT)}e.bufferSubData(e.UNIFORM_BUFFER,j,U.__data)}}}e.bindBuffer(e.UNIFORM_BUFFER,null)}function p(S,T,E,w){const R=S.value,L=T+"_"+E;if(w[L]===void 0)return typeof R=="number"||typeof R=="boolean"?w[L]=R:w[L]=R.clone(),!0;{const O=w[L];if(typeof R=="number"||typeof R=="boolean"){if(O!==R)return w[L]=R,!0}else if(O.equals(R)===!1)return O.copy(R),!0}return!1}function _(S){const T=S.uniforms;let E=0;const w=16;for(let L=0,O=T.length;L<O;L++){const v=Array.isArray(T[L])?T[L]:[T[L]];for(let b=0,U=v.length;b<U;b++){const j=v[b],q=Array.isArray(j.value)?j.value:[j.value];for(let V=0,Q=q.length;V<Q;V++){const $=q[V],G=M($),tt=E%w,dt=tt%G.boundary,ft=tt+dt;E+=dt,ft!==0&&w-ft<G.storage&&(E+=w-ft),j.__data=new Float32Array(G.storage/Float32Array.BYTES_PER_ELEMENT),j.__offset=E,E+=G.storage}}}const R=E%w;return R>0&&(E+=w-R),S.__size=E,S.__cache={},this}function M(S){const T={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(T.boundary=4,T.storage=4):S.isVector2?(T.boundary=8,T.storage=8):S.isVector3||S.isColor?(T.boundary=16,T.storage=12):S.isVector4?(T.boundary=16,T.storage=16):S.isMatrix3?(T.boundary=48,T.storage=48):S.isMatrix4?(T.boundary=64,T.storage=64):S.isTexture?Yt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):Yt("WebGLRenderer: Unsupported uniform value type.",S),T}function g(S){const T=S.target;T.removeEventListener("dispose",g);const E=o.indexOf(T.__bindingPointIndex);o.splice(E,1),e.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function d(){for(const S in s)e.deleteBuffer(s[S]);o=[],s={},r={}}return{bind:l,update:c,dispose:d}}const oA=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let wi=null;function aA(){return wi===null&&(wi=new ZM(oA,16,16,yo,ms),wi.name="DFG_LUT",wi.minFilter=dn,wi.magFilter=dn,wi.wrapS=as,wi.wrapT=as,wi.generateMipmaps=!1,wi.needsUpdate=!0),wi}class lA{constructor(t={}){const{canvas:n=lM(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1,outputBufferType:p=Hn}=t;this.isWebGLRenderer=!0;let _;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=i.getContextAttributes().alpha}else _=o;const M=p,g=new Set([rd,sd,id]),d=new Set([Hn,Hi,Fa,Oa,ed,nd]),S=new Uint32Array(4),T=new Int32Array(4);let E=null,w=null;const R=[],L=[];let O=null;this.domElement=n,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ki,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const v=this;let b=!1;this._outputColorSpace=Ln;let U=0,j=0,q=null,V=-1,Q=null;const $=new Be,G=new Be;let tt=null;const dt=new re(0);let ft=0,pt=n.width,Bt=n.height,qt=1,pe=null,ie=null;const nt=new Be(0,0,pt,Bt),ot=new Be(0,0,pt,Bt);let Et=!1;const Xt=new pd;let bt=!1,te=!1;const C=new De,D=new B,Y=new Be,z={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let N=!1;function I(){return q===null?qt:1}let A=i;function rt(y,k){return n.getContext(y,k)}try{const y={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${Qf}`),n.addEventListener("webglcontextlost",jt,!1),n.addEventListener("webglcontextrestored",be,!1),n.addEventListener("webglcontextcreationerror",me,!1),A===null){const k="webgl2";if(A=rt(k,y),A===null)throw rt(k)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(y){throw oe("WebGLRenderer: "+y.message),y}let it,et,st,x,m,P,W,J,H,xt,ct,At,Dt,lt,gt,vt,wt,mt,Kt,F,Tt,ht,Rt,ut;function at(){it=new ab(A),it.init(),ht=new JT(A,it),et=new JE(A,it,t,ht),st=new $T(A,it),et.reversedDepthBuffer&&f&&st.buffers.depth.setReversed(!0),x=new ub(A),m=new NT,P=new ZT(A,it,st,m,et,ht,x),W=new tb(v),J=new ob(v),H=new pS(A),Rt=new $E(A,H),xt=new lb(A,H,x,Rt),ct=new fb(A,xt,H,x),Kt=new hb(A,et,P),vt=new QE(m),At=new UT(v,W,J,it,et,Rt,vt),Dt=new sA(v,m),lt=new OT,gt=new HT(it),mt=new KE(v,W,J,st,ct,_,l),wt=new jT(v,ct,et),ut=new rA(A,x,et,st),F=new ZE(A,it,x),Tt=new cb(A,it,x),x.programs=At.programs,v.capabilities=et,v.extensions=it,v.properties=m,v.renderLists=lt,v.shadowMap=wt,v.state=st,v.info=x}at(),M!==Hn&&(O=new pb(M,n.width,n.height,s,r));const _t=new nA(v,A);this.xr=_t,this.getContext=function(){return A},this.getContextAttributes=function(){return A.getContextAttributes()},this.forceContextLoss=function(){const y=it.get("WEBGL_lose_context");y&&y.loseContext()},this.forceContextRestore=function(){const y=it.get("WEBGL_lose_context");y&&y.restoreContext()},this.getPixelRatio=function(){return qt},this.setPixelRatio=function(y){y!==void 0&&(qt=y,this.setSize(pt,Bt,!1))},this.getSize=function(y){return y.set(pt,Bt)},this.setSize=function(y,k,Z=!0){if(_t.isPresenting){Yt("WebGLRenderer: Can't change size while VR device is presenting.");return}pt=y,Bt=k,n.width=Math.floor(y*qt),n.height=Math.floor(k*qt),Z===!0&&(n.style.width=y+"px",n.style.height=k+"px"),O!==null&&O.setSize(n.width,n.height),this.setViewport(0,0,y,k)},this.getDrawingBufferSize=function(y){return y.set(pt*qt,Bt*qt).floor()},this.setDrawingBufferSize=function(y,k,Z){pt=y,Bt=k,qt=Z,n.width=Math.floor(y*Z),n.height=Math.floor(k*Z),this.setViewport(0,0,y,k)},this.setEffects=function(y){if(M===Hn){console.error("THREE.WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(y){for(let k=0;k<y.length;k++)if(y[k].isOutputPass===!0){console.warn("THREE.WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}O.setEffects(y||[])},this.getCurrentViewport=function(y){return y.copy($)},this.getViewport=function(y){return y.copy(nt)},this.setViewport=function(y,k,Z,K){y.isVector4?nt.set(y.x,y.y,y.z,y.w):nt.set(y,k,Z,K),st.viewport($.copy(nt).multiplyScalar(qt).round())},this.getScissor=function(y){return y.copy(ot)},this.setScissor=function(y,k,Z,K){y.isVector4?ot.set(y.x,y.y,y.z,y.w):ot.set(y,k,Z,K),st.scissor(G.copy(ot).multiplyScalar(qt).round())},this.getScissorTest=function(){return Et},this.setScissorTest=function(y){st.setScissorTest(Et=y)},this.setOpaqueSort=function(y){pe=y},this.setTransparentSort=function(y){ie=y},this.getClearColor=function(y){return y.copy(mt.getClearColor())},this.setClearColor=function(){mt.setClearColor(...arguments)},this.getClearAlpha=function(){return mt.getClearAlpha()},this.setClearAlpha=function(){mt.setClearAlpha(...arguments)},this.clear=function(y=!0,k=!0,Z=!0){let K=0;if(y){let X=!1;if(q!==null){const Mt=q.texture.format;X=g.has(Mt)}if(X){const Mt=q.texture.type,Ct=d.has(Mt),yt=mt.getClearColor(),Lt=mt.getClearAlpha(),Nt=yt.r,Wt=yt.g,kt=yt.b;Ct?(S[0]=Nt,S[1]=Wt,S[2]=kt,S[3]=Lt,A.clearBufferuiv(A.COLOR,0,S)):(T[0]=Nt,T[1]=Wt,T[2]=kt,T[3]=Lt,A.clearBufferiv(A.COLOR,0,T))}else K|=A.COLOR_BUFFER_BIT}k&&(K|=A.DEPTH_BUFFER_BIT),Z&&(K|=A.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),A.clear(K)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){n.removeEventListener("webglcontextlost",jt,!1),n.removeEventListener("webglcontextrestored",be,!1),n.removeEventListener("webglcontextcreationerror",me,!1),mt.dispose(),lt.dispose(),gt.dispose(),m.dispose(),W.dispose(),J.dispose(),ct.dispose(),Rt.dispose(),ut.dispose(),At.dispose(),_t.dispose(),_t.removeEventListener("sessionstart",_p),_t.removeEventListener("sessionend",xp),Zs.stop()};function jt(y){y.preventDefault(),ac("WebGLRenderer: Context Lost."),b=!0}function be(){ac("WebGLRenderer: Context Restored."),b=!1;const y=x.autoReset,k=wt.enabled,Z=wt.autoUpdate,K=wt.needsUpdate,X=wt.type;at(),x.autoReset=y,wt.enabled=k,wt.autoUpdate=Z,wt.needsUpdate=K,wt.type=X}function me(y){oe("WebGLRenderer: A WebGL context could not be created. Reason: ",y.statusMessage)}function Ti(y){const k=y.target;k.removeEventListener("dispose",Ti),$i(k)}function $i(y){Qx(y),m.remove(y)}function Qx(y){const k=m.get(y).programs;k!==void 0&&(k.forEach(function(Z){At.releaseProgram(Z)}),y.isShaderMaterial&&At.releaseShaderCache(y))}this.renderBufferDirect=function(y,k,Z,K,X,Mt){k===null&&(k=z);const Ct=X.isMesh&&X.matrixWorld.determinant()<0,yt=ev(y,k,Z,K,X);st.setMaterial(K,Ct);let Lt=Z.index,Nt=1;if(K.wireframe===!0){if(Lt=xt.getWireframeAttribute(Z),Lt===void 0)return;Nt=2}const Wt=Z.drawRange,kt=Z.attributes.position;let ee=Wt.start*Nt,ve=(Wt.start+Wt.count)*Nt;Mt!==null&&(ee=Math.max(ee,Mt.start*Nt),ve=Math.min(ve,(Mt.start+Mt.count)*Nt)),Lt!==null?(ee=Math.max(ee,0),ve=Math.min(ve,Lt.count)):kt!=null&&(ee=Math.max(ee,0),ve=Math.min(ve,kt.count));const Ne=ve-ee;if(Ne<0||Ne===1/0)return;Rt.setup(X,K,yt,Z,Lt);let Fe,ye=F;if(Lt!==null&&(Fe=H.get(Lt),ye=Tt,ye.setIndex(Fe)),X.isMesh)K.wireframe===!0?(st.setLineWidth(K.wireframeLinewidth*I()),ye.setMode(A.LINES)):ye.setMode(A.TRIANGLES);else if(X.isLine){let zt=K.linewidth;zt===void 0&&(zt=1),st.setLineWidth(zt*I()),X.isLineSegments?ye.setMode(A.LINES):X.isLineLoop?ye.setMode(A.LINE_LOOP):ye.setMode(A.LINE_STRIP)}else X.isPoints?ye.setMode(A.POINTS):X.isSprite&&ye.setMode(A.TRIANGLES);if(X.isBatchedMesh)if(X._multiDrawInstances!==null)ka("WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ye.renderMultiDrawInstances(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount,X._multiDrawInstances);else if(it.get("WEBGL_multi_draw"))ye.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{const zt=X._multiDrawStarts,ge=X._multiDrawCounts,ce=X._multiDrawCount,Un=Lt?H.get(Lt).bytesPerElement:1,Lr=m.get(K).currentProgram.getUniforms();for(let Nn=0;Nn<ce;Nn++)Lr.setValue(A,"_gl_DrawID",Nn),ye.render(zt[Nn]/Un,ge[Nn])}else if(X.isInstancedMesh)ye.renderInstances(ee,Ne,X.count);else if(Z.isInstancedBufferGeometry){const zt=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,ge=Math.min(Z.instanceCount,zt);ye.renderInstances(ee,Ne,ge)}else ye.render(ee,Ne)};function gp(y,k,Z){y.transparent===!0&&y.side===Ui&&y.forceSinglePass===!1?(y.side=Dn,y.needsUpdate=!0,ol(y,k,Z),y.side=qs,y.needsUpdate=!0,ol(y,k,Z),y.side=Ui):ol(y,k,Z)}this.compile=function(y,k,Z=null){Z===null&&(Z=y),w=gt.get(Z),w.init(k),L.push(w),Z.traverseVisible(function(X){X.isLight&&X.layers.test(k.layers)&&(w.pushLight(X),X.castShadow&&w.pushShadow(X))}),y!==Z&&y.traverseVisible(function(X){X.isLight&&X.layers.test(k.layers)&&(w.pushLight(X),X.castShadow&&w.pushShadow(X))}),w.setupLights();const K=new Set;return y.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;const Mt=X.material;if(Mt)if(Array.isArray(Mt))for(let Ct=0;Ct<Mt.length;Ct++){const yt=Mt[Ct];gp(yt,Z,X),K.add(yt)}else gp(Mt,Z,X),K.add(Mt)}),w=L.pop(),K},this.compileAsync=function(y,k,Z=null){const K=this.compile(y,k,Z);return new Promise(X=>{function Mt(){if(K.forEach(function(Ct){m.get(Ct).currentProgram.isReady()&&K.delete(Ct)}),K.size===0){X(y);return}setTimeout(Mt,10)}it.get("KHR_parallel_shader_compile")!==null?Mt():setTimeout(Mt,10)})};let Jc=null;function tv(y){Jc&&Jc(y)}function _p(){Zs.stop()}function xp(){Zs.start()}const Zs=new q_;Zs.setAnimationLoop(tv),typeof self<"u"&&Zs.setContext(self),this.setAnimationLoop=function(y){Jc=y,_t.setAnimationLoop(y),y===null?Zs.stop():Zs.start()},_t.addEventListener("sessionstart",_p),_t.addEventListener("sessionend",xp),this.render=function(y,k){if(k!==void 0&&k.isCamera!==!0){oe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;const Z=_t.enabled===!0&&_t.isPresenting===!0,K=O!==null&&(q===null||Z)&&O.begin(v,q);if(y.matrixWorldAutoUpdate===!0&&y.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),_t.enabled===!0&&_t.isPresenting===!0&&(O===null||O.isCompositing()===!1)&&(_t.cameraAutoUpdate===!0&&_t.updateCamera(k),k=_t.getCamera()),y.isScene===!0&&y.onBeforeRender(v,y,k,q),w=gt.get(y,L.length),w.init(k),L.push(w),C.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),Xt.setFromProjectionMatrix(C,Fi,k.reversedDepth),te=this.localClippingEnabled,bt=vt.init(this.clippingPlanes,te),E=lt.get(y,R.length),E.init(),R.push(E),_t.enabled===!0&&_t.isPresenting===!0){const Ct=v.xr.getDepthSensingMesh();Ct!==null&&Qc(Ct,k,-1/0,v.sortObjects)}Qc(y,k,0,v.sortObjects),E.finish(),v.sortObjects===!0&&E.sort(pe,ie),N=_t.enabled===!1||_t.isPresenting===!1||_t.hasDepthSensing()===!1,N&&mt.addToRenderList(E,y),this.info.render.frame++,bt===!0&&vt.beginShadows();const X=w.state.shadowsArray;if(wt.render(X,y,k),bt===!0&&vt.endShadows(),this.info.autoReset===!0&&this.info.reset(),(K&&O.hasRenderPass())===!1){const Ct=E.opaque,yt=E.transmissive;if(w.setupLights(),k.isArrayCamera){const Lt=k.cameras;if(yt.length>0)for(let Nt=0,Wt=Lt.length;Nt<Wt;Nt++){const kt=Lt[Nt];Mp(Ct,yt,y,kt)}N&&mt.render(y);for(let Nt=0,Wt=Lt.length;Nt<Wt;Nt++){const kt=Lt[Nt];vp(E,y,kt,kt.viewport)}}else yt.length>0&&Mp(Ct,yt,y,k),N&&mt.render(y),vp(E,y,k)}q!==null&&j===0&&(P.updateMultisampleRenderTarget(q),P.updateRenderTargetMipmap(q)),K&&O.end(v),y.isScene===!0&&y.onAfterRender(v,y,k),Rt.resetDefaultState(),V=-1,Q=null,L.pop(),L.length>0?(w=L[L.length-1],bt===!0&&vt.setGlobalState(v.clippingPlanes,w.state.camera)):w=null,R.pop(),R.length>0?E=R[R.length-1]:E=null};function Qc(y,k,Z,K){if(y.visible===!1)return;if(y.layers.test(k.layers)){if(y.isGroup)Z=y.renderOrder;else if(y.isLOD)y.autoUpdate===!0&&y.update(k);else if(y.isLight)w.pushLight(y),y.castShadow&&w.pushShadow(y);else if(y.isSprite){if(!y.frustumCulled||Xt.intersectsSprite(y)){K&&Y.setFromMatrixPosition(y.matrixWorld).applyMatrix4(C);const Ct=ct.update(y),yt=y.material;yt.visible&&E.push(y,Ct,yt,Z,Y.z,null)}}else if((y.isMesh||y.isLine||y.isPoints)&&(!y.frustumCulled||Xt.intersectsObject(y))){const Ct=ct.update(y),yt=y.material;if(K&&(y.boundingSphere!==void 0?(y.boundingSphere===null&&y.computeBoundingSphere(),Y.copy(y.boundingSphere.center)):(Ct.boundingSphere===null&&Ct.computeBoundingSphere(),Y.copy(Ct.boundingSphere.center)),Y.applyMatrix4(y.matrixWorld).applyMatrix4(C)),Array.isArray(yt)){const Lt=Ct.groups;for(let Nt=0,Wt=Lt.length;Nt<Wt;Nt++){const kt=Lt[Nt],ee=yt[kt.materialIndex];ee&&ee.visible&&E.push(y,Ct,ee,Z,Y.z,kt)}}else yt.visible&&E.push(y,Ct,yt,Z,Y.z,null)}}const Mt=y.children;for(let Ct=0,yt=Mt.length;Ct<yt;Ct++)Qc(Mt[Ct],k,Z,K)}function vp(y,k,Z,K){const{opaque:X,transmissive:Mt,transparent:Ct}=y;w.setupLightsView(Z),bt===!0&&vt.setGlobalState(v.clippingPlanes,Z),K&&st.viewport($.copy(K)),X.length>0&&rl(X,k,Z),Mt.length>0&&rl(Mt,k,Z),Ct.length>0&&rl(Ct,k,Z),st.buffers.depth.setTest(!0),st.buffers.depth.setMask(!0),st.buffers.color.setMask(!0),st.setPolygonOffset(!1)}function Mp(y,k,Z,K){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[K.id]===void 0){const ee=it.has("EXT_color_buffer_half_float")||it.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[K.id]=new zi(1,1,{generateMipmaps:!0,type:ee?ms:Hn,minFilter:fr,samples:et.samples,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ae.workingColorSpace})}const Mt=w.state.transmissionRenderTarget[K.id],Ct=K.viewport||$;Mt.setSize(Ct.z*v.transmissionResolutionScale,Ct.w*v.transmissionResolutionScale);const yt=v.getRenderTarget(),Lt=v.getActiveCubeFace(),Nt=v.getActiveMipmapLevel();v.setRenderTarget(Mt),v.getClearColor(dt),ft=v.getClearAlpha(),ft<1&&v.setClearColor(16777215,.5),v.clear(),N&&mt.render(Z);const Wt=v.toneMapping;v.toneMapping=ki;const kt=K.viewport;if(K.viewport!==void 0&&(K.viewport=void 0),w.setupLightsView(K),bt===!0&&vt.setGlobalState(v.clippingPlanes,K),rl(y,Z,K),P.updateMultisampleRenderTarget(Mt),P.updateRenderTargetMipmap(Mt),it.has("WEBGL_multisampled_render_to_texture")===!1){let ee=!1;for(let ve=0,Ne=k.length;ve<Ne;ve++){const Fe=k[ve],{object:ye,geometry:zt,material:ge,group:ce}=Fe;if(ge.side===Ui&&ye.layers.test(K.layers)){const Un=ge.side;ge.side=Dn,ge.needsUpdate=!0,Sp(ye,Z,K,zt,ge,ce),ge.side=Un,ge.needsUpdate=!0,ee=!0}}ee===!0&&(P.updateMultisampleRenderTarget(Mt),P.updateRenderTargetMipmap(Mt))}v.setRenderTarget(yt,Lt,Nt),v.setClearColor(dt,ft),kt!==void 0&&(K.viewport=kt),v.toneMapping=Wt}function rl(y,k,Z){const K=k.isScene===!0?k.overrideMaterial:null;for(let X=0,Mt=y.length;X<Mt;X++){const Ct=y[X],{object:yt,geometry:Lt,group:Nt}=Ct;let Wt=Ct.material;Wt.allowOverride===!0&&K!==null&&(Wt=K),yt.layers.test(Z.layers)&&Sp(yt,k,Z,Lt,Wt,Nt)}}function Sp(y,k,Z,K,X,Mt){y.onBeforeRender(v,k,Z,K,X,Mt),y.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,y.matrixWorld),y.normalMatrix.getNormalMatrix(y.modelViewMatrix),X.onBeforeRender(v,k,Z,K,y,Mt),X.transparent===!0&&X.side===Ui&&X.forceSinglePass===!1?(X.side=Dn,X.needsUpdate=!0,v.renderBufferDirect(Z,k,K,X,y,Mt),X.side=qs,X.needsUpdate=!0,v.renderBufferDirect(Z,k,K,X,y,Mt),X.side=Ui):v.renderBufferDirect(Z,k,K,X,y,Mt),y.onAfterRender(v,k,Z,K,X,Mt)}function ol(y,k,Z){k.isScene!==!0&&(k=z);const K=m.get(y),X=w.state.lights,Mt=w.state.shadowsArray,Ct=X.state.version,yt=At.getParameters(y,X.state,Mt,k,Z),Lt=At.getProgramCacheKey(yt);let Nt=K.programs;K.environment=y.isMeshStandardMaterial?k.environment:null,K.fog=k.fog,K.envMap=(y.isMeshStandardMaterial?J:W).get(y.envMap||K.environment),K.envMapRotation=K.environment!==null&&y.envMap===null?k.environmentRotation:y.envMapRotation,Nt===void 0&&(y.addEventListener("dispose",Ti),Nt=new Map,K.programs=Nt);let Wt=Nt.get(Lt);if(Wt!==void 0){if(K.currentProgram===Wt&&K.lightsStateVersion===Ct)return Ep(y,yt),Wt}else yt.uniforms=At.getUniforms(y),y.onBeforeCompile(yt,v),Wt=At.acquireProgram(yt,Lt),Nt.set(Lt,Wt),K.uniforms=yt.uniforms;const kt=K.uniforms;return(!y.isShaderMaterial&&!y.isRawShaderMaterial||y.clipping===!0)&&(kt.clippingPlanes=vt.uniform),Ep(y,yt),K.needsLights=iv(y),K.lightsStateVersion=Ct,K.needsLights&&(kt.ambientLightColor.value=X.state.ambient,kt.lightProbe.value=X.state.probe,kt.directionalLights.value=X.state.directional,kt.directionalLightShadows.value=X.state.directionalShadow,kt.spotLights.value=X.state.spot,kt.spotLightShadows.value=X.state.spotShadow,kt.rectAreaLights.value=X.state.rectArea,kt.ltc_1.value=X.state.rectAreaLTC1,kt.ltc_2.value=X.state.rectAreaLTC2,kt.pointLights.value=X.state.point,kt.pointLightShadows.value=X.state.pointShadow,kt.hemisphereLights.value=X.state.hemi,kt.directionalShadowMap.value=X.state.directionalShadowMap,kt.directionalShadowMatrix.value=X.state.directionalShadowMatrix,kt.spotShadowMap.value=X.state.spotShadowMap,kt.spotLightMatrix.value=X.state.spotLightMatrix,kt.spotLightMap.value=X.state.spotLightMap,kt.pointShadowMap.value=X.state.pointShadowMap,kt.pointShadowMatrix.value=X.state.pointShadowMatrix),K.currentProgram=Wt,K.uniformsList=null,Wt}function yp(y){if(y.uniformsList===null){const k=y.currentProgram.getUniforms();y.uniformsList=$l.seqWithValue(k.seq,y.uniforms)}return y.uniformsList}function Ep(y,k){const Z=m.get(y);Z.outputColorSpace=k.outputColorSpace,Z.batching=k.batching,Z.batchingColor=k.batchingColor,Z.instancing=k.instancing,Z.instancingColor=k.instancingColor,Z.instancingMorph=k.instancingMorph,Z.skinning=k.skinning,Z.morphTargets=k.morphTargets,Z.morphNormals=k.morphNormals,Z.morphColors=k.morphColors,Z.morphTargetsCount=k.morphTargetsCount,Z.numClippingPlanes=k.numClippingPlanes,Z.numIntersection=k.numClipIntersection,Z.vertexAlphas=k.vertexAlphas,Z.vertexTangents=k.vertexTangents,Z.toneMapping=k.toneMapping}function ev(y,k,Z,K,X){k.isScene!==!0&&(k=z),P.resetTextureUnits();const Mt=k.fog,Ct=K.isMeshStandardMaterial?k.environment:null,yt=q===null?v.outputColorSpace:q.isXRRenderTarget===!0?q.texture.colorSpace:Eo,Lt=(K.isMeshStandardMaterial?J:W).get(K.envMap||Ct),Nt=K.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,Wt=!!Z.attributes.tangent&&(!!K.normalMap||K.anisotropy>0),kt=!!Z.morphAttributes.position,ee=!!Z.morphAttributes.normal,ve=!!Z.morphAttributes.color;let Ne=ki;K.toneMapped&&(q===null||q.isXRRenderTarget===!0)&&(Ne=v.toneMapping);const Fe=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,ye=Fe!==void 0?Fe.length:0,zt=m.get(K),ge=w.state.lights;if(bt===!0&&(te===!0||y!==Q)){const _n=y===Q&&K.id===V;vt.setState(K,y,_n)}let ce=!1;K.version===zt.__version?(zt.needsLights&&zt.lightsStateVersion!==ge.state.version||zt.outputColorSpace!==yt||X.isBatchedMesh&&zt.batching===!1||!X.isBatchedMesh&&zt.batching===!0||X.isBatchedMesh&&zt.batchingColor===!0&&X.colorTexture===null||X.isBatchedMesh&&zt.batchingColor===!1&&X.colorTexture!==null||X.isInstancedMesh&&zt.instancing===!1||!X.isInstancedMesh&&zt.instancing===!0||X.isSkinnedMesh&&zt.skinning===!1||!X.isSkinnedMesh&&zt.skinning===!0||X.isInstancedMesh&&zt.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&zt.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&zt.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&zt.instancingMorph===!1&&X.morphTexture!==null||zt.envMap!==Lt||K.fog===!0&&zt.fog!==Mt||zt.numClippingPlanes!==void 0&&(zt.numClippingPlanes!==vt.numPlanes||zt.numIntersection!==vt.numIntersection)||zt.vertexAlphas!==Nt||zt.vertexTangents!==Wt||zt.morphTargets!==kt||zt.morphNormals!==ee||zt.morphColors!==ve||zt.toneMapping!==Ne||zt.morphTargetsCount!==ye)&&(ce=!0):(ce=!0,zt.__version=K.version);let Un=zt.currentProgram;ce===!0&&(Un=ol(K,k,X));let Lr=!1,Nn=!1,Jo=!1;const Te=Un.getUniforms(),Tn=zt.uniforms;if(st.useProgram(Un.program)&&(Lr=!0,Nn=!0,Jo=!0),K.id!==V&&(V=K.id,Nn=!0),Lr||Q!==y){st.buffers.depth.getReversed()&&y.reversedDepth!==!0&&(y._reversedDepth=!0,y.updateProjectionMatrix()),Te.setValue(A,"projectionMatrix",y.projectionMatrix),Te.setValue(A,"viewMatrix",y.matrixWorldInverse);const An=Te.map.cameraPosition;An!==void 0&&An.setValue(A,D.setFromMatrixPosition(y.matrixWorld)),et.logarithmicDepthBuffer&&Te.setValue(A,"logDepthBufFC",2/(Math.log(y.far+1)/Math.LN2)),(K.isMeshPhongMaterial||K.isMeshToonMaterial||K.isMeshLambertMaterial||K.isMeshBasicMaterial||K.isMeshStandardMaterial||K.isShaderMaterial)&&Te.setValue(A,"isOrthographic",y.isOrthographicCamera===!0),Q!==y&&(Q=y,Nn=!0,Jo=!0)}if(zt.needsLights&&(ge.state.directionalShadowMap.length>0&&Te.setValue(A,"directionalShadowMap",ge.state.directionalShadowMap,P),ge.state.spotShadowMap.length>0&&Te.setValue(A,"spotShadowMap",ge.state.spotShadowMap,P),ge.state.pointShadowMap.length>0&&Te.setValue(A,"pointShadowMap",ge.state.pointShadowMap,P)),X.isSkinnedMesh){Te.setOptional(A,X,"bindMatrix"),Te.setOptional(A,X,"bindMatrixInverse");const _n=X.skeleton;_n&&(_n.boneTexture===null&&_n.computeBoneTexture(),Te.setValue(A,"boneTexture",_n.boneTexture,P))}X.isBatchedMesh&&(Te.setOptional(A,X,"batchingTexture"),Te.setValue(A,"batchingTexture",X._matricesTexture,P),Te.setOptional(A,X,"batchingIdTexture"),Te.setValue(A,"batchingIdTexture",X._indirectTexture,P),Te.setOptional(A,X,"batchingColorTexture"),X._colorsTexture!==null&&Te.setValue(A,"batchingColorTexture",X._colorsTexture,P));const Qn=Z.morphAttributes;if((Qn.position!==void 0||Qn.normal!==void 0||Qn.color!==void 0)&&Kt.update(X,Z,Un),(Nn||zt.receiveShadow!==X.receiveShadow)&&(zt.receiveShadow=X.receiveShadow,Te.setValue(A,"receiveShadow",X.receiveShadow)),K.isMeshGouraudMaterial&&K.envMap!==null&&(Tn.envMap.value=Lt,Tn.flipEnvMap.value=Lt.isCubeTexture&&Lt.isRenderTargetTexture===!1?-1:1),K.isMeshStandardMaterial&&K.envMap===null&&k.environment!==null&&(Tn.envMapIntensity.value=k.environmentIntensity),Tn.dfgLUT!==void 0&&(Tn.dfgLUT.value=aA()),Nn&&(Te.setValue(A,"toneMappingExposure",v.toneMappingExposure),zt.needsLights&&nv(Tn,Jo),Mt&&K.fog===!0&&Dt.refreshFogUniforms(Tn,Mt),Dt.refreshMaterialUniforms(Tn,K,qt,Bt,w.state.transmissionRenderTarget[y.id]),$l.upload(A,yp(zt),Tn,P)),K.isShaderMaterial&&K.uniformsNeedUpdate===!0&&($l.upload(A,yp(zt),Tn,P),K.uniformsNeedUpdate=!1),K.isSpriteMaterial&&Te.setValue(A,"center",X.center),Te.setValue(A,"modelViewMatrix",X.modelViewMatrix),Te.setValue(A,"normalMatrix",X.normalMatrix),Te.setValue(A,"modelMatrix",X.matrixWorld),K.isShaderMaterial||K.isRawShaderMaterial){const _n=K.uniformsGroups;for(let An=0,tu=_n.length;An<tu;An++){const Js=_n[An];ut.update(Js,Un),ut.bind(Js,Un)}}return Un}function nv(y,k){y.ambientLightColor.needsUpdate=k,y.lightProbe.needsUpdate=k,y.directionalLights.needsUpdate=k,y.directionalLightShadows.needsUpdate=k,y.pointLights.needsUpdate=k,y.pointLightShadows.needsUpdate=k,y.spotLights.needsUpdate=k,y.spotLightShadows.needsUpdate=k,y.rectAreaLights.needsUpdate=k,y.hemisphereLights.needsUpdate=k}function iv(y){return y.isMeshLambertMaterial||y.isMeshToonMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isShadowMaterial||y.isShaderMaterial&&y.lights===!0}this.getActiveCubeFace=function(){return U},this.getActiveMipmapLevel=function(){return j},this.getRenderTarget=function(){return q},this.setRenderTargetTextures=function(y,k,Z){const K=m.get(y);K.__autoAllocateDepthBuffer=y.resolveDepthBuffer===!1,K.__autoAllocateDepthBuffer===!1&&(K.__useRenderToTexture=!1),m.get(y.texture).__webglTexture=k,m.get(y.depthTexture).__webglTexture=K.__autoAllocateDepthBuffer?void 0:Z,K.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(y,k){const Z=m.get(y);Z.__webglFramebuffer=k,Z.__useDefaultFramebuffer=k===void 0};const sv=A.createFramebuffer();this.setRenderTarget=function(y,k=0,Z=0){q=y,U=k,j=Z;let K=null,X=!1,Mt=!1;if(y){const yt=m.get(y);if(yt.__useDefaultFramebuffer!==void 0){st.bindFramebuffer(A.FRAMEBUFFER,yt.__webglFramebuffer),$.copy(y.viewport),G.copy(y.scissor),tt=y.scissorTest,st.viewport($),st.scissor(G),st.setScissorTest(tt),V=-1;return}else if(yt.__webglFramebuffer===void 0)P.setupRenderTarget(y);else if(yt.__hasExternalTextures)P.rebindTextures(y,m.get(y.texture).__webglTexture,m.get(y.depthTexture).__webglTexture);else if(y.depthBuffer){const Wt=y.depthTexture;if(yt.__boundDepthTexture!==Wt){if(Wt!==null&&m.has(Wt)&&(y.width!==Wt.image.width||y.height!==Wt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");P.setupDepthRenderbuffer(y)}}const Lt=y.texture;(Lt.isData3DTexture||Lt.isDataArrayTexture||Lt.isCompressedArrayTexture)&&(Mt=!0);const Nt=m.get(y).__webglFramebuffer;y.isWebGLCubeRenderTarget?(Array.isArray(Nt[k])?K=Nt[k][Z]:K=Nt[k],X=!0):y.samples>0&&P.useMultisampledRTT(y)===!1?K=m.get(y).__webglMultisampledFramebuffer:Array.isArray(Nt)?K=Nt[Z]:K=Nt,$.copy(y.viewport),G.copy(y.scissor),tt=y.scissorTest}else $.copy(nt).multiplyScalar(qt).floor(),G.copy(ot).multiplyScalar(qt).floor(),tt=Et;if(Z!==0&&(K=sv),st.bindFramebuffer(A.FRAMEBUFFER,K)&&st.drawBuffers(y,K),st.viewport($),st.scissor(G),st.setScissorTest(tt),X){const yt=m.get(y.texture);A.framebufferTexture2D(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_CUBE_MAP_POSITIVE_X+k,yt.__webglTexture,Z)}else if(Mt){const yt=k;for(let Lt=0;Lt<y.textures.length;Lt++){const Nt=m.get(y.textures[Lt]);A.framebufferTextureLayer(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0+Lt,Nt.__webglTexture,Z,yt)}}else if(y!==null&&Z!==0){const yt=m.get(y.texture);A.framebufferTexture2D(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_2D,yt.__webglTexture,Z)}V=-1},this.readRenderTargetPixels=function(y,k,Z,K,X,Mt,Ct,yt=0){if(!(y&&y.isWebGLRenderTarget)){oe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Lt=m.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&Ct!==void 0&&(Lt=Lt[Ct]),Lt){st.bindFramebuffer(A.FRAMEBUFFER,Lt);try{const Nt=y.textures[yt],Wt=Nt.format,kt=Nt.type;if(!et.textureFormatReadable(Wt)){oe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!et.textureTypeReadable(kt)){oe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=y.width-K&&Z>=0&&Z<=y.height-X&&(y.textures.length>1&&A.readBuffer(A.COLOR_ATTACHMENT0+yt),A.readPixels(k,Z,K,X,ht.convert(Wt),ht.convert(kt),Mt))}finally{const Nt=q!==null?m.get(q).__webglFramebuffer:null;st.bindFramebuffer(A.FRAMEBUFFER,Nt)}}},this.readRenderTargetPixelsAsync=async function(y,k,Z,K,X,Mt,Ct,yt=0){if(!(y&&y.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Lt=m.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&Ct!==void 0&&(Lt=Lt[Ct]),Lt)if(k>=0&&k<=y.width-K&&Z>=0&&Z<=y.height-X){st.bindFramebuffer(A.FRAMEBUFFER,Lt);const Nt=y.textures[yt],Wt=Nt.format,kt=Nt.type;if(!et.textureFormatReadable(Wt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!et.textureTypeReadable(kt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ee=A.createBuffer();A.bindBuffer(A.PIXEL_PACK_BUFFER,ee),A.bufferData(A.PIXEL_PACK_BUFFER,Mt.byteLength,A.STREAM_READ),y.textures.length>1&&A.readBuffer(A.COLOR_ATTACHMENT0+yt),A.readPixels(k,Z,K,X,ht.convert(Wt),ht.convert(kt),0);const ve=q!==null?m.get(q).__webglFramebuffer:null;st.bindFramebuffer(A.FRAMEBUFFER,ve);const Ne=A.fenceSync(A.SYNC_GPU_COMMANDS_COMPLETE,0);return A.flush(),await cM(A,Ne,4),A.bindBuffer(A.PIXEL_PACK_BUFFER,ee),A.getBufferSubData(A.PIXEL_PACK_BUFFER,0,Mt),A.deleteBuffer(ee),A.deleteSync(Ne),Mt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(y,k=null,Z=0){const K=Math.pow(2,-Z),X=Math.floor(y.image.width*K),Mt=Math.floor(y.image.height*K),Ct=k!==null?k.x:0,yt=k!==null?k.y:0;P.setTexture2D(y,0),A.copyTexSubImage2D(A.TEXTURE_2D,Z,0,0,Ct,yt,X,Mt),st.unbindTexture()};const rv=A.createFramebuffer(),ov=A.createFramebuffer();this.copyTextureToTexture=function(y,k,Z=null,K=null,X=0,Mt=null){Mt===null&&(X!==0?(ka("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Mt=X,X=0):Mt=0);let Ct,yt,Lt,Nt,Wt,kt,ee,ve,Ne;const Fe=y.isCompressedTexture?y.mipmaps[Mt]:y.image;if(Z!==null)Ct=Z.max.x-Z.min.x,yt=Z.max.y-Z.min.y,Lt=Z.isBox3?Z.max.z-Z.min.z:1,Nt=Z.min.x,Wt=Z.min.y,kt=Z.isBox3?Z.min.z:0;else{const Qn=Math.pow(2,-X);Ct=Math.floor(Fe.width*Qn),yt=Math.floor(Fe.height*Qn),y.isDataArrayTexture?Lt=Fe.depth:y.isData3DTexture?Lt=Math.floor(Fe.depth*Qn):Lt=1,Nt=0,Wt=0,kt=0}K!==null?(ee=K.x,ve=K.y,Ne=K.z):(ee=0,ve=0,Ne=0);const ye=ht.convert(k.format),zt=ht.convert(k.type);let ge;k.isData3DTexture?(P.setTexture3D(k,0),ge=A.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(P.setTexture2DArray(k,0),ge=A.TEXTURE_2D_ARRAY):(P.setTexture2D(k,0),ge=A.TEXTURE_2D),A.pixelStorei(A.UNPACK_FLIP_Y_WEBGL,k.flipY),A.pixelStorei(A.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),A.pixelStorei(A.UNPACK_ALIGNMENT,k.unpackAlignment);const ce=A.getParameter(A.UNPACK_ROW_LENGTH),Un=A.getParameter(A.UNPACK_IMAGE_HEIGHT),Lr=A.getParameter(A.UNPACK_SKIP_PIXELS),Nn=A.getParameter(A.UNPACK_SKIP_ROWS),Jo=A.getParameter(A.UNPACK_SKIP_IMAGES);A.pixelStorei(A.UNPACK_ROW_LENGTH,Fe.width),A.pixelStorei(A.UNPACK_IMAGE_HEIGHT,Fe.height),A.pixelStorei(A.UNPACK_SKIP_PIXELS,Nt),A.pixelStorei(A.UNPACK_SKIP_ROWS,Wt),A.pixelStorei(A.UNPACK_SKIP_IMAGES,kt);const Te=y.isDataArrayTexture||y.isData3DTexture,Tn=k.isDataArrayTexture||k.isData3DTexture;if(y.isDepthTexture){const Qn=m.get(y),_n=m.get(k),An=m.get(Qn.__renderTarget),tu=m.get(_n.__renderTarget);st.bindFramebuffer(A.READ_FRAMEBUFFER,An.__webglFramebuffer),st.bindFramebuffer(A.DRAW_FRAMEBUFFER,tu.__webglFramebuffer);for(let Js=0;Js<Lt;Js++)Te&&(A.framebufferTextureLayer(A.READ_FRAMEBUFFER,A.COLOR_ATTACHMENT0,m.get(y).__webglTexture,X,kt+Js),A.framebufferTextureLayer(A.DRAW_FRAMEBUFFER,A.COLOR_ATTACHMENT0,m.get(k).__webglTexture,Mt,Ne+Js)),A.blitFramebuffer(Nt,Wt,Ct,yt,ee,ve,Ct,yt,A.DEPTH_BUFFER_BIT,A.NEAREST);st.bindFramebuffer(A.READ_FRAMEBUFFER,null),st.bindFramebuffer(A.DRAW_FRAMEBUFFER,null)}else if(X!==0||y.isRenderTargetTexture||m.has(y)){const Qn=m.get(y),_n=m.get(k);st.bindFramebuffer(A.READ_FRAMEBUFFER,rv),st.bindFramebuffer(A.DRAW_FRAMEBUFFER,ov);for(let An=0;An<Lt;An++)Te?A.framebufferTextureLayer(A.READ_FRAMEBUFFER,A.COLOR_ATTACHMENT0,Qn.__webglTexture,X,kt+An):A.framebufferTexture2D(A.READ_FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_2D,Qn.__webglTexture,X),Tn?A.framebufferTextureLayer(A.DRAW_FRAMEBUFFER,A.COLOR_ATTACHMENT0,_n.__webglTexture,Mt,Ne+An):A.framebufferTexture2D(A.DRAW_FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_2D,_n.__webglTexture,Mt),X!==0?A.blitFramebuffer(Nt,Wt,Ct,yt,ee,ve,Ct,yt,A.COLOR_BUFFER_BIT,A.NEAREST):Tn?A.copyTexSubImage3D(ge,Mt,ee,ve,Ne+An,Nt,Wt,Ct,yt):A.copyTexSubImage2D(ge,Mt,ee,ve,Nt,Wt,Ct,yt);st.bindFramebuffer(A.READ_FRAMEBUFFER,null),st.bindFramebuffer(A.DRAW_FRAMEBUFFER,null)}else Tn?y.isDataTexture||y.isData3DTexture?A.texSubImage3D(ge,Mt,ee,ve,Ne,Ct,yt,Lt,ye,zt,Fe.data):k.isCompressedArrayTexture?A.compressedTexSubImage3D(ge,Mt,ee,ve,Ne,Ct,yt,Lt,ye,Fe.data):A.texSubImage3D(ge,Mt,ee,ve,Ne,Ct,yt,Lt,ye,zt,Fe):y.isDataTexture?A.texSubImage2D(A.TEXTURE_2D,Mt,ee,ve,Ct,yt,ye,zt,Fe.data):y.isCompressedTexture?A.compressedTexSubImage2D(A.TEXTURE_2D,Mt,ee,ve,Fe.width,Fe.height,ye,Fe.data):A.texSubImage2D(A.TEXTURE_2D,Mt,ee,ve,Ct,yt,ye,zt,Fe);A.pixelStorei(A.UNPACK_ROW_LENGTH,ce),A.pixelStorei(A.UNPACK_IMAGE_HEIGHT,Un),A.pixelStorei(A.UNPACK_SKIP_PIXELS,Lr),A.pixelStorei(A.UNPACK_SKIP_ROWS,Nn),A.pixelStorei(A.UNPACK_SKIP_IMAGES,Jo),Mt===0&&k.generateMipmaps&&A.generateMipmap(ge),st.unbindTexture()},this.initRenderTarget=function(y){m.get(y).__webglFramebuffer===void 0&&P.setupRenderTarget(y)},this.initTexture=function(y){y.isCubeTexture?P.setTextureCube(y,0):y.isData3DTexture?P.setTexture3D(y,0):y.isDataArrayTexture||y.isCompressedArrayTexture?P.setTexture2DArray(y,0):P.setTexture2D(y,0),st.unbindTexture()},this.resetState=function(){U=0,j=0,q=null,st.reset(),Rt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Fi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const n=this.getContext();n.drawingBufferColorSpace=ae._getDrawingBufferColorSpace(t),n.unpackColorSpace=ae._getUnpackColorSpace()}}var To=typeof self<"u"?self:{};function Ga(e,t){t:{for(var n=["CLOSURE_FLAGS"],i=To,s=0;s<n.length;s++)if((i=i[n[s]])==null){n=null;break t}n=i}return(e=n&&n[e])!=null?e:t}function ar(){throw Error("Invalid UTF8")}function e0(e,t){return t=String.fromCharCode.apply(null,t),e==null?t:e+t}let Il,qu;const cA=typeof TextDecoder<"u";let uA;const hA=typeof TextEncoder<"u";function Z_(e){if(hA)e=(uA||=new TextEncoder).encode(e);else{let n=0;const i=new Uint8Array(3*e.length);for(let s=0;s<e.length;s++){var t=e.charCodeAt(s);if(t<128)i[n++]=t;else{if(t<2048)i[n++]=t>>6|192;else{if(t>=55296&&t<=57343){if(t<=56319&&s<e.length){const r=e.charCodeAt(++s);if(r>=56320&&r<=57343){t=1024*(t-55296)+r-56320+65536,i[n++]=t>>18|240,i[n++]=t>>12&63|128,i[n++]=t>>6&63|128,i[n++]=63&t|128;continue}s--}t=65533}i[n++]=t>>12|224,i[n++]=t>>6&63|128}i[n++]=63&t|128}}e=n===i.length?i:i.subarray(0,n)}return e}function J_(e){To.setTimeout((()=>{throw e}),0)}var ff,fA=Ga(610401301,!1),n0=Ga(748402147,!0),vd=Ga(824648567,!0),Md=Ga(824656860,Ga(1,!0));function i0(){var e=To.navigator;return e&&(e=e.userAgent)?e:""}const s0=To.navigator;function Cc(e){return Cc[" "](e),e}ff=s0&&s0.userAgentData||null,Cc[" "]=function(){};const Q_={};let ga=null;function dA(e){const t=e.length;let n=3*t/4;n%3?n=Math.floor(n):"=.".indexOf(e[t-1])!=-1&&(n="=.".indexOf(e[t-2])!=-1?n-2:n-1);const i=new Uint8Array(n);let s=0;return(function(r,o){function a(c){for(;l<r.length;){const u=r.charAt(l++),h=ga[u];if(h!=null)return h;if(!/^[\s\xa0]*$/.test(u))throw Error("Unknown base64 encoding at char: "+u)}return c}t1();let l=0;for(;;){const c=a(-1),u=a(0),h=a(64),f=a(64);if(f===64&&c===-1)break;o(c<<2|u>>4),h!=64&&(o(u<<4&240|h>>2),f!=64&&o(h<<6&192|f))}})(e,(function(r){i[s++]=r})),s!==n?i.subarray(0,s):i}function t1(){if(!ga){ga={};var e="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789".split(""),t=["+/=","+/","-_=","-_.","-_"];for(let n=0;n<5;n++){const i=e.concat(t[n].split(""));Q_[n]=i;for(let s=0;s<i.length;s++){const r=i[s];ga[r]===void 0&&(ga[r]=s)}}}}var pA=typeof Uint8Array<"u",e1=!(!(fA&&ff&&ff.brands.length>0)&&(i0().indexOf("Trident")!=-1||i0().indexOf("MSIE")!=-1))&&typeof btoa=="function";const r0=/[-_.]/g,mA={"-":"+",_:"/",".":"="};function gA(e){return mA[e]||""}function n1(e){if(!e1)return dA(e);e=r0.test(e)?e.replace(r0,gA):e,e=atob(e);const t=new Uint8Array(e.length);for(let n=0;n<e.length;n++)t[n]=e.charCodeAt(n);return t}function Sd(e){return pA&&e!=null&&e instanceof Uint8Array}var Ao={};function Er(){return _A||=new Vi(null,Ao)}function yd(e){i1(Ao);var t=e.g;return(t=t==null||Sd(t)?t:typeof t=="string"?n1(t):null)==null?t:e.g=t}var Vi=class{h(){return new Uint8Array(yd(this)||0)}constructor(e,t){if(i1(t),this.g=e,e!=null&&e.length===0)throw Error("ByteString should be constructed with non-empty values")}};let _A,xA;function i1(e){if(e!==Ao)throw Error("illegal external caller")}function s1(e,t){e.__closure__error__context__984382||(e.__closure__error__context__984382={}),e.__closure__error__context__984382.severity=t}function df(e){return s1(e=Error(e),"warning"),e}function wo(e,t){if(e!=null){var n=xA??={},i=n[e]||0;i>=t||(n[e]=i+1,s1(e=Error(),"incident"),J_(e))}}function zo(){return typeof BigInt=="function"}var Vo=typeof Symbol=="function"&&typeof Symbol()=="symbol";function Xi(e,t,n=!1){return typeof Symbol=="function"&&typeof Symbol()=="symbol"?n&&Symbol.for&&e?Symbol.for(e):e!=null?Symbol(e):Symbol():t}var vA=Xi("jas",void 0,!0),o0=Xi(void 0,"0di"),ua=Xi(void 0,"1oa"),Xn=Xi(void 0,Symbol()),MA=Xi(void 0,"0ub"),SA=Xi(void 0,"0ubs"),pf=Xi(void 0,"0ubsb"),yA=Xi(void 0,"0actk"),Ro=Xi("m_m","Pa",!0),a0=Xi();const r1={Ga:{value:0,configurable:!0,writable:!0,enumerable:!1}},o1=Object.defineProperties,It=Vo?vA:"Ga";var Rr;const l0=[];function Za(e,t){Vo||It in e||o1(e,r1),e[It]|=t}function Qe(e,t){Vo||It in e||o1(e,r1),e[It]=t}function Ja(e){return Za(e,34),e}function Ha(e){return Za(e,8192),e}Qe(l0,7),Rr=Object.freeze(l0);var Co={};function Yn(e,t){return t===void 0?e.h!==br&&!!(2&(0|e.v[It])):!!(2&t)&&e.h!==br}const br={};function Ed(e,t){if(e!=null){if(typeof e=="string")e=e?new Vi(e,Ao):Er();else if(e.constructor!==Vi)if(Sd(e))e=e.length?new Vi(new Uint8Array(e),Ao):Er();else{if(!t)throw Error();e=void 0}}return e}class c0{constructor(t,n,i){this.g=t,this.h=n,this.l=i}next(){const t=this.g.next();return t.done||(t.value=this.h.call(this.l,t.value)),t}[Symbol.iterator](){return this}}var EA=Object.freeze({});function a1(e,t,n){const i=128&t?0:-1,s=e.length;var r;(r=!!s)&&(r=(r=e[s-1])!=null&&typeof r=="object"&&r.constructor===Object);const o=s+(r?-1:0);for(t=128&t?1:0;t<o;t++)n(t-i,e[t]);if(r){e=e[s-1];for(const a in e)!isNaN(a)&&n(+a,e[a])}}var l1={};function Go(e){return 128&e?l1:void 0}function Pc(e){return e.Na=!0,e}var bA=Pc((e=>typeof e=="number")),u0=Pc((e=>typeof e=="string")),TA=Pc((e=>typeof e=="boolean")),Lc=typeof To.BigInt=="function"&&typeof To.BigInt(0)=="bigint";function qn(e){var t=e;if(u0(t)){if(!/^\s*(?:-?[1-9]\d*|0)?\s*$/.test(t))throw Error(String(t))}else if(bA(t)&&!Number.isSafeInteger(t))throw Error(String(t));return Lc?BigInt(e):e=TA(e)?e?"1":"0":u0(e)?e.trim()||"0":String(e)}var mf=Pc((e=>Lc?e>=wA&&e<=CA:e[0]==="-"?h0(e,AA):h0(e,RA)));const AA=Number.MIN_SAFE_INTEGER.toString(),wA=Lc?BigInt(Number.MIN_SAFE_INTEGER):void 0,RA=Number.MAX_SAFE_INTEGER.toString(),CA=Lc?BigInt(Number.MAX_SAFE_INTEGER):void 0;function h0(e,t){if(e.length>t.length)return!1;if(e.length<t.length||e===t)return!0;for(let n=0;n<e.length;n++){const i=e[n],s=t[n];if(i>s)return!1;if(i<s)return!0}}const PA=typeof Uint8Array.prototype.slice=="function";let LA,Le=0,We=0;function f0(e){const t=e>>>0;Le=t,We=(e-t)/4294967296>>>0}function Po(e){if(e<0){f0(-e);const[t,n]=wd(Le,We);Le=t>>>0,We=n>>>0}else f0(e)}function bd(e){const t=LA||=new DataView(new ArrayBuffer(8));t.setFloat32(0,+e,!0),We=0,Le=t.getUint32(0,!0)}function gf(e,t){const n=4294967296*t+(e>>>0);return Number.isSafeInteger(n)?n:Wa(e,t)}function DA(e,t){return qn(zo()?BigInt.asUintN(64,(BigInt(t>>>0)<<BigInt(32))+BigInt(e>>>0)):Wa(e,t))}function Td(e,t){const n=2147483648&t;return n&&(t=~t>>>0,(e=1+~e>>>0)==0&&(t=t+1>>>0)),typeof(e=gf(e,t))=="number"?n?-e:e:n?"-"+e:e}function c1(e,t){return zo()?qn(BigInt.asIntN(64,(BigInt.asUintN(32,BigInt(t))<<BigInt(32))+BigInt.asUintN(32,BigInt(e)))):qn(Ad(e,t))}function Wa(e,t){if(e>>>=0,(t>>>=0)<=2097151)var n=""+(4294967296*t+e);else zo()?n=""+(BigInt(t)<<BigInt(32)|BigInt(e)):(e=(16777215&e)+6777216*(n=16777215&(e>>>24|t<<8))+6710656*(t=t>>16&65535),n+=8147497*t,t*=2,e>=1e7&&(n+=e/1e7>>>0,e%=1e7),n>=1e7&&(t+=n/1e7>>>0,n%=1e7),n=t+d0(n)+d0(e));return n}function d0(e){return e=String(e),"0000000".slice(e.length)+e}function Ad(e,t){if(2147483648&t)if(zo())e=""+(BigInt(0|t)<<BigInt(32)|BigInt(e>>>0));else{const[n,i]=wd(e,t);e="-"+Wa(n,i)}else e=Wa(e,t);return e}function Dc(e){if(e.length<16)Po(Number(e));else if(zo())e=BigInt(e),Le=Number(e&BigInt(4294967295))>>>0,We=Number(e>>BigInt(32)&BigInt(4294967295));else{const t=+(e[0]==="-");We=Le=0;const n=e.length;for(let i=t,s=(n-t)%6+t;s<=n;i=s,s+=6){const r=Number(e.slice(i,s));We*=1e6,Le=1e6*Le+r,Le>=4294967296&&(We+=Math.trunc(Le/4294967296),We>>>=0,Le>>>=0)}if(t){const[i,s]=wd(Le,We);Le=i,We=s}}}function wd(e,t){return t=~t,e?e=1+~e:t+=1,[e,t]}function Mi(e){return Array.prototype.slice.call(e)}const Qa=typeof BigInt=="function"?BigInt.asIntN:void 0,IA=typeof BigInt=="function"?BigInt.asUintN:void 0,Tr=Number.isSafeInteger,Ic=Number.isFinite,Lo=Math.trunc,UA=qn(0);function _a(e){if(e!=null&&typeof e!="number")throw Error(`Value of float/double field must be a number, found ${typeof e}: ${e}`);return e}function Oi(e){return e==null||typeof e=="number"?e:e==="NaN"||e==="Infinity"||e==="-Infinity"?Number(e):void 0}function Xa(e){if(e!=null&&typeof e!="boolean"){var t=typeof e;throw Error(`Expected boolean but got ${t!="object"?t:e?Array.isArray(e)?"array":t:"null"}: ${e}`)}return e}function u1(e){return e==null||typeof e=="boolean"?e:typeof e=="number"?!!e:void 0}const NA=/^-?([1-9][0-9]*|0)(\.[0-9]+)?$/;function tl(e){switch(typeof e){case"bigint":return!0;case"number":return Ic(e);case"string":return NA.test(e);default:return!1}}function Ho(e){if(e==null)return e;if(typeof e=="string"&&e)e=+e;else if(typeof e!="number")return;return Ic(e)?0|e:void 0}function h1(e){if(e==null)return e;if(typeof e=="string"&&e)e=+e;else if(typeof e!="number")return;return Ic(e)?e>>>0:void 0}function f1(e){const t=e.length;return(e[0]==="-"?t<20||t===20&&e<="-9223372036854775808":t<19||t===19&&e<="9223372036854775807")?e:(Dc(e),Ad(Le,We))}function Rd(e){return e=Lo(e),Tr(e)||(Po(e),e=Td(Le,We)),e}function d1(e){var t=Lo(Number(e));return Tr(t)?String(t):((t=e.indexOf("."))!==-1&&(e=e.substring(0,t)),f1(e))}function p1(e){var t=Lo(Number(e));return Tr(t)?qn(t):((t=e.indexOf("."))!==-1&&(e=e.substring(0,t)),zo()?qn(Qa(64,BigInt(e))):qn(f1(e)))}function m1(e){return Tr(e)?e=qn(Rd(e)):(e=Lo(e),Tr(e)?e=String(e):(Po(e),e=Ad(Le,We)),e=qn(e)),e}function FA(e){return e==null?e:typeof e=="bigint"?(mf(e)?e=Number(e):(e=Qa(64,e),e=mf(e)?Number(e):String(e)),e):tl(e)?typeof e=="number"?Rd(e):d1(e):void 0}function cc(e){const t=typeof e;return e==null?e:t==="bigint"?qn(Qa(64,e)):tl(e)?t==="string"?p1(e):m1(e):void 0}function g1(e){if(typeof e!="string")throw Error();return e}function el(e){if(e!=null&&typeof e!="string")throw Error();return e}function ln(e){return e==null||typeof e=="string"?e:void 0}function Cd(e,t,n,i){return e!=null&&e[Ro]===Co?e:Array.isArray(e)?((i=(n=0|e[It])|32&i|2&i)!==n&&Qe(e,i),new t(e)):(n?2&i?((e=t[o0])||(Ja((e=new t).v),e=t[o0]=e),t=e):t=new t:t=void 0,t)}function OA(e,t,n){if(t)t:{if(!tl(t=e))throw df("int64");switch(typeof t){case"string":t=p1(t);break t;case"bigint":t=qn(Qa(64,t));break t;default:t=m1(t)}}else t=cc(e);return(e=t)==null?n?UA:void 0:e}const BA={};let kA=(function(){try{return Cc(new class extends Map{constructor(){super()}}),!1}catch{return!0}})();class Yu{constructor(){this.g=new Map}get(t){return this.g.get(t)}set(t,n){return this.g.set(t,n),this.size=this.g.size,this}delete(t){return t=this.g.delete(t),this.size=this.g.size,t}clear(){this.g.clear(),this.size=this.g.size}has(t){return this.g.has(t)}entries(){return this.g.entries()}keys(){return this.g.keys()}values(){return this.g.values()}forEach(t,n){return this.g.forEach(t,n)}[Symbol.iterator](){return this.entries()}}const zA=kA?(Object.setPrototypeOf(Yu.prototype,Map.prototype),Object.defineProperties(Yu.prototype,{size:{value:0,configurable:!0,enumerable:!0,writable:!0}}),Yu):class extends Map{constructor(){super()}};function p0(e){return e}function ju(e){if(2&e.J)throw Error("Cannot mutate an immutable Map")}var xs=class extends zA{constructor(e,t,n=p0,i=p0){super(),this.J=0|e[It],this.K=t,this.S=n,this.fa=this.K?VA:i;for(let s=0;s<e.length;s++){const r=e[s],o=n(r[0],!1,!0);let a=r[1];t?a===void 0&&(a=null):a=i(r[1],!1,!0,void 0,void 0,this.J),super.set(o,a)}}V(e){return Ha(Array.from(super.entries(),e))}clear(){ju(this),super.clear()}delete(e){return ju(this),super.delete(this.S(e,!0,!1))}entries(){if(this.K){var e=super.keys();e=new c0(e,GA,this)}else e=super.entries();return e}values(){if(this.K){var e=super.keys();e=new c0(e,xs.prototype.get,this)}else e=super.values();return e}forEach(e,t){this.K?super.forEach(((n,i,s)=>{e.call(t,s.get(i),i,s)})):super.forEach(e,t)}set(e,t){return ju(this),(e=this.S(e,!0,!1))==null?this:t==null?(super.delete(e),this):super.set(e,this.fa(t,!0,!0,this.K,!1,this.J))}Ma(e){const t=this.S(e[0],!1,!0);e=e[1],e=this.K?e===void 0?null:e:this.fa(e,!1,!0,void 0,!1,this.J),super.set(t,e)}has(e){return super.has(this.S(e,!1,!1))}get(e){e=this.S(e,!1,!1);const t=super.get(e);if(t!==void 0){var n=this.K;return n?((n=this.fa(t,!1,!0,n,this.ra,this.J))!==t&&super.set(e,n),n):t}}[Symbol.iterator](){return this.entries()}};function VA(e,t,n,i,s,r){return e=Cd(e,i,n,r),s&&(e=Ld(e)),e}function GA(e){return[e,this.get(e)]}let HA;function m0(){return HA||=new xs(Ja([]),void 0,void 0,void 0,BA)}function Uc(e){return Xn?e[Xn]:void 0}function uc(e,t){for(const n in e)!isNaN(n)&&t(e,+n,e[n])}xs.prototype.toJSON=void 0;var _f=class{};const WA={Ka:!0};function XA(e,t){t<100||wo(SA,1)}function Nc(e,t,n,i){const s=i!==void 0;i=!!i;var r,o=Xn;!s&&Vo&&o&&(r=e[o])&&uc(r,XA),o=[];var a=e.length;let l;r=4294967295;let c=!1;const u=!!(64&t),h=u?128&t?0:-1:void 0;1&t||(l=a&&e[a-1],l!=null&&typeof l=="object"&&l.constructor===Object?r=--a:l=void 0,!u||128&t||s||(c=!0,r=r-h+h)),t=void 0;for(var f=0;f<a;f++){let p=e[f];if(p!=null&&(p=n(p,i))!=null)if(u&&f>=r){const _=f-h;(t??={})[_]=p}else o[f]=p}if(l)for(let p in l){if((a=l[p])==null||(a=n(a,i))==null)continue;let _;f=+p,u&&!Number.isNaN(f)&&(_=f+h)<r?o[_]=a:(t??={})[p]=a}return t&&(c?o.push(t):o[r]=t),s&&Xn&&(e=Uc(e))&&e instanceof _f&&(o[Xn]=(function(p){const _=new _f;return uc(p,((M,g,d)=>{_[g]=Mi(d)})),_.da=p.da,_})(e)),o}function qA(e){return e[0]=qa(e[0]),e[1]=qa(e[1]),e}function qa(e){switch(typeof e){case"number":return Number.isFinite(e)?e:""+e;case"bigint":return mf(e)?Number(e):""+e;case"boolean":return e?1:0;case"object":if(Array.isArray(e)){var t=0|e[It];return e.length===0&&1&t?void 0:Nc(e,t,qa)}if(e!=null&&e[Ro]===Co)return _1(e);if(e instanceof Vi){if((t=e.g)==null)e="";else if(typeof t=="string")e=t;else{if(e1){for(var n="",i=0,s=t.length-10240;i<s;)n+=String.fromCharCode.apply(null,t.subarray(i,i+=10240));n+=String.fromCharCode.apply(null,i?t.subarray(i):t),t=btoa(n)}else{n===void 0&&(n=0),t1(),n=Q_[n],i=Array(Math.floor(t.length/3)),s=n[64]||"";let c=0,u=0;for(;c<t.length-2;c+=3){var r=t[c],o=t[c+1],a=t[c+2],l=n[r>>2];r=n[(3&r)<<4|o>>4],o=n[(15&o)<<2|a>>6],a=n[63&a],i[u++]=l+r+o+a}switch(l=0,a=s,t.length-c){case 2:a=n[(15&(l=t[c+1]))<<2]||s;case 1:t=t[c],i[u]=n[t>>2]+n[(3&t)<<4|l>>4]+a+s}t=i.join("")}e=e.g=t}return e}return e instanceof xs?e=e.size!==0?e.V(qA):void 0:void 0}return e}function _1(e){return Nc(e=e.v,0|e[It],qa)}let YA,jA;function _r(e,t){return x1(e,t[0],t[1])}function x1(e,t,n,i=0){if(e==null){var s=32;n?(e=[n],s|=128):e=[],t&&(s=-16760833&s|(1023&t)<<14)}else{if(!Array.isArray(e))throw Error("narr");if(s=0|e[It],n0&&1&s)throw Error("rfarr");if(2048&s&&!(2&s)&&(function(){if(n0)throw Error("carr");wo(yA,5)})(),256&s)throw Error("farr");if(64&s)return(s|i)!==s&&Qe(e,s|i),e;if(n&&(s|=128,n!==e[0]))throw Error("mid");t:{s|=64;var r=(n=e).length;if(r){var o=r-1;const l=n[o];if(l!=null&&typeof l=="object"&&l.constructor===Object){if((o-=t=128&s?0:-1)>=1024)throw Error("pvtlmt");for(var a in l)(r=+a)<o&&(n[r+t]=l[a],delete l[a]);s=-16760833&s|(1023&o)<<14;break t}}if(t){if((a=Math.max(t,r-(128&s?0:-1)))>1024)throw Error("spvt");s=-16760833&s|(1023&a)<<14}}}return Qe(e,64|s|i),e}function KA(e,t){if(typeof e!="object")return e;if(Array.isArray(e)){var n=0|e[It];return e.length===0&&1&n?void 0:g0(e,n,t)}if(e!=null&&e[Ro]===Co)return _0(e);if(e instanceof xs){if(2&(t=e.J))return e;if(!e.size)return;if(n=Ja(e.V()),e.K)for(e=0;e<n.length;e++){const i=n[e];let s=i[1];s=s==null||typeof s!="object"?void 0:s!=null&&s[Ro]===Co?_0(s):Array.isArray(s)?g0(s,0|s[It],!!(32&t)):void 0,i[1]=s}return n}return e instanceof Vi?e:void 0}function g0(e,t,n){return 2&t||(!n||4096&t||16&t?e=Wo(e,t,!1,n&&!(16&t)):(Za(e,34),4&t&&Object.freeze(e))),e}function Pd(e,t,n){return e=new e.constructor(t),n&&(e.h=br),e.m=br,e}function _0(e){const t=e.v,n=0|t[It];return Yn(e,n)?e:Dd(e,t,n)?Pd(e,t):Wo(t,n)}function Wo(e,t,n,i){return i??=!!(34&t),e=Nc(e,t,KA,i),i=32,n&&(i|=2),Qe(e,t=16769217&t|i),e}function Ld(e){const t=e.v,n=0|t[It];return Yn(e,n)?Dd(e,t,n)?Pd(e,t,!0):new e.constructor(Wo(t,n,!1)):e}function Xo(e){if(e.h!==br)return!1;var t=e.v;return Za(t=Wo(t,0|t[It]),2048),e.v=t,e.h=void 0,e.m=void 0,!0}function qo(e){if(!Xo(e)&&Yn(e,0|e.v[It]))throw Error()}function Cr(e,t){t===void 0&&(t=0|e[It]),32&t&&!(4096&t)&&Qe(e,4096|t)}function Dd(e,t,n){return!!(2&n)||!(!(32&n)||4096&n)&&(Qe(t,2|n),e.h=br,!0)}const $A=qn(0),Ps={};function Ce(e,t,n,i,s){if((t=vs(e.v,t,n,s))!==null||i&&e.m!==br)return t}function vs(e,t,n,i){if(t===-1)return null;const s=t+(n?0:-1),r=e.length-1;let o,a;if(!(r<1+(n?0:-1))){if(s>=r)if(o=e[r],o!=null&&typeof o=="object"&&o.constructor===Object)n=o[t],a=!0;else{if(s!==r)return;n=o}else n=e[s];if(i&&n!=null){if((i=i(n))==null)return i;if(!Object.is(i,n))return a?o[t]=i:e[s]=i,i}return n}}function Se(e,t,n,i){qo(e),je(e=e.v,0|e[It],t,n,i)}function je(e,t,n,i,s){const r=n+(s?0:-1);var o=e.length-1;if(o>=1+(s?0:-1)&&r>=o){const a=e[o];if(a!=null&&typeof a=="object"&&a.constructor===Object)return a[n]=i,t}return r<=o?(e[r]=i,t):(i!==void 0&&(n>=(o=(t??=0|e[It])>>14&1023||536870912)?i!=null&&(e[o+(s?0:-1)]={[n]:i}):e[r]=i),t)}function pr(){return EA===void 0?2:4}function mr(e,t,n,i,s){let r=e.v,o=0|r[It];i=Yn(e,o)?1:i,s=!!s||i===3,i===2&&Xo(e)&&(r=e.v,o=0|r[It]);let a=(e=Id(r,t))===Rr?7:0|e[It],l=Ud(a,o);var c=!(4&l);if(c){4&l&&(e=Mi(e),a=0,l=vr(l,o),o=je(r,o,t,e));let u=0,h=0;for(;u<e.length;u++){const f=n(e[u]);f!=null&&(e[h++]=f)}h<u&&(e.length=h),n=-513&(4|l),l=n&=-1025,l&=-4097}return l!==a&&(Qe(e,l),2&l&&Object.freeze(e)),v1(e,l,r,o,t,i,c,s)}function v1(e,t,n,i,s,r,o,a){let l=t;return r===1||r===4&&(2&t||!(16&t)&&32&i)?xr(t)||((t|=!e.length||o&&!(4096&t)||32&i&&!(4096&t||16&t)?2:256)!==l&&Qe(e,t),Object.freeze(e)):(r===2&&xr(t)&&(e=Mi(e),l=0,t=vr(t,i),i=je(n,i,s,e)),xr(t)||(a||(t|=16),t!==l&&Qe(e,t))),2&t||!(4096&t||16&t)||Cr(n,i),e}function Id(e,t,n){return e=vs(e,t,n),Array.isArray(e)?e:Rr}function Ud(e,t){return 2&t&&(e|=2),1|e}function xr(e){return!!(2&e)&&!!(4&e)||!!(256&e)}function M1(e){return Ed(e,!0)}function S1(e){e=Mi(e);for(let t=0;t<e.length;t++){const n=e[t]=Mi(e[t]);Array.isArray(n[1])&&(n[1]=Ja(n[1]))}return Ha(e)}function Os(e,t,n,i){qo(e),je(e=e.v,0|e[It],t,(i==="0"?Number(n)===0:n===i)?void 0:n)}function Yo(e,t,n){if(2&t)throw Error();const i=Go(t);let s=Id(e,n,i),r=s===Rr?7:0|s[It],o=Ud(r,t);return(2&o||xr(o)||16&o)&&(o===r||xr(o)||Qe(s,o),s=Mi(s),r=0,o=vr(o,t),je(e,t,n,s,i)),o&=-13,o!==r&&Qe(s,o),s}function Ku(e,t){var n=dx;return Fd(Nd(e=e.v),e,void 0,n)===t?t:-1}function Nd(e){if(Vo)return e[ua]??(e[ua]=new Map);if(ua in e)return e[ua];const t=new Map;return Object.defineProperty(e,ua,{value:t}),t}function y1(e,t,n,i,s){const r=Nd(e),o=Fd(r,e,t,n,s);return o!==i&&(o&&(t=je(e,t,o,void 0,s)),r.set(n,i)),t}function Fd(e,t,n,i,s){let r=e.get(i);if(r!=null)return r;r=0;for(let o=0;o<i.length;o++){const a=i[o];vs(t,a,s)!=null&&(r!==0&&(n=je(t,n,r,void 0,s)),r=a)}return e.set(i,r),r}function Od(e,t,n){let i=0|e[It];const s=Go(i),r=vs(e,n,s);let o;if(r!=null&&r[Ro]===Co){if(!Yn(r))return Xo(r),r.v;o=r.v}else Array.isArray(r)&&(o=r);if(o){const a=0|o[It];2&a&&(o=Wo(o,a))}return o=_r(o,t),o!==r&&je(e,i,n,o,s),o}function E1(e,t,n,i,s){let r=!1;if((i=vs(e,i,s,(o=>{const a=Cd(o,n,!1,t);return r=a!==o&&a!=null,a})))!=null)return r&&!Yn(i)&&Cr(e,t),i}function ue(e,t,n,i){let s=e.v,r=0|s[It];if((t=E1(s,r,t,n,i))==null)return t;if(r=0|s[It],!Yn(e,r)){const o=Ld(t);o!==t&&(Xo(e)&&(s=e.v,r=0|s[It]),r=je(s,r,n,t=o,i),Cr(s,r))}return t}function b1(e,t,n,i,s,r,o,a){var l=Yn(e,n);r=l?1:r,o=!!o||r===3,l=a&&!l,(r===2||l)&&Xo(e)&&(n=0|(t=e.v)[It]);var c=(e=Id(t,s))===Rr?7:0|e[It],u=Ud(c,n);if(a=!(4&u)){var h=e,f=n;const p=!!(2&u);p&&(f|=2);let _=!p,M=!0,g=0,d=0;for(;g<h.length;g++){const S=Cd(h[g],i,!1,f);if(S instanceof i){if(!p){const T=Yn(S);_&&=!T,M&&=T}h[d++]=S}}d<g&&(h.length=d),u|=4,u=M?-4097&u:4096|u,u=_?8|u:-9&u}if(u!==c&&(Qe(e,u),2&u&&Object.freeze(e)),l&&!(8&u||!e.length&&(r===1||r===4&&(2&u||!(16&u)&&32&n)))){for(xr(u)&&(e=Mi(e),u=vr(u,n),n=je(t,n,s,e)),i=e,l=u,c=0;c<i.length;c++)(h=i[c])!==(u=Ld(h))&&(i[c]=u);l|=8,Qe(e,u=l=i.length?4096|l:-4097&l)}return v1(e,u,t,n,s,r,a,o)}function Ms(e,t,n){const i=e.v;return b1(e,i,0|i[It],t,n,pr(),!1,!0)}function T1(e){return e==null&&(e=void 0),e}function Ht(e,t,n,i,s){return Se(e,n,i=T1(i),s),i&&!Yn(i)&&Cr(e.v),e}function wa(e,t,n,i){t:{var s=i=T1(i);qo(e);const r=e.v;let o=0|r[It];if(s==null){const a=Nd(r);if(Fd(a,r,o,n)!==t)break t;a.set(n,0)}else o=y1(r,o,n,t);je(r,o,t,s)}i&&!Yn(i)&&Cr(e.v)}function vr(e,t){return-273&(2&t?2|e:-3&e)}function Bd(e,t,n,i){var s=i;qo(e),e=b1(e,i=e.v,0|i[It],n,t,2,!0),s=s??new n,e.push(s),t=n=e===Rr?7:0|e[It],(s=Yn(s))?(n&=-9,e.length===1&&(n&=-4097)):n|=4096,n!==t&&Qe(e,n),s||Cr(i)}function ai(e,t,n){return Ho(Ce(e,t,void 0,n))}function A1(e){return(Md?Ce(e,2,void 0,void 0,cc):cc(Ce(e,2)))??$A}function Ve(e,t){return Ce(e,t,void 0,void 0,Oi)??0}function Ss(e,t,n){if(n!=null){if(typeof n!="number"||!Ic(n))throw df("int32");n|=0}Se(e,t,n)}function Ot(e,t,n){Se(e,t,_a(n))}function jn(e,t,n){Os(e,t,el(n),"")}function hc(e,t,n){{qo(e);const o=e.v;let a=0|o[It];if(n==null)je(o,a,t);else{var i=e=n===Rr?7:0|n[It],s=xr(e),r=s||Object.isFrozen(n);for(s||(e=0),r||(n=Mi(n),i=0,e=vr(e,a),r=!1),e|=5,e|=(4&e?512&e?512:1024&e?1024:0:void 0)??(Md?1024:0),s=0;s<n.length;s++){const l=n[s],c=g1(l);Object.is(l,c)||(r&&(n=Mi(n),i=0,e=vr(e,a),r=!1),n[s]=c)}e!==i&&(r&&(n=Mi(n),e=vr(e,a)),Qe(n,e)),je(o,a,t,n)}}}function Fc(e,t,n){qo(e),mr(e,t,ln,2,!0).push(g1(n))}var Qr=class{constructor(e,t,n){if(this.buffer=e,n&&!t)throw Error();this.g=t}};function kd(e,t){if(typeof e=="string")return new Qr(n1(e),t);if(Array.isArray(e))return new Qr(new Uint8Array(e),t);if(e.constructor===Uint8Array)return new Qr(e,!1);if(e.constructor===ArrayBuffer)return e=new Uint8Array(e),new Qr(e,!1);if(e.constructor===Vi)return t=yd(e)||new Uint8Array(0),new Qr(t,!0,e);if(e instanceof Uint8Array)return e=e.constructor===Uint8Array?e:new Uint8Array(e.buffer,e.byteOffset,e.byteLength),new Qr(e,!1);throw Error()}function Do(e,t){let n,i=0,s=0,r=0;const o=e.h;let a=e.g;do n=o[a++],i|=(127&n)<<r,r+=7;while(r<32&&128&n);if(r>32)for(s|=(127&n)>>4,r=3;r<32&&128&n;r+=7)n=o[a++],s|=(127&n)<<r;if(Mr(e,a),!(128&n))return t(i>>>0,s>>>0);throw Error()}function zd(e){let t=0,n=e.g;const i=n+10,s=e.h;for(;n<i;){const r=s[n++];if(t|=r,(128&r)==0)return Mr(e,n),!!(127&t)}throw Error()}function Ys(e){const t=e.h;let n=e.g,i=t[n++],s=127&i;if(128&i&&(i=t[n++],s|=(127&i)<<7,128&i&&(i=t[n++],s|=(127&i)<<14,128&i&&(i=t[n++],s|=(127&i)<<21,128&i&&(i=t[n++],s|=i<<28,128&i&&128&t[n++]&&128&t[n++]&&128&t[n++]&&128&t[n++]&&128&t[n++])))))throw Error();return Mr(e,n),s}function ys(e){return Ys(e)>>>0}function fc(e){var t=e.h;const n=e.g;var i=t[n],s=t[n+1];const r=t[n+2];return t=t[n+3],Mr(e,e.g+4),e=2*((s=(i<<0|s<<8|r<<16|t<<24)>>>0)>>31)+1,i=s>>>23&255,s&=8388607,i==255?s?NaN:e*(1/0):i==0?1401298464324817e-60*e*s:e*Math.pow(2,i-150)*(s+8388608)}function ZA(e){return Ys(e)}function Mr(e,t){if(e.g=t,t>e.l)throw Error()}function w1(e,t){if(t<0)throw Error();const n=e.g;if((t=n+t)>e.l)throw Error();return e.g=t,n}function R1(e,t){if(t==0)return Er();var n=w1(e,t);return e.Y&&e.j?n=e.h.subarray(n,n+t):(e=e.h,n=n===(t=n+t)?new Uint8Array(0):PA?e.slice(n,t):new Uint8Array(e.subarray(n,t))),n.length==0?Er():new Vi(n,Ao)}var x0=[];function C1(e,t,n,i){if(dc.length){const s=dc.pop();return s.o(i),s.g.init(e,t,n,i),s}return new JA(e,t,n,i)}function P1(e){e.g.clear(),e.l=-1,e.h=-1,dc.length<100&&dc.push(e)}function L1(e){var t=e.g;if(t.g==t.l)return!1;e.m=e.g.g;var n=ys(e.g);if(t=n>>>3,!((n&=7)>=0&&n<=5)||t<1)throw Error();return e.l=t,e.h=n,!0}function Zl(e){switch(e.h){case 0:e.h!=0?Zl(e):zd(e.g);break;case 1:Mr(e=e.g,e.g+8);break;case 2:if(e.h!=2)Zl(e);else{var t=ys(e.g);Mr(e=e.g,e.g+t)}break;case 5:Mr(e=e.g,e.g+4);break;case 3:for(t=e.l;;){if(!L1(e))throw Error();if(e.h==4){if(e.l!=t)throw Error();break}Zl(e)}break;default:throw Error()}}function nl(e,t,n){const i=e.g.l;var s=ys(e.g);let r=(s=e.g.g+s)-i;if(r<=0&&(e.g.l=s,n(t,e,void 0,void 0,void 0),r=s-e.g.g),r)throw Error();return e.g.g=s,e.g.l=i,t}function Vd(e){var t=ys(e.g),n=w1(e=e.g,t);if(e=e.h,cA){var i,s=e;(i=qu)||(i=qu=new TextDecoder("utf-8",{fatal:!0})),t=n+t,s=n===0&&t===s.length?s:s.subarray(n,t);try{var r=i.decode(s)}catch(a){if(Il===void 0){try{i.decode(new Uint8Array([128]))}catch{}try{i.decode(new Uint8Array([97])),Il=!0}catch{Il=!1}}throw!Il&&(qu=void 0),a}}else{t=(r=n)+t,n=[];let a,l=null;for(;r<t;){var o=e[r++];o<128?n.push(o):o<224?r>=t?ar():(a=e[r++],o<194||(192&a)!=128?(r--,ar()):n.push((31&o)<<6|63&a)):o<240?r>=t-1?ar():(a=e[r++],(192&a)!=128||o===224&&a<160||o===237&&a>=160||(192&(i=e[r++]))!=128?(r--,ar()):n.push((15&o)<<12|(63&a)<<6|63&i)):o<=244?r>=t-2?ar():(a=e[r++],(192&a)!=128||a-144+(o<<28)>>30!=0||(192&(i=e[r++]))!=128||(192&(s=e[r++]))!=128?(r--,ar()):(o=(7&o)<<18|(63&a)<<12|(63&i)<<6|63&s,o-=65536,n.push(55296+(o>>10&1023),56320+(1023&o)))):ar(),n.length>=8192&&(l=e0(l,n),n.length=0)}r=e0(l,n)}return r}function D1(e){const t=ys(e.g);return R1(e.g,t)}function Oc(e,t,n){var i=ys(e.g);for(i=e.g.g+i;e.g.g<i;)n.push(t(e.g))}var JA=class{constructor(e,t,n,i){if(x0.length){const s=x0.pop();s.init(e,t,n,i),e=s}else e=new class{constructor(s,r,o,a){this.h=null,this.j=!1,this.g=this.l=this.m=0,this.init(s,r,o,a)}init(s,r,o,{Y:a=!1,ea:l=!1}={}){this.Y=a,this.ea=l,s&&(s=kd(s,this.ea),this.h=s.buffer,this.j=s.g,this.m=r||0,this.l=o!==void 0?this.m+o:this.h.length,this.g=this.m)}clear(){this.h=null,this.j=!1,this.g=this.l=this.m=0,this.Y=!1}}(e,t,n,i);this.g=e,this.m=this.g.g,this.h=this.l=-1,this.o(i)}o({ha:e=!1}={}){this.ha=e}},dc=[];function v0(e){return e?/^\d+$/.test(e)?(Dc(e),new xf(Le,We)):null:QA||=new xf(0,0)}var xf=class{constructor(e,t){this.h=e>>>0,this.g=t>>>0}};let QA;function M0(e){return e?/^-?\d+$/.test(e)?(Dc(e),new vf(Le,We)):null:tw||=new vf(0,0)}var vf=class{constructor(e,t){this.h=e>>>0,this.g=t>>>0}};let tw;function _o(e,t,n){for(;n>0||t>127;)e.g.push(127&t|128),t=(t>>>7|n<<25)>>>0,n>>>=7;e.g.push(t)}function jo(e,t){for(;t>127;)e.g.push(127&t|128),t>>>=7;e.g.push(t)}function Bc(e,t){if(t>=0)jo(e,t);else{for(let n=0;n<9;n++)e.g.push(127&t|128),t>>=7;e.g.push(1)}}function Gd(e){var t=Le;e.g.push(t>>>0&255),e.g.push(t>>>8&255),e.g.push(t>>>16&255),e.g.push(t>>>24&255)}function Io(e,t){t.length!==0&&(e.l.push(t),e.h+=t.length)}function ui(e,t,n){jo(e.g,8*t+n)}function Hd(e,t){return ui(e,t,2),t=e.g.end(),Io(e,t),t.push(e.h),t}function Wd(e,t){var n=t.pop();for(n=e.h+e.g.length()-n;n>127;)t.push(127&n|128),n>>>=7,e.h++;t.push(n),e.h++}function kc(e,t,n){ui(e,t,2),jo(e.g,n.length),Io(e,e.g.end()),Io(e,n)}function pc(e,t,n,i){n!=null&&(t=Hd(e,t),i(n,e),Wd(e,t))}function qi(){const e=class{constructor(){throw Error()}};return Object.setPrototypeOf(e,e.prototype),e}var Xd=qi(),I1=qi(),qd=qi(),Yd=qi(),U1=qi(),N1=qi(),ew=qi(),zc=qi(),F1=qi(),O1=qi();function Yi(e,t,n){var i=e.v;Xn&&Xn in i&&(i=i[Xn])&&delete i[t.g],t.h?t.j(e,t.h,t.g,n,t.l):t.j(e,t.g,n,t.l)}var Ut=class{constructor(e,t){this.v=x1(e,t,void 0,2048)}toJSON(){return _1(this)}j(){var e=Ow,t=this.v,n=e.g,i=Xn;if(Vo&&i&&t[i]?.[n]!=null&&wo(MA,3),t=e.g,a0&&Xn&&a0===void 0&&(i=(n=this.v)[Xn])&&(i=i.da))try{i(n,t,WA)}catch(s){J_(s)}return e.h?e.m(this,e.h,e.g,e.l):e.m(this,e.g,e.defaultValue,e.l)}clone(){const e=this.v,t=0|e[It];return Dd(this,e,t)?Pd(this,e,!0):new this.constructor(Wo(e,t,!1))}};Ut.prototype[Ro]=Co,Ut.prototype.toString=function(){return this.v.toString()};var Ko=class{constructor(e,t,n){this.g=e,this.h=t,e=Xd,this.l=!!e&&n===e||!1}};function Vc(e,t){return new Ko(e,t,Xd)}function B1(e,t,n,i,s){pc(e,n,G1(t,i),s)}const nw=Vc((function(e,t,n,i,s){return e.h===2&&(nl(e,Od(t,i,n),s),!0)}),B1),iw=Vc((function(e,t,n,i,s){return e.h===2&&(nl(e,Od(t,i,n),s),!0)}),B1);var Gc=Symbol(),Hc=Symbol(),Mf=Symbol(),S0=Symbol(),y0=Symbol();let k1,z1;function Pr(e,t,n,i){var s=i[e];if(s)return s;(s={}).qa=i,s.T=(function(h){switch(typeof h){case"boolean":return YA||=[0,void 0,!0];case"number":return h>0?void 0:h===0?jA||=[0,void 0]:[-h,void 0];case"string":return[0,h];case"object":return h}})(i[0]);var r=i[1];let o=1;r&&r.constructor===Object&&(s.ba=r,typeof(r=i[++o])=="function"&&(s.ma=!0,k1??=r,z1??=i[o+1],r=i[o+=2]));const a={};for(;r&&Array.isArray(r)&&r.length&&typeof r[0]=="number"&&r[0]>0;){for(var l=0;l<r.length;l++)a[r[l]]=r;r=i[++o]}for(l=1;r!==void 0;){let h;typeof r=="number"&&(l+=r,r=i[++o]);var c=void 0;if(r instanceof Ko?h=r:(h=nw,o--),h?.l){r=i[++o],c=i;var u=o;typeof r=="function"&&(r=r(),c[u]=r),c=r}for(u=l+1,typeof(r=i[++o])=="number"&&r<0&&(u-=r,r=i[++o]);l<u;l++){const f=a[l];c?n(s,l,h,c,f):t(s,l,h,f)}}return i[e]=s}function V1(e){return Array.isArray(e)?e[0]instanceof Ko?e:[iw,e]:[e,void 0]}function G1(e,t){return e instanceof Ut?e.v:Array.isArray(e)?_r(e,t):void 0}function jd(e,t,n,i){const s=n.g;e[t]=i?(r,o,a)=>s(r,o,a,i):s}function Kd(e,t,n,i,s){const r=n.g;let o,a;e[t]=(l,c,u)=>r(l,c,u,a||=Pr(Hc,jd,Kd,i).T,o||=$d(i),s)}function $d(e){let t=e[Mf];if(t!=null)return t;const n=Pr(Hc,jd,Kd,e);return t=n.ma?(i,s)=>k1(i,s,n):(i,s)=>{for(;L1(s)&&s.h!=4;){var r=s.l,o=n[r];if(o==null){var a=n.ba;a&&(a=a[r])&&(a=rw(a))!=null&&(o=n[r]=a)}if(o==null||!o(s,i,r)){if(o=(a=s).m,Zl(a),a.ha)var l=void 0;else l=a.g.g-o,a.g.g=o,l=R1(a.g,l);o=void 0,a=i,l&&((o=a[Xn]??(a[Xn]=new _f))[r]??(o[r]=[])).push(l)}}return(i=Uc(i))&&(i.da=n.qa[y0]),!0},e[Mf]=t,e[y0]=sw.bind(e),t}function sw(e,t,n,i){var s=this[Hc];const r=this[Mf],o=_r(void 0,s.T),a=Uc(e);if(a){var l=!1,c=s.ba;if(c){if(s=(u,h,f)=>{if(f.length!==0)if(c[h])for(const p of f){u=C1(p);try{l=!0,r(o,u)}finally{P1(u)}}else i?.(e,h,f)},t==null)uc(a,s);else if(a!=null){const u=a[t];u&&s(a,t,u)}if(l){let u=0|e[It];if(2&u&&2048&u&&!n?.Ka)throw Error();const h=Go(u),f=(p,_)=>{if(vs(e,p,h)!=null){if(n?.Qa===1)return;throw Error()}_!=null&&(u=je(e,u,p,_,h)),delete a[p]};t==null?a1(o,0|o[It],((p,_)=>{f(p,_)})):f(t,vs(o,t,h))}}}}function rw(e){const t=(e=V1(e))[0].g;if(e=e[1]){const n=$d(e),i=Pr(Hc,jd,Kd,e).T;return(s,r,o)=>t(s,r,o,i,n)}return t}function Wc(e,t,n){e[t]=n.h}function Xc(e,t,n,i){let s,r;const o=n.h;e[t]=(a,l,c)=>o(a,l,c,r||=Pr(Gc,Wc,Xc,i).T,s||=H1(i))}function H1(e){let t=e[S0];if(!t){const n=Pr(Gc,Wc,Xc,e);t=(i,s)=>W1(i,s,n),e[S0]=t}return t}function W1(e,t,n){a1(e,0|e[It],((i,s)=>{if(s!=null){var r=(function(o,a){var l=o[a];if(l)return l;if((l=o.ba)&&(l=l[a])){var c=(l=V1(l))[0].h;if(l=l[1]){const u=H1(l),h=Pr(Gc,Wc,Xc,l).T;l=o.ma?z1(h,u):(f,p,_)=>c(f,p,_,h,u)}else l=c;return o[a]=l}})(n,i);r?r(t,s,i):i<500||wo(pf,3)}})),(e=Uc(e))&&uc(e,((i,s,r)=>{for(Io(t,t.g.end()),i=0;i<r.length;i++)Io(t,yd(r[i])||new Uint8Array(0))}))}const ow=qn(0);function $o(e,t){if(Array.isArray(t)){var n=0|t[It];if(4&n)return t;for(var i=0,s=0;i<t.length;i++){const r=e(t[i]);r!=null&&(t[s++]=r)}return s<i&&(t.length=s),(e=-1537&(5|n))!==n&&Qe(t,e),2&e&&Object.freeze(t),t}}function bn(e,t,n){return new Ko(e,t,n)}function Zo(e,t,n){return new Ko(e,t,n)}function rn(e,t,n){je(e,0|e[It],t,n,Go(0|e[It]))}var aw=Vc((function(e,t,n,i,s){if(e.h!==2)return!1;if(e=Mi(e=nl(e,_r([void 0,void 0],i),s)),s=Go(i=0|t[It]),2&i)throw Error();let r=vs(t,n,s);if(r instanceof xs)(2&r.J)!=0?(r=r.V(),r.push(e),je(t,i,n,r,s)):r.Ma(e);else if(Array.isArray(r)){var o=0|r[It];8192&o||Qe(r,o|=8192),2&o&&(r=S1(r),je(t,i,n,r,s)),r.push(e)}else je(t,i,n,Ha([e]),s);return!0}),(function(e,t,n,i,s){if(t instanceof xs)t.forEach(((r,o)=>{pc(e,n,_r([o,r],i),s)}));else if(Array.isArray(t)){for(let r=0;r<t.length;r++){const o=t[r];Array.isArray(o)&&pc(e,n,_r(o,i),s)}Ha(t)}}));function X1(e,t,n){(t=Oi(t))!=null&&(ui(e,n,5),e=e.g,bd(t),Gd(e))}function q1(e,t,n){if(t=(function(i){if(i==null)return i;const s=typeof i;if(s==="bigint")return String(Qa(64,i));if(tl(i)){if(s==="string")return d1(i);if(s==="number")return Rd(i)}})(t),t!=null&&(typeof t=="string"&&M0(t),t!=null))switch(ui(e,n,0),typeof t){case"number":e=e.g,Po(t),_o(e,Le,We);break;case"bigint":n=BigInt.asUintN(64,t),n=new vf(Number(n&BigInt(4294967295)),Number(n>>BigInt(32))),_o(e.g,n.h,n.g);break;default:n=M0(t),_o(e.g,n.h,n.g)}}function Y1(e,t,n){(t=Ho(t))!=null&&t!=null&&(ui(e,n,0),Bc(e.g,t))}function j1(e,t,n){(t=u1(t))!=null&&(ui(e,n,0),e.g.g.push(t?1:0))}function K1(e,t,n){(t=ln(t))!=null&&kc(e,n,Z_(t))}function $1(e,t,n,i,s){pc(e,n,G1(t,i),s)}function Z1(e,t,n){(t=t==null||typeof t=="string"||t instanceof Vi?t:void 0)!=null&&kc(e,n,kd(t,!0).buffer)}function J1(e,t,n){return(e.h===5||e.h===2)&&(t=Yo(t,0|t[It],n),e.h==2?Oc(e,fc,t):t.push(fc(e.g)),!0)}var Xe=bn((function(e,t,n){return e.h===5&&(rn(t,n,fc(e.g)),!0)}),X1,zc),lw=Zo(J1,(function(e,t,n){if((t=$o(Oi,t))!=null)for(let o=0;o<t.length;o++){var i=e,s=n,r=t[o];r!=null&&(ui(i,s,5),i=i.g,bd(r),Gd(i))}}),zc),Zd=Zo(J1,(function(e,t,n){if((t=$o(Oi,t))!=null&&t.length){ui(e,n,2),jo(e.g,4*t.length);for(let i=0;i<t.length;i++)n=e.g,bd(t[i]),Gd(n)}}),zc),cw=bn((function(e,t,n){return e.h===5&&(rn(t,n,(e=fc(e.g))===0?void 0:e),!0)}),X1,zc),js=bn((function(e,t,n){return vd?(e.h!==0?e=!1:(rn(t,n,Do(e.g,c1)),e=!0),e):e.h===0&&(rn(t,n,Do(e.g,Td)),!0)}),q1,N1),$u=bn((function(e,t,n){return vd?(e.h!==0?t=!1:(rn(t,n,(e=Do(e.g,c1))===ow?void 0:e),t=!0),t):e.h===0&&(rn(t,n,(e=Do(e.g,Td))===0?void 0:e),!0)}),q1,N1),uw=bn((function(e,t,n){return vd?(e.h!==0?e=!1:(rn(t,n,Do(e.g,DA)),e=!0),e):e.h===0&&(rn(t,n,Do(e.g,gf)),!0)}),(function(e,t,n){if(t=(function(i){if(i==null)return i;var s=typeof i;if(s==="bigint")return String(IA(64,i));if(tl(i)){if(s==="string")return s=Lo(Number(i)),Tr(s)&&s>=0?i=String(s):((s=i.indexOf("."))!==-1&&(i=i.substring(0,s)),(s=i[0]!=="-"&&((s=i.length)<20||s===20&&i<="18446744073709551615"))||(Dc(i),i=Wa(Le,We))),i;if(s==="number")return(i=Lo(i))>=0&&Tr(i)||(Po(i),i=gf(Le,We)),i}})(t),t!=null&&(typeof t=="string"&&v0(t),t!=null))switch(ui(e,n,0),typeof t){case"number":e=e.g,Po(t),_o(e,Le,We);break;case"bigint":n=BigInt.asUintN(64,t),n=new xf(Number(n&BigInt(4294967295)),Number(n>>BigInt(32))),_o(e.g,n.h,n.g);break;default:n=v0(t),_o(e.g,n.h,n.g)}}),ew),sn=bn((function(e,t,n){return e.h===0&&(rn(t,n,Ys(e.g)),!0)}),Y1,Yd),il=Zo((function(e,t,n){return(e.h===0||e.h===2)&&(t=Yo(t,0|t[It],n),e.h==2?Oc(e,Ys,t):t.push(Ys(e.g)),!0)}),(function(e,t,n){if((t=$o(Ho,t))!=null&&t.length){n=Hd(e,n);for(let i=0;i<t.length;i++)Bc(e.g,t[i]);Wd(e,n)}}),Yd),ao=bn((function(e,t,n){return e.h===0&&(rn(t,n,(e=Ys(e.g))===0?void 0:e),!0)}),Y1,Yd),Ge=bn((function(e,t,n){return e.h===0&&(rn(t,n,zd(e.g)),!0)}),j1,I1),Sr=bn((function(e,t,n){return e.h===0&&(rn(t,n,(e=zd(e.g))===!1?void 0:e),!0)}),j1,I1),hn=Zo((function(e,t,n){return e.h===2&&(e=Vd(e),Yo(t,0|t[It],n).push(e),!0)}),(function(e,t,n){if((t=$o(ln,t))!=null)for(let o=0;o<t.length;o++){var i=e,s=n,r=t[o];r!=null&&kc(i,s,Z_(r))}}),qd),ks=bn((function(e,t,n){return e.h===2&&(rn(t,n,(e=Vd(e))===""?void 0:e),!0)}),K1,qd),we=bn((function(e,t,n){return e.h===2&&(rn(t,n,Vd(e)),!0)}),K1,qd),nn=(function(e,t,n=Xd){return new Ko(e,t,n)})((function(e,t,n,i,s){return e.h===2&&(i=_r(void 0,i),Yo(t,0|t[It],n).push(i),nl(e,i,s),!0)}),(function(e,t,n,i,s){if(Array.isArray(t)){for(let r=0;r<t.length;r++)$1(e,t[r],n,i,s);1&(e=0|t[It])||Qe(t,1|e)}})),ze=Vc((function(e,t,n,i,s,r){if(e.h!==2)return!1;let o=0|t[It];return y1(t,o,r,n,Go(o)),nl(e,t=Od(t,i,n),s),!0}),$1),Q1=bn((function(e,t,n){return e.h===2&&(rn(t,n,D1(e)),!0)}),Z1,F1),hw=Zo((function(e,t,n){return(e.h===0||e.h===2)&&(t=Yo(t,0|t[It],n),e.h==2?Oc(e,ys,t):t.push(ys(e.g)),!0)}),(function(e,t,n){if((t=$o(h1,t))!=null)for(let o=0;o<t.length;o++){var i=e,s=n,r=t[o];r!=null&&(ui(i,s,0),jo(i.g,r))}}),U1),fw=bn((function(e,t,n){return e.h===0&&(rn(t,n,(e=ys(e.g))===0?void 0:e),!0)}),(function(e,t,n){(t=h1(t))!=null&&t!=null&&(ui(e,n,0),jo(e.g,t))}),U1),Kn=bn((function(e,t,n){return e.h===0&&(rn(t,n,Ys(e.g)),!0)}),(function(e,t,n){(t=Ho(t))!=null&&(t=parseInt(t,10),ui(e,n,0),Bc(e.g,t))}),O1);class dw{constructor(t,n){var i=Zn;this.g=t,this.h=n,this.m=ue,this.j=Ht,this.defaultValue=void 0,this.l=i.Oa!=null?l1:void 0}register(){Cc(this)}}function ji(e,t){return new dw(e,t)}function $s(e,t){return(n,i)=>{{const r={ea:!0};i&&Object.assign(r,i),n=C1(n,void 0,void 0,r);try{const o=new e,a=o.v;$d(t)(a,n);var s=o}finally{P1(n)}}return s}}function qc(e){return function(){const t=new class{constructor(){this.l=[],this.h=0,this.g=new class{constructor(){this.g=[]}length(){return this.g.length}end(){const o=this.g;return this.g=[],o}}}};W1(this.v,t,Pr(Gc,Wc,Xc,e)),Io(t,t.g.end());const n=new Uint8Array(t.h),i=t.l,s=i.length;let r=0;for(let o=0;o<s;o++){const a=i[o];n.set(a,r),r+=a.length}return t.l=[n],n}}var E0=class extends Ut{constructor(e){super(e)}},b0=[0,ks,bn((function(e,t,n){return e.h===2&&(rn(t,n,(e=D1(e))===Er()?void 0:e),!0)}),(function(e,t,n){if(t!=null){if(t instanceof Ut){const i=t.Ra;return void(i?(t=i(t),t!=null&&kc(e,n,kd(t,!0).buffer)):wo(pf,3))}if(Array.isArray(t))return void wo(pf,3)}Z1(e,t,n)}),F1)];let Zu,T0=globalThis.trustedTypes;function A0(e){var t;return Zu===void 0&&(Zu=(function(){let n=null;if(!T0)return n;try{const i=s=>s;n=T0.createPolicy("goog#html",{createHTML:i,createScript:i,createScriptURL:i})}catch{}return n})()),e=(t=Zu)?t.createScriptURL(e):e,new class{constructor(n){this.g=n}toString(){return this.g+""}}(e)}function pw(e,...t){if(t.length===0)return A0(e[0]);let n=e[0];for(let i=0;i<t.length;i++)n+=encodeURIComponent(t[i])+e[i+1];return A0(n)}var tx=[0,sn,Kn,Ge,-1,il,Kn,-1,Ge],mw=class extends Ut{constructor(e){super(e)}},ex=[0,Ge,we,Ge,Kn,-1,Zo((function(e,t,n){return(e.h===0||e.h===2)&&(t=Yo(t,0|t[It],n),e.h==2?Oc(e,ZA,t):t.push(Ys(e.g)),!0)}),(function(e,t,n){if((t=$o(Ho,t))!=null&&t.length){n=Hd(e,n);for(let i=0;i<t.length;i++)Bc(e.g,t[i]);Wd(e,n)}}),O1),we,-1,[0,Ge,-1],Kn,Ge,-1],nx=[0,3,Ge,-1,2,[0,sn],[0,Kn,Ge],[0,we,-1],[0]],ix=[0,we,-2],w0=class extends Ut{constructor(e){super(e)}},sx=[0],rx=[0,sn,Ge,1,Ge,-4],Zn=class extends Ut{constructor(e){super(e,2)}},Ke={};Ke[336783863]=[0,we,Ge,-1,sn,[0,[1,2,3,4,5,6,7,8,9],ze,sx,ze,ex,ze,ix,ze,rx,ze,tx,ze,[0,we,-2],ze,[0,we,Kn],ze,nx,ze,[0,Kn,-1,Ge]],[0,we],Ge,[0,[1,3],[2,4],ze,[0,il],-1,ze,[0,hn],-1,nn,[0,we,-1]],we];var R0=[0,$u,-1,Sr,-3,$u,il,ks,ao,$u,-1,Sr,ao,Sr,-2,ks];function Pe(e,t){Fc(e,3,t)}function se(e,t){Fc(e,4,t)}var In=class extends Ut{constructor(e){super(e,500)}o(e){return Ht(this,0,7,e)}},Ra=[-1,{}],C0=[0,we,1,Ra],P0=[0,we,hn,Ra];function hi(e,t){Bd(e,1,In,t)}function Ie(e,t){Fc(e,10,t)}function he(e,t){Fc(e,15,t)}var Jn=class extends Ut{constructor(e){super(e,500)}o(e){return Ht(this,0,1001,e)}},ox=[-500,nn,[-500,ks,-1,hn,-3,[-2,Ke,Ge],nn,b0,ao,-1,C0,P0,nn,[0,ks,Sr],ks,R0,ao,hn,987,hn],4,nn,[-500,we,-1,[-1,{}],998,we],nn,[-500,we,hn,-1,[-2,{},Ge],997,hn,-1],ao,nn,[-500,we,hn,Ra,998,hn],hn,ao,C0,P0,nn,[0,ks,-1,Ra],hn,-2,R0,ks,-1,Sr,[0,Sr,fw],978,Ra,nn,b0];Jn.prototype.g=qc(ox);var gw=$s(Jn,ox),_w=class extends Ut{constructor(e){super(e)}},ax=class extends Ut{constructor(e){super(e)}g(){return Ms(this,_w,1)}},lx=[0,nn,[0,sn,Xe,we,-1]],Yc=$s(ax,lx),xw=class extends Ut{constructor(e){super(e)}},vw=class extends Ut{constructor(e){super(e)}},Ju=class extends Ut{constructor(e){super(e)}l(){return ue(this,xw,2)}g(){return Ms(this,vw,5)}},cx=$s(class extends Ut{constructor(e){super(e)}},[0,hn,il,Zd,[0,Kn,[0,sn,-3],[0,Xe,-3],[0,sn,-1,[0,nn,[0,sn,-2]]],nn,[0,Xe,-1,we,Xe]],we,-1,js,nn,[0,sn,Xe],hn,js]),ux=class extends Ut{constructor(e){super(e)}},xo=$s(class extends Ut{constructor(e){super(e)}},[0,nn,[0,Xe,-4]]),hx=class extends Ut{constructor(e){super(e)}},sl=$s(class extends Ut{constructor(e){super(e)}},[0,nn,[0,Xe,-4]]),Mw=class extends Ut{constructor(e){super(e)}},Sw=[0,sn,-1,Zd,Kn],fx=class extends Ut{constructor(e){super(e)}};fx.prototype.g=qc([0,Xe,-4,js]);var yw=class extends Ut{constructor(e){super(e)}},Ew=$s(class extends Ut{constructor(e){super(e)}},[0,nn,[0,1,sn,we,lx],js]),L0=class extends Ut{constructor(e){super(e)}},bw=class extends Ut{constructor(e){super(e)}na(){const e=Ce(this,1,void 0,void 0,M1);return e??Er()}},Tw=class extends Ut{constructor(e){super(e)}},dx=[1,2],Aw=$s(class extends Ut{constructor(e){super(e)}},[0,nn,[0,dx,ze,[0,Zd],ze,[0,Q1],sn,we],js]),Jd=class extends Ut{constructor(e){super(e)}},px=[0,we,sn,Xe,hn,-1],D0=class extends Ut{constructor(e){super(e)}},ww=[0,Ge,-1],I0=class extends Ut{constructor(e){super(e)}},Jl=[1,2,3,4,5,6],mc=class extends Ut{constructor(e){super(e)}g(){return Ce(this,1,void 0,void 0,M1)!=null}l(){return ln(Ce(this,2))!=null}},ke=class extends Ut{constructor(e){super(e)}g(){return u1(Ce(this,2))??!1}},mx=[0,Q1,we,[0,sn,js,-1],[0,uw,js]],qe=[0,mx,Ge,[0,Jl,ze,rx,ze,ex,ze,tx,ze,sx,ze,ix,ze,nx],Kn],jc=class extends Ut{constructor(e){super(e)}},Qd=[0,qe,Xe,-1,sn],Rw=ji(502141897,jc);Ke[502141897]=Qd;var Cw=$s(class extends Ut{constructor(e){super(e)}},[0,[0,Kn,-1,lw,hw],Sw]),gx=class extends Ut{constructor(e){super(e)}},_x=class extends Ut{constructor(e){super(e)}},Sf=[0,qe,Xe,[0,qe],Ge],Pw=ji(508968150,_x);Ke[508968150]=[0,qe,Qd,Sf,Xe,[0,[0,mx]]],Ke[508968149]=Sf;var to=class extends Ut{constructor(e){super(e)}l(){return ue(this,Jd,2)}g(){Se(this,2)}},xx=[0,qe,px];Ke[478825465]=xx;var Lw=class extends Ut{constructor(e){super(e)}},vx=class extends Ut{constructor(e){super(e)}},tp=class extends Ut{constructor(e){super(e)}},ep=class extends Ut{constructor(e){super(e)}},Mx=class extends Ut{constructor(e){super(e)}},U0=[0,qe,[0,qe],xx,-1],Sx=[0,qe,Xe,sn],np=[0,qe,Xe],yx=[0,qe,Sx,np,Xe],Dw=ji(479097054,Mx);Ke[479097054]=[0,qe,yx,U0],Ke[463370452]=U0,Ke[464864288]=Sx;var Iw=ji(462713202,ep);Ke[462713202]=yx,Ke[474472470]=np;var Uw=class extends Ut{constructor(e){super(e)}},Ex=class extends Ut{constructor(e){super(e)}},bx=class extends Ut{constructor(e){super(e)}},Tx=class extends Ut{constructor(e){super(e)}},ip=[0,qe,Xe,-1,sn],yf=[0,qe,Xe,Ge];Tx.prototype.g=qc([0,qe,np,[0,qe],Qd,Sf,ip,yf]);var Ax=class extends Ut{constructor(e){super(e)}},Nw=ji(456383383,Ax);Ke[456383383]=[0,qe,px];var wx=class extends Ut{constructor(e){super(e)}},Fw=ji(476348187,wx);Ke[476348187]=[0,qe,ww];var Rx=class extends Ut{constructor(e){super(e)}},N0=class extends Ut{constructor(e){super(e)}},Cx=[0,Kn,-1],Ow=ji(458105876,class extends Ut{constructor(e){super(e)}g(){let e;var t=this.v;const n=0|t[It];return e=Yn(this,n),t=(function(i,s,r,o){var a=N0;!o&&Xo(i)&&(r=0|(s=i.v)[It]);var l=vs(s,2);if(i=!1,l==null){if(o)return m0();l=[]}else if(l.constructor===xs){if(!(2&l.J)||o)return l;l=l.V()}else Array.isArray(l)?i=!!(2&(0|l[It])):l=[];if(o){if(!l.length)return m0();i||(i=!0,Ja(l))}else i&&(i=!1,Ha(l),l=S1(l));return!i&&32&r&&Za(l,32),r=je(s,r,2,o=new xs(l,a,OA,void 0)),i||Cr(s,r),o})(this,t,n,e),!e&&N0&&(t.ra=!0),t}});Ke[458105876]=[0,Cx,aw,[!0,js,[0,we,-1,hn]],[0,il,Ge,Kn]];var sp=class extends Ut{constructor(e){super(e)}},Px=ji(458105758,sp);Ke[458105758]=[0,qe,we,Cx];var Qu=class extends Ut{constructor(e){super(e)}},F0=[0,cw,-1,Sr],Bw=class extends Ut{constructor(e){super(e)}},Lx=class extends Ut{constructor(e){super(e)}},Ef=[1,2];Lx.prototype.g=qc([0,Ef,ze,F0,ze,[0,nn,F0]]);var Dx=class extends Ut{constructor(e){super(e)}},kw=ji(443442058,Dx);Ke[443442058]=[0,qe,we,sn,Xe,hn,-1,Ge,Xe],Ke[514774813]=ip;var Ix=class extends Ut{constructor(e){super(e)}},zw=ji(516587230,Ix);function bf(e,t){return t=t?t.clone():new Jd,e.displayNamesLocale!==void 0?Se(t,1,el(e.displayNamesLocale)):e.displayNamesLocale===void 0&&Se(t,1),e.maxResults!==void 0?Ss(t,2,e.maxResults):"maxResults"in e&&Se(t,2),e.scoreThreshold!==void 0?Ot(t,3,e.scoreThreshold):"scoreThreshold"in e&&Se(t,3),e.categoryAllowlist!==void 0?hc(t,4,e.categoryAllowlist):"categoryAllowlist"in e&&Se(t,4),e.categoryDenylist!==void 0?hc(t,5,e.categoryDenylist):"categoryDenylist"in e&&Se(t,5),t}function Ux(e){const t=Number(e);return Number.isSafeInteger(t)?t:String(e)}function rp(e,t=-1,n=""){return{categories:e.map((i=>({index:ai(i,1)??0??-1,score:Ve(i,2)??0,categoryName:ln(Ce(i,3))??""??"",displayName:ln(Ce(i,4))??""??""}))),headIndex:t,headName:n}}function Vw(e){const t={classifications:Ms(e,yw,1).map((n=>rp(ue(n,ax,4)?.g()??[],ai(n,2)??0,ln(Ce(n,3))??"")))};return(function(n){return FA(Md?Ce(n,2,void 0,void 0,cc):Ce(n,2))})(e)!=null&&(t.timestampMs=Ux(A1(e))),t}function Nx(e){var t=mr(e,3,Oi,pr()),n=mr(e,2,Ho,pr()),i=mr(e,1,ln,pr()),s=mr(e,9,ln,pr());const r={categories:[],keypoints:[]};for(let o=0;o<t.length;o++)r.categories.push({score:t[o],index:n[o]??-1,categoryName:i[o]??"",displayName:s[o]??""});if((t=ue(e,Ju,4)?.l())&&(r.boundingBox={originX:ai(t,1,Ps)??0,originY:ai(t,2,Ps)??0,width:ai(t,3,Ps)??0,height:ai(t,4,Ps)??0,angle:0}),ue(e,Ju,4)?.g().length)for(const o of ue(e,Ju,4).g())r.keypoints.push({x:Ce(o,1,void 0,Ps,Oi)??0,y:Ce(o,2,void 0,Ps,Oi)??0,score:Ce(o,4,void 0,Ps,Oi)??0,label:ln(Ce(o,3,void 0,Ps))??""});return r}function Kc(e){const t=[];for(const n of Ms(e,hx,1))t.push({x:Ve(n,1)??0,y:Ve(n,2)??0,z:Ve(n,3)??0,visibility:Ve(n,4)??0});return t}function Ca(e){const t=[];for(const n of Ms(e,ux,1))t.push({x:Ve(n,1)??0,y:Ve(n,2)??0,z:Ve(n,3)??0,visibility:Ve(n,4)??0});return t}function O0(e){return Array.from(e,(t=>t>127?t-256:t))}function B0(e,t){if(e.length!==t.length)throw Error(`Cannot compute cosine similarity between embeddings of different sizes (${e.length} vs. ${t.length}).`);let n=0,i=0,s=0;for(let r=0;r<e.length;r++)n+=e[r]*t[r],i+=e[r]*e[r],s+=t[r]*t[r];if(i<=0||s<=0)throw Error("Cannot compute cosine similarity on embedding with 0 norm.");return n/Math.sqrt(i*s)}let Ul;Ke[516587230]=[0,qe,ip,yf,Xe],Ke[518928384]=yf;const Gw=new Uint8Array([0,97,115,109,1,0,0,0,1,5,1,96,0,1,123,3,2,1,0,10,10,1,8,0,65,0,253,15,253,98,11]);async function Fx(){if(Ul===void 0)try{await WebAssembly.instantiate(Gw),Ul=!0}catch{Ul=!1}return Ul}async function ha(e,t=pw``){const n=await Fx()?"wasm_internal":"wasm_nosimd_internal";return{wasmLoaderPath:`${t}/${e}_${n}.js`,wasmBinaryPath:`${t}/${e}_${n}.wasm`}}var cr=class{};function Ox(){var e=navigator;return typeof OffscreenCanvas<"u"&&(!(function(t=navigator){return(t=t.userAgent).includes("Safari")&&!t.includes("Chrome")})(e)||!!((e=e.userAgent.match(/Version\/([\d]+).*Safari/))&&e.length>=1&&Number(e[1])>=17))}async function k0(e){if(typeof importScripts!="function"){const t=document.createElement("script");return t.src=e.toString(),t.crossOrigin="anonymous",new Promise(((n,i)=>{t.addEventListener("load",(()=>{n()}),!1),t.addEventListener("error",(s=>{i(s)}),!1),document.body.appendChild(t)}))}try{importScripts(e.toString())}catch(t){if(!(t instanceof TypeError))throw t;await self.import(e.toString())}}function Bx(e){return e.videoWidth!==void 0?[e.videoWidth,e.videoHeight]:e.naturalWidth!==void 0?[e.naturalWidth,e.naturalHeight]:e.displayWidth!==void 0?[e.displayWidth,e.displayHeight]:[e.width,e.height]}function Ft(e,t,n){e.m||console.error("No wasm multistream support detected: ensure dependency inclusion of :gl_graph_runner_internal_multi_input target"),n(t=e.i.stringToNewUTF8(t)),e.i._free(t)}function z0(e,t,n){if(!e.i.canvas)throw Error("No OpenGL canvas configured.");if(n?e.i._bindTextureToStream(n):e.i._bindTextureToCanvas(),!(n=e.i.canvas.getContext("webgl2")||e.i.canvas.getContext("webgl")))throw Error("Failed to obtain WebGL context from the provided canvas. `getContext()` should only be invoked with `webgl` or `webgl2`.");e.i.gpuOriginForWebTexturesIsBottomLeft&&n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!0),n.texImage2D(n.TEXTURE_2D,0,n.RGBA,n.RGBA,n.UNSIGNED_BYTE,t),e.i.gpuOriginForWebTexturesIsBottomLeft&&n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1);const[i,s]=Bx(t);return!e.l||i===e.i.canvas.width&&s===e.i.canvas.height||(e.i.canvas.width=i,e.i.canvas.height=s),[i,s]}function V0(e,t,n){e.m||console.error("No wasm multistream support detected: ensure dependency inclusion of :gl_graph_runner_internal_multi_input target");const i=new Uint32Array(t.length);for(let s=0;s<t.length;s++)i[s]=e.i.stringToNewUTF8(t[s]);t=e.i._malloc(4*i.length),e.i.HEAPU32.set(i,t>>2),n(t);for(const s of i)e.i._free(s);e.i._free(t)}function Ri(e,t,n){e.i.simpleListeners=e.i.simpleListeners||{},e.i.simpleListeners[t]=n}function Ls(e,t,n){let i=[];e.i.simpleListeners=e.i.simpleListeners||{},e.i.simpleListeners[t]=(s,r,o)=>{r?(n(i,o),i=[]):i.push(s)}}cr.forVisionTasks=function(e){return ha("vision",e)},cr.forTextTasks=function(e){return ha("text",e)},cr.forGenAiExperimentalTasks=function(e){return ha("genai_experimental",e)},cr.forGenAiTasks=function(e){return ha("genai",e)},cr.forAudioTasks=function(e){return ha("audio",e)},cr.isSimdSupported=function(){return Fx()};async function Hw(e,t,n,i){return e=await(async(s,r,o,a,l)=>{if(r&&await k0(r),!self.ModuleFactory||o&&(await k0(o),!self.ModuleFactory))throw Error("ModuleFactory not set.");return self.Module&&l&&((r=self.Module).locateFile=l.locateFile,l.mainScriptUrlOrBlob&&(r.mainScriptUrlOrBlob=l.mainScriptUrlOrBlob)),l=await self.ModuleFactory(self.Module||l),self.ModuleFactory=self.Module=void 0,new s(l,a)})(e,n.wasmLoaderPath,n.assetLoaderPath,t,{locateFile:s=>s.endsWith(".wasm")?n.wasmBinaryPath.toString():n.assetBinaryPath&&s.endsWith(".data")?n.assetBinaryPath.toString():s}),await e.o(i),e}function th(e,t){const n=ue(e.baseOptions,mc,1)||new mc;typeof t=="string"?(Se(n,2,el(t)),Se(n,1)):t instanceof Uint8Array&&(Se(n,1,Ed(t,!1)),Se(n,2)),Ht(e.baseOptions,0,1,n)}function G0(e){try{const t=e.H.length;if(t===1)throw Error(e.H[0].message);if(t>1)throw Error("Encountered multiple errors: "+e.H.map((n=>n.message)).join(", "))}finally{e.H=[]}}function Pt(e,t){e.C=Math.max(e.C,t)}function $c(e,t){e.B=new In,jn(e.B,2,"PassThroughCalculator"),Pe(e.B,"free_memory"),se(e.B,"free_memory_unused_out"),Ie(t,"free_memory"),hi(t,e.B)}function Uo(e,t){Pe(e.B,t),se(e.B,t+"_unused_out")}function Zc(e){e.g.addBoolToStream(!0,"free_memory",e.C)}var Tf=class{constructor(e){this.g=e,this.H=[],this.C=0,this.g.setAutoRenderToScreen(!1)}l(e,t=!0){if(t){const n=e.baseOptions||{};if(e.baseOptions?.modelAssetBuffer&&e.baseOptions?.modelAssetPath)throw Error("Cannot set both baseOptions.modelAssetPath and baseOptions.modelAssetBuffer");if(!(ue(this.baseOptions,mc,1)?.g()||ue(this.baseOptions,mc,1)?.l()||e.baseOptions?.modelAssetBuffer||e.baseOptions?.modelAssetPath))throw Error("Either baseOptions.modelAssetPath or baseOptions.modelAssetBuffer must be set");if((function(i,s){let r=ue(i.baseOptions,I0,3);if(!r){var o=r=new I0,a=new w0;wa(o,4,Jl,a)}"delegate"in s&&(s.delegate==="GPU"?(s=r,o=new mw,wa(s,2,Jl,o)):(s=r,o=new w0,wa(s,4,Jl,o))),Ht(i.baseOptions,0,3,r)})(this,n),n.modelAssetPath)return fetch(n.modelAssetPath.toString()).then((i=>{if(i.ok)return i.arrayBuffer();throw Error(`Failed to fetch model: ${n.modelAssetPath} (${i.status})`)})).then((i=>{try{this.g.i.FS_unlink("/model.dat")}catch{}this.g.i.FS_createDataFile("/","model.dat",new Uint8Array(i),!0,!1,!1),th(this,"/model.dat"),this.m(),this.L()}));if(n.modelAssetBuffer instanceof Uint8Array)th(this,n.modelAssetBuffer);else if(n.modelAssetBuffer)return(async function(i){const s=[];for(var r=0;;){const{done:o,value:a}=await i.read();if(o)break;s.push(a),r+=a.length}if(s.length===0)return new Uint8Array(0);if(s.length===1)return s[0];i=new Uint8Array(r),r=0;for(const o of s)i.set(o,r),r+=o.length;return i})(n.modelAssetBuffer).then((i=>{th(this,i),this.m(),this.L()}))}return this.m(),this.L(),Promise.resolve()}L(){}ca(){let e;if(this.g.ca((t=>{e=gw(t)})),!e)throw Error("Failed to retrieve CalculatorGraphConfig");return e}setGraph(e,t){this.g.attachErrorListener(((n,i)=>{this.H.push(Error(i))})),this.g.Ja(),this.g.setGraph(e,t),this.B=void 0,G0(this)}finishProcessing(){this.g.finishProcessing(),G0(this)}close(){this.B=void 0,this.g.closeGraph()}};function Gs(e,t){if(!e)throw Error(`Unable to obtain required WebGL resource: ${t}`);return e}Tf.prototype.close=Tf.prototype.close;class Ww{constructor(t,n,i,s){this.g=t,this.h=n,this.m=i,this.l=s}bind(){this.g.bindVertexArray(this.h)}close(){this.g.deleteVertexArray(this.h),this.g.deleteBuffer(this.m),this.g.deleteBuffer(this.l)}}function H0(e,t,n){const i=e.g;if(n=Gs(i.createShader(n),"Failed to create WebGL shader"),i.shaderSource(n,t),i.compileShader(n),!i.getShaderParameter(n,i.COMPILE_STATUS))throw Error(`Could not compile WebGL shader: ${i.getShaderInfoLog(n)}`);return i.attachShader(e.h,n),n}function W0(e,t){const n=e.g,i=Gs(n.createVertexArray(),"Failed to create vertex array");n.bindVertexArray(i);const s=Gs(n.createBuffer(),"Failed to create buffer");n.bindBuffer(n.ARRAY_BUFFER,s),n.enableVertexAttribArray(e.O),n.vertexAttribPointer(e.O,2,n.FLOAT,!1,0,0),n.bufferData(n.ARRAY_BUFFER,new Float32Array([-1,-1,-1,1,1,1,1,-1]),n.STATIC_DRAW);const r=Gs(n.createBuffer(),"Failed to create buffer");return n.bindBuffer(n.ARRAY_BUFFER,r),n.enableVertexAttribArray(e.L),n.vertexAttribPointer(e.L,2,n.FLOAT,!1,0,0),n.bufferData(n.ARRAY_BUFFER,new Float32Array(t?[0,1,0,0,1,0,1,1]:[0,0,0,1,1,1,1,0]),n.STATIC_DRAW),n.bindBuffer(n.ARRAY_BUFFER,null),n.bindVertexArray(null),new Ww(n,i,s,r)}function op(e,t){if(e.g){if(t!==e.g)throw Error("Cannot change GL context once initialized")}else e.g=t}function Xw(e,t,n,i){return op(e,t),e.h||(e.m(),e.D()),n?(e.u||(e.u=W0(e,!0)),n=e.u):(e.A||(e.A=W0(e,!1)),n=e.A),t.useProgram(e.h),n.bind(),e.l(),e=i(),n.g.bindVertexArray(null),e}function kx(e,t,n){return op(e,t),e=Gs(t.createTexture(),"Failed to create texture"),t.bindTexture(t.TEXTURE_2D,e),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,n??t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,n??t.LINEAR),t.bindTexture(t.TEXTURE_2D,null),e}function zx(e,t,n){op(e,t),e.B||(e.B=Gs(t.createFramebuffer(),"Failed to create framebuffe.")),t.bindFramebuffer(t.FRAMEBUFFER,e.B),t.framebufferTexture2D(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,n,0)}function qw(e){e.g?.bindFramebuffer(e.g.FRAMEBUFFER,null)}var Vx=class{H(){return`
  precision mediump float;
  varying vec2 vTex;
  uniform sampler2D inputTexture;
  void main() {
    gl_FragColor = texture2D(inputTexture, vTex);
  }
 `}m(){const e=this.g;if(this.h=Gs(e.createProgram(),"Failed to create WebGL program"),this.X=H0(this,`
  attribute vec2 aVertex;
  attribute vec2 aTex;
  varying vec2 vTex;
  void main(void) {
    gl_Position = vec4(aVertex, 0.0, 1.0);
    vTex = aTex;
  }`,e.VERTEX_SHADER),this.W=H0(this,this.H(),e.FRAGMENT_SHADER),e.linkProgram(this.h),!e.getProgramParameter(this.h,e.LINK_STATUS))throw Error(`Error during program linking: ${e.getProgramInfoLog(this.h)}`);this.O=e.getAttribLocation(this.h,"aVertex"),this.L=e.getAttribLocation(this.h,"aTex")}D(){}l(){}close(){if(this.h){const e=this.g;e.deleteProgram(this.h),e.deleteShader(this.X),e.deleteShader(this.W)}this.B&&this.g.deleteFramebuffer(this.B),this.A&&this.A.close(),this.u&&this.u.close()}};function os(e,t){switch(t){case 0:return e.g.find((n=>n instanceof Uint8Array));case 1:return e.g.find((n=>n instanceof Float32Array));case 2:return e.g.find((n=>typeof WebGLTexture<"u"&&n instanceof WebGLTexture));default:throw Error(`Type is not supported: ${t}`)}}function Af(e){var t=os(e,1);if(!t){if(t=os(e,0))t=new Float32Array(t).map((i=>i/255));else{t=new Float32Array(e.width*e.height);const i=No(e);var n=ap(e);if(zx(n,i,Gx(e)),"iPad Simulator;iPhone Simulator;iPod Simulator;iPad;iPhone;iPod".split(";").includes(navigator.platform)||navigator.userAgent.includes("Mac")&&"document"in self&&"ontouchend"in self.document){n=new Float32Array(e.width*e.height*4),i.readPixels(0,0,e.width,e.height,i.RGBA,i.FLOAT,n);for(let s=0,r=0;s<t.length;++s,r+=4)t[s]=n[r]}else i.readPixels(0,0,e.width,e.height,i.RED,i.FLOAT,t)}e.g.push(t)}return t}function Gx(e){let t=os(e,2);if(!t){const n=No(e);t=Wx(e);const i=Af(e),s=Hx(e);n.texImage2D(n.TEXTURE_2D,0,s,e.width,e.height,0,n.RED,n.FLOAT,i),wf(e)}return t}function No(e){if(!e.canvas)throw Error("Conversion to different image formats require that a canvas is passed when initializing the image.");return e.h||(e.h=Gs(e.canvas.getContext("webgl2"),"You cannot use a canvas that is already bound to a different type of rendering context.")),e.h}function Hx(e){if(e=No(e),!Nl)if(e.getExtension("EXT_color_buffer_float")&&e.getExtension("OES_texture_float_linear")&&e.getExtension("EXT_float_blend"))Nl=e.R32F;else{if(!e.getExtension("EXT_color_buffer_half_float"))throw Error("GPU does not fully support 4-channel float32 or float16 formats");Nl=e.R16F}return Nl}function ap(e){return e.l||(e.l=new Vx),e.l}function Wx(e){const t=No(e);t.viewport(0,0,e.width,e.height),t.activeTexture(t.TEXTURE0);let n=os(e,2);return n||(n=kx(ap(e),t,e.m?t.LINEAR:t.NEAREST),e.g.push(n),e.j=!0),t.bindTexture(t.TEXTURE_2D,n),n}function wf(e){e.h.bindTexture(e.h.TEXTURE_2D,null)}var Nl,en=class{constructor(e,t,n,i,s,r,o){this.g=e,this.m=t,this.j=n,this.canvas=i,this.l=s,this.width=r,this.height=o,this.j&&--X0===0&&console.error("You seem to be creating MPMask instances without invoking .close(). This leaks resources.")}Fa(){return!!os(this,0)}ka(){return!!os(this,1)}R(){return!!os(this,2)}ja(){return(t=os(e=this,0))||(t=Af(e),t=new Uint8Array(t.map((n=>Math.round(255*n)))),e.g.push(t)),t;var e,t}ia(){return Af(this)}N(){return Gx(this)}clone(){const e=[];for(const t of this.g){let n;if(t instanceof Uint8Array)n=new Uint8Array(t);else if(t instanceof Float32Array)n=new Float32Array(t);else{if(!(t instanceof WebGLTexture))throw Error(`Type is not supported: ${t}`);{const i=No(this),s=ap(this);i.activeTexture(i.TEXTURE1),n=kx(s,i,this.m?i.LINEAR:i.NEAREST),i.bindTexture(i.TEXTURE_2D,n);const r=Hx(this);i.texImage2D(i.TEXTURE_2D,0,r,this.width,this.height,0,i.RED,i.FLOAT,null),i.bindTexture(i.TEXTURE_2D,null),zx(s,i,n),Xw(s,i,!1,(()=>{Wx(this),i.clearColor(0,0,0,0),i.clear(i.COLOR_BUFFER_BIT),i.drawArrays(i.TRIANGLE_FAN,0,4),wf(this)})),qw(s),wf(this)}}e.push(n)}return new en(e,this.m,this.R(),this.canvas,this.l,this.width,this.height)}close(){this.j&&No(this).deleteTexture(os(this,2)),X0=-1}};en.prototype.close=en.prototype.close,en.prototype.clone=en.prototype.clone,en.prototype.getAsWebGLTexture=en.prototype.N,en.prototype.getAsFloat32Array=en.prototype.ia,en.prototype.getAsUint8Array=en.prototype.ja,en.prototype.hasWebGLTexture=en.prototype.R,en.prototype.hasFloat32Array=en.prototype.ka,en.prototype.hasUint8Array=en.prototype.Fa;var X0=250;function yi(...e){return e.map((([t,n])=>({start:t,end:n})))}const Yw=(function(e){return class extends e{Ja(){this.i._registerModelResourcesGraphService()}}})((q0=class{constructor(e,t){this.l=!0,this.i=e,this.g=null,this.h=0,this.m=typeof this.i._addIntToInputStream=="function",t!==void 0?this.i.canvas=t:Ox()?this.i.canvas=new OffscreenCanvas(1,1):(console.warn("OffscreenCanvas not supported and GraphRunner constructor glCanvas parameter is undefined. Creating backup canvas."),this.i.canvas=document.createElement("canvas"))}async initializeGraph(e){const t=await(await fetch(e)).arrayBuffer();e=!(e.endsWith(".pbtxt")||e.endsWith(".textproto")),this.setGraph(new Uint8Array(t),e)}setGraphFromString(e){this.setGraph(new TextEncoder().encode(e),!1)}setGraph(e,t){const n=e.length,i=this.i._malloc(n);this.i.HEAPU8.set(e,i),t?this.i._changeBinaryGraph(n,i):this.i._changeTextGraph(n,i),this.i._free(i)}configureAudio(e,t,n,i,s){this.i._configureAudio||console.warn('Attempting to use configureAudio without support for input audio. Is build dep ":gl_graph_runner_audio" missing?'),Ft(this,i||"input_audio",(r=>{Ft(this,s=s||"audio_header",(o=>{this.i._configureAudio(r,o,e,t??0,n)}))}))}setAutoResizeCanvas(e){this.l=e}setAutoRenderToScreen(e){this.i._setAutoRenderToScreen(e)}setGpuBufferVerticalFlip(e){this.i.gpuOriginForWebTexturesIsBottomLeft=e}ca(e){Ri(this,"__graph_config__",(t=>{e(t)})),Ft(this,"__graph_config__",(t=>{this.i._getGraphConfig(t,void 0)})),delete this.i.simpleListeners.__graph_config__}attachErrorListener(e){this.i.errorListener=e}attachEmptyPacketListener(e,t){this.i.emptyPacketListeners=this.i.emptyPacketListeners||{},this.i.emptyPacketListeners[e]=t}addAudioToStream(e,t,n){this.addAudioToStreamWithShape(e,0,0,t,n)}addAudioToStreamWithShape(e,t,n,i,s){const r=4*e.length;this.h!==r&&(this.g&&this.i._free(this.g),this.g=this.i._malloc(r),this.h=r),this.i.HEAPF32.set(e,this.g/4),Ft(this,i,(o=>{this.i._addAudioToInputStream(this.g,t,n,o,s)}))}addGpuBufferToStream(e,t,n){Ft(this,t,(i=>{const[s,r]=z0(this,e,i);this.i._addBoundTextureToStream(i,s,r,n)}))}addBoolToStream(e,t,n){Ft(this,t,(i=>{this.i._addBoolToInputStream(e,i,n)}))}addDoubleToStream(e,t,n){Ft(this,t,(i=>{this.i._addDoubleToInputStream(e,i,n)}))}addFloatToStream(e,t,n){Ft(this,t,(i=>{this.i._addFloatToInputStream(e,i,n)}))}addIntToStream(e,t,n){Ft(this,t,(i=>{this.i._addIntToInputStream(e,i,n)}))}addUintToStream(e,t,n){Ft(this,t,(i=>{this.i._addUintToInputStream(e,i,n)}))}addStringToStream(e,t,n){Ft(this,t,(i=>{Ft(this,e,(s=>{this.i._addStringToInputStream(s,i,n)}))}))}addStringRecordToStream(e,t,n){Ft(this,t,(i=>{V0(this,Object.keys(e),(s=>{V0(this,Object.values(e),(r=>{this.i._addFlatHashMapToInputStream(s,r,Object.keys(e).length,i,n)}))}))}))}addProtoToStream(e,t,n,i){Ft(this,n,(s=>{Ft(this,t,(r=>{const o=this.i._malloc(e.length);this.i.HEAPU8.set(e,o),this.i._addProtoToInputStream(o,e.length,r,s,i),this.i._free(o)}))}))}addEmptyPacketToStream(e,t){Ft(this,e,(n=>{this.i._addEmptyPacketToInputStream(n,t)}))}addBoolVectorToStream(e,t,n){Ft(this,t,(i=>{const s=this.i._allocateBoolVector(e.length);if(!s)throw Error("Unable to allocate new bool vector on heap.");for(const r of e)this.i._addBoolVectorEntry(s,r);this.i._addBoolVectorToInputStream(s,i,n)}))}addDoubleVectorToStream(e,t,n){Ft(this,t,(i=>{const s=this.i._allocateDoubleVector(e.length);if(!s)throw Error("Unable to allocate new double vector on heap.");for(const r of e)this.i._addDoubleVectorEntry(s,r);this.i._addDoubleVectorToInputStream(s,i,n)}))}addFloatVectorToStream(e,t,n){Ft(this,t,(i=>{const s=this.i._allocateFloatVector(e.length);if(!s)throw Error("Unable to allocate new float vector on heap.");for(const r of e)this.i._addFloatVectorEntry(s,r);this.i._addFloatVectorToInputStream(s,i,n)}))}addIntVectorToStream(e,t,n){Ft(this,t,(i=>{const s=this.i._allocateIntVector(e.length);if(!s)throw Error("Unable to allocate new int vector on heap.");for(const r of e)this.i._addIntVectorEntry(s,r);this.i._addIntVectorToInputStream(s,i,n)}))}addUintVectorToStream(e,t,n){Ft(this,t,(i=>{const s=this.i._allocateUintVector(e.length);if(!s)throw Error("Unable to allocate new unsigned int vector on heap.");for(const r of e)this.i._addUintVectorEntry(s,r);this.i._addUintVectorToInputStream(s,i,n)}))}addStringVectorToStream(e,t,n){Ft(this,t,(i=>{const s=this.i._allocateStringVector(e.length);if(!s)throw Error("Unable to allocate new string vector on heap.");for(const r of e)Ft(this,r,(o=>{this.i._addStringVectorEntry(s,o)}));this.i._addStringVectorToInputStream(s,i,n)}))}addBoolToInputSidePacket(e,t){Ft(this,t,(n=>{this.i._addBoolToInputSidePacket(e,n)}))}addDoubleToInputSidePacket(e,t){Ft(this,t,(n=>{this.i._addDoubleToInputSidePacket(e,n)}))}addFloatToInputSidePacket(e,t){Ft(this,t,(n=>{this.i._addFloatToInputSidePacket(e,n)}))}addIntToInputSidePacket(e,t){Ft(this,t,(n=>{this.i._addIntToInputSidePacket(e,n)}))}addUintToInputSidePacket(e,t){Ft(this,t,(n=>{this.i._addUintToInputSidePacket(e,n)}))}addStringToInputSidePacket(e,t){Ft(this,t,(n=>{Ft(this,e,(i=>{this.i._addStringToInputSidePacket(i,n)}))}))}addProtoToInputSidePacket(e,t,n){Ft(this,n,(i=>{Ft(this,t,(s=>{const r=this.i._malloc(e.length);this.i.HEAPU8.set(e,r),this.i._addProtoToInputSidePacket(r,e.length,s,i),this.i._free(r)}))}))}addBoolVectorToInputSidePacket(e,t){Ft(this,t,(n=>{const i=this.i._allocateBoolVector(e.length);if(!i)throw Error("Unable to allocate new bool vector on heap.");for(const s of e)this.i._addBoolVectorEntry(i,s);this.i._addBoolVectorToInputSidePacket(i,n)}))}addDoubleVectorToInputSidePacket(e,t){Ft(this,t,(n=>{const i=this.i._allocateDoubleVector(e.length);if(!i)throw Error("Unable to allocate new double vector on heap.");for(const s of e)this.i._addDoubleVectorEntry(i,s);this.i._addDoubleVectorToInputSidePacket(i,n)}))}addFloatVectorToInputSidePacket(e,t){Ft(this,t,(n=>{const i=this.i._allocateFloatVector(e.length);if(!i)throw Error("Unable to allocate new float vector on heap.");for(const s of e)this.i._addFloatVectorEntry(i,s);this.i._addFloatVectorToInputSidePacket(i,n)}))}addIntVectorToInputSidePacket(e,t){Ft(this,t,(n=>{const i=this.i._allocateIntVector(e.length);if(!i)throw Error("Unable to allocate new int vector on heap.");for(const s of e)this.i._addIntVectorEntry(i,s);this.i._addIntVectorToInputSidePacket(i,n)}))}addUintVectorToInputSidePacket(e,t){Ft(this,t,(n=>{const i=this.i._allocateUintVector(e.length);if(!i)throw Error("Unable to allocate new unsigned int vector on heap.");for(const s of e)this.i._addUintVectorEntry(i,s);this.i._addUintVectorToInputSidePacket(i,n)}))}addStringVectorToInputSidePacket(e,t){Ft(this,t,(n=>{const i=this.i._allocateStringVector(e.length);if(!i)throw Error("Unable to allocate new string vector on heap.");for(const s of e)Ft(this,s,(r=>{this.i._addStringVectorEntry(i,r)}));this.i._addStringVectorToInputSidePacket(i,n)}))}attachBoolListener(e,t){Ri(this,e,t),Ft(this,e,(n=>{this.i._attachBoolListener(n)}))}attachBoolVectorListener(e,t){Ls(this,e,t),Ft(this,e,(n=>{this.i._attachBoolVectorListener(n)}))}attachIntListener(e,t){Ri(this,e,t),Ft(this,e,(n=>{this.i._attachIntListener(n)}))}attachIntVectorListener(e,t){Ls(this,e,t),Ft(this,e,(n=>{this.i._attachIntVectorListener(n)}))}attachUintListener(e,t){Ri(this,e,t),Ft(this,e,(n=>{this.i._attachUintListener(n)}))}attachUintVectorListener(e,t){Ls(this,e,t),Ft(this,e,(n=>{this.i._attachUintVectorListener(n)}))}attachDoubleListener(e,t){Ri(this,e,t),Ft(this,e,(n=>{this.i._attachDoubleListener(n)}))}attachDoubleVectorListener(e,t){Ls(this,e,t),Ft(this,e,(n=>{this.i._attachDoubleVectorListener(n)}))}attachFloatListener(e,t){Ri(this,e,t),Ft(this,e,(n=>{this.i._attachFloatListener(n)}))}attachFloatVectorListener(e,t){Ls(this,e,t),Ft(this,e,(n=>{this.i._attachFloatVectorListener(n)}))}attachStringListener(e,t){Ri(this,e,t),Ft(this,e,(n=>{this.i._attachStringListener(n)}))}attachStringVectorListener(e,t){Ls(this,e,t),Ft(this,e,(n=>{this.i._attachStringVectorListener(n)}))}attachProtoListener(e,t,n){Ri(this,e,t),Ft(this,e,(i=>{this.i._attachProtoListener(i,n||!1)}))}attachProtoVectorListener(e,t,n){Ls(this,e,t),Ft(this,e,(i=>{this.i._attachProtoVectorListener(i,n||!1)}))}attachAudioListener(e,t,n){this.i._attachAudioListener||console.warn('Attempting to use attachAudioListener without support for output audio. Is build dep ":gl_graph_runner_audio_out" missing?'),Ri(this,e,((i,s)=>{i=new Float32Array(i.buffer,i.byteOffset,i.length/4),t(i,s)})),Ft(this,e,(i=>{this.i._attachAudioListener(i,n||!1)}))}finishProcessing(){this.i._waitUntilIdle()}closeGraph(){this.i._closeGraph(),this.i.simpleListeners=void 0,this.i.emptyPacketListeners=void 0}},class extends q0{get ga(){return this.i}pa(e,t,n){Ft(this,t,(i=>{const[s,r]=z0(this,e,i);this.ga._addBoundTextureAsImageToStream(i,s,r,n)}))}Z(e,t){Ri(this,e,t),Ft(this,e,(n=>{this.ga._attachImageListener(n)}))}aa(e,t){Ls(this,e,t),Ft(this,e,(n=>{this.ga._attachImageVectorListener(n)}))}}));var q0,Ei=class extends Yw{};async function le(e,t,n){return(async function(i,s,r,o){return Hw(i,s,r,o)})(e,n.canvas??(Ox()?void 0:document.createElement("canvas")),t,n)}function Xx(e,t,n,i){if(e.U){const r=new fx;if(n?.regionOfInterest){if(!e.oa)throw Error("This task doesn't support region-of-interest.");var s=n.regionOfInterest;if(s.left>=s.right||s.top>=s.bottom)throw Error("Expected RectF with left < right and top < bottom.");if(s.left<0||s.top<0||s.right>1||s.bottom>1)throw Error("Expected RectF values to be in [0,1].");Ot(r,1,(s.left+s.right)/2),Ot(r,2,(s.top+s.bottom)/2),Ot(r,4,s.right-s.left),Ot(r,3,s.bottom-s.top)}else Ot(r,1,.5),Ot(r,2,.5),Ot(r,4,1),Ot(r,3,1);if(n?.rotationDegrees){if(n?.rotationDegrees%90!=0)throw Error("Expected rotation to be a multiple of 90°.");if(Ot(r,5,-Math.PI*n.rotationDegrees/180),n?.rotationDegrees%180!=0){const[o,a]=Bx(t);n=Ve(r,3)*a/o,s=Ve(r,4)*o/a,Ot(r,4,n),Ot(r,3,s)}}e.g.addProtoToStream(r.g(),"mediapipe.NormalizedRect",e.U,i)}e.g.pa(t,e.X,i??performance.now()),e.finishProcessing()}function bi(e,t,n){if(e.baseOptions?.g())throw Error("Task is not initialized with image mode. 'runningMode' must be set to 'IMAGE'.");Xx(e,t,n,e.C+1)}function Ki(e,t,n,i){if(!e.baseOptions?.g())throw Error("Task is not initialized with video mode. 'runningMode' must be set to 'VIDEO'.");Xx(e,t,n,i)}function Fo(e,t,n,i){var s=t.data;const r=t.width,o=r*(t=t.height);if((s instanceof Uint8Array||s instanceof Float32Array)&&s.length!==o)throw Error("Unsupported channel count: "+s.length/o);return e=new en([s],n,!1,e.g.i.canvas,e.P,r,t),i?e.clone():e}var $n=class extends Tf{constructor(e,t,n,i){super(e),this.g=e,this.X=t,this.U=n,this.oa=i,this.P=new Vx}l(e,t=!0){if("runningMode"in e&&Se(this.baseOptions,2,Xa(!!e.runningMode&&e.runningMode!=="IMAGE")),e.canvas!==void 0&&this.g.i.canvas!==e.canvas)throw Error("You must create a new task to reset the canvas.");return super.l(e,t)}close(){this.P.close(),super.close()}};$n.prototype.close=$n.prototype.close;var ni=class extends $n{constructor(e,t){super(new Ei(e,t),"image_in","norm_rect_in",!1),this.j={detections:[]},Ht(e=this.h=new jc,0,1,t=new ke),Ot(this.h,2,.5),Ot(this.h,3,.3)}get baseOptions(){return ue(this.h,ke,1)}set baseOptions(e){Ht(this.h,0,1,e)}o(e){return"minDetectionConfidence"in e&&Ot(this.h,2,e.minDetectionConfidence??.5),"minSuppressionThreshold"in e&&Ot(this.h,3,e.minSuppressionThreshold??.3),this.l(e)}F(e,t){return this.j={detections:[]},bi(this,e,t),this.j}G(e,t,n){return this.j={detections:[]},Ki(this,e,n,t),this.j}m(){var e=new Jn;Ie(e,"image_in"),Ie(e,"norm_rect_in"),he(e,"detections");const t=new Zn;Yi(t,Rw,this.h);const n=new In;jn(n,2,"mediapipe.tasks.vision.face_detector.FaceDetectorGraph"),Pe(n,"IMAGE:image_in"),Pe(n,"NORM_RECT:norm_rect_in"),se(n,"DETECTIONS:detections"),n.o(t),hi(e,n),this.g.attachProtoVectorListener("detections",((i,s)=>{for(const r of i)i=cx(r),this.j.detections.push(Nx(i));Pt(this,s)})),this.g.attachEmptyPacketListener("detections",(i=>{Pt(this,i)})),e=e.g(),this.setGraph(new Uint8Array(e),!0)}};ni.prototype.detectForVideo=ni.prototype.G,ni.prototype.detect=ni.prototype.F,ni.prototype.setOptions=ni.prototype.o,ni.createFromModelPath=async function(e,t){return le(ni,e,{baseOptions:{modelAssetPath:t}})},ni.createFromModelBuffer=function(e,t){return le(ni,e,{baseOptions:{modelAssetBuffer:t}})},ni.createFromOptions=function(e,t){return le(ni,e,t)};var lp=yi([61,146],[146,91],[91,181],[181,84],[84,17],[17,314],[314,405],[405,321],[321,375],[375,291],[61,185],[185,40],[40,39],[39,37],[37,0],[0,267],[267,269],[269,270],[270,409],[409,291],[78,95],[95,88],[88,178],[178,87],[87,14],[14,317],[317,402],[402,318],[318,324],[324,308],[78,191],[191,80],[80,81],[81,82],[82,13],[13,312],[312,311],[311,310],[310,415],[415,308]),cp=yi([263,249],[249,390],[390,373],[373,374],[374,380],[380,381],[381,382],[382,362],[263,466],[466,388],[388,387],[387,386],[386,385],[385,384],[384,398],[398,362]),up=yi([276,283],[283,282],[282,295],[295,285],[300,293],[293,334],[334,296],[296,336]),qx=yi([474,475],[475,476],[476,477],[477,474]),hp=yi([33,7],[7,163],[163,144],[144,145],[145,153],[153,154],[154,155],[155,133],[33,246],[246,161],[161,160],[160,159],[159,158],[158,157],[157,173],[173,133]),fp=yi([46,53],[53,52],[52,65],[65,55],[70,63],[63,105],[105,66],[66,107]),Yx=yi([469,470],[470,471],[471,472],[472,469]),dp=yi([10,338],[338,297],[297,332],[332,284],[284,251],[251,389],[389,356],[356,454],[454,323],[323,361],[361,288],[288,397],[397,365],[365,379],[379,378],[378,400],[400,377],[377,152],[152,148],[148,176],[176,149],[149,150],[150,136],[136,172],[172,58],[58,132],[132,93],[93,234],[234,127],[127,162],[162,21],[21,54],[54,103],[103,67],[67,109],[109,10]),jx=[...lp,...cp,...up,...hp,...fp,...dp],Kx=yi([127,34],[34,139],[139,127],[11,0],[0,37],[37,11],[232,231],[231,120],[120,232],[72,37],[37,39],[39,72],[128,121],[121,47],[47,128],[232,121],[121,128],[128,232],[104,69],[69,67],[67,104],[175,171],[171,148],[148,175],[118,50],[50,101],[101,118],[73,39],[39,40],[40,73],[9,151],[151,108],[108,9],[48,115],[115,131],[131,48],[194,204],[204,211],[211,194],[74,40],[40,185],[185,74],[80,42],[42,183],[183,80],[40,92],[92,186],[186,40],[230,229],[229,118],[118,230],[202,212],[212,214],[214,202],[83,18],[18,17],[17,83],[76,61],[61,146],[146,76],[160,29],[29,30],[30,160],[56,157],[157,173],[173,56],[106,204],[204,194],[194,106],[135,214],[214,192],[192,135],[203,165],[165,98],[98,203],[21,71],[71,68],[68,21],[51,45],[45,4],[4,51],[144,24],[24,23],[23,144],[77,146],[146,91],[91,77],[205,50],[50,187],[187,205],[201,200],[200,18],[18,201],[91,106],[106,182],[182,91],[90,91],[91,181],[181,90],[85,84],[84,17],[17,85],[206,203],[203,36],[36,206],[148,171],[171,140],[140,148],[92,40],[40,39],[39,92],[193,189],[189,244],[244,193],[159,158],[158,28],[28,159],[247,246],[246,161],[161,247],[236,3],[3,196],[196,236],[54,68],[68,104],[104,54],[193,168],[168,8],[8,193],[117,228],[228,31],[31,117],[189,193],[193,55],[55,189],[98,97],[97,99],[99,98],[126,47],[47,100],[100,126],[166,79],[79,218],[218,166],[155,154],[154,26],[26,155],[209,49],[49,131],[131,209],[135,136],[136,150],[150,135],[47,126],[126,217],[217,47],[223,52],[52,53],[53,223],[45,51],[51,134],[134,45],[211,170],[170,140],[140,211],[67,69],[69,108],[108,67],[43,106],[106,91],[91,43],[230,119],[119,120],[120,230],[226,130],[130,247],[247,226],[63,53],[53,52],[52,63],[238,20],[20,242],[242,238],[46,70],[70,156],[156,46],[78,62],[62,96],[96,78],[46,53],[53,63],[63,46],[143,34],[34,227],[227,143],[123,117],[117,111],[111,123],[44,125],[125,19],[19,44],[236,134],[134,51],[51,236],[216,206],[206,205],[205,216],[154,153],[153,22],[22,154],[39,37],[37,167],[167,39],[200,201],[201,208],[208,200],[36,142],[142,100],[100,36],[57,212],[212,202],[202,57],[20,60],[60,99],[99,20],[28,158],[158,157],[157,28],[35,226],[226,113],[113,35],[160,159],[159,27],[27,160],[204,202],[202,210],[210,204],[113,225],[225,46],[46,113],[43,202],[202,204],[204,43],[62,76],[76,77],[77,62],[137,123],[123,116],[116,137],[41,38],[38,72],[72,41],[203,129],[129,142],[142,203],[64,98],[98,240],[240,64],[49,102],[102,64],[64,49],[41,73],[73,74],[74,41],[212,216],[216,207],[207,212],[42,74],[74,184],[184,42],[169,170],[170,211],[211,169],[170,149],[149,176],[176,170],[105,66],[66,69],[69,105],[122,6],[6,168],[168,122],[123,147],[147,187],[187,123],[96,77],[77,90],[90,96],[65,55],[55,107],[107,65],[89,90],[90,180],[180,89],[101,100],[100,120],[120,101],[63,105],[105,104],[104,63],[93,137],[137,227],[227,93],[15,86],[86,85],[85,15],[129,102],[102,49],[49,129],[14,87],[87,86],[86,14],[55,8],[8,9],[9,55],[100,47],[47,121],[121,100],[145,23],[23,22],[22,145],[88,89],[89,179],[179,88],[6,122],[122,196],[196,6],[88,95],[95,96],[96,88],[138,172],[172,136],[136,138],[215,58],[58,172],[172,215],[115,48],[48,219],[219,115],[42,80],[80,81],[81,42],[195,3],[3,51],[51,195],[43,146],[146,61],[61,43],[171,175],[175,199],[199,171],[81,82],[82,38],[38,81],[53,46],[46,225],[225,53],[144,163],[163,110],[110,144],[52,65],[65,66],[66,52],[229,228],[228,117],[117,229],[34,127],[127,234],[234,34],[107,108],[108,69],[69,107],[109,108],[108,151],[151,109],[48,64],[64,235],[235,48],[62,78],[78,191],[191,62],[129,209],[209,126],[126,129],[111,35],[35,143],[143,111],[117,123],[123,50],[50,117],[222,65],[65,52],[52,222],[19,125],[125,141],[141,19],[221,55],[55,65],[65,221],[3,195],[195,197],[197,3],[25,7],[7,33],[33,25],[220,237],[237,44],[44,220],[70,71],[71,139],[139,70],[122,193],[193,245],[245,122],[247,130],[130,33],[33,247],[71,21],[21,162],[162,71],[170,169],[169,150],[150,170],[188,174],[174,196],[196,188],[216,186],[186,92],[92,216],[2,97],[97,167],[167,2],[141,125],[125,241],[241,141],[164,167],[167,37],[37,164],[72,38],[38,12],[12,72],[38,82],[82,13],[13,38],[63,68],[68,71],[71,63],[226,35],[35,111],[111,226],[101,50],[50,205],[205,101],[206,92],[92,165],[165,206],[209,198],[198,217],[217,209],[165,167],[167,97],[97,165],[220,115],[115,218],[218,220],[133,112],[112,243],[243,133],[239,238],[238,241],[241,239],[214,135],[135,169],[169,214],[190,173],[173,133],[133,190],[171,208],[208,32],[32,171],[125,44],[44,237],[237,125],[86,87],[87,178],[178,86],[85,86],[86,179],[179,85],[84,85],[85,180],[180,84],[83,84],[84,181],[181,83],[201,83],[83,182],[182,201],[137,93],[93,132],[132,137],[76,62],[62,183],[183,76],[61,76],[76,184],[184,61],[57,61],[61,185],[185,57],[212,57],[57,186],[186,212],[214,207],[207,187],[187,214],[34,143],[143,156],[156,34],[79,239],[239,237],[237,79],[123,137],[137,177],[177,123],[44,1],[1,4],[4,44],[201,194],[194,32],[32,201],[64,102],[102,129],[129,64],[213,215],[215,138],[138,213],[59,166],[166,219],[219,59],[242,99],[99,97],[97,242],[2,94],[94,141],[141,2],[75,59],[59,235],[235,75],[24,110],[110,228],[228,24],[25,130],[130,226],[226,25],[23,24],[24,229],[229,23],[22,23],[23,230],[230,22],[26,22],[22,231],[231,26],[112,26],[26,232],[232,112],[189,190],[190,243],[243,189],[221,56],[56,190],[190,221],[28,56],[56,221],[221,28],[27,28],[28,222],[222,27],[29,27],[27,223],[223,29],[30,29],[29,224],[224,30],[247,30],[30,225],[225,247],[238,79],[79,20],[20,238],[166,59],[59,75],[75,166],[60,75],[75,240],[240,60],[147,177],[177,215],[215,147],[20,79],[79,166],[166,20],[187,147],[147,213],[213,187],[112,233],[233,244],[244,112],[233,128],[128,245],[245,233],[128,114],[114,188],[188,128],[114,217],[217,174],[174,114],[131,115],[115,220],[220,131],[217,198],[198,236],[236,217],[198,131],[131,134],[134,198],[177,132],[132,58],[58,177],[143,35],[35,124],[124,143],[110,163],[163,7],[7,110],[228,110],[110,25],[25,228],[356,389],[389,368],[368,356],[11,302],[302,267],[267,11],[452,350],[350,349],[349,452],[302,303],[303,269],[269,302],[357,343],[343,277],[277,357],[452,453],[453,357],[357,452],[333,332],[332,297],[297,333],[175,152],[152,377],[377,175],[347,348],[348,330],[330,347],[303,304],[304,270],[270,303],[9,336],[336,337],[337,9],[278,279],[279,360],[360,278],[418,262],[262,431],[431,418],[304,408],[408,409],[409,304],[310,415],[415,407],[407,310],[270,409],[409,410],[410,270],[450,348],[348,347],[347,450],[422,430],[430,434],[434,422],[313,314],[314,17],[17,313],[306,307],[307,375],[375,306],[387,388],[388,260],[260,387],[286,414],[414,398],[398,286],[335,406],[406,418],[418,335],[364,367],[367,416],[416,364],[423,358],[358,327],[327,423],[251,284],[284,298],[298,251],[281,5],[5,4],[4,281],[373,374],[374,253],[253,373],[307,320],[320,321],[321,307],[425,427],[427,411],[411,425],[421,313],[313,18],[18,421],[321,405],[405,406],[406,321],[320,404],[404,405],[405,320],[315,16],[16,17],[17,315],[426,425],[425,266],[266,426],[377,400],[400,369],[369,377],[322,391],[391,269],[269,322],[417,465],[465,464],[464,417],[386,257],[257,258],[258,386],[466,260],[260,388],[388,466],[456,399],[399,419],[419,456],[284,332],[332,333],[333,284],[417,285],[285,8],[8,417],[346,340],[340,261],[261,346],[413,441],[441,285],[285,413],[327,460],[460,328],[328,327],[355,371],[371,329],[329,355],[392,439],[439,438],[438,392],[382,341],[341,256],[256,382],[429,420],[420,360],[360,429],[364,394],[394,379],[379,364],[277,343],[343,437],[437,277],[443,444],[444,283],[283,443],[275,440],[440,363],[363,275],[431,262],[262,369],[369,431],[297,338],[338,337],[337,297],[273,375],[375,321],[321,273],[450,451],[451,349],[349,450],[446,342],[342,467],[467,446],[293,334],[334,282],[282,293],[458,461],[461,462],[462,458],[276,353],[353,383],[383,276],[308,324],[324,325],[325,308],[276,300],[300,293],[293,276],[372,345],[345,447],[447,372],[352,345],[345,340],[340,352],[274,1],[1,19],[19,274],[456,248],[248,281],[281,456],[436,427],[427,425],[425,436],[381,256],[256,252],[252,381],[269,391],[391,393],[393,269],[200,199],[199,428],[428,200],[266,330],[330,329],[329,266],[287,273],[273,422],[422,287],[250,462],[462,328],[328,250],[258,286],[286,384],[384,258],[265,353],[353,342],[342,265],[387,259],[259,257],[257,387],[424,431],[431,430],[430,424],[342,353],[353,276],[276,342],[273,335],[335,424],[424,273],[292,325],[325,307],[307,292],[366,447],[447,345],[345,366],[271,303],[303,302],[302,271],[423,266],[266,371],[371,423],[294,455],[455,460],[460,294],[279,278],[278,294],[294,279],[271,272],[272,304],[304,271],[432,434],[434,427],[427,432],[272,407],[407,408],[408,272],[394,430],[430,431],[431,394],[395,369],[369,400],[400,395],[334,333],[333,299],[299,334],[351,417],[417,168],[168,351],[352,280],[280,411],[411,352],[325,319],[319,320],[320,325],[295,296],[296,336],[336,295],[319,403],[403,404],[404,319],[330,348],[348,349],[349,330],[293,298],[298,333],[333,293],[323,454],[454,447],[447,323],[15,16],[16,315],[315,15],[358,429],[429,279],[279,358],[14,15],[15,316],[316,14],[285,336],[336,9],[9,285],[329,349],[349,350],[350,329],[374,380],[380,252],[252,374],[318,402],[402,403],[403,318],[6,197],[197,419],[419,6],[318,319],[319,325],[325,318],[367,364],[364,365],[365,367],[435,367],[367,397],[397,435],[344,438],[438,439],[439,344],[272,271],[271,311],[311,272],[195,5],[5,281],[281,195],[273,287],[287,291],[291,273],[396,428],[428,199],[199,396],[311,271],[271,268],[268,311],[283,444],[444,445],[445,283],[373,254],[254,339],[339,373],[282,334],[334,296],[296,282],[449,347],[347,346],[346,449],[264,447],[447,454],[454,264],[336,296],[296,299],[299,336],[338,10],[10,151],[151,338],[278,439],[439,455],[455,278],[292,407],[407,415],[415,292],[358,371],[371,355],[355,358],[340,345],[345,372],[372,340],[346,347],[347,280],[280,346],[442,443],[443,282],[282,442],[19,94],[94,370],[370,19],[441,442],[442,295],[295,441],[248,419],[419,197],[197,248],[263,255],[255,359],[359,263],[440,275],[275,274],[274,440],[300,383],[383,368],[368,300],[351,412],[412,465],[465,351],[263,467],[467,466],[466,263],[301,368],[368,389],[389,301],[395,378],[378,379],[379,395],[412,351],[351,419],[419,412],[436,426],[426,322],[322,436],[2,164],[164,393],[393,2],[370,462],[462,461],[461,370],[164,0],[0,267],[267,164],[302,11],[11,12],[12,302],[268,12],[12,13],[13,268],[293,300],[300,301],[301,293],[446,261],[261,340],[340,446],[330,266],[266,425],[425,330],[426,423],[423,391],[391,426],[429,355],[355,437],[437,429],[391,327],[327,326],[326,391],[440,457],[457,438],[438,440],[341,382],[382,362],[362,341],[459,457],[457,461],[461,459],[434,430],[430,394],[394,434],[414,463],[463,362],[362,414],[396,369],[369,262],[262,396],[354,461],[461,457],[457,354],[316,403],[403,402],[402,316],[315,404],[404,403],[403,315],[314,405],[405,404],[404,314],[313,406],[406,405],[405,313],[421,418],[418,406],[406,421],[366,401],[401,361],[361,366],[306,408],[408,407],[407,306],[291,409],[409,408],[408,291],[287,410],[410,409],[409,287],[432,436],[436,410],[410,432],[434,416],[416,411],[411,434],[264,368],[368,383],[383,264],[309,438],[438,457],[457,309],[352,376],[376,401],[401,352],[274,275],[275,4],[4,274],[421,428],[428,262],[262,421],[294,327],[327,358],[358,294],[433,416],[416,367],[367,433],[289,455],[455,439],[439,289],[462,370],[370,326],[326,462],[2,326],[326,370],[370,2],[305,460],[460,455],[455,305],[254,449],[449,448],[448,254],[255,261],[261,446],[446,255],[253,450],[450,449],[449,253],[252,451],[451,450],[450,252],[256,452],[452,451],[451,256],[341,453],[453,452],[452,341],[413,464],[464,463],[463,413],[441,413],[413,414],[414,441],[258,442],[442,441],[441,258],[257,443],[443,442],[442,257],[259,444],[444,443],[443,259],[260,445],[445,444],[444,260],[467,342],[342,445],[445,467],[459,458],[458,250],[250,459],[289,392],[392,290],[290,289],[290,328],[328,460],[460,290],[376,433],[433,435],[435,376],[250,290],[290,392],[392,250],[411,416],[416,433],[433,411],[341,463],[463,464],[464,341],[453,464],[464,465],[465,453],[357,465],[465,412],[412,357],[343,412],[412,399],[399,343],[360,363],[363,440],[440,360],[437,399],[399,456],[456,437],[420,456],[456,363],[363,420],[401,435],[435,288],[288,401],[372,383],[383,353],[353,372],[339,255],[255,249],[249,339],[448,261],[261,255],[255,448],[133,243],[243,190],[190,133],[133,155],[155,112],[112,133],[33,246],[246,247],[247,33],[33,130],[130,25],[25,33],[398,384],[384,286],[286,398],[362,398],[398,414],[414,362],[362,463],[463,341],[341,362],[263,359],[359,467],[467,263],[263,249],[249,255],[255,263],[466,467],[467,260],[260,466],[75,60],[60,166],[166,75],[238,239],[239,79],[79,238],[162,127],[127,139],[139,162],[72,11],[11,37],[37,72],[121,232],[232,120],[120,121],[73,72],[72,39],[39,73],[114,128],[128,47],[47,114],[233,232],[232,128],[128,233],[103,104],[104,67],[67,103],[152,175],[175,148],[148,152],[119,118],[118,101],[101,119],[74,73],[73,40],[40,74],[107,9],[9,108],[108,107],[49,48],[48,131],[131,49],[32,194],[194,211],[211,32],[184,74],[74,185],[185,184],[191,80],[80,183],[183,191],[185,40],[40,186],[186,185],[119,230],[230,118],[118,119],[210,202],[202,214],[214,210],[84,83],[83,17],[17,84],[77,76],[76,146],[146,77],[161,160],[160,30],[30,161],[190,56],[56,173],[173,190],[182,106],[106,194],[194,182],[138,135],[135,192],[192,138],[129,203],[203,98],[98,129],[54,21],[21,68],[68,54],[5,51],[51,4],[4,5],[145,144],[144,23],[23,145],[90,77],[77,91],[91,90],[207,205],[205,187],[187,207],[83,201],[201,18],[18,83],[181,91],[91,182],[182,181],[180,90],[90,181],[181,180],[16,85],[85,17],[17,16],[205,206],[206,36],[36,205],[176,148],[148,140],[140,176],[165,92],[92,39],[39,165],[245,193],[193,244],[244,245],[27,159],[159,28],[28,27],[30,247],[247,161],[161,30],[174,236],[236,196],[196,174],[103,54],[54,104],[104,103],[55,193],[193,8],[8,55],[111,117],[117,31],[31,111],[221,189],[189,55],[55,221],[240,98],[98,99],[99,240],[142,126],[126,100],[100,142],[219,166],[166,218],[218,219],[112,155],[155,26],[26,112],[198,209],[209,131],[131,198],[169,135],[135,150],[150,169],[114,47],[47,217],[217,114],[224,223],[223,53],[53,224],[220,45],[45,134],[134,220],[32,211],[211,140],[140,32],[109,67],[67,108],[108,109],[146,43],[43,91],[91,146],[231,230],[230,120],[120,231],[113,226],[226,247],[247,113],[105,63],[63,52],[52,105],[241,238],[238,242],[242,241],[124,46],[46,156],[156,124],[95,78],[78,96],[96,95],[70,46],[46,63],[63,70],[116,143],[143,227],[227,116],[116,123],[123,111],[111,116],[1,44],[44,19],[19,1],[3,236],[236,51],[51,3],[207,216],[216,205],[205,207],[26,154],[154,22],[22,26],[165,39],[39,167],[167,165],[199,200],[200,208],[208,199],[101,36],[36,100],[100,101],[43,57],[57,202],[202,43],[242,20],[20,99],[99,242],[56,28],[28,157],[157,56],[124,35],[35,113],[113,124],[29,160],[160,27],[27,29],[211,204],[204,210],[210,211],[124,113],[113,46],[46,124],[106,43],[43,204],[204,106],[96,62],[62,77],[77,96],[227,137],[137,116],[116,227],[73,41],[41,72],[72,73],[36,203],[203,142],[142,36],[235,64],[64,240],[240,235],[48,49],[49,64],[64,48],[42,41],[41,74],[74,42],[214,212],[212,207],[207,214],[183,42],[42,184],[184,183],[210,169],[169,211],[211,210],[140,170],[170,176],[176,140],[104,105],[105,69],[69,104],[193,122],[122,168],[168,193],[50,123],[123,187],[187,50],[89,96],[96,90],[90,89],[66,65],[65,107],[107,66],[179,89],[89,180],[180,179],[119,101],[101,120],[120,119],[68,63],[63,104],[104,68],[234,93],[93,227],[227,234],[16,15],[15,85],[85,16],[209,129],[129,49],[49,209],[15,14],[14,86],[86,15],[107,55],[55,9],[9,107],[120,100],[100,121],[121,120],[153,145],[145,22],[22,153],[178,88],[88,179],[179,178],[197,6],[6,196],[196,197],[89,88],[88,96],[96,89],[135,138],[138,136],[136,135],[138,215],[215,172],[172,138],[218,115],[115,219],[219,218],[41,42],[42,81],[81,41],[5,195],[195,51],[51,5],[57,43],[43,61],[61,57],[208,171],[171,199],[199,208],[41,81],[81,38],[38,41],[224,53],[53,225],[225,224],[24,144],[144,110],[110,24],[105,52],[52,66],[66,105],[118,229],[229,117],[117,118],[227,34],[34,234],[234,227],[66,107],[107,69],[69,66],[10,109],[109,151],[151,10],[219,48],[48,235],[235,219],[183,62],[62,191],[191,183],[142,129],[129,126],[126,142],[116,111],[111,143],[143,116],[118,117],[117,50],[50,118],[223,222],[222,52],[52,223],[94,19],[19,141],[141,94],[222,221],[221,65],[65,222],[196,3],[3,197],[197,196],[45,220],[220,44],[44,45],[156,70],[70,139],[139,156],[188,122],[122,245],[245,188],[139,71],[71,162],[162,139],[149,170],[170,150],[150,149],[122,188],[188,196],[196,122],[206,216],[216,92],[92,206],[164,2],[2,167],[167,164],[242,141],[141,241],[241,242],[0,164],[164,37],[37,0],[11,72],[72,12],[12,11],[12,38],[38,13],[13,12],[70,63],[63,71],[71,70],[31,226],[226,111],[111,31],[36,101],[101,205],[205,36],[203,206],[206,165],[165,203],[126,209],[209,217],[217,126],[98,165],[165,97],[97,98],[237,220],[220,218],[218,237],[237,239],[239,241],[241,237],[210,214],[214,169],[169,210],[140,171],[171,32],[32,140],[241,125],[125,237],[237,241],[179,86],[86,178],[178,179],[180,85],[85,179],[179,180],[181,84],[84,180],[180,181],[182,83],[83,181],[181,182],[194,201],[201,182],[182,194],[177,137],[137,132],[132,177],[184,76],[76,183],[183,184],[185,61],[61,184],[184,185],[186,57],[57,185],[185,186],[216,212],[212,186],[186,216],[192,214],[214,187],[187,192],[139,34],[34,156],[156,139],[218,79],[79,237],[237,218],[147,123],[123,177],[177,147],[45,44],[44,4],[4,45],[208,201],[201,32],[32,208],[98,64],[64,129],[129,98],[192,213],[213,138],[138,192],[235,59],[59,219],[219,235],[141,242],[242,97],[97,141],[97,2],[2,141],[141,97],[240,75],[75,235],[235,240],[229,24],[24,228],[228,229],[31,25],[25,226],[226,31],[230,23],[23,229],[229,230],[231,22],[22,230],[230,231],[232,26],[26,231],[231,232],[233,112],[112,232],[232,233],[244,189],[189,243],[243,244],[189,221],[221,190],[190,189],[222,28],[28,221],[221,222],[223,27],[27,222],[222,223],[224,29],[29,223],[223,224],[225,30],[30,224],[224,225],[113,247],[247,225],[225,113],[99,60],[60,240],[240,99],[213,147],[147,215],[215,213],[60,20],[20,166],[166,60],[192,187],[187,213],[213,192],[243,112],[112,244],[244,243],[244,233],[233,245],[245,244],[245,128],[128,188],[188,245],[188,114],[114,174],[174,188],[134,131],[131,220],[220,134],[174,217],[217,236],[236,174],[236,198],[198,134],[134,236],[215,177],[177,58],[58,215],[156,143],[143,124],[124,156],[25,110],[110,7],[7,25],[31,228],[228,25],[25,31],[264,356],[356,368],[368,264],[0,11],[11,267],[267,0],[451,452],[452,349],[349,451],[267,302],[302,269],[269,267],[350,357],[357,277],[277,350],[350,452],[452,357],[357,350],[299,333],[333,297],[297,299],[396,175],[175,377],[377,396],[280,347],[347,330],[330,280],[269,303],[303,270],[270,269],[151,9],[9,337],[337,151],[344,278],[278,360],[360,344],[424,418],[418,431],[431,424],[270,304],[304,409],[409,270],[272,310],[310,407],[407,272],[322,270],[270,410],[410,322],[449,450],[450,347],[347,449],[432,422],[422,434],[434,432],[18,313],[313,17],[17,18],[291,306],[306,375],[375,291],[259,387],[387,260],[260,259],[424,335],[335,418],[418,424],[434,364],[364,416],[416,434],[391,423],[423,327],[327,391],[301,251],[251,298],[298,301],[275,281],[281,4],[4,275],[254,373],[373,253],[253,254],[375,307],[307,321],[321,375],[280,425],[425,411],[411,280],[200,421],[421,18],[18,200],[335,321],[321,406],[406,335],[321,320],[320,405],[405,321],[314,315],[315,17],[17,314],[423,426],[426,266],[266,423],[396,377],[377,369],[369,396],[270,322],[322,269],[269,270],[413,417],[417,464],[464,413],[385,386],[386,258],[258,385],[248,456],[456,419],[419,248],[298,284],[284,333],[333,298],[168,417],[417,8],[8,168],[448,346],[346,261],[261,448],[417,413],[413,285],[285,417],[326,327],[327,328],[328,326],[277,355],[355,329],[329,277],[309,392],[392,438],[438,309],[381,382],[382,256],[256,381],[279,429],[429,360],[360,279],[365,364],[364,379],[379,365],[355,277],[277,437],[437,355],[282,443],[443,283],[283,282],[281,275],[275,363],[363,281],[395,431],[431,369],[369,395],[299,297],[297,337],[337,299],[335,273],[273,321],[321,335],[348,450],[450,349],[349,348],[359,446],[446,467],[467,359],[283,293],[293,282],[282,283],[250,458],[458,462],[462,250],[300,276],[276,383],[383,300],[292,308],[308,325],[325,292],[283,276],[276,293],[293,283],[264,372],[372,447],[447,264],[346,352],[352,340],[340,346],[354,274],[274,19],[19,354],[363,456],[456,281],[281,363],[426,436],[436,425],[425,426],[380,381],[381,252],[252,380],[267,269],[269,393],[393,267],[421,200],[200,428],[428,421],[371,266],[266,329],[329,371],[432,287],[287,422],[422,432],[290,250],[250,328],[328,290],[385,258],[258,384],[384,385],[446,265],[265,342],[342,446],[386,387],[387,257],[257,386],[422,424],[424,430],[430,422],[445,342],[342,276],[276,445],[422,273],[273,424],[424,422],[306,292],[292,307],[307,306],[352,366],[366,345],[345,352],[268,271],[271,302],[302,268],[358,423],[423,371],[371,358],[327,294],[294,460],[460,327],[331,279],[279,294],[294,331],[303,271],[271,304],[304,303],[436,432],[432,427],[427,436],[304,272],[272,408],[408,304],[395,394],[394,431],[431,395],[378,395],[395,400],[400,378],[296,334],[334,299],[299,296],[6,351],[351,168],[168,6],[376,352],[352,411],[411,376],[307,325],[325,320],[320,307],[285,295],[295,336],[336,285],[320,319],[319,404],[404,320],[329,330],[330,349],[349,329],[334,293],[293,333],[333,334],[366,323],[323,447],[447,366],[316,15],[15,315],[315,316],[331,358],[358,279],[279,331],[317,14],[14,316],[316,317],[8,285],[285,9],[9,8],[277,329],[329,350],[350,277],[253,374],[374,252],[252,253],[319,318],[318,403],[403,319],[351,6],[6,419],[419,351],[324,318],[318,325],[325,324],[397,367],[367,365],[365,397],[288,435],[435,397],[397,288],[278,344],[344,439],[439,278],[310,272],[272,311],[311,310],[248,195],[195,281],[281,248],[375,273],[273,291],[291,375],[175,396],[396,199],[199,175],[312,311],[311,268],[268,312],[276,283],[283,445],[445,276],[390,373],[373,339],[339,390],[295,282],[282,296],[296,295],[448,449],[449,346],[346,448],[356,264],[264,454],[454,356],[337,336],[336,299],[299,337],[337,338],[338,151],[151,337],[294,278],[278,455],[455,294],[308,292],[292,415],[415,308],[429,358],[358,355],[355,429],[265,340],[340,372],[372,265],[352,346],[346,280],[280,352],[295,442],[442,282],[282,295],[354,19],[19,370],[370,354],[285,441],[441,295],[295,285],[195,248],[248,197],[197,195],[457,440],[440,274],[274,457],[301,300],[300,368],[368,301],[417,351],[351,465],[465,417],[251,301],[301,389],[389,251],[394,395],[395,379],[379,394],[399,412],[412,419],[419,399],[410,436],[436,322],[322,410],[326,2],[2,393],[393,326],[354,370],[370,461],[461,354],[393,164],[164,267],[267,393],[268,302],[302,12],[12,268],[312,268],[268,13],[13,312],[298,293],[293,301],[301,298],[265,446],[446,340],[340,265],[280,330],[330,425],[425,280],[322,426],[426,391],[391,322],[420,429],[429,437],[437,420],[393,391],[391,326],[326,393],[344,440],[440,438],[438,344],[458,459],[459,461],[461,458],[364,434],[434,394],[394,364],[428,396],[396,262],[262,428],[274,354],[354,457],[457,274],[317,316],[316,402],[402,317],[316,315],[315,403],[403,316],[315,314],[314,404],[404,315],[314,313],[313,405],[405,314],[313,421],[421,406],[406,313],[323,366],[366,361],[361,323],[292,306],[306,407],[407,292],[306,291],[291,408],[408,306],[291,287],[287,409],[409,291],[287,432],[432,410],[410,287],[427,434],[434,411],[411,427],[372,264],[264,383],[383,372],[459,309],[309,457],[457,459],[366,352],[352,401],[401,366],[1,274],[274,4],[4,1],[418,421],[421,262],[262,418],[331,294],[294,358],[358,331],[435,433],[433,367],[367,435],[392,289],[289,439],[439,392],[328,462],[462,326],[326,328],[94,2],[2,370],[370,94],[289,305],[305,455],[455,289],[339,254],[254,448],[448,339],[359,255],[255,446],[446,359],[254,253],[253,449],[449,254],[253,252],[252,450],[450,253],[252,256],[256,451],[451,252],[256,341],[341,452],[452,256],[414,413],[413,463],[463,414],[286,441],[441,414],[414,286],[286,258],[258,441],[441,286],[258,257],[257,442],[442,258],[257,259],[259,443],[443,257],[259,260],[260,444],[444,259],[260,467],[467,445],[445,260],[309,459],[459,250],[250,309],[305,289],[289,290],[290,305],[305,290],[290,460],[460,305],[401,376],[376,435],[435,401],[309,250],[250,392],[392,309],[376,411],[411,433],[433,376],[453,341],[341,464],[464,453],[357,453],[453,465],[465,357],[343,357],[357,412],[412,343],[437,343],[343,399],[399,437],[344,360],[360,440],[440,344],[420,437],[437,456],[456,420],[360,420],[420,363],[363,360],[361,401],[401,288],[288,361],[265,372],[372,353],[353,265],[390,339],[339,249],[249,390],[339,448],[448,255],[255,339]);function Y0(e){e.j={faceLandmarks:[],faceBlendshapes:[],facialTransformationMatrixes:[]}}var Oe=class extends $n{constructor(e,t){super(new Ei(e,t),"image_in","norm_rect",!1),this.j={faceLandmarks:[],faceBlendshapes:[],facialTransformationMatrixes:[]},this.outputFacialTransformationMatrixes=this.outputFaceBlendshapes=!1,Ht(e=this.h=new _x,0,1,t=new ke),this.A=new gx,Ht(this.h,0,3,this.A),this.u=new jc,Ht(this.h,0,2,this.u),Ss(this.u,4,1),Ot(this.u,2,.5),Ot(this.A,2,.5),Ot(this.h,4,.5)}get baseOptions(){return ue(this.h,ke,1)}set baseOptions(e){Ht(this.h,0,1,e)}o(e){return"numFaces"in e&&Ss(this.u,4,e.numFaces??1),"minFaceDetectionConfidence"in e&&Ot(this.u,2,e.minFaceDetectionConfidence??.5),"minTrackingConfidence"in e&&Ot(this.h,4,e.minTrackingConfidence??.5),"minFacePresenceConfidence"in e&&Ot(this.A,2,e.minFacePresenceConfidence??.5),"outputFaceBlendshapes"in e&&(this.outputFaceBlendshapes=!!e.outputFaceBlendshapes),"outputFacialTransformationMatrixes"in e&&(this.outputFacialTransformationMatrixes=!!e.outputFacialTransformationMatrixes),this.l(e)}F(e,t){return Y0(this),bi(this,e,t),this.j}G(e,t,n){return Y0(this),Ki(this,e,n,t),this.j}m(){var e=new Jn;Ie(e,"image_in"),Ie(e,"norm_rect"),he(e,"face_landmarks");const t=new Zn;Yi(t,Pw,this.h);const n=new In;jn(n,2,"mediapipe.tasks.vision.face_landmarker.FaceLandmarkerGraph"),Pe(n,"IMAGE:image_in"),Pe(n,"NORM_RECT:norm_rect"),se(n,"NORM_LANDMARKS:face_landmarks"),n.o(t),hi(e,n),this.g.attachProtoVectorListener("face_landmarks",((i,s)=>{for(const r of i)i=sl(r),this.j.faceLandmarks.push(Kc(i));Pt(this,s)})),this.g.attachEmptyPacketListener("face_landmarks",(i=>{Pt(this,i)})),this.outputFaceBlendshapes&&(he(e,"blendshapes"),se(n,"BLENDSHAPES:blendshapes"),this.g.attachProtoVectorListener("blendshapes",((i,s)=>{if(this.outputFaceBlendshapes)for(const r of i)i=Yc(r),this.j.faceBlendshapes.push(rp(i.g()??[]));Pt(this,s)})),this.g.attachEmptyPacketListener("blendshapes",(i=>{Pt(this,i)}))),this.outputFacialTransformationMatrixes&&(he(e,"face_geometry"),se(n,"FACE_GEOMETRY:face_geometry"),this.g.attachProtoVectorListener("face_geometry",((i,s)=>{if(this.outputFacialTransformationMatrixes)for(const r of i)(i=ue(i=Cw(r),Mw,2))&&this.j.facialTransformationMatrixes.push({rows:ai(i,1)??0??0,columns:ai(i,2)??0??0,data:mr(i,3,Oi,pr()).slice()??[]});Pt(this,s)})),this.g.attachEmptyPacketListener("face_geometry",(i=>{Pt(this,i)}))),e=e.g(),this.setGraph(new Uint8Array(e),!0)}};Oe.prototype.detectForVideo=Oe.prototype.G,Oe.prototype.detect=Oe.prototype.F,Oe.prototype.setOptions=Oe.prototype.o,Oe.createFromModelPath=function(e,t){return le(Oe,e,{baseOptions:{modelAssetPath:t}})},Oe.createFromModelBuffer=function(e,t){return le(Oe,e,{baseOptions:{modelAssetBuffer:t}})},Oe.createFromOptions=function(e,t){return le(Oe,e,t)},Oe.FACE_LANDMARKS_LIPS=lp,Oe.FACE_LANDMARKS_LEFT_EYE=cp,Oe.FACE_LANDMARKS_LEFT_EYEBROW=up,Oe.FACE_LANDMARKS_LEFT_IRIS=qx,Oe.FACE_LANDMARKS_RIGHT_EYE=hp,Oe.FACE_LANDMARKS_RIGHT_EYEBROW=fp,Oe.FACE_LANDMARKS_RIGHT_IRIS=Yx,Oe.FACE_LANDMARKS_FACE_OVAL=dp,Oe.FACE_LANDMARKS_CONTOURS=jx,Oe.FACE_LANDMARKS_TESSELATION=Kx;var pp=yi([0,1],[1,2],[2,3],[3,4],[0,5],[5,6],[6,7],[7,8],[5,9],[9,10],[10,11],[11,12],[9,13],[13,14],[14,15],[15,16],[13,17],[0,17],[17,18],[18,19],[19,20]);function j0(e){e.gestures=[],e.landmarks=[],e.worldLandmarks=[],e.handedness=[]}function K0(e){return e.gestures.length===0?{gestures:[],landmarks:[],worldLandmarks:[],handedness:[],handednesses:[]}:{gestures:e.gestures,landmarks:e.landmarks,worldLandmarks:e.worldLandmarks,handedness:e.handedness,handednesses:e.handedness}}function $0(e,t=!0){const n=[];for(const s of e){var i=Yc(s);e=[];for(const r of i.g())i=t&&ai(r,1)!=null?ai(r,1)??0:-1,e.push({score:Ve(r,2)??0,index:i,categoryName:ln(Ce(r,3))??""??"",displayName:ln(Ce(r,4))??""??""});n.push(e)}return n}var Bn=class extends $n{constructor(e,t){super(new Ei(e,t),"image_in","norm_rect",!1),this.gestures=[],this.landmarks=[],this.worldLandmarks=[],this.handedness=[],Ht(e=this.j=new Mx,0,1,t=new ke),this.u=new ep,Ht(this.j,0,2,this.u),this.D=new tp,Ht(this.u,0,3,this.D),this.A=new vx,Ht(this.u,0,2,this.A),this.h=new Lw,Ht(this.j,0,3,this.h),Ot(this.A,2,.5),Ot(this.u,4,.5),Ot(this.D,2,.5)}get baseOptions(){return ue(this.j,ke,1)}set baseOptions(e){Ht(this.j,0,1,e)}o(e){if(Ss(this.A,3,e.numHands??1),"minHandDetectionConfidence"in e&&Ot(this.A,2,e.minHandDetectionConfidence??.5),"minTrackingConfidence"in e&&Ot(this.u,4,e.minTrackingConfidence??.5),"minHandPresenceConfidence"in e&&Ot(this.D,2,e.minHandPresenceConfidence??.5),e.cannedGesturesClassifierOptions){var t=new to,n=t,i=bf(e.cannedGesturesClassifierOptions,ue(this.h,to,3)?.l());Ht(n,0,2,i),Ht(this.h,0,3,t)}else e.cannedGesturesClassifierOptions===void 0&&ue(this.h,to,3)?.g();return e.customGesturesClassifierOptions?(Ht(n=t=new to,0,2,i=bf(e.customGesturesClassifierOptions,ue(this.h,to,4)?.l())),Ht(this.h,0,4,t)):e.customGesturesClassifierOptions===void 0&&ue(this.h,to,4)?.g(),this.l(e)}Ha(e,t){return j0(this),bi(this,e,t),K0(this)}Ia(e,t,n){return j0(this),Ki(this,e,n,t),K0(this)}m(){var e=new Jn;Ie(e,"image_in"),Ie(e,"norm_rect"),he(e,"hand_gestures"),he(e,"hand_landmarks"),he(e,"world_hand_landmarks"),he(e,"handedness");const t=new Zn;Yi(t,Dw,this.j);const n=new In;jn(n,2,"mediapipe.tasks.vision.gesture_recognizer.GestureRecognizerGraph"),Pe(n,"IMAGE:image_in"),Pe(n,"NORM_RECT:norm_rect"),se(n,"HAND_GESTURES:hand_gestures"),se(n,"LANDMARKS:hand_landmarks"),se(n,"WORLD_LANDMARKS:world_hand_landmarks"),se(n,"HANDEDNESS:handedness"),n.o(t),hi(e,n),this.g.attachProtoVectorListener("hand_landmarks",((i,s)=>{for(const r of i){i=sl(r);const o=[];for(const a of Ms(i,hx,1))o.push({x:Ve(a,1)??0,y:Ve(a,2)??0,z:Ve(a,3)??0,visibility:Ve(a,4)??0});this.landmarks.push(o)}Pt(this,s)})),this.g.attachEmptyPacketListener("hand_landmarks",(i=>{Pt(this,i)})),this.g.attachProtoVectorListener("world_hand_landmarks",((i,s)=>{for(const r of i){i=xo(r);const o=[];for(const a of Ms(i,ux,1))o.push({x:Ve(a,1)??0,y:Ve(a,2)??0,z:Ve(a,3)??0,visibility:Ve(a,4)??0});this.worldLandmarks.push(o)}Pt(this,s)})),this.g.attachEmptyPacketListener("world_hand_landmarks",(i=>{Pt(this,i)})),this.g.attachProtoVectorListener("hand_gestures",((i,s)=>{this.gestures.push(...$0(i,!1)),Pt(this,s)})),this.g.attachEmptyPacketListener("hand_gestures",(i=>{Pt(this,i)})),this.g.attachProtoVectorListener("handedness",((i,s)=>{this.handedness.push(...$0(i)),Pt(this,s)})),this.g.attachEmptyPacketListener("handedness",(i=>{Pt(this,i)})),e=e.g(),this.setGraph(new Uint8Array(e),!0)}};function Z0(e){return{landmarks:e.landmarks,worldLandmarks:e.worldLandmarks,handednesses:e.handedness,handedness:e.handedness}}Bn.prototype.recognizeForVideo=Bn.prototype.Ia,Bn.prototype.recognize=Bn.prototype.Ha,Bn.prototype.setOptions=Bn.prototype.o,Bn.createFromModelPath=function(e,t){return le(Bn,e,{baseOptions:{modelAssetPath:t}})},Bn.createFromModelBuffer=function(e,t){return le(Bn,e,{baseOptions:{modelAssetBuffer:t}})},Bn.createFromOptions=function(e,t){return le(Bn,e,t)},Bn.HAND_CONNECTIONS=pp;var Cn=class extends $n{constructor(e,t){super(new Ei(e,t),"image_in","norm_rect",!1),this.landmarks=[],this.worldLandmarks=[],this.handedness=[],Ht(e=this.h=new ep,0,1,t=new ke),this.u=new tp,Ht(this.h,0,3,this.u),this.j=new vx,Ht(this.h,0,2,this.j),Ss(this.j,3,1),Ot(this.j,2,.5),Ot(this.u,2,.5),Ot(this.h,4,.5)}get baseOptions(){return ue(this.h,ke,1)}set baseOptions(e){Ht(this.h,0,1,e)}o(e){return"numHands"in e&&Ss(this.j,3,e.numHands??1),"minHandDetectionConfidence"in e&&Ot(this.j,2,e.minHandDetectionConfidence??.5),"minTrackingConfidence"in e&&Ot(this.h,4,e.minTrackingConfidence??.5),"minHandPresenceConfidence"in e&&Ot(this.u,2,e.minHandPresenceConfidence??.5),this.l(e)}F(e,t){return this.landmarks=[],this.worldLandmarks=[],this.handedness=[],bi(this,e,t),Z0(this)}G(e,t,n){return this.landmarks=[],this.worldLandmarks=[],this.handedness=[],Ki(this,e,n,t),Z0(this)}m(){var e=new Jn;Ie(e,"image_in"),Ie(e,"norm_rect"),he(e,"hand_landmarks"),he(e,"world_hand_landmarks"),he(e,"handedness");const t=new Zn;Yi(t,Iw,this.h);const n=new In;jn(n,2,"mediapipe.tasks.vision.hand_landmarker.HandLandmarkerGraph"),Pe(n,"IMAGE:image_in"),Pe(n,"NORM_RECT:norm_rect"),se(n,"LANDMARKS:hand_landmarks"),se(n,"WORLD_LANDMARKS:world_hand_landmarks"),se(n,"HANDEDNESS:handedness"),n.o(t),hi(e,n),this.g.attachProtoVectorListener("hand_landmarks",((i,s)=>{for(const r of i)i=sl(r),this.landmarks.push(Kc(i));Pt(this,s)})),this.g.attachEmptyPacketListener("hand_landmarks",(i=>{Pt(this,i)})),this.g.attachProtoVectorListener("world_hand_landmarks",((i,s)=>{for(const r of i)i=xo(r),this.worldLandmarks.push(Ca(i));Pt(this,s)})),this.g.attachEmptyPacketListener("world_hand_landmarks",(i=>{Pt(this,i)})),this.g.attachProtoVectorListener("handedness",((i,s)=>{var r=this.handedness,o=r.push;const a=[];for(const l of i){i=Yc(l);const c=[];for(const u of i.g())c.push({score:Ve(u,2)??0,index:ai(u,1)??0??-1,categoryName:ln(Ce(u,3))??""??"",displayName:ln(Ce(u,4))??""??""});a.push(c)}o.call(r,...a),Pt(this,s)})),this.g.attachEmptyPacketListener("handedness",(i=>{Pt(this,i)})),e=e.g(),this.setGraph(new Uint8Array(e),!0)}};Cn.prototype.detectForVideo=Cn.prototype.G,Cn.prototype.detect=Cn.prototype.F,Cn.prototype.setOptions=Cn.prototype.o,Cn.createFromModelPath=function(e,t){return le(Cn,e,{baseOptions:{modelAssetPath:t}})},Cn.createFromModelBuffer=function(e,t){return le(Cn,e,{baseOptions:{modelAssetBuffer:t}})},Cn.createFromOptions=function(e,t){return le(Cn,e,t)},Cn.HAND_CONNECTIONS=pp;var $x=yi([0,1],[1,2],[2,3],[3,7],[0,4],[4,5],[5,6],[6,8],[9,10],[11,12],[11,13],[13,15],[15,17],[15,19],[15,21],[17,19],[12,14],[14,16],[16,18],[16,20],[16,22],[18,20],[11,23],[12,24],[23,24],[23,25],[24,26],[25,27],[26,28],[27,29],[28,30],[29,31],[30,32],[27,31],[28,32]);function J0(e){e.h={faceLandmarks:[],faceBlendshapes:[],poseLandmarks:[],poseWorldLandmarks:[],poseSegmentationMasks:[],leftHandLandmarks:[],leftHandWorldLandmarks:[],rightHandLandmarks:[],rightHandWorldLandmarks:[]}}function Q0(e){try{if(!e.D)return e.h;e.D(e.h)}finally{Zc(e)}}function Fl(e,t){e=sl(e),t.push(Kc(e))}var Re=class extends $n{constructor(e,t){super(new Ei(e,t),"input_frames_image",null,!1),this.h={faceLandmarks:[],faceBlendshapes:[],poseLandmarks:[],poseWorldLandmarks:[],poseSegmentationMasks:[],leftHandLandmarks:[],leftHandWorldLandmarks:[],rightHandLandmarks:[],rightHandWorldLandmarks:[]},this.outputPoseSegmentationMasks=this.outputFaceBlendshapes=!1,Ht(e=this.j=new Tx,0,1,t=new ke),this.I=new tp,Ht(this.j,0,2,this.I),this.W=new Uw,Ht(this.j,0,3,this.W),this.u=new jc,Ht(this.j,0,4,this.u),this.O=new gx,Ht(this.j,0,5,this.O),this.A=new Ex,Ht(this.j,0,6,this.A),this.M=new bx,Ht(this.j,0,7,this.M),Ot(this.u,2,.5),Ot(this.u,3,.3),Ot(this.O,2,.5),Ot(this.A,2,.5),Ot(this.A,3,.3),Ot(this.M,2,.5),Ot(this.I,2,.5)}get baseOptions(){return ue(this.j,ke,1)}set baseOptions(e){Ht(this.j,0,1,e)}o(e){return"minFaceDetectionConfidence"in e&&Ot(this.u,2,e.minFaceDetectionConfidence??.5),"minFaceSuppressionThreshold"in e&&Ot(this.u,3,e.minFaceSuppressionThreshold??.3),"minFacePresenceConfidence"in e&&Ot(this.O,2,e.minFacePresenceConfidence??.5),"outputFaceBlendshapes"in e&&(this.outputFaceBlendshapes=!!e.outputFaceBlendshapes),"minPoseDetectionConfidence"in e&&Ot(this.A,2,e.minPoseDetectionConfidence??.5),"minPoseSuppressionThreshold"in e&&Ot(this.A,3,e.minPoseSuppressionThreshold??.3),"minPosePresenceConfidence"in e&&Ot(this.M,2,e.minPosePresenceConfidence??.5),"outputPoseSegmentationMasks"in e&&(this.outputPoseSegmentationMasks=!!e.outputPoseSegmentationMasks),"minHandLandmarksConfidence"in e&&Ot(this.I,2,e.minHandLandmarksConfidence??.5),this.l(e)}F(e,t,n){const i=typeof t!="function"?t:{};return this.D=typeof t=="function"?t:n,J0(this),bi(this,e,i),Q0(this)}G(e,t,n,i){const s=typeof n!="function"?n:{};return this.D=typeof n=="function"?n:i,J0(this),Ki(this,e,s,t),Q0(this)}m(){var e=new Jn;Ie(e,"input_frames_image"),he(e,"pose_landmarks"),he(e,"pose_world_landmarks"),he(e,"face_landmarks"),he(e,"left_hand_landmarks"),he(e,"left_hand_world_landmarks"),he(e,"right_hand_landmarks"),he(e,"right_hand_world_landmarks");const t=new Zn,n=new E0;jn(n,1,"type.googleapis.com/mediapipe.tasks.vision.holistic_landmarker.proto.HolisticLandmarkerGraphOptions"),(function(s,r){if(r!=null)if(Array.isArray(r))Se(s,2,Nc(r,0,qa));else{if(!(typeof r=="string"||r instanceof Vi||Sd(r)))throw Error("invalid value in Any.value field: "+r+" expected a ByteString, a base64 encoded string, a Uint8Array or a jspb array");Os(s,2,Ed(r,!1),Er())}})(n,this.j.g());const i=new In;jn(i,2,"mediapipe.tasks.vision.holistic_landmarker.HolisticLandmarkerGraph"),Bd(i,8,E0,n),Pe(i,"IMAGE:input_frames_image"),se(i,"POSE_LANDMARKS:pose_landmarks"),se(i,"POSE_WORLD_LANDMARKS:pose_world_landmarks"),se(i,"FACE_LANDMARKS:face_landmarks"),se(i,"LEFT_HAND_LANDMARKS:left_hand_landmarks"),se(i,"LEFT_HAND_WORLD_LANDMARKS:left_hand_world_landmarks"),se(i,"RIGHT_HAND_LANDMARKS:right_hand_landmarks"),se(i,"RIGHT_HAND_WORLD_LANDMARKS:right_hand_world_landmarks"),i.o(t),hi(e,i),$c(this,e),this.g.attachProtoListener("pose_landmarks",((s,r)=>{Fl(s,this.h.poseLandmarks),Pt(this,r)})),this.g.attachEmptyPacketListener("pose_landmarks",(s=>{Pt(this,s)})),this.g.attachProtoListener("pose_world_landmarks",((s,r)=>{var o=this.h.poseWorldLandmarks;s=xo(s),o.push(Ca(s)),Pt(this,r)})),this.g.attachEmptyPacketListener("pose_world_landmarks",(s=>{Pt(this,s)})),this.outputPoseSegmentationMasks&&(se(i,"POSE_SEGMENTATION_MASK:pose_segmentation_mask"),Uo(this,"pose_segmentation_mask"),this.g.Z("pose_segmentation_mask",((s,r)=>{this.h.poseSegmentationMasks=[Fo(this,s,!0,!this.D)],Pt(this,r)})),this.g.attachEmptyPacketListener("pose_segmentation_mask",(s=>{this.h.poseSegmentationMasks=[],Pt(this,s)}))),this.g.attachProtoListener("face_landmarks",((s,r)=>{Fl(s,this.h.faceLandmarks),Pt(this,r)})),this.g.attachEmptyPacketListener("face_landmarks",(s=>{Pt(this,s)})),this.outputFaceBlendshapes&&(he(e,"extra_blendshapes"),se(i,"FACE_BLENDSHAPES:extra_blendshapes"),this.g.attachProtoListener("extra_blendshapes",((s,r)=>{var o=this.h.faceBlendshapes;this.outputFaceBlendshapes&&(s=Yc(s),o.push(rp(s.g()??[]))),Pt(this,r)})),this.g.attachEmptyPacketListener("extra_blendshapes",(s=>{Pt(this,s)}))),this.g.attachProtoListener("left_hand_landmarks",((s,r)=>{Fl(s,this.h.leftHandLandmarks),Pt(this,r)})),this.g.attachEmptyPacketListener("left_hand_landmarks",(s=>{Pt(this,s)})),this.g.attachProtoListener("left_hand_world_landmarks",((s,r)=>{var o=this.h.leftHandWorldLandmarks;s=xo(s),o.push(Ca(s)),Pt(this,r)})),this.g.attachEmptyPacketListener("left_hand_world_landmarks",(s=>{Pt(this,s)})),this.g.attachProtoListener("right_hand_landmarks",((s,r)=>{Fl(s,this.h.rightHandLandmarks),Pt(this,r)})),this.g.attachEmptyPacketListener("right_hand_landmarks",(s=>{Pt(this,s)})),this.g.attachProtoListener("right_hand_world_landmarks",((s,r)=>{var o=this.h.rightHandWorldLandmarks;s=xo(s),o.push(Ca(s)),Pt(this,r)})),this.g.attachEmptyPacketListener("right_hand_world_landmarks",(s=>{Pt(this,s)})),e=e.g(),this.setGraph(new Uint8Array(e),!0)}};Re.prototype.detectForVideo=Re.prototype.G,Re.prototype.detect=Re.prototype.F,Re.prototype.setOptions=Re.prototype.o,Re.createFromModelPath=function(e,t){return le(Re,e,{baseOptions:{modelAssetPath:t}})},Re.createFromModelBuffer=function(e,t){return le(Re,e,{baseOptions:{modelAssetBuffer:t}})},Re.createFromOptions=function(e,t){return le(Re,e,t)},Re.HAND_CONNECTIONS=pp,Re.POSE_CONNECTIONS=$x,Re.FACE_LANDMARKS_LIPS=lp,Re.FACE_LANDMARKS_LEFT_EYE=cp,Re.FACE_LANDMARKS_LEFT_EYEBROW=up,Re.FACE_LANDMARKS_LEFT_IRIS=qx,Re.FACE_LANDMARKS_RIGHT_EYE=hp,Re.FACE_LANDMARKS_RIGHT_EYEBROW=fp,Re.FACE_LANDMARKS_RIGHT_IRIS=Yx,Re.FACE_LANDMARKS_FACE_OVAL=dp,Re.FACE_LANDMARKS_CONTOURS=jx,Re.FACE_LANDMARKS_TESSELATION=Kx;var ii=class extends $n{constructor(e,t){super(new Ei(e,t),"input_image","norm_rect",!0),this.j={classifications:[]},Ht(e=this.h=new Ax,0,1,t=new ke)}get baseOptions(){return ue(this.h,ke,1)}set baseOptions(e){Ht(this.h,0,1,e)}o(e){return Ht(this.h,0,2,bf(e,ue(this.h,Jd,2))),this.l(e)}sa(e,t){return this.j={classifications:[]},bi(this,e,t),this.j}ta(e,t,n){return this.j={classifications:[]},Ki(this,e,n,t),this.j}m(){var e=new Jn;Ie(e,"input_image"),Ie(e,"norm_rect"),he(e,"classifications");const t=new Zn;Yi(t,Nw,this.h);const n=new In;jn(n,2,"mediapipe.tasks.vision.image_classifier.ImageClassifierGraph"),Pe(n,"IMAGE:input_image"),Pe(n,"NORM_RECT:norm_rect"),se(n,"CLASSIFICATIONS:classifications"),n.o(t),hi(e,n),this.g.attachProtoListener("classifications",((i,s)=>{this.j=Vw(Ew(i)),Pt(this,s)})),this.g.attachEmptyPacketListener("classifications",(i=>{Pt(this,i)})),e=e.g(),this.setGraph(new Uint8Array(e),!0)}};ii.prototype.classifyForVideo=ii.prototype.ta,ii.prototype.classify=ii.prototype.sa,ii.prototype.setOptions=ii.prototype.o,ii.createFromModelPath=function(e,t){return le(ii,e,{baseOptions:{modelAssetPath:t}})},ii.createFromModelBuffer=function(e,t){return le(ii,e,{baseOptions:{modelAssetBuffer:t}})},ii.createFromOptions=function(e,t){return le(ii,e,t)};var kn=class extends $n{constructor(e,t){super(new Ei(e,t),"image_in","norm_rect",!0),this.h=new wx,this.embeddings={embeddings:[]},Ht(e=this.h,0,1,t=new ke)}get baseOptions(){return ue(this.h,ke,1)}set baseOptions(e){Ht(this.h,0,1,e)}o(e){var t=this.h,n=ue(this.h,D0,2);return n=n?n.clone():new D0,e.l2Normalize!==void 0?Se(n,1,Xa(e.l2Normalize)):"l2Normalize"in e&&Se(n,1),e.quantize!==void 0?Se(n,2,Xa(e.quantize)):"quantize"in e&&Se(n,2),Ht(t,0,2,n),this.l(e)}za(e,t){return bi(this,e,t),this.embeddings}Aa(e,t,n){return Ki(this,e,n,t),this.embeddings}m(){var e=new Jn;Ie(e,"image_in"),Ie(e,"norm_rect"),he(e,"embeddings_out");const t=new Zn;Yi(t,Fw,this.h);const n=new In;jn(n,2,"mediapipe.tasks.vision.image_embedder.ImageEmbedderGraph"),Pe(n,"IMAGE:image_in"),Pe(n,"NORM_RECT:norm_rect"),se(n,"EMBEDDINGS:embeddings_out"),n.o(t),hi(e,n),this.g.attachProtoListener("embeddings_out",((i,s)=>{i=Aw(i),this.embeddings=(function(r){return{embeddings:Ms(r,Tw,1).map((o=>{const a={headIndex:ai(o,3)??0??-1,headName:ln(Ce(o,4))??""??""};var l=o.v;return E1(l,0|l[It],L0,Ku(o,1))!==void 0?(o=mr(o=ue(o,L0,Ku(o,1),void 0),1,Oi,pr()),a.floatEmbedding=o.slice()):(l=new Uint8Array(0),a.quantizedEmbedding=ue(o,bw,Ku(o,2),void 0)?.na()?.h()??l),a})),timestampMs:Ux(A1(r))}})(i),Pt(this,s)})),this.g.attachEmptyPacketListener("embeddings_out",(i=>{Pt(this,i)})),e=e.g(),this.setGraph(new Uint8Array(e),!0)}};kn.cosineSimilarity=function(e,t){if(e.floatEmbedding&&t.floatEmbedding)e=B0(e.floatEmbedding,t.floatEmbedding);else{if(!e.quantizedEmbedding||!t.quantizedEmbedding)throw Error("Cannot compute cosine similarity between quantized and float embeddings.");e=B0(O0(e.quantizedEmbedding),O0(t.quantizedEmbedding))}return e},kn.prototype.embedForVideo=kn.prototype.Aa,kn.prototype.embed=kn.prototype.za,kn.prototype.setOptions=kn.prototype.o,kn.createFromModelPath=function(e,t){return le(kn,e,{baseOptions:{modelAssetPath:t}})},kn.createFromModelBuffer=function(e,t){return le(kn,e,{baseOptions:{modelAssetBuffer:t}})},kn.createFromOptions=function(e,t){return le(kn,e,t)};var Rf=class{constructor(e,t,n){this.confidenceMasks=e,this.categoryMask=t,this.qualityScores=n}close(){this.confidenceMasks?.forEach((e=>{e.close()})),this.categoryMask?.close()}};function jw(e){const t=(function(n){return Ms(n,In,1)})(e.ca()).filter((n=>(ln(Ce(n,1))??"").includes("mediapipe.tasks.TensorsToSegmentationCalculator")));if(e.u=[],t.length>1)throw Error("The graph has more than one mediapipe.tasks.TensorsToSegmentationCalculator.");t.length===1&&(ue(t[0],Zn,7)?.j()?.g()??new Map).forEach(((n,i)=>{e.u[Number(i)]=ln(Ce(n,1))??""}))}function tg(e){e.categoryMask=void 0,e.confidenceMasks=void 0,e.qualityScores=void 0}function eg(e){try{const t=new Rf(e.confidenceMasks,e.categoryMask,e.qualityScores);if(!e.j)return t;e.j(t)}finally{Zc(e)}}Rf.prototype.close=Rf.prototype.close;var wn=class extends $n{constructor(e,t){super(new Ei(e,t),"image_in","norm_rect",!1),this.u=[],this.outputCategoryMask=!1,this.outputConfidenceMasks=!0,this.h=new sp,this.A=new Rx,Ht(this.h,0,3,this.A),Ht(e=this.h,0,1,t=new ke)}get baseOptions(){return ue(this.h,ke,1)}set baseOptions(e){Ht(this.h,0,1,e)}o(e){return e.displayNamesLocale!==void 0?Se(this.h,2,el(e.displayNamesLocale)):"displayNamesLocale"in e&&Se(this.h,2),"outputCategoryMask"in e&&(this.outputCategoryMask=e.outputCategoryMask??!1),"outputConfidenceMasks"in e&&(this.outputConfidenceMasks=e.outputConfidenceMasks??!0),super.l(e)}L(){jw(this)}segment(e,t,n){const i=typeof t!="function"?t:{};return this.j=typeof t=="function"?t:n,tg(this),bi(this,e,i),eg(this)}La(e,t,n,i){const s=typeof n!="function"?n:{};return this.j=typeof n=="function"?n:i,tg(this),Ki(this,e,s,t),eg(this)}Da(){return this.u}m(){var e=new Jn;Ie(e,"image_in"),Ie(e,"norm_rect");const t=new Zn;Yi(t,Px,this.h);const n=new In;jn(n,2,"mediapipe.tasks.vision.image_segmenter.ImageSegmenterGraph"),Pe(n,"IMAGE:image_in"),Pe(n,"NORM_RECT:norm_rect"),n.o(t),hi(e,n),$c(this,e),this.outputConfidenceMasks&&(he(e,"confidence_masks"),se(n,"CONFIDENCE_MASKS:confidence_masks"),Uo(this,"confidence_masks"),this.g.aa("confidence_masks",((i,s)=>{this.confidenceMasks=i.map((r=>Fo(this,r,!0,!this.j))),Pt(this,s)})),this.g.attachEmptyPacketListener("confidence_masks",(i=>{this.confidenceMasks=[],Pt(this,i)}))),this.outputCategoryMask&&(he(e,"category_mask"),se(n,"CATEGORY_MASK:category_mask"),Uo(this,"category_mask"),this.g.Z("category_mask",((i,s)=>{this.categoryMask=Fo(this,i,!1,!this.j),Pt(this,s)})),this.g.attachEmptyPacketListener("category_mask",(i=>{this.categoryMask=void 0,Pt(this,i)}))),he(e,"quality_scores"),se(n,"QUALITY_SCORES:quality_scores"),this.g.attachFloatVectorListener("quality_scores",((i,s)=>{this.qualityScores=i,Pt(this,s)})),this.g.attachEmptyPacketListener("quality_scores",(i=>{this.categoryMask=void 0,Pt(this,i)})),e=e.g(),this.setGraph(new Uint8Array(e),!0)}};wn.prototype.getLabels=wn.prototype.Da,wn.prototype.segmentForVideo=wn.prototype.La,wn.prototype.segment=wn.prototype.segment,wn.prototype.setOptions=wn.prototype.o,wn.createFromModelPath=function(e,t){return le(wn,e,{baseOptions:{modelAssetPath:t}})},wn.createFromModelBuffer=function(e,t){return le(wn,e,{baseOptions:{modelAssetBuffer:t}})},wn.createFromOptions=function(e,t){return le(wn,e,t)};var Cf=class{constructor(e,t,n){this.confidenceMasks=e,this.categoryMask=t,this.qualityScores=n}close(){this.confidenceMasks?.forEach((e=>{e.close()})),this.categoryMask?.close()}};Cf.prototype.close=Cf.prototype.close;var Ci=class extends $n{constructor(e,t){super(new Ei(e,t),"image_in","norm_rect_in",!1),this.outputCategoryMask=!1,this.outputConfidenceMasks=!0,this.h=new sp,this.u=new Rx,Ht(this.h,0,3,this.u),Ht(e=this.h,0,1,t=new ke)}get baseOptions(){return ue(this.h,ke,1)}set baseOptions(e){Ht(this.h,0,1,e)}o(e){return"outputCategoryMask"in e&&(this.outputCategoryMask=e.outputCategoryMask??!1),"outputConfidenceMasks"in e&&(this.outputConfidenceMasks=e.outputConfidenceMasks??!0),super.l(e)}segment(e,t,n,i){const s=typeof n!="function"?n:{};if(this.j=typeof n=="function"?n:i,this.qualityScores=this.categoryMask=this.confidenceMasks=void 0,n=this.C+1,i=new Lx,t.keypoint&&t.scribble)throw Error("Cannot provide both keypoint and scribble.");if(t.keypoint){var r=new Qu;Os(r,3,Xa(!0),!1),Os(r,1,_a(t.keypoint.x),0),Os(r,2,_a(t.keypoint.y),0),wa(i,1,Ef,r)}else{if(!t.scribble)throw Error("Must provide either a keypoint or a scribble.");{const a=new Bw;for(r of t.scribble)Os(t=new Qu,3,Xa(!0),!1),Os(t,1,_a(r.x),0),Os(t,2,_a(r.y),0),Bd(a,1,Qu,t);wa(i,2,Ef,a)}}this.g.addProtoToStream(i.g(),"mediapipe.tasks.vision.interactive_segmenter.proto.RegionOfInterest","roi_in",n),bi(this,e,s);t:{try{const a=new Cf(this.confidenceMasks,this.categoryMask,this.qualityScores);if(!this.j){var o=a;break t}this.j(a)}finally{Zc(this)}o=void 0}return o}m(){var e=new Jn;Ie(e,"image_in"),Ie(e,"roi_in"),Ie(e,"norm_rect_in");const t=new Zn;Yi(t,Px,this.h);const n=new In;jn(n,2,"mediapipe.tasks.vision.interactive_segmenter.InteractiveSegmenterGraphV2"),Pe(n,"IMAGE:image_in"),Pe(n,"ROI:roi_in"),Pe(n,"NORM_RECT:norm_rect_in"),n.o(t),hi(e,n),$c(this,e),this.outputConfidenceMasks&&(he(e,"confidence_masks"),se(n,"CONFIDENCE_MASKS:confidence_masks"),Uo(this,"confidence_masks"),this.g.aa("confidence_masks",((i,s)=>{this.confidenceMasks=i.map((r=>Fo(this,r,!0,!this.j))),Pt(this,s)})),this.g.attachEmptyPacketListener("confidence_masks",(i=>{this.confidenceMasks=[],Pt(this,i)}))),this.outputCategoryMask&&(he(e,"category_mask"),se(n,"CATEGORY_MASK:category_mask"),Uo(this,"category_mask"),this.g.Z("category_mask",((i,s)=>{this.categoryMask=Fo(this,i,!1,!this.j),Pt(this,s)})),this.g.attachEmptyPacketListener("category_mask",(i=>{this.categoryMask=void 0,Pt(this,i)}))),he(e,"quality_scores"),se(n,"QUALITY_SCORES:quality_scores"),this.g.attachFloatVectorListener("quality_scores",((i,s)=>{this.qualityScores=i,Pt(this,s)})),this.g.attachEmptyPacketListener("quality_scores",(i=>{this.categoryMask=void 0,Pt(this,i)})),e=e.g(),this.setGraph(new Uint8Array(e),!0)}};Ci.prototype.segment=Ci.prototype.segment,Ci.prototype.setOptions=Ci.prototype.o,Ci.createFromModelPath=function(e,t){return le(Ci,e,{baseOptions:{modelAssetPath:t}})},Ci.createFromModelBuffer=function(e,t){return le(Ci,e,{baseOptions:{modelAssetBuffer:t}})},Ci.createFromOptions=function(e,t){return le(Ci,e,t)};var si=class extends $n{constructor(e,t){super(new Ei(e,t),"input_frame_gpu","norm_rect",!1),this.j={detections:[]},Ht(e=this.h=new Dx,0,1,t=new ke)}get baseOptions(){return ue(this.h,ke,1)}set baseOptions(e){Ht(this.h,0,1,e)}o(e){return e.displayNamesLocale!==void 0?Se(this.h,2,el(e.displayNamesLocale)):"displayNamesLocale"in e&&Se(this.h,2),e.maxResults!==void 0?Ss(this.h,3,e.maxResults):"maxResults"in e&&Se(this.h,3),e.scoreThreshold!==void 0?Ot(this.h,4,e.scoreThreshold):"scoreThreshold"in e&&Se(this.h,4),e.categoryAllowlist!==void 0?hc(this.h,5,e.categoryAllowlist):"categoryAllowlist"in e&&Se(this.h,5),e.categoryDenylist!==void 0?hc(this.h,6,e.categoryDenylist):"categoryDenylist"in e&&Se(this.h,6),this.l(e)}F(e,t){return this.j={detections:[]},bi(this,e,t),this.j}G(e,t,n){return this.j={detections:[]},Ki(this,e,n,t),this.j}m(){var e=new Jn;Ie(e,"input_frame_gpu"),Ie(e,"norm_rect"),he(e,"detections");const t=new Zn;Yi(t,kw,this.h);const n=new In;jn(n,2,"mediapipe.tasks.vision.ObjectDetectorGraph"),Pe(n,"IMAGE:input_frame_gpu"),Pe(n,"NORM_RECT:norm_rect"),se(n,"DETECTIONS:detections"),n.o(t),hi(e,n),this.g.attachProtoVectorListener("detections",((i,s)=>{for(const r of i)i=cx(r),this.j.detections.push(Nx(i));Pt(this,s)})),this.g.attachEmptyPacketListener("detections",(i=>{Pt(this,i)})),e=e.g(),this.setGraph(new Uint8Array(e),!0)}};si.prototype.detectForVideo=si.prototype.G,si.prototype.detect=si.prototype.F,si.prototype.setOptions=si.prototype.o,si.createFromModelPath=async function(e,t){return le(si,e,{baseOptions:{modelAssetPath:t}})},si.createFromModelBuffer=function(e,t){return le(si,e,{baseOptions:{modelAssetBuffer:t}})},si.createFromOptions=function(e,t){return le(si,e,t)};var Pf=class{constructor(e,t,n){this.landmarks=e,this.worldLandmarks=t,this.segmentationMasks=n}close(){this.segmentationMasks?.forEach((e=>{e.close()}))}};function ng(e){e.landmarks=[],e.worldLandmarks=[],e.segmentationMasks=void 0}function ig(e){try{const t=new Pf(e.landmarks,e.worldLandmarks,e.segmentationMasks);if(!e.u)return t;e.u(t)}finally{Zc(e)}}Pf.prototype.close=Pf.prototype.close;var zn=class extends $n{constructor(e,t){super(new Ei(e,t),"image_in","norm_rect",!1),this.landmarks=[],this.worldLandmarks=[],this.outputSegmentationMasks=!1,Ht(e=this.h=new Ix,0,1,t=new ke),this.A=new bx,Ht(this.h,0,3,this.A),this.j=new Ex,Ht(this.h,0,2,this.j),Ss(this.j,4,1),Ot(this.j,2,.5),Ot(this.A,2,.5),Ot(this.h,4,.5)}get baseOptions(){return ue(this.h,ke,1)}set baseOptions(e){Ht(this.h,0,1,e)}o(e){return"numPoses"in e&&Ss(this.j,4,e.numPoses??1),"minPoseDetectionConfidence"in e&&Ot(this.j,2,e.minPoseDetectionConfidence??.5),"minTrackingConfidence"in e&&Ot(this.h,4,e.minTrackingConfidence??.5),"minPosePresenceConfidence"in e&&Ot(this.A,2,e.minPosePresenceConfidence??.5),"outputSegmentationMasks"in e&&(this.outputSegmentationMasks=e.outputSegmentationMasks??!1),this.l(e)}F(e,t,n){const i=typeof t!="function"?t:{};return this.u=typeof t=="function"?t:n,ng(this),bi(this,e,i),ig(this)}G(e,t,n,i){const s=typeof n!="function"?n:{};return this.u=typeof n=="function"?n:i,ng(this),Ki(this,e,s,t),ig(this)}m(){var e=new Jn;Ie(e,"image_in"),Ie(e,"norm_rect"),he(e,"normalized_landmarks"),he(e,"world_landmarks"),he(e,"segmentation_masks");const t=new Zn;Yi(t,zw,this.h);const n=new In;jn(n,2,"mediapipe.tasks.vision.pose_landmarker.PoseLandmarkerGraph"),Pe(n,"IMAGE:image_in"),Pe(n,"NORM_RECT:norm_rect"),se(n,"NORM_LANDMARKS:normalized_landmarks"),se(n,"WORLD_LANDMARKS:world_landmarks"),n.o(t),hi(e,n),$c(this,e),this.g.attachProtoVectorListener("normalized_landmarks",((i,s)=>{this.landmarks=[];for(const r of i)i=sl(r),this.landmarks.push(Kc(i));Pt(this,s)})),this.g.attachEmptyPacketListener("normalized_landmarks",(i=>{this.landmarks=[],Pt(this,i)})),this.g.attachProtoVectorListener("world_landmarks",((i,s)=>{this.worldLandmarks=[];for(const r of i)i=xo(r),this.worldLandmarks.push(Ca(i));Pt(this,s)})),this.g.attachEmptyPacketListener("world_landmarks",(i=>{this.worldLandmarks=[],Pt(this,i)})),this.outputSegmentationMasks&&(se(n,"SEGMENTATION_MASK:segmentation_masks"),Uo(this,"segmentation_masks"),this.g.aa("segmentation_masks",((i,s)=>{this.segmentationMasks=i.map((r=>Fo(this,r,!0,!this.u))),Pt(this,s)})),this.g.attachEmptyPacketListener("segmentation_masks",(i=>{this.segmentationMasks=[],Pt(this,i)}))),e=e.g(),this.setGraph(new Uint8Array(e),!0)}};zn.prototype.detectForVideo=zn.prototype.G,zn.prototype.detect=zn.prototype.F,zn.prototype.setOptions=zn.prototype.o,zn.createFromModelPath=function(e,t){return le(zn,e,{baseOptions:{modelAssetPath:t}})},zn.createFromModelBuffer=function(e,t){return le(zn,e,{baseOptions:{modelAssetBuffer:t}})},zn.createFromOptions=function(e,t){return le(zn,e,t)},zn.POSE_CONNECTIONS=$x;const sg={type:"change"},mp={type:"start"},Zx={type:"end"},Ol=new D_,rg=new Fs,Kw=Math.cos(70*cf.DEG2RAD),Ye=new B,Rn=2*Math.PI,Me={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},eh=1e-6;class $w extends fS{constructor(t,n=null){super(t,n),this.state=Me.NONE,this.target=new B,this.cursor=new B,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:po.ROTATE,MIDDLE:po.DOLLY,RIGHT:po.PAN},this.touches={ONE:ro.ROTATE,TWO:ro.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new B,this._lastQuaternion=new _s,this._lastTargetPosition=new B,this._quat=new _s().setFromUnitVectors(t.up,new B(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Pm,this._sphericalDelta=new Pm,this._scale=1,this._panOffset=new B,this._rotateStart=new Gt,this._rotateEnd=new Gt,this._rotateDelta=new Gt,this._panStart=new Gt,this._panEnd=new Gt,this._panDelta=new Gt,this._dollyStart=new Gt,this._dollyEnd=new Gt,this._dollyDelta=new Gt,this._dollyDirection=new B,this._mouse=new Gt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Jw.bind(this),this._onPointerDown=Zw.bind(this),this._onPointerUp=Qw.bind(this),this._onContextMenu=o4.bind(this),this._onMouseWheel=n4.bind(this),this._onKeyDown=i4.bind(this),this._onTouchStart=s4.bind(this),this._onTouchMove=r4.bind(this),this._onMouseDown=t4.bind(this),this._onMouseMove=e4.bind(this),this._interceptControlDown=a4.bind(this),this._interceptControlUp=l4.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(sg),this.update(),this.state=Me.NONE}update(t=null){const n=this.object.position;Ye.copy(n).sub(this.target),Ye.applyQuaternion(this._quat),this._spherical.setFromVector3(Ye),this.autoRotate&&this.state===Me.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(i)&&isFinite(s)&&(i<-Math.PI?i+=Rn:i>Math.PI&&(i-=Rn),s<-Math.PI?s+=Rn:s>Math.PI&&(s-=Rn),i<=s?this._spherical.theta=Math.max(i,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+s)/2?Math.max(i,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(Ye.setFromSpherical(this._spherical),Ye.applyQuaternion(this._quatInverse),n.copy(this.target).add(Ye),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){const a=Ye.length();o=this._clampDistance(a*this._scale);const l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){const a=new B(this._mouse.x,this._mouse.y,0);a.unproject(this.object);const l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;const c=new B(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),o=Ye.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(Ol.origin.copy(this.object.position),Ol.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Ol.direction))<Kw?this.object.lookAt(this.target):(rg.setFromNormalAndCoplanarPoint(this.object.up,this.target),Ol.intersectPlane(rg,this.target))))}else if(this.object.isOrthographicCamera){const o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>eh||8*(1-this._lastQuaternion.dot(this.object.quaternion))>eh||this._lastTargetPosition.distanceToSquared(this.target)>eh?(this.dispatchEvent(sg),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?Rn/60*this.autoRotateSpeed*t:Rn/60/60*this.autoRotateSpeed}_getZoomScale(t){const n=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*n)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,n){Ye.setFromMatrixColumn(n,0),Ye.multiplyScalar(-t),this._panOffset.add(Ye)}_panUp(t,n){this.screenSpacePanning===!0?Ye.setFromMatrixColumn(n,1):(Ye.setFromMatrixColumn(n,0),Ye.crossVectors(this.object.up,Ye)),Ye.multiplyScalar(t),this._panOffset.add(Ye)}_pan(t,n){const i=this.domElement;if(this.object.isPerspectiveCamera){const s=this.object.position;Ye.copy(s).sub(this.target);let r=Ye.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/i.clientHeight,this.object.matrix),this._panUp(2*n*r/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(n*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,n){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const i=this.domElement.getBoundingClientRect(),s=t-i.left,r=n-i.top,o=i.width,a=i.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const n=this.domElement;this._rotateLeft(Rn*this._rotateDelta.x/n.clientHeight),this._rotateUp(Rn*this._rotateDelta.y/n.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let n=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(Rn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),n=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-Rn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),n=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(Rn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),n=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-Rn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),n=!0;break}n&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{const n=this._getSecondPointerPosition(t),i=.5*(t.pageX+n.x),s=.5*(t.pageY+n.y);this._rotateStart.set(i,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{const n=this._getSecondPointerPosition(t),i=.5*(t.pageX+n.x),s=.5*(t.pageY+n.y);this._panStart.set(i,s)}}_handleTouchStartDolly(t){const n=this._getSecondPointerPosition(t),i=t.pageX-n.x,s=t.pageY-n.y,r=Math.sqrt(i*i+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{const i=this._getSecondPointerPosition(t),s=.5*(t.pageX+i.x),r=.5*(t.pageY+i.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const n=this.domElement;this._rotateLeft(Rn*this._rotateDelta.x/n.clientHeight),this._rotateUp(Rn*this._rotateDelta.y/n.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{const n=this._getSecondPointerPosition(t),i=.5*(t.pageX+n.x),s=.5*(t.pageY+n.y);this._panEnd.set(i,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){const n=this._getSecondPointerPosition(t),i=t.pageX-n.x,s=t.pageY-n.y,r=Math.sqrt(i*i+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const o=(t.pageX+n.x)*.5,a=(t.pageY+n.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let n=0;n<this._pointers.length;n++)if(this._pointers[n]==t.pointerId){this._pointers.splice(n,1);return}}_isTrackingPointer(t){for(let n=0;n<this._pointers.length;n++)if(this._pointers[n]==t.pointerId)return!0;return!1}_trackPointer(t){let n=this._pointerPositions[t.pointerId];n===void 0&&(n=new Gt,this._pointerPositions[t.pointerId]=n),n.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){const n=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[n]}_customWheelEvent(t){const n=t.deltaMode,i={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(n){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}}function Zw(e){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(e.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(e)&&(this._addPointer(e),e.pointerType==="touch"?this._onTouchStart(e):this._onMouseDown(e)))}function Jw(e){this.enabled!==!1&&(e.pointerType==="touch"?this._onTouchMove(e):this._onMouseMove(e))}function Qw(e){switch(this._removePointer(e),this._pointers.length){case 0:this.domElement.releasePointerCapture(e.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Zx),this.state=Me.NONE;break;case 1:const t=this._pointers[0],n=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:n.x,pageY:n.y});break}}function t4(e){let t;switch(e.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case po.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(e),this.state=Me.DOLLY;break;case po.ROTATE:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(e),this.state=Me.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(e),this.state=Me.ROTATE}break;case po.PAN:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(e),this.state=Me.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(e),this.state=Me.PAN}break;default:this.state=Me.NONE}this.state!==Me.NONE&&this.dispatchEvent(mp)}function e4(e){switch(this.state){case Me.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(e);break;case Me.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(e);break;case Me.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(e);break}}function n4(e){this.enabled===!1||this.enableZoom===!1||this.state!==Me.NONE||(e.preventDefault(),this.dispatchEvent(mp),this._handleMouseWheel(this._customWheelEvent(e)),this.dispatchEvent(Zx))}function i4(e){this.enabled!==!1&&this._handleKeyDown(e)}function s4(e){switch(this._trackPointer(e),this._pointers.length){case 1:switch(this.touches.ONE){case ro.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(e),this.state=Me.TOUCH_ROTATE;break;case ro.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(e),this.state=Me.TOUCH_PAN;break;default:this.state=Me.NONE}break;case 2:switch(this.touches.TWO){case ro.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(e),this.state=Me.TOUCH_DOLLY_PAN;break;case ro.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(e),this.state=Me.TOUCH_DOLLY_ROTATE;break;default:this.state=Me.NONE}break;default:this.state=Me.NONE}this.state!==Me.NONE&&this.dispatchEvent(mp)}function r4(e){switch(this._trackPointer(e),this.state){case Me.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(e),this.update();break;case Me.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(e),this.update();break;case Me.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(e),this.update();break;case Me.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(e),this.update();break;default:this.state=Me.NONE}}function o4(e){this.enabled!==!1&&e.preventDefault()}function a4(e){e.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function l4(e){e.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}const c4=[{color:"#D32F2F",text:"圣诞快乐"},{color:"#1976D2",text:"新年快乐"},{color:"#388E3C",text:"平安喜乐"},{color:"#FBC02D",text:"节日礼物"},{color:"#7B1FA2",text:"假期愉快"}],u4=["🎁","🧦","🔔","👔","🎅"],h4=["sphere","cube","triangle"];function f4(e,t){const n=document.createElement("canvas");n.width=256,n.height=256;const i=n.getContext("2d");return i.fillStyle=e,i.fillRect(0,0,256,256),i.fillStyle="white",i.font="40px Arial",i.textAlign="center",i.textBaseline="middle",i.fillText(t,128,128),new md(n)}function d4(e){const t=document.createElement("canvas");t.width=64,t.height=64;const n=t.getContext("2d");n.font="48px serif",n.textAlign="center",n.textBaseline="middle",n.fillText(e,32,32);const i=new md(t);return i.needsUpdate=!0,i}function p4(){const e=document.createElement("canvas");e.width=128,e.height=128;const t=e.getContext("2d"),n=t.createRadialGradient(64,64,0,64,64,64);return n.addColorStop(0,"rgba(255, 255, 200, 1)"),n.addColorStop(.4,"rgba(255, 200, 50, 0.6)"),n.addColorStop(1,"rgba(0, 0, 0, 0)"),t.fillStyle=n,t.fillRect(0,0,128,128),new md(e)}function m4(e){const t=Math.random(),n=Math.random(),i=2*Math.PI*t,s=Math.acos(2*n-1),r=10+Math.random()*e,o=r*Math.sin(s)*Math.cos(i),a=r*Math.sin(s)*Math.sin(i),l=r*Math.cos(s);return new B(o,a,l)}function g4(e,t,n,i={}){const s=1-Math.pow(1-Math.min(Math.max(t,0),1),3),r=1-s,o=new B(0,0,0),a=i.phase??0;if(e===1){const l=i.turns??5,c=i.radiusAmp??70,u=i.zAmp??55,h=r*Math.PI*2*l+a,f=r*c;o.x+=Math.cos(h)*f,o.y+=Math.sin(h)*f*.85,o.z+=-r*u}else if(e===2){const l=i.elasticFreq??5,c=i.elasticAmp??40,u=i.zAmp??55,h=Math.sin(s*Math.PI*l+a)*r*c;o.y+=h,o.z+=-r*u+Math.cos(s*Math.PI*(l*.5)+a)*r*(u*.25)}else if(e===3){const l=i.sideDist??120,c=i.zAmp??65,u=n%2===0?1:-1;o.x+=r*l*u,o.y+=Math.sin(s*Math.PI*2+a)*(i.verticalAmp??28)*r,o.z+=-r*c}else if(e===4){const l=i.freq1??2.2,c=i.freq2??3.3,u=i.freq3??1.7,h=i.amp1??55,f=i.amp2??45,p=i.amp3??55;o.x+=Math.sin(s*Math.PI*l+a)*r*h,o.y+=Math.cos(s*Math.PI*c+a)*r*f,o.z+=-r*p+Math.sin(s*Math.PI*u+a)*r*(p*.25)}else if(e===5){const l=i.dropAmp??160,c=i.zAmp??55,u=i.wobbleAmp??30;o.y+=r*l,o.x+=Math.sin(s*Math.PI*2+a)*r*u,o.z+=-r*c}else if(e===6){const l=i.zAmp??110,c=i.burstAmp??75,u=a+n%7*.35;o.x+=Math.cos(u)*r*c,o.y+=Math.sin(u)*r*c*.7,o.z+=-r*l}else{const l=(i.jitterAmp??18)*r;o.x+=Math.sin(s*Math.PI*2+a)*l,o.y+=Math.cos(s*Math.PI*2.7+a)*l*.7,o.z+=-r*(i.zAmp??40)}return o}function Jx(){return{phase:Math.random()*Math.PI*2,turns:4+Math.random()*4,radiusAmp:55+Math.random()*60,elasticFreq:4+Math.random()*4,elasticAmp:28+Math.random()*45,sideDist:80+Math.random()*120,verticalAmp:18+Math.random()*35,freq1:1.8+Math.random()*2.6,freq2:2.6+Math.random()*3.4,freq3:1.2+Math.random()*2.2,amp1:35+Math.random()*55,amp2:25+Math.random()*45,amp3:40+Math.random()*70,zAmp:45+Math.random()*95,dropAmp:110+Math.random()*150,wobbleAmp:18+Math.random()*35,burstAmp:45+Math.random()*85,jitterAmp:10+Math.random()*18,tiltX:(Math.random()-.5)*.9,tiltY:(Math.random()-.5)*.9,roll:(Math.random()-.5)*.7,scaleOvershoot:.18+Math.random()*.22,oscFreq:2+Math.random()*3,duration:.5+Math.random()*1.4}}function _4(){const e=Math.random();return e<.18?1:e<.36?2:e<.54?3:e<.72?4:e<.88?5:6}function og(e,t,n=3e3){let i=document.getElementById("global-toast-container");i||(i=document.createElement("div"),i.id="global-toast-container",i.style.position="fixed",i.style.top="16px",i.style.right="16px",i.style.display="flex",i.style.flexDirection="column",i.style.gap="8px",i.style.zIndex="9999",document.body.appendChild(i));const s=document.createElement("div");s.style.minWidth="240px",s.style.maxWidth="360px",s.style.background="#ffffff",s.style.color="#111827",s.style.border="1px solid #e5e7eb",s.style.borderRadius="6px",s.style.boxShadow="0 8px 16px rgba(0,0,0,0.12)",s.style.display="flex",s.style.alignItems="center",s.style.padding="8px 12px";const r=document.createElement("span");r.style.marginRight="8px",r.textContent="❌";const o=document.createElement("span");o.style.flex="1",o.style.fontSize="14px",o.textContent=t;const a=document.createElement("button");a.textContent="✕",a.style.marginLeft="12px",a.style.color="#6b7280",a.style.background="transparent",a.style.border="none",a.style.cursor="pointer",a.addEventListener("click",()=>{s.parentNode&&s.parentNode.removeChild(s)}),s.appendChild(r),s.appendChild(o),s.appendChild(a),i.appendChild(s),setTimeout(()=>{s.parentNode&&s.parentNode.removeChild(s)},n)}function x4(e){return 15+Math.sin(e*3)*2}function v4(e){let t=[];const n=e.trim();if(!n)return t;try{const i=JSON.parse(n);Array.isArray(i)&&(t=i)}catch{const i=[],s=n.split(/[\r\n]+/).map(r=>r.trim()).filter(Boolean);for(const r of s){const o=r.match(/(https?:\/\/[^\s"']+)/gi);o&&i.push(...o)}if(i.length)t=i;else{const r=/(https?:\/\/[^\s"']+\.(?:jpg|jpeg|png|webp|gif))/gi,o=n.match(r);o&&(t=o)}}return t}function M4(e,t){const n=new KM;n.background=new re(328976),n.fog=new fd(328976,.002);const i=new Gn(75,window.innerWidth/window.innerHeight,.1,1e3);i.position.set(0,0,80);const s=new lA({antialias:!0,alpha:!0});s.setSize(window.innerWidth,window.innerHeight),s.setPixelRatio(window.devicePixelRatio),e.appendChild(s.domElement);const r=new $w(i,s.domElement);r.enableDamping=!0,r.dampingFactor=.05;const o=new uS(16777215,.5);n.add(o);const a=new Cm(16766720,2,100);a.position.set(0,20,20),n.add(a);const l=new oo,c=new Cm(16777215,2,50);c.position.set(0,t/2+2,0),l.add(c);const u=new Ac(2,32,32),h=new so({emissive:16776960,emissiveIntensity:2,color:16776960,roughness:.2,metalness:.8}),f=new li(u,h);return f.position.set(0,t/2+2,0),l.add(f),n.add(l),{scene:n,camera:i,renderer:s,controls:r,group:l}}function S4(e,t){const n=(bt,te)=>Math.sqrt((bt.x-te.x)**2+(bt.y-te.y)**2+(bt.z-te.z)**2),i=e[4],s=e[8],r=e[12],o=e[16],a=e[20],l=e[5],c=e[9],u=e[13],h=e[17],f=e[0],p=.12,_=.16,M=.18;n(s,l)<p;const g=n(r,c)<p,d=n(o,u)<p,S=n(a,h)<p;n(s,l)>_;const T=n(r,c)>_,E=n(o,u)>_,w=n(a,h)>_,R=n(s,l)>M,L=n(r,c)>M,O=n(o,u)>M,v=n(a,h)>M,b=[T,E,w].filter(Boolean).length,U=[g,d,S].filter(Boolean).length,j=[R,L,O,v].filter(Boolean).length,q=n(i,s),V=Math.max(n(l,h),n(f,c)),Q=V>0?q/V:q,$=.28,G=.36,tt=.42,dt=.25,ft=.4,pt=V>0?n(s,r)/V:n(s,r),Bt=V>0?n(r,o)/V:n(r,o),qt=V>0?n(o,a)/V:n(o,a),pe=Math.min(pt,Bt,qt);let ie=t,nt=!1,ot=!1;ie?(Q>G||U>=2)&&(ie=!1,ot=!0):b===3&&Q<$&&(ie=!0,nt=!0);const Et=!ie&&j===4&&Q>tt&&pe>dt&&Q>ft;return{isPinching:ie,pinchStart:nt,pinchEnd:ot,isHandClosed:!ie&&!Et,isHandOpen:Et}}function y4(e,t,n,i,s,r,o,a){const l=[new so({color:16711680,roughness:.2,metalness:.8}),new so({color:65280,roughness:.2,metalness:.8}),new so({color:16766720,roughness:.2,metalness:.9}),new so({color:12632256,roughness:.2,metalness:.9}),new so({color:255,roughness:.2,metalness:.8})],c=o.map(h=>new dd({map:d4(h),transparent:!0,opacity:.9})),u={sphere:new Ac(.5,16,16),cube:new Bo(.8,.8,.8),triangle:new _d(.6)};for(let h=0;h<n;h++){const f=h*.5+h/n*Math.PI*20,p=h/n*i-i/2,_=(i/2-p)/i*s,M=Math.cos(f)*_,g=Math.sin(f)*_,d=new B(M,p,g),S=Math.random(),T=Math.random(),E=2*Math.PI*S,w=Math.acos(2*T-1),R=10+Math.random()*r,L=R*Math.sin(w)*Math.cos(E),O=R*Math.sin(w)*Math.sin(E),v=R*Math.cos(w),b=new B(L,O,v),U=Math.random()<.33,j={currentPos:b.clone(),treePos:d,scatterPos:b,velocity:new B(0,0,0),target:b,phase:Math.random()*Math.PI*2,isShape:U};let q;if(j.isShape){const Q=a[Math.floor(Math.random()*a.length)],$=l[Math.floor(Math.random()*l.length)];q=new li(u[Q],$),q.rotation.set(Math.random()*Math.PI,Math.random()*Math.PI,Math.random()*Math.PI)}else{const Q=c[Math.floor(Math.random()*c.length)];q=new G_(Q)}const V=.8+Math.random()*.8;q.scale.set(V,V,V),q.position.copy(j.treePos),e.add(q),j.mesh=q,t.push(j)}}function nh(e,t,n,i,s,r){const a=e?.image,l=a?.naturalWidth??a?.videoWidth??a?.width??0,c=a?.naturalHeight??a?.videoHeight??a?.height??0,u=l>0&&c>0?l/c:1,h=u>=1?5:5*u,f=u>=1?5/u:5,p=new $a(h,f),_=new hd({map:e,side:Ui,transparent:!0}),M=new li(p,_),g=Math.random()*Math.PI*2,d=(Math.random()-.5)*t,S=(t/2-d)/t*(n*.9)+1,T=Math.cos(g)*S,E=Math.sin(g)*S,w=new B(T,d,E),R=m4(i);M.position.copy(w),M.scale.set(.4,.4,.4);const L=new dd({map:p4(),transparent:!0,opacity:0,blending:mh,depthWrite:!1}),O=new G_(L);O.scale.set(15,15,1),O.position.set(0,0,-.1),M.add(O),s.add(M);const v=Jx();r.push({mesh:M,treePos:w,scatterPos:R,targetPos:w.clone(),targetScale:.4,baseWidth:h,baseHeight:f,halo:O,transitionType:_4(),transitionParams:v,transitionDuration:v.duration})}const E4={class:"relative w-full h-full bg-black overflow-hidden"},b4={class:"absolute inset-0 pointer-events-none flex flex-col justify-between p-6 z-10"},T4={class:"grid grid-cols-3 items-start"},A4={class:"flex items-center justify-center"},w4={class:"px-4 py-3 bg-black/30 backdrop-blur-md rounded-xl border border-white/10 text-white text-center"},R4={class:"text-sm"},C4={class:"font-bold"},P4={class:"text-sm mt-1"},L4={class:"font-bold"},D4={class:"pointer-events-auto flex justify-end"},I4={key:0},U4={key:1},N4={class:"pointer-events-auto w-full flex justify-start"},F4={class:"bg-black/30 backdrop-blur-md p-4 rounded-xl border border-white/10 text-white w-full max-w-md"},O4={class:"flex items-center gap-3 flex-nowrap"},B4={key:0,class:"absolute inset-0 flex items-center justify-center bg-black/80 z-50 p-4 pointer-events-auto"},k4={class:"bg-gray-900 rounded-xl border border-white/20 p-6 w-full max-w-lg shadow-2xl relative"},z4={class:"flex justify-between items-center"},V4={key:1,class:"absolute inset-0 flex items-center justify-center bg-black z-50"},G4={key:2,class:"absolute inset-0 flex items-center justify-center bg-black z-50"},H4=2e3,fa=70,Bl=25,kl=60,W4={__name:"ChristmasParticleSystem",setup(e){const t=ti(null),n=ti(null),i=ti(!1),s=ti(!0),r=ti(!0),o=Hl(()=>s.value||r.value&&!i.value),a=kv([]),l=ti(!1),c=ti(!1),u=ti(""),h=ti(null),f=ti(!0),p=ti(!1),_=ti(!1),M=Hl(()=>_.value?"捏合":f.value?"握拳":p.value?"张手":"中性"),g=Hl(()=>_.value?"粒子扩散（捏合）":f.value?"圣诞树聚合":p.value?"粒子扩散":"圣诞树聚合");let d,S,T,E,w=null,R=-1,L=null,O=!1,v=.002,b=new oo,U=null,j=null,q=!1,V=null;const Q=[];async function $(){r.value=!0,i.value=!1;try{const z=await cr.forVisionTasks("https://unpkg.com/@mediapipe/tasks-vision@0.10.0/wasm");w=await Cn.createFromOptions(z,{baseOptions:{modelAssetPath:"https://storage.googleapis.com/mediapipe-models/hand_landmarker/hand_landmarker/float16/1/hand_landmarker.task",delegate:"GPU"},runningMode:"VIDEO",numHands:1}),await G(),r.value=!1}catch{i.value=!0,r.value=!1}}async function G(){i.value=!1,r.value=!0,U&&(U.getTracks().forEach(z=>z.stop()),U=null);try{const z=await navigator.mediaDevices.getUserMedia({video:!0}),N=n.value;if(!N){z.getTracks().forEach(I=>I.stop()),r.value=!1;return}U=z,N.srcObject=z,N.play?.().catch(()=>{}),await new Promise(I=>{if(N.readyState>=2){I();return}const A=setTimeout(I,2e3);N.addEventListener("loadeddata",()=>{clearTimeout(A),I()},{once:!0})}),q||(q=!0,tt()),r.value=!1}catch{i.value=!0,r.value=!1}}async function tt(){if(n.value&&w){let z=performance.now();if(n.value.currentTime!==R){R=n.value.currentTime;const N=w.detectForVideo(n.value,z);dt(N)}}j=requestAnimationFrame(tt)}function dt(z){if(z.landmarks&&z.landmarks.length>0){const N=z.landmarks[0],I=S4(N,O);_.value=I.isPinching,f.value=I.isHandClosed,p.value=I.isHandOpen,O=I.isPinching,I.pinchStart&&ft(),I.pinchEnd&&pt()}else f.value=!0,p.value=!1,_.value=!1,O=!1,O&&pt()}function ft(){if(!f.value&&a.value.length>0&&!V){const z=a.value[Math.floor(Math.random()*a.value.length)];V=z,V.transitionParams||(V.transitionParams=Jx()),(V.transitionType===void 0||V.transitionType===null)&&(V.transitionType=1+Math.floor(Math.random()*6)),V.transitionDuration=V.transitionDuration||V.transitionParams?.duration||1,V.originalPos=z.mesh.position.clone();const N=40,I=new B(0,0,-N);I.applyQuaternion(S.quaternion),I.add(S.position),V.targetPos=I,V.targetQuat=S.quaternion.clone();const A=S.fov*Math.PI/180,rt=2*N*Math.tan(A/2),it=rt*S.aspect,et=rt*.7,st=it*.7,x=V.baseHeight||5,m=V.baseWidth||5,P=Math.min(et/x,st/m);V.targetScale=P,V.zoomStartTime=Date.now(),V.mesh.renderOrder=9999,V.mesh.material.depthTest=!1,V.halo&&(V.halo.renderOrder=9998,V.halo.material.depthTest=!1,V.halo.material.opacity=.8)}}function pt(){V&&(V.mesh.renderOrder=0,V.mesh.material.depthTest=!0,V.halo&&(V.halo.renderOrder=0,V.halo.material.depthTest=!0,V.halo.material.opacity=0),V.targetPos=V.treePos.clone(),V.targetScale=.4,V.targetQuat=null,V=null)}function Bt(){const z=M4(t.value,fa);d=z.scene,S=z.camera,T=z.renderer,E=z.controls,b=z.group,qt(),pe(),nt(),window.addEventListener("resize",ot),s.value=!1}function qt(){y4(b,Q,H4,fa,Bl,kl,u4,h4)}function pe(){c4.forEach(z=>{nh(f4(z.color,z.text),fa,Bl,kl,b,a.value)})}function ie(z){nh(z,fa,Bl,kl,b,a.value)}function nt(){L=requestAnimationFrame(nt);const z=Date.now()*.001;f.value&&!_.value?(Q.forEach(I=>I.target=I.treePos),b.rotation.y+=.005):p.value&&!_.value?(Q.forEach(I=>I.target=I.scatterPos),b.rotation.y+=v*5):_.value&&Q.forEach(I=>I.target=I.scatterPos),Q.forEach(I=>{I.mesh.position.lerp(I.target,.05),(p.value&&!f.value||_.value)&&(I.mesh.position.y+=Math.sin(z+I.mesh.position.x)*.02),I.isShape&&(I.mesh.rotation.x+=.01,I.mesh.rotation.y+=.01)}),b.updateMatrixWorld();const N=S.position.clone();b.worldToLocal(N),a.value.forEach(I=>{if(I===V){const x=new B(0,0,-40);x.applyQuaternion(S.quaternion),x.add(S.position);const m=(Date.now()-I.zoomStartTime)/1e3,P=I.transitionDuration||1,W=Math.min(m/P,1),J=g4(I.transitionType,W,I.mesh.id,I.transitionParams||{}),H=new B(1,0,0).applyQuaternion(S.quaternion),xt=new B(0,1,0).applyQuaternion(S.quaternion),ct=new B(0,0,-1).applyQuaternion(S.quaternion);x.addScaledVector(H,J.x),x.addScaledVector(xt,J.y),x.addScaledVector(ct,J.z),b.worldToLocal(x),I.targetPos.copy(x),I.targetQuat.copy(S.quaternion)}else p.value||_.value?I.targetPos.copy(I.scatterPos):I.targetPos.copy(I.treePos);const A=I===V?.12:.05;I.mesh.position.lerp(I.targetPos,A);const rt=I.mesh.scale.x;let it=I.targetScale||1;if(I===V&&I.transitionParams){const x=(Date.now()-I.zoomStartTime)/1e3,m=I.transitionDuration||1,P=Math.min(x/m,1),W=I.transitionParams.scaleOvershoot||0,J=I.transitionParams.oscFreq||0;it=it*(1+W*(1-P)*Math.sin(P*Math.PI*J))}const et=I===V?.12:.05,st=cf.lerp(rt,it,et);if(I.mesh.scale.set(st,st,st),I.targetQuat){const x=new _s;b.getWorldQuaternion(x);const m=x.clone().invert().multiply(I.targetQuat);if(I===V&&I.transitionParams){const P=(Date.now()-I.zoomStartTime)/1e3,W=I.transitionDuration||1,H=1-Math.min(P/W,1),xt=new Si((I.transitionParams.tiltX||0)*H,(I.transitionParams.tiltY||0)*H,(I.transitionParams.roll||0)*H),ct=new _s().setFromEuler(xt);m.multiply(ct)}I.mesh.quaternion.slerp(m,.1)}else{const x=new mn;x.position.copy(I.mesh.position),x.lookAt(N),I.mesh.quaternion.slerp(x.quaternion,.1)}if(I.halo){const x=x4(z);I.halo.scale.set(x,x,1)}if(I===V&&I.mesh.material&&"opacity"in I.mesh.material){const x=(Date.now()-I.zoomStartTime)/1e3,m=I.transitionDuration||1,P=Math.min(x/m,1);I.mesh.material.opacity=cf.lerp(I.mesh.material.opacity??1,.25+P*.75,.2)}(p.value||_.value)&&I!==V&&(I.mesh.position.y+=Math.sin(z+I.mesh.position.x)*.02)}),E.update(),T.render(d,S)}function ot(){S.aspect=window.innerWidth/window.innerHeight,S.updateProjectionMatrix(),T.setSize(window.innerWidth,window.innerHeight)}function Et(z){const N=z.target.files;if(!N||N.length===0){console.log("No files selected");return}console.log(`Processing ${N.length} files...`);for(let I=0;I<N.length;I++){const A=N[I],rt=new FileReader;rt.onload=it=>{const et=it.target.result;new Am().load(et,x=>{console.log("Texture loaded successfully"),x.colorSpace=Ln,nh(x,fa,Bl,kl,b,a.value)},void 0,x=>{console.error("Error loading texture:",x)})},rt.readAsDataURL(A)}}function Xt(){c.value=!0,u.value=""}function bt(){c.value=!1}function te(){h.value&&(h.value.value="",h.value.click())}function C(z){const N=z.target.files&&z.target.files[0];if(!N)return;const I=new FileReader;I.onload=A=>{const rt=A.target.result;u.value=typeof rt=="string"?rt:""},I.readAsText(N,"utf-8")}function D(){if(!u.value.trim())return;let z=v4(u.value);if(z.length>0){console.log(`Importing ${z.length} images...`);const N=new Am;N.setCrossOrigin("anonymous"),z.forEach(I=>{N.load(I,A=>{A.colorSpace=Ln,ie(A)},void 0,A=>{console.error("Failed to load image:",I,A),og("error","图片加载失败")})}),c.value=!1}else og("error","未找到有效的图片链接，请检查 TXT/JSON 格式")}function Y(){document.fullscreenElement?document.exitFullscreen&&(document.exitFullscreen(),l.value=!1):(document.documentElement.requestFullscreen(),l.value=!0)}return Hg(()=>{Bt(),$()}),Kf(()=>{cancelAnimationFrame(L),j&&cancelAnimationFrame(j),j=null,q=!1,window.removeEventListener("resize",ot);const z=n.value;U&&(U.getTracks().forEach(N=>N.stop()),U=null),z&&(z.srcObject=null)}),(z,N)=>(Us(),Ir("div",E4,[Vt("div",{ref_key:"container",ref:t,class:"absolute inset-0 z-0"},null,512),Vt("video",{ref_key:"videoElement",ref:n,class:"absolute bottom-0 right-0 w-32 h-auto opacity-50 z-50 pointer-events-none m-4",autoplay:"",playsinline:"",muted:"",style:{transform:"scaleX(-1)"}},null,512),Vt("div",b4,[Vt("div",T4,[N[3]||(N[3]=Vt("div",{class:"bg-black/30 backdrop-blur-md p-4 rounded-xl border border-white/10 text-white"},[Vt("h1",{class:"text-2xl font-bold bg-gradient-to-r from-red-500 to-green-500 bg-clip-text text-transparent"},"🎄 圣诞粒子交互系统"),Vt("p",{class:"text-sm text-gray-300 mt-1"},"沉浸式圣诞粒子交互体验"),Vt("div",{class:"mt-2 text-xs space-y-1 text-gray-400"},[Vt("p",null,"✊ 握拳：聚合圣诞树"),Vt("p",null,"🖐 张手：粒子扩散旋转"),Vt("p",null,"👌 捏合：放大查看照片")])],-1)),Vt("div",A4,[Vt("div",w4,[Vt("div",R4,[N[1]||(N[1]=Vt("span",{class:"text-gray-300"},"手势：",-1)),Vt("span",C4,ih(M.value),1)]),Vt("div",P4,[N[2]||(N[2]=Vt("span",{class:"text-gray-300"},"粒子：",-1)),Vt("span",L4,ih(g.value),1)])])]),Vt("div",D4,[Vt("button",{onClick:Y,class:"p-3 bg-white/10 hover:bg-white/20 rounded-full backdrop-blur transition-all text-white"},[l.value?(Us(),Ir("span",U4,"↙ 退出")):(Us(),Ir("span",I4,"⛶ 全屏"))])])]),Vt("div",N4,[Vt("div",F4,[N[4]||(N[4]=Vt("label",{class:"block text-sm font-medium mb-2"},"📄 文档导入 / 📸 上传照片",-1)),Vt("div",O4,[Vt("button",{onClick:Xt,class:"px-3 py-2 rounded-lg bg-white/10 hover:bg-white/20 text-white text-sm whitespace-nowrap"},"导入文档"),Vt("input",{type:"file",multiple:"",accept:"image/*",onChange:Et,class:"block w-full text-sm text-gray-400 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-red-600 file:text-white hover:file:bg-red-700 cursor-pointer"},null,32)]),N[5]||(N[5]=Vt("p",{class:"text-xs text-gray-500 mt-2"},"支持粘贴 JSON/TXT 文档或直接上传图片。捏合手势放大查看。",-1))])])]),c.value?(Us(),Ir("div",B4,[Vt("div",k4,[Vt("button",{onClick:bt,class:"absolute top-4 right-4 text-gray-500 hover:text-white"},"✕"),N[6]||(N[6]=Vt("h2",{class:"text-xl font-bold text-white mb-2"},"📄 从文档导入照片",-1)),N[7]||(N[7]=Vt("p",{class:"text-gray-400 text-xs mb-4"},[no(" 请粘贴包含图片链接的文本或 JSON 数组。"),Vt("br"),no(" 示例: "),Vt("code",null,'["https://...", "https://..."]')],-1)),Jv(Vt("textarea",{"onUpdate:modelValue":N[0]||(N[0]=I=>u.value=I),class:"w-full h-40 bg-black/50 border border-gray-700 rounded-lg p-3 text-white font-mono text-xs focus:border-red-500 outline-none resize-none mb-4",placeholder:"在此粘贴内容..."},null,512),[[b3,u.value]]),Vt("div",z4,[Vt("button",{onClick:te,class:"text-xs text-blue-400 hover:text-blue-300 underline"}," 选择示例文件 "),Vt("input",{ref_key:"docFileInput",ref:h,type:"file",accept:".json,.txt",class:"hidden",onChange:C},null,544),Vt("button",{onClick:D,class:"px-6 py-2 rounded-lg bg-gradient-to-r from-red-600 to-green-600 hover:from-red-500 hover:to-green-500 text-white text-sm font-bold shadow-lg transition-transform active:scale-95"}," 确认导入 ")])])])):uu("",!0),o.value?(Us(),Ir("div",V4,[...N[8]||(N[8]=[Vt("div",{class:"text-center"},[Vt("div",{class:"animate-spin rounded-full h-12 w-12 border-b-2 border-white mx-auto mb-4"}),Vt("p",{class:"text-white"},"正在初始化视觉引擎..."),Vt("p",{class:"text-xs text-gray-500"},"请允许摄像头权限")],-1)])])):uu("",!0),i.value?(Us(),Ir("div",G4,[Vt("div",{class:"text-center p-8 bg-gray-900/90 backdrop-blur rounded-xl border border-red-500/50 max-w-sm mx-4"},[N[9]||(N[9]=Vt("div",{class:"text-4xl mb-4"},"📷❌",-1)),N[10]||(N[10]=Vt("h2",{class:"text-xl font-bold text-red-500 mb-2"},"无法访问摄像头",-1)),N[11]||(N[11]=Vt("p",{class:"text-gray-300 text-sm mb-6 leading-relaxed"},[no(" 请在浏览器地址栏点击锁图标 🔒"),Vt("br"),no(" 允许网站访问摄像头权限，"),Vt("br"),no(" 然后点击下方按钮重试。 ")],-1)),Vt("button",{onClick:G,class:"px-6 py-2 bg-gradient-to-r from-red-600 to-red-700 hover:from-red-500 hover:to-red-600 rounded-full text-white text-sm font-medium transition-all shadow-lg shadow-red-900/20"}," 重试连接 ")])])):uu("",!0)]))}},X4={__name:"App",setup(e){return(t,n)=>(Us(),a_(W4))}};w3(X4).mount("#app");
