// Questions Array
const questions = [
  {
    question: "What is Monad primarily known for?",
    options: ["Scalability", "Gaming", "NFT Marketplace", "Storage"],
    answer: "Scalability",
  },
  {
    question: "Which language is Monad EVM compatible with?",
    options: ["Solidity", "Rust", "Go", "Python"],
    answer: "Solidity",
  },

  {
    question: "Kuru is a fully __________ exchange built on Monad?",
    options: [
      "Onchain Orderbook",
      "NFT marketplace",
      "Gaming IP",
      "Automated Swapping",
    ],
    answer: "Onchain Orderbook",
  },
  {
    question: "What does CLOB stand for?",
    options: [
      "Central Liquidity Order Base",
      "Central Limit Order Book",
      "Crypto Ledger of Blocks",
      "Core Limit Order Blockchain",
    ],
    answer: "Central Limit Order Book",
  },
  {
    question: "Kuru functions as what type of exchange?",
    options: [
      "Only Centralized",
      "Only Decentralized",
      "Both Centralized and Decentralized",
      "Neither",
    ],
    answer: "Both Centralized and Decentralized",
  },
  {
    question: "What does Kuru Flow (new feature) do?",
    options: [
      "Reduces trading fees",
      "Finds the best route for each trade",
      "Enables NFT minting",
      "Provides staking rewards",
    ],
    answer: "Finds the best route for each trade",
  },
  {
    question: "What is Kuru Lite used for?",
    options: ["Borrowing assets", "Swapping", "NFT trading", "Staking"],
    answer: "Swapping",
  },
  {
    question: "Meow Finance is best described as…",
    options: [
      "NFT marketplace",
      "Next-gen liquidity ecosystem",
      "Gaming platform",
      "Prediction market",
    ],
    answer: "Next-gen liquidity ecosystem",
  },
  {
    question: "Monorail combines which two systems?",
    options: [
      "DeFi and CeFi",
      "Automated Market Maker & Traditional Order Book",
      "NFTs and Lending",
      "Blockchain & AI",
    ],
    answer: "Automated Market Maker & Traditional Order Book",
  },
  {
    question: "Narrative is focused on what type of markets?",
    options: [
      "Prediction markets",
      "Information markets",
      "NFT markets",
      "Gaming markets",
    ],
    answer: "Information markets",
  },
  {
    question: "Fortytwo is a decentralized AI protocol designed to solve…",
    options: [
      "Blockchain speed issues",
      "AI scalability challenges",
      "Gaming latency",
      "Liquidity shortage",
    ],
    answer: "AI scalability challenges",
  },
  {
    question: "What does ERC-1155 represent in NFTs?",
    options: ["Same art", "Different arts", "Locked NFT", "Liquid NFT"],
    answer: "Same art",
  },
  {
    question: "What does ERC-721 represent in NFTs?",
    options: ["Same art", "Different arts", "Locked NFT", "Liquid NFT"],
    answer: "Different arts",
  },
  {
    question: "What other chain is Kintsu launching on?",
    options: ["Ethereum", "Hyperliquid", "Solana", "Aptos"],
    answer: "Hyperliquid",
  },
  {
    question: "Nostra Finance is building…",
    options: [
      "An NFT marketplace",
      "A lending & borrowing protocol",
      "A DEX aggregator",
      "An AI protocol",
    ],
    answer: "A lending & borrowing protocol",
  },
  {
    question: "What is the block time on Monad?",
    options: ["1 second", "2 seconds", "0.7 seconds", "5 seconds"],
    answer: "1 second",
  },
  {
    question: "When did Monad launch their Discord server?",
    options: ["October 2021", "October 2022", "January 2023", "March 2022"],
    answer: "October 2022",
  },
  {
    question: "What TPS did Monad reach on the first day of testnet?",
    options: ["2,000", "5,000", "10,000", "50,000"],
    answer: "5,000",
  },
  {
    question: "What is the maximum smart contract size on Monad?",
    options: ["64kb", "128kb", "256kb", "512kb"],
    answer: "128kb",
  },
  {
    question:
      "Which of the following is a real-time application layer of the internet?",
    options: ["Narrative", "Multisynq", "Kizzy", "Fortytwo network"],
    answer: "Multisynq",
  },
  {
    question: "Which of the following is NOT a gaming project on Monad?",
    options: ["Lumiterra", "Breath of Estova", "MetaRacer", "Rug Rumble"],
    answer: "MetaRacer",
  },
  {
    question:
      "Which of the following is NOT an information market building on Monad?",
    options: ["Narrative", "Opinion labs", "Kizzy", "Polymarket"],
    answer: "Polymarket",
  },
  {
    question:
      "Which Monad tool offers MEV plus on-chain task scheduling and LST bundling?",
    options: ["FastLane", "Enjoyoor", "Allium", "Bebop"],
    answer: "FastLane",
  },
  {
    question:
      "Which Monad benefits allow developers to use Ethereum tools like MetaMask unchanged?",
    options: [
      "Seamless EVM compatibility",
      "MEV integration",
      "CLOB trading",
      "Gamified staking",
    ],
    answer: "Seamless EVM compatibility",
  },
  {
    question:
      "Which Monad platform lets you register human-readable '.nad' domain names?",
    options: ["Nad Name Service", "Allium", "Codex", "Haha Wallet"],
    answer: "Nad Name Service",
  },
  {
    question:
      "Which Monad protocol offers liquid staking converting MON into gMON?",
    options: ["Magma", "aPriori", "Puffer Finance", "Kintsu"],
    answer: "Magma",
  },
  {
    question:
      "Which Monad-native mobile dApp turns walking into treasure-hunting via 'Walk-to-Earn'?",
    options: ["LootGO", "StepNow", "Sweat wallet", "The Vape Labs"],
    answer: "LootGO",
  },
  {
    question:
      "Which lending & borrowing DeFi app allows users to lend or borrow tokens on Monad?",
    options: ["Curvance", "Demask Finance", "Codex", "Ambient"],
    answer: "Curvance",
  },
  {
    question: "What's MEV?",
    options: [
      "Maximal Extractable Value",
      "Monad Ethereum Velocity",
      "Multi Execution Verification",
      "Meta EVM Value",
    ],
    answer: "Maximal Extractable Value",
  },
  {
    question:
      "What allows Monad to lower hardware requirement for nodes compared to ethereum?",
    options: [
      "State sharding across multiple validator nodes",
      "MonadDB: a custom SSD-optimized storage for Merkle Patricia Trie",
      "Offloading state entirely to IPFS shards",
      "Using zk-SNARKs for state verification",
    ],
    answer: "MonadDB: a custom SSD-optimized storage for Merkle Patricia Trie",
  },
  {
    question:
      "What execution model does Monad use to boost throughput while preserving EVM compatibility?",
    options: [
      "Parallel speculative execution with reordering",
      "Sharded sequential execution across EVM shards",
      "Optimistic parallel execution with dependency checks",
      "Atomic batch execution of all transactions",
    ],
    answer: "Optimistic parallel execution with dependency checks",
  },
  {
    question:
      "Which of these innovation areas is not part of Monad core Architecture?",
    options: [
      "Optimistic parallel execution engine",
      "MonadBFT consensus mechanism",
      "Shared state across region-specific partitions",
      "MonadDB storage layer",
    ],
    answer: "Shared state across region-specific partitions",
  },
  {
    question:
      "When was 34,000+ non-transferable, valueless soulbound NFT sent out to commemorate participation in the Monad Games Testnet Cipher Challenge?",
    options: ["April 14", "April 20", "April 8", "April 25"],
    answer: "April 14",
  },
  {
    question: "Which consensus model inspired MonadBFT?",
    options: ["PBFT", "HotStuff", "Tendermint", "RAFT"],
    answer: "HotStuff",
  },
  {
    question: "What gas fee structure does Monad target?",
    options: [
      "High and variable fees",
      "Zero gas fees",
      "Sub-cent gas fees",
      "Fixed $1 fee",
    ],
    answer: "Sub-cent gas fees",
  },
  {
    question: "What is Monad’s approach to dApp migration from Ethereum?",
    options: [
      "Rewrite contracts in Rust",
      "Deploy directly with no changes",
      "Move contracts to CosmWasm",
      "Use Solidity wrappers only",
    ],
    answer: "Deploy directly with no changes",
  },
  {
    question: "Which attack is MonadBFT specifically designed to prevent?",
    options: [
      "Sybil attack",
      "Tail-forking MEV attack",
      "51% attack",
      "Replay attack",
    ],
    answer: "Tail-forking MEV attack",
  },
  {
    question:
      "How does Monad’s architecture reduce failed transactions in dApps?",
    options: [
      "Slows down execution",
      "Optimistic parallel execution with dependency checks",
      "Eliminates gas fees",
      "Validator whitelisting",
    ],
    answer: "Optimistic parallel execution with dependency checks",
  },
  {
    question: "Crystal Exchange functions as what type of exchange?",
    options: [
      "Only Centralized",
      "Only Decentralized",
      "Both Centralized and Decentralized",
      "Neither",
    ],
    answer: "Only Decentralized",
  },
  {
    question: "What is Monad?",
    options: [
      "An EVM compatible L1 blockchain",
      "A roll up",
      "A L2 solution for EVM",
      "Neither",
    ],
    answer: "An EVM compatible L1 blockchain",
  },
  {
    question: "What is the two mode Cult.trade is trying to implement?",
    options: [
      "Permission and permissionless",
      "Long and short",
      "Spot and Perp trading",
      "Anago and Mongang",
    ],
    answer: "Permission and permissionless",
  },
  {
    question: "What's the meme platform owned by Monorail?",
    options: ["Cult.trade", "Naddotfun", "Flap", "Memerail"],
    answer: "Memerail",
  },
  {
    question:
      "How many percent is GMONAD memecoin is airdropping to top 2k holders by mainnet?",
    options: ["10%", "20%", "30%", "35%"],
    answer: "30%",
  },
  {
    question: "Which tool is used to check only KOL wallet infos on Monad?",
    options: ["Nadscan", "Monvision", "Nadvision", "Etherscan"],
    answer: "Nadscan",
  },
  {
    question: "Which tool is used to check your wallet infos on Monad?",
    options: ["Nadscan", "Monad Explorer", "Nadvision", "Etherscan"],
    answer: "Monad Explorer",
  },
];
function initializeTheme() {
  const savedTheme = localStorage.getItem("theme");
  const systemPreference = window.matchMedia("(prefers-color-scheme: light)")
    .matches
    ? "light"
    : "dark";
  const theme = savedTheme || systemPreference;

  document.documentElement.setAttribute("data-theme", theme);
  updateThemeToggle(theme);
}

