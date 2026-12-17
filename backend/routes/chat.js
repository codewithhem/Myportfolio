const express = require('express');
const router = express.Router();
const { generateAiTwinReply } = require('../services/aiTwinService');
const { stripControlChars } = require('../middleware/security');

/**
 * POST /api/chat
 * Accepts { message, history }, strictly sanitizes inputs, and delegates to AI Assistant.
 */
router.post('/', async (req, res) => {
  try {
    const { message, history = [] } = req.body || {};

    if (!message || typeof message !== 'string') {
      return res.status(400).json({
        success: false,
        error: 'Message must be a non-empty string.'
      });
    }

    const cleanMessage = stripControlChars(message, true).trim().slice(0, 800);
    if (!cleanMessage) {
      return res.status(400).json({
        success: false,
        error: 'Message is required.'
      });
    }

    // Strictly sanitize conversation history to prevent role/context poisoning
    const cleanHistory = [];
    if (Array.isArray(history)) {
      for (const turn of history.slice(-10)) {
        if (!turn || typeof turn !== 'object') continue;
        if (turn.role !== 'user' && turn.role !== 'model') continue;
        if (typeof turn.text !== 'string') continue;
        const cleanTurnText = stripControlChars(turn.text, true).trim().slice(0, 500);
        if (cleanTurnText) {
          cleanHistory.push({ role: turn.role, text: cleanTurnText });
        }
      }
    }

    const result = await generateAiTwinReply(cleanMessage, cleanHistory);

    return res.status(200).json({
      success: true,
      reply: result.reply,
      mode: result.mode
    });
  } catch (err) {
    console.error('[Chat Route Error]', err.message);
    return res.status(500).json({
      success: false,
      error: 'Unable to process chat right now. Please try again shortly.'
    });
  }
});

module.exports = router;
