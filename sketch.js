// variables
let state = 1;
let totalQuestions = 20;
let currentQuestionCount = 0;

let myFont;
let bgImg;

// genres and their scores
let genreScores = {
  "Rap": 0,
  "Hip-Hop": 0,
  "R&B": 0,
  "Pop": 0,
  "Rock": 0,
  "Jazz": 0,
  "Country": 0
};

// colors for each genre
let genreColors = {
  "Rap": "#E63946",
  "Hip-Hop": "#6A4C93",
  "R&B": "#D72685",
  "Pop": "#4CC9F0",
  "Rock": "#1A1A1A",
  "Jazz": "#C9A227",
  "Country": "#8D5524",
};

// playlist links for each result genre
let playlistLinks = {
  "Rap": "https://open.spotify.com/playlist/37i9dQZF1DX0XUsuxWHRQd",
  "Hip-Hop": "https://open.spotify.com/playlist/37i9dQZF1EIfYOWZLm9iq6",
  "R&B":
    "https://open.spotify.com/playlist/37i9dQZF1EQoqCH7BwIYb7?si=pjXB3JSDRLCI38n_BrixYw&pi=0ApTEgnYTtqPo",
  "Pop": "https://open.spotify.com/playlist/37i9dQZF1EQncLwOalG3K7",
  "Rock": "https://open.spotify.com/playlist/7DgPQwzEoUVfQYBiMLER9Z",
  "Jazz": "https://open.spotify.com/playlist/26Zi3qLKC9cAWDs7wbbSzc",
  "Country": "https://open.spotify.com/playlist/37i9dQZF1EQmPV0vrce2QZ",
};

let genreImages = {};
let spotifyImg;
let replayImg;
let playImg;

