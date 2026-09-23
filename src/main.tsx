import React from 'react';
import ReactDOM from 'react-dom/client';
import { App } from './App.js';
import { AuthProvider } from './context/AuthContext.js';
import { AccessibilityProvider } from './context/AccessibilityContext.js';
import { OfflineSyncProvider } from './context/OfflineSyncContext.js';
import './index.css';

ReactDOM.createRoot(document.getElementById('root') as HTMLElement).render(
  <React.StrictMode>
    <OfflineSyncProvider>
      <AccessibilityProvider>
        <AuthProvider>
          <App />
        </AuthProvider>
      </AccessibilityProvider>
    </OfflineSyncProvider>
  </React.StrictMode>
);