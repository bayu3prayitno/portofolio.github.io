import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'

// Restore the path carried by the GitHub Pages 404 redirect.
const { pathname, search, hash } = window.location;
if (search.startsWith('?/')) {
  const [path, ...params] = search.slice(2).split('&');
  const query = params.length ? '?' + params.join('&').replaceAll('~and~', '&') : '';
  window.history.replaceState(null, '', pathname + path.replaceAll('~and~', '&') + query + hash);
}

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
