import React from 'react';
import { createRoot } from 'react-dom/client';
import { message } from './message.js';
createRoot(document.getElementById('root')).render(<h1>{message()}</h1>);
