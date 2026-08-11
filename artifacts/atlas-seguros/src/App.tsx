import { type CSSProperties, type MouseEvent, type ReactNode, useEffect, useState } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ErrorBoundary } from '@/components/error-boundary';
import { Toaster } from '@/components/ui/toaster';
import { TooltipProvider } from '@/components/ui/tooltip';
import { ArrowDownRight, ArrowRight, Building2, Check, ChevronDown, ChevronUp, CircleHelp, Clock3, FileCheck2, HeartPulse, Home as HomeIcon, Mail, Menu, MessageCircle, PiggyBank, ShieldCheck, Stethoscope, UserRound, UsersRound, WalletCards, X, Zap } from 'lucide-react';
import { Link, Route, Switch, Router as WouterRouter, useLocation, useRoute } from 'wouter';
import NotFound from '@/pages/not-found';
import buildingImage from '@assets/generated_images/atlas-building.jpg';
import familyImage from '@assets/generated_images/atlas-family.jpg';
import advisorImage from '@assets/generated_images/atlas-advisor.jpg';

const queryClient = new QueryClient();

type IconType = typeof ShieldCheck;
type PointerPosition = { x: number; y: number };
type Product = {
  slug: string;
  eyebrow: string;
  title: string;
  emphasis: string;
  description: string;
  image: string;
  icon: IconType;
  color: 'red' | 'gold' | 'navy';
  bullets: string[];
  details: { title: string; text: string; icon: IconType }[];
};

const products: Product[] = [
  {
    slug: 'veicular',
    eyebrow: 'Mobilidade protegida',
    title: 'O caminho é seu.',
    emphasis: 'A tranquilidade também.',
    description: 'Seguro Auto e Moto pensado para a sua rotina, com coberturas que acompanham o seu jeito de dirigir e viver.',
    image: buildingImage,
    icon: ShieldCheck,
    color: 'red',
    bullets: ['Proteção sob medida para carro e moto', 'Assistência 24 horas onde você estiver', 'Análise de perfil para uma contratação justa'],
    details: [
      { title: 'Colisão, roubo e furto', text: 'Seu veículo protegido contra os imprevistos que realmente importam.', icon: ShieldCheck },
      { title: 'Assistência quando precisa', text: 'Guincho, pane seca, chaveiro e suporte para seguir em frente.', icon: Zap },
      { title: 'Um contrato claro', text: 'Você entende cada cobertura antes de decidir. Sem letras miúdas.', icon: FileCheck2 },
    ],
  },
  {
    slug: 'residencial',
    eyebrow: 'O lugar de voltar',
    title: 'Sua casa guarda',
    emphasis: 'o que você ama.',
    description: 'Uma proteção completa para o imóvel, seus bens e a tranquilidade de todos que fazem dele um lar.',
    image: familyImage,
    icon: HomeIcon,
    color: 'gold',
    bullets: ['Danos elétricos e incêndio', 'Roubo e furto de bens', 'Serviços emergenciais para o lar'],
    details: [
      { title: 'Imóvel e conteúdo', text: 'Proteção para a estrutura, móveis, eletrônicos e objetos importantes.', icon: HomeIcon },
      { title: 'Assistência residencial', text: 'Encanador, eletricista, chaveiro e muito mais em um só lugar.', icon: Stethoscope },
      { title: 'Proteção para cada fase', text: 'Soluções para casa própria, apartamento alugado ou imóvel de temporada.', icon: UsersRound },
    ],
  },
  {
    slug: 'empresarial',
    eyebrow: 'Negócios que continuam',
    title: 'Seu negócio tem um plano.',
    emphasis: 'A gente protege o próximo passo.',
    description: 'Soluções corporativas desenhadas para o seu setor, seu patrimônio e os riscos que podem interromper sua operação.',
    image: advisorImage,
    icon: Building2,
    color: 'navy',
    bullets: ['Patrimônio e responsabilidade civil', 'Riscos operacionais sob medida', 'Continuidade para sua empresa'],
    details: [
      { title: 'Risco sob medida', text: 'Mapeamos a realidade da sua operação para proteger o que sustenta seu negócio.', icon: CircleHelp },
      { title: 'Responsabilidade civil', text: 'Mais segurança para relações com clientes, fornecedores e equipe.', icon: Building2 },
      { title: 'Continuidade', text: 'Um plano para sua empresa voltar a operar com confiança depois de um imprevisto.', icon: ArrowRight },
    ],
  },
  {
    slug: 'vida',
    eyebrow: 'Cuidado que permanece',
    title: 'Cuidar do futuro',
    emphasis: 'é um gesto de amor.',
    description: 'Seguro de Vida e Proteção Familiar para manter planos, escolhas e dignidade protegidos em todos os momentos.',
    image: familyImage,
    icon: HeartPulse,
    color: 'red',
    bullets: ['Cobertura para você e sua família', 'Indenização em vida e assistência', 'Orientação próxima em cada escolha'],
    details: [
      { title: 'Proteção financeira', text: 'A renda da família continua amparada quando a vida muda de direção.', icon: WalletCards },
      { title: 'Coberturas em vida', text: 'Recursos para diagnósticos, invalidez e situações que exigem cuidado.', icon: HeartPulse },
      { title: 'Planos para quem você ama', text: 'Escolhas claras para construir um amparo que faça sentido hoje.', icon: UsersRound },
    ],
  },
  {
    slug: 'saude',
    eyebrow: 'Mais vida pela frente',
    title: 'Saúde para viver',
    emphasis: 'com presença.',
    description: 'Planos de Saúde e Odontológicos que unem rede de atendimento, flexibilidade e cuidado para você e sua família.',
    image: advisorImage,
    icon: Stethoscope,
    color: 'gold',
    bullets: ['Opções individuais, familiares e empresariais', 'Rede médica e odontológica de qualidade', 'Comparação transparente de operadoras'],
    details: [
      { title: 'Saúde completa', text: 'Consultas, exames, internações e acompanhamento para cuidar sem adiar.', icon: HeartPulse },
      { title: 'Sorriso protegido', text: 'Alternativas odontológicas para todas as fases da vida.', icon: Stethoscope },
      { title: 'Escolha orientada', text: 'Ajudamos você a encontrar cobertura, rede e mensalidade que combinem.', icon: FileCheck2 },
    ],
  },
  {
    slug: 'consorcios',
    eyebrow: 'Planejamento que realiza',
    title: 'Grandes conquistas',
    emphasis: 'começam com um plano.',
    description: 'Consórcios para organizar seu dinheiro, poupar com disciplina e conquistar imóvel ou veículo no seu tempo.',
    image: buildingImage,
    icon: PiggyBank,
    color: 'navy',
    bullets: ['Imóveis, veículos e serviços', 'Parcelas planejadas sem juros bancários', 'Consultoria para escolher seu grupo'],
    details: [
      { title: 'Disciplina para poupar', text: 'Uma estratégia de longo prazo para transformar intenção em patrimônio.', icon: PiggyBank },
      { title: 'Escolhas possíveis', text: 'Crédito para imóvel, carro, moto, reforma e outros projetos.', icon: WalletCards },
      { title: 'Acompanhamento próximo', text: 'Você conta com orientação antes, durante e depois da contratação.', icon: UserRound },
    ],
  },
];

