const router = require('express').Router();
const upload = require('../config/multer');
const issueController = require('../controllers/issue.controller');
const { authMiddleware } = require('../middleware/authMiddleware');

// ================== ISSUE ==================
router.post(
  '/projects/:projectId/issues',
  authMiddleware,
  issueController.createIssue
);

router.get(
  '/projects/:projectId/issues',
  authMiddleware,
  issueController.getIssues
);

router.get(
  '/projects/:projectId/issues/:issueId',
  authMiddleware,
  issueController.getIssue
);

router.put(
  '/projects/:projectId/issues/:issueId',
  authMiddleware,
  issueController.updateIssue
);


// ================== COMMENTS ==================
router.post(
  '/projects/:projectId/issues/:issueId/comments',
  authMiddleware,
  issueController.addComment
);


// ================== WATCHERS ==================
router.post(
  '/projects/:projectId/issues/:issueId/watchers',
  authMiddleware,
  issueController.addWatcher
);

router.delete(
  '/projects/:projectId/issues/:issueId/watchers',
  authMiddleware,
  issueController.removeWatcher
);


// ================== ATTACHMENTS ==================
router.post(
  '/issues/:issueId/attachments',
  authMiddleware,
  upload.single('file'),
  issueController.uploadAttachment
);

module.exports = router;