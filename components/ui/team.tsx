'use client';

import { motion } from 'framer-motion';
import { Linkedin, Github, Mail, Loader2 } from 'lucide-react';
import { cn } from './motion';
import { initialsFromName, usePublicList } from '@/lib/use-public-content';

type ApiMember = {
  _id: string;
  name: string;
  role: string;
  bio?: string;
  image?: string;
  email?: string;
  linkedin?: string;
  github?: string;
  active?: boolean;
};

interface TeamGridProps {
  columns?: 2 | 3 | 4 | 5;
  showFullTeam?: boolean;
}

const gradients = [
  'from-blue-500 to-blue-700',
  'from-indigo-500 to-indigo-700',
  'from-blue-600 to-indigo-600',
  'from-slate-600 to-blue-800',
];

export function TeamGrid({ columns = 4, showFullTeam = true }: TeamGridProps) {
  const { items, loading } = usePublicList<ApiMember>('/api/public/team', 'teamMembers');

  const columnClasses = {
    2: 'grid-cols-1 sm:grid-cols-2',
    3: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3',
    4: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4',
    5: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-5',
  };

  const members = items.map((m, i) => ({
    id: m._id,
    name: m.name,
    role: m.role,
    bio: m.bio || '',
    initials: initialsFromName(m.name),
    gradient: gradients[i % gradients.length],
    linkedin: m.linkedin || undefined,
    github: m.github || undefined,
    email: m.email ? (m.email.startsWith('mailto:') ? m.email : `mailto:${m.email}`) : undefined,
  }));

  const displayMembers = showFullTeam ? members : members.slice(0, 4);

  if (loading) {
    return (
      <div className="flex justify-center py-10">
        <Loader2 className="w-5 h-5 animate-spin text-primary" />
      </div>
    );
  }

  if (!displayMembers.length) {
    return <p className="text-center text-sm text-muted-foreground py-8">No team members yet.</p>;
  }

  return (
    <div className={`grid ${columnClasses[columns]} gap-4`}>
      {displayMembers.map((member, index) => (
        <motion.div
          key={member.id}
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ delay: index * 0.06 }}
          className="group"
        >
          <div className="h-full rounded-lg border border-border bg-card p-4 transition-all duration-200 hover:border-primary hover:shadow-sm">
            <div className="flex items-center gap-3.5">
              <div
                className={cn(
                  'w-11 h-11 rounded-lg bg-gradient-to-br flex items-center justify-center text-white text-sm font-semibold flex-shrink-0',
                  member.gradient
                )}
              >
                {member.initials}
              </div>
              <div className="min-w-0">
                <h3 className="text-sm font-semibold text-foreground truncate">{member.name}</h3>
                <p className="text-xs font-medium text-primary truncate">{member.role}</p>
              </div>
            </div>

            {member.bio && (
              <p className="mt-2.5 text-xs text-muted-foreground leading-relaxed line-clamp-3">
                {member.bio}
              </p>
            )}

            {(member.linkedin || member.github || member.email) && (
              <div className="mt-3.5 flex gap-1.5">
                {member.linkedin && (
                  <a
                    href={member.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${member.name} on LinkedIn`}
                    className="w-7 h-7 rounded-md bg-muted flex items-center justify-center text-muted-foreground hover:bg-primary hover:text-primary-foreground transition-colors"
                  >
                    <Linkedin className="w-3.5 h-3.5" />
                  </a>
                )}
                {member.github && (
                  <a
                    href={member.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${member.name} on GitHub`}
                    className="w-7 h-7 rounded-md bg-muted flex items-center justify-center text-muted-foreground hover:bg-foreground hover:text-background transition-colors"
                  >
                    <Github className="w-3.5 h-3.5" />
                  </a>
                )}
                {member.email && (
                  <a
                    href={member.email}
                    aria-label={`Email ${member.name}`}
                    className="w-7 h-7 rounded-md bg-muted flex items-center justify-center text-muted-foreground hover:bg-primary hover:text-primary-foreground transition-colors"
                  >
                    <Mail className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>
            )}
          </div>
        </motion.div>
      ))}
    </div>
  );
}

export function TeamPreview() {
  return (
    <section className="py-14 bg-muted/40">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-8">
          <span className="section-label">Our Team</span>
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-foreground">
            Meet the experts
          </h2>
          <p className="mt-2 text-sm text-muted-foreground max-w-xl mx-auto">
            Developers, designers, and engineers building exceptional software.
          </p>
        </div>
        <TeamGrid columns={4} showFullTeam={false} />
      </div>
    </section>
  );
}
