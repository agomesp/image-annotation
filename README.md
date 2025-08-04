# Image Annotation

A modern, interactive web application for annotating images with bounding boxes and category classifications. Built with React, TypeScript, and Vite, this tool provides an intuitive interface for image annotation tasks commonly used in computer vision and machine learning projects.

## Features

- **Interactive Image Annotation**: Draw bounding boxes directly on images
- **Category Classification**: Assign categories to images
- **Image Queue Management**: Navigate through multiple images for batch annotation
- **State Management**: Persistent annotation state using Zustand
- **API Integration**: RESTful API integration

## Technology Stack

- **Frontend**: React 18 with TypeScript
- **Build Tool**: Vite for fast development and optimized builds
- **State Management**: Zustand for lightweight, scalable state management
- **Styling**: CSS modules with modern design patterns
- **API**: RESTful API integration with React Query for data fetching
- **UI Components**: Custom component library with accessibility features 

## Running the application
To run the application locally, follow these steps:

1. **Install dependencies**

   Make sure you have [Node.js](https://nodejs.org/) (version 18 or higher recommended) installed.

   ```bash
   npm install
   ```

2. **Start the development server**

   ```bash
   npm run dev
   ```

   This will start the Vite development server. You should see output with a local URL (typically `http://localhost:5173/`). Open this URL in your browser to view the app.

3. **Build for production**

   To create an optimized production build, run:

   ```bash
   npm run build
   ```

   The output will be in the `dist` directory.

4. **Preview the production build**

   After building, you can preview the production build locally:

   ```bash
   npm run preview
   ```

   This will serve the contents of the `dist` directory at a local URL.

---

**Notes:**
- If you encounter issues with dependencies, try deleting `node_modules` and `package-lock.json` and running `npm install` again.
- The application uses React, TypeScript, Vite, and Zustand for state management.

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type-aware lint rules:

```js
export default tseslint.config([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...

      // Remove tseslint.configs.recommended and replace with this
      ...tseslint.configs.recommendedTypeChecked,
      // Alternatively, use this for stricter rules
      ...tseslint.configs.strictTypeChecked,
      // Optionally, add this for stylistic rules
      ...tseslint.configs.stylisticTypeChecked,

      // Other configs...
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```

You can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x'
import reactDom from 'eslint-plugin-react-dom'

export default tseslint.config([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```
