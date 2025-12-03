const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/userModel');

exports.register = async (req, res) => {
    const { nom, email, password, age } = req.body; 

    if (!nom || !email || !password) {
         return res.status(400).json({ message: 'Champs requis (nom, email, password) manquants.' });
    }
    const existingUser = await User.getUserByEmail(email);
    if (existingUser) {
        return res.status(409).json({ message: 'Cet email est déjà utilisé' });
    }
    const hash = await bcrypt.hash(password, 10);   
    const newUser = await User.createUser(nom, email, age, hash);
    res.status(201).json({ 
        message: "Utilisateur créé avec succès",
        userId: newUser.id 
    });
};

exports.login = async (req, res) => {
    const { email, password } = req.body;
    const user = await User.getUserByEmailWithPassword(email);
    // Using generic "Identifiants invalides" for security
    if (!user) return res.status(401).json({ message: "Identifiants invalides" });

    const isValid = await bcrypt.compare(password, user.password); 
    if (!isValid) return res.status(401).json({ message: "Identifiants invalides" });

    const token = jwt.sign(
        { id: user.id, email: user.email },
        process.env.JWT_SECRET,
        { expiresIn: "1h" }
    );
    res.json({ message: "Connexion réussie", token, userId: user.id });
};