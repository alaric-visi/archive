import{o as i,p,q as u,l as d,s as m,k as f,d as g,e as l}from"./index-Cmy-hkTH.js";const h="The Cut Up Machine",$="█";function w(e){const a=new Set(e.erased??[]),n=t=>a.has(t)?$.repeat(Math.max(1,[...e.fragments[t]].length)):e.fragments[t],s=[];return d(e).forEach((t,c)=>{m(e,c)&&s.push(""),s.push(t.map((r,o)=>(o===0?"":f(e.fragments[t[o-1]],e.fragments[r],e.joiner))+n(r)).join(""))}),s}const M=e=>e.replace(/([\\`*_[\]#<>|~])/g,"\\$1").replace(/^(\d+)\./,"$1\\.").replace(/^([-+])/,"\\$1");function E(e){const a=w(e);return a.map((n,s)=>{if(n==="")return"";const t=a[s+1];return M(n)+(t!==void 0&&t!==""?"  ":"")}).join(`
`)}function S(e){return`${E(e.arrangement)}

*${g(e)}. Made with ${h}.*
`}function C(e){return`${l(e)}
`}function x(e,a,n=new Date(e.createdAt)){const s=i[e.settings.mode].toLowerCase().replace(/[^a-z]+/g,"-"),t=p.includes(e.settings.mode)?u(e.settings.seed).toLowerCase():n.toISOString().slice(0,16).replace(/[-:]/g,"").replace("T","-");return`cut-up-${s}-${t}.${a}`}export{h as C,C as a,x as f,E as m,w as p,S as t};
