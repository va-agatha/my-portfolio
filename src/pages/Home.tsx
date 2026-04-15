import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Bot, LineChart, Cpu, Calendar, Workflow, FolderSync } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Home() {
  const services = [
    {
      id: 'automation',
      title: 'Workflow Automation',
      description: 'Streamlining repetitive tasks using Make, Zapier, and custom scripts to buy back your time.',
      icon: <Workflow className="w-6 h-6 text-crimson-500" />
    },
    {
      id: 'executive-assistance',
      title: 'Executive Assistance',
      description: 'High-level operational support, inbox management, and gatekeeping so you can focus on deep work.',
      icon: <Calendar className="w-6 h-6 text-crimson-500" />
    },
    {
      id: 'custom-software',
      title: 'Custom Software',
      description: 'Building internal tools, CRMs, and bespoke applications tailored exactly to your operations.',
      icon: <Cpu className="w-6 h-6 text-crimson-500" />
    },
    {
      id: 'project-management',
      title: 'Project Management',
      description: 'Taking initiatives from chaotic ideas to structured execution with meticulous tracking.',
      icon: <FolderSync className="w-6 h-6 text-crimson-500" />
    },
    {
      id: 'systems-architect',
      title: 'Systems Architecture',
      description: 'Designing the foundational tech stack and SOPs required to scale without breaking.',
      icon: <Bot className="w-6 h-6 text-crimson-500" />
    },
    {
      id: 'data-analytics',
      title: 'Data & Analytics',
      description: 'Setting up KPI dashboards and reporting systems for data-driven decision making.',
      icon: <LineChart className="w-6 h-6 text-crimson-500" />
    }
  ];

  return (
    <div className="flex flex-col w-full">
      {/* Hero Section */}
      <section className="relative w-full overflow-hidden pt-24 pb-32 lg:pt-36 bg-zinc-950">
        <div className="container px-4 md:px-6">
          <div className="grid gap-12 lg:grid-cols-[1fr_400px] xl:grid-cols-[1fr_500px] items-center">
            <div className="flex flex-col justify-center space-y-8">
              <div className="space-y-4">
                <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl xl:text-6xl/none max-w-[800px]">
                  I work behind the scenes so founders can focus on <span className="text-crimson-500">scaling.</span>
                </h1>
                <p className="max-w-[600px] text-zinc-400 md:text-xl leading-relaxed mt-4">
                  I'm not a virtual assistant... I'm an operations partner who steps into the messy middle and brings structure, follow-through, and systems that last.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" asChild className="bg-crimson-600 hover:bg-crimson-700 text-white rounded-full px-8 shadow-[0_0_20px_rgba(220,38,38,0.4)]">
                  <Link to="/apply">Apply to Work With Me</Link>
                </Button>
                <Button size="lg" variant="outline" className="rounded-full px-8 border-zinc-800 text-white hover:bg-zinc-900" asChild>
                  <a href="#services">View Services</a>
                </Button>
              </div>
            </div>
            
            {/* Visual Portrait Area */}
            <div className="mx-auto flex justify-center items-center relative w-full h-[400px] sm:h-[500px]">
              {/* Abstract Diamond Background Motif */}
              <div className="abstract-diamond-motif"></div>
              
              {/* Actual Image Placeholder */}
              <div className="relative z-10 w-[280px] h-[360px] sm:w-[320px] sm:h-[420px] bg-zinc-900/80 border border-zinc-800 rounded-2xl overflow-hidden backdrop-blur-sm shadow-2xl flex items-center justify-center">
                {/* This would be an `<img src={portrait} />`. Using a placeholder styling for now. */}
                <span className="text-zinc-600 font-medium">Portrait Placeholder</span>
              </div>
              
              {/* Decorative dots/accents */}
              <div className="absolute top-1/4 right-0 w-3 h-3 bg-crimson-500 hidden sm:block"></div>
              <div className="absolute bottom-1/4 left-10 w-2 h-2 bg-crimson-700 hidden sm:block"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="w-full py-24 bg-zinc-900/30">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center justify-center space-y-4 text-center mb-16">
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">How I Integrate</h2>
            <p className="max-w-[700px] text-zinc-400 md:text-lg">
              Comprehensive operations support designed to remove bottlenecks and accelerate your growth.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {services.map((service) => (
              <a href={`#${service.id}`} key={service.id} className="block group">
                <Card className="h-full bg-zinc-950/50 border-zinc-800 transition-all duration-300 hover:scale-[1.02] hover:border-crimson-500/50 hover:shadow-[0_0_30px_rgba(220,38,38,0.1)]">
                  <CardHeader className="p-6">
                    <div className="w-12 h-12 flex items-center justify-center rounded-lg bg-zinc-900 border border-zinc-800 mb-4 group-hover:bg-crimson-500/10 transition-colors">
                      {service.icon}
                    </div>
                    <CardTitle className="text-xl text-white mb-2">{service.title}</CardTitle>
                    <CardDescription className="text-zinc-400 text-sm leading-relaxed">
                      {service.description}
                    </CardDescription>
                  </CardHeader>
                </Card>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Packages / Details Section (Target for service anchors) */}
      <section id="package" className="w-full py-24 bg-zinc-950">
        <div className="container px-4 md:px-6 text-center max-w-3xl mx-auto">
           <h2 className="text-3xl font-bold tracking-tight text-white mb-6">Invest in Operations</h2>
           <p className="text-zinc-400 mb-10 text-lg leading-relaxed">
             I don't charge hourly. We agree on a scope, a fixed monthly retainer, and clear deliverables. 
             This ensures we're both aligned on outcomes, not inputs.
           </p>
           <Button size="lg" asChild className="bg-white text-zinc-950 hover:bg-zinc-200 rounded-full px-8">
             <Link to="/apply">Discuss Your Needs</Link>
           </Button>
        </div>
      </section>
    </div>
  );
}
