# uses node.js to build the react app
FROM node:22-alpine

# sets the working directory inside the container
WORKDIR /app

# copies dependency files first (for better caching)
COPY package*.json ./

# installs the dependencies
RUN npm install

# copies all other files into the container
COPY . .

# tells docker that container listens on port 5173
CMD ["npm", "run", "dev", "--", "--host"]