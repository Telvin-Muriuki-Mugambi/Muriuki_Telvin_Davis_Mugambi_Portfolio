import { cleanup, fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import { afterEach, describe, it, expect } from 'vitest';
import '@testing-library/jest-dom/vitest';
import App from '../App';

afterEach(() => {
  cleanup();
  window.history.replaceState(null, '', '/');
});

describe('App Component', () => {
  it('renders the home page and shared layout', () => {
    render(<App />);

    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(
      'I build thoughtful, reliable digital experiences.',
    );
    expect(screen.getByRole('navigation', { name: 'Primary' })).toBeInTheDocument();
    expect(screen.getByRole('contentinfo')).toBeInTheDocument();
  });

  it('opens the mobile navigation and closes it after selecting a link', async () => {
    render(<App />);

    const menuButton = screen.getByRole('button', { name: 'Open navigation menu' });
    fireEvent.click(menuButton);
    expect(menuButton).toHaveAttribute('aria-expanded', 'true');

    const mobileNavigation = within(screen.getByRole('navigation', { name: 'Mobile navigation' }));
    fireEvent.click(mobileNavigation.getByRole('link', { name: 'Projects' }));
    expect(menuButton).toHaveAttribute('aria-expanded', 'false');
    await waitFor(() => {
      expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Projects');
    });
    expect(window.location.pathname).toBe('/projects');
    expect(screen.getByRole('link', { name: 'Projects' })).toHaveAttribute('aria-current', 'page');
  });

  it('returns to the home route when the brand is clicked', async () => {
    render(<App />);

    fireEvent.click(screen.getByRole('link', { name: 'Projects' }));
    await waitFor(() => expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Projects'));

    fireEvent.click(screen.getByRole('link', { name: 'Telvin Muriuki' }));
    await waitFor(() => expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('I build thoughtful, reliable digital experiences.'));
    expect(window.location.pathname).toBe('/');
  });
});
