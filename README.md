# Derek Lau Resume

Vite + React 個人簡歷網站。推上 `main` 後，GitHub Actions 會自動建置並部署到 GitHub Pages。

網站：https://dereklau1019.github.io/personal_resume/

## 部署

1. 在 GitHub 倉庫打開 **Settings → Pages**。
2. **Build and deployment → Source** 選 **GitHub Actions**。
3. 把這個改動 commit 並 push 到 `main`。workflow `.github/workflows/deploy.yml` 會執行 `npm ci` 與 `npm run build`，再把 `dist/` 發佈到 Pages。
4. 也可以在 **Actions** 分頁手動執行 **Deploy to GitHub Pages**。

本地開發仍然使用根路徑 `/`。只有在 GitHub Actions 裡，Vite `base` 才會設成 `/personal_resume/`。

## 匯出整頁 PDF

在 GitHub 的 **Actions** 分頁選擇 **Export site PDF**，再按 **Run workflow**。
這個 workflow 只會手動執行：它會建置網站、用無頭瀏覽器展開全部技能與專案內容，然後把 PDF 上傳成 artifact。
完成後在該次執行的 **Artifacts** 下載 `derek-lau-resume.pdf`。

# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react/README.md) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type aware lint rules:

- Configure the top-level `parserOptions` property like this:

```js
export default tseslint.config({
  languageOptions: {
    // other options...
    parserOptions: {
      project: ['./tsconfig.node.json', './tsconfig.app.json'],
      tsconfigRootDir: import.meta.dirname,
    },
  },
})
```

- Replace `tseslint.configs.recommended` to `tseslint.configs.recommendedTypeChecked` or `tseslint.configs.strictTypeChecked`
- Optionally add `...tseslint.configs.stylisticTypeChecked`
- Install [eslint-plugin-react](https://github.com/jsx-eslint/eslint-plugin-react) and update the config:

```js
// eslint.config.js
import react from 'eslint-plugin-react'

export default tseslint.config({
  // Set the react version
  settings: { react: { version: '18.3' } },
  plugins: {
    // Add the react plugin
    react,
  },
  rules: {
    // other rules...
    // Enable its recommended rules
    ...react.configs.recommended.rules,
    ...react.configs['jsx-runtime'].rules,
  },
})
```
