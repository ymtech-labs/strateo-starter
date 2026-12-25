import{t as d}from"./chunks/html.DhVTRK3O.js";import{d as l,C as u,o as m,c as p,a5 as a,E as _}from"./chunks/framework.Bp_zOXiA.js";const f=JSON.parse('{"title":"Accordion","description":"","frontmatter":{},"headers":[],"relativePath":"components/accordion.md","filePath":"components/accordion.md","lastUpdated":1798220067000}'),g={name:"components/accordion.md"},S=l({...g,setup(h){const n=[{type:"toggle",name:"exclusive",label:"Un seul ouvert à la fois",default:!0},{type:"toggle",name:"open",label:"Premier ouvert",default:!0}],r=[["Qu'est-ce que Strateo CSS ?","Un socle SCSS léger, organisé en couches ITCSS, avec des composants BEM."],["Faut-il du JavaScript ?","Non : l'accordéon repose sur les éléments natifs details et summary."],["Peut-on animer l'ouverture ?","Oui, là où ::details-content est pris en charge. Ailleurs, l'ouverture est instantanée."]],s=({exclusive:o,open:e})=>d(`
<div class="accordion">
${r.map(([t,c],i)=>`  <details class="accordion__item"${o?' name="faq"':""}${e&&i===0?" open":""}>
    <summary class="accordion__summary">${t}</summary>
    <div class="accordion__content">${c}</div>
  </details>`).join(`
`)}
</div>`);return(o,e)=>{const t=u("ComponentPlayground");return m(),p("div",null,[e[0]||(e[0]=a("",3)),_(t,{controls:n,render:s}),e[1]||(e[1]=a("",7))])}}});export{f as __pageData,S as default};
