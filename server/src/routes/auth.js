const express = require('express');
const { check } = require('express-validator');
const router = express.Router();
const authController = require('../controllers/authController');
const validate = require('../middleware/validate');
const authMiddleware = require('../middleware/authMiddleware');
const cookieParser = require('cookie-parser');
const app = require('express')();

app.use(cookieParser());


// POST /api/auth/signup
router.post(
  '/signup',
  [
    check('name').notEmpty().withMessage('Name is required'),
    check('email').isEmail().withMessage('Valid email required'),
    check('password')
      .isLength({ min: 6 })
      .withMessage('Password must be at least 6 characters'),
  ],
  validate,
  authController.signup
);

// POST /api/auth/login
router.post(
  '/login',
  [
    check('email').isEmail().withMessage('Valid email required'),
    check('password').notEmpty().withMessage('Password is required'),
  ],
  validate,
  authController.login
);

// GET /api/auth/me
router.get('/me', authMiddleware, authController.getCurrentUser);

// GET /api/auth/refresh
router.get('/refresh', authController.refreshToken);


module.exports = router;
