// ===== Dialog + aturan =====
let state=null,fail=0,last="",rich=null;
const DEFAULT_QR=["📦 Lacak ORD-101","👕 Stok hoodie","🔄 Mau retur","💳 Metode bayar"];
const login=()=>document.getElementById("login").checked;
const handoff=why=>{state=null;fail=0;return"Tayo teruskan ke CS manusia ya Kak 🙏\nRingkasan: "+why+"\n(Simulasi prototipe)"};
// Tag [QUICK_REPLIES: "a" | "b"] di akhir balasan, sesuai format di prompt Tayo
const qr=(...a)=>"\n[QUICK_REPLIES: "+a.map(s=>`"${s}"`).join(" | ")+"]";

function order(id){
  if(!login())return"Login dulu ya Kak untuk lihat pesanan.";
  const o=ORDERS[id];
  if(!o||o.own!=="Dina")return"Nomor "+id+" tidak ditemukan di akun Kakak.";
  rich={t:"order",id};
  return`• No. Pesanan: #${id}\n• Status: ${o.st}\n• Kurir & Resi: ${o.k}\n• Estimasi: ${o.eta}`;
}
function reply(t){
  const x=t.toLowerCase(),id=(t.match(/ord-?\s?(\d+)/i)||[])[1],oid=id&&"ORD-"+id;
  if(/anjing|bangsat|penipu|kecewa banget|parah banget/.test(x))return handoff("pelanggan kecewa: "+t);
  if(state&&/^(batal|keluar|stop)$/.test(x)){state=null;return"Oke Kak, proses dibatalkan."}
  if(state?.s==="retur_id"){
    if(!oid)return"Ketik nomor pesanannya ya, contoh ORD-102 (atau ketik batal)."+qr("ORD-102","Batal");
    const o=ORDERS[oid];
    if(!login()||!o){state=null;return order(oid)}
    if(o.jam===null){state=null;return"Pesanan itu belum diterima, jadi belum bisa diretur."}
    if(o.jam>72){state=null;return`Mohon maaf Kak, paket diterima ${o.jam} jam lalu. Batas retur 3x24 jam.`}
    state={s:"retur_video",oid};return"Masih dalam batas waktu. Ada video unboxing tanpa jeda? (ya/tidak)"+qr("Ya, ada video","Tidak ada");
  }
  if(state?.s==="retur_video"){
    if(/^(ya|iya|ada)\b/.test(x)){const o=state.oid;state=null;return`Tiket #RTR-${1000+Math.floor(Math.random()*9000)} dibuat untuk ${o}. Siapkan videonya untuk diverifikasi CS, lalu pantau di Pusat Resolusi ✨`+qr("📦 Lacak "+o,"🛍️ Lihat produk")}
    if(/^(tidak|ga|gak|belum|nggak)\b/.test(x))return handoff("retur "+state.oid+" tanpa video unboxing");
    return"Jawab ya atau tidak ya Kak."+qr("Ya, ada video","Tidak ada");
  }
  if(state?.s==="lacak"&&oid){state=null;return order(oid)}
  let{l,p}=nb(t);if(oid&&l==="tidak_paham")l="lacak";
  last=`intent: ${l} (${Math.round(p*100)}%)`;
  if(l==="tidak_paham")return++fail>=2?handoff("bot dua kali gagal paham: "+t):"Maaf Kak, Tayo belum paham. Coba tanya soal pesanan, produk, retur, atau pembayaran.";
  fail=0;state=null;
  if(l==="lacak"){if(oid)return order(oid);state={s:"lacak"};return"Boleh nomor pesanannya Kak? Contoh ORD-101 📦"}
  if(l==="retur"){state={s:"retur_id"};return"Mohon maaf ya Kak 🙏 Nomor pesanannya berapa? (contoh ORD-102)"+qr("ORD-102","Batal")}
  if(l==="produk"){const f=PRODUK.filter(q=>q.n.toLowerCase().split(" ").some(w=>x.includes(w)));const list=f.length?f:PRODUK;rich={t:"prod",list};return"Ini produk yang kami punya Kak ✨"}
  if(l==="rekomendasi"){const m=x.match(/(\d+)\s*(rb|ribu|k\b|000)/),b=m?m[1]*1000:200000;const f=PRODUK.filter(q=>q.h<=b).sort((a,c)=>c.h-a.h).slice(0,3);if(!f.length)return"Belum ada produk di budget itu Kak.";rich={t:"prod",list:f};return`Untuk budget ${rp(b)} ini pilihan Tayo:`}
  if(l==="bayar")return"• Bayar: Virtual Account, QRIS, E-Wallet, COD\n• Reguler: 2–4 hari kerja\n• Instan: hari yang sama";
  if(l==="voucher")return"Voucher contoh: TAYO10, diskon 10% min. belanja Rp100.000 ✨";
  if(l==="batal")return"Kalau belum dibayar atau sedang dikemas, ubah lewat menu Pesanan Saya. Kalau sudah dikirim, tidak bisa diubah ya Kak.";
  if(l==="cs")return handoff("pelanggan meminta CS");
  return"Halo Kak! 👋 Ada yang bisa Tayo bantu?";
}

