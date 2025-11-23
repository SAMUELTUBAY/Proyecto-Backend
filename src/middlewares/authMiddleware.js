const jwt = require('jsonwebtoken');
const asyncHandler = require('express-async-handler');
const User = require('../models/User');

const protect = asyncHandler(async (req, res, next) => {
  let token;
  const authHeader = req.headers.authorization;

  if (authHeader && authHeader.startsWith('Bearer')) {
    try {
      token = authHeader.split(' ')[1];
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      req.user = await User.findById(decoded.id).select('-password');
      if (!req.user) {
        res.status(401);
        throw new Error('Usuario no encontrado');
      }
      next();
    } catch (error) {
      res.status(401);
      throw new Error('No autorizado, token inválido');
    }
  } else {
    res.status(401);
    throw new Error('No autorizado, token faltante');
  }
});

module.exports = { protect };
