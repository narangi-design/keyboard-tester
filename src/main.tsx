import ReactDOM from "react-dom/client";
import { StrictMode } from 'react'
import './index.css'
import App from './App'

const root = ReactDOM.createRoot(document.getElementById("root") as HTMLElement)

root.render(
  <StrictMode>
    <div className="layout">
      <App />
    </div>
    <footer>
      <p>This is a learning project for mastering TypeScript and React. The application is designed for desktop use only and currently only checks ANSI-104 standard keyboards.</p>
      <p>Check out the <a href="https://github.com/narangi-design/keyboard-tester">project repository on GitHub</a>.</p>
    </footer>
  </StrictMode>,
)