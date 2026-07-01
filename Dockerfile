# --- Etapa de Build ---
# Usamos una imagen completa de Node para instalar dependencias, incluyendo devDependencies
FROM node:18-alpine AS builder

WORKDIR /usr/src/app

# Copiamos package.json y package-lock.json
COPY package*.json ./

# Instalamos todas las dependencias (incluyendo devDependencies para build o tests si fueran necesarios)
RUN npm install

# Copiamos el resto del código fuente
COPY . .

# --- Etapa de Producción ---
# Usamos una imagen ligera de Node para la ejecución
FROM node:18-alpine

# Establecemos el entorno a producción
ENV NODE_ENV=production

WORKDIR /usr/src/app

# Copiamos los archivos de dependencias
COPY package*.json ./

# Instalamos solo las dependencias de producción
RUN npm install --only=production

# Copiamos el código fuente desde la etapa de build
COPY --from=builder /usr/src/app/src ./src

# Exponemos el puerto que usará la aplicación
EXPOSE 3000

# Comando para iniciar la aplicación
CMD [ "node", "src/server.js" ]
