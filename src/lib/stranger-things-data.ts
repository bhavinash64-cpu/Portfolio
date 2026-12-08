import splashLogoImg from "@/assets/stranger-things/splash-logo.png";
import heroBikesImg from "@/assets/stranger-things/hero-bikes.png";
import aboutPosterImg from "@/assets/stranger-things/about-poster.png";
import dufferBrothersImg from "@/assets/stranger-things/duffer-brothers.png";
import upsideDownForestImg from "@/assets/stranger-things/upside-down-forest.png";
import navMaskImg from "@/assets/stranger-things/nav-mask.png";
import soundWaveSvg from "@/assets/stranger-things/sound-wave.svg";
import netflixTrailerBtnSvg from "@/assets/stranger-things/netflix-trailer-btn.svg";
import netflixIconSvg from "@/assets/stranger-things/netflix-icon.svg";
import scrollArrowSvg from "@/assets/stranger-things/scroll-arrow.svg";
import seasonsBgImg from "@/assets/stranger-things/seasons-bg.png";
import season1Img from "@/assets/stranger-things/season-1.png";
import season2Img from "@/assets/stranger-things/season-2.png";
import season3Img from "@/assets/stranger-things/season-3.png";
import season4Img from "@/assets/stranger-things/season-4.png";
import season5Img from "@/assets/stranger-things/season-5.png";
import charactersBgImg from "@/assets/stranger-things/characters-bg.png";
import characterMikeImg from "@/assets/stranger-things/character-mike.png";
import charactersSheetImg from "@/assets/stranger-things/characters-sheet.png";
import monstersBgImg from "@/assets/stranger-things/monsters-bg.png";
import monstersBottomBgImg from "@/assets/stranger-things/monsters-bottom-bg.png";
import monsterMindflayerImg from "@/assets/stranger-things/monster-mindflayer.png";
import monsterDemobatsImg from "@/assets/stranger-things/monster-demobats.png";
import monsterDemodogsImg from "@/assets/stranger-things/monster-demodogs.png";
import monsterVecnaImg from "@/assets/stranger-things/monster-vecna.png";

export type StrangerTab = "home" | "seasons" | "characters" | "monsters";

export const strangerAssets = {
  splashLogo: splashLogoImg,
  heroBikes: heroBikesImg,
  aboutPoster: aboutPosterImg,
  dufferBrothers: dufferBrothersImg,
  upsideDownForest: upsideDownForestImg,
  navMask: navMaskImg,
  soundWave: soundWaveSvg,
  netflixTrailerBtn: netflixTrailerBtnSvg,
  netflixIcon: netflixIconSvg,
  scrollArrow: scrollArrowSvg,
  seasonsBg: seasonsBgImg,
  charactersBg: charactersBgImg,
  monstersBg: monstersBgImg,
  monstersBottomBg: monstersBottomBgImg,
};

export const trailerUrl = "https://www.youtube.com/watch?v=kajCUhg36R0";

export interface SeasonEntry {
  number: number;
  title: string;
  episodes: number;
  year: string;
  rating: string;
  poster: string;
  posterCrop: { width: string; height: string; left: string; top: string };
  segments: { text: string; highlight?: boolean }[];
}

