import jwt from 'jsonwebtoken';
import { ApiError } from '../utils/ApiError.js';

export const verifyToken = async (req, res, next) => {
  try {
    const token =
      req.cookies?.token || req.headers?.authorization?.split(' ')[1];

    if (!token) throw new ApiError(401, 'Unauthorized - No token provided');

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;
    next();
  } catch (error) {
    res.status(error.statusCode || 401).json({ message: error.message });
  }
};
