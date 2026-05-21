const express = require('express');
const router = express.Router();

// Import Controller
const authController = require('../controllers/authController');

// Import Middleware (Pastikan path file ini benar)
const authMiddleware = require('../middleware/authMiddleware'); 

// Rute Publik
router.post('/register', authController.register);
router.post('/login', authController.login);

// Rute Privat (Membutuhkan Login/Token)
router.get('/profile', authMiddleware, (req, res) => {
    res.json(req.user);
});

// Selalu ekspor router di akhir file
module.exports = router;