const showcaseCopy: Record<string, {
  label: string;
  positioning: string;
  audience: string;
  points: string[];
}> = {
  veicular: {
    label: 'Mobilidade protegida',
    positioning: 'Para sair, voltar e mudar de rota com mais liberdade.',
    audience: 'para quem vive em movimento',
    points: ['Colisão, roubo e furto', 'Assistência 24 horas', 'Carro e moto sob medida'],
  },
  residencial: {
    label: 'O lugar de voltar',
    positioning: 'Um cuidado silencioso para a casa, os bens e quem dá sentido a tudo.',
    audience: 'para quem chama um lugar de lar',
    points: ['Imóvel e conteúdo', 'Danos elétricos e incêndio', 'Serviços emergenciais'],
  },
  empresarial: {
    label: 'Negócios que continuam',
    positioning: 'Proteção inteligente para o que mantém sua operação em movimento.',
    audience: 'para quem constrói todos os dias',
    points: ['Patrimônio e operação', 'Responsabilidade civil', 'Plano de continuidade'],
  },
  vida: {
    label: 'Cuidado que permanece',
    positioning: 'Amparo financeiro para que os seus planos sigam, mesmo quando a vida muda.',
    audience: 'para quem cuida de um futuro a dois ou muitos',
    points: ['Proteção para a família', 'Coberturas em vida', 'Indenização e assistência'],
  },
};

const navProducts = [
  ['Veicular', '/seguros/veicular', 'Auto e moto'],
  ['Residencial', '/seguros/residencial', 'Casa e patrimônio'],
  ['Empresarial', '/seguros/empresarial', 'Riscos do negócio'],
  ['Vida', '/seguros/vida', 'Proteção familiar'],
  ['Saúde', '/seguros/saude', 'Médico e odontológico'],
  ['Consórcios', '/seguros/consorcios', 'Planejamento'],
] as const;

function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link href="/" className="flex items-center gap-3 shrink-0" data-testid="link-logo">
      <span className={`grid h-10 w-10 place-items-center rounded-full border ${light ? 'border-[#D49A32] text-[#D49A32]' : 'border-[#C02228] text-[#C02228]'}`}>
        <span className="relative block h-5 w-6 border-b-2 border-current"><span className="absolute left-0 top-0 h-3 w-3 rotate-45 border-l-2 border-t-2 border-current" /><span className="absolute right-0 top-0 h-3 w-3 rotate-45 border-l-2 border-t-2 border-current" /></span>
      </span>
      <span className={`brand-lockup font-ui text-[10px] font-bold leading-[1.25] ${light ? 'text-[#F9F8F3]' : 'text-[#0A1931]'}`}>
        SIRLEI AGUIAR<br /><span className={`${light ? 'text-[#D49A32]' : 'text-[#C02228]'}`}>CORRETORA DE SEGUROS</span>
      </span>
    </Link>
  );
}

function ContactModal({ onClose }: { onClose: () => void }) {
  return (
    <div className="fixed inset-0 z-[80] grid place-items-center bg-[#0A1931]/70 p-4 backdrop-blur-sm" role="dialog" aria-modal="true" aria-labelledby="contact-title" data-testid="modal-contact">
      <div className="relative w-full max-w-lg overflow-hidden rounded-[1.4rem] bg-[#F9F8F3] p-7 shadow-2xl md:p-10">
        <button onClick={onClose} aria-label="Fechar contato" className="absolute right-5 top-5 rounded-full p-2 text-[#0A1931]/60 hover:bg-[#0A1931]/10 hover:text-[#0A1931]" data-testid="button-close-contact"><X size={19} /></button>
        <p className="font-ui text-xs font-bold uppercase tracking-[.18em] text-[#C02228]">Vamos conversar</p>
        <h2 id="contact-title" className="mt-3 font-display text-4xl leading-none text-[#0A1931]">Clareza para escolher bem.</h2>
        <p className="mt-4 max-w-sm text-sm leading-7 text-[#222222]/70">Este é um canal de apresentação. Para falar com a nossa equipe, use uma das opções abaixo.</p>
        <div className="mt-7 grid gap-3">
          <a href="https://wa.me/5562999621647" target="_blank" rel="noreferrer" className="button-atlas flex items-center justify-between rounded-lg bg-[#C02228] px-5 py-4 font-ui text-sm font-bold text-[#F9F8F3]" data-testid="link-contact-whatsapp"><span className="flex items-center gap-3"><MessageCircle size={19} /> Conversar pelo WhatsApp</span><ArrowRight size={17} /></a>
          <a href="mailto:contato@sirleiaguiar.com.br" className="button-atlas flex items-center justify-between rounded-lg border border-[#0A1931]/20 px-5 py-4 font-ui text-sm font-bold text-[#0A1931]" data-testid="link-contact-email"><span className="flex items-center gap-3"><Mail size={18} /> Enviar um e-mail</span><ArrowRight size={17} /></a>
        </div>
        <div className="mt-7 border-t border-[#0A1931]/10 pt-5 text-xs text-[#222222]/60">Atendimento de segunda a sexta, das 8h às 18h.</div>
      </div>
    </div>
  );
}