function toggleTheme() {
  const currentTheme = document.documentElement.getAttribute("data-theme");
  const newTheme = currentTheme === "dark" ? "light" : "dark";

  document.documentElement.setAttribute("data-theme", newTheme);
  localStorage.setItem("theme", newTheme);
  updateThemeToggle(newTheme);
}

function updateThemeToggle(theme) {
  const icon = document.getElementById("theme-icon");
  const text = document.getElementById("theme-text");

  if (theme === "light") {
    icon.textContent = "☀️";
    text.textContent = "Light";
  } else {
    icon.textContent = "🌙";
    text.textContent = "Dark";
  }
}

// Listen for system theme changes
window
  .matchMedia("(prefers-color-scheme: light)")
  .addEventListener("change", (e) => {
    if (!localStorage.getItem("theme")) {
      const theme = e.matches ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", theme);
      updateThemeToggle(theme);
    }
  });

let shuffledQuestions = [];
let currentQuestionIndex = 0;
let correctAnswers = 0;
let wrongAnswers = 0;
let points = 0;
let timeLeft = 15;
let timerInterval = null;
let userAnswers = [];
let isQuizActive = false;

function startQuiz() {
  document.getElementById("welcomeScreen").classList.add("hidden");
  document.getElementById("quizScreen").classList.remove("hidden");

  // Shuffle questions
  shuffledQuestions = [...questions].sort(() => Math.random() - 0.5);

  currentQuestionIndex = 0;
  correctAnswers = 0;
  wrongAnswers = 0;
  points = 0;
  userAnswers = [];
  isQuizActive = true;

  loadQuestion();
}

