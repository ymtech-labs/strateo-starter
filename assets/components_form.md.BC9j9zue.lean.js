import{t as n,f as a}from"./chunks/html.DhVTRK3O.js";import{d as m,C as u,o as p,c as _,a5 as s,E as b}from"./chunks/framework.Bp_zOXiA.js";const v=JSON.parse('{"title":"Form","description":"","frontmatter":{},"headers":[],"relativePath":"components/form.md","filePath":"components/form.md","lastUpdated":1798181476000}'),f={name:"components/form.md"},y=m({...f,setup(h){const i=[{type:"toggle",name:"row",label:"Deux colonnes (form__row)"},{type:"toggle",name:"invalid",label:"Erreur"},{type:"toggle",name:"hint",label:"Aide",default:!0},{type:"toggle",name:"disabled",label:"Champs désactivés"}],c=({row:r,invalid:e,hint:t,disabled:o})=>{const d=`<div class="form__field o-stack">
      <label class="form__label form__label--required" for="name">Nom</label>
      <input id="name" required${e?' aria-invalid="true" aria-describedby="name-error"':""}${a("disabled",o)}>
      ${e?'<p class="form__error" id="name-error">Ce champ est requis.</p>':""}
    </div>`,l=`<div class="form__field o-stack">
      <label class="form__label" for="email">E-mail</label>
      <input id="email" type="email"${t?' aria-describedby="email-hint"':""}${a("disabled",o)}>
      ${t?'<p class="form__hint" id="email-hint">Nous ne le partagerons pas.</p>':""}
    </div>`;return n(`
<form class="form o-stack">
  ${r?`<div class="form__row o-grid">
    ${d}
    ${l}
  </div>`:`${d}
  ${l}`}
  <label class="form__check"><input type="checkbox"${a("disabled",o)}> J'accepte les conditions</label>
  <div class="form__actions"><button class="button">Envoyer</button></div>
</form>`)};return(r,e)=>{const t=u("ComponentPlayground");return p(),_("div",null,[e[0]||(e[0]=s("",3)),b(t,{controls:i,render:c}),e[1]||(e[1]=s("",9))])}}});export{v as __pageData,y as default};
