import { Link } from 'react-router-dom';
import { Button } from '../ui/button';

export default function Navbar() {
  return (
    <nav className="sticky top-0 z-50 w-full border-b border-border/50 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-20 items-center justify-between">
        {/* Brand */}
        <Link to="/" className="flex items-center gap-3">
          <div className="relative flex h-8 w-8 items-center justify-center">
            {/* Geometric Red Diamond Logo */}
            <div className="absolute h-5 w-5 rotate-45 bg-crimson-600" />
            <div className="absolute -top-1 h-1.5 w-1.5 rounded-full bg-crimson-500" />
          </div>
          <span className="text-xl font-bold tracking-tight text-white mt-1">Agatha Isidro</span>
        </Link>
        
        {/* Navigation Links */}
        <div className="hidden md:flex items-center gap-8">
          <Link to="/" className="text-sm font-medium text-zinc-300 hover:text-white transition-colors">Home</Link>
          <a href="#services" className="text-sm font-medium text-zinc-300 hover:text-white transition-colors">Services</a>
          <Link to="/work" className="text-sm font-medium text-zinc-300 hover:text-white transition-colors">Work</Link>
          <a href="#package" className="text-sm font-medium text-zinc-300 hover:text-white transition-colors">Package/Rate</a>
        </div>
        
        {/* CTA */}
        <div className="flex items-center gap-4">
          <Button asChild className="bg-crimson-600 hover:bg-crimson-700 text-white rounded-full px-6 shadow-[0_0_15px_rgba(220,38,38,0.3)]">
            <Link to="/apply">Work With Me</Link>
          </Button>
        </div>
      </div>
    </nav>
  );
}
