import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

export const NotFoundPage: React.FC = () => {
  return (
    <section className="flex min-h-[60vh] items-center justify-center bg-surface-grey px-4 py-20">
      <div className="card-corporate max-w-md p-10 text-center">
        <p className="font-heading text-6xl font-extrabold text-navy">404</p>
        <h1 className="mt-3 font-heading text-2xl font-bold text-navy-deep">
          Page Not Found
        </h1>
        <p className="mt-2 text-sm text-ink-body">
          Oops! The page you&apos;re looking for doesn&apos;t exist or has moved.
        </p>
        <Link to="/" className="btn-primary-orange mt-7">
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Return to Home
        </Link>
      </div>
    </section>
  );
};
