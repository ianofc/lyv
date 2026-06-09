FROM node:18-alpine

WORKDIR /app

# Copiar arquivos de dependências primeiro (cache)
COPY package.json package-lock.json* ./

RUN npm config set fetch-retry-maxtimeout 120000 && \
    npm config set fetch-retries 5 && \
    (npm ci --include=dev || npm install)

# Copiar código fonte
COPY . .

EXPOSE 8080

CMD ["npm", "run", "dev", "--", "--host", "0.0.0.0"]
