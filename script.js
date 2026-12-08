const QUOTES = [
  {
    quote: "The only way to do great work is to love what you do.",
    author: "Steve Jobs"
  },
  {
    quote: "Life is what happens when you're busy making other plans.",
    author: "John Lennon"
  },
  {
    quote: "In the middle of difficulty lies opportunity.",
    author: "Albert Einstein"
  },
  {
    quote: "Whether you think you can or you think you can't, you're right.",
    author: "Henry Ford"
  },
  {
    quote: "The future belongs to those who believe in the beauty of their dreams.",
    author: "Eleanor Roosevelt"
  },
  {
    quote: "It does not matter how slowly you go as long as you do not stop.",
    author: "Confucius"
  },
  {
    quote: "Everything you've ever wanted is on the other side of fear.",
    author: "George Addair"
  },
  {
    quote: "Success is not final, failure is not fatal: it is the courage to continue that counts.",
    author: "Winston Churchill"
  },
  {
    quote: "Believe you can and you're halfway there.",
    author: "Theodore Roosevelt"
  },
  {
    quote: "What we think, we become.",
    author: "Buddha"
  },
  {
    quote: "Strive not to be a success, but rather to be of value.",
    author: "Albert Einstein"
  },
  {
    quote: "Two roads diverged in a wood, and I—I took the one less traveled by, and that has made all the difference.",
    author: "Robert Frost"
  },
  {
    quote: "Your time is limited, so don't waste it living someone else's life.",
    author: "Steve Jobs"
  },
  {
    quote: "The best time to plant a tree was 20 years ago. The second best time is now.",
    author: "Chinese Proverb"
  },
  {
    quote: "An unexamined life is not worth living.",
    author: "Socrates"
  },
  {
    quote: "Simplicity is the ultimate sophistication.",
    author: "Leonardo da Vinci"
  },
  {
    quote: "Do what you can, with what you have, where you are.",
    author: "Theodore Roosevelt"
  },
  {
    quote: "Act as if what you do makes a difference. It does.",
    author: "William James"
  }
];

const COLORS = [
  "#16a085",
  "#27ae60",
  "#2c3e50",
  "#f39c12",
  "#e74c3c",
  "#9b59b6",
  "#fb6964",
  "#342224",
  "#472e32",
  "#73a857",
  "#2980b9",
  "#8e44ad"
];

let currentQuoteIndex = -1;
let currentColorIndex = -1;

function getRandomDifferentIndex(length, currentIndex) {
  if (length <= 1) return 0;
  let nextIndex;
  do {
    nextIndex = Math.floor(Math.random() * length);
  } while (nextIndex === currentIndex);
  return nextIndex;
}

function getNextQuoteIndex(currentIndex) {
  if (QUOTES.length <= 1) return 0;
  const currentAuthor = currentIndex >= 0 ? QUOTES[currentIndex].author : null;
  let nextIndex;
  do {
    nextIndex = Math.floor(Math.random() * QUOTES.length);
  } while (
    nextIndex === currentIndex ||
    QUOTES[nextIndex].author === currentAuthor
  );
  return nextIndex;
}

function renderQuote() {
  currentQuoteIndex = getNextQuoteIndex(currentQuoteIndex);
  currentColorIndex = getRandomDifferentIndex(COLORS.length, currentColorIndex);

  const { quote, author } = QUOTES[currentQuoteIndex];
  const color = COLORS[currentColorIndex];

  const textEl = document.getElementById("text");
  const authorEl = document.getElementById("author");
  const tweetEl = document.getElementById("tweet-quote");

  textEl.textContent = quote;
  authorEl.textContent = author;

  const tweetText = encodeURIComponent(`"${quote}" - ${author}`);
  tweetEl.href = `https://twitter.com/intent/tweet?hashtags=quotes&related=freecodecamp&text=${tweetText}`;

  document.documentElement.style.setProperty("--accent", color);
}

document.addEventListener("DOMContentLoaded", () => {
  renderQuote();
  document.getElementById("new-quote").addEventListener("click", renderQuote);
});
