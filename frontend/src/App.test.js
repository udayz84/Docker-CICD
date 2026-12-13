import { render, screen, fireEvent } from '@testing-library/react';
import App from './App';

beforeEach(() => {
  localStorage.clear();
});

test('renders the todo heading', () => {
  render(<App />);
  expect(screen.getByText(/my to-dos/i)).toBeInTheDocument();
});

test('can add a todo', () => {
  render(<App />);
  const input = screen.getByPlaceholderText(/what needs to be done/i);
  fireEvent.change(input, { target: { value: 'Buy milk' } });
  fireEvent.click(screen.getByText(/add/i));
  expect(screen.getByText('Buy milk')).toBeInTheDocument();
});
