const moodStyleMap = {
  "7ffcb7ce-00ec-4bdc-82cd-45a8889e43ff": { happy: 0, angry: 6, sexy: 4, whisper: 36, normal: 2 },
  "388f246b-8c41-4ac1-8e2d-5d79f3ff56d9": { happy: 1, angry: 7, sexy: 5, sad: 76, tired: 75, whisper: 22, normal: 3 },
  "35b2c544-660e-401e-b503-0e14c635303a": { normal: 8 },
  "3474ee95-c274-47f9-aa1a-8322163d96f1": { normal: 10 },
  "b1a81618-b27b-40d2-b0ea-27a9ad408c4b": { queen: 65, normal: 9 },
  "c30dc15a-0992-4f8d-8bb8-ad3b314e6a6f": { happy: 39, angry: 40, sad: 41, normal: 11 },
  "e5020595-5c5d-4e87-b849-270a518d0dcf": { happy: 32, scared: 33, angry: 34, sad: 35, normal: 12 },
  "4f51116a-d9ee-4516-925d-21f183e2afad": { passionate: 81, angry: 82, happy: 83, calm: 84, sad: 85, whisper: 86, normal: 13 },
  "481fb609-6446-4870-9f46-90c4dd623403": { happy: 15, angry: 18, sexy: 17, whisper: 19, normal: 16 },
  "9f3ee141-26ad-437e-97bd-d22298d02ad2": { sexy: 66, sad: 77, angry: 78, happy: 79, relaxed: 80, normal: 20 },
  "67d5d8da-acd7-4207-bb10-b5542d3a663b": { happy: 24, sad: 25, crying: 26, normal: 23 },
  "0f56c2f2-644c-49c9-8989-94e11f7129d0": { human: 27, plushie: 28, angry: 87, demon: 88 },
  "044830d2-f23b-44d6-ac0d-b5d733caa900": { announce: 30, story: 31, normal: 29 },
  "0693554c-338e-4790-8982-b9c6d476dc69": { form2: 44, loli: 45, normal: 43 },
  "882a636f-3bac-431a-966d-c5e6bba9f949": { relaxed: 48, scared: 49, whisper: 50, normal: 47 },
  "00a5c10c-d3bd-459f-83fd-43180b521a44": { calm: 56, happy: 57, strong: 110, tired: 111, normal: 55 },
  "c20a2254-0349-4470-9fc8-e5c0f8cf3404": { calm: 59, shy: 60, strong: 112, normal: 58 },
  "1f18ffc3-47ea-4ce0-9829-0576d03a7ec8": { surprised: 62, scared: 63, tired: 64, normal: 61 },
  "287aa49f-e56b-4530-a469-855776c84a8d": { energetic: 70, whisper: 71, cute: 72, boy: 73, normal: 69 },
  "0156da66-4300-474a-a398-49eb2e8dd853": { lowbp: 91, awake: 92, live: 93, normal: 90 },
  "4614a7de-9829-465d-9791-97eb8a5f9b86": { angry: 95, whisper: 96, scared: 97, despair: 98, normal: 94 },
  "3b91e034-e028-4acb-a08d-fbdcd207ea63": { serious: 101, normal: 99 },
  "462cd6b4-c088-42b0-b357-3816e24f112e": { happy: 103, sad: 104, whisper: 105, tsukumo: 106, normal: 102 },
  "3be49e15-34bb-48a0-9e2f-9b80c96e9905": { strong: 114, weak: 115, lazy: 116, whisper: 117, normal: 113 },
  "d3be2066-205b-47f6-8818-1d93a9ca9cef": { happy: 119, sad: 120, annoyed: 121, normal: 118 },
  "aca7de06-9ff9-49a3-9f08-9d3bc19689e5": { angry: 123, sad: 124, whisper: 125, normal: 122 },
};

