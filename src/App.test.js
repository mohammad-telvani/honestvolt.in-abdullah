import React from 'react';
import { render, screen } from '@testing-library/react';
import App from './App.js';

test('renders HONESTVOLT navigation brand', () => {
  render(React.createElement(App, null));
  const elements = screen.getAllByAltText(/HONESTVOLT/i);
  expect(elements.length).toBeGreaterThan(0);
});
