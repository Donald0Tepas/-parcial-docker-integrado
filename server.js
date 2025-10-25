const express = require('express');
const app = express();
const port = 3000;

app.get('/', (req, res) => {
  res.json({
    nombre: 'Donaldo Alfredo Santos Tepas',
    expediente: '25085',
    codigo: 'ST21-I04-001'
  });
});

app.get('/health', (req, res) => {
  res.json({ status: 'OK' });
});

app.listen(port, () => {
  console.log(`Servidor corriendo en puerto ${port}`);
});
