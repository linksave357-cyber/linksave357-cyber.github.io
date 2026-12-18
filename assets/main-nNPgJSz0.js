var va=Object.defineProperty;var yi=e=>{throw TypeError(e)};var pa=(e,t,r)=>t in e?va(e,t,{enumerable:!0,configurable:!0,writable:!0,value:r}):e[t]=r;var Ae=(e,t,r)=>pa(e,typeof t!="symbol"?t+"":t,r),En=(e,t,r)=>t.has(e)||yi("Cannot "+r);var u=(e,t,r)=>(En(e,t,"read from private field"),r?r.call(e):t.get(e)),D=(e,t,r)=>t.has(e)?yi("Cannot add the same private member more than once"):t instanceof WeakSet?t.add(e):t.set(e,r),L=(e,t,r,n)=>(En(e,t,"write to private field"),n?n.call(e,r):t.set(e,r),r),V=(e,t,r)=>(En(e,t,"access private method"),r);(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const o of i)if(o.type==="childList")for(const a of o.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function r(i){const o={};return i.integrity&&(o.integrity=i.integrity),i.referrerPolicy&&(o.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?o.credentials="include":i.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function n(i){if(i.ep)return;i.ep=!0;const o=r(i);fetch(i.href,o)}})();const Wi=!1;var ti=Array.isArray,ha=Array.prototype.indexOf,sn=Array.prototype.includes,gn=Array.from,ba=Object.defineProperty,_t=Object.getOwnPropertyDescriptor,Bi=Object.getOwnPropertyDescriptors,ga=Object.prototype,ma=Array.prototype,ri=Object.getPrototypeOf,ki=Object.isExtensible;function gr(e){return typeof e=="function"}const xa=()=>{};function _a(e){return e()}function On(e){for(var t=0;t<e.length;t++)e[t]()}function Gi(){var e,t,r=new Promise((n,i)=>{e=n,t=i});return{promise:r,resolve:e,reject:t}}function wa(e,t){if(Array.isArray(e))return e;if(!(Symbol.iterator in e))return Array.from(e);const r=[];for(const n of e)if(r.push(n),r.length===t)break;return r}const ve=2,nr=4,jr=8,ni=1<<24,Be=16,Ve=32,dt=64,jn=128,Fe=512,le=1024,de=2048,ze=4096,we=8192,Ne=16384,cr=32768,$i=1<<25,yt=65536,ln=1<<17,ya=1<<18,ur=1<<19,Yi=1<<20,Xe=1<<25,Ot=65536,dn=1<<21,Kt=1<<22,wt=1<<23,st=Symbol("$state"),Ki=Symbol("legacy props"),ka=Symbol(""),en=Symbol("attributes"),Fn=Symbol("class"),zn=Symbol("style"),wr=Symbol("text"),tn=Symbol("form reset"),Fr=new class extends Error{constructor(){super(...arguments);Ae(this,"name","StaleReactionError");Ae(this,"message","The reaction that called `getAbortSignal()` was re-run or destroyed")}};var Ui;const ii=!!((Ui=globalThis.document)!=null&&Ui.contentType)&&globalThis.document.contentType.includes("xml");function $a(e){throw new Error("https://svelte.dev/e/lifecycle_outside_component")}function Sa(){throw new Error("https://svelte.dev/e/async_derived_orphan")}function Pa(e,t,r){throw new Error("https://svelte.dev/e/each_key_duplicate")}function Ea(e){throw new Error("https://svelte.dev/e/effect_in_teardown")}function Ma(){throw new Error("https://svelte.dev/e/effect_in_unowned_derived")}function Aa(e){throw new Error("https://svelte.dev/e/effect_orphan")}function Ca(){throw new Error("https://svelte.dev/e/effect_update_depth_exceeded")}function Ta(e){throw new Error("https://svelte.dev/e/props_invalid_value")}function La(){throw new Error("https://svelte.dev/e/state_descriptors_fixed")}function Na(){throw new Error("https://svelte.dev/e/state_prototype_fixed")}function Ia(){throw new Error("https://svelte.dev/e/state_unsafe_mutation")}function Da(){throw new Error("https://svelte.dev/e/svelte_boundary_reset_onerror")}const Ra=1,Oa=2,Qi=4,ja=8,Fa=16,za=1,Va=2,Zi=4,Ua=8,qa=16,Ha=1,Wa=2,ae=Symbol("uninitialized"),Xi="http://www.w3.org/1999/xhtml",Ba="http://www.w3.org/2000/svg",Ga="@attach";function Ya(){console.warn("https://svelte.dev/e/derived_inert")}function Ka(){console.warn("https://svelte.dev/e/select_multiple_invalid_value")}function Qa(){console.warn("https://svelte.dev/e/svelte_boundary_reset_noop")}function Ji(e){return e===this.v}function Za(e,t){return e!=e?t==t:e!==t||e!==null&&typeof e=="object"||typeof e=="function"}function eo(e){return!Za(e,this.v)}let fr=!1,Xa=!1;function Ja(){fr=!0}let X=null;function ir(e){X=e}function zr(e,t=!1,r){X={p:X,i:!1,c:null,e:null,s:e,x:null,r:R,l:fr&&!t?{s:null,u:null,$:[]}:null}}function Vr(e){var t=X,r=t.e;if(r!==null){t.e=null;for(var n of r)$o(n)}return t.i=!0,X=t.p,{}}function Ur(){return!fr||X!==null&&X.l===null}let Et=[];function to(){var e=Et;Et=[],On(e)}function Je(e){if(Et.length===0&&!Er){var t=Et;queueMicrotask(()=>{t===Et&&to()})}Et.push(e)}function es(){for(;Et.length>0;)to()}function ro(e){var t=R;if(t===null)return F.f|=wt,e;if((t.f&cr)===0&&(t.f&nr)===0)throw e;xt(e,t)}function xt(e,t){if(!(t!==null&&(t.f&Ne)!==0)){for(;t!==null;){if((t.f&jn)!==0){if((t.f&cr)===0)throw e;try{t.b.error(e);return}catch(r){e=r}}t=t.parent}throw e}}const ts=-7169;function te(e,t){e.f=e.f&ts|t}function oi(e){(e.f&Fe)!==0||e.deps===null?te(e,le):te(e,ze)}function no(e){if(e!==null)for(const t of e)(t.f&ve)===0||(t.f&Ot)===0||(t.f^=Ot,no(t.deps))}function io(e,t,r){(e.f&de)!==0?t.add(e):(e.f&ze)!==0&&r.add(e),no(e.deps),te(e,le)}let Xr=!1;function rs(e){var t=Xr;try{return Xr=!1,[e(),Xr]}finally{Xr=t}}function ns(e,t){if(t){const r=document.body;e.autofocus=!0,Je(()=>{document.activeElement===r&&e.focus()})}}let Si=!1;function is(){Si||(Si=!0,document.addEventListener("reset",e=>{Promise.resolve().then(()=>{var t;if(!e.defaultPrevented)for(const r of e.target.elements)(t=r[tn])==null||t.call(r)})},{capture:!0}))}function vr(e){var t=F,r=R;Ue(null),Ee(null);try{return e()}finally{Ue(t),Ee(r)}}function oo(e,t,r,n=r){e.addEventListener(t,()=>vr(r));const i=e[tn];i?e[tn]=()=>{i(),n(!0)}:e[tn]=()=>n(!0),is()}function os(e){let t=0,r=kt(0),n;return()=>{di()&&(b(r),_n(()=>(t===0&&(n=ie(()=>e(()=>Mr(r)))),t+=1,()=>{Je(()=>{t-=1,t===0&&(n==null||n(),n=void 0,Mr(r))})})))}}var as=yt|ur;function ss(e,t,r,n){new ls(e,t,r,n)}var Re,ei,Oe,Ct,ke,je,_e,Te,nt,Tt,gt,Qt,Nr,Ir,it,pn,J,ds,cs,Vn,us,Un,rn,nn,qn,Hn;class ls{constructor(t,r,n,i){D(this,J);Ae(this,"parent");Ae(this,"is_pending",!1);Ae(this,"transform_error");D(this,Re);D(this,ei,null);D(this,Oe);D(this,Ct);D(this,ke);D(this,je,null);D(this,_e,null);D(this,Te,null);D(this,nt,null);D(this,Tt,0);D(this,gt,0);D(this,Qt,!1);D(this,Nr,new Set);D(this,Ir,new Set);D(this,it,null);D(this,pn,os(()=>(L(this,it,kt(u(this,Tt))),()=>{L(this,it,null)})));var o;L(this,Re,t),L(this,Oe,r),L(this,Ct,a=>{var s=R;s.b=this,s.f|=jn,n(a)}),this.parent=R.b,this.transform_error=i??((o=this.parent)==null?void 0:o.transform_error)??(a=>a),L(this,ke,Hr(()=>{V(this,J,Un).call(this)},as))}defer_effect(t){io(t,u(this,Nr),u(this,Ir))}is_rendered(){return!this.is_pending&&(!this.parent||this.parent.is_rendered())}has_pending_snippet(){return!!u(this,Oe).pending}update_pending_count(t,r){V(this,J,qn).call(this,t,r),L(this,Tt,u(this,Tt)+t),!(!u(this,it)||u(this,Qt))&&(L(this,Qt,!0),Je(()=>{L(this,Qt,!1),u(this,it)&&ar(u(this,it),u(this,Tt))}))}get_effect_pending(){return u(this,pn).call(this),b(u(this,it))}error(t){if(!u(this,Oe).onerror&&!u(this,Oe).failed)throw t;P!=null&&P.is_fork?(u(this,je)&&P.skip_effect(u(this,je)),u(this,_e)&&P.skip_effect(u(this,_e)),u(this,Te)&&P.skip_effect(u(this,Te)),P.oncommit(()=>{V(this,J,Hn).call(this,t)})):V(this,J,Hn).call(this,t)}}Re=new WeakMap,ei=new WeakMap,Oe=new WeakMap,Ct=new WeakMap,ke=new WeakMap,je=new WeakMap,_e=new WeakMap,Te=new WeakMap,nt=new WeakMap,Tt=new WeakMap,gt=new WeakMap,Qt=new WeakMap,Nr=new WeakMap,Ir=new WeakMap,it=new WeakMap,pn=new WeakMap,J=new WeakSet,ds=function(){try{L(this,je,Pe(()=>u(this,Ct).call(this,u(this,Re))))}catch(t){this.error(t)}},cs=function(t){const r=u(this,Oe).failed,{reset:n,invoke_onerror:i}=V(this,J,Vn).call(this,t);Je(i),r&&L(this,Te,Pe(()=>{r(u(this,Re),()=>t,()=>n)}))},Vn=function(t){var r=!1,n=!1;const i=()=>{if(r){Qa();return}r=!0,n&&Da(),u(this,Te)!==null&&Dt(u(this,Te),()=>{L(this,Te,null)}),V(this,J,nn).call(this,()=>{V(this,J,Un).call(this)})};return{reset:i,invoke_onerror:()=>{var a,s;try{n=!0,(s=(a=u(this,Oe)).onerror)==null||s.call(a,t,i),n=!1}catch(l){xt(l,u(this,ke)&&u(this,ke).parent)}}}},us=function(){const t=u(this,Oe).pending;t&&(this.is_pending=!0,L(this,_e,Pe(()=>t(u(this,Re)))),Je(()=>{var r=L(this,nt,document.createDocumentFragment()),n=lt();r.append(n),L(this,je,V(this,J,nn).call(this,()=>Pe(()=>u(this,Ct).call(this,n)))),u(this,gt)===0&&(u(this,Re).before(r),L(this,nt,null),Dt(u(this,_e),()=>{L(this,_e,null)}),V(this,J,rn).call(this,P))}))},Un=function(){try{if(this.is_pending=this.has_pending_snippet(),L(this,gt,0),L(this,Tt,0),L(this,je,Pe(()=>{u(this,Ct).call(this,u(this,Re))})),u(this,gt)>0){var t=L(this,nt,document.createDocumentFragment());fi(u(this,je),t);const r=u(this,Oe).pending;L(this,_e,Pe(()=>r(u(this,Re))))}else V(this,J,rn).call(this,P)}catch(r){this.error(r)}},rn=function(t){this.is_pending=!1,t.transfer_effects(u(this,Nr),u(this,Ir))},nn=function(t){var r=R,n=F,i=X;Ee(u(this,ke)),Ue(u(this,ke)),ir(u(this,ke).ctx);try{return jt.ensure(),t()}catch(o){return ro(o),null}finally{Ee(r),Ue(n),ir(i)}},qn=function(t,r){var n;if(!this.has_pending_snippet()){this.parent&&V(n=this.parent,J,qn).call(n,t,r);return}L(this,gt,u(this,gt)+t),u(this,gt)===0&&(V(this,J,rn).call(this,r),u(this,_e)&&Dt(u(this,_e),()=>{L(this,_e,null)}),u(this,nt)&&(u(this,Re).before(u(this,nt)),L(this,nt,null)))},Hn=function(t){u(this,je)&&(he(u(this,je)),L(this,je,null)),u(this,_e)&&(he(u(this,_e)),L(this,_e,null)),u(this,Te)&&(he(u(this,Te)),L(this,Te,null));let r=u(this,Oe).failed;const n=i=>{const{reset:o,invoke_onerror:a}=V(this,J,Vn).call(this,i);a(),r&&L(this,Te,V(this,J,nn).call(this,()=>{try{return Pe(()=>{var s=R;s.b=this,s.f|=jn,r(u(this,Re),()=>i,()=>o)})}catch(s){return xt(s,u(this,ke).parent),null}}))};Je(()=>{var i;try{i=this.transform_error(t)}catch(o){xt(o,u(this,ke)&&u(this,ke).parent);return}i!==null&&typeof i=="object"&&typeof i.then=="function"?i.then(n,o=>xt(o,u(this,ke)&&u(this,ke).parent)):n(i)})};function ao(e,t,r,n){const i=Ur()?or:mn;var o=e.filter(p=>!p.settled),a=t.map(i);if(r.length===0&&o.length===0){n(a);return}var s=R,l=fs(),d=o.length===1?o[0].promise:o.length>1?Promise.all(o.map(p=>p.promise)):null;function f(p){if((s.f&Ne)===0){l();try{n([...a,...p])}catch(g){xt(g,s)}cn()}}var v=so();if(r.length===0){d.then(()=>f([])).finally(v);return}function c(){Promise.all(r.map(p=>vs(p))).then(f).catch(p=>xt(p,s)).finally(v)}d?d.then(()=>{l(),c(),cn()}):c()}function fs(){var e=R,t=F,r=X,n=P;return function(o=!0){Ee(e),Ue(t),ir(r),o&&(e.f&Ne)===0&&(n==null||n.activate(),n==null||n.apply())}}function cn(e=!0){Ee(null),Ue(null),ir(null),e&&(P==null||P.deactivate())}function so(){var e=R,t=e.b,r=P,n=!!(t!=null&&t.is_rendered());return t==null||t.update_pending_count(1,r),r.increment(n,e),()=>{t==null||t.update_pending_count(-1,r),r.decrement(n,e)}}function or(e){var t=ve|de;return R!==null&&(R.f|=ur),{ctx:X,deps:null,effects:null,equals:Ji,f:t,fn:e,reactions:null,rv:0,v:ae,wv:0,parent:R,ac:null}}const yr=Symbol("obsolete");function vs(e,t,r){let n=R;n===null&&Sa();var i=void 0,o=kt(ae),a=!F,s=new Set;return Cs(()=>{var p,g;var l=R,d=Gi();i=d.promise;try{Promise.resolve(e()).then(d.resolve,x=>{x!==Fr&&d.reject(x)}).finally(cn)}catch(x){d.reject(x),cn()}var f=P;if(a){if((l.f&cr)!==0)var v=so();if((p=n.b)!=null&&p.is_rendered())(g=f.async_deriveds.get(l))==null||g.reject(yr);else for(const x of s.values())x.reject(yr);s.add(d),f.async_deriveds.set(l,d)}const c=(x,m=void 0)=>{v==null||v(),s.delete(d),m!==yr&&(f.activate(),m?(o.f|=wt,ar(o,m)):((o.f&wt)!==0&&(o.f^=wt),ar(o,x)),f.deactivate())};d.promise.then(c,x=>c(null,x||"unknown"))}),xn(()=>{for(const l of s)l.reject(yr)}),new Promise(l=>{function d(f){function v(){f===i?l(o):d(i)}f.then(v,v)}d(i)})}function ps(e){const t=or(e);return Co(t),t}function mn(e){const t=or(e);return t.equals=eo,t}function hs(e){var t=e.effects;if(t!==null){e.effects=null;for(var r=0;r<t.length;r+=1)he(t[r])}}function ai(e){var t,r=R,n=e.parent;if(!ct&&n!==null&&e.v!==ae&&(n.f&(Ne|we))!==0)return Ya(),e.v;Ee(n);try{e.f&=~Ot,hs(e),t=Io(e)}finally{Ee(r)}return t}function lo(e){var t=ai(e);if(!e.equals(t)&&(e.wv=Lo(),(!(P!=null&&P.is_fork)||e.deps===null)&&(P!==null?(P.capture(e,t,!0),Pr==null||Pr.capture(e,t,!0)):e.v=t,e.deps===null))){te(e,le);return}ct||(pe!==null?(di()||P!=null&&P.is_fork)&&pe.set(e,t):oi(e))}function bs(e){var t;if(e.effects!==null)for(const r of e.effects)(r.teardown||r.ac)&&((t=r.teardown)==null||t.call(r),r.ac!==null&&vr(()=>{r.ac.abort(Fr),r.ac=null}),r.fn!==null&&(r.teardown=xa),Cr(r,0),ui(r))}function co(e){if(e.effects!==null)for(const t of e.effects)t.teardown&&t.fn!==null&&Ft(t)}let Mn=null,Wt=null,P=null,Pr=null,pe=null,Wn=null,Er=!1,An=!1,Gt=null,on=null;var Pi=0;let gs=1;var Zt,mt,Lt,Xt,Jt,er,ot,tr,$e,Dr,at,He,Ke,rr,Nt,W,Bn,kr,Gn,uo,fo,Bt,ms,$r;const hn=class hn{constructor(){D(this,W);Ae(this,"id",gs++);D(this,Zt,!1);Ae(this,"linked",!0);D(this,mt,null);D(this,Lt,null);Ae(this,"async_deriveds",new Map);Ae(this,"current",new Map);Ae(this,"previous",new Map);D(this,Xt,new Set);D(this,Jt,new Set);D(this,er,0);D(this,ot,new Map);D(this,tr,null);D(this,$e,[]);D(this,Dr,[]);D(this,at,new Set);D(this,He,new Set);D(this,Ke,new Map);D(this,rr,new Set);Ae(this,"is_fork",!1);D(this,Nt,!1);Wt===null?Mn=Wt=this:(L(Wt,Lt,this),L(this,mt,Wt)),Wt=this}skip_effect(t){u(this,Ke).has(t)||u(this,Ke).set(t,{d:[],m:[]}),u(this,rr).delete(t)}unskip_effect(t,r=n=>this.schedule(n)){var n=u(this,Ke).get(t);if(n){u(this,Ke).delete(t);for(var i of n.d)te(i,de),r(i);for(i of n.m)te(i,ze),r(i)}u(this,rr).add(t)}capture(t,r,n=!1){t.v!==ae&&!this.previous.has(t)&&this.previous.set(t,t.v),(t.f&wt)===0&&(this.current.set(t,[r,n]),pe==null||pe.set(t,r)),this.is_fork||(t.v=r)}activate(){P=this}deactivate(){P=null,pe=null}flush(){try{An=!0,P=this,V(this,W,kr).call(this)}finally{Pi=0,Wn=null,Gt=null,on=null,An=!1,P=null,pe=null,et.clear()}}discard(){var t;for(const r of u(this,Jt))r(this);u(this,Jt).clear();for(const r of this.async_deriveds.values())r.reject(yr);V(this,W,$r).call(this),(t=u(this,tr))==null||t.resolve()}register_created_effect(t){u(this,Dr).push(t)}increment(t,r){if(L(this,er,u(this,er)+1),t){let n=u(this,ot).get(r)??0;u(this,ot).set(r,n+1)}}decrement(t,r){if(L(this,er,u(this,er)-1),t){let n=u(this,ot).get(r)??0;n===1?u(this,ot).delete(r):u(this,ot).set(r,n-1)}u(this,Nt)||(L(this,Nt,!0),Je(()=>{L(this,Nt,!1),this.linked&&this.flush()}))}transfer_effects(t,r){for(const n of t)u(this,at).add(n);for(const n of r)u(this,He).add(n);t.clear(),r.clear()}oncommit(t){u(this,Xt).add(t)}ondiscard(t){u(this,Jt).add(t)}settled(){return(u(this,tr)??L(this,tr,Gi())).promise}static ensure(){if(P===null){const t=P=new hn;!An&&!Er&&Je(()=>{u(t,Zt)||t.flush()})}return P}apply(){{pe=null;return}}schedule(t){var i;if(Wn=t,(i=t.b)!=null&&i.is_pending&&(t.f&(nr|jr|ni))!==0&&(t.f&cr)===0){t.b.defer_effect(t);return}for(var r=t;r.parent!==null;){r=r.parent;var n=r.f;if(Gt!==null&&r===R&&(F===null||(F.f&ve)===0))return;if((n&(dt|Ve))!==0){if((n&le)===0)return;r.f^=le}}u(this,$e).push(r)}};Zt=new WeakMap,mt=new WeakMap,Lt=new WeakMap,Xt=new WeakMap,Jt=new WeakMap,er=new WeakMap,ot=new WeakMap,tr=new WeakMap,$e=new WeakMap,Dr=new WeakMap,at=new WeakMap,He=new WeakMap,Ke=new WeakMap,rr=new WeakMap,Nt=new WeakMap,W=new WeakSet,Bn=function(){if(this.is_fork)return!0;for(const n of u(this,ot).keys()){for(var t=n,r=!1;t.parent!==null;){if(u(this,Ke).has(t)){r=!0;break}t=t.parent}if(!r)return!0}return!1},kr=function(){var l,d,f,v;L(this,Zt,!0),Pi++>1e3&&(V(this,W,$r).call(this),_s());for(const c of u(this,at))u(this,He).delete(c),te(c,de),this.schedule(c);for(const c of u(this,He))te(c,ze),this.schedule(c);const t=u(this,$e);L(this,$e,[]),this.apply();var r=Gt=[],n=[],i=on=[];for(const c of t)try{V(this,W,Gn).call(this,c,r,n)}catch(p){throw ho(c),V(this,W,Bn).call(this)||this.discard(),p}if(P=null,i.length>0){var o=hn.ensure();for(const c of i)o.schedule(c)}if(Gt=null,on=null,V(this,W,Bn).call(this)){V(this,W,Bt).call(this,n),V(this,W,Bt).call(this,r);for(const[c,p]of u(this,Ke))po(c,p);i.length>0&&V(l=P,W,kr).call(l);return}const a=V(this,W,uo).call(this);if(a){V(this,W,Bt).call(this,n),V(this,W,Bt).call(this,r),V(d=a,W,fo).call(d,this);return}u(this,at).clear(),u(this,He).clear();for(const c of u(this,Xt))c(this);u(this,Xt).clear(),Pr=this,Ei(n),Ei(r),Pr=null,(f=u(this,tr))==null||f.resolve();var s=P;if(u(this,er)===0&&(u(this,$e).length===0||s!==null)&&V(this,W,$r).call(this),u(this,$e).length>0)if(s!==null){const c=s;u(c,$e).push(...u(this,$e).filter(p=>!u(c,$e).includes(p)))}else s=this;s!==null&&(et.clear(),V(v=s,W,kr).call(v))},Gn=function(t,r,n){t.f^=le;for(var i=t.first;i!==null;){var o=i.f,a=(o&(Ve|dt))!==0,s=a&&(o&le)!==0,l=s||(o&we)!==0||u(this,Ke).has(i);if(!l&&i.fn!==null){a?i.f^=le:(o&nr)!==0?r.push(i):pr(i)&&((o&Be)!==0&&u(this,He).add(i),Ft(i));var d=i.first;if(d!==null){i=d;continue}}for(;i!==null;){var f=i.next;if(f!==null){i=f;break}i=i.parent}}},uo=function(){for(var t=u(this,mt);t!==null;){if(!t.is_fork){for(const[r,[,n]]of this.current)if(t.current.has(r)&&!n)return t}t=u(t,mt)}return null},fo=function(t){var n;for(const[i,o]of t.current)!this.previous.has(i)&&t.previous.has(i)&&this.previous.set(i,t.previous.get(i)),this.current.set(i,o);for(const[i,o]of t.async_deriveds){const a=this.async_deriveds.get(i);a&&o.promise.then(a.resolve).catch(a.reject)}t.async_deriveds.clear(),this.transfer_effects(u(t,at),u(t,He));const r=i=>{var o=i.reactions;if(o!==null&&!((i.f&ve)!==0&&(i.f&(de|ze))===0))for(const l of o){var a=l.f;if((a&ve)!==0)r(l);else{var s=l;a&(Kt|Be)&&!this.async_deriveds.has(s)&&(u(this,He).delete(s),te(s,de),this.schedule(s))}}};for(const i of this.current.keys())r(i);this.oncommit(()=>t.discard()),V(n=t,W,$r).call(n),P=this,V(this,W,kr).call(this)},Bt=function(t){for(var r=0;r<t.length;r+=1)io(t[r],u(this,at),u(this,He))},ms=function(){var v;for(let c=Mn;c!==null;c=u(c,Lt)){var t=c.id<this.id,r=[];for(const[p,[g,x]]of this.current){if(c.current.has(p)){var n=c.current.get(p)[0];if(t&&g!==n)c.current.set(p,[g,x]);else continue}r.push(p)}if(t)for(const[p,g]of this.async_deriveds){const x=c.async_deriveds.get(p);x&&g.promise.then(x.resolve).catch(x.reject)}var i=[...c.current.keys()].filter(p=>!c.current.get(p)[1]);if(!(!u(c,Zt)||i.length===0)){var o=i.filter(p=>!this.current.has(p));if(o.length===0)t&&c.discard();else if(r.length>0){if(t)for(const p of u(this,rr))c.unskip_effect(p,g=>{var x;(g.f&(Be|Kt))!==0?c.schedule(g):V(x=c,W,Bt).call(x,[g])});c.activate();var a=new Set,s=new Map;for(var l of r)vo(l,o,a,s);s=new Map;var d=[...c.current].filter(([p,g])=>{const x=this.current.get(p);return x?x[0]!==g[0]||x[1]!==g[1]:!0}).map(([p])=>p);if(d.length>0)for(const p of u(this,Dr))(p.f&(Ne|we|ln))===0&&si(p,d,s)&&((p.f&(Kt|Be))!==0?(te(p,de),c.schedule(p)):u(c,at).add(p));if(u(c,$e).length>0&&!u(c,Nt)){c.apply();for(var f of u(c,$e))V(v=c,W,Gn).call(v,f,[],[]);L(c,$e,[])}c.deactivate()}}}},$r=function(){if(this.linked){var t=u(this,mt),r=u(this,Lt);t===null?Mn=r:L(t,Lt,r),r===null?Wt=t:L(r,mt,t),this.linked=!1}};let jt=hn;function xs(e){var t=Er;Er=!0;try{for(var r;;){if(es(),P===null)return r;P.flush()}}finally{Er=t}}function _s(){try{Ca()}catch(e){xt(e,Wn)}}let qe=null;function Ei(e){var t=e.length;if(t!==0){for(var r=0;r<t;){var n=e[r++];if((n.f&(Ne|we))===0&&pr(n)&&(qe=new Set,Ft(n),n.deps===null&&n.first===null&&n.nodes===null&&n.teardown===null&&n.ac===null&&Eo(n),(qe==null?void 0:qe.size)>0)){et.clear();for(const i of qe){if((i.f&(Ne|we))!==0)continue;const o=[i];let a=i.parent;for(;a!==null;)qe.has(a)&&(qe.delete(a),o.push(a)),a=a.parent;for(let s=o.length-1;s>=0;s--){const l=o[s];(l.f&(Ne|we))===0&&Ft(l)}}qe.clear()}}qe=null}}function vo(e,t,r,n){if(!r.has(e)&&(r.add(e),e.reactions!==null))for(const i of e.reactions){const o=i.f;(o&ve)!==0?vo(i,t,r,n):(o&(Kt|Be))!==0&&(o&de)===0&&si(i,t,n)&&(te(i,de),li(i))}}function si(e,t,r){const n=r.get(e);if(n!==void 0)return n;if(e.deps!==null)for(const i of e.deps){if(sn.call(t,i))return!0;if((i.f&ve)!==0&&si(i,t,r))return r.set(i,!0),!0}return r.set(e,!1),!1}function li(e){P.schedule(e)}function po(e,t){if(!((e.f&Ve)!==0&&(e.f&le)!==0)){(e.f&de)!==0?t.d.push(e):(e.f&ze)!==0&&t.m.push(e),te(e,le);for(var r=e.first;r!==null;)po(r,t),r=r.next}}function ho(e){te(e,le);for(var t=e.first;t!==null;)ho(t),t=t.next}let un=new Set;const et=new Map;let bo=!1;function kt(e,t){var r={f:0,v:e,reactions:null,equals:Ji,rv:0,wv:0};return r}function ht(e,t){const r=kt(e);return Co(r),r}function be(e,t=!1,r=!0){var i;const n=kt(e);return t||(n.equals=eo),fr&&r&&X!==null&&X.l!==null&&((i=X.l).s??(i.s=[])).push(n),n}function C(e,t,r=!1){F!==null&&(!Ge||(F.f&ln)!==0)&&Ur()&&(F.f&(ve|Be|Kt|ln))!==0&&(tt===null||!tt.has(e))&&Ia();let n=r?Yt(t):t;return ar(e,n,on)}function ar(e,t,r=null){if(!e.equals(t)){ct?et.set(e,t):et.has(e)||et.set(e,e.v);var n=jt.ensure();if(n.capture(e,t),(e.f&ve)!==0){const i=e;(e.f&de)!==0&&ai(i),pe===null&&oi(i)}e.wv=Lo(),go(e,de,r),Ur()&&R!==null&&(R.f&le)!==0&&(R.f&(Ve|dt))===0&&(De===null?Ns([e]):De.push(e)),!n.is_fork&&un.size>0&&!bo&&ws()}return t}function ws(){bo=!1;for(const e of un){(e.f&le)!==0&&te(e,ze);let t;try{t=pr(e)}catch{t=!0}t&&Ft(e)}un.clear()}function Mi(e,t=1){var r=b(e),n=t===1?r++:r--;return C(e,r),n}function Mr(e){C(e,e.v+1)}function go(e,t,r){var n=e.reactions;if(n!==null)for(var i=Ur(),o=n.length,a=0;a<o;a++){var s=n[a],l=s.f;if(!(!i&&s===R)){var d=(l&de)===0;if(d&&te(s,t),(l&ln)!==0)un.add(s);else if((l&ve)!==0){var f=s;pe==null||pe.delete(f),(l&Ot)===0&&(l&Fe&&(R===null||(R.f&dn)===0)&&(s.f|=Ot),go(f,ze,r))}else if(d){var v=s;(l&Be)!==0&&qe!==null&&qe.add(v),r!==null?r.push(v):li(v)}}}}function Yt(e){if(typeof e!="object"||e===null||st in e)return e;const t=ri(e);if(t!==ga&&t!==ma)return e;var r=new Map,n=ti(e),i=ht(0),o=Rt,a=s=>{if(Rt===o)return s();var l=F,d=Rt;Ue(null),Li(o);var f=s();return Ue(l),Li(d),f};return n&&r.set("length",ht(e.length)),new Proxy(e,{defineProperty(s,l,d){(!("value"in d)||d.configurable===!1||d.enumerable===!1||d.writable===!1)&&La();var f=r.get(l);return f===void 0?a(()=>{var v=ht(d.value);return r.set(l,v),v}):C(f,d.value,!0),!0},deleteProperty(s,l){var d=r.get(l);if(d===void 0){if(l in s){const f=a(()=>ht(ae));r.set(l,f),Mr(i)}}else C(d,ae),Mr(i);return!0},get(s,l,d){var p;if(l===st)return e;var f=r.get(l),v=l in s;if(f===void 0&&(!v||(p=_t(s,l))!=null&&p.writable)&&(f=a(()=>{var g=Yt(v?s[l]:ae),x=ht(g);return x}),r.set(l,f)),f!==void 0){var c=b(f);return c===ae?void 0:c}return Reflect.get(s,l,d)},getOwnPropertyDescriptor(s,l){var d=Reflect.getOwnPropertyDescriptor(s,l);if(d&&"value"in d){var f=r.get(l);f&&(d.value=b(f))}else if(d===void 0){var v=r.get(l),c=v==null?void 0:v.v;if(v!==void 0&&c!==ae)return{enumerable:!0,configurable:!0,value:c,writable:!0}}return d},has(s,l){var c;if(l===st)return!0;var d=r.get(l),f=d!==void 0&&d.v!==ae||Reflect.has(s,l);if(d!==void 0||R!==null&&(!f||(c=_t(s,l))!=null&&c.writable)){d===void 0&&(d=a(()=>{var p=f?Yt(s[l]):ae,g=ht(p);return g}),r.set(l,d));var v=b(d);if(v===ae)return!1}return f},set(s,l,d,f){var M;var v=r.get(l),c=l in s;if(n&&l==="length")for(var p=d;p<v.v;p+=1){var g=r.get(p+"");g!==void 0?C(g,ae):p in s&&(g=a(()=>ht(ae)),r.set(p+"",g))}if(v===void 0)(!c||(M=_t(s,l))!=null&&M.writable)&&(v=a(()=>ht(void 0)),C(v,Yt(d)),r.set(l,v));else{c=v.v!==ae;var x=a(()=>Yt(d));C(v,x)}var m=Reflect.getOwnPropertyDescriptor(s,l);if(m!=null&&m.set&&m.set.call(f,d),!c){if(n&&typeof l=="string"){var w=r.get("length"),S=Number(l);Number.isInteger(S)&&S>=w.v&&C(w,S+1)}Mr(i)}return!0},ownKeys(s){b(i);var l=Reflect.ownKeys(s).filter(v=>{var c=r.get(v);return c===void 0||c.v!==ae});for(var[d,f]of r)f.v!==ae&&!(d in s)&&l.push(d);return l},setPrototypeOf(){Na()}})}function Ai(e){try{if(e!==null&&typeof e=="object"&&st in e)return e[st]}catch{}return e}function ys(e,t){return Object.is(Ai(e),Ai(t))}var Ci,mo,xo,_o;function ks(){if(Ci===void 0){Ci=window,mo=/Firefox/.test(navigator.userAgent);var e=Element.prototype,t=Node.prototype,r=Text.prototype;xo=_t(t,"firstChild").get,_o=_t(t,"nextSibling").get,ki(e)&&(e[Fn]=void 0,e[en]=null,e[zn]=void 0,e.__e=void 0),ki(r)&&(r[wr]=void 0)}}function lt(e=""){return document.createTextNode(e)}function sr(e){return xo.call(e)}function qr(e){return _o.call(e)}function h(e,t){return sr(e)}function O(e,t=!1){{var r=sr(e);return r instanceof Comment&&r.data===""?qr(r):r}}function _(e,t=1,r=!1){let n=e;for(;t--;)n=qr(n);return n}function $s(e){e.textContent=""}function wo(){return!1}function yo(e,t,r){return t==null||t===Xi?r?document.createElement(e,{is:r}):document.createElement(e):r?document.createElementNS(t,e,{is:r}):document.createElementNS(t,e)}function ko(e){R===null&&(F===null&&Aa(),Ma()),ct&&Ea()}function Ss(e,t){var r=t.last;r===null?t.last=t.first=e:(r.next=e,e.prev=r,t.last=e)}function Ye(e,t){var r=R;r!==null&&(r.f&we)!==0&&(e|=we);var n={ctx:X,deps:null,nodes:null,f:e|de|Fe,first:null,fn:t,last:null,next:null,parent:r,b:r&&r.b,prev:null,teardown:null,wv:0,ac:null};P==null||P.register_created_effect(n);var i=n;if((e&nr)!==0)Gt!==null?Gt.push(n):jt.ensure().schedule(n);else if(t!==null){try{Ft(n)}catch(a){throw he(n),a}i.deps===null&&i.teardown===null&&i.nodes===null&&i.first===i.last&&(i.f&ur)===0&&(i=i.first,(e&Be)!==0&&(e&yt)!==0&&i!==null&&(i.f|=yt))}if(i!==null&&(i.parent=r,r!==null&&Ss(i,r),F!==null&&(F.f&ve)!==0&&(e&dt)===0)){var o=F;(o.effects??(o.effects=[])).push(i)}return n}function di(){return F!==null&&!Ge}function xn(e){const t=Ye(jr,null);return te(t,le),t.teardown=e,t}function Yn(e){ko();var t=R.f,r=!F&&(t&Ve)!==0&&X!==null&&!X.i;if(r){var n=X;(n.e??(n.e=[])).push(e)}else return $o(e)}function $o(e){return Ye(nr|Yi,e)}function Ps(e){return ko(),Ye(jr|Yi,e)}function Es(e){jt.ensure();const t=Ye(dt|ur,e);return(r={})=>new Promise(n=>{r.outro?Dt(t,()=>{he(t),n(void 0)}):(he(t),n(void 0))})}function ci(e){return Ye(nr,e)}function Ms(e,t){var r=X,n={effect:null,ran:!1,deps:e};r.l.$.push(n),n.effect=_n(()=>{if(e(),!n.ran){n.ran=!0;var i=R;try{Ee(i.parent),ie(t)}finally{Ee(i)}}})}function As(){var e=X;_n(()=>{for(var t of e.l.$){t.deps();var r=t.effect;(r.f&le)!==0&&r.deps!==null&&te(r,ze),pr(r)&&Ft(r),t.ran=!1}})}function Cs(e){return Ye(Kt|ur,e)}function _n(e,t=0){return Ye(jr|t,e)}function ge(e,t=[],r=[],n=[]){ao(n,t,r,i=>{Ye(jr,()=>{e(...i.map(b))})})}function Hr(e,t=0){var r=Ye(Be|t,e);return r}function So(e,t=0){var r=Ye(ni|t,e);return r}function Pe(e){return Ye(Ve|ur,e)}function Po(e){var t=e.teardown;if(t!==null){const r=ct,n=F;Ti(!0),Ue(null);try{t.call(null)}finally{Ti(r),Ue(n)}}}function ui(e,t=!1){var r=e.first;for(e.first=e.last=null;r!==null;){const i=r.ac;i!==null&&vr(()=>{i.abort(Fr)});var n=r.next;(r.f&dt)!==0?r.parent=null:he(r,t),r=n}}function Ts(e){for(var t=e.first;t!==null;){var r=t.next;(t.f&Ve)===0&&he(t),t=r}}function he(e,t=!0){var r=!1;(t||(e.f&ya)!==0)&&e.nodes!==null&&e.nodes.end!==null&&(Ls(e.nodes.start,e.nodes.end),r=!0),e.f|=$i,ui(e,t&&!r),Cr(e,0);var n=e.nodes&&e.nodes.t;if(n!==null)for(const o of n)o.stop();Po(e),e.f^=$i,e.f|=Ne;var i=e.parent;i!==null&&i.first!==null&&Eo(e),e.next=e.prev=e.teardown=e.ctx=e.deps=e.fn=e.nodes=e.ac=e.b=null}function Ls(e,t){for(;e!==null;){var r=e===t?null:qr(e);e.remove(),e=r}}function Eo(e){var t=e.parent,r=e.prev,n=e.next;r!==null&&(r.next=n),n!==null&&(n.prev=r),t!==null&&(t.first===e&&(t.first=n),t.last===e&&(t.last=r))}function Dt(e,t,r=!0){var n=[];Mo(e,n,!0);var i=()=>{r&&he(e),t&&t()},o=n.length;if(o>0){var a=()=>--o||i();for(var s of n)s.out(a)}else i()}function Mo(e,t,r){if((e.f&we)===0){e.f^=we;var n=e.nodes&&e.nodes.t;if(n!==null)for(const s of n)(s.is_global||r)&&t.push(s);for(var i=e.first;i!==null;){var o=i.next;if((i.f&dt)===0){var a=(i.f&yt)!==0||(i.f&Ve)!==0&&(e.f&Be)!==0;Mo(i,t,a?r:!1)}i=o}}}function fn(e){Ao(e,!0)}function Ao(e,t){if((e.f&we)!==0){e.f^=we,(e.f&le)===0&&(te(e,de),jt.ensure().schedule(e));for(var r=e.first;r!==null;){var n=r.next,i=(r.f&yt)!==0||(r.f&Ve)!==0;Ao(r,i?t:!1),r=n}var o=e.nodes&&e.nodes.t;if(o!==null)for(const a of o)(a.is_global||t)&&a.in()}}function fi(e,t){if(e.nodes)for(var r=e.nodes.start,n=e.nodes.end;r!==null;){var i=r===n?null:qr(r);t.append(r),r=i}}let an=!1,ct=!1;function Ti(e){ct=e}let F=null,Ge=!1;function Ue(e){F=e}let R=null;function Ee(e){R=e}let tt=null;function Co(e){F!==null&&(tt??(tt=new Set)).add(e)}let Se=null,Ce=0,De=null;function Ns(e){De=e}let To=1,Mt=0,Rt=Mt;function Li(e){Rt=e}function Lo(){return++To}function pr(e){var t=e.f;if((t&de)!==0)return!0;if(t&ve&&(e.f&=~Ot),(t&ze)!==0){for(var r=e.deps,n=r.length,i=0;i<n;i++){var o=r[i];if(pr(o)&&lo(o),o.wv>e.wv)return!0}(t&Fe)!==0&&pe===null&&te(e,le)}return!1}function No(e,t,r=!0){var n=e.reactions;if(n!==null&&!(tt!==null&&tt.has(e)))for(var i=0;i<n.length;i++){var o=n[i];(o.f&ve)!==0?No(o,t,!1):t===o&&(r?te(o,de):(o.f&le)!==0&&te(o,ze),li(o))}}function Io(e){var x;var t=Se,r=Ce,n=De,i=F,o=tt,a=X,s=Ge,l=Rt,d=e.f;Se=null,Ce=0,De=null,F=(d&(Ve|dt))===0?e:null,tt=null,ir(e.ctx),Ge=!1,Rt=++Mt,e.ac!==null&&(vr(()=>{e.ac.abort(Fr)}),e.ac=null);try{e.f|=dn;var f=e.fn,v=f();e.f|=cr;var c=e.deps,p=P==null?void 0:P.is_fork;if(Se!==null){var g;if(p||Cr(e,Ce),c!==null&&Ce>0)for(c.length=Ce+Se.length,g=0;g<Se.length;g++)c[Ce+g]=Se[g];else e.deps=c=Se;if(di()&&(e.f&Fe)!==0)for(g=Ce;g<c.length;g++)((x=c[g]).reactions??(x.reactions=[])).push(e)}else!p&&c!==null&&Ce<c.length&&(Cr(e,Ce),c.length=Ce);if(Ur()&&De!==null&&!Ge&&c!==null&&(e.f&(ve|ze|de))===0)for(g=0;g<De.length;g++)No(De[g],e);if(i!==null&&i!==e){if(Mt++,i.deps!==null)for(let m=0;m<r;m+=1)i.deps[m].rv=Mt;if(t!==null)for(const m of t)m.rv=Mt;De!==null&&(n===null?n=De:n.push(...De))}return(e.f&wt)!==0&&(e.f^=wt),v}catch(m){return ro(m)}finally{e.f^=dn,Se=t,Ce=r,De=n,F=i,tt=o,ir(a),Ge=s,Rt=l}}function Is(e,t){let r=t.reactions;if(r!==null){var n=ha.call(r,e);if(n!==-1){var i=r.length-1;i===0?r=t.reactions=null:(r[n]=r[i],r.pop())}}if(r===null&&(t.f&ve)!==0&&(Se===null||!sn.call(Se,t))){var o=t;(o.f&Fe)!==0&&(o.f^=Fe,o.f&=~Ot),o.v!==ae&&oi(o),o.ac!==null&&vr(()=>{o.ac.abort(Fr),o.ac=null,te(o,de)}),bs(o),Cr(o,0)}}function Cr(e,t){var r=e.deps;if(r!==null)for(var n=t;n<r.length;n++)Is(e,r[n])}function Ft(e){var t=e.f;if((t&Ne)===0){te(e,le);var r=R,n=an;R=e,an=(t&(Ve|dt))===0;try{(t&(Be|ni))!==0?Ts(e):ui(e),Po(e);var i=Io(e);e.teardown=typeof i=="function"?i:null,e.wv=To;var o;Wi&&Xa&&(e.f&de)!==0&&e.deps}finally{an=n,R=r}}}async function Ds(){await Promise.resolve(),xs()}function b(e){var t=e.f,r=(t&ve)!==0;if(F!==null&&!Ge){var n=R!==null&&(R.f&Ne)!==0;if(!n&&(tt===null||!tt.has(e))){var i=F.deps;if((F.f&dn)!==0)e.rv<Mt&&(e.rv=Mt,Se===null&&i!==null&&i[Ce]===e?Ce++:Se===null?Se=[e]:Se.push(e));else{F.deps??(F.deps=[]),sn.call(F.deps,e)||F.deps.push(e);var o=e.reactions;o===null?e.reactions=[F]:sn.call(o,F)||o.push(F)}}}if(ct&&et.has(e))return et.get(e);if(r){var a=e;if(ct){var s=a.v;return((a.f&le)===0&&a.reactions!==null||Ro(a))&&(s=ai(a)),et.set(a,s),s}var l=(a.f&Fe)===0&&!Ge&&F!==null&&(an||(F.f&Fe)!==0),d=(a.f&cr)===0;pr(a)&&(l&&(a.f|=Fe),lo(a)),l&&!d&&(co(a),Do(a))}if(pe!=null&&pe.has(e))return pe.get(e);if((e.f&wt)!==0)throw e.v;return e.v}function Do(e){if(e.f|=Fe,e.deps!==null)for(const t of e.deps)(t.reactions??(t.reactions=[])).push(e),(t.f&ve)!==0&&(t.f&Fe)===0&&(co(t),Do(t))}function Ro(e){if(e.v===ae)return!0;if(e.deps===null)return!1;for(const t of e.deps)if(et.has(t)||(t.f&ve)!==0&&Ro(t))return!0;return!1}function ie(e){var t=Ge;try{return Ge=!0,e()}finally{Ge=t}}function Pt(e){if(!(typeof e!="object"||!e||e instanceof EventTarget)){if(st in e)Kn(e);else if(!Array.isArray(e))for(let t in e){const r=e[t];typeof r=="object"&&r&&st in r&&Kn(r)}}}function Kn(e,t=new Set){if(typeof e=="object"&&e!==null&&!(e instanceof EventTarget)&&!t.has(e)){t.add(e),e instanceof Date&&e.getTime();for(let n in e)try{Kn(e[n],t)}catch{}const r=ri(e);if(r!==Object.prototype&&r!==Array.prototype&&r!==Map.prototype&&r!==Set.prototype&&r!==Date.prototype){const n=Bi(r);for(let i in n){const o=n[i].get;if(o)try{o.call(e)}catch{}}}}}function Rs(e){return e.endsWith("capture")&&e!=="gotpointercapture"&&e!=="lostpointercapture"}const Os=["beforeinput","click","change","dblclick","contextmenu","focusin","focusout","input","keydown","keyup","mousedown","mousemove","mouseout","mouseover","mouseup","pointerdown","pointermove","pointerout","pointerover","pointerup","touchend","touchmove","touchstart"];function js(e){return Os.includes(e)}const Fs={formnovalidate:"formNoValidate",ismap:"isMap",nomodule:"noModule",playsinline:"playsInline",readonly:"readOnly",defaultvalue:"defaultValue",defaultchecked:"defaultChecked",srcobject:"srcObject",novalidate:"noValidate",allowfullscreen:"allowFullscreen",disablepictureinpicture:"disablePictureInPicture",disableremoteplayback:"disableRemotePlayback"};function zs(e){return e=e.toLowerCase(),Fs[e]??e}const Vs=["touchstart","touchmove"];function Us(e){return Vs.includes(e)}const At=Symbol("events"),Oo=new Set,Qn=new Set;function jo(e,t,r,n={}){function i(o){if(n.capture||Zn.call(t,o),!o.cancelBubble)return vr(()=>r==null?void 0:r.call(this,o))}return e.startsWith("pointer")||e.startsWith("touch")||e==="wheel"?Je(()=>{t.addEventListener(e,i,n)}):t.addEventListener(e,i,n),i}function ce(e,t,r,n,i){var o={capture:n,passive:i},a=jo(e,t,r,o);(t===document.body||t===window||t===document||t instanceof HTMLMediaElement)&&xn(()=>{t.removeEventListener(e,a,o)})}function qs(e,t,r){(t[At]??(t[At]={}))[e]=r}function Hs(e){for(var t=0;t<e.length;t++)Oo.add(e[t]);for(var r of Qn)r(e)}let Cn=null,Tn=!1;function Zn(e){var x,m;var t=this,r=t.ownerDocument,n=e.type,i=((x=e.composedPath)==null?void 0:x.call(e))||[],o=i[0]||e.target;Cn=e,Tn||(Tn=!0,setTimeout(()=>{Tn=!1,Cn=null}));var a=0,s=Cn===e&&e[At];if(s){var l=i.indexOf(s);if(l!==-1&&(t===document||t===window)){e[At]=t;return}var d=i.indexOf(t);if(d===-1)return;l<=d&&(a=l)}if(o=i[a]||e.target,o!==t){ba(e,"currentTarget",{configurable:!0,get(){return o||r}});var f=F,v=R;Ue(null),Ee(null);try{for(var c,p=[];o!==null&&o!==t;){try{var g=(m=o[At])==null?void 0:m[n];g!=null&&(!o.disabled||e.target===o)&&g.call(o,e)}catch(w){c?p.push(w):c=w}if(e.cancelBubble)break;a++,o=a<i.length?i[a]:null}if(c){for(let w of p)queueMicrotask(()=>{throw w});throw c}}finally{e[At]=t,delete e.currentTarget,Ue(f),Ee(v)}}}var qi;const Ln=((qi=globalThis==null?void 0:globalThis.window)==null?void 0:qi.trustedTypes)&&globalThis.window.trustedTypes.createPolicy("svelte-trusted-html",{createHTML:e=>e});function Ws(e){return(Ln==null?void 0:Ln.createHTML(e))??e}function Fo(e){var t=yo("template");return t.innerHTML=Ws(e.replaceAll("<!>","<!---->")),t.content}function Tr(e,t){var r=R;r.nodes===null&&(r.nodes={start:e,end:t,a:null,t:null})}function N(e,t){var r=(t&Ha)!==0,n=(t&Wa)!==0,i,o=!e.startsWith("<!>");return()=>{i===void 0&&(i=Fo(o?e:"<!>"+e),r||(i=sr(i)));var a=n||mo?document.importNode(i,!0):i.cloneNode(!0);if(r){var s=sr(a),l=a.lastChild;Tr(s,l)}else Tr(a,a);return a}}function Bs(e,t,r="svg"){var n=!e.startsWith("<!>"),i=`<${r}>${n?e:"<!>"+e}</${r}>`,o;return()=>{if(!o){var a=Fo(i),s=sr(a);o=sr(s)}var l=o.cloneNode(!0);return Tr(l,l),l}}function Gs(e,t){return Bs(e,t,"svg")}function H(){var e=document.createDocumentFragment(),t=document.createComment(""),r=lt();return e.append(t,r),Tr(t,r),e}function y(e,t){e!==null&&e.before(t)}function ne(e,t){var r=t==null?"":typeof t=="object"?`${t}`:t;r!==(e[wr]??(e[wr]=e.nodeValue))&&(e[wr]=r,e.nodeValue=`${r}`)}function Ni(e,t){return Ys(e,t)}const Jr=new Map;function Ys(e,{target:t,anchor:r,props:n={},events:i,context:o,intro:a=!0,transformError:s}){ks();var l=void 0,d=Es(()=>{var f=r??t.appendChild(lt());ss(f,{pending:()=>{}},p=>{zr({});var g=X;o&&(g.c=o),i&&(n.$$events=i),l=e(p,n)||{},Vr()},s);var v=new Set,c=p=>{for(var g=0;g<p.length;g++){var x=p[g];if(!v.has(x)){v.add(x);var m=Us(x);for(const M of[t,document]){var w=Jr.get(M);w===void 0&&(w=new Map,Jr.set(M,w));var S=w.get(x);S===void 0?(M.addEventListener(x,Zn,{passive:m}),w.set(x,1)):w.set(x,S+1)}}}};return c(gn(Oo)),Qn.add(c),()=>{var m;for(var p of v)for(const w of[t,document]){var g=Jr.get(w),x=g.get(p);--x==0?(w.removeEventListener(p,Zn),g.delete(p),g.size===0&&Jr.delete(w)):g.set(p,x)}Qn.delete(c),f!==r&&((m=f.parentNode)==null||m.removeChild(f))}});return Ks.set(l,d),l}let Ks=new WeakMap;var We,Qe,Le,It,Rr,Or,bn;class vi{constructor(t,r=!0){Ae(this,"anchor");D(this,We,new Map);D(this,Qe,new Map);D(this,Le,new Map);D(this,It,new Set);D(this,Rr,!0);D(this,Or,t=>{if(u(this,We).has(t)){var r=u(this,We).get(t),n=u(this,Qe).get(r);if(n)fn(n),u(this,It).delete(r);else{var i=u(this,Le).get(r);i&&(fn(i.effect),u(this,Qe).set(r,i.effect),u(this,Le).delete(r),i.fragment.lastChild.remove(),this.anchor.before(i.fragment),n=i.effect)}for(const[o,a]of u(this,We)){if(u(this,We).delete(o),o===t)break;const s=u(this,Le).get(a);s&&(he(s.effect),u(this,Le).delete(a))}for(const[o,a]of u(this,Qe)){if(o===r||u(this,It).has(o))continue;const s=()=>{if(Array.from(u(this,We).values()).includes(o)){var d=document.createDocumentFragment();fi(a,d),d.append(lt()),u(this,Le).set(o,{effect:a,fragment:d})}else he(a);u(this,It).delete(o),u(this,Qe).delete(o)};u(this,Rr)||!n?(u(this,It).add(o),Dt(a,s,!1)):s()}}});D(this,bn,t=>{u(this,We).delete(t);const r=Array.from(u(this,We).values());for(const[n,i]of u(this,Le))r.includes(n)||(he(i.effect),u(this,Le).delete(n))});this.anchor=t,L(this,Rr,r)}ensure(t,r){var n=P,i=wo();if(r&&!u(this,Qe).has(t)&&!u(this,Le).has(t))if(i){var o=document.createDocumentFragment(),a=lt();o.append(a),u(this,Le).set(t,{effect:Pe(()=>r(a)),fragment:o})}else u(this,Qe).set(t,Pe(()=>r(this.anchor)));if(u(this,We).set(n,t),i){for(const[s,l]of u(this,Qe))s===t?n.unskip_effect(l):n.skip_effect(l);for(const[s,l]of u(this,Le))s===t?n.unskip_effect(l.effect):n.skip_effect(l.effect);n.oncommit(u(this,Or)),n.ondiscard(u(this,bn))}else u(this,Or).call(this,n)}}We=new WeakMap,Qe=new WeakMap,Le=new WeakMap,It=new WeakMap,Rr=new WeakMap,Or=new WeakMap,bn=new WeakMap;function se(e,t,r=!1){var n=new vi(e),i=r?yt:0;function o(a,s){n.ensure(a,s)}Hr(()=>{var a=!1;t((s,l=0)=>{a=!0,o(l,s)}),a||o(-1,null)},i)}function zt(e,t){return t}function Qs(e,t,r){for(var n=[],i=t.length,o,a=t.length,s=0;s<i;s++){let v=t[s];Dt(v,()=>{if(o){if(o.pending.delete(v),o.done.add(v),o.pending.size===0){var c=e.outrogroups;Xn(e,gn(o.done)),c.delete(o),c.size===0&&(e.outrogroups=null)}}else a-=1},!1)}if(a===0){var l=n.length===0&&r!==null&&e.pending.size===0;if(l){var d=r,f=d.parentNode;$s(f),f.append(d),e.items.clear()}Xn(e,t,!l)}else o={pending:new Set(t),done:new Set},(e.outrogroups??(e.outrogroups=new Set)).add(o)}function Xn(e,t,r=!0){var n;if(e.pending.size>0){n=new Set;for(const a of e.pending.values())for(const s of a)n.add(e.items.get(s).e)}for(var i=0;i<t.length;i++){var o=t[i];if(n!=null&&n.has(o)){o.f|=Xe;const a=document.createDocumentFragment();fi(o,a)}else he(t[i],r)}}var Ii;function Vt(e,t,r,n,i,o=null){var a=e,s=new Map,l=(t&Qi)!==0;if(l){var d=e;a=d.appendChild(lt())}var f=null,v=mn(()=>{var M=r();return ti(M)?M:M==null?[]:gn(M)}),c,p=new Map,g=!0;function x(M){(S.effect.f&Ne)===0&&(S.pending.delete(M),S.fallback=f,Zs(S,c,a,t,n),f!==null&&(c.length===0?(f.f&Xe)===0?fn(f):(f.f^=Xe,Sr(f,null,a)):Dt(f,()=>{f=null})))}function m(M){S.pending.delete(M)}var w=Hr(()=>{c=b(v);for(var M=c.length,j=new Set,k=P,A=wo(),I=0;I<M;I+=1){var re=c[I],U=n(re,I),K=g?null:s.get(U);K?(K.v&&ar(K.v,re),K.i&&ar(K.i,I),A&&k.unskip_effect(K.e)):(K=Xs(s,g?a:Ii??(Ii=lt()),re,U,I,i,t,r),g||(K.e.f|=Xe),s.set(U,K)),j.add(U)}if(M===0&&o&&!f&&(g?f=Pe(()=>o(a)):(f=Pe(()=>o(Ii??(Ii=lt()))),f.f|=Xe)),M>j.size&&Pa(),!g)if(p.set(k,j),A){for(const[T,z]of s)j.has(T)||k.skip_effect(z.e);k.oncommit(x),k.ondiscard(m)}else x(k);b(v)}),S={effect:w,items:s,pending:p,outrogroups:null,fallback:f};g=!1}function mr(e){for(;e!==null&&(e.f&Ve)===0;)e=e.next;return e}function Zs(e,t,r,n,i){var K,T,z,ye,Ut,ue,Ie,ut,ft;var o=(n&ja)!==0,a=t.length,s=e.items,l=mr(e.effect.first),d,f=null,v,c=[],p=[],g,x,m,w;if(o)for(w=0;w<a;w+=1)g=t[w],x=i(g,w),m=s.get(x).e,(m.f&Xe)===0&&((T=(K=m.nodes)==null?void 0:K.a)==null||T.measure(),(v??(v=new Set)).add(m));for(w=0;w<a;w+=1){if(g=t[w],x=i(g,w),m=s.get(x).e,e.outrogroups!==null)for(const me of e.outrogroups)me.pending.delete(m),me.done.delete(m);if((m.f&we)!==0&&(fn(m),o&&((ye=(z=m.nodes)==null?void 0:z.a)==null||ye.unfix(),(v??(v=new Set)).delete(m))),(m.f&Xe)!==0)if(m.f^=Xe,m===l)Sr(m,null,r);else{var S=f?f.next:l;m===e.effect.last&&(e.effect.last=m.prev),m.prev&&(m.prev.next=m.next),m.next&&(m.next.prev=m.prev),bt(e,f,m),bt(e,m,S),Sr(m,S,r),f=m,c=[],p=[],l=mr(f.next);continue}if(m!==l){if(d!==void 0&&d.has(m)){if(c.length<p.length){var M=p[0],j;f=M.prev;var k=c[0],A=c[c.length-1];for(j=0;j<c.length;j+=1)Sr(c[j],M,r);for(j=0;j<p.length;j+=1)d.delete(p[j]);bt(e,k.prev,A.next),bt(e,f,k),bt(e,A,M),l=M,f=A,w-=1,c=[],p=[]}else d.delete(m),Sr(m,l,r),bt(e,m.prev,m.next),bt(e,m,f===null?e.effect.first:f.next),bt(e,f,m),f=m;continue}for(c=[],p=[];l!==null&&l!==m;)(d??(d=new Set)).add(l),p.push(l),l=mr(l.next);if(l===null)continue}(m.f&Xe)===0&&c.push(m),f=m,l=mr(m.next)}if(e.outrogroups!==null){for(const me of e.outrogroups)me.pending.size===0&&(Xn(e,gn(me.done)),(Ut=e.outrogroups)==null||Ut.delete(me));e.outrogroups.size===0&&(e.outrogroups=null)}if(l!==null||d!==void 0){var I=[];if(d!==void 0)for(m of d)(m.f&we)===0&&I.push(m);for(;l!==null;)(l.f&we)===0&&l!==e.fallback&&I.push(l),l=mr(l.next);var re=I.length;if(re>0){var U=(n&Qi)!==0&&a===0?r:null;if(o){for(w=0;w<re;w+=1)(Ie=(ue=I[w].nodes)==null?void 0:ue.a)==null||Ie.measure();for(w=0;w<re;w+=1)(ft=(ut=I[w].nodes)==null?void 0:ut.a)==null||ft.fix()}Qs(e,I,U)}}o&&Je(()=>{var me,$t;if(v!==void 0)for(m of v)($t=(me=m.nodes)==null?void 0:me.a)==null||$t.apply()})}function Xs(e,t,r,n,i,o,a,s){var l=(a&Ra)!==0?(a&Fa)===0?be(r,!1,!1):kt(r):null,d=(a&Oa)!==0?kt(i):null;return{v:l,i:d,e:Pe(()=>(o(t,l??r,d??i,s),()=>{e.delete(n)}))}}function Sr(e,t,r){if(e.nodes)for(var n=e.nodes.start,i=e.nodes.end,o=t&&(t.f&Xe)===0?t.nodes.start:r;n!==null;){var a=qr(n);if(o.before(n),n===i)return;n=a}}function bt(e,t,r){t===null?e.effect.first=r:t.next=r,r===null?e.effect.last=t:r.prev=t}function Y(e,t,r,n,i){var s;var o=(s=t.$$slots)==null?void 0:s[r],a=!1;o===!0&&(o=t.children,a=!0),o===void 0||o(e,a?()=>n:n)}function pi(e,t,r){var n=new vi(e);Hr(()=>{var i=t()??null;n.ensure(i,i&&(o=>r(o,i)))},yt)}function Js(e,t,r,n,i,o){var a=null,s=e,l=new vi(s,!1);Hr(()=>{const d=t()||null;var f=Ba;if(d===null){l.ensure(null,null);return}return l.ensure(d,v=>{if(d){if(a=yo(d,f),Tr(a,a),n){var c=null,p=a.appendChild(lt());n(a,p),c==null||c.remove()}R.nodes.end=a,v.before(a)}}),()=>{}},yt),xn(()=>{})}function el(e,t){var r=void 0,n;So(()=>{r!==(r=t())&&(n&&(he(n),n=null),r&&(n=Pe(()=>{ci(()=>r(e))})))})}function zo(e){var t,r,n="";if(typeof e=="string"||typeof e=="number")n+=e;else if(typeof e=="object")if(Array.isArray(e)){var i=e.length;for(t=0;t<i;t++)e[t]&&(r=zo(e[t]))&&(n&&(n+=" "),n+=r)}else for(r in e)e[r]&&(n&&(n+=" "),n+=r);return n}function tl(){for(var e,t,r=0,n="",i=arguments.length;r<i;r++)(e=arguments[r])&&(t=zo(e))&&(n&&(n+=" "),n+=t);return n}function rl(e){return typeof e=="object"?tl(e):e??""}const Di=[...` 	
\r\f \v\uFEFF`];function nl(e,t,r){var n=e==null?"":""+e;if(r){for(var i of Object.keys(r))if(r[i])n=n?n+" "+i:i;else if(n.length)for(var o=i.length,a=0;(a=n.indexOf(i,a))>=0;){var s=a+o;(a===0||Di.includes(n[a-1]))&&(s===n.length||Di.includes(n[s]))?n=(a===0?"":n.substring(0,a))+n.substring(s+1):a=s}}return n===""?null:n}function Ri(e,t=!1){var r=t?" !important;":";",n="";for(var i of Object.keys(e)){var o=e[i];o!=null&&o!==""&&(n+=" "+i+": "+o+r)}return n}function Nn(e){return e[0]!=="-"||e[1]!=="-"?e.toLowerCase():e}function il(e,t){if(t){var r="",n,i;if(Array.isArray(t)?(n=t[0],i=t[1]):n=t,e){e=String(e).replaceAll(/\/\*.*?\*\//g,"").trim();var o=!1,a=0,s=!1,l=[];n&&l.push(...Object.keys(n).map(Nn)),i&&l.push(...Object.keys(i).map(Nn));var d=0,f=-1;const x=e.length;for(var v=0;v<x;v++){var c=e[v];if(s?c==="/"&&e[v-1]==="*"&&(s=!1):o?o===c&&(o=!1):c==="/"&&e[v+1]==="*"?s=!0:c==='"'||c==="'"?o=c:c==="("?a++:c===")"&&a--,!s&&o===!1&&a===0){if(c===":"&&f===-1)f=v;else if(c===";"||v===x-1){if(f!==-1){var p=Nn(e.substring(d,f).trim());if(!l.includes(p)){c!==";"&&v++;var g=e.substring(d,v).trim();r+=" "+g+";"}}d=v+1,f=-1}}}}return n&&(r+=Ri(n)),i&&(r+=Ri(i,!0)),r=r.trim(),r===""?null:r}return e==null?null:String(e)}function lr(e,t,r,n,i,o){var a=e[Fn];if(a!==r||a===void 0){var s=nl(r,n,o);s==null?e.removeAttribute("class"):t?e.className=s:e.setAttribute("class",s),e[Fn]=r}else if(o&&i!==o)for(var l in o){var d=!!o[l];(i==null||d!==!!i[l])&&e.classList.toggle(l,d)}return o}function In(e,t={},r,n){for(var i in r){var o=r[i];t[i]!==o&&(r[i]==null?e.style.removeProperty(i):e.style.setProperty(i,o,n))}}function ol(e,t,r,n){var i=e[zn];if(i!==t){var o=il(t,n);o==null?e.removeAttribute("style"):e.style.cssText=o,e[zn]=t}else n&&(Array.isArray(n)?(In(e,r==null?void 0:r[0],n[0]),In(e,r==null?void 0:r[1],n[1],"important")):In(e,r,n));return n}function vn(e,t,r=!1){if(e.multiple){if(t==null)return;if(!ti(t))return Ka();for(var n of e.options)n.selected=t.includes(Ar(n));return}for(n of e.options){var i=Ar(n);if(ys(i,t)){n.selected=!0;return}}(!r||t!==void 0)&&(e.selectedIndex=-1)}function Vo(e){var t=new MutationObserver(()=>{"__value"in e&&vn(e,e.__value)});t.observe(e,{childList:!0,subtree:!0,attributes:!0,attributeFilter:["value"]}),xn(()=>{t.disconnect()})}function al(e,t,r=t){var n=new WeakSet,i=!0;oo(e,"change",o=>{var a=o?"[selected]":":checked",s;if(e.multiple)s=[].map.call(e.querySelectorAll(a),Ar);else{var l=e.querySelector(a)??e.querySelector("option:not([disabled])");s=l&&Ar(l)}r(s),e.__value=s,P!==null&&n.add(P)}),ci(()=>{var o=t();if(e===document.activeElement){var a=P;if(n.has(a))return}if(vn(e,o,i),i&&o===void 0){var s=e.querySelector(":checked");s!==null&&(o=Ar(s),r(o))}e.__value=o,i=!1}),Vo(e)}function Ar(e){return"__value"in e?e.__value:e.value}const xr=Symbol("class"),_r=Symbol("style"),Uo=Symbol("is custom element"),qo=Symbol("is html"),sl=ii?"input":"INPUT",ll=ii?"option":"OPTION",dl=ii?"select":"SELECT";function cl(e,t){t?e.hasAttribute("selected")||e.setAttribute("selected",""):e.removeAttribute("selected")}function G(e,t,r,n){var i=Ho(e);i[t]!==(i[t]=r)&&(t==="loading"&&(e[ka]=r),r==null?e.removeAttribute(t):typeof r!="string"&&Wo(e).includes(t)?e[t]=r:e.setAttribute(t,r))}function ul(e,t,r,n,i=!1,o=!1){var a=Ho(e),s=a[Uo],l=!a[qo],d=t||{},f=e.nodeName===ll;for(var v in t)!(v in r)&&v[0]+v[1]!=="$$"&&(r[v]=null);r.class?r.class=rl(r.class):r[xr]&&(r.class=null),r[_r]&&(r.style??(r.style=null));var c=Wo(e);if(e.nodeName===sl&&"type"in r&&("value"in r||"__value"in r)){var p=r.type;(p!==d.type||p===void 0&&e.hasAttribute("type"))&&(d.type=p,G(e,"type",p))}for(const k in r){let A=r[k];if(f&&k==="value"&&A==null){e.value=e.__value="",d[k]=A;continue}if(k==="class"){var g=e.namespaceURI==="http://www.w3.org/1999/xhtml";lr(e,g,A,n,t==null?void 0:t[xr],r[xr]),d[k]=A,d[xr]=r[xr];continue}if(k==="style"){ol(e,A,t==null?void 0:t[_r],r[_r]),d[k]=A,d[_r]=r[_r];continue}var x=d[k];if(!(A===x&&!(A===void 0&&e.hasAttribute(k)))){d[k]=A;var m=k[0]+k[1];if(m!=="$$")if(m==="on"){const I={},re="$$"+k;let U=k.slice(2);var w=js(U);if(Rs(U)&&(U=U.slice(0,-7),I.capture=!0),!w&&x){if(A!=null)continue;e.removeEventListener(U,d[re],I),d[re]=null}if(w)qs(U,e,A),Hs([U]);else if(A!=null){let K=function(T){d[k].call(this,T)};var j=K;d[re]=jo(U,e,K,I)}}else if(k==="style")G(e,k,A);else if(k==="autofocus")ns(e,!!A);else if(!s&&(k==="__value"||k==="value"&&A!=null))e.value=e.__value=A;else if(k==="selected"&&f)cl(e,A);else{var S=k;l||(S=zs(S));var M=S==="defaultValue"||S==="defaultChecked";if(A==null&&!s&&!M)if(a[k]=null,S==="value"||S==="checked"){let I=e;const re=t===void 0;if(S==="value"){let U=I.defaultValue;I.removeAttribute(S),I.defaultValue=U,I.value=I.__value=re?U:null}else{let U=I.defaultChecked;I.removeAttribute(S),I.defaultChecked=U,I.checked=re?U:!1}}else e.removeAttribute(k);else M||c.includes(S)&&(s||typeof A!="string")?(e[S]=A,S in a&&(a[S]=ae)):typeof A!="function"&&G(e,S,A)}}}return d}function Oi(e,t,r=[],n=[],i=[],o,a=!1,s=!1){ao(i,r,n,l=>{var d=void 0,f={},v=e.nodeName===dl,c=!1;if(So(()=>{var g=t(...l.map(b)),x=ul(e,d,g,o,a,s);c&&v&&"value"in g&&vn(e,g.value);for(let w of Object.getOwnPropertySymbols(f))g[w]||he(f[w]);for(let w of Object.getOwnPropertySymbols(g)){var m=g[w];w.description===Ga&&(!d||m!==d[w])&&(f[w]&&he(f[w]),f[w]=Pe(()=>el(e,()=>m))),x[w]=m}d=x}),v){var p=e;ci(()=>{vn(p,d.value,!0),Vo(p)})}c=!0})}function Ho(e){return e[en]??(e[en]={[Uo]:e.nodeName.includes("-"),[qo]:e.namespaceURI===Xi})}var ji=new Map;function Wo(e){var t=e.getAttribute("is")||e.nodeName,r=ji.get(t);if(r)return r;ji.set(t,r=[]);for(var n,i=e,o=Element.prototype;o!==i;){n=Bi(i);for(var a in n)n[a].set&&a!=="innerHTML"&&a!=="textContent"&&a!=="innerText"&&r.push(a);i=ri(i)}return r}function fl(e,t,r=t){var n=new WeakSet;oo(e,"input",async i=>{var o=i?e.defaultValue:e.value;if(o=Dn(e)?Rn(o):o,r(o),P!==null&&n.add(P),await Ds(),o!==(o=t())){var a=e.selectionStart,s=e.selectionEnd,l=e.value.length;if(e.value=o??"",s!==null){var d=e.value.length;a===s&&s===l&&d>l?(e.selectionStart=d,e.selectionEnd=d):(e.selectionStart=a,e.selectionEnd=Math.min(s,d))}}}),ie(t)==null&&e.value&&(r(Dn(e)?Rn(e.value):e.value),P!==null&&n.add(P)),_n(()=>{var i=t();if(e===document.activeElement){var o=P;if(n.has(o))return}Dn(e)&&i===Rn(e.value)||e.type==="date"&&!i&&!e.value||i!==e.value&&(e.value=i??"")})}function Dn(e){var t=e.type;return t==="number"||t==="range"}function Rn(e){return e===""?null:+e}function vl(e){return function(...t){var r=t[0];return r.preventDefault(),e==null?void 0:e.apply(this,t)}}function wn(e=!1){const t=X,r=t.l.u;if(!r)return;let n=()=>Pt(t.s);if(e){let i=0,o={};const a=or(()=>{let s=!1;const l=t.s;for(const d in l)l[d]!==o[d]&&(o[d]=l[d],s=!0);return s&&i++,i});n=()=>b(a)}r.b.length&&Ps(()=>{Fi(t,n),On(r.b)}),Yn(()=>{const i=ie(()=>r.m.map(_a));return()=>{for(const o of i)typeof o=="function"&&o()}}),r.a.length&&Yn(()=>{Fi(t,n),On(r.a)})}function Fi(e,t){if(e.l.s)for(const r of e.l.s)b(r);t()}const pl={get(e,t){if(!e.exclude.includes(t))return b(e.version),t in e.special?e.special[t]():e.props[t]},set(e,t,r){if(!(t in e.special)){var n=R;try{Ee(e.parent_effect),e.special[t]=Ze({get[t](){return e.props[t]}},t,Zi)}finally{Ee(n)}}return e.special[t](r),Mi(e.version),!0},getOwnPropertyDescriptor(e,t){if(!e.exclude.includes(t)&&t in e.props)return{enumerable:!0,configurable:!0,value:e.props[t]}},deleteProperty(e,t){return e.exclude.includes(t)||(e.exclude.push(t),Mi(e.version)),!0},has(e,t){return e.exclude.includes(t)?!1:t in e.props},ownKeys(e){return Reflect.ownKeys(e.props).filter(t=>!e.exclude.includes(t))}};function B(e,t){return new Proxy({props:e,exclude:t,special:{},version:kt(0),parent_effect:R},pl)}const hl={get(e,t){let r=e.props.length;for(;r--;){let n=e.props[r];if(gr(n)&&(n=n()),typeof n=="object"&&n!==null&&t in n)return n[t]}},set(e,t,r){let n=e.props.length;for(;n--;){let i=e.props[n];gr(i)&&(i=i());const o=_t(i,t);if(o&&o.set)return o.set(r),!0}return!1},getOwnPropertyDescriptor(e,t){let r=e.props.length;for(;r--;){let n=e.props[r];if(gr(n)&&(n=n()),typeof n=="object"&&n!==null&&t in n){const i=_t(n,t);return i&&!i.configurable&&(i.configurable=!0),i}}},has(e,t){if(t===st||t===Ki)return!1;for(let r of e.props)if(gr(r)&&(r=r()),r!=null&&t in r)return!0;return!1},ownKeys(e){const t=[];for(let r of e.props)if(gr(r)&&(r=r()),!!r){for(const n in r)t.includes(n)||t.push(n);for(const n of Object.getOwnPropertySymbols(r))t.includes(n)||t.push(n)}return t}};function Q(...e){return new Proxy({props:e},hl)}function Ze(e,t,r,n){var j;var i=!fr||(r&Va)!==0,o=(r&Ua)!==0,a=(r&qa)!==0,s=n,l=!0,d=void 0,f=()=>a&&i?(d??(d=or(n)),b(d)):(l&&(l=!1,s=a?ie(n):n),s);let v;if(o){var c=st in e||Ki in e;v=((j=_t(e,t))==null?void 0:j.set)??(c&&t in e?k=>e[t]=k:void 0)}var p,g=!1;o?[p,g]=rs(()=>e[t]):p=e[t],p===void 0&&n!==void 0&&(p=f(),v&&(i&&Ta(),v(p)));var x;if(i?x=()=>{var k=e[t];return k===void 0?f():(l=!0,k)}:x=()=>{var k=e[t];return k!==void 0&&(s=void 0),k===void 0?s:k},i&&(r&Zi)===0)return x;if(v){var m=e.$$legacy;return(function(k,A){return arguments.length>0?((!i||!A||m||g)&&v(A?x():k),k):x()})}var w=!1,S=((r&za)!==0?or:mn)(()=>(w=!1,x()));o&&b(S);var M=R;return(function(k,A){if(arguments.length>0){const I=A?b(S):i&&o?Yt(k):k;return C(S,I),w=!0,s!==void 0&&(s=I),k}return ct&&w||(M.f&Ne)!==0?S.v:b(S)})}function Bo(e){X===null&&$a(),fr&&X.l!==null?bl(X).m.push(e):Yn(()=>{const t=ie(e);if(typeof t=="function")return t})}function bl(e){var t=e.l;return t.u??(t.u={a:[],b:[],m:[]})}const gl="5";var Hi;typeof window<"u"&&((Hi=window.__svelte??(window.__svelte={})).v??(Hi.v=new Set)).add(gl);Ja();/**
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
 */const ml={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":2,"stroke-linecap":"round","stroke-linejoin":"round"};/**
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
 */const xl=e=>{for(const t in e)if(t.startsWith("aria-")||t==="role"||t==="title")return!0;return!1};/**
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
 */const zi=(...e)=>e.filter((t,r,n)=>!!t&&t.trim()!==""&&n.indexOf(t)===r).join(" ").trim();var _l=Gs("<svg><!><!></svg>");function Z(e,t){const r=B(t,["children","$$slots","$$events","$$legacy"]),n=B(r,["name","color","size","strokeWidth","absoluteStrokeWidth","iconNode"]);zr(t,!1);let i=Ze(t,"name",8,void 0),o=Ze(t,"color",8,"currentColor"),a=Ze(t,"size",8,24),s=Ze(t,"strokeWidth",8,2),l=Ze(t,"absoluteStrokeWidth",8,!1),d=Ze(t,"iconNode",24,()=>[]);wn();var f=_l();Oi(f,(p,g,x)=>({...ml,...p,...n,width:a(),height:a(),stroke:o(),"stroke-width":g,class:x}),[()=>xl(n)?void 0:{"aria-hidden":"true"},()=>(Pt(l()),Pt(s()),Pt(a()),ie(()=>l()?Number(s())*24/Number(a()):s())),()=>(Pt(zi),Pt(i()),Pt(r),ie(()=>zi("lucide-icon","lucide",i()?`lucide-${i()}`:"",r.class)))]);var v=h(f);Vt(v,1,d,zt,(p,g)=>{var x=ps(()=>wa(b(g),2));let m=()=>b(x)[0],w=()=>b(x)[1];var S=H(),M=O(S);Js(M,m,!0,(j,k)=>{Oi(j,()=>({...w()}))}),y(p,S)});var c=_(v);Y(c,t,"default",{}),y(e,f),Vr()}function wl(e,t){const r=B(t,["children","$$slots","$$events","$$legacy"]);/**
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
 */const n=[["path",{d:"M5 12h14"}],["path",{d:"m12 5 7 7-7 7"}]];Z(e,Q({name:"arrow-right"},()=>r,{get iconNode(){return n},children:(i,o)=>{var a=H(),s=O(a);Y(s,t,"default",{}),y(i,a)},$$slots:{default:!0}}))}function yl(e,t){const r=B(t,["children","$$slots","$$events","$$legacy"]);/**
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
 */const n=[["path",{d:"M12 7v14"}],["path",{d:"M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z"}]];Z(e,Q({name:"book-open"},()=>r,{get iconNode(){return n},children:(i,o)=>{var a=H(),s=O(a);Y(s,t,"default",{}),y(i,a)},$$slots:{default:!0}}))}function kl(e,t){const r=B(t,["children","$$slots","$$events","$$legacy"]);/**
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
 */const n=[["path",{d:"m6 9 6 6 6-6"}]];Z(e,Q({name:"chevron-down"},()=>r,{get iconNode(){return n},children:(i,o)=>{var a=H(),s=O(a);Y(s,t,"default",{}),y(i,a)},$$slots:{default:!0}}))}function $l(e,t){const r=B(t,["children","$$slots","$$events","$$legacy"]);/**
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
 */const n=[["circle",{cx:"12",cy:"12",r:"10"}],["line",{x1:"12",x2:"12",y1:"8",y2:"12"}],["line",{x1:"12",x2:"12.01",y1:"16",y2:"16"}]];Z(e,Q({name:"circle-alert"},()=>r,{get iconNode(){return n},children:(i,o)=>{var a=H(),s=O(a);Y(s,t,"default",{}),y(i,a)},$$slots:{default:!0}}))}function Sl(e,t){const r=B(t,["children","$$slots","$$events","$$legacy"]);/**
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
 */const n=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"m9 12 2 2 4-4"}]];Z(e,Q({name:"circle-check"},()=>r,{get iconNode(){return n},children:(i,o)=>{var a=H(),s=O(a);Y(s,t,"default",{}),y(i,a)},$$slots:{default:!0}}))}function Pl(e,t){const r=B(t,["children","$$slots","$$events","$$legacy"]);/**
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
 */const n=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"}],["path",{d:"M12 17h.01"}]];Z(e,Q({name:"circle-question-mark"},()=>r,{get iconNode(){return n},children:(i,o)=>{var a=H(),s=O(a);Y(s,t,"default",{}),y(i,a)},$$slots:{default:!0}}))}function El(e,t){const r=B(t,["children","$$slots","$$events","$$legacy"]);/**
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
 */const n=[["path",{d:"M11 14h10"}],["path",{d:"M16 4h2a2 2 0 0 1 2 2v1.344"}],["path",{d:"m17 18 4-4-4-4"}],["path",{d:"M8 4H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 1.793-1.113"}],["rect",{x:"8",y:"2",width:"8",height:"4",rx:"1"}]];Z(e,Q({name:"clipboard-paste"},()=>r,{get iconNode(){return n},children:(i,o)=>{var a=H(),s=O(a);Y(s,t,"default",{}),y(i,a)},$$slots:{default:!0}}))}function Ml(e,t){const r=B(t,["children","$$slots","$$events","$$legacy"]);/**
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
 */const n=[["rect",{width:"8",height:"4",x:"8",y:"2",rx:"1",ry:"1"}],["path",{d:"M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"}]];Z(e,Q({name:"clipboard"},()=>r,{get iconNode(){return n},children:(i,o)=>{var a=H(),s=O(a);Y(s,t,"default",{}),y(i,a)},$$slots:{default:!0}}))}function Al(e,t){const r=B(t,["children","$$slots","$$events","$$legacy"]);/**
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
 */const n=[["path",{d:"M12 20v2"}],["path",{d:"M12 2v2"}],["path",{d:"M17 20v2"}],["path",{d:"M17 2v2"}],["path",{d:"M2 12h2"}],["path",{d:"M2 17h2"}],["path",{d:"M2 7h2"}],["path",{d:"M20 12h2"}],["path",{d:"M20 17h2"}],["path",{d:"M20 7h2"}],["path",{d:"M7 20v2"}],["path",{d:"M7 2v2"}],["rect",{x:"4",y:"4",width:"16",height:"16",rx:"2"}],["rect",{x:"8",y:"8",width:"8",height:"8",rx:"1"}]];Z(e,Q({name:"cpu"},()=>r,{get iconNode(){return n},children:(i,o)=>{var a=H(),s=O(a);Y(s,t,"default",{}),y(i,a)},$$slots:{default:!0}}))}function Lr(e,t){const r=B(t,["children","$$slots","$$events","$$legacy"]);/**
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
 */const n=[["path",{d:"M12 15V3"}],["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"}],["path",{d:"m7 10 5 5 5-5"}]];Z(e,Q({name:"download"},()=>r,{get iconNode(){return n},children:(i,o)=>{var a=H(),s=O(a);Y(s,t,"default",{}),y(i,a)},$$slots:{default:!0}}))}function Cl(e,t){const r=B(t,["children","$$slots","$$events","$$legacy"]);/**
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
 */const n=[["path",{d:"M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z"}],["path",{d:"M14 2v5a1 1 0 0 0 1 1h5"}],["path",{d:"M10 9H8"}],["path",{d:"M16 13H8"}],["path",{d:"M16 17H8"}]];Z(e,Q({name:"file-text"},()=>r,{get iconNode(){return n},children:(i,o)=>{var a=H(),s=O(a);Y(s,t,"default",{}),y(i,a)},$$slots:{default:!0}}))}function Tl(e,t){const r=B(t,["children","$$slots","$$events","$$legacy"]);/**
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
 */const n=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2"}],["path",{d:"M7 3v18"}],["path",{d:"M3 7.5h4"}],["path",{d:"M3 12h18"}],["path",{d:"M3 16.5h4"}],["path",{d:"M17 3v18"}],["path",{d:"M17 7.5h4"}],["path",{d:"M17 16.5h4"}]];Z(e,Q({name:"film"},()=>r,{get iconNode(){return n},children:(i,o)=>{var a=H(),s=O(a);Y(s,t,"default",{}),y(i,a)},$$slots:{default:!0}}))}function Ll(e,t){const r=B(t,["children","$$slots","$$events","$$legacy"]);/**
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
 */const n=[["path",{d:"M6 16c5 0 7-8 12-8a4 4 0 0 1 0 8c-5 0-7-8-12-8a4 4 0 1 0 0 8"}]];Z(e,Q({name:"infinity"},()=>r,{get iconNode(){return n},children:(i,o)=>{var a=H(),s=O(a);Y(s,t,"default",{}),y(i,a)},$$slots:{default:!0}}))}function Nl(e,t){const r=B(t,["children","$$slots","$$events","$$legacy"]);/**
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
 */const n=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M12 16v-4"}],["path",{d:"M12 8h.01"}]];Z(e,Q({name:"info"},()=>r,{get iconNode(){return n},children:(i,o)=>{var a=H(),s=O(a);Y(s,t,"default",{}),y(i,a)},$$slots:{default:!0}}))}function Il(e,t){const r=B(t,["children","$$slots","$$events","$$legacy"]);/**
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
 */const n=[["path",{d:"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z"}],["path",{d:"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12"}],["path",{d:"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17"}]];Z(e,Q({name:"layers"},()=>r,{get iconNode(){return n},children:(i,o)=>{var a=H(),s=O(a);Y(s,t,"default",{}),y(i,a)},$$slots:{default:!0}}))}function Vi(e,t){const r=B(t,["children","$$slots","$$events","$$legacy"]);/**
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
 */const n=[["path",{d:"M21 12a9 9 0 1 1-6.219-8.56"}]];Z(e,Q({name:"loader-circle"},()=>r,{get iconNode(){return n},children:(i,o)=>{var a=H(),s=O(a);Y(s,t,"default",{}),y(i,a)},$$slots:{default:!0}}))}function Dl(e,t){const r=B(t,["children","$$slots","$$events","$$legacy"]);/**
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
 */const n=[["rect",{width:"18",height:"11",x:"3",y:"11",rx:"2",ry:"2"}],["path",{d:"M7 11V7a5 5 0 0 1 10 0v4"}]];Z(e,Q({name:"lock"},()=>r,{get iconNode(){return n},children:(i,o)=>{var a=H(),s=O(a);Y(s,t,"default",{}),y(i,a)},$$slots:{default:!0}}))}function Rl(e,t){const r=B(t,["children","$$slots","$$events","$$legacy"]);/**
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
 */const n=[["path",{d:"m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7"}],["rect",{x:"2",y:"4",width:"20",height:"16",rx:"2"}]];Z(e,Q({name:"mail"},()=>r,{get iconNode(){return n},children:(i,o)=>{var a=H(),s=O(a);Y(s,t,"default",{}),y(i,a)},$$slots:{default:!0}}))}function Ol(e,t){const r=B(t,["children","$$slots","$$events","$$legacy"]);/**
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
 */const n=[["path",{d:"M4 5h16"}],["path",{d:"M4 12h16"}],["path",{d:"M4 19h16"}]];Z(e,Q({name:"menu"},()=>r,{get iconNode(){return n},children:(i,o)=>{var a=H(),s=O(a);Y(s,t,"default",{}),y(i,a)},$$slots:{default:!0}}))}function Go(e,t){const r=B(t,["children","$$slots","$$events","$$legacy"]);/**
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
 */const n=[["path",{d:"M9 18V5l12-2v13"}],["circle",{cx:"6",cy:"18",r:"3"}],["circle",{cx:"18",cy:"16",r:"3"}]];Z(e,Q({name:"music"},()=>r,{get iconNode(){return n},children:(i,o)=>{var a=H(),s=O(a);Y(s,t,"default",{}),y(i,a)},$$slots:{default:!0}}))}function Yo(e,t){const r=B(t,["children","$$slots","$$events","$$legacy"]);/**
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
 */const n=[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"}],["path",{d:"M12 8v4"}],["path",{d:"M12 16h.01"}]];Z(e,Q({name:"shield-alert"},()=>r,{get iconNode(){return n},children:(i,o)=>{var a=H(),s=O(a);Y(s,t,"default",{}),y(i,a)},$$slots:{default:!0}}))}function hi(e,t){const r=B(t,["children","$$slots","$$events","$$legacy"]);/**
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
 */const n=[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"}],["path",{d:"m9 12 2 2 4-4"}]];Z(e,Q({name:"shield-check"},()=>r,{get iconNode(){return n},children:(i,o)=>{var a=H(),s=O(a);Y(s,t,"default",{}),y(i,a)},$$slots:{default:!0}}))}function Ko(e,t){const r=B(t,["children","$$slots","$$events","$$legacy"]);/**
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
 */const n=[["rect",{width:"14",height:"20",x:"5",y:"2",rx:"2",ry:"2"}],["path",{d:"M12 18h.01"}]];Z(e,Q({name:"smartphone"},()=>r,{get iconNode(){return n},children:(i,o)=>{var a=H(),s=O(a);Y(s,t,"default",{}),y(i,a)},$$slots:{default:!0}}))}function dr(e,t){const r=B(t,["children","$$slots","$$events","$$legacy"]);/**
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
 */const n=[["path",{d:"M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z"}],["path",{d:"M20 2v4"}],["path",{d:"M22 4h-4"}],["circle",{cx:"4",cy:"20",r:"2"}]];Z(e,Q({name:"sparkles"},()=>r,{get iconNode(){return n},children:(i,o)=>{var a=H(),s=O(a);Y(s,t,"default",{}),y(i,a)},$$slots:{default:!0}}))}function jl(e,t){const r=B(t,["children","$$slots","$$events","$$legacy"]);/**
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
 */const n=[["path",{d:"m16 13 5.223 3.482a.5.5 0 0 0 .777-.416V7.87a.5.5 0 0 0-.752-.432L16 10.5"}],["rect",{x:"2",y:"6",width:"14",height:"12",rx:"2"}]];Z(e,Q({name:"video"},()=>r,{get iconNode(){return n},children:(i,o)=>{var a=H(),s=O(a);Y(s,t,"default",{}),y(i,a)},$$slots:{default:!0}}))}function bi(e,t){const r=B(t,["children","$$slots","$$events","$$legacy"]);/**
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
 */const n=[["path",{d:"M18 6 6 18"}],["path",{d:"m6 6 12 12"}]];Z(e,Q({name:"x"},()=>r,{get iconNode(){return n},children:(i,o)=>{var a=H(),s=O(a);Y(s,t,"default",{}),y(i,a)},$$slots:{default:!0}}))}function Qo(e,t){const r=B(t,["children","$$slots","$$events","$$legacy"]);/**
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
 */const n=[["path",{d:"M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z"}]];Z(e,Q({name:"zap"},()=>r,{get iconNode(){return n},children:(i,o)=>{var a=H(),s=O(a);Y(s,t,"default",{}),y(i,a)},$$slots:{default:!0}}))}var Fl=N('<div class="lg:hidden px-4 pt-2 pb-6 space-y-2 bg-slate-950/95 border-b border-slate-800"><a class="block px-4 py-3 rounded-lg text-base font-medium text-slate-200 hover:bg-slate-900 hover:text-white">YouTube to MP3 Converter</a> <a class="block px-4 py-3 rounded-lg text-base font-medium text-slate-200 hover:bg-slate-900 hover:text-white">YouTube to MP4 Converter</a> <a class="block px-4 py-3 rounded-lg text-base font-medium text-slate-200 hover:bg-slate-900 hover:text-white">YouTube Shorts Downloader</a> <a class="block px-4 py-3 rounded-lg text-base font-medium text-slate-200 hover:bg-slate-900 hover:text-white">YouTube Video Downloader</a> <a class="block px-4 py-3 rounded-lg text-base font-medium text-slate-200 hover:bg-slate-900 hover:text-white">TikTok Downloader (No Watermark)</a> <a class="block px-4 py-3 rounded-lg text-base font-medium text-slate-200 hover:bg-slate-900 hover:text-white">Instagram Reels Downloader</a> <a class="block px-4 py-3 rounded-lg text-base font-medium text-slate-200 hover:bg-slate-900 hover:text-white">Facebook Video Downloader</a> <a class="block px-4 py-3 rounded-lg text-base font-medium text-slate-200 hover:bg-slate-900 hover:text-white">Pinterest Video Downloader</a> <a class="block px-4 py-3 rounded-lg text-base font-medium text-slate-200 hover:bg-slate-900 hover:text-white">LinkedIn Video Downloader</a> <a class="block px-4 py-3 rounded-lg text-base font-medium text-slate-200 hover:bg-slate-900 hover:text-white">Download Guide</a> <a href="https://microsoftedge.microsoft.com/addons/detail/linksave-video-audio-/ipneiigdjchdffpkailbdajdihcpgigd" target="_blank" rel="noopener noreferrer" class="block px-4 py-3 rounded-lg text-base font-semibold text-blue-400 hover:bg-slate-900">Edge Extension (Free)</a> <a class="block px-4 py-3 rounded-lg text-base font-medium text-slate-200 hover:bg-slate-900 hover:text-white">About Us</a> <a class="block px-4 py-3 rounded-lg text-base font-medium text-slate-200 hover:bg-slate-900 hover:text-white">Contact Us</a> <a class="block px-4 py-3 rounded-lg text-base font-medium text-slate-200 hover:bg-slate-900 hover:text-white">Privacy Policy</a> <a class="block px-4 py-3 rounded-lg text-base font-medium text-slate-200 hover:bg-slate-900 hover:text-white">Terms of Service</a> <div class="pt-2"><button class="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-blue-600 text-white font-semibold shadow-lg shadow-blue-500/25"><!> <span>Save Video Now</span></button></div></div>'),zl=N('<header class="sticky top-0 z-50 backdrop-blur-xl bg-slate-950/80 border-b border-slate-800/80"><div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"><div class="flex items-center justify-between h-16"><a class="flex items-center gap-3 group text-left focus:outline-none"><div class="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-600 via-indigo-600 to-purple-500 p-0.5 shadow-lg shadow-blue-500/20 group-hover:shadow-blue-500/40 transition-all duration-300"><div class="w-full h-full bg-slate-950 rounded-[10px] flex items-center justify-center"><!></div></div> <div><span class="text-xl font-extrabold tracking-tight bg-gradient-to-r from-white via-slate-100 to-blue-400 bg-clip-text text-transparent">LinkSave</span> <span class="block text-[10px] font-semibold text-blue-400/90 tracking-wider uppercase -mt-1">Video Converter</span></div></a> <nav class="hidden lg:flex items-center gap-1 xl:gap-2"><a class="px-3 py-2 text-xs font-semibold text-slate-300 hover:text-white hover:bg-slate-900/80 rounded-lg transition-colors">Instagram Reels</a> <a class="px-3 py-2 text-xs font-semibold text-slate-300 hover:text-white hover:bg-slate-900/80 rounded-lg transition-colors">TikTok</a> <a class="px-3 py-2 text-xs font-semibold text-slate-300 hover:text-white hover:bg-slate-900/80 rounded-lg transition-colors">Facebook</a> <a class="px-3 py-2 text-xs font-semibold text-slate-300 hover:text-white hover:bg-slate-900/80 rounded-lg transition-colors">Pinterest</a> <a class="px-3 py-2 text-xs font-semibold text-slate-300 hover:text-white hover:bg-slate-900/80 rounded-lg transition-colors">LinkedIn</a> <button class="px-3 py-2 text-xs font-semibold text-slate-300 hover:text-white hover:bg-slate-900/80 rounded-lg transition-colors cursor-pointer">Media Guides</button> <a class="px-3 py-2 text-xs font-semibold text-slate-300 hover:text-white hover:bg-slate-900/80 rounded-lg transition-colors">About</a> <a class="px-3 py-2 text-xs font-semibold text-slate-300 hover:text-white hover:bg-slate-900/80 rounded-lg transition-colors">Contact</a></nav> <div class="hidden sm:flex items-center gap-3"><button class="relative inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-semibold text-xs sm:text-sm shadow-md shadow-blue-500/20 hover:shadow-lg hover:shadow-blue-500/30 hover:from-blue-500 hover:to-indigo-500 transition-all duration-200 cursor-pointer"><!> <span>Convert Video</span></button></div> <div class="flex md:hidden"><button class="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-900 focus:outline-none" aria-label="Toggle menu"><!></button></div></div></div> <!></header>');function Vl(e,t){zr(t,!1);let r=be(!1);const n="/".endsWith("/")?"/":"//";function i(ue){C(r,!1);const Ie=document.getElementById(ue);Ie&&Ie.scrollIntoView({behavior:"smooth"})}wn();var o=zl(),a=h(o),s=h(a),l=h(s),d=h(l),f=h(d),v=h(f);Lr(v,{class:"w-5 h-5 text-blue-400 group-hover:scale-110 transition-transform duration-300"});var c=_(l,2),p=h(c),g=_(p,2),x=_(g,2),m=_(x,2),w=_(m,2),S=_(w,2),M=_(S,2),j=_(M,2),k=_(c,2),A=h(k),I=h(A);dr(I,{class:"w-4 h-4"});var re=_(k,2),U=h(re),K=h(U);{var T=ue=>{bi(ue,{class:"w-6 h-6"})},z=ue=>{Ol(ue,{class:"w-6 h-6"})};se(K,ue=>{b(r)?ue(T):ue(z,-1)})}var ye=_(a,2);{var Ut=ue=>{var Ie=Fl(),ut=h(Ie),ft=_(ut,2),me=_(ft,2),$t=_(me,2),Wr=_($t,2),Br=_(Wr,2),Gr=_(Br,2),hr=_(Gr,2),Yr=_(hr,2),Kr=_(Yr,2),Qr=_(Kr,4),Zr=_(Qr,2),br=_(Zr,2),St=_(br,2),yn=_(St,2),qt=h(yn),kn=h(qt);dr(kn,{class:"w-4 h-4"}),ge(()=>{G(ut,"href",`${n??""}youtube-to-mp3/`),G(ft,"href",`${n??""}youtube-to-mp4/`),G(me,"href",`${n??""}youtube-shorts-downloader/`),G($t,"href",`${n??""}youtube-video-downloader/`),G(Wr,"href",`${n??""}tiktok-video-downloader-no-watermark/`),G(Br,"href",`${n??""}instagram-reels-downloader/`),G(Gr,"href",`${n??""}facebook-video-downloader/`),G(hr,"href",`${n??""}pinterest-video-downloader/`),G(Yr,"href",`${n??""}linkedin-video-downloader/`),G(Kr,"href",`${n??""}how-to-download-youtube-videos/`),G(Qr,"href",`${n??""}about/`),G(Zr,"href",`${n??""}contact/`),G(br,"href",`${n??""}privacy-policy/`),G(St,"href",`${n??""}terms/`)}),ce("click",qt,()=>{C(r,!1),i("downloader")}),y(ue,Ie)};se(ye,ue=>{b(r)&&ue(Ut)})}ge(()=>{G(l,"href",n),G(p,"href",`${n??""}instagram-reels-downloader/`),G(g,"href",`${n??""}tiktok-video-downloader-no-watermark/`),G(x,"href",`${n??""}facebook-video-downloader/`),G(m,"href",`${n??""}pinterest-video-downloader/`),G(w,"href",`${n??""}linkedin-video-downloader/`),G(M,"href",`${n??""}about/`),G(j,"href",`${n??""}contact/`)}),ce("click",S,()=>i("guides")),ce("click",A,()=>i("downloader")),ce("click",U,()=>C(r,!b(r))),y(e,o),Vr()}const Ul={apiUrl:"https://linksave-qe4q.onrender.com".replace(/\/+$/,"")};var ql=N('<button type="button" aria-label="Clear URL" class="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition cursor-pointer"><!></button>'),Hl=N('<button type="button" class="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold transition cursor-pointer"><!> <span>Paste</span></button>'),Wl=N("<!> <span>Fetching...</span>",1),Bl=N("<!> <span>Convert</span>",1),Gl=N("<option> </option>"),Yl=N('<div role="alert" class="p-3.5 rounded-xl bg-red-500/10 border border-red-500/30 text-red-200 text-xs sm:text-sm flex items-start gap-2.5 text-left"><!> <span> </span></div>'),Kl=N('<img class="w-full sm:w-40 h-28 object-cover rounded-xl border border-slate-800 shrink-0"/>'),Ql=N('<span class="px-2 py-0.5 rounded-md bg-slate-800 text-slate-300 font-semibold"> </span>'),Zl=N("<span> </span>"),Xl=N("<!> <span>Downloading...</span>",1),Jl=N("<!> <span> </span>",1),ed=N('<div class="p-4 rounded-2xl bg-slate-950/80 border border-slate-800 flex flex-col sm:flex-row items-center gap-4 text-left animate-fade-in"><!> <div class="flex-1 min-w-0 w-full space-y-1.5"><h3 class="text-sm sm:text-base font-bold text-white line-clamp-2"> </h3> <div class="flex flex-wrap items-center gap-2 text-[11px] text-slate-400"><!> <!> <span> </span></div></div> <button type="button" class="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 disabled:opacity-60 text-white font-bold text-xs sm:text-sm shadow-lg shadow-emerald-600/25 active:scale-95 transition shrink-0 cursor-pointer"><!></button></div>'),td=N('<div class="mt-3 p-3 rounded-xl bg-slate-900 border border-slate-700/80 text-xs text-slate-300 flex items-start gap-2.5 animate-fade-in"><span class="text-emerald-400 text-base leading-none">📱</span> <div><span class="font-semibold text-white">How to Install:</span> Tap your browser menu (or the <strong class="text-white">Share</strong> button in Safari), then select <strong class="text-emerald-400">"Add to Home Screen"</strong>.</div></div>'),rd=N('<div class="mt-3 p-4 sm:p-5 rounded-2xl bg-black/70 border border-slate-800 shadow-xl text-left transition-all"><div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3"><h3 class="text-white font-bold text-sm sm:text-base tracking-tight">Install LinkSave as App (<span class="text-emerald-400">&lt;1mb</span> size only)</h3> <button type="button" class="inline-flex items-center justify-center px-4 py-2 rounded-xl bg-[#16a34a] hover:bg-[#15803d] active:scale-95 text-white font-bold text-xs sm:text-sm shadow-md shadow-emerald-900/30 transition-all cursor-pointer shrink-0">Add to Home Screen</button></div> <div class="border-t border-slate-800/80 my-3"></div> <p class="text-slate-400 text-xs sm:text-sm leading-relaxed">Install LinkSave on your device for instant access, a full-screen experience, and faster loading times without opening your browser.</p> <!></div>'),nd=N('<div class="mt-3 p-4 sm:p-5 rounded-2xl bg-gradient-to-r from-blue-950/70 via-slate-900/90 to-indigo-950/70 border border-blue-500/40 shadow-xl text-left transition-all"><div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3"><div class="flex items-center gap-3"><div class="w-10 h-10 rounded-xl bg-blue-500/20 border border-blue-400/30 flex items-center justify-center shrink-0"><svg class="w-5 h-5 text-blue-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="7 10 12 15 17 10"></polyline><line x1="12" x2="12" y1="15" y2="3"></line></svg></div> <div><span class="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-blue-500/20 text-blue-300 text-[10px] font-bold uppercase tracking-wider mb-1">Detected Microsoft Edge</span> <h3 class="text-white font-bold text-sm sm:text-base tracking-tight">Download Videos with 1-Click using LinkSave Extension</h3></div></div> <a href="https://microsoftedge.microsoft.com/addons/detail/linksave-video-audio-/ipneiigdjchdffpkailbdajdihcpgigd" target="_blank" rel="noopener noreferrer" class="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 active:scale-95 text-white font-bold text-xs sm:text-sm shadow-md shadow-blue-600/30 transition-all cursor-pointer shrink-0"><span>Get on Edge Add-ons</span> <svg class="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg></a></div> <div class="border-t border-slate-800/80 my-3"></div> <p class="text-slate-400 text-xs sm:text-sm leading-relaxed">Adds a native "Download" button right on YouTube and Instagram videos so you never have to copy-paste URLs.</p></div>'),id=N('<section id="downloader" class="relative max-w-4xl mx-auto px-0 sm:px-4 pt-3 sm:pt-6 pb-6 sm:pb-12 w-full"><div class="absolute -inset-1 bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 rounded-3xl blur-2xl opacity-25"></div> <div class="relative bg-slate-900/90 border border-slate-800/90 rounded-2xl sm:rounded-3xl p-3.5 sm:p-8 md:p-10 shadow-2xl backdrop-blur-xl w-full"><div class="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 mb-4 pb-3 border-b border-slate-800/80"><div class="flex items-center gap-2.5 text-left"><div class="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-gradient-to-tr from-blue-600 to-indigo-600 flex items-center justify-center shadow-md shadow-blue-500/20 shrink-0"><!></div> <div><h2 class="text-sm sm:text-lg font-extrabold text-white leading-tight flex flex-wrap items-center gap-2"><span>LinkSave Converter</span> <span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-[10px] font-bold"><span class="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span> <span>Native Engine</span></span></h2> <p class="text-[11px] sm:text-xs text-slate-400">Paste any public video link to convert to MP3 or HD MP4</p></div></div></div> <div class="space-y-4 animate-fade-in"><form class="space-y-3"><div class="flex flex-col sm:flex-row gap-2.5"><div class="relative flex-1 flex items-center"><input type="url" placeholder="Paste public social video URL (Instagram, TikTok, Facebook, Pinterest, LinkedIn...)" aria-label="Video URL" required="" class="w-full h-12 sm:h-14 pl-4 pr-20 rounded-xl bg-slate-950/90 border border-slate-700/80 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/30 text-sm sm:text-base text-white placeholder-slate-500 outline-none transition"/> <div class="absolute right-2 flex items-center gap-1"><!></div></div> <button type="submit" class="h-12 sm:h-14 px-6 sm:px-8 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 disabled:opacity-60 text-white font-bold text-sm sm:text-base shadow-lg shadow-blue-600/25 active:scale-[0.99] transition flex items-center justify-center gap-2 cursor-pointer shrink-0"><!></button></div> <div class="grid grid-cols-1 sm:grid-cols-2 gap-3"><div class="grid grid-cols-2 gap-2 p-1 rounded-xl bg-slate-950/80 border border-slate-800"><button type="button"><!> <span>MP4 Video</span></button> <button type="button"><!> <span>MP3 Audio</span></button></div> <select aria-label="Select quality" class="h-10 sm:h-auto px-3 py-2 rounded-xl bg-slate-950/80 border border-slate-800 text-xs sm:text-sm font-semibold text-slate-200 focus:border-blue-500 outline-none cursor-pointer"></select></div></form> <!> <!> <!> <!></div> <div class="mt-4 pt-3 border-t border-slate-800/60 text-center flex items-center justify-center gap-2 text-[10px] sm:text-[11px] text-slate-400"><!> <span>Notice: Please only download media you own or have explicit authorization to download.</span></div></div></section>');function Zo(e,t){zr(t,!1);const r=be();let n=Ze(t,"defaultFormat",8,"mp4");const i=Ul.apiUrl;let o=be(""),a=be(n()),s=be(n()==="mp3"?"320":"1080"),l=be(!1),d=be(!1),f=be(""),v=be(null),c=null,p=be(!1),g=be(!1),x=be(!1);const m=[{value:"2160",label:"4K Ultra HD (2160p)"},{value:"1080",label:"1080p Full HD"},{value:"720",label:"720p HD"},{value:"480",label:"480p SD"},{value:"360",label:"360p Light"}],w=[{value:"320",label:"320 kbps (Studio)"},{value:"256",label:"256 kbps (High)"},{value:"192",label:"192 kbps (Standard)"},{value:"128",label:"128 kbps (Compact)"}];function S($){C(a,$),C(s,$==="mp3"?"320":"1080")}function M($){if(!$||$<=0)return"";const E=Math.floor($/3600),q=Math.floor($%3600/60),ee=Math.floor($%60);return E>0?`${E}:${String(q).padStart(2,"0")}:${String(ee).padStart(2,"0")}`:`${q}:${String(ee).padStart(2,"0")}`}async function j(){try{const $=await navigator.clipboard.readText();$&&(C(o,$.trim()),C(f,""))}catch{C(f,"Clipboard permission denied. Please paste the link manually (Ctrl+V).")}}function k(){C(o,""),C(v,null),C(f,"")}async function A(){C(f,""),C(v,null);const $=b(o).trim();if(!/^https?:\/\/[^\s]+/i.test($)){C(f,"Please paste a valid video URL starting with https:// or http://.");return}C(l,!0);const E=new AbortController,q=setTimeout(()=>E.abort(),5e4);try{const ee=await fetch(`${i}/api/info?url=${encodeURIComponent($)}`,{signal:E.signal}),fe=await ee.json().catch(()=>({}));if(!ee.ok)throw new Error(fe.error||`Server returned ${ee.status}`);C(v,fe)}catch(ee){(ee==null?void 0:ee.name)==="AbortError"?C(f,"Request timed out. Please try again."):C(f,(ee==null?void 0:ee.message)||"Unable to reach the converter API. Please try again shortly.")}finally{clearTimeout(q),C(l,!1)}}async function I(){var $;if(!(!b(r)||b(d))){C(d,!0),C(f,"");try{const E=await fetch(b(r));if(!E.ok){const $n=await E.json().catch(()=>({}));throw new Error($n.error||`Download failed (${E.status})`)}const q=await E.blob(),fe=(E.headers.get("content-disposition")||"").match(/filename="([^"]+)"/i),rt=`${((($=b(v))==null?void 0:$.title)||"linksave-media").replace(/[^\w\s.-]/g,"").slice(0,60)||"linksave-media"}.${b(a)}`,Me=fe?fe[1]:rt,Ht=URL.createObjectURL(q),vt=document.createElement("a");vt.href=Ht,vt.download=Me,document.body.appendChild(vt),vt.click(),vt.remove(),setTimeout(()=>URL.revokeObjectURL(Ht),1e3)}catch(E){C(f,(E==null?void 0:E.message)||"Failed to download file. Please try again.")}finally{C(d,!1)}}}Bo(()=>{if(typeof window<"u"){C(x,/Edg\//i.test(navigator.userAgent));const $=new URLSearchParams(window.location.search),E=$.get("url")||"",q=$.get("text")||"",ee=$.get("title")||"";if(E&&/^https?:\/\//i.test(E.trim()))C(o,E.trim());else{const Me=`${q} ${ee}`.match(/https?:\/\/[^\s]+/i);Me&&C(o,Me[0])}b(o)&&A(),(window.matchMedia("(display-mode: standalone)").matches||window.navigator.standalone===!0)&&C(p,!0);const fe=Me=>{Me.preventDefault(),c=Me},rt=()=>{C(p,!0),c=null};return window.addEventListener("beforeinstallprompt",fe),window.addEventListener("appinstalled",rt),()=>{window.removeEventListener("beforeinstallprompt",fe),window.removeEventListener("appinstalled",rt)}}});async function re(){if(c)try{c.prompt();const $=await c.userChoice;$&&$.outcome==="accepted"&&C(p,!0),c=null}catch($){console.error($)}else C(g,!b(g))}Ms(()=>(b(v),b(o),b(a),b(s)),()=>{C(r,b(v)?`${i}/api/download?url=${encodeURIComponent(b(o).trim())}&type=${b(a)}&quality=${b(s)}`:"")}),As(),wn();var U=id(),K=_(h(U),2),T=h(K),z=h(T),ye=h(z),Ut=h(ye);dr(Ut,{class:"w-4 h-4 sm:w-5 sm:h-5 text-white"});var ue=_(T,2),Ie=h(ue),ut=h(Ie),ft=h(ut),me=h(ft),$t=_(me,2),Wr=h($t);{var Br=$=>{var E=ql(),q=h(E);bi(q,{class:"w-4 h-4"}),ce("click",E,k),y($,E)},Gr=$=>{var E=Hl(),q=h(E);El(q,{class:"w-3.5 h-3.5"}),ce("click",E,j),y($,E)};se(Wr,$=>{b(o)?$(Br):$(Gr,-1)})}var hr=_(ft,2),Yr=h(hr);{var Kr=$=>{var E=Wl(),q=O(E);Vi(q,{class:"w-4 h-4 animate-spin"}),y($,E)},Qr=$=>{var E=Bl(),q=O(E);Lr(q,{class:"w-4 h-4"}),y($,E)};se(Yr,$=>{b(l)?$(Kr):$(Qr,-1)})}var Zr=_(ut,2),br=h(Zr),St=h(br),yn=h(St);jl(yn,{class:"w-4 h-4"});var qt=_(St,2),kn=h(qt);Go(kn,{class:"w-4 h-4"});var gi=_(br,2);Vt(gi,5,()=>b(a)==="mp3"?w:m,zt,($,E)=>{var q=Gl(),ee=h(q),fe={};ge(()=>{ne(ee,(b(E),ie(()=>b(E).label))),fe!==(fe=(b(E),ie(()=>b(E).value)))&&(q.value=(q.__value=(b(E),ie(()=>b(E).value)))??"")}),y($,q)});var mi=_(Ie,2);{var Xo=$=>{var E=Yl(),q=h(E);$l(q,{class:"w-4 h-4 text-red-400 shrink-0 mt-0.5"});var ee=_(q,2),fe=h(ee);ge(()=>ne(fe,b(f))),y($,E)};se(mi,$=>{b(f)&&$(Xo)})}var xi=_(mi,2);{var Jo=$=>{var E=ed(),q=h(E);{var ee=oe=>{var xe=Kl();ge(()=>{G(xe,"src",(b(v),ie(()=>b(v).thumbnail))),G(xe,"alt",(b(v),ie(()=>b(v).title)))}),y(oe,xe)};se(q,oe=>{b(v),ie(()=>b(v).thumbnail)&&oe(ee)})}var fe=_(q,2),rt=h(fe),Me=h(rt),Ht=_(rt,2),vt=h(Ht);{var $n=oe=>{var xe=Ql(),pt=h(xe);ge(()=>ne(pt,(b(v),ie(()=>b(v).extractor)))),y(oe,xe)};se(vt,oe=>{b(v),ie(()=>b(v).extractor)&&oe($n)})}var wi=_(vt,2);{var oa=oe=>{var xe=Zl(),pt=h(xe);ge(Pn=>ne(pt,`Duration: ${Pn??""}`),[()=>(b(v),ie(()=>M(b(v).duration)))]),y(oe,xe)};se(wi,oe=>{b(v),ie(()=>b(v).duration)&&oe(oa)})}var aa=_(wi,2),sa=h(aa),Sn=_(fe,2),la=h(Sn);{var da=oe=>{var xe=Xl(),pt=O(xe);Vi(pt,{class:"w-4 h-4 animate-spin"}),y(oe,xe)},ca=oe=>{var xe=Jl(),pt=O(xe);Lr(pt,{class:"w-4 h-4"});var Pn=_(pt,2),ua=h(Pn);ge(fa=>ne(ua,`Download ${fa??""}`),[()=>(b(a),ie(()=>b(a).toUpperCase()))]),y(oe,xe)};se(la,oe=>{b(d)?oe(da):oe(ca,-1)})}ge(oe=>{ne(Me,(b(v),ie(()=>b(v).title))),ne(sa,`• ${oe??""} (${b(s)??""}${b(a)==="mp3"?"kbps":"p"})`),Sn.disabled=b(d)},[()=>(b(a),ie(()=>b(a).toUpperCase()))]),ce("click",Sn,I),y($,E)};se(xi,$=>{b(v)&&$(Jo)})}var _i=_(xi,2);{var ea=$=>{var E=rd(),q=h(E),ee=_(h(q),2),fe=_(q,6);{var rt=Me=>{var Ht=td();y(Me,Ht)};se(fe,Me=>{b(g)&&Me(rt)})}ce("click",ee,re),y($,E)};se(_i,$=>{b(p)||$(ea)})}var ta=_(_i,2);{var ra=$=>{var E=nd();y($,E)};se(ta,$=>{b(x)&&$(ra)})}var na=_(ue,2),ia=h(na);Yo(ia,{class:"w-3.5 h-3.5 text-amber-400 shrink-0"}),ge(()=>{hr.disabled=b(l),lr(St,1,`py-2 px-3 rounded-lg text-xs sm:text-sm font-bold flex items-center justify-center gap-1.5 transition cursor-pointer ${b(a)==="mp4"?"bg-blue-600 text-white shadow":"text-slate-400 hover:text-white"}`),lr(qt,1,`py-2 px-3 rounded-lg text-xs sm:text-sm font-bold flex items-center justify-center gap-1.5 transition cursor-pointer ${b(a)==="mp3"?"bg-emerald-600 text-white shadow":"text-slate-400 hover:text-white"}`)}),fl(me,()=>b(o),$=>C(o,$)),ce("click",St,()=>S("mp4")),ce("click",qt,()=>S("mp3")),al(gi,()=>b(s),$=>C(s,$)),ce("submit",Ie,vl(A)),y(e,U),Vr()}var od=N('<section id="hero" class="relative pt-12 pb-16 md:pt-20 md:pb-24 overflow-hidden"><div class="absolute inset-0 bg-[linear-gradient(to_right,#1e293b15_1px,transparent_1px),linear-gradient(to_bottom,#1e293b15_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none"></div> <div class="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-gradient-to-tr from-blue-600/20 via-indigo-600/20 to-purple-600/10 rounded-full blur-[120px] pointer-events-none"></div> <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center"><div class="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-slate-900/90 border border-slate-800 text-blue-400 text-xs sm:text-sm font-medium mb-6 shadow-md backdrop-blur-sm animate-fade-in"><!> <span class="text-slate-300">Save Videos. Simply.</span> <span class="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse"></span></div> <h1 class="text-4xl sm:text-6xl lg:text-7xl font-extrabold text-white tracking-tight max-w-4xl mx-auto leading-[1.15]">SOCIAL VIDEO SAVER &amp; <br class="hidden sm:block"/> <span class="bg-gradient-to-r from-blue-400 via-indigo-300 to-purple-400 bg-clip-text text-transparent">CREATOR MEDIA UTILITY</span></h1> <p class="mt-6 text-base sm:text-xl text-slate-400 max-w-2xl mx-auto font-normal leading-relaxed">Archive and convert your public social clips from Instagram Reels, TikTok, Facebook, Pinterest, and LinkedIn into universal MP4 video or MP3 audio.</p> <div class="mt-6 flex flex-wrap items-center justify-center gap-3 sm:gap-6 text-xs sm:text-sm font-semibold text-slate-300"><div class="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-900/80 border border-slate-800"><!> <span>Universal H.264 MP4</span></div> <div class="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-900/80 border border-slate-800"><!> <span>High-Bitrate MP3 Audio</span></div> <div class="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-900/80 border border-slate-800"><!> <span>No Account Required</span></div> <div class="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-900/80 border border-slate-800"><!> <span>Mobile &amp; Desktop Ready</span></div></div> <div class="mt-10"><!></div></div></section>');function ad(e){var t=od(),r=_(h(t),4),n=h(r),i=h(n);dr(i,{class:"w-4 h-4 text-blue-400"});var o=_(n,6),a=h(o),s=h(a);Qo(s,{class:"w-4 h-4 text-amber-400"});var l=_(a,2),d=h(l);hi(d,{class:"w-4 h-4 text-emerald-400"});var f=_(l,2),v=h(f);dr(v,{class:"w-4 h-4 text-purple-400"});var c=_(f,2),p=h(c);Ko(p,{class:"w-4 h-4 text-blue-400"});var g=_(o,2),x=h(g);Zo(x,{}),y(e,t)}var sd=N('<div class="relative group bg-slate-900/90 border border-slate-800/90 rounded-3xl p-8 hover:border-blue-500/50 hover:bg-slate-900 transition-all duration-300 shadow-xl flex flex-col justify-between"><div><div class="flex items-center justify-between mb-6"><div><div class="w-full h-full bg-slate-950 rounded-[14px] flex items-center justify-center"><!></div></div> <span class="text-4xl font-black text-slate-800 group-hover:text-blue-500/30 transition-colors"> </span></div> <h3 class="text-xl font-bold text-white tracking-tight"> </h3> <p class="text-xs font-semibold text-blue-400 uppercase tracking-wider mt-0.5"> </p> <p class="mt-4 text-sm text-slate-400 leading-relaxed"> </p></div> <div class="mt-6 pt-4 border-t border-slate-800/80 flex items-center justify-between text-xs font-semibold text-slate-400"><span></span> <!></div></div>'),ld=N('<section id="how-it-works" class="py-16 md:py-24 relative overflow-hidden"><div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10"><div class="text-center max-w-3xl mx-auto mb-16"><span class="text-xs font-extrabold uppercase tracking-widest text-blue-400">Simple Process</span> <h2 class="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mt-2">How LinkSave Works</h2> <p class="mt-3 text-base text-slate-400">Downloading your favorite media takes only a few seconds with 3 simple steps.</p></div> <div class="grid grid-cols-1 md:grid-cols-3 gap-8 relative"></div></div></section>');function dd(e){const t=[{number:"01",title:"1. Paste Public Link",subtitle:"Copy Reel, Pin, or Post URL",description:"Copy the URL of your public Instagram Reel, TikTok clip, Facebook, Pinterest, or LinkedIn video and paste it into LinkSave.",icon:Ml,gradient:"from-blue-500 to-indigo-500"},{number:"02",title:"2. Select Format",subtitle:"MP3 Audio or HD MP4",description:"Choose your desired output format: convert to 320kbps high-quality MP3 audio or Full HD 1080p MP4 video.",icon:Al,gradient:"from-indigo-500 to-purple-500"},{number:"03",title:"3. Save & Download",subtitle:"Instant Free Download",description:"Click Download to save the converted MP3 or MP4 file directly to your mobile phone or computer.",icon:Lr,gradient:"from-purple-500 to-pink-500"}];var r=ld(),n=h(r),i=_(h(n),2);Vt(i,5,()=>t,zt,(o,a,s)=>{var l=sd(),d=h(l),f=h(d),v=h(f),c=h(v),p=h(c);pi(p,()=>b(a).icon,(K,T)=>{T(K,{class:"w-6 h-6 text-white"})});var g=_(v,2),x=h(g),m=_(f,2),w=h(m),S=_(m,2),M=h(S),j=_(S,2),k=h(j),A=_(d,2),I=h(A);I.textContent=`Step ${s+1} of 3`;var re=_(I,2);{var U=K=>{wl(K,{class:"w-4 h-4 text-blue-400 hidden md:block"})};se(re,K=>{s<2&&K(U)})}ge(()=>{lr(v,1,`w-14 h-14 rounded-2xl bg-gradient-to-tr ${b(a).gradient??""} p-0.5 shadow-lg group-hover:scale-110 transition-transform`),ne(x,b(a).number),ne(w,b(a).title),ne(M,b(a).subtitle),ne(k,b(a).description)}),y(o,l)}),y(e,r)}var cd=N('<div class="bg-slate-900/80 border border-slate-800/80 rounded-2xl p-6 hover:border-slate-700 hover:bg-slate-900 transition-all duration-300 shadow-md"><div><!></div> <h3 class="text-lg font-bold text-white tracking-tight"> </h3> <p class="mt-2 text-sm text-slate-400 leading-relaxed"> </p></div>'),ud=N('<section id="features" class="py-16 md:py-24 bg-slate-950/70 border-t border-slate-900"><div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"><div class="text-center max-w-3xl mx-auto mb-16"><span class="text-xs font-extrabold uppercase tracking-widest text-blue-400">Why Choose LinkSave</span> <h2 class="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mt-2">Designed for Speed & Simplicity</h2> <p class="mt-3 text-base text-slate-400">Everything you need to convert & save media videos effortlessly.</p></div> <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"></div></div></section>');function fd(e){const t=[{title:"Universal H.264 MP4 Output",description:"Automatically standardizes streams into universal H.264 MP4 + AAC so clips play natively on Windows, macOS, iOS, and Android.",icon:dr,color:"text-amber-400",bg:"bg-amber-500/10"},{title:"High-Bitrate MP3 Extraction",description:"Convert supported public clips into clean 128kbps–320kbps MP3 audio files for personal listening or podcast backups.",icon:Go,color:"text-purple-400",bg:"bg-purple-500/10"},{title:"Clean Social Clip Archiving",description:"Save your public TikTok, Instagram Reels, Facebook, Pinterest, and LinkedIn posts cleanly in original aspect ratios.",icon:Qo,color:"text-blue-400",bg:"bg-blue-500/10"},{title:"Mobile-First Web Utility",description:"Works directly in Safari on iPhone and Chrome on Android—no desktop software or third-party app installation required.",icon:Ko,color:"text-cyan-400",bg:"bg-cyan-500/10"},{title:"No Account Required",description:"Start archiving immediately with zero sign-ups, zero login credentials, and zero conversion history stored.",icon:Ll,color:"text-emerald-400",bg:"bg-emerald-500/10"},{title:"Creator Backup & Fair Use",description:"Built for content creators and teams archiving their own published reels, presentations, and authorized public media.",icon:Dl,color:"text-rose-400",bg:"bg-rose-500/10"}];var r=ud(),n=h(r),i=_(h(n),2);Vt(i,5,()=>t,zt,(o,a)=>{var s=cd(),l=h(s),d=h(l);pi(d,()=>b(a).icon,(g,x)=>{x(g,{get class(){return`w-6 h-6 ${b(a).color??""}`}})});var f=_(l,2),v=h(f),c=_(f,2),p=h(c);ge(()=>{lr(l,1,`w-12 h-12 rounded-xl ${b(a).bg??""} flex items-center justify-center mb-5`),ne(v,b(a).title),ne(p,b(a).description)}),y(o,s)}),y(e,r)}var vd=N('<a class="group block relative bg-slate-900/80 border border-slate-800/80 rounded-2xl p-5 hover:border-blue-500/50 hover:bg-slate-900 transition-all duration-300 shadow-lg hover:shadow-xl hover:-translate-y-1 focus:outline-none focus:ring-2 focus:ring-blue-500/50"><div class="flex items-start justify-between"><div class="w-12 h-12 rounded-xl flex items-center justify-center text-2xl bg-slate-950 border border-slate-800 shadow-inner group-hover:scale-110 transition-transform"> </div> <span> </span></div> <div class="mt-4"><h3 class="text-lg font-bold text-white group-hover:text-blue-400 transition-colors flex items-center gap-1.5"><span> </span></h3> <p class="text-xs text-slate-400 mt-1 flex items-center gap-1"><!> <span> </span></p></div></a>'),pd=N('<section id="platforms" class="py-16 md:py-24 bg-slate-950/60 border-y border-slate-900"><div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"><div class="text-center max-w-3xl mx-auto mb-12"><div class="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-semibold mb-4"><span>Cross-Platform Media Engine</span></div> <h2 class="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">Supported Platforms &amp; Converters</h2> <p class="mt-3 text-base text-slate-400">Convert and download media from any of the major video and social platforms with dedicated speed engines.</p></div> <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6"></div> <div class="mt-8 text-center text-xs text-slate-500 flex items-center justify-center gap-1.5 max-w-xl mx-auto"><!> <span>* Downloads are strictly intended for personal, copyright-compliant content and public media.</span></div></div></section>');function hd(e){const t=[{name:"Instagram Reels",tag:"Reels & Posts",bgColor:"bg-pink-500/10 border-pink-500/20 text-pink-400",icon:"📸",formats:"1080p H.264 MP4",url:"/instagram-reels-downloader/"},{name:"TikTok",tag:"No Watermark",bgColor:"bg-cyan-500/10 border-cyan-500/20 text-cyan-400",icon:"🎵",formats:"HD Video & MP3",url:"/tiktok-video-downloader-no-watermark/"},{name:"Facebook",tag:"Public Videos",bgColor:"bg-blue-600/10 border-blue-600/20 text-blue-400",icon:"📘",formats:"HD & SD MP4",url:"/facebook-video-downloader/"},{name:"Pinterest",tag:"Idea Pins",bgColor:"bg-rose-600/10 border-rose-600/20 text-rose-400",icon:"📌",formats:"Pin Clips & GIF",url:"/pinterest-video-downloader/"},{name:"LinkedIn",tag:"Feed Videos",bgColor:"bg-sky-600/10 border-sky-600/20 text-sky-400",icon:"💼",formats:"HD MP4 Posts",url:"/linkedin-video-downloader/"},{name:"About LinkSave",tag:"Mission & Trust",bgColor:"bg-indigo-500/10 border-indigo-500/20 text-indigo-400",icon:"📖",formats:"Creator Utility",url:"/about/"}];var r=pd(),n=h(r),i=_(h(n),2);Vt(i,5,()=>t,zt,(s,l)=>{var d=vd(),f=h(d),v=h(f),c=h(v),p=_(v,2),g=h(p),x=_(f,2),m=h(x),w=h(m),S=h(w),M=_(m,2),j=h(M);Sl(j,{class:"w-3.5 h-3.5 text-emerald-400 shrink-0"});var k=_(j,2),A=h(k);ge(()=>{G(d,"href",b(l).url),ne(c,b(l).icon),lr(p,1,`px-2.5 py-1 rounded-full text-[11px] font-bold border ${b(l).bgColor??""}`),ne(g,b(l).tag),ne(S,b(l).name),ne(A,b(l).formats)}),y(s,d)});var o=_(i,2),a=h(o);Yo(a,{class:"w-4 h-4 text-slate-400 shrink-0"}),y(e,r)}var bd=N('<article class="bg-slate-900/90 border border-slate-800/90 rounded-2xl p-6 flex flex-col justify-between"><div><div class="flex items-center justify-between mb-4"><span class="px-2.5 py-1 rounded-md bg-blue-500/10 border border-blue-500/20 text-[11px] font-bold text-blue-400 uppercase tracking-wider"> </span> <!></div> <h3 class="text-lg font-bold text-white leading-snug mb-3"> </h3> <p class="text-sm text-slate-400 leading-relaxed"> </p></div></article>'),gd=N('<section id="guides" class="py-16 md:py-24 bg-slate-900/30 border-t border-slate-900"><div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"><div class="text-center max-w-3xl mx-auto mb-12"><div class="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 text-xs font-semibold mb-4"><!> <span>Creator Knowledge Base</span></div> <h2 class="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">Social Media Format &amp; Archiving Guides</h2> <p class="mt-3 text-base text-slate-400">Practical technical guides on codecs, aspect ratios, and safe personal media backups.</p></div> <div class="grid grid-cols-1 md:grid-cols-3 gap-6"></div></div></section>');function md(e){const t=[{tag:"Video Codecs",title:"Why H.264 MP4 + AAC Plays Everywhere (vs. AV1 & VP9)",body:'Many social platforms deliver clips in AV1 or VP9 to save bandwidth, which often triggers "Missing codec" errors in Windows Media Player, QuickTime, and older mobile editors. Standardizing archives to H.264 (yuv420p) with AAC audio ensures reliable playback across editing timelines, phones, and smart TVs.',icon:Tl},{tag:"Creator Specs",title:"Vertical Video Aspect Ratios: 9:16 Reels, TikTok & Idea Pins",body:"Short-form social platforms optimize for 1080×1920 (9:16) vertical frames at 30fps or 60fps. When backing up your published clips for cross-posting or portfolio reels, preserving original resolution avoids double-compression artifacts and blurry text overlays.",icon:Il},{tag:"Compliance",title:"Responsible Archiving & Fair-Use Guidelines",body:"LinkSave is built for creators backing up their own published social media, educators saving public-domain or Creative Commons clips for classroom reference, and teams archiving authorized brand assets. Always respect creator rights and platform terms.",icon:hi}];var r=gd(),n=h(r),i=h(n),o=h(i),a=h(o);yl(a,{class:"w-3.5 h-3.5"});var s=_(i,2);Vt(s,5,()=>t,zt,(l,d)=>{var f=bd(),v=h(f),c=h(v),p=h(c),g=h(p),x=_(p,2);pi(x,()=>b(d).icon,(j,k)=>{k(j,{class:"w-5 h-5 text-slate-400"})});var m=_(c,2),w=h(m),S=_(m,2),M=h(S);ge(()=>{ne(g,b(d).tag),ne(w,b(d).title),ne(M,b(d).body)}),y(l,f)}),y(e,r)}var xd=N('<div class="px-5 pb-6 sm:px-6 text-sm text-slate-400 leading-relaxed border-t border-slate-800/60 pt-4"> </div>'),_d=N('<div class="bg-slate-900/90 border border-slate-800/90 rounded-2xl overflow-hidden transition-all duration-200"><button class="w-full text-left p-5 sm:p-6 flex items-center justify-between gap-4 text-white font-bold text-base sm:text-lg hover:text-blue-400 focus:outline-none"><span> </span> <div class="w-8 h-8 rounded-lg bg-slate-950 border border-slate-800 flex items-center justify-center shrink-0"><!></div></button> <!></div>'),wd=N('<section id="faq" class="py-16 md:py-24"><div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8"><div class="text-center mb-12"><div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-xs font-semibold text-blue-400 mb-3"><!> <span>Got Questions?</span></div> <h2 class="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">Frequently Asked Questions</h2> <p class="mt-2 text-sm text-slate-400">Everything you need to know about using LinkSave online video downloader.</p></div> <div class="space-y-4"></div></div></section>');function yd(e){let t=be(0);const r=[{q:"Which social platforms does LinkSave support?",a:"LinkSave supports public video and audio archiving for Instagram Reels & Posts, TikTok (without watermark), Facebook public videos, Pinterest video pins, and LinkedIn feed videos."},{q:"Why does LinkSave convert videos to H.264 MP4?",a:'Some social platforms encode clips in AV1 or VP9, which can show "Missing codec" on Windows Media Player or older iPhones. LinkSave automatically standardizes output to universal H.264 + AAC MP4 so files play everywhere.'},{q:"Can I extract MP3 audio from my own social clips?",a:"Yes! Select MP3 Audio and choose your preferred bitrate (up to 320kbps) to archive the audio track for personal listening, podcasts, or creator backups."},{q:"Does LinkSave work on iPhone and Android browsers?",a:"Yes. LinkSave runs in Safari on iOS and Chrome on Android with no software or app installation required."},{q:"Do I need an account or login to use LinkSave?",a:"No registration or social media login is required. LinkSave only processes public URLs and does not store your conversion history."},{q:"What content is permitted under LinkSave Terms of Service?",a:"LinkSave is intended strictly for backing up your own content, public domain clips, Creative Commons media, and content you have explicit permission to archive."}];function n(f){C(t,b(t)===f?null:f)}var i=wd(),o=h(i),a=h(o),s=h(a),l=h(s);Pl(l,{class:"w-3.5 h-3.5"});var d=_(a,2);Vt(d,5,()=>r,zt,(f,v,c)=>{var p=_d(),g=h(p),x=h(g),m=h(x),w=_(x,2),S=h(w);{let k=mn(()=>b(t)===c?"rotate-180 text-blue-400":"");kl(S,{get class(){return`w-4 h-4 text-slate-400 transition-transform duration-300 ${b(k)??""}`}})}var M=_(g,2);{var j=k=>{var A=xd(),I=h(A);ge(()=>ne(I,b(v).a)),y(k,A)};se(M,k=>{b(t)===c&&k(j)})}ge(()=>ne(m,b(v).q)),ce("click",g,()=>n(c)),y(f,p)}),y(e,i)}var kd=N('<footer class="bg-slate-950 border-t border-slate-900 text-slate-400 pt-12 pb-8"><div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"><div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-12"><div class="space-y-4"><div class="flex items-center gap-3"><div class="w-9 h-9 rounded-xl bg-gradient-to-tr from-blue-600 to-indigo-600 flex items-center justify-center text-white shadow-md"><!></div> <span class="text-xl font-extrabold text-white tracking-tight">LinkSave</span></div> <p class="text-xs text-slate-400 leading-relaxed">Fast and free online video downloader and high-bitrate MP3 audio converter. Safe, browser-based media conversion with no registration and no software installation required.</p> <div class="pt-1"><a href="https://microsoftedge.microsoft.com/addons/detail/linksave-video-audio-/ipneiigdjchdffpkailbdajdihcpgigd" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-blue-500/10 border border-blue-500/20 text-xs font-semibold text-blue-400 hover:text-blue-300 transition"><span>Official Edge Browser Add-on</span></a></div></div> <div><h4 class="text-sm font-bold text-white uppercase tracking-wider mb-4">Social Media Tools</h4> <ul class="space-y-2 text-xs"><li><a href="/instagram-reels-downloader/" class="hover:text-white hover:underline transition">Instagram Reels Saver</a></li> <li><a href="/tiktok-video-downloader-no-watermark/" class="hover:text-white hover:underline transition">TikTok Saver (No Watermark)</a></li> <li><a href="/facebook-video-downloader/" class="hover:text-white hover:underline transition">Facebook Video Saver</a></li> <li><a href="/pinterest-video-downloader/" class="hover:text-white hover:underline transition">Pinterest Pin Saver</a></li> <li><a href="/linkedin-video-downloader/" class="hover:text-white hover:underline transition">LinkedIn Video Saver</a></li></ul></div> <div><h4 class="text-sm font-bold text-white uppercase tracking-wider mb-4">Resources</h4> <ul class="space-y-2 text-xs"><li><button class="hover:text-white hover:underline transition text-left cursor-pointer">Media Format Guides</button></li> <li><button class="hover:text-white hover:underline transition text-left cursor-pointer">Online Media Converter</button></li> <li><button class="hover:text-white hover:underline transition text-left cursor-pointer">Supported Platforms</button></li> <li><button class="hover:text-white hover:underline transition text-left cursor-pointer">Frequently Asked Questions</button></li></ul></div> <div><h4 class="text-sm font-bold text-white uppercase tracking-wider mb-4">Company &amp; Legal</h4> <ul class="space-y-2 text-xs"><li><a href="/about/" class="hover:text-white hover:underline transition block">About LinkSave</a></li> <li><a href="/contact/" class="hover:text-white hover:underline transition block">Contact &amp; DMCA Inquiries</a></li> <li><a href="/privacy-policy/" class="hover:text-white hover:underline transition block">Privacy Policy</a></li> <li><a href="/terms/" class="hover:text-white hover:underline transition block">Terms of Service</a></li></ul> <p class="text-[11px] text-slate-500 leading-relaxed mt-4">Notice: LinkSave is an independent web utility. Downloads are intended strictly for content you legally own, fair-use education, and public domain media.</p></div></div> <div class="pt-8 border-t border-slate-900 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500"><p>© 2026 LinkSave. All rights reserved.</p> <div class="flex items-center gap-4"><a href="/privacy-policy/" class="hover:text-slate-300 transition">Privacy</a> <span>•</span> <a href="/terms/" class="hover:text-slate-300 transition">Terms</a> <span>•</span> <a href="/contact/" class="hover:text-slate-300 transition">Contact</a></div></div></div></footer>');function $d(e){function t(M){const j=document.getElementById(M);j&&j.scrollIntoView({behavior:"smooth"})}var r=kd(),n=h(r),i=h(n),o=h(i),a=h(o),s=h(a),l=h(s);Lr(l,{class:"w-5 h-5"});var d=_(o,4),f=_(h(d),2),v=h(f),c=h(v),p=_(v,2),g=h(p),x=_(p,2),m=h(x),w=_(x,2),S=h(w);ce("click",c,()=>t("guides")),ce("click",g,()=>t("downloader")),ce("click",m,()=>t("platforms")),ce("click",S,()=>t("faq")),y(e,r)}var Sd=N('<div role="dialog" aria-label="Cookie Notice" class="fixed bottom-4 left-4 right-4 sm:left-6 sm:right-auto sm:max-w-md z-50 bg-slate-900/95 backdrop-blur-xl border border-slate-700/80 rounded-2xl p-4 shadow-2xl text-left"><p class="text-xs text-slate-300 leading-relaxed">LinkSave uses essential cookies and privacy-friendly analytics (and Google AdSense cookies where enabled) to improve site performance. See our <a href="/privacy-policy/" class="text-blue-400 underline hover:text-blue-300">Privacy Policy</a>.</p> <div class="mt-3 flex items-center justify-end gap-2"><a href="/privacy-policy/" class="px-3 py-1.5 rounded-lg text-xs font-semibold text-slate-300 hover:text-white border border-slate-700 transition">Learn More</a> <button type="button" class="px-4 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold transition cursor-pointer">Accept</button></div></div>');function Pd(e,t){zr(t,!1);let r=be(!1);Bo(()=>{try{localStorage.getItem("linksave_cookie_consent")||C(r,!0)}catch{C(r,!1)}});function n(){try{localStorage.setItem("linksave_cookie_consent","accepted")}catch{}C(r,!1)}wn();var i=H(),o=O(i);{var a=s=>{var l=Sd(),d=_(h(l),2),f=_(h(d),2);ce("click",f,n),y(s,l)};se(o,s=>{b(r)&&s(a)})}y(e,i),Vr()}var Ed=N('<!> <h3 class="text-lg font-bold text-white">Privacy Policy</h3>',1),Md=N('<!> <h3 class="text-lg font-bold text-white">Terms of Service</h3>',1),Ad=N('<!> <h3 class="text-lg font-bold text-white">About LinkSave</h3>',1),Cd=N('<!> <h3 class="text-lg font-bold text-white">Contact & Support</h3>',1),Td=N('<p class="font-semibold text-white">Effective Date: September 2026</p> <p>At <strong>LinkSave</strong>, accessible from <code>https://linksaves.com/</code>, the privacy of our visitors is one of our main priorities. This Privacy Policy document outlines the types of information collected and how it is used.</p> <h4 class="font-bold text-white text-base pt-2">1. Google AdSense & Third-Party Cookies</h4> <p>Google is a third-party vendor on our site. It uses cookies, known as DART cookies, to serve ads to our site visitors based upon their visit to our website and other sites on the internet. Users may choose to decline the use of DART cookies by visiting the Google Ad and Content Network Privacy Policy.</p> <h4 class="font-bold text-white text-base pt-2">2. Log Files</h4> <p>LinkSave follows a standard procedure of using log files. These files log visitors when they visit websites. The information collected includes IP addresses, browser type, ISP, date and time stamp, referring/exit pages, and number of clicks.</p> <h4 class="font-bold text-white text-base pt-2">3. CCPA & GDPR Privacy Rights</h4> <p>Under CCPA and GDPR, users have the right to request disclosure of personal data collected, request deletion of data, and opt-out of the sale of personal data. If you make a request, we have one month to respond to you.</p>',1),Ld=N('<p class="font-semibold text-white">Last Updated: September 2026</p> <p>By accessing or using <strong>LinkSave</strong>, you agree to be bound by these Terms of Service. If you disagree with any part of the terms, you may not access the service.</p> <h4 class="font-bold text-white text-base pt-2">1. Acceptable Use & Fair Usage</h4> <p>LinkSave is provided solely for personal, non-commercial, and fair-use educational purposes. Users must respect copyright laws and only download content they own, have explicit authorization to download, or content under creative commons and public domain licenses.</p> <h4 class="font-bold text-white text-base pt-2">2. Intellectual Property Rights & DMCA</h4> <p>LinkSave does not host, store, or re-transmit copyrighted video or audio files on its servers. All media content remains the exclusive property of their respective creators and copyright holders.</p> <h4 class="font-bold text-white text-base pt-2">3. Limitation of Liability</h4> <p>In no event shall LinkSave be liable for any indirect, incidental, or consequential damages arising out of the use or inability to use the service.</p>',1),Nd=N('<p><strong>LinkSave</strong> is a free, high-performance online media converter utility designed to help users extract video streams and high-quality MP3 audio files seamlessly for offline educational and fair-use playback.</p> <p class="pt-2">Our mission is to provide a clean, fast, and secure user experience across all web browsers and devices without forcing registration or software downloads.</p>',1),Id=N('<p>Have questions, feedback, or business inquiries? Get in touch with our team:</p> <div class="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-2 font-mono text-xs text-blue-400"><p><strong>Support & Inquiries:</strong> linksave357@gmail.com</p> <p><strong>Response Time:</strong> Within 24 hours</p></div>',1),Dd=N('<div class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fade-in"><div class="relative w-full max-w-2xl bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-2xl overflow-hidden max-h-[85vh] flex flex-col"><div class="flex items-center justify-between pb-4 border-b border-slate-800 shrink-0"><div class="flex items-center gap-2.5"><!></div> <button class="p-1.5 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition" aria-label="Close Modal"><!></button></div> <div class="py-5 overflow-y-auto space-y-4 text-xs sm:text-sm text-slate-300 leading-relaxed pr-1"><!></div> <div class="pt-4 border-t border-slate-800 flex justify-end shrink-0"><button class="px-5 py-2 bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs rounded-xl transition">Close</button></div></div></div>');function Rd(e,t){let r=Ze(t,"activeModal",8,null),n=Ze(t,"onClose",8,()=>{});var i=H(),o=O(i);{var a=s=>{var l=Dd(),d=h(l),f=h(d),v=h(f),c=h(v);{var p=T=>{var z=Ed(),ye=O(z);hi(ye,{class:"w-5 h-5 text-emerald-400"}),y(T,z)},g=T=>{var z=Md(),ye=O(z);Cl(ye,{class:"w-5 h-5 text-blue-400"}),y(T,z)},x=T=>{var z=Ad(),ye=O(z);Nl(ye,{class:"w-5 h-5 text-purple-400"}),y(T,z)},m=T=>{var z=Cd(),ye=O(z);Rl(ye,{class:"w-5 h-5 text-amber-400"}),y(T,z)};se(c,T=>{r()==="privacy"?T(p):r()==="terms"?T(g,1):r()==="about"?T(x,2):r()==="contact"&&T(m,3)})}var w=_(v,2),S=h(w);bi(S,{class:"w-5 h-5"});var M=_(f,2),j=h(M);{var k=T=>{var z=Td();y(T,z)},A=T=>{var z=Ld();y(T,z)},I=T=>{var z=Nd();y(T,z)},re=T=>{var z=Id();y(T,z)};se(j,T=>{r()==="privacy"?T(k):r()==="terms"?T(A,1):r()==="about"?T(I,2):r()==="contact"&&T(re,3)})}var U=_(M,2),K=h(U);ce("click",w,function(...T){var z;(z=n())==null||z.apply(this,T)}),ce("click",K,function(...T){var z;(z=n())==null||z.apply(this,T)}),y(s,l)};se(o,s=>{r()&&s(a)})}y(e,i)}var Od=N('<div class="min-h-screen bg-slate-950 text-slate-100 selection:bg-blue-600 selection:text-white relative"><!> <main><!> <!> <!> <!> <!> <!></main> <!> <!> <!></div>');function jd(e){let t=be(null);function r(){C(t,null)}var n=Od(),i=h(n);Vl(i,{});var o=_(i,2),a=h(o);ad(a);var s=_(a,2);dd(s);var l=_(s,2);fd(l);var d=_(l,2);hd(d);var f=_(d,2);md(f);var v=_(f,2);yd(v);var c=_(o,2);$d(c);var p=_(c,2);Pd(p,{});var g=_(p,2);{var x=m=>{Rd(m,{get activeModal(){return b(t)},onClose:r})};se(g,m=>{b(t)&&m(x)})}y(e,n)}const Jn=window.location.pathname.replace(/^\/linksave\/?/,"/").replace(/\/index\.html$/,"/"),Fd=Jn!=="/"&&Jn!=="";if(Fd){const e=()=>{const t=document.getElementById("downloader");if(!t||!t.parentNode)return;const r=document.createElement("div");t.parentNode.replaceChild(r,t),Ni(Zo,{target:r,props:{defaultFormat:Jn.includes("mp3")?"mp3":"mp4"}})};document.readyState==="loading"?document.addEventListener("DOMContentLoaded",e):e()}else{const e=document.getElementById("app")||document.body;e&&(e.innerHTML=""),Ni(jd,{target:e})}"serviceWorker"in navigator&&window.location.protocol.startsWith("http")&&window.addEventListener("load",()=>{navigator.serviceWorker.register("/sw.js").catch(()=>{})});
