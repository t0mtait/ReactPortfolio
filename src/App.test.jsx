import { describe, test, expect, beforeEach } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import App from './App';

describe('App', () => {
  beforeEach(() => {
    localStorage.clear();
    document.documentElement.classList.add('dark');
    document.head.innerHTML = '<meta name="theme-color" content="#000000" />';
  });

  test('renders portfolio without crashing', () => {
    render(<App />);
    expect(screen.getByText('tomjt.com')).toBeInTheDocument();
  });

  test('renders main landmark and skip link', () => {
    const { container } = render(<App />);
    expect(container.querySelector('main#main-content')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /skip to main content/i })).toHaveAttribute('href', '#main-content');
  });

  test('renders theme toggle buttons and toggles theme', () => {
    render(<App />);
    const toggles = screen.getAllByRole('button', { name: /toggle theme/i });
    expect(toggles.length).toBe(2);

    const meta = document.querySelector('meta[name="theme-color"]');
    expect(document.documentElement).toHaveClass('dark');
    expect(meta).toHaveAttribute('content', '#000000');

    fireEvent.click(toggles[0]);
    expect(document.documentElement).not.toHaveClass('dark');
    expect(meta).toHaveAttribute('content', '#fafafa');

    fireEvent.click(toggles[1]);
    expect(document.documentElement).toHaveClass('dark');
    expect(meta).toHaveAttribute('content', '#000000');
  });

  test('renders contact section with email', () => {
    render(<App />);
    expect(screen.getByText('mail@tomjt.com')).toBeInTheDocument();
  });

  test('renders renamed project and private repo badge', () => {
    render(<App />);
    expect(screen.getByText('Playwright E2E Test Suite')).toBeInTheDocument();
    expect(screen.queryByText(/^Testing$/)).toBeNull();
    expect(screen.getByText('Private Repo')).toBeInTheDocument();
  });
});
