FROM node:20-alpine AS builder
WORKDIR /app

ARG VITE_BASE_URL=http://localhost:3000/
ENV VITE_BASE_URL=$VITE_BASE_URL

COPY package*.json ./
RUN npm ci

COPY . .
RUN npm run build

FROM node:20-alpine AS runner
WORKDIR /app

COPY package*.json ./
RUN npm ci --omit=dev && npm cache clean --force
COPY --from=builder /app/dist ./dist

EXPOSE 5500

CMD ["npm", "run", "start"]
