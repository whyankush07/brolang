FROM node:26-alpine

WORKDIR /app

COPY package.json yarn.lock ./

RUN yarn install

COPY . .

RUN yarn global add typescript

RUN yarn build

CMD ["yarn", "start"]