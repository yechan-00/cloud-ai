// main.jsx
// React 앱의 진입점입니다. App 컴포넌트를 #root 노드에 마운트합니다.
import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './App.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
