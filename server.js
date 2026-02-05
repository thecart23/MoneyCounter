const express = require('express');
const fs = require('fs');
const path = require('path');
// const { v4: uuidv4 } = require('uuid'); // We might not have uuid installed, let's use a simple ID generator

const app = express();
const PORT = 3000;
const DATA_FILE = path.join(__dirname, 'data.json');

app.use(express.json());
app.use(express.static('public'));

function generateId() {
  return Math.random().toString(36).substr(2, 9);
}

// Inizializza data.json se non esiste
function initializeData() {
  if (!fs.existsSync(DATA_FILE)) {
    const initialData = {
      jars: [
        { id: generateId(), name: "Risparmi 💸", total: 0, goal: 100, counts: {} }
      ]
    };
    fs.writeFileSync(DATA_FILE, JSON.stringify(initialData, null, 2));
  } else {
    // Migrazione se mancano nuovi campi
    let data = JSON.parse(fs.readFileSync(DATA_FILE, 'utf8'));
    if (!data.jars) {
      // Vecchio formato -> Nuovo formato
      const oldJar = {
        id: generateId(),
        name: "Miei Risparmi 💰",
        total: data.total || 0,
        goal: data.goal || 0,
        counts: data.counts || {}
      };
      data = { jars: [oldJar] };
      fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2));
    }
  }
}

// GET: Tutte le giare
app.get('/api/jars', (req, res) => {
  const data = JSON.parse(fs.readFileSync(DATA_FILE, 'utf8'));
  res.json(data.jars);
});

// POST: Crea nuova giara
app.post('/api/jars', (req, res) => {
  const { name, goal } = req.body;
  const data = JSON.parse(fs.readFileSync(DATA_FILE, 'utf8'));
  const newJar = {
    id: generateId(),
    name: name || "Nuovo Salvadanaio 🤑",
    total: 0,
    goal: parseFloat(goal) || 0,
    counts: {}
  };
  data.jars.push(newJar);
  fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2));
  res.json(newJar);
});

// DELETE: Elimina giara
app.delete('/api/jars/:id', (req, res) => {
  const data = JSON.parse(fs.readFileSync(DATA_FILE, 'utf8'));
  data.jars = data.jars.filter(j => j.id !== req.params.id);
  fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2));
  res.json({ success: true });
});

// POST: Modifica obiettivo
app.post('/api/jars/:id/goal', (req, res) => {
  const { goal } = req.body;
  const data = JSON.parse(fs.readFileSync(DATA_FILE, 'utf8'));
  const jar = data.jars.find(j => j.id === req.params.id);
  if (jar) {
    jar.goal = Math.max(0, parseFloat(goal) || 0);
    fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2));
    res.json(jar);
  } else {
    res.status(404).send('Jar not found');
  }
});

// POST: Rinomina giara
app.post('/api/jars/:id/rename', (req, res) => {
  const { name } = req.body;
  const data = JSON.parse(fs.readFileSync(DATA_FILE, 'utf8'));
  const jar = data.jars.find(j => j.id === req.params.id);
  if (jar) {
    jar.name = name || jar.name;
    fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2));
    res.json(jar);
  } else {
    res.status(404).send('Jar not found');
  }
});

// POST: Aggiorna immagine giara
app.post('/api/jars/:id/image', (req, res) => {
  const { image } = req.body;
  const data = JSON.parse(fs.readFileSync(DATA_FILE, 'utf8'));
  const jar = data.jars.find(j => j.id === req.params.id);
  if (jar) {
    jar.image = image || null;
    fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2));
    res.json(jar);
  } else {
    res.status(404).send('Jar not found');
  }
});

// POST: aggiungi moneta
app.post('/api/jars/:id/add', (req, res) => {
  const { denomination, quantity = 1 } = req.body;
  const data = JSON.parse(fs.readFileSync(DATA_FILE, 'utf8'));
  const jar = data.jars.find(j => j.id === req.params.id);

  if (jar) {
    const amount = denomination * quantity;
    jar.total = Math.round((jar.total + amount) * 100) / 100;
    const key = denomination.toString();
    jar.counts[key] = (jar.counts[key] || 0) + quantity;
    fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2));
    res.json(jar);
  } else {
    res.status(404).send('Jar not found');
  }
});

// POST: sottrai moneta
app.post('/api/jars/:id/subtract', (req, res) => {
  const { denomination, quantity = 1 } = req.body;
  const data = JSON.parse(fs.readFileSync(DATA_FILE, 'utf8'));
  const jar = data.jars.find(j => j.id === req.params.id);

  if (jar) {
    const amount = denomination * quantity;
    jar.total = Math.max(0, Math.round((jar.total - amount) * 100) / 100);
    const key = denomination.toString();
    jar.counts[key] = Math.max(0, (jar.counts[key] || 0) - quantity);
    fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2));
    res.json(jar);
  } else {
    res.status(404).send('Jar not found');
  }
});

// POST: reset giara
app.post('/api/jars/:id/reset', (req, res) => {
  const data = JSON.parse(fs.readFileSync(DATA_FILE, 'utf8'));
  const jar = data.jars.find(j => j.id === req.params.id);
  if (jar) {
    jar.total = 0;
    jar.counts = {};
    fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2));
    res.json(jar);
  } else {
    res.status(404).send('Jar not found');
  }
});

initializeData();
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
