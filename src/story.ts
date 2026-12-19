/* Personal details live in this file.
   The layout is built. Names, jokes, photographs, and clues
   get filled in when they arrive. Do not invent shared memories. */

export const story = {
  herName: "Abbie MacLeod",
  yourName: "Eve",
  signoff: "Eve",
  title: "Murder at Midnight",
  subtitle: "The curious case of the twentieth birthday",
  manor: "Blackwood Manor",
};

export const invitation = [
  "You are cordially invited to a private celebration at Blackwood Manor.",
  "Your attendance is expected.",
  "Your departure is not guaranteed.",
  "Dress code: Suspiciously elegant.",
  "Arrive before midnight.",
];

export const recording = `Abbie.

If you are hearing this, you are already inside. Do not try the doors. They have made their decision.

There has been a murder. I am not going to tell you who. Your birthday has been compromised. The manor would like you to treat that as a clerical matter. It is not.

Twenty candles are missing from the cake. Find them if you want the lights back. Find out what happened if you want the truth. I suspect you will insist on both.

The people in this house have statements. Most of them are useless. One of them is lying, and I am not yet prepared to say which.

I will call again.

— Eve`;

export type Suspect = {
  id: string;
  name: string;
  mark: string;
  line: string;
  note: string;
};

export const suspects: Suspect[] = [
  { id: "duchess", name: "The Duchess", mark: "D", line: "Arrogant, elegant, and extremely dramatic.", note: "You are underdressed for a murder." },
  { id: "professor", name: "The Professor", mark: "P", line: "Convinced she is intellectually superior to everyone.", note: "Your method is quaint. I have already said this." },
  { id: "twin", name: "The Evil Twin", mark: "ET", line: "Suspiciously similar to the victim.", note: "We have the same face. Allegedly." },
  { id: "butler", name: "The Butler", mark: "B", line: "Knows everything and parts with none of it.", note: "I know the question. I have decided not to enjoy it." },
  { id: "inspector", name: "The Inspector", mark: "I", line: "Incompetent, and already certain.", note: "I have solved it. I am wrong, but I have solved it." },
  { id: "boyfriend", name: "The Boyfriend", mark: "E", line: "Helpful, mysterious, and suspiciously well-informed.", note: "I arrived before you. I am not explaining that yet." },
];

export const hints = [
  "Start with whoever is pretending to work the front desk.",
  "Locked is not the same as empty. The forbidden door is the only one that means it.",
  "The candles are a count, not a decoration. There are twenty of them, somewhere.",
];

export const achievements = [
  { id: "curious", name: "Suspiciously Curious", text: "Touch fifty things that did not need touching." },
  { id: "idle", name: "Professional Procrastinator", text: "Spend five minutes doing absolutely nothing." },
  { id: "narcissist", name: "Narcissist", text: "Examine every portrait, once the portraits have faces." },
  { id: "incompetent", name: "Criminally Incompetent", text: "Three wrong accusations. The board is not ready to accept one." },
  { id: "thorough", name: "Unnecessarily Thorough", text: "Every hidden compartment, when the compartments are built." },
  { id: "real", name: "The Real Detective", text: "Finish the investigation without hints." },
];

export type Hotspot = {
  id: string;
  label: string;
  x: number;
  y: number;
  w: number;
  h: number;
  prop: string;
  title: string;
  text: string;
  marquee?: string;
};

export type Room = {
  id: string;
  floor: "second" | "ground" | "basement";
  name: string;
  locked?: boolean;
  lockText?: string;
  intro: string;
  hotspots: Hotspot[];
};

