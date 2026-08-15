# ABITE — Plataforma Inmobiliaria Premium (Punto Fijo, Paraguaná)

Prototipo web inmobiliario moderno para la plataforma **ABITE**, diseñado con estética **Light & Luxury**, arquitectura en **Node.js (Express)** y contenedorización con **Docker** organizado y listo para **Git / GitHub**.

---

## 📁 Estructura del Proyecto

```text
Prototipo_abiteve/
├── public/                       # Archivos estáticos servidos por Express
│   ├── css/
│   │   └── style.css             # Estilos de diseño elegante en tono claro (Light theme)
│   ├── js/
│   │   └── app.js                # Lógica de conversión de divisas, buscador, calculadora y favoritos
│   ├── images/                   # Fotografías e imágenes de propiedades y asesores
│   │   ├── hero_background_*.jpg
│   │   ├── property_*.jpg
│   │   └── agent_*.jpg
│   └── index.html                # Estructura principal de la plataforma ABITE
├── Dockerfile                    # Configuración de contenedor Docker (Node.js 20 Alpine)
├── docker-compose.yml            # Orquestación con Docker Compose
├── .dockerignore                 # Exclusión de archivos para imagen Docker
├── .gitignore                    # Exclusión de node_modules y temporales para Git
├── .env.example                  # Plantilla de variables de entorno (PORT, NODE_ENV)
├── package.json                  # Scripts y dependencias del proyecto (Express)
├── server.js                     # Servidor Node.js Express con endpoint /health
└── README.md                     # Documentación completa del proyecto
```

---

## 🚀 1. Ejecución Local con Node.js

1. **Instalar dependencias:**
   ```bash
   npm install
   ```

2. **Iniciar en modo desarrollo (con autorecarga):**
   ```bash
   npm run dev
   ```

3. **Iniciar en modo producción:**
   ```bash
   npm start
   ```

4. **Abrir en el navegador:**
   [http://localhost:3000](http://localhost:3000)

---

## 🐳 2. Ejecución con Docker

### Con Docker Compose:
```bash
# Levantar el contenedor en segundo plano
docker compose up -d --build

# Ver logs
docker compose logs -f

# Detener el contenedor
docker compose down
```

### Con Docker CLI:
```bash
docker build -t abite-web .
docker run -d -p 3000:3000 --name abite_inmobiliaria abite-web
```

---

## 🐙 3. Subir a Git / GitHub

```bash
# 1. Inicializar repositorio (si aún no lo has hecho)
git init

# 2. Agregar todos los archivos organizados
git add .

# 3. Crear commit
git commit -m "feat: estructura organizada en carpetas, diseño light y soporte Node.js/Docker"

# 4. Establecer rama main
git branch -M main

# 5. Enlazar con tu repositorio en GitHub
git remote add origin https://github.com/TU_USUARIO/TU_REPOSITORIO.git

# 6. Subir cambios a GitHub
git push -u origin main
```
