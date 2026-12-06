import React from 'react';
import { createRoot } from 'react-dom/client';
import { App } from './App';
import slides from '../compacta/deck.json';
import '@fontsource-variable/jetbrains-mono';
import './styles.css';

createRoot(document.getElementById('root')!).render(<React.StrictMode><App deck={slides} compact /></React.StrictMode>);
