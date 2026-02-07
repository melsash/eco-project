const express = require('express');
const path = require('path');
const expressLayouts = require('express-ejs-layouts');

const pagesRouter = require('./routes/pages');

const app = express();

// =====================
// View engine & layouts
// =====================
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

app.use(expressLayouts);
app.set('layout', 'layouts/main');

// =====================
// Static files
// =====================
app.use(express.static(path.join(__dirname, 'public')));

// =====================
// Routes
// =====================
app.use('/', pagesRouter);

// =====================
// 404
// =====================
app.use((req, res) => {
  res.status(404).render('404', { title: 'Not Found' });
});

// =====================
// Server
// =====================
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
