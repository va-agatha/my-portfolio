import { useState } from 'react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

// Mock data assuming files will exist in /assets/work/ in the future
const portfolioItems = [
  { id: 1, src: '/assets/work/pubmat-1.jpg', title: 'Q1 Strategy Campaign', category: 'Strategy' },
  { id: 2, src: '/assets/work/pubmat-2.jpg', title: 'Internal Ops Playbook', category: 'Systems' },
  { id: 3, src: '/assets/work/pubmat-3.jpg', title: 'Executive Summit', category: 'Events' },
  { id: 4, src: '/assets/work/pubmat-4.jpg', title: 'Automated CRM Dashboard', category: 'Software' },
  { id: 5, src: '/assets/work/pubmat-5.jpg', title: 'Onboarding Flow', category: 'Systems' },
  { id: 6, src: '/assets/work/pubmat-6.jpg', title: 'Annual Gala Pubmat', category: 'Events' },
];

const categories = ['All', 'Strategy', 'Systems', 'Events', 'Software'];

export default function Work() {
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredItems = activeCategory === 'All' 
    ? portfolioItems 
    : portfolioItems.filter(item => item.category === activeCategory);

  return (
    <div className="w-full py-24 bg-zinc-950 min-h-screen">
      <div className="container px-4 md:px-6">
        <div className="space-y-4 mb-12">
          <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl">Selected Work</h1>
          <p className="text-zinc-400 text-lg max-w-[600px]">
            A showcase of systems designed, events directed, and campaigns executed behind the scenes.
          </p>
        </div>

        {/* Filter Toggle */}
        <div className="flex flex-wrap gap-2 mb-10">
          {categories.map((category) => (
            <Button
              key={category}
              variant={activeCategory === category ? 'default' : 'outline'}
              className={`rounded-full ${
                activeCategory === category 
                  ? 'bg-crimson-600 hover:bg-crimson-700 text-white' 
                  : 'border-zinc-800 text-zinc-400 hover:text-white hover:bg-zinc-900 border'
              }`}
              onClick={() => setActiveCategory(category)}
            >
              {category}
            </Button>
          ))}
        </div>

        {/* Image Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item) => (
            <div 
              key={item.id} 
              className="group relative aspect-[4/5] bg-zinc-900/50 rounded-xl overflow-hidden border border-zinc-800/50"
            >
              {/* Image Placeholder (until actual images are added to /public/assets/work) */}
              <div className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 flex items-center justify-center text-zinc-700 font-medium">
                [Image: {item.src}]
              </div>
              
              {/* Hover Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/90 via-zinc-950/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                <Badge className="bg-crimson-600 hover:bg-crimson-700 text-white w-fit mb-3">{item.category}</Badge>
                <h3 className="text-xl font-bold text-white transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                  {item.title}
                </h3>
              </div>
            </div>
          ))}
        </div>
        
        {filteredItems.length === 0 && (
          <div className="text-center py-20 text-zinc-500">
            No work found for this category.
          </div>
        )}
      </div>
    </div>
  );
}
