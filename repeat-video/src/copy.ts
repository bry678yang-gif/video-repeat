// Change this to 'id' to render the whole video in Bahasa Indonesia.
export const LANG: 'en' | 'id' = 'en';

const D = {
  // intro
  tagline: {en: "Rescue today's bread. Save tomorrow.", id: 'Selamatkan roti hari ini. Hemat untuk esok.'},
  tagsub: {en: 'Surplus bakery food, picked up near you', id: 'Sisa roti & donat layak makan, ambil di dekatmu'},

  // problem
  p1: {en: 'Every evening, good bread and donuts get thrown away.', id: 'Setiap malam, roti dan donat layak jual berakhir di tempat sampah.'},
  p2: {en: 'Meanwhile, neighbours want tasty food at a fair price.', id: 'Padahal tetangga sekitar ingin makanan enak dengan harga miring.'},
  p3: {en: 'RepEAT connects them, before closing time.', id: 'RepEAT menghubungkan keduanya, sebelum toko tutup.'},
  sdg: {en: 'SDG 12 · Responsible consumption & production', id: 'SDG 12 · Konsumsi & Produksi Bertanggung Jawab'},
  closing: {en: 'CLOSING', id: 'TUTUP'},
  neighbour: {en: 'Neighbour', id: 'Tetangga'},

  // overview
  ovTitle: {en: 'How RepEAT works', id: 'Cara kerja RepEAT'},
  ov1: {en: 'Store lists leftovers', id: 'Toko unggah sisa'},
  ov1s: {en: 'Just before closing', id: 'Menjelang tutup'},
  ov2: {en: 'Buyer orders & pays', id: 'Pembeli pesan & bayar'},
  ov2s: {en: 'Simulated payment', id: 'Pembayaran simulasi'},
  ov3: {en: 'Pick up with a code', id: 'Ambil dengan kode'},
  ov3s: {en: 'QR or 6-character code', id: 'QR atau kode 6 karakter'},
  roles: {en: 'Three roles, one app', id: 'Tiga peran, satu aplikasi'},
  buyer: {en: 'Buyer', id: 'Pembeli'},
  store: {en: 'Store', id: 'Toko'},
  driver: {en: 'Driver', id: 'Driver'},

  // buyer
  bStep: {en: 'BUYER', id: 'PEMBELI'},
  b1t: {en: 'Choose your role', id: 'Pilih peran'},
  b1b: {en: 'Open RepEAT and tap Buyer. No sign-up needed. A DEMO banner reminds everyone that data and payments are simulated.', id: 'Buka RepEAT dan pilih Pembeli. Tanpa daftar. Banner MODE DEMO mengingatkan bahwa data dan pembayaran adalah simulasi.'},
  b2t: {en: 'Find deals nearby', id: 'Temukan promo terdekat'},
  b2b: {en: 'Listings are sorted by distance, with price, stock left and the pickup window.', id: 'Daftar diurutkan dari yang terdekat, lengkap dengan harga, sisa stok, dan jam ambil.'},
  b3t: {en: 'Surprise Pack', id: 'Paket Kejutan'},
  b3b: {en: "A bag of today's leftovers at one clear price. No crossed-out price, and the contents stay a surprise.", id: 'Satu kantong sisa hari ini dengan satu harga jelas. Tanpa harga coret, isi tetap kejutan.'},
  b4t: {en: 'Pay your way', id: 'Bayar sesukamu'},
  b4b: {en: 'Pickup or delivery, add a voucher (try SDG12), and pay by card, QRIS or cash. All payments are simulated.', id: 'Ambil atau antar, tambah voucher (coba SDG12), bayar dengan kartu, QRIS, atau tunai. Semua pembayaran simulasi.'},
  b5t: {en: 'Get your pickup code', id: 'Dapatkan Kode Ambil'},
  b5b: {en: 'You receive a QR and a 6-character code. Show it at the store before the pickup window ends.', id: 'Kamu dapat QR dan kode 6 karakter. Tunjukkan di toko sebelum jam ambil berakhir.'},

  // store
  sStep: {en: 'STORE', id: 'TOKO'},
  s1t: {en: 'Create a listing', id: 'Buat listing'},
  s1b: {en: 'Pick Surprise Pack or Chosen Item, then set quantity, price, pickup window and a photo.', id: 'Pilih Paket Kejutan atau Item Pilihan, lalu atur jumlah, harga, jam ambil, dan foto.'},
  s2t: {en: 'Checked for you', id: 'Divalidasi otomatis'},
  s2b: {en: 'Quantity and price must be above zero, and the pickup window must make sense. Buyers see it instantly.', id: 'Jumlah dan harga harus di atas nol, dan jam ambil harus masuk akal. Pembeli langsung melihatnya.'},
  s3t: {en: "Scan the buyer's QR", id: 'Scan QR pembeli'},
  s3b: {en: 'Use the camera, pick a QR photo, or just type the code.', id: 'Pakai kamera, pilih foto QR, atau ketik kodenya.'},
  s4t: {en: 'Verified, once', id: 'Terverifikasi, sekali'},
  s4b: {en: 'A valid code marks the order as Picked up. A used or unknown code is rejected, with a reason.', id: 'Kode valid menandai pesanan Diambil. Kode yang sudah dipakai atau tidak dikenal ditolak beserta alasannya.'},

  // driver
  dStep: {en: 'DRIVER', id: 'DRIVER'},
  d1t: {en: 'Go online, accept orders', id: 'Online, terima order'},
  d1b: {en: 'See store, address, note, payment and fee (Rp4.000 + Rp2.000 per km) before you accept.', id: 'Lihat toko, alamat, catatan, pembayaran, dan ongkir (Rp4.000 + Rp2.000 per km) sebelum menerima.'},
  d2t: {en: 'Pick up and hand off', id: 'Ambil dan serahkan'},
  d2b: {en: "Route to the store, collect the order when it's ready, then scan the buyer's QR to finish.", id: 'Menuju toko, ambil pesanan saat siap, lalu scan QR pembeli untuk menyelesaikan.'},

  // impact
  imTitle: {en: 'Impact you can see', id: 'Dampak yang terlihat'},
  im1: {en: 'Portions rescued', id: 'Porsi terselamatkan'},
  im2: {en: 'Value of food saved', id: 'Nilai makanan terselamatkan'},
  im3: {en: 'CO₂e avoided (estimate)', id: 'CO₂e dihindari (estimasi)'},
  imNote: {en: 'Counted only from orders that were picked up. Parameters are demo values.', id: 'Dihitung hanya dari pesanan yang diambil. Parameter berupa nilai demo.'},
  sf1: {en: 'Not picked up in time? The order expires (Hangus).', id: 'Tidak diambil tepat waktu? Pesanan hangus.'},
  sf2: {en: 'Works fully offline', id: 'Berjalan penuh tanpa internet'},
  sf3: {en: 'Reset demo anytime', id: 'Reset demo kapan saja'},

  // outro
  oTitle: {en: 'Try it in three taps', id: 'Coba dalam tiga ketukan'},
  o1: {en: 'Choose a role', id: 'Pilih peran'},
  o2: {en: 'Order a pack', id: 'Pesan paket'},
  o3: {en: 'Pick up with code', id: 'Ambil dengan kode'},
  oFoot: {en: 'Competition prototype · Surabaya · demo data · works offline', id: 'Prototipe lomba · Surabaya · data demo · berjalan offline'},
};

export const t = (k: keyof typeof D): string => D[k][LANG];

// Inline helper for strings inside the phone screens.
export const u = (en: string, id: string): string => (LANG === 'en' ? en : id);
