import{t as r}from"./chunks/html.DhVTRK3O.js";import{d as n,C as c,o as i,c as s,a5 as t,E as u}from"./chunks/framework.Bp_zOXiA.js";const _=JSON.parse('{"title":"Modal","description":"","frontmatter":{},"headers":[],"relativePath":"components/modal.md","filePath":"components/modal.md","lastUpdated":1797783938000}'),m={name:"components/modal.md"},h=n({...m,setup(p){const a=[{type:"toggle",name:"footer",label:"Pied avec actions",default:!0},{type:"toggle",name:"close",label:"Bouton fermer",default:!0}],d=({footer:o,close:e})=>r(`
<button class="button" type="button" commandfor="confirm" command="show-modal">Supprimer le projet</button>

<dialog class="modal" id="confirm" closedby="any" aria-labelledby="confirm-title">
  <div class="modal__header">
    <h2 class="modal__title" id="confirm-title">Confirmer la suppression</h2>
    ${e?'<button class="modal__close" type="button" commandfor="confirm" command="close" aria-label="Fermer">×</button>':""}
  </div>
  <div class="modal__body">Cette action est définitive.</div>
  ${o?`<div class="modal__footer">
    <button class="button button--ghost" type="button" commandfor="confirm" command="close">Annuler</button>
    <button class="button button--danger" type="button">Supprimer</button>
  </div>`:""}
</dialog>`);return(o,e)=>{const l=c("ComponentPlayground");return i(),s("div",null,[e[0]||(e[0]=t("",3)),u(l,{controls:a,render:d,"min-height":380}),e[1]||(e[1]=t("",9))])}}});export{_ as __pageData,h as default};
