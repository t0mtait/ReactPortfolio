import { describe, test, expect } from 'vitest';
import { render, screen, fireEvent, within } from '@testing-library/react';
import Navbar from './Navbar';
import { ThemeProvider } from '../contexts/ThemeContext';

const setup = () =>
  render(
    <ThemeProvider>
      <Navbar />
    </ThemeProvider>
  );

describe('Navbar mobile menu', () => {
  test('links are not focusable when closed, focusable when open, and Escape closes', () => {
    const { container } = setup();
    const menu = container.querySelector('#mobile-menu');
    const links = () => within(menu).getAllByText(/About|Skills|Experience|Projects|Contact/).map((n) => n.closest('a'));

    expect(menu).toHaveAttribute('aria-hidden', 'true');
    links().forEach((a) => expect(a).toHaveAttribute('tabindex', '-1'));

    fireEvent.click(screen.getByRole('button', { name: /toggle navigation menu/i }));
    expect(menu).toHaveAttribute('aria-hidden', 'false');
    links().forEach((a) => expect(a).toHaveAttribute('tabindex', '0'));

    fireEvent.keyDown(document, { key: 'Escape' });
    expect(menu).toHaveAttribute('aria-hidden', 'true');
    links().forEach((a) => expect(a).toHaveAttribute('tabindex', '-1'));
  });
});
