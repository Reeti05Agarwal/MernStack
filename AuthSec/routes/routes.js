const express = require('express');
const UserController = require('../controller/controller');
const { verifyToken, authorizeRoles } = require('../middleware/authMiddleware');

const router = express.Router();

router.post('/register', UserController.register);
router.post('/login', UserController.login);

// Protected route
router.get('/profile', verifyToken, (req, res) => {
    res.json({
        message: "Profile accessed",
        user: req.user
    });
});

router.get('/users', verifyToken, UserController.getAllUsers);

// Admin only route
router.get(
    '/admin',
    verifyToken,
    authorizeRoles("admin"),
    (req, res) => {
        res.json({ message: "Welcome Admin" });
    }
);

module.exports = router;