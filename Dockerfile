# Utilizar una imagen oficial y ligera de Node.js Alpine
FROM node:20-alpine AS base

# Definir directorio de trabajo en el contenedor
WORKDIR /app

# Variables de entorno por defecto
ENV NODE_ENV=production
ENV PORT=3000

# Copiar manifiestos de dependencias
COPY package*.json ./

# Instalar solo las dependencias de producción
RUN npm install --omit=dev --silent && npm cache clean --force

# Copiar el resto del código y archivos estáticos
COPY . .

# Usar el usuario sin privilegios 'node' por seguridad
USER node

# Exponer el puerto configurado
EXPOSE 3000

# Health check para verificar el estado del contenedor
HEALTHCHECK --interval=30s --timeout=5s --start-period=5s --retries=3 \
  CMD wget --quiet --tries=1 --spider http://localhost:3000/health || exit 1

# Comando de inicio
CMD ["node", "server.js"]
