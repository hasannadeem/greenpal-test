import "@hotwired/turbo-rails";
import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './components/app';

function mount() {
  const container = document.getElementById('react-root');
  if (container) {
    const root = createRoot(container);
    root.render(React.createElement(App));
  }
}

document.addEventListener('turbo:load', mount);