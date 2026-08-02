FROM node:22-alpine

RUN apk add --no-cache openssl

WORKDIR /app

COPY package*.json ./

RUN npm ci

COPY . .

RUN npx prisma generate

# Drop root. The node:22-alpine image ships an unprivileged `node` user (uid 1000).
# These two dirs are volume mount points, so they must exist and be owned by node
# before the volume is attached — an existing volume keeps its own ownership, so
# a pre-existing root-owned volume needs a one-off chown to 1000:1000 on the host.
RUN mkdir -p /app/data /app/uploads && chown -R node:node /app
USER node

EXPOSE 3000

# Default to the production server; compose overrides this for local dev (nodemon).
CMD ["npm", "start"]
