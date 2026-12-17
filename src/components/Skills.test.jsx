import { describe, test, expect } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import Skills from './Skills';

describe('Skills', () => {
  test('filter button toggles aria-pressed, shows reset and keeps badges mounted', () => {
    render(<Skills />);
    const btn = screen.getByRole('button', { name: /frontend/i });
    expect(btn).toHaveAttribute('aria-pressed', 'false');
    const badge = screen.getByText('Python');

    fireEvent.click(btn);
    expect(btn).toHaveAttribute('aria-pressed', 'true');
    expect(screen.getByText('Reset filter ✕')).toBeInTheDocument();
    expect(screen.getByText('Python')).toBe(badge);

    fireEvent.click(screen.getByText('Reset filter ✕'));
    expect(btn).toHaveAttribute('aria-pressed', 'false');
    expect(screen.queryByText('Reset filter ✕')).toBeNull();
  });
});
