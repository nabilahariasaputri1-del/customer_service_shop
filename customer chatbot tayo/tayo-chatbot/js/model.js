// ===== Preprocessing =====
const SLANG={gak:"tidak",ga:"tidak",gk:"tidak",blm:"belum",dtg:"datang",brp:"berapa",msh:"masih",yg:"yang",byr:"bayar",pngn:"ingin",nyampe:"sampai",gajadi:"batal",haloo:"halo"};
const STOP=new Set("yang dong kak ya nih di ke dan sama buat untuk".split(" "));
const prep=s=>s.toLowerCase().replace(/[^a-z0-9\s]/g," ").split(/\s+/).filter(Boolean).map(w=>SLANG[w]||w).map(w=>w.length>4?w.replace(/(nya|ku|kan)$/,""):w).filter(w=>!STOP.has(w));

// ===== Baseline: keyword matching =====
const KEY={lacak:/resi|lacak|status/,produk:/stok|ukuran|harga|warna/,retur:/retur|rusak|komplain/,bayar:/bayar|cod|qris/,voucher:/voucher|promo|diskon/,rekomendasi:/rekomendasi|saran/,batal:/batal|cancel|alamat/,cs:/admin|\bcs\b|manusia/,sapa:/halo|\bhai\b|pagi/};
const baseline=s=>L.find(l=>KEY[l].test(s.toLowerCase()))||"tidak_paham";

// ===== Improved: TF-IDF + Multinomial Naive Bayes =====
const docs=L.flatMap(l=>TRAIN[l].split("|").map(t=>({l,w:prep(t)})));
const df={};docs.forEach(d=>new Set(d.w).forEach(w=>df[w]=(df[w]||0)+1));
const V=Object.keys(df),idf=w=>Math.log((1+docs.length)/(1+df[w]))+1;
const sum={},tot={};L.forEach(l=>{sum[l]={};tot[l]=0});
docs.forEach(d=>d.w.forEach(w=>{sum[d.l][w]=(sum[d.l][w]||0)+idf(w);tot[d.l]+=idf(w)}));
const ALPHA=0.3;
function nb(s){
  const w=prep(s).filter(x=>df[x]);
  if(!w.length)return{l:"tidak_paham",p:0};
  const sc=L.map(l=>Math.log(1/L.length)+w.reduce((a,x)=>a+idf(x)*Math.log(((sum[l][x]||0)+ALPHA)/(tot[l]+ALPHA*V.length)),0));
  const mx=Math.max(...sc),ex=sc.map(v=>Math.exp(v-mx)),p=1/ex.reduce((a,b)=>a+b);
  return{l:p<0.3?"tidak_paham":L[sc.indexOf(mx)],p};
}
