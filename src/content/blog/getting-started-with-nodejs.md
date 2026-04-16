---
title: "Getting Started with Node.js"
description: "A beginner-friendly guide to building your first Node.js application."
date: 2026-04-16
category: "technology"
---

## Why Node.js?

Node.js lets you run JavaScript on the server. It's fast, lightweight, and has a massive ecosystem of packages via npm.

## Your First Server

```js
const http = require("http");

http.createServer((req, res) => {
  res.end("Hello World!");
}).listen(3000);
```

That's it — a working web server in just a few lines of code.

## Next Steps

- Learn about **Express** for routing
- Explore **Prisma** for database access
- Try building a REST API
