const jwt = require('jsonwebtoken');

const protect = (req, res, next) => {
    let token;

    if (
        req.headers.authorization &&
        req.headers.authorization.startsWith('Bearer')
    ) {
        try {
            token = req.headers.authorization.split(' ')[1];

            const decoded = jwt.verify(
                token,
                process.env.JWT_SECRET
            );

            // ✅ FIX: normalize user id
            req.user = {
                id: decoded.id || decoded._id
            };

            return next();
        } catch (error) {
            return res.status(401).json({
                message: 'Not authorized, token failed'
            });
        }
    }

    return res.status(401).json({
        message: 'Not authorized, no token'
    });
};

module.exports = { protect };