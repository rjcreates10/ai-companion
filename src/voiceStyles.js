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

function detectMood(text) {
  const lower = text.toLowerCase();
  const happyWords = ["love", "miss", "happy", "glad", "sweet", "cute", "beautiful", "great", "wonderful", "amazing", "ganda", "saya", "masaya", "mahal", "happy", "thank", "nice", "fun"];
  const sadWords = ["sad", "miss", "lonely", "cry", "crying", "sorry", "hurt", "pain", "malungkot", "lungkot", "miss you", "away"];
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

export function getStyleId(uuid, text) {
  const styles = moodStyleMap[uuid];
  if (!styles) return null;
  const mood = detectMood(text);
  const preferred = styles[mood] || styles.happy || styles.normal;
  return preferred || null;
}

export function getMoodClass(text) {
  return detectMood(text);
}
