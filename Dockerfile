FROM node:20-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --omit=dev
COPY server/package*.json ./server/
RUN npm ci --prefix server --omit=dev
COPY . .
RUN mkdir -p /app/server/private_uploads && chown -R node:node /app
USER node
ENV NODE_ENV=production PORT=3001
EXPOSE 3001
CMD ["node", "server/server.js"]
