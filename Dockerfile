# Imagen de la aplicación Pomelo (rama examen).
# Los datos NO viven en el contenedor: se guardan en PostgreSQL de Supabase.
FROM node:24-alpine

WORKDIR /app

ENV PORT=3000 \
    HOST=0.0.0.0 \
    NODE_ENV=production

COPY package.json package-lock.json ./
RUN npm ci --omit=dev

COPY . .
RUN npm run build

EXPOSE 3000

CMD ["npm", "start"]