export const rooms: Room[] = [
  {
    id: "library",
    floor: "second",
    name: "Secret Library",
    intro: "The library has already decided you are going to touch the books. A crossword is laid out on the desk. The clues have not been written.",
    hotspots: [
      { id: "shelves", label: "The shelves", x: 14, y: 12, w: 26, h: 46, prop: "shelves", title: "Old books", text: "One spine is blank on purpose. Another is titled On Not Leaving. The rest are too proud to be read by you." },
      { id: "portrait", label: "The portrait", x: 46, y: 10, w: 16, h: 28, prop: "frame", title: "A painted guest", text: "The plaque is empty. The eyes are only paint. You check a second time, which the portrait seems to expect." },
      { id: "globe", label: "The globe", x: 70, y: 36, w: 16, h: 24, prop: "globe", title: "A globe", text: "It has been turned to nowhere in particular. A fingerprint, not yours, sits on the ocean." },
      { id: "fire", label: "The fireplace", x: 48, y: 46, w: 22, h: 24, prop: "fire", title: "A low fire", text: "The fire is doing the minimum. Something used to be burned here. The grate is innocent about it." },
      { id: "desk", label: "The crossword", x: 18, y: 64, w: 30, h: 18, prop: "folder", title: "An empty grid", text: "The squares are ruled. The clues are not. They are meant to be hers, and they have not arrived." },
      { id: "drawer", label: "A drawer", x: 54, y: 68, w: 16, h: 14, prop: "drawer", title: "The desk drawer", text: "A letter will live here. Tonight the drawer is empty, and it knows it." },
    ],
  },
  {
    id: "studio",
    floor: "second",
    name: "Recording Studio",
    intro: "A red light is on. Nobody is performing. The tapes are labeled, and then the labels are crossed out.",
    hotspots: [
      { id: "mic", label: "The microphone", x: 38, y: 22, w: 16, h: 40, prop: "mic", title: "An open microphone", text: "It is live, unfortunately. Your breathing sounds like evidence." },
      { id: "phones", label: "Headphones", x: 16, y: 38, w: 16, h: 18, prop: "phones", title: "A pair of headphones", text: "Hiss, and under it a conversation you are not allowed to hear yet. One of them is about to contradict an alibi." },
      { id: "reels", label: "The tapes", x: 62, y: 30, w: 24, h: 26, prop: "reels", title: "Suspicious audio", text: "One reel says ALIBI. The word is struck through. Another says BIRTHDAY, which nobody has explained." },
      { id: "window", label: "The window", x: 74, y: 8, w: 16, h: 16, prop: "window", title: "Rain on the glass", text: "The storm is still doing its job. The manor prefers it that way." },
      { id: "prompt", label: "The prompt stand", x: 20, y: 66, w: 24, h: 16, prop: "folder", title: "A blank stand", text: "This is where the seven questions will be. The rare answers are worth more. The questions themselves are not on the page yet." },
    ],
  },
  {
    id: "crypto",
    floor: "second",
    name: "Cryptography Office",
    intro: "Someone left the intelligence work half-finished, which is either a trap or a personality.",
    hotspots: [
      { id: "word", label: "A five-letter file", x: 16, y: 20, w: 18, h: 18, prop: "folder", title: "Word", text: "Five letters, personally significant. The word has not been chosen. The folder is offended by the delay." },
      { id: "wall", label: "Sixteen words", x: 38, y: 18, w: 18, h: 20, prop: "folder", title: "Connections", text: "Sixteen words, four private categories. The slots are drawn. The life they refer to is not filed yet." },
      { id: "typewriter", label: "The typewriter", x: 16, y: 52, w: 30, h: 22, prop: "typewriter", title: "A typewriter", text: "A sheet is rolled in. It reads: IF YOU ARE READING THIS, YOU ARE ALREADY A PROBLEM. Then it stops." },
      { id: "safe", label: "The file safe", x: 68, y: 36, w: 18, h: 32, prop: "safe", title: "A confidential file", text: "The safe wants both games before it will give up a decoded message. Tonight it will not even hum." },
    ],
  },
  {
    id: "forbidden",
    floor: "second",
    name: "Forbidden Room",
    locked: true,
    lockText: "The door has been locked since before you arrived. It wants eighteen candles and every piece of evidence. It is not interested in negotiation.",
    intro: "",
    hotspots: [],
  },
  {
    id: "reception",
    floor: "ground",
    name: "Reception Hall",
    intro: "The receptionist looks up as if you are a stain. Identification, he says, and then he cannot find the questions.",
    hotspots: [
      { id: "portrait", label: "An empty frame", x: 14, y: 12, w: 16, h: 30, prop: "frame", title: "Reserved", text: "The frame is waiting for an embarrassing photograph. The plaque already says SUBJECT, which is rude, and accurate." },
      { id: "bell", label: "The desk bell", x: 30, y: 48, w: 12, h: 14, prop: "bell", title: "The receptionist", text: "He refuses to let you investigate until you prove you are you. The form is personal. He has not written it. He suggests this is your fault." },
      { id: "form", label: "The questionnaire", x: 46, y: 58, w: 18, h: 16, prop: "folder", title: "Official questions", text: "A blank form. Excuses, weaknesses, photographs, crimes against judgment. None of the actual questions are on the paper yet." },
      { id: "book", label: "The guest book", x: 66, y: 60, w: 16, h: 16, prop: "book", title: "The guest list", text: "He closes it with professional contempt. The list is a reward, he says, for people who have survived the form." },
      { id: "clock", label: "The clock", x: 74, y: 16, w: 14, h: 24, prop: "clock", title: "A clock running backward", text: "Midnight is being postponed by machinery. It will not work, but the clock is committed." },
      { id: "window", label: "The tall window", x: 46, y: 8, w: 18, h: 18, prop: "window", title: "The drive", text: "Rain, gravel, and no car leaving. The doors meant what they said." },
    ],
  },
  {
    id: "drawing",
    floor: "ground",
    name: "Royal Drawing Room",
    intro: "Velvet, antiques, and a chessboard whose pieces are standing in for photographs that are not here.",
    hotspots: [
      { id: "chess", label: "The chessboard", x: 18, y: 48, w: 34, h: 28, prop: "chess", title: "A short game", text: "The king was meant to be royalty. The pawns were meant to be childhood. Tonight every piece is only wood, waiting for a face. A puzzle can stand in for the match." },
      { id: "duchess", label: "The Duchess", x: 72, y: 28, w: 16, h: 36, prop: "figure", title: "The Duchess", text: "She does not stand when you enter. “You are underdressed for a murder,” she says, and returns to a drink she is not enjoying." },
      { id: "mirror", label: "The mirror", x: 58, y: 12, w: 14, h: 30, prop: "mirror", title: "A dishonest mirror", text: "For a moment the glass shows a younger silhouette. It does not explain itself, and it will not do it again on command." },
      { id: "radio", label: "The radio", x: 40, y: 66, w: 16, h: 14, prop: "radio", title: "A radio", text: "A song is trying to arrive. The station has not been chosen. The dial ticks backward with the clocks." },
      { id: "curtains", label: "The curtains", x: 14, y: 8, w: 12, h: 36, prop: "curtains", title: "Velvet", text: "Heavy enough to hide a person, a camera, or a poor decision. Tonight they are only curtains, which is almost a disappointment." },
    ],
  },
  {
    id: "interrogation",
    floor: "ground",
    name: "Interrogation Room",
    intro: "One bulb. One chair. One man who has already decided your questions are beneath him.",
    hotspots: [
      { id: "bulb", label: "The bulb", x: 42, y: 4, w: 12, h: 16, prop: "bulb", title: "A single bulb", text: "It swings although nobody touched it. The room enjoys a cheap effect." },
      { id: "butler", label: "The witness", x: 34, y: 26, w: 18, h: 36, prop: "figure", title: "The Butler", text: "“I know which question you are about to ask,” he says. “I have decided not to enjoy it. The tasks are not in the room. Sit down anyway.”" },
      { id: "list", label: "His list", x: 16, y: 62, w: 26, h: 18, prop: "folder", title: "Ridiculous tasks", text: "Identity. A running button. A tiny hiding person. Photographs and absurd captions. A stamp. A lie detector. Fifteen seconds of nothing. The list is here. The tasks are not." },
      { id: "chair", label: "The chair", x: 62, y: 50, w: 16, h: 26, prop: "chair", title: "Your chair", text: "It is bolted down, which says more about the previous guest than about you." },
    ],
  },
  {
    id: "forensics",
    floor: "basement",
    name: "Forensics Laboratory",
    intro: "The basement smells like fixer and someone else's certainty. The evidence is laid out. The comparisons are not.",
    hotspots: [
      { id: "photos", label: "Scene photographs", x: 14, y: 16, w: 24, h: 28, prop: "photos", title: "The scene", text: "Corners of rooms, a cake with no candles, a door you are not allowed to open. Nothing here names the victim. That absence looks arranged." },
      { id: "prints", label: "Fingerprints", x: 44, y: 16, w: 18, h: 26, prop: "print", title: "Prints", text: "Two of them match. A third has been wiped and then, helpfully, put back wrong. Someone is editing the investigation." },
      { id: "shreds", label: "Shredded paper", x: 68, y: 18, w: 20, h: 26, prop: "shreds", title: "A document in strips", text: "The strips are a reconstruction waiting to happen. The words you can see are TIMES and TWENTY. The rest is confetti with intentions." },
      { id: "hand", label: "Handwriting", x: 16, y: 58, w: 26, h: 18, prop: "folder", title: "Two hands", text: "The same sentence, twice. One of the writers was in a hurry to be the other one." },
      { id: "uv", label: "Ultraviolet lamp", x: 52, y: 56, w: 20, h: 22, prop: "uv", title: "A hidden message", text: "You switch it on. The paper stays blank. The lamp works. The message has not been written in yet." },
    ],
  },
  {
    id: "cloning",
    floor: "basement",
    name: "Cloning Laboratory",
    intro: "Someone has been making versions. The frames are numbered. The faces have not been supplied, which the machine does not consider an obstacle.",
    hotspots: [
      { id: "frames", label: "The wall of versions", x: 12, y: 10, w: 74, h: 34, prop: "frames", title: "Classified faces", text: "Two, four, eight, and upward: baby, childhood, embarrassment, anger, a professor, royalty, a twin, a criminal, an ultimate. The frames are empty. The labels are already too sure of themselves." },
      { id: "machine", label: "The machine", x: 28, y: 52, w: 30, h: 28, prop: "machine", title: "Unauthorized equipment", text: "It hums in a key that suggests paperwork. Reaching the last frame is supposed to unlock a report. The report is currently a blank sheet with a stamp that says DUPLICATE." },
      { id: "file", label: "The experiment file", x: 66, y: 58, w: 18, h: 18, prop: "folder", title: "Identity duplication", text: "A cover page. No body. The subject line is her name, and then a question mark someone tried to erase." },
    ],
  },
  {
    id: "arcade",
    floor: "basement",
    name: "Abandoned Arcade",
    intro: "The machines wake up as if they have been waiting, which is worse than if they had been dead.",
    hotspots: [
      { id: "flight", label: "Flight", x: 12, y: 28, w: 14, h: 42, prop: "cabinet", marquee: "FLIGHT", title: "The first cabinet", text: "The screen wants a face to fly through a house. The glass stays dark." },
      { id: "chase", label: "The chase", x: 28, y: 24, w: 14, h: 46, prop: "cabinet", marquee: "CHASE", title: "The second cabinet", text: "Something is supposed to run from other versions of itself. The joystick is cold." },
      { id: "pairs", label: "Pairs", x: 44, y: 28, w: 14, h: 42, prop: "cabinet", marquee: "PAIRS", title: "The third cabinet", text: "A matching game, for photographs that would rather not be matched. The cards are face down, permanently, for now." },
      { id: "sudden", label: "Sudden", x: 60, y: 26, w: 14, h: 44, prop: "cabinet", marquee: "SUDDEN", title: "The fourth cabinet", text: "Figures pop up and expect to be caught. None of them have arrived. The mallet is missing, which is a mercy." },
      { id: "escape", label: "The escape", x: 76, y: 30, w: 14, h: 40, prop: "cabinet", marquee: "ESCAPE", title: "The fifth cabinet", text: "A way through the manor, collecting what was left behind. The pixel stairs lead into a screen that has not been switched on." },
    ],
  },
];

export const floors = [
  { id: "second", label: "Second floor", rooms: ["library", "studio", "crypto", "forbidden"] },
  { id: "ground", label: "Ground floor", rooms: ["reception", "drawing", "interrogation"] },
  { id: "basement", label: "Basement", rooms: ["forensics", "cloning", "arcade"] },
] as const;

export function roomById(id: string) {
  return rooms.find((room) => room.id === id) || null;
}

export const welcomeSlip = {
  title: "Blackwood Manor",
  text: "You are in. The doors have locked behind you. Most of the rooms will let you look. The forbidden door will not. Twenty candles are missing, and so is a name.",
};
