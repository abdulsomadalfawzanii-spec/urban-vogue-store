const clothBrands = [
  {
    id: "CLT-001",
    brand: "Nike",
    designer: "Tinker Hatfield",
    texture: "Cotton Blend",
    size: ["S", "M", "L", "XL"],
    price: "$85",
    color: "Black",
    category: "Sportswear",
    image:
      "https://i.sportisimo.com/products/images/2534/2534773/700x700/nike-sportswear-club-fleece_2.jpg",
  },
  {
    id: "CLT-002",
    brand: "Adidas",
    designer: "Stella McCartney",
    texture: "Polyester",
    size: ["M", "L", "XL"],
    price: "$95",
    color: "Black",
    category: "Activewear",
    image: "https://images.unsplash.com/photo-1503341504253-dff4815485f1",
  },
  {
    id: "CLT-003",
    brand: "Gucci",
    designer: "Sabato De Sarno",
    texture: "Silk",
    size: ["S", "M"],
    price: "$450",
    color: "Milky",
    category: "Luxury",
    image: "https://images.unsplash.com/photo-1496747611176-843222e1e57c",
  },
  {
    id: "CLT-004",
    brand: "Zara",
    designer: "Marta Ortega",
    texture: "Linen",
    size: ["S", "M", "L"],
    price: "$60",
    color: "wine",
    category: "Casual",
    image: "https://images.unsplash.com/photo-1483985988355-763728e1935b",
  },
  {
    id: "CLT-005",
    brand: "Puma",
    designer: "Rihanna",
    texture: "Fleece",
    size: ["M", "L"],
    price: "$110",
    color: "Blue",
    category: "Streetwear",
    image:
      "https://ng.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/12/9162914/1.jpg?1354",
  },
  {
    id: "CLT-006",
    brand: "Louis Vuitton",
    designer: "Pharrell Williams",
    texture: "Leather",
    size: ["M", "L", "XL"],
    price: "$1200",
    color: "Dark Brown",
    category: "Luxury",
    image: "https://images.unsplash.com/photo-1529139574466-a303027c1d8b",
  },
  {
    id: "CLT-007",
    brand: "H&M",
    designer: "Ann-Sofie Johansson",
    texture: "Denim",
    size: ["S", "M", "L", "XL"],
    price: "$40",
    color: "Red",
    category: "Casual",
    image:
      "https://image.hm.com/assets/hm/d4/5b/d45bf196a8c578b7abf4c72c6bf3f88eb3b0c2ed.jpg",
  },
  {
    id: "CLT-008",
    brand: "Balenciaga",
    designer: "Demna",
    texture: "Wool",
    size: ["M", "L"],
    price: "$980",
    color: "Brown",
    category: "Fashion",
    image:
      "https://cdn-images.farfetch-contents.com/30/97/18/28/30971828_59957690_300.jpg",
  },
  {
    id: "CLT-009",
    brand: "Prada",
    designer: "Miuccia Prada",
    texture: "Velvet",
    size: ["S", "M", "L"],
    price: "$870",
    color: "Blue",
    category: "Luxury",
    image: "https://images.unsplash.com/photo-1507679799987-c73779587ccf",
  },
  {
    id: "CLT-010",
    brand: "Versace",
    designer: "Donatella Versace",
    texture: "Silk",
    size: ["M", "L"],
    price: "$990",
    color: "Black",
    category: "Designer",
    image:
      "https://images-na.ssl-images-amazon.com/images/I/61IYcXJ1qCL._SS400_.jpg",
  },
  {
    id: "CLT-011",
    brand: "Off-White",
    designer: "Virgil Abloh",
    texture: "Cotton",
    size: ["S", "M", "L"],
    price: "$320",
    color: "White",
    category: "Streetwear",
    image:
      "https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcRPrjDmm7eEXseAJ2ri8EjClkvMWLYiaWtOngIGsMNJbr7JmmB75b_hKAjum4hoqWXpmQ598fS5dvaCnjcBgsCAvSAkWoSpqhxZOAMYDXIQJyVlFTPVnwJYc0i3Ms2YKbB9UevISg&usqp=CAc",
  },
  {
    id: "CLT-012",
    brand: "Levi's",
    designer: "Paul O'Neill",
    texture: "Denim",
    size: ["M", "L", "XL"],
    price: "$70",
    color: "Blue",
    category: "Jeanswear",
    image: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246",
  },
  {
    id: "CLT-013",
    brand: "Burberry",
    designer: "Daniel Lee",
    texture: "Cashmere",
    size: ["S", "M"],
    price: "$760",
    color: "Red",
    category: "Luxury",
    image: "https://images.unsplash.com/photo-1529139574466-a303027c1d8b",
  },
  {
    id: "CLT-014",
    brand: "Uniqlo",
    designer: "John C Jay",
    texture: "Cotton",
    size: ["S", "M", "L", "XL"],
    price: "$35",
    color: "Navy Blue",
    category: "Minimal",
    image: "https://images.unsplash.com/photo-1514996937319-344454492b37",
  },
  {
    id: "CLT-015",
    brand: "Fendi",
    designer: "Kim Jones",
    texture: "Leather",
    size: ["M", "L"],
    price: "$880",
    color: "Brown",
    category: "Designer",
    image:
      "https://thumbs.dreamstime.com/b/milan-italy-february-man-fendi-brown-pattern-sweater-cap-trousers-balaclava-fashion-show-week-street-style-243079195.jpg",
  },
  {
    id: "CLT-016",
    brand: "Champion",
    designer: "Todd Snyder",
    texture: "Fleece",
    size: ["S", "M", "L"],
    price: "$65",
    color: "Gray",
    category: "Sportswear",
    image:
      "https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcTgk1C_HHndTlkwGqo893UuC2ty3MKUKQj7Om5KxyRTjZaJnruVj5Edb0A2z4tRe6nVlUo3sAtHOv22grHexJXf5TxdHRo7CGUW3QrUww5yRb-EXvOex-k_S1ILospdsCz9q2zlzbZFft8&usqp=CAc",
  },
  {
    id: "CLT-017",
    brand: "The North Face",
    designer: "David Whetstone",
    texture: "Nylon",
    size: ["M", "L", "XL"],
    price: "$190",
    color: "Orange",
    category: "Outdoor",
    image:
      "https://www.tauntonleisure.com/images/4TJF_A6M_HERO.jpg?width=1998&height=1998&quality=85&mode=pad&format=webp&bgcolor=ffffff",
  },
  {
    id: "CLT-018",
    brand: "Reebok",
    designer: "Kerby Jean-Raymond",
    texture: "Polyester",
    size: ["S", "M", "L"],
    price: "$75",
    color: "Black",
    category: "Fitness",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT79jcLmcnQIL-rfN_sRZmPkmHxpr0eIchdag&s",
  },
  {
    id: "CLT-019",
    brand: "Converse",
    designer: "Miley Cyrus",
    texture: "Canvas",
    size: ["S", "M", "L"],
    price: "$55",
    color: "Black",
    category: "Casual",
    image:
      "https://productimages.footy.com/68d6f22a6b2704e7da58089b/0/3840.webp?q=75",
  },
  {
    id: "CLT-020",
    brand: "Guess",
    designer: "Paul Marciano",
    texture: "Denim",
    size: ["M", "L"],
    price: "$90",
    color: "Blue",
    category: "Fashion",
    image:
      "https://lookbook.otrium.com/wp-content/uploads/2025/10/7625408308294_01K7958BY2NJKSTPF0QT1ZWD35.jpg",
  },
  {
    id: "CLT-021",
    brand: "Ralph Lauren",
    designer: "Ralph Lauren",
    texture: "Cotton",
    size: ["S", "M", "L", "XL"],
    price: "$150",
    color: "Green",
    category: "Classic",
    image:
      "https://www.central.co.th/_next/image?url=https%3A%2F%2Fassets.central.co.th%2Ffile-assets%2FCDSPIM%2Fweb%2FImage%2FMKP1093%2FPOLORALPHLAUREN-PULLOVERMENMNPOKNI16825064GREEN-MKP1093213520-1.webp&w=1080&q=75",
  },
  {
    id: "CLT-022",
    brand: "Stone Island",
    designer: "Carlo Rivetti",
    texture: "Nylon",
    size: ["M", "L"],
    price: "$420",
    color: "White",
    category: "Streetwear",
    image: "https://www.sevenstore.com/images/products/medium/4129849.jpg",
  },
  {
    id: "CLT-023",
    brand: "Dior",
    designer: "Maria Grazia Chiuri",
    texture: "Silk",
    size: ["S", "M"],
    price: "$950",
    color: "White and Orange.",
    category: "Luxury",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTT4Z5YyWmnZhNZZNIejRJiyCyFkfKr7EIQ-w&s",
  },
  {
    id: "CLT-024",
    brand: "Lacoste",
    designer: "Louise Trotter",
    texture: "Cotton Pique",
    size: ["S", "M", "L"],
    price: "$120",
    color: "Yellow",
    category: "Casual",
    image:
      "https://source.boomplaymusic.com/buzzgroup2/M00/24/34/rBEe_GE8eEuAanhkAAHsJFPY8_8951.jpg",
  },
  {
    id: "CLT-025",
    brand: "Tommy Hilfiger",
    designer: "Tommy Hilfiger",
    texture: "Cotton",
    size: ["M", "L", "XL"],
    price: "$130",
    color: "Blue",
    category: "Classic",
    image: "https://images.unsplash.com/photo-1514996937319-344454492b37",
  },
  {
    id: "CLT-026",
    brand: "Calvin Klein",
    designer: "Calvin Klein",
    texture: "Stretch Cotton",
    size: ["S", "M", "L"],
    price: "$95",
    color: "Blue",
    category: "Minimal",
    image: "https://images.unsplash.com/photo-1495385794356-15371f348c31",
  },
  {
    id: "CLT-027",
    brand: "Givenchy",
    designer: "Matthew Williams",
    texture: "Leather",
    size: ["M", "L"],
    price: "$890",
    color: "White",
    category: "Designer",
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab",
  },
  {
    id: "CLT-028",
    brand: "New Balance",
    designer: "Teddy Santis",
    texture: "Mesh Fabric",
    size: ["S", "M", "L", "XL"],
    price: "$140",
    color: "Silver",
    category: "Sportswear",
    image:
      "data:image/jpeg;base64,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",
  },
  {
    id: "CLT-029",
    brand: "Under Armour",
    designer: "Kevin Plank",
    texture: "Dry-Fit",
    size: ["M", "L", "XL"],
    price: "$100",
    color: "Blue",
    category: "Fitness",
    image:
      "https://encrypted-tbn1.gstatic.com/shopping?q=tbn:ANd9GcRAsMN54h2X-Snr0wPFLx5oyRCUcoijjRHhkHnTDFzmszGm0ToJ0rbVKBJDdh3F0FpJsx_kc7oeqVSAQE63SU5rBGw_gl1fnSqymg4k3ZN0P8fXHFiY116_ZgDa9L_fczsBiNV4iMES&usqp=CAc",
  },
  {
    id: "CLT-030",
    brand: "Supreme",
    designer: "James Jebbia",
    texture: "Heavy Cotton",
    size: ["S", "M", "L"],
    price: "$250",
    color: "Red",
    category: "Streetwear",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQZw-kDF2WZcqHbgO9Wu8Lik0JNI-bQjaw8rvWD90SJog&s",
  },
  {
    id: "CLT-033",
    brand: "Palm Angels",
    designer: "Francesco Ragazzi",
    texture: "French Terry",
    size: ["S", "M", "L", "XL"],
    price: "$340",
    color: "Yellow",
    category: "Luxury Streetwear",
    image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f",
  },
  {
    id: "CLT-034",
    brand: "Moncler",
    designer: "Remo Ruffini",
    texture: "Down Fabric",
    size: ["M", "L", "XL"],
    price: "$1150",
    color: "Brown",
    category: "Winter Fashion",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ228BZ0whR-ozTQ_9lOZ0hAKPrfe9axPLlsw&s",
  },
];

