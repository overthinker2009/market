const jwt = require('jsonwebtoken');


module.exports = function (req, res, next) {
    const header = req.headers.authorization;
    if (!header) return res.status(401).json({ message: 'Not logged in ' });
    const token = header.split(' ')[1];
    jwt.verify(token, process.env.JWT_SECRET, (err, payload) => {
        if (err) return res.status(403).json({ message: 'Invalid token' });
        req.user = payload; 
        next();
    });
};