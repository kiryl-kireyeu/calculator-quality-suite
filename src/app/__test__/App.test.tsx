import { render, screen } from '@testing-library/react';
import { expect, test } from 'vitest';
import { App } from '../App';

test('renders app shell title', () => {
  render(<App />);
  expect(screen.getByRole('heading', { name: /calculator suite/i })).toBeInTheDocument();
});
