const jwt = require('jsonwebtoken');
const config = require('../config');
const error = require('../utils/error');

const secret = config.jwt.secret || 'secreto';

function sing(data) {
    return jwt.sign(data, secret);
}

function verifyToken(token) {
    return jwt.verify(token, secret);
}

const check = {
    own: function (req, owner) {
        const decoded = decodedHeader(req);

        console.log(decoded);

        if (decoded.id !== owner) {
            throw error('No puedes hacer esto', 401);
        }
    },
};

function getToken(auth) {
    if (!auth) {
        throw error('No viene token', 400);
    }

    if (auth.indexOf('Bearer ') === -1) {
        throw error('Formato inválido', 400);
    }

    let token = auth.replace('Bearer ', '');
    return token;
}

function decodedHeader(req) {
    const authorization = req.headers.authorization || '';
    const token = getToken(authorization);
    const decoded = verifyToken(token);
    req.user = decoded;

    return decoded;
}

module.exports = {
    sing,
    check,
}