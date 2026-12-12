FROM node:22-alpine
WORKDIR /app
COPY --chown=node:node bin/ai-ip-check.mjs ./bin/ai-ip-check.mjs
USER node
CMD ["node", "bin/ai-ip-check.mjs", "--mcp"]
