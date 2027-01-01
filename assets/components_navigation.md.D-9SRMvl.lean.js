import{t as o,c as s}from"./chunks/html.DhVTRK3O.js";import{d,C as c,o as u,c as p,a5 as i,E as v}from"./chunks/framework.Bp_zOXiA.js";const h=JSON.parse('{"title":"Navigation","description":"","frontmatter":{},"headers":[],"relativePath":"components/navigation.md","filePath":"components/navigation.md","lastUpdated":1797783938000}'),m={name:"components/navigation.md"},f=d({...m,setup(g){const n=[{type:"select",name:"mode",label:"Mode",options:[{label:"Menu mobile (popover)",value:"popover"},{label:"Liste toujours visible",value:"static"},{label:"Verticale",value:"vertical"}]}],t=`<li><a class="navigation__link" href="#" aria-current="page">Accueil</a></li>
    <li><a class="navigation__link" href="#">Documentation</a></li>
    <li><a class="navigation__link" href="#">Blog</a></li>`,l=({mode:a})=>a==="popover"?o(`
<nav class="navigation" aria-label="Principale">
  <button class="navigation__toggle" type="button" popovertarget="main-nav">Menu</button>
  <ul class="navigation__list" id="main-nav" popover role="list">
    ${t}
  </ul>
</nav>`):o(`
<nav class="${s("navigation",a==="vertical"&&"navigation--vertical")}" aria-label="Secondaire">
  <ul class="navigation__list" role="list">
    ${t}
  </ul>
</nav>`);return(a,e)=>{const r=c("ComponentPlayground");return u(),p("div",null,[e[0]||(e[0]=i("",3)),v(r,{controls:n,render:l,"min-height":240}),e[1]||(e[1]=i("",9))])}}});export{h as __pageData,f as default};
