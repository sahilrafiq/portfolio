/*
 * Behaviour contracts for the portfolio's functional parts: the EmailJS send path,
 * the live GitHub project list (with the pinned project first) and the profile.json
 * skills/certifications sync. All network access is mocked; no email is ever sent.
 *
 * Each test sets the URL before rendering, so the same assertions hold whether the
 * section lives on one long page or on its own route.
 */
import { render, screen, fireEvent, waitFor, within, act } from '@testing-library/react';
import App from './App';

const GH_API = 'https://api.github.com/users/sahilrafiq/repos?per_page=100&sort=pushed';
const RAW = 'https://raw.githubusercontent.com/sahilrafiq/portfolio';
const EMAILJS_CDN = 'https://cdn.jsdelivr.net/npm/@emailjs/browser@4/dist/email.min.js';

const repo = over => ({
  name: 'r', description: 'desc', fork: false, archived: false, topics: [], language: 'Python',
  homepage: null, html_url: `https://github.com/sahilrafiq/${over.name}`, pushed_at: '2025-01-01T00:00:00Z', ...over,
});

const ghRepos = [
  repo({ name: 'forked-one', fork: true }),
  repo({ name: 'archived-one', archived: true }),
  repo({ name: 'SahilRafiq' }),
  repo({ name: 'secret-one', topics: ['hidden'] }),
  repo({ name: 'live-site', description: 'Has a homepage', language: 'JavaScript', homepage: 'https://live.example.com', topics: ['react', 'vite', 'ui', 'web', 'extra', 'more'] }),
  repo({ name: 'no-desc', description: null, language: null, homepage: 'example.com' }),
  ...Array.from({ length: 14 }, (_, i) => repo({ name: `bulk-${i + 1}` })),
];

const json = (body, ok = true, status = 200) => Promise.resolve({ ok, status, json: () => Promise.resolve(body) });

function mockFetch({ repos = ghRepos, profile = null, mainProfile = true } = {}) {
  global.fetch = jest.fn(url => {
    const u = String(url);
    if (u === GH_API) return repos instanceof Error ? Promise.reject(repos) : json(repos);
    if (u === `${RAW}/main/public/profile.json`) return profile && mainProfile ? json(profile) : json({}, false, 404);
    if (u === `${RAW}/master/public/profile.json`) return profile && !mainProfile ? json(profile) : json({}, false, 404);
    if (u.endsWith('/profile.json')) return json({}, false, 404);
    return Promise.reject(new Error(`unexpected fetch ${u}`));
  });
}

function renderAt(path) {
  window.history.pushState({}, '', path);
  return render(<App />);
}

// smallest ancestor of `label` that also contains `text`
function groupOf(label, text) {
  let el = screen.getByText(label);
  while (el && !within(el).queryAllByText(text).length) el = el.parentElement;
  return el;
}

const follows = (a, b) => Boolean(a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING);

beforeEach(() => {
  sessionStorage.clear();
  delete window.emailjs;
  jest.spyOn(console, 'error').mockImplementation(() => {});
});
afterEach(() => {
  window.history.pushState({}, '', '/');
  document.querySelectorAll(`script[src="${EMAILJS_CDN}"]`).forEach(s => s.remove());
  console.error.mockRestore && console.error.mockRestore();
});

