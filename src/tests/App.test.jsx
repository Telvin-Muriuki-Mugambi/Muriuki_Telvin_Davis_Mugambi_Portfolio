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

  it('renders the provided social links in the footer', () => {
    render(<App />);

    const socialNavigation = within(screen.getByRole('navigation', { name: 'Social links' }));
    expect(socialNavigation.getByRole('link', { name: 'GitHub' })).toHaveAttribute(
      'href',
      'https://github.com/Telvin-Muriuki-Mugambi',
    );
    expect(socialNavigation.getByRole('link', { name: 'LinkedIn' })).toHaveAttribute(
      'href',
      'https://www.linkedin.com/in/telvin-muriuki-davis-mugambi/',
    );
    expect(socialNavigation.getByRole('link', { name: 'X' })).toHaveAttribute(
      'href',
      'https://x.com/Muriuki_Telvin',
    );
  });

  it('renders the contact form and shows that submissions are not sent yet', async () => {
    render(<App />);

    fireEvent.click(
      within(screen.getByRole('navigation', { name: 'Primary' })).getByRole('link', {
        name: 'Contact',
      }),
    );
    await waitFor(() => {
      expect(screen.getByRole('heading', { name: 'Reach Out' })).toBeInTheDocument();
    });

    expect(screen.getByRole('link', { name: /Code repositories/ })).toHaveAttribute(
      'href',
      'https://github.com/Telvin-Muriuki-Mugambi',
    );
    fireEvent.click(screen.getByRole('button', { name: 'Freelance Project' }));
    fireEvent.change(screen.getByRole('textbox', { name: 'Name' }), {
      target: { value: 'Alex Rivera' },
    });
    fireEvent.change(screen.getByRole('textbox', { name: 'Email' }), {
      target: { value: 'alex@example.com' },
    });
    fireEvent.change(screen.getByRole('textbox', { name: 'Message' }), {
      target: { value: 'I would like to discuss a project.' },
    });
    fireEvent.submit(screen.getByRole('form', { name: 'Contact form' }));

    expect(await screen.findByRole('status')).toHaveTextContent(
      'Your message about Freelance Project has not been sent',
    );
    expect(screen.queryByRole('heading', { name: 'Message sent' })).not.toBeInTheDocument();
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
      expect(screen.getByRole('heading', { name: 'Selected Work & Case Studies' })).toBeInTheDocument();
    });
    expect(window.location.pathname).toBe('/projects');
    expect(screen.getByRole('link', { name: 'Projects' })).toHaveAttribute('aria-current', 'page');
  });

  it('returns to the home route when the brand is clicked', async () => {
    render(<App />);

    fireEvent.click(screen.getByRole('link', { name: 'Projects' }));
    await waitFor(() => {
      expect(screen.getByRole('heading', { name: 'Selected Work & Case Studies' })).toBeInTheDocument();
    });

    fireEvent.click(screen.getByRole('link', { name: 'Telvin Muriuki' }));
    await waitFor(() => expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('I build thoughtful, reliable digital experiences.'));
    expect(window.location.pathname).toBe('/');
  });

  it('filters projects and opens the selected project detail route', async () => {
    render(<App />);

    fireEvent.click(screen.getByRole('link', { name: 'Projects' }));
    await waitFor(() => {
      expect(screen.getByRole('heading', { name: 'Selected Work & Case Studies' })).toBeInTheDocument();
    });
    expect(screen.getByRole('heading', { name: 'Interested in working together?' })).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Systems' }));
    expect(screen.getByRole('link', { name: /Sample Systems Project/ })).toBeInTheDocument();
    expect(screen.queryByRole('link', { name: /Sample Web Application/ })).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole('link', { name: /Sample Systems Project/ }));
    await waitFor(() => {
      expect(screen.getByRole('heading', { name: 'Sample Systems Project' })).toBeInTheDocument();
    });
    expect(window.location.pathname).toBe('/projects/sample-systems-project');
    expect(screen.getByRole('heading', { name: 'The challenge' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Working on something similar?' })).toBeInTheDocument();
  });

  it('shows a not-found state for an unknown project ID', () => {
    window.history.replaceState(null, '', '/projects/unknown-project');
    render(<App />);

    expect(screen.getByRole('heading', { name: 'This project is unavailable.' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Back to all projects/ })).toHaveAttribute('href', '/projects');
  });

  it('filters articles and opens the selected article detail route', async () => {
    render(<App />);

    fireEvent.click(screen.getByRole('link', { name: 'Blog' }));
    await waitFor(() => {
      expect(screen.getByRole('heading', { name: 'Writing' })).toBeInTheDocument();
    });
    expect(screen.getByRole('heading', { name: "Read new essays when they're published" })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Subscribe' })).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Engineering' }));
    expect(screen.getByRole('link', { name: /Why a Plain SQLite Cache/ })).toBeInTheDocument();
    expect(screen.queryByRole('link', { name: /Designing Calm Interfaces/ })).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole('link', { name: /Why a Plain SQLite Cache/ }));
    await waitFor(() => {
      expect(screen.getByRole('heading', { name: 'Why a Plain SQLite Cache Can Simplify Client State' })).toBeInTheDocument();
    });
    expect(window.location.pathname).toBe('/blog/plain-sqlite-client-cache');
    expect(screen.getByRole('heading', { name: 'Make the data model explicit' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /All writing/ })).toHaveAttribute('href', '/blog');
    expect(screen.getByRole('heading', { name: "Read new essays when they're published" })).toBeInTheDocument();
  });

  it('explains that the newsletter form is a preview until connected', async () => {
    render(<App />);

    fireEvent.click(screen.getByRole('link', { name: 'Blog' }));
    await waitFor(() => {
      expect(screen.getByRole('heading', { name: 'Writing' })).toBeInTheDocument();
    });

    fireEvent.change(screen.getByRole('textbox', { name: 'Email address' }), {
      target: { value: 'reader@example.com' },
    });
    fireEvent.click(screen.getByRole('button', { name: 'Subscribe' }));

    expect(await screen.findByRole('status')).toHaveTextContent(
      'Newsletter sign-up will be available once the site is connected to a mailing service.',
    );
    fireEvent.click(screen.getByRole('button', { name: 'Use a different email' }));
    expect(screen.getByRole('textbox', { name: 'Email address' })).toHaveFocus();
  });

  it('renders a not-found state for an unknown article ID', () => {
    window.history.replaceState(null, '', '/blog/unknown-article');
    render(<App />);

    expect(screen.getByRole('heading', { name: 'This article is unavailable.' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Back to all writing/ })).toHaveAttribute('href', '/blog');
  });
});
