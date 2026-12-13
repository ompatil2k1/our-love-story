
window.LoveData = window.LoveData || {};

window.LoveData.loveLetter = {
  title: "To My Dearest Ahana",
  subtitle: "A letter from my heart",
  greeting: "My Dearest Ahana,",
  paragraphs: [
    "I don't know how to explain what you mean to me, but I know that my life feels more beautiful with you in it.",
    "Even though distance keeps us apart, it has never stopped me from feeling close to you. Every message, every call and every little conversation gives me another reason to smile.",
    "Sometimes I imagine the day we finally meet. I imagine looking into your eyes, smiling, and realizing that the person I have been waiting for is finally standing right in front of me.",
    "I cannot promise that every day will be perfect. But I can promise that I want to keep choosing you, understanding you, supporting you and growing with you.",
    "Thank you for being part of my story. I hope our story has many beautiful chapters waiting for us."
  ],
  closing: "With all my love,",
  signature: "Yours Forever ❤️"
};

window.LoveData.poems = [
  {
    id: 1,
    title: "Miles Apart",
    category: "distance",
    content: [
      "Miles between us,",
      "Yet close in my heart,",
      "A beautiful connection,",
      "That distance can't tear apart."
    ],
    dedication: "For every moment we miss each other."
  },
  {
    id: 2,
    title: "My Favorite Notification",
    category: "romantic",
    content: [
      "A little message lights my day,",
      "A simple hello takes worries away,",
      "Among a thousand things I do,",
      "My favorite moment is talking to you."
    ],
    dedication: "For the little moments that mean everything."
  },
  {
    id: 3,
    title: "One Day",
    category: "dreams",
    content: [
      "One day the waiting will be through,",
      "One day I'll stand right next to you,",
      "No screen, no distance, no goodbye,",
      "Just us beneath the same blue sky."
    ],
    dedication: "For the first meeting we dream about."
  },
  {
    id: 4,
    title: "My Forever",
    category: "forever",
    content: [
      "I don't need a perfect sky,",
      "Or a world where dreams never die,",
      "I only wish, whatever we do,",
      "That every tomorrow includes you."
    ],
    dedication: "For all the tomorrows ahead."
  }
];

window.LoveData.loveMessages = [
  "You are my favorite part of every day. ❤️",
  "No distance can change the place you have in my heart.",
  "If I could make one wish, it would be to see you smile every day.",
  "You make ordinary moments feel special.",
  "I may not be beside you right now, but you are always in my thoughts.",
  "My favorite place is wherever you are.",
  "I am excited for every chapter we have yet to write.",
  "You are not just part of my story. You are one of my favorite chapters."
];

window.LoveData.getPoem = function (id) {
  return this.poems.find(poem => poem.id === Number(id)) || null;
};

window.LoveData.getPoemsByCategory = function (category = "all") {
  if (category === "all") {
    return this.poems;
  }

  return this.poems.filter(poem => poem.category === category);
};

window.LoveData.getRandomLoveMessage = function () {
  const index = Math.floor(Math.random() * this.loveMessages.length);
  return this.loveMessages[index];
};
