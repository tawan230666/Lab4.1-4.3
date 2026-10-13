# Node.js Server Fundamentals — Labs 4.1 – 4.3

**Three progressively larger Node.js labs: a raw `http` server compared with Express, a filterable Food REST API, and a contact/feedback form API with validation, rate limiting and file-based persistence.**

![Node.js](https://img.shields.io/badge/Node.js-339933?logo=nodedotjs&logoColor=white)
![Express](https://img.shields.io/badge/Express-000000?logo=express&logoColor=white)

> **ENGSE203 Computer Programming for Software Engineers, Labs 4.1–4.3**, RMUTL.

| Lab | Project | Concepts |
|---|---|---|
| 4.1 | [`lab-4-1-basic-server`](lab-4-1-basic-server) | Same student API written twice, with Node's `http` module and with Express; [comparison notes](lab-4-1-basic-server/comparison.md) |
| 4.2 | [`lab-4-2-food-api`](lab-4-2-food-api) | REST resource with search and filters (category, spice level, vegetarian, availability, max price), random item, stats, self-documenting `/api/docs`, request-logging middleware |
| 4.3 | [`lab-4-3-contact-form`](lab-4-3-contact-form) | Contact and feedback endpoints with custom validation middleware, rate limiting, pagination, async JSON file storage and a browser UI |

## Lab 4.1: `http` vs Express

| Raw `http` server | Express server |
|---|---|
| ![](lab-4-1-basic-server/screenshots/http-server.png) | ![](lab-4-1-basic-server/screenshots/express-server.png) |

Routes: `/students`, `/students/:id`, `/students/major/:major`, `/stats`, plus a JSON 404 for anything else.

```bash
cd lab-4-1-basic-server && npm install
npm run start:http        # :3000
npm run start:express     # :3001
```

## Lab 4.2: Food API

![Food API demo page](lab-4-2-food-api/screenshots/food-api-demo.png)

```bash
cd lab-4-2-food-api && npm install
npm start                 # http://localhost:3000
npm test                  # starts the server and smoke-tests every endpoint
```

| Endpoint | Description |
|---|---|
| `GET /api/foods?search=&category=&maxSpicy=&vegetarian=&available=&maxPrice=` | Search and filter |
| `GET /api/foods/:id` · `/api/foods/category/:category` · `/api/foods/random/item` | Lookup |
| `GET /api/stats` · `/api/docs` | Statistics and endpoint documentation |

## Lab 4.3: Contact form API

![Contact and feedback forms](lab-4-3-contact-form/screenshots/contact-ui.png)

- `POST /api/contact` and `POST /api/feedback`, validated (name length, email format, optional 9–10 digit phone number, rating 1–5) and returning every error at once
- Rate limiting against spam submissions
- `GET /api/contact?page=&limit=` with pagination; feedback statistics endpoint
- `npm run clean` resets the stored data

```bash
cd lab-4-3-contact-form && npm install
npm start                 # http://localhost:3000
```

---

**Author:** Tawan Tiphkun (ธาวัน ทิพคุณ), [@tawan230666](https://github.com/tawan230666), Software Engineering, RMUTL Chiang Mai
