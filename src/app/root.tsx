import {
  Links,
  Meta,
  Outlet,
  Scripts,
  ScrollRestoration,
} from 'react-router';

import type { Route } from './+types/root';
import './global.css';

export const meta: Route.MetaFunction = () => {
  return [
    { title: 'Hyam Movement - Disability Services Directory' },
    { name: 'description', content: 'Find disability services across Australia' }
  ];
};

export function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <Meta />
        <Links />
      </head>
      <body>
        {children}
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}

export default function App() {
  return <Outlet />;
}

export function ErrorBoundary({ error }: Route.ErrorBoundaryProps) {
  console.error(error);

  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <title>Error - Hyam Movement</title>
        <Meta />
        <Links />
      </head>
      <body>
        <div className="min-h-screen bg-white flex items-center justify-center px-6">
          <div className="max-w-2xl w-full text-center">
            <h1 className="text-4xl font-light text-gray-800 mb-4">
              Something went wrong
            </h1>
            <p className="text-gray-600 font-light mb-8">
              We encountered an error while loading this page.
            </p>
            <a
              href="/"
              className="inline-block bg-gray-800 hover:bg-gray-900 text-white px-6 py-3 rounded-full font-light transition-all duration-300"
            >
              Go Home
            </a>
          </div>
        </div>
        <Scripts />
      </body>
    </html>
  );
}
