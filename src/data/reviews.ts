export type Review = {
  id: string;
  author: string;
  email?: string;
  date: string;
  rating: number;
  comment: string;
};

export const initialReviewsBySlug: Record<string, Review[]> = {
  "ocean-rogue": [
    {
      id: "or-1",
      author: "Raka Pratama",
      date: "29/11/2026",
      rating: 5,
      comment:
        "Wanginya seger banget untuk dipakai siang hari atau habis olahraga. Sea salt sama bergamotnya berasa bersih dan ringan, tahan sekitar 5 jam di kulit.",
    },
    {
      id: "or-2",
      author: "Dimas Wijaya",
      date: "21/11/2026",
      rating: 5,
      comment:
        "Ukuran 30 ml pas banget masuk tas kerja atau pouch gym. Dry down amberwood-nya halus dan nggak menyengat.",
    },
    {
      id: "or-3",
      author: "Nadya Putri",
      date: "14/11/2026",
      rating: 5,
      comment:
        "Beli buat kado pasangan dan langsung suka. Wanginya fresh marine yang elegan, cocok dipakai harian.",
    },
    {
      id: "or-4",
      author: "Farhan Hakim",
      date: "07/11/2026",
      rating: 4,
      comment:
        "Seger banget pas disemprot pertama kali. Untuk outdoor panas aman, sekitar 4-5 jam masih kecium halus di baju.",
    },
    {
      id: "or-5",
      author: "Gilang Ramadhan",
      date: "28/10/2026",
      rating: 5,
      comment:
        "Harganya lagi promo jadi worth it banget! Aroma citrus marine-nya nggak pasaran dan nggak bikin pusing.",
    },
    {
      id: "or-6",
      author: "Bagas Aditya",
      date: "19/10/2026",
      rating: 5,
      comment:
        "Botol biru gelapnya cakep, semprotannya halus menyebar. Fix bakal repurchase kalau sudah habis.",
    },
  ],
  "ethereal-kiss": [
    {
      id: "ek-1",
      author: "Clarissa Tan",
      date: "27/11/2026",
      rating: 5,
      comment:
        "Manis buah pir dan peach-nya lembut banget, lama-lama keluar sandalwood yang creamy. Cocok banget buat date night!",
    },
    {
      id: "ek-2",
      author: "Aulia Rahma",
      date: "19/11/2026",
      rating: 5,
      comment:
        "First spray langsung bikin mood naik, manis tapi tetap berkelas. Dipakai di ruangan AC tahan sekitar 5–6 jam.",
    },
    {
      id: "ek-3",
      author: "Kezia Putri",
      date: "11/11/2026",
      rating: 5,
      comment:
        "Botolnya cantik, wanginya romantic banget. Beneran bikin orang nanya pakai parfum apa.",
    },
    {
      id: "ek-4",
      author: "Nadia Permata",
      date: "03/11/2026",
      rating: 4,
      comment:
        "Fruity citrus-nya seger di awal, lalu jadi kalem hangat pas masuk base note vanilla dan musk.",
    },
    {
      id: "ek-5",
      author: "Shinta Dewi",
      date: "24/10/2026",
      rating: 5,
      comment:
        "Dipakai buat hangout sore atau ke kampus enak banget. Manisnya nggak bikin eneg sama sekali.",
    },
  ],
  "luminous-dew": [
    {
      id: "ld-1",
      author: "Made Nurhayanti",
      date: "30/11/2026",
      rating: 5,
      comment:
        "Wanginya hangat dan mewah, cocok untuk acara formal maupun ke kantor. Perpaduan patchouli sama vanilla-nya halus dan tahan sekitar 5 jam.",
    },
    {
      id: "ld-2",
      author: "Fajar Nugroho",
      date: "22/11/2026",
      rating: 5,
      comment:
        "Awalnya terasa sedikit spicy dari cardamom dan pink pepper, lalu berubah jadi woody yang tenang dan classy.",
    },
    {
      id: "ld-3",
      author: "Salsa Amanda",
      date: "15/11/2026",
      rating: 5,
      comment:
        "Unisex yang sangat aman tapi tetap standout. Tidak bikin pusing sama sekali.",
    },
    {
      id: "ld-4",
      author: "Hendra Kusuma",
      date: "08/11/2026",
      rating: 5,
      comment:
        "Buat meeting atau dinner malam pas banget. Kesan dewasa dan rapi langsung dapet.",
    },
    {
      id: "ld-5",
      author: "Putri Maharani",
      date: "31/10/2026",
      rating: 4,
      comment:
        "Aroma cedarwood dan tonka bean-nya bikin nyaman. Packaging aman dan pengiriman cepat.",
    },
    {
      id: "ld-6",
      author: "Yoga Pratama",
      date: "20/10/2026",
      rating: 5,
      comment:
        "Salah satu varian woody paling halus yang pernah aku coba di harga segini.",
    },
    {
      id: "ld-7",
      author: "Rina Oktaviani",
      date: "10/10/2026",
      rating: 5,
      comment:
        "Dikasih sampel sama teman dan langsung checkout botol 50 ml-nya. Wanginya bikin nagih!",
    },
  ],
  noxelle: [
    {
      id: "nx-1",
      author: "Reza Mahendra",
      date: "01/12/2026",
      rating: 5,
      comment:
        "Varian paling bold dan karismatik di Renoux! Black pepper dan Tuscan leather-nya berasa mahal banget, cocok untuk acara malam.",
    },
    {
      id: "nx-2",
      author: "Kevin Santoso",
      date: "25/11/2026",
      rating: 5,
      comment:
        "Sentuhan lavender bikin aroma leather-nya tetap rapi dan modern. Projection-nya mantap dan tahan 5–6 jam.",
    },
    {
      id: "nx-3",
      author: "Anonymous",
      date: "18/11/2026",
      rating: 5,
      comment:
        "Kesannya misterius dan langsung ninggalin jejak wangi yang elegan tiap lewat. Worth it banget mumpung lagi on sale.",
    },
    {
      id: "nx-4",
      author: "Daniel Setiawan",
      date: "12/11/2026",
      rating: 5,
      comment:
        "Awalnya pedas black pepper tegas, tapi setelah 15 menit jadi smooth leather + amber yang classy.",
    },
    {
      id: "nx-5",
      author: "Arif Budiman",
      date: "06/11/2026",
      rating: 4,
      comment:
        "Untuk acara malam atau ruangan ber-AC juara banget. Di baju masih kecium sampai besok paginya.",
    },
    {
      id: "nx-6",
      author: "Jessica Lim",
      date: "29/10/2026",
      rating: 5,
      comment:
        "Beli buat kado ulang tahun cowokku, dia langsung suka banget sama aroma dark leather-nya.",
    },
    {
      id: "nx-7",
      author: "Taufik Hidayat",
      date: "21/10/2026",
      rating: 5,
      comment:
        "Botol kaca kotak-nya kelihatan mewah banget dipajang di meja. Wanginya berkarakter kuat.",
    },
    {
      id: "nx-8",
      author: "Rayhan Putra",
      date: "11/10/2026",
      rating: 5,
      comment:
        "Sudah botol kedua untuk Noxelle. Selalu jadi andalan tiap mau datang ke acara formal.",
    },
  ],
  roughe: [
    {
      id: "rg-1",
      author: "Amelinda",
      date: "28/11/2026",
      rating: 5,
      comment:
        "Wangi bersih seperti baru mandi dan pakai kemeja rapi. White musk sama soft amber-nya nyaman banget buat dipakai ngampus atau kerja.",
    },
    {
      id: "rg-2",
      author: "Bima Sakti",
      date: "20/11/2026",
      rating: 5,
      comment:
        "Aroma clean yang nggak ngebosenin. Dipakai indoor bisa bertahan 5–6 jam dengan jejak aroma yang lembut.",
    },
    {
      id: "rg-3",
      author: "Tania Kusuma",
      date: "13/11/2026",
      rating: 5,
      comment:
        "Botolnya estetik banget dan wanginya super comforting, aman dipakai di cuaca panas sekalipun.",
    },
    {
      id: "rg-4",
      author: "Dina Kartika",
      date: "05/11/2026",
      rating: 4,
      comment:
        "Buat yang nggak suka parfum terlalu manis atau menyengat, Roughe ini paling pas. Soft dan bikin rileks.",
    },
    {
      id: "rg-5",
      author: "Naufal Rizky",
      date: "26/10/2026",
      rating: 5,
      comment:
        "Cotton flower sama cashmere wood-nya bikin kesan effortless clean. Favorit baru buat daily.",
    },
    {
      id: "rg-6",
      author: "Celine Wijaya",
      date: "15/10/2026",
      rating: 5,
      comment:
        "Sering dipuji rekan kantor katanya wanginya nenangin dan rapi banget.",
    },
  ],
  "velvet-noire": [
    {
      id: "vn-1",
      author: "Nadia Larasati",
      date: "29/11/2026",
      rating: 5,
      comment:
        "Dark vanilla dan floral putihnya terasa sensual dan mewah banget. Cocok buat dinner malam atau acara spesial!",
    },
    {
      id: "vn-2",
      author: "Michelle Gunawan",
      date: "21/11/2026",
      rating: 5,
      comment:
        "Sekelas parfum mahal! Manis vanilla-nya pekat tapi seimbang dengan amber dan saffron. Tahan 5–6 jam.",
    },
    {
      id: "vn-3",
      author: "Vina Kartika",
      date: "14/11/2026",
      rating: 5,
      comment:
        "Sudah repeat order botol kedua. Wanginya anggun dan selalu dapet pujian tiap dipakai malam hari.",
    },
    {
      id: "vn-4",
      author: "Cindy Aurelia",
      date: "07/11/2026",
      rating: 5,
      comment:
        "Vibes-nya luxury banget! Tuberose sama jasmine-nya muncul elegan sebelum ditutup vanilla amber.",
    },
    {
      id: "vn-5",
      author: "Erika Susanti",
      date: "29/10/2026",
      rating: 4,
      comment:
        "Wanginya cukup rich jadi 2–3 semprot saja sudah semerbak. Cocok banget buat evening event.",
    },
    {
      id: "vn-6",
      author: "Larasati Putri",
      date: "18/10/2026",
      rating: 5,
      comment:
        "Label hitam teksturnya elegan banget, isinya juga beneran mewah.",
    },
    {
      id: "vn-7",
      author: "Grace Natalia",
      date: "08/10/2026",
      rating: 5,
      comment:
        "Beneran bikin percaya diri seharian. Packing aman banget sampai tujuan.",
    },
  ],
};
