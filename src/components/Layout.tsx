import React from "react";
import { Link } from "react-router-dom";
import { MadeWithDyad } from "./made-with-dyad";

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  return (
    <div className="min-h-screen flex flex-col font-sans">
      <header className="bg-ems-dark-blue text-white p-4 shadow-md">
        <div className="container mx-auto flex justify-between items-center">
          <Link to="/" className="text-2xl font-bold text-ems-gold font-serif">
            EMS Nexus
          </Link>
          <p className="text-sm md:text-base">Connecting People to Lifesaving Care</p>
        </div>
      </header>
      <main className="flex-grow container mx-auto p-4">
        {children}
      </main>
      <footer className="bg-ems-dark-blue text-white p-4 text-center text-sm">
        <MadeWithDyad />
      </footer>
    </div>
  );
};

export default Layout;