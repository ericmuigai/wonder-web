import { IconDefinition } from '@fortawesome/fontawesome-svg-core'
import { 
  faVolumeUp, faGlobeAmericas, faWindowMaximize, faPalette, faPencilAlt,
  faMapMarkedAlt, faFish, faMusic, faStar, faSmileWink, faHandPointer, faFeatherAlt,
  faGamepad, faCamera, faCode, faCalculator, faEye, faRandom, faBrain, faHistory,
  faCompass, faRocket, faAtom, faTree, faCloud, faHeart, faBug, faDice, faKeyboard,
  faMagic, faFilm, faBook, faNewspaper, faCoffee, faLightbulb, faFire, faGhost,
  faCat, faDog, faRobot, faSpaceShuttle, faMoon, faSun, faSnowflake, faUmbrella,
  faFaceLaugh, faFaceGrinBeam, faFaceDizzy, faFaceSurprise, faFaceGrimace, faFaceMeh,
  faCarrot, faCookie, faCandyCane, faBirthdayCake, faWineGlass, faAppleWhole,
  faBicycle, faCar, faPlane, faTrain, faShip, faHelicopter, faMotorcycle, faWalking,
  faRunning, faFutbol, faBasketball, faVolleyball, faTrophy, faTableTennis,
  faMountain, faWater, faFan, faLeaf, faSpider, faSeedling, faFeather,
  faBone, faPaw, faEgg, faWorm, faQuestionCircle, faExclamationTriangle
} from '@fortawesome/free-solid-svg-icons'

export interface Website {
  name: string
  url: string
  category: 'creative' | 'games' | 'learning' | 'tools' | 'weird'
  description: string
  icon: IconDefinition
}

