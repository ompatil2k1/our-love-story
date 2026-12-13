
window.LoveData = window.LoveData || {};

window.LoveData.gallery = [
  {
    id: 1,
    title: "My Favorite Person",
    image: "assets/images/gallery/memory-01.jpg.png",
    category: "portraits",
    caption: "Every picture of you becomes my favorite.",
    alt: "Romantic couple portrait"
  },
  {
    id: 2,
    title: "Our Beautiful Bond",
    image: "assets/images/gallery/memory-02.jpg.png",
    category: "love",
    caption: "Distance cannot change what my heart feels.",
    alt: "Romantic couple together"
  },
  {
    id: 3,
    title: "A Thousand Smiles",
    image: "assets/images/gallery/memory-03.jpg.png",
    category: "portraits",
    caption: "Your smile is my favorite notification.",
    alt: "Happy couple smiling"
  },
  {
    id: 4,
    title: "Under the Same Sky",
    image: "assets/images/gallery/memory-04.jpg.png",
    category: "dreams",
    caption: "Different places, one beautiful sky, one love.",
    alt: "Romantic couple beneath the night sky"
  },
  {
    id: 5,
    title: "Forever Starts Here",
    image: "assets/images/gallery/memory-05.jpg.png",
    category: "love",
    caption: "I want every tomorrow to have you in it.",
    alt: "Couple sharing a romantic moment"
  },
  {
    id: 6,
    title: "Our Little Universe",
    image: "assets/images/gallery/memory-06.jpg.png",
    category: "dreams",
    caption: "In this huge universe, my heart found you.",
    alt: "Dreamy romantic couple scene"
  },
  {
    id: 7,
    title: "A Love Beyond Distance",
    image: "assets/images/gallery/memory-07.jpg.png",
    category: "love",
    caption: "Miles apart, but never far from my heart.",
    alt: "Long-distance couple connection"
  },
  {
    id: 8,
    title: "My Forever Person",
    image: "assets/images/gallery/memory-08.jpg.png",
    category: "portraits",
    caption: "If I had to choose again, I would still choose you.",
    alt: "Romantic couple portrait"
  }
];

window.LoveData.getGalleryItem = function (id) {
  return this.gallery.find(item => item.id === Number(id)) || null;
};

window.LoveData.filterGallery = function (category = "all") {
  if (category === "all") {
    return this.gallery;
  }

  return this.gallery.filter(item => item.category === category);
};

window.LoveData.getGalleryCategories = function () {
  return [...new Set(this.gallery.map(item => item.category))];
};
