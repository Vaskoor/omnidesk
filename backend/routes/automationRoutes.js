const router = require('express').Router();
const auth = require('../middleware/auth');
const { classify, triage } = require('../services/sentiment');
const { templates, render, missingVars } = require('../services/savedReplies');

// preview triage for a batch of texts without persisting anything
router.post('/triage-preview', auth, (req, res) => {
  const { messages } = req.body || {};
  if (!Array.isArray(messages)) return res.status(400).json({ error: 'messages array required' });
  res.json({ results: triage(messages) });
});

router.get('/replies', auth, (req, res) => {
  res.json({ templates });
});

router.post('/replies/render', auth, (req, res) => {
  const { id, vars } = req.body || {};
  const missing = missingVars(id, vars || {});
  if (missing.length) return res.status(400).json({ error: 'missing variables', missing });
  const body = render(id, vars || {});
  if (!body) return res.status(404).json({ error: 'unknown template' });
  res.json({ body });
});

module.exports = router;
