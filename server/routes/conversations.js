const express = require("express");
const auth = require("../middleware/auth");
const Conversation = require("../models/Conversation");

const router = express.Router();

router.get("/", auth, async (req, res) => {
  try {
    const conversations = await Conversation.find({ userId: req.userId })
      .select("characterId characterName title createdAt updatedAt")
      .sort({ updatedAt: -1 });
    res.json({ conversations });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get("/:characterId", auth, async (req, res) => {
  try {
    const conversations = await Conversation.find({
      userId: req.userId,
      characterId: req.params.characterId,
    }).sort({ updatedAt: -1 });
    res.json({ conversations });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get("/:characterId/:conversationId", auth, async (req, res) => {
  try {
    const conversation = await Conversation.findOne({
      _id: req.params.conversationId,
      userId: req.userId,
      characterId: req.params.characterId,
    });
    res.json({ conversation });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.post("/save", auth, async (req, res) => {
  try {
    const { characterId, characterName, messages, conversationId } = req.body;
    if (!characterId || !messages) {
      return res.status(400).json({ error: "characterId and messages required" });
    }

    const title = messages.find(m => m.role === "user")?.content?.slice(0, 60) || "";
    const data = { characterId, characterName, messages, title };

    if (conversationId) {
      const conversation = await Conversation.findOneAndUpdate(
        { _id: conversationId, userId: req.userId },
        { $set: data },
        { new: true }
      );
      if (!conversation) return res.status(404).json({ error: "Conversation not found" });
      return res.json({ conversation });
    }

    data.userId = req.userId;
    const conversation = await Conversation.create(data);
    res.json({ conversation });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.delete("/:conversationId", auth, async (req, res) => {
  try {
    await Conversation.deleteOne({
      _id: req.params.conversationId,
      userId: req.userId,
    });
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
