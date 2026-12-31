const path = require('path');
const express = require('express');
const compression = require('compression');

const CONTEXT = `/${process.env.CONTEXT || 'angular-ngrx-material-starter'}`;
const PORT = process.env.PORT || 4000;
const BROWSER_DIR = path.resolve(
  __dirname,
  '../../dist/angular-ngrx-material-starter/browser'
);
const INDEX = path.join(BROWSER_DIR, 'index.html');

const app = express();

app.use(compression());
app.use(CONTEXT, express.static(BROWSER_DIR));
app.use('/', express.static(BROWSER_DIR));

// SPA fallback: let Angular Router handle any unmatched deep link.
app.use((request, response, next) => {
  if (request.method !== 'GET') {
    return next();
  }
  response.sendFile(INDEX);
});

app.listen(PORT, () =>
  console.log(`App running on http://localhost:${PORT}${CONTEXT}`)
);