export const voiceSpeakers = [
  { uuid: "7ffcb7ce-00ec-4bdc-82cd-45a8889e43ff", name: "Shikoku Metan", nameJp: "四国めたん" },
  { uuid: "388f246b-8c41-4ac1-8e2d-5d79f3ff56d9", name: "Zundamon", nameJp: "ずんだもん" },
  { uuid: "35b2c544-660e-401e-b503-0e14c635303a", name: "Kasukabe Tsumugi", nameJp: "春日部つむぎ" },
  { uuid: "3474ee95-c274-47f9-aa1a-8322163d96f1", name: "Amebare Hau", nameJp: "雨晴はう" },
  { uuid: "b1a81618-b27b-40d2-b0ea-27a9ad408c4b", name: "Namine Ritsu", nameJp: "波音リツ" },
  { uuid: "481fb609-6446-4870-9f46-90c4dd623403", name: "Kyushu Sora", nameJp: "九州そら" },
  { uuid: "9f3ee141-26ad-437e-97bd-d22298d02ad2", name: "Mochiko-san", nameJp: "もち子さん" },
  { uuid: "67d5d8da-acd7-4207-bb10-b5542d3a663b", name: "WhiteCUL", nameJp: "WhiteCUL" },
  { uuid: "0693554c-338e-4790-8982-b9c6d476dc69", name: "Ouka Miko", nameJp: "櫻歌ミコ" },
  { uuid: "882a636f-3bac-431a-966d-c5e6bba9f949", name: "Nurse Robo Type T", nameJp: "ナースロボ＿タイプＴ" },
  { uuid: "00a5c10c-d3bd-459f-83fd-43180b521a44", name: "Nekoshi Alu", nameJp: "猫使アル" },
  { uuid: "c20a2254-0349-4470-9fc8-e5c0f8cf3404", name: "Nekoshi Bi", nameJp: "猫使ビィ" },
  { uuid: "1f18ffc3-47ea-4ce0-9829-0576d03a7ec8", name: "Chuugoku Usagi", nameJp: "中国うさぎ" },
  { uuid: "287aa49f-e56b-4530-a469-855776c84a8d", name: "Manbetsu Hanamaru", nameJp: "満別花丸" },
  { uuid: "0156da66-4300-474a-a398-49eb2e8dd853", name: "Zonko", nameJp: "ぞん子" },
  { uuid: "4614a7de-9829-465d-9791-97eb8a5f9b86", name: "Chubu Tsurugi", nameJp: "中部つるぎ" },
  { uuid: "3be49e15-34bb-48a0-9e2f-9b80c96e9905", name: "Ankomon", nameJp: "あんこもん" },
  { uuid: "d3be2066-205b-47f6-8818-1d93a9ca9cef", name: "Yogatari Tobari", nameJp: "夜語トバリ" },
  { uuid: "aca7de06-9ff9-49a3-9f08-9d3bc19689e5", name: "Gyoki Mitama", nameJp: "暁記ミタマ" },
  { uuid: "462cd6b4-c088-42b0-b357-3816e24f112e", name: "Yuurei-chan", nameJp: "ユーレイちゃん" },
  { uuid: "3b91e034-e028-4acb-a08d-fbdcd207ea63", name: "Rito", nameJp: "離途" },
  { uuid: "c30dc15a-0992-4f8d-8bb8-ad3b314e6a6f", name: "Kurono Takehiro", nameJp: "玄野武宏" },
  { uuid: "e5020595-5c5d-4e87-b849-270a518d0dcf", name: "Shirakami Kotaro", nameJp: "白上虎太郎" },
  { uuid: "4f51116a-d9ee-4516-925d-21f183e2afad", name: "Aoyama Ryusei", nameJp: "青山龍星" },
  { uuid: "0f56c2f2-644c-49c9-8989-94e11f7129d0", name: "Goki", nameJp: "後鬼" },
  { uuid: "044830d2-f23b-44d6-ac0d-b5d733caa900", name: "No.7", nameJp: "No.7" },
];

