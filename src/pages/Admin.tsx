import { useState } from 'react';
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Copy, Check, Lock } from 'lucide-react';

const mockLeads = [
  {
    id: 'L-1029',
    name: 'Sarah Jenkins',
    email: 'sarah@fintechstartup.com',
    date: '2026-04-12',
    needs: 'We need someone to take over our entire Asana workspace and build proper SOPs for our support team.',
    budget: '$4k-6k',
    timeline: 'ASAP',
    status: 'New'
  },
  {
    id: 'L-1030',
    name: 'Marcus Thorne',
    email: 'marcus@ecogoods.co',
    date: '2026-04-14',
    needs: 'Setting up automated inventory tracking and managing our daily communications with suppliers.',
    budget: '$2k-4k',
    timeline: '1 Month',
    status: 'Contacted'
  },
  {
    id: 'L-1031',
    name: 'Elena Rostova',
    email: 'elena@creativeagency.design',
    date: '2026-04-15',
    needs: 'Complete internal tool build using Airtable/Make to track client onboarding and deliverables.',
    budget: '$6k+',
    timeline: 'Flexible',
    status: 'New'
  }
];

export default function Admin() {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const copyToClipboard = (email: string, id: string) => {
    navigator.clipboard.writeText(email);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="w-full min-h-screen bg-zinc-950 py-16">
      <div className="container px-4 md:px-6">
        <div className="flex items-center gap-3 mb-8">
          <div className="w-10 h-10 rounded-full bg-zinc-900 border border-zinc-800 flex items-center justify-center">
            <Lock className="w-5 h-5 text-zinc-400" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-white">Lead Dashboard</h1>
            <p className="text-sm text-zinc-400">Review incoming partnership applications.</p>
          </div>
        </div>

        <div className="bg-zinc-900/50 border border-zinc-800 rounded-xl overflow-hidden">
          <Table>
            <TableHeader className="bg-zinc-900/80">
              <TableRow className="border-b border-zinc-800 hover:bg-transparent">
                <TableHead className="text-zinc-300 w-[120px]">Date</TableHead>
                <TableHead className="text-zinc-300">Name & Email</TableHead>
                <TableHead className="text-zinc-300">Project Needs</TableHead>
                <TableHead className="text-zinc-300 w-[100px]">Budget</TableHead>
                <TableHead className="text-zinc-300 w-[120px]">Timeline</TableHead>
                <TableHead className="text-zinc-300 text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {mockLeads.map((lead) => (
                <TableRow key={lead.id} className="border-b border-zinc-800/50 hover:bg-zinc-900/50 transition-colors">
                  <TableCell className="text-zinc-400 align-top pt-4">
                    <div className="whitespace-nowrap">{lead.date}</div>
                    {lead.status === 'New' && (
                      <Badge className="mt-2 bg-crimson-500/20 text-crimson-400 hover:bg-crimson-500/20 border-0">New</Badge>
                    )}
                  </TableCell>
                  <TableCell className="align-top pt-4">
                    <div className="font-medium text-white">{lead.name}</div>
                    <div className="text-sm text-zinc-500 mt-1 flex items-center gap-2">
                      {lead.email}
                    </div>
                  </TableCell>
                  <TableCell className="align-top pt-4 text-zinc-300 max-w-xs">
                    <p className="line-clamp-3 text-sm">{lead.needs}</p>
                  </TableCell>
                  <TableCell className="align-top pt-4 text-zinc-400">
                    <Badge variant="outline" className="border-zinc-700 text-zinc-300 bg-zinc-900 whitespace-nowrap">
                      {lead.budget}
                    </Badge>
                  </TableCell>
                  <TableCell className="align-top pt-4 text-zinc-400">
                    {lead.timeline}
                  </TableCell>
                  <TableCell className="align-top pt-4 text-right">
                    <Button 
                      variant="outline" 
                      size="sm"
                      className="border-zinc-700 hover:bg-zinc-800 hover:text-white text-zinc-300 h-8 gap-2"
                      onClick={() => copyToClipboard(lead.email, lead.id)}
                    >
                      {copiedId === lead.id ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-green-500" />
                          <span className="text-green-500">Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          Copy Email
                        </>
                      )}
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </div>
    </div>
  );
}