export const seasonsData: SeasonEntry[] = [
  {
    number: 1,
    title: "season 1",
    episodes: 8,
    year: "2016",
    rating: "8.6",
    poster: season1Img,
    posterCrop: { width: "134.32%", height: "128.38%", left: "-20%", top: "-9.46%" },
    segments: [
      { text: "Set in 1983 Indiana, " },
      { text: "Stranger Things", highlight: true },
      {
        text: ' Season 1 follows the disappearance of young Will Byers, who is abducted by a monster from a parallel dimension called the "Upside Down". His friends (Mike, Dustin, Lucas) find a psychokinetic girl named Eleven, while Will’s mother, Joyce, and Chief Hopper uncover a government conspiracy.',
      },
    ],
  },
  {
    number: 2,
    title: "season 2",
    episodes: 9,
    year: "2017",
    rating: "8.7",
    poster: season2Img,
    posterCrop: { width: "134.32%", height: "128.38%", left: "-20%", top: "-9.46%" },
    segments: [
      { text: "In " },
      { text: "Stranger Things", highlight: true },
      {
        text: ' Season 2 (1984), Will Byers suffers from PTSD and visions of a massive "Mind Flayer" shadow entity, which possesses him and acts as a spy for the Upside Down. Eleven hides with Hopper, eventually learning her past, while the group faces new, larger threats called "Demodogs".',
      },
    ],
  },
  {
    number: 3,
    title: "season 3",
    episodes: 8,
    year: "2019",
    rating: "8.9",
    poster: season3Img,
    posterCrop: { width: "131.69%", height: "128.38%", left: "-19.76%", top: "-9.46%" },
    segments: [
      { text: "Set in the summer of 1985, " },
      { text: "Stranger Things", highlight: true },
      {
        text: " Season 3 follows the kids navigating romance and the new Starcourt Mall while the Mind Flayer returns, possessing Billy to build an army. Russians open a new gate underneath the mall, leading to a final battle where Billy sacrifices himself, Eleven loses her powers, and Hopper appears to die sealing the portal.",
      },
    ],
  },
  {
    number: 4,
    title: "season 4",
    episodes: 9,
    year: "2022",
    rating: "8.6",
    poster: season4Img,
    posterCrop: { width: "131.69%", height: "126.67%", left: "-19.61%", top: "-9.33%" },
    segments: [
      { text: "Stranger Things", highlight: true },
      {
        text: ' Season 4 (1986) follows a split group fighting the psychic entity Vecna, who kills traumatized Hawkins teens to open gates to the Upside Down. Eleven regains her powers via Dr. Brenner to stop him, discovering Vecna is "One," the original lab subject. The season ends with a broken Hawkins, a comatose Max, and a partial merging of worlds.',
      },
    ],
  },
  {
    number: 5,
    title: "season 5",
    episodes: 8,
    year: "2025",
    rating: "9.0",
    poster: season5Img,
    posterCrop: { width: "131.69%", height: "125%", left: "-19.61%", top: "-7.89%" },
    segments: [
      { text: "Stranger Things", highlight: true },
      {
        text: " Season 5 (set in Nov. 1987) follows the Hawkins crew as they attempt to kill a hidden Vecna, with the town under military quarantine and Eleven pursued by the government. The final season revolves around fighting the Upside Down's influence, with Will playing a central role in overcoming the villain.",
      },
    ],
  },
];

export interface CharacterEntry {
  id: string;
  name: string;
  image: string;
  /** When null, the image fills the portrait card directly; otherwise it crops characters-sheet.png */
  sheetCrop: { width: string; height: string; left: string; top: string } | null;
  lines: string[];
}

