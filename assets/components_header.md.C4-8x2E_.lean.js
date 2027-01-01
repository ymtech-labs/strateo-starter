import{t as r,c as d}from"./chunks/html.DhVTRK3O.js";import{d as l,C as s,o as c,c as u,a5 as o,E as p}from"./chunks/framework.Bp_zOXiA.js";const g=JSON.parse('{"title":"Header","description":"","frontmatter":{},"headers":[],"relativePath":"components/header.md","filePath":"components/header.md","lastUpdated":1797783938000}'),h={name:"components/header.md"},v=l({...h,setup(m){const n=[{type:"toggle",name:"navigation",label:"Navigation",default:!0},{type:"toggle",name:"actions",label:"Actions",default:!0},{type:"toggle",name:"static",label:"Non collant (--static)"}],i=({navigation:t,actions:e,static:a})=>r(`
<header class="${d("header",a&&"header--static")}">
  <div class="header__inner o-container">
    <a class="header__brand" href="#">Marque</a>
    ${t?`<nav class="navigation" aria-label="Principale">
      <button class="navigation__toggle" type="button" popovertarget="header-nav">Menu</button>
      <ul class="navigation__list" id="header-nav" popover role="list">
        <li><a class="navigation__link" href="#" aria-current="page">Accueil</a></li>
        <li><a class="navigation__link" href="#">Produits</a></li>
        <li><a class="navigation__link" href="#">Contact</a></li>
      </ul>
    </nav>`:""}
    ${e?'<div class="header__actions"><a class="button button--sm" href="#">Connexion</a></div>':""}
  </div>
</header>`);return(t,e)=>{const a=s("ComponentPlayground");return c(),u("div",null,[e[0]||(e[0]=o("",3)),p(a,{controls:n,render:i,"min-height":260}),e[1]||(e[1]=o("",8))])}}});export{g as __pageData,v as default};
