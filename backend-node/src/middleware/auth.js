const jwt = require('jsonwebtoken');

const JWT_SECRET = process.env.JWT_SECRET || 'muley-guruji-dev-secret-change-in-production';

const ROLE_PERMISSIONS = {
  super_admin: ['*'],
  content_editor: ['dashboard:read', 'content:read', 'content:write', 'calendar:read', 'calendar:write'],
  reviewer_publisher: ['dashboard:read', 'content:read', 'content:publish', 'calendar:read', 'calendar:publish'],
  enquiry_manager: ['dashboard:read', 'enquiries:read', 'enquiries:write', 'enquiries:export'],
};

function authenticateToken(req, res, next) {
  const authHeader = req.headers.authorization;
  const token = authHeader && authHeader.startsWith('Bearer ') ? authHeader.slice(7) : null;
  if (!token) {
    return res.status(401).json({ error: 'Authentication required' });
  }
  try {
    const payload = jwt.verify(token, JWT_SECRET);
    req.user = payload;
    next();
  } catch (err) {
    return res.status(401).json({ error: 'Invalid or expired session token' });
  }
}

function requirePermission(permission) {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({ error: 'Authentication required' });
    }
    const perms = ROLE_PERMISSIONS[req.user.role] || [];
    if (perms.includes('*') || perms.includes(permission)) {
      return next();
    }
    return res.status(403).json({ error: `Insufficient permissions (${permission} required)` });
  };
}

module.exports = {
  JWT_SECRET,
  ROLE_PERMISSIONS,
  authenticateToken,
  requirePermission,
};