function loadQuestion() {
  if (currentQuestionIndex >= shuffledQuestions.length) {
    endQuiz();
    return;
  }

  const question = shuffledQuestions[currentQuestionIndex];
  document.getElementById("question").textContent = question.question;

  const optionsContainer = document.getElementById("options");
  optionsContainer.innerHTML = "";

  // Shuffle options for each question
  const shuffledOptions = [...question.options].sort(() => Math.random() - 0.5);

  shuffledOptions.forEach((option) => {
    const button = document.createElement("button");
    button.classList.add("option-btn");
    button.textContent = option;
    button.onclick = () => selectAnswer(option);
    optionsContainer.appendChild(button);
  });

  document.getElementById("questionCounter").textContent = `${
    currentQuestionIndex + 1
  } / ${shuffledQuestions.length}`;

  // Reset and start timer
  timeLeft = 15;
  document.getElementById("timer").textContent = timeLeft;
  if (timerInterval) clearInterval(timerInterval);
  timerInterval = setInterval(() => {
    timeLeft--;
    document.getElementById("timer").textContent = timeLeft;
    if (timeLeft <= 0) {
      clearInterval(timerInterval);
      selectAnswer(null);
    }
  }, 1000);

  // Progress bar
  document.getElementById("progressBar").style.width =
    (currentQuestionIndex / shuffledQuestions.length) * 100 + "%";
}

