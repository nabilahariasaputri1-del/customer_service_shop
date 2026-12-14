// ===== Dataset intent (sintetis). Data latih dan data uji dipisah =====
const TRAIN={
lacak:"paket saya di mana|lacak pesanan|cek status order|resi pengiriman saya|kapan barang sampai|pesananku belum datang|posisi kurir sekarang|sudah dikirim belum orderan",
produk:"stok kaos masih ada|ukuran L tersedia|harga hoodie berapa|warna hitam ready|bahannya apa|ada jaket ukuran M|celana masih ready kak|size XL kosong ya",
retur:"barang rusak mau retur|salah kirim warna|jahitan sobek|barang kurang satu|mau komplain pesanan cacat|tukar barang karena salah ukuran|pengembalian dana barang pecah|yang datang tidak sesuai",
bayar:"bisa bayar cod|metode pembayaran apa saja|transfer bank virtual account|bisa pakai qris|bayar lewat ewallet|cara bayarnya gimana|ongkir dan lama pengiriman|kirim instan bisa",
voucher:"ada promo hari ini|kode voucher dong|diskon berapa persen|gratis ongkir ada|minta kupon belanja|lagi ada potongan harga",
rekomendasi:"rekomendasi outfit dong|saranin baju buat kuliah|bingung mau beli apa|cariin hadiah budget 100 ribu|produk apa yang bagus|pilihkan yang cocok untukku",
batal:"mau batalkan pesanan|ubah alamat pengiriman|cancel order|salah alamat bisa diganti|batalin belanjaan|ganti alamat penerima",
cs:"mau bicara dengan admin|hubungkan ke cs manusia|panggil operator|bot tidak membantu|saya mau orang asli|sambungkan ke petugas",
sapa:"halo|hai kak|selamat pagi|permisi|assalamualaikum|hi tayo"};
const TEST={
lacak:"orderanku nyampe mana ya|pngn tau resi dong|paketnya kok blm dtg",
produk:"hoodie nya msh ready ga|brp harga kaosnya|ada ukuran s gak",
retur:"bajunya bolong kak|yg dikirim beda sama pesanan|mau balikin barang rusak",
bayar:"byr di tempat bisa ga|terima gopay gak|berapa hari nyampenya kalau reguler",
voucher:"ada diskon ga kak|bagi kode promo|voucher gratis ongkirnya mana",
rekomendasi:"saranin kado dong|bagusnya beli yg mana|cariin jaket yg cocok buat aku",
batal:"gajadi beli mau cancel|alamatku salah nih|bisa batalin ga",
cs:"admin nya mana|aku mau ngomong sama manusia|tolong sambungin cs",
sapa:"haloo|pagi kak|permisi mau tanya"};
const L=Object.keys(TRAIN);
