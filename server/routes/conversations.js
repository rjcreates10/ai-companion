const express = require("express");
const auth = require("../middleware/auth");
const Conversation = require("../models/Conversation");

const router = express.Router();

router.get("/", auth, async (req, res) => {
  try {
    const conversations = await Conversation.find({ userId: req.userId })
      .select("characterId characterName createdAt")
      .sort({ updatedAt: -1 });
    res.json({ conversations });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get("/:characterId", auth, async (req, res) => {
  try {
    const conversation = await Conversation.findOne({
      userId: req.userId,
      characterId: req.params.characterId,
    }).sort({ updatedAt: -1 });
    res.json({ conversation });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.post("/save", auth, async (req, res) => {
  try {
    const { characterId, characterName, messages } = req.body;
    if (!characterId || !messages) {
      return res.status(400).json({ error: "characterId and messages required" });
    }

    let conversation = await Conversation.findOne({
      userId: req.userId,
      characterId,
    });

    if (conversation) {
      conversation.messages = messages;
      conversation.characterName = characterName || conversation.characterName;
      await conversation.save();
    } else {
      conversation = await Conversation.create({
        userId: req.userId,
        characterId,
        characterName: characterName || "",
        messages,
      });
    }

    res.json({ conversation });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.delete("/:characterId", auth, async (req, res) => {
  try {
    await Conversation.deleteOne({
      userId: req.userId,
      characterId: req.params.characterId,
    });
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
