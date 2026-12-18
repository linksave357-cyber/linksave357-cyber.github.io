var $i=Object.defineProperty;var Ta=e=>{throw TypeError(e)};var Si=(e,t,r)=>t in e?$i(e,t,{enumerable:!0,configurable:!0,writable:!0,value:r}):e[t]=r;var De=(e,t,r)=>Si(e,typeof t!="symbol"?t+"":t,r),Dn=(e,t,r)=>t.has(e)||Ta("Cannot "+r);var v=(e,t,r)=>(Dn(e,t,"read from private field"),r?r.call(e):t.get(e)),O=(e,t,r)=>t.has(e)?Ta("Cannot add the same private member more than once"):t instanceof WeakSet?t.add(e):t.set(e,r),I=(e,t,r,n)=>(Dn(e,t,"write to private field"),n?n.call(e,r):t.set(e,r),r),H=(e,t,r)=>(Dn(e,t,"access private method"),r);(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const a of document.querySelectorAll('link[rel="modulepreload"]'))n(a);new MutationObserver(a=>{for(const o of a)if(o.type==="childList")for(const i of o.addedNodes)i.tagName==="LINK"&&i.rel==="modulepreload"&&n(i)}).observe(document,{childList:!0,subtree:!0});function r(a){const o={};return a.integrity&&(o.integrity=a.integrity),a.referrerPolicy&&(o.referrerPolicy=a.referrerPolicy),a.crossOrigin==="use-credentials"?o.credentials="include":a.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function n(a){if(a.ep)return;a.ep=!0;const o=r(a);fetch(a.href,o)}})();const eo=!1;var da=Array.isArray,Ei=Array.prototype.indexOf,pn=Array.prototype.includes,$n=Array.from,Pi=Object.defineProperty,St=Object.getOwnPropertyDescriptor,to=Object.getOwnPropertyDescriptors,Mi=Object.prototype,Ti=Array.prototype,ca=Object.getPrototypeOf,Aa=Object.isExtensible;function kr(e){return typeof e=="function"}const Ai=()=>{};function Ci(e){return e()}function Hn(e){for(var t=0;t<e.length;t++)e[t]()}function ro(){var e,t,r=new Promise((n,a)=>{e=n,t=a});return{promise:r,resolve:e,reject:t}}function Di(e,t){if(Array.isArray(e))return e;if(!(Symbol.iterator in e))return Array.from(e);const r=[];for(const n of e)if(r.push(n),r.length===t)break;return r}const me=2,sr=4,Yr=8,fa=1<<24,Qe=16,qe=32,ht=64,Yn=128,He=512,ve=1024,pe=2048,Ye=4096,$e=8192,Ie=16384,ur=32768,qn=1<<25,Pt=65536,hn=1<<17,Li=1<<18,vr=1<<19,no=1<<20,rt=1<<25,Vt=65536,bn=1<<21,Jt=1<<22,Et=1<<23,at=Symbol("$state"),ao=Symbol("legacy props"),Ni=Symbol(""),sn=Symbol("attributes"),Bn=Symbol("class"),Wn=Symbol("style"),Pr=Symbol("text"),ln=Symbol("form reset"),qr=new class extends Error{constructor(){super(...arguments);De(this,"name","StaleReactionError");De(this,"message","The reaction that called `getAbortSignal()` was re-run or destroyed")}};var Ka;const ua=!!((Ka=globalThis.document)!=null&&Ka.contentType)&&globalThis.document.contentType.includes("xml");function ji(e){throw new Error("https://svelte.dev/e/lifecycle_outside_component")}function Ii(){throw new Error("https://svelte.dev/e/async_derived_orphan")}function Ri(e,t,r){throw new Error("https://svelte.dev/e/each_key_duplicate")}function Oi(e){throw new Error("https://svelte.dev/e/effect_in_teardown")}function zi(){throw new Error("https://svelte.dev/e/effect_in_unowned_derived")}function Fi(e){throw new Error("https://svelte.dev/e/effect_orphan")}function Vi(){throw new Error("https://svelte.dev/e/effect_update_depth_exceeded")}function Ui(e){throw new Error("https://svelte.dev/e/props_invalid_value")}function Hi(){throw new Error("https://svelte.dev/e/state_descriptors_fixed")}function Yi(){throw new Error("https://svelte.dev/e/state_prototype_fixed")}function qi(){throw new Error("https://svelte.dev/e/state_unsafe_mutation")}function Bi(){throw new Error("https://svelte.dev/e/svelte_boundary_reset_onerror")}const Wi=1,Ki=2,oo=4,Gi=8,Qi=16,Zi=1,Xi=2,io=4,Ji=8,es=16,ts=1,rs=2,fe=Symbol("uninitialized"),so="http://www.w3.org/1999/xhtml",ns="http://www.w3.org/2000/svg",as="@attach";function os(){console.warn("https://svelte.dev/e/derived_inert")}function is(){console.warn("https://svelte.dev/e/select_multiple_invalid_value")}function ss(){console.warn("https://svelte.dev/e/svelte_boundary_reset_noop")}function lo(e){return e===this.v}function ls(e,t){return e!=e?t==t:e!==t||e!==null&&typeof e=="object"||typeof e=="function"}function co(e){return!ls(e,this.v)}let pr=!1,ds=!1;function cs(){pr=!0}let ee=null;function lr(e){ee=e}function Yt(e,t=!1,r){ee={p:ee,i:!1,c:null,e:null,s:e,x:null,r:z,l:pr&&!t?{s:null,u:null,$:[]}:null}}function qt(e){var t=ee,r=t.e;if(r!==null){t.e=null;for(var n of r)Lo(n)}return t.i=!0,ee=t.p,{}}function Br(){return!pr||ee!==null&&ee.l===null}let Ct=[];function fo(){var e=Ct;Ct=[],Hn(e)}function nt(e){if(Ct.length===0&&!Lr){var t=Ct;queueMicrotask(()=>{t===Ct&&fo()})}Ct.push(e)}function fs(){for(;Ct.length>0;)fo()}function uo(e){var t=z;if(t===null)return U.f|=Et,e;if((t.f&ur)===0&&(t.f&sr)===0)throw e;$t(e,t)}function $t(e,t){if(!(t!==null&&(t.f&Ie)!==0)){for(;t!==null;){if((t.f&Yn)!==0){if((t.f&ur)===0)throw e;try{t.b.error(e);return}catch(r){e=r}}t=t.parent}throw e}}const us=-7169;function de(e,t){e.f=e.f&us|t}function va(e){(e.f&He)!==0||e.deps===null?de(e,ve):de(e,Ye)}function vo(e){if(e!==null)for(const t of e)(t.f&me)===0||(t.f&Vt)===0||(t.f^=Vt,vo(t.deps))}function po(e,t,r){(e.f&pe)!==0?t.add(e):(e.f&Ye)!==0&&r.add(e),vo(e.deps),de(e,ve)}let nn=!1;function vs(e){var t=nn;try{return nn=!1,[e(),nn]}finally{nn=t}}function ps(e,t){if(t){const r=document.body;e.autofocus=!0,nt(()=>{document.activeElement===r&&e.focus()})}}let Ca=!1;function hs(){Ca||(Ca=!0,document.addEventListener("reset",e=>{Promise.resolve().then(()=>{var t;if(!e.defaultPrevented)for(const r of e.target.elements)(t=r[ln])==null||t.call(r)})},{capture:!0}))}function hr(e){var t=U,r=z;Be(null),Ae(null);try{return e()}finally{Be(t),Ae(r)}}function ho(e,t,r,n=r){e.addEventListener(t,()=>hr(r));const a=e[ln];a?e[ln]=()=>{a(),n(!0)}:e[ln]=()=>n(!0),hs()}function bs(e){let t=0,r=Mt(0),n;return()=>{ma()&&(b(r),Kr(()=>(t===0&&(n=le(()=>e(()=>Nr(r)))),t+=1,()=>{nt(()=>{t-=1,t===0&&(n==null||n(),n=void 0,Nr(r))})})))}}var ms=Pt|vr;function gs(e,t,r,n){new xs(e,t,r,n)}var ze,la,Fe,Nt,Ee,Ve,ke,Ne,ct,jt,yt,er,zr,Fr,ft,wn,ae,_s,ws,Kn,ys,Gn,dn,cn,Qn,Zn;class xs{constructor(t,r,n,a){O(this,ae);De(this,"parent");De(this,"is_pending",!1);De(this,"transform_error");O(this,ze);O(this,la,null);O(this,Fe);O(this,Nt);O(this,Ee);O(this,Ve,null);O(this,ke,null);O(this,Ne,null);O(this,ct,null);O(this,jt,0);O(this,yt,0);O(this,er,!1);O(this,zr,new Set);O(this,Fr,new Set);O(this,ft,null);O(this,wn,bs(()=>(I(this,ft,Mt(v(this,jt))),()=>{I(this,ft,null)})));var o;I(this,ze,t),I(this,Fe,r),I(this,Nt,i=>{var s=z;s.b=this,s.f|=Yn,n(i)}),this.parent=z.b,this.transform_error=a??((o=this.parent)==null?void 0:o.transform_error)??(i=>i),I(this,Ee,Gr(()=>{H(this,ae,Gn).call(this)},ms))}defer_effect(t){po(t,v(this,zr),v(this,Fr))}is_rendered(){return!this.is_pending&&(!this.parent||this.parent.is_rendered())}has_pending_snippet(){return!!v(this,Fe).pending}update_pending_count(t,r){H(this,ae,Qn).call(this,t,r),I(this,jt,v(this,jt)+t),!(!v(this,ft)||v(this,er))&&(I(this,er,!0),nt(()=>{I(this,er,!1),v(this,ft)&&cr(v(this,ft),v(this,jt))}))}get_effect_pending(){return v(this,wn).call(this),b(v(this,ft))}error(t){if(!v(this,Fe).onerror&&!v(this,Fe).failed)throw t;T!=null&&T.is_fork?(v(this,Ve)&&T.skip_effect(v(this,Ve)),v(this,ke)&&T.skip_effect(v(this,ke)),v(this,Ne)&&T.skip_effect(v(this,Ne)),T.oncommit(()=>{H(this,ae,Zn).call(this,t)})):H(this,ae,Zn).call(this,t)}}ze=new WeakMap,la=new WeakMap,Fe=new WeakMap,Nt=new WeakMap,Ee=new WeakMap,Ve=new WeakMap,ke=new WeakMap,Ne=new WeakMap,ct=new WeakMap,jt=new WeakMap,yt=new WeakMap,er=new WeakMap,zr=new WeakMap,Fr=new WeakMap,ft=new WeakMap,wn=new WeakMap,ae=new WeakSet,_s=function(){try{I(this,Ve,Te(()=>v(this,Nt).call(this,v(this,ze))))}catch(t){this.error(t)}},ws=function(t){const r=v(this,Fe).failed,{reset:n,invoke_onerror:a}=H(this,ae,Kn).call(this,t);nt(a),r&&I(this,Ne,Te(()=>{r(v(this,ze),()=>t,()=>n)}))},Kn=function(t){var r=!1,n=!1;const a=()=>{if(r){ss();return}r=!0,n&&Bi(),v(this,Ne)!==null&&zt(v(this,Ne),()=>{I(this,Ne,null)}),H(this,ae,cn).call(this,()=>{H(this,ae,Gn).call(this)})};return{reset:a,invoke_onerror:()=>{var i,s;try{n=!0,(s=(i=v(this,Fe)).onerror)==null||s.call(i,t,a),n=!1}catch(l){$t(l,v(this,Ee)&&v(this,Ee).parent)}}}},ys=function(){const t=v(this,Fe).pending;t&&(this.is_pending=!0,I(this,ke,Te(()=>t(v(this,ze)))),nt(()=>{var r=I(this,ct,document.createDocumentFragment()),n=pt();r.append(n),I(this,Ve,H(this,ae,cn).call(this,()=>Te(()=>v(this,Nt).call(this,n)))),v(this,yt)===0&&(v(this,ze).before(r),I(this,ct,null),zt(v(this,ke),()=>{I(this,ke,null)}),H(this,ae,dn).call(this,T))}))},Gn=function(){try{if(this.is_pending=this.has_pending_snippet(),I(this,yt,0),I(this,jt,0),I(this,Ve,Te(()=>{v(this,Nt).call(this,v(this,ze))})),v(this,yt)>0){var t=I(this,ct,document.createDocumentFragment());xa(v(this,Ve),t);const r=v(this,Fe).pending;I(this,ke,Te(()=>r(v(this,ze))))}else H(this,ae,dn).call(this,T)}catch(r){this.error(r)}},dn=function(t){this.is_pending=!1,t.transfer_effects(v(this,zr),v(this,Fr))},cn=function(t){var r=z,n=U,a=ee;Ae(v(this,Ee)),Be(v(this,Ee)),lr(v(this,Ee).ctx);try{return Ut.ensure(),t()}catch(o){return uo(o),null}finally{Ae(r),Be(n),lr(a)}},Qn=function(t,r){var n;if(!this.has_pending_snippet()){this.parent&&H(n=this.parent,ae,Qn).call(n,t,r);return}I(this,yt,v(this,yt)+t),v(this,yt)===0&&(H(this,ae,dn).call(this,r),v(this,ke)&&zt(v(this,ke),()=>{I(this,ke,null)}),v(this,ct)&&(v(this,ze).before(v(this,ct)),I(this,ct,null)))},Zn=function(t){v(this,Ve)&&(_e(v(this,Ve)),I(this,Ve,null)),v(this,ke)&&(_e(v(this,ke)),I(this,ke,null)),v(this,Ne)&&(_e(v(this,Ne)),I(this,Ne,null));let r=v(this,Fe).failed;const n=a=>{const{reset:o,invoke_onerror:i}=H(this,ae,Kn).call(this,a);i(),r&&I(this,Ne,H(this,ae,cn).call(this,()=>{try{return Te(()=>{var s=z;s.b=this,s.f|=Yn,r(v(this,ze),()=>a,()=>o)})}catch(s){return $t(s,v(this,Ee).parent),null}}))};nt(()=>{var a;try{a=this.transform_error(t)}catch(o){$t(o,v(this,Ee)&&v(this,Ee).parent);return}a!==null&&typeof a=="object"&&typeof a.then=="function"?a.then(n,o=>$t(o,v(this,Ee)&&v(this,Ee).parent)):n(a)})};function bo(e,t,r,n){const a=Br()?dr:Sn;var o=e.filter(h=>!h.settled),i=t.map(a);if(r.length===0&&o.length===0){n(i);return}var s=z,l=ks(),d=o.length===1?o[0].promise:o.length>1?Promise.all(o.map(h=>h.promise)):null;function u(h){if((s.f&Ie)===0){l();try{n([...i,...h])}catch(g){$t(g,s)}mn()}}var p=mo();if(r.length===0){d.then(()=>u([])).finally(p);return}function f(){Promise.all(r.map(h=>$s(h))).then(u).catch(h=>$t(h,s)).finally(p)}d?d.then(()=>{l(),f(),mn()}):f()}function ks(){var e=z,t=U,r=ee,n=T;return function(o=!0){Ae(e),Be(t),lr(r),o&&(e.f&Ie)===0&&(n==null||n.activate(),n==null||n.apply())}}function mn(e=!0){Ae(null),Be(null),lr(null),e&&(T==null||T.deactivate())}function mo(){var e=z,t=e.b,r=T,n=!!(t!=null&&t.is_rendered());return t==null||t.update_pending_count(1,r),r.increment(n,e),()=>{t==null||t.update_pending_count(-1,r),r.decrement(n,e)}}function dr(e){var t=me|pe;return z!==null&&(z.f|=vr),{ctx:ee,deps:null,effects:null,equals:lo,f:t,fn:e,reactions:null,rv:0,v:fe,wv:0,parent:z,ac:null}}const Mr=Symbol("obsolete");function $s(e,t,r){let n=z;n===null&&Ii();var a=void 0,o=Mt(fe),i=!U,s=new Set;return zs(()=>{var h,g;var l=z,d=ro();a=d.promise;try{Promise.resolve(e()).then(d.resolve,_=>{_!==qr&&d.reject(_)}).finally(mn)}catch(_){d.reject(_),mn()}var u=T;if(i){if((l.f&ur)!==0)var p=mo();if((h=n.b)!=null&&h.is_rendered())(g=u.async_deriveds.get(l))==null||g.reject(Mr);else for(const _ of s.values())_.reject(Mr);s.add(d),u.async_deriveds.set(l,d)}const f=(_,x=void 0)=>{p==null||p(),s.delete(d),x!==Mr&&(u.activate(),x?(o.f|=Et,cr(o,x)):((o.f&Et)!==0&&(o.f^=Et),cr(o,_)),u.deactivate())};d.promise.then(f,_=>f(null,_||"unknown"))}),En(()=>{for(const l of s)l.reject(Mr)}),new Promise(l=>{function d(u){function p(){u===a?l(o):d(a)}u.then(p,p)}d(a)})}function Ss(e){const t=dr(e);return Fo(t),t}function Sn(e){const t=dr(e);return t.equals=co,t}function Es(e){var t=e.effects;if(t!==null){e.effects=null;for(var r=0;r<t.length;r+=1)_e(t[r])}}function pa(e){var t,r=z,n=e.parent;if(!bt&&n!==null&&e.v!==fe&&(n.f&(Ie|$e))!==0)return os(),e.v;Ae(n);try{e.f&=~Vt,Es(e),t=Yo(e)}finally{Ae(r)}return t}function go(e){var t=pa(e);if(!e.equals(t)&&(e.wv=Uo(),(!(T!=null&&T.is_fork)||e.deps===null)&&(T!==null?(T.capture(e,t,!0),Dr==null||Dr.capture(e,t,!0)):e.v=t,e.deps===null))){de(e,ve);return}bt||(xe!==null?(ma()||T!=null&&T.is_fork)&&xe.set(e,t):va(e))}function Ps(e){var t;if(e.effects!==null)for(const r of e.effects)(r.teardown||r.ac)&&((t=r.teardown)==null||t.call(r),r.ac!==null&&hr(()=>{r.ac.abort(qr),r.ac=null}),r.fn!==null&&(r.teardown=Ai),Ir(r,0),ga(r))}function xo(e){if(e.effects!==null)for(const t of e.effects)t.teardown&&t.fn!==null&&Ht(t)}let Ln=null,Gt=null,T=null,Dr=null,xe=null,Xn=null,Lr=!1,Nn=!1,Zt=null,fn=null;var Da=0;let Ms=1;var tr,kt,It,rr,nr,ar,ut,or,Pe,Vr,vt,Ke,et,ir,Rt,G,Jn,Tr,ea,_o,wo,Qt,Ts,Ar;const yn=class yn{constructor(){O(this,G);De(this,"id",Ms++);O(this,tr,!1);De(this,"linked",!0);O(this,kt,null);O(this,It,null);De(this,"async_deriveds",new Map);De(this,"current",new Map);De(this,"previous",new Map);O(this,rr,new Set);O(this,nr,new Set);O(this,ar,0);O(this,ut,new Map);O(this,or,null);O(this,Pe,[]);O(this,Vr,[]);O(this,vt,new Set);O(this,Ke,new Set);O(this,et,new Map);O(this,ir,new Set);De(this,"is_fork",!1);O(this,Rt,!1);Gt===null?Ln=Gt=this:(I(Gt,It,this),I(this,kt,Gt)),Gt=this}skip_effect(t){v(this,et).has(t)||v(this,et).set(t,{d:[],m:[]}),v(this,ir).delete(t)}unskip_effect(t,r=n=>this.schedule(n)){var n=v(this,et).get(t);if(n){v(this,et).delete(t);for(var a of n.d)de(a,pe),r(a);for(a of n.m)de(a,Ye),r(a)}v(this,ir).add(t)}capture(t,r,n=!1){t.v!==fe&&!this.previous.has(t)&&this.previous.set(t,t.v),(t.f&Et)===0&&(this.current.set(t,[r,n]),xe==null||xe.set(t,r)),this.is_fork||(t.v=r)}activate(){T=this}deactivate(){T=null,xe=null}flush(){try{Nn=!0,T=this,H(this,G,Tr).call(this)}finally{Da=0,Xn=null,Zt=null,fn=null,Nn=!1,T=null,xe=null,ot.clear()}}discard(){var t;for(const r of v(this,nr))r(this);v(this,nr).clear();for(const r of this.async_deriveds.values())r.reject(Mr);H(this,G,Ar).call(this),(t=v(this,or))==null||t.resolve()}register_created_effect(t){v(this,Vr).push(t)}increment(t,r){if(I(this,ar,v(this,ar)+1),t){let n=v(this,ut).get(r)??0;v(this,ut).set(r,n+1)}}decrement(t,r){if(I(this,ar,v(this,ar)-1),t){let n=v(this,ut).get(r)??0;n===1?v(this,ut).delete(r):v(this,ut).set(r,n-1)}v(this,Rt)||(I(this,Rt,!0),nt(()=>{I(this,Rt,!1),this.linked&&this.flush()}))}transfer_effects(t,r){for(const n of t)v(this,vt).add(n);for(const n of r)v(this,Ke).add(n);t.clear(),r.clear()}oncommit(t){v(this,rr).add(t)}ondiscard(t){v(this,nr).add(t)}settled(){return(v(this,or)??I(this,or,ro())).promise}static ensure(){if(T===null){const t=T=new yn;!Nn&&!Lr&&nt(()=>{v(t,tr)||t.flush()})}return T}apply(){{xe=null;return}}schedule(t){var a;if(Xn=t,(a=t.b)!=null&&a.is_pending&&(t.f&(sr|Yr|fa))!==0&&(t.f&ur)===0){t.b.defer_effect(t);return}for(var r=t;r.parent!==null;){r=r.parent;var n=r.f;if(Zt!==null&&r===z&&(U===null||(U.f&me)===0))return;if((n&(ht|qe))!==0){if((n&ve)===0)return;r.f^=ve}}v(this,Pe).push(r)}};tr=new WeakMap,kt=new WeakMap,It=new WeakMap,rr=new WeakMap,nr=new WeakMap,ar=new WeakMap,ut=new WeakMap,or=new WeakMap,Pe=new WeakMap,Vr=new WeakMap,vt=new WeakMap,Ke=new WeakMap,et=new WeakMap,ir=new WeakMap,Rt=new WeakMap,G=new WeakSet,Jn=function(){if(this.is_fork)return!0;for(const n of v(this,ut).keys()){for(var t=n,r=!1;t.parent!==null;){if(v(this,et).has(t)){r=!0;break}t=t.parent}if(!r)return!0}return!1},Tr=function(){var l,d,u,p;I(this,tr,!0),Da++>1e3&&(H(this,G,Ar).call(this),Cs());for(const f of v(this,vt))v(this,Ke).delete(f),de(f,pe),this.schedule(f);for(const f of v(this,Ke))de(f,Ye),this.schedule(f);const t=v(this,Pe);I(this,Pe,[]),this.apply();var r=Zt=[],n=[],a=fn=[];for(const f of t)try{H(this,G,ea).call(this,f,r,n)}catch(h){throw $o(f),H(this,G,Jn).call(this)||this.discard(),h}if(T=null,a.length>0){var o=yn.ensure();for(const f of a)o.schedule(f)}if(Zt=null,fn=null,H(this,G,Jn).call(this)){H(this,G,Qt).call(this,n),H(this,G,Qt).call(this,r);for(const[f,h]of v(this,et))ko(f,h);a.length>0&&H(l=T,G,Tr).call(l);return}const i=H(this,G,_o).call(this);if(i){H(this,G,Qt).call(this,n),H(this,G,Qt).call(this,r),H(d=i,G,wo).call(d,this);return}v(this,vt).clear(),v(this,Ke).clear();for(const f of v(this,rr))f(this);v(this,rr).clear(),Dr=this,La(n),La(r),Dr=null,(u=v(this,or))==null||u.resolve();var s=T;if(v(this,ar)===0&&(v(this,Pe).length===0||s!==null)&&H(this,G,Ar).call(this),v(this,Pe).length>0)if(s!==null){const f=s;v(f,Pe).push(...v(this,Pe).filter(h=>!v(f,Pe).includes(h)))}else s=this;s!==null&&(ot.clear(),H(p=s,G,Tr).call(p))},ea=function(t,r,n){t.f^=ve;for(var a=t.first;a!==null;){var o=a.f,i=(o&(qe|ht))!==0,s=i&&(o&ve)!==0,l=s||(o&$e)!==0||v(this,et).has(a);if(!l&&a.fn!==null){i?a.f^=ve:(o&sr)!==0?r.push(a):br(a)&&((o&Qe)!==0&&v(this,Ke).add(a),Ht(a));var d=a.first;if(d!==null){a=d;continue}}for(;a!==null;){var u=a.next;if(u!==null){a=u;break}a=a.parent}}},_o=function(){for(var t=v(this,kt);t!==null;){if(!t.is_fork){for(const[r,[,n]]of this.current)if(t.current.has(r)&&!n)return t}t=v(t,kt)}return null},wo=function(t){var n;for(const[a,o]of t.current)!this.previous.has(a)&&t.previous.has(a)&&this.previous.set(a,t.previous.get(a)),this.current.set(a,o);for(const[a,o]of t.async_deriveds){const i=this.async_deriveds.get(a);i&&o.promise.then(i.resolve).catch(i.reject)}t.async_deriveds.clear(),this.transfer_effects(v(t,vt),v(t,Ke));const r=a=>{var o=a.reactions;if(o!==null&&!((a.f&me)!==0&&(a.f&(pe|Ye))===0))for(const l of o){var i=l.f;if((i&me)!==0)r(l);else{var s=l;i&(Jt|Qe)&&!this.async_deriveds.has(s)&&(v(this,Ke).delete(s),de(s,pe),this.schedule(s))}}};for(const a of this.current.keys())r(a);this.oncommit(()=>t.discard()),H(n=t,G,Ar).call(n),T=this,H(this,G,Tr).call(this)},Qt=function(t){for(var r=0;r<t.length;r+=1)po(t[r],v(this,vt),v(this,Ke))},Ts=function(){var p;for(let f=Ln;f!==null;f=v(f,It)){var t=f.id<this.id,r=[];for(const[h,[g,_]]of this.current){if(f.current.has(h)){var n=f.current.get(h)[0];if(t&&g!==n)f.current.set(h,[g,_]);else continue}r.push(h)}if(t)for(const[h,g]of this.async_deriveds){const _=f.async_deriveds.get(h);_&&g.promise.then(_.resolve).catch(_.reject)}var a=[...f.current.keys()].filter(h=>!f.current.get(h)[1]);if(!(!v(f,tr)||a.length===0)){var o=a.filter(h=>!this.current.has(h));if(o.length===0)t&&f.discard();else if(r.length>0){if(t)for(const h of v(this,ir))f.unskip_effect(h,g=>{var _;(g.f&(Qe|Jt))!==0?f.schedule(g):H(_=f,G,Qt).call(_,[g])});f.activate();var i=new Set,s=new Map;for(var l of r)yo(l,o,i,s);s=new Map;var d=[...f.current].filter(([h,g])=>{const _=this.current.get(h);return _?_[0]!==g[0]||_[1]!==g[1]:!0}).map(([h])=>h);if(d.length>0)for(const h of v(this,Vr))(h.f&(Ie|$e|hn))===0&&ha(h,d,s)&&((h.f&(Jt|Qe))!==0?(de(h,pe),f.schedule(h)):v(f,vt).add(h));if(v(f,Pe).length>0&&!v(f,Rt)){f.apply();for(var u of v(f,Pe))H(p=f,G,ea).call(p,u,[],[]);I(f,Pe,[])}f.deactivate()}}}},Ar=function(){if(this.linked){var t=v(this,kt),r=v(this,It);t===null?Ln=r:I(t,It,r),r===null?Gt=t:I(r,kt,t),this.linked=!1}};let Ut=yn;function As(e){var t=Lr;Lr=!0;try{for(var r;;){if(fs(),T===null)return r;T.flush()}}finally{Lr=t}}function Cs(){try{Vi()}catch(e){$t(e,Xn)}}let We=null;function La(e){var t=e.length;if(t!==0){for(var r=0;r<t;){var n=e[r++];if((n.f&(Ie|$e))===0&&br(n)&&(We=new Set,Ht(n),n.deps===null&&n.first===null&&n.nodes===null&&n.teardown===null&&n.ac===null&&Ro(n),(We==null?void 0:We.size)>0)){ot.clear();for(const a of We){if((a.f&(Ie|$e))!==0)continue;const o=[a];let i=a.parent;for(;i!==null;)We.has(i)&&(We.delete(i),o.push(i)),i=i.parent;for(let s=o.length-1;s>=0;s--){const l=o[s];(l.f&(Ie|$e))===0&&Ht(l)}}We.clear()}}We=null}}function yo(e,t,r,n){if(!r.has(e)&&(r.add(e),e.reactions!==null))for(const a of e.reactions){const o=a.f;(o&me)!==0?yo(a,t,r,n):(o&(Jt|Qe))!==0&&(o&pe)===0&&ha(a,t,n)&&(de(a,pe),ba(a))}}function ha(e,t,r){const n=r.get(e);if(n!==void 0)return n;if(e.deps!==null)for(const a of e.deps){if(pn.call(t,a))return!0;if((a.f&me)!==0&&ha(a,t,r))return r.set(a,!0),!0}return r.set(e,!1),!1}function ba(e){T.schedule(e)}function ko(e,t){if(!((e.f&qe)!==0&&(e.f&ve)!==0)){(e.f&pe)!==0?t.d.push(e):(e.f&Ye)!==0&&t.m.push(e),de(e,ve);for(var r=e.first;r!==null;)ko(r,t),r=r.next}}function $o(e){de(e,ve);for(var t=e.first;t!==null;)$o(t),t=t.next}let gn=new Set;const ot=new Map;let So=!1;function Mt(e,t){var r={f:0,v:e,reactions:null,equals:lo,rv:0,wv:0};return r}function xt(e,t){const r=Mt(e);return Fo(r),r}function J(e,t=!1,r=!0){var a;const n=Mt(e);return t||(n.equals=co),pr&&r&&ee!==null&&ee.l!==null&&((a=ee.l).s??(a.s=[])).push(n),n}function M(e,t,r=!1){U!==null&&(!Ze||(U.f&hn)!==0)&&Br()&&(U.f&(me|Qe|Jt|hn))!==0&&(it===null||!it.has(e))&&qi();let n=r?Xt(t):t;return cr(e,n,fn)}function cr(e,t,r=null){if(!e.equals(t)){bt?ot.set(e,t):ot.has(e)||ot.set(e,e.v);var n=Ut.ensure();if(n.capture(e,t),(e.f&me)!==0){const a=e;(e.f&pe)!==0&&pa(a),xe===null&&va(a)}e.wv=Uo(),Eo(e,pe,r),Br()&&z!==null&&(z.f&ve)!==0&&(z.f&(qe|ht))===0&&(Oe===null?Us([e]):Oe.push(e)),!n.is_fork&&gn.size>0&&!So&&Ds()}return t}function Ds(){So=!1;for(const e of gn){(e.f&ve)!==0&&de(e,Ye);let t;try{t=br(e)}catch{t=!0}t&&Ht(e)}gn.clear()}function Na(e,t=1){var r=b(e),n=t===1?r++:r--;return M(e,r),n}function Nr(e){M(e,e.v+1)}function Eo(e,t,r){var n=e.reactions;if(n!==null)for(var a=Br(),o=n.length,i=0;i<o;i++){var s=n[i],l=s.f;if(!(!a&&s===z)){var d=(l&pe)===0;if(d&&de(s,t),(l&hn)!==0)gn.add(s);else if((l&me)!==0){var u=s;xe==null||xe.delete(u),(l&Vt)===0&&(l&He&&(z===null||(z.f&bn)===0)&&(s.f|=Vt),Eo(u,Ye,r))}else if(d){var p=s;(l&Qe)!==0&&We!==null&&We.add(p),r!==null?r.push(p):ba(p)}}}}function Xt(e){if(typeof e!="object"||e===null||at in e)return e;const t=ca(e);if(t!==Mi&&t!==Ti)return e;var r=new Map,n=da(e),a=xt(0),o=Ft,i=s=>{if(Ft===o)return s();var l=U,d=Ft;Be(null),Oa(o);var u=s();return Be(l),Oa(d),u};return n&&r.set("length",xt(e.length)),new Proxy(e,{defineProperty(s,l,d){(!("value"in d)||d.configurable===!1||d.enumerable===!1||d.writable===!1)&&Hi();var u=r.get(l);return u===void 0?i(()=>{var p=xt(d.value);return r.set(l,p),p}):M(u,d.value,!0),!0},deleteProperty(s,l){var d=r.get(l);if(d===void 0){if(l in s){const u=i(()=>xt(fe));r.set(l,u),Nr(a)}}else M(d,fe),Nr(a);return!0},get(s,l,d){var h;if(l===at)return e;var u=r.get(l),p=l in s;if(u===void 0&&(!p||(h=St(s,l))!=null&&h.writable)&&(u=i(()=>{var g=Xt(p?s[l]:fe),_=xt(g);return _}),r.set(l,u)),u!==void 0){var f=b(u);return f===fe?void 0:f}return Reflect.get(s,l,d)},getOwnPropertyDescriptor(s,l){var d=Reflect.getOwnPropertyDescriptor(s,l);if(d&&"value"in d){var u=r.get(l);u&&(d.value=b(u))}else if(d===void 0){var p=r.get(l),f=p==null?void 0:p.v;if(p!==void 0&&f!==fe)return{enumerable:!0,configurable:!0,value:f,writable:!0}}return d},has(s,l){var f;if(l===at)return!0;var d=r.get(l),u=d!==void 0&&d.v!==fe||Reflect.has(s,l);if(d!==void 0||z!==null&&(!u||(f=St(s,l))!=null&&f.writable)){d===void 0&&(d=i(()=>{var h=u?Xt(s[l]):fe,g=xt(h);return g}),r.set(l,d));var p=b(d);if(p===fe)return!1}return u},set(s,l,d,u){var P;var p=r.get(l),f=l in s;if(n&&l==="length")for(var h=d;h<p.v;h+=1){var g=r.get(h+"");g!==void 0?M(g,fe):h in s&&(g=i(()=>xt(fe)),r.set(h+"",g))}if(p===void 0)(!f||(P=St(s,l))!=null&&P.writable)&&(p=i(()=>xt(void 0)),M(p,Xt(d)),r.set(l,p));else{f=p.v!==fe;var _=i(()=>Xt(d));M(p,_)}var x=Reflect.getOwnPropertyDescriptor(s,l);if(x!=null&&x.set&&x.set.call(u,d),!f){if(n&&typeof l=="string"){var w=r.get("length"),$=Number(l);Number.isInteger($)&&$>=w.v&&M(w,$+1)}Nr(a)}return!0},ownKeys(s){b(a);var l=Reflect.ownKeys(s).filter(p=>{var f=r.get(p);return f===void 0||f.v!==fe});for(var[d,u]of r)u.v!==fe&&!(d in s)&&l.push(d);return l},setPrototypeOf(){Yi()}})}function ja(e){try{if(e!==null&&typeof e=="object"&&at in e)return e[at]}catch{}return e}function Ls(e,t){return Object.is(ja(e),ja(t))}var Ia,Po,Mo,To;function Ns(){if(Ia===void 0){Ia=window,Po=/Firefox/.test(navigator.userAgent);var e=Element.prototype,t=Node.prototype,r=Text.prototype;Mo=St(t,"firstChild").get,To=St(t,"nextSibling").get,Aa(e)&&(e[Bn]=void 0,e[sn]=null,e[Wn]=void 0,e.__e=void 0),Aa(r)&&(r[Pr]=void 0)}}function pt(e=""){return document.createTextNode(e)}function fr(e){return Mo.call(e)}function Wr(e){return To.call(e)}function c(e,t){return fr(e)}function V(e,t=!1){{var r=fr(e);return r instanceof Comment&&r.data===""?Wr(r):r}}function m(e,t=1,r=!1){let n=e;for(;t--;)n=Wr(n);return n}function js(e){e.textContent=""}function Ao(){return!1}function Co(e,t,r){return t==null||t===so?r?document.createElement(e,{is:r}):document.createElement(e):r?document.createElementNS(t,e,{is:r}):document.createElementNS(t,e)}function Do(e){z===null&&(U===null&&Fi(),zi()),bt&&Oi()}function Is(e,t){var r=t.last;r===null?t.last=t.first=e:(r.next=e,e.prev=r,t.last=e)}function Xe(e,t){var r=z;r!==null&&(r.f&$e)!==0&&(e|=$e);var n={ctx:ee,deps:null,nodes:null,f:e|pe|He,first:null,fn:t,last:null,next:null,parent:r,b:r&&r.b,prev:null,teardown:null,wv:0,ac:null};T==null||T.register_created_effect(n);var a=n;if((e&sr)!==0)Zt!==null?Zt.push(n):Ut.ensure().schedule(n);else if(t!==null){try{Ht(n)}catch(i){throw _e(n),i}a.deps===null&&a.teardown===null&&a.nodes===null&&a.first===a.last&&(a.f&vr)===0&&(a=a.first,(e&Qe)!==0&&(e&Pt)!==0&&a!==null&&(a.f|=Pt))}if(a!==null&&(a.parent=r,r!==null&&Is(a,r),U!==null&&(U.f&me)!==0&&(e&ht)===0)){var o=U;(o.effects??(o.effects=[])).push(a)}return n}function ma(){return U!==null&&!Ze}function En(e){const t=Xe(Yr,null);return de(t,ve),t.teardown=e,t}function ta(e){Do();var t=z.f,r=!U&&(t&qe)!==0&&ee!==null&&!ee.i;if(r){var n=ee;(n.e??(n.e=[])).push(e)}else return Lo(e)}function Lo(e){return Xe(sr|no,e)}function Rs(e){return Do(),Xe(Yr|no,e)}function Os(e){Ut.ensure();const t=Xe(ht|vr,e);return(r={})=>new Promise(n=>{r.outro?zt(t,()=>{_e(t),n(void 0)}):(_e(t),n(void 0))})}function Pn(e){return Xe(sr,e)}function wt(e,t){var r=ee,n={effect:null,ran:!1,deps:e};r.l.$.push(n),n.effect=Kr(()=>{if(e(),!n.ran){n.ran=!0;var a=z;try{Ae(a.parent),le(t)}finally{Ae(a)}}})}function No(){var e=ee;Kr(()=>{for(var t of e.l.$){t.deps();var r=t.effect;(r.f&ve)!==0&&r.deps!==null&&de(r,Ye),br(r)&&Ht(r),t.ran=!1}})}function zs(e){return Xe(Jt|vr,e)}function Kr(e,t=0){return Xe(Yr|t,e)}function ue(e,t=[],r=[],n=[]){bo(n,t,r,a=>{Xe(Yr,()=>{e(...a.map(b))})})}function Gr(e,t=0){var r=Xe(Qe|t,e);return r}function jo(e,t=0){var r=Xe(fa|t,e);return r}function Te(e){return Xe(qe|vr,e)}function Io(e){var t=e.teardown;if(t!==null){const r=bt,n=U;Ra(!0),Be(null);try{t.call(null)}finally{Ra(r),Be(n)}}}function ga(e,t=!1){var r=e.first;for(e.first=e.last=null;r!==null;){const a=r.ac;a!==null&&hr(()=>{a.abort(qr)});var n=r.next;(r.f&ht)!==0?r.parent=null:_e(r,t),r=n}}function Fs(e){for(var t=e.first;t!==null;){var r=t.next;(t.f&qe)===0&&_e(t),t=r}}function _e(e,t=!0){var r=!1;(t||(e.f&Li)!==0)&&e.nodes!==null&&e.nodes.end!==null&&(Vs(e.nodes.start,e.nodes.end),r=!0),e.f|=qn,ga(e,t&&!r),Ir(e,0);var n=e.nodes&&e.nodes.t;if(n!==null)for(const o of n)o.stop();Io(e),e.f^=qn,e.f|=Ie;var a=e.parent;a!==null&&a.first!==null&&Ro(e),e.next=e.prev=e.teardown=e.ctx=e.deps=e.fn=e.nodes=e.ac=e.b=null}function Vs(e,t){for(;e!==null;){var r=e===t?null:Wr(e);e.remove(),e=r}}function Ro(e){var t=e.parent,r=e.prev,n=e.next;r!==null&&(r.next=n),n!==null&&(n.prev=r),t!==null&&(t.first===e&&(t.first=n),t.last===e&&(t.last=r))}function zt(e,t,r=!0){var n=[];Oo(e,n,!0);var a=()=>{r&&_e(e),t&&t()},o=n.length;if(o>0){var i=()=>--o||a();for(var s of n)s.out(i)}else a()}function Oo(e,t,r){if((e.f&$e)===0){e.f^=$e;var n=e.nodes&&e.nodes.t;if(n!==null)for(const s of n)(s.is_global||r)&&t.push(s);for(var a=e.first;a!==null;){var o=a.next;if((a.f&ht)===0){var i=(a.f&Pt)!==0||(a.f&qe)!==0&&(e.f&Qe)!==0;Oo(a,t,i?r:!1)}a=o}}}function xn(e){zo(e,!0)}function zo(e,t){if((e.f&$e)!==0){e.f^=$e,(e.f&ve)===0&&(de(e,pe),Ut.ensure().schedule(e));for(var r=e.first;r!==null;){var n=r.next,a=(r.f&Pt)!==0||(r.f&qe)!==0;zo(r,a?t:!1),r=n}var o=e.nodes&&e.nodes.t;if(o!==null)for(const i of o)(i.is_global||t)&&i.in()}}function xa(e,t){if(e.nodes)for(var r=e.nodes.start,n=e.nodes.end;r!==null;){var a=r===n?null:Wr(r);t.append(r),r=a}}let un=!1,bt=!1;function Ra(e){bt=e}let U=null,Ze=!1;function Be(e){U=e}let z=null;function Ae(e){z=e}let it=null;function Fo(e){U!==null&&(it??(it=new Set)).add(e)}let Me=null,Le=0,Oe=null;function Us(e){Oe=e}let Vo=1,Dt=0,Ft=Dt;function Oa(e){Ft=e}function Uo(){return++Vo}function br(e){var t=e.f;if((t&pe)!==0)return!0;if(t&me&&(e.f&=~Vt),(t&Ye)!==0){for(var r=e.deps,n=r.length,a=0;a<n;a++){var o=r[a];if(br(o)&&go(o),o.wv>e.wv)return!0}(t&He)!==0&&xe===null&&de(e,ve)}return!1}function Ho(e,t,r=!0){var n=e.reactions;if(n!==null&&!(it!==null&&it.has(e)))for(var a=0;a<n.length;a++){var o=n[a];(o.f&me)!==0?Ho(o,t,!1):t===o&&(r?de(o,pe):(o.f&ve)!==0&&de(o,Ye),ba(o))}}function Yo(e){var _;var t=Me,r=Le,n=Oe,a=U,o=it,i=ee,s=Ze,l=Ft,d=e.f;Me=null,Le=0,Oe=null,U=(d&(qe|ht))===0?e:null,it=null,lr(e.ctx),Ze=!1,Ft=++Dt,e.ac!==null&&(hr(()=>{e.ac.abort(qr)}),e.ac=null);try{e.f|=bn;var u=e.fn,p=u();e.f|=ur;var f=e.deps,h=T==null?void 0:T.is_fork;if(Me!==null){var g;if(h||Ir(e,Le),f!==null&&Le>0)for(f.length=Le+Me.length,g=0;g<Me.length;g++)f[Le+g]=Me[g];else e.deps=f=Me;if(ma()&&(e.f&He)!==0)for(g=Le;g<f.length;g++)((_=f[g]).reactions??(_.reactions=[])).push(e)}else!h&&f!==null&&Le<f.length&&(Ir(e,Le),f.length=Le);if(Br()&&Oe!==null&&!Ze&&f!==null&&(e.f&(me|Ye|pe))===0)for(g=0;g<Oe.length;g++)Ho(Oe[g],e);if(a!==null&&a!==e){if(Dt++,a.deps!==null)for(let x=0;x<r;x+=1)a.deps[x].rv=Dt;if(t!==null)for(const x of t)x.rv=Dt;Oe!==null&&(n===null?n=Oe:n.push(...Oe))}return(e.f&Et)!==0&&(e.f^=Et),p}catch(x){return uo(x)}finally{e.f^=bn,Me=t,Le=r,Oe=n,U=a,it=o,lr(i),Ze=s,Ft=l}}function Hs(e,t){let r=t.reactions;if(r!==null){var n=Ei.call(r,e);if(n!==-1){var a=r.length-1;a===0?r=t.reactions=null:(r[n]=r[a],r.pop())}}if(r===null&&(t.f&me)!==0&&(Me===null||!pn.call(Me,t))){var o=t;(o.f&He)!==0&&(o.f^=He,o.f&=~Vt),o.v!==fe&&va(o),o.ac!==null&&hr(()=>{o.ac.abort(qr),o.ac=null,de(o,pe)}),Ps(o),Ir(o,0)}}function Ir(e,t){var r=e.deps;if(r!==null)for(var n=t;n<r.length;n++)Hs(e,r[n])}function Ht(e){var t=e.f;if((t&Ie)===0){de(e,ve);var r=z,n=un;z=e,un=(t&(qe|ht))===0;try{(t&(Qe|fa))!==0?Fs(e):ga(e),Io(e);var a=Yo(e);e.teardown=typeof a=="function"?a:null,e.wv=Vo;var o;eo&&ds&&(e.f&pe)!==0&&e.deps}finally{un=n,z=r}}}async function Ys(){await Promise.resolve(),As()}function b(e){var t=e.f,r=(t&me)!==0;if(U!==null&&!Ze){var n=z!==null&&(z.f&Ie)!==0;if(!n&&(it===null||!it.has(e))){var a=U.deps;if((U.f&bn)!==0)e.rv<Dt&&(e.rv=Dt,Me===null&&a!==null&&a[Le]===e?Le++:Me===null?Me=[e]:Me.push(e));else{U.deps??(U.deps=[]),pn.call(U.deps,e)||U.deps.push(e);var o=e.reactions;o===null?e.reactions=[U]:pn.call(o,U)||o.push(U)}}}if(bt&&ot.has(e))return ot.get(e);if(r){var i=e;if(bt){var s=i.v;return((i.f&ve)===0&&i.reactions!==null||Bo(i))&&(s=pa(i)),ot.set(i,s),s}var l=(i.f&He)===0&&!Ze&&U!==null&&(un||(U.f&He)!==0),d=(i.f&ur)===0;br(i)&&(l&&(i.f|=He),go(i)),l&&!d&&(xo(i),qo(i))}if(xe!=null&&xe.has(e))return xe.get(e);if((e.f&Et)!==0)throw e.v;return e.v}function qo(e){if(e.f|=He,e.deps!==null)for(const t of e.deps)(t.reactions??(t.reactions=[])).push(e),(t.f&me)!==0&&(t.f&He)===0&&(xo(t),qo(t))}function Bo(e){if(e.v===fe)return!0;if(e.deps===null)return!1;for(const t of e.deps)if(ot.has(t)||(t.f&me)!==0&&Bo(t))return!0;return!1}function le(e){var t=Ze;try{return Ze=!0,e()}finally{Ze=t}}function dt(e){if(!(typeof e!="object"||!e||e instanceof EventTarget)){if(at in e)ra(e);else if(!Array.isArray(e))for(let t in e){const r=e[t];typeof r=="object"&&r&&at in r&&ra(r)}}}function ra(e,t=new Set){if(typeof e=="object"&&e!==null&&!(e instanceof EventTarget)&&!t.has(e)){t.add(e),e instanceof Date&&e.getTime();for(let n in e)try{ra(e[n],t)}catch{}const r=ca(e);if(r!==Object.prototype&&r!==Array.prototype&&r!==Map.prototype&&r!==Set.prototype&&r!==Date.prototype){const n=to(r);for(let a in n){const o=n[a].get;if(o)try{o.call(e)}catch{}}}}}function qs(e){return e.endsWith("capture")&&e!=="gotpointercapture"&&e!=="lostpointercapture"}const Bs=["beforeinput","click","change","dblclick","contextmenu","focusin","focusout","input","keydown","keyup","mousedown","mousemove","mouseout","mouseover","mouseup","pointerdown","pointermove","pointerout","pointerover","pointerup","touchend","touchmove","touchstart"];function Ws(e){return Bs.includes(e)}const Ks={formnovalidate:"formNoValidate",ismap:"isMap",nomodule:"noModule",playsinline:"playsInline",readonly:"readOnly",defaultvalue:"defaultValue",defaultchecked:"defaultChecked",srcobject:"srcObject",novalidate:"noValidate",allowfullscreen:"allowFullscreen",disablepictureinpicture:"disablePictureInPicture",disableremoteplayback:"disableRemotePlayback"};function Gs(e){return e=e.toLowerCase(),Ks[e]??e}const Qs=["touchstart","touchmove"];function Zs(e){return Qs.includes(e)}const Lt=Symbol("events"),Wo=new Set,na=new Set;function Ko(e,t,r,n={}){function a(o){if(n.capture||aa.call(t,o),!o.cancelBubble)return hr(()=>r==null?void 0:r.call(this,o))}return e.startsWith("pointer")||e.startsWith("touch")||e==="wheel"?nt(()=>{t.addEventListener(e,a,n)}):t.addEventListener(e,a,n),a}function we(e,t,r,n,a){var o={capture:n,passive:a},i=Ko(e,t,r,o);(t===document.body||t===window||t===document||t instanceof HTMLMediaElement)&&En(()=>{t.removeEventListener(e,i,o)})}function Xs(e,t,r){(t[Lt]??(t[Lt]={}))[e]=r}function Js(e){for(var t=0;t<e.length;t++)Wo.add(e[t]);for(var r of na)r(e)}let jn=null,In=!1;function aa(e){var _,x;var t=this,r=t.ownerDocument,n=e.type,a=((_=e.composedPath)==null?void 0:_.call(e))||[],o=a[0]||e.target;jn=e,In||(In=!0,setTimeout(()=>{In=!1,jn=null}));var i=0,s=jn===e&&e[Lt];if(s){var l=a.indexOf(s);if(l!==-1&&(t===document||t===window)){e[Lt]=t;return}var d=a.indexOf(t);if(d===-1)return;l<=d&&(i=l)}if(o=a[i]||e.target,o!==t){Pi(e,"currentTarget",{configurable:!0,get(){return o||r}});var u=U,p=z;Be(null),Ae(null);try{for(var f,h=[];o!==null&&o!==t;){try{var g=(x=o[Lt])==null?void 0:x[n];g!=null&&(!o.disabled||e.target===o)&&g.call(o,e)}catch(w){f?h.push(w):f=w}if(e.cancelBubble)break;i++,o=i<a.length?a[i]:null}if(f){for(let w of h)queueMicrotask(()=>{throw w});throw f}}finally{e[Lt]=t,delete e.currentTarget,Be(u),Ae(p)}}}var Ga;const Rn=((Ga=globalThis==null?void 0:globalThis.window)==null?void 0:Ga.trustedTypes)&&globalThis.window.trustedTypes.createPolicy("svelte-trusted-html",{createHTML:e=>e});function el(e){return(Rn==null?void 0:Rn.createHTML(e))??e}function Go(e){var t=Co("template");return t.innerHTML=el(e.replaceAll("<!>","<!---->")),t.content}function Rr(e,t){var r=z;r.nodes===null&&(r.nodes={start:e,end:t,a:null,t:null})}function L(e,t){var r=(t&ts)!==0,n=(t&rs)!==0,a,o=!e.startsWith("<!>");return()=>{a===void 0&&(a=Go(o?e:"<!>"+e),r||(a=fr(a)));var i=n||Po?document.importNode(a,!0):a.cloneNode(!0);if(r){var s=fr(i),l=i.lastChild;Rr(s,l)}else Rr(i,i);return i}}function tl(e,t,r="svg"){var n=!e.startsWith("<!>"),a=`<${r}>${n?e:"<!>"+e}</${r}>`,o;return()=>{if(!o){var i=Go(a),s=fr(i);o=fr(s)}var l=o.cloneNode(!0);return Rr(l,l),l}}function rl(e,t){return tl(e,t,"svg")}function W(){var e=document.createDocumentFragment(),t=document.createComment(""),r=pt();return e.append(t,r),Rr(t,r),e}function k(e,t){e!==null&&e.before(t)}function se(e,t){var r=t==null?"":typeof t=="object"?`${t}`:t;r!==(e[Pr]??(e[Pr]=e.nodeValue))&&(e[Pr]=r,e.nodeValue=`${r}`)}function za(e,t){return nl(e,t)}const an=new Map;function nl(e,{target:t,anchor:r,props:n={},events:a,context:o,intro:i=!0,transformError:s}){Ns();var l=void 0,d=Os(()=>{var u=r??t.appendChild(pt());gs(u,{pending:()=>{}},h=>{Yt({});var g=ee;o&&(g.c=o),a&&(n.$$events=a),l=e(h,n)||{},qt()},s);var p=new Set,f=h=>{for(var g=0;g<h.length;g++){var _=h[g];if(!p.has(_)){p.add(_);var x=Zs(_);for(const P of[t,document]){var w=an.get(P);w===void 0&&(w=new Map,an.set(P,w));var $=w.get(_);$===void 0?(P.addEventListener(_,aa,{passive:x}),w.set(_,1)):w.set(_,$+1)}}}};return f($n(Wo)),na.add(f),()=>{var x;for(var h of p)for(const w of[t,document]){var g=an.get(w),_=g.get(h);--_==0?(w.removeEventListener(h,aa),g.delete(h),g.size===0&&an.delete(w)):g.set(h,_)}na.delete(f),u!==r&&((x=u.parentNode)==null||x.removeChild(u))}});return al.set(l,d),l}let al=new WeakMap;var Ge,tt,je,Ot,Ur,Hr,kn;class _a{constructor(t,r=!0){De(this,"anchor");O(this,Ge,new Map);O(this,tt,new Map);O(this,je,new Map);O(this,Ot,new Set);O(this,Ur,!0);O(this,Hr,t=>{if(v(this,Ge).has(t)){var r=v(this,Ge).get(t),n=v(this,tt).get(r);if(n)xn(n),v(this,Ot).delete(r);else{var a=v(this,je).get(r);a&&(xn(a.effect),v(this,tt).set(r,a.effect),v(this,je).delete(r),a.fragment.lastChild.remove(),this.anchor.before(a.fragment),n=a.effect)}for(const[o,i]of v(this,Ge)){if(v(this,Ge).delete(o),o===t)break;const s=v(this,je).get(i);s&&(_e(s.effect),v(this,je).delete(i))}for(const[o,i]of v(this,tt)){if(o===r||v(this,Ot).has(o))continue;const s=()=>{if(Array.from(v(this,Ge).values()).includes(o)){var d=document.createDocumentFragment();xa(i,d),d.append(pt()),v(this,je).set(o,{effect:i,fragment:d})}else _e(i);v(this,Ot).delete(o),v(this,tt).delete(o)};v(this,Ur)||!n?(v(this,Ot).add(o),zt(i,s,!1)):s()}}});O(this,kn,t=>{v(this,Ge).delete(t);const r=Array.from(v(this,Ge).values());for(const[n,a]of v(this,je))r.includes(n)||(_e(a.effect),v(this,je).delete(n))});this.anchor=t,I(this,Ur,r)}ensure(t,r){var n=T,a=Ao();if(r&&!v(this,tt).has(t)&&!v(this,je).has(t))if(a){var o=document.createDocumentFragment(),i=pt();o.append(i),v(this,je).set(t,{effect:Te(()=>r(i)),fragment:o})}else v(this,tt).set(t,Te(()=>r(this.anchor)));if(v(this,Ge).set(n,t),a){for(const[s,l]of v(this,tt))s===t?n.unskip_effect(l):n.skip_effect(l);for(const[s,l]of v(this,je))s===t?n.unskip_effect(l.effect):n.skip_effect(l.effect);n.oncommit(v(this,Hr)),n.ondiscard(v(this,kn))}else v(this,Hr).call(this,n)}}Ge=new WeakMap,tt=new WeakMap,je=new WeakMap,Ot=new WeakMap,Ur=new WeakMap,Hr=new WeakMap,kn=new WeakMap;function ie(e,t,r=!1){var n=new _a(e),a=r?Pt:0;function o(i,s){n.ensure(i,s)}Gr(()=>{var i=!1;t((s,l=0)=>{i=!0,o(l,s)}),i||o(-1,null)},a)}function mr(e,t){return t}function ol(e,t,r){for(var n=[],a=t.length,o,i=t.length,s=0;s<a;s++){let p=t[s];zt(p,()=>{if(o){if(o.pending.delete(p),o.done.add(p),o.pending.size===0){var f=e.outrogroups;oa(e,$n(o.done)),f.delete(o),f.size===0&&(e.outrogroups=null)}}else i-=1},!1)}if(i===0){var l=n.length===0&&r!==null&&e.pending.size===0;if(l){var d=r,u=d.parentNode;js(u),u.append(d),e.items.clear()}oa(e,t,!l)}else o={pending:new Set(t),done:new Set},(e.outrogroups??(e.outrogroups=new Set)).add(o)}function oa(e,t,r=!0){var n;if(e.pending.size>0){n=new Set;for(const i of e.pending.values())for(const s of i)n.add(e.items.get(s).e)}for(var a=0;a<t.length;a++){var o=t[a];if(n!=null&&n.has(o)){o.f|=rt;const i=document.createDocumentFragment();xa(o,i)}else _e(t[a],r)}}var Fa;function gr(e,t,r,n,a,o=null){var i=e,s=new Map,l=(t&oo)!==0;if(l){var d=e;i=d.appendChild(pt())}var u=null,p=Sn(()=>{var P=r();return da(P)?P:P==null?[]:$n(P)}),f,h=new Map,g=!0;function _(P){($.effect.f&Ie)===0&&($.pending.delete(P),$.fallback=u,il($,f,i,t,n),u!==null&&(f.length===0?(u.f&rt)===0?xn(u):(u.f^=rt,Cr(u,null,i)):zt(u,()=>{u=null})))}function x(P){$.pending.delete(P)}var w=Gr(()=>{f=b(p);for(var P=f.length,S=new Set,y=T,C=Ao(),N=0;N<P;N+=1){var R=f[N],Q=n(R,N),Y=g?null:s.get(Q);Y?(Y.v&&cr(Y.v,R),Y.i&&cr(Y.i,N),C&&y.unskip_effect(Y.e)):(Y=sl(s,g?i:Fa??(Fa=pt()),R,Q,N,a,t,r),g||(Y.e.f|=rt),s.set(Q,Y)),S.add(Q)}if(P===0&&o&&!u&&(g?u=Te(()=>o(i)):(u=Te(()=>o(Fa??(Fa=pt()))),u.f|=rt)),P>S.size&&Ri(),!g)if(h.set(y,S),C){for(const[D,F]of s)S.has(D)||y.skip_effect(F.e);y.oncommit(_),y.ondiscard(x)}else _(y);b(p)}),$={effect:w,items:s,pending:h,outrogroups:null,fallback:u};g=!1}function $r(e){for(;e!==null&&(e.f&qe)===0;)e=e.next;return e}function il(e,t,r,n,a){var Y,D,F,B,q,he,Se,Je,Re;var o=(n&Gi)!==0,i=t.length,s=e.items,l=$r(e.effect.first),d,u=null,p,f=[],h=[],g,_,x,w;if(o)for(w=0;w<i;w+=1)g=t[w],_=a(g,w),x=s.get(_).e,(x.f&rt)===0&&((D=(Y=x.nodes)==null?void 0:Y.a)==null||D.measure(),(p??(p=new Set)).add(x));for(w=0;w<i;w+=1){if(g=t[w],_=a(g,w),x=s.get(_).e,e.outrogroups!==null)for(const ge of e.outrogroups)ge.pending.delete(x),ge.done.delete(x);if((x.f&$e)!==0&&(xn(x),o&&((B=(F=x.nodes)==null?void 0:F.a)==null||B.unfix(),(p??(p=new Set)).delete(x))),(x.f&rt)!==0)if(x.f^=rt,x===l)Cr(x,null,r);else{var $=u?u.next:l;x===e.effect.last&&(e.effect.last=x.prev),x.prev&&(x.prev.next=x.next),x.next&&(x.next.prev=x.prev),_t(e,u,x),_t(e,x,$),Cr(x,$,r),u=x,f=[],h=[],l=$r(u.next);continue}if(x!==l){if(d!==void 0&&d.has(x)){if(f.length<h.length){var P=h[0],S;u=P.prev;var y=f[0],C=f[f.length-1];for(S=0;S<f.length;S+=1)Cr(f[S],P,r);for(S=0;S<h.length;S+=1)d.delete(h[S]);_t(e,y.prev,C.next),_t(e,u,y),_t(e,C,P),l=P,u=C,w-=1,f=[],h=[]}else d.delete(x),Cr(x,l,r),_t(e,x.prev,x.next),_t(e,x,u===null?e.effect.first:u.next),_t(e,u,x),u=x;continue}for(f=[],h=[];l!==null&&l!==x;)(d??(d=new Set)).add(l),h.push(l),l=$r(l.next);if(l===null)continue}(x.f&rt)===0&&f.push(x),u=x,l=$r(x.next)}if(e.outrogroups!==null){for(const ge of e.outrogroups)ge.pending.size===0&&(oa(e,$n(ge.done)),(q=e.outrogroups)==null||q.delete(ge));e.outrogroups.size===0&&(e.outrogroups=null)}if(l!==null||d!==void 0){var N=[];if(d!==void 0)for(x of d)(x.f&$e)===0&&N.push(x);for(;l!==null;)(l.f&$e)===0&&l!==e.fallback&&N.push(l),l=$r(l.next);var R=N.length;if(R>0){var Q=(n&oo)!==0&&i===0?r:null;if(o){for(w=0;w<R;w+=1)(Se=(he=N[w].nodes)==null?void 0:he.a)==null||Se.measure();for(w=0;w<R;w+=1)(Re=(Je=N[w].nodes)==null?void 0:Je.a)==null||Re.fix()}ol(e,N,Q)}}o&&nt(()=>{var ge,st;if(p!==void 0)for(x of p)(st=(ge=x.nodes)==null?void 0:ge.a)==null||st.apply()})}function sl(e,t,r,n,a,o,i,s){var l=(i&Wi)!==0?(i&Qi)===0?J(r,!1,!1):Mt(r):null,d=(i&Ki)!==0?Mt(a):null;return{v:l,i:d,e:Te(()=>(o(t,l??r,d??a,s),()=>{e.delete(n)}))}}function Cr(e,t,r){if(e.nodes)for(var n=e.nodes.start,a=e.nodes.end,o=t&&(t.f&rt)===0?t.nodes.start:r;n!==null;){var i=Wr(n);if(o.before(n),n===a)return;n=i}}function _t(e,t,r){t===null?e.effect.first=r:t.next=r,r===null?e.effect.last=t:r.prev=t}function X(e,t,r,n,a){var s;var o=(s=t.$$slots)==null?void 0:s[r],i=!1;o===!0&&(o=t.children,i=!0),o===void 0||o(e,i?()=>n:n)}function Qo(e,t,r){var n=new _a(e);Gr(()=>{var a=t()??null;n.ensure(a,a&&(o=>r(o,a)))},Pt)}function ll(e,t,r,n,a,o){var i=null,s=e,l=new _a(s,!1);Gr(()=>{const d=t()||null;var u=ns;if(d===null){l.ensure(null,null);return}return l.ensure(d,p=>{if(d){if(i=Co(d,u),Rr(i,i),n){var f=null,h=i.appendChild(pt());n(i,h),f==null||f.remove()}z.nodes.end=i,p.before(i)}}),()=>{}},Pt),En(()=>{})}function dl(e,t){var r=void 0,n;jo(()=>{r!==(r=t())&&(n&&(_e(n),n=null),r&&(n=Te(()=>{Pn(()=>r(e))})))})}function Zo(e){var t,r,n="";if(typeof e=="string"||typeof e=="number")n+=e;else if(typeof e=="object")if(Array.isArray(e)){var a=e.length;for(t=0;t<a;t++)e[t]&&(r=Zo(e[t]))&&(n&&(n+=" "),n+=r)}else for(r in e)e[r]&&(n&&(n+=" "),n+=r);return n}function cl(){for(var e,t,r=0,n="",a=arguments.length;r<a;r++)(e=arguments[r])&&(t=Zo(e))&&(n&&(n+=" "),n+=t);return n}function fl(e){return typeof e=="object"?cl(e):e??""}const Va=[...` 	
\r\f \v\uFEFF`];function ul(e,t,r){var n=e==null?"":""+e;if(r){for(var a of Object.keys(r))if(r[a])n=n?n+" "+a:a;else if(n.length)for(var o=a.length,i=0;(i=n.indexOf(a,i))>=0;){var s=i+o;(i===0||Va.includes(n[i-1]))&&(s===n.length||Va.includes(n[s]))?n=(i===0?"":n.substring(0,i))+n.substring(s+1):i=s}}return n===""?null:n}function Ua(e,t=!1){var r=t?" !important;":";",n="";for(var a of Object.keys(e)){var o=e[a];o!=null&&o!==""&&(n+=" "+a+": "+o+r)}return n}function On(e){return e[0]!=="-"||e[1]!=="-"?e.toLowerCase():e}function vl(e,t){if(t){var r="",n,a;if(Array.isArray(t)?(n=t[0],a=t[1]):n=t,e){e=String(e).replaceAll(/\/\*.*?\*\//g,"").trim();var o=!1,i=0,s=!1,l=[];n&&l.push(...Object.keys(n).map(On)),a&&l.push(...Object.keys(a).map(On));var d=0,u=-1;const _=e.length;for(var p=0;p<_;p++){var f=e[p];if(s?f==="/"&&e[p-1]==="*"&&(s=!1):o?o===f&&(o=!1):f==="/"&&e[p+1]==="*"?s=!0:f==='"'||f==="'"?o=f:f==="("?i++:f===")"&&i--,!s&&o===!1&&i===0){if(f===":"&&u===-1)u=p;else if(f===";"||p===_-1){if(u!==-1){var h=On(e.substring(d,u).trim());if(!l.includes(h)){f!==";"&&p++;var g=e.substring(d,p).trim();r+=" "+g+";"}}d=p+1,u=-1}}}}return n&&(r+=Ua(n)),a&&(r+=Ua(a,!0)),r=r.trim(),r===""?null:r}return e==null?null:String(e)}function Tt(e,t,r,n,a,o){var i=e[Bn];if(i!==r||i===void 0){var s=ul(r,n,o);s==null?e.removeAttribute("class"):t?e.className=s:e.setAttribute("class",s),e[Bn]=r}else if(o&&a!==o)for(var l in o){var d=!!o[l];(a==null||d!==!!a[l])&&e.classList.toggle(l,d)}return o}function zn(e,t={},r,n){for(var a in r){var o=r[a];t[a]!==o&&(r[a]==null?e.style.removeProperty(a):e.style.setProperty(a,o,n))}}function pl(e,t,r,n){var a=e[Wn];if(a!==t){var o=vl(t,n);o==null?e.removeAttribute("style"):e.style.cssText=o,e[Wn]=t}else n&&(Array.isArray(n)?(zn(e,r==null?void 0:r[0],n[0]),zn(e,r==null?void 0:r[1],n[1],"important")):zn(e,r,n));return n}function _n(e,t,r=!1){if(e.multiple){if(t==null)return;if(!da(t))return is();for(var n of e.options)n.selected=t.includes(jr(n));return}for(n of e.options){var a=jr(n);if(Ls(a,t)){n.selected=!0;return}}(!r||t!==void 0)&&(e.selectedIndex=-1)}function Xo(e){var t=new MutationObserver(()=>{"__value"in e&&_n(e,e.__value)});t.observe(e,{childList:!0,subtree:!0,attributes:!0,attributeFilter:["value"]}),En(()=>{t.disconnect()})}function hl(e,t,r=t){var n=new WeakSet,a=!0;ho(e,"change",o=>{var i=o?"[selected]":":checked",s;if(e.multiple)s=[].map.call(e.querySelectorAll(i),jr);else{var l=e.querySelector(i)??e.querySelector("option:not([disabled])");s=l&&jr(l)}r(s),e.__value=s,T!==null&&n.add(T)}),Pn(()=>{var o=t();if(e===document.activeElement){var i=T;if(n.has(i))return}if(_n(e,o,a),a&&o===void 0){var s=e.querySelector(":checked");s!==null&&(o=jr(s),r(o))}e.__value=o,a=!1}),Xo(e)}function jr(e){return"__value"in e?e.__value:e.value}const Sr=Symbol("class"),Er=Symbol("style"),Jo=Symbol("is custom element"),ei=Symbol("is html"),bl=ua?"input":"INPUT",ml=ua?"option":"OPTION",gl=ua?"select":"SELECT";function xl(e,t){t?e.hasAttribute("selected")||e.setAttribute("selected",""):e.removeAttribute("selected")}function j(e,t,r,n){var a=ti(e);a[t]!==(a[t]=r)&&(t==="loading"&&(e[Ni]=r),r==null?e.removeAttribute(t):typeof r!="string"&&ri(e).includes(t)?e[t]=r:e.setAttribute(t,r))}function _l(e,t,r,n,a=!1,o=!1){var i=ti(e),s=i[Jo],l=!i[ei],d=t||{},u=e.nodeName===ml;for(var p in t)!(p in r)&&p[0]+p[1]!=="$$"&&(r[p]=null);r.class?r.class=fl(r.class):r[Sr]&&(r.class=null),r[Er]&&(r.style??(r.style=null));var f=ri(e);if(e.nodeName===bl&&"type"in r&&("value"in r||"__value"in r)){var h=r.type;(h!==d.type||h===void 0&&e.hasAttribute("type"))&&(d.type=h,j(e,"type",h))}for(const S in r){let y=r[S];if(u&&S==="value"&&y==null){e.value=e.__value="",d[S]=y;continue}if(S==="class"){var g=e.namespaceURI==="http://www.w3.org/1999/xhtml";Tt(e,g,y,n,t==null?void 0:t[Sr],r[Sr]),d[S]=y,d[Sr]=r[Sr];continue}if(S==="style"){pl(e,y,t==null?void 0:t[Er],r[Er]),d[S]=y,d[Er]=r[Er];continue}var _=d[S];if(!(y===_&&!(y===void 0&&e.hasAttribute(S)))){d[S]=y;var x=S[0]+S[1];if(x!=="$$")if(x==="on"){const C={},N="$$"+S;let R=S.slice(2);var w=Ws(R);if(qs(R)&&(R=R.slice(0,-7),C.capture=!0),!w&&_){if(y!=null)continue;e.removeEventListener(R,d[N],C),d[N]=null}if(w)Xs(R,e,y),Js([R]);else if(y!=null){let Q=function(Y){d[S].call(this,Y)};d[N]=Ko(R,e,Q,C)}}else if(S==="style")j(e,S,y);else if(S==="autofocus")ps(e,!!y);else if(!s&&(S==="__value"||S==="value"&&y!=null))e.value=e.__value=y;else if(S==="selected"&&u)xl(e,y);else{var $=S;l||($=Gs($));var P=$==="defaultValue"||$==="defaultChecked";if(y==null&&!s&&!P)if(i[S]=null,$==="value"||$==="checked"){let C=e;const N=t===void 0;if($==="value"){let R=C.defaultValue;C.removeAttribute($),C.defaultValue=R,C.value=C.__value=N?R:null}else{let R=C.defaultChecked;C.removeAttribute($),C.defaultChecked=R,C.checked=N?R:!1}}else e.removeAttribute(S);else P||f.includes($)&&(s||typeof y!="string")?(e[$]=y,$ in i&&(i[$]=fe)):typeof y!="function"&&j(e,$,y)}}}return d}function Ha(e,t,r=[],n=[],a=[],o,i=!1,s=!1){bo(a,r,n,l=>{var d=void 0,u={},p=e.nodeName===gl,f=!1;if(jo(()=>{var g=t(...l.map(b)),_=_l(e,d,g,o,i,s);f&&p&&"value"in g&&_n(e,g.value);for(let w of Object.getOwnPropertySymbols(u))g[w]||_e(u[w]);for(let w of Object.getOwnPropertySymbols(g)){var x=g[w];w.description===as&&(!d||x!==d[w])&&(u[w]&&_e(u[w]),u[w]=Te(()=>dl(e,()=>x))),_[w]=x}d=_}),p){var h=e;Pn(()=>{_n(h,d.value,!0),Xo(h)})}f=!0})}function ti(e){return e[sn]??(e[sn]={[Jo]:e.nodeName.includes("-"),[ei]:e.namespaceURI===so})}var Ya=new Map;function ri(e){var t=e.getAttribute("is")||e.nodeName,r=Ya.get(t);if(r)return r;Ya.set(t,r=[]);for(var n,a=e,o=Element.prototype;o!==a;){n=to(a);for(var i in n)n[i].set&&i!=="innerHTML"&&i!=="textContent"&&i!=="innerText"&&r.push(i);a=ca(a)}return r}function wl(e,t,r=t){var n=new WeakSet;ho(e,"input",async a=>{var o=a?e.defaultValue:e.value;if(o=Fn(e)?Vn(o):o,r(o),T!==null&&n.add(T),await Ys(),o!==(o=t())){var i=e.selectionStart,s=e.selectionEnd,l=e.value.length;if(e.value=o??"",s!==null){var d=e.value.length;i===s&&s===l&&d>l?(e.selectionStart=d,e.selectionEnd=d):(e.selectionStart=i,e.selectionEnd=Math.min(s,d))}}}),le(t)==null&&e.value&&(r(Fn(e)?Vn(e.value):e.value),T!==null&&n.add(T)),Kr(()=>{var a=t();if(e===document.activeElement){var o=T;if(n.has(o))return}Fn(e)&&a===Vn(e.value)||e.type==="date"&&!a&&!e.value||a!==e.value&&(e.value=a??"")})}function Fn(e){var t=e.type;return t==="number"||t==="range"}function Vn(e){return e===""?null:+e}function Un(e,t){return e===t||(e==null?void 0:e[at])===t}function yl(e={},t,r,n){var a=ee.r,o=z;return Pn(()=>{var i,s;return Kr(()=>{i=s,s=[],le(()=>{Un(r(...s),e)||(t(e,...s),i&&Un(r(...i),e)&&t(null,...i))})}),()=>{let l=o;for(;l!==a&&l.parent!==null&&l.parent.f&qn;)l=l.parent;const d=()=>{s&&Un(r(...s),e)&&t(null,...s)},u=l.teardown;l.teardown=()=>{d(),u==null||u()}}}),e}function kl(e){return function(...t){var r=t[0];return r.preventDefault(),e==null?void 0:e.apply(this,t)}}function xr(e=!1){const t=ee,r=t.l.u;if(!r)return;let n=()=>dt(t.s);if(e){let a=0,o={};const i=dr(()=>{let s=!1;const l=t.s;for(const d in l)l[d]!==o[d]&&(o[d]=l[d],s=!0);return s&&a++,a});n=()=>b(i)}r.b.length&&Rs(()=>{qa(t,n),Hn(r.b)}),ta(()=>{const a=le(()=>r.m.map(Ci));return()=>{for(const o of a)typeof o=="function"&&o()}}),r.a.length&&ta(()=>{qa(t,n),Hn(r.a)})}function qa(e,t){if(e.l.s)for(const r of e.l.s)b(r);t()}const $l={get(e,t){if(!e.exclude.includes(t))return b(e.version),t in e.special?e.special[t]():e.props[t]},set(e,t,r){if(!(t in e.special)){var n=z;try{Ae(e.parent_effect),e.special[t]=Ue({get[t](){return e.props[t]}},t,io)}finally{Ae(n)}}return e.special[t](r),Na(e.version),!0},getOwnPropertyDescriptor(e,t){if(!e.exclude.includes(t)&&t in e.props)return{enumerable:!0,configurable:!0,value:e.props[t]}},deleteProperty(e,t){return e.exclude.includes(t)||(e.exclude.push(t),Na(e.version)),!0},has(e,t){return e.exclude.includes(t)?!1:t in e.props},ownKeys(e){return Reflect.ownKeys(e.props).filter(t=>!e.exclude.includes(t))}};function Z(e,t){return new Proxy({props:e,exclude:t,special:{},version:Mt(0),parent_effect:z},$l)}const Sl={get(e,t){let r=e.props.length;for(;r--;){let n=e.props[r];if(kr(n)&&(n=n()),typeof n=="object"&&n!==null&&t in n)return n[t]}},set(e,t,r){let n=e.props.length;for(;n--;){let a=e.props[n];kr(a)&&(a=a());const o=St(a,t);if(o&&o.set)return o.set(r),!0}return!1},getOwnPropertyDescriptor(e,t){let r=e.props.length;for(;r--;){let n=e.props[r];if(kr(n)&&(n=n()),typeof n=="object"&&n!==null&&t in n){const a=St(n,t);return a&&!a.configurable&&(a.configurable=!0),a}}},has(e,t){if(t===at||t===ao)return!1;for(let r of e.props)if(kr(r)&&(r=r()),r!=null&&t in r)return!0;return!1},ownKeys(e){const t=[];for(let r of e.props)if(kr(r)&&(r=r()),!!r){for(const n in r)t.includes(n)||t.push(n);for(const n of Object.getOwnPropertySymbols(r))t.includes(n)||t.push(n)}return t}};function te(...e){return new Proxy({props:e},Sl)}function Ue(e,t,r,n){var S;var a=!pr||(r&Xi)!==0,o=(r&Ji)!==0,i=(r&es)!==0,s=n,l=!0,d=void 0,u=()=>i&&a?(d??(d=dr(n)),b(d)):(l&&(l=!1,s=i?le(n):n),s);let p;if(o){var f=at in e||ao in e;p=((S=St(e,t))==null?void 0:S.set)??(f&&t in e?y=>e[t]=y:void 0)}var h,g=!1;o?[h,g]=vs(()=>e[t]):h=e[t],h===void 0&&n!==void 0&&(h=u(),p&&(a&&Ui(),p(h)));var _;if(a?_=()=>{var y=e[t];return y===void 0?u():(l=!0,y)}:_=()=>{var y=e[t];return y!==void 0&&(s=void 0),y===void 0?s:y},a&&(r&io)===0)return _;if(p){var x=e.$$legacy;return(function(y,C){return arguments.length>0?((!a||!C||x||g)&&p(C?_():y),y):_()})}var w=!1,$=((r&Zi)!==0?dr:Sn)(()=>(w=!1,_()));o&&b($);var P=z;return(function(y,C){if(arguments.length>0){const N=C?b($):a&&o?Xt(y):y;return M($,N),w=!0,s!==void 0&&(s=N),y}return bt&&w||(P.f&Ie)!==0?$.v:b($)})}function wa(e){ee===null&&ji(),pr&&ee.l!==null?El(ee).m.push(e):ta(()=>{const t=le(e);if(typeof t=="function")return t})}function El(e){var t=e.l;return t.u??(t.u={a:[],b:[],m:[]})}const Pl="5";var Qa;typeof window<"u"&&((Qa=window.__svelte??(window.__svelte={})).v??(Qa.v=new Set)).add(Pl);cs();/**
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
 */const Ml={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":2,"stroke-linecap":"round","stroke-linejoin":"round"};/**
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
 */const Tl=e=>{for(const t in e)if(t.startsWith("aria-")||t==="role"||t==="title")return!0;return!1};/**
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
 */const Ba=(...e)=>e.filter((t,r,n)=>!!t&&t.trim()!==""&&n.indexOf(t)===r).join(" ").trim();var Al=rl("<svg><!><!></svg>");function re(e,t){const r=Z(t,["children","$$slots","$$events","$$legacy"]),n=Z(r,["name","color","size","strokeWidth","absoluteStrokeWidth","iconNode"]);Yt(t,!1);let a=Ue(t,"name",8,void 0),o=Ue(t,"color",8,"currentColor"),i=Ue(t,"size",8,24),s=Ue(t,"strokeWidth",8,2),l=Ue(t,"absoluteStrokeWidth",8,!1),d=Ue(t,"iconNode",24,()=>[]);xr();var u=Al();Ha(u,(h,g,_)=>({...Ml,...h,...n,width:i(),height:i(),stroke:o(),"stroke-width":g,class:_}),[()=>Tl(n)?void 0:{"aria-hidden":"true"},()=>(dt(l()),dt(s()),dt(i()),le(()=>l()?Number(s())*24/Number(i()):s())),()=>(dt(Ba),dt(a()),dt(r),le(()=>Ba("lucide-icon","lucide",a()?`lucide-${a()}`:"",r.class)))]);var p=c(u);gr(p,1,d,mr,(h,g)=>{var _=Ss(()=>Di(b(g),2));let x=()=>b(_)[0],w=()=>b(_)[1];var $=W(),P=V($);ll(P,x,!0,(S,y)=>{Ha(S,()=>({...w()}))}),k(h,$)});var f=m(p);X(f,t,"default",{}),k(e,u),qt()}function Cl(e,t){const r=Z(t,["children","$$slots","$$events","$$legacy"]);/**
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
 */const n=[["path",{d:"M5 12h14"}],["path",{d:"m12 5 7 7-7 7"}]];re(e,te({name:"arrow-right"},()=>r,{get iconNode(){return n},children:(a,o)=>{var i=W(),s=V(i);X(s,t,"default",{}),k(a,i)},$$slots:{default:!0}}))}function Dl(e,t){const r=Z(t,["children","$$slots","$$events","$$legacy"]);/**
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
 */const n=[["path",{d:"m6 9 6 6 6-6"}]];re(e,te({name:"chevron-down"},()=>r,{get iconNode(){return n},children:(a,o)=>{var i=W(),s=V(i);X(s,t,"default",{}),k(a,i)},$$slots:{default:!0}}))}function Ll(e,t){const r=Z(t,["children","$$slots","$$events","$$legacy"]);/**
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
 */const n=[["circle",{cx:"12",cy:"12",r:"10"}],["line",{x1:"12",x2:"12",y1:"8",y2:"12"}],["line",{x1:"12",x2:"12.01",y1:"16",y2:"16"}]];re(e,te({name:"circle-alert"},()=>r,{get iconNode(){return n},children:(a,o)=>{var i=W(),s=V(i);X(s,t,"default",{}),k(a,i)},$$slots:{default:!0}}))}function vn(e,t){const r=Z(t,["children","$$slots","$$events","$$legacy"]);/**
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
 */const n=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"m9 12 2 2 4-4"}]];re(e,te({name:"circle-check"},()=>r,{get iconNode(){return n},children:(a,o)=>{var i=W(),s=V(i);X(s,t,"default",{}),k(a,i)},$$slots:{default:!0}}))}function Nl(e,t){const r=Z(t,["children","$$slots","$$events","$$legacy"]);/**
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
 */const n=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"}],["path",{d:"M12 17h.01"}]];re(e,te({name:"circle-question-mark"},()=>r,{get iconNode(){return n},children:(a,o)=>{var i=W(),s=V(i);X(s,t,"default",{}),k(a,i)},$$slots:{default:!0}}))}function jl(e,t){const r=Z(t,["children","$$slots","$$events","$$legacy"]);/**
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
 */const n=[["path",{d:"M11 14h10"}],["path",{d:"M16 4h2a2 2 0 0 1 2 2v1.344"}],["path",{d:"m17 18 4-4-4-4"}],["path",{d:"M8 4H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 1.793-1.113"}],["rect",{x:"8",y:"2",width:"8",height:"4",rx:"1"}]];re(e,te({name:"clipboard-paste"},()=>r,{get iconNode(){return n},children:(a,o)=>{var i=W(),s=V(i);X(s,t,"default",{}),k(a,i)},$$slots:{default:!0}}))}function Il(e,t){const r=Z(t,["children","$$slots","$$events","$$legacy"]);/**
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
 */const n=[["rect",{width:"8",height:"4",x:"8",y:"2",rx:"1",ry:"1"}],["path",{d:"M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"}]];re(e,te({name:"clipboard"},()=>r,{get iconNode(){return n},children:(a,o)=>{var i=W(),s=V(i);X(s,t,"default",{}),k(a,i)},$$slots:{default:!0}}))}function Rl(e,t){const r=Z(t,["children","$$slots","$$events","$$legacy"]);/**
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
 */const n=[["path",{d:"M12 20v2"}],["path",{d:"M12 2v2"}],["path",{d:"M17 20v2"}],["path",{d:"M17 2v2"}],["path",{d:"M2 12h2"}],["path",{d:"M2 17h2"}],["path",{d:"M2 7h2"}],["path",{d:"M20 12h2"}],["path",{d:"M20 17h2"}],["path",{d:"M20 7h2"}],["path",{d:"M7 20v2"}],["path",{d:"M7 2v2"}],["rect",{x:"4",y:"4",width:"16",height:"16",rx:"2"}],["rect",{x:"8",y:"8",width:"8",height:"8",rx:"1"}]];re(e,te({name:"cpu"},()=>r,{get iconNode(){return n},children:(a,o)=>{var i=W(),s=V(i);X(s,t,"default",{}),k(a,i)},$$slots:{default:!0}}))}function Or(e,t){const r=Z(t,["children","$$slots","$$events","$$legacy"]);/**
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
 */const n=[["path",{d:"M12 15V3"}],["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"}],["path",{d:"m7 10 5 5 5-5"}]];re(e,te({name:"download"},()=>r,{get iconNode(){return n},children:(a,o)=>{var i=W(),s=V(i);X(s,t,"default",{}),k(a,i)},$$slots:{default:!0}}))}function ia(e,t){const r=Z(t,["children","$$slots","$$events","$$legacy"]);/**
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
 */const n=[["path",{d:"M15 3h6v6"}],["path",{d:"M10 14 21 3"}],["path",{d:"M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"}]];re(e,te({name:"external-link"},()=>r,{get iconNode(){return n},children:(a,o)=>{var i=W(),s=V(i);X(s,t,"default",{}),k(a,i)},$$slots:{default:!0}}))}function Ol(e,t){const r=Z(t,["children","$$slots","$$events","$$legacy"]);/**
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
 */const n=[["path",{d:"M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z"}],["path",{d:"M14 2v5a1 1 0 0 0 1 1h5"}],["path",{d:"M10 9H8"}],["path",{d:"M16 13H8"}],["path",{d:"M16 17H8"}]];re(e,te({name:"file-text"},()=>r,{get iconNode(){return n},children:(a,o)=>{var i=W(),s=V(i);X(s,t,"default",{}),k(a,i)},$$slots:{default:!0}}))}function zl(e,t){const r=Z(t,["children","$$slots","$$events","$$legacy"]);/**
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
 */const n=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"}],["path",{d:"M2 12h20"}]];re(e,te({name:"globe"},()=>r,{get iconNode(){return n},children:(a,o)=>{var i=W(),s=V(i);X(s,t,"default",{}),k(a,i)},$$slots:{default:!0}}))}function Fl(e,t){const r=Z(t,["children","$$slots","$$events","$$legacy"]);/**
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
 */const n=[["path",{d:"M6 16c5 0 7-8 12-8a4 4 0 0 1 0 8c-5 0-7-8-12-8a4 4 0 1 0 0 8"}]];re(e,te({name:"infinity"},()=>r,{get iconNode(){return n},children:(a,o)=>{var i=W(),s=V(i);X(s,t,"default",{}),k(a,i)},$$slots:{default:!0}}))}function Vl(e,t){const r=Z(t,["children","$$slots","$$events","$$legacy"]);/**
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
 */const n=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M12 16v-4"}],["path",{d:"M12 8h.01"}]];re(e,te({name:"info"},()=>r,{get iconNode(){return n},children:(a,o)=>{var i=W(),s=V(i);X(s,t,"default",{}),k(a,i)},$$slots:{default:!0}}))}function Wa(e,t){const r=Z(t,["children","$$slots","$$events","$$legacy"]);/**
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
 */const n=[["path",{d:"M21 12a9 9 0 1 1-6.219-8.56"}]];re(e,te({name:"loader-circle"},()=>r,{get iconNode(){return n},children:(a,o)=>{var i=W(),s=V(i);X(s,t,"default",{}),k(a,i)},$$slots:{default:!0}}))}function ni(e,t){const r=Z(t,["children","$$slots","$$events","$$legacy"]);/**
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
 */const n=[["rect",{width:"18",height:"11",x:"3",y:"11",rx:"2",ry:"2"}],["path",{d:"M7 11V7a5 5 0 0 1 10 0v4"}]];re(e,te({name:"lock"},()=>r,{get iconNode(){return n},children:(a,o)=>{var i=W(),s=V(i);X(s,t,"default",{}),k(a,i)},$$slots:{default:!0}}))}function Ul(e,t){const r=Z(t,["children","$$slots","$$events","$$legacy"]);/**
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
 */const n=[["path",{d:"m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7"}],["rect",{x:"2",y:"4",width:"20",height:"16",rx:"2"}]];re(e,te({name:"mail"},()=>r,{get iconNode(){return n},children:(a,o)=>{var i=W(),s=V(i);X(s,t,"default",{}),k(a,i)},$$slots:{default:!0}}))}function Hl(e,t){const r=Z(t,["children","$$slots","$$events","$$legacy"]);/**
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
 */const n=[["path",{d:"M4 5h16"}],["path",{d:"M4 12h16"}],["path",{d:"M4 19h16"}]];re(e,te({name:"menu"},()=>r,{get iconNode(){return n},children:(a,o)=>{var i=W(),s=V(i);X(s,t,"default",{}),k(a,i)},$$slots:{default:!0}}))}function ai(e,t){const r=Z(t,["children","$$slots","$$events","$$legacy"]);/**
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
 */const n=[["path",{d:"M9 18V5l12-2v13"}],["circle",{cx:"6",cy:"18",r:"3"}],["circle",{cx:"18",cy:"16",r:"3"}]];re(e,te({name:"music"},()=>r,{get iconNode(){return n},children:(a,o)=>{var i=W(),s=V(i);X(s,t,"default",{}),k(a,i)},$$slots:{default:!0}}))}function oi(e,t){const r=Z(t,["children","$$slots","$$events","$$legacy"]);/**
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
 */const n=[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"}],["path",{d:"M12 8v4"}],["path",{d:"M12 16h.01"}]];re(e,te({name:"shield-alert"},()=>r,{get iconNode(){return n},children:(a,o)=>{var i=W(),s=V(i);X(s,t,"default",{}),k(a,i)},$$slots:{default:!0}}))}function Mn(e,t){const r=Z(t,["children","$$slots","$$events","$$legacy"]);/**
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
 */const n=[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"}],["path",{d:"m9 12 2 2 4-4"}]];re(e,te({name:"shield-check"},()=>r,{get iconNode(){return n},children:(a,o)=>{var i=W(),s=V(i);X(s,t,"default",{}),k(a,i)},$$slots:{default:!0}}))}function ii(e,t){const r=Z(t,["children","$$slots","$$events","$$legacy"]);/**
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
 */const n=[["rect",{width:"14",height:"20",x:"5",y:"2",rx:"2",ry:"2"}],["path",{d:"M12 18h.01"}]];re(e,te({name:"smartphone"},()=>r,{get iconNode(){return n},children:(a,o)=>{var i=W(),s=V(i);X(s,t,"default",{}),k(a,i)},$$slots:{default:!0}}))}function At(e,t){const r=Z(t,["children","$$slots","$$events","$$legacy"]);/**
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
 */const n=[["path",{d:"M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z"}],["path",{d:"M20 2v4"}],["path",{d:"M22 4h-4"}],["circle",{cx:"4",cy:"20",r:"2"}]];re(e,te({name:"sparkles"},()=>r,{get iconNode(){return n},children:(a,o)=>{var i=W(),s=V(i);X(s,t,"default",{}),k(a,i)},$$slots:{default:!0}}))}function Yl(e,t){const r=Z(t,["children","$$slots","$$events","$$legacy"]);/**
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
 */const n=[["path",{d:"m16 13 5.223 3.482a.5.5 0 0 0 .777-.416V7.87a.5.5 0 0 0-.752-.432L16 10.5"}],["rect",{x:"2",y:"6",width:"14",height:"12",rx:"2"}]];re(e,te({name:"video"},()=>r,{get iconNode(){return n},children:(a,o)=>{var i=W(),s=V(i);X(s,t,"default",{}),k(a,i)},$$slots:{default:!0}}))}function ya(e,t){const r=Z(t,["children","$$slots","$$events","$$legacy"]);/**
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
 */const n=[["path",{d:"M18 6 6 18"}],["path",{d:"m6 6 12 12"}]];re(e,te({name:"x"},()=>r,{get iconNode(){return n},children:(a,o)=>{var i=W(),s=V(i);X(s,t,"default",{}),k(a,i)},$$slots:{default:!0}}))}function ka(e,t){const r=Z(t,["children","$$slots","$$events","$$legacy"]);/**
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
 */const n=[["path",{d:"M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z"}]];re(e,te({name:"zap"},()=>r,{get iconNode(){return n},children:(a,o)=>{var i=W(),s=V(i);X(s,t,"default",{}),k(a,i)},$$slots:{default:!0}}))}var ql=L('<div class="lg:hidden px-4 pt-2 pb-6 space-y-2 bg-slate-950/95 border-b border-slate-800"><a class="block px-4 py-3 rounded-lg text-base font-medium text-slate-200 hover:bg-slate-900 hover:text-white">YouTube to MP3 Converter</a> <a class="block px-4 py-3 rounded-lg text-base font-medium text-slate-200 hover:bg-slate-900 hover:text-white">YouTube to MP4 Converter</a> <a class="block px-4 py-3 rounded-lg text-base font-medium text-slate-200 hover:bg-slate-900 hover:text-white">YouTube Shorts Downloader</a> <a class="block px-4 py-3 rounded-lg text-base font-medium text-slate-200 hover:bg-slate-900 hover:text-white">YouTube Video Downloader</a> <a class="block px-4 py-3 rounded-lg text-base font-medium text-slate-200 hover:bg-slate-900 hover:text-white">TikTok Downloader (No Watermark)</a> <a class="block px-4 py-3 rounded-lg text-base font-medium text-slate-200 hover:bg-slate-900 hover:text-white">Instagram Reels Downloader</a> <a class="block px-4 py-3 rounded-lg text-base font-medium text-slate-200 hover:bg-slate-900 hover:text-white">Facebook Video Downloader</a> <a class="block px-4 py-3 rounded-lg text-base font-medium text-slate-200 hover:bg-slate-900 hover:text-white">Pinterest Video Downloader</a> <a class="block px-4 py-3 rounded-lg text-base font-medium text-slate-200 hover:bg-slate-900 hover:text-white">LinkedIn Video Downloader</a> <a class="block px-4 py-3 rounded-lg text-base font-medium text-slate-200 hover:bg-slate-900 hover:text-white">Download Guide</a> <a href="https://microsoftedge.microsoft.com/addons/detail/linksave-video-audio-/ipneiigdjchdffpkailbdajdihcpgigd" target="_blank" rel="noopener noreferrer" class="block px-4 py-3 rounded-lg text-base font-semibold text-blue-400 hover:bg-slate-900">Edge Extension (Free)</a> <a class="block px-4 py-3 rounded-lg text-base font-medium text-slate-200 hover:bg-slate-900 hover:text-white">About Us</a> <a class="block px-4 py-3 rounded-lg text-base font-medium text-slate-200 hover:bg-slate-900 hover:text-white">Contact Us</a> <a class="block px-4 py-3 rounded-lg text-base font-medium text-slate-200 hover:bg-slate-900 hover:text-white">Privacy Policy</a> <a class="block px-4 py-3 rounded-lg text-base font-medium text-slate-200 hover:bg-slate-900 hover:text-white">Terms of Service</a> <div class="pt-2"><button class="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-blue-600 text-white font-semibold shadow-lg shadow-blue-500/25"><!> <span>Save Video Now</span></button></div></div>'),Bl=L('<header class="sticky top-0 z-50 backdrop-blur-xl bg-slate-950/80 border-b border-slate-800/80"><div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"><div class="flex items-center justify-between h-16"><a class="flex items-center gap-3 group text-left focus:outline-none"><div class="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-600 via-indigo-600 to-purple-500 p-0.5 shadow-lg shadow-blue-500/20 group-hover:shadow-blue-500/40 transition-all duration-300"><div class="w-full h-full bg-slate-950 rounded-[10px] flex items-center justify-center"><!></div></div> <div><span class="text-xl font-extrabold tracking-tight bg-gradient-to-r from-white via-slate-100 to-blue-400 bg-clip-text text-transparent">LinkSave</span> <span class="block text-[10px] font-semibold text-blue-400/90 tracking-wider uppercase -mt-1">Video Converter</span></div></a> <nav class="hidden lg:flex items-center gap-1 xl:gap-2"><a class="px-3 py-2 text-xs font-semibold text-slate-300 hover:text-white hover:bg-slate-900/80 rounded-lg transition-colors">YouTube to MP3</a> <a class="px-3 py-2 text-xs font-semibold text-slate-300 hover:text-white hover:bg-slate-900/80 rounded-lg transition-colors">YouTube to MP4</a> <a class="px-3 py-2 text-xs font-semibold text-slate-300 hover:text-white hover:bg-slate-900/80 rounded-lg transition-colors">YouTube Shorts</a> <a class="px-3 py-2 text-xs font-semibold text-slate-300 hover:text-white hover:bg-slate-900/80 rounded-lg transition-colors">Video Downloader</a> <a class="px-3 py-2 text-xs font-semibold text-slate-300 hover:text-white hover:bg-slate-900/80 rounded-lg transition-colors">TikTok</a> <a class="px-3 py-2 text-xs font-semibold text-slate-300 hover:text-white hover:bg-slate-900/80 rounded-lg transition-colors">Reels</a> <button class="px-3 py-2 text-xs font-semibold text-slate-300 hover:text-white hover:bg-slate-900/80 rounded-lg transition-colors cursor-pointer">All Converters</button> <a href="https://microsoftedge.microsoft.com/addons/detail/linksave-video-audio-/ipneiigdjchdffpkailbdajdihcpgigd" target="_blank" rel="noopener noreferrer" class="px-3 py-2 text-xs font-semibold text-blue-400 hover:text-blue-300 hover:bg-blue-500/10 rounded-lg transition-colors flex items-center gap-1"><span>Edge Add-on</span></a></nav> <div class="hidden sm:flex items-center gap-3"><button class="relative inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-semibold text-xs sm:text-sm shadow-md shadow-blue-500/20 hover:shadow-lg hover:shadow-blue-500/30 hover:from-blue-500 hover:to-indigo-500 transition-all duration-200 cursor-pointer"><!> <span>Convert Video</span></button></div> <div class="flex md:hidden"><button class="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-900 focus:outline-none" aria-label="Toggle menu"><!></button></div></div></div> <!></header>');function Wl(e,t){Yt(t,!1);let r=J(!1);const n="/".endsWith("/")?"/":"//";function a(q){M(r,!1);const he=document.getElementById(q);he&&he.scrollIntoView({behavior:"smooth"})}xr();var o=Bl(),i=c(o),s=c(i),l=c(s),d=c(l),u=c(d),p=c(u);Or(p,{class:"w-5 h-5 text-blue-400 group-hover:scale-110 transition-transform duration-300"});var f=m(l,2),h=c(f),g=m(h,2),_=m(g,2),x=m(_,2),w=m(x,2),$=m(w,2),P=m($,2),S=m(f,2),y=c(S),C=c(y);At(C,{class:"w-4 h-4"});var N=m(S,2),R=c(N),Q=c(R);{var Y=q=>{ya(q,{class:"w-6 h-6"})},D=q=>{Hl(q,{class:"w-6 h-6"})};ie(Q,q=>{b(r)?q(Y):q(D,-1)})}var F=m(i,2);{var B=q=>{var he=ql(),Se=c(he),Je=m(Se,2),Re=m(Je,2),ge=m(Re,2),st=m(ge,2),Bt=m(st,2),Qr=m(Bt,2),Zr=m(Qr,2),_r=m(Zr,2),Xr=m(_r,2),Jr=m(Xr,4),en=m(Jr,2),tn=m(en,2),wr=m(tn,2),Wt=m(wr,2),rn=c(Wt),yr=c(rn);At(yr,{class:"w-4 h-4"}),ue(()=>{j(Se,"href",`${n??""}youtube-to-mp3/`),j(Je,"href",`${n??""}youtube-to-mp4/`),j(Re,"href",`${n??""}youtube-shorts-downloader/`),j(ge,"href",`${n??""}youtube-video-downloader/`),j(st,"href",`${n??""}tiktok-video-downloader-no-watermark/`),j(Bt,"href",`${n??""}instagram-reels-downloader/`),j(Qr,"href",`${n??""}facebook-video-downloader/`),j(Zr,"href",`${n??""}pinterest-video-downloader/`),j(_r,"href",`${n??""}linkedin-video-downloader/`),j(Xr,"href",`${n??""}how-to-download-youtube-videos/`),j(Jr,"href",`${n??""}about/`),j(en,"href",`${n??""}contact/`),j(tn,"href",`${n??""}privacy-policy/`),j(wr,"href",`${n??""}terms/`)}),we("click",rn,()=>{M(r,!1),a("downloader")}),k(q,he)};ie(F,q=>{b(r)&&q(B)})}ue(()=>{j(l,"href",n),j(h,"href",`${n??""}youtube-to-mp3/`),j(g,"href",`${n??""}youtube-to-mp4/`),j(_,"href",`${n??""}youtube-shorts-downloader/`),j(x,"href",`${n??""}youtube-video-downloader/`),j(w,"href",`${n??""}tiktok-video-downloader-no-watermark/`),j($,"href",`${n??""}instagram-reels-downloader/`)}),we("click",P,()=>a("platforms")),we("click",y,()=>a("downloader")),we("click",R,()=>M(r,!b(r))),k(e,o),qt()}var Za,Xa;const ne={apiUrl:(((Xa=(Za=import.meta)==null?void 0:Za.env)==null?void 0:Xa.VITE_API_URL)||"http://localhost:7860").replace(/\/+$/,""),smartlinkUrl:"https://garretebonylosing.com/jhky4egutd?key=d9ca9399efd5ec18febfadefd48f7ed5",monetag:{enabled:!1,verificationCode:"",scriptUrl:"https://quge5.com/88/tag.min.js",zoneId:"292461"},affiliate:{vpn:{enabled:!0,provider:"NordVPN",badge:"Recommended for HD Media & Privacy",title:"Fast & Anonymous Video Downloads",subtitle:"Bypass video geo-restrictions on YouTube & TikTok while preventing ISP download throttling.",discount:"72% OFF + 3 Mo Free",url:"https://go.nordvpn.net/aff_c?offer_id=15&aff_id=105436"}},adsterra:{bannerKey:"aac61e386ccb0a0d5fc7c47dfae348c5",skyscraperLeftKey:"aac61e386ccb0a0d5fc7c47dfae348c5",skyscraperRightKey:"aac61e386ccb0a0d5fc7c47dfae348c5",bottomBanners:[{key:"51c98c7aa5238d0b1a5c89df57d76b38",width:468,height:60,name:"Standard Banner"},{key:"f7e6c176369f08d9c6d9583ab92cd815",width:300,height:250,name:"Medium Rectangle"},{key:"f4f050a94fd8eb52f74dd6f2b2e6a7de",width:160,height:600,name:"Wide Skyscraper"},{key:"abd72035fe8df44719891373f6af85f8",width:160,height:300,name:"Half Skyscraper"},{key:"d1dfc5353b46af042f806c8c2c1108dc",width:320,height:50,name:"Mobile Leaderboard"}]},referral:{enabled:!0,inviteUrl:"https://beta.publishers.adsterra.com/referral/jd2AQmNfHi",banners:{leaderboard:{src:"https://landings-cdn.adsterratech.com/referralBanners/gif/720x90_adsterra_reff.gif",width:720,height:90},rectangle:{src:"https://landings-cdn.adsterratech.com/referralBanners/gif/300x250_adsterra_reff.gif",width:300,height:250},skyscraper:{src:"https://landings-cdn.adsterratech.com/referralBanners/gif/160x600_adsterra_reff.gif",width:160,height:600}}},appName:"LinkSave",version:"1.0.0-MVP"};var Kl=L('<button type="button" aria-label="Clear URL" class="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition cursor-pointer"><!></button>'),Gl=L('<button type="button" class="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold transition cursor-pointer"><!> <span>Paste</span></button>'),Ql=L("<!> <span>Fetching...</span>",1),Zl=L("<!> <span>Convert</span>",1),Xl=L("<option> </option>"),Jl=L('<div role="alert" class="p-3.5 rounded-xl bg-red-500/10 border border-red-500/30 text-red-200 text-xs sm:text-sm flex items-start gap-2.5 text-left"><!> <span> </span></div>'),ed=L('<img class="w-full sm:w-40 h-28 object-cover rounded-xl border border-slate-800 shrink-0"/>'),td=L('<span class="px-2 py-0.5 rounded-md bg-slate-800 text-slate-300 font-semibold"> </span>'),rd=L("<span> </span>"),nd=L("<!> <span>Downloading...</span>",1),ad=L("<!> <span> </span>",1),od=L('<div class="p-4 rounded-2xl bg-slate-950/80 border border-slate-800 flex flex-col sm:flex-row items-center gap-4 text-left animate-fade-in"><!> <div class="flex-1 min-w-0 w-full space-y-1.5"><h3 class="text-sm sm:text-base font-bold text-white line-clamp-2"> </h3> <div class="flex flex-wrap items-center gap-2 text-[11px] text-slate-400"><!> <!> <span> </span></div></div> <button type="button" class="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 disabled:opacity-60 text-white font-bold text-xs sm:text-sm shadow-lg shadow-emerald-600/25 active:scale-95 transition shrink-0 cursor-pointer"><!></button></div>'),id=L('<div class="mt-3 p-3 rounded-xl bg-slate-900 border border-slate-700/80 text-xs text-slate-300 flex items-start gap-2.5 animate-fade-in"><span class="text-emerald-400 text-base leading-none">📱</span> <div><span class="font-semibold text-white">How to Install:</span> Tap your browser menu (or the <strong class="text-white">Share</strong> button in Safari), then select <strong class="text-emerald-400">"Add to Home Screen"</strong>.</div></div>'),sd=L('<div class="mt-3 p-4 sm:p-5 rounded-2xl bg-black/70 border border-slate-800 shadow-xl text-left transition-all"><div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3"><h3 class="text-white font-bold text-sm sm:text-base tracking-tight">Install LinkSave as App (<span class="text-emerald-400">&lt;1mb</span> size only)</h3> <button type="button" class="inline-flex items-center justify-center px-4 py-2 rounded-xl bg-[#16a34a] hover:bg-[#15803d] active:scale-95 text-white font-bold text-xs sm:text-sm shadow-md shadow-emerald-900/30 transition-all cursor-pointer shrink-0">Add to Home Screen</button></div> <div class="border-t border-slate-800/80 my-3"></div> <p class="text-slate-400 text-xs sm:text-sm leading-relaxed">Install LinkSave on your device for instant access, a full-screen experience, and faster loading times without opening your browser.</p> <!></div>'),ld=L('<div class="mt-3 p-4 sm:p-5 rounded-2xl bg-gradient-to-r from-blue-950/70 via-slate-900/90 to-indigo-950/70 border border-blue-500/40 shadow-xl text-left transition-all"><div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3"><div class="flex items-center gap-3"><div class="w-10 h-10 rounded-xl bg-blue-500/20 border border-blue-400/30 flex items-center justify-center shrink-0"><svg class="w-5 h-5 text-blue-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="7 10 12 15 17 10"></polyline><line x1="12" x2="12" y1="15" y2="3"></line></svg></div> <div><span class="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-blue-500/20 text-blue-300 text-[10px] font-bold uppercase tracking-wider mb-1">Detected Microsoft Edge</span> <h3 class="text-white font-bold text-sm sm:text-base tracking-tight">Download Videos with 1-Click using LinkSave Extension</h3></div></div> <a href="https://microsoftedge.microsoft.com/addons/detail/linksave-video-audio-/ipneiigdjchdffpkailbdajdihcpgigd" target="_blank" rel="noopener noreferrer" class="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 active:scale-95 text-white font-bold text-xs sm:text-sm shadow-md shadow-blue-600/30 transition-all cursor-pointer shrink-0"><span>Get on Edge Add-ons</span> <svg class="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg></a></div> <div class="border-t border-slate-800/80 my-3"></div> <p class="text-slate-400 text-xs sm:text-sm leading-relaxed">Adds a native "Download" button right on YouTube and Instagram videos so you never have to copy-paste URLs.</p></div>'),dd=L('<section id="downloader" class="relative max-w-4xl mx-auto px-0 sm:px-4 pt-3 sm:pt-6 pb-6 sm:pb-12 w-full"><div class="absolute -inset-1 bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 rounded-3xl blur-2xl opacity-25"></div> <div class="relative bg-slate-900/90 border border-slate-800/90 rounded-2xl sm:rounded-3xl p-3.5 sm:p-8 md:p-10 shadow-2xl backdrop-blur-xl w-full"><div class="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 mb-4 pb-3 border-b border-slate-800/80"><div class="flex items-center gap-2.5 text-left"><div class="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-gradient-to-tr from-blue-600 to-indigo-600 flex items-center justify-center shadow-md shadow-blue-500/20 shrink-0"><!></div> <div><h2 class="text-sm sm:text-lg font-extrabold text-white leading-tight flex flex-wrap items-center gap-2"><span>LinkSave Converter</span> <span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-[10px] font-bold"><span class="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span> <span>Native Engine</span></span></h2> <p class="text-[11px] sm:text-xs text-slate-400">Paste any public video link to convert to MP3 or HD MP4</p></div></div></div> <div class="space-y-4 animate-fade-in"><form class="space-y-3"><div class="flex flex-col sm:flex-row gap-2.5"><div class="relative flex-1 flex items-center"><input type="url" placeholder="Paste video URL here (YouTube, TikTok, Instagram, Facebook...)" aria-label="Video URL" required="" class="w-full h-12 sm:h-14 pl-4 pr-20 rounded-xl bg-slate-950/90 border border-slate-700/80 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/30 text-sm sm:text-base text-white placeholder-slate-500 outline-none transition"/> <div class="absolute right-2 flex items-center gap-1"><!></div></div> <button type="submit" class="h-12 sm:h-14 px-6 sm:px-8 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 disabled:opacity-60 text-white font-bold text-sm sm:text-base shadow-lg shadow-blue-600/25 active:scale-[0.99] transition flex items-center justify-center gap-2 cursor-pointer shrink-0"><!></button></div> <div class="grid grid-cols-1 sm:grid-cols-2 gap-3"><div class="grid grid-cols-2 gap-2 p-1 rounded-xl bg-slate-950/80 border border-slate-800"><button type="button"><!> <span>MP4 Video</span></button> <button type="button"><!> <span>MP3 Audio</span></button></div> <select aria-label="Select quality" class="h-10 sm:h-auto px-3 py-2 rounded-xl bg-slate-950/80 border border-slate-800 text-xs sm:text-sm font-semibold text-slate-200 focus:border-blue-500 outline-none cursor-pointer"></select></div></form> <!> <!> <!> <!></div> <div class="mt-4 pt-3 border-t border-slate-800/60 text-center flex items-center justify-center gap-2 text-[10px] sm:text-[11px] text-slate-400"><!> <span>Notice: Please only download media you own or have explicit authorization to download.</span></div></div></section>');function si(e,t){Yt(t,!1);const r=J();let n=Ue(t,"defaultFormat",8,"mp4");const a=ne.apiUrl;let o=J(""),i=J(n()),s=J(n()==="mp3"?"320":"1080"),l=J(!1),d=J(!1),u=J(""),p=J(null),f=null,h=J(!1),g=J(!1),_=J(!1);const x=[{value:"2160",label:"4K Ultra HD (2160p)"},{value:"1080",label:"1080p Full HD"},{value:"720",label:"720p HD"},{value:"480",label:"480p SD"},{value:"360",label:"360p Light"}],w=[{value:"320",label:"320 kbps (Studio)"},{value:"256",label:"256 kbps (High)"},{value:"192",label:"192 kbps (Standard)"},{value:"128",label:"128 kbps (Compact)"}];function $(E){M(i,E),M(s,E==="mp3"?"320":"1080")}function P(E){if(!E||E<=0)return"";const A=Math.floor(E/3600),K=Math.floor(E%3600/60),oe=Math.floor(E%60);return A>0?`${A}:${String(K).padStart(2,"0")}:${String(oe).padStart(2,"0")}`:`${K}:${String(oe).padStart(2,"0")}`}async function S(){try{const E=await navigator.clipboard.readText();E&&(M(o,E.trim()),M(u,""))}catch{M(u,"Clipboard permission denied. Please paste the link manually (Ctrl+V).")}}function y(){M(o,""),M(p,null),M(u,"")}async function C(){M(u,""),M(p,null);const E=b(o).trim();if(!/^https?:\/\/[^\s]+/i.test(E)){M(u,"Please paste a valid video URL starting with https:// or http://.");return}M(l,!0);const A=new AbortController,K=setTimeout(()=>A.abort(),22e3);try{const oe=await fetch(`${a}/api/info?url=${encodeURIComponent(E)}`,{signal:A.signal}),be=await oe.json().catch(()=>({}));if(!oe.ok)throw new Error(be.error||`Server returned ${oe.status}`);M(p,be)}catch(oe){(oe==null?void 0:oe.name)==="AbortError"?M(u,"Request timed out. Please try again."):M(u,(oe==null?void 0:oe.message)||"Unable to reach the converter API. Please try again shortly.")}finally{clearTimeout(K),M(l,!1)}}async function N(){var E;if(!(!b(r)||b(d))){M(d,!0),M(u,"");try{const A=await fetch(b(r));if(!A.ok){const Tn=await A.json().catch(()=>({}));throw new Error(Tn.error||`Download failed (${A.status})`)}const K=await A.blob(),be=(A.headers.get("content-disposition")||"").match(/filename="([^"]+)"/i),lt=`${(((E=b(p))==null?void 0:E.title)||"linksave-media").replace(/[^\w\s.-]/g,"").slice(0,60)||"linksave-media"}.${b(i)}`,Ce=be?be[1]:lt,Kt=URL.createObjectURL(K),mt=document.createElement("a");mt.href=Kt,mt.download=Ce,document.body.appendChild(mt),mt.click(),mt.remove(),setTimeout(()=>URL.revokeObjectURL(Kt),1e3)}catch(A){M(u,(A==null?void 0:A.message)||"Failed to download file. Please try again.")}finally{M(d,!1)}}}wa(()=>{if(typeof window<"u"){M(_,/Edg\//i.test(navigator.userAgent));const E=new URLSearchParams(window.location.search),A=E.get("url")||"",K=E.get("text")||"",oe=E.get("title")||"";if(A&&/^https?:\/\//i.test(A.trim()))M(o,A.trim());else{const Ce=`${K} ${oe}`.match(/https?:\/\/[^\s]+/i);Ce&&M(o,Ce[0])}b(o)&&C(),(window.matchMedia("(display-mode: standalone)").matches||window.navigator.standalone===!0)&&M(h,!0);const be=Ce=>{Ce.preventDefault(),f=Ce},lt=()=>{M(h,!0),f=null};return window.addEventListener("beforeinstallprompt",be),window.addEventListener("appinstalled",lt),()=>{window.removeEventListener("beforeinstallprompt",be),window.removeEventListener("appinstalled",lt)}}});async function R(){if(f)try{f.prompt();const E=await f.userChoice;E&&E.outcome==="accepted"&&M(h,!0),f=null}catch(E){console.error(E)}else M(g,!b(g))}wt(()=>(b(p),b(o),b(i),b(s)),()=>{M(r,b(p)?`${a}/api/download?url=${encodeURIComponent(b(o).trim())}&type=${b(i)}&quality=${b(s)}`:"")}),No(),xr();var Q=dd(),Y=m(c(Q),2),D=c(Y),F=c(D),B=c(F),q=c(B);At(q,{class:"w-4 h-4 sm:w-5 sm:h-5 text-white"});var he=m(D,2),Se=c(he),Je=c(Se),Re=c(Je),ge=c(Re),st=m(ge,2),Bt=c(st);{var Qr=E=>{var A=Kl(),K=c(A);ya(K,{class:"w-4 h-4"}),we("click",A,y),k(E,A)},Zr=E=>{var A=Gl(),K=c(A);jl(K,{class:"w-3.5 h-3.5"}),we("click",A,S),k(E,A)};ie(Bt,E=>{b(o)?E(Qr):E(Zr,-1)})}var _r=m(Re,2),Xr=c(_r);{var Jr=E=>{var A=Ql(),K=V(A);Wa(K,{class:"w-4 h-4 animate-spin"}),k(E,A)},en=E=>{var A=Zl(),K=V(A);Or(K,{class:"w-4 h-4"}),k(E,A)};ie(Xr,E=>{b(l)?E(Jr):E(en,-1)})}var tn=m(Je,2),wr=c(tn),Wt=c(wr),rn=c(Wt);Yl(rn,{class:"w-4 h-4"});var yr=m(Wt,2),li=c(yr);ai(li,{class:"w-4 h-4"});var $a=m(wr,2);gr($a,5,()=>b(i)==="mp3"?w:x,mr,(E,A)=>{var K=Xl(),oe=c(K),be={};ue(()=>{se(oe,(b(A),le(()=>b(A).label))),be!==(be=(b(A),le(()=>b(A).value)))&&(K.value=(K.__value=(b(A),le(()=>b(A).value)))??"")}),k(E,K)});var Sa=m(Se,2);{var di=E=>{var A=Jl(),K=c(A);Ll(K,{class:"w-4 h-4 text-red-400 shrink-0 mt-0.5"});var oe=m(K,2),be=c(oe);ue(()=>se(be,b(u))),k(E,A)};ie(Sa,E=>{b(u)&&E(di)})}var Ea=m(Sa,2);{var ci=E=>{var A=od(),K=c(A);{var oe=ce=>{var ye=ed();ue(()=>{j(ye,"src",(b(p),le(()=>b(p).thumbnail))),j(ye,"alt",(b(p),le(()=>b(p).title)))}),k(ce,ye)};ie(K,ce=>{b(p),le(()=>b(p).thumbnail)&&ce(oe)})}var be=m(K,2),lt=c(be),Ce=c(lt),Kt=m(lt,2),mt=c(Kt);{var Tn=ce=>{var ye=td(),gt=c(ye);ue(()=>se(gt,(b(p),le(()=>b(p).extractor)))),k(ce,ye)};ie(mt,ce=>{b(p),le(()=>b(p).extractor)&&ce(Tn)})}var Ma=m(mt,2);{var bi=ce=>{var ye=rd(),gt=c(ye);ue(Cn=>se(gt,`Duration: ${Cn??""}`),[()=>(b(p),le(()=>P(b(p).duration)))]),k(ce,ye)};ie(Ma,ce=>{b(p),le(()=>b(p).duration)&&ce(bi)})}var mi=m(Ma,2),gi=c(mi),An=m(be,2),xi=c(An);{var _i=ce=>{var ye=nd(),gt=V(ye);Wa(gt,{class:"w-4 h-4 animate-spin"}),k(ce,ye)},wi=ce=>{var ye=ad(),gt=V(ye);Or(gt,{class:"w-4 h-4"});var Cn=m(gt,2),yi=c(Cn);ue(ki=>se(yi,`Download ${ki??""}`),[()=>(b(i),le(()=>b(i).toUpperCase()))]),k(ce,ye)};ie(xi,ce=>{b(d)?ce(_i):ce(wi,-1)})}ue(ce=>{se(Ce,(b(p),le(()=>b(p).title))),se(gi,`• ${ce??""} (${b(s)??""}${b(i)==="mp3"?"kbps":"p"})`),An.disabled=b(d)},[()=>(b(i),le(()=>b(i).toUpperCase()))]),we("click",An,N),k(E,A)};ie(Ea,E=>{b(p)&&E(ci)})}var Pa=m(Ea,2);{var fi=E=>{var A=sd(),K=c(A),oe=m(c(K),2),be=m(K,6);{var lt=Ce=>{var Kt=id();k(Ce,Kt)};ie(be,Ce=>{b(g)&&Ce(lt)})}we("click",oe,R),k(E,A)};ie(Pa,E=>{b(h)||E(fi)})}var ui=m(Pa,2);{var vi=E=>{var A=ld();k(E,A)};ie(ui,E=>{b(_)&&E(vi)})}var pi=m(he,2),hi=c(pi);oi(hi,{class:"w-3.5 h-3.5 text-amber-400 shrink-0"}),ue(()=>{_r.disabled=b(l),Tt(Wt,1,`py-2 px-3 rounded-lg text-xs sm:text-sm font-bold flex items-center justify-center gap-1.5 transition cursor-pointer ${b(i)==="mp4"?"bg-blue-600 text-white shadow":"text-slate-400 hover:text-white"}`),Tt(yr,1,`py-2 px-3 rounded-lg text-xs sm:text-sm font-bold flex items-center justify-center gap-1.5 transition cursor-pointer ${b(i)==="mp3"?"bg-emerald-600 text-white shadow":"text-slate-400 hover:text-white"}`)}),wl(ge,()=>b(o),E=>M(o,E)),we("click",Wt,()=>$("mp4")),we("click",yr,()=>$("mp3")),hl($a,()=>b(s),E=>M(s,E)),we("submit",Se,kl(C)),k(e,Q),qt()}var cd=L('<section id="hero" class="relative pt-12 pb-16 md:pt-20 md:pb-24 overflow-hidden"><div class="absolute inset-0 bg-[linear-gradient(to_right,#1e293b15_1px,transparent_1px),linear-gradient(to_bottom,#1e293b15_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none"></div> <div class="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-gradient-to-tr from-blue-600/20 via-indigo-600/20 to-purple-600/10 rounded-full blur-[120px] pointer-events-none"></div> <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center"><div class="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-slate-900/90 border border-slate-800 text-blue-400 text-xs sm:text-sm font-medium mb-6 shadow-md backdrop-blur-sm animate-fade-in"><!> <span class="text-slate-300">Save Videos. Simply.</span> <span class="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse"></span></div> <h1 class="text-4xl sm:text-6xl lg:text-7xl font-extrabold text-white tracking-tight max-w-4xl mx-auto leading-[1.15]">YOUTUBE TO MP3 &amp; <br class="hidden sm:block"/> <span class="bg-gradient-to-r from-blue-400 via-indigo-300 to-purple-400 bg-clip-text text-transparent">MP4 VIDEO CONVERTER</span></h1> <p class="mt-6 text-base sm:text-xl text-slate-400 max-w-2xl mx-auto font-normal leading-relaxed">Fast online video converter to convert YouTube to MP3 (320kbps) and save YouTube Shorts &amp; HD MP4 videos on mobile and desktop.</p> <div class="mt-6 flex flex-wrap items-center justify-center gap-3 sm:gap-6 text-xs sm:text-sm font-semibold text-slate-300"><div class="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-900/80 border border-slate-800"><!> <span>YouTube to MP3 (320kbps)</span></div> <div class="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-900/80 border border-slate-800"><!> <span>YouTube to MP4 (1080p HD)</span></div> <div class="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-900/80 border border-slate-800"><!> <span>YouTube Shorts Downloader</span></div> <div class="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-900/80 border border-slate-800"><!> <span>Mobile Friendly</span></div></div> <div class="mt-10"><!></div></div></section>');function fd(e){var t=cd(),r=m(c(t),4),n=c(r),a=c(n);At(a,{class:"w-4 h-4 text-blue-400"});var o=m(n,6),i=c(o),s=c(i);ka(s,{class:"w-4 h-4 text-amber-400"});var l=m(i,2),d=c(l);Mn(d,{class:"w-4 h-4 text-emerald-400"});var u=m(l,2),p=c(u);At(p,{class:"w-4 h-4 text-purple-400"});var f=m(u,2),h=c(f);ii(h,{class:"w-4 h-4 text-blue-400"});var g=m(o,2),_=c(g);si(_,{}),k(e,t)}var ud=L('<section id="extension" class="py-12 md:py-20 bg-slate-950/80 border-t border-slate-900 relative overflow-hidden"><div class="absolute top-1/2 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[300px] bg-gradient-to-tr from-blue-600/15 via-indigo-600/10 to-transparent rounded-full blur-[100px] pointer-events-none"></div> <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10"><div class="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"><div class="lg:col-span-7 space-y-6 text-left"><div class="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs sm:text-sm font-semibold shadow-sm"><!> <span>Official Browser Extension</span> <span class="w-1.5 h-1.5 rounded-full bg-blue-400 animate-pulse"></span></div> <h2 class="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-[1.15]">LinkSave for <span class="bg-gradient-to-r from-blue-400 via-indigo-300 to-cyan-300 bg-clip-text text-transparent">Microsoft Edge</span></h2> <p class="text-slate-300 text-sm sm:text-base leading-relaxed max-w-2xl">Prefer downloading videos with zero copy-pasting? Install our verified Microsoft Edge add-on to inject a sleek 1-click Download button directly inside YouTube and Instagram.</p> <div class="space-y-3 pt-2"><div class="flex items-start gap-3"><!> <p class="text-xs sm:text-sm text-slate-300"><strong class="text-white">YouTube & Shorts 1-Click Button:</strong> Adds a native blue Download button next to video actions for instant HD MP4 and MP3 audio downloads.</p></div> <div class="flex items-start gap-3"><!> <p class="text-xs sm:text-sm text-slate-300"><strong class="text-white">Instagram Reels Integration:</strong> Save reels and videos directly to your device with one tap.</p></div> <div class="flex items-start gap-3"><!> <p class="text-xs sm:text-sm text-slate-300"><strong class="text-white">100% Free & Verified:</strong> Officially approved and hosted on the Microsoft Edge Add-ons store with automatic updates.</p></div></div> <div class="pt-4 flex flex-col sm:flex-row items-start sm:items-center gap-4"><a target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 active:scale-95 text-white font-bold text-sm sm:text-base shadow-xl shadow-blue-600/30 transition-all duration-200 cursor-pointer"><span>Get on Microsoft Edge Add-ons</span> <!></a> <div class="flex items-center gap-1.5 text-xs text-slate-400"><!> <span>Version 1.0.0 • Free & Safe</span></div></div></div> <div class="lg:col-span-5"><a target="_blank" rel="noopener noreferrer" class="block group relative rounded-2xl p-2 bg-gradient-to-b from-slate-800 to-slate-900 border border-slate-700/80 shadow-2xl hover:border-blue-500/50 transition-all duration-300 overflow-hidden" title="Open LinkSave on Microsoft Edge Add-ons"><div class="absolute -inset-0.5 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-2xl opacity-0 group-hover:opacity-20 blur-xl transition-opacity duration-300 pointer-events-none"></div> <div class="relative rounded-xl overflow-hidden bg-slate-950"><img src="/edge-addon-store.png" alt="LinkSave - Video &amp; Audio Downloader on Microsoft Edge Add-ons Store" class="w-full h-auto object-cover group-hover:scale-[1.02] transition-transform duration-300" loading="lazy"/> <div class="absolute inset-0 bg-blue-600/0 group-hover:bg-blue-600/5 transition-colors duration-300 pointer-events-none"></div></div> <div class="p-3 text-center flex items-center justify-between text-xs text-slate-400"><span class="font-medium text-slate-300 flex items-center gap-1.5"><span class="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span> Live on Edge Add-ons</span> <span class="text-blue-400 group-hover:text-blue-300 font-semibold flex items-center gap-1"><span>Install Add-on</span> <!></span></div></a></div></div></div></section>');function vd(e){const t="https://microsoftedge.microsoft.com/addons/detail/linksave-video-audio-/ipneiigdjchdffpkailbdajdihcpgigd";var r=ud(),n=m(c(r),2),a=c(n),o=c(a),i=c(o),s=c(i);At(s,{class:"w-3.5 h-3.5 text-blue-400"});var l=m(i,6),d=c(l),u=c(d);vn(u,{class:"w-5 h-5 text-emerald-400 shrink-0 mt-0.5"});var p=m(d,2),f=c(p);vn(f,{class:"w-5 h-5 text-emerald-400 shrink-0 mt-0.5"});var h=m(p,2),g=c(h);vn(g,{class:"w-5 h-5 text-emerald-400 shrink-0 mt-0.5"});var _=m(l,2),x=c(_);j(x,"href",t);var w=m(c(x),2);ia(w,{class:"w-4 h-4"});var $=m(x,2),P=c($);Mn(P,{class:"w-4 h-4 text-blue-400"});var S=m(o,2),y=c(S);j(y,"href",t);var C=m(c(y),4),N=m(c(C),2),R=m(c(N),2);ia(R,{class:"w-3 h-3"}),k(e,r)}var pd=L('<div class="relative group bg-slate-900/90 border border-slate-800/90 rounded-3xl p-8 hover:border-blue-500/50 hover:bg-slate-900 transition-all duration-300 shadow-xl flex flex-col justify-between"><div><div class="flex items-center justify-between mb-6"><div><div class="w-full h-full bg-slate-950 rounded-[14px] flex items-center justify-center"><!></div></div> <span class="text-4xl font-black text-slate-800 group-hover:text-blue-500/30 transition-colors"> </span></div> <h3 class="text-xl font-bold text-white tracking-tight"> </h3> <p class="text-xs font-semibold text-blue-400 uppercase tracking-wider mt-0.5"> </p> <p class="mt-4 text-sm text-slate-400 leading-relaxed"> </p></div> <div class="mt-6 pt-4 border-t border-slate-800/80 flex items-center justify-between text-xs font-semibold text-slate-400"><span></span> <!></div></div>'),hd=L('<section id="how-it-works" class="py-16 md:py-24 relative overflow-hidden"><div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10"><div class="text-center max-w-3xl mx-auto mb-16"><span class="text-xs font-extrabold uppercase tracking-widest text-blue-400">Simple Process</span> <h2 class="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mt-2">How LinkSave Works</h2> <p class="mt-3 text-base text-slate-400">Downloading your favorite media takes only a few seconds with 3 simple steps.</p></div> <div class="grid grid-cols-1 md:grid-cols-3 gap-8 relative"></div></div></section>');function bd(e){const t=[{number:"01",title:"1. Paste Link",subtitle:"Copy Video or Shorts URL",description:"Copy the URL of any YouTube video, YouTube Shorts, or supported media link, then paste it into LinkSave.",icon:Il,gradient:"from-blue-500 to-indigo-500"},{number:"02",title:"2. Select Format",subtitle:"MP3 Audio or HD MP4",description:"Choose your desired output format: convert to 320kbps high-quality MP3 audio or Full HD 1080p MP4 video.",icon:Rl,gradient:"from-indigo-500 to-purple-500"},{number:"03",title:"3. Save & Download",subtitle:"Instant Free Download",description:"Click Download to save the converted MP3 or MP4 file directly to your mobile phone or computer.",icon:Or,gradient:"from-purple-500 to-pink-500"}];var r=hd(),n=c(r),a=m(c(n),2);gr(a,5,()=>t,mr,(o,i,s)=>{var l=pd(),d=c(l),u=c(d),p=c(u),f=c(p),h=c(f);Qo(h,()=>b(i).icon,(Y,D)=>{D(Y,{class:"w-6 h-6 text-white"})});var g=m(p,2),_=c(g),x=m(u,2),w=c(x),$=m(x,2),P=c($),S=m($,2),y=c(S),C=m(d,2),N=c(C);N.textContent=`Step ${s+1} of 3`;var R=m(N,2);{var Q=Y=>{Cl(Y,{class:"w-4 h-4 text-blue-400 hidden md:block"})};ie(R,Y=>{s<2&&Y(Q)})}ue(()=>{Tt(p,1,`w-14 h-14 rounded-2xl bg-gradient-to-tr ${b(i).gradient??""} p-0.5 shadow-lg group-hover:scale-110 transition-transform`),se(_,b(i).number),se(w,b(i).title),se(P,b(i).subtitle),se(y,b(i).description)}),k(o,l)}),k(e,r)}var md=L('<div class="bg-slate-900/80 border border-slate-800/80 rounded-2xl p-6 hover:border-slate-700 hover:bg-slate-900 transition-all duration-300 shadow-md"><div><!></div> <h3 class="text-lg font-bold text-white tracking-tight"> </h3> <p class="mt-2 text-sm text-slate-400 leading-relaxed"> </p></div>'),gd=L('<section id="features" class="py-16 md:py-24 bg-slate-950/70 border-t border-slate-900"><div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"><div class="text-center max-w-3xl mx-auto mb-16"><span class="text-xs font-extrabold uppercase tracking-widest text-blue-400">Why Choose LinkSave</span> <h2 class="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mt-2">Designed for Speed & Simplicity</h2> <p class="mt-3 text-base text-slate-400">Everything you need to convert & save media videos effortlessly.</p></div> <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"></div></div></section>');function xd(e){const t=[{title:"High Definition Quality",description:"Save videos in original full resolution up to 1080p Full HD, 2K, and 4K without quality loss.",icon:At,color:"text-amber-400",bg:"bg-amber-500/10"},{title:"YouTube to MP3 320kbps",description:"Convert video to MP3 with our free online audio converter and extract high-bitrate 320kbps audio files.",icon:ai,color:"text-purple-400",bg:"bg-purple-500/10"},{title:"YouTube Shorts Downloader",description:"Download your YouTube Shorts and vertical videos in clean Full HD MP4 format with fast speeds.",icon:ka,color:"text-blue-400",bg:"bg-blue-500/10"},{title:"YouTube Downloader for Mobile",description:"Fully responsive for smartphones—download videos & MP3 seamlessly on iPhone (Safari) and Android (Chrome).",icon:ii,color:"text-cyan-400",bg:"bg-cyan-500/10"},{title:"Flexible Plans & Instant Access",description:"Daily limits on video downloads for standard access, optional subscription plans for unlimited downloads, and no registration required.",icon:Fl,color:"text-emerald-400",bg:"bg-emerald-500/10"},{title:"Safe Offline Backups",description:"Easily save your own YouTube videos for offline viewing or backup. No logs stored and no software needed.",icon:ni,color:"text-rose-400",bg:"bg-rose-500/10"}];var r=gd(),n=c(r),a=m(c(n),2);gr(a,5,()=>t,mr,(o,i)=>{var s=md(),l=c(s),d=c(l);Qo(d,()=>b(i).icon,(g,_)=>{_(g,{get class(){return`w-6 h-6 ${b(i).color??""}`}})});var u=m(l,2),p=c(u),f=m(u,2),h=c(f);ue(()=>{Tt(l,1,`w-12 h-12 rounded-xl ${b(i).bg??""} flex items-center justify-center mb-5`),se(p,b(i).title),se(h,b(i).description)}),k(o,s)}),k(e,r)}var _d=L('<a class="group block relative bg-slate-900/80 border border-slate-800/80 rounded-2xl p-5 hover:border-blue-500/50 hover:bg-slate-900 transition-all duration-300 shadow-lg hover:shadow-xl hover:-translate-y-1 focus:outline-none focus:ring-2 focus:ring-blue-500/50"><div class="flex items-start justify-between"><div class="w-12 h-12 rounded-xl flex items-center justify-center text-2xl bg-slate-950 border border-slate-800 shadow-inner group-hover:scale-110 transition-transform"> </div> <span> </span></div> <div class="mt-4"><h3 class="text-lg font-bold text-white group-hover:text-blue-400 transition-colors flex items-center gap-1.5"><span> </span></h3> <p class="text-xs text-slate-400 mt-1 flex items-center gap-1"><!> <span> </span></p></div></a>'),wd=L('<section id="platforms" class="py-16 md:py-24 bg-slate-950/60 border-y border-slate-900"><div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"><div class="text-center max-w-3xl mx-auto mb-12"><div class="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-semibold mb-4"><span>Cross-Platform Media Engine</span></div> <h2 class="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">Supported Platforms &amp; Converters</h2> <p class="mt-3 text-base text-slate-400">Convert and download media from any of the major video and social platforms with dedicated speed engines.</p></div> <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6"></div> <div class="mt-8 text-center text-xs text-slate-500 flex items-center justify-center gap-1.5 max-w-xl mx-auto"><!> <span>* Downloads are strictly intended for personal, copyright-compliant content and public media.</span></div></div></section>');function yd(e){const t=[{name:"YouTube to MP3",tag:"320kbps Audio",bgColor:"bg-emerald-500/10 border-emerald-500/20 text-emerald-400",icon:"🎧",formats:"320kbps Audio Stream",url:"/youtube-to-mp3/"},{name:"YouTube to MP4",tag:"1080p Full HD",bgColor:"bg-blue-500/10 border-blue-500/20 text-blue-400",icon:"🎬",formats:"HD & 1080p MP4",url:"/youtube-to-mp4/"},{name:"YouTube Shorts",tag:"Vertical Video",bgColor:"bg-red-600/10 border-red-600/20 text-red-400",icon:"⚡",formats:"Full HD Shorts",url:"/youtube-shorts-downloader/"},{name:"YouTube Video",tag:"HD & 4K MP4",bgColor:"bg-red-500/10 border-red-500/20 text-red-400",icon:"▶️",formats:"Up to 4K MP4",url:"/youtube-video-downloader/"},{name:"TikTok",tag:"No Watermark",bgColor:"bg-cyan-500/10 border-cyan-500/20 text-cyan-400",icon:"🎵",formats:"HD Video & MP3",url:"/tiktok-video-downloader-no-watermark/"},{name:"Instagram",tag:"Reels & Stories",bgColor:"bg-pink-500/10 border-pink-500/20 text-pink-400",icon:"📸",formats:"1080p MP4",url:"/instagram-reels-downloader/"},{name:"Facebook",tag:"Public Videos",bgColor:"bg-blue-600/10 border-blue-600/20 text-blue-400",icon:"📘",formats:"HD & SD MP4",url:"/facebook-video-downloader/"},{name:"Pinterest",tag:"Idea Pins",bgColor:"bg-rose-600/10 border-rose-600/20 text-rose-400",icon:"📌",formats:"Pin Clips & GIF",url:"/pinterest-video-downloader/"}];var r=wd(),n=c(r),a=m(c(n),2);gr(a,5,()=>t,mr,(s,l)=>{var d=_d(),u=c(d),p=c(u),f=c(p),h=m(p,2),g=c(h),_=m(u,2),x=c(_),w=c(x),$=c(w),P=m(x,2),S=c(P);vn(S,{class:"w-3.5 h-3.5 text-emerald-400 shrink-0"});var y=m(S,2),C=c(y);ue(()=>{j(d,"href",b(l).url),se(f,b(l).icon),Tt(h,1,`px-2.5 py-1 rounded-full text-[11px] font-bold border ${b(l).bgColor??""}`),se(g,b(l).tag),se($,b(l).name),se(C,b(l).formats)}),k(s,d)});var o=m(a,2),i=c(o);oi(i,{class:"w-4 h-4 text-slate-400 shrink-0"}),k(e,r)}var kd=L('<div class="px-5 pb-6 sm:px-6 text-sm text-slate-400 leading-relaxed border-t border-slate-800/60 pt-4"> </div>'),$d=L('<div class="bg-slate-900/90 border border-slate-800/90 rounded-2xl overflow-hidden transition-all duration-200"><button class="w-full text-left p-5 sm:p-6 flex items-center justify-between gap-4 text-white font-bold text-base sm:text-lg hover:text-blue-400 focus:outline-none"><span> </span> <div class="w-8 h-8 rounded-lg bg-slate-950 border border-slate-800 flex items-center justify-center shrink-0"><!></div></button> <!></div>'),Sd=L('<section id="faq" class="py-16 md:py-24"><div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8"><div class="text-center mb-12"><div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-xs font-semibold text-blue-400 mb-3"><!> <span>Got Questions?</span></div> <h2 class="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">Frequently Asked Questions</h2> <p class="mt-2 text-sm text-slate-400">Everything you need to know about using LinkSave online video downloader.</p></div> <div class="space-y-4"></div></div></section>');function Ed(e){let t=J(0);const r=[{q:"How to use LinkSave as a YouTube to MP3 converter online?",a:"To convert video to MP3, copy the YouTube video or Shorts link from your browser or mobile app, paste it into the LinkSave search box, and select the MP3 audio format. Our free online audio converter extracts high-quality 320kbps MP3 audio in seconds."},{q:"How to convert YouTube to MP4 in 1080p Full HD online?",a:"Copy the YouTube video URL, paste it into LinkSave, and select MP4 format. You can download videos in original high resolutions including 1080p Full HD, 720p, or 4K with no watermark and zero compression."},{q:"How do I download YouTube Shorts on mobile phones?",a:'LinkSave is an optimized YouTube video downloader for mobile. On iPhone (Safari) or Android (Chrome), tap Share on any YouTube Shorts video, select "Copy link", paste it into LinkSave, and tap Download.'},{q:"Can I save my own YouTube videos for offline backup?",a:"Yes! Content creators and users can easily save their own YouTube videos and download their YouTube Shorts for offline backup, archiving, or repurposing audio tracks without installing any software."},{q:"What audio bitrates are supported for YouTube to MP3 conversion?",a:"LinkSave supports multiple audio bitrates up to 320kbps (studio high fidelity), as well as 256kbps, 192kbps, and 128kbps, giving you the best balance between audio quality and file size."},{q:"Do I need an account or subscription to use LinkSave?",a:"No registration is required to get started. Standard access includes daily limits on video downloads, with optional subscription plans for unlimited downloads."}];function n(u){M(t,b(t)===u?null:u)}var a=Sd(),o=c(a),i=c(o),s=c(i),l=c(s);Nl(l,{class:"w-3.5 h-3.5"});var d=m(i,2);gr(d,5,()=>r,mr,(u,p,f)=>{var h=$d(),g=c(h),_=c(g),x=c(_),w=m(_,2),$=c(w);{let y=Sn(()=>b(t)===f?"rotate-180 text-blue-400":"");Dl($,{get class(){return`w-4 h-4 text-slate-400 transition-transform duration-300 ${b(y)??""}`}})}var P=m(g,2);{var S=y=>{var C=kd(),N=c(C);ue(()=>se(N,b(p).a)),k(y,C)};ie(P,y=>{b(t)===f&&y(S)})}ue(()=>se(x,b(p).q)),we("click",g,()=>n(f)),k(u,h)}),k(e,a)}var Pd=L('<footer class="bg-slate-950 border-t border-slate-900 text-slate-400 pt-12 pb-8"><div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"><div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-12"><div class="space-y-4"><div class="flex items-center gap-3"><div class="w-9 h-9 rounded-xl bg-gradient-to-tr from-blue-600 to-indigo-600 flex items-center justify-center text-white shadow-md"><!></div> <span class="text-xl font-extrabold text-white tracking-tight">LinkSave</span></div> <p class="text-xs text-slate-400 leading-relaxed">Fast and free online video downloader and high-bitrate MP3 audio converter. Safe, browser-based media conversion with no registration and no software installation required.</p> <div class="pt-1"><a href="https://microsoftedge.microsoft.com/addons/detail/linksave-video-audio-/ipneiigdjchdffpkailbdajdihcpgigd" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-blue-500/10 border border-blue-500/20 text-xs font-semibold text-blue-400 hover:text-blue-300 transition"><span>Official Edge Browser Add-on</span></a></div></div> <div><h4 class="text-sm font-bold text-white uppercase tracking-wider mb-4">Video Downloaders</h4> <ul class="space-y-2 text-xs"><li><a href="/youtube-video-downloader/" class="hover:text-white hover:underline transition">YouTube Video Downloader</a></li> <li><a href="/youtube-shorts-downloader/" class="hover:text-white hover:underline transition">YouTube Shorts Downloader</a></li> <li><a href="/tiktok-video-downloader-no-watermark/" class="hover:text-white hover:underline transition">TikTok Downloader (No Watermark)</a></li> <li><a href="/instagram-reels-downloader/" class="hover:text-white hover:underline transition">Instagram Reels Downloader</a></li> <li><a href="/facebook-video-downloader/" class="hover:text-white hover:underline transition">Facebook Video Downloader</a></li> <li><a href="/pinterest-video-downloader/" class="hover:text-white hover:underline transition">Pinterest Video Downloader</a></li> <li><a href="/linkedin-video-downloader/" class="hover:text-white hover:underline transition">LinkedIn Video Downloader</a></li></ul></div> <div><h4 class="text-sm font-bold text-white uppercase tracking-wider mb-4">Audio &amp; Converters</h4> <ul class="space-y-2 text-xs"><li><a href="/youtube-to-mp3/" class="hover:text-white hover:underline transition">YouTube to MP3 (320kbps)</a></li> <li><a href="/youtube-to-mp4/" class="hover:text-white hover:underline transition">YouTube to MP4 (1080p HD)</a></li> <li><a href="/how-to-download-youtube-videos/" class="hover:text-white hover:underline transition">Download Guide &amp; FAQ</a></li> <li><button class="hover:text-white hover:underline transition text-left cursor-pointer">Live Converter Engine</button></li> <li><button class="hover:text-white hover:underline transition text-left cursor-pointer">Supported Formats</button></li></ul></div> <div><h4 class="text-sm font-bold text-white uppercase tracking-wider mb-4">Company &amp; Legal</h4> <ul class="space-y-2 text-xs"><li><a href="/about/" class="hover:text-white hover:underline transition block">About LinkSave</a></li> <li><a href="/contact/" class="hover:text-white hover:underline transition block">Contact &amp; DMCA Inquiries</a></li> <li><a href="/privacy-policy/" class="hover:text-white hover:underline transition block">Privacy Policy</a></li> <li><a href="/terms/" class="hover:text-white hover:underline transition block">Terms of Service</a></li></ul> <p class="text-[11px] text-slate-500 leading-relaxed mt-4">Notice: LinkSave is an independent web utility. Downloads are intended strictly for content you legally own, fair-use education, and public domain media.</p></div></div> <div class="pt-8 border-t border-slate-900 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500"><p>© 2026 LinkSave. All rights reserved.</p> <div class="flex items-center gap-4"><a href="/privacy-policy/" class="hover:text-slate-300 transition">Privacy</a> <span>•</span> <a href="/terms/" class="hover:text-slate-300 transition">Terms</a> <span>•</span> <a href="/contact/" class="hover:text-slate-300 transition">Contact</a></div></div></div></footer>');function Md(e){function t(_){const x=document.getElementById(_);x&&x.scrollIntoView({behavior:"smooth"})}var r=Pd(),n=c(r),a=c(n),o=c(a),i=c(o),s=c(i),l=c(s);Or(l,{class:"w-5 h-5"});var d=m(o,4),u=m(c(d),2),p=m(c(u),6),f=c(p),h=m(p,2),g=c(h);we("click",f,()=>t("downloader")),we("click",g,()=>t("platforms")),k(e,r)}var Td=L('<span class="text-[10px] text-amber-400 font-medium">Earn 5% Lifetime Revenue</span>'),Ad=L('<a target="_blank" rel="nofollow noopener noreferrer" class="inline-block transition-transform duration-200 hover:scale-[1.01] active:scale-[0.99] rounded-xl overflow-hidden border border-slate-800/80 shadow-md"><img alt="Adsterra Monetization Network" loading="lazy" class="max-w-full h-auto block rounded-xl"/></a>'),Cd=L('<iframe title="Advertisement" class="border-0 overflow-hidden max-w-full" scrolling="no" loading="lazy"></iframe>'),Dd=L('<div><div><div class="w-full flex items-center justify-between px-2 mb-2"><span class="text-[10px] font-semibold uppercase tracking-wider text-slate-500"> </span> <!></div> <div class="w-full flex justify-center items-center overflow-hidden"><!></div></div></div>');function on(e,t){Yt(t,!1);const r=J(),n=J(),a=J(),o=J(),i=J(),s=J(),l=J();let d=Ue(t,"slotType",8,"leaderboard"),u=Ue(t,"type",8,"ad"),p=J(!1),f=J(!1),h=J(null);wa(()=>{if(M(p,window.location.hostname==="localhost"||window.location.hostname==="127.0.0.1"),b(p))return;if(!b(h)||typeof IntersectionObserver>"u"){M(f,!0);return}const w=new IntersectionObserver($=>{$.some(P=>P.isIntersecting)&&(M(f,!0),w.disconnect())},{rootMargin:"200px"});return w.observe(b(h)),()=>w.disconnect()}),wt(()=>dt(d()),()=>{M(r,d()==="rectangle")}),wt(()=>dt(u()),()=>{M(n,u()==="referral")}),wt(()=>(b(r),b(n)),()=>{M(a,b(r)?300:b(n)?720:728)}),wt(()=>b(r),()=>{M(o,b(r)?250:90)}),wt(()=>(b(r),ne),()=>{var w,$,P,S;M(i,b(r)?($=(w=ne==null?void 0:ne.referral)==null?void 0:w.banners)==null?void 0:$.rectangle:(S=(P=ne==null?void 0:ne.referral)==null?void 0:P.banners)==null?void 0:S.leaderboard)}),wt(()=>ne,()=>{var w;M(s,((w=ne==null?void 0:ne.referral)==null?void 0:w.inviteUrl)||"https://beta.publishers.adsterra.com/referral/jd2AQmNfHi")}),wt(()=>(b(o),b(a)),()=>{M(l,`<!DOCTYPE html>
<html>
<head>
  <style>
    body { margin: 0; padding: 0; display: flex; justify-content: center; align-items: center; background: transparent; overflow: hidden; }
  </style>
</head>
<body>
  <script type="text/javascript">
    atOptions = {
      'key' : 'aac61e386ccb0a0d5fc7c47dfae348c5',
      'format' : 'iframe',
      'height' : ${b(o)},
      'width' : ${b(a)},
      'params' : {}
    };
  <\/script>
  <script type="text/javascript" src="https://www.highrevenueformat.com/aac61e386ccb0a0d5fc7c47dfae348c5/invoke.js"><\/script>
</body>
</html>`)}),No(),xr();var g=W(),_=V(g);{var x=w=>{var $=Dd(),P=c($),S=c(P),y=c(S),C=c(y),N=m(y,2);{var R=B=>{var q=Td();k(B,q)};ie(N,B=>{b(n)&&B(R)})}var Q=m(S,2),Y=c(Q);{var D=B=>{var q=Ad(),he=c(q);ue(()=>{j(q,"href",b(s)),j(he,"src",(b(i),le(()=>{var Se;return(Se=b(i))==null?void 0:Se.src}))),j(he,"width",b(a)),j(he,"height",b(o))}),k(B,q)},F=B=>{var q=Cd();ue(()=>{j(q,"srcdoc",b(l)),j(q,"width",b(a)),j(q,"height",b(o))}),k(B,q)};ie(Y,B=>{b(n)?B(D):b(f)&&B(F,1)})}yl($,B=>M(h,B),()=>b(h)),ue(()=>{Tt($,1,`my-6 flex justify-center text-center overflow-x-auto ${b(r)?"w-full sm:w-auto inline-flex":"w-full"}`),j($,"data-slot-type",d()),j($,"data-ad-type",u()),Tt(P,1,`w-full ${b(r)?"max-w-[340px] min-w-[300px]":"max-w-[760px]"} bg-slate-900/60 border border-slate-800/80 rounded-2xl p-3 flex flex-col items-center justify-center ${b(r)?"min-h-[280px]":"min-h-[120px]"} shadow-inner relative overflow-hidden`),se(C,b(n)?"Monetization Partner":"Advertisement")}),k(w,$)};ie(_,w=>{b(p)||w(x)})}k(e,g),qt()}var Ld=L('<section id="bottom-banners" class="max-w-7xl mx-auto px-4 my-10" aria-label="Sponsored Content"><div class="border-t border-slate-900 pt-8 mb-6 text-center"><div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-900/80 border border-slate-800 text-[10px] font-semibold text-slate-400 uppercase tracking-widest"><span>Advertisement & Partner Network</span></div></div> <div class="flex flex-wrap items-center justify-center gap-6 mb-6"><div class="bg-slate-900/60 border border-slate-800/80 rounded-2xl p-3 shadow-inner flex flex-col items-center max-w-full overflow-x-auto"><div class="w-full flex items-center justify-between px-2 mb-2 text-[10px] font-semibold uppercase tracking-wider text-slate-500"><span>Display Banner</span> <span>468x60</span></div> <div class="overflow-hidden flex justify-center items-center min-w-[468px]"><iframe title="Advertisement 468x60" width="468" height="60" class="border-0 overflow-hidden block" scrolling="no" loading="lazy"></iframe></div></div> <div class="bg-slate-900/60 border border-slate-800/80 rounded-2xl p-3 shadow-inner flex flex-col items-center max-w-full overflow-x-auto"><div class="w-full flex items-center justify-between px-2 mb-2 text-[10px] font-semibold uppercase tracking-wider text-slate-500"><span>Mobile Banner</span> <span>320x50</span></div> <div class="overflow-hidden flex justify-center items-center min-w-[320px]"><iframe title="Advertisement 320x50" width="320" height="50" class="border-0 overflow-hidden block" scrolling="no" loading="lazy"></iframe></div></div></div> <div class="flex flex-wrap items-center justify-center gap-6"><div class="bg-slate-900/60 border border-slate-800/80 rounded-2xl p-3 shadow-inner flex flex-col items-center min-h-[280px] w-full sm:w-auto"><div class="w-full flex items-center justify-between px-2 mb-2 text-[10px] font-semibold uppercase tracking-wider text-slate-500"><span>Rectangle Ad</span> <span>300x250</span></div> <div class="overflow-hidden flex justify-center items-center"><iframe title="Advertisement 300x250" width="300" height="250" class="border-0 overflow-hidden block" scrolling="no" loading="lazy"></iframe></div></div> <div class="bg-slate-900/60 border border-slate-800/80 rounded-2xl p-3 shadow-inner flex flex-col items-center min-h-[330px]"><div class="w-full flex items-center justify-between px-2 mb-2 text-[10px] font-semibold uppercase tracking-wider text-slate-500"><span>Skyscraper Ad</span> <span>160x300</span></div> <div class="overflow-hidden flex justify-center items-center"><iframe title="Advertisement 160x300" width="160" height="300" class="border-0 overflow-hidden block" scrolling="no" loading="lazy"></iframe></div></div> <div class="bg-slate-900/60 border border-slate-800/80 rounded-2xl p-3 shadow-inner flex flex-col items-center min-h-[630px]"><div class="w-full flex items-center justify-between px-2 mb-2 text-[10px] font-semibold uppercase tracking-wider text-slate-500"><span>Vertical Ad</span> <span>160x600</span></div> <div class="overflow-hidden flex justify-center items-center"><iframe title="Advertisement 160x600" width="160" height="600" class="border-0 overflow-hidden block" scrolling="no" loading="lazy"></iframe></div></div></div></section>');function Nd(e,t){Yt(t,!1);let r=J(!1);wa(()=>{M(r,window.location.hostname==="localhost"||window.location.hostname==="127.0.0.1")});function n(s,l,d){return`<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8" />
  <style>
    body {
      margin: 0;
      padding: 0;
      display: flex;
      justify-content: center;
      align-items: center;
      background: transparent;
      overflow: hidden;
      width: ${l}px;
      height: ${d}px;
    }
  </style>
</head>
<body>
  <script type="text/javascript">
    atOptions = {
      'key' : '${s}',
      'format' : 'iframe',
      'height' : ${d},
      'width' : ${l},
      'params' : {}
    };
  <\/script>
  <script type="text/javascript" src="https://garretebonylosing.com/${s}/invoke.js"><\/script>
</body>
</html>`}xr();var a=W(),o=V(a);{var i=s=>{var l=Ld(),d=m(c(l),2),u=c(d),p=m(c(u),2),f=c(p),h=m(u,2),g=m(c(h),2),_=c(g),x=m(d,2),w=c(x),$=m(c(w),2),P=c($),S=m(w,2),y=m(c(S),2),C=c(y),N=m(S,2),R=m(c(N),2),Q=c(R);ue((Y,D,F,B,q)=>{j(f,"srcdoc",Y),j(_,"srcdoc",D),j(P,"srcdoc",F),j(C,"srcdoc",B),j(Q,"srcdoc",q)},[()=>n("51c98c7aa5238d0b1a5c89df57d76b38",468,60),()=>n("d1dfc5353b46af042f806c8c2c1108dc",320,50),()=>n("f7e6c176369f08d9c6d9583ab92cd815",300,250),()=>n("abd72035fe8df44719891373f6af85f8",160,300),()=>n("f4f050a94fd8eb52f74dd6f2b2e6a7de",160,600)]),k(s,l)};ie(o,s=>{b(r)||s(i)})}k(e,a),qt()}var jd=L('<!> <h3 class="text-lg font-bold text-white">Privacy Policy</h3>',1),Id=L('<!> <h3 class="text-lg font-bold text-white">Terms of Service</h3>',1),Rd=L('<!> <h3 class="text-lg font-bold text-white">About LinkSave</h3>',1),Od=L('<!> <h3 class="text-lg font-bold text-white">Contact & Support</h3>',1),zd=L('<p class="font-semibold text-white">Effective Date: September 2026</p> <p>At <strong>LinkSave</strong>, accessible from <code>https://linksaves.com/</code>, the privacy of our visitors is one of our main priorities. This Privacy Policy document outlines the types of information collected and how it is used.</p> <h4 class="font-bold text-white text-base pt-2">1. Google AdSense & Third-Party Cookies</h4> <p>Google is a third-party vendor on our site. It uses cookies, known as DART cookies, to serve ads to our site visitors based upon their visit to our website and other sites on the internet. Users may choose to decline the use of DART cookies by visiting the Google Ad and Content Network Privacy Policy.</p> <h4 class="font-bold text-white text-base pt-2">2. Log Files</h4> <p>LinkSave follows a standard procedure of using log files. These files log visitors when they visit websites. The information collected includes IP addresses, browser type, ISP, date and time stamp, referring/exit pages, and number of clicks.</p> <h4 class="font-bold text-white text-base pt-2">3. CCPA & GDPR Privacy Rights</h4> <p>Under CCPA and GDPR, users have the right to request disclosure of personal data collected, request deletion of data, and opt-out of the sale of personal data. If you make a request, we have one month to respond to you.</p>',1),Fd=L('<p class="font-semibold text-white">Last Updated: September 2026</p> <p>By accessing or using <strong>LinkSave</strong>, you agree to be bound by these Terms of Service. If you disagree with any part of the terms, you may not access the service.</p> <h4 class="font-bold text-white text-base pt-2">1. Acceptable Use & Fair Usage</h4> <p>LinkSave is provided solely for personal, non-commercial, and fair-use educational purposes. Users must respect copyright laws and only download content they own, have explicit authorization to download, or content under creative commons and public domain licenses.</p> <h4 class="font-bold text-white text-base pt-2">2. Intellectual Property Rights & DMCA</h4> <p>LinkSave does not host, store, or re-transmit copyrighted video or audio files on its servers. All media content remains the exclusive property of their respective creators and copyright holders.</p> <h4 class="font-bold text-white text-base pt-2">3. Limitation of Liability</h4> <p>In no event shall LinkSave be liable for any indirect, incidental, or consequential damages arising out of the use or inability to use the service.</p>',1),Vd=L('<p><strong>LinkSave</strong> is a free, high-performance online media converter utility designed to help users extract video streams and high-quality MP3 audio files seamlessly for offline educational and fair-use playback.</p> <p class="pt-2">Our mission is to provide a clean, fast, and secure user experience across all web browsers and devices without forcing registration or software downloads.</p>',1),Ud=L('<p>Have questions, feedback, or business inquiries? Get in touch with our team:</p> <div class="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-2 font-mono text-xs text-blue-400"><p><strong>Support & Inquiries:</strong> linksave357@gmail.com</p> <p><strong>Response Time:</strong> Within 24 hours</p></div>',1),Hd=L('<div class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fade-in"><div class="relative w-full max-w-2xl bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-2xl overflow-hidden max-h-[85vh] flex flex-col"><div class="flex items-center justify-between pb-4 border-b border-slate-800 shrink-0"><div class="flex items-center gap-2.5"><!></div> <button class="p-1.5 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition" aria-label="Close Modal"><!></button></div> <div class="py-5 overflow-y-auto space-y-4 text-xs sm:text-sm text-slate-300 leading-relaxed pr-1"><!></div> <div class="pt-4 border-t border-slate-800 flex justify-end shrink-0"><button class="px-5 py-2 bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs rounded-xl transition">Close</button></div></div></div>');function Yd(e,t){let r=Ue(t,"activeModal",8,null),n=Ue(t,"onClose",8,()=>{});var a=W(),o=V(a);{var i=s=>{var l=Hd(),d=c(l),u=c(d),p=c(u),f=c(p);{var h=D=>{var F=jd(),B=V(F);Mn(B,{class:"w-5 h-5 text-emerald-400"}),k(D,F)},g=D=>{var F=Id(),B=V(F);Ol(B,{class:"w-5 h-5 text-blue-400"}),k(D,F)},_=D=>{var F=Rd(),B=V(F);Vl(B,{class:"w-5 h-5 text-purple-400"}),k(D,F)},x=D=>{var F=Od(),B=V(F);Ul(B,{class:"w-5 h-5 text-amber-400"}),k(D,F)};ie(f,D=>{r()==="privacy"?D(h):r()==="terms"?D(g,1):r()==="about"?D(_,2):r()==="contact"&&D(x,3)})}var w=m(p,2),$=c(w);ya($,{class:"w-5 h-5"});var P=m(u,2),S=c(P);{var y=D=>{var F=zd();k(D,F)},C=D=>{var F=Fd();k(D,F)},N=D=>{var F=Vd();k(D,F)},R=D=>{var F=Ud();k(D,F)};ie(S,D=>{r()==="privacy"?D(y):r()==="terms"?D(C,1):r()==="about"?D(N,2):r()==="contact"&&D(R,3)})}var Q=m(P,2),Y=c(Q);we("click",w,function(...D){var F;(F=n())==null||F.apply(this,D)}),we("click",Y,function(...D){var F;(F=n())==null||F.apply(this,D)}),k(s,l)};ie(o,s=>{r()&&s(i)})}k(e,a)}var qd=L('<section class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 my-8 text-left" aria-label="VPN &amp; Privacy Recommendation"><div class="relative overflow-hidden rounded-3xl bg-gradient-to-r from-slate-900 via-indigo-950/60 to-slate-900 border border-indigo-500/30 p-6 sm:p-8 md:p-10 shadow-2xl"><div class="absolute -top-24 -right-24 w-80 h-80 bg-blue-500/15 rounded-full blur-3xl pointer-events-none"></div> <div class="absolute -bottom-24 -left-24 w-80 h-80 bg-indigo-500/15 rounded-full blur-3xl pointer-events-none"></div> <div class="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center"><div class="lg:col-span-8 space-y-4"><div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/15 border border-indigo-400/30 text-indigo-300 text-xs font-semibold"><!> <span> </span> <span class="w-1.5 h-1.5 rounded-full bg-indigo-400 animate-pulse"></span></div> <h3 class="text-2xl sm:text-3xl font-extrabold text-white tracking-tight leading-snug"> </h3> <p class="text-slate-300 text-xs sm:text-sm leading-relaxed max-w-2xl"> </p> <div class="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2"><div class="flex items-center gap-2 text-xs text-slate-300"><!> <span>Bypass Geo-Blocks</span></div> <div class="flex items-center gap-2 text-xs text-slate-300"><!> <span>Stop ISP Throttling</span></div> <div class="flex items-center gap-2 text-xs text-slate-300"><!> <span>100% Private Downloads</span></div></div></div> <div class="lg:col-span-4 flex flex-col items-start lg:items-end justify-center"><div class="w-full sm:w-auto min-w-[260px] p-4 sm:p-5 rounded-2xl bg-slate-950/80 border border-slate-800 shadow-xl text-center space-y-3"><div class="flex items-center justify-between gap-2"><span class="text-[11px] uppercase tracking-wider text-slate-400 font-bold">Partner Deal</span> <span class="px-2 py-0.5 rounded-md bg-emerald-500/20 text-emerald-300 text-[11px] font-bold border border-emerald-500/30"> </span></div> <a target="_blank" rel="nofollow noopener noreferrer" class="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-indigo-500 via-blue-600 to-cyan-500 hover:from-indigo-600 hover:to-cyan-600 text-white font-bold text-xs sm:text-sm shadow-lg shadow-indigo-500/25 active:scale-95 transition-all duration-200 cursor-pointer"><span>Unlock Max Speed</span> <!></a> <div class="flex items-center justify-center gap-1.5 text-[10px] text-slate-400"><!> <span>30-Day Money-Back Guarantee</span></div></div></div></div></div></section>');function Bd(e,t){var l;Yt(t,!1);const r=(l=ne==null?void 0:ne.affiliate)==null?void 0:l.vpn,n=(r==null?void 0:r.enabled)??!0,a=(r==null?void 0:r.url)||"https://go.nordvpn.net/aff_c?offer_id=15&aff_id=105436";xr();var o=W(),i=V(o);{var s=d=>{var u=qd(),p=c(u),f=m(c(p),4),h=c(f),g=c(h),_=c(g);At(_,{class:"w-3.5 h-3.5 text-indigo-400"});var x=m(_,2),w=c(x),$=m(g,2),P=c($),S=m($,2),y=c(S),C=m(S,2),N=c(C),R=c(N);zl(R,{class:"w-4 h-4 text-cyan-400 shrink-0"});var Q=m(N,2),Y=c(Q);ka(Y,{class:"w-4 h-4 text-amber-400 shrink-0"});var D=m(Q,2),F=c(D);ni(F,{class:"w-4 h-4 text-emerald-400 shrink-0"});var B=m(h,2),q=c(B),he=c(q),Se=m(c(he),2),Je=c(Se),Re=m(he,2),ge=m(c(Re),2);ia(ge,{class:"w-4 h-4"});var st=m(Re,2),Bt=c(st);Mn(Bt,{class:"w-3.5 h-3.5 text-emerald-400"}),ue(()=>{se(w,(r==null?void 0:r.badge)||"Recommended for HD Media & Privacy"),se(P,(r==null?void 0:r.title)||"Fast & Anonymous Video Downloads"),se(y,(r==null?void 0:r.subtitle)||"Bypass regional video blocks on YouTube & TikTok while preventing ISP download throttling on high-bitrate MP3 and 4K video streams."),se(Je,(r==null?void 0:r.discount)||"72% OFF"),j(Re,"href",a)}),k(d,u)};ie(i,d=>{n&&d(s)})}k(e,o),qt()}var Wd=L('<div class="min-h-screen bg-slate-950 text-slate-100 selection:bg-blue-600 selection:text-white relative"><!> <main><!> <!> <section class="max-w-7xl mx-auto px-4"><!></section> <!> <section class="max-w-7xl mx-auto px-4"><!></section> <!> <!> <!> <section class="max-w-7xl mx-auto px-4"><!></section> <section class="max-w-7xl mx-auto px-4"><!></section> <!> <!></main> <!> <!></div>');function Kd(e){let t=J(null);function r(){M(t,null)}var n=Wd(),a=c(n);Wl(a,{});var o=m(a,2),i=c(o);fd(i);var s=m(i,2);vd(s);var l=m(s,2),d=c(l);on(d,{slotType:"leaderboard",type:"ad"});var u=m(l,2);bd(u);var p=m(u,2),f=c(p);on(f,{slotType:"leaderboard",type:"referral"});var h=m(p,2);xd(h);var g=m(h,2);yd(g);var _=m(g,2);Bd(_,{});var x=m(_,2),w=c(x);on(w,{slotType:"rectangle",type:"ad"});var $=m(x,2),P=c($);on(P,{slotType:"leaderboard",type:"ad"});var S=m($,2);Ed(S);var y=m(S,2);Nd(y,{});var C=m(o,2);Md(C);var N=m(C,2);{var R=Q=>{Yd(Q,{get activeModal(){return b(t)},onClose:r})};ie(N,Q=>{b(t)&&Q(R)})}k(e,n)}var Ja;if(typeof document<"u"&&((Ja=ne==null?void 0:ne.monetag)!=null&&Ja.enabled)){if(ne.monetag.verificationCode&&!document.querySelector('meta[name="monetag"]')){const e=document.createElement("meta");e.name="monetag",e.content=ne.monetag.verificationCode,document.head.appendChild(e)}if(ne.monetag.scriptUrl&&!document.querySelector(`script[src="${ne.monetag.scriptUrl}"]`)){const e=document.createElement("script");e.src=ne.monetag.scriptUrl,ne.monetag.zoneId&&e.setAttribute("data-zone",ne.monetag.zoneId),e.async=!0,e.setAttribute("data-cfasync","false"),document.head.appendChild(e)}}const sa=window.location.pathname.replace(/^\/linksave\/?/,"/").replace(/\/index\.html$/,"/"),Gd=sa!=="/"&&sa!=="";if(Gd){const e=()=>{const t=document.getElementById("downloader");if(!t||!t.parentNode)return;const r=document.createElement("div");t.parentNode.replaceChild(r,t),za(si,{target:r,props:{defaultFormat:sa.includes("mp3")?"mp3":"mp4"}})};document.readyState==="loading"?document.addEventListener("DOMContentLoaded",e):e()}else{const e=document.getElementById("app")||document.body;e&&(e.innerHTML=""),za(Kd,{target:e})}"serviceWorker"in navigator&&window.location.protocol.startsWith("http")&&window.addEventListener("load",()=>{navigator.serviceWorker.register("/sw.js").catch(()=>{})});
