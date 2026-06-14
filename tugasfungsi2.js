const daftarJajananTidakFavorit = [
    {
        nama: "Tiwul",
        harga: 8000,
        favorit: false,
        bahan: ["singkong", "gula merah"],
        asal: {
            daerah: "Gunungkidul",
            provinsi: "Yogyakarta"
        }
    },
    {
        nama: "Cenil",
        harga: 5000,
        favorit: false,
        bahan: ["tepung tapioka", "kelapa parut"],
        asal: {
            daerah: "Magelang",
            provinsi: "Jawa Tengah"
        }
    },
    {
        nama: "Apem",
        harga: 4000,
        favorit: false,
        bahan: ["tepung beras", "gula"],
        asal: {
            daerah: "Solo",
            provinsi: "Jawa Tengah"
        }
    },
    {
        nama: "Tape",
        harga: 7000,
        favorit: false,
        bahan: ["singkong", "ragi"],
        asal: {
            daerah: "Bondowoso",
            provinsi: "Jawa Timur"
        }
    },
    {
        nama: "Kerupuk Pedas",
        harga: 10000,
        favorit: false,
        bahan: ["kerupuk", "bumbu pedas"],
        asal: {
            daerah: "Bandung",
            provinsi: "Jawa Barat"
        }
    }
];

for (let i = 0; i < daftarJajananTidakFavorit.length; i++) {
    console.log("Jajanan ke-" + (i + 1));

    for (let key in daftarJajananTidakFavorit[i]) {
        console.log(key + ":", daftarJajananTidakFavorit[i][key]);
    }
}