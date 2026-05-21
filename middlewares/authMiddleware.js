const jwt = require('jsonwebtoken');

const authMiddleware = (req, res, next) => {
    // Mengambil token dari header Authorization
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];

    if (!token) {
        return res.status(401).json({ message: 'Akses ditolak, token tidak ditemukan' });
    }

    try {
        // Verifikasi token (ganti 'SECRET_KEY_KAMU' dengan milikmu)
        const verified = jwt.verify(token, 'Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJlbWFpbCI6ImJyaWdpdGFAZ21haWwuY29tIiwiaWF0IjoxNzc4NDIzMTQ4LCJleHAiOjE3Nzg0MjY3NDh9.WlMQqAzhbvR3sxyg876ndNUgM_Cg-NzTKUYWiNoO_eo');
        req.user = verified; // Menyimpan data user ke req.user agar bisa dibaca di router
        next(); // Lanjut ke fungsi berikutnya di router
    } catch (err) {
        res.status(403).json({ message: 'Token tidak valid atau kedaluwarsa' });
    }
};

module.exports = authMiddleware;