function Header({ onContact }: { onContact: () => void }) {
  const [location] = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [mobileSeguros, setMobileSeguros] = useState(false);
  const lightSurface = location === '/sobre';
  const darkHeader = !scrolled && !lightSurface;
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', fn, { passive: true });
    fn();
    return () => window.removeEventListener('scroll', fn);
  }, []);
  useEffect(() => setOpen(false), [location]);
  return (
    <header className={`atlas-header fixed left-0 right-0 top-0 z-50 border-b border-transparent ${scrolled ? 'is-scrolled' : ''}`}>
      <div className="container-atlas flex h-[78px] items-center justify-between gap-6">
        <Logo light={darkHeader} />
        <nav className="hidden items-center gap-6 lg:flex" aria-label="Navegação principal">
          <Link href="/" className={`nav-link font-ui text-[11px] font-bold uppercase tracking-[.13em] ${darkHeader ? 'text-[#F9F8F3]' : 'text-[#0A1931]'} ${location === '/' ? 'active' : ''}`} data-testid="link-inicio">Início</Link>
          <Link href="/sobre" className={`nav-link font-ui text-[11px] font-bold uppercase tracking-[.13em] ${darkHeader ? 'text-[#F9F8F3]' : 'text-[#0A1931]'}`} data-testid="link-sobre">Sobre Nós</Link>
          <div className="group relative">
            <button className={`flex items-center gap-1 nav-link font-ui text-[11px] font-bold uppercase tracking-[.13em] ${darkHeader ? 'text-[#F9F8F3]' : 'text-[#0A1931]'}`} data-testid="button-seguros-menu">Seguros <ChevronDown size={13} /></button>
            <div className="pointer-events-none absolute -left-5 top-full w-64 translate-y-2 rounded-xl border border-[#0A1931]/10 bg-[#F9F8F3] p-2 opacity-0 shadow-2xl transition-all group-hover:pointer-events-auto group-hover:translate-y-0 group-hover:opacity-100">
              {navProducts.map(([name, href, sub]) => <Link key={href} href={href} className="flex items-center justify-between rounded-lg px-3 py-3 hover:bg-[#EDE9DE]" data-testid={`link-menu-${name.toLowerCase()}`}><span className="font-ui text-xs font-bold text-[#0A1931]">{name}</span><span className="text-[10px] text-[#222222]/50">{sub}</span></Link>)}
            </div>
          </div>
          <Link href="/solucoes-empresariais" className={`nav-link font-ui text-[11px] font-bold uppercase tracking-[.13em] ${darkHeader ? 'text-[#F9F8F3]' : 'text-[#0A1931]'}`} data-testid="link-solucoes">Soluções Empresariais</Link>
          <Link href="/insights" className={`nav-link font-ui text-[11px] font-bold uppercase tracking-[.13em] ${darkHeader ? 'text-[#F9F8F3]' : 'text-[#0A1931]'}`} data-testid="link-insights">Insights</Link>
          <Link href="/contato" className={`nav-link font-ui text-[11px] font-bold uppercase tracking-[.13em] ${darkHeader ? 'text-[#F9F8F3]' : 'text-[#0A1931]'}`} data-testid="link-contato">Contato</Link>
        </nav>
        <button onClick={onContact} className="button-atlas hidden rounded-full bg-[#C02228] px-5 py-3 font-ui text-[11px] font-bold uppercase tracking-[.12em] text-[#F9F8F3] lg:block" data-testid="button-header-contact">Falar com Corretor</button>
        <button onClick={() => setOpen(!open)} className={`grid h-10 w-10 place-items-center rounded-full border lg:hidden ${darkHeader ? 'border-[#F9F8F3]/30 text-[#F9F8F3]' : 'border-[#0A1931]/20 text-[#0A1931]'}`} aria-label={open ? 'Fechar menu' : 'Abrir menu'} data-testid="button-mobile-menu">{open ? <X size={19} /> : <Menu size={19} />}</button>
      </div>
      {open && <div className="border-t border-[#0A1931]/10 bg-[#F9F8F3] px-5 pb-6 pt-3 shadow-xl lg:hidden">
        <div className="container-atlas grid gap-1">
          {[
            ['Início', '/'], ['Sobre Nós', '/sobre'], ['Soluções Empresariais', '/solucoes-empresariais'], ['Insights', '/insights'], ['Contato', '/contato'],
          ].map(([name, href]) => <Link key={href} href={href} className="border-b border-[#0A1931]/10 py-3 font-ui text-sm font-bold text-[#0A1931]" data-testid={`mobile-link-${name.toLowerCase().replaceAll(' ', '-')}`}>{name}</Link>)}
          <button onClick={() => setMobileSeguros(!mobileSeguros)} className="flex items-center justify-between border-b border-[#0A1931]/10 py-3 text-left font-ui text-sm font-bold text-[#0A1931]" data-testid="button-mobile-seguros">{mobileSeguros ? 'Fechar Seguros' : 'Seguros'} {mobileSeguros ? <ChevronUp size={17} /> : <ChevronDown size={17} />}</button>
          {mobileSeguros && <div className="grid grid-cols-2 gap-2 py-3">{navProducts.map(([name, href]) => <Link key={href} href={href} className="rounded-lg bg-[#EDE9DE] px-3 py-3 font-ui text-xs font-bold text-[#0A1931]" data-testid={`mobile-product-${name.toLowerCase()}`}>{name}<span className="mt-1 block text-[10px] font-normal text-[#222222]/50">{href.split('/').pop()}</span></Link>)}</div>}
          <button onClick={onContact} className="mt-4 flex items-center justify-center gap-2 rounded-full bg-[#C02228] py-3 font-ui text-xs font-bold uppercase tracking-[.1em] text-[#F9F8F3]" data-testid="button-mobile-contact">Falar com Corretor <ArrowRight size={15} /></button>
        </div>
      </div>}
    </header>
  );
}

function Footer({ onContact }: { onContact: () => void }) {
  return <footer className="bg-[#0A1931] text-[#F9F8F3]">
    <div className="container-atlas grid gap-12 py-16 md:grid-cols-[1.35fr_1fr_1fr_1.2fr] md:py-20">
      <div><Logo light /><p className="mt-6 max-w-xs text-sm leading-7 text-[#F9F8F3]/60">Proteção não precisa ser complicada. Precisa ser bem escolhida — e estar ao seu lado quando importa.</p><div className="mt-7 flex gap-2"><a href="https://wa.me/5562999621647" target="_blank" rel="noreferrer" className="grid h-10 w-10 place-items-center rounded-full border border-[#F9F8F3]/20 hover:border-[#D49A32] hover:text-[#D49A32]" aria-label="WhatsApp" data-testid="footer-whatsapp"><MessageCircle size={17} /></a><a href="mailto:contato@sirleiaguiar.com.br" className="grid h-10 w-10 place-items-center rounded-full border border-[#F9F8F3]/20 hover:border-[#D49A32] hover:text-[#D49A32]" aria-label="E-mail" data-testid="footer-email"><Mail size={17} /></a></div></div>
      <div><p className="font-ui text-[10px] font-bold uppercase tracking-[.2em] text-[#D49A32]">Navegue</p><div className="mt-5 grid gap-3 text-sm text-[#F9F8F3]/65">{[['Início','/'],['Sobre Nós','/sobre'],['Insights','/insights'],['Contato','/contato']].map(([n,h]) => <Link key={h} href={h} className="hover:text-[#F9F8F3]" data-testid={`footer-link-${n.toLowerCase().replaceAll(' ','-')}`}>{n}</Link>)}</div></div>
      <div><p className="font-ui text-[10px] font-bold uppercase tracking-[.2em] text-[#D49A32]">Proteção</p><div className="mt-5 grid gap-3 text-sm text-[#F9F8F3]/65">{navProducts.slice(0, 5).map(([n,h]) => <Link key={h} href={h} className="hover:text-[#F9F8F3]" data-testid={`footer-product-${n.toLowerCase()}`}>{n}</Link>)}</div></div>
      <div className="rounded-xl border border-[#F9F8F3]/12 bg-[#F9F8F3]/[.05] p-6"><p className="font-ui text-[10px] font-bold uppercase tracking-[.2em] text-[#D49A32]">Fale comigo</p><p className="mt-4 font-display text-3xl">Vanessa Aguiar</p><p className="mt-1 text-sm text-[#F9F8F3]/60">Corretora de Seguros</p><button onClick={onContact} className="mt-6 flex items-center gap-2 font-ui text-xs font-bold uppercase tracking-[.12em] text-[#F9F8F3] hover:text-[#D49A32]" data-testid="button-footer-contact">Abrir canal de atendimento <ArrowRight size={15} /></button></div>
    </div>
    <div className="container-atlas flex flex-col justify-between gap-3 border-t border-[#F9F8F3]/10 py-6 text-[10px] text-[#F9F8F3]/40 md:flex-row"><span>© 2024 Sirlei Aguiar Corretora de Seguros. Todos os direitos reservados.</span><span>Atendimento em todo o Brasil · SUSEP sob consulta</span></div>
  </footer>;
}

