# Match the upstream Node 18 runtime for compatibility with its legacy dependencies.
FROM node:18-alpine
RUN apk add --no-cache git
WORKDIR /app
RUN git clone https://github.com/denisgavioli/ialarm-mqtt.git . \
    && git checkout --detach 806efe634831ae21d9d0f279a618593aa0aa35c8 \
    && npm ci --omit=dev \
    && node --test test/status-commands.test.js \
    && rm -rf .git
CMD ["node", "bin/ialarm-mqtt.js", "--hassos", "/data/options.json"]
