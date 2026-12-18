var bi=Object.defineProperty;var So=e=>{throw TypeError(e)};var gi=(e,t,r)=>t in e?bi(e,t,{enumerable:!0,configurable:!0,writable:!0,value:r}):e[t]=r;var Ae=(e,t,r)=>gi(e,typeof t!="symbol"?t+"":t,r),Tn=(e,t,r)=>t.has(e)||So("Cannot "+r);var c=(e,t,r)=>(Tn(e,t,"read from private field"),r?r.call(e):t.get(e)),L=(e,t,r)=>t.has(e)?So("Cannot add the same private member more than once"):t instanceof WeakSet?t.add(e):t.set(e,r),N=(e,t,r,n)=>(Tn(e,t,"write to private field"),n?n.call(e,r):t.set(e,r),r),V=(e,t,r)=>(Tn(e,t,"access private method"),r);(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))n(o);new MutationObserver(o=>{for(const a of o)if(a.type==="childList")for(const i of a.addedNodes)i.tagName==="LINK"&&i.rel==="modulepreload"&&n(i)}).observe(document,{childList:!0,subtree:!0});function r(o){const a={};return o.integrity&&(a.integrity=o.integrity),o.referrerPolicy&&(a.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?a.credentials="include":o.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function n(o){if(o.ep)return;o.ep=!0;const a=r(o);fetch(o.href,a)}})();const Go=!1;var oo=Array.isArray,mi=Array.prototype.indexOf,un=Array.prototype.includes,_n=Array.from,xi=Object.defineProperty,yt=Object.getOwnPropertyDescriptor,Ko=Object.getOwnPropertyDescriptors,_i=Object.prototype,wi=Array.prototype,ao=Object.getPrototypeOf,Eo=Object.isExtensible;function gr(e){return typeof e=="function"}const yi=()=>{};function ki(e){return e()}function Fn(e){for(var t=0;t<e.length;t++)e[t]()}function Qo(){var e,t,r=new Promise((n,o)=>{e=n,t=o});return{promise:r,resolve:e,reject:t}}function $i(e,t){if(Array.isArray(e))return e;if(!(Symbol.iterator in e))return Array.from(e);const r=[];for(const n of e)if(r.push(n),r.length===t)break;return r}const fe=2,tr=4,Rr=8,io=1<<24,Ge=16,He=32,vt=64,zn=128,ze=512,de=1024,ue=2048,Ve=4096,ye=8192,Le=16384,sr=32768,Po=1<<25,$t=65536,cn=1<<17,Si=1<<18,lr=1<<19,Zo=1<<20,tt=1<<25,Rt=65536,fn=1<<21,Wt=1<<22,kt=1<<23,ct=Symbol("$state"),Xo=Symbol("legacy props"),Ei=Symbol(""),tn=Symbol("attributes"),Vn=Symbol("class"),Hn=Symbol("style"),wr=Symbol("text"),rn=Symbol("form reset"),Fr=new class extends Error{constructor(){super(...arguments);Ae(this,"name","StaleReactionError");Ae(this,"message","The reaction that called `getAbortSignal()` was re-run or destroyed")}};var qo;const so=!!((qo=globalThis.document)!=null&&qo.contentType)&&globalThis.document.contentType.includes("xml");function Pi(e){throw new Error("https://svelte.dev/e/lifecycle_outside_component")}function Mi(){throw new Error("https://svelte.dev/e/async_derived_orphan")}function Ti(e,t,r){throw new Error("https://svelte.dev/e/each_key_duplicate")}function Ai(e){throw new Error("https://svelte.dev/e/effect_in_teardown")}function Ci(){throw new Error("https://svelte.dev/e/effect_in_unowned_derived")}function Di(e){throw new Error("https://svelte.dev/e/effect_orphan")}function Ni(){throw new Error("https://svelte.dev/e/effect_update_depth_exceeded")}function Li(e){throw new Error("https://svelte.dev/e/props_invalid_value")}function Ii(){throw new Error("https://svelte.dev/e/state_descriptors_fixed")}function ji(){throw new Error("https://svelte.dev/e/state_prototype_fixed")}function Oi(){throw new Error("https://svelte.dev/e/state_unsafe_mutation")}function Ri(){throw new Error("https://svelte.dev/e/svelte_boundary_reset_onerror")}const Fi=1,zi=2,Jo=4,Vi=8,Hi=16,Yi=1,Ui=2,ea=4,qi=8,Bi=16,Wi=1,Gi=2,se=Symbol("uninitialized"),ta="http://www.w3.org/1999/xhtml",Ki="http://www.w3.org/2000/svg",Qi="@attach";function Zi(){console.warn("https://svelte.dev/e/derived_inert")}function Xi(){console.warn("https://svelte.dev/e/select_multiple_invalid_value")}function Ji(){console.warn("https://svelte.dev/e/svelte_boundary_reset_noop")}function ra(e){return e===this.v}function es(e,t){return e!=e?t==t:e!==t||e!==null&&typeof e=="object"||typeof e=="function"}function na(e){return!es(e,this.v)}let dr=!1,ts=!1;function rs(){dr=!0}let J=null;function rr(e){J=e}function zr(e,t=!1,r){J={p:J,i:!1,c:null,e:null,s:e,x:null,r:j,l:dr&&!t?{s:null,u:null,$:[]}:null}}function Vr(e){var t=J,r=t.e;if(r!==null){t.e=null;for(var n of r)Ea(n)}return t.i=!0,J=t.p,{}}function Hr(){return!dr||J!==null&&J.l===null}let Mt=[];function oa(){var e=Mt;Mt=[],Fn(e)}function rt(e){if(Mt.length===0&&!Pr){var t=Mt;queueMicrotask(()=>{t===Mt&&oa()})}Mt.push(e)}function ns(){for(;Mt.length>0;)oa()}function aa(e){var t=j;if(t===null)return R.f|=kt,e;if((t.f&sr)===0&&(t.f&tr)===0)throw e;wt(e,t)}function wt(e,t){if(!(t!==null&&(t.f&Le)!==0)){for(;t!==null;){if((t.f&zn)!==0){if((t.f&sr)===0)throw e;try{t.b.error(e);return}catch(r){e=r}}t=t.parent}throw e}}const os=-7169;function ne(e,t){e.f=e.f&os|t}function lo(e){(e.f&ze)!==0||e.deps===null?ne(e,de):ne(e,Ve)}function ia(e){if(e!==null)for(const t of e)(t.f&fe)===0||(t.f&Rt)===0||(t.f^=Rt,ia(t.deps))}function sa(e,t,r){(e.f&ue)!==0?t.add(e):(e.f&Ve)!==0&&r.add(e),ia(e.deps),ne(e,de)}let Jr=!1;function as(e){var t=Jr;try{return Jr=!1,[e(),Jr]}finally{Jr=t}}function is(e,t){if(t){const r=document.body;e.autofocus=!0,rt(()=>{document.activeElement===r&&e.focus()})}}let Mo=!1;function ss(){Mo||(Mo=!0,document.addEventListener("reset",e=>{Promise.resolve().then(()=>{var t;if(!e.defaultPrevented)for(const r of e.target.elements)(t=r[rn])==null||t.call(r)})},{capture:!0}))}function ur(e){var t=R,r=j;Ye(null),Pe(null);try{return e()}finally{Ye(t),Pe(r)}}function la(e,t,r,n=r){e.addEventListener(t,()=>ur(r));const o=e[rn];o?e[rn]=()=>{o(),n(!0)}:e[rn]=()=>n(!0),ss()}function ls(e){let t=0,r=St(0),n;return()=>{vo()&&(x(r),kn(()=>(t===0&&(n=oe(()=>e(()=>Mr(r)))),t+=1,()=>{rt(()=>{t-=1,t===0&&(n==null||n(),n=void 0,Mr(r))})})))}}var ds=$t|lr;function us(e,t,r,n){new cs(e,t,r,n)}var Oe,no,Re,Ct,ke,Fe,_e,De,st,Dt,xt,Gt,Nr,Lr,lt,gn,ee,fs,vs,Yn,ps,Un,nn,on,qn,Bn;class cs{constructor(t,r,n,o){L(this,ee);Ae(this,"parent");Ae(this,"is_pending",!1);Ae(this,"transform_error");L(this,Oe);L(this,no,null);L(this,Re);L(this,Ct);L(this,ke);L(this,Fe,null);L(this,_e,null);L(this,De,null);L(this,st,null);L(this,Dt,0);L(this,xt,0);L(this,Gt,!1);L(this,Nr,new Set);L(this,Lr,new Set);L(this,lt,null);L(this,gn,ls(()=>(N(this,lt,St(c(this,Dt))),()=>{N(this,lt,null)})));var a;N(this,Oe,t),N(this,Re,r),N(this,Ct,i=>{var s=j;s.b=this,s.f|=zn,n(i)}),this.parent=j.b,this.transform_error=o??((a=this.parent)==null?void 0:a.transform_error)??(i=>i),N(this,ke,Ur(()=>{V(this,ee,Un).call(this)},ds))}defer_effect(t){sa(t,c(this,Nr),c(this,Lr))}is_rendered(){return!this.is_pending&&(!this.parent||this.parent.is_rendered())}has_pending_snippet(){return!!c(this,Re).pending}update_pending_count(t,r){V(this,ee,qn).call(this,t,r),N(this,Dt,c(this,Dt)+t),!(!c(this,lt)||c(this,Gt))&&(N(this,Gt,!0),rt(()=>{N(this,Gt,!1),c(this,lt)&&or(c(this,lt),c(this,Dt))}))}get_effect_pending(){return c(this,gn).call(this),x(c(this,lt))}error(t){if(!c(this,Re).onerror&&!c(this,Re).failed)throw t;P!=null&&P.is_fork?(c(this,Fe)&&P.skip_effect(c(this,Fe)),c(this,_e)&&P.skip_effect(c(this,_e)),c(this,De)&&P.skip_effect(c(this,De)),P.oncommit(()=>{V(this,ee,Bn).call(this,t)})):V(this,ee,Bn).call(this,t)}}Oe=new WeakMap,no=new WeakMap,Re=new WeakMap,Ct=new WeakMap,ke=new WeakMap,Fe=new WeakMap,_e=new WeakMap,De=new WeakMap,st=new WeakMap,Dt=new WeakMap,xt=new WeakMap,Gt=new WeakMap,Nr=new WeakMap,Lr=new WeakMap,lt=new WeakMap,gn=new WeakMap,ee=new WeakSet,fs=function(){try{N(this,Fe,Ee(()=>c(this,Ct).call(this,c(this,Oe))))}catch(t){this.error(t)}},vs=function(t){const r=c(this,Re).failed,{reset:n,invoke_onerror:o}=V(this,ee,Yn).call(this,t);rt(o),r&&N(this,De,Ee(()=>{r(c(this,Oe),()=>t,()=>n)}))},Yn=function(t){var r=!1,n=!1;const o=()=>{if(r){Ji();return}r=!0,n&&Ri(),c(this,De)!==null&&jt(c(this,De),()=>{N(this,De,null)}),V(this,ee,on).call(this,()=>{V(this,ee,Un).call(this)})};return{reset:o,invoke_onerror:()=>{var i,s;try{n=!0,(s=(i=c(this,Re)).onerror)==null||s.call(i,t,o),n=!1}catch(l){wt(l,c(this,ke)&&c(this,ke).parent)}}}},ps=function(){const t=c(this,Re).pending;t&&(this.is_pending=!0,N(this,_e,Ee(()=>t(c(this,Oe)))),rt(()=>{var r=N(this,st,document.createDocumentFragment()),n=ft();r.append(n),N(this,Fe,V(this,ee,on).call(this,()=>Ee(()=>c(this,Ct).call(this,n)))),c(this,xt)===0&&(c(this,Oe).before(r),N(this,st,null),jt(c(this,_e),()=>{N(this,_e,null)}),V(this,ee,nn).call(this,P))}))},Un=function(){try{if(this.is_pending=this.has_pending_snippet(),N(this,xt,0),N(this,Dt,0),N(this,Fe,Ee(()=>{c(this,Ct).call(this,c(this,Oe))})),c(this,xt)>0){var t=N(this,st,document.createDocumentFragment());bo(c(this,Fe),t);const r=c(this,Re).pending;N(this,_e,Ee(()=>r(c(this,Oe))))}else V(this,ee,nn).call(this,P)}catch(r){this.error(r)}},nn=function(t){this.is_pending=!1,t.transfer_effects(c(this,Nr),c(this,Lr))},on=function(t){var r=j,n=R,o=J;Pe(c(this,ke)),Ye(c(this,ke)),rr(c(this,ke).ctx);try{return Ft.ensure(),t()}catch(a){return aa(a),null}finally{Pe(r),Ye(n),rr(o)}},qn=function(t,r){var n;if(!this.has_pending_snippet()){this.parent&&V(n=this.parent,ee,qn).call(n,t,r);return}N(this,xt,c(this,xt)+t),c(this,xt)===0&&(V(this,ee,nn).call(this,r),c(this,_e)&&jt(c(this,_e),()=>{N(this,_e,null)}),c(this,st)&&(c(this,Oe).before(c(this,st)),N(this,st,null)))},Bn=function(t){c(this,Fe)&&(he(c(this,Fe)),N(this,Fe,null)),c(this,_e)&&(he(c(this,_e)),N(this,_e,null)),c(this,De)&&(he(c(this,De)),N(this,De,null));let r=c(this,Re).failed;const n=o=>{const{reset:a,invoke_onerror:i}=V(this,ee,Yn).call(this,o);i(),r&&N(this,De,V(this,ee,on).call(this,()=>{try{return Ee(()=>{var s=j;s.b=this,s.f|=zn,r(c(this,Oe),()=>o,()=>a)})}catch(s){return wt(s,c(this,ke).parent),null}}))};rt(()=>{var o;try{o=this.transform_error(t)}catch(a){wt(a,c(this,ke)&&c(this,ke).parent);return}o!==null&&typeof o=="object"&&typeof o.then=="function"?o.then(n,a=>wt(a,c(this,ke)&&c(this,ke).parent)):n(o)})};function da(e,t,r,n){const o=Hr()?nr:wn;var a=e.filter(h=>!h.settled),i=t.map(o);if(r.length===0&&a.length===0){n(i);return}var s=j,l=hs(),d=a.length===1?a[0].promise:a.length>1?Promise.all(a.map(h=>h.promise)):null;function f(h){if((s.f&Le)===0){l();try{n([...i,...h])}catch(b){wt(b,s)}vn()}}var p=ua();if(r.length===0){d.then(()=>f([])).finally(p);return}function u(){Promise.all(r.map(h=>bs(h))).then(f).catch(h=>wt(h,s)).finally(p)}d?d.then(()=>{l(),u(),vn()}):u()}function hs(){var e=j,t=R,r=J,n=P;return function(a=!0){Pe(e),Ye(t),rr(r),a&&(e.f&Le)===0&&(n==null||n.activate(),n==null||n.apply())}}function vn(e=!0){Pe(null),Ye(null),rr(null),e&&(P==null||P.deactivate())}function ua(){var e=j,t=e.b,r=P,n=!!(t!=null&&t.is_rendered());return t==null||t.update_pending_count(1,r),r.increment(n,e),()=>{t==null||t.update_pending_count(-1,r),r.decrement(n,e)}}function nr(e){var t=fe|ue;return j!==null&&(j.f|=lr),{ctx:J,deps:null,effects:null,equals:ra,f:t,fn:e,reactions:null,rv:0,v:se,wv:0,parent:j,ac:null}}const yr=Symbol("obsolete");function bs(e,t,r){let n=j;n===null&&Mi();var o=void 0,a=St(se),i=!R,s=new Set;return Ns(()=>{var h,b;var l=j,d=Qo();o=d.promise;try{Promise.resolve(e()).then(d.resolve,_=>{_!==Fr&&d.reject(_)}).finally(vn)}catch(_){d.reject(_),vn()}var f=P;if(i){if((l.f&sr)!==0)var p=ua();if((h=n.b)!=null&&h.is_rendered())(b=f.async_deriveds.get(l))==null||b.reject(yr);else for(const _ of s.values())_.reject(yr);s.add(d),f.async_deriveds.set(l,d)}const u=(_,g=void 0)=>{p==null||p(),s.delete(d),g!==yr&&(f.activate(),g?(a.f|=kt,or(a,g)):((a.f&kt)!==0&&(a.f^=kt),or(a,_)),f.deactivate())};d.promise.then(u,_=>u(null,_||"unknown"))}),yn(()=>{for(const l of s)l.reject(yr)}),new Promise(l=>{function d(f){function p(){f===o?l(a):d(o)}f.then(p,p)}d(o)})}function gs(e){const t=nr(e);return Da(t),t}function wn(e){const t=nr(e);return t.equals=na,t}function ms(e){var t=e.effects;if(t!==null){e.effects=null;for(var r=0;r<t.length;r+=1)he(t[r])}}function uo(e){var t,r=j,n=e.parent;if(!pt&&n!==null&&e.v!==se&&(n.f&(Le|ye))!==0)return Zi(),e.v;Pe(n);try{e.f&=~Rt,ms(e),t=ja(e)}finally{Pe(r)}return t}function ca(e){var t=uo(e);if(!e.equals(t)&&(e.wv=La(),(!(P!=null&&P.is_fork)||e.deps===null)&&(P!==null?(P.capture(e,t,!0),Er==null||Er.capture(e,t,!0)):e.v=t,e.deps===null))){ne(e,de);return}pt||(pe!==null?(vo()||P!=null&&P.is_fork)&&pe.set(e,t):lo(e))}function xs(e){var t;if(e.effects!==null)for(const r of e.effects)(r.teardown||r.ac)&&((t=r.teardown)==null||t.call(r),r.ac!==null&&ur(()=>{r.ac.abort(Fr),r.ac=null}),r.fn!==null&&(r.teardown=yi),Ar(r,0),ho(r))}function fa(e){if(e.effects!==null)for(const t of e.effects)t.teardown&&t.fn!==null&&zt(t)}let An=null,Yt=null,P=null,Er=null,pe=null,Wn=null,Pr=!1,Cn=!1,qt=null,an=null;var To=0;let _s=1;var Kt,_t,Nt,Qt,Zt,Xt,dt,Jt,$e,Ir,ut,Be,Xe,er,Lt,B,Gn,kr,Kn,va,pa,Ut,ws,$r;const mn=class mn{constructor(){L(this,B);Ae(this,"id",_s++);L(this,Kt,!1);Ae(this,"linked",!0);L(this,_t,null);L(this,Nt,null);Ae(this,"async_deriveds",new Map);Ae(this,"current",new Map);Ae(this,"previous",new Map);L(this,Qt,new Set);L(this,Zt,new Set);L(this,Xt,0);L(this,dt,new Map);L(this,Jt,null);L(this,$e,[]);L(this,Ir,[]);L(this,ut,new Set);L(this,Be,new Set);L(this,Xe,new Map);L(this,er,new Set);Ae(this,"is_fork",!1);L(this,Lt,!1);Yt===null?An=Yt=this:(N(Yt,Nt,this),N(this,_t,Yt)),Yt=this}skip_effect(t){c(this,Xe).has(t)||c(this,Xe).set(t,{d:[],m:[]}),c(this,er).delete(t)}unskip_effect(t,r=n=>this.schedule(n)){var n=c(this,Xe).get(t);if(n){c(this,Xe).delete(t);for(var o of n.d)ne(o,ue),r(o);for(o of n.m)ne(o,Ve),r(o)}c(this,er).add(t)}capture(t,r,n=!1){t.v!==se&&!this.previous.has(t)&&this.previous.set(t,t.v),(t.f&kt)===0&&(this.current.set(t,[r,n]),pe==null||pe.set(t,r)),this.is_fork||(t.v=r)}activate(){P=this}deactivate(){P=null,pe=null}flush(){try{Cn=!0,P=this,V(this,B,kr).call(this)}finally{To=0,Wn=null,qt=null,an=null,Cn=!1,P=null,pe=null,nt.clear()}}discard(){var t;for(const r of c(this,Zt))r(this);c(this,Zt).clear();for(const r of this.async_deriveds.values())r.reject(yr);V(this,B,$r).call(this),(t=c(this,Jt))==null||t.resolve()}register_created_effect(t){c(this,Ir).push(t)}increment(t,r){if(N(this,Xt,c(this,Xt)+1),t){let n=c(this,dt).get(r)??0;c(this,dt).set(r,n+1)}}decrement(t,r){if(N(this,Xt,c(this,Xt)-1),t){let n=c(this,dt).get(r)??0;n===1?c(this,dt).delete(r):c(this,dt).set(r,n-1)}c(this,Lt)||(N(this,Lt,!0),rt(()=>{N(this,Lt,!1),this.linked&&this.flush()}))}transfer_effects(t,r){for(const n of t)c(this,ut).add(n);for(const n of r)c(this,Be).add(n);t.clear(),r.clear()}oncommit(t){c(this,Qt).add(t)}ondiscard(t){c(this,Zt).add(t)}settled(){return(c(this,Jt)??N(this,Jt,Qo())).promise}static ensure(){if(P===null){const t=P=new mn;!Cn&&!Pr&&rt(()=>{c(t,Kt)||t.flush()})}return P}apply(){{pe=null;return}}schedule(t){var o;if(Wn=t,(o=t.b)!=null&&o.is_pending&&(t.f&(tr|Rr|io))!==0&&(t.f&sr)===0){t.b.defer_effect(t);return}for(var r=t;r.parent!==null;){r=r.parent;var n=r.f;if(qt!==null&&r===j&&(R===null||(R.f&fe)===0))return;if((n&(vt|He))!==0){if((n&de)===0)return;r.f^=de}}c(this,$e).push(r)}};Kt=new WeakMap,_t=new WeakMap,Nt=new WeakMap,Qt=new WeakMap,Zt=new WeakMap,Xt=new WeakMap,dt=new WeakMap,Jt=new WeakMap,$e=new WeakMap,Ir=new WeakMap,ut=new WeakMap,Be=new WeakMap,Xe=new WeakMap,er=new WeakMap,Lt=new WeakMap,B=new WeakSet,Gn=function(){if(this.is_fork)return!0;for(const n of c(this,dt).keys()){for(var t=n,r=!1;t.parent!==null;){if(c(this,Xe).has(t)){r=!0;break}t=t.parent}if(!r)return!0}return!1},kr=function(){var l,d,f,p;N(this,Kt,!0),To++>1e3&&(V(this,B,$r).call(this),ks());for(const u of c(this,ut))c(this,Be).delete(u),ne(u,ue),this.schedule(u);for(const u of c(this,Be))ne(u,Ve),this.schedule(u);const t=c(this,$e);N(this,$e,[]),this.apply();var r=qt=[],n=[],o=an=[];for(const u of t)try{V(this,B,Kn).call(this,u,r,n)}catch(h){throw ga(u),V(this,B,Gn).call(this)||this.discard(),h}if(P=null,o.length>0){var a=mn.ensure();for(const u of o)a.schedule(u)}if(qt=null,an=null,V(this,B,Gn).call(this)){V(this,B,Ut).call(this,n),V(this,B,Ut).call(this,r);for(const[u,h]of c(this,Xe))ba(u,h);o.length>0&&V(l=P,B,kr).call(l);return}const i=V(this,B,va).call(this);if(i){V(this,B,Ut).call(this,n),V(this,B,Ut).call(this,r),V(d=i,B,pa).call(d,this);return}c(this,ut).clear(),c(this,Be).clear();for(const u of c(this,Qt))u(this);c(this,Qt).clear(),Er=this,Ao(n),Ao(r),Er=null,(f=c(this,Jt))==null||f.resolve();var s=P;if(c(this,Xt)===0&&(c(this,$e).length===0||s!==null)&&V(this,B,$r).call(this),c(this,$e).length>0)if(s!==null){const u=s;c(u,$e).push(...c(this,$e).filter(h=>!c(u,$e).includes(h)))}else s=this;s!==null&&(nt.clear(),V(p=s,B,kr).call(p))},Kn=function(t,r,n){t.f^=de;for(var o=t.first;o!==null;){var a=o.f,i=(a&(He|vt))!==0,s=i&&(a&de)!==0,l=s||(a&ye)!==0||c(this,Xe).has(o);if(!l&&o.fn!==null){i?o.f^=de:(a&tr)!==0?r.push(o):cr(o)&&((a&Ge)!==0&&c(this,Be).add(o),zt(o));var d=o.first;if(d!==null){o=d;continue}}for(;o!==null;){var f=o.next;if(f!==null){o=f;break}o=o.parent}}},va=function(){for(var t=c(this,_t);t!==null;){if(!t.is_fork){for(const[r,[,n]]of this.current)if(t.current.has(r)&&!n)return t}t=c(t,_t)}return null},pa=function(t){var n;for(const[o,a]of t.current)!this.previous.has(o)&&t.previous.has(o)&&this.previous.set(o,t.previous.get(o)),this.current.set(o,a);for(const[o,a]of t.async_deriveds){const i=this.async_deriveds.get(o);i&&a.promise.then(i.resolve).catch(i.reject)}t.async_deriveds.clear(),this.transfer_effects(c(t,ut),c(t,Be));const r=o=>{var a=o.reactions;if(a!==null&&!((o.f&fe)!==0&&(o.f&(ue|Ve))===0))for(const l of a){var i=l.f;if((i&fe)!==0)r(l);else{var s=l;i&(Wt|Ge)&&!this.async_deriveds.has(s)&&(c(this,Be).delete(s),ne(s,ue),this.schedule(s))}}};for(const o of this.current.keys())r(o);this.oncommit(()=>t.discard()),V(n=t,B,$r).call(n),P=this,V(this,B,kr).call(this)},Ut=function(t){for(var r=0;r<t.length;r+=1)sa(t[r],c(this,ut),c(this,Be))},ws=function(){var p;for(let u=An;u!==null;u=c(u,Nt)){var t=u.id<this.id,r=[];for(const[h,[b,_]]of this.current){if(u.current.has(h)){var n=u.current.get(h)[0];if(t&&b!==n)u.current.set(h,[b,_]);else continue}r.push(h)}if(t)for(const[h,b]of this.async_deriveds){const _=u.async_deriveds.get(h);_&&b.promise.then(_.resolve).catch(_.reject)}var o=[...u.current.keys()].filter(h=>!u.current.get(h)[1]);if(!(!c(u,Kt)||o.length===0)){var a=o.filter(h=>!this.current.has(h));if(a.length===0)t&&u.discard();else if(r.length>0){if(t)for(const h of c(this,er))u.unskip_effect(h,b=>{var _;(b.f&(Ge|Wt))!==0?u.schedule(b):V(_=u,B,Ut).call(_,[b])});u.activate();var i=new Set,s=new Map;for(var l of r)ha(l,a,i,s);s=new Map;var d=[...u.current].filter(([h,b])=>{const _=this.current.get(h);return _?_[0]!==b[0]||_[1]!==b[1]:!0}).map(([h])=>h);if(d.length>0)for(const h of c(this,Ir))(h.f&(Le|ye|cn))===0&&co(h,d,s)&&((h.f&(Wt|Ge))!==0?(ne(h,ue),u.schedule(h)):c(u,ut).add(h));if(c(u,$e).length>0&&!c(u,Lt)){u.apply();for(var f of c(u,$e))V(p=u,B,Kn).call(p,f,[],[]);N(u,$e,[])}u.deactivate()}}}},$r=function(){if(this.linked){var t=c(this,_t),r=c(this,Nt);t===null?An=r:N(t,Nt,r),r===null?Yt=t:N(r,_t,t),this.linked=!1}};let Ft=mn;function ys(e){var t=Pr;Pr=!0;try{for(var r;;){if(ns(),P===null)return r;P.flush()}}finally{Pr=t}}function ks(){try{Ni()}catch(e){wt(e,Wn)}}let qe=null;function Ao(e){var t=e.length;if(t!==0){for(var r=0;r<t;){var n=e[r++];if((n.f&(Le|ye))===0&&cr(n)&&(qe=new Set,zt(n),n.deps===null&&n.first===null&&n.nodes===null&&n.teardown===null&&n.ac===null&&Ta(n),(qe==null?void 0:qe.size)>0)){nt.clear();for(const o of qe){if((o.f&(Le|ye))!==0)continue;const a=[o];let i=o.parent;for(;i!==null;)qe.has(i)&&(qe.delete(i),a.push(i)),i=i.parent;for(let s=a.length-1;s>=0;s--){const l=a[s];(l.f&(Le|ye))===0&&zt(l)}}qe.clear()}}qe=null}}function ha(e,t,r,n){if(!r.has(e)&&(r.add(e),e.reactions!==null))for(const o of e.reactions){const a=o.f;(a&fe)!==0?ha(o,t,r,n):(a&(Wt|Ge))!==0&&(a&ue)===0&&co(o,t,n)&&(ne(o,ue),fo(o))}}function co(e,t,r){const n=r.get(e);if(n!==void 0)return n;if(e.deps!==null)for(const o of e.deps){if(un.call(t,o))return!0;if((o.f&fe)!==0&&co(o,t,r))return r.set(o,!0),!0}return r.set(e,!1),!1}function fo(e){P.schedule(e)}function ba(e,t){if(!((e.f&He)!==0&&(e.f&de)!==0)){(e.f&ue)!==0?t.d.push(e):(e.f&Ve)!==0&&t.m.push(e),ne(e,de);for(var r=e.first;r!==null;)ba(r,t),r=r.next}}function ga(e){ne(e,de);for(var t=e.first;t!==null;)ga(t),t=t.next}let pn=new Set;const nt=new Map;let ma=!1;function St(e,t){var r={f:0,v:e,reactions:null,equals:ra,rv:0,wv:0};return r}function gt(e,t){const r=St(e);return Da(r),r}function we(e,t=!1,r=!0){var o;const n=St(e);return t||(n.equals=na),dr&&r&&J!==null&&J.l!==null&&((o=J.l).s??(o.s=[])).push(n),n}function D(e,t,r=!1){R!==null&&(!Ke||(R.f&cn)!==0)&&Hr()&&(R.f&(fe|Ge|Wt|cn))!==0&&(ot===null||!ot.has(e))&&Oi();let n=r?Bt(t):t;return or(e,n,an)}function or(e,t,r=null){if(!e.equals(t)){pt?nt.set(e,t):nt.has(e)||nt.set(e,e.v);var n=Ft.ensure();if(n.capture(e,t),(e.f&fe)!==0){const o=e;(e.f&ue)!==0&&uo(o),pe===null&&lo(o)}e.wv=La(),xa(e,ue,r),Hr()&&j!==null&&(j.f&de)!==0&&(j.f&(He|vt))===0&&(je===null?js([e]):je.push(e)),!n.is_fork&&pn.size>0&&!ma&&$s()}return t}function $s(){ma=!1;for(const e of pn){(e.f&de)!==0&&ne(e,Ve);let t;try{t=cr(e)}catch{t=!0}t&&zt(e)}pn.clear()}function Co(e,t=1){var r=x(e),n=t===1?r++:r--;return D(e,r),n}function Mr(e){D(e,e.v+1)}function xa(e,t,r){var n=e.reactions;if(n!==null)for(var o=Hr(),a=n.length,i=0;i<a;i++){var s=n[i],l=s.f;if(!(!o&&s===j)){var d=(l&ue)===0;if(d&&ne(s,t),(l&cn)!==0)pn.add(s);else if((l&fe)!==0){var f=s;pe==null||pe.delete(f),(l&Rt)===0&&(l&ze&&(j===null||(j.f&fn)===0)&&(s.f|=Rt),xa(f,Ve,r))}else if(d){var p=s;(l&Ge)!==0&&qe!==null&&qe.add(p),r!==null?r.push(p):fo(p)}}}}function Bt(e){if(typeof e!="object"||e===null||ct in e)return e;const t=ao(e);if(t!==_i&&t!==wi)return e;var r=new Map,n=oo(e),o=gt(0),a=Ot,i=s=>{if(Ot===a)return s();var l=R,d=Ot;Ye(null),Io(a);var f=s();return Ye(l),Io(d),f};return n&&r.set("length",gt(e.length)),new Proxy(e,{defineProperty(s,l,d){(!("value"in d)||d.configurable===!1||d.enumerable===!1||d.writable===!1)&&Ii();var f=r.get(l);return f===void 0?i(()=>{var p=gt(d.value);return r.set(l,p),p}):D(f,d.value,!0),!0},deleteProperty(s,l){var d=r.get(l);if(d===void 0){if(l in s){const f=i(()=>gt(se));r.set(l,f),Mr(o)}}else D(d,se),Mr(o);return!0},get(s,l,d){var h;if(l===ct)return e;var f=r.get(l),p=l in s;if(f===void 0&&(!p||(h=yt(s,l))!=null&&h.writable)&&(f=i(()=>{var b=Bt(p?s[l]:se),_=gt(b);return _}),r.set(l,f)),f!==void 0){var u=x(f);return u===se?void 0:u}return Reflect.get(s,l,d)},getOwnPropertyDescriptor(s,l){var d=Reflect.getOwnPropertyDescriptor(s,l);if(d&&"value"in d){var f=r.get(l);f&&(d.value=x(f))}else if(d===void 0){var p=r.get(l),u=p==null?void 0:p.v;if(p!==void 0&&u!==se)return{enumerable:!0,configurable:!0,value:u,writable:!0}}return d},has(s,l){var u;if(l===ct)return!0;var d=r.get(l),f=d!==void 0&&d.v!==se||Reflect.has(s,l);if(d!==void 0||j!==null&&(!f||(u=yt(s,l))!=null&&u.writable)){d===void 0&&(d=i(()=>{var h=f?Bt(s[l]):se,b=gt(h);return b}),r.set(l,d));var p=x(d);if(p===se)return!1}return f},set(s,l,d,f){var T;var p=r.get(l),u=l in s;if(n&&l==="length")for(var h=d;h<p.v;h+=1){var b=r.get(h+"");b!==void 0?D(b,se):h in s&&(b=i(()=>gt(se)),r.set(h+"",b))}if(p===void 0)(!u||(T=yt(s,l))!=null&&T.writable)&&(p=i(()=>gt(void 0)),D(p,Bt(d)),r.set(l,p));else{u=p.v!==se;var _=i(()=>Bt(d));D(p,_)}var g=Reflect.getOwnPropertyDescriptor(s,l);if(g!=null&&g.set&&g.set.call(f,d),!u){if(n&&typeof l=="string"){var w=r.get("length"),S=Number(l);Number.isInteger(S)&&S>=w.v&&D(w,S+1)}Mr(o)}return!0},ownKeys(s){x(o);var l=Reflect.ownKeys(s).filter(p=>{var u=r.get(p);return u===void 0||u.v!==se});for(var[d,f]of r)f.v!==se&&!(d in s)&&l.push(d);return l},setPrototypeOf(){ji()}})}function Do(e){try{if(e!==null&&typeof e=="object"&&ct in e)return e[ct]}catch{}return e}function Ss(e,t){return Object.is(Do(e),Do(t))}var No,_a,wa,ya;function Es(){if(No===void 0){No=window,_a=/Firefox/.test(navigator.userAgent);var e=Element.prototype,t=Node.prototype,r=Text.prototype;wa=yt(t,"firstChild").get,ya=yt(t,"nextSibling").get,Eo(e)&&(e[Vn]=void 0,e[tn]=null,e[Hn]=void 0,e.__e=void 0),Eo(r)&&(r[wr]=void 0)}}function ft(e=""){return document.createTextNode(e)}function ar(e){return wa.call(e)}function Yr(e){return ya.call(e)}function v(e,t){return ar(e)}function F(e,t=!1){{var r=ar(e);return r instanceof Comment&&r.data===""?Yr(r):r}}function m(e,t=1,r=!1){let n=e;for(;t--;)n=Yr(n);return n}function Ps(e){e.textContent=""}function ka(){return!1}function $a(e,t,r){return t==null||t===ta?r?document.createElement(e,{is:r}):document.createElement(e):r?document.createElementNS(t,e,{is:r}):document.createElementNS(t,e)}function Sa(e){j===null&&(R===null&&Di(),Ci()),pt&&Ai()}function Ms(e,t){var r=t.last;r===null?t.last=t.first=e:(r.next=e,e.prev=r,t.last=e)}function Qe(e,t){var r=j;r!==null&&(r.f&ye)!==0&&(e|=ye);var n={ctx:J,deps:null,nodes:null,f:e|ue|ze,first:null,fn:t,last:null,next:null,parent:r,b:r&&r.b,prev:null,teardown:null,wv:0,ac:null};P==null||P.register_created_effect(n);var o=n;if((e&tr)!==0)qt!==null?qt.push(n):Ft.ensure().schedule(n);else if(t!==null){try{zt(n)}catch(i){throw he(n),i}o.deps===null&&o.teardown===null&&o.nodes===null&&o.first===o.last&&(o.f&lr)===0&&(o=o.first,(e&Ge)!==0&&(e&$t)!==0&&o!==null&&(o.f|=$t))}if(o!==null&&(o.parent=r,r!==null&&Ms(o,r),R!==null&&(R.f&fe)!==0&&(e&vt)===0)){var a=R;(a.effects??(a.effects=[])).push(o)}return n}function vo(){return R!==null&&!Ke}function yn(e){const t=Qe(Rr,null);return ne(t,de),t.teardown=e,t}function Qn(e){Sa();var t=j.f,r=!R&&(t&He)!==0&&J!==null&&!J.i;if(r){var n=J;(n.e??(n.e=[])).push(e)}else return Ea(e)}function Ea(e){return Qe(tr|Zo,e)}function Ts(e){return Sa(),Qe(Rr|Zo,e)}function As(e){Ft.ensure();const t=Qe(vt|lr,e);return(r={})=>new Promise(n=>{r.outro?jt(t,()=>{he(t),n(void 0)}):(he(t),n(void 0))})}function po(e){return Qe(tr,e)}function Cs(e,t){var r=J,n={effect:null,ran:!1,deps:e};r.l.$.push(n),n.effect=kn(()=>{if(e(),!n.ran){n.ran=!0;var o=j;try{Pe(o.parent),oe(t)}finally{Pe(o)}}})}function Ds(){var e=J;kn(()=>{for(var t of e.l.$){t.deps();var r=t.effect;(r.f&de)!==0&&r.deps!==null&&ne(r,Ve),cr(r)&&zt(r),t.ran=!1}})}function Ns(e){return Qe(Wt|lr,e)}function kn(e,t=0){return Qe(Rr|t,e)}function ge(e,t=[],r=[],n=[]){da(n,t,r,o=>{Qe(Rr,()=>{e(...o.map(x))})})}function Ur(e,t=0){var r=Qe(Ge|t,e);return r}function Pa(e,t=0){var r=Qe(io|t,e);return r}function Ee(e){return Qe(He|lr,e)}function Ma(e){var t=e.teardown;if(t!==null){const r=pt,n=R;Lo(!0),Ye(null);try{t.call(null)}finally{Lo(r),Ye(n)}}}function ho(e,t=!1){var r=e.first;for(e.first=e.last=null;r!==null;){const o=r.ac;o!==null&&ur(()=>{o.abort(Fr)});var n=r.next;(r.f&vt)!==0?r.parent=null:he(r,t),r=n}}function Ls(e){for(var t=e.first;t!==null;){var r=t.next;(t.f&He)===0&&he(t),t=r}}function he(e,t=!0){var r=!1;(t||(e.f&Si)!==0)&&e.nodes!==null&&e.nodes.end!==null&&(Is(e.nodes.start,e.nodes.end),r=!0),e.f|=Po,ho(e,t&&!r),Ar(e,0);var n=e.nodes&&e.nodes.t;if(n!==null)for(const a of n)a.stop();Ma(e),e.f^=Po,e.f|=Le;var o=e.parent;o!==null&&o.first!==null&&Ta(e),e.next=e.prev=e.teardown=e.ctx=e.deps=e.fn=e.nodes=e.ac=e.b=null}function Is(e,t){for(;e!==null;){var r=e===t?null:Yr(e);e.remove(),e=r}}function Ta(e){var t=e.parent,r=e.prev,n=e.next;r!==null&&(r.next=n),n!==null&&(n.prev=r),t!==null&&(t.first===e&&(t.first=n),t.last===e&&(t.last=r))}function jt(e,t,r=!0){var n=[];Aa(e,n,!0);var o=()=>{r&&he(e),t&&t()},a=n.length;if(a>0){var i=()=>--a||o();for(var s of n)s.out(i)}else o()}function Aa(e,t,r){if((e.f&ye)===0){e.f^=ye;var n=e.nodes&&e.nodes.t;if(n!==null)for(const s of n)(s.is_global||r)&&t.push(s);for(var o=e.first;o!==null;){var a=o.next;if((o.f&vt)===0){var i=(o.f&$t)!==0||(o.f&He)!==0&&(e.f&Ge)!==0;Aa(o,t,i?r:!1)}o=a}}}function hn(e){Ca(e,!0)}function Ca(e,t){if((e.f&ye)!==0){e.f^=ye,(e.f&de)===0&&(ne(e,ue),Ft.ensure().schedule(e));for(var r=e.first;r!==null;){var n=r.next,o=(r.f&$t)!==0||(r.f&He)!==0;Ca(r,o?t:!1),r=n}var a=e.nodes&&e.nodes.t;if(a!==null)for(const i of a)(i.is_global||t)&&i.in()}}function bo(e,t){if(e.nodes)for(var r=e.nodes.start,n=e.nodes.end;r!==null;){var o=r===n?null:Yr(r);t.append(r),r=o}}let sn=!1,pt=!1;function Lo(e){pt=e}let R=null,Ke=!1;function Ye(e){R=e}let j=null;function Pe(e){j=e}let ot=null;function Da(e){R!==null&&(ot??(ot=new Set)).add(e)}let Se=null,Ce=0,je=null;function js(e){je=e}let Na=1,Tt=0,Ot=Tt;function Io(e){Ot=e}function La(){return++Na}function cr(e){var t=e.f;if((t&ue)!==0)return!0;if(t&fe&&(e.f&=~Rt),(t&Ve)!==0){for(var r=e.deps,n=r.length,o=0;o<n;o++){var a=r[o];if(cr(a)&&ca(a),a.wv>e.wv)return!0}(t&ze)!==0&&pe===null&&ne(e,de)}return!1}function Ia(e,t,r=!0){var n=e.reactions;if(n!==null&&!(ot!==null&&ot.has(e)))for(var o=0;o<n.length;o++){var a=n[o];(a.f&fe)!==0?Ia(a,t,!1):t===a&&(r?ne(a,ue):(a.f&de)!==0&&ne(a,Ve),fo(a))}}function ja(e){var _;var t=Se,r=Ce,n=je,o=R,a=ot,i=J,s=Ke,l=Ot,d=e.f;Se=null,Ce=0,je=null,R=(d&(He|vt))===0?e:null,ot=null,rr(e.ctx),Ke=!1,Ot=++Tt,e.ac!==null&&(ur(()=>{e.ac.abort(Fr)}),e.ac=null);try{e.f|=fn;var f=e.fn,p=f();e.f|=sr;var u=e.deps,h=P==null?void 0:P.is_fork;if(Se!==null){var b;if(h||Ar(e,Ce),u!==null&&Ce>0)for(u.length=Ce+Se.length,b=0;b<Se.length;b++)u[Ce+b]=Se[b];else e.deps=u=Se;if(vo()&&(e.f&ze)!==0)for(b=Ce;b<u.length;b++)((_=u[b]).reactions??(_.reactions=[])).push(e)}else!h&&u!==null&&Ce<u.length&&(Ar(e,Ce),u.length=Ce);if(Hr()&&je!==null&&!Ke&&u!==null&&(e.f&(fe|Ve|ue))===0)for(b=0;b<je.length;b++)Ia(je[b],e);if(o!==null&&o!==e){if(Tt++,o.deps!==null)for(let g=0;g<r;g+=1)o.deps[g].rv=Tt;if(t!==null)for(const g of t)g.rv=Tt;je!==null&&(n===null?n=je:n.push(...je))}return(e.f&kt)!==0&&(e.f^=kt),p}catch(g){return aa(g)}finally{e.f^=fn,Se=t,Ce=r,je=n,R=o,ot=a,rr(i),Ke=s,Ot=l}}function Os(e,t){let r=t.reactions;if(r!==null){var n=mi.call(r,e);if(n!==-1){var o=r.length-1;o===0?r=t.reactions=null:(r[n]=r[o],r.pop())}}if(r===null&&(t.f&fe)!==0&&(Se===null||!un.call(Se,t))){var a=t;(a.f&ze)!==0&&(a.f^=ze,a.f&=~Rt),a.v!==se&&lo(a),a.ac!==null&&ur(()=>{a.ac.abort(Fr),a.ac=null,ne(a,ue)}),xs(a),Ar(a,0)}}function Ar(e,t){var r=e.deps;if(r!==null)for(var n=t;n<r.length;n++)Os(e,r[n])}function zt(e){var t=e.f;if((t&Le)===0){ne(e,de);var r=j,n=sn;j=e,sn=(t&(He|vt))===0;try{(t&(Ge|io))!==0?Ls(e):ho(e),Ma(e);var o=ja(e);e.teardown=typeof o=="function"?o:null,e.wv=Na;var a;Go&&ts&&(e.f&ue)!==0&&e.deps}finally{sn=n,j=r}}}async function Rs(){await Promise.resolve(),ys()}function x(e){var t=e.f,r=(t&fe)!==0;if(R!==null&&!Ke){var n=j!==null&&(j.f&Le)!==0;if(!n&&(ot===null||!ot.has(e))){var o=R.deps;if((R.f&fn)!==0)e.rv<Tt&&(e.rv=Tt,Se===null&&o!==null&&o[Ce]===e?Ce++:Se===null?Se=[e]:Se.push(e));else{R.deps??(R.deps=[]),un.call(R.deps,e)||R.deps.push(e);var a=e.reactions;a===null?e.reactions=[R]:un.call(a,R)||a.push(R)}}}if(pt&&nt.has(e))return nt.get(e);if(r){var i=e;if(pt){var s=i.v;return((i.f&de)===0&&i.reactions!==null||Ra(i))&&(s=uo(i)),nt.set(i,s),s}var l=(i.f&ze)===0&&!Ke&&R!==null&&(sn||(R.f&ze)!==0),d=(i.f&sr)===0;cr(i)&&(l&&(i.f|=ze),ca(i)),l&&!d&&(fa(i),Oa(i))}if(pe!=null&&pe.has(e))return pe.get(e);if((e.f&kt)!==0)throw e.v;return e.v}function Oa(e){if(e.f|=ze,e.deps!==null)for(const t of e.deps)(t.reactions??(t.reactions=[])).push(e),(t.f&fe)!==0&&(t.f&ze)===0&&(fa(t),Oa(t))}function Ra(e){if(e.v===se)return!0;if(e.deps===null)return!1;for(const t of e.deps)if(nt.has(t)||(t.f&fe)!==0&&Ra(t))return!0;return!1}function oe(e){var t=Ke;try{return Ke=!0,e()}finally{Ke=t}}function Pt(e){if(!(typeof e!="object"||!e||e instanceof EventTarget)){if(ct in e)Zn(e);else if(!Array.isArray(e))for(let t in e){const r=e[t];typeof r=="object"&&r&&ct in r&&Zn(r)}}}function Zn(e,t=new Set){if(typeof e=="object"&&e!==null&&!(e instanceof EventTarget)&&!t.has(e)){t.add(e),e instanceof Date&&e.getTime();for(let n in e)try{Zn(e[n],t)}catch{}const r=ao(e);if(r!==Object.prototype&&r!==Array.prototype&&r!==Map.prototype&&r!==Set.prototype&&r!==Date.prototype){const n=Ko(r);for(let o in n){const a=n[o].get;if(a)try{a.call(e)}catch{}}}}}function Fs(e){return e.endsWith("capture")&&e!=="gotpointercapture"&&e!=="lostpointercapture"}const zs=["beforeinput","click","change","dblclick","contextmenu","focusin","focusout","input","keydown","keyup","mousedown","mousemove","mouseout","mouseover","mouseup","pointerdown","pointermove","pointerout","pointerover","pointerup","touchend","touchmove","touchstart"];function Vs(e){return zs.includes(e)}const Hs={formnovalidate:"formNoValidate",ismap:"isMap",nomodule:"noModule",playsinline:"playsInline",readonly:"readOnly",defaultvalue:"defaultValue",defaultchecked:"defaultChecked",srcobject:"srcObject",novalidate:"noValidate",allowfullscreen:"allowFullscreen",disablepictureinpicture:"disablePictureInPicture",disableremoteplayback:"disableRemotePlayback"};function Ys(e){return e=e.toLowerCase(),Hs[e]??e}const Us=["touchstart","touchmove"];function qs(e){return Us.includes(e)}const At=Symbol("events"),Fa=new Set,Xn=new Set;function za(e,t,r,n={}){function o(a){if(n.capture||Jn.call(t,a),!a.cancelBubble)return ur(()=>r==null?void 0:r.call(this,a))}return e.startsWith("pointer")||e.startsWith("touch")||e==="wheel"?rt(()=>{t.addEventListener(e,o,n)}):t.addEventListener(e,o,n),o}function me(e,t,r,n,o){var a={capture:n,passive:o},i=za(e,t,r,a);(t===document.body||t===window||t===document||t instanceof HTMLMediaElement)&&yn(()=>{t.removeEventListener(e,i,a)})}function Bs(e,t,r){(t[At]??(t[At]={}))[e]=r}function Ws(e){for(var t=0;t<e.length;t++)Fa.add(e[t]);for(var r of Xn)r(e)}let Dn=null,Nn=!1;function Jn(e){var _,g;var t=this,r=t.ownerDocument,n=e.type,o=((_=e.composedPath)==null?void 0:_.call(e))||[],a=o[0]||e.target;Dn=e,Nn||(Nn=!0,setTimeout(()=>{Nn=!1,Dn=null}));var i=0,s=Dn===e&&e[At];if(s){var l=o.indexOf(s);if(l!==-1&&(t===document||t===window)){e[At]=t;return}var d=o.indexOf(t);if(d===-1)return;l<=d&&(i=l)}if(a=o[i]||e.target,a!==t){xi(e,"currentTarget",{configurable:!0,get(){return a||r}});var f=R,p=j;Ye(null),Pe(null);try{for(var u,h=[];a!==null&&a!==t;){try{var b=(g=a[At])==null?void 0:g[n];b!=null&&(!a.disabled||e.target===a)&&b.call(a,e)}catch(w){u?h.push(w):u=w}if(e.cancelBubble)break;i++,a=i<o.length?o[i]:null}if(u){for(let w of h)queueMicrotask(()=>{throw w});throw u}}finally{e[At]=t,delete e.currentTarget,Ye(f),Pe(p)}}}var Bo;const Ln=((Bo=globalThis==null?void 0:globalThis.window)==null?void 0:Bo.trustedTypes)&&globalThis.window.trustedTypes.createPolicy("svelte-trusted-html",{createHTML:e=>e});function Gs(e){return(Ln==null?void 0:Ln.createHTML(e))??e}function Va(e){var t=$a("template");return t.innerHTML=Gs(e.replaceAll("<!>","<!---->")),t.content}function Cr(e,t){var r=j;r.nodes===null&&(r.nodes={start:e,end:t,a:null,t:null})}function I(e,t){var r=(t&Wi)!==0,n=(t&Gi)!==0,o,a=!e.startsWith("<!>");return()=>{o===void 0&&(o=Va(a?e:"<!>"+e),r||(o=ar(o)));var i=n||_a?document.importNode(o,!0):o.cloneNode(!0);if(r){var s=ar(i),l=i.lastChild;Cr(s,l)}else Cr(i,i);return i}}function Ks(e,t,r="svg"){var n=!e.startsWith("<!>"),o=`<${r}>${n?e:"<!>"+e}</${r}>`,a;return()=>{if(!a){var i=Va(o),s=ar(i);a=ar(s)}var l=a.cloneNode(!0);return Cr(l,l),l}}function Qs(e,t){return Ks(e,t,"svg")}function W(){var e=document.createDocumentFragment(),t=document.createComment(""),r=ft();return e.append(t,r),Cr(t,r),e}function k(e,t){e!==null&&e.before(t)}function re(e,t){var r=t==null?"":typeof t=="object"?`${t}`:t;r!==(e[wr]??(e[wr]=e.nodeValue))&&(e[wr]=r,e.nodeValue=`${r}`)}function jo(e,t){return Zs(e,t)}const en=new Map;function Zs(e,{target:t,anchor:r,props:n={},events:o,context:a,intro:i=!0,transformError:s}){Es();var l=void 0,d=As(()=>{var f=r??t.appendChild(ft());us(f,{pending:()=>{}},h=>{zr({});var b=J;a&&(b.c=a),o&&(n.$$events=o),l=e(h,n)||{},Vr()},s);var p=new Set,u=h=>{for(var b=0;b<h.length;b++){var _=h[b];if(!p.has(_)){p.add(_);var g=qs(_);for(const T of[t,document]){var w=en.get(T);w===void 0&&(w=new Map,en.set(T,w));var S=w.get(_);S===void 0?(T.addEventListener(_,Jn,{passive:g}),w.set(_,1)):w.set(_,S+1)}}}};return u(_n(Fa)),Xn.add(u),()=>{var g;for(var h of p)for(const w of[t,document]){var b=en.get(w),_=b.get(h);--_==0?(w.removeEventListener(h,Jn),b.delete(h),b.size===0&&en.delete(w)):b.set(h,_)}Xn.delete(u),f!==r&&((g=f.parentNode)==null||g.removeChild(f))}});return Xs.set(l,d),l}let Xs=new WeakMap;var We,Je,Ne,It,jr,Or,xn;class go{constructor(t,r=!0){Ae(this,"anchor");L(this,We,new Map);L(this,Je,new Map);L(this,Ne,new Map);L(this,It,new Set);L(this,jr,!0);L(this,Or,t=>{if(c(this,We).has(t)){var r=c(this,We).get(t),n=c(this,Je).get(r);if(n)hn(n),c(this,It).delete(r);else{var o=c(this,Ne).get(r);o&&(hn(o.effect),c(this,Je).set(r,o.effect),c(this,Ne).delete(r),o.fragment.lastChild.remove(),this.anchor.before(o.fragment),n=o.effect)}for(const[a,i]of c(this,We)){if(c(this,We).delete(a),a===t)break;const s=c(this,Ne).get(i);s&&(he(s.effect),c(this,Ne).delete(i))}for(const[a,i]of c(this,Je)){if(a===r||c(this,It).has(a))continue;const s=()=>{if(Array.from(c(this,We).values()).includes(a)){var d=document.createDocumentFragment();bo(i,d),d.append(ft()),c(this,Ne).set(a,{effect:i,fragment:d})}else he(i);c(this,It).delete(a),c(this,Je).delete(a)};c(this,jr)||!n?(c(this,It).add(a),jt(i,s,!1)):s()}}});L(this,xn,t=>{c(this,We).delete(t);const r=Array.from(c(this,We).values());for(const[n,o]of c(this,Ne))r.includes(n)||(he(o.effect),c(this,Ne).delete(n))});this.anchor=t,N(this,jr,r)}ensure(t,r){var n=P,o=ka();if(r&&!c(this,Je).has(t)&&!c(this,Ne).has(t))if(o){var a=document.createDocumentFragment(),i=ft();a.append(i),c(this,Ne).set(t,{effect:Ee(()=>r(i)),fragment:a})}else c(this,Je).set(t,Ee(()=>r(this.anchor)));if(c(this,We).set(n,t),o){for(const[s,l]of c(this,Je))s===t?n.unskip_effect(l):n.skip_effect(l);for(const[s,l]of c(this,Ne))s===t?n.unskip_effect(l.effect):n.skip_effect(l.effect);n.oncommit(c(this,Or)),n.ondiscard(c(this,xn))}else c(this,Or).call(this,n)}}We=new WeakMap,Je=new WeakMap,Ne=new WeakMap,It=new WeakMap,jr=new WeakMap,Or=new WeakMap,xn=new WeakMap;function le(e,t,r=!1){var n=new go(e),o=r?$t:0;function a(i,s){n.ensure(i,s)}Ur(()=>{var i=!1;t((s,l=0)=>{i=!0,a(l,s)}),i||a(-1,null)},o)}function fr(e,t){return t}function Js(e,t,r){for(var n=[],o=t.length,a,i=t.length,s=0;s<o;s++){let p=t[s];jt(p,()=>{if(a){if(a.pending.delete(p),a.done.add(p),a.pending.size===0){var u=e.outrogroups;eo(e,_n(a.done)),u.delete(a),u.size===0&&(e.outrogroups=null)}}else i-=1},!1)}if(i===0){var l=n.length===0&&r!==null&&e.pending.size===0;if(l){var d=r,f=d.parentNode;Ps(f),f.append(d),e.items.clear()}eo(e,t,!l)}else a={pending:new Set(t),done:new Set},(e.outrogroups??(e.outrogroups=new Set)).add(a)}function eo(e,t,r=!0){var n;if(e.pending.size>0){n=new Set;for(const i of e.pending.values())for(const s of i)n.add(e.items.get(s).e)}for(var o=0;o<t.length;o++){var a=t[o];if(n!=null&&n.has(a)){a.f|=tt;const i=document.createDocumentFragment();bo(a,i)}else he(t[o],r)}}var Oo;function vr(e,t,r,n,o,a=null){var i=e,s=new Map,l=(t&Jo)!==0;if(l){var d=e;i=d.appendChild(ft())}var f=null,p=wn(()=>{var T=r();return oo(T)?T:T==null?[]:_n(T)}),u,h=new Map,b=!0;function _(T){(S.effect.f&Le)===0&&(S.pending.delete(T),S.fallback=f,el(S,u,i,t,n),f!==null&&(u.length===0?(f.f&tt)===0?hn(f):(f.f^=tt,Sr(f,null,i)):jt(f,()=>{f=null})))}function g(T){S.pending.delete(T)}var w=Ur(()=>{u=x(p);for(var T=u.length,O=new Set,y=P,E=ka(),A=0;A<T;A+=1){var G=u[A],H=n(G,A),q=b?null:s.get(H);q?(q.v&&or(q.v,G),q.i&&or(q.i,A),E&&y.unskip_effect(q.e)):(q=tl(s,b?i:Oo??(Oo=ft()),G,H,A,o,t,r),b||(q.e.f|=tt),s.set(H,q)),O.add(H)}if(T===0&&a&&!f&&(b?f=Ee(()=>a(i)):(f=Ee(()=>a(Oo??(Oo=ft()))),f.f|=tt)),T>O.size&&Ti(),!b)if(h.set(y,O),E){for(const[C,z]of s)O.has(C)||y.skip_effect(z.e);y.oncommit(_),y.ondiscard(g)}else _(y);x(p)}),S={effect:w,items:s,pending:h,outrogroups:null,fallback:f};b=!1}function mr(e){for(;e!==null&&(e.f&He)===0;)e=e.next;return e}function el(e,t,r,n,o){var q,C,z,be,ae,Me,Ue,Ie,Ze;var a=(n&Vi)!==0,i=t.length,s=e.items,l=mr(e.effect.first),d,f=null,p,u=[],h=[],b,_,g,w;if(a)for(w=0;w<i;w+=1)b=t[w],_=o(b,w),g=s.get(_).e,(g.f&tt)===0&&((C=(q=g.nodes)==null?void 0:q.a)==null||C.measure(),(p??(p=new Set)).add(g));for(w=0;w<i;w+=1){if(b=t[w],_=o(b,w),g=s.get(_).e,e.outrogroups!==null)for(const ve of e.outrogroups)ve.pending.delete(g),ve.done.delete(g);if((g.f&ye)!==0&&(hn(g),a&&((be=(z=g.nodes)==null?void 0:z.a)==null||be.unfix(),(p??(p=new Set)).delete(g))),(g.f&tt)!==0)if(g.f^=tt,g===l)Sr(g,null,r);else{var S=f?f.next:l;g===e.effect.last&&(e.effect.last=g.prev),g.prev&&(g.prev.next=g.next),g.next&&(g.next.prev=g.prev),mt(e,f,g),mt(e,g,S),Sr(g,S,r),f=g,u=[],h=[],l=mr(f.next);continue}if(g!==l){if(d!==void 0&&d.has(g)){if(u.length<h.length){var T=h[0],O;f=T.prev;var y=u[0],E=u[u.length-1];for(O=0;O<u.length;O+=1)Sr(u[O],T,r);for(O=0;O<h.length;O+=1)d.delete(h[O]);mt(e,y.prev,E.next),mt(e,f,y),mt(e,E,T),l=T,f=E,w-=1,u=[],h=[]}else d.delete(g),Sr(g,l,r),mt(e,g.prev,g.next),mt(e,g,f===null?e.effect.first:f.next),mt(e,f,g),f=g;continue}for(u=[],h=[];l!==null&&l!==g;)(d??(d=new Set)).add(l),h.push(l),l=mr(l.next);if(l===null)continue}(g.f&tt)===0&&u.push(g),f=g,l=mr(g.next)}if(e.outrogroups!==null){for(const ve of e.outrogroups)ve.pending.size===0&&(eo(e,_n(ve.done)),(ae=e.outrogroups)==null||ae.delete(ve));e.outrogroups.size===0&&(e.outrogroups=null)}if(l!==null||d!==void 0){var A=[];if(d!==void 0)for(g of d)(g.f&ye)===0&&A.push(g);for(;l!==null;)(l.f&ye)===0&&l!==e.fallback&&A.push(l),l=mr(l.next);var G=A.length;if(G>0){var H=(n&Jo)!==0&&i===0?r:null;if(a){for(w=0;w<G;w+=1)(Ue=(Me=A[w].nodes)==null?void 0:Me.a)==null||Ue.measure();for(w=0;w<G;w+=1)(Ze=(Ie=A[w].nodes)==null?void 0:Ie.a)==null||Ze.fix()}Js(e,A,H)}}a&&rt(()=>{var ve,at;if(p!==void 0)for(g of p)(at=(ve=g.nodes)==null?void 0:ve.a)==null||at.apply()})}function tl(e,t,r,n,o,a,i,s){var l=(i&Fi)!==0?(i&Hi)===0?we(r,!1,!1):St(r):null,d=(i&zi)!==0?St(o):null;return{v:l,i:d,e:Ee(()=>(a(t,l??r,d??o,s),()=>{e.delete(n)}))}}function Sr(e,t,r){if(e.nodes)for(var n=e.nodes.start,o=e.nodes.end,a=t&&(t.f&tt)===0?t.nodes.start:r;n!==null;){var i=Yr(n);if(a.before(n),n===o)return;n=i}}function mt(e,t,r){t===null?e.effect.first=r:t.next=r,r===null?e.effect.last=t:r.prev=t}function Q(e,t,r,n,o){var s;var a=(s=t.$$slots)==null?void 0:s[r],i=!1;a===!0&&(a=t.children,i=!0),a===void 0||a(e,i?()=>n:n)}function Ha(e,t,r){var n=new go(e);Ur(()=>{var o=t()??null;n.ensure(o,o&&(a=>r(a,o)))},$t)}function rl(e,t,r,n,o,a){var i=null,s=e,l=new go(s,!1);Ur(()=>{const d=t()||null;var f=Ki;if(d===null){l.ensure(null,null);return}return l.ensure(d,p=>{if(d){if(i=$a(d,f),Cr(i,i),n){var u=null,h=i.appendChild(ft());n(i,h),u==null||u.remove()}j.nodes.end=i,p.before(i)}}),()=>{}},$t),yn(()=>{})}function nl(e,t){var r=void 0,n;Pa(()=>{r!==(r=t())&&(n&&(he(n),n=null),r&&(n=Ee(()=>{po(()=>r(e))})))})}function Ya(e){var t,r,n="";if(typeof e=="string"||typeof e=="number")n+=e;else if(typeof e=="object")if(Array.isArray(e)){var o=e.length;for(t=0;t<o;t++)e[t]&&(r=Ya(e[t]))&&(n&&(n+=" "),n+=r)}else for(r in e)e[r]&&(n&&(n+=" "),n+=r);return n}function ol(){for(var e,t,r=0,n="",o=arguments.length;r<o;r++)(e=arguments[r])&&(t=Ya(e))&&(n&&(n+=" "),n+=t);return n}function al(e){return typeof e=="object"?ol(e):e??""}const Ro=[...` 	
\r\f \v\uFEFF`];function il(e,t,r){var n=e==null?"":""+e;if(r){for(var o of Object.keys(r))if(r[o])n=n?n+" "+o:o;else if(n.length)for(var a=o.length,i=0;(i=n.indexOf(o,i))>=0;){var s=i+a;(i===0||Ro.includes(n[i-1]))&&(s===n.length||Ro.includes(n[s]))?n=(i===0?"":n.substring(0,i))+n.substring(s+1):i=s}}return n===""?null:n}function Fo(e,t=!1){var r=t?" !important;":";",n="";for(var o of Object.keys(e)){var a=e[o];a!=null&&a!==""&&(n+=" "+o+": "+a+r)}return n}function In(e){return e[0]!=="-"||e[1]!=="-"?e.toLowerCase():e}function sl(e,t){if(t){var r="",n,o;if(Array.isArray(t)?(n=t[0],o=t[1]):n=t,e){e=String(e).replaceAll(/\/\*.*?\*\//g,"").trim();var a=!1,i=0,s=!1,l=[];n&&l.push(...Object.keys(n).map(In)),o&&l.push(...Object.keys(o).map(In));var d=0,f=-1;const _=e.length;for(var p=0;p<_;p++){var u=e[p];if(s?u==="/"&&e[p-1]==="*"&&(s=!1):a?a===u&&(a=!1):u==="/"&&e[p+1]==="*"?s=!0:u==='"'||u==="'"?a=u:u==="("?i++:u===")"&&i--,!s&&a===!1&&i===0){if(u===":"&&f===-1)f=p;else if(u===";"||p===_-1){if(f!==-1){var h=In(e.substring(d,f).trim());if(!l.includes(h)){u!==";"&&p++;var b=e.substring(d,p).trim();r+=" "+b+";"}}d=p+1,f=-1}}}}return n&&(r+=Fo(n)),o&&(r+=Fo(o,!0)),r=r.trim(),r===""?null:r}return e==null?null:String(e)}function ir(e,t,r,n,o,a){var i=e[Vn];if(i!==r||i===void 0){var s=il(r,n,a);s==null?e.removeAttribute("class"):t?e.className=s:e.setAttribute("class",s),e[Vn]=r}else if(a&&o!==a)for(var l in a){var d=!!a[l];(o==null||d!==!!o[l])&&e.classList.toggle(l,d)}return a}function jn(e,t={},r,n){for(var o in r){var a=r[o];t[o]!==a&&(r[o]==null?e.style.removeProperty(o):e.style.setProperty(o,a,n))}}function ll(e,t,r,n){var o=e[Hn];if(o!==t){var a=sl(t,n);a==null?e.removeAttribute("style"):e.style.cssText=a,e[Hn]=t}else n&&(Array.isArray(n)?(jn(e,r==null?void 0:r[0],n[0]),jn(e,r==null?void 0:r[1],n[1],"important")):jn(e,r,n));return n}function bn(e,t,r=!1){if(e.multiple){if(t==null)return;if(!oo(t))return Xi();for(var n of e.options)n.selected=t.includes(Tr(n));return}for(n of e.options){var o=Tr(n);if(Ss(o,t)){n.selected=!0;return}}(!r||t!==void 0)&&(e.selectedIndex=-1)}function Ua(e){var t=new MutationObserver(()=>{"__value"in e&&bn(e,e.__value)});t.observe(e,{childList:!0,subtree:!0,attributes:!0,attributeFilter:["value"]}),yn(()=>{t.disconnect()})}function dl(e,t,r=t){var n=new WeakSet,o=!0;la(e,"change",a=>{var i=a?"[selected]":":checked",s;if(e.multiple)s=[].map.call(e.querySelectorAll(i),Tr);else{var l=e.querySelector(i)??e.querySelector("option:not([disabled])");s=l&&Tr(l)}r(s),e.__value=s,P!==null&&n.add(P)}),po(()=>{var a=t();if(e===document.activeElement){var i=P;if(n.has(i))return}if(bn(e,a,o),o&&a===void 0){var s=e.querySelector(":checked");s!==null&&(a=Tr(s),r(a))}e.__value=a,o=!1}),Ua(e)}function Tr(e){return"__value"in e?e.__value:e.value}const xr=Symbol("class"),_r=Symbol("style"),qa=Symbol("is custom element"),Ba=Symbol("is html"),ul=so?"input":"INPUT",cl=so?"option":"OPTION",fl=so?"select":"SELECT";function vl(e,t){t?e.hasAttribute("selected")||e.setAttribute("selected",""):e.removeAttribute("selected")}function U(e,t,r,n){var o=Wa(e);o[t]!==(o[t]=r)&&(t==="loading"&&(e[Ei]=r),r==null?e.removeAttribute(t):typeof r!="string"&&Ga(e).includes(t)?e[t]=r:e.setAttribute(t,r))}function pl(e,t,r,n,o=!1,a=!1){var i=Wa(e),s=i[qa],l=!i[Ba],d=t||{},f=e.nodeName===cl;for(var p in t)!(p in r)&&p[0]+p[1]!=="$$"&&(r[p]=null);r.class?r.class=al(r.class):r[xr]&&(r.class=null),r[_r]&&(r.style??(r.style=null));var u=Ga(e);if(e.nodeName===ul&&"type"in r&&("value"in r||"__value"in r)){var h=r.type;(h!==d.type||h===void 0&&e.hasAttribute("type"))&&(d.type=h,U(e,"type",h))}for(const y in r){let E=r[y];if(f&&y==="value"&&E==null){e.value=e.__value="",d[y]=E;continue}if(y==="class"){var b=e.namespaceURI==="http://www.w3.org/1999/xhtml";ir(e,b,E,n,t==null?void 0:t[xr],r[xr]),d[y]=E,d[xr]=r[xr];continue}if(y==="style"){ll(e,E,t==null?void 0:t[_r],r[_r]),d[y]=E,d[_r]=r[_r];continue}var _=d[y];if(!(E===_&&!(E===void 0&&e.hasAttribute(y)))){d[y]=E;var g=y[0]+y[1];if(g!=="$$")if(g==="on"){const A={},G="$$"+y;let H=y.slice(2);var w=Vs(H);if(Fs(H)&&(H=H.slice(0,-7),A.capture=!0),!w&&_){if(E!=null)continue;e.removeEventListener(H,d[G],A),d[G]=null}if(w)Bs(H,e,E),Ws([H]);else if(E!=null){let q=function(C){d[y].call(this,C)};var O=q;d[G]=za(H,e,q,A)}}else if(y==="style")U(e,y,E);else if(y==="autofocus")is(e,!!E);else if(!s&&(y==="__value"||y==="value"&&E!=null))e.value=e.__value=E;else if(y==="selected"&&f)vl(e,E);else{var S=y;l||(S=Ys(S));var T=S==="defaultValue"||S==="defaultChecked";if(E==null&&!s&&!T)if(i[y]=null,S==="value"||S==="checked"){let A=e;const G=t===void 0;if(S==="value"){let H=A.defaultValue;A.removeAttribute(S),A.defaultValue=H,A.value=A.__value=G?H:null}else{let H=A.defaultChecked;A.removeAttribute(S),A.defaultChecked=H,A.checked=G?H:!1}}else e.removeAttribute(y);else T||u.includes(S)&&(s||typeof E!="string")?(e[S]=E,S in i&&(i[S]=se)):typeof E!="function"&&U(e,S,E)}}}return d}function zo(e,t,r=[],n=[],o=[],a,i=!1,s=!1){da(o,r,n,l=>{var d=void 0,f={},p=e.nodeName===fl,u=!1;if(Pa(()=>{var b=t(...l.map(x)),_=pl(e,d,b,a,i,s);u&&p&&"value"in b&&bn(e,b.value);for(let w of Object.getOwnPropertySymbols(f))b[w]||he(f[w]);for(let w of Object.getOwnPropertySymbols(b)){var g=b[w];w.description===Qi&&(!d||g!==d[w])&&(f[w]&&he(f[w]),f[w]=Ee(()=>nl(e,()=>g))),_[w]=g}d=_}),p){var h=e;po(()=>{bn(h,d.value,!0),Ua(h)})}u=!0})}function Wa(e){return e[tn]??(e[tn]={[qa]:e.nodeName.includes("-"),[Ba]:e.namespaceURI===ta})}var Vo=new Map;function Ga(e){var t=e.getAttribute("is")||e.nodeName,r=Vo.get(t);if(r)return r;Vo.set(t,r=[]);for(var n,o=e,a=Element.prototype;a!==o;){n=Ko(o);for(var i in n)n[i].set&&i!=="innerHTML"&&i!=="textContent"&&i!=="innerText"&&r.push(i);o=ao(o)}return r}function hl(e,t,r=t){var n=new WeakSet;la(e,"input",async o=>{var a=o?e.defaultValue:e.value;if(a=On(e)?Rn(a):a,r(a),P!==null&&n.add(P),await Rs(),a!==(a=t())){var i=e.selectionStart,s=e.selectionEnd,l=e.value.length;if(e.value=a??"",s!==null){var d=e.value.length;i===s&&s===l&&d>l?(e.selectionStart=d,e.selectionEnd=d):(e.selectionStart=i,e.selectionEnd=Math.min(s,d))}}}),oe(t)==null&&e.value&&(r(On(e)?Rn(e.value):e.value),P!==null&&n.add(P)),kn(()=>{var o=t();if(e===document.activeElement){var a=P;if(n.has(a))return}On(e)&&o===Rn(e.value)||e.type==="date"&&!o&&!e.value||o!==e.value&&(e.value=o??"")})}function On(e){var t=e.type;return t==="number"||t==="range"}function Rn(e){return e===""?null:+e}function bl(e){return function(...t){var r=t[0];return r.preventDefault(),e==null?void 0:e.apply(this,t)}}function $n(e=!1){const t=J,r=t.l.u;if(!r)return;let n=()=>Pt(t.s);if(e){let o=0,a={};const i=nr(()=>{let s=!1;const l=t.s;for(const d in l)l[d]!==a[d]&&(a[d]=l[d],s=!0);return s&&o++,o});n=()=>x(i)}r.b.length&&Ts(()=>{Ho(t,n),Fn(r.b)}),Qn(()=>{const o=oe(()=>r.m.map(ki));return()=>{for(const a of o)typeof a=="function"&&a()}}),r.a.length&&Qn(()=>{Ho(t,n),Fn(r.a)})}function Ho(e,t){if(e.l.s)for(const r of e.l.s)x(r);t()}const gl={get(e,t){if(!e.exclude.includes(t))return x(e.version),t in e.special?e.special[t]():e.props[t]},set(e,t,r){if(!(t in e.special)){var n=j;try{Pe(e.parent_effect),e.special[t]=et({get[t](){return e.props[t]}},t,ea)}finally{Pe(n)}}return e.special[t](r),Co(e.version),!0},getOwnPropertyDescriptor(e,t){if(!e.exclude.includes(t)&&t in e.props)return{enumerable:!0,configurable:!0,value:e.props[t]}},deleteProperty(e,t){return e.exclude.includes(t)||(e.exclude.push(t),Co(e.version)),!0},has(e,t){return e.exclude.includes(t)?!1:t in e.props},ownKeys(e){return Reflect.ownKeys(e.props).filter(t=>!e.exclude.includes(t))}};function K(e,t){return new Proxy({props:e,exclude:t,special:{},version:St(0),parent_effect:j},gl)}const ml={get(e,t){let r=e.props.length;for(;r--;){let n=e.props[r];if(gr(n)&&(n=n()),typeof n=="object"&&n!==null&&t in n)return n[t]}},set(e,t,r){let n=e.props.length;for(;n--;){let o=e.props[n];gr(o)&&(o=o());const a=yt(o,t);if(a&&a.set)return a.set(r),!0}return!1},getOwnPropertyDescriptor(e,t){let r=e.props.length;for(;r--;){let n=e.props[r];if(gr(n)&&(n=n()),typeof n=="object"&&n!==null&&t in n){const o=yt(n,t);return o&&!o.configurable&&(o.configurable=!0),o}}},has(e,t){if(t===ct||t===Xo)return!1;for(let r of e.props)if(gr(r)&&(r=r()),r!=null&&t in r)return!0;return!1},ownKeys(e){const t=[];for(let r of e.props)if(gr(r)&&(r=r()),!!r){for(const n in r)t.includes(n)||t.push(n);for(const n of Object.getOwnPropertySymbols(r))t.includes(n)||t.push(n)}return t}};function Z(...e){return new Proxy({props:e},ml)}function et(e,t,r,n){var O;var o=!dr||(r&Ui)!==0,a=(r&qi)!==0,i=(r&Bi)!==0,s=n,l=!0,d=void 0,f=()=>i&&o?(d??(d=nr(n)),x(d)):(l&&(l=!1,s=i?oe(n):n),s);let p;if(a){var u=ct in e||Xo in e;p=((O=yt(e,t))==null?void 0:O.set)??(u&&t in e?y=>e[t]=y:void 0)}var h,b=!1;a?[h,b]=as(()=>e[t]):h=e[t],h===void 0&&n!==void 0&&(h=f(),p&&(o&&Li(),p(h)));var _;if(o?_=()=>{var y=e[t];return y===void 0?f():(l=!0,y)}:_=()=>{var y=e[t];return y!==void 0&&(s=void 0),y===void 0?s:y},o&&(r&ea)===0)return _;if(p){var g=e.$$legacy;return(function(y,E){return arguments.length>0?((!o||!E||g||b)&&p(E?_():y),y):_()})}var w=!1,S=((r&Yi)!==0?nr:wn)(()=>(w=!1,_()));a&&x(S);var T=j;return(function(y,E){if(arguments.length>0){const A=E?x(S):o&&a?Bt(y):y;return D(S,A),w=!0,s!==void 0&&(s=A),y}return pt&&w||(T.f&Le)!==0?S.v:x(S)})}function xl(e){J===null&&Pi(),dr&&J.l!==null?_l(J).m.push(e):Qn(()=>{const t=oe(e);if(typeof t=="function")return t})}function _l(e){var t=e.l;return t.u??(t.u={a:[],b:[],m:[]})}const wl="5";var Wo;typeof window<"u"&&((Wo=window.__svelte??(window.__svelte={})).v??(Wo.v=new Set)).add(wl);rs();/**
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
 */const yl={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":2,"stroke-linecap":"round","stroke-linejoin":"round"};/**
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
 */const kl=e=>{for(const t in e)if(t.startsWith("aria-")||t==="role"||t==="title")return!0;return!1};/**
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
 */const Yo=(...e)=>e.filter((t,r,n)=>!!t&&t.trim()!==""&&n.indexOf(t)===r).join(" ").trim();var $l=Qs("<svg><!><!></svg>");function X(e,t){const r=K(t,["children","$$slots","$$events","$$legacy"]),n=K(r,["name","color","size","strokeWidth","absoluteStrokeWidth","iconNode"]);zr(t,!1);let o=et(t,"name",8,void 0),a=et(t,"color",8,"currentColor"),i=et(t,"size",8,24),s=et(t,"strokeWidth",8,2),l=et(t,"absoluteStrokeWidth",8,!1),d=et(t,"iconNode",24,()=>[]);$n();var f=$l();zo(f,(h,b,_)=>({...yl,...h,...n,width:i(),height:i(),stroke:a(),"stroke-width":b,class:_}),[()=>kl(n)?void 0:{"aria-hidden":"true"},()=>(Pt(l()),Pt(s()),Pt(i()),oe(()=>l()?Number(s())*24/Number(i()):s())),()=>(Pt(Yo),Pt(o()),Pt(r),oe(()=>Yo("lucide-icon","lucide",o()?`lucide-${o()}`:"",r.class)))]);var p=v(f);vr(p,1,d,fr,(h,b)=>{var _=gs(()=>$i(x(b),2));let g=()=>x(_)[0],w=()=>x(_)[1];var S=W(),T=F(S);rl(T,g,!0,(O,y)=>{zo(O,()=>({...w()}))}),k(h,S)});var u=m(p);Q(u,t,"default",{}),k(e,f),Vr()}function Sl(e,t){const r=K(t,["children","$$slots","$$events","$$legacy"]);/**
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
 */const n=[["path",{d:"M5 12h14"}],["path",{d:"m12 5 7 7-7 7"}]];X(e,Z({name:"arrow-right"},()=>r,{get iconNode(){return n},children:(o,a)=>{var i=W(),s=F(i);Q(s,t,"default",{}),k(o,i)},$$slots:{default:!0}}))}function El(e,t){const r=K(t,["children","$$slots","$$events","$$legacy"]);/**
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
 */const n=[["path",{d:"m6 9 6 6 6-6"}]];X(e,Z({name:"chevron-down"},()=>r,{get iconNode(){return n},children:(o,a)=>{var i=W(),s=F(i);Q(s,t,"default",{}),k(o,i)},$$slots:{default:!0}}))}function Pl(e,t){const r=K(t,["children","$$slots","$$events","$$legacy"]);/**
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
 */const n=[["circle",{cx:"12",cy:"12",r:"10"}],["line",{x1:"12",x2:"12",y1:"8",y2:"12"}],["line",{x1:"12",x2:"12.01",y1:"16",y2:"16"}]];X(e,Z({name:"circle-alert"},()=>r,{get iconNode(){return n},children:(o,a)=>{var i=W(),s=F(i);Q(s,t,"default",{}),k(o,i)},$$slots:{default:!0}}))}function ln(e,t){const r=K(t,["children","$$slots","$$events","$$legacy"]);/**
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
 */const n=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"m9 12 2 2 4-4"}]];X(e,Z({name:"circle-check"},()=>r,{get iconNode(){return n},children:(o,a)=>{var i=W(),s=F(i);Q(s,t,"default",{}),k(o,i)},$$slots:{default:!0}}))}function Ml(e,t){const r=K(t,["children","$$slots","$$events","$$legacy"]);/**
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
 */const n=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"}],["path",{d:"M12 17h.01"}]];X(e,Z({name:"circle-question-mark"},()=>r,{get iconNode(){return n},children:(o,a)=>{var i=W(),s=F(i);Q(s,t,"default",{}),k(o,i)},$$slots:{default:!0}}))}function Tl(e,t){const r=K(t,["children","$$slots","$$events","$$legacy"]);/**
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
 */const n=[["path",{d:"M11 14h10"}],["path",{d:"M16 4h2a2 2 0 0 1 2 2v1.344"}],["path",{d:"m17 18 4-4-4-4"}],["path",{d:"M8 4H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 1.793-1.113"}],["rect",{x:"8",y:"2",width:"8",height:"4",rx:"1"}]];X(e,Z({name:"clipboard-paste"},()=>r,{get iconNode(){return n},children:(o,a)=>{var i=W(),s=F(i);Q(s,t,"default",{}),k(o,i)},$$slots:{default:!0}}))}function Al(e,t){const r=K(t,["children","$$slots","$$events","$$legacy"]);/**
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
 */const n=[["rect",{width:"8",height:"4",x:"8",y:"2",rx:"1",ry:"1"}],["path",{d:"M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"}]];X(e,Z({name:"clipboard"},()=>r,{get iconNode(){return n},children:(o,a)=>{var i=W(),s=F(i);Q(s,t,"default",{}),k(o,i)},$$slots:{default:!0}}))}function Cl(e,t){const r=K(t,["children","$$slots","$$events","$$legacy"]);/**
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
 */const n=[["path",{d:"M12 20v2"}],["path",{d:"M12 2v2"}],["path",{d:"M17 20v2"}],["path",{d:"M17 2v2"}],["path",{d:"M2 12h2"}],["path",{d:"M2 17h2"}],["path",{d:"M2 7h2"}],["path",{d:"M20 12h2"}],["path",{d:"M20 17h2"}],["path",{d:"M20 7h2"}],["path",{d:"M7 20v2"}],["path",{d:"M7 2v2"}],["rect",{x:"4",y:"4",width:"16",height:"16",rx:"2"}],["rect",{x:"8",y:"8",width:"8",height:"8",rx:"1"}]];X(e,Z({name:"cpu"},()=>r,{get iconNode(){return n},children:(o,a)=>{var i=W(),s=F(i);Q(s,t,"default",{}),k(o,i)},$$slots:{default:!0}}))}function Dr(e,t){const r=K(t,["children","$$slots","$$events","$$legacy"]);/**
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
 */const n=[["path",{d:"M12 15V3"}],["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"}],["path",{d:"m7 10 5 5 5-5"}]];X(e,Z({name:"download"},()=>r,{get iconNode(){return n},children:(o,a)=>{var i=W(),s=F(i);Q(s,t,"default",{}),k(o,i)},$$slots:{default:!0}}))}function to(e,t){const r=K(t,["children","$$slots","$$events","$$legacy"]);/**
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
 */const n=[["path",{d:"M15 3h6v6"}],["path",{d:"M10 14 21 3"}],["path",{d:"M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"}]];X(e,Z({name:"external-link"},()=>r,{get iconNode(){return n},children:(o,a)=>{var i=W(),s=F(i);Q(s,t,"default",{}),k(o,i)},$$slots:{default:!0}}))}function Dl(e,t){const r=K(t,["children","$$slots","$$events","$$legacy"]);/**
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
 */const n=[["path",{d:"M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z"}],["path",{d:"M14 2v5a1 1 0 0 0 1 1h5"}],["path",{d:"M10 9H8"}],["path",{d:"M16 13H8"}],["path",{d:"M16 17H8"}]];X(e,Z({name:"file-text"},()=>r,{get iconNode(){return n},children:(o,a)=>{var i=W(),s=F(i);Q(s,t,"default",{}),k(o,i)},$$slots:{default:!0}}))}function Nl(e,t){const r=K(t,["children","$$slots","$$events","$$legacy"]);/**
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
 */const n=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"}],["path",{d:"M2 12h20"}]];X(e,Z({name:"globe"},()=>r,{get iconNode(){return n},children:(o,a)=>{var i=W(),s=F(i);Q(s,t,"default",{}),k(o,i)},$$slots:{default:!0}}))}function Ll(e,t){const r=K(t,["children","$$slots","$$events","$$legacy"]);/**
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
 */const n=[["path",{d:"M6 16c5 0 7-8 12-8a4 4 0 0 1 0 8c-5 0-7-8-12-8a4 4 0 1 0 0 8"}]];X(e,Z({name:"infinity"},()=>r,{get iconNode(){return n},children:(o,a)=>{var i=W(),s=F(i);Q(s,t,"default",{}),k(o,i)},$$slots:{default:!0}}))}function Il(e,t){const r=K(t,["children","$$slots","$$events","$$legacy"]);/**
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
 */const n=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M12 16v-4"}],["path",{d:"M12 8h.01"}]];X(e,Z({name:"info"},()=>r,{get iconNode(){return n},children:(o,a)=>{var i=W(),s=F(i);Q(s,t,"default",{}),k(o,i)},$$slots:{default:!0}}))}function Uo(e,t){const r=K(t,["children","$$slots","$$events","$$legacy"]);/**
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
 */const n=[["path",{d:"M21 12a9 9 0 1 1-6.219-8.56"}]];X(e,Z({name:"loader-circle"},()=>r,{get iconNode(){return n},children:(o,a)=>{var i=W(),s=F(i);Q(s,t,"default",{}),k(o,i)},$$slots:{default:!0}}))}function Ka(e,t){const r=K(t,["children","$$slots","$$events","$$legacy"]);/**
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
 */const n=[["rect",{width:"18",height:"11",x:"3",y:"11",rx:"2",ry:"2"}],["path",{d:"M7 11V7a5 5 0 0 1 10 0v4"}]];X(e,Z({name:"lock"},()=>r,{get iconNode(){return n},children:(o,a)=>{var i=W(),s=F(i);Q(s,t,"default",{}),k(o,i)},$$slots:{default:!0}}))}function jl(e,t){const r=K(t,["children","$$slots","$$events","$$legacy"]);/**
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
 */const n=[["path",{d:"m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7"}],["rect",{x:"2",y:"4",width:"20",height:"16",rx:"2"}]];X(e,Z({name:"mail"},()=>r,{get iconNode(){return n},children:(o,a)=>{var i=W(),s=F(i);Q(s,t,"default",{}),k(o,i)},$$slots:{default:!0}}))}function Ol(e,t){const r=K(t,["children","$$slots","$$events","$$legacy"]);/**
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
 */const n=[["path",{d:"M4 5h16"}],["path",{d:"M4 12h16"}],["path",{d:"M4 19h16"}]];X(e,Z({name:"menu"},()=>r,{get iconNode(){return n},children:(o,a)=>{var i=W(),s=F(i);Q(s,t,"default",{}),k(o,i)},$$slots:{default:!0}}))}function Qa(e,t){const r=K(t,["children","$$slots","$$events","$$legacy"]);/**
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
 */const n=[["path",{d:"M9 18V5l12-2v13"}],["circle",{cx:"6",cy:"18",r:"3"}],["circle",{cx:"18",cy:"16",r:"3"}]];X(e,Z({name:"music"},()=>r,{get iconNode(){return n},children:(o,a)=>{var i=W(),s=F(i);Q(s,t,"default",{}),k(o,i)},$$slots:{default:!0}}))}function Za(e,t){const r=K(t,["children","$$slots","$$events","$$legacy"]);/**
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
 */const n=[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"}],["path",{d:"M12 8v4"}],["path",{d:"M12 16h.01"}]];X(e,Z({name:"shield-alert"},()=>r,{get iconNode(){return n},children:(o,a)=>{var i=W(),s=F(i);Q(s,t,"default",{}),k(o,i)},$$slots:{default:!0}}))}function Sn(e,t){const r=K(t,["children","$$slots","$$events","$$legacy"]);/**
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
 */const n=[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"}],["path",{d:"m9 12 2 2 4-4"}]];X(e,Z({name:"shield-check"},()=>r,{get iconNode(){return n},children:(o,a)=>{var i=W(),s=F(i);Q(s,t,"default",{}),k(o,i)},$$slots:{default:!0}}))}function Xa(e,t){const r=K(t,["children","$$slots","$$events","$$legacy"]);/**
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
 */const n=[["rect",{width:"14",height:"20",x:"5",y:"2",rx:"2",ry:"2"}],["path",{d:"M12 18h.01"}]];X(e,Z({name:"smartphone"},()=>r,{get iconNode(){return n},children:(o,a)=>{var i=W(),s=F(i);Q(s,t,"default",{}),k(o,i)},$$slots:{default:!0}}))}function Et(e,t){const r=K(t,["children","$$slots","$$events","$$legacy"]);/**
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
 */const n=[["path",{d:"M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z"}],["path",{d:"M20 2v4"}],["path",{d:"M22 4h-4"}],["circle",{cx:"4",cy:"20",r:"2"}]];X(e,Z({name:"sparkles"},()=>r,{get iconNode(){return n},children:(o,a)=>{var i=W(),s=F(i);Q(s,t,"default",{}),k(o,i)},$$slots:{default:!0}}))}function Rl(e,t){const r=K(t,["children","$$slots","$$events","$$legacy"]);/**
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
 */const n=[["path",{d:"m16 13 5.223 3.482a.5.5 0 0 0 .777-.416V7.87a.5.5 0 0 0-.752-.432L16 10.5"}],["rect",{x:"2",y:"6",width:"14",height:"12",rx:"2"}]];X(e,Z({name:"video"},()=>r,{get iconNode(){return n},children:(o,a)=>{var i=W(),s=F(i);Q(s,t,"default",{}),k(o,i)},$$slots:{default:!0}}))}function mo(e,t){const r=K(t,["children","$$slots","$$events","$$legacy"]);/**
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
 */const n=[["path",{d:"M18 6 6 18"}],["path",{d:"m6 6 12 12"}]];X(e,Z({name:"x"},()=>r,{get iconNode(){return n},children:(o,a)=>{var i=W(),s=F(i);Q(s,t,"default",{}),k(o,i)},$$slots:{default:!0}}))}function xo(e,t){const r=K(t,["children","$$slots","$$events","$$legacy"]);/**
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
 */const n=[["path",{d:"M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z"}]];X(e,Z({name:"zap"},()=>r,{get iconNode(){return n},children:(o,a)=>{var i=W(),s=F(i);Q(s,t,"default",{}),k(o,i)},$$slots:{default:!0}}))}var Fl=I('<div class="lg:hidden px-4 pt-2 pb-6 space-y-2 bg-slate-950/95 border-b border-slate-800"><a class="block px-4 py-3 rounded-lg text-base font-medium text-slate-200 hover:bg-slate-900 hover:text-white">YouTube to MP3 Converter</a> <a class="block px-4 py-3 rounded-lg text-base font-medium text-slate-200 hover:bg-slate-900 hover:text-white">YouTube to MP4 Converter</a> <a class="block px-4 py-3 rounded-lg text-base font-medium text-slate-200 hover:bg-slate-900 hover:text-white">YouTube Shorts Downloader</a> <a class="block px-4 py-3 rounded-lg text-base font-medium text-slate-200 hover:bg-slate-900 hover:text-white">YouTube Video Downloader</a> <a class="block px-4 py-3 rounded-lg text-base font-medium text-slate-200 hover:bg-slate-900 hover:text-white">TikTok Downloader (No Watermark)</a> <a class="block px-4 py-3 rounded-lg text-base font-medium text-slate-200 hover:bg-slate-900 hover:text-white">Instagram Reels Downloader</a> <a class="block px-4 py-3 rounded-lg text-base font-medium text-slate-200 hover:bg-slate-900 hover:text-white">Facebook Video Downloader</a> <a class="block px-4 py-3 rounded-lg text-base font-medium text-slate-200 hover:bg-slate-900 hover:text-white">Pinterest Video Downloader</a> <a class="block px-4 py-3 rounded-lg text-base font-medium text-slate-200 hover:bg-slate-900 hover:text-white">LinkedIn Video Downloader</a> <a class="block px-4 py-3 rounded-lg text-base font-medium text-slate-200 hover:bg-slate-900 hover:text-white">Download Guide</a> <a href="https://microsoftedge.microsoft.com/addons/detail/linksave-video-audio-/ipneiigdjchdffpkailbdajdihcpgigd" target="_blank" rel="noopener noreferrer" class="block px-4 py-3 rounded-lg text-base font-semibold text-blue-400 hover:bg-slate-900">Edge Extension (Free)</a> <a class="block px-4 py-3 rounded-lg text-base font-medium text-slate-200 hover:bg-slate-900 hover:text-white">About Us</a> <a class="block px-4 py-3 rounded-lg text-base font-medium text-slate-200 hover:bg-slate-900 hover:text-white">Contact Us</a> <a class="block px-4 py-3 rounded-lg text-base font-medium text-slate-200 hover:bg-slate-900 hover:text-white">Privacy Policy</a> <a class="block px-4 py-3 rounded-lg text-base font-medium text-slate-200 hover:bg-slate-900 hover:text-white">Terms of Service</a> <div class="pt-2"><button class="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-blue-600 text-white font-semibold shadow-lg shadow-blue-500/25"><!> <span>Save Video Now</span></button></div></div>'),zl=I('<header class="sticky top-0 z-50 backdrop-blur-xl bg-slate-950/80 border-b border-slate-800/80"><div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"><div class="flex items-center justify-between h-16"><a class="flex items-center gap-3 group text-left focus:outline-none"><div class="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-600 via-indigo-600 to-purple-500 p-0.5 shadow-lg shadow-blue-500/20 group-hover:shadow-blue-500/40 transition-all duration-300"><div class="w-full h-full bg-slate-950 rounded-[10px] flex items-center justify-center"><!></div></div> <div><span class="text-xl font-extrabold tracking-tight bg-gradient-to-r from-white via-slate-100 to-blue-400 bg-clip-text text-transparent">LinkSave</span> <span class="block text-[10px] font-semibold text-blue-400/90 tracking-wider uppercase -mt-1">Video Converter</span></div></a> <nav class="hidden lg:flex items-center gap-1 xl:gap-2"><a class="px-3 py-2 text-xs font-semibold text-slate-300 hover:text-white hover:bg-slate-900/80 rounded-lg transition-colors">YouTube to MP3</a> <a class="px-3 py-2 text-xs font-semibold text-slate-300 hover:text-white hover:bg-slate-900/80 rounded-lg transition-colors">YouTube to MP4</a> <a class="px-3 py-2 text-xs font-semibold text-slate-300 hover:text-white hover:bg-slate-900/80 rounded-lg transition-colors">YouTube Shorts</a> <a class="px-3 py-2 text-xs font-semibold text-slate-300 hover:text-white hover:bg-slate-900/80 rounded-lg transition-colors">Video Downloader</a> <a class="px-3 py-2 text-xs font-semibold text-slate-300 hover:text-white hover:bg-slate-900/80 rounded-lg transition-colors">TikTok</a> <a class="px-3 py-2 text-xs font-semibold text-slate-300 hover:text-white hover:bg-slate-900/80 rounded-lg transition-colors">Reels</a> <button class="px-3 py-2 text-xs font-semibold text-slate-300 hover:text-white hover:bg-slate-900/80 rounded-lg transition-colors cursor-pointer">All Converters</button> <a href="https://microsoftedge.microsoft.com/addons/detail/linksave-video-audio-/ipneiigdjchdffpkailbdajdihcpgigd" target="_blank" rel="noopener noreferrer" class="px-3 py-2 text-xs font-semibold text-blue-400 hover:text-blue-300 hover:bg-blue-500/10 rounded-lg transition-colors flex items-center gap-1"><span>Edge Add-on</span></a></nav> <div class="hidden sm:flex items-center gap-3"><button class="relative inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-semibold text-xs sm:text-sm shadow-md shadow-blue-500/20 hover:shadow-lg hover:shadow-blue-500/30 hover:from-blue-500 hover:to-indigo-500 transition-all duration-200 cursor-pointer"><!> <span>Convert Video</span></button></div> <div class="flex md:hidden"><button class="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-900 focus:outline-none" aria-label="Toggle menu"><!></button></div></div></div> <!></header>');function Vl(e,t){zr(t,!1);let r=we(!1);const n="/".endsWith("/")?"/":"//";function o(ae){D(r,!1);const Me=document.getElementById(ae);Me&&Me.scrollIntoView({behavior:"smooth"})}$n();var a=zl(),i=v(a),s=v(i),l=v(s),d=v(l),f=v(d),p=v(f);Dr(p,{class:"w-5 h-5 text-blue-400 group-hover:scale-110 transition-transform duration-300"});var u=m(l,2),h=v(u),b=m(h,2),_=m(b,2),g=m(_,2),w=m(g,2),S=m(w,2),T=m(S,2),O=m(u,2),y=v(O),E=v(y);Et(E,{class:"w-4 h-4"});var A=m(O,2),G=v(A),H=v(G);{var q=ae=>{mo(ae,{class:"w-6 h-6"})},C=ae=>{Ol(ae,{class:"w-6 h-6"})};le(H,ae=>{x(r)?ae(q):ae(C,-1)})}var z=m(i,2);{var be=ae=>{var Me=Fl(),Ue=v(Me),Ie=m(Ue,2),Ze=m(Ie,2),ve=m(Ze,2),at=m(ve,2),qr=m(at,2),Br=m(qr,2),Wr=m(Br,2),pr=m(Wr,2),Gr=m(pr,2),Kr=m(Gr,4),Qr=m(Kr,2),Zr=m(Qr,2),hr=m(Zr,2),Vt=m(hr,2),Xr=v(Vt),br=v(Xr);Et(br,{class:"w-4 h-4"}),ge(()=>{U(Ue,"href",`${n??""}youtube-to-mp3/`),U(Ie,"href",`${n??""}youtube-to-mp4/`),U(Ze,"href",`${n??""}youtube-shorts-downloader/`),U(ve,"href",`${n??""}youtube-video-downloader/`),U(at,"href",`${n??""}tiktok-video-downloader-no-watermark/`),U(qr,"href",`${n??""}instagram-reels-downloader/`),U(Br,"href",`${n??""}facebook-video-downloader/`),U(Wr,"href",`${n??""}pinterest-video-downloader/`),U(pr,"href",`${n??""}linkedin-video-downloader/`),U(Gr,"href",`${n??""}how-to-download-youtube-videos/`),U(Kr,"href",`${n??""}about/`),U(Qr,"href",`${n??""}contact/`),U(Zr,"href",`${n??""}privacy-policy/`),U(hr,"href",`${n??""}terms/`)}),me("click",Xr,()=>{D(r,!1),o("downloader")}),k(ae,Me)};le(z,ae=>{x(r)&&ae(be)})}ge(()=>{U(l,"href",n),U(h,"href",`${n??""}youtube-to-mp3/`),U(b,"href",`${n??""}youtube-to-mp4/`),U(_,"href",`${n??""}youtube-shorts-downloader/`),U(g,"href",`${n??""}youtube-video-downloader/`),U(w,"href",`${n??""}tiktok-video-downloader-no-watermark/`),U(S,"href",`${n??""}instagram-reels-downloader/`)}),me("click",T,()=>o("platforms")),me("click",y,()=>o("downloader")),me("click",G,()=>D(r,!x(r))),k(e,a),Vr()}const dn={apiUrl:"https://linksave-qe4q.onrender.com".replace(/\/+$/,""),affiliate:{vpn:{enabled:!0,badge:"Recommended for HD Media & Privacy",title:"Fast & Anonymous Video Downloads",subtitle:"Bypass video geo-restrictions on YouTube & TikTok while preventing ISP download throttling.",discount:"72% OFF + 3 Mo Free",url:"https://go.nordvpn.net/aff_c?offer_id=15&aff_id=105436"}}};var Hl=I('<button type="button" aria-label="Clear URL" class="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition cursor-pointer"><!></button>'),Yl=I('<button type="button" class="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold transition cursor-pointer"><!> <span>Paste</span></button>'),Ul=I("<!> <span>Fetching...</span>",1),ql=I("<!> <span>Convert</span>",1),Bl=I("<option> </option>"),Wl=I('<div role="alert" class="p-3.5 rounded-xl bg-red-500/10 border border-red-500/30 text-red-200 text-xs sm:text-sm flex items-start gap-2.5 text-left"><!> <span> </span></div>'),Gl=I('<img class="w-full sm:w-40 h-28 object-cover rounded-xl border border-slate-800 shrink-0"/>'),Kl=I('<span class="px-2 py-0.5 rounded-md bg-slate-800 text-slate-300 font-semibold"> </span>'),Ql=I("<span> </span>"),Zl=I("<!> <span>Downloading...</span>",1),Xl=I("<!> <span> </span>",1),Jl=I('<div class="p-4 rounded-2xl bg-slate-950/80 border border-slate-800 flex flex-col sm:flex-row items-center gap-4 text-left animate-fade-in"><!> <div class="flex-1 min-w-0 w-full space-y-1.5"><h3 class="text-sm sm:text-base font-bold text-white line-clamp-2"> </h3> <div class="flex flex-wrap items-center gap-2 text-[11px] text-slate-400"><!> <!> <span> </span></div></div> <button type="button" class="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 disabled:opacity-60 text-white font-bold text-xs sm:text-sm shadow-lg shadow-emerald-600/25 active:scale-95 transition shrink-0 cursor-pointer"><!></button></div>'),ed=I('<div class="mt-3 p-3 rounded-xl bg-slate-900 border border-slate-700/80 text-xs text-slate-300 flex items-start gap-2.5 animate-fade-in"><span class="text-emerald-400 text-base leading-none">📱</span> <div><span class="font-semibold text-white">How to Install:</span> Tap your browser menu (or the <strong class="text-white">Share</strong> button in Safari), then select <strong class="text-emerald-400">"Add to Home Screen"</strong>.</div></div>'),td=I('<div class="mt-3 p-4 sm:p-5 rounded-2xl bg-black/70 border border-slate-800 shadow-xl text-left transition-all"><div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3"><h3 class="text-white font-bold text-sm sm:text-base tracking-tight">Install LinkSave as App (<span class="text-emerald-400">&lt;1mb</span> size only)</h3> <button type="button" class="inline-flex items-center justify-center px-4 py-2 rounded-xl bg-[#16a34a] hover:bg-[#15803d] active:scale-95 text-white font-bold text-xs sm:text-sm shadow-md shadow-emerald-900/30 transition-all cursor-pointer shrink-0">Add to Home Screen</button></div> <div class="border-t border-slate-800/80 my-3"></div> <p class="text-slate-400 text-xs sm:text-sm leading-relaxed">Install LinkSave on your device for instant access, a full-screen experience, and faster loading times without opening your browser.</p> <!></div>'),rd=I('<div class="mt-3 p-4 sm:p-5 rounded-2xl bg-gradient-to-r from-blue-950/70 via-slate-900/90 to-indigo-950/70 border border-blue-500/40 shadow-xl text-left transition-all"><div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3"><div class="flex items-center gap-3"><div class="w-10 h-10 rounded-xl bg-blue-500/20 border border-blue-400/30 flex items-center justify-center shrink-0"><svg class="w-5 h-5 text-blue-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="7 10 12 15 17 10"></polyline><line x1="12" x2="12" y1="15" y2="3"></line></svg></div> <div><span class="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-blue-500/20 text-blue-300 text-[10px] font-bold uppercase tracking-wider mb-1">Detected Microsoft Edge</span> <h3 class="text-white font-bold text-sm sm:text-base tracking-tight">Download Videos with 1-Click using LinkSave Extension</h3></div></div> <a href="https://microsoftedge.microsoft.com/addons/detail/linksave-video-audio-/ipneiigdjchdffpkailbdajdihcpgigd" target="_blank" rel="noopener noreferrer" class="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 active:scale-95 text-white font-bold text-xs sm:text-sm shadow-md shadow-blue-600/30 transition-all cursor-pointer shrink-0"><span>Get on Edge Add-ons</span> <svg class="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg></a></div> <div class="border-t border-slate-800/80 my-3"></div> <p class="text-slate-400 text-xs sm:text-sm leading-relaxed">Adds a native "Download" button right on YouTube and Instagram videos so you never have to copy-paste URLs.</p></div>'),nd=I('<section id="downloader" class="relative max-w-4xl mx-auto px-0 sm:px-4 pt-3 sm:pt-6 pb-6 sm:pb-12 w-full"><div class="absolute -inset-1 bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 rounded-3xl blur-2xl opacity-25"></div> <div class="relative bg-slate-900/90 border border-slate-800/90 rounded-2xl sm:rounded-3xl p-3.5 sm:p-8 md:p-10 shadow-2xl backdrop-blur-xl w-full"><div class="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 mb-4 pb-3 border-b border-slate-800/80"><div class="flex items-center gap-2.5 text-left"><div class="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-gradient-to-tr from-blue-600 to-indigo-600 flex items-center justify-center shadow-md shadow-blue-500/20 shrink-0"><!></div> <div><h2 class="text-sm sm:text-lg font-extrabold text-white leading-tight flex flex-wrap items-center gap-2"><span>LinkSave Converter</span> <span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-[10px] font-bold"><span class="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span> <span>Native Engine</span></span></h2> <p class="text-[11px] sm:text-xs text-slate-400">Paste any public video link to convert to MP3 or HD MP4</p></div></div></div> <div class="space-y-4 animate-fade-in"><form class="space-y-3"><div class="flex flex-col sm:flex-row gap-2.5"><div class="relative flex-1 flex items-center"><input type="url" placeholder="Paste video URL here (YouTube, TikTok, Instagram, Facebook...)" aria-label="Video URL" required="" class="w-full h-12 sm:h-14 pl-4 pr-20 rounded-xl bg-slate-950/90 border border-slate-700/80 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/30 text-sm sm:text-base text-white placeholder-slate-500 outline-none transition"/> <div class="absolute right-2 flex items-center gap-1"><!></div></div> <button type="submit" class="h-12 sm:h-14 px-6 sm:px-8 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 disabled:opacity-60 text-white font-bold text-sm sm:text-base shadow-lg shadow-blue-600/25 active:scale-[0.99] transition flex items-center justify-center gap-2 cursor-pointer shrink-0"><!></button></div> <div class="grid grid-cols-1 sm:grid-cols-2 gap-3"><div class="grid grid-cols-2 gap-2 p-1 rounded-xl bg-slate-950/80 border border-slate-800"><button type="button"><!> <span>MP4 Video</span></button> <button type="button"><!> <span>MP3 Audio</span></button></div> <select aria-label="Select quality" class="h-10 sm:h-auto px-3 py-2 rounded-xl bg-slate-950/80 border border-slate-800 text-xs sm:text-sm font-semibold text-slate-200 focus:border-blue-500 outline-none cursor-pointer"></select></div></form> <!> <!> <!> <!></div> <div class="mt-4 pt-3 border-t border-slate-800/60 text-center flex items-center justify-center gap-2 text-[10px] sm:text-[11px] text-slate-400"><!> <span>Notice: Please only download media you own or have explicit authorization to download.</span></div></div></section>');function Ja(e,t){zr(t,!1);const r=we();let n=et(t,"defaultFormat",8,"mp4");const o=dn.apiUrl;let a=we(""),i=we(n()),s=we(n()==="mp3"?"320":"1080"),l=we(!1),d=we(!1),f=we(""),p=we(null),u=null,h=we(!1),b=we(!1),_=we(!1);const g=[{value:"2160",label:"4K Ultra HD (2160p)"},{value:"1080",label:"1080p Full HD"},{value:"720",label:"720p HD"},{value:"480",label:"480p SD"},{value:"360",label:"360p Light"}],w=[{value:"320",label:"320 kbps (Studio)"},{value:"256",label:"256 kbps (High)"},{value:"192",label:"192 kbps (Standard)"},{value:"128",label:"128 kbps (Compact)"}];function S($){D(i,$),D(s,$==="mp3"?"320":"1080")}function T($){if(!$||$<=0)return"";const M=Math.floor($/3600),Y=Math.floor($%3600/60),te=Math.floor($%60);return M>0?`${M}:${String(Y).padStart(2,"0")}:${String(te).padStart(2,"0")}`:`${Y}:${String(te).padStart(2,"0")}`}async function O(){try{const $=await navigator.clipboard.readText();$&&(D(a,$.trim()),D(f,""))}catch{D(f,"Clipboard permission denied. Please paste the link manually (Ctrl+V).")}}function y(){D(a,""),D(p,null),D(f,"")}async function E(){D(f,""),D(p,null);const $=x(a).trim();if(!/^https?:\/\/[^\s]+/i.test($)){D(f,"Please paste a valid video URL starting with https:// or http://.");return}D(l,!0);const M=new AbortController,Y=setTimeout(()=>M.abort(),22e3);try{const te=await fetch(`${o}/api/info?url=${encodeURIComponent($)}`,{signal:M.signal}),ce=await te.json().catch(()=>({}));if(!te.ok)throw new Error(ce.error||`Server returned ${te.status}`);D(p,ce)}catch(te){(te==null?void 0:te.name)==="AbortError"?D(f,"Request timed out. Please try again."):D(f,(te==null?void 0:te.message)||"Unable to reach the converter API. Please try again shortly.")}finally{clearTimeout(Y),D(l,!1)}}async function A(){var $;if(!(!x(r)||x(d))){D(d,!0),D(f,"");try{const M=await fetch(x(r));if(!M.ok){const En=await M.json().catch(()=>({}));throw new Error(En.error||`Download failed (${M.status})`)}const Y=await M.blob(),ce=(M.headers.get("content-disposition")||"").match(/filename="([^"]+)"/i),it=`${((($=x(p))==null?void 0:$.title)||"linksave-media").replace(/[^\w\s.-]/g,"").slice(0,60)||"linksave-media"}.${x(i)}`,Te=ce?ce[1]:it,Ht=URL.createObjectURL(Y),ht=document.createElement("a");ht.href=Ht,ht.download=Te,document.body.appendChild(ht),ht.click(),ht.remove(),setTimeout(()=>URL.revokeObjectURL(Ht),1e3)}catch(M){D(f,(M==null?void 0:M.message)||"Failed to download file. Please try again.")}finally{D(d,!1)}}}xl(()=>{if(typeof window<"u"){D(_,/Edg\//i.test(navigator.userAgent));const $=new URLSearchParams(window.location.search),M=$.get("url")||"",Y=$.get("text")||"",te=$.get("title")||"";if(M&&/^https?:\/\//i.test(M.trim()))D(a,M.trim());else{const Te=`${Y} ${te}`.match(/https?:\/\/[^\s]+/i);Te&&D(a,Te[0])}x(a)&&E(),(window.matchMedia("(display-mode: standalone)").matches||window.navigator.standalone===!0)&&D(h,!0);const ce=Te=>{Te.preventDefault(),u=Te},it=()=>{D(h,!0),u=null};return window.addEventListener("beforeinstallprompt",ce),window.addEventListener("appinstalled",it),()=>{window.removeEventListener("beforeinstallprompt",ce),window.removeEventListener("appinstalled",it)}}});async function G(){if(u)try{u.prompt();const $=await u.userChoice;$&&$.outcome==="accepted"&&D(h,!0),u=null}catch($){console.error($)}else D(b,!x(b))}Cs(()=>(x(p),x(a),x(i),x(s)),()=>{D(r,x(p)?`${o}/api/download?url=${encodeURIComponent(x(a).trim())}&type=${x(i)}&quality=${x(s)}`:"")}),Ds(),$n();var H=nd(),q=m(v(H),2),C=v(q),z=v(C),be=v(z),ae=v(be);Et(ae,{class:"w-4 h-4 sm:w-5 sm:h-5 text-white"});var Me=m(C,2),Ue=v(Me),Ie=v(Ue),Ze=v(Ie),ve=v(Ze),at=m(ve,2),qr=v(at);{var Br=$=>{var M=Hl(),Y=v(M);mo(Y,{class:"w-4 h-4"}),me("click",M,y),k($,M)},Wr=$=>{var M=Yl(),Y=v(M);Tl(Y,{class:"w-3.5 h-3.5"}),me("click",M,O),k($,M)};le(qr,$=>{x(a)?$(Br):$(Wr,-1)})}var pr=m(Ze,2),Gr=v(pr);{var Kr=$=>{var M=Ul(),Y=F(M);Uo(Y,{class:"w-4 h-4 animate-spin"}),k($,M)},Qr=$=>{var M=ql(),Y=F(M);Dr(Y,{class:"w-4 h-4"}),k($,M)};le(Gr,$=>{x(l)?$(Kr):$(Qr,-1)})}var Zr=m(Ie,2),hr=v(Zr),Vt=v(hr),Xr=v(Vt);Rl(Xr,{class:"w-4 h-4"});var br=m(Vt,2),ei=v(br);Qa(ei,{class:"w-4 h-4"});var _o=m(hr,2);vr(_o,5,()=>x(i)==="mp3"?w:g,fr,($,M)=>{var Y=Bl(),te=v(Y),ce={};ge(()=>{re(te,(x(M),oe(()=>x(M).label))),ce!==(ce=(x(M),oe(()=>x(M).value)))&&(Y.value=(Y.__value=(x(M),oe(()=>x(M).value)))??"")}),k($,Y)});var wo=m(Ue,2);{var ti=$=>{var M=Wl(),Y=v(M);Pl(Y,{class:"w-4 h-4 text-red-400 shrink-0 mt-0.5"});var te=m(Y,2),ce=v(te);ge(()=>re(ce,x(f))),k($,M)};le(wo,$=>{x(f)&&$(ti)})}var yo=m(wo,2);{var ri=$=>{var M=Jl(),Y=v(M);{var te=ie=>{var xe=Gl();ge(()=>{U(xe,"src",(x(p),oe(()=>x(p).thumbnail))),U(xe,"alt",(x(p),oe(()=>x(p).title)))}),k(ie,xe)};le(Y,ie=>{x(p),oe(()=>x(p).thumbnail)&&ie(te)})}var ce=m(Y,2),it=v(ce),Te=v(it),Ht=m(it,2),ht=v(Ht);{var En=ie=>{var xe=Kl(),bt=v(xe);ge(()=>re(bt,(x(p),oe(()=>x(p).extractor)))),k(ie,xe)};le(ht,ie=>{x(p),oe(()=>x(p).extractor)&&ie(En)})}var $o=m(ht,2);{var li=ie=>{var xe=Ql(),bt=v(xe);ge(Mn=>re(bt,`Duration: ${Mn??""}`),[()=>(x(p),oe(()=>T(x(p).duration)))]),k(ie,xe)};le($o,ie=>{x(p),oe(()=>x(p).duration)&&ie(li)})}var di=m($o,2),ui=v(di),Pn=m(ce,2),ci=v(Pn);{var fi=ie=>{var xe=Zl(),bt=F(xe);Uo(bt,{class:"w-4 h-4 animate-spin"}),k(ie,xe)},vi=ie=>{var xe=Xl(),bt=F(xe);Dr(bt,{class:"w-4 h-4"});var Mn=m(bt,2),pi=v(Mn);ge(hi=>re(pi,`Download ${hi??""}`),[()=>(x(i),oe(()=>x(i).toUpperCase()))]),k(ie,xe)};le(ci,ie=>{x(d)?ie(fi):ie(vi,-1)})}ge(ie=>{re(Te,(x(p),oe(()=>x(p).title))),re(ui,`• ${ie??""} (${x(s)??""}${x(i)==="mp3"?"kbps":"p"})`),Pn.disabled=x(d)},[()=>(x(i),oe(()=>x(i).toUpperCase()))]),me("click",Pn,A),k($,M)};le(yo,$=>{x(p)&&$(ri)})}var ko=m(yo,2);{var ni=$=>{var M=td(),Y=v(M),te=m(v(Y),2),ce=m(Y,6);{var it=Te=>{var Ht=ed();k(Te,Ht)};le(ce,Te=>{x(b)&&Te(it)})}me("click",te,G),k($,M)};le(ko,$=>{x(h)||$(ni)})}var oi=m(ko,2);{var ai=$=>{var M=rd();k($,M)};le(oi,$=>{x(_)&&$(ai)})}var ii=m(Me,2),si=v(ii);Za(si,{class:"w-3.5 h-3.5 text-amber-400 shrink-0"}),ge(()=>{pr.disabled=x(l),ir(Vt,1,`py-2 px-3 rounded-lg text-xs sm:text-sm font-bold flex items-center justify-center gap-1.5 transition cursor-pointer ${x(i)==="mp4"?"bg-blue-600 text-white shadow":"text-slate-400 hover:text-white"}`),ir(br,1,`py-2 px-3 rounded-lg text-xs sm:text-sm font-bold flex items-center justify-center gap-1.5 transition cursor-pointer ${x(i)==="mp3"?"bg-emerald-600 text-white shadow":"text-slate-400 hover:text-white"}`)}),hl(ve,()=>x(a),$=>D(a,$)),me("click",Vt,()=>S("mp4")),me("click",br,()=>S("mp3")),dl(_o,()=>x(s),$=>D(s,$)),me("submit",Ue,bl(E)),k(e,H),Vr()}var od=I('<section id="hero" class="relative pt-12 pb-16 md:pt-20 md:pb-24 overflow-hidden"><div class="absolute inset-0 bg-[linear-gradient(to_right,#1e293b15_1px,transparent_1px),linear-gradient(to_bottom,#1e293b15_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none"></div> <div class="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-gradient-to-tr from-blue-600/20 via-indigo-600/20 to-purple-600/10 rounded-full blur-[120px] pointer-events-none"></div> <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center"><div class="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-slate-900/90 border border-slate-800 text-blue-400 text-xs sm:text-sm font-medium mb-6 shadow-md backdrop-blur-sm animate-fade-in"><!> <span class="text-slate-300">Save Videos. Simply.</span> <span class="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse"></span></div> <h1 class="text-4xl sm:text-6xl lg:text-7xl font-extrabold text-white tracking-tight max-w-4xl mx-auto leading-[1.15]">YOUTUBE TO MP3 &amp; <br class="hidden sm:block"/> <span class="bg-gradient-to-r from-blue-400 via-indigo-300 to-purple-400 bg-clip-text text-transparent">MP4 VIDEO CONVERTER</span></h1> <p class="mt-6 text-base sm:text-xl text-slate-400 max-w-2xl mx-auto font-normal leading-relaxed">Fast online video converter to convert YouTube to MP3 (320kbps) and save YouTube Shorts &amp; HD MP4 videos on mobile and desktop.</p> <div class="mt-6 flex flex-wrap items-center justify-center gap-3 sm:gap-6 text-xs sm:text-sm font-semibold text-slate-300"><div class="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-900/80 border border-slate-800"><!> <span>YouTube to MP3 (320kbps)</span></div> <div class="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-900/80 border border-slate-800"><!> <span>YouTube to MP4 (1080p HD)</span></div> <div class="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-900/80 border border-slate-800"><!> <span>YouTube Shorts Downloader</span></div> <div class="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-900/80 border border-slate-800"><!> <span>Mobile Friendly</span></div></div> <div class="mt-10"><!></div></div></section>');function ad(e){var t=od(),r=m(v(t),4),n=v(r),o=v(n);Et(o,{class:"w-4 h-4 text-blue-400"});var a=m(n,6),i=v(a),s=v(i);xo(s,{class:"w-4 h-4 text-amber-400"});var l=m(i,2),d=v(l);Sn(d,{class:"w-4 h-4 text-emerald-400"});var f=m(l,2),p=v(f);Et(p,{class:"w-4 h-4 text-purple-400"});var u=m(f,2),h=v(u);Xa(h,{class:"w-4 h-4 text-blue-400"});var b=m(a,2),_=v(b);Ja(_,{}),k(e,t)}var id=I('<section id="extension" class="py-12 md:py-20 bg-slate-950/80 border-t border-slate-900 relative overflow-hidden"><div class="absolute top-1/2 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[300px] bg-gradient-to-tr from-blue-600/15 via-indigo-600/10 to-transparent rounded-full blur-[100px] pointer-events-none"></div> <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10"><div class="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"><div class="lg:col-span-7 space-y-6 text-left"><div class="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs sm:text-sm font-semibold shadow-sm"><!> <span>Official Browser Extension</span> <span class="w-1.5 h-1.5 rounded-full bg-blue-400 animate-pulse"></span></div> <h2 class="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-[1.15]">LinkSave for <span class="bg-gradient-to-r from-blue-400 via-indigo-300 to-cyan-300 bg-clip-text text-transparent">Microsoft Edge</span></h2> <p class="text-slate-300 text-sm sm:text-base leading-relaxed max-w-2xl">Prefer downloading videos with zero copy-pasting? Install our verified Microsoft Edge add-on to inject a sleek 1-click Download button directly inside YouTube and Instagram.</p> <div class="space-y-3 pt-2"><div class="flex items-start gap-3"><!> <p class="text-xs sm:text-sm text-slate-300"><strong class="text-white">YouTube & Shorts 1-Click Button:</strong> Adds a native blue Download button next to video actions for instant HD MP4 and MP3 audio downloads.</p></div> <div class="flex items-start gap-3"><!> <p class="text-xs sm:text-sm text-slate-300"><strong class="text-white">Instagram Reels Integration:</strong> Save reels and videos directly to your device with one tap.</p></div> <div class="flex items-start gap-3"><!> <p class="text-xs sm:text-sm text-slate-300"><strong class="text-white">100% Free & Verified:</strong> Officially approved and hosted on the Microsoft Edge Add-ons store with automatic updates.</p></div></div> <div class="pt-4 flex flex-col sm:flex-row items-start sm:items-center gap-4"><a target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 active:scale-95 text-white font-bold text-sm sm:text-base shadow-xl shadow-blue-600/30 transition-all duration-200 cursor-pointer"><span>Get on Microsoft Edge Add-ons</span> <!></a> <div class="flex items-center gap-1.5 text-xs text-slate-400"><!> <span>Version 1.0.0 • Free & Safe</span></div></div></div> <div class="lg:col-span-5"><a target="_blank" rel="noopener noreferrer" class="block group relative rounded-2xl p-2 bg-gradient-to-b from-slate-800 to-slate-900 border border-slate-700/80 shadow-2xl hover:border-blue-500/50 transition-all duration-300 overflow-hidden" title="Open LinkSave on Microsoft Edge Add-ons"><div class="absolute -inset-0.5 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-2xl opacity-0 group-hover:opacity-20 blur-xl transition-opacity duration-300 pointer-events-none"></div> <div class="relative rounded-xl overflow-hidden bg-slate-950"><img src="/edge-addon-store.png" alt="LinkSave - Video &amp; Audio Downloader on Microsoft Edge Add-ons Store" class="w-full h-auto object-cover group-hover:scale-[1.02] transition-transform duration-300" loading="lazy"/> <div class="absolute inset-0 bg-blue-600/0 group-hover:bg-blue-600/5 transition-colors duration-300 pointer-events-none"></div></div> <div class="p-3 text-center flex items-center justify-between text-xs text-slate-400"><span class="font-medium text-slate-300 flex items-center gap-1.5"><span class="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span> Live on Edge Add-ons</span> <span class="text-blue-400 group-hover:text-blue-300 font-semibold flex items-center gap-1"><span>Install Add-on</span> <!></span></div></a></div></div></div></section>');function sd(e){const t="https://microsoftedge.microsoft.com/addons/detail/linksave-video-audio-/ipneiigdjchdffpkailbdajdihcpgigd";var r=id(),n=m(v(r),2),o=v(n),a=v(o),i=v(a),s=v(i);Et(s,{class:"w-3.5 h-3.5 text-blue-400"});var l=m(i,6),d=v(l),f=v(d);ln(f,{class:"w-5 h-5 text-emerald-400 shrink-0 mt-0.5"});var p=m(d,2),u=v(p);ln(u,{class:"w-5 h-5 text-emerald-400 shrink-0 mt-0.5"});var h=m(p,2),b=v(h);ln(b,{class:"w-5 h-5 text-emerald-400 shrink-0 mt-0.5"});var _=m(l,2),g=v(_);U(g,"href",t);var w=m(v(g),2);to(w,{class:"w-4 h-4"});var S=m(g,2),T=v(S);Sn(T,{class:"w-4 h-4 text-blue-400"});var O=m(a,2),y=v(O);U(y,"href",t);var E=m(v(y),4),A=m(v(E),2),G=m(v(A),2);to(G,{class:"w-3 h-3"}),k(e,r)}var ld=I('<div class="relative group bg-slate-900/90 border border-slate-800/90 rounded-3xl p-8 hover:border-blue-500/50 hover:bg-slate-900 transition-all duration-300 shadow-xl flex flex-col justify-between"><div><div class="flex items-center justify-between mb-6"><div><div class="w-full h-full bg-slate-950 rounded-[14px] flex items-center justify-center"><!></div></div> <span class="text-4xl font-black text-slate-800 group-hover:text-blue-500/30 transition-colors"> </span></div> <h3 class="text-xl font-bold text-white tracking-tight"> </h3> <p class="text-xs font-semibold text-blue-400 uppercase tracking-wider mt-0.5"> </p> <p class="mt-4 text-sm text-slate-400 leading-relaxed"> </p></div> <div class="mt-6 pt-4 border-t border-slate-800/80 flex items-center justify-between text-xs font-semibold text-slate-400"><span></span> <!></div></div>'),dd=I('<section id="how-it-works" class="py-16 md:py-24 relative overflow-hidden"><div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10"><div class="text-center max-w-3xl mx-auto mb-16"><span class="text-xs font-extrabold uppercase tracking-widest text-blue-400">Simple Process</span> <h2 class="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mt-2">How LinkSave Works</h2> <p class="mt-3 text-base text-slate-400">Downloading your favorite media takes only a few seconds with 3 simple steps.</p></div> <div class="grid grid-cols-1 md:grid-cols-3 gap-8 relative"></div></div></section>');function ud(e){const t=[{number:"01",title:"1. Paste Link",subtitle:"Copy Video or Shorts URL",description:"Copy the URL of any YouTube video, YouTube Shorts, or supported media link, then paste it into LinkSave.",icon:Al,gradient:"from-blue-500 to-indigo-500"},{number:"02",title:"2. Select Format",subtitle:"MP3 Audio or HD MP4",description:"Choose your desired output format: convert to 320kbps high-quality MP3 audio or Full HD 1080p MP4 video.",icon:Cl,gradient:"from-indigo-500 to-purple-500"},{number:"03",title:"3. Save & Download",subtitle:"Instant Free Download",description:"Click Download to save the converted MP3 or MP4 file directly to your mobile phone or computer.",icon:Dr,gradient:"from-purple-500 to-pink-500"}];var r=dd(),n=v(r),o=m(v(n),2);vr(o,5,()=>t,fr,(a,i,s)=>{var l=ld(),d=v(l),f=v(d),p=v(f),u=v(p),h=v(u);Ha(h,()=>x(i).icon,(q,C)=>{C(q,{class:"w-6 h-6 text-white"})});var b=m(p,2),_=v(b),g=m(f,2),w=v(g),S=m(g,2),T=v(S),O=m(S,2),y=v(O),E=m(d,2),A=v(E);A.textContent=`Step ${s+1} of 3`;var G=m(A,2);{var H=q=>{Sl(q,{class:"w-4 h-4 text-blue-400 hidden md:block"})};le(G,q=>{s<2&&q(H)})}ge(()=>{ir(p,1,`w-14 h-14 rounded-2xl bg-gradient-to-tr ${x(i).gradient??""} p-0.5 shadow-lg group-hover:scale-110 transition-transform`),re(_,x(i).number),re(w,x(i).title),re(T,x(i).subtitle),re(y,x(i).description)}),k(a,l)}),k(e,r)}var cd=I('<div class="bg-slate-900/80 border border-slate-800/80 rounded-2xl p-6 hover:border-slate-700 hover:bg-slate-900 transition-all duration-300 shadow-md"><div><!></div> <h3 class="text-lg font-bold text-white tracking-tight"> </h3> <p class="mt-2 text-sm text-slate-400 leading-relaxed"> </p></div>'),fd=I('<section id="features" class="py-16 md:py-24 bg-slate-950/70 border-t border-slate-900"><div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"><div class="text-center max-w-3xl mx-auto mb-16"><span class="text-xs font-extrabold uppercase tracking-widest text-blue-400">Why Choose LinkSave</span> <h2 class="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mt-2">Designed for Speed & Simplicity</h2> <p class="mt-3 text-base text-slate-400">Everything you need to convert & save media videos effortlessly.</p></div> <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"></div></div></section>');function vd(e){const t=[{title:"High Definition Quality",description:"Save videos in original full resolution up to 1080p Full HD, 2K, and 4K without quality loss.",icon:Et,color:"text-amber-400",bg:"bg-amber-500/10"},{title:"YouTube to MP3 320kbps",description:"Convert video to MP3 with our free online audio converter and extract high-bitrate 320kbps audio files.",icon:Qa,color:"text-purple-400",bg:"bg-purple-500/10"},{title:"YouTube Shorts Downloader",description:"Download your YouTube Shorts and vertical videos in clean Full HD MP4 format with fast speeds.",icon:xo,color:"text-blue-400",bg:"bg-blue-500/10"},{title:"YouTube Downloader for Mobile",description:"Fully responsive for smartphones—download videos & MP3 seamlessly on iPhone (Safari) and Android (Chrome).",icon:Xa,color:"text-cyan-400",bg:"bg-cyan-500/10"},{title:"Flexible Plans & Instant Access",description:"Daily limits on video downloads for standard access, optional subscription plans for unlimited downloads, and no registration required.",icon:Ll,color:"text-emerald-400",bg:"bg-emerald-500/10"},{title:"Safe Offline Backups",description:"Easily save your own YouTube videos for offline viewing or backup. No logs stored and no software needed.",icon:Ka,color:"text-rose-400",bg:"bg-rose-500/10"}];var r=fd(),n=v(r),o=m(v(n),2);vr(o,5,()=>t,fr,(a,i)=>{var s=cd(),l=v(s),d=v(l);Ha(d,()=>x(i).icon,(b,_)=>{_(b,{get class(){return`w-6 h-6 ${x(i).color??""}`}})});var f=m(l,2),p=v(f),u=m(f,2),h=v(u);ge(()=>{ir(l,1,`w-12 h-12 rounded-xl ${x(i).bg??""} flex items-center justify-center mb-5`),re(p,x(i).title),re(h,x(i).description)}),k(a,s)}),k(e,r)}var pd=I('<a class="group block relative bg-slate-900/80 border border-slate-800/80 rounded-2xl p-5 hover:border-blue-500/50 hover:bg-slate-900 transition-all duration-300 shadow-lg hover:shadow-xl hover:-translate-y-1 focus:outline-none focus:ring-2 focus:ring-blue-500/50"><div class="flex items-start justify-between"><div class="w-12 h-12 rounded-xl flex items-center justify-center text-2xl bg-slate-950 border border-slate-800 shadow-inner group-hover:scale-110 transition-transform"> </div> <span> </span></div> <div class="mt-4"><h3 class="text-lg font-bold text-white group-hover:text-blue-400 transition-colors flex items-center gap-1.5"><span> </span></h3> <p class="text-xs text-slate-400 mt-1 flex items-center gap-1"><!> <span> </span></p></div></a>'),hd=I('<section id="platforms" class="py-16 md:py-24 bg-slate-950/60 border-y border-slate-900"><div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"><div class="text-center max-w-3xl mx-auto mb-12"><div class="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-semibold mb-4"><span>Cross-Platform Media Engine</span></div> <h2 class="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">Supported Platforms &amp; Converters</h2> <p class="mt-3 text-base text-slate-400">Convert and download media from any of the major video and social platforms with dedicated speed engines.</p></div> <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6"></div> <div class="mt-8 text-center text-xs text-slate-500 flex items-center justify-center gap-1.5 max-w-xl mx-auto"><!> <span>* Downloads are strictly intended for personal, copyright-compliant content and public media.</span></div></div></section>');function bd(e){const t=[{name:"YouTube to MP3",tag:"320kbps Audio",bgColor:"bg-emerald-500/10 border-emerald-500/20 text-emerald-400",icon:"🎧",formats:"320kbps Audio Stream",url:"/youtube-to-mp3/"},{name:"YouTube to MP4",tag:"1080p Full HD",bgColor:"bg-blue-500/10 border-blue-500/20 text-blue-400",icon:"🎬",formats:"HD & 1080p MP4",url:"/youtube-to-mp4/"},{name:"YouTube Shorts",tag:"Vertical Video",bgColor:"bg-red-600/10 border-red-600/20 text-red-400",icon:"⚡",formats:"Full HD Shorts",url:"/youtube-shorts-downloader/"},{name:"YouTube Video",tag:"HD & 4K MP4",bgColor:"bg-red-500/10 border-red-500/20 text-red-400",icon:"▶️",formats:"Up to 4K MP4",url:"/youtube-video-downloader/"},{name:"TikTok",tag:"No Watermark",bgColor:"bg-cyan-500/10 border-cyan-500/20 text-cyan-400",icon:"🎵",formats:"HD Video & MP3",url:"/tiktok-video-downloader-no-watermark/"},{name:"Instagram",tag:"Reels & Stories",bgColor:"bg-pink-500/10 border-pink-500/20 text-pink-400",icon:"📸",formats:"1080p MP4",url:"/instagram-reels-downloader/"},{name:"Facebook",tag:"Public Videos",bgColor:"bg-blue-600/10 border-blue-600/20 text-blue-400",icon:"📘",formats:"HD & SD MP4",url:"/facebook-video-downloader/"},{name:"Pinterest",tag:"Idea Pins",bgColor:"bg-rose-600/10 border-rose-600/20 text-rose-400",icon:"📌",formats:"Pin Clips & GIF",url:"/pinterest-video-downloader/"}];var r=hd(),n=v(r),o=m(v(n),2);vr(o,5,()=>t,fr,(s,l)=>{var d=pd(),f=v(d),p=v(f),u=v(p),h=m(p,2),b=v(h),_=m(f,2),g=v(_),w=v(g),S=v(w),T=m(g,2),O=v(T);ln(O,{class:"w-3.5 h-3.5 text-emerald-400 shrink-0"});var y=m(O,2),E=v(y);ge(()=>{U(d,"href",x(l).url),re(u,x(l).icon),ir(h,1,`px-2.5 py-1 rounded-full text-[11px] font-bold border ${x(l).bgColor??""}`),re(b,x(l).tag),re(S,x(l).name),re(E,x(l).formats)}),k(s,d)});var a=m(o,2),i=v(a);Za(i,{class:"w-4 h-4 text-slate-400 shrink-0"}),k(e,r)}var gd=I('<div class="px-5 pb-6 sm:px-6 text-sm text-slate-400 leading-relaxed border-t border-slate-800/60 pt-4"> </div>'),md=I('<div class="bg-slate-900/90 border border-slate-800/90 rounded-2xl overflow-hidden transition-all duration-200"><button class="w-full text-left p-5 sm:p-6 flex items-center justify-between gap-4 text-white font-bold text-base sm:text-lg hover:text-blue-400 focus:outline-none"><span> </span> <div class="w-8 h-8 rounded-lg bg-slate-950 border border-slate-800 flex items-center justify-center shrink-0"><!></div></button> <!></div>'),xd=I('<section id="faq" class="py-16 md:py-24"><div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8"><div class="text-center mb-12"><div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-xs font-semibold text-blue-400 mb-3"><!> <span>Got Questions?</span></div> <h2 class="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">Frequently Asked Questions</h2> <p class="mt-2 text-sm text-slate-400">Everything you need to know about using LinkSave online video downloader.</p></div> <div class="space-y-4"></div></div></section>');function _d(e){let t=we(0);const r=[{q:"How to use LinkSave as a YouTube to MP3 converter online?",a:"To convert video to MP3, copy the YouTube video or Shorts link from your browser or mobile app, paste it into the LinkSave search box, and select the MP3 audio format. Our free online audio converter extracts high-quality 320kbps MP3 audio in seconds."},{q:"How to convert YouTube to MP4 in 1080p Full HD online?",a:"Copy the YouTube video URL, paste it into LinkSave, and select MP4 format. You can download videos in original high resolutions including 1080p Full HD, 720p, or 4K with no watermark and zero compression."},{q:"How do I download YouTube Shorts on mobile phones?",a:'LinkSave is an optimized YouTube video downloader for mobile. On iPhone (Safari) or Android (Chrome), tap Share on any YouTube Shorts video, select "Copy link", paste it into LinkSave, and tap Download.'},{q:"Can I save my own YouTube videos for offline backup?",a:"Yes! Content creators and users can easily save their own YouTube videos and download their YouTube Shorts for offline backup, archiving, or repurposing audio tracks without installing any software."},{q:"What audio bitrates are supported for YouTube to MP3 conversion?",a:"LinkSave supports multiple audio bitrates up to 320kbps (studio high fidelity), as well as 256kbps, 192kbps, and 128kbps, giving you the best balance between audio quality and file size."},{q:"Do I need an account or subscription to use LinkSave?",a:"No registration is required to get started. Standard access includes daily limits on video downloads, with optional subscription plans for unlimited downloads."}];function n(f){D(t,x(t)===f?null:f)}var o=xd(),a=v(o),i=v(a),s=v(i),l=v(s);Ml(l,{class:"w-3.5 h-3.5"});var d=m(i,2);vr(d,5,()=>r,fr,(f,p,u)=>{var h=md(),b=v(h),_=v(b),g=v(_),w=m(_,2),S=v(w);{let y=wn(()=>x(t)===u?"rotate-180 text-blue-400":"");El(S,{get class(){return`w-4 h-4 text-slate-400 transition-transform duration-300 ${x(y)??""}`}})}var T=m(b,2);{var O=y=>{var E=gd(),A=v(E);ge(()=>re(A,x(p).a)),k(y,E)};le(T,y=>{x(t)===u&&y(O)})}ge(()=>re(g,x(p).q)),me("click",b,()=>n(u)),k(f,h)}),k(e,o)}var wd=I('<footer class="bg-slate-950 border-t border-slate-900 text-slate-400 pt-12 pb-8"><div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"><div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-12"><div class="space-y-4"><div class="flex items-center gap-3"><div class="w-9 h-9 rounded-xl bg-gradient-to-tr from-blue-600 to-indigo-600 flex items-center justify-center text-white shadow-md"><!></div> <span class="text-xl font-extrabold text-white tracking-tight">LinkSave</span></div> <p class="text-xs text-slate-400 leading-relaxed">Fast and free online video downloader and high-bitrate MP3 audio converter. Safe, browser-based media conversion with no registration and no software installation required.</p> <div class="pt-1"><a href="https://microsoftedge.microsoft.com/addons/detail/linksave-video-audio-/ipneiigdjchdffpkailbdajdihcpgigd" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-blue-500/10 border border-blue-500/20 text-xs font-semibold text-blue-400 hover:text-blue-300 transition"><span>Official Edge Browser Add-on</span></a></div></div> <div><h4 class="text-sm font-bold text-white uppercase tracking-wider mb-4">Video Downloaders</h4> <ul class="space-y-2 text-xs"><li><a href="/youtube-video-downloader/" class="hover:text-white hover:underline transition">YouTube Video Downloader</a></li> <li><a href="/youtube-shorts-downloader/" class="hover:text-white hover:underline transition">YouTube Shorts Downloader</a></li> <li><a href="/tiktok-video-downloader-no-watermark/" class="hover:text-white hover:underline transition">TikTok Downloader (No Watermark)</a></li> <li><a href="/instagram-reels-downloader/" class="hover:text-white hover:underline transition">Instagram Reels Downloader</a></li> <li><a href="/facebook-video-downloader/" class="hover:text-white hover:underline transition">Facebook Video Downloader</a></li> <li><a href="/pinterest-video-downloader/" class="hover:text-white hover:underline transition">Pinterest Video Downloader</a></li> <li><a href="/linkedin-video-downloader/" class="hover:text-white hover:underline transition">LinkedIn Video Downloader</a></li></ul></div> <div><h4 class="text-sm font-bold text-white uppercase tracking-wider mb-4">Audio &amp; Converters</h4> <ul class="space-y-2 text-xs"><li><a href="/youtube-to-mp3/" class="hover:text-white hover:underline transition">YouTube to MP3 (320kbps)</a></li> <li><a href="/youtube-to-mp4/" class="hover:text-white hover:underline transition">YouTube to MP4 (1080p HD)</a></li> <li><a href="/how-to-download-youtube-videos/" class="hover:text-white hover:underline transition">Download Guide &amp; FAQ</a></li> <li><button class="hover:text-white hover:underline transition text-left cursor-pointer">Live Converter Engine</button></li> <li><button class="hover:text-white hover:underline transition text-left cursor-pointer">Supported Formats</button></li></ul></div> <div><h4 class="text-sm font-bold text-white uppercase tracking-wider mb-4">Company &amp; Legal</h4> <ul class="space-y-2 text-xs"><li><a href="/about/" class="hover:text-white hover:underline transition block">About LinkSave</a></li> <li><a href="/contact/" class="hover:text-white hover:underline transition block">Contact &amp; DMCA Inquiries</a></li> <li><a href="/privacy-policy/" class="hover:text-white hover:underline transition block">Privacy Policy</a></li> <li><a href="/terms/" class="hover:text-white hover:underline transition block">Terms of Service</a></li></ul> <p class="text-[11px] text-slate-500 leading-relaxed mt-4">Notice: LinkSave is an independent web utility. Downloads are intended strictly for content you legally own, fair-use education, and public domain media.</p></div></div> <div class="pt-8 border-t border-slate-900 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500"><p>© 2026 LinkSave. All rights reserved.</p> <div class="flex items-center gap-4"><a href="/privacy-policy/" class="hover:text-slate-300 transition">Privacy</a> <span>•</span> <a href="/terms/" class="hover:text-slate-300 transition">Terms</a> <span>•</span> <a href="/contact/" class="hover:text-slate-300 transition">Contact</a></div></div></div></footer>');function yd(e){function t(_){const g=document.getElementById(_);g&&g.scrollIntoView({behavior:"smooth"})}var r=wd(),n=v(r),o=v(n),a=v(o),i=v(a),s=v(i),l=v(s);Dr(l,{class:"w-5 h-5"});var d=m(a,4),f=m(v(d),2),p=m(v(f),6),u=v(p),h=m(p,2),b=v(h);me("click",u,()=>t("downloader")),me("click",b,()=>t("platforms")),k(e,r)}var kd=I('<!> <h3 class="text-lg font-bold text-white">Privacy Policy</h3>',1),$d=I('<!> <h3 class="text-lg font-bold text-white">Terms of Service</h3>',1),Sd=I('<!> <h3 class="text-lg font-bold text-white">About LinkSave</h3>',1),Ed=I('<!> <h3 class="text-lg font-bold text-white">Contact & Support</h3>',1),Pd=I('<p class="font-semibold text-white">Effective Date: September 2026</p> <p>At <strong>LinkSave</strong>, accessible from <code>https://linksaves.com/</code>, the privacy of our visitors is one of our main priorities. This Privacy Policy document outlines the types of information collected and how it is used.</p> <h4 class="font-bold text-white text-base pt-2">1. Google AdSense & Third-Party Cookies</h4> <p>Google is a third-party vendor on our site. It uses cookies, known as DART cookies, to serve ads to our site visitors based upon their visit to our website and other sites on the internet. Users may choose to decline the use of DART cookies by visiting the Google Ad and Content Network Privacy Policy.</p> <h4 class="font-bold text-white text-base pt-2">2. Log Files</h4> <p>LinkSave follows a standard procedure of using log files. These files log visitors when they visit websites. The information collected includes IP addresses, browser type, ISP, date and time stamp, referring/exit pages, and number of clicks.</p> <h4 class="font-bold text-white text-base pt-2">3. CCPA & GDPR Privacy Rights</h4> <p>Under CCPA and GDPR, users have the right to request disclosure of personal data collected, request deletion of data, and opt-out of the sale of personal data. If you make a request, we have one month to respond to you.</p>',1),Md=I('<p class="font-semibold text-white">Last Updated: September 2026</p> <p>By accessing or using <strong>LinkSave</strong>, you agree to be bound by these Terms of Service. If you disagree with any part of the terms, you may not access the service.</p> <h4 class="font-bold text-white text-base pt-2">1. Acceptable Use & Fair Usage</h4> <p>LinkSave is provided solely for personal, non-commercial, and fair-use educational purposes. Users must respect copyright laws and only download content they own, have explicit authorization to download, or content under creative commons and public domain licenses.</p> <h4 class="font-bold text-white text-base pt-2">2. Intellectual Property Rights & DMCA</h4> <p>LinkSave does not host, store, or re-transmit copyrighted video or audio files on its servers. All media content remains the exclusive property of their respective creators and copyright holders.</p> <h4 class="font-bold text-white text-base pt-2">3. Limitation of Liability</h4> <p>In no event shall LinkSave be liable for any indirect, incidental, or consequential damages arising out of the use or inability to use the service.</p>',1),Td=I('<p><strong>LinkSave</strong> is a free, high-performance online media converter utility designed to help users extract video streams and high-quality MP3 audio files seamlessly for offline educational and fair-use playback.</p> <p class="pt-2">Our mission is to provide a clean, fast, and secure user experience across all web browsers and devices without forcing registration or software downloads.</p>',1),Ad=I('<p>Have questions, feedback, or business inquiries? Get in touch with our team:</p> <div class="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-2 font-mono text-xs text-blue-400"><p><strong>Support & Inquiries:</strong> linksave357@gmail.com</p> <p><strong>Response Time:</strong> Within 24 hours</p></div>',1),Cd=I('<div class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fade-in"><div class="relative w-full max-w-2xl bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-2xl overflow-hidden max-h-[85vh] flex flex-col"><div class="flex items-center justify-between pb-4 border-b border-slate-800 shrink-0"><div class="flex items-center gap-2.5"><!></div> <button class="p-1.5 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition" aria-label="Close Modal"><!></button></div> <div class="py-5 overflow-y-auto space-y-4 text-xs sm:text-sm text-slate-300 leading-relaxed pr-1"><!></div> <div class="pt-4 border-t border-slate-800 flex justify-end shrink-0"><button class="px-5 py-2 bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs rounded-xl transition">Close</button></div></div></div>');function Dd(e,t){let r=et(t,"activeModal",8,null),n=et(t,"onClose",8,()=>{});var o=W(),a=F(o);{var i=s=>{var l=Cd(),d=v(l),f=v(d),p=v(f),u=v(p);{var h=C=>{var z=kd(),be=F(z);Sn(be,{class:"w-5 h-5 text-emerald-400"}),k(C,z)},b=C=>{var z=$d(),be=F(z);Dl(be,{class:"w-5 h-5 text-blue-400"}),k(C,z)},_=C=>{var z=Sd(),be=F(z);Il(be,{class:"w-5 h-5 text-purple-400"}),k(C,z)},g=C=>{var z=Ed(),be=F(z);jl(be,{class:"w-5 h-5 text-amber-400"}),k(C,z)};le(u,C=>{r()==="privacy"?C(h):r()==="terms"?C(b,1):r()==="about"?C(_,2):r()==="contact"&&C(g,3)})}var w=m(p,2),S=v(w);mo(S,{class:"w-5 h-5"});var T=m(f,2),O=v(T);{var y=C=>{var z=Pd();k(C,z)},E=C=>{var z=Md();k(C,z)},A=C=>{var z=Td();k(C,z)},G=C=>{var z=Ad();k(C,z)};le(O,C=>{r()==="privacy"?C(y):r()==="terms"?C(E,1):r()==="about"?C(A,2):r()==="contact"&&C(G,3)})}var H=m(T,2),q=v(H);me("click",w,function(...C){var z;(z=n())==null||z.apply(this,C)}),me("click",q,function(...C){var z;(z=n())==null||z.apply(this,C)}),k(s,l)};le(a,s=>{r()&&s(i)})}k(e,o)}var Nd=I('<section class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 my-8 text-left" aria-label="VPN &amp; Privacy Recommendation"><div class="relative overflow-hidden rounded-3xl bg-gradient-to-r from-slate-900 via-indigo-950/60 to-slate-900 border border-indigo-500/30 p-6 sm:p-8 md:p-10 shadow-2xl"><div class="absolute -top-24 -right-24 w-80 h-80 bg-blue-500/15 rounded-full blur-3xl pointer-events-none"></div> <div class="absolute -bottom-24 -left-24 w-80 h-80 bg-indigo-500/15 rounded-full blur-3xl pointer-events-none"></div> <div class="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center"><div class="lg:col-span-8 space-y-4"><div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/15 border border-indigo-400/30 text-indigo-300 text-xs font-semibold"><!> <span> </span> <span class="w-1.5 h-1.5 rounded-full bg-indigo-400 animate-pulse"></span></div> <h3 class="text-2xl sm:text-3xl font-extrabold text-white tracking-tight leading-snug"> </h3> <p class="text-slate-300 text-xs sm:text-sm leading-relaxed max-w-2xl"> </p> <div class="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2"><div class="flex items-center gap-2 text-xs text-slate-300"><!> <span>Bypass Geo-Blocks</span></div> <div class="flex items-center gap-2 text-xs text-slate-300"><!> <span>Stop ISP Throttling</span></div> <div class="flex items-center gap-2 text-xs text-slate-300"><!> <span>100% Private Downloads</span></div></div></div> <div class="lg:col-span-4 flex flex-col items-start lg:items-end justify-center"><div class="w-full sm:w-auto min-w-[260px] p-4 sm:p-5 rounded-2xl bg-slate-950/80 border border-slate-800 shadow-xl text-center space-y-3"><div class="flex items-center justify-between gap-2"><span class="text-[11px] uppercase tracking-wider text-slate-400 font-bold">Partner Deal</span> <span class="px-2 py-0.5 rounded-md bg-emerald-500/20 text-emerald-300 text-[11px] font-bold border border-emerald-500/30"> </span></div> <a target="_blank" rel="nofollow noopener noreferrer" class="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-indigo-500 via-blue-600 to-cyan-500 hover:from-indigo-600 hover:to-cyan-600 text-white font-bold text-xs sm:text-sm shadow-lg shadow-indigo-500/25 active:scale-95 transition-all duration-200 cursor-pointer"><span>Unlock Max Speed</span> <!></a> <div class="flex items-center justify-center gap-1.5 text-[10px] text-slate-400"><!> <span>30-Day Money-Back Guarantee</span></div></div></div></div></div></section>');function Ld(e,t){var s;zr(t,!1);const r=(s=dn==null?void 0:dn.affiliate)==null?void 0:s.vpn;r==null||r.enabled;const n=r==null?void 0:r.url;$n();var o=W(),a=F(o);{var i=l=>{var d=Nd(),f=v(d),p=m(v(f),4),u=v(p),h=v(u),b=v(h);Et(b,{class:"w-3.5 h-3.5 text-indigo-400"});var _=m(b,2),g=v(_),w=m(h,2),S=v(w),T=m(w,2),O=v(T),y=m(T,2),E=v(y),A=v(E);Nl(A,{class:"w-4 h-4 text-cyan-400 shrink-0"});var G=m(E,2),H=v(G);xo(H,{class:"w-4 h-4 text-amber-400 shrink-0"});var q=m(G,2),C=v(q);Ka(C,{class:"w-4 h-4 text-emerald-400 shrink-0"});var z=m(u,2),be=v(z),ae=v(be),Me=m(v(ae),2),Ue=v(Me),Ie=m(ae,2),Ze=m(v(Ie),2);to(Ze,{class:"w-4 h-4"});var ve=m(Ie,2),at=v(ve);Sn(at,{class:"w-3.5 h-3.5 text-emerald-400"}),ge(()=>{re(g,r==null?void 0:r.badge),re(S,r==null?void 0:r.title),re(O,r==null?void 0:r.subtitle),re(Ue,r==null?void 0:r.discount),U(Ie,"href",n)}),k(l,d)};le(a,l=>{l(i)})}k(e,o),Vr()}var Id=I('<div class="min-h-screen bg-slate-950 text-slate-100 selection:bg-blue-600 selection:text-white relative"><!> <main><!> <!> <!> <!> <!> <!> <!></main> <!> <!></div>');function jd(e){let t=we(null);function r(){D(t,null)}var n=Id(),o=v(n);Vl(o,{});var a=m(o,2),i=v(a);ad(i);var s=m(i,2);sd(s);var l=m(s,2);ud(l);var d=m(l,2);vd(d);var f=m(d,2);bd(f);var p=m(f,2);Ld(p,{});var u=m(p,2);_d(u);var h=m(a,2);yd(h);var b=m(h,2);{var _=g=>{Dd(g,{get activeModal(){return x(t)},onClose:r})};le(b,g=>{x(t)&&g(_)})}k(e,n)}const ro=window.location.pathname.replace(/^\/linksave\/?/,"/").replace(/\/index\.html$/,"/"),Od=ro!=="/"&&ro!=="";if(Od){const e=()=>{const t=document.getElementById("downloader");if(!t||!t.parentNode)return;const r=document.createElement("div");t.parentNode.replaceChild(r,t),jo(Ja,{target:r,props:{defaultFormat:ro.includes("mp3")?"mp3":"mp4"}})};document.readyState==="loading"?document.addEventListener("DOMContentLoaded",e):e()}else{const e=document.getElementById("app")||document.body;e&&(e.innerHTML=""),jo(jd,{target:e})}"serviceWorker"in navigator&&window.location.protocol.startsWith("http")&&window.addEventListener("load",()=>{navigator.serviceWorker.register("/sw.js").catch(()=>{})});