function Shell({ children }: { children: ReactNode }) {
  const [contact, setContact] = useState(false);
  useEffect(() => {
    let audioContext: AudioContext | null = null;
    const playInteractionSound = () => {
      if (!audioContext) {
        audioContext = new window.AudioContext();
      }
      if (audioContext.state === 'suspended') void audioContext.resume();
      const now = audioContext.currentTime;
      const oscillator = audioContext.createOscillator();
      const gain = audioContext.createGain();
      oscillator.type = 'sine';
      oscillator.frequency.setValueAtTime(620, now);
      oscillator.frequency.exponentialRampToValueAtTime(840, now + 0.07);
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(0.035, now + 0.012);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.11);
      oscillator.connect(gain);
      gain.connect(audioContext.destination);
      oscillator.start(now);
      oscillator.stop(now + 0.12);
    };
    const handlePointerDown = (event: PointerEvent) => {
      const target = event.target as HTMLElement | null;
      if (target?.closest('button, a')) playInteractionSound();
    };
    document.addEventListener('pointerdown', handlePointerDown, { passive: true });
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown);
      void audioContext?.close();
    };
  }, []);
  return <div className="noise min-h-[100dvh] bg-[#F9F8F3]"><Header onContact={() => setContact(true)} />{children}<Footer onContact={() => setContact(true)} />{contact && <ContactModal onClose={() => setContact(false)} />}</div>;
}

function SectionLabel({ children, light = false }: { children: ReactNode; light?: boolean }) {
  return <div className={`flex items-center gap-3 font-ui text-[10px] font-bold uppercase tracking-[.22em] ${light ? 'text-[#D49A32]' : 'text-[#C02228]'}`}><span className="h-px w-8 bg-current" />{children}</div>;
}

function Home() {
  const [heroPointer, setHeroPointer] = useState<PointerPosition>({ x: 0, y: 0 });
  const handleHeroMove = (event: MouseEvent<HTMLElement>) => {
    const bounds = event.currentTarget.getBoundingClientRect();
    setHeroPointer({
      x: ((event.clientX - bounds.left) / bounds.width - 0.5) * 2,
      y: ((event.clientY - bounds.top) / bounds.height - 0.5) * 2,
    });
  };
  const heroImageStyle = {
    transform: `scale(1.08) translate3d(${heroPointer.x * -10}px, ${heroPointer.y * -8}px, 0)`,
  } satisfies CSSProperties;
  const heroGridStyle = {
    transform: `translate3d(${heroPointer.x * 12}px, ${heroPointer.y * 9}px, 0)`,
  } satisfies CSSProperties;
  const heroContentStyle = {
    transform: `translate3d(${heroPointer.x * 3}px, ${heroPointer.y * 2}px, 0)`,
  } satisfies CSSProperties;
  return <Shell>
    <main>
      <section className="hero-parallax relative flex min-h-[720px] items-end overflow-hidden bg-[#0A1931] pt-28 text-[#F9F8F3] md:min-h-[790px]" onMouseMove={handleHeroMove} onMouseLeave={() => setHeroPointer({ x: 0, y: 0 })}>
        <img src={buildingImage} alt="Edifício contemporâneo iluminado ao entardecer" className="hero-parallax-image absolute inset-0 h-full w-full object-cover opacity-45" style={heroImageStyle} />
        <div className="hero-grid absolute inset-0 opacity-40" style={heroGridStyle} /><div className="absolute inset-0 bg-gradient-to-r from-[#0A1931] via-[#0A1931]/75 to-[#0A1931]/15" />
        <div className="container-atlas relative z-10 grid w-full gap-12 pb-20 transition-transform duration-500 ease-out md:grid-cols-[1fr_280px] md:items-end md:pb-28" style={heroContentStyle}>
          <div className="max-w-3xl"><SectionLabel light>Proteção inteligente desde 2004</SectionLabel><h1 className="reveal reveal-delay-1 mt-7 font-display text-[clamp(3.6rem,8vw,7.6rem)] leading-[.88] tracking-[-.04em]">Inovação hoje,<br /><em className="text-[#D49A32]">proteção amanhã.</em></h1><p className="reveal reveal-delay-2 mt-8 max-w-xl text-base leading-8 text-[#F9F8F3]/70 md:text-lg">Decisões complexas ficam mais claras quando você tem alguém que conhece seu momento — e está presente para cuidar do que vem depois.</p><div className="reveal reveal-delay-3 mt-9 flex flex-wrap gap-3"><Link href="/seguros/veicular" className="button-atlas flex items-center gap-3 rounded-full bg-[#C02228] px-6 py-4 font-ui text-xs font-bold uppercase tracking-[.13em] text-[#F9F8F3]" data-testid="button-home-products">Conheça nossos seguros <ArrowRight size={16} /></Link><a href="#parceria" className="button-atlas flex items-center gap-3 rounded-full border border-[#F9F8F3]/30 px-6 py-4 font-ui text-xs font-bold uppercase tracking-[.13em] text-[#F9F8F3]" data-testid="link-home-about">Nossa parceria <ArrowDownRight size={16} /></a></div></div>
          <div className="hidden border-l border-[#F9F8F3]/25 pl-6 md:block"><span className="font-display text-5xl text-[#D49A32]">20</span><p className="mt-2 text-xs leading-5 text-[#F9F8F3]/65">anos transformando<br />proteção em confiança.</p></div>
        </div>
      </section>
      <section className="border-b border-[#0A1931]/10 bg-[#F9F8F3]"><div className="container-atlas grid grid-cols-2 divide-x divide-[#0A1931]/10 md:grid-cols-4"><Stat value="5 mil+" label="clientes atendidos" /><Stat value="20" label="anos de mercado" /><Stat value="15" label="seguradoras parceiras" /><Stat value="100%" label="olhar personalizado" /></div></section>
       <section className="showcase-section relative overflow-hidden bg-[#EDE9DE] py-24 md:py-36">
         <div className="showcase-orbit showcase-orbit-one" aria-hidden="true" />
         <div className="showcase-orbit showcase-orbit-two" aria-hidden="true" />
         <div className="container-atlas relative z-10">
           <div className="grid gap-10 border-b border-[#0A1931]/15 pb-12 md:grid-cols-[.8fr_1.7fr] md:items-end md:gap-14 md:pb-16">
             <div>
               <SectionLabel>Um mapa para o que importa</SectionLabel>
               <h2 className="mt-6 max-w-sm font-display text-5xl leading-[.93] text-[#0A1931] md:text-6xl">Proteção com <em className="text-[#C02228]">nome,</em> não número.</h2>
             </div>
             <div className="flex items-end justify-between gap-8">
               <p className="max-w-2xl text-lg leading-8 text-[#222222]/72 md:text-xl">Quatro caminhos para cuidar do presente e preparar o próximo passo. Compare com calma — a escolha começa antes da apólice.</p>
               <span className="hidden pb-1 font-ui text-[10px] font-bold uppercase tracking-[.16em] text-[#0A1931]/45 md:block">01 — 04</span>
             </div>
           </div>
           <div className="showcase-grid mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
             {products.slice(0, 4).map((p, i) => <ServiceCard key={p.slug} product={p} index={i} />)}
           </div>
           <p className="mt-8 max-w-xl text-xs leading-6 text-[#222222]/52">Cada proteção é desenhada a partir da sua realidade. Os detalhes, limites e condições são apresentados com clareza na conversa com a nossa equipe.</p>
         </div>
       </section>
      <section id="parceria" className="overflow-hidden bg-[#E8E4D8] py-24 md:py-32"><div className="container-atlas grid gap-14 md:grid-cols-[1fr_1.1fr] md:items-center"><div className="relative order-2 md:order-1"><div className="absolute -left-8 -top-8 h-32 w-32 rounded-full border border-[#C02228]/25" /><img src={advisorImage} alt="Vanessa Aguiar em seu escritório" className="relative h-[440px] w-full rounded-[1rem] object-cover grayscale-[.15] md:h-[560px]" /><div className="absolute -bottom-5 right-5 rounded-lg bg-[#0A1931] px-6 py-4 text-[#F9F8F3] shadow-xl"><p className="font-script text-3xl text-[#D49A32]">Vanessa Aguiar</p><p className="mt-1 font-ui text-[9px] uppercase tracking-[.12em] text-[#F9F8F3]/60">Corretora de Seguros</p></div></div><div className="order-1 md:order-2"><SectionLabel>Uma parceria próxima</SectionLabel><h2 className="mt-6 max-w-lg font-display text-5xl leading-[.96] text-[#0A1931] md:text-6xl">Para proteger o que <em className="text-[#C02228]">faz sentido.</em></h2><p className="mt-7 max-w-lg text-base leading-8 text-[#222222]/70">A vida muda. Seus planos também. Por isso, nosso trabalho começa ouvindo — e continua acompanhando cada nova fase.</p><div className="mt-8 grid gap-4">{['Curadoria entre as melhores seguradoras', 'Explicação sem complicar o que é importante', 'Presença no momento do sinistro e depois dele'].map((t, i) => <div key={t} className="flex items-center gap-3 text-sm font-medium text-[#0A1931]"><span className="grid h-6 w-6 place-items-center rounded-full bg-[#C02228] text-[#F9F8F3]"><Check size={14} /></span><span data-testid={`text-benefit-${i}`}>{t}</span></div>)}</div><Link href="/sobre" className="editorial-link mt-10 inline-flex items-center gap-3 border-b border-[#0A1931] pb-2 font-ui text-xs font-bold uppercase tracking-[.15em] text-[#0A1931]" data-testid="link-home-partnership">Conheça nossa história <ArrowRight className="arrow" size={16} /></Link></div></div></section>
      <Partners />
      <ContactBand />
    </main>
  </Shell>;
}

