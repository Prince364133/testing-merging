const jwt = require('jsonwebtoken');
const User = require('../models/User');

const protect = async (req, res, next) => {
    let token;

    if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
        token = req.headers.authorization.split(' ')[1];
    }

    if (!token) {
        return res.status(401).json({ message: 'Not authorized, no token' });
    }

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        
        // --- DEVELOPMENT BYPASS START ---
        if (decoded.id === 'mock_admin_id') {
            req.user = {
                _id: 'mock_admin_id',
                name: 'Dev Admin',
                email: 'admin@example.com',
                role: 'admin'
            };
            return next();
        }
        // --- DEVELOPMENT BYPASS END ---

        req.user = await User.findById(decoded.id).select('-password');
        next();
    } catch (error) {

        console.error(error);
        res.status(401).json({ message: 'Not authorized, token failed' });
    }
};

const authorize = (...roles) => {
    return (req, res, next) => {
        if (!roles.includes(req.user.role)) {
            return res.status(403).json({ message: `User role ${req.user.role} is not authorized to access this route` });
        }
        next();
    };
};

module.exports = { protect, authorize };
