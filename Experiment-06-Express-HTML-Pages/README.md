# Experiment 06: Express Server Serving Separate HTML Pages

## Aim
Create an Express.js server that serves separate HTML files for `/`, `/about`, and `/contact` using the `fs` module.

## Steps to Run
```bash
npm install
node server.js
```
Visit in a browser:
- `http://localhost:3000/`
- `http://localhost:3000/about`
- `http://localhost:3000/contact`
- `http://localhost:3000/services` (returns `404 Page not found`)

## Result
Each route reads and serves its matching HTML file from `public/`, and unknown routes return HTTP `404`. Save the screenshot as `output/Experiment-06.png`.
