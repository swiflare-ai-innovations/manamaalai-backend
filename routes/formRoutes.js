const express = require('express');
const router = express.Router();
const {
  createForm,
  getForms,
  getFormByUserId,
  getFormStats,
  uploadAttachments
} = require('../controllers/formController');

const upload = require('../middleware/upload');
// const { formSubmissionLimiter } = require('../middleware/rateLimit');

// Apply rate limiting to form submission
router.post('/', createForm);
router.get('/', getForms);
router.get('/stats/summary', getFormStats);
router.get('/:id', getFormByUserId);

// Upload attachments route - accepts multiple files
router.post('/:id/attachments', upload.array('attachments', 10), uploadAttachments);

module.exports = router;