function Stat({ value, label }: { value: string; label: string }) {
  return <div className="px-4 py-8 first:pl-0 md:px-7 md:py-10"><p className="font-display text-4xl text-[#0A1931] md:text-5xl">{value}</p><p className="mt-2 max-w-[120px] font-ui text-[10px] font-bold uppercase leading-4 tracking-[.12em] text-[#222222]/50">{label}</p></div>;
}

function ServiceCard({ product, index }: { product: Product; index: number }) {
  const Icon = product.icon;
  const copy = showcaseCopy[product.slug];
  const [cardPointer, setCardPointer] = useState<PointerPosition>({ x: 0, y: 0 });
  const handleCardMove = (event: MouseEvent<HTMLAnchorElement>) => {
    const bounds = event.currentTarget.getBoundingClientRect();
    setCardPointer({
      x: ((event.clientX - bounds.left) / bounds.width - 0.5) * 2,
      y: ((event.clientY - bounds.top) / bounds.height - 0.5) * 2,
    });
  };
  const cardStyle = {
    transform: `perspective(1100px) rotateX(${cardPointer.y * -5}deg) rotateY(${cardPointer.x * 6}deg) translateZ(0)`,
  } satisfies CSSProperties;
  const productTitle = product.slug === 'veicular' ? 'Seguro Veicular' : product.slug === 'vida' ? 'Proteção Familiar' : product.slug === 'empresarial' ? 'Seguro Empresarial' : 'Seguro Residencial';
  return <Link href={`/seguros/${product.slug}`} aria-label={`Conheça ${productTitle}`} className={`service-card-3d service-card-${product.slug} group`} onMouseMove={handleCardMove} onMouseLeave={() => setCardPointer({ x: 0, y: 0 })} style={cardStyle} data-testid={`card-service-${product.slug}`}>
    <div className="service-card-surface bg-[#F9F8F3]">
      <div className="service-card-image relative h-32 overflow-hidden">
        <img src={product.image} alt="" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0A1931]/78 via-[#0A1931]/10 to-transparent" />
        <span className="card-depth absolute bottom-4 left-6 font-ui text-[9px] font-bold uppercase tracking-[.2em] text-[#F9F8F3]/80">{copy.label}</span>
        <span className="card-depth absolute right-5 top-4 font-ui text-[10px] text-[#F9F8F3]/65">0{index + 1}</span>
      </div>
      <div className="service-card-content p-6 md:p-7">
        <div className="card-depth flex items-center justify-between">
          <span className="grid h-10 w-10 place-items-center rounded-full border border-[#0A1931]/18 text-[#0A1931] transition-colors group-hover:border-[#C02228] group-hover:text-[#C02228]"><Icon size={19} strokeWidth={1.5} /></span>
          <span className="h-px w-12 bg-[#D49A32]/55" aria-hidden="true" />
        </div>
        <h3 className="card-depth mt-7 font-display text-[2rem] leading-[.96] text-[#0A1931]">{productTitle}</h3>
        <p className="card-depth mt-4 min-h-[4.5rem] text-[13px] leading-6 text-[#222222]/68">{copy.positioning}</p>
        <div className="card-depth my-6 border-t border-[#0A1931]/12 pt-5">
          <p className="font-ui text-[9px] font-bold uppercase tracking-[.16em] text-[#C02228]">Inclui</p>
          <ul className="mt-3 grid gap-2.5">
            {copy.points.map((point) => <li key={point} className="flex items-start gap-2 text-[12px] leading-4 text-[#0A1931]/78"><Check size={13} className="mt-px shrink-0 text-[#D49A32]" strokeWidth={2.5} /><span>{point}</span></li>)}
          </ul>
        </div>
        <p className="card-depth min-h-[2.5rem] text-[11px] italic leading-5 text-[#222222]/52">{copy.audience}</p>
        <span className="card-depth editorial-link mt-6 inline-flex items-center gap-2 border-b border-[#C02228]/45 pb-1.5 font-ui text-[10px] font-bold uppercase tracking-[.15em] text-[#C02228]">Explorar proteção <ArrowRight className="arrow" size={14} /></span>
      </div>
      <span className="card-sheen absolute inset-0 pointer-events-none" />
    </div>
  </Link>;
}

