const o=(...t)=>t.filter(Boolean).join(" "),i=(t,s)=>typeof s=="string"&&s!==""?`${t}--${s}`:"",n=(t,s)=>s?` ${t}`:"",c=t=>`<style>
${t}
</style>`,e=t=>t.split(`
`).filter(s=>s.trim()!=="").join(`
`).trim();export{o as c,n as f,i as m,c as s,e as t};
