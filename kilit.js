'use strict';
{const V='c9d57445d0',N=600000,f=document.getElementById('kf'),i=document.getElementById('sf'),m=document.getElementById('km'),AN='ehliyetAnahtar';
let pk;const paket=()=>pk||(pk=fetch('paket.bin?v='+V).then(r=>{if(!r.ok)throw Error('ag');return r.arrayBuffer()}).catch(e=>{pk=null;throw Error('ag')}));
const hex=b=>[...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join(''),un=h=>new Uint8Array(h.match(/../g).map(x=>parseInt(x,16)));
async function ac(raw){const p=await paket(),k=await crypto.subtle.importKey('raw',raw,'AES-CBC',false,['decrypt']);let d;try{d=await crypto.subtle.decrypt({name:'AES-CBC',iv:new Uint8Array(p,16,16)},k,new Uint8Array(p,32))}catch(e){throw Error('sifre')}
if(new TextDecoder().decode(new Uint8Array(d,0,4))!=='EHB1')throw Error('sifre');const n=new DataView(d).getUint32(4),h=JSON.parse(new TextDecoder().decode(new Uint8Array(d,8,n))),url={};
window.SORULAR=h.s;window.PAKET=new Proxy({},{get:(_,x)=>{const r=h.i[x];if(!r)return;return url[x]||(url[x]=URL.createObjectURL(new Blob([new Uint8Array(d,8+n+r[0],r[1])],{type:'image/webp'})))}});
const s=document.createElement('script');s.src='app.js?v='+V;document.body.append(s)}
async function anahtar(pw){const p=await paket(),b=await crypto.subtle.importKey('raw',new TextEncoder().encode(pw),'PBKDF2',false,['deriveBits']);return crypto.subtle.deriveBits({name:'PBKDF2',hash:'SHA-256',salt:new Uint8Array(p,0,16),iterations:N},b,256)}
const hata=e=>{m.textContent=e.message==='sifre'?'Şifre yanlış.':'Sorular indirilemedi. İnternet bağlantını kontrol et.'};
f.addEventListener('submit',async e=>{e.preventDefault();const b=f.querySelector('button');b.disabled=true;m.textContent='Açılıyor…';try{const k=await anahtar(i.value.trim().toLowerCase());await ac(k);try{localStorage.setItem(AN,hex(k))}catch(x){}}catch(x){hata(x);b.disabled=false}});
let k0;try{k0=localStorage.getItem(AN)}catch(e){}
if(k0){m.textContent='Açılıyor…';ac(un(k0)).catch(e=>{if(e.message==='sifre')localStorage.removeItem(AN);e.message==='sifre'?m.textContent='Sorular güncellendi, şifreyi yeniden gir.':hata(e)})}
if('serviceWorker'in navigator)navigator.serviceWorker.register('sw.js');navigator.storage?.persist?.()}
