FROM node:22-alpine

WORKDIR /app

COPY index.html admin.html ./
COPY css ./css
COPY js ./js
COPY assets ./assets
COPY server ./server

RUN mkdir -p /app/data && chown -R node:node /app/data

ENV PORT=8090
ENV PXS_DATA_DIR=/app/data
USER node

EXPOSE 8090
VOLUME ["/app/data"]

CMD ["node", "server/index.mjs"]
