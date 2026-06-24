import * as React from 'react';

export const BaseWindow = ({ title, children }: { title: string, children: React.ReactNode }) =>
  React.createElement(
    'div',
    { className: 'absolute top-10 right-10 bg-stone-800 border-4 border-stone-600 p-4 shadow-xl' },
    React.createElement('h2', { className: 'text-amber-500 font-bold mb-2' }, title),
    children
  );