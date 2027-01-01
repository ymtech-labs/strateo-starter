import{t as s}from"./chunks/html.DhVTRK3O.js";import{d as l,C as r,o as c,c as d,a5 as t,E as u}from"./chunks/framework.Bp_zOXiA.js";const b=JSON.parse('{"title":"Skip link","description":"","frontmatter":{},"headers":[],"relativePath":"components/skip-link.md","filePath":"components/skip-link.md","lastUpdated":1798181435000}'),p={name:"components/skip-link.md"},f=l({...p,setup(m){const i=[{type:"toggle",name:"static",label:"En-tête non collant (--static)"}],n=({static:a})=>s(`
<a class="skip-link" href="#main">Aller au contenu</a>
<header class="header${a?" header--static":""}">
  <div class="header__inner o-container">
    <a class="header__brand" href="#">Marque</a>
    <div class="header__actions"><a class="button button--sm" href="#">Connexion</a></div>
  </div>
</header>
<main class="o-container u-py-8" id="main">
  <p>Cliquez ici, puis appuyez sur Maj + Tab jusqu'au lien d'évitement.</p>
  <a href="#">Premier lien du contenu</a>
</main>`);return(a,e)=>{const o=r("ComponentPlayground");return c(),d("div",null,[e[0]||(e[0]=t("",3)),u(o,{controls:i,render:n,"min-height":220}),e[1]||(e[1]=t("",7))])}}});export{b as __pageData,f as default};
