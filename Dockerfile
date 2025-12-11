FROM node:24-alpine3.22 AS base
WORKDIR /app

COPY . .

RUN npm install --loglevel verbose && npm run build

EXPOSE 3000

ENV PORT 3000

CMD ["npm", "run", "start"]