// ===== Tampilan =====
const log=document.getElementById("log"),q=document.getElementById("q"),chipsEl=document.getElementById("chips");
const el=(tag,cls)=>{const d=document.createElement(tag);if(cls)d.className=cls;return d};
const scroll=()=>{log.scrollTop=log.scrollHeight};
function bubble(t,c){const d=el("div","m "+c);d.textContent=t;log.append(d);scroll();return d}
function parseOut(out){
  const m=out.match(/\n?\[QUICK_REPLIES:\s*(.*)\]\s*$/);
  if(!m)return{text:out,chips:null};
  return{text:out.slice(0,m.index),chips:m[1].split("|").map(s=>s.trim().replace(/^"(.*)"$/,"$1"))};
}
function setChips(list){chipsEl.innerHTML="";list.forEach(t=>{const b=el("button");b.textContent=t;b.onclick=()=>send(t);chipsEl.append(b)})}

function orderCard(id){
  const o=ORDERS[id],steps=["Dikemas","Dikirim","Diterima"],cur={"Sedang Dikemas":0,"Dalam Pengiriman":1,"Diterima":2}[o.st]??0;
  const d=el("div","rc");
  d.innerHTML=`<div class="rc-head"><span>📦 #${id}</span><span class="badge">${o.st}</span></div>
  <div class="steps">${steps.map((s,i)=>`<div class="step ${i<cur?"done":i===cur?"now":""}"><i></i>${s}</div>`).join("")}</div>
  <div class="rc-meta"><div><small>Kurir</small>${o.k}</div><div><small>Estimasi</small>${o.eta}</div></div>`;
  return d;
}
const ICON={"Kaos Basic":"👕","Hoodie Kampus":"🧶","Jaket Denim":"🧥","Tote Bag":"👜"};
function prodCards(list){
  const wrap=el("div","carousel");
  list.forEach(p=>{
    const c=el("div","pc"),sizes=Object.entries(p.s).filter(e=>e[1]);
    c.innerHTML=`<div class="pc-img">${ICON[p.n]||"🛍️"}</div><div class="pc-body"><b>${p.n}</b><div class="price">${rp(p.h)}</div><div class="sizes">${sizes.map(([k,n])=>`<span>${k} · ${n}</span>`).join("")||"<span>Habis</span>"}</div></div>`;
    const btn=el("button","pc-btn");btn.textContent="+ Keranjang";btn.disabled=!sizes.length;
    btn.onclick=()=>toast(p.n+" masuk keranjang (simulasi)");
    c.append(btn);wrap.append(c);
  });
  return wrap;
}
function toast(msg){const t=el("div","toast");t.textContent=msg;document.body.append(t);setTimeout(()=>t.remove(),2000)}

// Menampilkan balasan bot: teks, kartu (jika ada), info intent, lalu chip
function botSay(out){
  const{text,chips}=parseOut(out);
  bubble(text,"");
  if(rich?.t==="order")log.append(orderCard(rich.id));
  if(rich?.t==="prod")log.append(prodCards(rich.list));
  if(last){const d=el("div","info");d.textContent=last;log.append(d)}
  setChips(chips||DEFAULT_QR);
  scroll();
}
function send(t){
  t=t.trim();if(!t)return;
  bubble(t,"u");q.value="";last="";rich=null;
  botSay(reply(t));
}

// Simulasi kirim foto (bukan analisis gambar sungguhan)
document.getElementById("attach").onclick=()=>document.getElementById("file").click();
document.getElementById("file").onchange=e=>{
  const f=e.target.files[0];if(!f)return;
  const d=bubble("","u img");d.innerHTML=`<img src="${URL.createObjectURL(f)}" alt="Foto dari pelanggan">`;
  last="";rich=null;state={s:"retur_id"};
  botSay("Terima kasih fotonya Kak 🙏\nSimulasi: Tayo belum menganalisis isi foto. Di versi AI, foto akan dicek otomatis.\nKetik nomor pesanannya ya, contoh ORD-102."+qr("ORD-102","Batal"));
  e.target.value="";
};

document.getElementById("send").onclick=()=>send(q.value);
q.onkeydown=e=>{if(e.key==="Enter")send(q.value)};
setChips(DEFAULT_QR);
bubble("Halo Kak Dina! 👋 Aku Tayo. Mau lacak pesanan, cek stok, retur, atau tanya pembayaran?","");
