import { Component, type ReactNode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import './styles/globals.css';
import './styles/cinematic.css';

class PortfolioBoundary extends Component<{ children: ReactNode }> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  render() {
    if (!this.state.failed) return this.props.children;
    return (
      <main role="alert">
        <h1>Parth Arora</h1>
        <p>The portfolio could not load. Please refresh or explore my projects on GitHub.</p>
        <a href="https://github.com/ParthAroraDev">Visit GitHub</a>
      </main>
    );
  }
}

createRoot(document.getElementById('root')!).render(
  <PortfolioBoundary>
    <App />
  </PortfolioBoundary>,
);
