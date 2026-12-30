import type React from 'react';
import { act, fireEvent, render, screen, within } from '@testing-library/react';
import App from './App';
import Contact, { buildMailtoUrl } from './pages/Contact';
import Projects from './pages/Projects';
import Skills from './pages/Skills';
import Certifications from './pages/Certifications';

jest.mock('react-router-dom', () => {
  const React = require('react') as typeof import('react');

  const RouterLink = ({ to, children, ...props }: React.AnchorHTMLAttributes<HTMLAnchorElement> & { to: string }) =>
    React.createElement('a', { href: to, ...props }, children);

  const RootRoute = ({ children }: { children: React.ReactNode }) => {
    const rootRoute = React.Children.toArray(children).find((child) =>
      React.isValidElement<{ path?: string; element?: React.ReactNode }>(child) && child.props.path === '/'
    );

    return React.isValidElement<{ element?: React.ReactNode }>(rootRoute)
      ? React.createElement(React.Fragment, null, rootRoute.props.element)
      : null;
  };

  return {
    BrowserRouter: ({ children }: { children: React.ReactNode }) => React.createElement(React.Fragment, null, children),
    Routes: RootRoute,
    Route: () => null,
    Link: RouterLink
  };
}, { virtual: true });

test('renders portfolio navigation with writing and certifications links', () => {
  render(<App />);

  expect(screen.getByRole('navigation')).toHaveTextContent(/Goodluck\s*\.dev/i);
  expect(screen.getByRole('link', { name: /writing/i })).toBeInTheDocument();
  expect(screen.getByRole('link', { name: /certifications/i })).toBeInTheDocument();
  expect(screen.getByRole('status', { name: /loading portfolio/i })).toBeInTheDocument();
});

test('removes the startup loading screen after a short delay', () => {
  jest.useFakeTimers();
  render(<App />);
  expect(screen.getByRole('status', { name: /loading portfolio/i })).toBeInTheDocument();
  act(() => {
    jest.advanceTimersByTime(950);
  });

  jest.useRealTimers();
  expect(screen.queryByRole('status', { name: /loading portfolio/i })).not.toBeInTheDocument();
});

test('shows every project, including repository-only projects', () => {
  render(<Projects />);

  expect(screen.getByText('18 projects')).toBeInTheDocument();
  expect(screen.getAllByRole('heading', { level: 3 })).toHaveLength(18);
  expect(screen.getByRole('heading', { name: 'Online Complaint & Incident Reporting' })).toBeInTheDocument();
  expect(screen.getByRole('heading', { name: 'Vercel Project Transfer' })).toBeInTheDocument();
  const transferCard = screen.getByRole('heading', { name: 'Vercel Project Transfer' }).closest('.project-card');
  expect(transferCard).toBeInstanceOf(HTMLElement);
  if (!(transferCard instanceof HTMLElement)) return;
  expect(within(transferCard).getByRole('link', { name: 'Visit site' })).toHaveAttribute(
    'href',
    'https://vercel-transfer-gift.vercel.app'
  );
  expect(within(transferCard).getByRole('img', { name: 'Vercel Project Transfer project preview' })).toHaveAttribute(
    'src',
    '/project-previews/vercel-project-transfer.png'
  );
  expect(within(transferCard).getByRole('link', { name: 'Repository' })).toHaveAttribute(
    'href',
    'https://github.com/G-prompt/vercel_team'
  );
  expect(screen.queryByRole('heading', { name: 'Birthday Surprise Experience' })).not.toBeInTheDocument();
  expect(screen.queryByRole('heading', { name: 'SportyBet Booking-Code Automator' })).not.toBeInTheDocument();
  expect(screen.queryByRole('heading', { name: 'Sports Codes UI Template' })).not.toBeInTheDocument();
  expect(screen.queryByRole('heading', { name: 'Betting Platform' })).not.toBeInTheDocument();
  expect(screen.getByRole('link', { name: 'BeTechified · Assignment 1' })).toHaveAttribute(
    'href',
    'https://github.com/G-prompt/BeTechified-Assgn-1'
  );
  expect(screen.getByRole('link', { name: 'ORDO earlier repo' })).toHaveAttribute(
    'href',
    'https://github.com/G-prompt/Ordo'
  );
  const botCard = screen.getByRole('heading', { name: 'Android 8x8 Block Game AI Bot' }).closest('.project-card');
  expect(botCard).toBeInstanceOf(HTMLElement);
  if (!(botCard instanceof HTMLElement)) return;
  expect(within(botCard).getByRole('link', { name: 'Source code' })).toBeInTheDocument();

  const backendFilter = screen.getByRole('button', { name: 'Backend' });
  fireEvent.click(backendFilter);
  expect(backendFilter).toHaveClass('active');
  expect(screen.getByText('4 projects')).toBeInTheDocument();
  fireEvent.click(screen.getByRole('button', { name: 'Products' }));
  expect(screen.getByText('9 projects')).toBeInTheDocument();
  fireEvent.click(screen.getByRole('button', { name: 'Forked' }));
  expect(screen.getByText('1 project')).toBeInTheDocument();
});

test('shows an icon for every AI tool and assistant', () => {
  const { container } = render(<Skills />);

  expect(screen.getByText('ChatGPT')).toBeInTheDocument();
  expect(screen.getByText('Claude')).toBeInTheDocument();
  expect(screen.getByText('Perplexity')).toBeInTheDocument();
  expect(screen.getByText('DeepSeek')).toBeInTheDocument();
  expect(screen.getByText('GitHub Copilot')).toBeInTheDocument();
  expect(screen.getByText('Cursor AI')).toBeInTheDocument();
  expect(container.querySelectorAll('.ai-card svg')).toHaveLength(6);
});

test('lists all certificate PDFs, including the five Mimo uploads', () => {
  render(<Certifications />);

  expect(screen.getAllByRole('article')).toHaveLength(7);
  const uploadedIds = ['125', '194', '225', '228', '243'];
  uploadedIds.forEach(id => {
    expect(screen.getByRole('heading', { name: `Mimo Certificate ${id}` })).toBeInTheDocument();
  });
  const certificateLinks = screen.getAllByRole('link', { name: 'Open certificate PDF' });
  expect(certificateLinks).toHaveLength(6);
  expect(certificateLinks.map(link => link.getAttribute('href'))).toEqual(
    expect.arrayContaining(uploadedIds.map(id => `/certificates/mimo-certificates-${id}.pdf`))
  );
  expect(screen.getByRole('link', { name: 'Open document' })).toHaveAttribute(
    'href',
    '/certificates/243175-VLSI_System_On_Chip_Design_-_Overview-Goodluck_Emmanuel.pdf'
  );
});

test('provides a direct email backup on the contact page', () => {
  render(<Contact />);

  expect(screen.getByRole('link', { name: 'goodluckelisha21@gmail.com' })).toHaveAttribute(
    'href',
    'mailto:goodluckelisha21@gmail.com'
  );
  expect(screen.getByText(/direct email backup/i)).toBeInTheDocument();
  expect(buildMailtoUrl('Ada Lovelace', 'ada@example.com', 'Let us build a project')).toBe(
    'mailto:goodluckelisha21@gmail.com?subject=Portfolio%20inquiry%20from%20Ada%20Lovelace&body=Name%3A%20Ada%20Lovelace%0AEmail%3A%20ada%40example.com%0A%0ALet%20us%20build%20a%20project'
  );
});
