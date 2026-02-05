# 💰 Salvadanaio Smart

Un'applicazione web moderna e intuitiva per gestire i tuoi risparmi con obiettivi multipli. Traccia monete e banconote, imposta obiettivi finanziari e monitora i tuoi progressi con un'interfaccia elegante e animata.

![Version](https://img.shields.io/badge/version-1.0.0-green.svg)
![Node](https://img.shields.io/badge/node-%3E%3D14.0.0-brightgreen.svg)
![License](https://img.shields.io/badge/license-MIT-blue.svg)

## ✨ Caratteristiche

- 🎯 **Obiettivi Multipli**: Crea salvadanai separati per diversi obiettivi (vacanze, regali, emergenze, ecc.)
- 💸 **Tracciamento Dettagliato**: Monitora ogni singola moneta e banconota aggiunta
- 📊 **Barra di Progresso**: Visualizza quanto sei vicino al tuo obiettivo
- 🎨 **Design Moderno**: Interfaccia elegante con tema verde e animazioni fluide
- 💾 **Persistenza Locale**: Tutti i dati vengono salvati automaticamente in locale
- 📱 **Responsive**: Funziona perfettamente su desktop, tablet e smartphone
- 🖼️ **Personalizzazione**: Aggiungi immagini personalizzate ai tuoi salvadanai
- ✏️ **Gestione Completa**: Rinomina, modifica obiettivi, svuota o elimina i salvadanai

## 🚀 Installazione

### Prerequisiti

- [Node.js](https://nodejs.org/) (versione 14 o superiore)
- npm (incluso con Node.js)

### Passaggi

1. **Clona o scarica il repository**
   ```bash
   git clone <url-del-repository>
   cd contatore-di-soldi
   ```

2. **Installa le dipendenze**
   ```bash
   npm install
   ```

3. **Avvia il server**
   ```bash
   npm start
   ```

4. **Apri il browser**
   
   Naviga su `http://localhost:3000`

## 📖 Come Usare

### Creare un Nuovo Salvadanaio

1. Clicca sul pulsante **"+ Nuovo 🤑"** nell'intestazione
2. Inserisci un nome per il tuo salvadanaio (es. "Vacanze Estate 2026")
3. Imposta un obiettivo in euro (es. 500)
4. Il nuovo salvadanaio verrà creato e selezionato automaticamente

### Aggiungere Denaro

- Clicca sui pulsanti nella sezione **"💸 Aggiungi Denaro"**
- Sono disponibili tutte le denominazioni di monete e banconote euro:
  - Monete: 0.01€, 0.05€, 0.10€, 0.20€, 0.50€, 1.00€, 2.00€
  - Banconote: 5€, 10€, 20€, 50€

### Prelevare Denaro

- Usa i pulsanti nella sezione **"💸 Preleva Denaro"**
- Il totale non può scendere sotto zero

### Gestire i Salvadanai

- **Rinominare**: Clicca sull'icona ✏️ accanto al nome
- **Modificare l'obiettivo**: Clicca su "🎯 Modifica Obiettivo"
- **Cambiare immagine**: Clicca su "🖼️ Cambia Immagine" e incolla un URL
- **Svuotare**: Clicca su "🔄 Svuota" per azzerare il saldo
- **Eliminare**: Clicca su "🗑️ Elimina" per rimuovere il salvadanaio

### Visualizzare i Dettagli

Nella sezione **"🪙 Dettaglio Monete"** puoi vedere:
- Quante monete/banconote di ogni tipo hai aggiunto
- Il valore totale per ogni denominazione

## 🛠️ Tecnologie Utilizzate

### Backend
- **Node.js**: Runtime JavaScript
- **Express.js**: Framework web minimalista e veloce
- **File System (fs)**: Persistenza dati in formato JSON

### Frontend
- **HTML5**: Struttura semantica
- **CSS3**: Styling moderno con animazioni e gradients
- **JavaScript Vanilla**: Logica client-side senza framework
- **Google Fonts (Outfit)**: Tipografia moderna

### Caratteristiche CSS
- Glassmorphism effects
- Smooth animations e transitions
- Responsive grid layout
- Custom progress bars
- Hover effects interattivi

## 📁 Struttura del Progetto

```
contatore-di-soldi/
├── public/              # File statici serviti al client
│   ├── index.html      # Pagina principale
│   ├── style.css       # Stili dell'applicazione
│   └── app.js          # Logica frontend
├── server.js           # Server Express e API REST
├── data.json           # Database locale (generato automaticamente)
├── package.json        # Dipendenze e script npm
├── package-lock.json   # Lock file delle dipendenze
└── README.md           # Questo file
```

## 🔌 API Endpoints

### GET `/api/jars`
Ottiene tutti i salvadanai

### POST `/api/jars`
Crea un nuovo salvadanaio
```json
{
  "name": "Nome Salvadanaio",
  "goal": 500
}
```

### DELETE `/api/jars/:id`
Elimina un salvadanaio specifico

### POST `/api/jars/:id/goal`
Modifica l'obiettivo di un salvadanaio
```json
{
  "goal": 1000
}
```

### POST `/api/jars/:id/rename`
Rinomina un salvadanaio
```json
{
  "name": "Nuovo Nome"
}
```

### POST `/api/jars/:id/image`
Imposta un'immagine personalizzata
```json
{
  "image": "https://example.com/image.jpg"
}
```

### POST `/api/jars/:id/add`
Aggiunge denaro
```json
{
  "denomination": 5.00,
  "quantity": 1
}
```

### POST `/api/jars/:id/subtract`
Preleva denaro
```json
{
  "denomination": 2.00,
  "quantity": 1
}
```

### POST `/api/jars/:id/reset`
Svuota completamente un salvadanaio

## 💾 Formato Dati

I dati vengono salvati in `data.json` con la seguente struttura:

```json
{
  "jars": [
    {
      "id": "abc123xyz",
      "name": "Risparmi 💸",
      "total": 125.50,
      "goal": 500,
      "image": "https://example.com/piggybank.jpg",
      "counts": {
        "0.01": 10,
        "0.50": 20,
        "5": 15,
        "10": 5
      }
    }
  ]
}
```

## 🎨 Personalizzazione

### Cambiare i Colori

Modifica le variabili CSS in `public/style.css`:

```css
:root {
  --primary: #10b981;      /* Verde principale */
  --primary-dark: #059669; /* Verde scuro */
  --accent: #34d399;       /* Verde chiaro */
  /* ... altre variabili ... */
}
```

### Aggiungere Nuove Denominazioni

1. Modifica `public/index.html` per aggiungere nuovi pulsanti
2. La logica in `app.js` e `server.js` supporta già qualsiasi denominazione

## 🐛 Risoluzione Problemi

### Il server non si avvia
- Verifica che la porta 3000 non sia già in uso
- Controlla di aver installato tutte le dipendenze con `npm install`

### I dati non vengono salvati
- Verifica i permessi di scrittura nella cartella del progetto
- Controlla la console del browser per eventuali errori

### L'interfaccia non si carica
- Assicurati che il server sia in esecuzione
- Controlla che non ci siano errori nella console del browser
- Verifica la connessione a `http://localhost:3000`

## 🤝 Contribuire

I contributi sono benvenuti! Sentiti libero di:

1. Fare fork del progetto
2. Creare un branch per la tua feature (`git checkout -b feature/AmazingFeature`)
3. Committare le modifiche (`git commit -m 'Add some AmazingFeature'`)
4. Pushare sul branch (`git push origin feature/AmazingFeature`)
5. Aprire una Pull Request

## 📝 Roadmap

- [ ] Esportazione dati in CSV/Excel
- [ ] Grafici e statistiche avanzate
- [ ] Notifiche al raggiungimento dell'obiettivo
- [ ] Modalità scura/chiara
- [ ] Supporto multi-valuta
- [ ] App mobile nativa
- [ ] Backup cloud opzionale

## 📄 Licenza

Questo progetto è distribuito sotto licenza MIT. Vedi il file `LICENSE` per maggiori dettagli.

## 👨‍💻 Autore

Creato con ❤️ per aiutarti a raggiungere i tuoi obiettivi di risparmio!

## 🙏 Ringraziamenti

- [Express.js](https://expressjs.com/) per il framework web
- [Google Fonts](https://fonts.google.com/) per il font Outfit
- Tutti i contributori che hanno reso questo progetto possibile

---

**Buon risparmio! 💰✨**