// songs and album covers
let dbConfig = [
  {
    title: "You Proof",
    artist: "Morgan Wallen",
    genre: "Country",
    file: " You Proof - Morgan Wallen .mp3",
    cover: "you-proof.jpg",
  },
  {
    title: "10,000 Hours",
    artist: "Dan Shay & Justin Bieber",
    genre: "Country",
    file: "10,000 Hours - Dan Shay & Justin Bieber.mp3",
    cover: "10,000 Hours - Dan Shay & Justin Bieber.jpg",
  },
  {
    title: "Before He Cheats",
    artist: "Carrie Underwood",
    genre: "Country",
    file: "Before He Cheats - Carrie Underwood .mp3",
    cover: "Before He Cheats - Carrie Underwood .jpg",
  },
  {
    title: "Something in the Orange",
    artist: "Zach Bryan",
    genre: "Country",
    file: "Something in the Orange - Zach Bryan .mp3",
    cover: "Something in the Orange - Zach Bryan .jpg",
  },
  {
    title: "Tennessee Whiskey",
    artist: "Chris Stapleton",
    genre: "Country",
    file: "Tennessee Whiskey - Chris Stapleton .mp3",
    cover: "Tennessee Whiskey - Chris Stapleton .jpg",
  },

  {
    title: "Stronger",
    artist: "Kanye West",
    genre: "Hip-Hop",
    file: "Stronger - Kanye West.mp3",
    cover: "Stronger - Kanye West.jpg",
  },
  {
    title: "One Dance",
    artist: "Drake",
    genre: "Hip-Hop",
    file: "One Dance - Drake & Wizkid & Kyla.mp3",
    cover: "One Dance - Drake & Wizkid & Kyla.jpg",
  },
  {
    title: "In Da Club",
    artist: "50 Cent",
    genre: "Hip-Hop",
    file: "In Da Club - 50 Cent.mp3",
    cover: "In Da Club - 50 Cent.jpg",
  },
  {
    title: "Empire State Of Mind",
    artist: "Jay Z",
    genre: "Hip-Hop",
    file: "Empire State Of Mind - Jay Z & Alicia Keys.mp3",
    cover: "Empire State Of Mind - Jay Z & Alicia Keys.jpg",
  },
  {
    title: "Bodak Yellow",
    artist: "Cardi B",
    genre: "Hip-Hop",
    file: "Bodak Yellow - Cardi B.mp3",
    cover: "Bodak Yellow - Cardi B.jpg",
  },

  {
    title: "Dream a Little Dream",
    artist: "Ella & Louis",
    genre: "Jazz",
    file:
      " Dream a Little Dream of Me - Ella Fitzgerald & Louis Armstrong -mp3.mp3",
    cover:
      "Dream.jpg",
  },
  {
    title: "Feeling Good",
    artist: "Nina Simone",
    genre: "Jazz",
    file: "Feeling Good - Nina Simone-mp3.mp3",
    cover: "Feeling Good - Nina Simone.jpg",
  },
  {
    title: "Fly Me To The Moon",
    artist: "Frank Sinatra",
    genre: "Jazz",
    file: "Fly Me To The Moon - Frank Sinatra-mp3.mp3",
    cover: "Fly Me To The Moon - Frank Sinatra.jpg",
  },
  {
    title: "Take Five",
    artist: "Dave Brubeck",
    genre: "Jazz",
    file: "Take Five - The Dave Brubeck Quartet-mp3.mp3",
    cover: "Take Five - The Dave Brubeck Quartet.jpg",
  },
  {
    title: "What A Wonderful World",
    artist: "Louis Armstrong",
    genre: "Jazz",
    file: "What A Wonderful World - Louis Armstrong-mp3.mp3",
    cover: "What A Wonderful World - Louis Armstrong.jpg",
  },

  {
    title: "As It Was",
    artist: "Harry Styles",
    genre: "Pop",
    file: "As It Was - Harry Styles-mp3.mp3",
    cover: "As It Was - Harry Styles.jpg",
  },
  {
    title: "Bad Guy",
    artist: "Billie Eilish",
    genre: "Pop",
    file: "Bad Guy - Billie Eilish-mp3.mp3",
    cover: "Bad Guy - Billie Eilish.jpg",
  },
  {
    title: "Dance Monkey",
    artist: "Tones And I",
    genre: "Pop",
    file: "Dance Monkey - Tones And I-mp3.mp3",
    cover: "Dance Monkey - Tones And I.jpg",
  },
  {
    title: "Levitating",
    artist: "Dua Lipa",
    genre: "Pop",
    file: "Levitating - Dua Lipa-mp3.mp3",
    cover: "Levitating - Dua Lipa.jpg",
  },
  {
    title: "Sorry",
    artist: "Justin Bieber",
    genre: "Pop",
    file: "Sorry - Justin Bieber-mp3.mp3",
    cover: "Sorry - Justin Bieber.jpg",
  },

  {
    title: "Blinding Lights",
    artist: "The Weeknd",
    genre: "R&B",
    file: "Blinding Lights - The Weeknd-mp3.mp3",
    cover: "Blinding Lights - The Weeknd.jpg",
  },
  {
    title: "Kill Bill",
    artist: "SZA",
    genre: "R&B",
    file: "Kill Bill - SZA-mp3.mp3",
    cover: "Kill Bill - SZA.jpg",
  },
  {
    title: "Needed Me",
    artist: "Rihanna",
    genre: "R&B",
    file: "Needed Me - Rihanna-mp3.mp3",
    cover: "Needed Me - Rihanna.jpg",
  },
  {
    title: "No Guidance",
    artist: "Chris Brown",
    genre: "R&B",
    file: "No Guidance - Chris Brown & Drake-mp3.mp3",
    cover: "No Guidance - Chris Brown & Drake.jpg",
  },
  {
    title: "Pink + White",
    artist: "Frank Ocean",
    genre: "R&B",
    file: "Pink + White - Frank Ocean-mp3.mp3",
    cover: "Pink + White - Frank Ocean.jpg",
  },

  {
    title: "God's Plan",
    artist: "Drake",
    genre: "Rap",
    file: "God's Plan - Drake-mp3.mp3",
    cover: "God's Plan - Drake.jpg",
  },
  {
    title: "Lose Yourself",
    artist: "Eminem",
    genre: "Rap",
    file: "Lose Yourself - Eminem-mp3.mp3",
    cover: "Lose Yourself - Eminem.jpg",
  },
  {
    title: "Rockstar",
    artist: "Post Malone",
    genre: "Rap",
    file: "Rockstar - Post Malone & 21 Savage -mp3.mp3",
    cover: "Rockstar - Post Malone & 21 Savage.jpg",
  },
  {
    title: "SICKO MODE",
    artist: "Travis Scott",
    genre: "Rap",
    file: "SICKO MODE - Travis Scott-mp3.mp3",
    cover: "SICKO MODE - Travis Scott.jpg",
  },
  {
    title: "Thrift Shop",
    artist: "Macklemore",
    genre: "Rap",
    file: "Thrift Shop - Macklemore &  Wanz-mp3.mp3",
    cover: "Thrift Shop - Macklemore &  Wanz.jpg",
  },

  {
    title: "Believer",
    artist: "Imagine Dragons",
    genre: "Rock",
    file: "Believer - Imagine Dragons-mp3.mp3",
    cover: "Believer - Imagine Dragons.jpg",
  },
  {
    title: "Bohemian Rhapsody",
    artist: "Queen",
    genre: "Rock",
    file: "Bohemian Rhapsody - Queen-mp3.mp3",
    cover: "Bohemian Rhapsody - Queen.jpg",
  },
  {
    title: "Counting Stars",
    artist: "OneRepublic",
    genre: "Rock",
    file: "Counting Stars -  OneRepublic-mp3.mp3",
    cover: "Counting Stars -  OneRepublic.jpg",
  },
  {
    title: "Do I Wanna Know",
    artist: "Arctic Monkeys",
    genre: "Rock",
    file: "Do I Wanna Know -  Arctic Monkeys-mp3.mp3",
    cover: "Do I Wanna Know -  Arctic Monkeys.jpg",
  },
  {
    title: "In the End",
    artist: "Linkin Park",
    genre: "Rock",
    file: "In the End - Linkin Park-mp3.mp3",
    cover: "In the End - Linkin Park.jpg",
  },
];

