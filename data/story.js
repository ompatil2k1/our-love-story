
window.LoveData = window.LoveData || {};

window.LoveData.story = {
  title: "Our Love Story",
  subtitle: "Two hearts, one beautiful story",
  chapters: [
    {
      id: 1,
      title: "The Beginning",
      date: "The day our story began",
      image: "assets/images/story/story-01.jpg.png",
      description: "Every beautiful story has a beginning. Ours started with a conversation that became something special.",
      type: "beginning",
      icon: "sparkles"
    },
    {
      id: 2,
      title: "Getting Closer",
      date: "Our growing connection",
      image: "assets/images/story/story-02.jpg.png",
      description: "Little conversations turned into long conversations. Slowly, we became an important part of each other's days.",
      type: "connection",
      icon: "message-circle-heart"
    },
    {
      id: 3,
      title: "The Little Things",
      date: "Our everyday moments",
      image: "assets/images/story/story-03.jpg.png",
      description: "The small messages, the laughter, the silly talks and the moments that made us smile.",
      type: "memories",
      icon: "heart"
    },
    {
      id: 4,
      title: "Across the Distance",
      date: "Our long-distance chapter",
      image: "assets/images/story/story-04.jpg.png",
      description: "Different places, but one connection. We learned that being far away does not mean being far apart.",
      type: "distance",
      icon: "globe"
    },
    {
      id: 5,
      title: "Dreaming Together",
      date: "The future we imagine",
      image: "assets/images/story/story-05.jpg.png",
      description: "We started imagining all the things we could do together: our first meeting, our first hug and all the adventures ahead.",
      type: "dreams",
      icon: "stars"
    },
    {
      id: 6,
      title: "Our Forever",
      date: "A chapter still waiting to be written",
      image: "assets/images/story/story-06.jpg.png",
      description: "This is not the end of our story. It is the beginning of all the beautiful moments still waiting for us.",
      type: "future",
      icon: "infinity"
    }
  ],

  episodes: [
    {
      id: 1,
      title: "The First Conversation",
      description: "The beginning of something neither of us expected.",
      image: "assets/images/story/story-01.jpg.png",
      category: "beginning"
    },
    {
      id: 2,
      title: "The Endless Talks",
      description: "When a few minutes became hours of conversation.",
      image: "assets/images/story/story-02.jpg.png",
      category: "connection"
    },
    {
      id: 3,
      title: "The Distance",
      description: "Learning to stay connected even when we are far apart.",
      image: "assets/images/story/story-04.jpg.png",
      category: "distance"
    },
    {
      id: 4,
      title: "The First Meeting Dream",
      description: "A beautiful moment we are still waiting to experience.",
      image: "assets/images/story/story-05.jpg.png",
      category: "future"
    }
  ]
};

window.LoveData.getStoryChapter = function (id) {
  return this.story.chapters.find(chapter => chapter.id === Number(id)) || null;
};

window.LoveData.getStoryEpisode = function (id) {
  return this.story.episodes.find(episode => episode.id === Number(id)) || null;
};

window.LoveData.getStoryByType = function (type) {
  if (type === "all") {
    return this.story.chapters;
  }

  return this.story.chapters.filter(chapter => chapter.type === type);
};