function displayCloth(clothes) {
  let clothMap = clothes.map(function (value) {
    return `
            <div class="card">
                <img src="${value.image}" alt="${value.brand}">
                
                <h2>${value.brand}</h2>

                <p><b>Designer:</b> ${value.designer}</p>

                <p><b>Texture:</b> ${value.texture}</p>

                <p><b>Sizes:</b> ${value.size.join(", ")}</p>

                <p><b>Price:</b> ${value.price}</p>

                <p><b>Color:</b> ${value.color}</p>

                <p><b>Category:</b> ${value.category}</p>
            </div>
        `;
  });

  document.getElementById("clothContainer").innerHTML = clothMap.join("");
}

displayCloth(clothBrands);

function filterCloth() {
  let search = document.querySelector("#search").value;

  let clothFilter = clothBrands.filter(function (value) {
    return (
      value.brand.toLowerCase().includes(search.toLowerCase()) ||
      value.designer.toLowerCase().includes(search.toLowerCase()) ||
      value.category.toLowerCase().includes(search.toLowerCase())
    );
  });

  if (clothFilter.length === 0) {
    document.getElementById("clothContainer").innerHTML = "";

    document.querySelector("#notFound").classList.remove("hidden");
  } else {
    document.querySelector("#notFound").classList.add("hidden");

    displayCloth(clothFilter);
  }
}
