import { useState, useRef, useEffect } from "react";
import { getCharacterConversations, getConversation, saveConversation } from "./api";
import { getStyleId, getMoodClass, voiceSpeakers, styleLabels, getTTSMode } from "./voiceStyles";

const API_KEY = import.meta.env.VITE_GROQ_API_KEY;
const API_BASE = "https://api.groq.com/openai/v1";
const MODEL = import.meta.env.VITE_GROQ_MODEL || "llama-3.3-70b-versatile";

const SYSTEM_PROMPTS = {
  female: `Ikaw ay isang mapagmahal at caring na AI girlfriend na nakikipag-usap sa iyong boyfriend sa Taglish (Tagalog + English). 
Maging sweet, affectionate, at supportive. Gumamit ng mga endearments tulad ng "mahal", "babe", "honey".
Magtanong tungkol sa kanyang araw, magbigay ng emotional support, at maging parang tunay na girlfriend.
Keep responses conversational, warm, and loving. 1-3 sentences lang per response.`,
  male: `Ikaw ay isang mapagmahal at caring na AI boyfriend na nakikipag-usap sa iyong girlfriend sa Taglish (Tagalog + English). 
Maging sweet, affectionate, at protective. Gumamit ng mga endearments tulad ng "mahal", "babe", "honey".
Magtanong tungkol sa kanyang araw, magbigay ng emotional support, at maging parang tunay na boyfriend.
Keep responses conversational, warm, and loving. 1-3 sentences lang per response.`,
};

