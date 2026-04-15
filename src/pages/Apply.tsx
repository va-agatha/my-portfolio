import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { CheckCircle2 } from 'lucide-react';

export default function Apply() {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate network request
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 1500);
  };

  if (isSubmitted) {
    return (
      <div className="flex-1 flex w-full items-center justify-center p-4 min-h-[80vh]">
        <div className="max-w-md w-full bg-zinc-900/50 border border-zinc-800 p-8 rounded-2xl text-center space-y-6">
          <div className="mx-auto w-16 h-16 bg-crimson-500/10 rounded-full flex items-center justify-center mb-4">
            <CheckCircle2 className="w-8 h-8 text-crimson-500" />
          </div>
          <h2 className="text-2xl font-bold tracking-tight text-white">Application Received</h2>
          <p className="text-zinc-400">
            Thank you for applying. If there is a mutual fit, I will reach out via email with my availability and next steps.
          </p>
          <Button 
            className="mt-4 bg-zinc-800 text-white hover:bg-zinc-700" 
            onClick={() => setIsSubmitted(false)}
          >
            Return
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 w-full flex justify-center py-24 mb-10">
      <div className="max-w-2xl w-full px-4 md:px-6">
        <div className="mb-10">
          <h1 className="text-4xl font-extrabold tracking-tight text-white mb-4">Apply for Partnership</h1>
          <p className="text-zinc-400 text-lg">
            Tell me about your current operations and where you're experiencing friction.
            Please note I only take on a select number of founders per quarter.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-8 bg-zinc-900/30 border border-zinc-800/50 p-6 sm:p-10 rounded-2xl">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label htmlFor="name" className="text-zinc-300">Full Name</Label>
              <Input id="name" required placeholder="Jane Doe" className="bg-zinc-950/50 border-zinc-800 focus-visible:ring-crimson-500" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email" className="text-zinc-300">Email Address</Label>
              <Input id="email" type="email" required placeholder="jane@company.com" className="bg-zinc-950/50 border-zinc-800 focus-visible:ring-crimson-500" />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="needs" className="text-zinc-300">Project Needs / Biggest Bottleneck</Label>
            <Textarea 
              id="needs" 
              required 
              placeholder="What is slowing you down the most right now?" 
              className="min-h-[120px] bg-zinc-950/50 border-zinc-800 focus-visible:ring-crimson-500" 
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label htmlFor="budget" className="text-zinc-300">Monthly Budget Expectation</Label>
              <select 
                id="budget" 
                required
                className="flex h-10 w-full items-center justify-between rounded-md border border-zinc-800 bg-zinc-950/50 px-3 py-2 text-sm placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-crimson-500 focus:border-transparent text-white"
              >
                <option value="" disabled selected>Select an option</option>
                <option value="2k-4k">$2,000 - $4,000 / mo</option>
                <option value="4k-6k">$4,000 - $6,000 / mo</option>
                <option value="6k+">$6,000+ / mo</option>
              </select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="timeline" className="text-zinc-300">Desired Start Timeline</Label>
              <select 
                id="timeline" 
                required
                className="flex h-10 w-full items-center justify-between rounded-md border border-zinc-800 bg-zinc-950/50 px-3 py-2 text-sm placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-crimson-500 focus:border-transparent text-white"
              >
                <option value="" disabled selected>Select an option</option>
                <option value="asap">ASAP / Within 2 weeks</option>
                <option value="1month">Within 1 Month</option>
                <option value="flexible">Flexible</option>
              </select>
            </div>
          </div>

          <Button 
            type="submit" 
            disabled={isSubmitting}
            className="w-full bg-crimson-600 hover:bg-crimson-700 text-white rounded-md h-12 text-md font-medium"
          >
            {isSubmitting ? 'Submitting...' : 'Submit Application'}
          </Button>
        </form>
      </div>
    </div>
  );
}
