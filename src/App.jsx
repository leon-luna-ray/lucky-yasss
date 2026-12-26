import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import Game from './components/Game';
import './assets/styles/main.css';

const App = () => (
  <>
    <header className="container header">
      <h1>Lucky Yasss</h1>
      <p>Refresh if you're lucky!</p>
    </header>
    <main className="container">
      <Game />
    </main>
    <footer className="container footer">
      <p>
        © {new Date().getFullYear()} <a href="https://www.rayluna.dev/">rayluna.dev</a>
      </p>
    </footer>
  </>
);

createRoot(document.getElementById('app')).render(
  <StrictMode>
    <App />
  </StrictMode>
);
