document.querySelectorAll('form[name="quote"]').forEach(f=>{const s=f.querySelector('select[name="size"]');const p=new URLSearchParams(location.search).get('size');if(s&&p){[...s.options].forEach(o=>{if(o.value===p)s.value=p})}const h=f.querySelector('input[name="page"]');if(h)h.value=location.pathname});

/* Phone number. Leave "" to show no number anywhere.
   To switch calls on across the whole site, put the 0114 number here, e.g. "0114 123 4567". */
const PHONE="";
if(PHONE){
  const tel="tel:"+PHONE.replace(/\s+/g,"");
  const link=(cls,text)=>{const a=document.createElement("a");a.className=cls;a.href=tel;a.textContent=text;return a};
  const nav=document.querySelector("header .nav");
  if(nav)nav.append(link("btn call-top","Call "+PHONE));
  document.querySelectorAll(".formcard form").forEach(f=>{const p=document.createElement("p");p.className="call-line";p.append("Prefer to talk? Call ",link("",PHONE));f.before(p)});
  document.body.append(link("call-bar","Call "+PHONE));
  document.body.classList.add("has-phone");
}