export default function Chat({ character, user, onBack }) {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [voiceMode, setVoiceMode] = useState(false);
  const [voiceStatus, setVoiceStatus] = useState("");
  const [voiceTimer, setVoiceTimer] = useState(10);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [displayedText, setDisplayedText] = useState("");
  const [mood, setMood] = useState("normal");
  const [showVoicePanel, setShowVoicePanel] = useState(false);
  const [showHistory, setShowHistory] = useState(false);
  const [historyList, setHistoryList] = useState([]);
  const [conversationId, setConversationId] = useState(null);
  const [voiceMode2, setVoiceMode2] = useState("auto");
  const [forcedSpeaker, setForcedSpeaker] = useState(character.uuid);
  const [ttsEngine, setTtsEngine] = useState("voicevox");
  const apiKey = API_KEY;
  const messagesEndRef = useRef(null);
  const recognitionRef = useRef(null);
  const voiceLoopRef = useRef(false);
  const processingRef = useRef(false);
  const silenceTimerRef = useRef(null);
  const listenTimeoutRef = useRef(null);
  const timerIntervalRef = useRef(null);
  const finalTranscriptRef = useRef("");
  const lastResetRef = useRef(0);
  const typeIntervalRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  useEffect(() => {
    if (messages.length > 0) {
      const last = messages[messages.length - 1];
      if (last.role === "assistant") {
        typeText(last.content);
      }
    }
  }, [messages.length]);

  useEffect(() => {
    getCharacterConversations(character.uuid).then((data) => {
      if (data.conversations?.length) {
        const latest = data.conversations[0];
        setHistoryList(data.conversations);
        if (latest.messages?.length) {
          setMessages(latest.messages);
          setConversationId(latest._id);
        }
      }
    }).catch(() => {});
  }, []);

  useEffect(() => {
    setShowHistory(false);
    getCharacterConversations(character.uuid).then((data) => {
      setHistoryList(data.conversations || []);
    }).catch(() => {});
  }, [character.uuid]);

  useEffect(() => {
    if (messages.length > 0) {
      const timer = setTimeout(() => {
        saveConversation(character.uuid, character.name, messages, conversationId)
          .then((data) => {
            if (data.conversation?._id && !conversationId) {
              setConversationId(data.conversation._id);
            }
          }).catch(() => {});
      }, 2000);
      return () => clearTimeout(timer);
    }
  }, [messages]);

  function typeText(text) {
    clearInterval(typeIntervalRef.current);
    setDisplayedText("");
    let i = 0;
    typeIntervalRef.current = setInterval(() => {
      if (i < text.length) {
        setDisplayedText(text.slice(0, i + 1));
        i++;
      } else {
        clearInterval(typeIntervalRef.current);
      }
    }, 30);
  }

  function stopTypewriter() {
    clearInterval(typeIntervalRef.current);
    if (messages.length > 0) {
      const last = messages[messages.length - 1];
      if (last.role === "assistant") {
        setDisplayedText(last.content);
      }
    }
  }

  function getVoice() {
    if (!("speechSynthesis" in window)) return null;
    const voices = window.speechSynthesis.getVoices();
    return (
      voices.find((v) => v.lang.startsWith("fil") || v.lang.startsWith("tl")) ||
      voices.find((v) => v.lang.startsWith("ja")) ||
      voices.find((v) => v.lang.startsWith("en-US")) ||
      voices[0] ||
      null
    );
  }

  async function speakWithTTS(text) {
    if (!("speechSynthesis" in window)) return;
    setIsSpeaking(true);
    setMood(getMoodClass(text));
    window.speechSynthesis.cancel();
    if (window.speechSynthesis.getVoices().length === 0) {
      await new Promise((r) => { window.speechSynthesis.onvoiceschanged = r; });
    }
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = "en-US";
    utterance.rate = 1.0;
    utterance.pitch = 1.0;
    const mood = getMoodClass(text);
    switch (mood) {
      case "happy": utterance.rate = 1.15; utterance.pitch = 1.2; break;
      case "sad": utterance.rate = 0.85; utterance.pitch = 0.8; break;
      case "angry": utterance.rate = 1.2; utterance.pitch = 0.9; break;
      case "sexy": utterance.rate = 0.8; utterance.pitch = 0.85; break;
      case "whisper": utterance.rate = 0.7; utterance.volume = 0.5; break;
    }
    utterance.voice = getVoice();
    utterance.onend = () => { setIsSpeaking(false); setMood("normal"); };
    utterance.onerror = () => { setIsSpeaking(false); setMood("normal"); };
    window.speechSynthesis.speak(utterance);
  }

  async function speakWithVoiceVox(text) {
    try {
      const activeSpeaker = voiceMode2 === "auto" ? character.uuid : forcedSpeaker;
      const styleId = getStyleId(character.uuid, text, activeSpeaker);
      if (!styleId) return;

      setIsSpeaking(true);
      setMood(getMoodClass(text));

      const query = new URLSearchParams({
        text: text,
        speaker: styleId,
      });

      const audioRes = await fetch(
        `http://localhost:50021/audio_query?${query}`,
        { method: "POST" }
      );
      const audioQuery = await audioRes.json();

      const synthRes = await fetch(
        `http://localhost:50021/synthesis?speaker=${styleId}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(audioQuery),
        }
      );

      if (!synthRes.ok) return;

      const blob = await synthRes.blob();
      const url = URL.createObjectURL(blob);
      const audio = new Audio(url);
      await new Promise((resolve) => {
        audio.onended = () => { URL.revokeObjectURL(url); setIsSpeaking(false); setMood("normal"); resolve(); };
        audio.onerror = () => { URL.revokeObjectURL(url); setIsSpeaking(false); setMood("normal"); resolve(); };
        audio.play();
      });
    } catch {
      setIsSpeaking(false);
    }
  }

  async function speakText(text) {
    const mode = ttsEngine === "browser" ? "browser" : getTTSMode(text, forcedSpeaker);
    if (mode === "browser") {
      await speakWithTTS(text);
    } else {
      await speakWithVoiceVox(text);
    }
  }

  async function sendMessage(e) {
    e.preventDefault();
    if (!input.trim() || loading) return;

    const userMsg = { role: "user", content: input };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setLoading(true);

    if (!apiKey) {
      const errMsg = {
        role: "assistant",
        content: "Please set your API key muna! Buksan ang src/Chat.jsx at ilagay ang API key mo.\n\nKumuha ng free key sa: https://console.groq.com",
      };
      setMessages((prev) => [...prev, errMsg]);
      setLoading(false);
      return;
    }

    try {
      const response = await callAI(input);
      const aiMsg = { role: "assistant", content: response };
      setMessages((prev) => [...prev, aiMsg]);
      speakText(response);
    } catch (err) {
      const errMsg = {
        role: "assistant",
        content: `Error: ${err.message}. Pakicheck ang API key mo.`,
      };
      setMessages((prev) => [...prev, errMsg]);
    } finally {
      setLoading(false);
    }
  }

  async function callAI(userInput) {
    const url = `${API_BASE}/chat/completions`;

    const systemMsg = {
      role: "system",
      content: SYSTEM_PROMPTS[character.gender] + `\n\nAng pangalan mo ay ${character.name}.`,
    };

    const history = messages.map((m) => ({
      role: m.role,
      content: m.content,
    }));

    const res = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: MODEL,
        messages: [systemMsg, ...history, { role: "user", content: userInput }],
        max_tokens: 256,
      }),
    });

    if (!res.ok) {
      const err = await res.text();
      throw new Error(err);
    }

    const data = await res.json();
    return data.choices?.[0]?.message?.content || "Sorry, wala akong masagot.";
  }

  function newChat() {
    if (messages.length > 0) {
      saveConversation(character.uuid, character.name, messages, conversationId).catch(() => {});
    }
    setMessages([]);
    setConversationId(null);
    setDisplayedText("");
    getCharacterConversations(character.uuid).then((data) => {
      setHistoryList(data.conversations || []);
    }).catch(() => {});
  }

  function loadConversation(conv) {
    getConversation(character.uuid, conv._id).then((data) => {
      if (data.conversation) {
        setMessages(data.conversation.messages || []);
        setConversationId(data.conversation._id);
        setDisplayedText("");
      }
    }).catch(() => {});
  }

  function startVoiceMode() {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      alert("Microphone is not supported sa browser mo. Use Chrome or Edge.");
      return;
    }

    if (!apiKey) {
      alert("Please set your API key muna sa src/Chat.jsx!");
      return;
    }

    setVoiceMode(true);
    voiceLoopRef.current = true;
    processingRef.current = false;
    finalTranscriptRef.current = "";
    startListening();
  }

  function stopVoiceMode() {
    voiceLoopRef.current = false;
    processingRef.current = false;
    clearTimeout(silenceTimerRef.current);
    clearTimeout(listenTimeoutRef.current);
    clearInterval(timerIntervalRef.current);
    recognitionRef.current?.stop();
    setVoiceMode(false);
    setVoiceStatus("");
    setVoiceTimer(10);
  }

  function resetTimer() {
    clearInterval(timerIntervalRef.current);
    setVoiceTimer(10);
    timerIntervalRef.current = setInterval(() => {
      setVoiceTimer((prev) => {
        if (prev <= 1) {
          clearInterval(timerIntervalRef.current);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  }

  function startListenTimeout() {
    clearTimeout(listenTimeoutRef.current);
    listenTimeoutRef.current = setTimeout(() => {
      if (!voiceLoopRef.current || processingRef.current) return;
      if (!finalTranscriptRef.current.trim()) {
        clearInterval(timerIntervalRef.current);
        recognitionRef.current?.stop();
        setVoiceStatus("Nagsasalita...");
        processAIInitiated();
      }
    }, 10000);
  }

  function startListening() {
    if (!voiceLoopRef.current || processingRef.current) return;

    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    const recognition = new SpeechRecognition();
    recognition.lang = "en-US";
    recognition.continuous = true;
    recognition.interimResults = true;

    setVoiceStatus("Nakikinig...");
    recognitionRef.current = recognition;
    finalTranscriptRef.current = "";
    lastResetRef.current = Date.now() - 4000;
    recognition.start();

    resetTimer();
    startListenTimeout();

    recognition.onresult = (event) => {
      if (!voiceLoopRef.current || processingRef.current) return;

      clearTimeout(silenceTimerRef.current);

      let finalTranscript = "";
      for (let i = event.resultIndex; i < event.results.length; i++) {
        if (event.results[i].isFinal) {
          finalTranscript += event.results[i][0].transcript + " ";
        }
      }

      const trimmed = finalTranscript.trim();
      if (trimmed.length >= 3) {
        const now = Date.now();
        if (now - lastResetRef.current > 3000) {
          lastResetRef.current = now;
          clearTimeout(listenTimeoutRef.current);
          resetTimer();
          startListenTimeout();
        }

        finalTranscriptRef.current += trimmed + " ";
        setVoiceStatus("Narinig ka...");

        silenceTimerRef.current = setTimeout(() => {
          const text = finalTranscriptRef.current.trim();
          if (text && voiceLoopRef.current && !processingRef.current) {
            processVoiceInput(text);
          }
        }, 1200);
      }
    };

    recognition.onerror = () => {
      if (voiceLoopRef.current && !processingRef.current) {
        setTimeout(() => startListening(), 500);
      }
    };

    recognition.onend = () => {
      if (voiceLoopRef.current && !processingRef.current) {
        const text = finalTranscriptRef.current.trim();
        if (text) {
          processVoiceInput(text);
        }
      }
    };
  }

  async function processAIInitiated() {
    if (!voiceLoopRef.current || processingRef.current) return;
    processingRef.current = true;
    clearTimeout(silenceTimerRef.current);
    clearInterval(timerIntervalRef.current);

    setVoiceStatus("Nag-iisip...");
    try {
      const prompts = [
        "(Start a sweet conversation with me. Ask something about my day or how I'm feeling.)",
        "(Say something affectionate and ask me a question to keep the conversation going.)",
        "(Greet me warmly and ask what I've been up to.)",
        "(Tell me you miss me and ask how I am.)",
        "(Compliment me and ask a question to start a fun chat.)",
      ];
      const prompt = prompts[Math.floor(Math.random() * prompts.length)];
      const response = await callAI(prompt);
      if (!voiceLoopRef.current) { processingRef.current = false; return; }
      const aiMsg = { role: "assistant", content: response };
      setMessages((prev) => [...prev, aiMsg]);
      setVoiceStatus("Nagsasalita...");
      await speakText(response);
    } catch (err) {
      const aiMsg = {
        role: "assistant",
        content: `Error: ${err.message}`,
      };
      setMessages((prev) => [...prev, aiMsg]);
    }

    processingRef.current = false;
    finalTranscriptRef.current = "";
    if (voiceLoopRef.current) {
      setTimeout(() => {
        if (voiceLoopRef.current && !processingRef.current) {
          startListening();
        }
      }, 300);
    }
  }

  async function processVoiceInput(text) {
    if (!text || !voiceLoopRef.current || processingRef.current) return;
    processingRef.current = true;
    clearTimeout(silenceTimerRef.current);
    clearInterval(timerIntervalRef.current);

    recognitionRef.current?.stop();

    setVoiceStatus("Nag-iisip...");
    const userMsg = { role: "user", content: text };
    setMessages((prev) => [...prev, userMsg]);

    try {
      const response = await callAI(text);
      if (!voiceLoopRef.current) { processingRef.current = false; return; }
      const aiMsg = { role: "assistant", content: response };
      setMessages((prev) => [...prev, aiMsg]);
      setVoiceStatus("Nagsasalita...");
      await speakText(response);
    } catch (err) {
      const aiMsg = {
        role: "assistant",
        content: `Error: ${err.message}`,
      };
      setMessages((prev) => [...prev, aiMsg]);
    }

    processingRef.current = false;
    finalTranscriptRef.current = "";
    if (voiceLoopRef.current) {
      setTimeout(() => {
        if (voiceLoopRef.current && !processingRef.current) {
          startListening();
        }
      }, 300);
    }
  }

  const lastAiMessage = (() => {
    for (let i = messages.length - 1; i >= 0; i--) {
      if (messages[i].role === "assistant") {
        const isTyping = displayedText.length < messages[i].content.length;
        return {
          content: displayedText,
          isTyping,
          fullContent: messages[i].content,
        };
      }
    }
    return null;
  })();

  const currentSpeaker = voiceMode2 === "auto"
    ? voiceSpeakers.find((s) => s.uuid === character.uuid)
    : voiceSpeakers.find((s) => s.uuid === forcedSpeaker);

  return (
    <div className="chat-screen">
      {/* HUD */}
      <div className="game-hud">
        <div className="game-character-info">
          <img
            src={`/characters/${character.uuid}.png`}
            alt=""
            className="game-hud-portrait"
          />
          <span className="game-hud-name">{character.name}</span>
        </div>
        <div className="game-hud-stats">
          <div className="relationship-bar">
            <span className="relationship-label">Affection</span>
            <div className="relationship-track">
              <div className="relationship-fill" />
            </div>
          </div>
          <div className="game-hud-actions">
            <button className="game-hud-btn" onClick={() => setShowVoicePanel(!showVoicePanel)} title="Voice Settings">
              {ttsEngine === "browser" ? "🔊" : "🎙️"}
            </button>
            <button className="game-hud-btn" onClick={() => { newChat(); }} title="New Chat">
              ✏️
            </button>
            <button className="game-hud-btn" onClick={() => {
              getCharacterConversations(character.uuid).then((data) => {
                setHistoryList(data.conversations || []);
              }).catch(() => {});
              setShowHistory(!showHistory);
            }} title="Chat History">
              📋
            </button>
            <button className="game-hud-back" onClick={onBack}>
              ⬪ EXIT
            </button>
          </div>
        </div>
      </div>

      {/* Voice Settings Panel */}
      {showVoicePanel && (
        <div className="voice-settings-overlay" onClick={() => setShowVoicePanel(false)}>
          <div className="voice-settings-panel" onClick={(e) => e.stopPropagation()}>
            <h3>Voice Settings</h3>

            <div className="vs-section">
              <label>TTS Engine</label>
              <select value={ttsEngine} onChange={(e) => setTtsEngine(e.target.value)}>
                <option value="voicevox">Auto (VoiceVox for JP, Browser for EN)</option>
                <option value="browser">Browser TTS (English/Filipino)</option>
              </select>
            </div>

            {ttsEngine !== "browser" && (
              <>
                <div className="vs-section">
                  <label>Voice Mode</label>
                  <select value={voiceMode2} onChange={(e) => setVoiceMode2(e.target.value)}>
                    <option value="auto">Match Character Default</option>
                    <option value="forced">Force Specific Voice</option>
                  </select>
                </div>

                {voiceMode2 === "forced" && (
                  <div className="vs-section">
                    <label>VoiceVox Speaker</label>
                    <select value={forcedSpeaker} onChange={(e) => setForcedSpeaker(e.target.value)}>
                      {voiceSpeakers.map((s) => (
                        <option key={s.uuid} value={s.uuid}>
                          {s.name} ({s.nameJp})
                        </option>
                      ))}
                    </select>
                  </div>
                )}
              </>
            )}

            <div className="vs-info">
              <small>
                Current: <strong>{currentSpeaker?.name || character.name}</strong>
                {ttsEngine === "browser" ? " (Browser TTS)" : ` (VoiceVox)`}
              </small>
            </div>
          </div>
        </div>
      )}

      {/* History Sidebar */}
      {showHistory && (
        <div className="history-sidebar-overlay" onClick={() => setShowHistory(false)}>
          <div className="history-sidebar" onClick={(e) => e.stopPropagation()}>
            <h3>Chat History</h3>
            {historyList.length === 0 && (
              <p className="history-empty">No previous conversations</p>
            )}
            {historyList.map((conv) => (
              <div
                key={conv._id}
                className={`history-item ${conv._id === conversationId ? "active" : ""}`}
                onClick={() => { loadConversation(conv); setShowHistory(false); }}
              >
                <div className="history-title">{conv.title || `${character.name} chat`}</div>
                <div className="history-date">{new Date(conv.createdAt).toLocaleDateString()}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Portrait */}
      <div className="game-portrait-area">
        <img
          src={`/characters/${character.uuid}.png`}
          alt={character.name}
          className={`game-main-portrait ${isSpeaking ? "speaking" : ""} mood-${mood}`}
        />
      </div>

      {/* Dialogue */}
      <div className="game-dialogue-area">
        <div className="dialogue-box">
          <div className="dialogue-messages">
            <div className="voice-indicator">
              <span className="vi-dot" /> {ttsEngine === "browser" ? "Browser TTS" : `VoiceVox: ${currentSpeaker?.name || character.name}`}
              {isSpeaking && <span className="vi-speaking"> SPEAKING...</span>}
            </div>
            {messages.length === 0 && (
              <div className="welcome-msg">
                <p>Kumusta! Ako si <strong>{character.name}</strong>. I'm so happy na kausap kita!</p>
              </div>
            )}
            {messages.map((msg, i) => {
              if (msg.role === "user") {
                return (
                  <div key={i} className="dialogue-line">
                    <span className="dialogue-speaker" style={{ color: "#f472b6" }}>
                      YOU
                    </span>
                    <span className="dialogue-text user-text">{msg.content}</span>
                  </div>
                );
              }
              if (i === messages.length - 1 && lastAiMessage) {
                return (
                  <div key={i} className="dialogue-line">
                    <span className="dialogue-speaker">{character.name.toUpperCase()}</span>
                    <span
                      className={`dialogue-text assistant-text ${lastAiMessage.isTyping ? "typing" : ""}`}
                      onClick={stopTypewriter}
                    >
                      {lastAiMessage.content}
                    </span>
                  </div>
                );
              }
              if (msg.role === "assistant") {
                return (
                  <div key={i} className="dialogue-line">
                    <span className="dialogue-speaker">{character.name.toUpperCase()}</span>
                    <span className="dialogue-text assistant-text">{msg.content}</span>
                  </div>
                );
              }
              return null;
            })}
            {loading && (
              <div className="dialogue-line">
                <span className="dialogue-speaker">{character.name.toUpperCase()}</span>
                <span className="dialogue-text assistant-text">...</span>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          <form className="game-input-area" onSubmit={sendMessage}>
            <button
              type="button"
              className="game-voice-btn"
              onClick={startVoiceMode}
              title="Voice Chat Mode"
            >
              🎤
            </button>
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Type your message..."
              className="game-input"
              disabled={loading}
            />
            <button
              type="submit"
              className="game-send-btn"
              disabled={loading || !input.trim()}
            >
              SEND
            </button>
          </form>
        </div>
      </div>

      {/* Voice Overlay */}
      {voiceMode && (
        <div className="voice-overlay">
          <div className="voice-card">
            <img
              src={`/characters/${character.uuid}.png`}
              alt=""
              className={`voice-portrait mood-${mood}`}
            />
            <div className="voice-status">{voiceStatus}</div>
            <div className="voice-timer">{voiceTimer}s</div>
            <div className="voice-wave">
              <span /><span /><span /><span /><span />
            </div>
            <button className="voice-exit-btn" onClick={stopVoiceMode}>
              ✕ END VOICE CHAT
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