describe('GitHub projects', () => {
  test('applies the same endpoint, filters, limit and mapping, with featured and pinned first', async () => {
    mockFetch();
    renderAt('/projects');

    const live = await screen.findByText('live-site');
    expect(global.fetch).toHaveBeenCalledWith(GH_API);

    // filtered out: forks, archived, the profile repo and anything topic-tagged "hidden"
    ['forked-one', 'archived-one', 'SahilRafiq', 'secret-one'].forEach(n => expect(screen.queryByText(n)).not.toBeInTheDocument());
    // slice(0, 15): 16 eligible repos, the last one is dropped
    expect(screen.getByText('bulk-13')).toBeInTheDocument();
    expect(screen.queryByText('bulk-14')).not.toBeInTheDocument();

    // mapping: homepage only when it starts with http, description fallback, tech = [language, ...topics].slice(0, 5)
    const liveCard = live.closest('a');
    expect(liveCard).toHaveAttribute('href', 'https://live.example.com');
    ['JavaScript', 'react', 'vite', 'ui', 'web'].forEach(t => expect(within(liveCard).getByText(t)).toBeInTheDocument());
    expect(within(liveCard).queryByText('extra')).not.toBeInTheDocument();
    const noDesc = screen.getByText('no-desc').closest('a');
    expect(noDesc).toHaveAttribute('href', 'https://github.com/sahilrafiq/no-desc');
    expect(within(noDesc).getByText('No description yet.')).toBeInTheDocument();

    // order: featured project, then the pinned project, then live repos
    const featured = screen.getByText('Smart Fatigue Analysis using Gait Sequences');
    const pinned = screen.getByText('Mess Management System');
    expect(follows(featured, pinned)).toBe(true);
    expect(follows(pinned, live)).toBe(true);
    expect(pinned.closest('a')).toHaveAttribute('href', 'https://github.com/mohammad-murasif/Mess-Mangement-System');

    // 10-minute session cache
    const cache = JSON.parse(sessionStorage.getItem('gh-repos-v2'));
    expect(cache.d).toHaveLength(15);
    expect(typeof cache.t).toBe('number');
  });

  test('falls back to the bundled repo list when GitHub fails, pinned project still first', async () => {
    mockFetch({ repos: new Error('offline') });
    renderAt('/projects');

    const pinned = await screen.findByText('Mess Management System');
    const fallback = await screen.findByText('beyond-blogs');
    expect(follows(pinned, fallback)).toBe(true);
    expect(fallback.closest('a')).toHaveAttribute('href', 'https://github.com/sahilrafiq/beyond-blogs');
    expect(screen.getByText('kanban-component').closest('a')).toHaveAttribute('href', 'https://github.com/sahilrafiq/kanban-component-sahilrafiq');
    ['fullstack-task-manager', 'product-filter-cart', 'prompt-engineering-assignment', 'portfolio'].forEach(n => expect(screen.getByText(n)).toBeInTheDocument());
  });

  test('uses a fresh session cache without calling the GitHub API', async () => {
    const d = [{ t: 'cached-repo', d: 'From cache', pushed: '2025-01-01', tech: ['Go'], url: 'https://github.com/sahilrafiq/cached-repo' }];
    sessionStorage.setItem('gh-repos-v2', JSON.stringify({ t: Date.now(), d }));
    mockFetch();
    renderAt('/projects');

    expect(await screen.findByText('cached-repo')).toBeInTheDocument();
    expect(global.fetch).not.toHaveBeenCalledWith(GH_API);
  });

  test('derives the "Seen on GitHub" skills from live repo tech not already listed', async () => {
    mockFetch();
    renderAt('/skills');

    await screen.findByText('Seen on GitHub');
    const group = groupOf('Seen on GitHub', 'vite');
    ['vite', 'ui', 'web'].forEach(t => expect(within(group).getByText(t)).toBeInTheDocument());
    expect(within(group).queryByText('react')).not.toBeInTheDocument();
  });
});

describe('profile.json sync', () => {
  const profile = {
    skills: { 'Data & Analytics': ['SQL'], 'Extra Category': ['Zig'] },
    certifications: [['Org A', 'Cert Alpha', 'Jan 2026'], ['Org B', 'Cert Beta', 'Feb 2026'], ['Org C', 'Cert Gamma', 'Mar 2026']],
  };

  test('falls back from main to master and replaces skills, certifications and the cert count', async () => {
    mockFetch({ repos: [], profile, mainProfile: false });
    const { unmount } = renderAt('/certifications');
    expect((await screen.findAllByText('Cert Gamma')).length).toBeGreaterThan(0);
    const urls = global.fetch.mock.calls.map(c => String(c[0]));
    expect(urls.indexOf(`${RAW}/main/public/profile.json`)).toBeLessThan(urls.indexOf(`${RAW}/master/public/profile.json`));
    unmount();

    mockFetch({ repos: [], profile });
    const second = renderAt('/skills');
    expect(await screen.findByText('Extra Category')).toBeInTheDocument();
    expect(screen.getByText('Zig')).toBeInTheDocument();
    second.unmount();

    mockFetch({ repos: [], profile });
    renderAt('/');
    expect(await screen.findByText('3')).toBeInTheDocument();
  });
});

