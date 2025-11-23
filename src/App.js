import React from 'react';
import { ModelProvider } from './context/ModelContext';
import Home from './pages/Home';
import './App.css';

function App() {
  return (
    <ModelProvider>
      <Home />
    </ModelProvider>
  );
}

export default App;