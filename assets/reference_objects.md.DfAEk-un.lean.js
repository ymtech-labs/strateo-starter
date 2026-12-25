import{t as r,c as o,s as u,m as n}from"./chunks/html.DhVTRK3O.js";import{d as C,C as E,o as x,c as j,a5 as i,E as l}from"./chunks/framework.Bp_zOXiA.js";const S=JSON.parse('{"title":"Objets","description":"","frontmatter":{"aside":false,"pageClass":"wide-page"},"headers":[],"relativePath":"reference/objects.md","filePath":"reference/objects.md","lastUpdated":1798226104000}'),q={name:"reference/objects.md"},F=C({...q,setup(T){const h="padding: var(--spacing-3); border-radius: var(--radius-md); background: color-mix(in oklch, var(--color-primary) 15%, transparent)",t=(s,e="div")=>`<${e} style="${h}">${s}</${e}>`,m=[{type:"select",name:"size",label:"Largeur max",options:[{label:"lg (défaut)",value:""},{label:"sm",value:"sm"},{label:"md",value:"md"},{label:"xl",value:"xl"},{label:"full",value:"full"}]}],g=({size:s})=>r(`
<div class="${o("o-container",n("o-container",s))}">
  ${t("Contenu centré, largeur limitée")}
</div>`),d=[{type:"select",name:"gap",label:"Espacement",options:[{label:"Défaut (spacing 4)",value:""},{label:"xs (spacing 1)",value:"xs"},{label:"sm (spacing 2)",value:"sm"},{label:"lg (spacing 8)",value:"lg"},{label:"xl (spacing 12)",value:"xl"}]}],k=({gap:s})=>r(`
<div class="${o("o-stack",n("o-stack",s))}">
  ${t("Premier")}
  ${t("Deuxième")}
  ${t("Troisième")}
</div>`),b=[{type:"select",name:"mode",label:"Mode",options:[{label:"Intrinsèque (auto-fit)",value:""},{label:"2 colonnes dès md",value:"cols-2"},{label:"3 colonnes dès md",value:"cols-3"},{label:"4 colonnes dès md",value:"cols-4"}]},{type:"select",name:"min",label:"Largeur min",when:({mode:s})=>!s,options:[{label:"16rem (défaut)",value:""},{label:"10rem",value:"10rem"},{label:"20rem",value:"20rem"}]}],_=({mode:s,min:e})=>r(`
${!s&&e?u(`.gallery { --o-grid-min: ${e}; }`):""}
<ul class="${o(!s&&e&&"gallery","o-grid",n("o-grid",s))}" role="list">
  ${[1,2,3,4,5,6].map(a=>t(`Élément ${a}`,"li")).join(`
  `)}
</ul>`),v=[{type:"select",name:"outer",label:"Stack extérieur",default:"lg",options:d[0].options},{type:"select",name:"inner",label:"Stacks intérieurs",options:d[0].options},{type:"toggle",name:"intro",label:"Container imbriqué",default:!0}],f=({outer:s,inner:e,intro:a})=>{const y=o("o-stack",n("o-stack",e)),c=p=>`<div class="${y}">
        ${t(`${p}1`)}
        ${t(`${p}2`)}
      </div>`;return r(`
${a?u(".intro { --o-container-max: 20rem; }"):""}
<div class="o-container">
  <section class="${o("o-stack",n("o-stack",s))}">
    ${a?`<div class="intro o-container">${t("Introduction étroite")}</div>`:""}
    <div class="o-grid">
      ${c("A")}
      ${c("B")}
    </div>
    ${t("Pied de section")}
  </section>
</div>`)};return(s,e)=>{const a=E("ComponentPlayground");return x(),j("div",null,[e[0]||(e[0]=i("",10)),l(a,{controls:m,render:g}),e[1]||(e[1]=i("",4)),l(a,{controls:d,render:k}),e[2]||(e[2]=i("",4)),l(a,{controls:b,render:_}),e[3]||(e[3]=i("",5)),l(a,{controls:v,render:f}),e[4]||(e[4]=i("",2))])}}});export{S as __pageData,F as default};
