# Bootstrap Task 2 — migrated from your Task1 repo

This project reproduces the UI from your Task1 repository (https://github.com/Avaneesh-23/bootstrap-task) using **Nunjucks templates** and **Vite** as required in Task 2.
Folder structure:
- src/templates/ (nunjucks templates)
- src/assets/ (css, js, img)
- dist/ (compiled output)

How to run:
1. npm install
2. npm run build     # renders templates into dist/
3. npm run preview   # serves dist at http://localhost:5174
4. npm run deploy    # deploys dist to gh-pages (after adding remote)

Notes:
- Contact form uses localStorage for demo (same as Task1). To get real submissions, integrate Formspree or Netlify Forms before deploying.