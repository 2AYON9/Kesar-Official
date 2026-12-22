const products = [

    // ==========================
    // KULFI
    // ==========================

    {
        id: 1,
        name: "Bombay Kulfi",
        category: "kulfi",
        quantity: "60 ml",
        price: 25,
        image: "assets/products/bombay-kulfi.png",
        color: "#FCE0EB"
    },
    {
        id: 2,
        name: "Hyderabadi Kulfi",
        category: "kulfi",
        quantity: "60 ml",
        price: 30,
        image: "assets/products/hyderabadi-kulfi.png",
        color: "#E8E1F8"
    },
    {
        id: 3,
        name: "Kaju Kulfi",
        category: "kulfi",
        quantity: "60 ml",
        price: 20,
        image: "assets/products/kaju-kulfi.png",
        color: "#DDF2E3"
    },
    {
        id: 4,
        name: "Pista Kulfi",
        category: "kulfi",
        quantity: "60 ml",
        price: 30,
        image: "assets/products/pista-kulfi.png",
        color: "#E2F2D5"
    },
    {
        id: 5,
        name: "Punjabi Kulfi",
        category: "kulfi",
        quantity: "60 ml",
        price: 25,
        image: "assets/products/punjabi-kulfi.png",
        color: "#FCE0DC"
    },
    {
        id: 6,
        name: "Rajasthani Kulfi",
        category: "kulfi",
        quantity: "60 ml",
        price: 20,
        image: "assets/products/rajasthani-kulfi.png",
        color: "#FFF0C2"
    },
    {
        id: 7,
        name: "Rajbhog Kulfi",
        category: "kulfi",
        quantity: "60 ml",
        price: 30,
        image: "assets/products/rajbhog-kulfi.png",
        color: "#F1DDF1"
    },
    {
        id: 8,
        name: "Rajwadi Kulfi",
        category: "kulfi",
        quantity: "45 ml",
        price: 10,
        image: "assets/products/rajwadi-kulfi.png",
        color: "#DDECFB"
    },
    {
        id: 9,
        name: "Rabri Kulfi",
        category: "kulfi",
        quantity: "45 ml",
        price: 10,
        image: "assets/products/rabri-kulfi.png",
        color: "#F5E5D3"
    },

    // ==========================
    // BARS
    // ==========================

    {
        id: 10,
        name: "Chocobar",
        category: "bars",
        quantity: "60 ml",
        price: 20,
        image: "assets/products/chocobar.png",
        color: "#EBD9CC"
    },
    {
        id: 11,
        name: "Mini Chocobar",
        category: "bars",
        quantity: "30 ml",
        price: 10,
        image: "assets/products/mini-chocobar.png",
        color: "#DDF1FA"
    },
    {
        id: 12,
        name: "Coffee Bar",
        category: "bars",
        quantity: "60 ml",
        price: 20,
        image: "assets/products/coffee-bar.png",
        color: "#EDE0D4"
    },
    {
        id: 13,
        name: "Hazelnut Chocobar",
        category: "bars",
        quantity: "70 ml",
        price: 80,
        image: "assets/products/hazelnut-chocobar.png",
        color: "#F1E0D3"
    },
    {
        id: 14,
        name: "Max Chocobar",
        category: "bars",
        quantity: "70 ml",
        price: 60,
        image: "assets/products/max-chocobar.png",
        color: "#F5DFCE"
    },
    {
        id: 15,
        name: "Mango Bar",
        category: "bars",
        quantity: "60 ml",
        price: 10,
        image: "assets/products/mango-bar.png",
        color: "#FFF0C2"
    },
    {
        id: 16,
        name: "Orange Bar",
        category: "bars",
        quantity: "60 ml",
        price: 10,
        image: "assets/products/orange-bar.png",
        color: "#FFE3C5"
    },
    {
        id: 17,
        name: "Jaljeera Bar",
        category: "bars",
        quantity: "60 ml",
        price: 10,
        image: "assets/products/jaljeera-bar.png",
        color: "#E8EFD2"
    },
    {
        id: 18,
        name: "Milk Bar",
        category: "bars",
        quantity: "60 ml",
        price: 20,
        image: "assets/products/milk-bar.png",
        color: "#DDF1FA"
    },

    // ==========================
    // CUPS
    // ==========================

    {
        id: 19,
        name: "Butter Scotch Cup",
        category: "cups",
        quantity: "80 ml",
        price: 20,
        image: "assets/products/butter-scotch-cup.png",
        color: "#FFF0C2"
    },
    {
        id: 20,
        name: "Two-in-One Cup",
        category: "cups",
        quantity: "80 ml",
        price: 20,
        image: "assets/products/two-in-one-cup.png",
        color: "#FCE1EC"
    },
    {
        id: 21,
        name: "Vanilla Cup",
        category: "cups",
        quantity: "80 ml",
        price: 15,
        image: "assets/products/vanilla-cup-80ml.png",
        color: "#DDF1FA"
    },
    {
        id: 22,
        name: "Vanilla Cup",
        category: "cups",
        quantity: "55 ml",
        price: 10,
        image: "assets/products/vanilla-cup-55ml.png",
        color: "#E1EDFA"
    },
    {
        id: 23,
        name: "Afgan Dry Fruits Cup",
        category: "cups",
        quantity: "80 ml",
        price: 30,
        image: "assets/products/afgan-dry-fruits-cup.png",
        color: "#F4E5D2"
    },
    {
        id: 24,
        name: "Mango Cup",
        category: "cups",
        quantity: "80 ml",
        price: 20,
        image: "assets/products/mango-cup.png",
        color: "#FFF0C2"
    },
    {
        id: 25,
        name: "Kesar Pista Cup",
        category: "cups",
        quantity: "80 ml",
        price: 25,
        image: "assets/products/kesar-pista-cup.png",
        color: "#E2F2D5"
    },
    {
        id: 26,
        name: "Choco Chips Cup",
        category: "cups",
        quantity: "80 ml",
        price: 25,
        image: "assets/products/choco-chips-cup.png",
        color: "#EBD9CC"
    },
    {
        id: 27,
        name: "Kaju Drakes Cup",
        category: "cups",
        quantity: "80 ml",
        price: 30,
        image: "assets/products/kaju-drakes-cup.png",
        color: "#F7E9D5"
    },
    {
        id: 28,
        name: "Rajbhog Cup",
        category: "cups",
        quantity: "80 ml",
        price: 30,
        image: "assets/products/rajbhog-cup.png",
        color: "#F1DDF1"
    },

    // ==========================
    // FAMILY PACKS
    // ==========================

    {
        id: 29,
        name: "Choco Chips",
        category: "family-packs",
        quantity: "750 ml",
        price: 130,
        image: "assets/products/choco-chips-family-pack.png",
        color: "#EBD9CC"
    },
    {
        id: 30,
        name: "Afgan Dry Fruits",
        category: "family-packs",
        quantity: "750 ml",
        price: 135,
        image: "assets/products/afgan-dry-fruits-family-pack.png",
        color: "#F5E7D3"
    },
    {
        id: 31,
        name: "Kaju Dry Fruits",
        category: "family-packs",
        quantity: "750 ml",
        price: 120,
        image: "assets/products/kaju-dry-fruits-family-pack.png",
        color: "#E5EFD9"
    },
    {
        id: 32,
        name: "Black Currant",
        category: "family-packs",
        quantity: "750 ml",
        price: 135,
        image: "assets/products/black-currant-family-pack.png",
        color: "#E8DDF5"
    }

];