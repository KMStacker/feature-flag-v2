# uses a lightweight linux image that has node installed
FROM node:22-alpine

# sets the current folder inside the container to /app
WORKDIR /app

# copies files from computer into the container's /app folder
COPY package.json .

# installs dependencies listed in package.json
RUN npm install

COPY server.js .

# command to run the application
CMD ["node", "server.js"]