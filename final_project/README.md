# Book Review API

A REST API built with Node.js and Express for browsing books, registering users, signing in, and managing book reviews.

## Setup

```bash
npm install
npm start
```

The server runs on port 5000.

## Public endpoints

- `GET /`
- `GET /isbn/:isbn`
- `GET /author/:author`
- `GET /title/:title`
- `GET /review/:isbn`
- `POST /register`

## Customer endpoints

- `POST /customer/login`
- `PUT /customer/auth/review/:isbn?review=Your%20review`
- `DELETE /customer/auth/review/:isbn`

Login first and keep the session cookie when calling protected endpoints.

## Axios methods

The four Axios methods are defined and exported from `router/general.js`. With the server running, test them using:

```bash
npm run client
```