export const styleLabels = {
  0: "Sweet", 1: "Sweet", 2: "Normal", 3: "Normal",
  4: "Sexy", 5: "Sexy", 6: "Tsundere", 7: "Tsundere",
  8: "Normal", 9: "Normal", 10: "Normal", 11: "Normal",
  12: "Normal", 13: "Normal", 15: "Happy", 16: "Normal",
  17: "Sexy", 18: "Angry", 19: "Whisper", 20: "Normal",
  22: "Whisper", 23: "Normal", 24: "Happy", 25: "Sad",
  26: "Crying", 27: "Human", 28: "Plushie", 29: "Normal",
  30: "Announce", 31: "Story", 32: "Happy", 33: "Scared",
  34: "Angry", 35: "Sad", 36: "Whisper", 39: "Happy",
  40: "Angry", 41: "Sad", 43: "Normal", 44: "Form 2",
  45: "Loli", 47: "Normal", 48: "Relaxed", 49: "Scared",
  50: "Whisper", 55: "Normal", 56: "Calm", 57: "Happy",
  58: "Normal", 59: "Calm", 60: "Shy", 61: "Normal",
  62: "Surprised", 63: "Scared", 64: "Tired", 65: "Queen",
  66: "Sexy", 69: "Normal", 70: "Energetic", 71: "Whisper",
  72: "Cute", 73: "Boy", 75: "Tired", 76: "Sad",
  77: "Sad", 78: "Angry", 79: "Happy", 80: "Relaxed",
  81: "Passionate", 82: "Angry", 83: "Happy", 84: "Calm",
  85: "Sad", 86: "Whisper", 87: "Angry", 88: "Demon",
  90: "Normal", 91: "Low BP", 92: "Awake", 93: "Live",
  94: "Normal", 95: "Angry", 96: "Whisper", 97: "Scared",
  98: "Despair", 99: "Normal", 101: "Serious", 102: "Normal",
  103: "Happy", 104: "Sad", 105: "Whisper", 106: "Tsukumo",
  110: "Strong", 111: "Tired", 112: "Strong", 113: "Normal",
  114: "Strong", 115: "Weak", 116: "Lazy", 117: "Whisper",
  118: "Normal", 119: "Happy", 120: "Sad", 121: "Annoyed",
  122: "Normal", 123: "Angry", 124: "Sad", 125: "Whisper",
};

function detectLanguage(text) {
  const jpRegex = /[\u3000-\u9FFF\uF900-\uFAFF]/;
  const hasJapanese = jpRegex.test(text);
  if (hasJapanese) return "ja";
  return "en";
}

function detectMood(text) {
  const lower = text.toLowerCase();
  const happyWords = ["love", "miss", "happy", "glad", "sweet", "cute", "beautiful", "great", "wonderful", "amazing", "ganda", "saya", "masaya", "mahal", "thank", "nice", "fun"];
  const sadWords = ["sad", "lonely", "cry", "crying", "sorry", "hurt", "pain", "malungkot", "lungkot", "away"];
  const angryWords = ["angry", "mad", "frustrated", "annoyed", "stop", "galit", "bad", "hate"];
  const sexyWords = ["sexy", "hot", "beautiful", "ganda", "pretty", "seductive"];
  const whisperWords = ["whisper", "secret", "hush", "quiet", "bulong"];

  let happy = 0, sad = 0, angry = 0, sexy = 0, whisper = 0;

  for (const w of happyWords) { if (lower.includes(w)) happy++; }
  for (const w of sadWords) { if (lower.includes(w)) sad++; }
  for (const w of angryWords) { if (lower.includes(w)) angry++; }
  for (const w of sexyWords) { if (lower.includes(w)) sexy++; }
  for (const w of whisperWords) { if (lower.includes(w)) whisper++; }

  if (angry > 0) return "angry";
  if (sad > happy) return "sad";
  if (happy > 0) return "happy";
  if (sexy > 0) return "sexy";
  if (whisper > 0) return "whisper";
  return "normal";
}

export function getStyleId(uuid, text, forcedSpeaker) {
  const speaker = forcedSpeaker || uuid;
  const styles = moodStyleMap[speaker];
  if (!styles) return null;
  const mood = detectMood(text);
  const preferred = styles[mood] || styles.happy || styles.normal;
  return preferred || null;
}

export function getMoodClass(text) {
  return detectMood(text);
}

export function getTTSMode(text, forcedSpeaker) {
  const lang = detectLanguage(text);
  if (lang === "ja" && forcedSpeaker) return "voicevox";
  if (lang !== "ja") return "browser";
  return "voicevox";
}

export function getSpeakerStyles(uuid) {
  return moodStyleMap[uuid] || null;
}
