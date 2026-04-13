# Node server
FROM node:18-alpine as node
WORKDIR app
COPY . .

# Remove lock file
RUN rm -f *lock*

# Install dependencies using yarn
RUN yarn

# Build the angular app
RUN yarn build --configuration development

FROM nginx:stable-alpine3.17
COPY ./nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=node /app/dist/dashboard-assessment/browser /usr/share/nginx/html
