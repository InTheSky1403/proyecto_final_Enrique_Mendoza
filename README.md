[![CI - Verificación inicial](https://github.com/InTheSky1403/proyecto_final_Enrique_Mendoza/actions/workflows/ci.yml/badge.svg)](https://github.com/InTheSky1403/proyecto_final_Enrique_Mendoza/actions/workflows/ci.yml)

# proyecto\_final\_Enrique\_Mendoza

## ¿De qué trata?

Suite de pruebas end-to-end (E2E) para validar flujos esenciales de la web demo Orange HRM como Autenticación, Registro de Empleados, Asignación de usuario y Registro de reclamo. El proyecto usa JavaScript, Node.js 24 y Playwright Test 1.64.1, con el patrón Page Object Model (POM), fixtures reutilizables y datos de prueba externos.

## Requisitos

- Node.js 24
- npm
- Playwright Test 1.64.1
- Navegadores de Playwright instalados para ejecutar las pruebas

## Instalación

Desde la carpeta del proyecto, instala las dependencias y los navegadores:

```bash
npm install
npx playwright install
```

## Configuración del entorno

1. Crea un archivo local `.env` a partir de `.env.example`.
2. Completa las variables con las URLs y credenciales de prueba correspondientes:

```env
BASE_URL=https://aqui-va-tu-url
LOGIN_USER=tu-usuario
LOGIN_PASSWORD=tu-password
USER_PASSWORD=tu-user-password
CONFIRM_USER_PASSWORD=tu-confirm-user-password
```
Las credenciales se leen desde las variables de entorno y no deben guardarse en el repositorio. 

## Ejecución

Puedes ejecutar las pruebas directamente con Playwright o usar los scripts npm definidos en `package.json`.

Ejecuta la suite completa en los proyectos de navegador configurados:

```bash
npx playwright test
npm test
```

Ejecuta la suite solo en Chromium:

```bash
npx playwright test --project=chromium
npm run test:chromium
```

Abre el reporte de Allure generado a partir de los resultados existentes:

```bash
npx allure generate allure-results
npx allure open 
npm run report
```

## Estructura del proyecto

```text
.
├── pages/                     # Page Objects y acciones de cada página.
├── tests/
│   ├── auth/                  # Pruebas de autenticación.
│   ├── register/              # Pruebas demostrativas de registro de empleado, usuario 
│                                y reclamo, además de reportes y esperas.
│                              # Fixtures compartidas y preparación de sesión.
├── test-data/                 # Datos de pruebas en archivos JSON.
├── .env.example               # Plantilla de variables de entorno.
├── playwright.config.js       # Configuración de Playwright y reporteros.
├── package.json               # Dependencias y comandos npm.
└── README.md

La siguiente tabla refleja la ejecución inicial para Chromium. Esa corrida incluyó 7 archivos y 9 pruebas.

| Métrica                       | Valor inicial |
|-------------------------------|-------------: |
| Navegador                     | Chromium      |
| Archivos de prueba ejecutados | 7             |
| Pruebas ejecutadas            | 9            |
| Pruebas aprobadas             | 9            |
| Pruebas fallidas              | 0             |
| Pruebas inestables (flaky)    | 0             |
| Pruebas omitidas              | 0             |
| Duración registrada           | 1,1 m        |
