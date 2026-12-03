const jwt = require('jsonwebtoken');

/**
 * Verifies the Bearer JWT token for protected admin endpoints.
 */
function adminAuth(req, res, next) {
  const authHeader = req.header('Authorization');
  const token = authHeader && authHeader.startsWith('Bearer ')
    ? authHeader.slice(7)
    : null;

  if (!token) {
    return res.status(401).json({ error: 'Access denied. Authentication token required.' });
  }

  try {
    const verified = jwt.verify(token, process.env.JWT_SECRET);
    if (verified.role !== 'admin' && verified.role !== 'super_admin') {
      return res.status(403).json({ error: 'Not authorized. Admin access required.' });
    }
    req.admin = verified;
    return next();
  } catch (error) {
    return res.status(401).json({ error: 'Invalid or expired authentication token.' });
  }
}

module.exports = { adminAuth };
