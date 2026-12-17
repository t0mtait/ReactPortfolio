import { describe, test, expect, vi, afterEach } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import Contact from './Contact';

describe('Contact', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  test('copy button is not nested in a link and mailto has no target', () => {
    render(<Contact />);
    const copyBtn = screen.getByTitle('Copy email address');
    expect(copyBtn.closest('a')).toBeNull();
    const mailLink = screen.getByRole('link', { name: 'Email' });
    expect(mailLink).toHaveAttribute('href', 'mailto:mail@tomjt.com');
    expect(mailLink).not.toHaveAttribute('target');
    expect(screen.getByRole('link', { name: 'GitHub' })).toHaveAttribute('target', '_blank');
  });

  test('clicking Copy writes the email to the clipboard and shows Copied!', async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, 'clipboard', { value: { writeText }, configurable: true });
    render(<Contact />);
    fireEvent.click(screen.getByTitle('Copy email address'));
    await waitFor(() => expect(screen.getAllByText('Copied!').length).toBeGreaterThan(0));
    expect(writeText).toHaveBeenCalledWith('mail@tomjt.com');
  });
});
