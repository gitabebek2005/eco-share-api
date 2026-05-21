const User = require('../models/User');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

exports.register = async (req, res) => {

    const hashedPassword = await bcrypt.hash(
        req.body.password,
        10
    );

    const user = await User.create({
        name: req.body.name,
        email: req.body.email,
        password: hashedPassword,
        role: req.body.role
    });

    res.json(user);
};

exports.login = async (req, res) => {

    const user = await User.findOne({
        where: {
            email: req.body.email
        }
    });

    if (!user) {
        return res.status(404).json({
            message: 'User tidak ditemukan'
        });
    }

    const checkPassword = await bcrypt.compare(
        req.body.password,
        user.password
    );

    if (!checkPassword) {
        return res.status(401).json({
            message: 'Password salah'
        });
    }

    const token = jwt.sign(
        {
            id: user.id,
            role: user.role
        },
        process.env.JWT_SECRET,
        {
            expiresIn: '1d'
        }
    );

    res.json({
        token
    });
};