export const websites: Website[] = [
  // CREATIVE WEBSITES
  {
    name: "A Soft Murmur",
    url: "https://asoftmurmur.com/",
    category: "creative",
    description: "Mix ambient sounds to create your perfect environment for relaxing or focusing.",
    icon: faVolumeUp
  },
  {
    name: "Radio Garden",
    url: "http://radio.garden/",
    category: "creative",
    description: "Listen to radio stations from around the world by rotating the globe.",
    icon: faGlobeAmericas
  },
  {
    name: "WindowSwap",
    url: "https://window-swap.com/",
    category: "creative",
    description: "Look through someone else's window from somewhere in the world.",
    icon: faWindowMaximize
  },
  {
    name: "This Is Sand",
    url: "https://thisissand.com/",
    category: "creative",
    description: "Create beautiful sand art by dropping colorful grains of sand.",
    icon: faPalette
  },
  {
    name: "Incredibox",
    url: "https://www.incredibox.com/",
    category: "creative",
    description: "Create your own music with the help of a merry crew of beatboxers.",
    icon: faMusic
  },
  {
    name: "Patatap",
    url: "https://patatap.com/",
    category: "creative",
    description: "A portable animation and sound kit. Press keys to create music and visuals.",
    icon: faKeyboard
  },
  {
    name: "AIDN",
    url: "https://aidn.jp/mikutap/",
    category: "creative",
    description: "Click anywhere to create colorful animations and sounds.",
    icon: faMagic
  },
  {
    name: "Silk",
    url: "http://weavesilk.com/",
    category: "creative",
    description: "Create beautiful flowing silk patterns with your mouse.",
    icon: faFeatherAlt
  },
  {
    name: "Paper Toilet",
    url: "http://papertoilet.com/",
    category: "creative",
    description: "Unroll toilet paper to your heart's content.",
    icon: faUmbrella
  },
  {
    name: "Nyan Cat",
    url: "http://nyan.cat/",
    category: "creative",
    description: "The classic rainbow cat flying through space with catchy music.",
    icon: faCat
  },
  {
    name: "My 90's TV",
    url: "https://www.my90stv.com/",
    category: "creative",
    description: "Watch 90s TV commercials and shows in a retro TV interface.",
    icon: faFilm
  },
  {
    name: "Draw A Stickman",
    url: "http://www.drawastickman.com/",
    category: "creative",
    description: "Draw your own stickman and watch him come to life in an adventure.",
    icon: faPencilAlt
  },
  {
    name: "Weave Silk",
    url: "http://weavesilk.com/",
    category: "creative",
    description: "Interactive generative art - create flowing silk patterns.",
    icon: faCloud
  },
  {
    name: "Chrome Music Lab",
    url: "https://musiclab.chromeexperiments.com/",
    category: "creative",
    description: "A collection of experiments that make learning music more accessible.",
    icon: faMusic
  },
  {
    name: "Nature Sounds",
    url: "https://www.noisli.com/",
    category: "creative",
    description: "Background noise and color generator for working and relaxing.",
    icon: faTree
  },

  // GAMES WEBSITES
  {
    name: "Quick, Draw!",
    url: "https://quickdraw.withgoogle.com/",
    category: "games",
    description: "A game where neural networks try to guess what you're drawing.",
    icon: faPencilAlt
  },
  {
    name: "GeoGuessr",
    url: "https://www.geoguessr.com/",
    category: "games",
    description: "A geography game that drops you somewhere in the world using Street View.",
    icon: faMapMarkedAlt
  },
  {
    name: "Slither.io",
    url: "http://slither.io/",
    category: "games",
    description: "Control a snake and eat dots to grow larger while avoiding other snakes.",
    icon: faGamepad
  },
  {
    name: "Agar.io",
    url: "https://agar.io/",
    category: "games",
    description: "Control a cell and eat other players to grow larger in this multiplayer game.",
    icon: faGamepad
  },
  {
    name: "2048",
    url: "https://play2048.co/",
    category: "games",
    description: "Slide tiles to combine numbers and reach the 2048 tile.",
    icon: faDice
  },
  {
    name: "Cookie Clicker",
    url: "http://orteil.dashnet.org/cookieclicker/",
    category: "games",
    description: "Click cookies to bake more cookies in this addictive idle game.",
    icon: faCookie
  },
  {
    name: "Little Alchemy",
    url: "https://littlealchemy.com/",
    category: "games",
    description: "Combine elements to discover new items and create the universe.",
    icon: faAtom
  },
  {
    name: "Wordle",
    url: "https://www.nytimes.com/games/wordle/",
    category: "games",
    description: "Guess the five-letter word in six attempts.",
    icon: faKeyboard
  },
  {
    name: "Sporcle",
    url: "https://www.sporcle.com/",
    category: "games",
    description: "Take trivia quizzes on thousands of topics.",
    icon: faBrain
  },
  {
    name: "Skribbl.io",
    url: "https://skribbl.io/",
    category: "games",
    description: "Online drawing and guessing game with friends.",
    icon: faPencilAlt
  },
  {
    name: "Shell Shockers",
    url: "https://shellshock.io/",
    category: "games",
    description: "Multiplayer first-person shooter with eggs.",
    icon: faEgg
  },
  {
    name: "Krunker.io",
    url: "https://krunker.io/",
    category: "games",
    description: "Fast-paced pixelated first-person shooter browser game.",
    icon: faGamepad
  },
  {
    name: "Gartic Phone",
    url: "https://garticphone.com/",
    category: "games",
    description: "The drawing telephone game - draw and guess with friends.",
    icon: faPencilAlt
  },
  {
    name: "Among Us Online",
    url: "https://among-us.io/",
    category: "games",
    description: "Find the impostor among the crewmates in this social deduction game.",
    icon: faRocket
  },
  {
    name: "Tetris",
    url: "https://tetris.com/play-tetris",
    category: "games",
    description: "The classic block-stacking puzzle game.",
    icon: faDice
  },
  {
    name: "Snake",
    url: "https://www.google.com/fbx?fbx=snake_arcade",
    category: "games",
    description: "The classic Nokia snake game in your browser.",
    icon: faGamepad
  },
  {
    name: "Chess.com",
    url: "https://www.chess.com/",
    category: "games",
    description: "Play chess online against players or computers.",
    icon: faTrophy
  },
  {
    name: "Lichess",
    url: "https://lichess.org/",
    category: "games",
    description: "Free online chess with analysis tools and tournaments.",
    icon: faTrophy
  },
  {
    name: "Crossword Puzzle",
    url: "https://www.washingtonpost.com/crossword-puzzles/daily/",
    category: "games",
    description: "Daily crossword puzzles to challenge your vocabulary.",
    icon: faKeyboard
  },
  {
    name: "Sudoku",
    url: "https://sudoku.com/",
    category: "games",
    description: "Classic number placement puzzle game.",
    icon: faCalculator
  },

  // LEARNING WEBSITES
  {
    name: "Ocearch Shark Tracker",
    url: "https://www.ocearch.org/tracker/",
    category: "learning",
    description: "Track sharks and other marine animals in real-time around the world.",
    icon: faFish
  },
  {
    name: "Stellarium Web",
    url: "https://stellarium-web.org/",
    category: "learning",
    description: "A realistic online planetarium showing the night sky from any location.",
    icon: faStar
  },
  {
    name: "NASA's Eyes",
    url: "https://eyes.nasa.gov/",
    category: "learning",
    description: "Explore the universe with NASA's interactive simulations.",
    icon: faSpaceShuttle
  },
  {
    name: "Google Earth",
    url: "https://earth.google.com/web/",
    category: "learning",
    description: "Explore satellite imagery of the entire planet.",
    icon: faGlobeAmericas
  },
  {
    name: "Khan Academy",
    url: "https://www.khanacademy.org/",
    category: "learning",
    description: "Free online courses and lessons on various subjects.",
    icon: faBook
  },
  {
    name: "Duolingo",
    url: "https://www.duolingo.com/",
    category: "learning",
    description: "Learn languages through gamified lessons.",
    icon: faGlobeAmericas
  },
  {
    name: "TED-Ed",
    url: "https://ed.ted.com/",
    category: "learning",
    description: "Educational videos and lessons on fascinating topics.",
    icon: faLightbulb
  },
  {
    name: "Coursera",
    url: "https://www.coursera.org/",
    category: "learning",
    description: "Online courses from universities and companies worldwide.",
    icon: faBook
  },
  {
    name: "Codecademy",
    url: "https://www.codecademy.com/",
    category: "learning",
    description: "Interactive coding lessons and programming tutorials.",
    icon: faCode
  },
  {
    name: "Wikipedia",
    url: "https://www.wikipedia.org/",
    category: "learning",
    description: "The free encyclopedia with articles on everything.",
    icon: faBook
  },
  {
    name: "HowStuffWorks",
    url: "https://www.howstuffworks.com/",
    category: "learning",
    description: "Explains how everything works from technology to nature.",
    icon: faLightbulb
  },
  {
    name: "National Geographic Kids",
    url: "https://kids.nationalgeographic.com/",
    category: "learning",
    description: "Educational content about animals, science, and the world.",
    icon: faCamera
  },
  {
    name: "Brain Pump Studio",
    url: "https://www.brainpumpstudio.com/",
    category: "learning",
    description: "Visual learning through interactive animations and simulations.",
    icon: faBrain
  },
  {
    name: "Crash Course",
    url: "https://thecrashcourse.com/",
    category: "learning",
    description: "Educational video series covering various academic subjects.",
    icon: faRocket
  },
  {
    name: "BBC Learning",
    url: "https://www.bbc.co.uk/learningenglish",
    category: "learning",
    description: "Learn English with news, stories, and interactive content.",
    icon: faNewspaper
  },
  {
    name: "Memrise",
    url: "https://www.memrise.com/",
    category: "learning",
    description: "Learn languages and other subjects using spaced repetition.",
    icon: faBrain
  },

  // TOOLS WEBSITES
  {
    name: "The Quiet Place",
    url: "https://thequietplaceproject.xyz/thequietplace",
    category: "tools",
    description: "A calming, minimalist space for writing and reflection.",
    icon: faFeatherAlt
  },
  {
    name: "Unsplash",
    url: "https://unsplash.com/",
    category: "tools",
    description: "Beautiful, free photos for everything.",
    icon: faCamera
  },
  {
    name: "Color Hunt",
    url: "https://colorhunt.co/",
    category: "tools",
    description: "Curated collection of beautiful color palettes.",
    icon: faPalette
  },
  {
    name: "Remove Background",
    url: "https://www.remove.bg/",
    category: "tools",
    description: "Automatically remove backgrounds from images.",
    icon: faCamera
  },
  {
    name: "TinyPNG",
    url: "https://tinypng.com/",
    category: "tools",
    description: "Compress PNG and JPEG images without losing quality.",
    icon: faCamera
  },
  {
    name: "Canva",
    url: "https://www.canva.com/",
    category: "tools",
    description: "Design graphics, presentations, and social media posts.",
    icon: faPalette
  },
  {
    name: "Google Translate",
    url: "https://translate.google.com/",
    category: "tools",
    description: "Translate text between over 100 languages.",
    icon: faGlobeAmericas
  },
  {
    name: "Wolfram Alpha",
    url: "https://www.wolframalpha.com/",
    category: "tools",
    description: "Computational knowledge engine for math and science.",
    icon: faCalculator
  },
  {
    name: "10 Minute Mail",
    url: "https://10minutemail.com/",
    category: "tools",
    description: "Temporary email addresses that expire after 10 minutes.",
    icon: faUmbrella
  },
  {
    name: "Temp Mail",
    url: "https://temp-mail.org/",
    category: "tools",
    description: "Disposable temporary email addresses.",
    icon: faUmbrella
  },
  {
    name: "Have I Been Pwned",
    url: "https://haveibeenpwned.com/",
    category: "tools",
    description: "Check if your email has been compromised in data breaches.",
    icon: faBug
  },
  {
    name: "Down For Everyone",
    url: "https://downforeveryoneorjustme.com/",
    category: "tools",
    description: "Check if a website is down for everyone or just you.",
    icon: faGlobeAmericas
  },
  {
    name: "Internet Speed Test",
    url: "https://www.speedtest.net/",
    category: "tools",
    description: "Test your internet connection speed.",
    icon: faRocket
  },
  {
    name: "Password Generator",
    url: "https://passwordsgenerator.net/",
    category: "tools",
    description: "Generate secure random passwords.",
    icon: faBug
  },
  {
    name: "QR Code Generator",
    url: "https://www.qr-code-generator.com/",
    category: "tools",
    description: "Create QR codes for URLs, text, and more.",
    icon: faCalculator
  },

  // WEIRD/FUN WEBSITES
  {
    name: "The Useless Web",
    url: "https://theuselessweb.com/",
    category: "weird",
    description: "Take you to a random useless website with just one click.",
    icon: faSmileWink
  },
  {
    name: "Don't Touch This Button",
    url: "https://donttouchthisbutton.com/",
    category: "weird",
    description: "A simple site with a button you really shouldn't touch (but will want to).",
    icon: faHandPointer
  },
  {
    name: "Pointer Pointer",
    url: "http://pointerpointer.com/",
    category: "weird",
    description: "A website that finds photos of people pointing at your cursor.",
    icon: faHandPointer
  },
  {
    name: "The Space Jam Website",
    url: "https://www.spacejam.com/1996/",
    category: "weird",
    description: "The original 1996 Space Jam website, preserved in all its glory.",
    icon: faBasketball
  },
  {
    name: "Eel Slap",
    url: "http://eelslap.com/",
    category: "weird",
    description: "Slap someone with an eel. That's it.",
    icon: faFish
  },
  {
    name: "Koalas to the Max",
    url: "http://www.koalastothemax.com/",
    category: "weird",
    description: "Move your mouse to reveal a hidden image of koalas.",
    icon: faEye
  },
  {
    name: "Cat Bounce",
    url: "http://cat-bounce.com/",
    category: "weird",
    description: "Make cats bounce around your screen with physics.",
    icon: faCat
  },
  {
    name: "Endless Horse",
    url: "http://endless.horse/",
    category: "weird",
    description: "A horse that never ends. Just keep scrolling.",
    icon: faUmbrella
  },
  {
    name: "Zoom Earth",
    url: "https://zoom.earth/",
    category: "weird",
    description: "Live satellite imagery and weather data.",
    icon: faGlobeAmericas
  },
  {
    name: "This Person Does Not Exist",
    url: "https://thispersondoesnotexist.com/",
    category: "weird",
    description: "AI-generated faces of people who don't actually exist.",
    icon: faEye
  },
  {
    name: "Random Street View",
    url: "https://randomstreetview.com/",
    category: "weird",
    description: "Explore random locations around the world via Street View.",
    icon: faCompass
  },
  {
    name: "Hacker Typer",
    url: "https://hackertyper.net/",
    category: "weird",
    description: "Look like a hacker by typing random keys.",
    icon: faCode
  },
  {
    name: "Falling Falling",
    url: "https://falling-falling.com/",
    category: "weird",
    description: "An endless falling experience through various environments.",
    icon: faUmbrella
  },
  {
    name: "The Wiki Game",
    url: "https://www.thewikigame.com/",
    category: "weird",
    description: "Navigate from one Wikipedia article to another using only links.",
    icon: faBook
  },
  {
    name: "Automatic Dot",
    url: "https://automatic-dot.com/",
    category: "weird",
    description: "Click the dot. That's all.",
    icon: faHandPointer
  },
  {
    name: "Is It Christmas?",
    url: "https://isitchristmas.com/",
    category: "weird",
    description: "Find out if today is Christmas.",
    icon: faBirthdayCake
  },
  {
    name: "Patience Is A Virtue",
    url: "http://www.patienceisavirtue.org/",
    category: "weird",
    description: "Test your patience with this simple waiting game.",
    icon: faUmbrella
  },
  {
    name: "Corndog.io",
    url: "https://corndog.io/",
    category: "weird",
    description: "Everything is a corndog if you try hard enough.",
    icon: faCarrot
  },
  {
    name: "Dogs on Logs",
    url: "http://dogsongs.org/",
    category: "weird",
    description: "Because dogs on logs are always amusing.",
    icon: faDog
  },
  {
    name: "Screaming into the Void",
    url: "http://screamintothevoid.com/",
    category: "weird",
    description: "Type your frustrations and scream them into the void.",
    icon: faExclamationTriangle
  },
  {
    name: "Make Everything OK",
    url: "https://make-everything-ok.com/",
    category: "weird",
    description: "Click the button to make everything OK.",
    icon: faHeart
  },

  // MORE CREATIVE WEBSITES
  {
    name: "Zoomquilt",
    url: "http://zoomquilt.org/",
    category: "creative",
    description: "An infinitely zooming collaborative artwork.",
    icon: faEye
  },
  {
    name: "Generative Artistry",
    url: "https://generativeartistry.com/",
    category: "creative",
    description: "Learn to create generative art with code tutorials.",
    icon: faPalette
  },
  {
    name: "Typeface",
    url: "http://typeface.neocities.org/",
    category: "creative",
    description: "Explore beautiful typography and font combinations.",
    icon: faFeatherAlt
  },
  {
    name: "Calm",
    url: "https://www.calm.com/breathe",
    category: "creative",
    description: "Breathing exercises and meditation to reduce stress.",
    icon: faCloud
  },
  {
    name: "Ambient Chaos",
    url: "https://www.ambient-chaos.com/",
    category: "creative",
    description: "Mix multiple ambient soundscapes for focus or relaxation.",
    icon: faVolumeUp
  },
  {
    name: "Plink",
    url: "http://labs.dinahmoe.com/plink/",
    category: "creative",
    description: "Collaborative music making in real-time with strangers.",
    icon: faMusic
  },
  {
    name: "Windows 93",
    url: "http://www.windows93.net/",
    category: "creative",
    description: "A fictional operating system with games and weird apps.",
    icon: faWindowMaximize
  },
  {
    name: "Poolside FM",
    url: "https://poolside.fm/",
    category: "creative",
    description: "Retro summer vibes radio station with 80s/90s aesthetic.",
    icon: faMusic
  },

  // MORE GAMES
  {
    name: "Townscaper",
    url: "https://oskarstalberg.com/Townscaper/",
    category: "games",
    description: "Build tiny towns on floating islands with simple clicks.",
    icon: faTree
  },
  {
    name: "QWOP",
    url: "http://www.foddy.net/Athletics.html",
    category: "games",
    description: "The notoriously difficult running game using only Q, W, O, P keys.",
    icon: faRunning
  },
  {
    name: "Getting Over It",
    url: "http://www.foddy.net/GettingOverItWeb.html",
    category: "games",
    description: "Climb a mountain with a hammer in this frustrating physics game.",
    icon: faMountain
  },
  {
    name: "Diep.io",
    url: "https://diep.io/",
    category: "games",
    description: "Control a tank and battle other players in this arena shooter.",
    icon: faGamepad
  },
  {
    name: "Wings.io",
    url: "http://wings.io/",
    category: "games",
    description: "Fly planes and shoot down opponents in aerial combat.",
    icon: faPlane
  },
  {
    name: "Hole.io",
    url: "https://hole-io.com/",
    category: "games",
    description: "Control a black hole and swallow everything in your path.",
    icon: faGamepad
  },
  {
    name: "Paper.io",
    url: "http://paper-io.com/",
    category: "games",
    description: "Capture territory by drawing lines and avoiding other players.",
    icon: faPencilAlt
  },
  {
    name: "Surviv.io",
    url: "https://surviv.io/",
    category: "games",
    description: "2D battle royale game where you fight to be the last survivor.",
    icon: faGamepad
  },
  {
    name: "Powerline.io",
    url: "http://powerline.io/",
    category: "games",
    description: "Snake-like game where you grow by collecting orbs and avoiding others.",
    icon: faGamepad
  },
  {
    name: "1v1.lol",
    url: "https://1v1.lol/",
    category: "games",
    description: "Online building and shooting game similar to Fortnite.",
    icon: faGamepad
  },
  {
    name: "Curveball",
    url: "http://www.curveball-game.com/",
    category: "games",
    description: "3D pong-style game with increasingly difficult AI opponents.",
    icon: faTableTennis
  },
  {
    name: "FlappyBird",
    url: "https://flappybird.io/",
    category: "games",
    description: "The classic side-scrolling bird obstacle course game.",
    icon: faFeather
  },

  // MORE LEARNING WEBSITES
  {
    name: "Brilliant",
    url: "https://brilliant.org/",
    category: "learning",
    description: "Interactive courses in math, science, and computer science.",
    icon: faLightbulb
  },
  {
    name: "Curiosity Stream",
    url: "https://curiositystream.com/",
    category: "learning",
    description: "Documentary streaming service with educational content.",
    icon: faFilm
  },
  {
    name: "Future Timeline",
    url: "https://www.futuretimeline.net/",
    category: "learning",
    description: "Predictions and timeline of future technological developments.",
    icon: faRocket
  },
  {
    name: "Wait But Why",
    url: "https://waitbutwhy.com/",
    category: "learning",
    description: "Long-form articles explaining complex topics with stick figures.",
    icon: faLightbulb
  },
  {
    name: "Physics Simulations",
    url: "https://phet.colorado.edu/sims/html/",
    category: "learning",
    description: "Interactive physics and chemistry simulations.",
    icon: faAtom
  },
  {
    name: "MIT OpenCourseWare",
    url: "https://ocw.mit.edu/",
    category: "learning",
    description: "Free MIT course materials online.",
    icon: faBook
  },
  {
    name: "BigThink",
    url: "https://bigthink.com/",
    category: "learning",
    description: "Expert insights on science, philosophy, and culture.",
    icon: faBrain
  },
  {
    name: "Visual Capitalist",
    url: "https://www.visualcapitalist.com/",
    category: "learning",
    description: "Data-driven visual content about global trends.",
    icon: faNewspaper
  },
  {
    name: "Atlas Obscura",
    url: "https://www.atlasobscura.com/",
    category: "learning",
    description: "Discover the world's hidden wonders and unusual places.",
    icon: faCompass
  },
  {
    name: "Scale of Universe",
    url: "https://htwins.net/scale2/",
    category: "learning",
    description: "Interactive visualization of the scale of the universe.",
    icon: faAtom
  },

  // MORE TOOLS
  {
    name: "Photopea",
    url: "https://www.photopea.com/",
    category: "tools",
    description: "Advanced photo editor that works like Photoshop in your browser.",
    icon: faCamera
  },
  {
    name: "GIMP Online",
    url: "https://www.photopea.com/",
    category: "tools",
    description: "Free online photo editing with professional features.",
    icon: faCamera
  },
  {
    name: "Figma",
    url: "https://www.figma.com/",
    category: "tools",
    description: "Collaborative interface design and prototyping tool.",
    icon: faPalette
  },
  {
    name: "Carbon",
    url: "https://carbon.now.sh/",
    category: "tools",
    description: "Create beautiful images of your code snippets.",
    icon: faCode
  },
  {
    name: "Excalidraw",
    url: "https://excalidraw.com/",
    category: "tools",
    description: "Virtual collaborative whiteboard for sketching diagrams.",
    icon: faPencilAlt
  },
  {
    name: "RegExr",
    url: "https://regexr.com/",
    category: "tools",
    description: "Learn, build, and test regular expressions.",
    icon: faCode
  },
  {
    name: "JSON Formatter",
    url: "https://jsonformatter.curiousconcept.com/",
    category: "tools",
    description: "Format, validate, and beautify JSON data.",
    icon: faCode
  },
  {
    name: "Pastebin",
    url: "https://pastebin.com/",
    category: "tools",
    description: "Store and share text online with syntax highlighting.",
    icon: faCode
  },
  {
    name: "Smallpdf",
    url: "https://smallpdf.com/",
    category: "tools",
    description: "PDF tools for compression, conversion, and editing.",
    icon: faCalculator
  },
  {
    name: "Grammarly",
    url: "https://www.grammarly.com/",
    category: "tools",
    description: "AI-powered writing assistant for grammar and style.",
    icon: faFeatherAlt
  },
  {
    name: "Hemingway Editor",
    url: "https://hemingwayapp.com/",
    category: "tools",
    description: "Makes your writing bold and clear by highlighting issues.",
    icon: faFeatherAlt
  },
  {
    name: "WhatFont",
    url: "https://www.chengyinliu.com/whatfont.html",
    category: "tools",
    description: "Identify fonts on any webpage by hovering over text.",
    icon: faEye
  },

  // MORE WEIRD/FUN WEBSITES
  {
    name: "Bored Button",
    url: "https://www.boredbutton.com/",
    category: "weird",
    description: "Click the button and get taken to a random website to cure boredom.",
    icon: faRandom
  },
  {
    name: "Staggering Beauty",
    url: "http://www.staggeringbeauty.com/",
    category: "weird",
    description: "Wiggle the worm around. Be careful not to shake too much!",
    icon: faWorm
  },
  {
    name: "Chicken on a Raft",
    url: "http://chickenonaraft.com/",
    category: "weird",
    description: "A chicken... on a raft. That's really all there is to it.",
    icon: faFeather
  },
  {
    name: "Find the Invisible Cow",
    url: "https://findtheinvisiblecow.com/",
    category: "weird",
    description: "Use audio cues to find the invisible cow on the screen.",
    icon: faVolumeUp
  },
  {
    name: "Zombo.com",
    url: "http://zombo.com/",
    category: "weird",
    description: "The only limit is yourself. Welcome to Zombocom.",
    icon: faGhost
  },
  {
    name: "ASCII World",
    url: "http://www.asciiworld.com/",
    category: "weird",
    description: "Explore a world made entirely of ASCII text characters.",
    icon: faCode
  },
  {
    name: "Bouncing DVD Logo",
    url: "https://www.bouncingdvdlogo.com/",
    category: "weird",
    description: "Watch the DVD logo bounce around and hope it hits the corner.",
    icon: faFilm
  },
  {
    name: "Radiooooo",
    url: "https://radiooooo.com/",
    category: "weird",
    description: "Listen to music from any decade in any country.",
    icon: faMusic
  },
  {
    name: "Can't Not Tweet This",
    url: "http://cant-not-tweet-this.com/",
    category: "weird",
    description: "A button that you absolutely cannot not tweet.",
    icon: faHandPointer
  },
  {
    name: "Death Clock",
    url: "http://www.deathclock.com/",
    category: "weird",
    description: "Predicts your death date based on lifestyle choices.",
    icon: faCalculator
  },
  {
    name: "Nicolas Cage as Everyone",
    url: "http://www.niccageaseveryone.com/",
    category: "weird",
    description: "See Nicolas Cage's face on everyone in popular movies.",
    icon: faFilm
  },
  {
    name: "Is It Big?",
    url: "http://isitbig.org/",
    category: "weird",
    description: "Type anything and find out if it's big or not.",
    icon: faQuestionCircle
  },
  {
    name: "The Most Exclusive Website",
    url: "http://www.themostexclusivewebsite.com/",
    category: "weird",
    description: "Only one person can visit at a time. Will you get in?",
    icon: faExclamationTriangle
  },
  {
    name: "Procatinator",
    url: "https://prokrastinat.herokuapp.com/",
    category: "weird",
    description: "Productive procrastination with a cute cat timer.",
    icon: faCat
  },
  {
    name: "Cat Facts",
    url: "https://catfacts-api.appspot.com/",
    category: "weird",
    description: "Random facts about cats because the internet loves cats.",
    icon: faCat
  },
  {
    name: "Random Useless Fact",
    url: "http://uselessfacts.jsph.pl/",
    category: "weird",
    description: "Learn completely useless but interesting random facts.",
    icon: faLightbulb
  },
  {
    name: "Duck Duck Go !Bang",
    url: "https://duckduckgo.com/bang",
    category: "weird",
    description: "Search thousands of sites directly from DuckDuckGo.",
    icon: faRandom
  },
  {
    name: "Burrito Pop",
    url: "http://burritopop.com/",
    category: "weird",
    description: "Pop bubble wrap but with burritos instead of bubbles.",
    icon: faCarrot
  },
  {
    name: "Every Noise at Once",
    url: "http://everynoise.com/",
    category: "weird",
    description: "A scatter-plot of the musical genre-space.",
    icon: faMusic
  },
  {
    name: "Random Color",
    url: "http://randomcolour.com/",
    category: "weird",
    description: "Click to generate a random color and learn about it.",
    icon: faPalette
  }
]

export const getCategoryColor = (category: string) => {
  const colors = {
    creative: {
      bg: 'bg-purple-100',
      text: 'text-purple-600',
      badge: 'bg-purple-100 text-purple-800'
    },
    games: {
      bg: 'bg-green-100',
      text: 'text-green-600',
      badge: 'bg-green-100 text-green-800'
    },
    learning: {
      bg: 'bg-blue-100',
      text: 'text-blue-600',
      badge: 'bg-blue-100 text-blue-800'
    },
    tools: {
      bg: 'bg-yellow-100',
      text: 'text-yellow-600',
      badge: 'bg-yellow-100 text-yellow-800'
    },
    weird: {
      bg: 'bg-pink-100',
      text: 'text-pink-600',
      badge: 'bg-pink-100 text-pink-800'
    }
  }
  return colors[category as keyof typeof colors] || {
    bg: 'bg-gray-100',
    text: 'text-gray-600',
    badge: 'bg-gray-100 text-gray-800'
  }
}