function selectAnswer(selectedOption) {
  if (!isQuizActive) return;

  clearInterval(timerInterval);

  const question = shuffledQuestions[currentQuestionIndex];
  const buttons = document.querySelectorAll(".option-btn");

  const answerRecord = {
    question: question.question,
    userAnswer: selectedOption || "Time Up",
    correctAnswer: question.answer,
    isCorrect: selectedOption === question.answer,
  };
  userAnswers.push(answerRecord);

  // Highlight right/wrong
  buttons.forEach((button) => {
    if (button.textContent === question.answer) {
      button.classList.add("correct");
    }
    if (
      selectedOption &&
      button.textContent === selectedOption &&
      selectedOption !== question.answer
    ) {
      button.classList.add("incorrect");
    }
    button.disabled = true;
  });

  // Score tracking
  if (selectedOption === question.answer) {
    correctAnswers++;
    points += 10;
  } else {
    wrongAnswers++;
  }

  setTimeout(() => {
    currentQuestionIndex++;
    loadQuestion();
  }, 2000);
}

function getBadge(percentage) {
  if (percentage === 100) {
    return { text: "🏆 MONAD MASTER 🏆", color: "#00ff00" };
  } else if (percentage >= 80) {
    return { text: "🚀 ECOSYSTEM EXPERT 🚀", color: "#ffff00" };
  } else if (percentage >= 60) {
    return { text: "📚 COMMUNITY LEARNER 📚", color: "#ffa500" };
  } else {
    return { text: "🔄 KEEP BUILDING 🔄", color: "#ff3333" };
  }
}

function endQuiz() {
  isQuizActive = false;
  document.getElementById("quizScreen").classList.add("hidden");

  const percentage = Math.round(
    (correctAnswers / shuffledQuestions.length) * 100
  );
  const badge = getBadge(percentage);

  if (correctAnswers === shuffledQuestions.length) {
    document.getElementById("successScreen").classList.remove("hidden");
    document.getElementById(
      "successScreen"
    ).innerHTML += `<p style="color:${badge.color}; font-size:20px;">${badge.text}</p>`;
  } else {
    document.getElementById("gameOverScreen").classList.remove("hidden");
    document.getElementById(
      "resultText"
    ).textContent = `You got ${correctAnswers} correct and ${wrongAnswers} wrong. Total points: ${points}`;
    document.getElementById(
      "resultText"
    ).innerHTML = `You got ${correctAnswers} correct and ${wrongAnswers} wrong. Total points: ${points}<br>
       <span style="color:${badge.color}; font-size:20px;">${badge.text}</span>`;
  }
}

