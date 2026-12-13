
window.LoveData = window.LoveData || {};

window.LoveData.dreams = [
  {
    id: 1,
    title: "Our First Meeting",
    image: "assets/images/dreams/first-meeting.jpg.png",
    category: "firsts",
    description: "The day when all these miles finally disappear.",
    message: "I imagine seeing you in front of me and smiling without needing to say a word.",
    icon: "train-front"
  },
  {
    id: 2,
    title: "Our First Hug",
    image: "assets/images/dreams/first-hug.jpg.png",
    category: "firsts",
    description: "A hug that makes every waiting moment worth it.",
    message: "One day, I will finally get to hold you close.",
    icon: "heart"
  },
  {
    id: 3,
    title: "Our First Date",
    image: "assets/images/dreams/first-date.jpg.png",
    category: "adventures",
    description: "A simple date that becomes an unforgettable memory.",
    message: "Just you, me, endless conversations and a beautiful day.",
    icon: "coffee"
  },
  {
    id: 4,
    title: "A Rainy Walk",
    image: "assets/images/dreams/rain-walk.jpg.png",
    category: "adventures",
    description: "Walking together while the rain gently falls.",
    message: "I want to share even the simplest moments with you.",
    icon: "cloud-rain"
  },
  {
    id: 5,
    title: "Beach Sunset",
    image: "assets/images/dreams/beach-sunset.jpg.png",
    category: "travel",
    description: "Watching the sunset with your hand in mine.",
    message: "I don't need a perfect destination. I just need you beside me.",
    icon: "sunset"
  },
  {
    id: 6,
    title: "Mountain Trip",
    image: "assets/images/dreams/mountain-trip.jpg.png",
    category: "travel",
    description: "Exploring beautiful places together.",
    message: "Let's collect adventures, laughter and memories.",
    icon: "mountain"
  },
  {
    id: 7,
    title: "Our Cafe Date",
    image: "assets/images/dreams/cafe-date.jpg.png",
    category: "everyday",
    description: "Coffee, conversations and your beautiful smile.",
    message: "I could sit across from you for hours and never get bored.",
    icon: "coffee"
  },
  {
    id: 8,
    title: "Movie Night",
    image: "assets/images/dreams/movie-night.jpg.png",
    category: "everyday",
    description: "One movie, lots of snacks and endless cuddles.",
    message: "Even an ordinary evening will feel special with you.",
    icon: "clapperboard"
  },
  {
    id: 9,
    title: "Our Dream Home",
    image: "assets/images/dreams/dream-home.jpg.png",
    category: "forever",
    description: "A little home filled with love and happiness.",
    message: "I dream of building a peaceful home where we both belong.",
    icon: "house"
  },
  {
    id: 10,
    title: "Holding Hands",
    image: "assets/images/dreams/holding-hands.jpg.png",
    category: "forever",
    description: "Never having to say goodbye at the end of a call.",
    message: "I want to hold your hand through every chapter of life.",
    icon: "hand-heart"
  },
  {
    id: 11,
    title: "Forever Together",
    image: "assets/images/dreams/forever-together.jpg.png",
    category: "forever",
    description: "Growing together, learning together and loving forever.",
    message: "Whatever life brings, I want us to face it together.",
    icon: "infinity"
  },
  {
    id: 12,
    title: "Same Moon, Same Love",
    image: "assets/images/dreams/same-moon.jpg.png",
    category: "romantic",
    description: "Looking at the same moon from different places.",
    message: "Until we meet, let the moon remind us that we share the same sky.",
    icon: "moon"
  }
];

window.LoveData.getDream = function (id) {
  return this.dreams.find(dream => dream.id === Number(id)) || null;
};

window.LoveData.filterDreams = function (category = "all") {
  if (category === "all") {
    return this.dreams;
  }

  return this.dreams.filter(dream => dream.category === category);
};

window.LoveData.getDreamCategories = function () {
  return [...new Set(this.dreams.map(dream => dream.category))];
};
