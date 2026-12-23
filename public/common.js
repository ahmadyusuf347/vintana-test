const $=s=>document.querySelector(s);
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const rp=n=>'Rp '+Number(n).toLocaleString('id-ID');
const BRAND_DEFAULTS={logo:'/img/logo.png',loginImage:'/img/hero.jpg',primary:'#15566B',secondary:'#0D8BAA',accent:'#0D8BAA',text:'#27272A',muted:'#71717A',page:'#FFFFFF',surface:'#FFFFFF',border:'#E4E4E7',navBackground:'#FFFFFF',navText:'#15566B',navTopText:'#FFFFFF',footerBackground:'#15566B',footerText:'#FFFFFF',loginButton:'#15566B',loginButtonText:'#FFFFFF'};
const BRAND_COLOR_VARS={primary:'--brand-primary',secondary:'--brand-secondary',accent:'--brand-accent',text:'--brand-text',muted:'--brand-muted',page:'--brand-page',surface:'--brand-surface',border:'--brand-border',navBackground:'--brand-nav-background',navText:'--brand-nav-text',navTopText:'--brand-nav-top-text',footerBackground:'--brand-footer-background',footerText:'--brand-footer-text',loginButton:'--brand-login-button',loginButtonText:'--brand-login-button-text'};
function brandConfig(value={}){const brand={...BRAND_DEFAULTS,...(value||{})};
 Object.keys(BRAND_COLOR_VARS).forEach(k=>{if(!/^#[\da-f]{6}$/i.test(brand[k]))brand[k]=BRAND_DEFAULTS[k]});
 if(brand.accent.toLowerCase()==='#b6ff2a')brand.accent=BRAND_DEFAULTS.accent;
 ['logo','loginImage'].forEach(k=>{if(typeof brand[k]!=='string'||!/^\/(?:img\/[a-z0-9._/-]+|files\/\d+)$/i.test(brand[k])||brand[k].includes('..'))brand[k]=BRAND_DEFAULTS[k]});
 return brand}
function applyBrandTheme(value){const brand=brandConfig(value);
 Object.entries(BRAND_COLOR_VARS).forEach(([k,v])=>document.documentElement.style.setProperty(v,brand[k]));
 return brand}
async function api(url,method='GET',body){const form=body instanceof FormData;
 const r=await fetch(url,{method,headers:body&&!form?{'Content-Type':'application/json'}:{},body:body&&!form?JSON.stringify(body):body});
 const j=await r.json().catch(()=>({}));if(!r.ok){const message=j.error||'Gagal, coba lagi';throw Error(typeof window.vintanaTranslate==='function'?window.vintanaTranslate(message):message)}return j}
function submit(sel,fn){const f=$(sel);if(f)f.onsubmit=async e=>{e.preventDefault();const b=f.querySelector('button[type="submit"]')||f.querySelector('button');b.disabled=true;
 try{await fn(Object.fromEntries(new FormData(f)),f)}catch(x){alert(x.message)}b.disabled=false}}
const field=(n,l,t='text',x='')=>`<label class="block text-sm font-medium">${l}<input class="inp mt-1" name="${n}" type="${t}" ${x}></label>`;
