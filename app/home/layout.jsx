import React from 'react';
import Navbar from '../components/layout/Navbar';

export default function HomeLayout({ children }) {
  return (
    <div>
      <Navbar />
      <main>{children}</main> {/* It's good practice to wrap page content in a <main> tag */}
    </div>
  );
}