export const charactersData: CharacterEntry[] = [
  {
    id: "mike",
    name: "Mike",
    image: characterMikeImg,
    sheetCrop: null,
    lines: [
      "Mike is the heart of the friend group and often acts as their leader.",
      "He is intelligent, loyal, and deeply cares about his friends.",
      "Mike forms a strong emotional bond with Eleven from the start.",
      "He is brave despite being young and often takes risky decisions.",
      "His optimism keeps the group united during tough times.",
      "Mike struggles with growing up and balancing emotions.",
      "He represents friendship and loyalty throughout the series.",
    ],
  },
  {
    id: "will",
    name: "Will",
    image: charactersSheetImg,
    sheetCrop: { width: "419.67%", height: "414.02%", left: "-108.61%", top: "-78.17%" },
    lines: [
      "Will is sensitive, kind, and deeply connected to the Upside Down.",
      "His disappearance starts the entire story of Stranger Things.",
      "He endures trauma but remains emotionally strong.",
      "Will often feels different and struggles to fit in.",
      "He has a deep bond with Mike and his friends.",
      "His artistic side shows through his drawings and paintings.",
      "Will represents innocence affected by supernatural forces.",
    ],
  },
  {
    id: "nancy",
    name: "Nancy",
    image: charactersSheetImg,
    sheetCrop: { width: "435.74%", height: "415.14%", left: "-220.75%", top: "-78.47%" },
    lines: [
      "Nancy is brave, smart, and highly determined.",
      "She evolves from a typical teen into a strong investigator.",
      "Nancy often takes charge in dangerous situations.",
      "She fights for truth and justice as a journalist.",
      "Her relationships shape her emotional journey.",
      "Nancy is skilled with weapons and strategy.",
      "She symbolizes courage and growth in the series.",
    ],
  },
  {
    id: "lucas",
    name: "Lucas",
    image: charactersSheetImg,
    sheetCrop: { width: "414.57%", height: "411.8%", left: "-309.87%", top: "-77.32%" },
    lines: [
      "Lucas is practical, cautious, and often skeptical.",
      "He questions risky decisions, balancing the group.",
      "Lucas is brave and protective of his friends.",
      "He grows more confident as the series progresses.",
      "His relationship with Max is important to his story.",
      "Lucas values logic and strategy in tough situations.",
      "He represents realism and grounded thinking in the group.",
    ],
  },
  {
    id: "eleven",
    name: "Eleven",
    image: charactersSheetImg,
    sheetCrop: { width: "412.9%", height: "407.43%", left: "-4.03%", top: "-178.51%" },
    lines: [
      "Eleven is a powerful girl with telekinetic abilities.",
      "She escaped from a secret lab where she was experimented on.",
      "Despite her strength, she is emotionally vulnerable.",
      "She learns about friendship, love, and normal life.",
      "Her bond with Mike is central to her journey.",
      "Eleven often sacrifices herself to protect others.",
      "She represents power combined with humanity and growth.",
    ],
  },
  {
    id: "max",
    name: "Max",
    image: charactersSheetImg,
    sheetCrop: { width: "432.07%", height: "408.51%", left: "-113.44%", top: "-179.38%" },
    lines: [
      "Max is confident, independent, and strong-willed.",
      "She joins the group later but quickly becomes important.",
      "Max struggles with trauma, especially involving Billy.",
      "Her emotional depth is shown strongly in later seasons.",
      "She has a close bond with Lucas and Eleven.",
      "Max uses music as a way to cope with fear.",
      "She represents resilience and emotional strength.",
    ],
  },
  {
    id: "dustin",
    name: "Dustin",
    image: charactersSheetImg,
    sheetCrop: { width: "433.9%", height: "411.8%", left: "-219.59%", top: "-180.9%" },
    lines: [
      "Dustin is funny, smart, and full of curiosity.",
      "He provides comic relief but is also very intelligent.",
      "Dustin loves science and discovering new things.",
      "His friendship with Steve is a fan favorite.",
      "He often finds creative solutions to problems.",
      "Dustin is loyal and caring toward his friends.",
      "He represents humor and intelligence combined.",
    ],
  },
  {
    id: "steve",
    name: "Steve",
    image: charactersSheetImg,
    sheetCrop: { width: "416.26%", height: "407.43%", left: "-311.38%", top: "-178.51%" },
    lines: [
      "Steve starts as a popular high school student.",
      "He grows into a caring and responsible protector.",
      "Known as the “babysitter,” he protects the kids.",
      "Steve is brave and surprisingly selfless.",
      "His friendship with Dustin is iconic.",
      "He uses humor even in dangerous situations.",
      "Steve represents character growth and redemption.",
    ],
  },
  {
    id: "robin",
    name: "Robin",
    image: charactersSheetImg,
    sheetCrop: { width: "419.67%", height: "396.9%", left: "-4.54%", top: "-274.05%" },
    lines: [
      "Robin is witty, intelligent, and quick-thinking.",
      "She works with Steve and becomes his best friend.",
      "Robin is known for her sarcastic humor.",
      "She is brave despite her nervous personality.",
      "Her honesty makes her relatable and unique.",
      "Robin plays a key role in solving mysteries.",
      "She represents intelligence and authenticity.",
    ],
  },
  {
    id: "hopper",
    name: "Hopper",
    image: charactersSheetImg,
    sheetCrop: { width: "426.67%", height: "394.86%", left: "-111.25%", top: "-272.24%" },
    lines: [
      "Hopper is the tough but caring police chief.",
      "He protects Hawkins and acts as a father figure.",
      "Hopper has a troubled past but a strong heart.",
      "His bond with Eleven is deeply emotional.",
      "He is brave, stubborn, and willing to sacrifice.",
      "Hopper often hides his pain behind anger.",
      "He represents protection and redemption.",
    ],
  },
  {
    id: "joyce",
    name: "Joyce",
    image: charactersSheetImg,
    sheetCrop: { width: "423.14%", height: "394.86%", left: "-212.81%", top: "-272.24%" },
    lines: [
      "Joyce is a fiercely protective and loving mother.",
      "She never gives up on finding and saving Will.",
      "Joyce is emotional but incredibly strong.",
      "She trusts her instincts even when others doubt her.",
      "Her determination drives many key events.",
      "Joyce shows courage in the face of fear.",
      "She represents unconditional love and persistence.",
    ],
  },
  {
    id: "billy",
    name: "Billy",
    image: charactersSheetImg,
    sheetCrop: { width: "421.4%", height: "400%", left: "-315.77%", top: "-276.45%" },
    lines: [
      "Billy is aggressive, rebellious, and complex.",
      "He has a troubled past and abusive upbringing.",
      "Billy often acts as an antagonist early on.",
      "His character shows layers of pain and anger.",
      "He becomes controlled by the Mind Flayer.",
      "Billy redeems himself through a final sacrifice.",
      "He represents inner conflict and redemption.",
    ],
  },
];

