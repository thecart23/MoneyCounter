let jars = [];
let selectedJarId = null;

async function fetchJars() {
  try {
    const response = await fetch('/api/jars');
    jars = await response.json();
    if (!selectedJarId && jars.length > 0) {
      selectedJarId = jars[0].id;
    }
    renderJarSelector();
    updateUI();
  } catch (error) {
    console.error('Errore nel caricamento dei dati:', error);
  }
}

function renderJarSelector() {
  const selector = document.getElementById('jar-selector');
  // Keep the "Add Jar" button
  const addButton = selector.querySelector('.btn-add-jar');
  selector.innerHTML = '';

  jars.forEach(jar => {
    const pill = document.createElement('div');
    pill.className = `jar-pill ${jar.id === selectedJarId ? 'active' : ''}`;
    pill.innerHTML = `<span>${jar.name}</span>`;
    pill.onclick = () => {
      selectedJarId = jar.id;
      fetchJars(); // Refresh to ensure data is fresh
    };
    selector.appendChild(pill);
  });

  selector.appendChild(addButton);
}

function updateUI() {
  const jar = jars.find(j => j.id === selectedJarId);
  if (!jar) {
    document.getElementById('main-content').style.opacity = '0.3';
    return;
  }
  document.getElementById('main-content').style.opacity = '1';

  // Update Image
  const imgElement = document.getElementById('jar-img');
  if (jar.image) {
    imgElement.src = jar.image;
    imgElement.style.display = 'block';
  } else {
    imgElement.style.display = 'none';
  }

  // Update Name and Total
  document.getElementById('current-jar-name').textContent = jar.name;
  document.getElementById('total').textContent = `€ ${jar.total.toFixed(2)}`;


  // Update Goal
  const goal = jar.goal || 0;
  const progressText = document.getElementById('goal-text');
  const progressPercent = document.getElementById('goal-progress');
  const progressFill = document.getElementById('progress-fill');

  progressText.textContent = `Obiettivo: € ${goal.toFixed(2)}`;

  const percentage = goal > 0 ? Math.min(100, (jar.total / goal) * 100) : 0;
  progressPercent.textContent = `${percentage.toFixed(1)}%`;
  progressFill.style.width = `${percentage}%`;

  // Update Counts Grid
  const grid = document.getElementById('counts-grid');
  grid.innerHTML = '';

  const sortedKeys = Object.keys(jar.counts || {}).sort((a, b) => parseFloat(b) - parseFloat(a));

  if (sortedKeys.length === 0) {
    grid.innerHTML = '<p class="empty-msg">Nessuna moneta salvata ancora...</p>';
  } else {
    sortedKeys.forEach(key => {
      const count = jar.counts[key];
      if (count > 0) {
        const denomination = parseFloat(key);
        const card = document.createElement('div');
        card.className = 'count-card';
        card.innerHTML = `
          <span class="count-label">${denomination < 1 ? (denomination * 100).toFixed(0) + 'c' : denomination.toFixed(2) + '€'}</span>
          <span class="count-value">x${count}</span>
        `;
        grid.appendChild(card);
      }
    });
  }
}

async function createNewJar() {
  const name = prompt('Nome del nuovo salvadanaio (es: Risparmi Bici 🚲):');
  if (name) {
    const goal = prompt('Obiettivo economico (€):', '100');
    try {
      const response = await fetch('/api/jars', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, goal: parseFloat(goal) })
      });
      const newJar = await response.json();
      selectedJarId = newJar.id;
      fetchJars();
    } catch (error) {
      console.error('Errore nella creazione:', error);
    }
  }
}

async function deleteCurrentJar() {
  if (jars.length <= 1) {
    alert('Devi avere almeno un salvadanaio!');
    return;
  }
  if (confirm(`Sei sicuro di voler eliminare "${jars.find(j => j.id === selectedJarId).name}"?`)) {
    try {
      await fetch(`/api/jars/${selectedJarId}`, { method: 'DELETE' });
      selectedJarId = null;
      fetchJars();
    } catch (error) {
      console.error('Errore nell\'eliminazione:', error);
    }
  }
}

async function addCoin(denomination) {
  if (!selectedJarId) return;
  try {
    const response = await fetch(`/api/jars/${selectedJarId}/add`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ denomination })
    });
    fetchJars();
  } catch (error) {
    console.error('Errore nell\'aggiunta:', error);
  }
}

async function subtractCoin(denomination) {
  if (!selectedJarId) return;
  try {
    const response = await fetch(`/api/jars/${selectedJarId}/subtract`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ denomination })
    });
    fetchJars();
  } catch (error) {
    console.error('Errore nella sottrazione:', error);
  }
}

async function changeGoal() {
  if (!selectedJarId) return;
  const newGoal = prompt('Inserisci il nuovo obiettivo (€):');
  if (newGoal !== null && !isNaN(newGoal)) {
    try {
      await fetch(`/api/jars/${selectedJarId}/goal`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ goal: parseFloat(newGoal) })
      });
      fetchJars();
    } catch (error) {
      console.error('Errore nel cambio obiettivo:', error);
    }
  }
}

async function resetCounter() {
  if (!selectedJarId) return;
  if (confirm('Svuotare completamente questo salvadanaio?')) {
    try {
      await fetch(`/api/jars/${selectedJarId}/reset`, { method: 'POST' });
      fetchJars();
    } catch (error) {
      console.error('Errore nel reset:', error);
    }
  }
}

async function renameJar() {
  if (!selectedJarId) return;
  const jar = jars.find(j => j.id === selectedJarId);
  const newName = prompt('Nuovo nome per questo salvadanaio:', jar.name);
  if (newName && newName !== jar.name) {
    try {
      await fetch(`/api/jars/${selectedJarId}/rename`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: newName })
      });
      fetchJars();
    } catch (error) {
      console.error('Errore nella rinomina:', error);
    }
  }
}

async function changeJarImage() {
  if (!selectedJarId) return;
  const jar = jars.find(j => j.id === selectedJarId);
  const newImage = prompt('Inserisci il link (URL) dell\'immagine:', jar.image || '');
  if (newImage !== null) {
    try {
      await fetch(`/api/jars/${selectedJarId}/image`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ image: newImage })
      });
      fetchJars();
    } catch (error) {
      console.error('Errore nell\'aggiornamento immagine:', error);
    }
  }
}

// Avvio
fetchJars();

