import{t as s,c as l}from"./chunks/html.DhVTRK3O.js";import{d as c,C as u,o as p,c as m,a5 as o,E as h}from"./chunks/framework.Bp_zOXiA.js";const v=JSON.parse('{"title":"Card","description":"","frontmatter":{},"headers":[],"relativePath":"components/card.md","filePath":"components/card.md","lastUpdated":1798181476000}'),_={name:"components/card.md"},C=c({..._,setup(b){const r=[{type:"select",name:"layout",label:"Disposition",options:[{label:"Verticale",value:""},{label:"Horizontale",value:"horizontal"}]},{type:"toggle",name:"featured",label:"Mise en avant"},{type:"toggle",name:"media",label:"Média",default:!0},{type:"toggle",name:"footer",label:"Pied",default:!0}],d="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 9'%3E%3Cdefs%3E%3ClinearGradient id='g'%3E%3Cstop stop-color='%2394a3b8'/%3E%3Cstop offset='1' stop-color='%23475569'/%3E%3C/linearGradient%3E%3C/defs%3E%3Crect width='16' height='9' fill='url(%23g)'/%3E%3C/svg%3E",i=({layout:t,featured:e,media:a,footer:n})=>s(`
<article class="${l("card",t&&`card--${t}`,e&&"card--featured")}">
  ${a?`<div class="card__media"><img src="${d}" alt=""></div>`:""}
  <div class="card__body o-stack">
    <h3 class="card__title">Titre de la carte</h3>
    <p class="card__text">Une description courte qui résume le contenu.</p>
  </div>
  ${n?'<div class="card__footer"><a class="button button--sm" href="#">Lire la suite</a></div>':""}
</article>`);return(t,e)=>{const a=u("ComponentPlayground");return p(),m("div",null,[e[0]||(e[0]=o("",3)),h(a,{controls:r,render:i}),e[1]||(e[1]=o("",9))])}}});export{v as __pageData,C as default};