let songDatabase = [];
let availableSongs = [];
let currentSong;
let topGenre = "";

let btnBegin, btnLike, btnDislike, btnLink;

// preload loads only images and font, not all sounds
function preload() {
  myFont = loadFont("Inter-Medium.otf");
  bgImg = loadImage("bg.png");

  genreImages["Pop"] = loadImage("pop.png");
  genreImages["Jazz"] = loadImage("jazz.png");
  genreImages["R&B"] = loadImage("r&b.png");
  genreImages["Rap"] = loadImage("rap.png");
  genreImages["Rock"] = loadImage("rock.png");
  genreImages["Hip-Hop"] = loadImage("hiphop.png");
  genreImages["Country"] = loadImage("country.png");

  spotifyImg = loadImage("spotify.png");
  replayImg = loadImage("replay.jpg");
  playImg = loadImage("play.jpg");

  // only covers are loaded here
  // sounds will load when the song appears
  for (let i = 0; i < dbConfig.length; i++) {
    songDatabase.push({
      title: dbConfig[i].title,
      artist: dbConfig[i].artist,
      genre: dbConfig[i].genre,
      audioFile: dbConfig[i].file,
      audio: null,
      cover: loadImage(dbConfig[i].cover),
    });
  }
}

// setup runs once at the beginning
function setup() {
  createCanvas(400, 700);
  textAlign(CENTER, CENTER);
  textFont(myFont);

  availableSongs = [...songDatabase];

  btnBegin = new Button(135, 620, 130, 35, "START");
  btnLike = new Button(70, 610, 90, 38, "LIKE");
  btnDislike = new Button(205, 610, 120, 38, "DISLIKE");
  btnLink = new Button(55, 600, 290, 60, "GO TO SPOTIFY");
}

// draw changes the screen according to the state
function draw() {
  if (state === 1) drawScreen1();
  else if (state === 2) drawScreen2();
  else if (state === 3) drawScreen3();
}

// screen 1 is the start page
function drawScreen1() {
  imageMode(CORNER);

  let imgW = bgImg.width;
  let imgH = bgImg.height;
  let scale = max(width / imgW, height / imgH);
  let newW = imgW * scale;
  let newH = imgH * scale;

  image(bgImg, width / 2 - newW / 2, height / 2 - newH / 2, newW, newH);

  fill(0, 150);
  noStroke();
  rect(0, 0, width, height);

  fill(255);
  textSize(32);
  text("MUSIC TASTE MAP", width / 2, 75);

  fill(255, 230);
  textSize(19);
  text("Ready to find out\nyour music taste?", width / 2, 560);

  btnBegin.display();
}

