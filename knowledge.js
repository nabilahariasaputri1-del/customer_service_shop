// ===== Knowledge base =====
const ORDERS={"ORD-101":{own:"Dina",st:"Dalam Pengiriman",k:"JNE - JN123456",eta:"16 Des 2026",jam:null},"ORD-102":{own:"Dina",st:"Diterima",k:"SiCepat - SC998877",eta:"Sudah tiba",jam:20},"ORD-103":{own:"Dina",st:"Diterima",k:"J&T - JT445566",eta:"Sudah tiba",jam:120},"ORD-104":{own:"Dina",st:"Sedang Dikemas",k:"Belum ada",eta:"18 Des 2026",jam:null}};
const PRODUK=[{n:"Kaos Basic",h:79000,s:{S:4,M:0,L:7}},{n:"Hoodie Kampus",h:189000,s:{M:3,L:0,XL:2}},{n:"Jaket Denim",h:249000,s:{M:2,L:5}},{n:"Tote Bag",h:49000,s:{All:12}}];
const rp=n=>"Rp"+n.toLocaleString("id-ID");
const info=p=>`• ${p.n}, ${rp(p.h)}\n  Ready: ${Object.entries(p.s).filter(e=>e[1]).map(e=>e[0]+" ("+e[1]+")").join(", ")}`;
