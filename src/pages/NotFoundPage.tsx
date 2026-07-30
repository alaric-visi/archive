import React from 'react';
import { Link } from 'react-router-dom';

export const NotFoundPage: React.FC = () => {
  return (
    <main className="min-h-screen w-full max-w-container-max mx-auto flex flex-col justify-center items-center pt-[140px] px-8 text-center">
      <h1 className="font-display text-[120px] leading-none uppercase text-primary dark:text-on-primary font-extrabold mb-8">
        404
      </h1>
      <p className="font-body-lg text-primary dark:text-on-primary max-w-lg mb-12">
        The page you are looking for has been moved, deleted, or possibly never existed.
      </p>
      <Link 
        to="/"
        className="bg-primary text-on-primary dark:bg-on-primary dark:text-primary px-8 py-4 font-label-mono text-label-mono uppercase hover:bg-background hover:text-primary dark:hover:bg-background dark:hover:text-on-primary border-2 border-primary dark:border-on-primary transition-all duration-0"
      >
        Return Home
      </Link>
    </main>
  );
};