describe('contact form (EmailJS)', () => {
  const fill = () => {
    fireEvent.change(screen.getByLabelText('Your name'), { target: { value: ' Ada ' } });
    fireEvent.change(screen.getByLabelText('Your email'), { target: { value: 'ada@example.com' } });
    fireEvent.change(screen.getByLabelText('Message'), { target: { value: 'Hello there' } });
  };

  test('rejects empty fields without calling EmailJS', async () => {
    mockFetch({ repos: [] });
    window.emailjs = { init: jest.fn(), send: jest.fn() };
    renderAt('/contact');

    fireEvent.click(await screen.findByRole('button', { name: 'Send message' }));
    expect(await screen.findByText('Fill in all fields.')).toBeInTheDocument();
    expect(window.emailjs.init).not.toHaveBeenCalled();
    expect(window.emailjs.send).not.toHaveBeenCalled();
  });

  test('sends the same payload with the same keys, then shows success and clears the form', async () => {
    mockFetch({ repos: [] });
    let resolveSend;
    window.emailjs = { init: jest.fn(), send: jest.fn(() => new Promise(r => { resolveSend = r; })) };
    renderAt('/contact');

    await screen.findByLabelText('Your name');
    fill();
    fireEvent.click(screen.getByRole('button', { name: 'Send message' }));

    const busy = await screen.findByRole('button', { name: 'Sending…' });
    expect(busy).toBeDisabled();
    expect(window.emailjs.init).toHaveBeenCalledWith('ECsKjLRRQhM8kQbgT');
    expect(window.emailjs.send).toHaveBeenCalledWith('service_wmo96sm', 'template_k0fv2p8', {
      from_name: ' Ada ', from_email: 'ada@example.com', message: 'Hello there', to_name: 'Sahil',
    });

    await act(async () => { resolveSend({ status: 200 }); });
    expect(await screen.findByText("Message sent. I'll get back to you soon.")).toBeInTheDocument();
    expect(screen.getByLabelText('Your name')).toHaveValue('');
    expect(screen.getByLabelText('Your email')).toHaveValue('');
    expect(screen.getByLabelText('Message')).toHaveValue('');
  });

  test('shows the failure message and keeps the typed values when EmailJS rejects', async () => {
    mockFetch({ repos: [] });
    window.emailjs = { init: jest.fn(), send: jest.fn(() => Promise.reject(new Error('nope'))) };
    renderAt('/contact');

    await screen.findByLabelText('Your name');
    fill();
    fireEvent.click(screen.getByRole('button', { name: 'Send message' }));

    expect(await screen.findByText('Sending failed. Email me directly instead.')).toBeInTheDocument();
    expect(screen.getByLabelText('Message')).toHaveValue('Hello there');
  });

  test('loads EmailJS from the same CDN script on first send', async () => {
    mockFetch({ repos: [] });
    renderAt('/contact');

    await screen.findByLabelText('Your name');
    fill();
    fireEvent.click(screen.getByRole('button', { name: 'Send message' }));

    const script = await waitFor(() => {
      const s = document.head.querySelector(`script[src="${EMAILJS_CDN}"]`);
      expect(s).not.toBeNull();
      return s;
    });
    window.emailjs = { init: jest.fn(), send: jest.fn(() => Promise.resolve({ status: 200 })) };
    await act(async () => { script.onload(); });

    expect(await screen.findByText("Message sent. I'll get back to you soon.")).toBeInTheDocument();
    expect(window.emailjs.send).toHaveBeenCalledTimes(1);
  });

  test('clears status messages after the same delays (3s validation, 5s success)', async () => {
    jest.useFakeTimers();
    try {
      mockFetch({ repos: [] });
      window.emailjs = { init: jest.fn(), send: jest.fn(() => Promise.resolve({ status: 200 })) };
      renderAt('/contact');

      fireEvent.click(await screen.findByRole('button', { name: 'Send message' }));
      expect(screen.getByText('Fill in all fields.')).toBeInTheDocument();
      act(() => { jest.advanceTimersByTime(2900); });
      expect(screen.getByText('Fill in all fields.')).toBeInTheDocument();
      act(() => { jest.advanceTimersByTime(200); });
      expect(screen.queryByText('Fill in all fields.')).not.toBeInTheDocument();

      fill();
      await act(async () => { fireEvent.click(screen.getByRole('button', { name: 'Send message' })); });
      expect(screen.getByText("Message sent. I'll get back to you soon.")).toBeInTheDocument();
      act(() => { jest.advanceTimersByTime(4900); });
      expect(screen.getByText("Message sent. I'll get back to you soon.")).toBeInTheDocument();
      act(() => { jest.advanceTimersByTime(200); });
      expect(screen.queryByText("Message sent. I'll get back to you soon.")).not.toBeInTheDocument();
    } finally {
      jest.useRealTimers();
    }
  });
});

describe('experience accordion', () => {
  test('opens the first role by default and toggles like before', async () => {
    mockFetch({ repos: [] });
    renderAt('/experience');

    const first = await screen.findByRole('button', { name: /Data Analyst Intern/ });
    const second = screen.getByRole('button', { name: /Frontend & Webflow Intern/ });
    expect(first).toHaveAttribute('aria-expanded', 'true');
    expect(second).toHaveAttribute('aria-expanded', 'false');

    fireEvent.click(second);
    expect(second).toHaveAttribute('aria-expanded', 'true');
    expect(first).toHaveAttribute('aria-expanded', 'false');

    fireEvent.click(second);
    expect(second).toHaveAttribute('aria-expanded', 'false');
  });
});
