const express = require('express');
const os = require('os');

const app = express();
const PORT = process.env.PORT || 3000;

app.get('/', (req, res) => {
  const hostname = os.hostname();
  res.send(`
    <!DOCTYPE html>
    <html lang="fr">
    <head>
      <meta charset="UTF-8" />
      <title>Site 2 - Application Node.js sur Kubernetes</title>
      <meta name="viewport" content="width=device-width, initial-scale=1" />
      <style>
        body {
          font-family: system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
          margin: 0;
          padding: 0;
          background: #020617;
          color: #e5e7eb;
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .card {
          background: #020617;
          border-radius: 1.5rem;
          padding: 2.5rem 2rem;
          max-width: 640px;
          box-shadow: 0 25px 50px -12px rgba(15,23,42,0.9);
          border: 1px solid rgba(94,234,212,0.4);
        }
        h1 {
          font-size: 1.8rem;
          margin-bottom: 0.4rem;
        }
        h2 {
          font-size: 0.95rem;
          font-weight: 500;
          margin-top: 0;
          color: #a5b4fc;
        }
        p {
          line-height: 1.6;
          color: #e5e7eb;
        }
        code {
          background: rgba(15,23,42,0.9);
          padding: 0.25rem 0.5rem;
          border-radius: 0.35rem;
          font-size: 0.85rem;
        }
        .meta {
          margin-top: 1.2rem;
          font-size: 0.85rem;
          color: #9ca3af;
        }
        .pill {
          display: inline-flex;
          align-items: center;
          gap: 0.35rem;
          padding: 0.25rem 0.7rem;
          border-radius: 999px;
          background: rgba(61, 228, 179, 0.12);
          color: #6ee7b7;
          font-size: 0.8rem;
          margin-bottom: 0.8rem;
        }
        .dot {
          width: 0.45rem;
          height: 0.45rem;
          border-radius: 999px;
          background: #22c55e;
        }
      </style>
    </head>
    <body>
      <div class="card">
        <div class="pill">
          <span class="dot"></span>
          Application Node.js déployée sur Kubernetes
        </div>
        <h1>Site 2 – Backend Node.js</h1>
        <h2>Plateforme d’hébergement de sites web – Projet fil rouge</h2>
        <p>
          Cette application est un service Node.js (Express) conteneurisé avec Docker et orchestré par Kubernetes.
          Elle illustre l’hébergement d’un service dynamique (API / backend) dans la plateforme.
        </p>
        <p>
          Vous pouvez utiliser ce service comme base pour exposer des endpoints REST, une API pour un site front,
          ou tout autre traitement côté serveur.
        </p>
        <div class="meta">
          Pod / conteneur courant : <code>${hostname}</code><br />
          Port d’écoute : <code>${PORT}</code>
        </div>
      </div>
    </body>
    </html>
  `);
});

app.listen(PORT, () => {
  console.log(`Site 2 (Node.js) démarré sur le port ${PORT}`);
});