// screen 2 is the quiz page
function drawScreen2() {
  background(0);

  if (!currentSong) {
    pickNextSong();
  }

  fill(255, 230);
  textSize(15);
  text(
    "Track " + (currentQuestionCount + 1) + " of " + totalQuestions,
    width / 2,
    38
  );

  fill(32);
  noStroke();
  rect(45, 70, 310, 505, 8);

  if (currentSong && currentSong.cover) {
    imageMode(CENTER);
    image(currentSong.cover, width / 2, 215, 240, 240);
  }

  if (currentSong) {
    fill(255);
    textSize(23);
    text(currentSong.title, width / 2, 365);

    fill(255, 210);
    textSize(16);
    text(currentSong.artist, width / 2, 395);

    let genreBoxW = 90;
    let genreBoxH = 30;
    let genreBoxX = width / 2 - genreBoxW / 2;
    let genreBoxY = 420;

    fill(genreColors[currentSong.genre]);
    rect(genreBoxX, genreBoxY, genreBoxW, genreBoxH, 15);

    fill(255);
    textSize(13);
    text(currentSong.genre, width / 2, genreBoxY + genreBoxH / 2 - 1);
  }

  drawMusicControls();

  btnLike.display();
  btnDislike.display();
}

// music controls
function drawMusicControls() {
  stroke(255);
  strokeWeight(4);
  line(65, 475, 335, 475);

  let progress = 0;

  if (
    currentSong &&
    currentSong.audio &&
    currentSong.audio.isLoaded() &&
    currentSong.audio.duration() > 0
  ) {
    progress = map(
      currentSong.audio.currentTime(),
      0,
      currentSong.audio.duration(),
      0,
      270
    );
  }

  noStroke();
  fill(255);
  circle(65 + progress, 475, 13);

  fill(255);
  circle(175, 525, 38);
  circle(225, 525, 38);

  imageMode(CENTER);
  image(replayImg, 175, 525, 21, 21);

  if (currentSong && currentSong.audio && currentSong.audio.isPlaying()) {
    drawPauseIcon(225, 525);
  } else {
    image(playImg, 225, 525, 21, 21);
  }
}

// draws a simple pause icon
function drawPauseIcon(x, y) {
  fill(20);
  noStroke();
  rect(x - 7, y - 10, 5, 20, 2);
  rect(x + 2, y - 10, 5, 20, 2);
}

// screen 3 is the result page
function drawScreen3() {
  background(0);

  if (genreImages[topGenre]) {
    imageMode(CENTER);
    let img = genreImages[topGenre];
    let scale = max(width / img.width, height / img.height);
    image(img, width / 2, height / 2, img.width * scale, img.height * scale);
  }

  fill(0, 150);
  noStroke();
  rect(0, 0, width, height);

  fill(255);
  textSize(24);
  text("YOU ARE A FAN OF", width / 2, 115);

  textSize(48);
  text(topGenre, width / 2, 185);

  textSize(17);
  text("Here's a playlist for you", width / 2, 550);

  btnLink.display();
}

// handles all mouse clicks
function mousePressed() {
  if (!btnBegin || !btnLike || !btnDislike || !btnLink) {
    return;
  }

  if (state === 1 && btnBegin.isClicked()) {
    userStartAudio();
    state = 2;
    pickNextSong();
  } 
  
  else if (state === 2) {
    if (!currentSong) {
      return;
    }

    if (
      mouseX > 65 &&
      mouseX < 335 &&
      mouseY > 465 &&
      mouseY < 485 &&
      currentSong.audio &&
      currentSong.audio.isLoaded()
    ) {
      let newTime = map(mouseX, 65, 335, 0, currentSong.audio.duration());
      currentSong.audio.jump(newTime);
    }

    else if (dist(mouseX, mouseY, 175, 525) < 22) {
      if (currentSong.audio && currentSong.audio.isLoaded()) {
        currentSong.audio.stop();
        currentSong.audio.play();
      }
    }

    else if (dist(mouseX, mouseY, 225, 525) < 22) {
      if (currentSong.audio && currentSong.audio.isLoaded()) {
        if (currentSong.audio.isPlaying()) {
          currentSong.audio.pause();
        } else {
          currentSong.audio.play();
        }
      }
    }

    else if (btnLike.isClicked()) {
      handleVote(true);
    }

    else if (btnDislike.isClicked()) {
      handleVote(false);
    }
  } 
  
  else if (state === 3 && btnLink.isClicked()) {
    let link = playlistLinks[topGenre];

    if (link) {
      window.open(link, "_blank");
    }
  }
}

