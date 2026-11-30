# QuizSphere

[![Netlify Status](https://api.netlify.com/api/v1/badges/YOUR-SITE-ID/deploy-status)](https://app.netlify.com/sites/quizsphere-yrsx/deploys)

An interactive browser-based quiz application built with HTML, CSS, and JavaScript, featuring automated unit testing via GitHub Actions and continuous deployment on Netlify.

## Live Demo
👉 **[Play QuizSphere Live](https://quizsphere-yrsx.netlify.app)**

## Project Structure
- `index.html` – Main quiz interface
- `style.css` – Layout and responsive styling
- `questions.js` – Quiz question bank
- `script.js` – Quiz state and pure scoring logic (`calculateScore`)
- `test.js` – Node.js unit tests for score calculation
- `.github/workflows/test.yml` – GitHub Actions CI pipeline