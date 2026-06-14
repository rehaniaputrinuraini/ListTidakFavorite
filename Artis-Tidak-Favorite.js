const artisTidakFavorite = [
    {
        nama: "Nissa Sabyan",
        umur: 26,
        favorit: false,
        karya: ["Penyanyi", "Grup Musik"],
        sosialMedia: {
            instagram: "@nissa_sabyan",
            followers: 12000000
        }
    },
    {
        nama: "Azizah Salsha",
        umur: 22,
        favorit: false,
        karya: ["Influencer", "Selebgram"],
        sosialMedia: {
            instagram: "@azizahsalsha_",
            followers: 4000000
        }
    },
    {
        nama: "Jule",
        umur: 25,
        favorit: false,
        karya: ["Konten Kreator", "Influencer"],
        sosialMedia: {
            instagram: "@jule",
            followers: 1000000
        }
    },
    {
        nama: "Inara Rusli",
        umur: 32,
        favorit: false,
        karya: ["Model", "Influencer"],
        sosialMedia: {
            instagram: "@mommy_starla",
            followers: 3000000
        }
    },
    {
        nama: "Sarwendah",
        umur: 35,
        favorit: false,
        karya: ["Penyanyi", "Presenter"],
        sosialMedia: {
            instagram: "@sarwendah29",
            followers: 10000000
        }
    }
];

for (let i = 0; i < artisTidakFavorite.length; i++) {
    console.log(`\nData Artis Tidak Favorite ke-${i + 1}`);

    for (let key in artisTidakFavorite[i]) {
        console.log(`${key}:`, artisTidakFavorite[i][key]);
    }
}