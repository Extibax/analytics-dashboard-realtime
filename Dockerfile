FROM node:20-alpine AS base

WORKDIR /app
COPY package*.json ./
RUN npm install

COPY . .
RUN npm run build

EXPOSE 3000 4000
CMD ["sh", "-c", "node server/dist/index.js & npm start"]
