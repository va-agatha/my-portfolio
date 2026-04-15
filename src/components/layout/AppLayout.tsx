import { Outlet } from 'react-router-dom';
import Navbar from './Navbar';

export default function AppLayout() {
  return (
    <div className="relative min-h-screen bg-background text-foreground flex flex-col font-sans selection:bg-crimson-500/30">
      <Navbar />
      <main className="flex-1 w-full flex flex-col">
        <Outlet />
      </main>
      <footer className="border-t border-border/40 py-8 text-center text-zinc-500 text-sm mt-auto">
        <div className="container">
          &copy; {new Date().getFullYear()} Agatha Isidro. All rights reserved.
        </div>
      </footer>
    </div>
  );
}
