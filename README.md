# Reto de automatización QA para INETUM
Proyecto de pruebas automatizadas para el sistema web Sauce Demo https://www.saucedemo.com/ con la herramienta Playwright usando cucumber, typescript y con el patrón de diseño POM

# Herramientas usadas
- Playwright: versión '^1.40.0' - Framework de automatización web
- Cucumber: versión '^10.3.1' - Framework BDD con Gherkin
- TypeScript: versión '^5.3.3' - Lenguaje backend con tipado
- Node.js: versión '^24.11.1' - Entorno
- Microsoft Edge: Navegador para las pruebas

# Instalación
- Descargar e instalar node
- Descargar e instalar npm
- Descargar e instalar VSCode
- Instalar Plugin VSCode Cucumber
- Instalar Plugin VSCode Playwright Test for VSCode

- Instalar dependencias del npm
npm install

- Instalar navegadores de playwright
npx playwright install msedge

# Ejecutar

- Ejecutar (sin interfaz)
npm test
npm run test:headless

- Ejecutar (con interfaz)
npm run test:headed

# POM
Cada página de la aplicación tiene su propia clase que encapsula:
- Localizadores de elementos
- Métodos de interacción con la página
- Lógica de navegación

Ventajas:
- Código reutilizable y mantenible
- Separación de responsabilidades
- Fácil actualización ante cambios en la UI
- Mejora la legibilidad de los tests

# Reporte
Se genera el reporte en el archivo cucumber-report.html