export interface MonsterEntry {
  id: string;
  name: string;
  searchUrl: string;
  image: string;
  align: "right" | "left";
  crop: { width: string; height: string; left: string; top: string };
  paragraphs: string[];
}

export const monstersData: MonsterEntry[] = [
  {
    id: "mind-flayer",
    name: "The Mind Flayer",
    searchUrl: "https://www.google.com/search?q=The+Mind+Flayer+%2F+Shadow+Monster+Stranger+Things",
    image: monsterMindflayerImg,
    align: "right",
    crop: { width: "359%", height: "420%", left: "-134.8%", top: "-107.4%" },
    paragraphs: [
      "A massive, terrifying entity composed of dark particles and smoke, appearing as a giant spider-like creature when it enters the physical world.",
      'Abilities: It controls the hive mind of the Upside Down, possessing humans (the "Flayed") and animals to expand its influence.',
    ],
  },
  {
    id: "demobat",
    name: "The Demobat",
    searchUrl: "https://www.google.com/search?q=Demobats+Stranger+Things",
    image: monsterDemobatsImg,
    align: "left",
    crop: { width: "359%", height: "420%", left: "-134.8%", top: "-107.4%" },
    paragraphs: [
      "Small, reptilian creatures with leathery wings, sharp teeth, and long, vicious tails, resembling mutated bats.",
      "Abilities: They fly in large swarms, acting as surveillance and defensive guards for Vecna.",
    ],
  },
  {
    id: "demodog",
    name: "The Demodog",
    searchUrl: "https://www.google.com/search?q=Demodogs+Stranger+Things",
    image: monsterDemodogsImg,
    align: "right",
    crop: { width: "359%", height: "420%", left: "-134.8%", top: "-107.4%" },
    paragraphs: [
      'The juvenile or "teenage" stage of a Demogorgon, which crawls on all fours and behaves like a rabid, reptilian dog.',
      "Abilities: They are extremely fast, aggressive, and hunt in packs to swarm victims.",
      'Origin: Dustin famously names one "Dart," documenting its growth from a slimy slug into a lethal predator.',
    ],
  },
  {
    id: "vecna",
    name: "VECNA",
    searchUrl: "https://www.google.com/search?q=vecna+stranger+things",
    image: monsterVecnaImg,
    align: "left",
    crop: { width: "359%", height: "420%", left: "-134.8%", top: "-107.4%" },
    paragraphs: [
      "Formerly Henry Creel (001), he is a vengeful human with mental powers, twisted by the Upside Down into a humanoid creature with vine-like skin, no nose, and a claw-like left hand. He is intelligent and strategic, using the hive mind to control the Upside Down's creatures.",
    ],
  },
];
