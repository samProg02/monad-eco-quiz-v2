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
  // {
  //   question: "What consensus does Monad use?",
  //   options: ["Proof of Work", "Proof of Stake", "Delegated PoS", "Hybrid"],
  //   answer: "Proof of Stake",
  // },
  // {
  //   question: "What is Monad's block time target?",
  //   options: ["1s", "2s", "400ms", "500ms"],
  //   answer: "200ms",
  // },
  // {
  //   question: "Which is not part of the founder?",
  //   options: ["Benja", "Keone", "James", "Eunice"],
  //   answer: "Benja",
  // },
  // {
  //   question: "Which NFT made it to the Monad founder residency?",
  //   options: ["Chog", "SLMND", "Mongang", "Chogstarr"],
  //   answer: "Chog",
  // },
  // {
  //   question: "Who is the founder of Mondana Baddies?",
  //   options: ["Medusa", "OrpheuzKaze", "Dreiki", "Clawnad"],
  //   answer: "Medusa",
  // },
  // {
  //   question: "Who is the founder of Mongang?",
  //   options: ["Drieki", "Emil", "Tequila", "Frost"],
  //   answer: "Emil",
  // },
  // {
  //   question: "Which of the following is not a memecoin platform on Monad?",
  //   options: ["Flap", "Naddotfun", "Cult", "Crystal Exchange"],
  //   answer: "Crystal Exchange",
  // },
  // {
  //   question: "What is the color of Monad?",
  //   options: ["Green", "Blue", "Purple", "White"],
  //   answer: "Purple",
  // },
  // {
  //   question: "Who is the founder of Monadverse?",
  //   options: ["Emil", "Berzan", "Keone", "Clawnad"],
  //   answer: "Clawnad",
  // },
  // {
  //   question:
  //     "Which of the following is the social media betting app on Monad?",
  //   options: ["Monorail", "Kuru exchange", "Kizzy", "Narrative"],
  //   answer: "Kizzy",
  // },
  // {
  //   question: "Which of the following is not a monanimal?",
  //   options: ["Moyaki", "Salmonad", "Momo", "Chog"],
  //   answer: "Momo",
  // },
  // {
  //   question: "Who is the founder of Chog?",
  //   options: ["Crexsol", "Aarij", "Benja", "Medusa"],
  //   answer: "Benja",
  // },
  // {
  //   question: "When did Monad testnet start?",
  //   options: ["February 19", "February 14", "February 15", "February 10"],
  //   answer: "February 19",
  // },
  // {
  //   question: "Where is the Monad HQ located?",
  //   options: ["Malaysia", "USA", "Vietnam", "Singapore"],
  //   answer: "USA",
  // },
  // {
  //   question: "Who is the CM for Narrative on Monad?",
  //   options: ["G-Van", "Smol", "Kingloui", "OrpheuzKaze"],
  //   answer: "Kingloui",
  // },
  // {
  //   question: "When did CMC say Monad is going to launch?",
  //   options: ["Sept 17", "Sept 29", "Sept 20", "Sept 25"],
  //   answer: "Sept 29",
  // },
  // {
  //   question: "Who is the popular Chogstarr artist?",
  //   options: ["Tonyy", "Gleader", "Dreiki", "Puresoul"],
  //   answer: "Tonyy",
  // },
  // {
  //   question: "What's the popular greetin word in the monad community?",
  //   options: ["Gmonad", "GSLMND", "Gchog", "Gmongang"],
  //   answer: "Gmonad",
  // },
  // {
  //   question: "How many is the Rayvo OGs?",
  //   options: ["400", "310", "321", "117"],
  //   answer: "321",
  // },
  // {
  //   question: "Who is known as the king of shitposting on Monad?",
  //   options: ["Benja", "Dreiki", "Smol", "Leys Bobr"],
  //   answer: "Benja",
  // },
  // {
  //   question:
  //     "Which of the following community airdropped Monad early believers?",
  //   options: ["Succinct", "Union", "Wormhole", "Caldera"],
  //   answer: "Wormhole",
  // },
  // {
  //   question: "What's the name of Keone's dog?",
  //   options: ["Benja", "Anago", "Jack", "Rex"],
  //   answer: "Anago",
  // },
  // {
  //   question:
  //     "Which NFT project launched the first Open edition NFT on testnet?",
  //   options: ["Chogstarr", "Spiky", "Overnads", "Chog"],
  //   answer: "Chogstarr",
  // },
  // {
  //   question: "Which of this is not an LST on Monad?",
  //   options: ["Apriori", "Fastlane", "Magma", "Monorail"],
  //   answer: "Monorail",
  // },
  // {
  //   question: "What is the liquid token when you stake on Kintsu?",
  //   options: ["gmon", "smon", "kmon", "aprmon"],
  //   answer: "smon",
  // },
  // {
  //   question: "What is the liquid token when you stake on Magma?",
  //   options: ["gmon", "smon", "aprmon", "shmon"],
  //   answer: "gmon",
  // },
  // {
  //   question: "What is the liquid token when you stake on Fastlane?",
  //   options: ["gmon", "smon", "aprmon", "shmon"],
  //   answer: "shmon",
  // },
  // {
  //   question: "What is the liquid token when you stake on apriori?",
  //   options: ["gmon", "smon", "aprmon", "shmon"],
  //   answer: "aprmon",
  // },
  // {
  //   question: "Which of the following is a sport betting dApp on Monad",
  //   options: ["Levr", "Kizzy", "Opinion Labs", "Narrative"],
  //   answer: "Levr",
  // },
  // {
  //   question: "Which of the following NFTs is a pixel art",
  //   options: ["Spiky", "Chogstarr", "Mondana Baddies", "Chog"],
  //   answer: "Spiky",
  // },
  // {
  //   question: "Which NFT art represents all the Monanimals",
  //   options: ["Monadian", "Monad momas", "Monadverse", "Monbois"],
  //   answer: "Monadverse",
  // },
  // {
  //   question: "What is Rayvo building?",
  //   options: ["Software", "AI glasses", "Adult content site", "NFT"],
  //   answer: "AI glasses",
  // },
  // {
  //   question: "Which of the following is a game building on monad",
  //   options: ["Lumiterra", "FC26", "GTA VI", "Sparkball"],
  //   answer: "Lumiterra",
  // },
  // {
  //   question: "Who is the founder of 10k NFT",
  //   options: ["Clawnad", "Puresoul", "Tequila", "Keone"],
  //   answer: "Puresoul",
  // },
  // {
  //   question: "What is g-van building",
  //   options: ["Perpl", "Kizzy", "Narrative", "Composite Labs"],
  //   answer: "Perpl",
  // },
  // {
  //   question: "Who among the 1k nads did Keone refer to as a chef?",
  //   options: ["Cheese", "Cozy", "Mav", "Berzan"],
  //   answer: "Cheese",
  // },
  // {
  //   question: "How many nads receive the Monad 1 million nads SBT",
  //   options: ["100k+", "600k+", "1 million+", "50"],
  //   answer: "600k+",
  // },
  // {
  //   question: "Which NFT marketplace is solely building on Monad",
  //   options: ["Kingdomly", "Opensea", "Poply", "Magic Eden"],
  //   answer: "Poply",
  // },
  // {
  //   question: "Who is the founder of Chogstarr",
  //   options: ["Benja", "Tequila", "Medusa", "KB"],
  //   answer: "Tequila",
  // },
  // {
  //   question: "Who is the founder of Kuru",
  //   options: ["Smol", "Dreiki", "Fravashi", "KB"],
  //   answer: "Fravashi",
  // },
  // {
  //   question: "Who is the NFT lead on the Monad team",
  //   options: ["Benja", "Clawnad", "Karma", "Kingloui"],
  //   answer: "Karma",
  // },
  // {
  //   question: "On what day of the week is Monad Shark Tank held?",
  //   options: ["Monday", "Tuesday", "Wednesday", "Friday"],
  //   answer: "Tuesday",
  // },
  // {
  //   question: "Who is the founder of La Mouch NFT",
  //   options: ["Physe", "Clawnad", "Gleader", "Kingloui"],
  //   answer: "Gleader",
  // },
  // {
  //   question: "Who is the founder of Overnads?",
  //   options: ["Physe", "Tequila", "Karma", "Keone"],
  //   answer: "Physe",
  // },
  // {
  //   question: "Who is the founder of Chewy?",
  //   options: ["Leonardo", "Physe", "Smol", "Kaiz"],
  //   answer: "Kaiz",
  // },
  // {
  //   question: "Who is the founder of Retards?",
  //   options: ["Physe", "Dreiki", "Leys Bobr", "Keone"],
  //   answer: "Dreiki",
  // },
  // {
  //   question: "Who created the Shark Tank?",
  //   options: ["Mike", "Eunice", "John", "Cryptunez"],
  //   answer: "Mike",
  // },
  // {
  //   question:
  //     "Who's doing countdown of not cutting his hair till Kizzy is on mainnet?",
  //   options: ["Crex", "Leonardo", "Benja", "Smol"],
  //   answer: "Crex",
  // },
  // {
  //   question: "Who's doing countdown of no sex till mainnet?",
  //   options: ["Crex", "Leonardo", "Benja", "Puresoul"],
  //   answer: "Puresoul",
  // },
  // {
  //   question: "Which of the following is not a defi dApp on Monad?",
  //   options: ["Monorail", "Kuru", "Poply", "Crystal Exchnage"],
  //   answer: "Poply",
  // },
  // {
  //   question: "What is the name of the Lumiterra campaign on Monad?",
  //   options: ["Lumi fire", "Lumonad", "Lumimon", "Luminad"],
  //   answer: "Lumonad",
  // },
  // {
  //   question:
  //     "Which of the dApp has it own official fantasy premier league competition?",
  //   options: ["Composite", "Perpl", "Kizzy", "Enjoyoors"],
  //   answer: "Perpl",
  // },
  // {
  //   question: "Which of the following dApp rewards pokemon for staking assets?",
  //   options: ["Magma", "Apriori", "Enjoyoor", "Kuru"],
  //   answer: "Enjoyoor",
  // },
  // {
  //   question: "Which of the following dApp gives a monster trait?",
  //   options: ["Kuru", "Kizzy", "Hashflow", "Naddotfun"],
  //   answer: "Kuru",
  // },
  // {
  //   question:
  //     "Which of the following memecoin platform rewards Top 1k diamond hands?",
  //   options: ["Flap", "Cult", "XL", "Naddotfun"],
  //   answer: "Cult",
  // },
  // {
  //   question:
  //     "Which of the following is not a perp trading platform building on Monad?",
  //   options: ["Pingu", "Perpl", "Drake", "Kuru"],
  //   answer: "Kuru",
  // },
  // {
  //   question:
  //     "Which of the following chain has direct compatibility with monad?",
  //   options: ["Bitcoin", "Sui", "Babylon", "Ethereum"],
  //   answer: "Ethereum",
  // },
  // {
  //   question: "How many TPS did Monad upgrade to on the testnet-2?",
  //   options: ["11k", "12k", "13k", "17k"],
  //   answer: "17k",
  // },
  // {
  //   question: "Who's the payment lead on Monad?",
  //   options: ["Pareen", "Bekind", "Cryptunez", "Mike"],
  //   answer: "Pareen",
  // },
  // {
  //   question: "Founder of Monadian?",
  //   options: ["Leys BObr", "Eden", "Leonardo", "Sapphire"],
  //   answer: "Eden",
  // },
  // {
  //   question: "How many validators in testnet-2?",
  //   options: ["100", "99", "161", "150"],
  //   answer: "161",
  // },
  // {
  //   question: "How many cities are the validators of testnet-2 in?",
  //   options: ["50", "64", "20", "70"],
  //   answer: "64",
  // },
  // {
  //   question: "How many countries are the validators of testnet-2 in?",
  //   options: ["33", "34", "17", "20"],
  //   answer: "33",
  // },
  // {
  //   question: "What's testnet-2 official website?",
  //   options: ["monad.xyz", "gmonad.xyz", "gmonads.com", "monads.com"],
  //   answer: "gmonads.com",
  // },
  // {
  //   question: "What's the reward currency on Kizzy?",
  //   options: ["Naira", "Purple K", "USDT", "$MON"],
  //   answer: "Purple K",
  // },
  // {
  //   question: "Who composed the Chogstarr Song?",
  //   options: ["Drake", "Preballin", "BadboyFoxy", "Dreiki"],
  //   answer: "BadboyFoxy",
  // },
  // {
  //   question: "How many people received the Monad card at first?",
  //   options: ["2500", "5000", "1000", "3000"],
  //   answer: "5000",
  // },
  // {
  //   question: "Who uses Rubik cube to imitate NFTs on Monad?",
  //   options: ["Da Gabriel", "Adeleke", "Ipadee", "Cheese"],
  //   answer: "Da Gabriel",
  // },
  // {
  //   question: "Who is the leader of Kizzy cult?",
  //   options: ["Da Gabriel", "Adeleke", "Ipadee", "Cheese"],
  //   answer: "Ipadee",
  // },
  // {
  //   question: "Which wallet supports Monad from day one?",
  //   options: ["OKX wallet", "Rabby", "Phantom", "Metamask"],
  //   answer: "Phantom",
  // },
  //  {
  //   question: "Who Temu'd the Retard NFTs?",
  //   options: ["Gleader", "Bigchog", "Berzan", "Crypto Mike"],
  //   answer: "Gleader",
  // },
  // {
  //   question: "Who built NFT Temple?",
  //   options: ["Bigchog", "Gleader", "Berzan", "Open Danny"],
  //   answer: "Bigchog",
  // },
  // {
  //   question: "Who drops Community NFTs to nads the most?",
  //   options: ["Berzan", "Gleader", "Bigchog", "KB"],
  //   answer: "Berzan",
  // },
  // {
  //   question: "What is the chain ID of the Monad testnet?",
  //   options: ["10143", "10142", "10144", "10141"],
  //   answer: "10143",
  // },
  // {
  //   question: "What is the chain ID of the Monad mainnet?",
  //   options: ["143", "142", "144", "141"],
  //   answer: "143",
  // }
  // {
  //   question: "Which of these Monad NFT projects is picked for monad residency?",
  //   options: ["Chogstarr", "Chog", "Spiky", "La mouch"],
  //   answer: "Chog",
  // },
  // {
  //   question: "When was Monad's first YouTube video released?",
  //   options: ["July 15", "July 12", "June 15", "August 1"],
  //   answer: "July 15",
  // },
  // {
  //   question: "When did Monad change its X handle from monad_xyz to Monad?",
  //   options: ["July 15", "July 10", "June 20", "August 1"],
  //   answer: "July 15",
  // },
  // {
  //   question: "What is the max smart contract size on Monad?",
  //   options: ["128kb", "64kb", "256kb", "512kb"],
  //   answer: "128kb",
  // },
  // {
  //   question: "How many dApps out of 246 dApps are native to Monad only while the rest are multi-chain?",
  //   options: ["54 dApps", "42 dApps", "68 dApps", "39 dApps"],
  //   answer: "54 dApps",
  // },
  // {
  //   question: "What TPS did Monad peak at on Day 1 of testnet?",
  //   options: ["5000", "3500", "7500", "4200"],
  //   answer: "5000",
  // },
  // {
  //   question: "When was Nigeria Kizzy Community launched?",
  //   options: ["June 9", "June 15", "May 25", "July 1"],
  //   answer: "June 9",
  // },
  // {
  //   question: "When did Kizzy introduce the new game mode SPREADS?",
  //   options: ["May 26", "May 20", "June 1", "May 15"],
  //   answer: "May 26",
  // },
  // {
  //   question: "Who won the Monad Games where 5 degens competed for $5k worth of testnet Mon?",
  //   options: ["Open Danny", "KB", "Intern", "Crypto Mike"],
  //   answer: "Open Danny",
  // },
  // {
  //   question: "When did Monad announce 'break the testnet'?",
  //   options: ["March 9", "March 15", "February 28", "March 20"],
  //   answer: "March 9",
  // },
  // {
  //   question: "When did Monad Games premiere?",
  //   options: ["April 10", "April 15", "March 25", "April 5"],
  //   answer: "April 10",
  // },
  // {
  //   question: "When was 34,000+ non-transferable, valueless soulbound NFT sent out to commemorate participation in the Monad Games Testnet Cipher Challenge?",
  //   options: ["April 14", "April 20", "April 8", "April 25"],
  //   answer: "April 14",
  // },
  // {
  //   question: "When was the first episode of 'Monad In The Morning' series by The Pipeline released?",
  //   options: ["February 20", "February 15", "March 1", "February 25"],
  //   answer: "February 20",
  // },
  // {
  //   question: "When did Monad distribute 600k+ soulbound NFTs to commemorate Monad hitting 1M followers on X?",
  //   options: ["March 30", "April 1", "March 25", "April 5"],
  //   answer: "March 30",
  // },
  // {
  //   question: "What is the block time on Monad?",
  //   options: ["0.5 seconds", "1 second", "2 seconds", "0.25 seconds"],
  //   answer: "0.5 seconds",
  // },
  // {
  //   question: "When did Monad Telegram OG group kick off?",
  //   options: ["April 2023", "March 2023", "May 2023", "June 2023"],
  //   answer: "April 2023",
  // },
  // {
  //   question: "When was Monad official YouTube channel created?",
  //   options: ["July 12", "July 15", "July 10", "July 20"],
  //   answer: "July 12",
  // },
  // {
  //   question: "When did MonadBFT (fast fault tolerant consensus) go live on Monad testnet-2?",
  //   options: ["July 29", "July 25", "August 1", "July 20"],
  //   answer: "July 29",
  // },
  // {
  //   question: "When did OKX launch Monad Ecosystem Hub featuring dApps building on Monad testnet?",
  //   options: ["May 22", "May 20", "May 25", "May 30"],
  //   answer: "May 22",
  // },
  // {
  //   question: "When did Monad launch their Discord server?",
  //   options: ["October 2022", "September 2022", "November 2022", "December 2022"],
  //   answer: "October 2022",
  // },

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
      "A lending & borrowing platform",
      "A DEX aggregator",
      "An AI protocol",
    ],
    answer: "A lending & borrowing platform",
  },
  {
    question: "What is the block time on Monad?",
    options: ["1 second", "2 seconds", "0.5 seconds", "5 seconds"],
    answer: "0.5 seconds",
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
    options: ["OpenSea", "Multisynq", "MetaMask", "Uniswap"],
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
];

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

function endQuiz() {
  isQuizActive = false;
  document.getElementById("quizScreen").classList.add("hidden");

  if (correctAnswers === shuffledQuestions.length) {
    document.getElementById("successScreen").classList.remove("hidden");
  } else {
    document.getElementById("gameOverScreen").classList.remove("hidden");
    document.getElementById(
      "resultText"
    ).textContent = `You got ${correctAnswers} correct and ${wrongAnswers} wrong. Total points: ${points}`;
  }
}

function restartQuiz() {
  document.getElementById("successScreen").classList.add("hidden");
  document.getElementById("gameOverScreen").classList.add("hidden");
  document.getElementById("welcomeScreen").classList.remove("hidden");
}

function tweetResult(perfect) {
  let text = perfect
    ? "I just scored a perfect 100% on the Monad Ecosystem Quiz by @bolarindesamso1. \nYou can take yours now at monad-eco-quiz.netlify.app 🚀🔥"
    : `I scored ${points} points on the Monad Ecosystem Quiz! by @bolarindesamso1. \nYou can take yours now at monad-eco-quiz.netlify.app 🚀`;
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