function Partners() {
  const partnerBrands = [
    ['PORTO', 'SEGURO'],
    ['Itaú', 'Seguros'],
    ['azul', 'seguros'],
    ['MSIG', 'Mitsui Sumitomo Seguros'],
    ['bradesco', 'seguros'],
    ['MAPFRE', 'SEGUROS'],
    ['HDI', 'SEGUROS'],
    ['TOKIO MARINE', 'SEGURADORA'],
    ['Allianz', ''],
    ['SUHAI', 'SEGURADORA'],
    ['justos', 'seguros'],
    ['Yelum', 'seguros'],
    ['ZURICH', ''],
  ];
  return <section className="overflow-hidden border-y border-[#0A1931]/10 py-12 md:py-14"><div className="container-atlas"><div className="flex flex-col gap-8 md:flex-row md:items-center md:gap-12"><div className="w-full shrink-0 md:w-36"><SectionLabel>Parcerias</SectionLabel><p className="mt-4 max-w-[11rem] font-display text-2xl leading-none text-[#0A1931]">Escolhas que ampliam possibilidades.</p></div><div className="partner-marquee relative min-w-0 flex-1 overflow-hidden"><div className="marquee-track flex min-w-max gap-3 pr-3">{[...partnerBrands, ...partnerBrands].map(([name, sub], index) => <div key={`${name}-${index}`} className="partner-mark flex h-[4.65rem] w-[9.4rem] shrink-0 flex-col items-center justify-center rounded-lg border border-[#0A1931]/10 bg-[#F9F8F3] px-3 text-center shadow-[0_5px_0_rgba(10,25,49,.025)]"><span className={`font-ui font-extrabold leading-none tracking-[-.04em] ${name === 'azul' || name === 'ZURICH' ? 'text-xl text-[#17438D]' : name === 'Itaú' ? 'text-xl text-[#E16C26]' : name === 'Allianz' ? 'text-xl text-[#1D427A]' : name === 'bradesco' ? 'text-lg text-[#B21F2B]' : 'text-base text-[#0A1931]'}`}>{name}</span>{sub && <span className="mt-1 font-ui text-[8px] font-semibold uppercase leading-tight tracking-[.04em] text-[#222222]/50">{sub}</span>}</div>)}</div></div></div><p className="mt-7 text-[10px] uppercase tracking-[.16em] text-[#222222]/35">Trabalhamos com seguradoras reconhecidas para encontrar a proteção adequada ao seu momento.</p></div></section>;
}

function ContactBand() {
  return <section className="bg-[#C02228] py-16 text-[#F9F8F3] md:py-20"><div className="container-atlas flex flex-col items-start justify-between gap-8 md:flex-row md:items-end"><div><SectionLabel light>Comece por uma conversa</SectionLabel><h2 className="mt-5 max-w-xl font-display text-5xl leading-[.94] md:text-6xl">O próximo passo pode ser mais simples.</h2></div><Link href="/contato" className="button-atlas flex shrink-0 items-center gap-3 rounded-full bg-[#0A1931] px-6 py-4 font-ui text-xs font-bold uppercase tracking-[.13em] text-[#F9F8F3]" data-testid="button-contact-band">Falar com a equipe <ArrowRight size={16} /></Link></div></section>;
}

function ProductPage({ product }: { product: Product }) {
  const Icon = product.icon;
  return <Shell><main className="pt-[78px]">
     <section className="product-luxury-hero relative overflow-hidden bg-[#0A1931] py-20 text-[#F9F8F3] md:py-28"><div className="absolute -right-32 -top-40 h-[32rem] w-[32rem] rounded-full border border-[#D49A32]/10" /><div className="absolute -bottom-48 left-1/3 h-[28rem] w-[28rem] rounded-full border border-[#C02228]/10" /><div className="container-atlas grid gap-12 md:grid-cols-[1.05fr_.95fr] md:items-center"><div><SectionLabel light>{product.eyebrow}</SectionLabel><h1 className="mt-7 max-w-2xl font-display text-6xl leading-[.9] md:text-8xl">{product.title}<br /><em className={`${product.color === 'red' ? 'text-[#C02228]' : product.color === 'gold' ? 'text-[#D49A32]' : 'text-[#F9F8F3]'}`}>{product.emphasis}</em></h1><p className="mt-8 max-w-xl text-base leading-8 text-[#F9F8F3]/65 md:text-lg">{product.description}</p><Link href="/contato" className="button-atlas mt-9 inline-flex items-center gap-3 rounded-full bg-[#D49A32] px-6 py-4 font-ui text-xs font-bold uppercase tracking-[.13em] text-[#0A1931]" data-testid={`button-product-contact-${product.slug}`}>Encontrar minha proteção <ArrowRight size={16} /></Link></div><div className="product-hero-frame relative"><div className="absolute -inset-4 rounded-full border border-[#D49A32]/20" /><img src={product.image} alt={product.title} className="relative h-[390px] w-full rounded-[1rem] object-cover opacity-85 md:h-[480px]" /><div className="absolute bottom-5 left-5 grid h-14 w-14 place-items-center rounded-full bg-[#C02228] text-[#F9F8F3]"><Icon size={23} strokeWidth={1.5} /></div><div className="absolute right-5 top-5 rounded-full border border-[#F9F8F3]/30 bg-[#0A1931]/60 px-4 py-2 font-ui text-[9px] font-bold uppercase tracking-[.16em] text-[#F9F8F3]/80 backdrop-blur">Consultoria ética</div></div></div></section>
    <section className="container-atlas grid gap-10 py-20 md:grid-cols-[.7fr_1.3fr] md:py-28"><div><SectionLabel>Como ajudamos</SectionLabel><h2 className="mt-5 max-w-sm font-display text-5xl leading-[.96] text-[#0A1931]">Proteção no seu <em className="text-[#C02228]">ritmo.</em></h2><p className="mt-5 max-w-sm text-sm leading-7 text-[#222222]/65">Uma solução boa começa com perguntas boas. A nossa consultoria traduz o mercado para a sua realidade.</p></div><div className="grid gap-4">{product.details.map((d, i) => <DetailCard key={d.title} detail={d} index={i} />)}</div></section>
     <EthicsBand />
    {product.slug === 'veicular' ? <VehicleComparison /> : <CoverageSection product={product} />}
    <ContactBand />
  </main></Shell>;
}

