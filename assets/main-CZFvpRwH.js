var Io=Object.defineProperty;var Ca=e=>{throw TypeError(e)};var Do=(e,t,r)=>t in e?Io(e,t,{enumerable:!0,configurable:!0,writable:!0,value:r}):e[t]=r;var Ie=(e,t,r)=>Do(e,typeof t!="symbol"?t+"":t,r),An=(e,t,r)=>t.has(e)||Ca("Cannot "+r);var u=(e,t,r)=>(An(e,t,"read from private field"),r?r.call(e):t.get(e)),j=(e,t,r)=>t.has(e)?Ca("Cannot add the same private member more than once"):t instanceof WeakSet?t.add(e):t.set(e,r),D=(e,t,r,n)=>(An(e,t,"write to private field"),n?n.call(e,r):t.set(e,r),r),B=(e,t,r)=>(An(e,t,"access private method"),r);(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const a of document.querySelectorAll('link[rel="modulepreload"]'))n(a);new MutationObserver(a=>{for(const o of a)if(o.type==="childList")for(const i of o.addedNodes)i.tagName==="LINK"&&i.rel==="modulepreload"&&n(i)}).observe(document,{childList:!0,subtree:!0});function r(a){const o={};return a.integrity&&(o.integrity=a.integrity),a.referrerPolicy&&(o.referrerPolicy=a.referrerPolicy),a.crossOrigin==="use-credentials"?o.credentials="include":a.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function n(a){if(a.ep)return;a.ep=!0;const o=r(a);fetch(a.href,o)}})();const ei=!1;var oa=Array.isArray,Ro=Array.prototype.indexOf,dn=Array.prototype.includes,xn=Array.from,jo=Object.defineProperty,Pt=Object.getOwnPropertyDescriptor,ti=Object.getOwnPropertyDescriptors,Fo=Object.prototype,zo=Array.prototype,sa=Object.getPrototypeOf,Ta=Object.isExtensible;function yr(e){return typeof e=="function"}const Oo=()=>{};function Vo(e){return e()}function On(e){for(var t=0;t<e.length;t++)e[t]()}function ri(){var e,t,r=new Promise((n,a)=>{e=n,t=a});return{promise:r,resolve:e,reject:t}}function Ho(e,t){if(Array.isArray(e))return e;if(!(Symbol.iterator in e))return Array.from(e);const r=[];for(const n of e)if(r.push(n),r.length===t)break;return r}const me=2,lr=4,qr=8,la=1<<24,Xe=16,Be=32,ht=64,Vn=128,Ue=512,ve=1024,he=2048,qe=4096,Se=8192,Fe=16384,vr=32768,Hn=1<<25,At=65536,cn=1<<17,Uo=1<<18,hr=1<<19,ni=1<<20,nt=1<<25,qt=65536,fn=1<<21,er=1<<22,Mt=1<<23,it=Symbol("$state"),ai=Symbol("legacy props"),qo=Symbol(""),rn=Symbol("attributes"),Un=Symbol("class"),qn=Symbol("style"),Pr=Symbol("text"),nn=Symbol("form reset"),Br=new class extends Error{constructor(){super(...arguments);Ie(this,"name","StaleReactionError");Ie(this,"message","The reaction that called `getAbortSignal()` was re-run or destroyed")}};var Qa;const da=!!((Qa=globalThis.document)!=null&&Qa.contentType)&&globalThis.document.contentType.includes("xml");function Bo(e){throw new Error("https://svelte.dev/e/lifecycle_outside_component")}function Wo(){throw new Error("https://svelte.dev/e/async_derived_orphan")}function Go(e,t,r){throw new Error("https://svelte.dev/e/each_key_duplicate")}function Ko(e){throw new Error("https://svelte.dev/e/effect_in_teardown")}function Yo(){throw new Error("https://svelte.dev/e/effect_in_unowned_derived")}function Qo(e){throw new Error("https://svelte.dev/e/effect_orphan")}function Xo(){throw new Error("https://svelte.dev/e/effect_update_depth_exceeded")}function Zo(e){throw new Error("https://svelte.dev/e/props_invalid_value")}function Jo(){throw new Error("https://svelte.dev/e/state_descriptors_fixed")}function es(){throw new Error("https://svelte.dev/e/state_prototype_fixed")}function ts(){throw new Error("https://svelte.dev/e/state_unsafe_mutation")}function rs(){throw new Error("https://svelte.dev/e/svelte_boundary_reset_onerror")}const ns=1,as=2,ii=4,is=8,os=16,ss=1,ls=2,oi=4,ds=8,cs=16,fs=1,us=2,ue=Symbol("uninitialized"),si="http://www.w3.org/1999/xhtml",vs="http://www.w3.org/2000/svg",hs="@attach";function ps(){console.warn("https://svelte.dev/e/derived_inert")}function gs(){console.warn("https://svelte.dev/e/select_multiple_invalid_value")}function ms(){console.warn("https://svelte.dev/e/svelte_boundary_reset_noop")}function li(e){return e===this.v}function bs(e,t){return e!=e?t==t:e!==t||e!==null&&typeof e=="object"||typeof e=="function"}function di(e){return!bs(e,this.v)}let pr=!1,xs=!1;function _s(){pr=!0}let ne=null;function dr(e){ne=e}function Ct(e,t=!1,r){ne={p:ne,i:!1,c:null,e:null,s:e,x:null,r:F,l:pr&&!t?{s:null,u:null,$:[]}:null}}function Tt(e){var t=ne,r=t.e;if(r!==null){t.e=null;for(var n of r)Li(n)}return t.i=!0,ne=t.p,{}}function Wr(){return!pr||ne!==null&&ne.l===null}let It=[];function ci(){var e=It;It=[],On(e)}function at(e){if(It.length===0&&!Lr){var t=It;queueMicrotask(()=>{t===It&&ci()})}It.push(e)}function ws(){for(;It.length>0;)ci()}function fi(e){var t=F;if(t===null)return U.f|=Mt,e;if((t.f&vr)===0&&(t.f&lr)===0)throw e;St(e,t)}function St(e,t){if(!(t!==null&&(t.f&Fe)!==0)){for(;t!==null;){if((t.f&Vn)!==0){if((t.f&vr)===0)throw e;try{t.b.error(e);return}catch(r){e=r}}t=t.parent}throw e}}const ys=-7169;function le(e,t){e.f=e.f&ys|t}function ca(e){(e.f&Ue)!==0||e.deps===null?le(e,ve):le(e,qe)}function ui(e){if(e!==null)for(const t of e)(t.f&me)===0||(t.f&qt)===0||(t.f^=qt,ui(t.deps))}function vi(e,t,r){(e.f&he)!==0?t.add(e):(e.f&qe)!==0&&r.add(e),ui(e.deps),le(e,ve)}let en=!1;function ks(e){var t=en;try{return en=!1,[e(),en]}finally{en=t}}function $s(e,t){if(t){const r=document.body;e.autofocus=!0,at(()=>{document.activeElement===r&&e.focus()})}}let La=!1;function Ss(){La||(La=!0,document.addEventListener("reset",e=>{Promise.resolve().then(()=>{var t;if(!e.defaultPrevented)for(const r of e.target.elements)(t=r[nn])==null||t.call(r)})},{capture:!0}))}function gr(e){var t=U,r=F;We(null),Le(null);try{return e()}finally{We(t),Le(r)}}function hi(e,t,r,n=r){e.addEventListener(t,()=>gr(r));const a=e[nn];a?e[nn]=()=>{a(),n(!0)}:e[nn]=()=>n(!0),Ss()}function Ps(e){let t=0,r=Et(0),n;return()=>{ha()&&(h(r),Kr(()=>(t===0&&(n=se(()=>e(()=>Nr(r)))),t+=1,()=>{at(()=>{t-=1,t===0&&(n==null||n(),n=void 0,Nr(r))})})))}}var Ms=At|hr;function As(e,t,r,n){new Es(e,t,r,n)}var Oe,ia,Ve,jt,Ae,He,$e,Re,dt,Ft,kt,tr,zr,Or,ct,gn,ae,Cs,Ts,Bn,Ls,Wn,an,on,Gn,Kn;class Es{constructor(t,r,n,a){j(this,ae);Ie(this,"parent");Ie(this,"is_pending",!1);Ie(this,"transform_error");j(this,Oe);j(this,ia,null);j(this,Ve);j(this,jt);j(this,Ae);j(this,He,null);j(this,$e,null);j(this,Re,null);j(this,dt,null);j(this,Ft,0);j(this,kt,0);j(this,tr,!1);j(this,zr,new Set);j(this,Or,new Set);j(this,ct,null);j(this,gn,Ps(()=>(D(this,ct,Et(u(this,Ft))),()=>{D(this,ct,null)})));var o;D(this,Oe,t),D(this,Ve,r),D(this,jt,i=>{var s=F;s.b=this,s.f|=Vn,n(i)}),this.parent=F.b,this.transform_error=a??((o=this.parent)==null?void 0:o.transform_error)??(i=>i),D(this,Ae,Yr(()=>{B(this,ae,Wn).call(this)},Ms))}defer_effect(t){vi(t,u(this,zr),u(this,Or))}is_rendered(){return!this.is_pending&&(!this.parent||this.parent.is_rendered())}has_pending_snippet(){return!!u(this,Ve).pending}update_pending_count(t,r){B(this,ae,Gn).call(this,t,r),D(this,Ft,u(this,Ft)+t),!(!u(this,ct)||u(this,tr))&&(D(this,tr,!0),at(()=>{D(this,tr,!1),u(this,ct)&&fr(u(this,ct),u(this,Ft))}))}get_effect_pending(){return u(this,gn).call(this),h(u(this,ct))}error(t){if(!u(this,Ve).onerror&&!u(this,Ve).failed)throw t;T!=null&&T.is_fork?(u(this,He)&&T.skip_effect(u(this,He)),u(this,$e)&&T.skip_effect(u(this,$e)),u(this,Re)&&T.skip_effect(u(this,Re)),T.oncommit(()=>{B(this,ae,Kn).call(this,t)})):B(this,ae,Kn).call(this,t)}}Oe=new WeakMap,ia=new WeakMap,Ve=new WeakMap,jt=new WeakMap,Ae=new WeakMap,He=new WeakMap,$e=new WeakMap,Re=new WeakMap,dt=new WeakMap,Ft=new WeakMap,kt=new WeakMap,tr=new WeakMap,zr=new WeakMap,Or=new WeakMap,ct=new WeakMap,gn=new WeakMap,ae=new WeakSet,Cs=function(){try{D(this,He,Te(()=>u(this,jt).call(this,u(this,Oe))))}catch(t){this.error(t)}},Ts=function(t){const r=u(this,Ve).failed,{reset:n,invoke_onerror:a}=B(this,ae,Bn).call(this,t);at(a),r&&D(this,Re,Te(()=>{r(u(this,Oe),()=>t,()=>n)}))},Bn=function(t){var r=!1,n=!1;const a=()=>{if(r){ms();return}r=!0,n&&rs(),u(this,Re)!==null&&Ht(u(this,Re),()=>{D(this,Re,null)}),B(this,ae,on).call(this,()=>{B(this,ae,Wn).call(this)})};return{reset:a,invoke_onerror:()=>{var i,s;try{n=!0,(s=(i=u(this,Ve)).onerror)==null||s.call(i,t,a),n=!1}catch(l){St(l,u(this,Ae)&&u(this,Ae).parent)}}}},Ls=function(){const t=u(this,Ve).pending;t&&(this.is_pending=!0,D(this,$e,Te(()=>t(u(this,Oe)))),at(()=>{var r=D(this,dt,document.createDocumentFragment()),n=vt();r.append(n),D(this,He,B(this,ae,on).call(this,()=>Te(()=>u(this,jt).call(this,n)))),u(this,kt)===0&&(u(this,Oe).before(r),D(this,dt,null),Ht(u(this,$e),()=>{D(this,$e,null)}),B(this,ae,an).call(this,T))}))},Wn=function(){try{if(this.is_pending=this.has_pending_snippet(),D(this,kt,0),D(this,Ft,0),D(this,He,Te(()=>{u(this,jt).call(this,u(this,Oe))})),u(this,kt)>0){var t=D(this,dt,document.createDocumentFragment());ga(u(this,He),t);const r=u(this,Ve).pending;D(this,$e,Te(()=>r(u(this,Oe))))}else B(this,ae,an).call(this,T)}catch(r){this.error(r)}},an=function(t){this.is_pending=!1,t.transfer_effects(u(this,zr),u(this,Or))},on=function(t){var r=F,n=U,a=ne;Le(u(this,Ae)),We(u(this,Ae)),dr(u(this,Ae).ctx);try{return Bt.ensure(),t()}catch(o){return fi(o),null}finally{Le(r),We(n),dr(a)}},Gn=function(t,r){var n;if(!this.has_pending_snippet()){this.parent&&B(n=this.parent,ae,Gn).call(n,t,r);return}D(this,kt,u(this,kt)+t),u(this,kt)===0&&(B(this,ae,an).call(this,r),u(this,$e)&&Ht(u(this,$e),()=>{D(this,$e,null)}),u(this,dt)&&(u(this,Oe).before(u(this,dt)),D(this,dt,null)))},Kn=function(t){u(this,He)&&(we(u(this,He)),D(this,He,null)),u(this,$e)&&(we(u(this,$e)),D(this,$e,null)),u(this,Re)&&(we(u(this,Re)),D(this,Re,null));let r=u(this,Ve).failed;const n=a=>{const{reset:o,invoke_onerror:i}=B(this,ae,Bn).call(this,a);i(),r&&D(this,Re,B(this,ae,on).call(this,()=>{try{return Te(()=>{var s=F;s.b=this,s.f|=Vn,r(u(this,Oe),()=>a,()=>o)})}catch(s){return St(s,u(this,Ae).parent),null}}))};at(()=>{var a;try{a=this.transform_error(t)}catch(o){St(o,u(this,Ae)&&u(this,Ae).parent);return}a!==null&&typeof a=="object"&&typeof a.then=="function"?a.then(n,o=>St(o,u(this,Ae)&&u(this,Ae).parent)):n(a)})};function pi(e,t,r,n){const a=Wr()?cr:_n;var o=e.filter(m=>!m.settled),i=t.map(a);if(r.length===0&&o.length===0){n(i);return}var s=F,l=Ns(),d=o.length===1?o[0].promise:o.length>1?Promise.all(o.map(m=>m.promise)):null;function f(m){if((s.f&Fe)===0){l();try{n([...i,...m])}catch(x){St(x,s)}un()}}var v=gi();if(r.length===0){d.then(()=>f([])).finally(v);return}function c(){Promise.all(r.map(m=>Is(m))).then(f).catch(m=>St(m,s)).finally(v)}d?d.then(()=>{l(),c(),un()}):c()}function Ns(){var e=F,t=U,r=ne,n=T;return function(o=!0){Le(e),We(t),dr(r),o&&(e.f&Fe)===0&&(n==null||n.activate(),n==null||n.apply())}}function un(e=!0){Le(null),We(null),dr(null),e&&(T==null||T.deactivate())}function gi(){var e=F,t=e.b,r=T,n=!!(t!=null&&t.is_rendered());return t==null||t.update_pending_count(1,r),r.increment(n,e),()=>{t==null||t.update_pending_count(-1,r),r.decrement(n,e)}}function cr(e){var t=me|he;return F!==null&&(F.f|=hr),{ctx:ne,deps:null,effects:null,equals:li,f:t,fn:e,reactions:null,rv:0,v:ue,wv:0,parent:F,ac:null}}const Mr=Symbol("obsolete");function Is(e,t,r){let n=F;n===null&&Wo();var a=void 0,o=Et(ue),i=!U,s=new Set;return Ys(()=>{var m,x;var l=F,d=ri();a=d.promise;try{Promise.resolve(e()).then(d.resolve,b=>{b!==Br&&d.reject(b)}).finally(un)}catch(b){d.reject(b),un()}var f=T;if(i){if((l.f&vr)!==0)var v=gi();if((m=n.b)!=null&&m.is_rendered())(x=f.async_deriveds.get(l))==null||x.reject(Mr);else for(const b of s.values())b.reject(Mr);s.add(d),f.async_deriveds.set(l,d)}const c=(b,g=void 0)=>{v==null||v(),s.delete(d),g!==Mr&&(f.activate(),g?(o.f|=Mt,fr(o,g)):((o.f&Mt)!==0&&(o.f^=Mt),fr(o,b)),f.deactivate())};d.promise.then(c,b=>c(null,b||"unknown"))}),wn(()=>{for(const l of s)l.reject(Mr)}),new Promise(l=>{function d(f){function v(){f===a?l(o):d(a)}f.then(v,v)}d(a)})}function Ds(e){const t=cr(e);return Oi(t),t}function _n(e){const t=cr(e);return t.equals=di,t}function Rs(e){var t=e.effects;if(t!==null){e.effects=null;for(var r=0;r<t.length;r+=1)we(t[r])}}function fa(e){var t,r=F,n=e.parent;if(!pt&&n!==null&&e.v!==ue&&(n.f&(Fe|Se))!==0)return ps(),e.v;Le(n);try{e.f&=~qt,Rs(e),t=qi(e)}finally{Le(r)}return t}function mi(e){var t=fa(e);if(!e.equals(t)&&(e.wv=Hi(),(!(T!=null&&T.is_fork)||e.deps===null)&&(T!==null?(T.capture(e,t,!0),Tr==null||Tr.capture(e,t,!0)):e.v=t,e.deps===null))){le(e,ve);return}pt||(_e!==null?(ha()||T!=null&&T.is_fork)&&_e.set(e,t):ca(e))}function js(e){var t;if(e.effects!==null)for(const r of e.effects)(r.teardown||r.ac)&&((t=r.teardown)==null||t.call(r),r.ac!==null&&gr(()=>{r.ac.abort(Br),r.ac=null}),r.fn!==null&&(r.teardown=Oo),Dr(r,0),pa(r))}function bi(e){if(e.effects!==null)for(const t of e.effects)t.teardown&&t.fn!==null&&Wt(t)}let En=null,Qt=null,T=null,Tr=null,_e=null,Yn=null,Lr=!1,Cn=!1,Zt=null,sn=null;var Na=0;let Fs=1;var rr,$t,zt,nr,ar,ir,ft,or,Ee,Vr,ut,Ye,et,sr,Ot,X,Qn,Ar,Xn,xi,_i,Xt,zs,Er;const mn=class mn{constructor(){j(this,X);Ie(this,"id",Fs++);j(this,rr,!1);Ie(this,"linked",!0);j(this,$t,null);j(this,zt,null);Ie(this,"async_deriveds",new Map);Ie(this,"current",new Map);Ie(this,"previous",new Map);j(this,nr,new Set);j(this,ar,new Set);j(this,ir,0);j(this,ft,new Map);j(this,or,null);j(this,Ee,[]);j(this,Vr,[]);j(this,ut,new Set);j(this,Ye,new Set);j(this,et,new Map);j(this,sr,new Set);Ie(this,"is_fork",!1);j(this,Ot,!1);Qt===null?En=Qt=this:(D(Qt,zt,this),D(this,$t,Qt)),Qt=this}skip_effect(t){u(this,et).has(t)||u(this,et).set(t,{d:[],m:[]}),u(this,sr).delete(t)}unskip_effect(t,r=n=>this.schedule(n)){var n=u(this,et).get(t);if(n){u(this,et).delete(t);for(var a of n.d)le(a,he),r(a);for(a of n.m)le(a,qe),r(a)}u(this,sr).add(t)}capture(t,r,n=!1){t.v!==ue&&!this.previous.has(t)&&this.previous.set(t,t.v),(t.f&Mt)===0&&(this.current.set(t,[r,n]),_e==null||_e.set(t,r)),this.is_fork||(t.v=r)}activate(){T=this}deactivate(){T=null,_e=null}flush(){try{Cn=!0,T=this,B(this,X,Ar).call(this)}finally{Na=0,Yn=null,Zt=null,sn=null,Cn=!1,T=null,_e=null,ot.clear()}}discard(){var t;for(const r of u(this,ar))r(this);u(this,ar).clear();for(const r of this.async_deriveds.values())r.reject(Mr);B(this,X,Er).call(this),(t=u(this,or))==null||t.resolve()}register_created_effect(t){u(this,Vr).push(t)}increment(t,r){if(D(this,ir,u(this,ir)+1),t){let n=u(this,ft).get(r)??0;u(this,ft).set(r,n+1)}}decrement(t,r){if(D(this,ir,u(this,ir)-1),t){let n=u(this,ft).get(r)??0;n===1?u(this,ft).delete(r):u(this,ft).set(r,n-1)}u(this,Ot)||(D(this,Ot,!0),at(()=>{D(this,Ot,!1),this.linked&&this.flush()}))}transfer_effects(t,r){for(const n of t)u(this,ut).add(n);for(const n of r)u(this,Ye).add(n);t.clear(),r.clear()}oncommit(t){u(this,nr).add(t)}ondiscard(t){u(this,ar).add(t)}settled(){return(u(this,or)??D(this,or,ri())).promise}static ensure(){if(T===null){const t=T=new mn;!Cn&&!Lr&&at(()=>{u(t,rr)||t.flush()})}return T}apply(){{_e=null;return}}schedule(t){var a;if(Yn=t,(a=t.b)!=null&&a.is_pending&&(t.f&(lr|qr|la))!==0&&(t.f&vr)===0){t.b.defer_effect(t);return}for(var r=t;r.parent!==null;){r=r.parent;var n=r.f;if(Zt!==null&&r===F&&(U===null||(U.f&me)===0))return;if((n&(ht|Be))!==0){if((n&ve)===0)return;r.f^=ve}}u(this,Ee).push(r)}};rr=new WeakMap,$t=new WeakMap,zt=new WeakMap,nr=new WeakMap,ar=new WeakMap,ir=new WeakMap,ft=new WeakMap,or=new WeakMap,Ee=new WeakMap,Vr=new WeakMap,ut=new WeakMap,Ye=new WeakMap,et=new WeakMap,sr=new WeakMap,Ot=new WeakMap,X=new WeakSet,Qn=function(){if(this.is_fork)return!0;for(const n of u(this,ft).keys()){for(var t=n,r=!1;t.parent!==null;){if(u(this,et).has(t)){r=!0;break}t=t.parent}if(!r)return!0}return!1},Ar=function(){var l,d,f,v;D(this,rr,!0),Na++>1e3&&(B(this,X,Er).call(this),Vs());for(const c of u(this,ut))u(this,Ye).delete(c),le(c,he),this.schedule(c);for(const c of u(this,Ye))le(c,qe),this.schedule(c);const t=u(this,Ee);D(this,Ee,[]),this.apply();var r=Zt=[],n=[],a=sn=[];for(const c of t)try{B(this,X,Xn).call(this,c,r,n)}catch(m){throw ki(c),B(this,X,Qn).call(this)||this.discard(),m}if(T=null,a.length>0){var o=mn.ensure();for(const c of a)o.schedule(c)}if(Zt=null,sn=null,B(this,X,Qn).call(this)){B(this,X,Xt).call(this,n),B(this,X,Xt).call(this,r);for(const[c,m]of u(this,et))yi(c,m);a.length>0&&B(l=T,X,Ar).call(l);return}const i=B(this,X,xi).call(this);if(i){B(this,X,Xt).call(this,n),B(this,X,Xt).call(this,r),B(d=i,X,_i).call(d,this);return}u(this,ut).clear(),u(this,Ye).clear();for(const c of u(this,nr))c(this);u(this,nr).clear(),Tr=this,Ia(n),Ia(r),Tr=null,(f=u(this,or))==null||f.resolve();var s=T;if(u(this,ir)===0&&(u(this,Ee).length===0||s!==null)&&B(this,X,Er).call(this),u(this,Ee).length>0)if(s!==null){const c=s;u(c,Ee).push(...u(this,Ee).filter(m=>!u(c,Ee).includes(m)))}else s=this;s!==null&&(ot.clear(),B(v=s,X,Ar).call(v))},Xn=function(t,r,n){t.f^=ve;for(var a=t.first;a!==null;){var o=a.f,i=(o&(Be|ht))!==0,s=i&&(o&ve)!==0,l=s||(o&Se)!==0||u(this,et).has(a);if(!l&&a.fn!==null){i?a.f^=ve:(o&lr)!==0?r.push(a):mr(a)&&((o&Xe)!==0&&u(this,Ye).add(a),Wt(a));var d=a.first;if(d!==null){a=d;continue}}for(;a!==null;){var f=a.next;if(f!==null){a=f;break}a=a.parent}}},xi=function(){for(var t=u(this,$t);t!==null;){if(!t.is_fork){for(const[r,[,n]]of this.current)if(t.current.has(r)&&!n)return t}t=u(t,$t)}return null},_i=function(t){var n;for(const[a,o]of t.current)!this.previous.has(a)&&t.previous.has(a)&&this.previous.set(a,t.previous.get(a)),this.current.set(a,o);for(const[a,o]of t.async_deriveds){const i=this.async_deriveds.get(a);i&&o.promise.then(i.resolve).catch(i.reject)}t.async_deriveds.clear(),this.transfer_effects(u(t,ut),u(t,Ye));const r=a=>{var o=a.reactions;if(o!==null&&!((a.f&me)!==0&&(a.f&(he|qe))===0))for(const l of o){var i=l.f;if((i&me)!==0)r(l);else{var s=l;i&(er|Xe)&&!this.async_deriveds.has(s)&&(u(this,Ye).delete(s),le(s,he),this.schedule(s))}}};for(const a of this.current.keys())r(a);this.oncommit(()=>t.discard()),B(n=t,X,Er).call(n),T=this,B(this,X,Ar).call(this)},Xt=function(t){for(var r=0;r<t.length;r+=1)vi(t[r],u(this,ut),u(this,Ye))},zs=function(){var v;for(let c=En;c!==null;c=u(c,zt)){var t=c.id<this.id,r=[];for(const[m,[x,b]]of this.current){if(c.current.has(m)){var n=c.current.get(m)[0];if(t&&x!==n)c.current.set(m,[x,b]);else continue}r.push(m)}if(t)for(const[m,x]of this.async_deriveds){const b=c.async_deriveds.get(m);b&&x.promise.then(b.resolve).catch(b.reject)}var a=[...c.current.keys()].filter(m=>!c.current.get(m)[1]);if(!(!u(c,rr)||a.length===0)){var o=a.filter(m=>!this.current.has(m));if(o.length===0)t&&c.discard();else if(r.length>0){if(t)for(const m of u(this,sr))c.unskip_effect(m,x=>{var b;(x.f&(Xe|er))!==0?c.schedule(x):B(b=c,X,Xt).call(b,[x])});c.activate();var i=new Set,s=new Map;for(var l of r)wi(l,o,i,s);s=new Map;var d=[...c.current].filter(([m,x])=>{const b=this.current.get(m);return b?b[0]!==x[0]||b[1]!==x[1]:!0}).map(([m])=>m);if(d.length>0)for(const m of u(this,Vr))(m.f&(Fe|Se|cn))===0&&ua(m,d,s)&&((m.f&(er|Xe))!==0?(le(m,he),c.schedule(m)):u(c,ut).add(m));if(u(c,Ee).length>0&&!u(c,Ot)){c.apply();for(var f of u(c,Ee))B(v=c,X,Xn).call(v,f,[],[]);D(c,Ee,[])}c.deactivate()}}}},Er=function(){if(this.linked){var t=u(this,$t),r=u(this,zt);t===null?En=r:D(t,zt,r),r===null?Qt=t:D(r,$t,t),this.linked=!1}};let Bt=mn;function Os(e){var t=Lr;Lr=!0;try{for(var r;;){if(ws(),T===null)return r;T.flush()}}finally{Lr=t}}function Vs(){try{Xo()}catch(e){St(e,Yn)}}let Ke=null;function Ia(e){var t=e.length;if(t!==0){for(var r=0;r<t;){var n=e[r++];if((n.f&(Fe|Se))===0&&mr(n)&&(Ke=new Set,Wt(n),n.deps===null&&n.first===null&&n.nodes===null&&n.teardown===null&&n.ac===null&&ji(n),(Ke==null?void 0:Ke.size)>0)){ot.clear();for(const a of Ke){if((a.f&(Fe|Se))!==0)continue;const o=[a];let i=a.parent;for(;i!==null;)Ke.has(i)&&(Ke.delete(i),o.push(i)),i=i.parent;for(let s=o.length-1;s>=0;s--){const l=o[s];(l.f&(Fe|Se))===0&&Wt(l)}}Ke.clear()}}Ke=null}}function wi(e,t,r,n){if(!r.has(e)&&(r.add(e),e.reactions!==null))for(const a of e.reactions){const o=a.f;(o&me)!==0?wi(a,t,r,n):(o&(er|Xe))!==0&&(o&he)===0&&ua(a,t,n)&&(le(a,he),va(a))}}function ua(e,t,r){const n=r.get(e);if(n!==void 0)return n;if(e.deps!==null)for(const a of e.deps){if(dn.call(t,a))return!0;if((a.f&me)!==0&&ua(a,t,r))return r.set(a,!0),!0}return r.set(e,!1),!1}function va(e){T.schedule(e)}function yi(e,t){if(!((e.f&Be)!==0&&(e.f&ve)!==0)){(e.f&he)!==0?t.d.push(e):(e.f&qe)!==0&&t.m.push(e),le(e,ve);for(var r=e.first;r!==null;)yi(r,t),r=r.next}}function ki(e){le(e,ve);for(var t=e.first;t!==null;)ki(t),t=t.next}let vn=new Set;const ot=new Map;let $i=!1;function Et(e,t){var r={f:0,v:e,reactions:null,equals:li,rv:0,wv:0};return r}function wt(e,t){const r=Et(e);return Oi(r),r}function de(e,t=!1,r=!0){var a;const n=Et(e);return t||(n.equals=di),pr&&r&&ne!==null&&ne.l!==null&&((a=ne.l).s??(a.s=[])).push(n),n}function E(e,t,r=!1){U!==null&&(!Ze||(U.f&cn)!==0)&&Wr()&&(U.f&(me|Xe|er|cn))!==0&&(st===null||!st.has(e))&&ts();let n=r?Jt(t):t;return fr(e,n,sn)}function fr(e,t,r=null){if(!e.equals(t)){pt?ot.set(e,t):ot.has(e)||ot.set(e,e.v);var n=Bt.ensure();if(n.capture(e,t),(e.f&me)!==0){const a=e;(e.f&he)!==0&&fa(a),_e===null&&ca(a)}e.wv=Hi(),Si(e,he,r),Wr()&&F!==null&&(F.f&ve)!==0&&(F.f&(Be|ht))===0&&(ze===null?Zs([e]):ze.push(e)),!n.is_fork&&vn.size>0&&!$i&&Hs()}return t}function Hs(){$i=!1;for(const e of vn){(e.f&ve)!==0&&le(e,qe);let t;try{t=mr(e)}catch{t=!0}t&&Wt(e)}vn.clear()}function Da(e,t=1){var r=h(e),n=t===1?r++:r--;return E(e,r),n}function Nr(e){E(e,e.v+1)}function Si(e,t,r){var n=e.reactions;if(n!==null)for(var a=Wr(),o=n.length,i=0;i<o;i++){var s=n[i],l=s.f;if(!(!a&&s===F)){var d=(l&he)===0;if(d&&le(s,t),(l&cn)!==0)vn.add(s);else if((l&me)!==0){var f=s;_e==null||_e.delete(f),(l&qt)===0&&(l&Ue&&(F===null||(F.f&fn)===0)&&(s.f|=qt),Si(f,qe,r))}else if(d){var v=s;(l&Xe)!==0&&Ke!==null&&Ke.add(v),r!==null?r.push(v):va(v)}}}}function Jt(e){if(typeof e!="object"||e===null||it in e)return e;const t=sa(e);if(t!==Fo&&t!==zo)return e;var r=new Map,n=oa(e),a=wt(0),o=Ut,i=s=>{if(Ut===o)return s();var l=U,d=Ut;We(null),za(o);var f=s();return We(l),za(d),f};return n&&r.set("length",wt(e.length)),new Proxy(e,{defineProperty(s,l,d){(!("value"in d)||d.configurable===!1||d.enumerable===!1||d.writable===!1)&&Jo();var f=r.get(l);return f===void 0?i(()=>{var v=wt(d.value);return r.set(l,v),v}):E(f,d.value,!0),!0},deleteProperty(s,l){var d=r.get(l);if(d===void 0){if(l in s){const f=i(()=>wt(ue));r.set(l,f),Nr(a)}}else E(d,ue),Nr(a);return!0},get(s,l,d){var m;if(l===it)return e;var f=r.get(l),v=l in s;if(f===void 0&&(!v||(m=Pt(s,l))!=null&&m.writable)&&(f=i(()=>{var x=Jt(v?s[l]:ue),b=wt(x);return b}),r.set(l,f)),f!==void 0){var c=h(f);return c===ue?void 0:c}return Reflect.get(s,l,d)},getOwnPropertyDescriptor(s,l){var d=Reflect.getOwnPropertyDescriptor(s,l);if(d&&"value"in d){var f=r.get(l);f&&(d.value=h(f))}else if(d===void 0){var v=r.get(l),c=v==null?void 0:v.v;if(v!==void 0&&c!==ue)return{enumerable:!0,configurable:!0,value:c,writable:!0}}return d},has(s,l){var c;if(l===it)return!0;var d=r.get(l),f=d!==void 0&&d.v!==ue||Reflect.has(s,l);if(d!==void 0||F!==null&&(!f||(c=Pt(s,l))!=null&&c.writable)){d===void 0&&(d=i(()=>{var m=f?Jt(s[l]):ue,x=wt(m);return x}),r.set(l,d));var v=h(d);if(v===ue)return!1}return f},set(s,l,d,f){var P;var v=r.get(l),c=l in s;if(n&&l==="length")for(var m=d;m<v.v;m+=1){var x=r.get(m+"");x!==void 0?E(x,ue):m in s&&(x=i(()=>wt(ue)),r.set(m+"",x))}if(v===void 0)(!c||(P=Pt(s,l))!=null&&P.writable)&&(v=i(()=>wt(void 0)),E(v,Jt(d)),r.set(l,v));else{c=v.v!==ue;var b=i(()=>Jt(d));E(v,b)}var g=Reflect.getOwnPropertyDescriptor(s,l);if(g!=null&&g.set&&g.set.call(f,d),!c){if(n&&typeof l=="string"){var w=r.get("length"),S=Number(l);Number.isInteger(S)&&S>=w.v&&E(w,S+1)}Nr(a)}return!0},ownKeys(s){h(a);var l=Reflect.ownKeys(s).filter(v=>{var c=r.get(v);return c===void 0||c.v!==ue});for(var[d,f]of r)f.v!==ue&&!(d in s)&&l.push(d);return l},setPrototypeOf(){es()}})}function Ra(e){try{if(e!==null&&typeof e=="object"&&it in e)return e[it]}catch{}return e}function Us(e,t){return Object.is(Ra(e),Ra(t))}var ja,Pi,Mi,Ai;function qs(){if(ja===void 0){ja=window,Pi=/Firefox/.test(navigator.userAgent);var e=Element.prototype,t=Node.prototype,r=Text.prototype;Mi=Pt(t,"firstChild").get,Ai=Pt(t,"nextSibling").get,Ta(e)&&(e[Un]=void 0,e[rn]=null,e[qn]=void 0,e.__e=void 0),Ta(r)&&(r[Pr]=void 0)}}function vt(e=""){return document.createTextNode(e)}function ur(e){return Mi.call(e)}function Gr(e){return Ai.call(e)}function p(e,t){return ur(e)}function R(e,t=!1){{var r=ur(e);return r instanceof Comment&&r.data===""?Gr(r):r}}function _(e,t=1,r=!1){let n=e;for(;t--;)n=Gr(n);return n}function Bs(e){e.textContent=""}function Ei(){return!1}function Ci(e,t,r){return t==null||t===si?r?document.createElement(e,{is:r}):document.createElement(e):r?document.createElementNS(t,e,{is:r}):document.createElementNS(t,e)}function Ti(e){F===null&&(U===null&&Qo(),Yo()),pt&&Ko()}function Ws(e,t){var r=t.last;r===null?t.last=t.first=e:(r.next=e,e.prev=r,t.last=e)}function Je(e,t){var r=F;r!==null&&(r.f&Se)!==0&&(e|=Se);var n={ctx:ne,deps:null,nodes:null,f:e|he|Ue,first:null,fn:t,last:null,next:null,parent:r,b:r&&r.b,prev:null,teardown:null,wv:0,ac:null};T==null||T.register_created_effect(n);var a=n;if((e&lr)!==0)Zt!==null?Zt.push(n):Bt.ensure().schedule(n);else if(t!==null){try{Wt(n)}catch(i){throw we(n),i}a.deps===null&&a.teardown===null&&a.nodes===null&&a.first===a.last&&(a.f&hr)===0&&(a=a.first,(e&Xe)!==0&&(e&At)!==0&&a!==null&&(a.f|=At))}if(a!==null&&(a.parent=r,r!==null&&Ws(a,r),U!==null&&(U.f&me)!==0&&(e&ht)===0)){var o=U;(o.effects??(o.effects=[])).push(a)}return n}function ha(){return U!==null&&!Ze}function wn(e){const t=Je(qr,null);return le(t,ve),t.teardown=e,t}function Zn(e){Ti();var t=F.f,r=!U&&(t&Be)!==0&&ne!==null&&!ne.i;if(r){var n=ne;(n.e??(n.e=[])).push(e)}else return Li(e)}function Li(e){return Je(lr|ni,e)}function Gs(e){return Ti(),Je(qr|ni,e)}function Ks(e){Bt.ensure();const t=Je(ht|hr,e);return(r={})=>new Promise(n=>{r.outro?Ht(t,()=>{we(t),n(void 0)}):(we(t),n(void 0))})}function yn(e){return Je(lr,e)}function Ni(e,t){var r=ne,n={effect:null,ran:!1,deps:e};r.l.$.push(n),n.effect=Kr(()=>{if(e(),!n.ran){n.ran=!0;var a=F;try{Le(a.parent),se(t)}finally{Le(a)}}})}function Ii(){var e=ne;Kr(()=>{for(var t of e.l.$){t.deps();var r=t.effect;(r.f&ve)!==0&&r.deps!==null&&le(r,qe),mr(r)&&Wt(r),t.ran=!1}})}function Ys(e){return Je(er|hr,e)}function Kr(e,t=0){return Je(qr|t,e)}function te(e,t=[],r=[],n=[]){pi(n,t,r,a=>{Je(qr,()=>{e(...a.map(h))})})}function Yr(e,t=0){var r=Je(Xe|t,e);return r}function Di(e,t=0){var r=Je(la|t,e);return r}function Te(e){return Je(Be|hr,e)}function Ri(e){var t=e.teardown;if(t!==null){const r=pt,n=U;Fa(!0),We(null);try{t.call(null)}finally{Fa(r),We(n)}}}function pa(e,t=!1){var r=e.first;for(e.first=e.last=null;r!==null;){const a=r.ac;a!==null&&gr(()=>{a.abort(Br)});var n=r.next;(r.f&ht)!==0?r.parent=null:we(r,t),r=n}}function Qs(e){for(var t=e.first;t!==null;){var r=t.next;(t.f&Be)===0&&we(t),t=r}}function we(e,t=!0){var r=!1;(t||(e.f&Uo)!==0)&&e.nodes!==null&&e.nodes.end!==null&&(Xs(e.nodes.start,e.nodes.end),r=!0),e.f|=Hn,pa(e,t&&!r),Dr(e,0);var n=e.nodes&&e.nodes.t;if(n!==null)for(const o of n)o.stop();Ri(e),e.f^=Hn,e.f|=Fe;var a=e.parent;a!==null&&a.first!==null&&ji(e),e.next=e.prev=e.teardown=e.ctx=e.deps=e.fn=e.nodes=e.ac=e.b=null}function Xs(e,t){for(;e!==null;){var r=e===t?null:Gr(e);e.remove(),e=r}}function ji(e){var t=e.parent,r=e.prev,n=e.next;r!==null&&(r.next=n),n!==null&&(n.prev=r),t!==null&&(t.first===e&&(t.first=n),t.last===e&&(t.last=r))}function Ht(e,t,r=!0){var n=[];Fi(e,n,!0);var a=()=>{r&&we(e),t&&t()},o=n.length;if(o>0){var i=()=>--o||a();for(var s of n)s.out(i)}else a()}function Fi(e,t,r){if((e.f&Se)===0){e.f^=Se;var n=e.nodes&&e.nodes.t;if(n!==null)for(const s of n)(s.is_global||r)&&t.push(s);for(var a=e.first;a!==null;){var o=a.next;if((a.f&ht)===0){var i=(a.f&At)!==0||(a.f&Be)!==0&&(e.f&Xe)!==0;Fi(a,t,i?r:!1)}a=o}}}function hn(e){zi(e,!0)}function zi(e,t){if((e.f&Se)!==0){e.f^=Se,(e.f&ve)===0&&(le(e,he),Bt.ensure().schedule(e));for(var r=e.first;r!==null;){var n=r.next,a=(r.f&At)!==0||(r.f&Be)!==0;zi(r,a?t:!1),r=n}var o=e.nodes&&e.nodes.t;if(o!==null)for(const i of o)(i.is_global||t)&&i.in()}}function ga(e,t){if(e.nodes)for(var r=e.nodes.start,n=e.nodes.end;r!==null;){var a=r===n?null:Gr(r);t.append(r),r=a}}let ln=!1,pt=!1;function Fa(e){pt=e}let U=null,Ze=!1;function We(e){U=e}let F=null;function Le(e){F=e}let st=null;function Oi(e){U!==null&&(st??(st=new Set)).add(e)}let Ce=null,De=0,ze=null;function Zs(e){ze=e}let Vi=1,Dt=0,Ut=Dt;function za(e){Ut=e}function Hi(){return++Vi}function mr(e){var t=e.f;if((t&he)!==0)return!0;if(t&me&&(e.f&=~qt),(t&qe)!==0){for(var r=e.deps,n=r.length,a=0;a<n;a++){var o=r[a];if(mr(o)&&mi(o),o.wv>e.wv)return!0}(t&Ue)!==0&&_e===null&&le(e,ve)}return!1}function Ui(e,t,r=!0){var n=e.reactions;if(n!==null&&!(st!==null&&st.has(e)))for(var a=0;a<n.length;a++){var o=n[a];(o.f&me)!==0?Ui(o,t,!1):t===o&&(r?le(o,he):(o.f&ve)!==0&&le(o,qe),va(o))}}function qi(e){var b;var t=Ce,r=De,n=ze,a=U,o=st,i=ne,s=Ze,l=Ut,d=e.f;Ce=null,De=0,ze=null,U=(d&(Be|ht))===0?e:null,st=null,dr(e.ctx),Ze=!1,Ut=++Dt,e.ac!==null&&(gr(()=>{e.ac.abort(Br)}),e.ac=null);try{e.f|=fn;var f=e.fn,v=f();e.f|=vr;var c=e.deps,m=T==null?void 0:T.is_fork;if(Ce!==null){var x;if(m||Dr(e,De),c!==null&&De>0)for(c.length=De+Ce.length,x=0;x<Ce.length;x++)c[De+x]=Ce[x];else e.deps=c=Ce;if(ha()&&(e.f&Ue)!==0)for(x=De;x<c.length;x++)((b=c[x]).reactions??(b.reactions=[])).push(e)}else!m&&c!==null&&De<c.length&&(Dr(e,De),c.length=De);if(Wr()&&ze!==null&&!Ze&&c!==null&&(e.f&(me|qe|he))===0)for(x=0;x<ze.length;x++)Ui(ze[x],e);if(a!==null&&a!==e){if(Dt++,a.deps!==null)for(let g=0;g<r;g+=1)a.deps[g].rv=Dt;if(t!==null)for(const g of t)g.rv=Dt;ze!==null&&(n===null?n=ze:n.push(...ze))}return(e.f&Mt)!==0&&(e.f^=Mt),v}catch(g){return fi(g)}finally{e.f^=fn,Ce=t,De=r,ze=n,U=a,st=o,dr(i),Ze=s,Ut=l}}function Js(e,t){let r=t.reactions;if(r!==null){var n=Ro.call(r,e);if(n!==-1){var a=r.length-1;a===0?r=t.reactions=null:(r[n]=r[a],r.pop())}}if(r===null&&(t.f&me)!==0&&(Ce===null||!dn.call(Ce,t))){var o=t;(o.f&Ue)!==0&&(o.f^=Ue,o.f&=~qt),o.v!==ue&&ca(o),o.ac!==null&&gr(()=>{o.ac.abort(Br),o.ac=null,le(o,he)}),js(o),Dr(o,0)}}function Dr(e,t){var r=e.deps;if(r!==null)for(var n=t;n<r.length;n++)Js(e,r[n])}function Wt(e){var t=e.f;if((t&Fe)===0){le(e,ve);var r=F,n=ln;F=e,ln=(t&(Be|ht))===0;try{(t&(Xe|la))!==0?Qs(e):pa(e),Ri(e);var a=qi(e);e.teardown=typeof a=="function"?a:null,e.wv=Vi;var o;ei&&xs&&(e.f&he)!==0&&e.deps}finally{ln=n,F=r}}}async function Jn(){await Promise.resolve(),Os()}function h(e){var t=e.f,r=(t&me)!==0;if(U!==null&&!Ze){var n=F!==null&&(F.f&Fe)!==0;if(!n&&(st===null||!st.has(e))){var a=U.deps;if((U.f&fn)!==0)e.rv<Dt&&(e.rv=Dt,Ce===null&&a!==null&&a[De]===e?De++:Ce===null?Ce=[e]:Ce.push(e));else{U.deps??(U.deps=[]),dn.call(U.deps,e)||U.deps.push(e);var o=e.reactions;o===null?e.reactions=[U]:dn.call(o,U)||o.push(U)}}}if(pt&&ot.has(e))return ot.get(e);if(r){var i=e;if(pt){var s=i.v;return((i.f&ve)===0&&i.reactions!==null||Wi(i))&&(s=fa(i)),ot.set(i,s),s}var l=(i.f&Ue)===0&&!Ze&&U!==null&&(ln||(U.f&Ue)!==0),d=(i.f&vr)===0;mr(i)&&(l&&(i.f|=Ue),mi(i)),l&&!d&&(bi(i),Bi(i))}if(_e!=null&&_e.has(e))return _e.get(e);if((e.f&Mt)!==0)throw e.v;return e.v}function Bi(e){if(e.f|=Ue,e.deps!==null)for(const t of e.deps)(t.reactions??(t.reactions=[])).push(e),(t.f&me)!==0&&(t.f&Ue)===0&&(bi(t),Bi(t))}function Wi(e){if(e.v===ue)return!0;if(e.deps===null)return!1;for(const t of e.deps)if(ot.has(t)||(t.f&me)!==0&&Wi(t))return!0;return!1}function se(e){var t=Ze;try{return Ze=!0,e()}finally{Ze=t}}function rt(e){if(!(typeof e!="object"||!e||e instanceof EventTarget)){if(it in e)ea(e);else if(!Array.isArray(e))for(let t in e){const r=e[t];typeof r=="object"&&r&&it in r&&ea(r)}}}function ea(e,t=new Set){if(typeof e=="object"&&e!==null&&!(e instanceof EventTarget)&&!t.has(e)){t.add(e),e instanceof Date&&e.getTime();for(let n in e)try{ea(e[n],t)}catch{}const r=sa(e);if(r!==Object.prototype&&r!==Array.prototype&&r!==Map.prototype&&r!==Set.prototype&&r!==Date.prototype){const n=ti(r);for(let a in n){const o=n[a].get;if(o)try{o.call(e)}catch{}}}}}function el(e){return e.endsWith("capture")&&e!=="gotpointercapture"&&e!=="lostpointercapture"}const tl=["beforeinput","click","change","dblclick","contextmenu","focusin","focusout","input","keydown","keyup","mousedown","mousemove","mouseout","mouseover","mouseup","pointerdown","pointermove","pointerout","pointerover","pointerup","touchend","touchmove","touchstart"];function rl(e){return tl.includes(e)}const nl={formnovalidate:"formNoValidate",ismap:"isMap",nomodule:"noModule",playsinline:"playsInline",readonly:"readOnly",defaultvalue:"defaultValue",defaultchecked:"defaultChecked",srcobject:"srcObject",novalidate:"noValidate",allowfullscreen:"allowFullscreen",disablepictureinpicture:"disablePictureInPicture",disableremoteplayback:"disableRemotePlayback"};function al(e){return e=e.toLowerCase(),nl[e]??e}const il=["touchstart","touchmove"];function ol(e){return il.includes(e)}const Rt=Symbol("events"),Gi=new Set,ta=new Set;function Ki(e,t,r,n={}){function a(o){if(n.capture||ra.call(t,o),!o.cancelBubble)return gr(()=>r==null?void 0:r.call(this,o))}return e.startsWith("pointer")||e.startsWith("touch")||e==="wheel"?at(()=>{t.addEventListener(e,a,n)}):t.addEventListener(e,a,n),a}function pe(e,t,r,n,a){var o={capture:n,passive:a},i=Ki(e,t,r,o);(t===document.body||t===window||t===document||t instanceof HTMLMediaElement)&&wn(()=>{t.removeEventListener(e,i,o)})}function sl(e,t,r){(t[Rt]??(t[Rt]={}))[e]=r}function ll(e){for(var t=0;t<e.length;t++)Gi.add(e[t]);for(var r of ta)r(e)}let Tn=null,Ln=!1;function ra(e){var b,g;var t=this,r=t.ownerDocument,n=e.type,a=((b=e.composedPath)==null?void 0:b.call(e))||[],o=a[0]||e.target;Tn=e,Ln||(Ln=!0,setTimeout(()=>{Ln=!1,Tn=null}));var i=0,s=Tn===e&&e[Rt];if(s){var l=a.indexOf(s);if(l!==-1&&(t===document||t===window)){e[Rt]=t;return}var d=a.indexOf(t);if(d===-1)return;l<=d&&(i=l)}if(o=a[i]||e.target,o!==t){jo(e,"currentTarget",{configurable:!0,get(){return o||r}});var f=U,v=F;We(null),Le(null);try{for(var c,m=[];o!==null&&o!==t;){try{var x=(g=o[Rt])==null?void 0:g[n];x!=null&&(!o.disabled||e.target===o)&&x.call(o,e)}catch(w){c?m.push(w):c=w}if(e.cancelBubble)break;i++,o=i<a.length?a[i]:null}if(c){for(let w of m)queueMicrotask(()=>{throw w});throw c}}finally{e[Rt]=t,delete e.currentTarget,We(f),Le(v)}}}var Xa;const Nn=((Xa=globalThis==null?void 0:globalThis.window)==null?void 0:Xa.trustedTypes)&&globalThis.window.trustedTypes.createPolicy("svelte-trusted-html",{createHTML:e=>e});function dl(e){return(Nn==null?void 0:Nn.createHTML(e))??e}function Yi(e){var t=Ci("template");return t.innerHTML=dl(e.replaceAll("<!>","<!---->")),t.content}function Rr(e,t){var r=F;r.nodes===null&&(r.nodes={start:e,end:t,a:null,t:null})}function I(e,t){var r=(t&fs)!==0,n=(t&us)!==0,a,o=!e.startsWith("<!>");return()=>{a===void 0&&(a=Yi(o?e:"<!>"+e),r||(a=ur(a)));var i=n||Pi?document.importNode(a,!0):a.cloneNode(!0);if(r){var s=ur(i),l=i.lastChild;Rr(s,l)}else Rr(i,i);return i}}function cl(e,t,r="svg"){var n=!e.startsWith("<!>"),a=`<${r}>${n?e:"<!>"+e}</${r}>`,o;return()=>{if(!o){var i=Yi(a),s=ur(i);o=ur(s)}var l=o.cloneNode(!0);return Rr(l,l),l}}function bt(e,t){return cl(e,t,"svg")}function W(){var e=document.createDocumentFragment(),t=document.createComment(""),r=vt();return e.append(t,r),Rr(t,r),e}function y(e,t){e!==null&&e.before(t)}function re(e,t){var r=t==null?"":typeof t=="object"?`${t}`:t;r!==(e[Pr]??(e[Pr]=e.nodeValue))&&(e[Pr]=r,e.nodeValue=`${r}`)}function Oa(e,t){return fl(e,t)}const tn=new Map;function fl(e,{target:t,anchor:r,props:n={},events:a,context:o,intro:i=!0,transformError:s}){qs();var l=void 0,d=Ks(()=>{var f=r??t.appendChild(vt());As(f,{pending:()=>{}},m=>{Ct({});var x=ne;o&&(x.c=o),a&&(n.$$events=a),l=e(m,n)||{},Tt()},s);var v=new Set,c=m=>{for(var x=0;x<m.length;x++){var b=m[x];if(!v.has(b)){v.add(b);var g=ol(b);for(const P of[t,document]){var w=tn.get(P);w===void 0&&(w=new Map,tn.set(P,w));var S=w.get(b);S===void 0?(P.addEventListener(b,ra,{passive:g}),w.set(b,1)):w.set(b,S+1)}}}};return c(xn(Gi)),ta.add(c),()=>{var g;for(var m of v)for(const w of[t,document]){var x=tn.get(w),b=x.get(m);--b==0?(w.removeEventListener(m,ra),x.delete(m),x.size===0&&tn.delete(w)):x.set(m,b)}ta.delete(c),f!==r&&((g=f.parentNode)==null||g.removeChild(f))}});return ul.set(l,d),l}let ul=new WeakMap;var Qe,tt,je,Vt,Hr,Ur,bn;class ma{constructor(t,r=!0){Ie(this,"anchor");j(this,Qe,new Map);j(this,tt,new Map);j(this,je,new Map);j(this,Vt,new Set);j(this,Hr,!0);j(this,Ur,t=>{if(u(this,Qe).has(t)){var r=u(this,Qe).get(t),n=u(this,tt).get(r);if(n)hn(n),u(this,Vt).delete(r);else{var a=u(this,je).get(r);a&&(hn(a.effect),u(this,tt).set(r,a.effect),u(this,je).delete(r),a.fragment.lastChild.remove(),this.anchor.before(a.fragment),n=a.effect)}for(const[o,i]of u(this,Qe)){if(u(this,Qe).delete(o),o===t)break;const s=u(this,je).get(i);s&&(we(s.effect),u(this,je).delete(i))}for(const[o,i]of u(this,tt)){if(o===r||u(this,Vt).has(o))continue;const s=()=>{if(Array.from(u(this,Qe).values()).includes(o)){var d=document.createDocumentFragment();ga(i,d),d.append(vt()),u(this,je).set(o,{effect:i,fragment:d})}else we(i);u(this,Vt).delete(o),u(this,tt).delete(o)};u(this,Hr)||!n?(u(this,Vt).add(o),Ht(i,s,!1)):s()}}});j(this,bn,t=>{u(this,Qe).delete(t);const r=Array.from(u(this,Qe).values());for(const[n,a]of u(this,je))r.includes(n)||(we(a.effect),u(this,je).delete(n))});this.anchor=t,D(this,Hr,r)}ensure(t,r){var n=T,a=Ei();if(r&&!u(this,tt).has(t)&&!u(this,je).has(t))if(a){var o=document.createDocumentFragment(),i=vt();o.append(i),u(this,je).set(t,{effect:Te(()=>r(i)),fragment:o})}else u(this,tt).set(t,Te(()=>r(this.anchor)));if(u(this,Qe).set(n,t),a){for(const[s,l]of u(this,tt))s===t?n.unskip_effect(l):n.skip_effect(l);for(const[s,l]of u(this,je))s===t?n.unskip_effect(l.effect):n.skip_effect(l.effect);n.oncommit(u(this,Ur)),n.ondiscard(u(this,bn))}else u(this,Ur).call(this,n)}}Qe=new WeakMap,tt=new WeakMap,je=new WeakMap,Vt=new WeakMap,Hr=new WeakMap,Ur=new WeakMap,bn=new WeakMap;function oe(e,t,r=!1){var n=new ma(e),a=r?At:0;function o(i,s){n.ensure(i,s)}Yr(()=>{var i=!1;t((s,l=0)=>{i=!0,o(l,s)}),i||o(-1,null)},a)}function gt(e,t){return t}function vl(e,t,r){for(var n=[],a=t.length,o,i=t.length,s=0;s<a;s++){let v=t[s];Ht(v,()=>{if(o){if(o.pending.delete(v),o.done.add(v),o.pending.size===0){var c=e.outrogroups;na(e,xn(o.done)),c.delete(o),c.size===0&&(e.outrogroups=null)}}else i-=1},!1)}if(i===0){var l=n.length===0&&r!==null&&e.pending.size===0;if(l){var d=r,f=d.parentNode;Bs(f),f.append(d),e.items.clear()}na(e,t,!l)}else o={pending:new Set(t),done:new Set},(e.outrogroups??(e.outrogroups=new Set)).add(o)}function na(e,t,r=!0){var n;if(e.pending.size>0){n=new Set;for(const i of e.pending.values())for(const s of i)n.add(e.items.get(s).e)}for(var a=0;a<t.length;a++){var o=t[a];if(n!=null&&n.has(o)){o.f|=nt;const i=document.createDocumentFragment();ga(o,i)}else we(t[a],r)}}var Va;function mt(e,t,r,n,a,o=null){var i=e,s=new Map,l=(t&ii)!==0;if(l){var d=e;i=d.appendChild(vt())}var f=null,v=_n(()=>{var P=r();return oa(P)?P:P==null?[]:xn(P)}),c,m=new Map,x=!0;function b(P){(S.effect.f&Fe)===0&&(S.pending.delete(P),S.fallback=f,hl(S,c,i,t,n),f!==null&&(c.length===0?(f.f&nt)===0?hn(f):(f.f^=nt,Cr(f,null,i)):Ht(f,()=>{f=null})))}function g(P){S.pending.delete(P)}var w=Yr(()=>{c=h(v);for(var P=c.length,N=new Set,k=T,A=Ei(),L=0;L<P;L+=1){var G=c[L],H=n(G,L),O=x?null:s.get(H);O?(O.v&&fr(O.v,G),O.i&&fr(O.i,L),A&&k.unskip_effect(O.e)):(O=pl(s,x?i:Va??(Va=vt()),G,H,L,a,t,r),x||(O.e.f|=nt),s.set(H,O)),N.add(H)}if(P===0&&o&&!f&&(x?f=Te(()=>o(i)):(f=Te(()=>o(Va??(Va=vt()))),f.f|=nt)),P>N.size&&Go(),!x)if(m.set(k,N),A){for(const[C,z]of s)N.has(C)||k.skip_effect(z.e);k.oncommit(b),k.ondiscard(g)}else b(k);h(v)}),S={effect:w,items:s,pending:m,outrogroups:null,fallback:f};x=!1}function kr(e){for(;e!==null&&(e.f&Be)===0;)e=e.next;return e}function hl(e,t,r,n,a){var O,C,z,ye,Kt,be,Ge,Lt,xt;var o=(n&is)!==0,i=t.length,s=e.items,l=kr(e.effect.first),d,f=null,v,c=[],m=[],x,b,g,w;if(o)for(w=0;w<i;w+=1)x=t[w],b=a(x,w),g=s.get(b).e,(g.f&nt)===0&&((C=(O=g.nodes)==null?void 0:O.a)==null||C.measure(),(v??(v=new Set)).add(g));for(w=0;w<i;w+=1){if(x=t[w],b=a(x,w),g=s.get(b).e,e.outrogroups!==null)for(const Pe of e.outrogroups)Pe.pending.delete(g),Pe.done.delete(g);if((g.f&Se)!==0&&(hn(g),o&&((ye=(z=g.nodes)==null?void 0:z.a)==null||ye.unfix(),(v??(v=new Set)).delete(g))),(g.f&nt)!==0)if(g.f^=nt,g===l)Cr(g,null,r);else{var S=f?f.next:l;g===e.effect.last&&(e.effect.last=g.prev),g.prev&&(g.prev.next=g.next),g.next&&(g.next.prev=g.prev),yt(e,f,g),yt(e,g,S),Cr(g,S,r),f=g,c=[],m=[],l=kr(f.next);continue}if(g!==l){if(d!==void 0&&d.has(g)){if(c.length<m.length){var P=m[0],N;f=P.prev;var k=c[0],A=c[c.length-1];for(N=0;N<c.length;N+=1)Cr(c[N],P,r);for(N=0;N<m.length;N+=1)d.delete(m[N]);yt(e,k.prev,A.next),yt(e,f,k),yt(e,A,P),l=P,f=A,w-=1,c=[],m=[]}else d.delete(g),Cr(g,l,r),yt(e,g.prev,g.next),yt(e,g,f===null?e.effect.first:f.next),yt(e,f,g),f=g;continue}for(c=[],m=[];l!==null&&l!==g;)(d??(d=new Set)).add(l),m.push(l),l=kr(l.next);if(l===null)continue}(g.f&nt)===0&&c.push(g),f=g,l=kr(g.next)}if(e.outrogroups!==null){for(const Pe of e.outrogroups)Pe.pending.size===0&&(na(e,xn(Pe.done)),(Kt=e.outrogroups)==null||Kt.delete(Pe));e.outrogroups.size===0&&(e.outrogroups=null)}if(l!==null||d!==void 0){var L=[];if(d!==void 0)for(g of d)(g.f&Se)===0&&L.push(g);for(;l!==null;)(l.f&Se)===0&&l!==e.fallback&&L.push(l),l=kr(l.next);var G=L.length;if(G>0){var H=(n&ii)!==0&&i===0?r:null;if(o){for(w=0;w<G;w+=1)(Ge=(be=L[w].nodes)==null?void 0:be.a)==null||Ge.measure();for(w=0;w<G;w+=1)(xt=(Lt=L[w].nodes)==null?void 0:Lt.a)==null||xt.fix()}vl(e,L,H)}}o&&at(()=>{var Pe,Nt;if(v!==void 0)for(g of v)(Nt=(Pe=g.nodes)==null?void 0:Pe.a)==null||Nt.apply()})}function pl(e,t,r,n,a,o,i,s){var l=(i&ns)!==0?(i&os)===0?de(r,!1,!1):Et(r):null,d=(i&as)!==0?Et(a):null;return{v:l,i:d,e:Te(()=>(o(t,l??r,d??a,s),()=>{e.delete(n)}))}}function Cr(e,t,r){if(e.nodes)for(var n=e.nodes.start,a=e.nodes.end,o=t&&(t.f&nt)===0?t.nodes.start:r;n!==null;){var i=Gr(n);if(o.before(n),n===a)return;n=i}}function yt(e,t,r){t===null?e.effect.first=r:t.next=r,r===null?e.effect.last=t:r.prev=t}function Y(e,t,r,n,a){var s;var o=(s=t.$$slots)==null?void 0:s[r],i=!1;o===!0&&(o=t.children,i=!0),o===void 0||o(e,i?()=>n:n)}function ba(e,t,r){var n=new ma(e);Yr(()=>{var a=t()??null;n.ensure(a,a&&(o=>r(o,a)))},At)}function gl(e,t,r,n,a,o){var i=null,s=e,l=new ma(s,!1);Yr(()=>{const d=t()||null;var f=vs;if(d===null){l.ensure(null,null);return}return l.ensure(d,v=>{if(d){if(i=Ci(d,f),Rr(i,i),n){var c=null,m=i.appendChild(vt());n(i,m),c==null||c.remove()}F.nodes.end=i,v.before(i)}}),()=>{}},At),wn(()=>{})}function ml(e,t){var r=void 0,n;Di(()=>{r!==(r=t())&&(n&&(we(n),n=null),r&&(n=Te(()=>{yn(()=>r(e))})))})}function Qi(e){var t,r,n="";if(typeof e=="string"||typeof e=="number")n+=e;else if(typeof e=="object")if(Array.isArray(e)){var a=e.length;for(t=0;t<a;t++)e[t]&&(r=Qi(e[t]))&&(n&&(n+=" "),n+=r)}else for(r in e)e[r]&&(n&&(n+=" "),n+=r);return n}function bl(){for(var e,t,r=0,n="",a=arguments.length;r<a;r++)(e=arguments[r])&&(t=Qi(e))&&(n&&(n+=" "),n+=t);return n}function lt(e){return typeof e=="object"?bl(e):e??""}const Ha=[...` 	
\r\f \v\uFEFF`];function xl(e,t,r){var n=e==null?"":""+e;if(r){for(var a of Object.keys(r))if(r[a])n=n?n+" "+a:a;else if(n.length)for(var o=a.length,i=0;(i=n.indexOf(a,i))>=0;){var s=i+o;(i===0||Ha.includes(n[i-1]))&&(s===n.length||Ha.includes(n[s]))?n=(i===0?"":n.substring(0,i))+n.substring(s+1):i=s}}return n===""?null:n}function Ua(e,t=!1){var r=t?" !important;":";",n="";for(var a of Object.keys(e)){var o=e[a];o!=null&&o!==""&&(n+=" "+a+": "+o+r)}return n}function In(e){return e[0]!=="-"||e[1]!=="-"?e.toLowerCase():e}function _l(e,t){if(t){var r="",n,a;if(Array.isArray(t)?(n=t[0],a=t[1]):n=t,e){e=String(e).replaceAll(/\/\*.*?\*\//g,"").trim();var o=!1,i=0,s=!1,l=[];n&&l.push(...Object.keys(n).map(In)),a&&l.push(...Object.keys(a).map(In));var d=0,f=-1;const b=e.length;for(var v=0;v<b;v++){var c=e[v];if(s?c==="/"&&e[v-1]==="*"&&(s=!1):o?o===c&&(o=!1):c==="/"&&e[v+1]==="*"?s=!0:c==='"'||c==="'"?o=c:c==="("?i++:c===")"&&i--,!s&&o===!1&&i===0){if(c===":"&&f===-1)f=v;else if(c===";"||v===b-1){if(f!==-1){var m=In(e.substring(d,f).trim());if(!l.includes(m)){c!==";"&&v++;var x=e.substring(d,v).trim();r+=" "+x+";"}}d=v+1,f=-1}}}}return n&&(r+=Ua(n)),a&&(r+=Ua(a,!0)),r=r.trim(),r===""?null:r}return e==null?null:String(e)}function xe(e,t,r,n,a,o){var i=e[Un];if(i!==r||i===void 0){var s=xl(r,n,o);s==null?e.removeAttribute("class"):t?e.className=s:e.setAttribute("class",s),e[Un]=r}else if(o&&a!==o)for(var l in o){var d=!!o[l];(a==null||d!==!!a[l])&&e.classList.toggle(l,d)}return o}function Dn(e,t={},r,n){for(var a in r){var o=r[a];t[a]!==o&&(r[a]==null?e.style.removeProperty(a):e.style.setProperty(a,o,n))}}function Xi(e,t,r,n){var a=e[qn];if(a!==t){var o=_l(t,n);o==null?e.removeAttribute("style"):e.style.cssText=o,e[qn]=t}else n&&(Array.isArray(n)?(Dn(e,r==null?void 0:r[0],n[0]),Dn(e,r==null?void 0:r[1],n[1],"important")):Dn(e,r,n));return n}function pn(e,t,r=!1){if(e.multiple){if(t==null)return;if(!oa(t))return gs();for(var n of e.options)n.selected=t.includes(Ir(n));return}for(n of e.options){var a=Ir(n);if(Us(a,t)){n.selected=!0;return}}(!r||t!==void 0)&&(e.selectedIndex=-1)}function Zi(e){var t=new MutationObserver(()=>{"__value"in e&&pn(e,e.__value)});t.observe(e,{childList:!0,subtree:!0,attributes:!0,attributeFilter:["value"]}),wn(()=>{t.disconnect()})}function wl(e,t,r=t){var n=new WeakSet,a=!0;hi(e,"change",o=>{var i=o?"[selected]":":checked",s;if(e.multiple)s=[].map.call(e.querySelectorAll(i),Ir);else{var l=e.querySelector(i)??e.querySelector("option:not([disabled])");s=l&&Ir(l)}r(s),e.__value=s,T!==null&&n.add(T)}),yn(()=>{var o=t();if(e===document.activeElement){var i=T;if(n.has(i))return}if(pn(e,o,a),a&&o===void 0){var s=e.querySelector(":checked");s!==null&&(o=Ir(s),r(o))}e.__value=o,a=!1}),Zi(e)}function Ir(e){return"__value"in e?e.__value:e.value}const $r=Symbol("class"),Sr=Symbol("style"),Ji=Symbol("is custom element"),eo=Symbol("is html"),yl=da?"input":"INPUT",kl=da?"option":"OPTION",$l=da?"select":"SELECT";function Sl(e,t){t?e.hasAttribute("selected")||e.setAttribute("selected",""):e.removeAttribute("selected")}function q(e,t,r,n){var a=to(e);a[t]!==(a[t]=r)&&(t==="loading"&&(e[qo]=r),r==null?e.removeAttribute(t):typeof r!="string"&&ro(e).includes(t)?e[t]=r:e.setAttribute(t,r))}function Pl(e,t,r,n,a=!1,o=!1){var i=to(e),s=i[Ji],l=!i[eo],d=t||{},f=e.nodeName===kl;for(var v in t)!(v in r)&&v[0]+v[1]!=="$$"&&(r[v]=null);r.class?r.class=lt(r.class):r[$r]&&(r.class=null),r[Sr]&&(r.style??(r.style=null));var c=ro(e);if(e.nodeName===yl&&"type"in r&&("value"in r||"__value"in r)){var m=r.type;(m!==d.type||m===void 0&&e.hasAttribute("type"))&&(d.type=m,q(e,"type",m))}for(const k in r){let A=r[k];if(f&&k==="value"&&A==null){e.value=e.__value="",d[k]=A;continue}if(k==="class"){var x=e.namespaceURI==="http://www.w3.org/1999/xhtml";xe(e,x,A,n,t==null?void 0:t[$r],r[$r]),d[k]=A,d[$r]=r[$r];continue}if(k==="style"){Xi(e,A,t==null?void 0:t[Sr],r[Sr]),d[k]=A,d[Sr]=r[Sr];continue}var b=d[k];if(!(A===b&&!(A===void 0&&e.hasAttribute(k)))){d[k]=A;var g=k[0]+k[1];if(g!=="$$")if(g==="on"){const L={},G="$$"+k;let H=k.slice(2);var w=rl(H);if(el(H)&&(H=H.slice(0,-7),L.capture=!0),!w&&b){if(A!=null)continue;e.removeEventListener(H,d[G],L),d[G]=null}if(w)sl(H,e,A),ll([H]);else if(A!=null){let O=function(C){d[k].call(this,C)};var N=O;d[G]=Ki(H,e,O,L)}}else if(k==="style")q(e,k,A);else if(k==="autofocus")$s(e,!!A);else if(!s&&(k==="__value"||k==="value"&&A!=null))e.value=e.__value=A;else if(k==="selected"&&f)Sl(e,A);else{var S=k;l||(S=al(S));var P=S==="defaultValue"||S==="defaultChecked";if(A==null&&!s&&!P)if(i[k]=null,S==="value"||S==="checked"){let L=e;const G=t===void 0;if(S==="value"){let H=L.defaultValue;L.removeAttribute(S),L.defaultValue=H,L.value=L.__value=G?H:null}else{let H=L.defaultChecked;L.removeAttribute(S),L.defaultChecked=H,L.checked=G?H:!1}}else e.removeAttribute(k);else P||c.includes(S)&&(s||typeof A!="string")?(e[S]=A,S in i&&(i[S]=ue)):typeof A!="function"&&q(e,S,A)}}}return d}function qa(e,t,r=[],n=[],a=[],o,i=!1,s=!1){pi(a,r,n,l=>{var d=void 0,f={},v=e.nodeName===$l,c=!1;if(Di(()=>{var x=t(...l.map(h)),b=Pl(e,d,x,o,i,s);c&&v&&"value"in x&&pn(e,x.value);for(let w of Object.getOwnPropertySymbols(f))x[w]||we(f[w]);for(let w of Object.getOwnPropertySymbols(x)){var g=x[w];w.description===hs&&(!d||g!==d[w])&&(f[w]&&we(f[w]),f[w]=Te(()=>ml(e,()=>g))),b[w]=g}d=b}),v){var m=e;yn(()=>{pn(m,d.value,!0),Zi(m)})}c=!0})}function to(e){return e[rn]??(e[rn]={[Ji]:e.nodeName.includes("-"),[eo]:e.namespaceURI===si})}var Ba=new Map;function ro(e){var t=e.getAttribute("is")||e.nodeName,r=Ba.get(t);if(r)return r;Ba.set(t,r=[]);for(var n,a=e,o=Element.prototype;o!==a;){n=ti(a);for(var i in n)n[i].set&&i!=="innerHTML"&&i!=="textContent"&&i!=="innerText"&&r.push(i);a=sa(a)}return r}function Ml(e,t,r=t){var n=new WeakSet;hi(e,"input",async a=>{var o=a?e.defaultValue:e.value;if(o=Rn(e)?jn(o):o,r(o),T!==null&&n.add(T),await Jn(),o!==(o=t())){var i=e.selectionStart,s=e.selectionEnd,l=e.value.length;if(e.value=o??"",s!==null){var d=e.value.length;i===s&&s===l&&d>l?(e.selectionStart=d,e.selectionEnd=d):(e.selectionStart=i,e.selectionEnd=Math.min(s,d))}}}),se(t)==null&&e.value&&(r(Rn(e)?jn(e.value):e.value),T!==null&&n.add(T)),Kr(()=>{var a=t();if(e===document.activeElement){var o=T;if(n.has(o))return}Rn(e)&&a===jn(e.value)||e.type==="date"&&!a&&!e.value||a!==e.value&&(e.value=a??"")})}function Rn(e){var t=e.type;return t==="number"||t==="range"}function jn(e){return e===""?null:+e}function Fn(e,t){return e===t||(e==null?void 0:e[it])===t}function no(e={},t,r,n){var a=ne.r,o=F;return yn(()=>{var i,s;return Kr(()=>{i=s,s=[],se(()=>{Fn(r(...s),e)||(t(e,...s),i&&Fn(r(...i),e)&&t(null,...i))})}),()=>{let l=o;for(;l!==a&&l.parent!==null&&l.parent.f&Hn;)l=l.parent;const d=()=>{s&&Fn(r(...s),e)&&t(null,...s)},f=l.teardown;l.teardown=()=>{d(),f==null||f()}}}),e}function Al(e){return function(...t){var r=t[0];return r.preventDefault(),e==null?void 0:e.apply(this,t)}}function Gt(e=!1){const t=ne,r=t.l.u;if(!r)return;let n=()=>rt(t.s);if(e){let a=0,o={};const i=cr(()=>{let s=!1;const l=t.s;for(const d in l)l[d]!==o[d]&&(o[d]=l[d],s=!0);return s&&a++,a});n=()=>h(i)}r.b.length&&Gs(()=>{Wa(t,n),On(r.b)}),Zn(()=>{const a=se(()=>r.m.map(Vo));return()=>{for(const o of a)typeof o=="function"&&o()}}),r.a.length&&Zn(()=>{Wa(t,n),On(r.a)})}function Wa(e,t){if(e.l.s)for(const r of e.l.s)h(r);t()}const El={get(e,t){if(!e.exclude.includes(t))return h(e.version),t in e.special?e.special[t]():e.props[t]},set(e,t,r){if(!(t in e.special)){var n=F;try{Le(e.parent_effect),e.special[t]=ge({get[t](){return e.props[t]}},t,oi)}finally{Le(n)}}return e.special[t](r),Da(e.version),!0},getOwnPropertyDescriptor(e,t){if(!e.exclude.includes(t)&&t in e.props)return{enumerable:!0,configurable:!0,value:e.props[t]}},deleteProperty(e,t){return e.exclude.includes(t)||(e.exclude.push(t),Da(e.version)),!0},has(e,t){return e.exclude.includes(t)?!1:t in e.props},ownKeys(e){return Reflect.ownKeys(e.props).filter(t=>!e.exclude.includes(t))}};function K(e,t){return new Proxy({props:e,exclude:t,special:{},version:Et(0),parent_effect:F},El)}const Cl={get(e,t){let r=e.props.length;for(;r--;){let n=e.props[r];if(yr(n)&&(n=n()),typeof n=="object"&&n!==null&&t in n)return n[t]}},set(e,t,r){let n=e.props.length;for(;n--;){let a=e.props[n];yr(a)&&(a=a());const o=Pt(a,t);if(o&&o.set)return o.set(r),!0}return!1},getOwnPropertyDescriptor(e,t){let r=e.props.length;for(;r--;){let n=e.props[r];if(yr(n)&&(n=n()),typeof n=="object"&&n!==null&&t in n){const a=Pt(n,t);return a&&!a.configurable&&(a.configurable=!0),a}}},has(e,t){if(t===it||t===ai)return!1;for(let r of e.props)if(yr(r)&&(r=r()),r!=null&&t in r)return!0;return!1},ownKeys(e){const t=[];for(let r of e.props)if(yr(r)&&(r=r()),!!r){for(const n in r)t.includes(n)||t.push(n);for(const n of Object.getOwnPropertySymbols(r))t.includes(n)||t.push(n)}return t}};function Z(...e){return new Proxy({props:e},Cl)}function ge(e,t,r,n){var N;var a=!pr||(r&ls)!==0,o=(r&ds)!==0,i=(r&cs)!==0,s=n,l=!0,d=void 0,f=()=>i&&a?(d??(d=cr(n)),h(d)):(l&&(l=!1,s=i?se(n):n),s);let v;if(o){var c=it in e||ai in e;v=((N=Pt(e,t))==null?void 0:N.set)??(c&&t in e?k=>e[t]=k:void 0)}var m,x=!1;o?[m,x]=ks(()=>e[t]):m=e[t],m===void 0&&n!==void 0&&(m=f(),v&&(a&&Zo(),v(m)));var b;if(a?b=()=>{var k=e[t];return k===void 0?f():(l=!0,k)}:b=()=>{var k=e[t];return k!==void 0&&(s=void 0),k===void 0?s:k},a&&(r&oi)===0)return b;if(v){var g=e.$$legacy;return(function(k,A){return arguments.length>0?((!a||!A||g||x)&&v(A?b():k),k):b()})}var w=!1,S=((r&ss)!==0?cr:_n)(()=>(w=!1,b()));o&&h(S);var P=F;return(function(k,A){if(arguments.length>0){const L=A?h(S):a&&o?Jt(k):k;return E(S,L),w=!0,s!==void 0&&(s=L),k}return pt&&w||(P.f&Fe)!==0?S.v:h(S)})}function xa(e){ne===null&&Bo(),pr&&ne.l!==null?Tl(ne).m.push(e):Zn(()=>{const t=se(e);if(typeof t=="function")return t})}function Tl(e){var t=e.l;return t.u??(t.u={a:[],b:[],m:[]})}const Ll="5";var Za;typeof window<"u"&&((Za=window.__svelte??(window.__svelte={})).v??(Za.v=new Set)).add(Ll);_s();/**
 * @license lucide-svelte v1.0.1 - ISC
 *
 * ISC License
 * 
 * Copyright (c) 2026 Lucide Icons and Contributors
 * 
 * Permission to use, copy, modify, and/or distribute this software for any
 * purpose with or without fee is hereby granted, provided that the above
 * copyright notice and this permission notice appear in all copies.
 * 
 * THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES
 * WITH REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF
 * MERCHANTABILITY AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR
 * ANY SPECIAL, DIRECT, INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES
 * WHATSOEVER RESULTING FROM LOSS OF USE, DATA OR PROFITS, WHETHER IN AN
 * ACTION OF CONTRACT, NEGLIGENCE OR OTHER TORTIOUS ACTION, ARISING OUT OF
 * OR IN CONNECTION WITH THE USE OR PERFORMANCE OF THIS SOFTWARE.
 * 
 * ---
 * 
 * The following Lucide icons are derived from the Feather project:
 * 
 * airplay, alert-circle, alert-octagon, alert-triangle, aperture, arrow-down-circle, arrow-down-left, arrow-down-right, arrow-down, arrow-left-circle, arrow-left, arrow-right-circle, arrow-right, arrow-up-circle, arrow-up-left, arrow-up-right, arrow-up, at-sign, calendar, cast, check, chevron-down, chevron-left, chevron-right, chevron-up, chevrons-down, chevrons-left, chevrons-right, chevrons-up, circle, clipboard, clock, code, columns, command, compass, corner-down-left, corner-down-right, corner-left-down, corner-left-up, corner-right-down, corner-right-up, corner-up-left, corner-up-right, crosshair, database, divide-circle, divide-square, dollar-sign, download, external-link, feather, frown, hash, headphones, help-circle, info, italic, key, layout, life-buoy, link-2, link, loader, lock, log-in, log-out, maximize, meh, minimize, minimize-2, minus-circle, minus-square, minus, monitor, moon, more-horizontal, more-vertical, move, music, navigation-2, navigation, octagon, pause-circle, percent, plus-circle, plus-square, plus, power, radio, rss, search, server, share, shopping-bag, sidebar, smartphone, smile, square, table-2, tablet, target, terminal, trash-2, trash, triangle, tv, type, upload, x-circle, x-octagon, x-square, x, zoom-in, zoom-out
 * 
 * The MIT License (MIT) (for the icons listed above)
 * 
 * Copyright (c) 2013-present Cole Bemis
 * 
 * Permission is hereby granted, free of charge, to any person obtaining a copy
 * of this software and associated documentation files (the "Software"), to deal
 * in the Software without restriction, including without limitation the rights
 * to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
 * copies of the Software, and to permit persons to whom the Software is
 * furnished to do so, subject to the following conditions:
 * 
 * The above copyright notice and this permission notice shall be included in all
 * copies or substantial portions of the Software.
 * 
 * THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
 * IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
 * FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
 * AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
 * LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
 * OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
 * SOFTWARE.
 * 
 */const Nl={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":2,"stroke-linecap":"round","stroke-linejoin":"round"};/**
 * @license lucide-svelte v1.0.1 - ISC
 *
 * ISC License
 * 
 * Copyright (c) 2026 Lucide Icons and Contributors
 * 
 * Permission to use, copy, modify, and/or distribute this software for any
 * purpose with or without fee is hereby granted, provided that the above
 * copyright notice and this permission notice appear in all copies.
 * 
 * THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES
 * WITH REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF
 * MERCHANTABILITY AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR
 * ANY SPECIAL, DIRECT, INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES
 * WHATSOEVER RESULTING FROM LOSS OF USE, DATA OR PROFITS, WHETHER IN AN
 * ACTION OF CONTRACT, NEGLIGENCE OR OTHER TORTIOUS ACTION, ARISING OUT OF
 * OR IN CONNECTION WITH THE USE OR PERFORMANCE OF THIS SOFTWARE.
 * 
 * ---
 * 
 * The following Lucide icons are derived from the Feather project:
 * 
 * airplay, alert-circle, alert-octagon, alert-triangle, aperture, arrow-down-circle, arrow-down-left, arrow-down-right, arrow-down, arrow-left-circle, arrow-left, arrow-right-circle, arrow-right, arrow-up-circle, arrow-up-left, arrow-up-right, arrow-up, at-sign, calendar, cast, check, chevron-down, chevron-left, chevron-right, chevron-up, chevrons-down, chevrons-left, chevrons-right, chevrons-up, circle, clipboard, clock, code, columns, command, compass, corner-down-left, corner-down-right, corner-left-down, corner-left-up, corner-right-down, corner-right-up, corner-up-left, corner-up-right, crosshair, database, divide-circle, divide-square, dollar-sign, download, external-link, feather, frown, hash, headphones, help-circle, info, italic, key, layout, life-buoy, link-2, link, loader, lock, log-in, log-out, maximize, meh, minimize, minimize-2, minus-circle, minus-square, minus, monitor, moon, more-horizontal, more-vertical, move, music, navigation-2, navigation, octagon, pause-circle, percent, plus-circle, plus-square, plus, power, radio, rss, search, server, share, shopping-bag, sidebar, smartphone, smile, square, table-2, tablet, target, terminal, trash-2, trash, triangle, tv, type, upload, x-circle, x-octagon, x-square, x, zoom-in, zoom-out
 * 
 * The MIT License (MIT) (for the icons listed above)
 * 
 * Copyright (c) 2013-present Cole Bemis
 * 
 * Permission is hereby granted, free of charge, to any person obtaining a copy
 * of this software and associated documentation files (the "Software"), to deal
 * in the Software without restriction, including without limitation the rights
 * to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
 * copies of the Software, and to permit persons to whom the Software is
 * furnished to do so, subject to the following conditions:
 * 
 * The above copyright notice and this permission notice shall be included in all
 * copies or substantial portions of the Software.
 * 
 * THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
 * IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
 * FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
 * AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
 * LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
 * OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
 * SOFTWARE.
 * 
 */const Il=e=>{for(const t in e)if(t.startsWith("aria-")||t==="role"||t==="title")return!0;return!1};/**
 * @license lucide-svelte v1.0.1 - ISC
 *
 * ISC License
 * 
 * Copyright (c) 2026 Lucide Icons and Contributors
 * 
 * Permission to use, copy, modify, and/or distribute this software for any
 * purpose with or without fee is hereby granted, provided that the above
 * copyright notice and this permission notice appear in all copies.
 * 
 * THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES
 * WITH REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF
 * MERCHANTABILITY AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR
 * ANY SPECIAL, DIRECT, INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES
 * WHATSOEVER RESULTING FROM LOSS OF USE, DATA OR PROFITS, WHETHER IN AN
 * ACTION OF CONTRACT, NEGLIGENCE OR OTHER TORTIOUS ACTION, ARISING OUT OF
 * OR IN CONNECTION WITH THE USE OR PERFORMANCE OF THIS SOFTWARE.
 * 
 * ---
 * 
 * The following Lucide icons are derived from the Feather project:
 * 
 * airplay, alert-circle, alert-octagon, alert-triangle, aperture, arrow-down-circle, arrow-down-left, arrow-down-right, arrow-down, arrow-left-circle, arrow-left, arrow-right-circle, arrow-right, arrow-up-circle, arrow-up-left, arrow-up-right, arrow-up, at-sign, calendar, cast, check, chevron-down, chevron-left, chevron-right, chevron-up, chevrons-down, chevrons-left, chevrons-right, chevrons-up, circle, clipboard, clock, code, columns, command, compass, corner-down-left, corner-down-right, corner-left-down, corner-left-up, corner-right-down, corner-right-up, corner-up-left, corner-up-right, crosshair, database, divide-circle, divide-square, dollar-sign, download, external-link, feather, frown, hash, headphones, help-circle, info, italic, key, layout, life-buoy, link-2, link, loader, lock, log-in, log-out, maximize, meh, minimize, minimize-2, minus-circle, minus-square, minus, monitor, moon, more-horizontal, more-vertical, move, music, navigation-2, navigation, octagon, pause-circle, percent, plus-circle, plus-square, plus, power, radio, rss, search, server, share, shopping-bag, sidebar, smartphone, smile, square, table-2, tablet, target, terminal, trash-2, trash, triangle, tv, type, upload, x-circle, x-octagon, x-square, x, zoom-in, zoom-out
 * 
 * The MIT License (MIT) (for the icons listed above)
 * 
 * Copyright (c) 2013-present Cole Bemis
 * 
 * Permission is hereby granted, free of charge, to any person obtaining a copy
 * of this software and associated documentation files (the "Software"), to deal
 * in the Software without restriction, including without limitation the rights
 * to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
 * copies of the Software, and to permit persons to whom the Software is
 * furnished to do so, subject to the following conditions:
 * 
 * The above copyright notice and this permission notice shall be included in all
 * copies or substantial portions of the Software.
 * 
 * THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
 * IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
 * FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
 * AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
 * LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
 * OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
 * SOFTWARE.
 * 
 */const Ga=(...e)=>e.filter((t,r,n)=>!!t&&t.trim()!==""&&n.indexOf(t)===r).join(" ").trim();var Dl=bt("<svg><!><!></svg>");function J(e,t){const r=K(t,["children","$$slots","$$events","$$legacy"]),n=K(r,["name","color","size","strokeWidth","absoluteStrokeWidth","iconNode"]);Ct(t,!1);let a=ge(t,"name",8,void 0),o=ge(t,"color",8,"currentColor"),i=ge(t,"size",8,24),s=ge(t,"strokeWidth",8,2),l=ge(t,"absoluteStrokeWidth",8,!1),d=ge(t,"iconNode",24,()=>[]);Gt();var f=Dl();qa(f,(m,x,b)=>({...Nl,...m,...n,width:i(),height:i(),stroke:o(),"stroke-width":x,class:b}),[()=>Il(n)?void 0:{"aria-hidden":"true"},()=>(rt(l()),rt(s()),rt(i()),se(()=>l()?Number(s())*24/Number(i()):s())),()=>(rt(Ga),rt(a()),rt(r),se(()=>Ga("lucide-icon","lucide",a()?`lucide-${a()}`:"",r.class)))]);var v=p(f);mt(v,1,d,gt,(m,x)=>{var b=Ds(()=>Ho(h(x),2));let g=()=>h(b)[0],w=()=>h(b)[1];var S=W(),P=R(S);gl(P,g,!0,(N,k)=>{qa(N,()=>({...w()}))}),y(m,S)});var c=_(v);Y(c,t,"default",{}),y(e,f),Tt()}function Rl(e,t){const r=K(t,["children","$$slots","$$events","$$legacy"]);/**
 * @license lucide-svelte v1.0.1 - ISC
 *
 * ISC License
 *
 * Copyright (c) 2026 Lucide Icons and Contributors
 *
 * Permission to use, copy, modify, and/or distribute this software for any
 * purpose with or without fee is hereby granted, provided that the above
 * copyright notice and this permission notice appear in all copies.
 *
 * THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES
 * WITH REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF
 * MERCHANTABILITY AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR
 * ANY SPECIAL, DIRECT, INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES
 * WHATSOEVER RESULTING FROM LOSS OF USE, DATA OR PROFITS, WHETHER IN AN
 * ACTION OF CONTRACT, NEGLIGENCE OR OTHER TORTIOUS ACTION, ARISING OUT OF
 * OR IN CONNECTION WITH THE USE OR PERFORMANCE OF THIS SOFTWARE.
 *
 * ---
 *
 * The following Lucide icons are derived from the Feather project:
 *
 * airplay, alert-circle, alert-octagon, alert-triangle, aperture, arrow-down-circle, arrow-down-left, arrow-down-right, arrow-down, arrow-left-circle, arrow-left, arrow-right-circle, arrow-right, arrow-up-circle, arrow-up-left, arrow-up-right, arrow-up, at-sign, calendar, cast, check, chevron-down, chevron-left, chevron-right, chevron-up, chevrons-down, chevrons-left, chevrons-right, chevrons-up, circle, clipboard, clock, code, columns, command, compass, corner-down-left, corner-down-right, corner-left-down, corner-left-up, corner-right-down, corner-right-up, corner-up-left, corner-up-right, crosshair, database, divide-circle, divide-square, dollar-sign, download, external-link, feather, frown, hash, headphones, help-circle, info, italic, key, layout, life-buoy, link-2, link, loader, lock, log-in, log-out, maximize, meh, minimize, minimize-2, minus-circle, minus-square, minus, monitor, moon, more-horizontal, more-vertical, move, music, navigation-2, navigation, octagon, pause-circle, percent, plus-circle, plus-square, plus, power, radio, rss, search, server, share, shopping-bag, sidebar, smartphone, smile, square, table-2, tablet, target, terminal, trash-2, trash, triangle, tv, type, upload, x-circle, x-octagon, x-square, x, zoom-in, zoom-out
 *
 * The MIT License (MIT) (for the icons listed above)
 *
 * Copyright (c) 2013-present Cole Bemis
 *
 * Permission is hereby granted, free of charge, to any person obtaining a copy
 * of this software and associated documentation files (the "Software"), to deal
 * in the Software without restriction, including without limitation the rights
 * to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
 * copies of the Software, and to permit persons to whom the Software is
 * furnished to do so, subject to the following conditions:
 *
 * The above copyright notice and this permission notice shall be included in all
 * copies or substantial portions of the Software.
 *
 * THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
 * IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
 * FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
 * AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
 * LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
 * OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
 * SOFTWARE.
 *
 */const n=[["path",{d:"M5 12h14"}],["path",{d:"m12 5 7 7-7 7"}]];J(e,Z({name:"arrow-right"},()=>r,{get iconNode(){return n},children:(a,o)=>{var i=W(),s=R(i);Y(s,t,"default",{}),y(a,i)},$$slots:{default:!0}}))}function Ka(e,t){const r=K(t,["children","$$slots","$$events","$$legacy"]);/**
 * @license lucide-svelte v1.0.1 - ISC
 *
 * ISC License
 *
 * Copyright (c) 2026 Lucide Icons and Contributors
 *
 * Permission to use, copy, modify, and/or distribute this software for any
 * purpose with or without fee is hereby granted, provided that the above
 * copyright notice and this permission notice appear in all copies.
 *
 * THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES
 * WITH REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF
 * MERCHANTABILITY AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR
 * ANY SPECIAL, DIRECT, INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES
 * WHATSOEVER RESULTING FROM LOSS OF USE, DATA OR PROFITS, WHETHER IN AN
 * ACTION OF CONTRACT, NEGLIGENCE OR OTHER TORTIOUS ACTION, ARISING OUT OF
 * OR IN CONNECTION WITH THE USE OR PERFORMANCE OF THIS SOFTWARE.
 *
 * ---
 *
 * The following Lucide icons are derived from the Feather project:
 *
 * airplay, alert-circle, alert-octagon, alert-triangle, aperture, arrow-down-circle, arrow-down-left, arrow-down-right, arrow-down, arrow-left-circle, arrow-left, arrow-right-circle, arrow-right, arrow-up-circle, arrow-up-left, arrow-up-right, arrow-up, at-sign, calendar, cast, check, chevron-down, chevron-left, chevron-right, chevron-up, chevrons-down, chevrons-left, chevrons-right, chevrons-up, circle, clipboard, clock, code, columns, command, compass, corner-down-left, corner-down-right, corner-left-down, corner-left-up, corner-right-down, corner-right-up, corner-up-left, corner-up-right, crosshair, database, divide-circle, divide-square, dollar-sign, download, external-link, feather, frown, hash, headphones, help-circle, info, italic, key, layout, life-buoy, link-2, link, loader, lock, log-in, log-out, maximize, meh, minimize, minimize-2, minus-circle, minus-square, minus, monitor, moon, more-horizontal, more-vertical, move, music, navigation-2, navigation, octagon, pause-circle, percent, plus-circle, plus-square, plus, power, radio, rss, search, server, share, shopping-bag, sidebar, smartphone, smile, square, table-2, tablet, target, terminal, trash-2, trash, triangle, tv, type, upload, x-circle, x-octagon, x-square, x, zoom-in, zoom-out
 *
 * The MIT License (MIT) (for the icons listed above)
 *
 * Copyright (c) 2013-present Cole Bemis
 *
 * Permission is hereby granted, free of charge, to any person obtaining a copy
 * of this software and associated documentation files (the "Software"), to deal
 * in the Software without restriction, including without limitation the rights
 * to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
 * copies of the Software, and to permit persons to whom the Software is
 * furnished to do so, subject to the following conditions:
 *
 * The above copyright notice and this permission notice shall be included in all
 * copies or substantial portions of the Software.
 *
 * THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
 * IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
 * FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
 * AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
 * LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
 * OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
 * SOFTWARE.
 *
 */const n=[["path",{d:"M12 7v14"}],["path",{d:"M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z"}]];J(e,Z({name:"book-open"},()=>r,{get iconNode(){return n},children:(a,o)=>{var i=W(),s=R(i);Y(s,t,"default",{}),y(a,i)},$$slots:{default:!0}}))}function jl(e,t){const r=K(t,["children","$$slots","$$events","$$legacy"]);/**
 * @license lucide-svelte v1.0.1 - ISC
 *
 * ISC License
 *
 * Copyright (c) 2026 Lucide Icons and Contributors
 *
 * Permission to use, copy, modify, and/or distribute this software for any
 * purpose with or without fee is hereby granted, provided that the above
 * copyright notice and this permission notice appear in all copies.
 *
 * THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES
 * WITH REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF
 * MERCHANTABILITY AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR
 * ANY SPECIAL, DIRECT, INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES
 * WHATSOEVER RESULTING FROM LOSS OF USE, DATA OR PROFITS, WHETHER IN AN
 * ACTION OF CONTRACT, NEGLIGENCE OR OTHER TORTIOUS ACTION, ARISING OUT OF
 * OR IN CONNECTION WITH THE USE OR PERFORMANCE OF THIS SOFTWARE.
 *
 * ---
 *
 * The following Lucide icons are derived from the Feather project:
 *
 * airplay, alert-circle, alert-octagon, alert-triangle, aperture, arrow-down-circle, arrow-down-left, arrow-down-right, arrow-down, arrow-left-circle, arrow-left, arrow-right-circle, arrow-right, arrow-up-circle, arrow-up-left, arrow-up-right, arrow-up, at-sign, calendar, cast, check, chevron-down, chevron-left, chevron-right, chevron-up, chevrons-down, chevrons-left, chevrons-right, chevrons-up, circle, clipboard, clock, code, columns, command, compass, corner-down-left, corner-down-right, corner-left-down, corner-left-up, corner-right-down, corner-right-up, corner-up-left, corner-up-right, crosshair, database, divide-circle, divide-square, dollar-sign, download, external-link, feather, frown, hash, headphones, help-circle, info, italic, key, layout, life-buoy, link-2, link, loader, lock, log-in, log-out, maximize, meh, minimize, minimize-2, minus-circle, minus-square, minus, monitor, moon, more-horizontal, more-vertical, move, music, navigation-2, navigation, octagon, pause-circle, percent, plus-circle, plus-square, plus, power, radio, rss, search, server, share, shopping-bag, sidebar, smartphone, smile, square, table-2, tablet, target, terminal, trash-2, trash, triangle, tv, type, upload, x-circle, x-octagon, x-square, x, zoom-in, zoom-out
 *
 * The MIT License (MIT) (for the icons listed above)
 *
 * Copyright (c) 2013-present Cole Bemis
 *
 * Permission is hereby granted, free of charge, to any person obtaining a copy
 * of this software and associated documentation files (the "Software"), to deal
 * in the Software without restriction, including without limitation the rights
 * to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
 * copies of the Software, and to permit persons to whom the Software is
 * furnished to do so, subject to the following conditions:
 *
 * The above copyright notice and this permission notice shall be included in all
 * copies or substantial portions of the Software.
 *
 * THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
 * IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
 * FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
 * AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
 * LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
 * OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
 * SOFTWARE.
 *
 */const n=[["path",{d:"m6 9 6 6 6-6"}]];J(e,Z({name:"chevron-down"},()=>r,{get iconNode(){return n},children:(a,o)=>{var i=W(),s=R(i);Y(s,t,"default",{}),y(a,i)},$$slots:{default:!0}}))}function Fl(e,t){const r=K(t,["children","$$slots","$$events","$$legacy"]);/**
 * @license lucide-svelte v1.0.1 - ISC
 *
 * ISC License
 *
 * Copyright (c) 2026 Lucide Icons and Contributors
 *
 * Permission to use, copy, modify, and/or distribute this software for any
 * purpose with or without fee is hereby granted, provided that the above
 * copyright notice and this permission notice appear in all copies.
 *
 * THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES
 * WITH REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF
 * MERCHANTABILITY AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR
 * ANY SPECIAL, DIRECT, INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES
 * WHATSOEVER RESULTING FROM LOSS OF USE, DATA OR PROFITS, WHETHER IN AN
 * ACTION OF CONTRACT, NEGLIGENCE OR OTHER TORTIOUS ACTION, ARISING OUT OF
 * OR IN CONNECTION WITH THE USE OR PERFORMANCE OF THIS SOFTWARE.
 *
 * ---
 *
 * The following Lucide icons are derived from the Feather project:
 *
 * airplay, alert-circle, alert-octagon, alert-triangle, aperture, arrow-down-circle, arrow-down-left, arrow-down-right, arrow-down, arrow-left-circle, arrow-left, arrow-right-circle, arrow-right, arrow-up-circle, arrow-up-left, arrow-up-right, arrow-up, at-sign, calendar, cast, check, chevron-down, chevron-left, chevron-right, chevron-up, chevrons-down, chevrons-left, chevrons-right, chevrons-up, circle, clipboard, clock, code, columns, command, compass, corner-down-left, corner-down-right, corner-left-down, corner-left-up, corner-right-down, corner-right-up, corner-up-left, corner-up-right, crosshair, database, divide-circle, divide-square, dollar-sign, download, external-link, feather, frown, hash, headphones, help-circle, info, italic, key, layout, life-buoy, link-2, link, loader, lock, log-in, log-out, maximize, meh, minimize, minimize-2, minus-circle, minus-square, minus, monitor, moon, more-horizontal, more-vertical, move, music, navigation-2, navigation, octagon, pause-circle, percent, plus-circle, plus-square, plus, power, radio, rss, search, server, share, shopping-bag, sidebar, smartphone, smile, square, table-2, tablet, target, terminal, trash-2, trash, triangle, tv, type, upload, x-circle, x-octagon, x-square, x, zoom-in, zoom-out
 *
 * The MIT License (MIT) (for the icons listed above)
 *
 * Copyright (c) 2013-present Cole Bemis
 *
 * Permission is hereby granted, free of charge, to any person obtaining a copy
 * of this software and associated documentation files (the "Software"), to deal
 * in the Software without restriction, including without limitation the rights
 * to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
 * copies of the Software, and to permit persons to whom the Software is
 * furnished to do so, subject to the following conditions:
 *
 * The above copyright notice and this permission notice shall be included in all
 * copies or substantial portions of the Software.
 *
 * THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
 * IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
 * FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
 * AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
 * LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
 * OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
 * SOFTWARE.
 *
 */const n=[["circle",{cx:"12",cy:"12",r:"10"}],["line",{x1:"12",x2:"12",y1:"8",y2:"12"}],["line",{x1:"12",x2:"12.01",y1:"16",y2:"16"}]];J(e,Z({name:"circle-alert"},()=>r,{get iconNode(){return n},children:(a,o)=>{var i=W(),s=R(i);Y(s,t,"default",{}),y(a,i)},$$slots:{default:!0}}))}function ao(e,t){const r=K(t,["children","$$slots","$$events","$$legacy"]);/**
 * @license lucide-svelte v1.0.1 - ISC
 *
 * ISC License
 *
 * Copyright (c) 2026 Lucide Icons and Contributors
 *
 * Permission to use, copy, modify, and/or distribute this software for any
 * purpose with or without fee is hereby granted, provided that the above
 * copyright notice and this permission notice appear in all copies.
 *
 * THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES
 * WITH REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF
 * MERCHANTABILITY AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR
 * ANY SPECIAL, DIRECT, INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES
 * WHATSOEVER RESULTING FROM LOSS OF USE, DATA OR PROFITS, WHETHER IN AN
 * ACTION OF CONTRACT, NEGLIGENCE OR OTHER TORTIOUS ACTION, ARISING OUT OF
 * OR IN CONNECTION WITH THE USE OR PERFORMANCE OF THIS SOFTWARE.
 *
 * ---
 *
 * The following Lucide icons are derived from the Feather project:
 *
 * airplay, alert-circle, alert-octagon, alert-triangle, aperture, arrow-down-circle, arrow-down-left, arrow-down-right, arrow-down, arrow-left-circle, arrow-left, arrow-right-circle, arrow-right, arrow-up-circle, arrow-up-left, arrow-up-right, arrow-up, at-sign, calendar, cast, check, chevron-down, chevron-left, chevron-right, chevron-up, chevrons-down, chevrons-left, chevrons-right, chevrons-up, circle, clipboard, clock, code, columns, command, compass, corner-down-left, corner-down-right, corner-left-down, corner-left-up, corner-right-down, corner-right-up, corner-up-left, corner-up-right, crosshair, database, divide-circle, divide-square, dollar-sign, download, external-link, feather, frown, hash, headphones, help-circle, info, italic, key, layout, life-buoy, link-2, link, loader, lock, log-in, log-out, maximize, meh, minimize, minimize-2, minus-circle, minus-square, minus, monitor, moon, more-horizontal, more-vertical, move, music, navigation-2, navigation, octagon, pause-circle, percent, plus-circle, plus-square, plus, power, radio, rss, search, server, share, shopping-bag, sidebar, smartphone, smile, square, table-2, tablet, target, terminal, trash-2, trash, triangle, tv, type, upload, x-circle, x-octagon, x-square, x, zoom-in, zoom-out
 *
 * The MIT License (MIT) (for the icons listed above)
 *
 * Copyright (c) 2013-present Cole Bemis
 *
 * Permission is hereby granted, free of charge, to any person obtaining a copy
 * of this software and associated documentation files (the "Software"), to deal
 * in the Software without restriction, including without limitation the rights
 * to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
 * copies of the Software, and to permit persons to whom the Software is
 * furnished to do so, subject to the following conditions:
 *
 * The above copyright notice and this permission notice shall be included in all
 * copies or substantial portions of the Software.
 *
 * THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
 * IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
 * FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
 * AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
 * LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
 * OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
 * SOFTWARE.
 *
 */const n=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"m9 12 2 2 4-4"}]];J(e,Z({name:"circle-check"},()=>r,{get iconNode(){return n},children:(a,o)=>{var i=W(),s=R(i);Y(s,t,"default",{}),y(a,i)},$$slots:{default:!0}}))}function zl(e,t){const r=K(t,["children","$$slots","$$events","$$legacy"]);/**
 * @license lucide-svelte v1.0.1 - ISC
 *
 * ISC License
 *
 * Copyright (c) 2026 Lucide Icons and Contributors
 *
 * Permission to use, copy, modify, and/or distribute this software for any
 * purpose with or without fee is hereby granted, provided that the above
 * copyright notice and this permission notice appear in all copies.
 *
 * THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES
 * WITH REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF
 * MERCHANTABILITY AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR
 * ANY SPECIAL, DIRECT, INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES
 * WHATSOEVER RESULTING FROM LOSS OF USE, DATA OR PROFITS, WHETHER IN AN
 * ACTION OF CONTRACT, NEGLIGENCE OR OTHER TORTIOUS ACTION, ARISING OUT OF
 * OR IN CONNECTION WITH THE USE OR PERFORMANCE OF THIS SOFTWARE.
 *
 * ---
 *
 * The following Lucide icons are derived from the Feather project:
 *
 * airplay, alert-circle, alert-octagon, alert-triangle, aperture, arrow-down-circle, arrow-down-left, arrow-down-right, arrow-down, arrow-left-circle, arrow-left, arrow-right-circle, arrow-right, arrow-up-circle, arrow-up-left, arrow-up-right, arrow-up, at-sign, calendar, cast, check, chevron-down, chevron-left, chevron-right, chevron-up, chevrons-down, chevrons-left, chevrons-right, chevrons-up, circle, clipboard, clock, code, columns, command, compass, corner-down-left, corner-down-right, corner-left-down, corner-left-up, corner-right-down, corner-right-up, corner-up-left, corner-up-right, crosshair, database, divide-circle, divide-square, dollar-sign, download, external-link, feather, frown, hash, headphones, help-circle, info, italic, key, layout, life-buoy, link-2, link, loader, lock, log-in, log-out, maximize, meh, minimize, minimize-2, minus-circle, minus-square, minus, monitor, moon, more-horizontal, more-vertical, move, music, navigation-2, navigation, octagon, pause-circle, percent, plus-circle, plus-square, plus, power, radio, rss, search, server, share, shopping-bag, sidebar, smartphone, smile, square, table-2, tablet, target, terminal, trash-2, trash, triangle, tv, type, upload, x-circle, x-octagon, x-square, x, zoom-in, zoom-out
 *
 * The MIT License (MIT) (for the icons listed above)
 *
 * Copyright (c) 2013-present Cole Bemis
 *
 * Permission is hereby granted, free of charge, to any person obtaining a copy
 * of this software and associated documentation files (the "Software"), to deal
 * in the Software without restriction, including without limitation the rights
 * to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
 * copies of the Software, and to permit persons to whom the Software is
 * furnished to do so, subject to the following conditions:
 *
 * The above copyright notice and this permission notice shall be included in all
 * copies or substantial portions of the Software.
 *
 * THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
 * IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
 * FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
 * AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
 * LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
 * OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
 * SOFTWARE.
 *
 */const n=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"}],["path",{d:"M12 17h.01"}]];J(e,Z({name:"circle-question-mark"},()=>r,{get iconNode(){return n},children:(a,o)=>{var i=W(),s=R(i);Y(s,t,"default",{}),y(a,i)},$$slots:{default:!0}}))}function Ol(e,t){const r=K(t,["children","$$slots","$$events","$$legacy"]);/**
 * @license lucide-svelte v1.0.1 - ISC
 *
 * ISC License
 *
 * Copyright (c) 2026 Lucide Icons and Contributors
 *
 * Permission to use, copy, modify, and/or distribute this software for any
 * purpose with or without fee is hereby granted, provided that the above
 * copyright notice and this permission notice appear in all copies.
 *
 * THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES
 * WITH REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF
 * MERCHANTABILITY AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR
 * ANY SPECIAL, DIRECT, INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES
 * WHATSOEVER RESULTING FROM LOSS OF USE, DATA OR PROFITS, WHETHER IN AN
 * ACTION OF CONTRACT, NEGLIGENCE OR OTHER TORTIOUS ACTION, ARISING OUT OF
 * OR IN CONNECTION WITH THE USE OR PERFORMANCE OF THIS SOFTWARE.
 *
 * ---
 *
 * The following Lucide icons are derived from the Feather project:
 *
 * airplay, alert-circle, alert-octagon, alert-triangle, aperture, arrow-down-circle, arrow-down-left, arrow-down-right, arrow-down, arrow-left-circle, arrow-left, arrow-right-circle, arrow-right, arrow-up-circle, arrow-up-left, arrow-up-right, arrow-up, at-sign, calendar, cast, check, chevron-down, chevron-left, chevron-right, chevron-up, chevrons-down, chevrons-left, chevrons-right, chevrons-up, circle, clipboard, clock, code, columns, command, compass, corner-down-left, corner-down-right, corner-left-down, corner-left-up, corner-right-down, corner-right-up, corner-up-left, corner-up-right, crosshair, database, divide-circle, divide-square, dollar-sign, download, external-link, feather, frown, hash, headphones, help-circle, info, italic, key, layout, life-buoy, link-2, link, loader, lock, log-in, log-out, maximize, meh, minimize, minimize-2, minus-circle, minus-square, minus, monitor, moon, more-horizontal, more-vertical, move, music, navigation-2, navigation, octagon, pause-circle, percent, plus-circle, plus-square, plus, power, radio, rss, search, server, share, shopping-bag, sidebar, smartphone, smile, square, table-2, tablet, target, terminal, trash-2, trash, triangle, tv, type, upload, x-circle, x-octagon, x-square, x, zoom-in, zoom-out
 *
 * The MIT License (MIT) (for the icons listed above)
 *
 * Copyright (c) 2013-present Cole Bemis
 *
 * Permission is hereby granted, free of charge, to any person obtaining a copy
 * of this software and associated documentation files (the "Software"), to deal
 * in the Software without restriction, including without limitation the rights
 * to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
 * copies of the Software, and to permit persons to whom the Software is
 * furnished to do so, subject to the following conditions:
 *
 * The above copyright notice and this permission notice shall be included in all
 * copies or substantial portions of the Software.
 *
 * THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
 * IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
 * FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
 * AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
 * LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
 * OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
 * SOFTWARE.
 *
 */const n=[["path",{d:"M11 14h10"}],["path",{d:"M16 4h2a2 2 0 0 1 2 2v1.344"}],["path",{d:"m17 18 4-4-4-4"}],["path",{d:"M8 4H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 1.793-1.113"}],["rect",{x:"8",y:"2",width:"8",height:"4",rx:"1"}]];J(e,Z({name:"clipboard-paste"},()=>r,{get iconNode(){return n},children:(a,o)=>{var i=W(),s=R(i);Y(s,t,"default",{}),y(a,i)},$$slots:{default:!0}}))}function Vl(e,t){const r=K(t,["children","$$slots","$$events","$$legacy"]);/**
 * @license lucide-svelte v1.0.1 - ISC
 *
 * ISC License
 *
 * Copyright (c) 2026 Lucide Icons and Contributors
 *
 * Permission to use, copy, modify, and/or distribute this software for any
 * purpose with or without fee is hereby granted, provided that the above
 * copyright notice and this permission notice appear in all copies.
 *
 * THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES
 * WITH REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF
 * MERCHANTABILITY AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR
 * ANY SPECIAL, DIRECT, INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES
 * WHATSOEVER RESULTING FROM LOSS OF USE, DATA OR PROFITS, WHETHER IN AN
 * ACTION OF CONTRACT, NEGLIGENCE OR OTHER TORTIOUS ACTION, ARISING OUT OF
 * OR IN CONNECTION WITH THE USE OR PERFORMANCE OF THIS SOFTWARE.
 *
 * ---
 *
 * The following Lucide icons are derived from the Feather project:
 *
 * airplay, alert-circle, alert-octagon, alert-triangle, aperture, arrow-down-circle, arrow-down-left, arrow-down-right, arrow-down, arrow-left-circle, arrow-left, arrow-right-circle, arrow-right, arrow-up-circle, arrow-up-left, arrow-up-right, arrow-up, at-sign, calendar, cast, check, chevron-down, chevron-left, chevron-right, chevron-up, chevrons-down, chevrons-left, chevrons-right, chevrons-up, circle, clipboard, clock, code, columns, command, compass, corner-down-left, corner-down-right, corner-left-down, corner-left-up, corner-right-down, corner-right-up, corner-up-left, corner-up-right, crosshair, database, divide-circle, divide-square, dollar-sign, download, external-link, feather, frown, hash, headphones, help-circle, info, italic, key, layout, life-buoy, link-2, link, loader, lock, log-in, log-out, maximize, meh, minimize, minimize-2, minus-circle, minus-square, minus, monitor, moon, more-horizontal, more-vertical, move, music, navigation-2, navigation, octagon, pause-circle, percent, plus-circle, plus-square, plus, power, radio, rss, search, server, share, shopping-bag, sidebar, smartphone, smile, square, table-2, tablet, target, terminal, trash-2, trash, triangle, tv, type, upload, x-circle, x-octagon, x-square, x, zoom-in, zoom-out
 *
 * The MIT License (MIT) (for the icons listed above)
 *
 * Copyright (c) 2013-present Cole Bemis
 *
 * Permission is hereby granted, free of charge, to any person obtaining a copy
 * of this software and associated documentation files (the "Software"), to deal
 * in the Software without restriction, including without limitation the rights
 * to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
 * copies of the Software, and to permit persons to whom the Software is
 * furnished to do so, subject to the following conditions:
 *
 * The above copyright notice and this permission notice shall be included in all
 * copies or substantial portions of the Software.
 *
 * THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
 * IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
 * FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
 * AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
 * LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
 * OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
 * SOFTWARE.
 *
 */const n=[["rect",{width:"8",height:"4",x:"8",y:"2",rx:"1",ry:"1"}],["path",{d:"M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"}]];J(e,Z({name:"clipboard"},()=>r,{get iconNode(){return n},children:(a,o)=>{var i=W(),s=R(i);Y(s,t,"default",{}),y(a,i)},$$slots:{default:!0}}))}function Hl(e,t){const r=K(t,["children","$$slots","$$events","$$legacy"]);/**
 * @license lucide-svelte v1.0.1 - ISC
 *
 * ISC License
 *
 * Copyright (c) 2026 Lucide Icons and Contributors
 *
 * Permission to use, copy, modify, and/or distribute this software for any
 * purpose with or without fee is hereby granted, provided that the above
 * copyright notice and this permission notice appear in all copies.
 *
 * THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES
 * WITH REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF
 * MERCHANTABILITY AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR
 * ANY SPECIAL, DIRECT, INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES
 * WHATSOEVER RESULTING FROM LOSS OF USE, DATA OR PROFITS, WHETHER IN AN
 * ACTION OF CONTRACT, NEGLIGENCE OR OTHER TORTIOUS ACTION, ARISING OUT OF
 * OR IN CONNECTION WITH THE USE OR PERFORMANCE OF THIS SOFTWARE.
 *
 * ---
 *
 * The following Lucide icons are derived from the Feather project:
 *
 * airplay, alert-circle, alert-octagon, alert-triangle, aperture, arrow-down-circle, arrow-down-left, arrow-down-right, arrow-down, arrow-left-circle, arrow-left, arrow-right-circle, arrow-right, arrow-up-circle, arrow-up-left, arrow-up-right, arrow-up, at-sign, calendar, cast, check, chevron-down, chevron-left, chevron-right, chevron-up, chevrons-down, chevrons-left, chevrons-right, chevrons-up, circle, clipboard, clock, code, columns, command, compass, corner-down-left, corner-down-right, corner-left-down, corner-left-up, corner-right-down, corner-right-up, corner-up-left, corner-up-right, crosshair, database, divide-circle, divide-square, dollar-sign, download, external-link, feather, frown, hash, headphones, help-circle, info, italic, key, layout, life-buoy, link-2, link, loader, lock, log-in, log-out, maximize, meh, minimize, minimize-2, minus-circle, minus-square, minus, monitor, moon, more-horizontal, more-vertical, move, music, navigation-2, navigation, octagon, pause-circle, percent, plus-circle, plus-square, plus, power, radio, rss, search, server, share, shopping-bag, sidebar, smartphone, smile, square, table-2, tablet, target, terminal, trash-2, trash, triangle, tv, type, upload, x-circle, x-octagon, x-square, x, zoom-in, zoom-out
 *
 * The MIT License (MIT) (for the icons listed above)
 *
 * Copyright (c) 2013-present Cole Bemis
 *
 * Permission is hereby granted, free of charge, to any person obtaining a copy
 * of this software and associated documentation files (the "Software"), to deal
 * in the Software without restriction, including without limitation the rights
 * to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
 * copies of the Software, and to permit persons to whom the Software is
 * furnished to do so, subject to the following conditions:
 *
 * The above copyright notice and this permission notice shall be included in all
 * copies or substantial portions of the Software.
 *
 * THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
 * IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
 * FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
 * AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
 * LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
 * OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
 * SOFTWARE.
 *
 */const n=[["path",{d:"M12 20v2"}],["path",{d:"M12 2v2"}],["path",{d:"M17 20v2"}],["path",{d:"M17 2v2"}],["path",{d:"M2 12h2"}],["path",{d:"M2 17h2"}],["path",{d:"M2 7h2"}],["path",{d:"M20 12h2"}],["path",{d:"M20 17h2"}],["path",{d:"M20 7h2"}],["path",{d:"M7 20v2"}],["path",{d:"M7 2v2"}],["rect",{x:"4",y:"4",width:"16",height:"16",rx:"2"}],["rect",{x:"8",y:"8",width:"8",height:"8",rx:"1"}]];J(e,Z({name:"cpu"},()=>r,{get iconNode(){return n},children:(a,o)=>{var i=W(),s=R(i);Y(s,t,"default",{}),y(a,i)},$$slots:{default:!0}}))}function jr(e,t){const r=K(t,["children","$$slots","$$events","$$legacy"]);/**
 * @license lucide-svelte v1.0.1 - ISC
 *
 * ISC License
 *
 * Copyright (c) 2026 Lucide Icons and Contributors
 *
 * Permission to use, copy, modify, and/or distribute this software for any
 * purpose with or without fee is hereby granted, provided that the above
 * copyright notice and this permission notice appear in all copies.
 *
 * THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES
 * WITH REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF
 * MERCHANTABILITY AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR
 * ANY SPECIAL, DIRECT, INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES
 * WHATSOEVER RESULTING FROM LOSS OF USE, DATA OR PROFITS, WHETHER IN AN
 * ACTION OF CONTRACT, NEGLIGENCE OR OTHER TORTIOUS ACTION, ARISING OUT OF
 * OR IN CONNECTION WITH THE USE OR PERFORMANCE OF THIS SOFTWARE.
 *
 * ---
 *
 * The following Lucide icons are derived from the Feather project:
 *
 * airplay, alert-circle, alert-octagon, alert-triangle, aperture, arrow-down-circle, arrow-down-left, arrow-down-right, arrow-down, arrow-left-circle, arrow-left, arrow-right-circle, arrow-right, arrow-up-circle, arrow-up-left, arrow-up-right, arrow-up, at-sign, calendar, cast, check, chevron-down, chevron-left, chevron-right, chevron-up, chevrons-down, chevrons-left, chevrons-right, chevrons-up, circle, clipboard, clock, code, columns, command, compass, corner-down-left, corner-down-right, corner-left-down, corner-left-up, corner-right-down, corner-right-up, corner-up-left, corner-up-right, crosshair, database, divide-circle, divide-square, dollar-sign, download, external-link, feather, frown, hash, headphones, help-circle, info, italic, key, layout, life-buoy, link-2, link, loader, lock, log-in, log-out, maximize, meh, minimize, minimize-2, minus-circle, minus-square, minus, monitor, moon, more-horizontal, more-vertical, move, music, navigation-2, navigation, octagon, pause-circle, percent, plus-circle, plus-square, plus, power, radio, rss, search, server, share, shopping-bag, sidebar, smartphone, smile, square, table-2, tablet, target, terminal, trash-2, trash, triangle, tv, type, upload, x-circle, x-octagon, x-square, x, zoom-in, zoom-out
 *
 * The MIT License (MIT) (for the icons listed above)
 *
 * Copyright (c) 2013-present Cole Bemis
 *
 * Permission is hereby granted, free of charge, to any person obtaining a copy
 * of this software and associated documentation files (the "Software"), to deal
 * in the Software without restriction, including without limitation the rights
 * to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
 * copies of the Software, and to permit persons to whom the Software is
 * furnished to do so, subject to the following conditions:
 *
 * The above copyright notice and this permission notice shall be included in all
 * copies or substantial portions of the Software.
 *
 * THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
 * IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
 * FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
 * AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
 * LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
 * OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
 * SOFTWARE.
 *
 */const n=[["path",{d:"M12 15V3"}],["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"}],["path",{d:"m7 10 5 5 5-5"}]];J(e,Z({name:"download"},()=>r,{get iconNode(){return n},children:(a,o)=>{var i=W(),s=R(i);Y(s,t,"default",{}),y(a,i)},$$slots:{default:!0}}))}function Ul(e,t){const r=K(t,["children","$$slots","$$events","$$legacy"]);/**
 * @license lucide-svelte v1.0.1 - ISC
 *
 * ISC License
 *
 * Copyright (c) 2026 Lucide Icons and Contributors
 *
 * Permission to use, copy, modify, and/or distribute this software for any
 * purpose with or without fee is hereby granted, provided that the above
 * copyright notice and this permission notice appear in all copies.
 *
 * THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES
 * WITH REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF
 * MERCHANTABILITY AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR
 * ANY SPECIAL, DIRECT, INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES
 * WHATSOEVER RESULTING FROM LOSS OF USE, DATA OR PROFITS, WHETHER IN AN
 * ACTION OF CONTRACT, NEGLIGENCE OR OTHER TORTIOUS ACTION, ARISING OUT OF
 * OR IN CONNECTION WITH THE USE OR PERFORMANCE OF THIS SOFTWARE.
 *
 * ---
 *
 * The following Lucide icons are derived from the Feather project:
 *
 * airplay, alert-circle, alert-octagon, alert-triangle, aperture, arrow-down-circle, arrow-down-left, arrow-down-right, arrow-down, arrow-left-circle, arrow-left, arrow-right-circle, arrow-right, arrow-up-circle, arrow-up-left, arrow-up-right, arrow-up, at-sign, calendar, cast, check, chevron-down, chevron-left, chevron-right, chevron-up, chevrons-down, chevrons-left, chevrons-right, chevrons-up, circle, clipboard, clock, code, columns, command, compass, corner-down-left, corner-down-right, corner-left-down, corner-left-up, corner-right-down, corner-right-up, corner-up-left, corner-up-right, crosshair, database, divide-circle, divide-square, dollar-sign, download, external-link, feather, frown, hash, headphones, help-circle, info, italic, key, layout, life-buoy, link-2, link, loader, lock, log-in, log-out, maximize, meh, minimize, minimize-2, minus-circle, minus-square, minus, monitor, moon, more-horizontal, more-vertical, move, music, navigation-2, navigation, octagon, pause-circle, percent, plus-circle, plus-square, plus, power, radio, rss, search, server, share, shopping-bag, sidebar, smartphone, smile, square, table-2, tablet, target, terminal, trash-2, trash, triangle, tv, type, upload, x-circle, x-octagon, x-square, x, zoom-in, zoom-out
 *
 * The MIT License (MIT) (for the icons listed above)
 *
 * Copyright (c) 2013-present Cole Bemis
 *
 * Permission is hereby granted, free of charge, to any person obtaining a copy
 * of this software and associated documentation files (the "Software"), to deal
 * in the Software without restriction, including without limitation the rights
 * to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
 * copies of the Software, and to permit persons to whom the Software is
 * furnished to do so, subject to the following conditions:
 *
 * The above copyright notice and this permission notice shall be included in all
 * copies or substantial portions of the Software.
 *
 * THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
 * IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
 * FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
 * AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
 * LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
 * OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
 * SOFTWARE.
 *
 */const n=[["path",{d:"M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z"}],["path",{d:"M14 2v5a1 1 0 0 0 1 1h5"}],["path",{d:"M10 9H8"}],["path",{d:"M16 13H8"}],["path",{d:"M16 17H8"}]];J(e,Z({name:"file-text"},()=>r,{get iconNode(){return n},children:(a,o)=>{var i=W(),s=R(i);Y(s,t,"default",{}),y(a,i)},$$slots:{default:!0}}))}function ql(e,t){const r=K(t,["children","$$slots","$$events","$$legacy"]);/**
 * @license lucide-svelte v1.0.1 - ISC
 *
 * ISC License
 *
 * Copyright (c) 2026 Lucide Icons and Contributors
 *
 * Permission to use, copy, modify, and/or distribute this software for any
 * purpose with or without fee is hereby granted, provided that the above
 * copyright notice and this permission notice appear in all copies.
 *
 * THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES
 * WITH REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF
 * MERCHANTABILITY AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR
 * ANY SPECIAL, DIRECT, INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES
 * WHATSOEVER RESULTING FROM LOSS OF USE, DATA OR PROFITS, WHETHER IN AN
 * ACTION OF CONTRACT, NEGLIGENCE OR OTHER TORTIOUS ACTION, ARISING OUT OF
 * OR IN CONNECTION WITH THE USE OR PERFORMANCE OF THIS SOFTWARE.
 *
 * ---
 *
 * The following Lucide icons are derived from the Feather project:
 *
 * airplay, alert-circle, alert-octagon, alert-triangle, aperture, arrow-down-circle, arrow-down-left, arrow-down-right, arrow-down, arrow-left-circle, arrow-left, arrow-right-circle, arrow-right, arrow-up-circle, arrow-up-left, arrow-up-right, arrow-up, at-sign, calendar, cast, check, chevron-down, chevron-left, chevron-right, chevron-up, chevrons-down, chevrons-left, chevrons-right, chevrons-up, circle, clipboard, clock, code, columns, command, compass, corner-down-left, corner-down-right, corner-left-down, corner-left-up, corner-right-down, corner-right-up, corner-up-left, corner-up-right, crosshair, database, divide-circle, divide-square, dollar-sign, download, external-link, feather, frown, hash, headphones, help-circle, info, italic, key, layout, life-buoy, link-2, link, loader, lock, log-in, log-out, maximize, meh, minimize, minimize-2, minus-circle, minus-square, minus, monitor, moon, more-horizontal, more-vertical, move, music, navigation-2, navigation, octagon, pause-circle, percent, plus-circle, plus-square, plus, power, radio, rss, search, server, share, shopping-bag, sidebar, smartphone, smile, square, table-2, tablet, target, terminal, trash-2, trash, triangle, tv, type, upload, x-circle, x-octagon, x-square, x, zoom-in, zoom-out
 *
 * The MIT License (MIT) (for the icons listed above)
 *
 * Copyright (c) 2013-present Cole Bemis
 *
 * Permission is hereby granted, free of charge, to any person obtaining a copy
 * of this software and associated documentation files (the "Software"), to deal
 * in the Software without restriction, including without limitation the rights
 * to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
 * copies of the Software, and to permit persons to whom the Software is
 * furnished to do so, subject to the following conditions:
 *
 * The above copyright notice and this permission notice shall be included in all
 * copies or substantial portions of the Software.
 *
 * THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
 * IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
 * FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
 * AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
 * LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
 * OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
 * SOFTWARE.
 *
 */const n=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2"}],["path",{d:"M7 3v18"}],["path",{d:"M3 7.5h4"}],["path",{d:"M3 12h18"}],["path",{d:"M3 16.5h4"}],["path",{d:"M17 3v18"}],["path",{d:"M17 7.5h4"}],["path",{d:"M17 16.5h4"}]];J(e,Z({name:"film"},()=>r,{get iconNode(){return n},children:(a,o)=>{var i=W(),s=R(i);Y(s,t,"default",{}),y(a,i)},$$slots:{default:!0}}))}function Bl(e,t){const r=K(t,["children","$$slots","$$events","$$legacy"]);/**
 * @license lucide-svelte v1.0.1 - ISC
 *
 * ISC License
 *
 * Copyright (c) 2026 Lucide Icons and Contributors
 *
 * Permission to use, copy, modify, and/or distribute this software for any
 * purpose with or without fee is hereby granted, provided that the above
 * copyright notice and this permission notice appear in all copies.
 *
 * THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES
 * WITH REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF
 * MERCHANTABILITY AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR
 * ANY SPECIAL, DIRECT, INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES
 * WHATSOEVER RESULTING FROM LOSS OF USE, DATA OR PROFITS, WHETHER IN AN
 * ACTION OF CONTRACT, NEGLIGENCE OR OTHER TORTIOUS ACTION, ARISING OUT OF
 * OR IN CONNECTION WITH THE USE OR PERFORMANCE OF THIS SOFTWARE.
 *
 * ---
 *
 * The following Lucide icons are derived from the Feather project:
 *
 * airplay, alert-circle, alert-octagon, alert-triangle, aperture, arrow-down-circle, arrow-down-left, arrow-down-right, arrow-down, arrow-left-circle, arrow-left, arrow-right-circle, arrow-right, arrow-up-circle, arrow-up-left, arrow-up-right, arrow-up, at-sign, calendar, cast, check, chevron-down, chevron-left, chevron-right, chevron-up, chevrons-down, chevrons-left, chevrons-right, chevrons-up, circle, clipboard, clock, code, columns, command, compass, corner-down-left, corner-down-right, corner-left-down, corner-left-up, corner-right-down, corner-right-up, corner-up-left, corner-up-right, crosshair, database, divide-circle, divide-square, dollar-sign, download, external-link, feather, frown, hash, headphones, help-circle, info, italic, key, layout, life-buoy, link-2, link, loader, lock, log-in, log-out, maximize, meh, minimize, minimize-2, minus-circle, minus-square, minus, monitor, moon, more-horizontal, more-vertical, move, music, navigation-2, navigation, octagon, pause-circle, percent, plus-circle, plus-square, plus, power, radio, rss, search, server, share, shopping-bag, sidebar, smartphone, smile, square, table-2, tablet, target, terminal, trash-2, trash, triangle, tv, type, upload, x-circle, x-octagon, x-square, x, zoom-in, zoom-out
 *
 * The MIT License (MIT) (for the icons listed above)
 *
 * Copyright (c) 2013-present Cole Bemis
 *
 * Permission is hereby granted, free of charge, to any person obtaining a copy
 * of this software and associated documentation files (the "Software"), to deal
 * in the Software without restriction, including without limitation the rights
 * to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
 * copies of the Software, and to permit persons to whom the Software is
 * furnished to do so, subject to the following conditions:
 *
 * The above copyright notice and this permission notice shall be included in all
 * copies or substantial portions of the Software.
 *
 * THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
 * IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
 * FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
 * AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
 * LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
 * OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
 * SOFTWARE.
 *
 */const n=[["path",{d:"M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 18 0v7a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3"}]];J(e,Z({name:"headphones"},()=>r,{get iconNode(){return n},children:(a,o)=>{var i=W(),s=R(i);Y(s,t,"default",{}),y(a,i)},$$slots:{default:!0}}))}function Wl(e,t){const r=K(t,["children","$$slots","$$events","$$legacy"]);/**
 * @license lucide-svelte v1.0.1 - ISC
 *
 * ISC License
 *
 * Copyright (c) 2026 Lucide Icons and Contributors
 *
 * Permission to use, copy, modify, and/or distribute this software for any
 * purpose with or without fee is hereby granted, provided that the above
 * copyright notice and this permission notice appear in all copies.
 *
 * THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES
 * WITH REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF
 * MERCHANTABILITY AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR
 * ANY SPECIAL, DIRECT, INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES
 * WHATSOEVER RESULTING FROM LOSS OF USE, DATA OR PROFITS, WHETHER IN AN
 * ACTION OF CONTRACT, NEGLIGENCE OR OTHER TORTIOUS ACTION, ARISING OUT OF
 * OR IN CONNECTION WITH THE USE OR PERFORMANCE OF THIS SOFTWARE.
 *
 * ---
 *
 * The following Lucide icons are derived from the Feather project:
 *
 * airplay, alert-circle, alert-octagon, alert-triangle, aperture, arrow-down-circle, arrow-down-left, arrow-down-right, arrow-down, arrow-left-circle, arrow-left, arrow-right-circle, arrow-right, arrow-up-circle, arrow-up-left, arrow-up-right, arrow-up, at-sign, calendar, cast, check, chevron-down, chevron-left, chevron-right, chevron-up, chevrons-down, chevrons-left, chevrons-right, chevrons-up, circle, clipboard, clock, code, columns, command, compass, corner-down-left, corner-down-right, corner-left-down, corner-left-up, corner-right-down, corner-right-up, corner-up-left, corner-up-right, crosshair, database, divide-circle, divide-square, dollar-sign, download, external-link, feather, frown, hash, headphones, help-circle, info, italic, key, layout, life-buoy, link-2, link, loader, lock, log-in, log-out, maximize, meh, minimize, minimize-2, minus-circle, minus-square, minus, monitor, moon, more-horizontal, more-vertical, move, music, navigation-2, navigation, octagon, pause-circle, percent, plus-circle, plus-square, plus, power, radio, rss, search, server, share, shopping-bag, sidebar, smartphone, smile, square, table-2, tablet, target, terminal, trash-2, trash, triangle, tv, type, upload, x-circle, x-octagon, x-square, x, zoom-in, zoom-out
 *
 * The MIT License (MIT) (for the icons listed above)
 *
 * Copyright (c) 2013-present Cole Bemis
 *
 * Permission is hereby granted, free of charge, to any person obtaining a copy
 * of this software and associated documentation files (the "Software"), to deal
 * in the Software without restriction, including without limitation the rights
 * to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
 * copies of the Software, and to permit persons to whom the Software is
 * furnished to do so, subject to the following conditions:
 *
 * The above copyright notice and this permission notice shall be included in all
 * copies or substantial portions of the Software.
 *
 * THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
 * IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
 * FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
 * AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
 * LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
 * OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
 * SOFTWARE.
 *
 */const n=[["path",{d:"M6 16c5 0 7-8 12-8a4 4 0 0 1 0 8c-5 0-7-8-12-8a4 4 0 1 0 0 8"}]];J(e,Z({name:"infinity"},()=>r,{get iconNode(){return n},children:(a,o)=>{var i=W(),s=R(i);Y(s,t,"default",{}),y(a,i)},$$slots:{default:!0}}))}function Gl(e,t){const r=K(t,["children","$$slots","$$events","$$legacy"]);/**
 * @license lucide-svelte v1.0.1 - ISC
 *
 * ISC License
 *
 * Copyright (c) 2026 Lucide Icons and Contributors
 *
 * Permission to use, copy, modify, and/or distribute this software for any
 * purpose with or without fee is hereby granted, provided that the above
 * copyright notice and this permission notice appear in all copies.
 *
 * THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES
 * WITH REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF
 * MERCHANTABILITY AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR
 * ANY SPECIAL, DIRECT, INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES
 * WHATSOEVER RESULTING FROM LOSS OF USE, DATA OR PROFITS, WHETHER IN AN
 * ACTION OF CONTRACT, NEGLIGENCE OR OTHER TORTIOUS ACTION, ARISING OUT OF
 * OR IN CONNECTION WITH THE USE OR PERFORMANCE OF THIS SOFTWARE.
 *
 * ---
 *
 * The following Lucide icons are derived from the Feather project:
 *
 * airplay, alert-circle, alert-octagon, alert-triangle, aperture, arrow-down-circle, arrow-down-left, arrow-down-right, arrow-down, arrow-left-circle, arrow-left, arrow-right-circle, arrow-right, arrow-up-circle, arrow-up-left, arrow-up-right, arrow-up, at-sign, calendar, cast, check, chevron-down, chevron-left, chevron-right, chevron-up, chevrons-down, chevrons-left, chevrons-right, chevrons-up, circle, clipboard, clock, code, columns, command, compass, corner-down-left, corner-down-right, corner-left-down, corner-left-up, corner-right-down, corner-right-up, corner-up-left, corner-up-right, crosshair, database, divide-circle, divide-square, dollar-sign, download, external-link, feather, frown, hash, headphones, help-circle, info, italic, key, layout, life-buoy, link-2, link, loader, lock, log-in, log-out, maximize, meh, minimize, minimize-2, minus-circle, minus-square, minus, monitor, moon, more-horizontal, more-vertical, move, music, navigation-2, navigation, octagon, pause-circle, percent, plus-circle, plus-square, plus, power, radio, rss, search, server, share, shopping-bag, sidebar, smartphone, smile, square, table-2, tablet, target, terminal, trash-2, trash, triangle, tv, type, upload, x-circle, x-octagon, x-square, x, zoom-in, zoom-out
 *
 * The MIT License (MIT) (for the icons listed above)
 *
 * Copyright (c) 2013-present Cole Bemis
 *
 * Permission is hereby granted, free of charge, to any person obtaining a copy
 * of this software and associated documentation files (the "Software"), to deal
 * in the Software without restriction, including without limitation the rights
 * to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
 * copies of the Software, and to permit persons to whom the Software is
 * furnished to do so, subject to the following conditions:
 *
 * The above copyright notice and this permission notice shall be included in all
 * copies or substantial portions of the Software.
 *
 * THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
 * IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
 * FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
 * AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
 * LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
 * OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
 * SOFTWARE.
 *
 */const n=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M12 16v-4"}],["path",{d:"M12 8h.01"}]];J(e,Z({name:"info"},()=>r,{get iconNode(){return n},children:(a,o)=>{var i=W(),s=R(i);Y(s,t,"default",{}),y(a,i)},$$slots:{default:!0}}))}function Kl(e,t){const r=K(t,["children","$$slots","$$events","$$legacy"]);/**
 * @license lucide-svelte v1.0.1 - ISC
 *
 * ISC License
 *
 * Copyright (c) 2026 Lucide Icons and Contributors
 *
 * Permission to use, copy, modify, and/or distribute this software for any
 * purpose with or without fee is hereby granted, provided that the above
 * copyright notice and this permission notice appear in all copies.
 *
 * THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES
 * WITH REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF
 * MERCHANTABILITY AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR
 * ANY SPECIAL, DIRECT, INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES
 * WHATSOEVER RESULTING FROM LOSS OF USE, DATA OR PROFITS, WHETHER IN AN
 * ACTION OF CONTRACT, NEGLIGENCE OR OTHER TORTIOUS ACTION, ARISING OUT OF
 * OR IN CONNECTION WITH THE USE OR PERFORMANCE OF THIS SOFTWARE.
 *
 * ---
 *
 * The following Lucide icons are derived from the Feather project:
 *
 * airplay, alert-circle, alert-octagon, alert-triangle, aperture, arrow-down-circle, arrow-down-left, arrow-down-right, arrow-down, arrow-left-circle, arrow-left, arrow-right-circle, arrow-right, arrow-up-circle, arrow-up-left, arrow-up-right, arrow-up, at-sign, calendar, cast, check, chevron-down, chevron-left, chevron-right, chevron-up, chevrons-down, chevrons-left, chevrons-right, chevrons-up, circle, clipboard, clock, code, columns, command, compass, corner-down-left, corner-down-right, corner-left-down, corner-left-up, corner-right-down, corner-right-up, corner-up-left, corner-up-right, crosshair, database, divide-circle, divide-square, dollar-sign, download, external-link, feather, frown, hash, headphones, help-circle, info, italic, key, layout, life-buoy, link-2, link, loader, lock, log-in, log-out, maximize, meh, minimize, minimize-2, minus-circle, minus-square, minus, monitor, moon, more-horizontal, more-vertical, move, music, navigation-2, navigation, octagon, pause-circle, percent, plus-circle, plus-square, plus, power, radio, rss, search, server, share, shopping-bag, sidebar, smartphone, smile, square, table-2, tablet, target, terminal, trash-2, trash, triangle, tv, type, upload, x-circle, x-octagon, x-square, x, zoom-in, zoom-out
 *
 * The MIT License (MIT) (for the icons listed above)
 *
 * Copyright (c) 2013-present Cole Bemis
 *
 * Permission is hereby granted, free of charge, to any person obtaining a copy
 * of this software and associated documentation files (the "Software"), to deal
 * in the Software without restriction, including without limitation the rights
 * to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
 * copies of the Software, and to permit persons to whom the Software is
 * furnished to do so, subject to the following conditions:
 *
 * The above copyright notice and this permission notice shall be included in all
 * copies or substantial portions of the Software.
 *
 * THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
 * IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
 * FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
 * AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
 * LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
 * OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
 * SOFTWARE.
 *
 */const n=[["path",{d:"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z"}],["path",{d:"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12"}],["path",{d:"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17"}]];J(e,Z({name:"layers"},()=>r,{get iconNode(){return n},children:(a,o)=>{var i=W(),s=R(i);Y(s,t,"default",{}),y(a,i)},$$slots:{default:!0}}))}function Ya(e,t){const r=K(t,["children","$$slots","$$events","$$legacy"]);/**
 * @license lucide-svelte v1.0.1 - ISC
 *
 * ISC License
 *
 * Copyright (c) 2026 Lucide Icons and Contributors
 *
 * Permission to use, copy, modify, and/or distribute this software for any
 * purpose with or without fee is hereby granted, provided that the above
 * copyright notice and this permission notice appear in all copies.
 *
 * THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES
 * WITH REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF
 * MERCHANTABILITY AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR
 * ANY SPECIAL, DIRECT, INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES
 * WHATSOEVER RESULTING FROM LOSS OF USE, DATA OR PROFITS, WHETHER IN AN
 * ACTION OF CONTRACT, NEGLIGENCE OR OTHER TORTIOUS ACTION, ARISING OUT OF
 * OR IN CONNECTION WITH THE USE OR PERFORMANCE OF THIS SOFTWARE.
 *
 * ---
 *
 * The following Lucide icons are derived from the Feather project:
 *
 * airplay, alert-circle, alert-octagon, alert-triangle, aperture, arrow-down-circle, arrow-down-left, arrow-down-right, arrow-down, arrow-left-circle, arrow-left, arrow-right-circle, arrow-right, arrow-up-circle, arrow-up-left, arrow-up-right, arrow-up, at-sign, calendar, cast, check, chevron-down, chevron-left, chevron-right, chevron-up, chevrons-down, chevrons-left, chevrons-right, chevrons-up, circle, clipboard, clock, code, columns, command, compass, corner-down-left, corner-down-right, corner-left-down, corner-left-up, corner-right-down, corner-right-up, corner-up-left, corner-up-right, crosshair, database, divide-circle, divide-square, dollar-sign, download, external-link, feather, frown, hash, headphones, help-circle, info, italic, key, layout, life-buoy, link-2, link, loader, lock, log-in, log-out, maximize, meh, minimize, minimize-2, minus-circle, minus-square, minus, monitor, moon, more-horizontal, more-vertical, move, music, navigation-2, navigation, octagon, pause-circle, percent, plus-circle, plus-square, plus, power, radio, rss, search, server, share, shopping-bag, sidebar, smartphone, smile, square, table-2, tablet, target, terminal, trash-2, trash, triangle, tv, type, upload, x-circle, x-octagon, x-square, x, zoom-in, zoom-out
 *
 * The MIT License (MIT) (for the icons listed above)
 *
 * Copyright (c) 2013-present Cole Bemis
 *
 * Permission is hereby granted, free of charge, to any person obtaining a copy
 * of this software and associated documentation files (the "Software"), to deal
 * in the Software without restriction, including without limitation the rights
 * to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
 * copies of the Software, and to permit persons to whom the Software is
 * furnished to do so, subject to the following conditions:
 *
 * The above copyright notice and this permission notice shall be included in all
 * copies or substantial portions of the Software.
 *
 * THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
 * IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
 * FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
 * AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
 * LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
 * OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
 * SOFTWARE.
 *
 */const n=[["path",{d:"M21 12a9 9 0 1 1-6.219-8.56"}]];J(e,Z({name:"loader-circle"},()=>r,{get iconNode(){return n},children:(a,o)=>{var i=W(),s=R(i);Y(s,t,"default",{}),y(a,i)},$$slots:{default:!0}}))}function Yl(e,t){const r=K(t,["children","$$slots","$$events","$$legacy"]);/**
 * @license lucide-svelte v1.0.1 - ISC
 *
 * ISC License
 *
 * Copyright (c) 2026 Lucide Icons and Contributors
 *
 * Permission to use, copy, modify, and/or distribute this software for any
 * purpose with or without fee is hereby granted, provided that the above
 * copyright notice and this permission notice appear in all copies.
 *
 * THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES
 * WITH REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF
 * MERCHANTABILITY AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR
 * ANY SPECIAL, DIRECT, INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES
 * WHATSOEVER RESULTING FROM LOSS OF USE, DATA OR PROFITS, WHETHER IN AN
 * ACTION OF CONTRACT, NEGLIGENCE OR OTHER TORTIOUS ACTION, ARISING OUT OF
 * OR IN CONNECTION WITH THE USE OR PERFORMANCE OF THIS SOFTWARE.
 *
 * ---
 *
 * The following Lucide icons are derived from the Feather project:
 *
 * airplay, alert-circle, alert-octagon, alert-triangle, aperture, arrow-down-circle, arrow-down-left, arrow-down-right, arrow-down, arrow-left-circle, arrow-left, arrow-right-circle, arrow-right, arrow-up-circle, arrow-up-left, arrow-up-right, arrow-up, at-sign, calendar, cast, check, chevron-down, chevron-left, chevron-right, chevron-up, chevrons-down, chevrons-left, chevrons-right, chevrons-up, circle, clipboard, clock, code, columns, command, compass, corner-down-left, corner-down-right, corner-left-down, corner-left-up, corner-right-down, corner-right-up, corner-up-left, corner-up-right, crosshair, database, divide-circle, divide-square, dollar-sign, download, external-link, feather, frown, hash, headphones, help-circle, info, italic, key, layout, life-buoy, link-2, link, loader, lock, log-in, log-out, maximize, meh, minimize, minimize-2, minus-circle, minus-square, minus, monitor, moon, more-horizontal, more-vertical, move, music, navigation-2, navigation, octagon, pause-circle, percent, plus-circle, plus-square, plus, power, radio, rss, search, server, share, shopping-bag, sidebar, smartphone, smile, square, table-2, tablet, target, terminal, trash-2, trash, triangle, tv, type, upload, x-circle, x-octagon, x-square, x, zoom-in, zoom-out
 *
 * The MIT License (MIT) (for the icons listed above)
 *
 * Copyright (c) 2013-present Cole Bemis
 *
 * Permission is hereby granted, free of charge, to any person obtaining a copy
 * of this software and associated documentation files (the "Software"), to deal
 * in the Software without restriction, including without limitation the rights
 * to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
 * copies of the Software, and to permit persons to whom the Software is
 * furnished to do so, subject to the following conditions:
 *
 * The above copyright notice and this permission notice shall be included in all
 * copies or substantial portions of the Software.
 *
 * THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
 * IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
 * FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
 * AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
 * LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
 * OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
 * SOFTWARE.
 *
 */const n=[["rect",{width:"18",height:"11",x:"3",y:"11",rx:"2",ry:"2"}],["path",{d:"M7 11V7a5 5 0 0 1 10 0v4"}]];J(e,Z({name:"lock"},()=>r,{get iconNode(){return n},children:(a,o)=>{var i=W(),s=R(i);Y(s,t,"default",{}),y(a,i)},$$slots:{default:!0}}))}function Ql(e,t){const r=K(t,["children","$$slots","$$events","$$legacy"]);/**
 * @license lucide-svelte v1.0.1 - ISC
 *
 * ISC License
 *
 * Copyright (c) 2026 Lucide Icons and Contributors
 *
 * Permission to use, copy, modify, and/or distribute this software for any
 * purpose with or without fee is hereby granted, provided that the above
 * copyright notice and this permission notice appear in all copies.
 *
 * THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES
 * WITH REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF
 * MERCHANTABILITY AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR
 * ANY SPECIAL, DIRECT, INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES
 * WHATSOEVER RESULTING FROM LOSS OF USE, DATA OR PROFITS, WHETHER IN AN
 * ACTION OF CONTRACT, NEGLIGENCE OR OTHER TORTIOUS ACTION, ARISING OUT OF
 * OR IN CONNECTION WITH THE USE OR PERFORMANCE OF THIS SOFTWARE.
 *
 * ---
 *
 * The following Lucide icons are derived from the Feather project:
 *
 * airplay, alert-circle, alert-octagon, alert-triangle, aperture, arrow-down-circle, arrow-down-left, arrow-down-right, arrow-down, arrow-left-circle, arrow-left, arrow-right-circle, arrow-right, arrow-up-circle, arrow-up-left, arrow-up-right, arrow-up, at-sign, calendar, cast, check, chevron-down, chevron-left, chevron-right, chevron-up, chevrons-down, chevrons-left, chevrons-right, chevrons-up, circle, clipboard, clock, code, columns, command, compass, corner-down-left, corner-down-right, corner-left-down, corner-left-up, corner-right-down, corner-right-up, corner-up-left, corner-up-right, crosshair, database, divide-circle, divide-square, dollar-sign, download, external-link, feather, frown, hash, headphones, help-circle, info, italic, key, layout, life-buoy, link-2, link, loader, lock, log-in, log-out, maximize, meh, minimize, minimize-2, minus-circle, minus-square, minus, monitor, moon, more-horizontal, more-vertical, move, music, navigation-2, navigation, octagon, pause-circle, percent, plus-circle, plus-square, plus, power, radio, rss, search, server, share, shopping-bag, sidebar, smartphone, smile, square, table-2, tablet, target, terminal, trash-2, trash, triangle, tv, type, upload, x-circle, x-octagon, x-square, x, zoom-in, zoom-out
 *
 * The MIT License (MIT) (for the icons listed above)
 *
 * Copyright (c) 2013-present Cole Bemis
 *
 * Permission is hereby granted, free of charge, to any person obtaining a copy
 * of this software and associated documentation files (the "Software"), to deal
 * in the Software without restriction, including without limitation the rights
 * to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
 * copies of the Software, and to permit persons to whom the Software is
 * furnished to do so, subject to the following conditions:
 *
 * The above copyright notice and this permission notice shall be included in all
 * copies or substantial portions of the Software.
 *
 * THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
 * IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
 * FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
 * AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
 * LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
 * OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
 * SOFTWARE.
 *
 */const n=[["path",{d:"m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7"}],["rect",{x:"2",y:"4",width:"20",height:"16",rx:"2"}]];J(e,Z({name:"mail"},()=>r,{get iconNode(){return n},children:(a,o)=>{var i=W(),s=R(i);Y(s,t,"default",{}),y(a,i)},$$slots:{default:!0}}))}function Xl(e,t){const r=K(t,["children","$$slots","$$events","$$legacy"]);/**
 * @license lucide-svelte v1.0.1 - ISC
 *
 * ISC License
 *
 * Copyright (c) 2026 Lucide Icons and Contributors
 *
 * Permission to use, copy, modify, and/or distribute this software for any
 * purpose with or without fee is hereby granted, provided that the above
 * copyright notice and this permission notice appear in all copies.
 *
 * THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES
 * WITH REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF
 * MERCHANTABILITY AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR
 * ANY SPECIAL, DIRECT, INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES
 * WHATSOEVER RESULTING FROM LOSS OF USE, DATA OR PROFITS, WHETHER IN AN
 * ACTION OF CONTRACT, NEGLIGENCE OR OTHER TORTIOUS ACTION, ARISING OUT OF
 * OR IN CONNECTION WITH THE USE OR PERFORMANCE OF THIS SOFTWARE.
 *
 * ---
 *
 * The following Lucide icons are derived from the Feather project:
 *
 * airplay, alert-circle, alert-octagon, alert-triangle, aperture, arrow-down-circle, arrow-down-left, arrow-down-right, arrow-down, arrow-left-circle, arrow-left, arrow-right-circle, arrow-right, arrow-up-circle, arrow-up-left, arrow-up-right, arrow-up, at-sign, calendar, cast, check, chevron-down, chevron-left, chevron-right, chevron-up, chevrons-down, chevrons-left, chevrons-right, chevrons-up, circle, clipboard, clock, code, columns, command, compass, corner-down-left, corner-down-right, corner-left-down, corner-left-up, corner-right-down, corner-right-up, corner-up-left, corner-up-right, crosshair, database, divide-circle, divide-square, dollar-sign, download, external-link, feather, frown, hash, headphones, help-circle, info, italic, key, layout, life-buoy, link-2, link, loader, lock, log-in, log-out, maximize, meh, minimize, minimize-2, minus-circle, minus-square, minus, monitor, moon, more-horizontal, more-vertical, move, music, navigation-2, navigation, octagon, pause-circle, percent, plus-circle, plus-square, plus, power, radio, rss, search, server, share, shopping-bag, sidebar, smartphone, smile, square, table-2, tablet, target, terminal, trash-2, trash, triangle, tv, type, upload, x-circle, x-octagon, x-square, x, zoom-in, zoom-out
 *
 * The MIT License (MIT) (for the icons listed above)
 *
 * Copyright (c) 2013-present Cole Bemis
 *
 * Permission is hereby granted, free of charge, to any person obtaining a copy
 * of this software and associated documentation files (the "Software"), to deal
 * in the Software without restriction, including without limitation the rights
 * to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
 * copies of the Software, and to permit persons to whom the Software is
 * furnished to do so, subject to the following conditions:
 *
 * The above copyright notice and this permission notice shall be included in all
 * copies or substantial portions of the Software.
 *
 * THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
 * IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
 * FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
 * AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
 * LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
 * OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
 * SOFTWARE.
 *
 */const n=[["path",{d:"M4 5h16"}],["path",{d:"M4 12h16"}],["path",{d:"M4 19h16"}]];J(e,Z({name:"menu"},()=>r,{get iconNode(){return n},children:(a,o)=>{var i=W(),s=R(i);Y(s,t,"default",{}),y(a,i)},$$slots:{default:!0}}))}function io(e,t){const r=K(t,["children","$$slots","$$events","$$legacy"]);/**
 * @license lucide-svelte v1.0.1 - ISC
 *
 * ISC License
 *
 * Copyright (c) 2026 Lucide Icons and Contributors
 *
 * Permission to use, copy, modify, and/or distribute this software for any
 * purpose with or without fee is hereby granted, provided that the above
 * copyright notice and this permission notice appear in all copies.
 *
 * THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES
 * WITH REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF
 * MERCHANTABILITY AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR
 * ANY SPECIAL, DIRECT, INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES
 * WHATSOEVER RESULTING FROM LOSS OF USE, DATA OR PROFITS, WHETHER IN AN
 * ACTION OF CONTRACT, NEGLIGENCE OR OTHER TORTIOUS ACTION, ARISING OUT OF
 * OR IN CONNECTION WITH THE USE OR PERFORMANCE OF THIS SOFTWARE.
 *
 * ---
 *
 * The following Lucide icons are derived from the Feather project:
 *
 * airplay, alert-circle, alert-octagon, alert-triangle, aperture, arrow-down-circle, arrow-down-left, arrow-down-right, arrow-down, arrow-left-circle, arrow-left, arrow-right-circle, arrow-right, arrow-up-circle, arrow-up-left, arrow-up-right, arrow-up, at-sign, calendar, cast, check, chevron-down, chevron-left, chevron-right, chevron-up, chevrons-down, chevrons-left, chevrons-right, chevrons-up, circle, clipboard, clock, code, columns, command, compass, corner-down-left, corner-down-right, corner-left-down, corner-left-up, corner-right-down, corner-right-up, corner-up-left, corner-up-right, crosshair, database, divide-circle, divide-square, dollar-sign, download, external-link, feather, frown, hash, headphones, help-circle, info, italic, key, layout, life-buoy, link-2, link, loader, lock, log-in, log-out, maximize, meh, minimize, minimize-2, minus-circle, minus-square, minus, monitor, moon, more-horizontal, more-vertical, move, music, navigation-2, navigation, octagon, pause-circle, percent, plus-circle, plus-square, plus, power, radio, rss, search, server, share, shopping-bag, sidebar, smartphone, smile, square, table-2, tablet, target, terminal, trash-2, trash, triangle, tv, type, upload, x-circle, x-octagon, x-square, x, zoom-in, zoom-out
 *
 * The MIT License (MIT) (for the icons listed above)
 *
 * Copyright (c) 2013-present Cole Bemis
 *
 * Permission is hereby granted, free of charge, to any person obtaining a copy
 * of this software and associated documentation files (the "Software"), to deal
 * in the Software without restriction, including without limitation the rights
 * to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
 * copies of the Software, and to permit persons to whom the Software is
 * furnished to do so, subject to the following conditions:
 *
 * The above copyright notice and this permission notice shall be included in all
 * copies or substantial portions of the Software.
 *
 * THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
 * IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
 * FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
 * AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
 * LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
 * OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
 * SOFTWARE.
 *
 */const n=[["path",{d:"M9 18V5l12-2v13"}],["circle",{cx:"6",cy:"18",r:"3"}],["circle",{cx:"18",cy:"16",r:"3"}]];J(e,Z({name:"music"},()=>r,{get iconNode(){return n},children:(a,o)=>{var i=W(),s=R(i);Y(s,t,"default",{}),y(a,i)},$$slots:{default:!0}}))}function oo(e,t){const r=K(t,["children","$$slots","$$events","$$legacy"]);/**
 * @license lucide-svelte v1.0.1 - ISC
 *
 * ISC License
 *
 * Copyright (c) 2026 Lucide Icons and Contributors
 *
 * Permission to use, copy, modify, and/or distribute this software for any
 * purpose with or without fee is hereby granted, provided that the above
 * copyright notice and this permission notice appear in all copies.
 *
 * THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES
 * WITH REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF
 * MERCHANTABILITY AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR
 * ANY SPECIAL, DIRECT, INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES
 * WHATSOEVER RESULTING FROM LOSS OF USE, DATA OR PROFITS, WHETHER IN AN
 * ACTION OF CONTRACT, NEGLIGENCE OR OTHER TORTIOUS ACTION, ARISING OUT OF
 * OR IN CONNECTION WITH THE USE OR PERFORMANCE OF THIS SOFTWARE.
 *
 * ---
 *
 * The following Lucide icons are derived from the Feather project:
 *
 * airplay, alert-circle, alert-octagon, alert-triangle, aperture, arrow-down-circle, arrow-down-left, arrow-down-right, arrow-down, arrow-left-circle, arrow-left, arrow-right-circle, arrow-right, arrow-up-circle, arrow-up-left, arrow-up-right, arrow-up, at-sign, calendar, cast, check, chevron-down, chevron-left, chevron-right, chevron-up, chevrons-down, chevrons-left, chevrons-right, chevrons-up, circle, clipboard, clock, code, columns, command, compass, corner-down-left, corner-down-right, corner-left-down, corner-left-up, corner-right-down, corner-right-up, corner-up-left, corner-up-right, crosshair, database, divide-circle, divide-square, dollar-sign, download, external-link, feather, frown, hash, headphones, help-circle, info, italic, key, layout, life-buoy, link-2, link, loader, lock, log-in, log-out, maximize, meh, minimize, minimize-2, minus-circle, minus-square, minus, monitor, moon, more-horizontal, more-vertical, move, music, navigation-2, navigation, octagon, pause-circle, percent, plus-circle, plus-square, plus, power, radio, rss, search, server, share, shopping-bag, sidebar, smartphone, smile, square, table-2, tablet, target, terminal, trash-2, trash, triangle, tv, type, upload, x-circle, x-octagon, x-square, x, zoom-in, zoom-out
 *
 * The MIT License (MIT) (for the icons listed above)
 *
 * Copyright (c) 2013-present Cole Bemis
 *
 * Permission is hereby granted, free of charge, to any person obtaining a copy
 * of this software and associated documentation files (the "Software"), to deal
 * in the Software without restriction, including without limitation the rights
 * to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
 * copies of the Software, and to permit persons to whom the Software is
 * furnished to do so, subject to the following conditions:
 *
 * The above copyright notice and this permission notice shall be included in all
 * copies or substantial portions of the Software.
 *
 * THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
 * IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
 * FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
 * AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
 * LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
 * OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
 * SOFTWARE.
 *
 */const n=[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"}],["path",{d:"M12 8v4"}],["path",{d:"M12 16h.01"}]];J(e,Z({name:"shield-alert"},()=>r,{get iconNode(){return n},children:(a,o)=>{var i=W(),s=R(i);Y(s,t,"default",{}),y(a,i)},$$slots:{default:!0}}))}function so(e,t){const r=K(t,["children","$$slots","$$events","$$legacy"]);/**
 * @license lucide-svelte v1.0.1 - ISC
 *
 * ISC License
 *
 * Copyright (c) 2026 Lucide Icons and Contributors
 *
 * Permission to use, copy, modify, and/or distribute this software for any
 * purpose with or without fee is hereby granted, provided that the above
 * copyright notice and this permission notice appear in all copies.
 *
 * THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES
 * WITH REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF
 * MERCHANTABILITY AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR
 * ANY SPECIAL, DIRECT, INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES
 * WHATSOEVER RESULTING FROM LOSS OF USE, DATA OR PROFITS, WHETHER IN AN
 * ACTION OF CONTRACT, NEGLIGENCE OR OTHER TORTIOUS ACTION, ARISING OUT OF
 * OR IN CONNECTION WITH THE USE OR PERFORMANCE OF THIS SOFTWARE.
 *
 * ---
 *
 * The following Lucide icons are derived from the Feather project:
 *
 * airplay, alert-circle, alert-octagon, alert-triangle, aperture, arrow-down-circle, arrow-down-left, arrow-down-right, arrow-down, arrow-left-circle, arrow-left, arrow-right-circle, arrow-right, arrow-up-circle, arrow-up-left, arrow-up-right, arrow-up, at-sign, calendar, cast, check, chevron-down, chevron-left, chevron-right, chevron-up, chevrons-down, chevrons-left, chevrons-right, chevrons-up, circle, clipboard, clock, code, columns, command, compass, corner-down-left, corner-down-right, corner-left-down, corner-left-up, corner-right-down, corner-right-up, corner-up-left, corner-up-right, crosshair, database, divide-circle, divide-square, dollar-sign, download, external-link, feather, frown, hash, headphones, help-circle, info, italic, key, layout, life-buoy, link-2, link, loader, lock, log-in, log-out, maximize, meh, minimize, minimize-2, minus-circle, minus-square, minus, monitor, moon, more-horizontal, more-vertical, move, music, navigation-2, navigation, octagon, pause-circle, percent, plus-circle, plus-square, plus, power, radio, rss, search, server, share, shopping-bag, sidebar, smartphone, smile, square, table-2, tablet, target, terminal, trash-2, trash, triangle, tv, type, upload, x-circle, x-octagon, x-square, x, zoom-in, zoom-out
 *
 * The MIT License (MIT) (for the icons listed above)
 *
 * Copyright (c) 2013-present Cole Bemis
 *
 * Permission is hereby granted, free of charge, to any person obtaining a copy
 * of this software and associated documentation files (the "Software"), to deal
 * in the Software without restriction, including without limitation the rights
 * to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
 * copies of the Software, and to permit persons to whom the Software is
 * furnished to do so, subject to the following conditions:
 *
 * The above copyright notice and this permission notice shall be included in all
 * copies or substantial portions of the Software.
 *
 * THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
 * IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
 * FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
 * AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
 * LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
 * OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
 * SOFTWARE.
 *
 */const n=[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"}],["path",{d:"m9 12 2 2 4-4"}]];J(e,Z({name:"shield-check"},()=>r,{get iconNode(){return n},children:(a,o)=>{var i=W(),s=R(i);Y(s,t,"default",{}),y(a,i)},$$slots:{default:!0}}))}function Zl(e,t){const r=K(t,["children","$$slots","$$events","$$legacy"]);/**
 * @license lucide-svelte v1.0.1 - ISC
 *
 * ISC License
 *
 * Copyright (c) 2026 Lucide Icons and Contributors
 *
 * Permission to use, copy, modify, and/or distribute this software for any
 * purpose with or without fee is hereby granted, provided that the above
 * copyright notice and this permission notice appear in all copies.
 *
 * THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES
 * WITH REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF
 * MERCHANTABILITY AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR
 * ANY SPECIAL, DIRECT, INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES
 * WHATSOEVER RESULTING FROM LOSS OF USE, DATA OR PROFITS, WHETHER IN AN
 * ACTION OF CONTRACT, NEGLIGENCE OR OTHER TORTIOUS ACTION, ARISING OUT OF
 * OR IN CONNECTION WITH THE USE OR PERFORMANCE OF THIS SOFTWARE.
 *
 * ---
 *
 * The following Lucide icons are derived from the Feather project:
 *
 * airplay, alert-circle, alert-octagon, alert-triangle, aperture, arrow-down-circle, arrow-down-left, arrow-down-right, arrow-down, arrow-left-circle, arrow-left, arrow-right-circle, arrow-right, arrow-up-circle, arrow-up-left, arrow-up-right, arrow-up, at-sign, calendar, cast, check, chevron-down, chevron-left, chevron-right, chevron-up, chevrons-down, chevrons-left, chevrons-right, chevrons-up, circle, clipboard, clock, code, columns, command, compass, corner-down-left, corner-down-right, corner-left-down, corner-left-up, corner-right-down, corner-right-up, corner-up-left, corner-up-right, crosshair, database, divide-circle, divide-square, dollar-sign, download, external-link, feather, frown, hash, headphones, help-circle, info, italic, key, layout, life-buoy, link-2, link, loader, lock, log-in, log-out, maximize, meh, minimize, minimize-2, minus-circle, minus-square, minus, monitor, moon, more-horizontal, more-vertical, move, music, navigation-2, navigation, octagon, pause-circle, percent, plus-circle, plus-square, plus, power, radio, rss, search, server, share, shopping-bag, sidebar, smartphone, smile, square, table-2, tablet, target, terminal, trash-2, trash, triangle, tv, type, upload, x-circle, x-octagon, x-square, x, zoom-in, zoom-out
 *
 * The MIT License (MIT) (for the icons listed above)
 *
 * Copyright (c) 2013-present Cole Bemis
 *
 * Permission is hereby granted, free of charge, to any person obtaining a copy
 * of this software and associated documentation files (the "Software"), to deal
 * in the Software without restriction, including without limitation the rights
 * to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
 * copies of the Software, and to permit persons to whom the Software is
 * furnished to do so, subject to the following conditions:
 *
 * The above copyright notice and this permission notice shall be included in all
 * copies or substantial portions of the Software.
 *
 * THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
 * IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
 * FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
 * AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
 * LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
 * OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
 * SOFTWARE.
 *
 */const n=[["rect",{width:"14",height:"20",x:"5",y:"2",rx:"2",ry:"2"}],["path",{d:"M12 18h.01"}]];J(e,Z({name:"smartphone"},()=>r,{get iconNode(){return n},children:(a,o)=>{var i=W(),s=R(i);Y(s,t,"default",{}),y(a,i)},$$slots:{default:!0}}))}function Fr(e,t){const r=K(t,["children","$$slots","$$events","$$legacy"]);/**
 * @license lucide-svelte v1.0.1 - ISC
 *
 * ISC License
 *
 * Copyright (c) 2026 Lucide Icons and Contributors
 *
 * Permission to use, copy, modify, and/or distribute this software for any
 * purpose with or without fee is hereby granted, provided that the above
 * copyright notice and this permission notice appear in all copies.
 *
 * THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES
 * WITH REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF
 * MERCHANTABILITY AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR
 * ANY SPECIAL, DIRECT, INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES
 * WHATSOEVER RESULTING FROM LOSS OF USE, DATA OR PROFITS, WHETHER IN AN
 * ACTION OF CONTRACT, NEGLIGENCE OR OTHER TORTIOUS ACTION, ARISING OUT OF
 * OR IN CONNECTION WITH THE USE OR PERFORMANCE OF THIS SOFTWARE.
 *
 * ---
 *
 * The following Lucide icons are derived from the Feather project:
 *
 * airplay, alert-circle, alert-octagon, alert-triangle, aperture, arrow-down-circle, arrow-down-left, arrow-down-right, arrow-down, arrow-left-circle, arrow-left, arrow-right-circle, arrow-right, arrow-up-circle, arrow-up-left, arrow-up-right, arrow-up, at-sign, calendar, cast, check, chevron-down, chevron-left, chevron-right, chevron-up, chevrons-down, chevrons-left, chevrons-right, chevrons-up, circle, clipboard, clock, code, columns, command, compass, corner-down-left, corner-down-right, corner-left-down, corner-left-up, corner-right-down, corner-right-up, corner-up-left, corner-up-right, crosshair, database, divide-circle, divide-square, dollar-sign, download, external-link, feather, frown, hash, headphones, help-circle, info, italic, key, layout, life-buoy, link-2, link, loader, lock, log-in, log-out, maximize, meh, minimize, minimize-2, minus-circle, minus-square, minus, monitor, moon, more-horizontal, more-vertical, move, music, navigation-2, navigation, octagon, pause-circle, percent, plus-circle, plus-square, plus, power, radio, rss, search, server, share, shopping-bag, sidebar, smartphone, smile, square, table-2, tablet, target, terminal, trash-2, trash, triangle, tv, type, upload, x-circle, x-octagon, x-square, x, zoom-in, zoom-out
 *
 * The MIT License (MIT) (for the icons listed above)
 *
 * Copyright (c) 2013-present Cole Bemis
 *
 * Permission is hereby granted, free of charge, to any person obtaining a copy
 * of this software and associated documentation files (the "Software"), to deal
 * in the Software without restriction, including without limitation the rights
 * to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
 * copies of the Software, and to permit persons to whom the Software is
 * furnished to do so, subject to the following conditions:
 *
 * The above copyright notice and this permission notice shall be included in all
 * copies or substantial portions of the Software.
 *
 * THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
 * IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
 * FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
 * AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
 * LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
 * OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
 * SOFTWARE.
 *
 */const n=[["path",{d:"M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z"}],["path",{d:"M20 2v4"}],["path",{d:"M22 4h-4"}],["circle",{cx:"4",cy:"20",r:"2"}]];J(e,Z({name:"sparkles"},()=>r,{get iconNode(){return n},children:(a,o)=>{var i=W(),s=R(i);Y(s,t,"default",{}),y(a,i)},$$slots:{default:!0}}))}function Jl(e,t){const r=K(t,["children","$$slots","$$events","$$legacy"]);/**
 * @license lucide-svelte v1.0.1 - ISC
 *
 * ISC License
 *
 * Copyright (c) 2026 Lucide Icons and Contributors
 *
 * Permission to use, copy, modify, and/or distribute this software for any
 * purpose with or without fee is hereby granted, provided that the above
 * copyright notice and this permission notice appear in all copies.
 *
 * THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES
 * WITH REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF
 * MERCHANTABILITY AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR
 * ANY SPECIAL, DIRECT, INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES
 * WHATSOEVER RESULTING FROM LOSS OF USE, DATA OR PROFITS, WHETHER IN AN
 * ACTION OF CONTRACT, NEGLIGENCE OR OTHER TORTIOUS ACTION, ARISING OUT OF
 * OR IN CONNECTION WITH THE USE OR PERFORMANCE OF THIS SOFTWARE.
 *
 * ---
 *
 * The following Lucide icons are derived from the Feather project:
 *
 * airplay, alert-circle, alert-octagon, alert-triangle, aperture, arrow-down-circle, arrow-down-left, arrow-down-right, arrow-down, arrow-left-circle, arrow-left, arrow-right-circle, arrow-right, arrow-up-circle, arrow-up-left, arrow-up-right, arrow-up, at-sign, calendar, cast, check, chevron-down, chevron-left, chevron-right, chevron-up, chevrons-down, chevrons-left, chevrons-right, chevrons-up, circle, clipboard, clock, code, columns, command, compass, corner-down-left, corner-down-right, corner-left-down, corner-left-up, corner-right-down, corner-right-up, corner-up-left, corner-up-right, crosshair, database, divide-circle, divide-square, dollar-sign, download, external-link, feather, frown, hash, headphones, help-circle, info, italic, key, layout, life-buoy, link-2, link, loader, lock, log-in, log-out, maximize, meh, minimize, minimize-2, minus-circle, minus-square, minus, monitor, moon, more-horizontal, more-vertical, move, music, navigation-2, navigation, octagon, pause-circle, percent, plus-circle, plus-square, plus, power, radio, rss, search, server, share, shopping-bag, sidebar, smartphone, smile, square, table-2, tablet, target, terminal, trash-2, trash, triangle, tv, type, upload, x-circle, x-octagon, x-square, x, zoom-in, zoom-out
 *
 * The MIT License (MIT) (for the icons listed above)
 *
 * Copyright (c) 2013-present Cole Bemis
 *
 * Permission is hereby granted, free of charge, to any person obtaining a copy
 * of this software and associated documentation files (the "Software"), to deal
 * in the Software without restriction, including without limitation the rights
 * to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
 * copies of the Software, and to permit persons to whom the Software is
 * furnished to do so, subject to the following conditions:
 *
 * The above copyright notice and this permission notice shall be included in all
 * copies or substantial portions of the Software.
 *
 * THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
 * IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
 * FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
 * AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
 * LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
 * OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
 * SOFTWARE.
 *
 */const n=[["path",{d:"m16 13 5.223 3.482a.5.5 0 0 0 .777-.416V7.87a.5.5 0 0 0-.752-.432L16 10.5"}],["rect",{x:"2",y:"6",width:"14",height:"12",rx:"2"}]];J(e,Z({name:"video"},()=>r,{get iconNode(){return n},children:(a,o)=>{var i=W(),s=R(i);Y(s,t,"default",{}),y(a,i)},$$slots:{default:!0}}))}function ed(e,t){const r=K(t,["children","$$slots","$$events","$$legacy"]);/**
 * @license lucide-svelte v1.0.1 - ISC
 *
 * ISC License
 *
 * Copyright (c) 2026 Lucide Icons and Contributors
 *
 * Permission to use, copy, modify, and/or distribute this software for any
 * purpose with or without fee is hereby granted, provided that the above
 * copyright notice and this permission notice appear in all copies.
 *
 * THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES
 * WITH REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF
 * MERCHANTABILITY AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR
 * ANY SPECIAL, DIRECT, INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES
 * WHATSOEVER RESULTING FROM LOSS OF USE, DATA OR PROFITS, WHETHER IN AN
 * ACTION OF CONTRACT, NEGLIGENCE OR OTHER TORTIOUS ACTION, ARISING OUT OF
 * OR IN CONNECTION WITH THE USE OR PERFORMANCE OF THIS SOFTWARE.
 *
 * ---
 *
 * The following Lucide icons are derived from the Feather project:
 *
 * airplay, alert-circle, alert-octagon, alert-triangle, aperture, arrow-down-circle, arrow-down-left, arrow-down-right, arrow-down, arrow-left-circle, arrow-left, arrow-right-circle, arrow-right, arrow-up-circle, arrow-up-left, arrow-up-right, arrow-up, at-sign, calendar, cast, check, chevron-down, chevron-left, chevron-right, chevron-up, chevrons-down, chevrons-left, chevrons-right, chevrons-up, circle, clipboard, clock, code, columns, command, compass, corner-down-left, corner-down-right, corner-left-down, corner-left-up, corner-right-down, corner-right-up, corner-up-left, corner-up-right, crosshair, database, divide-circle, divide-square, dollar-sign, download, external-link, feather, frown, hash, headphones, help-circle, info, italic, key, layout, life-buoy, link-2, link, loader, lock, log-in, log-out, maximize, meh, minimize, minimize-2, minus-circle, minus-square, minus, monitor, moon, more-horizontal, more-vertical, move, music, navigation-2, navigation, octagon, pause-circle, percent, plus-circle, plus-square, plus, power, radio, rss, search, server, share, shopping-bag, sidebar, smartphone, smile, square, table-2, tablet, target, terminal, trash-2, trash, triangle, tv, type, upload, x-circle, x-octagon, x-square, x, zoom-in, zoom-out
 *
 * The MIT License (MIT) (for the icons listed above)
 *
 * Copyright (c) 2013-present Cole Bemis
 *
 * Permission is hereby granted, free of charge, to any person obtaining a copy
 * of this software and associated documentation files (the "Software"), to deal
 * in the Software without restriction, including without limitation the rights
 * to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
 * copies of the Software, and to permit persons to whom the Software is
 * furnished to do so, subject to the following conditions:
 *
 * The above copyright notice and this permission notice shall be included in all
 * copies or substantial portions of the Software.
 *
 * THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
 * IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
 * FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
 * AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
 * LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
 * OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
 * SOFTWARE.
 *
 */const n=[["path",{d:"M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.106-3.105c.32-.322.863-.22.983.218a6 6 0 0 1-8.259 7.057l-7.91 7.91a1 1 0 0 1-2.999-3l7.91-7.91a6 6 0 0 1 7.057-8.259c.438.12.54.662.219.984z"}]];J(e,Z({name:"wrench"},()=>r,{get iconNode(){return n},children:(a,o)=>{var i=W(),s=R(i);Y(s,t,"default",{}),y(a,i)},$$slots:{default:!0}}))}function _a(e,t){const r=K(t,["children","$$slots","$$events","$$legacy"]);/**
 * @license lucide-svelte v1.0.1 - ISC
 *
 * ISC License
 *
 * Copyright (c) 2026 Lucide Icons and Contributors
 *
 * Permission to use, copy, modify, and/or distribute this software for any
 * purpose with or without fee is hereby granted, provided that the above
 * copyright notice and this permission notice appear in all copies.
 *
 * THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES
 * WITH REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF
 * MERCHANTABILITY AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR
 * ANY SPECIAL, DIRECT, INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES
 * WHATSOEVER RESULTING FROM LOSS OF USE, DATA OR PROFITS, WHETHER IN AN
 * ACTION OF CONTRACT, NEGLIGENCE OR OTHER TORTIOUS ACTION, ARISING OUT OF
 * OR IN CONNECTION WITH THE USE OR PERFORMANCE OF THIS SOFTWARE.
 *
 * ---
 *
 * The following Lucide icons are derived from the Feather project:
 *
 * airplay, alert-circle, alert-octagon, alert-triangle, aperture, arrow-down-circle, arrow-down-left, arrow-down-right, arrow-down, arrow-left-circle, arrow-left, arrow-right-circle, arrow-right, arrow-up-circle, arrow-up-left, arrow-up-right, arrow-up, at-sign, calendar, cast, check, chevron-down, chevron-left, chevron-right, chevron-up, chevrons-down, chevrons-left, chevrons-right, chevrons-up, circle, clipboard, clock, code, columns, command, compass, corner-down-left, corner-down-right, corner-left-down, corner-left-up, corner-right-down, corner-right-up, corner-up-left, corner-up-right, crosshair, database, divide-circle, divide-square, dollar-sign, download, external-link, feather, frown, hash, headphones, help-circle, info, italic, key, layout, life-buoy, link-2, link, loader, lock, log-in, log-out, maximize, meh, minimize, minimize-2, minus-circle, minus-square, minus, monitor, moon, more-horizontal, more-vertical, move, music, navigation-2, navigation, octagon, pause-circle, percent, plus-circle, plus-square, plus, power, radio, rss, search, server, share, shopping-bag, sidebar, smartphone, smile, square, table-2, tablet, target, terminal, trash-2, trash, triangle, tv, type, upload, x-circle, x-octagon, x-square, x, zoom-in, zoom-out
 *
 * The MIT License (MIT) (for the icons listed above)
 *
 * Copyright (c) 2013-present Cole Bemis
 *
 * Permission is hereby granted, free of charge, to any person obtaining a copy
 * of this software and associated documentation files (the "Software"), to deal
 * in the Software without restriction, including without limitation the rights
 * to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
 * copies of the Software, and to permit persons to whom the Software is
 * furnished to do so, subject to the following conditions:
 *
 * The above copyright notice and this permission notice shall be included in all
 * copies or substantial portions of the Software.
 *
 * THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
 * IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
 * FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
 * AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
 * LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
 * OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
 * SOFTWARE.
 *
 */const n=[["path",{d:"M18 6 6 18"}],["path",{d:"m6 6 12 12"}]];J(e,Z({name:"x"},()=>r,{get iconNode(){return n},children:(a,o)=>{var i=W(),s=R(i);Y(s,t,"default",{}),y(a,i)},$$slots:{default:!0}}))}function td(e,t){const r=K(t,["children","$$slots","$$events","$$legacy"]);/**
 * @license lucide-svelte v1.0.1 - ISC
 *
 * ISC License
 *
 * Copyright (c) 2026 Lucide Icons and Contributors
 *
 * Permission to use, copy, modify, and/or distribute this software for any
 * purpose with or without fee is hereby granted, provided that the above
 * copyright notice and this permission notice appear in all copies.
 *
 * THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES
 * WITH REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF
 * MERCHANTABILITY AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR
 * ANY SPECIAL, DIRECT, INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES
 * WHATSOEVER RESULTING FROM LOSS OF USE, DATA OR PROFITS, WHETHER IN AN
 * ACTION OF CONTRACT, NEGLIGENCE OR OTHER TORTIOUS ACTION, ARISING OUT OF
 * OR IN CONNECTION WITH THE USE OR PERFORMANCE OF THIS SOFTWARE.
 *
 * ---
 *
 * The following Lucide icons are derived from the Feather project:
 *
 * airplay, alert-circle, alert-octagon, alert-triangle, aperture, arrow-down-circle, arrow-down-left, arrow-down-right, arrow-down, arrow-left-circle, arrow-left, arrow-right-circle, arrow-right, arrow-up-circle, arrow-up-left, arrow-up-right, arrow-up, at-sign, calendar, cast, check, chevron-down, chevron-left, chevron-right, chevron-up, chevrons-down, chevrons-left, chevrons-right, chevrons-up, circle, clipboard, clock, code, columns, command, compass, corner-down-left, corner-down-right, corner-left-down, corner-left-up, corner-right-down, corner-right-up, corner-up-left, corner-up-right, crosshair, database, divide-circle, divide-square, dollar-sign, download, external-link, feather, frown, hash, headphones, help-circle, info, italic, key, layout, life-buoy, link-2, link, loader, lock, log-in, log-out, maximize, meh, minimize, minimize-2, minus-circle, minus-square, minus, monitor, moon, more-horizontal, more-vertical, move, music, navigation-2, navigation, octagon, pause-circle, percent, plus-circle, plus-square, plus, power, radio, rss, search, server, share, shopping-bag, sidebar, smartphone, smile, square, table-2, tablet, target, terminal, trash-2, trash, triangle, tv, type, upload, x-circle, x-octagon, x-square, x, zoom-in, zoom-out
 *
 * The MIT License (MIT) (for the icons listed above)
 *
 * Copyright (c) 2013-present Cole Bemis
 *
 * Permission is hereby granted, free of charge, to any person obtaining a copy
 * of this software and associated documentation files (the "Software"), to deal
 * in the Software without restriction, including without limitation the rights
 * to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
 * copies of the Software, and to permit persons to whom the Software is
 * furnished to do so, subject to the following conditions:
 *
 * The above copyright notice and this permission notice shall be included in all
 * copies or substantial portions of the Software.
 *
 * THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
 * IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
 * FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
 * AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
 * LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
 * OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
 * SOFTWARE.
 *
 */const n=[["path",{d:"M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z"}]];J(e,Z({name:"zap"},()=>r,{get iconNode(){return n},children:(a,o)=>{var i=W(),s=R(i);Y(s,t,"default",{}),y(a,i)},$$slots:{default:!0}}))}var rd=I('<div class="lg:hidden px-4 pt-2 pb-6 space-y-2 bg-slate-950/95 border-b border-slate-800"><a class="block px-4 py-3 rounded-lg text-base font-medium text-slate-200 hover:bg-slate-900 hover:text-white">TikTok Downloader (No Watermark)</a> <a class="block px-4 py-3 rounded-lg text-base font-medium text-slate-200 hover:bg-slate-900 hover:text-white">Instagram Reels Downloader</a> <a class="block px-4 py-3 rounded-lg text-base font-medium text-slate-200 hover:bg-slate-900 hover:text-white">Facebook Video Downloader</a> <a class="block px-4 py-3 rounded-lg text-base font-medium text-slate-200 hover:bg-slate-900 hover:text-white">Pinterest Video Downloader</a> <a class="block px-4 py-3 rounded-lg text-base font-medium text-slate-200 hover:bg-slate-900 hover:text-white">LinkedIn Video Downloader</a> <a class="block px-4 py-3 rounded-lg text-base font-medium text-slate-200 hover:bg-slate-900 hover:text-white">X (Twitter) Video Downloader</a> <a class="block px-4 py-3 rounded-lg text-base font-medium text-slate-200 hover:bg-slate-900 hover:text-white">Snapchat Video Downloader</a> <a href="https://microsoftedge.microsoft.com/addons/detail/linksave-video-audio-/ipneiigdjchdffpkailbdajdihcpgigd" target="_blank" rel="noopener noreferrer" class="block px-4 py-3 rounded-lg text-base font-semibold text-blue-400 hover:bg-slate-900">Edge Extension (Free)</a> <a class="block px-4 py-3 rounded-lg text-base font-medium text-slate-200 hover:bg-slate-900 hover:text-white">About Us</a> <a class="block px-4 py-3 rounded-lg text-base font-medium text-slate-200 hover:bg-slate-900 hover:text-white">Contact Us</a> <a class="block px-4 py-3 rounded-lg text-base font-medium text-slate-200 hover:bg-slate-900 hover:text-white">Privacy Policy</a> <a class="block px-4 py-3 rounded-lg text-base font-medium text-slate-200 hover:bg-slate-900 hover:text-white">Terms of Service</a> <div class="pt-2"><button class="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-blue-600 text-white font-semibold shadow-lg shadow-blue-500/25"><!> <span>Save Video Now</span></button></div></div>'),nd=I('<header class="sticky top-0 z-50 backdrop-blur-xl bg-slate-950/80 border-b border-slate-800/80"><div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"><div class="flex items-center justify-between h-16"><a class="flex items-center gap-3 group text-left focus:outline-none"><div class="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-600 via-indigo-600 to-purple-500 p-0.5 shadow-lg shadow-blue-500/20 group-hover:shadow-blue-500/40 transition-all duration-300"><div class="w-full h-full bg-slate-950 rounded-[10px] flex items-center justify-center"><!></div></div> <div><span class="text-xl font-extrabold tracking-tight bg-gradient-to-r from-white via-slate-100 to-blue-400 bg-clip-text text-transparent">LinkSaves</span> <span class="block text-[10px] font-semibold text-blue-400/90 tracking-wider uppercase -mt-1">Video Converter</span></div></a> <nav class="hidden lg:flex items-center gap-1 xl:gap-2"><a class="px-3 py-2 text-xs font-semibold text-slate-300 hover:text-white hover:bg-slate-900/80 rounded-lg transition-colors">Instagram Reels</a> <a class="px-3 py-2 text-xs font-semibold text-slate-300 hover:text-white hover:bg-slate-900/80 rounded-lg transition-colors">TikTok</a> <a class="px-3 py-2 text-xs font-semibold text-slate-300 hover:text-white hover:bg-slate-900/80 rounded-lg transition-colors">Facebook</a> <a class="px-3 py-2 text-xs font-semibold text-slate-300 hover:text-white hover:bg-slate-900/80 rounded-lg transition-colors">Pinterest</a> <a class="px-3 py-2 text-xs font-semibold text-slate-300 hover:text-white hover:bg-slate-900/80 rounded-lg transition-colors">LinkedIn</a> <button class="px-3 py-2 text-xs font-semibold text-slate-300 hover:text-white hover:bg-slate-900/80 rounded-lg transition-colors cursor-pointer">Media Guides</button> <a class="px-3 py-2 text-xs font-semibold text-slate-300 hover:text-white hover:bg-slate-900/80 rounded-lg transition-colors">About</a> <a class="px-3 py-2 text-xs font-semibold text-slate-300 hover:text-white hover:bg-slate-900/80 rounded-lg transition-colors">Contact</a></nav> <div class="hidden sm:flex items-center gap-3"><button class="relative inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-semibold text-xs sm:text-sm shadow-md shadow-blue-500/20 hover:shadow-lg hover:shadow-blue-500/30 hover:from-blue-500 hover:to-indigo-500 transition-all duration-200 cursor-pointer"><!> <span>Convert Video</span></button></div> <div class="flex md:hidden"><button class="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-900 focus:outline-none" aria-label="Toggle menu"><!></button></div></div></div> <!></header>');function ad(e,t){Ct(t,!1);let r=de(!1);const n="/".endsWith("/")?"/":"//";function a(be){E(r,!1);const Ge=document.getElementById(be);Ge&&Ge.scrollIntoView({behavior:"smooth"})}Gt();var o=nd(),i=p(o),s=p(i),l=p(s),d=p(l),f=p(d),v=p(f);jr(v,{class:"w-5 h-5 text-blue-400 group-hover:scale-110 transition-transform duration-300"});var c=_(l,2),m=p(c),x=_(m,2),b=_(x,2),g=_(b,2),w=_(g,2),S=_(w,2),P=_(S,2),N=_(P,2),k=_(c,2),A=p(k),L=p(A);Fr(L,{class:"w-4 h-4"});var G=_(k,2),H=p(G),O=p(H);{var C=be=>{_a(be,{class:"w-6 h-6"})},z=be=>{Xl(be,{class:"w-6 h-6"})};oe(O,be=>{h(r)?be(C):be(z,-1)})}var ye=_(i,2);{var Kt=be=>{var Ge=rd(),Lt=p(Ge),xt=_(Lt,2),Pe=_(xt,2),Nt=_(Pe,2),Qr=_(Nt,2),br=_(Qr,2),Yt=_(br,2),xr=_(Yt,4),_r=_(xr,2),wr=_(_r,2),Xr=_(wr,2),kn=_(Xr,2),Zr=p(kn),$n=p(Zr);Fr($n,{class:"w-4 h-4"}),te(()=>{q(Lt,"href",`${n??""}tiktok-video-downloader-no-watermark/`),q(xt,"href",`${n??""}instagram-reels-downloader/`),q(Pe,"href",`${n??""}facebook-video-downloader/`),q(Nt,"href",`${n??""}pinterest-video-downloader/`),q(Qr,"href",`${n??""}linkedin-video-downloader/`),q(br,"href",`${n??""}x-video-downloader/`),q(Yt,"href",`${n??""}snapchat-video-downloader/`),q(xr,"href",`${n??""}about/`),q(_r,"href",`${n??""}contact/`),q(wr,"href",`${n??""}privacy-policy/`),q(Xr,"href",`${n??""}terms/`)}),pe("click",Zr,()=>{E(r,!1),a("downloader")}),y(be,Ge)};oe(ye,be=>{h(r)&&be(Kt)})}te(()=>{q(l,"href",n),q(m,"href",`${n??""}instagram-reels-downloader/`),q(x,"href",`${n??""}tiktok-video-downloader-no-watermark/`),q(b,"href",`${n??""}facebook-video-downloader/`),q(g,"href",`${n??""}pinterest-video-downloader/`),q(w,"href",`${n??""}linkedin-video-downloader/`),q(P,"href",`${n??""}about/`),q(N,"href",`${n??""}contact/`)}),pe("click",S,()=>a("guides")),pe("click",A,()=>a("downloader")),pe("click",H,()=>E(r,!h(r))),y(e,o),Tt()}const ce={apiUrl:"https://linksave-qe4q.onrender.com".replace(/\/+$/,""),turnstileSiteKey:"0x4AAAAAAG3HCPbH9yyKYjXF".trim(),adsense:{client:"ca-pub-5248159019467197",slots:{belowDownloader:"6010625440".trim(),midPage:"7397702611".trim(),aboveFooter:"6061762187".trim()}},smartlinkUrl:"https://garretebonylosing.com/jhky4egutd?key=d9ca9399efd5ec18febfadefd48f7ed5",monetag:{enabled:!1,verificationCode:"",scriptUrl:"https://quge5.com/88/tag.min.js",zoneId:"292461"},affiliate:{vpn:{enabled:!1,provider:"NordVPN",badge:"Recommended for HD Media & Privacy",title:"Fast & Anonymous Video Downloads",subtitle:"Bypass video geo-restrictions on Instagram & TikTok while preventing ISP download throttling.",discount:"72% OFF + 3 Mo Free",url:"https://go.nordvpn.net/aff_c?offer_id=15&aff_id=105436"}},adsterra:{bannerKey:"aac61e386ccb0a0d5fc7c47dfae348c5",skyscraperLeftKey:"aac61e386ccb0a0d5fc7c47dfae348c5",skyscraperRightKey:"aac61e386ccb0a0d5fc7c47dfae348c5",bottomBanners:[{key:"51c98c7aa5238d0b1a5c89df57d76b38",width:468,height:60,name:"Standard Banner"},{key:"f7e6c176369f08d9c6d9583ab92cd815",width:300,height:250,name:"Medium Rectangle"},{key:"f4f050a94fd8eb52f74dd6f2b2e6a7de",width:160,height:600,name:"Wide Skyscraper"},{key:"abd72035fe8df44719891373f6af85f8",width:160,height:300,name:"Half Skyscraper"},{key:"d1dfc5353b46af042f806c8c2c1108dc",width:320,height:50,name:"Mobile Leaderboard"}]},referral:{enabled:!0,inviteUrl:"https://beta.publishers.adsterra.com/referral/jd2AQmNfHi",banners:{leaderboard:{src:"https://landings-cdn.adsterratech.com/referralBanners/gif/720x90_adsterra_reff.gif",width:720,height:90},rectangle:{src:"https://landings-cdn.adsterratech.com/referralBanners/gif/300x250_adsterra_reff.gif",width:300,height:250},skyscraper:{src:"https://landings-cdn.adsterratech.com/referralBanners/gif/160x600_adsterra_reff.gif",width:160,height:600}}},appName:"LinkSaves",version:"1.0.0-MVP"};var id=I('<button type="button" aria-label="Clear URL" class="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition cursor-pointer"><!></button>'),od=I('<button type="button" class="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-blue-600/20 hover:bg-blue-600/35 border border-blue-500/30 text-blue-200 text-xs font-semibold transition cursor-pointer"><!> <span>Paste</span></button>'),sd=I("<!> <span>Fetching...</span>",1),ld=I("<!> <span>Convert</span>",1),dd=I("<option> </option>"),cd=I('<div class="flex justify-center pt-1"><div></div></div>'),fd=I('<div role="alert" class="p-3.5 rounded-xl bg-red-500/10 border border-red-500/30 text-red-200 text-xs sm:text-sm flex items-start gap-2.5 text-left"><!> <span> </span></div>'),ud=I('<img class="w-full sm:w-40 h-28 object-cover rounded-xl border border-slate-800 shrink-0"/>'),vd=I('<span class="px-2 py-0.5 rounded-md bg-slate-800 text-slate-300 font-semibold"> </span>'),hd=I("<span> </span>"),pd=I("<!> <span>Downloading...</span>",1),gd=I("<!> <span> </span>",1),md=I('<div class="p-4 rounded-2xl bg-slate-950/80 border border-slate-800 flex flex-col sm:flex-row items-center gap-4 text-left animate-fade-in"><!> <div class="flex-1 min-w-0 w-full space-y-1.5"><h3 class="text-sm sm:text-base font-bold text-white line-clamp-2"> </h3> <div class="flex flex-wrap items-center gap-2 text-[11px] text-slate-400"><!> <!> <span> </span></div></div> <button type="button" class="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 disabled:opacity-60 text-white font-bold text-xs sm:text-sm shadow-lg shadow-emerald-600/25 active:scale-95 transition shrink-0 cursor-pointer"><!></button></div>'),bd=I('<div class="mt-3 p-3 rounded-xl bg-slate-900 border border-slate-700/80 text-xs text-slate-300 flex items-start gap-2.5 animate-fade-in"><span class="text-emerald-400 text-base leading-none">📱</span> <div><span class="font-semibold text-white">How to Install:</span> Tap your browser menu (or the <strong class="text-white">Share</strong> button in Safari), then select <strong class="text-emerald-400">"Add to Home Screen"</strong>.</div></div>'),xd=I('<div class="mt-3 p-4 sm:p-5 rounded-2xl bg-black/70 border border-slate-800 shadow-xl text-left transition-all"><div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3"><h3 class="text-white font-bold text-sm sm:text-base tracking-tight">Install LinkSaves as App (<span class="text-emerald-400">&lt;1mb</span> size only)</h3> <button type="button" class="inline-flex items-center justify-center px-4 py-2 rounded-xl bg-[#16a34a] hover:bg-[#15803d] active:scale-95 text-white font-bold text-xs sm:text-sm shadow-md shadow-emerald-900/30 transition-all cursor-pointer shrink-0">Add to Home Screen</button></div> <div class="border-t border-slate-800/80 my-3"></div> <p class="text-slate-400 text-xs sm:text-sm leading-relaxed">Install LinkSaves on your device for instant access, a full-screen experience, and faster loading times without opening your browser.</p> <!></div>'),_d=I('<div class="mt-3 p-4 sm:p-5 rounded-2xl bg-gradient-to-r from-blue-950/70 via-slate-900/90 to-indigo-950/70 border border-blue-500/40 shadow-xl text-left transition-all"><div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3"><div class="flex items-center gap-3"><div class="w-10 h-10 rounded-xl bg-blue-500/20 border border-blue-400/30 flex items-center justify-center shrink-0"><svg class="w-5 h-5 text-blue-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="7 10 12 15 17 10"></polyline><line x1="12" x2="12" y1="15" y2="3"></line></svg></div> <div><span class="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-blue-500/20 text-blue-300 text-[10px] font-bold uppercase tracking-wider mb-1">Detected Microsoft Edge</span> <h3 class="text-white font-bold text-sm sm:text-base tracking-tight">Download Videos with 1-Click using LinkSaves Extension</h3></div></div> <a href="https://microsoftedge.microsoft.com/addons/detail/linksave-video-audio-/ipneiigdjchdffpkailbdajdihcpgigd" target="_blank" rel="noopener noreferrer" class="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 active:scale-95 text-white font-bold text-xs sm:text-sm shadow-md shadow-blue-600/30 transition-all cursor-pointer shrink-0"><span>Get on Edge Add-ons</span> <svg class="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg></a></div> <div class="border-t border-slate-800/80 my-3"></div> <p class="text-slate-400 text-xs sm:text-sm leading-relaxed">Adds a native "Download" button right on Instagram Reels and social videos so you never have to copy-paste URLs.</p></div>'),wd=I('<section id="downloader" class="relative max-w-4xl mx-auto px-0 sm:px-4 pt-3 sm:pt-6 pb-6 sm:pb-12 w-full"><div class="absolute -inset-1 bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 rounded-3xl blur-2xl opacity-25"></div> <div class="relative bg-slate-900/90 border border-slate-800/90 rounded-2xl sm:rounded-3xl p-3.5 sm:p-8 md:p-10 shadow-2xl backdrop-blur-xl w-full"><div class="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 mb-4 pb-3 border-b border-slate-800/80"><div class="flex items-center gap-2.5 text-left"><div class="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-gradient-to-tr from-blue-600 to-indigo-600 flex items-center justify-center shadow-md shadow-blue-500/20 shrink-0"><!></div> <div><h2 class="text-sm sm:text-lg font-extrabold text-white leading-tight flex flex-wrap items-center gap-2"><span>LinkSaves Converter</span> <span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-[10px] font-bold"><span class="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span> <span>Native Engine</span></span></h2> <p class="text-[11px] sm:text-xs text-slate-400">Paste any public video link to convert to MP3 or HD MP4</p></div></div></div> <div class="space-y-4 animate-fade-in"><form class="space-y-3"><div class="flex flex-col sm:flex-row gap-2.5"><div class="relative flex-1 flex items-center"><input type="url" placeholder="Paste public social video URL (Instagram, TikTok, Facebook, X, Snapchat, Pinterest, LinkedIn...)" aria-label="Video URL" required="" class="w-full h-12 sm:h-14 pl-4 pr-24 rounded-xl bg-slate-950 border-2 border-blue-500/60 hover:border-blue-400/80 focus:border-blue-400 focus:ring-4 focus:ring-blue-500/25 shadow-[0_0_20px_rgba(59,130,246,0.18)] focus:shadow-[0_0_28px_rgba(59,130,246,0.32)] text-sm sm:text-base text-white placeholder-slate-400 outline-none transition"/> <div class="absolute right-2 flex items-center gap-1"><!></div></div> <button type="submit" class="h-12 sm:h-14 px-6 sm:px-8 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 disabled:opacity-60 text-white font-bold text-sm sm:text-base shadow-lg shadow-blue-600/25 active:scale-[0.99] transition flex items-center justify-center gap-2 cursor-pointer shrink-0"><!></button></div> <div class="grid grid-cols-1 sm:grid-cols-2 gap-3"><div class="grid grid-cols-2 gap-2 p-1 rounded-xl bg-slate-950/80 border border-slate-800"><button type="button"><!> <span>MP4 Video</span></button> <button type="button"><!> <span>MP3 Audio</span></button></div> <select aria-label="Select quality" class="h-10 sm:h-auto px-3 py-2 rounded-xl bg-slate-950/80 border border-slate-800 text-xs sm:text-sm font-semibold text-slate-200 focus:border-blue-500 outline-none cursor-pointer"></select></div> <!></form> <!> <!> <!> <!></div> <div class="mt-4 pt-3 border-t border-slate-800/60 text-center flex items-center justify-center gap-2 text-[10px] sm:text-[11px] text-slate-400"><!> <span>Notice: Please only download media you own or have explicit authorization to download.</span></div></div></section>');function lo(e,t){Ct(t,!1);const r=de();let n=ge(t,"defaultFormat",8,"mp4");const a=ce.apiUrl;let o=de(""),i=de(n()),s=de(n()==="mp3"?"320":"1080"),l=de(!1),d=de(!1),f=de(""),v=de(null),c="",m=de(""),x=de(null),b=null,g=null,w=de(!1),S=de(!1),P=de(!1);const N=[{value:"2160",label:"4K Ultra HD (2160p)"},{value:"1080",label:"1080p Full HD"},{value:"720",label:"720p HD"},{value:"480",label:"480p SD"},{value:"360",label:"360p Light"}],k=[{value:"320",label:"320 kbps (Studio)"},{value:"256",label:"256 kbps (High)"},{value:"192",label:"192 kbps (Standard)"},{value:"128",label:"128 kbps (Compact)"}];function A($){E(i,$),E(s,$==="mp3"?"320":"1080")}function L($){if(!$||$<=0)return"";const M=Math.floor($/3600),V=Math.floor($%3600/60),Q=Math.floor($%60);return M>0?`${M}:${String(V).padStart(2,"0")}:${String(Q).padStart(2,"0")}`:`${V}:${String(Q).padStart(2,"0")}`}async function G(){try{const $=await navigator.clipboard.readText();$&&(E(o,$.trim()),E(f,""))}catch{E(f,"Clipboard permission denied. Please paste the link manually (Ctrl+V).")}}function H(){E(o,""),E(v,null),E(m,""),E(f,"")}async function O(){var Q;E(f,""),E(v,null),E(m,"");const $=h(o).trim();if(!/^https?:\/\/[^\s]+/i.test($)){E(f,"Please paste a valid video URL starting with https:// or http://.");return}if(ce.turnstileSiteKey&&!c){E(f,"Please complete the security check before converting.");return}E(l,!0);const M=new AbortController,V=setTimeout(()=>M.abort(),5e4);try{const ee=c?`&cfToken=${encodeURIComponent(c)}`:"",Ne=await fetch(`${a}/api/info?url=${encodeURIComponent($)}${ee}`,{signal:M.signal}),ie=await Ne.json().catch(()=>({}));if(!Ne.ok)throw new Error(ie.error||`Server returned ${Ne.status}`);E(v,ie),E(m,ie.downloadToken||""),(Q=window.umami)==null||Q.track("fetch_info",{platform:ie.extractor||"unknown"})}catch(ee){(ee==null?void 0:ee.name)==="AbortError"?E(f,"Request timed out. Please try again."):E(f,(ee==null?void 0:ee.message)||"Unable to reach the converter API. Please try again shortly.")}finally{clearTimeout(V),E(l,!1),typeof window<"u"&&window.turnstile&&b!==null&&(window.turnstile.reset(b),c="")}}function C($,M){const V=URL.createObjectURL($),Q=document.createElement("a");Q.href=V,Q.download=M,document.body.appendChild(Q),Q.click(),Q.remove(),setTimeout(()=>URL.revokeObjectURL(V),1e3)}function z(){var M;return`linksaves_${(((M=h(v))==null?void 0:M.title)||"media").replace(/[^\w\s.-]/g,"").replace(/\s+/g,"_").slice(0,30).replace(/[._-]+$/,"")||"media"}.${h(i)}`}async function ye(){var V;if(h(i)!=="mp4"||!Array.isArray((V=h(v))==null?void 0:V.directFormats)||h(v).directFormats.length===0)return!1;const $=Number(h(s))||1080,M=h(v).directFormats.find(Q=>Q.height<=$)||h(v).directFormats[0];if(!(M!=null&&M.url))return!1;try{const Q=await fetch(M.url);if(!Q.ok)return!1;const ee=await Q.blob();return!ee||ee.size===0?!1:(C(ee,z()),!0)}catch{return!1}}async function Kt(){if(!(!h(r)||h(d))){E(d,!0),E(f,"");try{const $=()=>{var ie,Me;(Me=window.umami)==null||Me.track("download",{type:h(i),quality:h(s),platform:((ie=h(v))==null?void 0:ie.extractor)||"unknown"})};if(await ye()){$();return}const M=await fetch(h(r));if(!M.ok){const ie=await M.json().catch(()=>({}));throw new Error(ie.error||`Download failed (${M.status})`)}const V=await M.blob(),ee=(M.headers.get("content-disposition")||"").match(/filename="([^"]+)"/i),Ne=ee?ee[1]:z();C(V,Ne),$()}catch($){E(f,($==null?void 0:$.message)||"Failed to download file. Please try again.")}finally{E(d,!1)}}}xa(()=>{if(typeof window<"u"){E(P,/Edg\//i.test(navigator.userAgent));const $=new URLSearchParams(window.location.search),M=$.get("url")||"",V=$.get("text")||"",Q=$.get("title")||"";if(M&&/^https?:\/\//i.test(M.trim()))E(o,M.trim());else{const ie=`${V} ${Q}`.match(/https?:\/\/[^\s]+/i);ie&&E(o,ie[0])}h(o)&&O(),(window.matchMedia("(display-mode: standalone)").matches||window.navigator.standalone===!0)&&E(w,!0);const ee=ie=>{ie.preventDefault(),g=ie},Ne=()=>{E(w,!0),g=null};if(window.addEventListener("beforeinstallprompt",ee),window.addEventListener("appinstalled",Ne),ce.turnstileSiteKey&&h(x)){const ie=()=>{window.turnstile&&h(x)&&b===null&&(b=window.turnstile.render(h(x),{sitekey:ce.turnstileSiteKey,theme:"dark",callback:Me=>{c=Me},"expired-callback":()=>{c=""},"error-callback":()=>{c=""}}))};if(window.turnstile)ie();else if(!document.querySelector('script[src*="challenges.cloudflare.com/turnstile"]')){const Me=document.createElement("script");Me.src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit",Me.async=!0,Me.defer=!0,Me.onload=ie,document.head.appendChild(Me)}}return()=>{window.removeEventListener("beforeinstallprompt",ee),window.removeEventListener("appinstalled",Ne),window.turnstile&&b!==null&&(window.turnstile.remove(b),b=null)}}});async function be(){if(g)try{g.prompt();const $=await g.userChoice;$&&$.outcome==="accepted"&&E(w,!0),g=null}catch($){console.error($)}else E(S,!h(S))}Ni(()=>(h(v),h(o),h(i),h(s),h(m)),()=>{E(r,h(v)?`${a}/api/download?url=${encodeURIComponent(h(o).trim())}&type=${h(i)}&quality=${h(s)}${h(m)?`&downloadToken=${encodeURIComponent(h(m))}`:""}`:"")}),Ii(),Gt();var Ge=wd(),Lt=_(p(Ge),2),xt=p(Lt),Pe=p(xt),Nt=p(Pe),Qr=p(Nt);Fr(Qr,{class:"w-4 h-4 sm:w-5 sm:h-5 text-white"});var br=_(xt,2),Yt=p(br),xr=p(Yt),_r=p(xr),wr=p(_r),Xr=_(wr,2),kn=p(Xr);{var Zr=$=>{var M=id(),V=p(M);_a(V,{class:"w-4 h-4"}),pe("click",M,H),y($,M)},$n=$=>{var M=od(),V=p(M);Ol(V,{class:"w-3.5 h-3.5"}),pe("click",M,G),y($,M)};oe(kn,$=>{h(o)?$(Zr):$($n,-1)})}var wa=_(_r,2),fo=p(wa);{var uo=$=>{var M=sd(),V=R(M);Ya(V,{class:"w-4 h-4 animate-spin"}),y($,M)},vo=$=>{var M=ld(),V=R(M);jr(V,{class:"w-4 h-4"}),y($,M)};oe(fo,$=>{h(l)?$(uo):$(vo,-1)})}var ya=_(xr,2),ka=p(ya),Jr=p(ka),ho=p(Jr);Jl(ho,{class:"w-4 h-4"});var Sn=_(Jr,2),po=p(Sn);io(po,{class:"w-4 h-4"});var $a=_(ka,2);mt($a,5,()=>h(i)==="mp3"?k:N,gt,($,M)=>{var V=dd(),Q=p(V),ee={};te(()=>{re(Q,(h(M),se(()=>h(M).label))),ee!==(ee=(h(M),se(()=>h(M).value)))&&(V.value=(V.__value=(h(M),se(()=>h(M).value)))??"")}),y($,V)});var go=_(ya,2);{var mo=$=>{var M=cd(),V=p(M);no(V,Q=>E(x,Q),()=>h(x)),y($,M)};oe(go,$=>{rt(ce),se(()=>ce.turnstileSiteKey)&&$(mo)})}var Sa=_(Yt,2);{var bo=$=>{var M=fd(),V=p(M);Fl(V,{class:"w-4 h-4 text-red-400 shrink-0 mt-0.5"});var Q=_(V,2),ee=p(Q);te(()=>re(ee,h(f))),y($,M)};oe(Sa,$=>{h(f)&&$(bo)})}var Pa=_(Sa,2);{var xo=$=>{var M=md(),V=p(M);{var Q=fe=>{var ke=ud();te(()=>{q(ke,"src",(h(v),se(()=>h(v).thumbnail))),q(ke,"alt",(h(v),se(()=>h(v).title)))}),y(fe,ke)};oe(V,fe=>{h(v),se(()=>h(v).thumbnail)&&fe(Q)})}var ee=_(V,2),Ne=p(ee),ie=p(Ne),Me=_(Ne,2),Aa=p(Me);{var So=fe=>{var ke=vd(),_t=p(ke);te(()=>re(_t,(h(v),se(()=>h(v).extractor)))),y(fe,ke)};oe(Aa,fe=>{h(v),se(()=>h(v).extractor)&&fe(So)})}var Ea=_(Aa,2);{var Po=fe=>{var ke=hd(),_t=p(ke);te(Mn=>re(_t,`Duration: ${Mn??""}`),[()=>(h(v),se(()=>L(h(v).duration)))]),y(fe,ke)};oe(Ea,fe=>{h(v),se(()=>h(v).duration)&&fe(Po)})}var Mo=_(Ea,2),Ao=p(Mo),Pn=_(ee,2),Eo=p(Pn);{var Co=fe=>{var ke=pd(),_t=R(ke);Ya(_t,{class:"w-4 h-4 animate-spin"}),y(fe,ke)},To=fe=>{var ke=gd(),_t=R(ke);jr(_t,{class:"w-4 h-4"});var Mn=_(_t,2),Lo=p(Mn);te(No=>re(Lo,`Download ${No??""}`),[()=>(h(i),se(()=>h(i).toUpperCase()))]),y(fe,ke)};oe(Eo,fe=>{h(d)?fe(Co):fe(To,-1)})}te(fe=>{re(ie,(h(v),se(()=>h(v).title))),re(Ao,`• ${fe??""} (${h(s)??""}${h(i)==="mp3"?"kbps":"p"})`),Pn.disabled=h(d)},[()=>(h(i),se(()=>h(i).toUpperCase()))]),pe("click",Pn,Kt),y($,M)};oe(Pa,$=>{h(v)&&$(xo)})}var Ma=_(Pa,2);{var _o=$=>{var M=xd(),V=p(M),Q=_(p(V),2),ee=_(V,6);{var Ne=ie=>{var Me=bd();y(ie,Me)};oe(ee,ie=>{h(S)&&ie(Ne)})}pe("click",Q,be),y($,M)};oe(Ma,$=>{h(w)||$(_o)})}var wo=_(Ma,2);{var yo=$=>{var M=_d();y($,M)};oe(wo,$=>{h(P)&&$(yo)})}var ko=_(br,2),$o=p(ko);oo($o,{class:"w-3.5 h-3.5 text-amber-400 shrink-0"}),te(()=>{wa.disabled=h(l),xe(Jr,1,`py-2 px-3 rounded-lg text-xs sm:text-sm font-bold flex items-center justify-center gap-1.5 transition cursor-pointer ${h(i)==="mp4"?"bg-blue-600 text-white shadow":"text-slate-400 hover:text-white"}`),xe(Sn,1,`py-2 px-3 rounded-lg text-xs sm:text-sm font-bold flex items-center justify-center gap-1.5 transition cursor-pointer ${h(i)==="mp3"?"bg-emerald-600 text-white shadow":"text-slate-400 hover:text-white"}`)}),Ml(wr,()=>h(o),$=>E(o,$)),pe("click",Jr,()=>A("mp4")),pe("click",Sn,()=>A("mp3")),wl($a,()=>h(s),$=>E(s,$)),pe("submit",Yt,Al(O)),y(e,Ge),Tt()}var yd=bt('<svg viewBox="0 0 24 24" aria-hidden="true"><defs><linearGradient x1="0%" y1="100%" x2="100%" y2="0%"><stop offset="0%" stop-color="#f09433"></stop><stop offset="25%" stop-color="#e6683c"></stop><stop offset="50%" stop-color="#dc2743"></stop><stop offset="75%" stop-color="#cc2366"></stop><stop offset="100%" stop-color="#bc1888"></stop></linearGradient></defs><rect width="24" height="24" rx="6"></rect><rect x="6" y="6" width="12" height="12" rx="3.5" fill="none" stroke="#fff" stroke-width="1.8"></rect><circle cx="12" cy="12" r="2.8" fill="none" stroke="#fff" stroke-width="1.8"></circle><circle cx="15.8" cy="8.2" r="0.9" fill="#fff"></circle></svg>'),kd=bt('<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="12" fill="#1877F2"></circle><path d="M16.67 15.47l.53-3.47h-3.33V9.75c0-.95.46-1.87 1.96-1.87H17.3V4.92s-1.38-.24-2.7-.24c-2.75 0-4.55 1.67-4.55 4.69V12H7.04v3.47h3.01v8.39a12.1 12.1 0 0 0 3.72 0v-8.39h2.9z" fill="#fff"></path></svg>'),$d=bt('<svg viewBox="0 0 24 24" aria-hidden="true"><rect width="24" height="24" rx="4" fill="#0A66C2"></rect><path d="M7.5 19H4.6V9.7h2.9V19zM6.05 8.45a1.68 1.68 0 1 1 0-3.36 1.68 1.68 0 0 1 0 3.36zM19.4 19h-2.9v-4.53c0-1.08-.02-2.47-1.5-2.47-1.51 0-1.74 1.18-1.74 2.39V19h-2.9V9.7h2.78v1.27h.04c.39-.73 1.33-1.5 2.74-1.5 2.93 0 3.48 1.93 3.48 4.44V19z" fill="#fff"></path></svg>'),Sd=bt('<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M16.6 5.82s.51.5 0 0A4.28 4.28 0 0 1 15.54 3h-3.09v12.4a2.59 2.59 0 0 1-2.59 2.5c-1.42 0-2.6-1.16-2.6-2.6 0-1.72 1.66-3.01 3.37-2.48V9.66c-3.45-.46-6.47 2.22-6.47 5.64 0 3.33 2.76 5.7 5.69 5.7 3.14 0 5.69-2.55 5.69-5.7V9.01a7.35 7.35 0 0 0 4.3 1.38V7.3s-1.88.09-3.24-1.48z" fill="#25F4EE" transform="translate(-0.7,-0.7)"></path><path d="M16.6 5.82s.51.5 0 0A4.28 4.28 0 0 1 15.54 3h-3.09v12.4a2.59 2.59 0 0 1-2.59 2.5c-1.42 0-2.6-1.16-2.6-2.6 0-1.72 1.66-3.01 3.37-2.48V9.66c-3.45-.46-6.47 2.22-6.47 5.64 0 3.33 2.76 5.7 5.69 5.7 3.14 0 5.69-2.55 5.69-5.7V9.01a7.35 7.35 0 0 0 4.3 1.38V7.3s-1.88.09-3.24-1.48z" fill="#FE2C55" transform="translate(0.7,0.7)"></path><path d="M16.6 5.82s.51.5 0 0A4.28 4.28 0 0 1 15.54 3h-3.09v12.4a2.59 2.59 0 0 1-2.59 2.5c-1.42 0-2.6-1.16-2.6-2.6 0-1.72 1.66-3.01 3.37-2.48V9.66c-3.45-.46-6.47 2.22-6.47 5.64 0 3.33 2.76 5.7 5.69 5.7 3.14 0 5.69-2.55 5.69-5.7V9.01a7.35 7.35 0 0 0 4.3 1.38V7.3s-1.88.09-3.24-1.48z" fill="#fff"></path></svg>'),Pd=bt('<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="12" fill="#E60023"></circle><path d="M12.2 5.2C8.3 5.2 6.3 7.8 6.3 10.6c0 1.3.7 2.9 1.8 3.4.2.1.3 0 .3-.2l.3-1.1c0-.1 0-.2-.1-.3-.4-.4-.6-1.1-.6-1.8 0-1.8 1.4-3.5 3.7-3.5 2 0 3.3 1.3 3.3 3.2 0 2.2-1.1 3.7-2.5 3.7-.8 0-1.4-.7-1.2-1.5.2-.9.7-1.9.7-2.6 0-.6-.3-1.1-1-1.1-.8 0-1.4.8-1.4 1.9 0 .7.2 1.2.2 1.2l-1 4.1c-.2 1-.1 2.2 0 2.5 0 .1.1.1.2 0 .1-.1 1.1-1.5 1.4-2.5l.5-1.9c.3.5 1.1.9 1.9.9 2.5 0 4.3-2.3 4.3-5.3 0-2.8-2.4-4.9-5.6-4.9z" fill="#fff"></path></svg>'),Md=bt('<svg viewBox="0 0 24 24" aria-hidden="true"><rect width="24" height="24" rx="5" fill="#000" stroke="#334155" stroke-width="1"></rect><path d="M16.99 5h2.46l-5.37 6.14L20.4 19h-4.95l-3.88-5.07L7.13 19H4.67l5.74-6.56L4.35 5h5.08l3.51 4.64L16.99 5zm-.86 12.56h1.36L8.68 6.36H7.22l8.91 11.2z" fill="#fff"></path></svg>'),Ad=bt('<svg viewBox="0 0 24 24" aria-hidden="true"><rect width="24" height="24" rx="5" fill="#FFFC00"></rect><path d="M12 5.2c2.4 0 3.7 1.6 3.7 3.8v1.2c.3-.1.7-.2 1-.1.5.1.8.5.7.9-.1.4-.5.6-1 .8-.3.1-.5.2-.5.4 0 .2.2.5.7.9.8.6 1.6 1 2.2 1.1.3.1.4.3.4.5 0 .3-.3.6-.8.8-.4.2-.8.3-1 .5-.2.2-.2.5-.4.7-.1.2-.4.3-.8.3-.4 0-.9-.1-1.4-.1-.6 0-1 .2-1.5.5-.5.3-1 .6-1.3.6-.3 0-.8-.3-1.3-.6-.5-.3-.9-.5-1.5-.5-.5 0-1 .1-1.4.1-.4 0-.7-.1-.8-.3-.2-.2-.2-.5-.4-.7-.2-.2-.6-.3-1-.5-.5-.2-.8-.5-.8-.8 0-.2.1-.4.4-.5.6-.1 1.4-.5 2.2-1.1.5-.4.7-.7.7-.9 0-.2-.2-.3-.5-.4-.5-.2-.9-.4-1-.8-.1-.4.2-.8.7-.9.3-.1.7 0 1 .1V9c0-2.2 1.3-3.8 3.7-3.8z" fill="#fff" stroke="#000" stroke-width="1.1" stroke-linejoin="round"></path></svg>'),Ed=bt('<svg viewBox="0 0 24 24" aria-hidden="true"><defs><linearGradient x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="#3b82f6"></stop><stop offset="100%" stop-color="#6366f1"></stop></linearGradient></defs><rect width="24" height="24" rx="6"></rect><path d="M12 6v8m0 0l-3.5-3.5M12 14l3.5-3.5M7 17.5h10" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path></svg>');function co(e,t){Ct(t,!1);let r=ge(t,"platform",8,""),n=ge(t,"className",8,"w-4 h-4 shrink-0");const a=Math.random().toString(36).slice(2,8);Gt();var o=W(),i=R(o);{var s=b=>{var g=yd(),w=p(g),S=p(w),P=_(w);te(()=>{xe(g,0,lt(n())),q(S,"id",`ig-grad-${a??""}`),q(P,"fill",`url(#ig-grad-${a??""})`)}),y(b,g)},l=b=>{var g=kd();te(()=>xe(g,0,lt(n()))),y(b,g)},d=b=>{var g=$d();te(()=>xe(g,0,lt(n()))),y(b,g)},f=b=>{var g=Sd();te(()=>xe(g,0,lt(n()))),y(b,g)},v=b=>{var g=Pd();te(()=>xe(g,0,lt(n()))),y(b,g)},c=b=>{var g=Md();te(()=>xe(g,0,lt(n()))),y(b,g)},m=b=>{var g=Ad();te(()=>xe(g,0,lt(n()))),y(b,g)},x=b=>{var g=Ed(),w=p(g),S=p(w),P=_(w);te(()=>{xe(g,0,lt(n())),q(S,"id",`ls-grad-${a??""}`),q(P,"fill",`url(#ls-grad-${a??""})`)}),y(b,g)};oe(i,b=>{r()==="instagram"?b(s):r()==="facebook"?b(l,1):r()==="linkedin"?b(d,2):r()==="tiktok"?b(f,3):r()==="pinterest"?b(v,4):r()==="x"?b(c,5):r()==="snapchat"?b(m,6):b(x,-1)})}y(e,o),Tt()}var Cd=I("<a><!> <span> </span></a>"),Td=I('<section id="hero" class="relative pt-12 pb-16 md:pt-20 md:pb-24 overflow-hidden"><div class="absolute inset-0 bg-[linear-gradient(to_right,#1e293b15_1px,transparent_1px),linear-gradient(to_bottom,#1e293b15_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none"></div> <div class="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-gradient-to-tr from-blue-600/20 via-indigo-600/20 to-purple-600/10 rounded-full blur-[120px] pointer-events-none"></div> <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center"><div class="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-slate-900/90 border border-slate-800 text-blue-400 text-xs sm:text-sm font-medium mb-6 shadow-md backdrop-blur-sm animate-fade-in"><!> <span class="text-slate-300">Save Videos. Simply.</span> <span class="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse"></span></div> <h1 class="text-4xl sm:text-6xl lg:text-7xl font-extrabold text-white tracking-tight max-w-4xl mx-auto leading-[1.15]">SOCIAL VIDEO SAVER &amp; <br class="hidden sm:block"/> <span class="bg-gradient-to-r from-blue-400 via-indigo-300 to-purple-400 bg-clip-text text-transparent">CREATOR MEDIA UTILITY</span></h1> <div class="mt-6 flex flex-wrap items-center justify-center gap-2.5 sm:gap-4 text-xs sm:text-sm font-semibold text-slate-200"></div> <div class="mt-10"><!></div></div></section>');function Ld(e){const t=[{id:"instagram",label:"Instagram",url:"/instagram-reels-downloader/",hover:"hover:border-pink-500/50"},{id:"facebook",label:"Facebook",url:"/facebook-video-downloader/",hover:"hover:border-blue-500/50"},{id:"linkedin",label:"LinkedIn",url:"/linkedin-video-downloader/",hover:"hover:border-sky-500/50"},{id:"tiktok",label:"TikTok",url:"/tiktok-video-downloader-no-watermark/",hover:"hover:border-cyan-400/50"},{id:"pinterest",label:"Pinterest",url:"/pinterest-video-downloader/",hover:"hover:border-rose-500/50"},{id:"x",label:"X (Twitter)",url:"/x-video-downloader/",hover:"hover:border-slate-400/60"},{id:"snapchat",label:"Snapchat",url:"/snapchat-video-downloader/",hover:"hover:border-yellow-400/60"}];var r=Td(),n=_(p(r),4),a=p(n),o=p(a);Fr(o,{class:"w-4 h-4 text-blue-400"});var i=_(a,4);mt(i,5,()=>t,gt,(d,f)=>{var v=Cd(),c=p(v);co(c,{get platform(){return h(f).id},className:"w-4 h-4 shrink-0"});var m=_(c,2),x=p(m);te(()=>{q(v,"href",h(f).url),xe(v,1,`flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-900/80 border border-slate-800 ${h(f).hover??""} transition-colors`),re(x,h(f).label)}),y(d,v)});var s=_(i,2),l=p(s);lo(l,{}),y(e,r)}var Nd=I('<div class="relative group bg-slate-900/90 border border-slate-800/90 rounded-3xl p-8 hover:border-blue-500/50 hover:bg-slate-900 transition-all duration-300 shadow-xl flex flex-col justify-between"><div><div class="flex items-center justify-between mb-6"><div><div class="w-full h-full bg-slate-950 rounded-[14px] flex items-center justify-center"><!></div></div> <span class="text-4xl font-black text-slate-800 group-hover:text-blue-500/30 transition-colors"> </span></div> <h3 class="text-xl font-bold text-white tracking-tight"> </h3> <p class="text-xs font-semibold text-blue-400 uppercase tracking-wider mt-0.5"> </p> <p class="mt-4 text-sm text-slate-400 leading-relaxed"> </p></div> <div class="mt-6 pt-4 border-t border-slate-800/80 flex items-center justify-between text-xs font-semibold text-slate-400"><span></span> <!></div></div>'),Id=I('<section id="how-it-works" class="py-16 md:py-24 relative overflow-hidden"><div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10"><div class="text-center max-w-3xl mx-auto mb-16"><span class="text-xs font-extrabold uppercase tracking-widest text-blue-400">Simple Process</span> <h2 class="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mt-2">How LinkSaves Works</h2> <p class="mt-3 text-base text-slate-400">Downloading your favorite media takes only a few seconds with 3 simple steps.</p></div> <div class="grid grid-cols-1 md:grid-cols-3 gap-8 relative"></div></div></section>');function Dd(e){const t=[{number:"01",title:"1. Paste Public Link",subtitle:"Copy Reel, Pin, or Post URL",description:"Copy the URL of your public Instagram Reel, TikTok clip, Facebook, Pinterest, or LinkedIn video and paste it into LinkSaves.",icon:Vl,gradient:"from-blue-500 to-indigo-500"},{number:"02",title:"2. Select Format",subtitle:"MP3 Audio or HD MP4",description:"Choose your desired output format: convert to 320kbps high-quality MP3 audio or Full HD 1080p MP4 video.",icon:Hl,gradient:"from-indigo-500 to-purple-500"},{number:"03",title:"3. Save & Download",subtitle:"Instant Free Download",description:"Click Download to save the converted MP3 or MP4 file directly to your mobile phone or computer.",icon:jr,gradient:"from-purple-500 to-pink-500"}];var r=Id(),n=p(r),a=_(p(n),2);mt(a,5,()=>t,gt,(o,i,s)=>{var l=Nd(),d=p(l),f=p(d),v=p(f),c=p(v),m=p(c);ba(m,()=>h(i).icon,(O,C)=>{C(O,{class:"w-6 h-6 text-white"})});var x=_(v,2),b=p(x),g=_(f,2),w=p(g),S=_(g,2),P=p(S),N=_(S,2),k=p(N),A=_(d,2),L=p(A);L.textContent=`Step ${s+1} of 3`;var G=_(L,2);{var H=O=>{Rl(O,{class:"w-4 h-4 text-blue-400 hidden md:block"})};oe(G,O=>{s<2&&O(H)})}te(()=>{xe(v,1,`w-14 h-14 rounded-2xl bg-gradient-to-tr ${h(i).gradient??""} p-0.5 shadow-lg group-hover:scale-110 transition-transform`),re(b,h(i).number),re(w,h(i).title),re(P,h(i).subtitle),re(k,h(i).description)}),y(o,l)}),y(e,r)}var Rd=I('<div class="bg-slate-900/80 border border-slate-800/80 rounded-2xl p-6 hover:border-slate-700 hover:bg-slate-900 transition-all duration-300 shadow-md"><div><!></div> <h3 class="text-lg font-bold text-white tracking-tight"> </h3> <p class="mt-2 text-sm text-slate-400 leading-relaxed"> </p></div>'),jd=I('<section id="features" class="py-16 md:py-24 bg-slate-950/70 border-t border-slate-900"><div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"><div class="text-center max-w-3xl mx-auto mb-16"><span class="text-xs font-extrabold uppercase tracking-widest text-blue-400">Why Choose LinkSaves</span> <h2 class="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mt-2">Designed for Speed & Simplicity</h2> <p class="mt-3 text-base text-slate-400">Everything you need to convert & save media videos effortlessly.</p></div> <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"></div></div></section>');function Fd(e){const t=[{title:"Universal H.264 MP4 Output",description:"Automatically standardizes streams into universal H.264 MP4 + AAC so clips play natively on Windows, macOS, iOS, and Android.",icon:Fr,color:"text-amber-400",bg:"bg-amber-500/10"},{title:"High-Bitrate MP3 Extraction",description:"Convert supported public clips into clean 128kbps–320kbps MP3 audio files for personal listening or podcast backups.",icon:io,color:"text-purple-400",bg:"bg-purple-500/10"},{title:"Clean Social Clip Archiving",description:"Save your public TikTok, Instagram Reels, Facebook, Pinterest, and LinkedIn posts cleanly in original aspect ratios.",icon:td,color:"text-blue-400",bg:"bg-blue-500/10"},{title:"Mobile-First Web Utility",description:"Works directly in Safari on iPhone and Chrome on Android—no desktop software or third-party app installation required.",icon:Zl,color:"text-cyan-400",bg:"bg-cyan-500/10"},{title:"No Account Required",description:"Start archiving immediately with zero sign-ups, zero login credentials, and zero conversion history stored.",icon:Wl,color:"text-emerald-400",bg:"bg-emerald-500/10"},{title:"Creator Backup & Fair Use",description:"Built for content creators and teams archiving their own published reels, presentations, and authorized public media.",icon:Yl,color:"text-rose-400",bg:"bg-rose-500/10"}];var r=jd(),n=p(r),a=_(p(n),2);mt(a,5,()=>t,gt,(o,i)=>{var s=Rd(),l=p(s),d=p(l);ba(d,()=>h(i).icon,(x,b)=>{b(x,{get class(){return`w-6 h-6 ${h(i).color??""}`}})});var f=_(l,2),v=p(f),c=_(f,2),m=p(c);te(()=>{xe(l,1,`w-12 h-12 rounded-xl ${h(i).bg??""} flex items-center justify-center mb-5`),re(v,h(i).title),re(m,h(i).description)}),y(o,s)}),y(e,r)}var zd=I('<a class="group block relative bg-slate-900/80 border border-slate-800/80 rounded-2xl p-5 hover:border-blue-500/50 hover:bg-slate-900 transition-all duration-300 shadow-lg hover:shadow-xl hover:-translate-y-1 focus:outline-none focus:ring-2 focus:ring-blue-500/50"><div class="flex items-start justify-between"><div class="w-12 h-12 rounded-xl flex items-center justify-center bg-slate-950 border border-slate-800 shadow-inner group-hover:scale-110 transition-transform"><!></div> <span> </span></div> <div class="mt-4"><h3 class="text-lg font-bold text-white group-hover:text-blue-400 transition-colors flex items-center gap-1.5"><span> </span></h3> <p class="text-xs text-slate-400 mt-1 flex items-center gap-1"><!> <span> </span></p></div></a>'),Od=I('<section id="platforms" class="py-16 md:py-24 bg-slate-950/60 border-y border-slate-900"><div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"><div class="text-center max-w-3xl mx-auto mb-12"><div class="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-semibold mb-4"><span>Cross-Platform Media Engine</span></div> <h2 class="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">Supported Platforms &amp; Converters</h2> <p class="mt-3 text-base text-slate-400">Convert and download media from any of the major video and social platforms with dedicated speed engines.</p></div> <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6"></div> <div class="mt-8 text-center text-xs text-slate-500 flex items-center justify-center gap-1.5 max-w-xl mx-auto"><!> <span>* Downloads are strictly intended for personal, copyright-compliant content and public media.</span></div></div></section>');function Vd(e){const t=[{id:"instagram",name:"Instagram Reels",tag:"Reels & Posts",bgColor:"bg-pink-500/10 border-pink-500/20 text-pink-400",formats:"1080p H.264 MP4",url:"/instagram-reels-downloader/"},{id:"tiktok",name:"TikTok",tag:"No Watermark",bgColor:"bg-cyan-500/10 border-cyan-500/20 text-cyan-400",formats:"HD Video & MP3",url:"/tiktok-video-downloader-no-watermark/"},{id:"facebook",name:"Facebook",tag:"Public Videos",bgColor:"bg-blue-600/10 border-blue-600/20 text-blue-400",formats:"HD & SD MP4",url:"/facebook-video-downloader/"},{id:"pinterest",name:"Pinterest",tag:"Idea Pins",bgColor:"bg-rose-600/10 border-rose-600/20 text-rose-400",formats:"Pin Clips & GIF",url:"/pinterest-video-downloader/"},{id:"linkedin",name:"LinkedIn",tag:"Feed Videos",bgColor:"bg-sky-600/10 border-sky-600/20 text-sky-400",formats:"HD MP4 Posts",url:"/linkedin-video-downloader/"},{id:"x",name:"X (Twitter)",tag:"Public Posts",bgColor:"bg-slate-700/30 border-slate-500/30 text-slate-200",formats:"HD MP4 & MP3",url:"/x-video-downloader/"},{id:"snapchat",name:"Snapchat",tag:"Spotlight",bgColor:"bg-yellow-400/10 border-yellow-400/20 text-yellow-300",formats:"HD MP4 & MP3",url:"/snapchat-video-downloader/"},{id:"about",name:"About LinkSaves",tag:"Mission & Trust",bgColor:"bg-indigo-500/10 border-indigo-500/20 text-indigo-400",formats:"Creator Utility",url:"/about/"}];var r=Od(),n=p(r),a=_(p(n),2);mt(a,5,()=>t,gt,(s,l)=>{var d=zd(),f=p(d),v=p(f),c=p(v);co(c,{get platform(){return h(l).id},className:"w-7 h-7 shrink-0"});var m=_(v,2),x=p(m),b=_(f,2),g=p(b),w=p(g),S=p(w),P=_(g,2),N=p(P);ao(N,{class:"w-3.5 h-3.5 text-emerald-400 shrink-0"});var k=_(N,2),A=p(k);te(()=>{q(d,"href",h(l).url),xe(m,1,`px-2.5 py-1 rounded-full text-[11px] font-bold border ${h(l).bgColor??""}`),re(x,h(l).tag),re(S,h(l).name),re(A,h(l).formats)}),y(s,d)});var o=_(a,2),i=p(o);oo(i,{class:"w-4 h-4 text-slate-400 shrink-0"}),y(e,r)}var Hd=I('<article class="bg-slate-900/90 border border-slate-800/90 rounded-2xl p-6 flex flex-col justify-between"><div><div class="flex items-center justify-between mb-4"><span class="px-2.5 py-1 rounded-md bg-blue-500/10 border border-blue-500/20 text-[11px] font-bold text-blue-400 uppercase tracking-wider"> </span> <!></div> <h3 class="text-lg font-bold text-white leading-snug mb-3"> </h3> <p class="text-sm text-slate-400 leading-relaxed"> </p></div></article>'),Ud=I('<tr class="hover:bg-slate-800/30 transition-colors"><td class="py-3 pr-4 font-semibold text-white whitespace-nowrap"> </td><td class="py-3 px-4 whitespace-nowrap"> </td><td class="py-3 px-4 whitespace-nowrap"> </td><td class="py-3 px-4 whitespace-nowrap text-blue-300"> </td><td class="py-3 pl-4"> </td></tr>'),qd=I('<section id="guides" class="py-16 md:py-24 bg-slate-900/30 border-t border-slate-900"><div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"><div class="text-center max-w-3xl mx-auto mb-12"><div class="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 text-xs font-semibold mb-4"><!> <span>Creator Knowledge Base</span></div> <h2 class="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">Social Media Format &amp; Archiving Guides</h2> <p class="mt-3 text-base text-slate-400">Practical technical guides on video codecs, aspect ratios, audio bitrates, and safe personal media backups.</p></div> <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"></div> <div class="mt-14 bg-slate-900/80 border border-slate-800/90 rounded-2xl p-6 sm:p-8"><div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-6"><div><h3 class="text-xl font-bold text-white">Supported Platform Video &amp; Audio Specifications</h3> <p class="text-xs sm:text-sm text-slate-400 mt-1">Quick reference for aspect ratios, resolutions, and output containers across supported public platforms.</p></div> <span class="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-400"><!> <span>Universal H.264 + AAC Standard</span></span></div> <div class="overflow-x-auto"><table class="w-full text-left border-collapse text-xs sm:text-sm"><thead><tr class="border-b border-slate-800 text-slate-300"><th class="py-3 pr-4 font-semibold">Platform</th><th class="py-3 px-4 font-semibold">Aspect Ratio</th><th class="py-3 px-4 font-semibold">Max Resolution</th><th class="py-3 px-4 font-semibold">Output Format</th><th class="py-3 pl-4 font-semibold">Supported Public Links</th></tr></thead><tbody class="divide-y divide-slate-800/70 text-slate-400"></tbody></table></div></div></div></section>');function Bd(e){const t=[{tag:"Video Codecs",title:"Why H.264 MP4 + AAC Plays Everywhere (vs. AV1 & VP9)",body:'Many social platforms deliver clips in AV1 or VP9 to save bandwidth, which often triggers "Missing codec" errors in Windows Media Player, QuickTime, Premiere Pro, and older iPhones. Standardizing archives to H.264 (yuv420p) with AAC audio ensures universal playback across editing timelines, mobile galleries, and smart TVs without installing third-party codec packs.',icon:ql},{tag:"Creator Specs",title:"Vertical Video Aspect Ratios: 9:16 Reels, TikTok & Spotlight",body:"Short-form social platforms optimize for 1080×1920 (9:16) vertical frames at 30fps or 60fps. When backing up your published clips for cross-posting or portfolio reels, preserving original resolution avoids double-compression artifacts, macro-blocking, and blurry text overlays.",icon:Kl},{tag:"Audio Bitrates",title:"Choosing MP3 Bitrates: 128 kbps vs. 192 kbps vs. 320 kbps",body:"Social platforms typically encode video audio tracks in AAC at 128–192 kbps. Extracting speech or podcast clips at 128–192 kbps MP3 keeps file sizes compact while preserving vocal clarity, whereas 320 kbps MP3 preserves maximum high-frequency detail for music stems and sound design.",icon:Bl},{tag:"Troubleshooting",title:"Fixing Private Links, Expired CDN URLs & Playback Glitches",body:"If a link fails to parse, verify that the post is set to Public (private, followers-only, or age-gated posts cannot be fetched without account authentication). Also copy the canonical share URL rather than a temporary browser redirect link, and use H.264 MP4 if a downloaded file plays audio without video.",icon:ed},{tag:"Workflow",title:"Organizing Personal Creator Backups & Portfolio Archives",body:"Creators frequently lose access to older drafts or high-performing posts during account migrations or platform policy shifts. Maintaining a local folder structure organized by platform, date, and aspect ratio (9:16 vertical vs. 16:9 landscape) makes repurposing clips for showreels effortless.",icon:Ka},{tag:"Compliance",title:"Responsible Archiving & Fair-Use Guidelines",body:"LinkSaves is built for creators backing up their own published social media, educators saving public-domain or Creative Commons clips for classroom reference, and teams archiving authorized brand assets. Always respect creator rights, attribution requirements, and platform terms.",icon:so}],r=[{platform:"Instagram Reels & Posts",ratio:"9:16 / 4:5 / 1:1",resolution:"Up to 1080×1920 (1080p)",format:"H.264 MP4 / MP3",notes:"Public Reels, feed videos, and carousels"},{platform:"TikTok",ratio:"9:16 Vertical",resolution:"Up to 1080×1920 (HD)",format:"Watermark-free MP4 / MP3",notes:"Supports vm.tiktok.com and @user/video links"},{platform:"Facebook",ratio:"16:9 / 9:16 / 1:1",resolution:"720p SD to 1080p HD",format:"MP4 / MP3",notes:"Public Watch videos, Reels, and page posts"},{platform:"Pinterest",ratio:"9:16 / 2:3",resolution:"Original Pin HD",format:"MP4",notes:"Public Video Pins and Idea Pins"},{platform:"LinkedIn",ratio:"16:9 / 1:1 / 9:16",resolution:"Up to 1080p HD",format:"MP4 / MP3",notes:"Public feed posts and company updates"},{platform:"X (Twitter)",ratio:"16:9 / 9:16 / 1:1",resolution:"Up to 1080p HD",format:"MP4 / MP3",notes:"Public post videos and embedded clips"},{platform:"Snapchat",ratio:"9:16 Vertical",resolution:"Up to 1080×1920",format:"MP4 / MP3",notes:"Public Spotlight clips and shared stories"}];var n=qd(),a=p(n),o=p(a),i=p(o),s=p(i);Ka(s,{class:"w-3.5 h-3.5"});var l=_(o,2);mt(l,5,()=>t,gt,(g,w)=>{var S=Hd(),P=p(S),N=p(P),k=p(N),A=p(k),L=_(k,2);ba(L,()=>h(w).icon,(z,ye)=>{ye(z,{class:"w-5 h-5 text-slate-400"})});var G=_(N,2),H=p(G),O=_(G,2),C=p(O);te(()=>{re(A,h(w).tag),re(H,h(w).title),re(C,h(w).body)}),y(g,S)});var d=_(l,2),f=p(d),v=_(p(f),2),c=p(v);ao(c,{class:"w-4 h-4"});var m=_(f,2),x=p(m),b=_(p(x));mt(b,5,()=>r,gt,(g,w)=>{var S=Ud(),P=p(S),N=p(P),k=_(P),A=p(k),L=_(k),G=p(L),H=_(L),O=p(H),C=_(H),z=p(C);te(()=>{re(N,h(w).platform),re(A,h(w).ratio),re(G,h(w).resolution),re(O,h(w).format),re(z,h(w).notes)}),y(g,S)}),y(e,n)}var Wd=I('<div class="px-5 pb-6 sm:px-6 text-sm text-slate-400 leading-relaxed border-t border-slate-800/60 pt-4"> </div>'),Gd=I('<div class="bg-slate-900/90 border border-slate-800/90 rounded-2xl overflow-hidden transition-all duration-200"><button class="w-full text-left p-5 sm:p-6 flex items-center justify-between gap-4 text-white font-bold text-base sm:text-lg hover:text-blue-400 focus:outline-none"><span> </span> <div class="w-8 h-8 rounded-lg bg-slate-950 border border-slate-800 flex items-center justify-center shrink-0"><!></div></button> <!></div>'),Kd=I('<section id="faq" class="py-16 md:py-24"><div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8"><div class="text-center mb-12"><div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-xs font-semibold text-blue-400 mb-3"><!> <span>Got Questions?</span></div> <h2 class="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">Frequently Asked Questions</h2> <p class="mt-2 text-sm text-slate-400">Everything you need to know about using LinkSaves online video downloader.</p></div> <div class="space-y-4"></div></div></section>');function Yd(e){let t=de(0);const r=[{q:"Which social platforms does LinkSaves support?",a:"LinkSaves supports public video and audio archiving for Instagram Reels & Posts, TikTok (without watermark), Facebook public videos, Pinterest video pins, and LinkedIn feed videos."},{q:"Why does LinkSaves convert videos to H.264 MP4?",a:'Some social platforms encode clips in AV1 or VP9, which can show "Missing codec" on Windows Media Player or older iPhones. LinkSaves automatically standardizes output to universal H.264 + AAC MP4 so files play everywhere.'},{q:"Can I extract MP3 audio from my own social clips?",a:"Yes! Select MP3 Audio and choose your preferred bitrate (up to 320kbps) to archive the audio track for personal listening, podcasts, or creator backups."},{q:"Does LinkSaves work on iPhone and Android browsers?",a:"Yes. LinkSaves runs in Safari on iOS and Chrome on Android with no software or app installation required."},{q:"Do I need an account or login to use LinkSaves?",a:"No registration or social media login is required. LinkSaves only processes public URLs and does not store your conversion history."},{q:"What content is permitted under LinkSaves Terms of Service?",a:"LinkSaves is intended strictly for backing up your own content, public domain clips, Creative Commons media, and content you have explicit permission to archive."}];function n(f){E(t,h(t)===f?null:f)}var a=Kd(),o=p(a),i=p(o),s=p(i),l=p(s);zl(l,{class:"w-3.5 h-3.5"});var d=_(i,2);mt(d,5,()=>r,gt,(f,v,c)=>{var m=Gd(),x=p(m),b=p(x),g=p(b),w=_(b,2),S=p(w);{let k=_n(()=>h(t)===c?"rotate-180 text-blue-400":"");jl(S,{get class(){return`w-4 h-4 text-slate-400 transition-transform duration-300 ${h(k)??""}`}})}var P=_(x,2);{var N=k=>{var A=Wd(),L=p(A);te(()=>re(L,h(v).a)),y(k,A)};oe(P,k=>{h(t)===c&&k(N)})}te(()=>re(g,h(v).q)),pe("click",x,()=>n(c)),y(f,m)}),y(e,a)}var Qd=I('<footer class="bg-slate-950 border-t border-slate-900 text-slate-400 pt-12 pb-8"><div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"><div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-12"><div class="space-y-4"><div class="flex items-center gap-3"><div class="w-9 h-9 rounded-xl bg-gradient-to-tr from-blue-600 to-indigo-600 flex items-center justify-center text-white shadow-md"><!></div> <span class="text-xl font-extrabold text-white tracking-tight">LinkSaves</span></div> <p class="text-xs text-slate-400 leading-relaxed">Fast and free online video downloader and high-bitrate MP3 audio converter. Safe, browser-based media conversion with no registration and no software installation required.</p> <div class="pt-1"><a href="https://microsoftedge.microsoft.com/addons/detail/linksave-video-audio-/ipneiigdjchdffpkailbdajdihcpgigd" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-blue-500/10 border border-blue-500/20 text-xs font-semibold text-blue-400 hover:text-blue-300 transition"><span>Official Edge Browser Add-on</span></a></div></div> <div><h4 class="text-sm font-bold text-white uppercase tracking-wider mb-4">Social Media Tools</h4> <ul class="space-y-2 text-xs"><li><a href="/instagram-reels-downloader/" class="hover:text-white hover:underline transition">Instagram Reels Saver</a></li> <li><a href="/tiktok-video-downloader-no-watermark/" class="hover:text-white hover:underline transition">TikTok Saver (No Watermark)</a></li> <li><a href="/facebook-video-downloader/" class="hover:text-white hover:underline transition">Facebook Video Saver</a></li> <li><a href="/pinterest-video-downloader/" class="hover:text-white hover:underline transition">Pinterest Pin Saver</a></li> <li><a href="/linkedin-video-downloader/" class="hover:text-white hover:underline transition">LinkedIn Video Saver</a></li> <li><a href="/x-video-downloader/" class="hover:text-white hover:underline transition">X (Twitter) Video Saver</a></li> <li><a href="/snapchat-video-downloader/" class="hover:text-white hover:underline transition">Snapchat Spotlight Saver</a></li></ul></div> <div><h4 class="text-sm font-bold text-white uppercase tracking-wider mb-4">Resources</h4> <ul class="space-y-2 text-xs"><li><button class="hover:text-white hover:underline transition text-left cursor-pointer">Media Format Guides</button></li> <li><button class="hover:text-white hover:underline transition text-left cursor-pointer">Online Media Converter</button></li> <li><button class="hover:text-white hover:underline transition text-left cursor-pointer">Supported Platforms</button></li> <li><button class="hover:text-white hover:underline transition text-left cursor-pointer">Frequently Asked Questions</button></li></ul></div> <div><h4 class="text-sm font-bold text-white uppercase tracking-wider mb-4">Company &amp; Legal</h4> <ul class="space-y-2 text-xs"><li><a href="/about/" class="hover:text-white hover:underline transition block">About LinkSaves</a></li> <li><a href="/contact/" class="hover:text-white hover:underline transition block">Contact &amp; DMCA Inquiries</a></li> <li><a href="/privacy-policy/" class="hover:text-white hover:underline transition block">Privacy Policy</a></li> <li><a href="/terms/" class="hover:text-white hover:underline transition block">Terms of Service</a></li></ul> <p class="text-[11px] text-slate-500 leading-relaxed mt-4">Notice: LinkSaves is an independent web utility. Downloads are intended strictly for content you legally own, fair-use education, and public domain media.</p></div></div> <div class="pt-8 border-t border-slate-900 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500"><p>© 2026 LinkSaves. All rights reserved.</p> <div class="flex items-center gap-4"><a href="/privacy-policy/" class="hover:text-slate-300 transition">Privacy</a> <span>•</span> <a href="/terms/" class="hover:text-slate-300 transition">Terms</a> <span>•</span> <a href="/contact/" class="hover:text-slate-300 transition">Contact</a></div></div></div></footer>');function Xd(e){function t(P){const N=document.getElementById(P);N&&N.scrollIntoView({behavior:"smooth"})}var r=Qd(),n=p(r),a=p(n),o=p(a),i=p(o),s=p(i),l=p(s);jr(l,{class:"w-5 h-5"});var d=_(o,4),f=_(p(d),2),v=p(f),c=p(v),m=_(v,2),x=p(m),b=_(m,2),g=p(b),w=_(b,2),S=p(w);pe("click",c,()=>t("guides")),pe("click",x,()=>t("downloader")),pe("click",g,()=>t("platforms")),pe("click",S,()=>t("faq")),y(e,r)}var Zd=I('<ins class="adsbygoogle block w-full"></ins>'),Jd=I('<div><div class="w-full bg-slate-900/50 border border-slate-800/80 rounded-2xl p-3 flex flex-col items-center justify-center"><span class="text-[10px] font-semibold uppercase tracking-wider text-slate-500 mb-2">Advertisement</span> <div><!></div></div></div>');function zn(e,t){var P;Ct(t,!1);const r=de();let n=ge(t,"slot",8,""),a=ge(t,"format",8,"auto"),o=ge(t,"layout",8,""),i=ge(t,"fullWidthResponsive",8,!0),s=ge(t,"variant",8,"horizontal"),l=ge(t,"minHeight",8,""),d=ge(t,"maxWidthClass",8,"max-w-4xl");const f=((P=ce==null?void 0:ce.adsense)==null?void 0:P.client)||"ca-pub-5248159019467197";let v=de(!1),c=de(!1),m=!1,x=de(null);async function b(){if(!(m||!h(v))){m=!0,await Jn();try{(window.adsbygoogle=window.adsbygoogle||[]).push({})}catch{}}}xa(()=>{if(window.location.hostname==="localhost"||window.location.hostname==="127.0.0.1"||!n())return;E(v,!0);let k=null,A=!1;return Jn().then(()=>{if(!A){if(!h(x)||typeof IntersectionObserver>"u"){E(c,!0),b();return}k=new IntersectionObserver(L=>{L.some(G=>G.isIntersecting)&&(E(c,!0),k==null||k.disconnect(),b())},{rootMargin:"250px"}),k.observe(h(x))}}),()=>{A=!0,k==null||k.disconnect()}}),Ni(()=>(rt(l()),rt(s())),()=>{E(r,l()||(s()==="rectangle"?"min-h-[250px]":"min-h-[100px]"))}),Ii(),Gt();var g=W(),w=R(g);{var S=N=>{var k=Jd(),A=p(k),L=_(p(A),2),G=p(L);{var H=O=>{var C=Zd();te(()=>{Xi(C,o()==="in-article"?"display:block; text-align:center;":"display:block;"),q(C,"data-ad-client",f),q(C,"data-ad-slot",n()),q(C,"data-ad-format",a()),q(C,"data-ad-layout",o()||void 0),q(C,"data-full-width-responsive",i()?"true":void 0)}),y(O,C)};oe(G,O=>{h(c)&&O(H)})}no(k,O=>E(x,O),()=>h(x)),te(()=>{xe(k,1,`my-6 px-4 w-full ${d()??""} mx-auto`),xe(L,1,`w-full flex items-center justify-center ${h(r)??""}`)}),y(N,k)};oe(w,N=>{h(v)&&N(S)})}y(e,g),Tt()}var ec=I('<div role="dialog" aria-label="Cookie Notice" class="fixed bottom-4 left-4 right-4 sm:left-6 sm:right-auto sm:max-w-md z-50 bg-slate-900/95 backdrop-blur-xl border border-slate-700/80 rounded-2xl p-4 shadow-2xl text-left"><p class="text-xs text-slate-300 leading-relaxed">LinkSaves uses essential cookies and privacy-friendly analytics (and Google AdSense cookies where enabled) to improve site performance. See our <a href="/privacy-policy/" class="text-blue-400 underline hover:text-blue-300">Privacy Policy</a>.</p> <div class="mt-3 flex items-center justify-end gap-2"><a href="/privacy-policy/" class="px-3 py-1.5 rounded-lg text-xs font-semibold text-slate-300 hover:text-white border border-slate-700 transition">Learn More</a> <button type="button" class="px-4 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold transition cursor-pointer">Accept</button></div></div>');function tc(e,t){Ct(t,!1);let r=de(!1);xa(()=>{try{localStorage.getItem("linksave_cookie_consent")||E(r,!0)}catch{E(r,!1)}});function n(){try{localStorage.setItem("linksave_cookie_consent","accepted")}catch{}E(r,!1)}Gt();var a=W(),o=R(a);{var i=s=>{var l=ec(),d=_(p(l),2),f=_(p(d),2);pe("click",f,n),y(s,l)};oe(o,s=>{h(r)&&s(i)})}y(e,a),Tt()}var rc=I('<!> <h3 class="text-lg font-bold text-white">Privacy Policy</h3>',1),nc=I('<!> <h3 class="text-lg font-bold text-white">Terms of Service</h3>',1),ac=I('<!> <h3 class="text-lg font-bold text-white">About LinkSaves</h3>',1),ic=I('<!> <h3 class="text-lg font-bold text-white">Contact & Support</h3>',1),oc=I('<p class="font-semibold text-white">Effective Date: September 2026</p> <p>At <strong>LinkSaves</strong>, accessible from <code>https://linksaves.com/</code>, the privacy of our visitors is one of our main priorities. This Privacy Policy document outlines the types of information collected and how it is used.</p> <h4 class="font-bold text-white text-base pt-2">1. Google AdSense & Third-Party Cookies</h4> <p>Google is a third-party vendor on our site. It uses cookies, known as DART cookies, to serve ads to our site visitors based upon their visit to our website and other sites on the internet. Users may choose to decline the use of DART cookies by visiting the Google Ad and Content Network Privacy Policy.</p> <h4 class="font-bold text-white text-base pt-2">2. Log Files</h4> <p>LinkSaves follows a standard procedure of using log files. These files log visitors when they visit websites. The information collected includes IP addresses, browser type, ISP, date and time stamp, referring/exit pages, and number of clicks.</p> <h4 class="font-bold text-white text-base pt-2">3. CCPA & GDPR Privacy Rights</h4> <p>Under CCPA and GDPR, users have the right to request disclosure of personal data collected, request deletion of data, and opt-out of the sale of personal data. If you make a request, we have one month to respond to you.</p>',1),sc=I('<p class="font-semibold text-white">Last Updated: September 2026</p> <p>By accessing or using <strong>LinkSaves</strong>, you agree to be bound by these Terms of Service. If you disagree with any part of the terms, you may not access the service.</p> <h4 class="font-bold text-white text-base pt-2">1. Acceptable Use & Fair Usage</h4> <p>LinkSaves is provided solely for personal, non-commercial, and fair-use educational purposes. Users must respect copyright laws and only download content they own, have explicit authorization to download, or content under creative commons and public domain licenses.</p> <h4 class="font-bold text-white text-base pt-2">2. Intellectual Property Rights & DMCA</h4> <p>LinkSaves does not host, store, or re-transmit copyrighted video or audio files on its servers. All media content remains the exclusive property of their respective creators and copyright holders.</p> <h4 class="font-bold text-white text-base pt-2">3. Limitation of Liability</h4> <p>In no event shall LinkSaves be liable for any indirect, incidental, or consequential damages arising out of the use or inability to use the service.</p>',1),lc=I('<p><strong>LinkSaves</strong> is a free, high-performance online media converter utility designed to help users extract video streams and high-quality MP3 audio files seamlessly for offline educational and fair-use playback.</p> <p class="pt-2">Our mission is to provide a clean, fast, and secure user experience across all web browsers and devices without forcing registration or software downloads.</p>',1),dc=I('<p>Have questions, feedback, or business inquiries? Get in touch with our team:</p> <div class="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-2 font-mono text-xs text-blue-400"><p><strong>Support & Inquiries:</strong> linksave357@gmail.com</p> <p><strong>Response Time:</strong> Within 24 hours</p></div>',1),cc=I('<div class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fade-in"><div class="relative w-full max-w-2xl bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-2xl overflow-hidden max-h-[85vh] flex flex-col"><div class="flex items-center justify-between pb-4 border-b border-slate-800 shrink-0"><div class="flex items-center gap-2.5"><!></div> <button class="p-1.5 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition" aria-label="Close Modal"><!></button></div> <div class="py-5 overflow-y-auto space-y-4 text-xs sm:text-sm text-slate-300 leading-relaxed pr-1"><!></div> <div class="pt-4 border-t border-slate-800 flex justify-end shrink-0"><button class="px-5 py-2 bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs rounded-xl transition">Close</button></div></div></div>');function fc(e,t){let r=ge(t,"activeModal",8,null),n=ge(t,"onClose",8,()=>{});var a=W(),o=R(a);{var i=s=>{var l=cc(),d=p(l),f=p(d),v=p(f),c=p(v);{var m=C=>{var z=rc(),ye=R(z);so(ye,{class:"w-5 h-5 text-emerald-400"}),y(C,z)},x=C=>{var z=nc(),ye=R(z);Ul(ye,{class:"w-5 h-5 text-blue-400"}),y(C,z)},b=C=>{var z=ac(),ye=R(z);Gl(ye,{class:"w-5 h-5 text-purple-400"}),y(C,z)},g=C=>{var z=ic(),ye=R(z);Ql(ye,{class:"w-5 h-5 text-amber-400"}),y(C,z)};oe(c,C=>{r()==="privacy"?C(m):r()==="terms"?C(x,1):r()==="about"?C(b,2):r()==="contact"&&C(g,3)})}var w=_(v,2),S=p(w);_a(S,{class:"w-5 h-5"});var P=_(f,2),N=p(P);{var k=C=>{var z=oc();y(C,z)},A=C=>{var z=sc();y(C,z)},L=C=>{var z=lc();y(C,z)},G=C=>{var z=dc();y(C,z)};oe(N,C=>{r()==="privacy"?C(k):r()==="terms"?C(A,1):r()==="about"?C(L,2):r()==="contact"&&C(G,3)})}var H=_(P,2),O=p(H);pe("click",w,function(...C){var z;(z=n())==null||z.apply(this,C)}),pe("click",O,function(...C){var z;(z=n())==null||z.apply(this,C)}),y(s,l)};oe(o,s=>{r()&&s(i)})}y(e,a)}var uc=I('<div class="min-h-screen bg-slate-950 text-slate-100 selection:bg-blue-600 selection:text-white relative"><!> <main><!> <!> <!> <!> <!> <!> <!> <!> <!></main> <!> <!> <!></div>');function vc(e,t){Ct(t,!1);let r=de(null);function n(){E(r,null)}Gt();var a=uc(),o=p(a);ad(o,{});var i=_(o,2),s=p(i);Ld(s);var l=_(s,2);zn(l,{get slot(){return ce.adsense.slots.belowDownloader}});var d=_(l,2);Dd(d);var f=_(d,2);Fd(f);var v=_(f,2);zn(v,{get slot(){return ce.adsense.slots.midPage},variant:"rectangle"});var c=_(v,2);Vd(c);var m=_(c,2);Bd(m);var x=_(m,2);Yd(x);var b=_(x,2);zn(b,{get slot(){return ce.adsense.slots.aboveFooter}});var g=_(i,2);Xd(g);var w=_(g,2);tc(w,{});var S=_(w,2);{var P=N=>{fc(N,{get activeModal(){return h(r)},onClose:n})};oe(S,N=>{h(r)&&N(P)})}y(e,a),Tt()}var Ja;if(typeof document<"u"&&((Ja=ce==null?void 0:ce.monetag)!=null&&Ja.enabled)){if(ce.monetag.verificationCode&&!document.querySelector('meta[name="monetag"]')){const e=document.createElement("meta");e.name="monetag",e.content=ce.monetag.verificationCode,document.head.appendChild(e)}if(ce.monetag.scriptUrl&&!document.querySelector(`script[src="${ce.monetag.scriptUrl}"]`)){const e=document.createElement("script");e.src=ce.monetag.scriptUrl,ce.monetag.zoneId&&e.setAttribute("data-zone",ce.monetag.zoneId),e.async=!0,e.setAttribute("data-cfasync","false"),document.head.appendChild(e)}}const aa=window.location.pathname.replace(/^\/linksave\/?/,"/").replace(/\/index\.html$/,"/"),hc=aa!=="/"&&aa!=="";if(hc){const e=()=>{const t=document.getElementById("downloader");if(!t||!t.parentNode)return;const r=document.createElement("div");t.parentNode.replaceChild(r,t),Oa(lo,{target:r,props:{defaultFormat:aa.includes("mp3")?"mp3":"mp4"}})};document.readyState==="loading"?document.addEventListener("DOMContentLoaded",e):e()}else{const e=document.getElementById("app")||document.body;e&&(e.innerHTML=""),Oa(vc,{target:e})}"serviceWorker"in navigator&&window.location.protocol.startsWith("http")&&window.addEventListener("load",()=>{navigator.serviceWorker.register("/sw.js").catch(()=>{})});
