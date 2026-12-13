# Personal Portfolio — Work in Progress

My personal portfolio website, built with React and Vite to present my background, technical skills and projects.

> **Status: Under development.**  
> This website is not finished. Content, styling and functionality may be incomplete or change as development continues.

## About

The portfolio is intended to bring together my work in robotics, embedded systems, software development and machine learning, alongside information about my education and experience.

## Technologies

- React
- JavaScript
- HTML and CSS
- Vite
- ESLint

## View the Website

**[Open the live portfolio](https://fridaberge.github.io/website/)**

The website is hosted on GitHub Pages and can be viewed directly in your browser—no downloads or installation required.

> **Work in progress:** The website is not finished. Some content, styling and features may be incomplete or change.

## Running Locally

### Prerequisites

Install Node.js and npm. Use a Node.js version compatible with the Vite version listed in `package.json`.

### 1. Clone the repository

```bash
git clone https://github.com/fridaberge/website.git
cd website
```

### 2. Install dependencies

```bash
npm ci
```

This installs the dependencies recorded in `package-lock.json`.

### 3. Start the development server

```bash
npm run dev
```

Open the local URL printed in the terminal.

The development server updates the page as you edit the source files.

### 4. Stop the server

Press `Ctrl+C` in the terminal.

## Production Build

Create a production build:

```bash
npm run build
```

The generated files are placed in the `dist/` folder.

To preview the build locally:

```bash
npm run preview
```

Open the URL printed in the terminal. This preview server is for checking the build locally, not for production hosting.

## Project Structure

```text
website/
├── .github/
│   └── workflows/   # GitHub Actions workflow files
├── public/          # Static assets
├── src/             # React source code and styles
├── index.html       # HTML entry point
├── package.json     # Project scripts and dependencies
├── package-lock.json
├── vite.config.js   # Vite configuration
└── README.md
```

## Planned Work

- Complete and review the portfolio content.
- Refine the layout and visual design.
- Improve responsiveness across screen sizes.
- Review accessibility and navigation.
- Test links and project information.

This list describes intended improvements, not completed features.

## Author

**Frida Berge**

- [GitHub](https://github.com/fridaberge)
- [LinkedIn](https://www.linkedin.com/in/fridatberge)
