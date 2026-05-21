const express = require('express');
const app = express();

// Middleware bawaan express untuk membaca JSON body
app.use(express.json());

// Import Route yang sudah kita perbaiki tadi
const authRoutes = require('./routes/authRoutes'); // Sesuaikan dengan folder tempat kamu menyimpan router

// Gunakan Route tersebut di aplikasi
app.use('/api/auth', authRoutes); 

// Menjalankan Server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server berjalan di http://localhost:${PORT}`);
});