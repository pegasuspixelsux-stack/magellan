import { Mail, MessageCircle } from 'lucide-react';
import { whatsappUrl } from '@/src/utils/format';

// --- TEAM (placeholder people) ---
const team = [
  {
    name: "Elena Marlowe",
    role: "Fundadora y directora",
    email: "elena@magellanweb.estate",
    phone: "+598 99 000 001",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=800&auto=format&fit=crop",
  },
  {
    name: "Daniel Reyes",
    role: "Socio senior, propietarios",
    email: "daniel@magellanweb.estate",
    phone: "+598 99 000 002",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=800&auto=format&fit=crop",
  },
  {
    name: "Sofia Lindqvist",
    role: "Directora de experiencia del cliente",
    email: "sofia@magellanweb.estate",
    phone: "+598 99 000 003",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=800&auto=format&fit=crop",
  },
  {
    name: "James Whitaker",
    role: "Director de estrategia de mercado",
    email: "james@magellanweb.estate",
    phone: "+598 99 000 004",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=800&auto=format&fit=crop",
  },
];

/** "Nuestro equipo". On the homepage (desktop) and on the contact page. */
export default function TeamSection({ className = '' }: { className?: string }) {
  return (
    <section id="team" className={`scroll-mt-16 bg-white py-20 md:py-32 px-[max(1.5rem,calc(50%-38.5rem))] ${className}`}>
      <div className="max-w-xl mb-16">
        <h2 className="text-xs uppercase tracking-widest text-[#515154] font-semibold mb-3">Nuestro equipo</h2>
        <p className="text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-tight">
          Las personas detrás de cada residencia.
        </p>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {team.map((member) => (
          <div key={member.name}>
            <div
              className="aspect-square rounded-2xl bg-cover bg-center bg-[#E5E5EA] mb-4"
              style={{ backgroundImage: `url(${member.image})` }}
              role="img"
              aria-label={member.name}
            />
            <h3 className="text-base font-semibold tracking-tight">{member.name}</h3>
            <p className="text-xs text-[#515154] font-light mt-1">{member.role}</p>
            <div className="mt-3 flex flex-col gap-1 text-xs">
              <a href={`mailto:${member.email}`} className="inline-flex items-center gap-1.5 text-[#1D1D1F] hover:text-[#515154] transition-colors break-all">
                <Mail className="w-3.5 h-3.5 shrink-0" />
                <span>{member.email}</span>
              </a>
              <a
                href={whatsappUrl(member.phone, "Hola, quisiera hacer una consulta.") ?? `tel:${member.phone}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-[#1D1D1F] hover:text-[#515154] transition-colors"
              >
                <MessageCircle className="w-3.5 h-3.5 shrink-0" />
                <span>WhatsApp {member.phone}</span>
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