function restartQuiz() {
  document.getElementById("successScreen").classList.add("hidden");
  document.getElementById("gameOverScreen").classList.add("hidden");
  document.getElementById("welcomeScreen").classList.remove("hidden");
}

function tweetResult(perfect) {
  let text = perfect
    ? "I just scored a perfect 100% on the Monad Ecosystem Quiz by @bolarindesamso1. \nYou can take yours now at monad-eco-quiz-v2.netlify.app 🚀🔥"
    : `I scored ${points} points on the Monad Ecosystem Quiz! by @bolarindesamso1. \nYou can take yours now at monad-eco-quiz-v2.netlify.app 🚀`;
  let url = "https://twitter.com/intent/tweet?text=" + encodeURIComponent(text);
  window.open(url, "_blank");
}

/* Scorecard (kept same, redesigned earlier) */
function downloadScoreCard() {
  const canvas = document.createElement("canvas");
  const ctx = canvas.getContext("2d");
  canvas.width = 800;
  canvas.height = 500;

  const gradient = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
  gradient.addColorStop(0, "#1a0033");
  gradient.addColorStop(0.5, "#2d0066");
  gradient.addColorStop(1, "#000");
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  ctx.strokeStyle = "#8a2be2";
  ctx.lineWidth = 8;
  ctx.shadowBlur = 20;
  ctx.shadowColor = "#ba55d3";
  ctx.strokeRect(20, 20, canvas.width - 40, canvas.height - 40);

  ctx.shadowBlur = 0;
  ctx.fillStyle = "#ffffff";
  ctx.font = "bold 36px Orbitron";
  ctx.textAlign = "center";
  ctx.fillText("MONAD ECOSYSTEM QUIZ", canvas.width / 2, 80);

  const percentage = Math.round(
    (correctAnswers / shuffledQuestions.length) * 100
  );
  let badgeText = "";
  let badgeColor = "#00ff00";

  if (percentage === 100) {
    badgeText = "🏆 MONAD MASTER 🏆";
    badgeColor = "#00ff00";
  } else if (percentage >= 80) {
    badgeText = "🚀 ECOSYSTEM EXPERT 🚀";
    badgeColor = "#ffff00";
  } else if (percentage >= 60) {
    badgeText = "📚 COMMUNITY LEARNER 📚";
    badgeColor = "#ffa500";
  } else {
    badgeText = "🔄 KEEP BUILDING 🔄";
    badgeColor = "#ff3333";
  }

  ctx.fillStyle = badgeColor;
  ctx.font = "28px Orbitron";
  ctx.fillText(badgeText, canvas.width / 2, 150);

  ctx.fillStyle = "#ffffff";
  ctx.font = "22px Arial";
  ctx.fillText(
    `Score: ${correctAnswers}/${shuffledQuestions.length}`,
    canvas.width / 2,
    220
  );
  ctx.fillText(
    `Correct: ${correctAnswers} | Wrong: ${wrongAnswers}`,
    canvas.width / 2,
    260
  );
  ctx.fillText(`Total Points: ${points}`, canvas.width / 2, 300);

  const currentDate = new Date().toLocaleDateString();
  ctx.fillStyle = "#ba55d3";
  ctx.font = "16px Arial";
  ctx.fillText(`Completed: ${currentDate}`, canvas.width / 2, 360);

  const verificationCode = btoa(
    `${correctAnswers}-${shuffledQuestions.length}-${currentDate}`
  ).substring(0, 8);
  ctx.fillText(`Verification Code: ${verificationCode}`, canvas.width / 2, 390);

  canvas.toBlob((blob) => {
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `Monad-Quiz-Score-${correctAnswers}-${shuffledQuestions.length}.png`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  });
}

document.addEventListener("visibilitychange", () => {
  if (!isQuizActive) return;

  if (document.hidden) {
    if (timerInterval) {
      clearInterval(timerInterval);
      timerInterval = null;
    }
  } else {
    if (!timerInterval && timeLeft > 0) {
      timerInterval = setInterval(() => {
        timeLeft--;
        document.getElementById("timer").textContent = timeLeft;
        if (timeLeft <= 0) {
          clearInterval(timerInterval);
          selectAnswer(null);
        }
      }, 1000);
    }
  }
});
