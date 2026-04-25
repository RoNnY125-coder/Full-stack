FROM node:22-alpine

WORKDIR /app

COPY package*.json ./

RUN npm install

COPY . . 

EXPOSE 4000

CMD ["npm","start"] 

# when we create docker like this it will create issues
# we will run and build this first 