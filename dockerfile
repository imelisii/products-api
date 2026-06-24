
FROM node:lts-alpine3.23 AS builder

WORKDIR /app

COPY package*.json ./
RUN npm ci

COPY . .
RUN npm run build


FROM  node:lts-alpine3.23 as runner

WORKDIR /app

COPY package*.json ./
RUN npm ci -f --only=production && npm cache clean --force

COPY --from=builder /app/dist ./dist

EXPOSE ${PORT}

CMD ["node", "dist/main.js"]