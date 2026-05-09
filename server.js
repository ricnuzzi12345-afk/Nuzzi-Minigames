const express = require('express');
const app = express();
const port = process.env.PORT || 3000;

app.get('*', (req, res) => {
  res.send('<h1>Nuzzi Minigames 💀🔥</h1><p>È tutto online bro. Ricarica quanto vuoi.</p>');
});

app.listen(port, () => {
  console.log(`Server attivo`);
});
