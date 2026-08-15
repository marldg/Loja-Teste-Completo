# Store Test Site (API Consumer)

Web interface built with React + Tailwind CSS to manage and visualize data from the [Store Automation](https://github.com/marldg/StoreAutomationSystem-API) and [Store Analysis](https://github.com/marldg/StoreDataAnalysis-API) projects.

## Technologies
- React 18
- Tailwind CSS
- JavaScript
- HTML5

## Prerequisites
- The [Store Automation System API](https://github.com/marldg/StoreAutomationSystem-API) project running at `http://localhost:8080`

## How to run

```bash
git clone https://github.com/marldg/Loja-Teste-Completo.git
cd Loja-Teste-Completo
```

Open `index.html` directly in the browser or use the **Live Server** extension in VS Code.

## Features

**Automation**
- Create, list and delete products
- Create, list and delete customers
- Real-time stock availability badge (available/out of stock)

**Analysis**
- Dashboard with total sales, number of orders and automation status
- Register new sales with multiple items
- Full sales history

## Project structure

```
Loja-Teste-Completo/
├── index.html
└── src/
    └── App.jsx
```

## Related projects
- [Store Automation](https://github.com/marldg/StoreAutomationSystem-API) — REST API Spring Boot + MySQL
- [Store Analysis](https://github.com/marldg/StoreDataAnalysis-API) — JavaFX Dashboard
