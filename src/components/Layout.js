import React from 'react';
import Banner from './Banner';

const Layout = ({ children }) => {
  return (
    <div className="min-h-screen bg-neutral-900 text-neutral-100">
      <Banner />
      <main className="main-content">
        {children}
      </main>
    </div>
  );
};

export default Layout;