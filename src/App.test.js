import { render, screen } from '@testing-library/react';
import App from './App';

test('renders the portfolio title', () => {
  global.fetch = jest.fn(() => Promise.reject(new Error('offline')));
  render(<App />);
  expect(screen.getByRole('heading', { level: 1, name: 'Sahil Rafiq' })).toBeInTheDocument();
});
