import React from 'react';

export const HomePage: React.FC = () => {
  return (
    <main className="pt-[120px] px-edge-margin-mobile md:px-edge-margin-desktop text-primary dark:text-on-primary">
      <section className="min-h-[707px] flex flex-col justify-center">
        <div className="max-w-container-max mx-auto w-full text-center">
          <h1 className="font-display text-headline-lg-mobile md:text-display leading-tight">
            NOTEBOOK PROJECT
          </h1>
          <p className="font-body-lg text-secondary dark:text-secondary-fixed mt-4">
            Navigation has been integrated via StitchAI.
          </p>
        </div>
      </section>
    </main>
  );
};