// changes the score after like or dislike
function handleVote(liked) {
  if (currentSong && currentSong.audio && currentSong.audio.isPlaying()) {
    currentSong.audio.stop();
  }

  if (liked) {
    genreScores[currentSong.genre] += 2;
  } else {
    genreScores[currentSong.genre] -= 1;
  }

  currentQuestionCount++;

  if (currentQuestionCount >= totalQuestions || availableSongs.length === 0) {
    calculateResult();
    state = 3;
  } else {
    pickNextSong();
  }
}

// first seven questions show all genres once
function pickNextSong() {
  if (availableSongs.length === 0) {
    calculateResult();
    state = 3;
    return;
  }

  let genres = ["Rap", "Hip-Hop", "R&B", "Pop", "Rock", "Jazz", "Country"];

  let selectedGenre = null;

  if (currentQuestionCount < genres.length) {
    selectedGenre = genres[currentQuestionCount];
  }

  let possibleSongs = [];

  if (selectedGenre !== null) {
    for (let i = 0; i < availableSongs.length; i++) {
      if (availableSongs[i].genre === selectedGenre) {
        possibleSongs.push(availableSongs[i]);
      }
    }
  }

  if (possibleSongs.length > 0) {
    currentSong = random(possibleSongs);
  } else {
    let weightedList = [];

    for (let i = 0; i < availableSongs.length; i++) {
      let song = availableSongs[i];
      let score = genreScores[song.genre];

      let weight = 1 + score;

      if (weight < 1) {
        weight = 1;
      }

      for (let j = 0; j < weight; j++) {
        weightedList.push(song);
      }
    }

    currentSong = random(weightedList);
  }

  let index = availableSongs.indexOf(currentSong);
  availableSongs.splice(index, 1);

  playCurrentSong();
}

// loads and plays only the current song
function playCurrentSong() {
  if (!currentSong) {
    return;
  }

  if (currentSong.audio === null) {
    currentSong.audio = loadSound(currentSong.audioFile, function () {
      currentSong.audio.play();
    });
  } else {
    currentSong.audio.play();
  }
}

// finds the genre with the highest score
function calculateResult() {
  let maxScore = -999;

  for (let genre in genreScores) {
    if (genreScores[genre] > maxScore) {
      maxScore = genreScores[genre];
      topGenre = genre;
    }
  }
}

// button class for all clickable buttons
class Button {
  constructor(x, y, w, h, label) {
    this.x = x;
    this.y = y;
    this.w = w;
    this.h = h;
    this.label = label;
  }

  display() {
    if (this.label === "LIKE") {
      fill(this.isClicked() ? "#41D85A" : "#28B446");
    } else if (this.label === "DISLIKE") {
      fill(this.isClicked() ? "#FF3B6B" : "#E63946");
    } else {
      fill(255);
    }

    noStroke();
    rect(this.x, this.y, this.w, this.h, 16);

    textAlign(CENTER, CENTER);

    if (this.label === "GO TO SPOTIFY") {
      imageMode(CENTER);

      if (spotifyImg) {
        let targetH = 48;
        let ratio = spotifyImg.width / spotifyImg.height;
        let targetW = targetH * ratio;
        image(spotifyImg, this.x + 65, this.y + this.h / 2, targetW, targetH);
      }

      fill(20);
      textSize(15);
      text(this.label, this.x + this.w / 2 + 55, this.y + this.h / 2);
    } 
    
    else if (this.label === "START") {
      fill(20);
      textSize(20);
      text(this.label, this.x + this.w / 2, this.y + this.h / 2 - 2);
    } 
    
    else {
      fill(255);
      textSize(16);
      text(this.label, this.x + this.w / 2, this.y + this.h / 2 - 2);
    }
  }

  isClicked() {
    return (
      mouseX > this.x &&
      mouseX < this.x + this.w &&
      mouseY > this.y &&
      mouseY < this.y + this.h
    );
  }
}