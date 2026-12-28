import { cleanup, fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import { afterEach, beforeEach, describe, it, expect, vi } from 'vitest';
import '@testing-library/jest-dom/vitest';
import App from '../App';
import blogPosts from './fixtures/blogPosts';
import projects from './fixtures/projects';
import { experience, socials, techStack } from './fixtures/portfolio';

const apiProjects = projects.map((project) => ({
  ...project,
  slug: project.id,
}));

const apiBlogPosts = blogPosts.map((post) => ({
  ...post,
  slug: post.id,
}));

function jsonResponse(body, status = 200) {
  return {
    ok: status >= 200 && status < 300,
    status,
    json: async () => body,
  };
}

beforeEach(() => {
  vi.stubGlobal('fetch', vi.fn(async (url, options = {}) => {
    const requestUrl = String(url);

    if (requestUrl.includes('/api/v1/projects?')) {
      return jsonResponse(apiProjects);
    }

    if (requestUrl.includes('/api/v1/blog?')) {
      return jsonResponse(apiBlogPosts);
    }

    if (requestUrl.endsWith('/api/v1/experience')) {
      return jsonResponse(experience);
    }

    if (requestUrl.endsWith('/api/v1/tech-stack')) {
      return jsonResponse(techStack);
    }

    if (requestUrl.endsWith('/api/v1/socials')) {
      return jsonResponse(socials);
    }

    const projectMatch = requestUrl.match(/\/api\/v1\/projects\/([^/?]+)$/);
    if (projectMatch) {
      const project = apiProjects.find(({ slug }) => slug === projectMatch[1]);
      return project
        ? jsonResponse(project)
        : jsonResponse({ error: { code: 'NOT_FOUND', message: 'Project not found.' } }, 404);
    }

    const blogMatch = requestUrl.match(/\/api\/v1\/blog\/([^/?]+)$/);
    if (blogMatch) {
      const post = apiBlogPosts.find(({ slug }) => slug === blogMatch[1]);
      return post
        ? jsonResponse(post)
        : jsonResponse({ error: { code: 'NOT_FOUND', message: 'Article not found.' } }, 404);
    }

    if (requestUrl.endsWith('/api/v1/contact')) {
      return jsonResponse({ id: 'inquiry-id' }, 201);
    }

    if (requestUrl.endsWith('/api/v1/newsletter/subscriptions')) {
      return jsonResponse({ id: 'subscriber-id' }, 201);
    }

    throw new Error(`Unexpected API request: ${requestUrl} ${options.method ?? 'GET'}`);
  }));
});

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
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

  it('renders home page sections from the API', async () => {
    render(<App />);

    expect(await screen.findByRole('heading', { name: 'Engineer · Acme' })).toBeInTheDocument();
    expect(screen.getByText('2024—Now')).toBeInTheDocument();
    expect(screen.getByText('2021—2024')).toBeInTheDocument();
    expect(await screen.findByText('Python, Flask')).toBeInTheDocument();
    expect(await screen.findByRole('link', { name: /Sample Web Application/ })).toHaveAttribute(
      'href',
      '/projects/sample-web-application',
    );
    expect(await screen.findByRole('link', { name: /Designing Calm Interfaces/ })).toHaveAttribute(
      'href',
      '/blog/designing-calm-interfaces',
    );
  });

  it('lists featured projects first and limits the home preview to three', async () => {
    const entries = [1, 2, 3, 4].map((number) => ({
      id: `id-${number}`,
      slug: `project-${number}`,
      title: `Project ${number}`,
      is_featured: number === 4,
    }));
    const defaultFetch = fetch.getMockImplementation();
    fetch.mockImplementation(async (url, options) => (
      String(url).includes('/api/v1/projects?') ? jsonResponse(entries) : defaultFetch(url, options)
    ));
    render(<App />);

    await screen.findByRole('heading', { name: 'Project 4' });
    expect(screen.getAllByRole('heading', { name: /^Project \d$/ }).map((heading) => heading.textContent))
      .toEqual(['Project 4', 'Project 1', 'Project 2']);
  });

  it('keeps other home sections visible when one request fails', async () => {
    const defaultFetch = fetch.getMockImplementation();
    fetch.mockImplementation(async (url, options) => (
      String(url).endsWith('/api/v1/experience')
        ? jsonResponse({ error: { message: 'Service unavailable.' } }, 503)
        : defaultFetch(url, options)
    ));
    render(<App />);

    expect(await screen.findByRole('alert')).toHaveTextContent(
      'Unable to load experience: Service unavailable.',
    );
    expect(await screen.findByText('Python, Flask')).toBeInTheDocument();
  });

  it('shows empty states when the API has no home content', async () => {
    fetch.mockImplementation(async () => jsonResponse([]));
    render(<App />);

    expect(await screen.findByText('No experience has been added yet.')).toBeInTheDocument();
    expect(await screen.findByText('No technologies have been added yet.')).toBeInTheDocument();
    expect(await screen.findByText('No published projects are available yet.')).toBeInTheDocument();
    expect(await screen.findByText('No published articles are available yet.')).toBeInTheDocument();
    expect(screen.queryByRole('navigation', { name: 'Social links' })).not.toBeInTheDocument();
  });

  it('renders social links from the API in the footer', async () => {
    render(<App />);

    const socialNavigation = within(await screen.findByRole('navigation', { name: 'Social links' }));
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

  it('submits the contact form with its selected inquiry type', async () => {
    render(<App />);

    fireEvent.click(
      within(screen.getByRole('navigation', { name: 'Primary' })).getByRole('link', {
        name: 'Contact',
      }),
    );
    await waitFor(() => {
      expect(screen.getByRole('heading', { name: 'Reach Out' })).toBeInTheDocument();
    });

    expect(await screen.findByRole('link', { name: /Code repositories/ })).toHaveAttribute(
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
      'Your message about Freelance Project was sent.',
    );
    const contactRequest = fetch.mock.calls.find(([url]) => String(url).endsWith('/api/v1/contact'));
    expect(contactRequest[1].method).toBe('POST');
    expect(JSON.parse(contactRequest[1].body)).toEqual({
      name: 'Alex Rivera',
      email: 'alex@example.com',
      message: 'I would like to discuss a project.',
      inquiryType: 'Freelance Project',
      website: '',
    });
    expect(screen.queryByRole('heading', { name: 'Message sent' })).not.toBeInTheDocument();
  });

  it('surfaces contact API validation errors without showing success', async () => {
    render(<App />);

    fireEvent.click(
      within(screen.getByRole('navigation', { name: 'Primary' })).getByRole('link', {
        name: 'Contact',
      }),
    );
    await screen.findByRole('heading', { name: 'Reach Out' });
    fireEvent.change(screen.getByRole('textbox', { name: 'Name' }), {
      target: { value: 'Alex Rivera' },
    });
    fireEvent.change(screen.getByRole('textbox', { name: 'Email' }), {
      target: { value: 'alex@example.com' },
    });
    fireEvent.change(screen.getByRole('textbox', { name: 'Message' }), {
      target: { value: 'Hello.' },
    });
    await screen.findByRole('link', { name: /Code repositories/ });
    fetch.mockResolvedValueOnce(jsonResponse({
      error: {
        code: 'VALIDATION_ERROR',
        message: 'Request data is invalid.',
        details: { email: ['Not a valid email address.'] },
      },
    }, 400));
    fireEvent.submit(screen.getByRole('form', { name: 'Contact form' }));

    expect(await screen.findByRole('alert')).toHaveTextContent(
      'Request data is invalid. email: Not a valid email address.',
    );
    expect(screen.queryByText(/was sent/)).not.toBeInTheDocument();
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

    await screen.findByRole('button', { name: 'Systems' });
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

  it('shows a not-found state for an unknown project slug', async () => {
    window.history.replaceState(null, '', '/projects/unknown-project');
    render(<App />);

    expect(await screen.findByRole('heading', { name: 'This project is unavailable.' })).toBeInTheDocument();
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

    await screen.findByRole('button', { name: 'Engineering' });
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

  it('renders the article Markdown when the API provides it', async () => {
    vi.stubGlobal('fetch', vi.fn(async () => jsonResponse({
      ...apiBlogPosts[0],
      markdown: '# Intro\n\nSome **bold** text and a [link](https://example.com).\n\n- One\n- Two\n\n```\nconst a = 1\n```\n\n<script>bad()</script>',
    })));
    window.history.replaceState(null, '', '/blog/designing-calm-interfaces');
    const { container } = render(<App />);

    expect(await screen.findByRole('heading', { name: 'Intro', level: 2 })).toBeInTheDocument();
    expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1);
    expect(screen.getByText('bold').tagName).toBe('STRONG');
    expect(screen.getByRole('link', { name: 'link' })).toHaveAttribute('href', 'https://example.com');
    const content = container.querySelector('.blog-detail__content');
    expect(within(content).getAllByRole('listitem')).toHaveLength(2);
    expect(content.querySelector('pre code')).toHaveTextContent('const a = 1');
    expect(content.querySelector('script')).toBeNull();
  });

  it('submits newsletter subscriptions to the API', async () => {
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
      "You're subscribed to new article updates.",
    );
    const newsletterRequest = fetch.mock.calls.find(([url]) => (
      String(url).endsWith('/api/v1/newsletter/subscriptions')
    ));
    expect(newsletterRequest[1].method).toBe('POST');
    expect(JSON.parse(newsletterRequest[1].body)).toEqual({ email: 'reader@example.com', website: '' });
    fireEvent.click(screen.getByRole('button', { name: 'Use a different email' }));
    expect(screen.getByRole('textbox', { name: 'Email address' })).toHaveFocus();
  });

  it('renders a not-found state for an unknown article slug', async () => {
    window.history.replaceState(null, '', '/blog/unknown-article');
    render(<App />);

    expect(await screen.findByRole('heading', { name: 'This article is unavailable.' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Back to all writing/ })).toHaveAttribute('href', '/blog');
  });
});
