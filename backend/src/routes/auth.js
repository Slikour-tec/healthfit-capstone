const express = require('express');
const router = express.Router();
const { body, validationResult } = require('express-validator');
const authController = require('../controllers/authController');

router.post('/register',
  body('name').isLength({min:1}),
  body('email').isEmail(),
  body('password').isLength({min:6}),
  async (req,res,next) => {
    const errors = validationResult(req);
    if(!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });
    return authController.register(req,res,next);
  }
);

router.post('/login',
  body('email').isEmail(),
  body('password').exists(),
  async (req,res,next) => {
    const errors = validationResult(req);
    if(!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });
    return authController.login(req,res,next);
  }
);

router.get('/me', require('../middleware/auth'), authController.me);

module.exports = router;
