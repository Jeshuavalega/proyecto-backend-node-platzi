const jwt = require('jsonwebtoken');

function sing(data) {
    return jwt.sign(data, 'clave-secreta');
}

module.exports = {
    sing,
}