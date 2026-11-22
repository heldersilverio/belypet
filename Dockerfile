FROM node:22

WORKDIR /workspace/storefront

# Runtime image for local development with bind mounts.
CMD ["npm", "run", "dev"]