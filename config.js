// Edit words inside "quotes". Keep the quotes and commas.
const CONFIG = {
  // SECTION 1: GENERAL SETTINGS
  general: {
    recipient: "noobs",          // her name; use {to} in any message
    sender: "Me",              // your name; use {from} in any message
    envelopeTitle: "For Atilia.",
    envelopeNote: "A little letter before the year begins.",
    particles: true,           // floating dust: true / false
    animations: true,          // false turns off all movement
    paperSound: false          // soft rustle on page turns
  },
  // SECTION 2: PASSWORD SETTINGS (not real security, see README)
  password: {
    value: "230507",             // capitals are ignored
    hint: "skill issue",   // "" hides it
    wrong: ["brooo", "serious aa", "k"]
  },
  // SECTION 3: BACKGROUND MUSIC
  music: { file: "assets/music.mp3", volume: 0.3, loop: true,
    startOn: "open",           // "open" (envelope) or "unlock" (password)
    fadeSeconds: 2 },
  // SECTION 4: MESSAGE CARDS (reorder, add or delete whole { } blocks)
  // Optional: image: "assets/images/photo.jpg", effect: "confetti"
  // type: "hidden" = three emojis, "reaction" = koala/pig, "reveal" = prank (keep last)
  cards: [
    { id: "intro", emoji: "✉️", heading: "Hi…", text: ["I know", "you said that we don't have to be friend like before"] },
      { id: "ack", heading: "Tapii", text: ["There are a few things I wanted to say before the new year begins.", "okay?"] },
    { id: "rules", emoji: "👀", heading: "Before you continue…", text: ["Please read all cardd.", "Boleh baca each card sekali je then its going to be deleted.", "So don’t swipe too quickly tau."] },
    { id: "wish", emoji: "🎆", effect: "confetti", heading: "Happy New Year!", text: ["I hope 2027 brings you happiness and everything you’ve been working towards:)"] },
    { id: "back", heading: "Looking back", text: ["A lot has happened.", "There are things I wish had gone differently, and things I wish I had handled better."] },
    { id: "thanks", heading: "Thank you", text: ["Despite everything, I’m still grateful that I got to know you.", "Thank you for all conversations and random moments."] },
      { id: "intent", heading: "┌　·⊐ ┌ ∨ ∨　＜  ask form 3?", text: ["I’m not expecting everything to immediately go back to how it was before. But I genuinely want to be friend with you again."] },
    { id: "secrets", type: "hidden", heading: "Before you continue…", text: ["I have three little things for you."] },
    { id: "answer", type: "reaction", heading: "One little question", text: ["If you don’t mind: Boleh aku send macam ni lagi?"] },
    { id: "wishes", heading: "Whatever your answer", text: ["I hope 2027 will be a wonderful year for you.", "Take care of yourself, okay?", "Happy New Year, once again."] },
    { id: "prank", type: "reveal" }
  ],
  // SECTION 5: HIDDEN EMOJI MESSAGES
  hidden: [
    { emoji: "🌙", label: "", message: "I hope this year is kinder to you and brings you closer to everything you wish for." },
    { emoji: "🧸", label: "", message: "Some of our random conversations still make me smile. I’m glad those moments happened." },
    { emoji: "💌", label: "Something I never said", message: "There are things I never properly expressed. But I’m genuinely grateful that I got to know you." }
  ],
  // SECTION 6: REACTION SETTINGS
  reactions: [
    { emoji: "🐨", label: "Boleh", reply: ["Serious ehh", ":)"], confetti: true },
    { emoji: ":(", label: "Takleh.", reply: ["K", "later aku send another one :^"] }
  ],
  // SECTION 7: FINAL PRANK REVEAL
  reveal: { heading: "JAPP.",
    text: ["Noob", "Boleh je baca lagii"],
    button: "Read again",
    lockedMessage: "takleh baca dah",
    remember: true },          // stays unlocked on her device
  // SECTION 8: CONTACT AND RESPONSE SETTINGS
  response: {
    method: "none",            // "none", "whatsapp" or "form"
    phone: "",                 // country code + number, digits only
    endpoint: ""               // e.g. your Formspree URL
  }
};
