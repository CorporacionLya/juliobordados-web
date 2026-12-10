import{r as s}from"./index.DK-fsZOb.js";/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $=t=>t.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),d=(...t)=>t.filter((e,o,n)=>!!e&&e.trim()!==""&&n.indexOf(e)===o).join(" ").trim();/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var g={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const m=s.forwardRef(({color:t="currentColor",size:e=24,strokeWidth:o=2,absoluteStrokeWidth:n,className:a="",children:r,iconNode:u,...f},p)=>s.createElement("svg",{ref:p,...g,width:e,height:e,stroke:t,strokeWidth:n?Number(o)*24/Number(e):o,className:d("lucide",a),...f},[...u.map(([w,C])=>s.createElement(w,C)),...Array.isArray(r)?r:[r]]));/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const A=(t,e)=>{const o=s.forwardRef(({className:n,...a},r)=>s.createElement(m,{ref:r,iconNode:e,className:d(`lucide-${$(t)}`,n),...a}));return o.displayName=`${t}`,o},l="juliobordados_quote_cart_v1",h="juliobordados:cart-updated";function c(){if(typeof window>"u")return[];try{const t=window.localStorage.getItem(l);if(!t)return[];const e=JSON.parse(t);return Array.isArray(e)?e:[]}catch{return[]}}function i(t){typeof window>"u"||(window.localStorage.setItem(l,JSON.stringify(t)),window.dispatchEvent(new CustomEvent(h,{detail:t})))}function E(t){const e=c(),o=e.findIndex(n=>n.slug===t.slug&&(n.personalization||"")===(t.personalization||""));return o>=0?e[o].quantity+=t.quantity:e.push(t),i(e),e}function I(t,e){const o=c();return o[t]&&(o[t].quantity=Math.max(1,e),i(o)),o}function b(t){const e=c().filter((o,n)=>n!==t);return i(e),e}function v(){i([])}function x(t,e,o){const n=["*NUEVA SOLICITUD DE COTIZACIÓN - JULIOBORDADOS*","",`*Contacto:* ${o.name}`,`*Empresa:* ${o.company}`,`*Correo:* ${o.email}`,`*Teléfono:* ${o.phone}`,"","*Productos / Servicios solicitados:*",...e.map((r,u)=>`${u+1}. *${r.title}* (SKU: ${r.sku}) — Cantidad: *${r.quantity} uds.*${r.personalization?` | Acabado: ${r.personalization}`:""}`)];o.notes?.trim()&&n.push("",`*Notas adicionales:* ${o.notes.trim()}`);const a=encodeURIComponent(n.join(`
`));return`https://wa.me/${t}?text=${a}`}export{h as C,E as a,x as b,A as c,v as d,c as g,b as r,I as u};
