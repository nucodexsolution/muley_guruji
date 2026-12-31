const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const path = require('path');
const fs = require('fs');
const { seedDatabase } = require('./seed');
const publicRoutes = require('./routes/public');
const adminRoutes = require('./routes/admin');

seedDatabase();

const app = express();
const PORT = process.env.PORT || 4000;

app.use(helmet({ contentSecurityPolicy: false }));
app.use(cors());
app.use(express.json({ limit: '2mb' }));

app.use('/api', publicRoutes);
app.use('/api/admin', adminRoutes);

const frontendDist = path.join(__dirname, '..', '..', 'frontend', 'dist');
if (fs.existsSync(frontendDist)) {
  app.use(express.static(frontendDist));
  app.get('*', (req, res, next) => {
    if (req.path.startsWith('/api')) return next();
    res.sendFile(path.join(frontendDist, 'index.html'));
  });
} else {
  app.get('/', (req, res) => {
    res.status(500).send('Frontend build (frontend/dist) not found. Run npm run build.');
  });
}

app.listen(PORT, () => {
  console.log(`Muley Guruji Node.js API running on http://localhost:${PORT}`);
});
