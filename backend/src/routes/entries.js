const express = require('express');
const router = express.Router();
const { body, validationResult } = require('express-validator');
const entryController = require('../controllers/entryController');
const auth = require('../middleware/auth');

router.post('/',
  auth,
  body('date').isISO8601(),
  async (req,res,next) => {
    const errors = validationResult(req);
    if(!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });
    return entryController.createEntry(req,res,next);
  }
);

router.get('/', auth, entryController.listEntries);
router.get('/stats', auth, entryController.stats);
router.get('/:id', auth, entryController.getEntry);

module.exports = router;
