const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Servir la carpeta 'public' estáticamente
app.use(express.static(path.join(__dirname, 'public'), {
  maxAge: process.env.NODE_ENV === 'production' ? '1d' : 0,
  etag: true
}));

// Endpoint de salud (Docker / Kubernetes health checks)
app.get('/health', (req, res) => {
  res.status(200).json({
    status: 'ok',
    uptime: process.uptime(),
    timestamp: new Date().toISOString()
  });
});

// Fallback para servir la aplicación en cualquier ruta
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Iniciar servidor
app.listen(PORT, '0.0.0.0', () => {
  console.log(`=========================================`);
  console.log(` Servidor ABITE corriendo exitosamente`);
  console.log(` URL Local: http://localhost:${PORT}`);
  console.log(` Entorno:   ${process.env.NODE_ENV || 'development'}`);
  console.log(`=========================================`);
});
