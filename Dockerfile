# FINDING (IaC): floating base tag — the image you tested is not the image that
# ships, and there is nothing to pin a rebuild to.
FROM node:latest

WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci --omit=dev

COPY . .

EXPOSE 3000

HEALTHCHECK --interval=30s --timeout=3s CMD node -e "require('http').get('http://127.0.0.1:3000/healthz',r=>process.exit(r.statusCode===200?0:1)).on('error',()=>process.exit(1))"

# FINDING (IaC): no USER directive, so the container runs as root. A single
# code-execution bug in the app becomes root inside the container.
CMD ["node", "src/server.js"]