function DetailCard({ detail, index }: { detail: Product['details'][number]; index: number }) {
  const Icon = detail.icon;
  return <div className="group flex gap-5 border-t border-[#0A1931]/15 py-6 md:py-8"><span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-[#E8E4D8] text-[#C02228] group-hover:bg-[#C02228] group-hover:text-[#F9F8F3]"><Icon size={18} strokeWidth={1.5} /></span><div className="flex-1"><div className="flex items-start justify-between gap-4"><h3 className="font-display text-2xl text-[#0A1931]">{detail.title}</h3><span className="font-ui text-[10px] text-[#222222]/35">0{index + 1}</span></div><p className="mt-2 max-w-xl text-sm leading-6 text-[#222222]/60">{detail.text}</p></div></div>;
}

function EthicsBand() {
  const principles = [
    ['01', 'Clareza antes da escolha', 'Explicamos coberturas, limites e condições para você decidir sem pressão.'],
    ['02', 'Adequação ao seu momento', 'A recomendação parte do que você precisa proteger — não de uma solução pronta.'],
    ['03', 'Presença depois da contratação', 'Nosso relacionamento continua quando você mais precisa de orientação.'],
  ];
  return <section className="border-y border-[#0A1931]/10 bg-[#F9F8F3] py-16 md:py-20"><div className="container-atlas"><div className="max-w-xl"><SectionLabel>Nosso compromisso</SectionLabel><h2 className="mt-5 font-display text-4xl leading-none text-[#0A1931] md:text-5xl">Profissionalismo que se percebe nos detalhes.</h2></div><div className="mt-12 grid gap-8 md:grid-cols-3">{principles.map(([number, title, text]) => <div key={number} className="border-t-2 border-[#C02228] pt-5"><span className="font-ui text-[10px] font-bold tracking-[.15em] text-[#D49A32]">{number}</span><h3 className="mt-7 font-display text-2xl text-[#0A1931]">{title}</h3><p className="mt-3 text-sm leading-6 text-[#222222]/60">{text}</p></div>)}</div></div></section>;
}

function CoverageSection({ product }: { product: Product }) {
  return <section className="bg-[#E8E4D8] py-20 md:py-28"><div className="container-atlas"><SectionLabel>O que entra na conversa</SectionLabel><div className="mt-10 grid gap-4 md:grid-cols-3">{product.bullets.map((b, i) => <div key={b} className="min-h-48 rounded-xl bg-[#F9F8F3] p-7"><span className="font-ui text-[10px] font-bold text-[#C02228]">0{i + 1}</span><h3 className="mt-14 font-display text-2xl leading-tight text-[#0A1931]">{b}</h3></div>)}</div></div></section>;
}

function VehicleComparison() {
  const rows = [['Regulação', 'Regulado e fiscalizado pela SUSEP', 'Não possui regulação da SUSEP'], ['Formação do preço', 'Calculado conforme seu perfil de risco', 'Valor geralmente padronizado por grupo'], ['Contrato', 'Apólice com coberturas e garantias definidas', 'Contrato de adesão com regras próprias'], ['Segurança jurídica', 'Direitos previstos na legislação de seguros', 'Relação associativa, com regras diferentes'], ['Em caso de sinistro', 'Indenização conforme apólice contratada', 'Rateio entre participantes, conforme regulamento']];
  return <section className="bg-[#0A1931] py-20 text-[#F9F8F3] md:py-28"><div className="container-atlas"><div className="grid gap-8 md:grid-cols-[.65fr_1.35fr] md:items-end"><div><SectionLabel light>Escolher também é se proteger</SectionLabel><h2 className="mt-5 font-display text-5xl leading-[.94] md:text-6xl">Seguro ou proteção?</h2></div><p className="max-w-lg text-sm leading-7 text-[#F9F8F3]/60">Os nomes parecem próximos, mas as estruturas são diferentes. Conheça as principais distinções antes de decidir como proteger seu veículo.</p></div><div className="mt-12 overflow-hidden rounded-xl border border-[#F9F8F3]/15"><div className="hidden grid-cols-[1fr_1.25fr_1.25fr] bg-[#D49A32] text-[#0A1931] md:grid"><div className="p-5 font-ui text-[10px] font-bold uppercase tracking-[.15em]">Critério</div><div className="border-l border-[#0A1931]/15 p-5 font-ui text-[10px] font-bold uppercase tracking-[.15em]">Seguro Veicular</div><div className="border-l border-[#0A1931]/15 p-5 font-ui text-[10px] font-bold uppercase tracking-[.15em]">Proteção Veicular</div></div>{rows.map(([criterion, insurance, protection], i) => <div key={criterion} className="grid border-t border-[#F9F8F3]/15 md:grid-cols-[1fr_1.25fr_1.25fr]"><div className="border-b border-[#F9F8F3]/10 bg-[#F9F8F3]/[.04] p-5 font-ui text-xs font-bold text-[#D49A32] md:border-b-0 md:p-6">{criterion}</div><div className="border-b border-[#F9F8F3]/10 p-5 text-sm leading-6 text-[#F9F8F3]/75 md:border-l md:border-b-0 md:p-6"><span className="mb-2 block font-ui text-[9px] font-bold uppercase tracking-[.12em] text-[#D49A32] md:hidden">Seguro Veicular</span>{insurance}</div><div className="p-5 text-sm leading-6 text-[#F9F8F3]/50 md:border-l md:border-[#F9F8F3]/15 md:p-6"><span className="mb-2 block font-ui text-[9px] font-bold uppercase tracking-[.12em] text-[#F9F8F3]/45 md:hidden">Proteção Veicular</span>{protection}</div></div>)}</div><p className="mt-5 text-xs text-[#F9F8F3]/45">A disponibilidade e as condições variam conforme o produto e a análise de cada caso. Conte com uma corretora para entender o que faz sentido para você.</p></div></section>;
}

function AboutPage() {
  return <Shell><main className="pt-[78px]"><section className="bg-[#E8E4D8] py-20 md:py-28"><div className="container-atlas grid gap-10 md:grid-cols-[1fr_.8fr] md:items-end"><div><SectionLabel>Sobre a Atlas</SectionLabel><h1 className="mt-6 max-w-3xl font-display text-6xl leading-[.88] text-[#0A1931] md:text-8xl">Seguro é sobre<br /><em className="text-[#C02228]">estar presente.</em></h1></div><p className="max-w-sm text-sm leading-7 text-[#222222]/65">Uma corretora com raízes, repertório e escuta para orientar decisões que acompanham a vida real.</p></div></section><section className="container-atlas grid gap-12 py-20 md:grid-cols-2 md:py-32"><img src={familyImage} alt="Família em casa" className="h-[480px] w-full rounded-xl object-cover" /><div className="flex flex-col justify-center"><SectionLabel>Nossa forma de fazer</SectionLabel><h2 className="mt-6 font-display text-5xl leading-[.95] text-[#0A1931]">Experiência sem distância.</h2><p className="mt-7 text-base leading-8 text-[#222222]/70">A Sirlei Aguiar Corretora de Seguros nasceu do desejo de fazer diferente: oferecer orientação próxima, linguagem clara e presença verdadeira. Hoje, Vanessa Aguiar conduz essa relação com o mesmo cuidado em cada conversa.</p><div className="mt-8 flex items-center gap-4 border-t border-[#0A1931]/15 pt-6"><span className="font-script text-4xl text-[#D49A32]">Vanessa Aguiar</span><span className="text-xs text-[#222222]/55">Corretora de Seguros</span></div></div></section><ContactBand /></main></Shell>;
}

function InfoPage({ type }: { type: 'solutions' | 'insights' | 'contact' }) {
  const content = type === 'solutions' ? { label: 'Soluções Empresariais', title: 'Seu negócio merece uma proteção que entende o negócio.', text: 'Do pequeno comércio à operação que não pode parar, construímos uma estratégia de seguros alinhada aos seus riscos, contratos e próximos movimentos.' } : type === 'insights' ? { label: 'Insights', title: 'Decisões mais claras começam com informação.', text: 'Um espaço para conversar sobre proteção, planejamento e as escolhas que ajudam você a viver e empreender com mais tranquilidade.' } : { label: 'Contato', title: 'Vamos começar por uma conversa.', text: 'Conte um pouco sobre o que você quer proteger. A nossa equipe retorna pelo canal mais conveniente para você.' };
  return <Shell><main className="pt-[78px]"><section className="bg-[#0A1931] py-24 text-[#F9F8F3] md:py-36"><div className="container-atlas max-w-5xl"><SectionLabel light>{content.label}</SectionLabel><h1 className="mt-7 max-w-4xl font-display text-6xl leading-[.88] md:text-8xl">{content.title}</h1><p className="mt-8 max-w-xl text-base leading-8 text-[#F9F8F3]/65">{content.text}</p></div></section>{type === 'contact' ? <ContactPanel /> : type === 'insights' ? <InsightsPanel /> : <SolutionsPanel />}<ContactBand /></main></Shell>;
}

function ContactPanel() {
  return <section className="container-atlas grid gap-12 py-20 md:grid-cols-2 md:py-28"><div><p className="font-script text-5xl text-[#D49A32]">Vanessa Aguiar</p><p className="mt-2 font-ui text-xs uppercase tracking-[.15em] text-[#222222]/55">Corretora de Seguros</p><div className="mt-10 grid gap-4 text-sm text-[#222222]/70"><a href="https://wa.me/5562999621647" target="_blank" rel="noreferrer" className="flex items-center gap-3 hover:text-[#C02228]" data-testid="contact-panel-whatsapp"><MessageCircle size={18} className="text-[#C02228]" /> (62) 9 9962-1647</a><a href="mailto:contato@sirleiaguiar.com.br" className="flex items-center gap-3 hover:text-[#C02228]" data-testid="contact-panel-email"><Mail size={18} className="text-[#C02228]" /> contato@sirleiaguiar.com.br</a><span className="flex items-center gap-3"><Clock3 size={18} className="text-[#C02228]" /> Segunda a sexta, das 8h às 18h</span></div></div><div className="rounded-xl bg-[#E8E4D8] p-7 md:p-10"><p className="font-ui text-[10px] font-bold uppercase tracking-[.15em] text-[#C02228]">Atendimento digital</p><h2 className="mt-4 font-display text-4xl leading-none text-[#0A1931]">Escolha o canal que combina com você.</h2><p className="mt-5 text-sm leading-7 text-[#222222]/65">Não fazemos simulações automáticas por aqui. Preferimos entender o seu momento para então apresentar opções responsáveis.</p><a href="https://wa.me/5562999621647" target="_blank" rel="noreferrer" className="button-atlas mt-8 inline-flex items-center gap-3 rounded-full bg-[#C02228] px-6 py-4 font-ui text-xs font-bold uppercase tracking-[.13em] text-[#F9F8F3]" data-testid="contact-panel-button">Abrir WhatsApp <ArrowRight size={15} /></a></div></section>;
}

function SolutionsPanel() {
  return <section className="container-atlas py-20 md:py-28"><div className="grid gap-px overflow-hidden rounded-xl border border-[#0A1931]/10 bg-[#0A1931]/10 md:grid-cols-3">{[['Mapeamento', 'Entender os riscos que podem interromper sua operação.', CircleHelp], ['Estratégia', 'Combinar coberturas, limites e franquias com inteligência.', ShieldCheck], ['Continuidade', 'Construir o caminho de volta para a sua empresa seguir.', ArrowRight]].map(([title, text, Icon], i) => { const SolutionIcon = Icon as IconType; return <div key={title as string} className="bg-[#F9F8F3] p-7 md:p-9"><span className="font-ui text-[10px] font-bold text-[#C02228]">0{i + 1}</span><SolutionIcon className="mt-12 text-[#0A1931]" size={24} strokeWidth={1.5} /><h2 className="mt-6 font-display text-3xl text-[#0A1931]">{title as string}</h2><p className="mt-3 text-sm leading-6 text-[#222222]/60">{text as string}</p></div>; })}</div></section>;
}

function InsightsPanel() {
  const articles = [['Seguro não é tudo igual', 'As perguntas que ajudam a comparar uma proteção de verdade.', '04 min'], ['O valor de um bom planejamento', 'Como transformar objetivos grandes em próximos passos possíveis.', '06 min'], ['Quando a casa pede cuidado', 'Pequenas decisões que fazem diferença para proteger seu lar.', '05 min']];
  return <section className="container-atlas py-20 md:py-28"><div className="grid gap-4 md:grid-cols-3">{articles.map(([title, text, time], i) => <article key={title} className="group border-t-2 border-[#0A1931] py-7" data-testid={`article-insight-${i}`}><div className="flex justify-between font-ui text-[10px] font-bold uppercase tracking-[.13em] text-[#C02228]"><span>Leitura {i + 1}</span><span>{time}</span></div><h2 className="mt-12 font-display text-3xl leading-tight text-[#0A1931] group-hover:text-[#C02228]">{title}</h2><p className="mt-4 text-sm leading-6 text-[#222222]/60">{text}</p><button className="editorial-link mt-8 inline-flex items-center gap-2 font-ui text-[10px] font-bold uppercase tracking-[.13em] text-[#0A1931]" data-testid={`button-read-insight-${i}`}>Ler insight <ArrowRight className="arrow" size={14} /></button></article>)}</div></section>;
}

function Router() {
  const [match, params] = useRoute('/seguros/:slug');
  const product = match ? products.find((item) => item.slug === params?.slug) : undefined;
  return <ErrorBoundary resetKey={location.pathname}><Switch>
    <Route path="/" component={Home} />
    <Route path="/sobre" component={AboutPage} />
    <Route path="/solucoes-empresariais">{() => <InfoPage type="solutions" />}</Route>
    <Route path="/insights">{() => <InfoPage type="insights" />}</Route>
    <Route path="/contato">{() => <InfoPage type="contact" />}</Route>
    <Route path="/seguros/:slug">{() => product ? <ProductPage product={product} /> : <NotFound />}</Route>
    <Route component={NotFound} />
  </Switch></ErrorBoundary>;
}

function App() {
  return <QueryClientProvider client={queryClient}><TooltipProvider><WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, '')}><Router /></WouterRouter><Toaster /></TooltipProvider></QueryClientProvider>;
}

export default App;