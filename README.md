# Loterias App

App para consulta de resultados fictícios de loterias Caixa.

API disponível em <https://loteriascaixa-api.herokuapp.com/>

## Table of contents

- [Overview](#overview)
  - [The challenge](#the-challenge)
  - [Screencast preview](#screencast-preview)
  - [Live preview](#live-preview)
- [My process](#my-process)
  - [Built with](#built-with)
  - [Step-by-step](#step-by-step)
  - [Pain points](#pain-points)
  - [What I learned](#what-i-learned)
  - [Continued development](#continued-development)

## Overview

### The challenge

Users should be able to:

- View the optimal layout for each of the website's pages depending on their device's screen size
- View each lottery page and their results, draw number and date.

### Screencast preview

![WYSIWYG](./preview.gif)

### Live preview

- Live Site URL: [Loterias App on GH Pages](https://jvmdo.github.io/loterias-app)

## My process

### Built with

- Vite + React + TypeScript
- Router DOM
- Stitches (CSS-in-JS)
- Alova (HTTP client)
- Radix UI (navigation menu and select)
- Mobile-first workflow

### Step-by-step

1. Build the page structure
2. Add layout and styling
3. Setup router and implement navigation
4. Understand the API

### Pain points

- Build the semicircle detail that matches the design

- I build the semicircle in a way that the header should `hidden` any overflow. This behavior forced me to include a `max-height` and scroll in the navigation select. Otherwise, it would be cropped in some screens.

### What I learned

- Alova is a strong contender to Axios

- Router DOM loaders

- Stitches' `variants`

- Fluid design

### Continued development

- Include error boundaries
