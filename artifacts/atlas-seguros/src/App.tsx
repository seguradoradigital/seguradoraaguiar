import { createContext, type FormEvent, type MouseEvent, type ReactNode, useContext, useEffect, useRef, useState } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ErrorBoundary } from '@/components/error-boundary';
import { Toaster } from '@/components/ui/toaster';
import { TooltipProvider } from '@/components/ui/tooltip';
import {
  ArrowRight,
  Building2,
  Check,
  ChevronDown,
  ChevronUp,
  CircleHelp,
  Clock3,
  Facebook,
  FileCheck2,
  Globe,
  HeartPulse,
  Home as HomeIcon,
  Instagram,
  Linkedin,
  Lock,
  Mail,
  Menu,
  MessageCircle,
  Phone,
  PiggyBank,
  Share2,
  ShieldCheck,
  Stethoscope,
  UserRound,
  UsersRound,
  WalletCards,
  X,
  Youtube,
  Zap,
} from 'lucide-react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Link, Route, Router as WouterRouter, Switch, useLocation, useRoute } from 'wouter';
import NotFound from '@/pages/not-found';
import AdminPage, { ADMIN_AUTH_KEY, ADMIN_PASSWORD } from '@/pages/AdminPage';
import { SiteContentProvider, useSiteContent } from '@/lib/site-content-context';
import {
  getAttendants,
  getFooterContactCards,
  type AttendantItem,
  type FooterCardLocation,
  type FooterContactCard,
  type FooterLogoLocation,
  type IconKey,
  type ProductContent,
  type SocialPlatform,
} from '@/lib/site-content';

const WhatsappPickerContext = createContext<(customMessage?: string) => void>(() => {});
function useWhatsappPicker() {
  return useContext(WhatsappPickerContext);
}

const queryClient = new QueryClient();

type IconType = typeof ShieldCheck;
type PointerPosition = { x: number; y: number };

const ICON_MAP: Record<IconKey, IconType> = {
  ShieldCheck,
  Zap,
  UsersRound,
  HeartPulse,
  Home: HomeIcon,
  Building2,
  WalletCards,
  Stethoscope,
  UserRound,
  FileCheck2,
  PiggyBank,
};

function getIcon(key: IconKey): IconType {
  return ICON_MAP[key] ?? ShieldCheck;
}

function getSocialIcon(platform?: SocialPlatform) {
  switch (platform) {
    case 'facebook':
      return Facebook;
    case 'linkedin':
      return Linkedin;
    case 'youtube':
      return Youtube;
    case 'tiktok':
      return Share2;
    case 'website':
      return Globe;
    case 'instagram':
    default:
      return Instagram;
  }
}

function Logo({
  light = false,
  large = false,
  variant = 'header',
}: {
  light?: boolean;
  large?: boolean;
  variant?: 'header' | 'footer';
}) {
  const { content } = useSiteContent();
  const handleClick = () => {
    if (window.location.pathname === '/') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const baseSize =
    variant === 'footer'
      ? content.footer.logoSizePx || 56
      : large
        ? content.brand.logoSizePx || 88
        : Math.min(56, Math.max(36, content.brand.logoSizePx || 88));

  const src =
    variant === 'footer' && content.footer.logoUrl
      ? content.footer.logoUrl
      : content.brand.logoUrl;

  return (
    <Link href="/" onClick={handleClick} className="flex items-center gap-3 shrink-0" data-testid="link-logo">
      <img
        src={src}
        alt={content.brand.logoAlt}
        style={{ height: `${baseSize}px` }}
        className={`w-auto object-contain transition-all duration-300 ${light ? 'drop-shadow-[0_0_15px_rgba(255,255,255,0.8)]' : ''}`}
      />
    </Link>
  );
}

function AdminPasswordModal({ onClose, onSuccess }: { onClose: () => void; onSuccess: () => void }) {
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (password === ADMIN_PASSWORD) {
      sessionStorage.setItem(ADMIN_AUTH_KEY, 'true');
      onSuccess();
    } else {
      setError('Senha incorreta.');
    }
  };

  return (
    <div
      className="fixed inset-0 z-[90] grid place-items-center bg-[#0A1931]/70 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="adm-modal-title"
      data-testid="modal-adm-password"
    >
      <div className="relative w-full max-w-sm rounded-[1.2rem] bg-[#F9F8F3] p-6 shadow-2xl">
        <button
          onClick={onClose}
          aria-label="Fechar"
          className="absolute right-4 top-4 rounded-full p-1.5 text-[#0A1931]/60 hover:bg-[#0A1931]/10 hover:text-[#0A1931]"
        >
          <X size={17} />
        </button>
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#0A1931] text-[#D49A32]">
          <Lock size={17} />
        </div>
        <h2 id="adm-modal-title" className="mt-4 font-display text-2xl text-[#0A1931]">
          Acesso Administrativo
        </h2>
        <p className="mt-1 text-xs text-[#222222]/65">
          Informe a senha para acessar o painel de edição.
        </p>
        <form onSubmit={handleSubmit} className="mt-4 grid gap-3">
          <input
            type="password"
            value={password}
            onChange={(e) => {
              setPassword(e.target.value);
              if (error) setError('');
            }}
            placeholder="Senha"
            autoFocus
            className="w-full rounded-lg border border-[#0A1931]/15 bg-white px-3.5 py-2.5 text-sm text-[#0A1931] outline-none focus:border-[#C02228] focus:ring-1 focus:ring-[#C02228]"
            data-testid="input-footer-adm-password"
          />
          {error && <p className="text-xs font-semibold text-[#C02228]">{error}</p>}
          <button
            type="submit"
            className="rounded-lg bg-[#C02228] px-4 py-2.5 font-ui text-xs font-bold uppercase tracking-[.12em] text-[#F9F8F3] hover:bg-[#a01c21]"
            data-testid="button-footer-adm-submit"
          >
            Entrar
          </button>
        </form>
      </div>
    </div>
  );
}

function ContactModal({ onClose }: { onClose: () => void }) {
  const { content } = useSiteContent();
  const attendants = getAttendants(content.contactInfo);
  const [name, setName] = useState('');
  const [subject, setSubject] = useState(content.products[0]?.title ?? 'Seguro Auto');
  const [selectedAttendantId, setSelectedAttendantId] = useState(attendants[0]?.id ?? '');

  const selectedAttendant =
    attendants.find((a) => a.id === selectedAttendantId) ?? attendants[0];
  const primaryPhone =
    content.contactInfo.phones.find((p) => p.type === 'whatsapp' && p.whatsappNumber) ??
    content.contactInfo.phones[0];
  const primaryEmail = content.contactInfo.emails[0];

  const baseGreeting = selectedAttendant?.prefilledMessage?.trim();
  const wppText = baseGreeting
    ? `${baseGreeting}${name ? ` Meu nome é ${name}.` : ''} Assunto: ${subject}.`
    : `Olá ${selectedAttendant?.name || content.brand.companyName}! Meu nome é ${name || 'um cliente'} e gostaria de saber mais sobre ${subject}.`;
  const targetWppNumber = selectedAttendant?.whatsappNumber || primaryPhone?.whatsappNumber || '';
  const wppLink = targetWppNumber
    ? `https://wa.me/${targetWppNumber}?text=${encodeURIComponent(wppText)}`
    : `tel:${primaryPhone?.display ?? ''}`;

  const mailSubject = `Interesse em ${subject}`;
  const mailBody = `Olá equipe ${content.brand.companyName},\n\nMeu nome é ${name || 'um cliente'} e gostaria de receber informações sobre ${subject}.\n\nAguardo retorno.`;
  const mailLink = `mailto:${primaryEmail?.email ?? ''}?subject=${encodeURIComponent(mailSubject)}&body=${encodeURIComponent(mailBody)}`;

  const subjects = [...content.products.map((p) => p.title), 'Outros Assuntos'];

  return (
    <div
      className="fixed inset-0 z-[80] grid place-items-center bg-[#0A1931]/70 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="contact-title"
      data-testid="modal-contact"
    >
      <div className="relative w-full max-w-lg overflow-hidden rounded-[1.4rem] bg-[#F9F8F3] p-7 shadow-2xl md:p-10">
        <button
          onClick={onClose}
          aria-label="Fechar contato"
          className="absolute right-5 top-5 rounded-full p-2 text-[#0A1931]/60 hover:bg-[#0A1931]/10 hover:text-[#0A1931]"
          data-testid="button-close-contact"
        >
          <X size={19} />
        </button>
        <p className="font-ui text-xs font-bold uppercase tracking-[.18em] text-[#C02228]">
          {content.contactInfo.modalLabel}
        </p>
        <h2 id="contact-title" className="mt-3 font-display text-4xl leading-none text-[#0A1931]">
          {content.contactInfo.modalTitle}
        </h2>
        <p className="mt-4 max-w-sm text-sm leading-7 text-[#222222]/70">
          {content.contactInfo.modalDescription}
        </p>

        <div className="mt-6 grid gap-4">
          <div>
            <label htmlFor="contact-name" className="mb-2 block font-ui text-xs font-bold text-[#0A1931]">
              Seu nome
            </label>
            <input
              id="contact-name"
              type="text"
              placeholder="Como podemos te chamar?"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full rounded-lg border border-[#0A1931]/15 bg-white px-4 py-3 text-sm text-[#0A1931] outline-none focus:border-[#C02228] focus:ring-1 focus:ring-[#C02228]"
            />
          </div>
          <div>
            <label htmlFor="contact-subject" className="mb-2 block font-ui text-xs font-bold text-[#0A1931]">
              Assunto principal
            </label>
            <select
              id="contact-subject"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              className="w-full rounded-lg border border-[#0A1931]/15 bg-white px-4 py-3 text-sm text-[#0A1931] outline-none focus:border-[#C02228] focus:ring-1 focus:ring-[#C02228]"
            >
              {subjects.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </div>
          {attendants.length > 0 && (
            <div>
              <label htmlFor="contact-attendant" className="mb-2 block font-ui text-xs font-bold text-[#0A1931]">
                Com qual atendente deseja falar?
              </label>
              <select
                id="contact-attendant"
                value={selectedAttendant?.id ?? ''}
                onChange={(e) => setSelectedAttendantId(e.target.value)}
                className="w-full rounded-lg border border-[#0A1931]/15 bg-white px-4 py-3 text-sm text-[#0A1931] outline-none focus:border-[#C02228] focus:ring-1 focus:ring-[#C02228]"
                data-testid="select-contact-attendant"
              >
                {attendants.map((att) => (
                  <option key={att.id} value={att.id}>
                    {att.name} {att.role ? `— ${att.role}` : ''} {att.displayPhone ? `(${att.displayPhone})` : ''}
                  </option>
                ))}
              </select>
            </div>
          )}
        </div>

        <div className="mt-8 grid gap-3">
          {(selectedAttendant || primaryPhone) && (
            <a
              href={wppLink}
              target="_blank"
              rel="noreferrer"
              onClick={onClose}
              className="button-atlas flex items-center justify-between rounded-lg bg-[#C02228] px-5 py-4 font-ui text-sm font-bold text-[#F9F8F3]"
              data-testid="link-contact-whatsapp"
            >
              <span className="flex items-center gap-3">
                <MessageCircle size={19} /> {content.contactInfo.modalWhatsappButton}
              </span>
              <ArrowRight size={17} />
            </a>
          )}
          {primaryEmail && (
            <a
              href={mailLink}
              className="button-atlas flex items-center justify-between rounded-lg border border-[#0A1931]/20 px-5 py-4 font-ui text-sm font-bold text-[#0A1931]"
              data-testid="link-contact-email"
            >
              <span className="flex items-center gap-3">
                <Mail size={18} /> {content.contactInfo.modalEmailButton}
              </span>
              <ArrowRight size={17} />
            </a>
          )}
        </div>
        <div className="mt-7 border-t border-[#0A1931]/10 pt-5 text-xs text-[#222222]/60">
          {content.contactInfo.businessHours}
        </div>
      </div>
    </div>
  );
}

function WhatsappPickerModal({
  customMessage,
  onClose,
}: {
  customMessage: string;
  onClose: () => void;
}) {
  const { content } = useSiteContent();
  const attendants = getAttendants(content.contactInfo);

  return (
    <div
      className="fixed inset-0 z-[85] grid place-items-center bg-[#0A1931]/75 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="wpp-picker-title"
      data-testid="modal-whatsapp-picker"
    >
      <div className="relative w-full max-w-lg overflow-hidden rounded-[1.4rem] bg-[#F9F8F3] p-7 shadow-2xl md:p-10">
        <button
          type="button"
          onClick={onClose}
          aria-label="Fechar seleção de atendente"
          className="absolute right-5 top-5 rounded-full p-2 text-[#0A1931]/60 hover:bg-[#0A1931]/10 hover:text-[#0A1931]"
        >
          <X size={19} />
        </button>
        <p className="font-ui text-xs font-bold uppercase tracking-[.18em] text-[#C02228]">
          WhatsApp
        </p>
        <h2 id="wpp-picker-title" className="mt-3 font-display text-3xl leading-tight text-[#0A1931] md:text-4xl">
          {content.contactInfo.attendantsModalTitle || 'Com quem você gostaria de falar?'}
        </h2>
        <p className="mt-3 text-sm leading-6 text-[#222222]/70">
          {content.contactInfo.attendantsModalSubtitle ||
            'Escolha uma de nossas atendentes para iniciar o atendimento no WhatsApp.'}
        </p>

        <div className="mt-6 grid max-h-[55vh] gap-3 overflow-y-auto pr-1">
          {attendants.map((att) => {
            const msg = customMessage || att.prefilledMessage || '';
            const href = `https://wa.me/${att.whatsappNumber}${msg ? `?text=${encodeURIComponent(msg)}` : ''}`;
            return (
              <a
                key={att.id}
                href={href}
                target="_blank"
                rel="noreferrer"
                onClick={onClose}
                className="group flex items-center justify-between gap-4 rounded-xl border border-[#0A1931]/15 bg-white p-4 transition hover:border-[#C02228] hover:shadow-md"
                data-testid={`attendant-option-${att.id}`}
              >
                <div className="flex items-center gap-3.5">
                  {att.photoUrl ? (
                    <img
                      src={att.photoUrl}
                      alt={att.name}
                      className="h-12 w-12 shrink-0 rounded-full border border-[#0A1931]/10 object-cover"
                    />
                  ) : (
                    <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-[#0A1931] font-display text-xl text-[#F9F8F3]">
                      {(att.name || 'A').charAt(0).toUpperCase()}
                    </span>
                  )}
                  <div>
                    <p className="font-ui text-sm font-bold text-[#0A1931] group-hover:text-[#C02228]">
                      {att.name}
                    </p>
                    {att.role && (
                      <p className="text-xs text-[#222222]/60">{att.role}</p>
                    )}
                    {att.displayPhone && (
                      <p className="mt-0.5 font-ui text-[11px] font-semibold text-[#0A1931]/75">
                        {att.displayPhone}
                      </p>
                    )}
                  </div>
                </div>
                <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[#C02228] px-3.5 py-2 font-ui text-[11px] font-bold uppercase tracking-[.1em] text-white transition group-hover:bg-[#9e1b20]">
                  <MessageCircle size={14} /> Chamar
                </span>
              </a>
            );
          })}
        </div>
      </div>
    </div>
  );
}

function Header({ onContact }: { onContact: () => void }) {
  const { content } = useSiteContent();
  const [location] = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [mobileSeguros, setMobileSeguros] = useState(false);

  const darkHeader = false;

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', fn, { passive: true });
    fn();
    return () => window.removeEventListener('scroll', fn);
  }, []);
  useEffect(() => setOpen(false), [location]);

  return (
    <header className="atlas-header fixed left-0 right-0 top-0 z-50 border-b border-transparent">
      <div className="container-atlas flex min-h-[78px] py-2 items-center justify-between gap-6">
        <Logo light={darkHeader} large={!scrolled} />
        <nav className="ml-auto hidden items-center gap-6 lg:flex" aria-label="Navegação principal">
          <Link
            href="/"
            className={`inline-flex items-center leading-none nav-link font-ui text-[11px] font-bold uppercase tracking-[.13em] ${darkHeader ? 'text-[#F9F8F3]' : 'text-[#0A1931]'} ${location === '/' ? 'active' : ''}`}
            data-testid="link-inicio"
          >
            {content.header.navHome}
          </Link>
          <Link
            href="/sobre"
            className={`inline-flex items-center leading-none nav-link font-ui text-[11px] font-bold uppercase tracking-[.13em] ${darkHeader ? 'text-[#F9F8F3]' : 'text-[#0A1931]'}`}
            data-testid="link-sobre"
          >
            {content.header.navAbout}
          </Link>
          <div className="group relative flex items-center">
            <button
              className={`inline-flex items-center gap-1 leading-none nav-link font-ui text-[11px] font-bold uppercase tracking-[.13em] ${darkHeader ? 'text-[#F9F8F3]' : 'text-[#0A1931]'}`}
              data-testid="button-seguros-menu"
            >
              {content.header.navProducts} <ChevronDown size={13} />
            </button>
            <div className="pointer-events-none absolute -left-5 top-full w-64 translate-y-2 rounded-xl border border-[#0A1931]/10 bg-[#F9F8F3] p-2 opacity-0 shadow-2xl transition-all group-hover:pointer-events-auto group-hover:translate-y-0 group-hover:opacity-100">
              {content.products.map((prod) => (
                <Link
                  key={prod.slug}
                  href={`/seguros/${prod.slug}`}
                  className="flex items-center justify-between rounded-lg px-3 py-3 hover:bg-[#EDE9DE]"
                  data-testid={`link-menu-${prod.title.toLowerCase()}`}
                >
                  <span className="font-ui text-xs font-bold text-[#0A1931]">{prod.title}</span>
                  <span className="text-[10px] text-[#222222]/50">{prod.navSub}</span>
                </Link>
              ))}
            </div>
          </div>
        </nav>
        <Link
          href="/contato"
          className="button-atlas hidden rounded-full bg-[#C02228] px-5 py-3 font-ui text-[11px] font-bold uppercase tracking-[.12em] text-[#F9F8F3] lg:inline-flex lg:items-center"
          data-testid="button-header-contact"
        >
          {content.header.navContact || 'Contato'}
        </Link>
        <button
          onClick={() => setOpen(!open)}
          className={`grid h-10 w-10 place-items-center rounded-full border lg:hidden ${darkHeader ? 'border-[#F9F8F3]/30 text-[#F9F8F3]' : 'border-[#0A1931]/20 text-[#0A1931]'}`}
          aria-label={open ? 'Fechar menu' : 'Abrir menu'}
          data-testid="button-mobile-menu"
        >
          {open ? <X size={19} /> : <Menu size={19} />}
        </button>
      </div>
      {open && (
        <div className="absolute left-0 right-0 top-[78px] max-h-[calc(100vh-78px)] overflow-y-auto border-t border-[#0A1931]/10 bg-[#F9F8F3] px-5 pb-6 pt-3 shadow-xl lg:hidden">
          <div className="container-atlas grid gap-1">
            {[
              [content.header.navHome, '/'],
              [content.header.navAbout, '/sobre'],
              [content.header.navContact, '/contato'],
            ].map(([name, href]) => (
              <Link
                key={href}
                href={href}
                className="border-b border-[#0A1931]/10 py-3 font-ui text-sm font-bold text-[#0A1931]"
                data-testid={`mobile-link-${name.toLowerCase().replaceAll(' ', '-')}`}
              >
                {name}
              </Link>
            ))}
            <button
              onClick={() => setMobileSeguros(!mobileSeguros)}
              className="flex items-center justify-between border-b border-[#0A1931]/10 py-3 text-left font-ui text-sm font-bold text-[#0A1931]"
              data-testid="button-mobile-seguros"
            >
              {mobileSeguros ? `Fechar ${content.header.navProducts}` : `Ver Opções de ${content.header.navProducts}`}{' '}
              {mobileSeguros ? <ChevronUp size={17} /> : <ChevronDown size={17} />}
            </button>
            {mobileSeguros && (
              <div className="grid grid-cols-2 gap-2 py-3">
                {content.products.map((prod) => (
                  <Link
                    key={prod.slug}
                    href={`/seguros/${prod.slug}`}
                    className="rounded-lg bg-[#EDE9DE] px-3 py-3 font-ui text-xs font-bold text-[#0A1931]"
                    data-testid={`mobile-product-${prod.title.toLowerCase()}`}
                  >
                    {prod.title}
                    <span className="mt-1 block text-[10px] font-normal text-[#222222]/50">{prod.slug}</span>
                  </Link>
                ))}
              </div>
            )}
            <button
              onClick={onContact}
              className="mt-4 flex items-center justify-center gap-2 rounded-full bg-[#C02228] py-3 font-ui text-xs font-bold uppercase tracking-[.1em] text-[#F9F8F3]"
              data-testid="button-mobile-contact"
            >
              {content.header.ctaButton} <ArrowRight size={15} />
            </button>
          </div>
        </div>
      )}
    </header>
  );
}

function FooterExtraLogos({ location }: { location: FooterLogoLocation }) {
  const { content } = useSiteContent();
  const items = (content.footer.extraLogos ?? []).filter((l) => l.location === location);
  if (!items.length) return null;
  return (
    <div className="mt-5 flex flex-wrap items-center gap-4">
      {items.map((logo) => (
        <img
          key={logo.id}
          src={logo.imageUrl}
          alt={logo.alt}
          style={{ height: `${logo.sizePx}px` }}
          className="w-auto object-contain"
        />
      ))}
    </div>
  );
}

function FooterCardsSlot({
  location,
  cards,
  onContact,
}: {
  location: FooterCardLocation;
  cards: FooterContactCard[];
  primaryWpp?: { whatsappNumber?: string; prefilledMessage?: string };
  onContact: () => void;
}) {
  const openWhatsappPicker = useWhatsappPicker();
  const matched = cards.filter((c) => (c.location || 'col4') === location);
  if (matched.length === 0) return null;

  const isRow = location === 'top-row' || location === 'bottom-row';

  return (
    <div
      className={
        isRow
          ? 'container-atlas flex flex-wrap gap-5'
          : location === 'col4'
            ? 'grid gap-4'
            : 'mt-6 grid gap-4'
      }
    >
      {matched.map((card, idx) => {
        const sizeClass =
          card.size === 'compact'
            ? isRow
              ? 'p-4 w-full sm:w-[240px]'
              : 'p-4 max-w-[240px]'
            : card.size === 'large'
              ? isRow
                ? 'p-8 w-full sm:w-[360px]'
                : 'p-8'
              : isRow
                ? 'p-6 w-full sm:w-[290px]'
                : 'p-6';

        const titleSizeClass =
          card.size === 'compact'
            ? 'text-2xl'
            : card.size === 'large'
              ? 'text-4xl'
              : 'text-3xl';

        const showName = Boolean(card.name) && !(card.logoUrl && card.hideNameWhenLogo !== false);

        return (
          <div
            key={card.id}
            className={`rounded-xl border border-[#0A1931]/10 bg-[#0A1931]/[.03] ${sizeClass}`}
          >
            {card.label && (
              <p className="font-ui text-[10px] font-bold uppercase tracking-[.2em] text-[#C02228]">
                {card.label}
              </p>
            )}
            {card.logoUrl && (
              <img
                src={card.logoUrl}
                alt={card.name || card.label || 'Logo'}
                style={{ height: `${card.logoSizePx || 56}px` }}
                className={`${card.label ? 'mt-4' : ''} w-auto max-w-full object-contain`}
              />
            )}
            {showName && (
              <p className={`${card.label || card.logoUrl ? 'mt-4' : ''} font-display ${titleSizeClass}`}>
                {card.name}
              </p>
            )}
            {card.role && (
              <p className="mt-1 text-sm text-[#0A1931]/70">{card.role}</p>
            )}
            {card.buttonText && (
              card.action === 'whatsapp' ? (
                <button
                  type="button"
                  onClick={() => openWhatsappPicker()}
                  className="mt-6 flex items-center gap-2 font-ui text-xs font-bold uppercase tracking-[.12em] text-[#0A1931] hover:text-[#C02228]"
                  data-testid={idx === 0 ? 'button-footer-contact' : `button-footer-contact-${idx + 1}`}
                >
                  {card.buttonText} <ArrowRight size={15} />
                </button>
              ) : card.action === 'page' ? (
                <Link
                  href="/contato"
                  className="mt-6 flex items-center gap-2 font-ui text-xs font-bold uppercase tracking-[.12em] text-[#0A1931] hover:text-[#C02228]"
                  data-testid={idx === 0 ? 'button-footer-contact' : `button-footer-contact-${idx + 1}`}
                >
                  {card.buttonText} <ArrowRight size={15} />
                </Link>
              ) : card.action === 'url' && card.actionUrl ? (
                <a
                  href={card.actionUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-6 flex items-center gap-2 font-ui text-xs font-bold uppercase tracking-[.12em] text-[#0A1931] hover:text-[#C02228]"
                  data-testid={idx === 0 ? 'button-footer-contact' : `button-footer-contact-${idx + 1}`}
                >
                  {card.buttonText} <ArrowRight size={15} />
                </a>
              ) : (
                <button
                  onClick={onContact}
                  className="mt-6 flex items-center gap-2 font-ui text-xs font-bold uppercase tracking-[.12em] text-[#0A1931] hover:text-[#C02228]"
                  data-testid={idx === 0 ? 'button-footer-contact' : `button-footer-contact-${idx + 1}`}
                >
                  {card.buttonText} <ArrowRight size={15} />
                </button>
              )
            )}
          </div>
        );
      })}
    </div>
  );
}

function Footer({ onContact, onOpenAdm }: { onContact: () => void; onOpenAdm: () => void }) {
  const { content } = useSiteContent();
  const openWhatsappPicker = useWhatsappPicker();
  const logoPos = content.footer.logoPosition || 'col1';
  const navLinks =
    content.footer.navLinks && content.footer.navLinks.length > 0
      ? content.footer.navLinks
      : [
          { id: 'fn-1', label: content.header.navAbout, href: '/sobre' },
          { id: 'fn-2', label: content.header.navContact, href: '/contato' },
        ];

  const primaryWpp =
    content.contactInfo.phones.find((p) => p.type === 'whatsapp' && p.whatsappNumber) ??
    content.contactInfo.phones[0];
  const footerCards = getFooterContactCards(content.footer);

  return (
    <footer className="bg-[#F9F8F3] text-[#0A1931]">
      {logoPos === 'top-center' && (
        <div className="container-atlas flex justify-center pt-14">
          <Logo variant="footer" />
        </div>
      )}
      <div className="pt-10 empty:hidden">
        <FooterCardsSlot
          location="top-row"
          cards={footerCards}
          primaryWpp={primaryWpp}
          onContact={onContact}
        />
      </div>
      <div className="container-atlas grid gap-12 py-16 md:grid-cols-[1.35fr_1fr_1fr_1.2fr] md:py-20">
        <div>
          {logoPos === 'col1' && <Logo variant="footer" />}
          <p className={`${logoPos === 'col1' ? 'mt-6' : ''} max-w-xs text-sm leading-7 text-[#0A1931]/70`}>
            {content.footer.description}
          </p>
          <div className="mt-7 flex flex-wrap gap-2">
            {content.contactInfo.phones.map((phone) => {
              if (phone.type === 'whatsapp') {
                return (
                  <button
                    key={phone.id}
                    type="button"
                    onClick={() => openWhatsappPicker(phone.prefilledMessage || '')}
                    className="grid h-10 w-10 place-items-center rounded-full border border-[#0A1931]/20 text-[#0A1931] hover:border-[#C02228] hover:text-[#C02228]"
                    aria-label={phone.label}
                    title={`${phone.label}: ${phone.display}`}
                  >
                    <MessageCircle size={17} />
                  </button>
                );
              }
              return (
                <a
                  key={phone.id}
                  href={`tel:${phone.display}`}
                  className="grid h-10 w-10 place-items-center rounded-full border border-[#0A1931]/20 text-[#0A1931] hover:border-[#C02228] hover:text-[#C02228]"
                  aria-label={phone.label}
                  title={`${phone.label}: ${phone.display}`}
                >
                  <Phone size={17} />
                </a>
              );
            })}
            {content.contactInfo.emails.map((item, idx) => {
              const params = new URLSearchParams();
              if (item.prefilledSubject) params.set('subject', item.prefilledSubject);
              if (item.prefilledBody) params.set('body', item.prefilledBody);
              const query = params.toString();
              const href = `mailto:${item.email}${query ? `?${query}` : ''}`;
              return (
                <a
                  key={item.id}
                  href={href}
                  className="grid h-10 w-10 place-items-center rounded-full border border-[#0A1931]/20 text-[#0A1931] hover:border-[#C02228] hover:text-[#C02228]"
                  aria-label={item.label}
                  title={`${item.label}: ${item.email}`}
                  data-testid={`footer-email-${idx + 1}`}
                >
                  <Mail size={17} />
                </a>
              );
            })}
            {content.contactInfo.socials.map((soc) => {
              const SocIcon = getSocialIcon(soc.platform);
              return (
                <a
                  key={soc.id}
                  href={soc.url}
                  target="_blank"
                  rel="noreferrer"
                  className="grid h-10 w-10 place-items-center rounded-full border border-[#0A1931]/20 text-[#0A1931] hover:border-[#C02228] hover:text-[#C02228]"
                  aria-label={soc.label}
                  title={`${soc.label}: ${soc.handle}`}
                >
                  <SocIcon size={17} />
                </a>
              );
            })}
          </div>
          <FooterExtraLogos location="col1" />
          <FooterCardsSlot
            location="col1"
            cards={footerCards}
            primaryWpp={primaryWpp}
            onContact={onContact}
          />
        </div>
        <div>
          <p className="font-ui text-[10px] font-bold uppercase tracking-[.2em] text-[#C02228]">
            {content.footer.navTitle}
          </p>
          <div className="mt-5 grid gap-3 text-sm text-[#0A1931]/75">
            {navLinks.map((nav) =>
              nav.href.startsWith('http') ? (
                <a
                  key={nav.id}
                  href={nav.href}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-[#C02228]"
                >
                  {nav.label}
                </a>
              ) : (
                <Link
                  key={nav.id}
                  href={nav.href}
                  className="hover:text-[#C02228]"
                  data-testid={`footer-link-${nav.label.toLowerCase().replaceAll(' ', '-')}`}
                >
                  {nav.label}
                </Link>
              ),
            )}
          </div>
          <FooterExtraLogos location="col2" />
          <FooterCardsSlot
            location="col2"
            cards={footerCards}
            primaryWpp={primaryWpp}
            onContact={onContact}
          />
        </div>
        <div>
          <p className="font-ui text-[10px] font-bold uppercase tracking-[.2em] text-[#C02228]">
            {content.footer.productsTitle}
          </p>
          <div className="mt-5 grid gap-3 text-sm text-[#0A1931]/75">
            {content.products.map((prod) => (
              <Link
                key={prod.slug}
                href={`/seguros/${prod.slug}`}
                className="hover:text-[#C02228]"
                data-testid={`footer-product-${prod.title.toLowerCase()}`}
              >
                {prod.title}
              </Link>
            ))}
          </div>
          <FooterExtraLogos location="col3" />
          <FooterCardsSlot
            location="col3"
            cards={footerCards}
            primaryWpp={primaryWpp}
            onContact={onContact}
          />
        </div>
        <div>
          {logoPos === 'col4' && (
            <div className="mb-5">
              <Logo variant="footer" />
            </div>
          )}
          <FooterCardsSlot
            location="col4"
            cards={footerCards}
            primaryWpp={primaryWpp}
            onContact={onContact}
          />
          <FooterExtraLogos location="col4" />
        </div>
      </div>
      <div className="pb-10 empty:hidden">
        <FooterCardsSlot
          location="bottom-row"
          cards={footerCards}
          primaryWpp={primaryWpp}
          onContact={onContact}
        />
      </div>
      <div className="container-atlas flex flex-col justify-between gap-3 border-t border-[#0A1931]/10 py-6 text-[10px] text-[#0A1931]/50 md:flex-row md:items-center">
        <span className="flex flex-wrap items-center gap-4">
          {logoPos === 'bottom' && <Logo variant="footer" />}
          <span>{content.footer.copyrightText}</span>
          <FooterExtraLogos location="bottom" />
        </span>
        <span className="flex items-center gap-3">
          <span>{content.footer.legalText}</span>
          <button
            type="button"
            onClick={onOpenAdm}
            className="cursor-pointer text-[9px] uppercase tracking-[.14em] text-[#0A1931]/25 transition hover:text-[#0A1931]/70"
            aria-label="Área Administrativa"
            data-testid="button-footer-adm"
          >
            adm
          </button>
        </span>
      </div>
    </footer>
  );
}

function Shell({ children }: { children: ReactNode }) {
  const [contact, setContact] = useState(false);
  const [admModal, setAdmModal] = useState(false);
  const [wppPickerMsg, setWppPickerMsg] = useState<string | null>(null);
  const [, setLocation] = useLocation();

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

  const handleOpenAdm = () => {
    if (sessionStorage.getItem(ADMIN_AUTH_KEY) === 'true') {
      setLocation('/admin');
    } else {
      setAdmModal(true);
    }
  };

  return (
    <WhatsappPickerContext.Provider value={(msg) => setWppPickerMsg(msg ?? '')}>
      <div className="noise min-h-[100dvh] bg-[#F9F8F3]">
        <Header onContact={() => setContact(true)} />
        {children}
        <Footer onContact={() => setContact(true)} onOpenAdm={handleOpenAdm} />
        {contact && <ContactModal onClose={() => setContact(false)} />}
        {wppPickerMsg !== null && (
          <WhatsappPickerModal
            customMessage={wppPickerMsg}
            onClose={() => setWppPickerMsg(null)}
          />
        )}
        {admModal && (
          <AdminPasswordModal
            onClose={() => setAdmModal(false)}
            onSuccess={() => {
              setAdmModal(false);
              setLocation('/admin');
            }}
          />
        )}
      </div>
    </WhatsappPickerContext.Provider>
  );
}

function SectionLabel({ children, light = false }: { children: ReactNode; light?: boolean }) {
  return (
    <div
      className={`font-ui text-[10px] font-bold uppercase tracking-[.22em] ${light ? 'text-[#D49A32]' : 'text-[#C02228]'}`}
    >
      {children}
    </div>
  );
}

function Home() {
  const { content } = useSiteContent();
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });

  const rotateX = useTransform(scrollYProgress, [0, 1], [0, -45]);
  const heroScale = useTransform(scrollYProgress, [0, 1], [1, 0.85]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const contentY = useTransform(scrollYProgress, [0, 1], ['0%', '-5%']);

  const [heroPointer, setHeroPointer] = useState<PointerPosition>({ x: 0, y: 0 });
  const handleHeroMove = (event: MouseEvent<HTMLElement>) => {
    const bounds = event.currentTarget.getBoundingClientRect();
    setHeroPointer({
      x: ((event.clientX - bounds.left) / bounds.width - 0.5) * 2,
      y: ((event.clientY - bounds.top) / bounds.height - 0.5) * 2,
    });
  };

  return (
    <Shell>
      <main>
        <section ref={containerRef} className="relative h-[175vh] bg-[#EDE9DE]">
          <div
            className="sticky top-0 flex h-screen w-full items-center overflow-hidden bg-[#EDE9DE] text-[#0A1931]"
            style={{ perspective: '1200px' }}
            onMouseMove={handleHeroMove}
            onMouseLeave={() => setHeroPointer({ x: 0, y: 0 })}
          >
            <motion.div
              className="relative w-full h-full flex flex-col justify-center origin-top transform-gpu pt-[120px] shadow-2xl"
              style={{ rotateX, scale: heroScale, opacity: heroOpacity, y: contentY }}
            >
              <div className="absolute inset-0 bg-[#F9F8F3]" />

              <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <div
                  className="absolute inset-0 transition-transform duration-100 ease-out scale-105"
                  style={{
                    transform: `translate3d(${heroPointer.x * -10}px, ${heroPointer.y * -10}px, 0)`,
                  }}
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-[#F9F8F3]/95 via-[#F9F8F3]/60 to-transparent z-10" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#F9F8F3]/80 via-transparent to-transparent z-10 md:hidden" />
                  <img
                    src={content.hero.imageUrl}
                    alt={content.hero.imageAlt}
                    className="h-full w-full object-cover object-[center_bottom] opacity-90"
                  />
                </div>
              </div>

              <div className="container-atlas relative z-30 flex w-full flex-col py-16 md:py-24">
                <div
                  className="max-w-3xl"
                  style={{
                    transform: `translate3d(${heroPointer.x * 5}px, ${heroPointer.y * 5}px, 0)`,
                    transition: 'transform 0.1s ease-out',
                  }}
                >
                  <h1 className="reveal reveal-delay-1 font-display text-[clamp(3rem,6.5vw,5.5rem)] leading-[0.95] tracking-[-.04em] text-[#0A1931]">
                    {content.hero.titleLine1}
                    <br />
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#0A1931] to-[#0A1931]/60">
                      {content.hero.titleLine2Prefix}
                    </span>
                    <em className="font-script text-[clamp(4.5rem,10vw,8.5rem)] leading-[0.6] text-[#C02228] font-normal tracking-normal block mt-6">
                      {content.hero.titleHighlight}
                    </em>
                  </h1>

                  <p className="reveal reveal-delay-2 mt-8 max-w-xl text-base leading-relaxed text-[#222222]/80 md:mt-12 md:text-lg">
                    {content.hero.subtitle}
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        <section className="showcase-section relative overflow-hidden bg-[#EDE9DE] py-24 md:py-36">
          <div className="container-atlas relative z-10">
            <div className="grid gap-10 border-b border-[#0A1931]/15 pb-12 md:grid-cols-[.8fr_1.7fr] md:items-end md:gap-14 md:pb-16">
              <div>
                <SectionLabel>{content.solutions.label}</SectionLabel>
                <h2 className="mt-6 max-w-sm font-display text-5xl leading-[.93] text-[#0A1931] md:text-6xl">
                  {content.solutions.titlePrefix}
                  <em className="text-[#C02228]">{content.solutions.titleHighlight}</em>
                  {content.solutions.titleSuffix}
                </h2>
              </div>
              <div className="flex items-end justify-between gap-8">
                <p className="max-w-2xl text-lg leading-8 text-[#222222]/72 md:text-xl">
                  {content.solutions.description}
                </p>
              </div>
            </div>
            <div className="showcase-grid mt-12 grid grid-cols-3 gap-2 sm:gap-4 md:gap-6">
              {content.products.map((p, i) => (
                <FlipCard key={p.slug} product={p} index={i} />
              ))}
            </div>
            <p className="mt-8 max-w-xl text-xs leading-6 text-[#222222]/52">{content.solutions.footnote}</p>
          </div>
        </section>

        <section id="parceria" className="overflow-hidden bg-[#E8E4D8] py-24 md:py-32">
          <div className="container-atlas flex flex-col items-center text-center">
            <SectionLabel>{content.partnershipHome.label}</SectionLabel>
            <h2 className="mt-6 max-w-2xl font-display text-5xl leading-[.96] text-[#0A1931] md:text-6xl">
              {content.partnershipHome.titlePrefix}
              <em className="text-[#C02228]">{content.partnershipHome.titleHighlight}</em>
            </h2>
            <p className="mt-7 max-w-2xl text-base leading-8 text-[#222222]/70">
              {content.partnershipHome.description}
            </p>
            <div className="mt-10 flex flex-wrap justify-center gap-6">
              {content.partnershipHome.highlights.map((t, i) => (
                <div key={`${t}-${i}`} className="flex items-center gap-3 text-sm font-medium text-[#0A1931]">
                  <span className="grid h-6 w-6 place-items-center rounded-full bg-[#C02228] text-[#F9F8F3]">
                    <Check size={14} />
                  </span>
                  <span>{t}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <Partners />
        <ContactBand />
      </main>
    </Shell>
  );
}

function FlipCard({ product, index }: { product: ProductContent; index: number }) {
  const { content } = useSiteContent();
  const Icon = getIcon(product.icon);
  const productTitle = product.title;
  const [flipped, setFlipped] = useState(false);

  return (
    <div
      onClick={() => setFlipped((f) => !f)}
      className="flip-card group cursor-pointer min-h-[16rem] sm:min-h-[22rem] md:min-h-[32rem]"
      data-testid={`card-service-${product.slug}`}
    >
      <div
        className="flip-card-inner"
        style={flipped ? { transform: 'rotateY(180deg)' } : undefined}
      >
        <div className="flip-card-front">
          <img
            src={product.image}
            alt=""
            className={`h-full w-full object-cover ${product.slug === 'moto' ? 'scale-[1.4] origin-top' : ''}`}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0A1931]/90 via-[#0A1931]/30 to-transparent" />
          <div className="absolute bottom-3 left-3 right-3 text-left md:bottom-6 md:left-6 md:right-6">
            <h3 className="font-display text-sm leading-tight text-[#F9F8F3] sm:text-xl md:text-3xl">
              {productTitle}
            </h3>
            <p className="mt-1 font-ui text-[7px] font-bold uppercase tracking-[.1em] text-[#D49A32] md:mt-3 md:text-[10px] md:tracking-[.2em]">
              {product.eyebrow}
            </p>
          </div>
        </div>
        <div className="flip-card-back p-3 sm:p-5 md:p-7">
          <div className="flex h-full flex-col overflow-hidden">
            <div className="flex shrink-0 items-center justify-between">
              <span className="grid h-6 w-6 place-items-center rounded-full bg-[#F9F8F3]/10 text-[#F9F8F3] sm:h-8 sm:w-8 md:h-11 md:w-11">
                <Icon className="h-3 w-3 sm:h-4 sm:w-4 md:h-[20px] md:w-[20px]" strokeWidth={1.5} />
              </span>
              <span className="font-ui text-[8px] font-bold text-[#D49A32] sm:text-[10px] md:text-[12px]">
                0{index + 1}
              </span>
            </div>
            <div className="mt-2 flex-1 overflow-y-auto pr-1 md:mt-4">
              <h3 className="font-display text-sm leading-[1.1] text-[#F9F8F3] sm:text-xl md:text-[1.65rem]">
                {productTitle}{' '}
                {product.emphasis && (
                  <em className="text-[#D49A32] not-italic">{product.emphasis}</em>
                )}
              </h3>
              <p className="mt-1.5 text-[9px] leading-tight text-[#F9F8F3]/80 sm:mt-2 sm:text-[11px] md:mt-3 md:text-[13px] md:leading-relaxed">
                {product.description}
              </p>
              {product.details && product.details.length > 0 && (
                <div className="mt-2.5 grid gap-2 border-t border-[#F9F8F3]/10 pt-2.5 sm:mt-3 sm:pt-3">
                  {product.details.map((det, idx) => (
                    <div key={idx} className="rounded-lg bg-[#F9F8F3]/5 p-2 md:p-2.5">
                      <p className="font-ui text-[8px] font-bold uppercase tracking-[.1em] text-[#D49A32] sm:text-[10px]">
                        {det.title}
                      </p>
                      <p className="mt-0.5 text-[8px] leading-snug text-[#F9F8F3]/75 sm:text-[10px] md:text-[11px]">
                        {det.text}
                      </p>
                    </div>
                  ))}
                </div>
              )}
              {product.bullets && product.bullets.length > 0 && (
                <div className="mt-2.5 border-t border-[#F9F8F3]/10 pt-2.5 sm:mt-3 sm:pt-3">
                  <p className="mb-1.5 font-ui text-[8px] font-bold uppercase tracking-[.12em] text-[#D49A32] sm:text-[9px]">
                    {content.productPageShared.coverageLabel}
                  </p>
                  <ul className="grid gap-1.5">
                    {product.bullets.map((bullet, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-1.5 text-[8px] leading-snug text-[#F9F8F3]/85 sm:text-[10px] md:text-[12px]"
                      >
                        <Check className="mt-0.5 h-3 w-3 shrink-0 text-[#D49A32]" strokeWidth={2.5} />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Partners() {
  const { content } = useSiteContent();
  const items = content.partners.items;
  const marqueeList = items.length > 0 ? [...items, ...items] : [];

  return (
    <section className="overflow-hidden border-y border-[#0A1931]/10 py-12 md:py-14">
      <div className="container-atlas">
        <div className="flex flex-col gap-8 md:flex-row md:items-center md:gap-12">
          <div className="w-full shrink-0 md:w-36">
            <SectionLabel>{content.partners.label}</SectionLabel>
            <p className="mt-4 max-w-[11rem] font-display text-2xl leading-none text-[#0A1931]">
              {content.partners.title}
            </p>
          </div>
          <div className="partner-marquee relative min-w-0 flex-1 overflow-hidden">
            <div className="marquee-track flex min-w-max gap-3 pr-3">
              {marqueeList.map((partner, index) => (
                <div
                  key={`${partner.id}-${index}`}
                  className="partner-mark flex h-[4.65rem] w-[9.4rem] shrink-0 flex-col items-center justify-center overflow-hidden rounded-lg border border-[#0A1931]/10 bg-[#F9F8F3] px-3 text-center shadow-[0_5px_0_rgba(10,25,49,.025)]"
                >
                  {partner.imageUrl ? (
                    <img
                      src={partner.imageUrl}
                      alt={partner.name}
                      className="max-h-[3.4rem] max-w-[7.8rem] object-contain"
                    />
                  ) : (
                    <>
                      <span
                        className="font-ui text-xl font-extrabold leading-none tracking-[-.04em]"
                        style={{ color: partner.colorHex || '#0A1931' }}
                      >
                        {partner.name}
                      </span>
                      {partner.subtitle && (
                        <span className="mt-1 font-ui text-[8px] font-semibold uppercase leading-tight tracking-[.04em] text-[#222222]/50">
                          {partner.subtitle}
                        </span>
                      )}
                    </>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
        <p className="mt-7 text-[10px] uppercase tracking-[.16em] text-[#0A1931]/60">
          {content.partners.footnote}
        </p>
      </div>
    </section>
  );
}

function ContactBand() {
  const { content } = useSiteContent();
  const openWhatsappPicker = useWhatsappPicker();
  const [pointer, setPointer] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setPointer({ x, y });
  };

  const cardStyle = {
    transform: isHovered
      ? `perspective(1000px) rotateY(${pointer.x * 6}deg) rotateX(${-pointer.y * 6}deg) scale3d(1.02, 1.02, 1.02)`
      : 'perspective(1000px) rotateY(0deg) rotateX(0deg) scale3d(1, 1, 1)',
    transition: isHovered ? 'transform 0.1s ease-out' : 'transform 0.5s ease-out',
  };

  const glowStyle = {
    transform: `translate(${pointer.x * 40}px, ${pointer.y * 40}px)`,
    opacity: isHovered ? 0.8 : 0,
    transition: isHovered ? 'opacity 0.3s ease' : 'opacity 0.5s ease, transform 0.5s ease',
  };

  return (
    <section className="relative overflow-hidden bg-[#F9F8F3] py-24 md:py-36">
      <div className="container-atlas relative z-10 flex justify-center">
        <div
          className="relative w-full max-w-5xl rounded-[2.5rem] bg-gradient-to-br from-[#0A1931] to-[#102447] p-10 shadow-2xl md:p-24"
          onMouseMove={handleMove}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => {
            setIsHovered(false);
            setPointer({ x: 0, y: 0 });
          }}
          style={cardStyle}
        >
          <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-[2.5rem]">
            <div
              className="absolute -inset-[100%] bg-gradient-to-tr from-[#C02228]/0 via-[#C02228]/15 to-[#D49A32]/0 blur-3xl"
              style={glowStyle}
            />
          </div>

          <div className="relative z-10 flex flex-col items-center text-center">
            <SectionLabel light>{content.contactBand.label}</SectionLabel>
            <h2 className="mt-8 font-display text-5xl leading-[1.05] text-[#F9F8F3] md:text-7xl">
              {content.contactBand.titleLine1}
              <br />
              {content.contactBand.titleLine2Prefix}
              <em className="text-[#C02228] not-italic">{content.contactBand.titleHighlight}</em>
            </h2>
            <p className="mt-6 max-w-xl text-sm leading-relaxed text-[#F9F8F3]/60 md:text-base">
              {content.contactBand.description}
            </p>
          </div>

          <div className="absolute -bottom-8 left-1/2 z-20 -translate-x-1/2">
            <button
              type="button"
              onClick={() => openWhatsappPicker()}
              className="group relative flex items-center gap-4 whitespace-nowrap rounded-full bg-[#C02228] px-8 py-5 font-ui text-xs font-bold uppercase tracking-[.15em] text-[#F9F8F3] shadow-[0_15px_30px_rgba(192,34,40,0.3)] transition-all hover:-translate-y-2 hover:shadow-[0_20px_40px_rgba(192,34,40,0.5)] md:text-sm"
              data-testid="button-contact-band"
            >
              {content.contactBand.buttonText}
              <span className="grid h-8 w-8 place-items-center rounded-full bg-[#F9F8F3] text-[#C02228] transition-transform group-hover:scale-110">
                <ArrowRight size={16} strokeWidth={2.5} />
              </span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

function ProductPage({ product }: { product: ProductContent }) {
  const { content } = useSiteContent();
  const Icon = getIcon(product.icon);
  const shared = content.productPageShared;

  return (
    <Shell>
      <main className="pt-[78px]">
        <section className="product-luxury-hero relative overflow-hidden bg-[#0A1931] py-20 text-[#F9F8F3] md:py-28">
          <div className="absolute -right-32 -top-40 h-[32rem] w-[32rem] rounded-full border border-[#D49A32]/10" />
          <div className="absolute -bottom-48 left-1/3 h-[28rem] w-[28rem] rounded-full border border-[#C02228]/10" />
          <div className="container-atlas grid gap-12 md:grid-cols-[1.05fr_.95fr] md:items-center">
            <div>
              <SectionLabel light>{product.eyebrow}</SectionLabel>
              <h1 className="mt-7 max-w-2xl font-display text-6xl leading-[.9] md:text-8xl">
                {product.title}
                <br />
                <em
                  className={`${product.color === 'red' ? 'text-[#C02228]' : product.color === 'gold' ? 'text-[#D49A32]' : 'text-[#F9F8F3]'}`}
                >
                  {product.emphasis}
                </em>
              </h1>
              <p className="mt-8 max-w-xl text-base leading-8 text-[#F9F8F3]/65 md:text-lg">
                {product.description}
              </p>
              <Link
                href="/contato"
                className="button-atlas mt-9 inline-flex items-center gap-3 rounded-full bg-[#D49A32] px-6 py-4 font-ui text-xs font-bold uppercase tracking-[.13em] text-[#0A1931]"
                data-testid={`button-product-contact-${product.slug}`}
              >
                {shared.heroCta} <ArrowRight size={16} />
              </Link>
            </div>
            <div className="product-hero-frame relative">
              <div className="absolute -inset-4 rounded-full border border-[#D49A32]/20" />
              <img
                src={product.image}
                alt={product.title}
                className="relative h-[390px] w-full rounded-[1rem] object-cover opacity-85 md:h-[480px]"
              />
              <div className="absolute bottom-5 left-5 grid h-14 w-14 place-items-center rounded-full bg-[#C02228] text-[#F9F8F3]">
                <Icon size={23} strokeWidth={1.5} />
              </div>
              <div className="absolute right-5 top-5 rounded-full border border-[#F9F8F3]/30 bg-[#0A1931]/60 px-4 py-2 font-ui text-[9px] font-bold uppercase tracking-[.16em] text-[#F9F8F3]/80 backdrop-blur">
                {shared.heroBadge}
              </div>
            </div>
          </div>
        </section>
        <section className="container-atlas grid gap-10 py-20 md:grid-cols-[.7fr_1.3fr] md:py-28">
          <div>
            <SectionLabel>{shared.howWeHelpLabel}</SectionLabel>
            <h2 className="mt-5 max-w-sm font-display text-5xl leading-[.96] text-[#0A1931]">
              {shared.howWeHelpTitlePrefix}
              <em className="text-[#C02228]">{shared.howWeHelpTitleHighlight}</em>
            </h2>
            <p className="mt-5 max-w-sm text-sm leading-7 text-[#222222]/65">
              {shared.howWeHelpDescription}
            </p>
          </div>
          <div className="grid gap-4">
            {product.details.map((d, i) => (
              <DetailCard key={`${d.title}-${i}`} detail={d} index={i} />
            ))}
          </div>
        </section>
        <EthicsBand />
        <CoverageSection product={product} />
        {(product.slug === 'auto' || product.slug === 'moto') && <VehicleComparison />}
      </main>
    </Shell>
  );
}

function DetailCard({ detail, index }: { detail: ProductContent['details'][number]; index: number }) {
  const Icon = getIcon(detail.icon);
  return (
    <div className="group flex gap-5 border-t border-[#0A1931]/15 py-6 md:py-8">
      <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-[#E8E4D8] text-[#C02228] group-hover:bg-[#C02228] group-hover:text-[#F9F8F3]">
        <Icon size={18} strokeWidth={1.5} />
      </span>
      <div className="flex-1">
        <div className="flex items-start justify-between gap-4">
          <h3 className="font-display text-2xl text-[#0A1931]">{detail.title}</h3>
          <span className="font-ui text-[10px] text-[#222222]/35">0{index + 1}</span>
        </div>
        <p className="mt-2 max-w-xl text-sm leading-6 text-[#222222]/60">{detail.text}</p>
      </div>
    </div>
  );
}

function EthicsBand() {
  const { content } = useSiteContent();
  const shared = content.productPageShared;
  return (
    <section className="border-y border-[#0A1931]/10 bg-[#F9F8F3] py-16 md:py-20">
      <div className="container-atlas">
        <div className="max-w-xl">
          <SectionLabel>{shared.ethicsLabel}</SectionLabel>
          <h2 className="mt-5 font-display text-4xl leading-none text-[#0A1931] md:text-5xl">
            {shared.ethicsTitle}
          </h2>
        </div>
        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {shared.ethicsPrinciples.map((p) => (
            <div key={p.number} className="border-t-2 border-[#C02228] pt-5">
              <span className="font-ui text-[10px] font-bold tracking-[.15em] text-[#D49A32]">
                {p.number}
              </span>
              <h3 className="mt-7 font-display text-2xl text-[#0A1931]">{p.title}</h3>
              <p className="mt-3 text-sm leading-6 text-[#222222]/60">{p.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function CoverageSection({ product }: { product: ProductContent }) {
  const { content } = useSiteContent();
  return (
    <section className="bg-[#E8E4D8] py-20 md:py-28">
      <div className="container-atlas">
        <SectionLabel>{content.productPageShared.coverageLabel}</SectionLabel>
        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {product.bullets.map((b, i) => (
            <div key={`${b}-${i}`} className="min-h-48 rounded-xl bg-[#F9F8F3] p-7">
              <span className="font-ui text-[10px] font-bold text-[#C02228]">0{i + 1}</span>
              <h3 className="mt-14 font-display text-2xl leading-tight text-[#0A1931]">{b}</h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function VehicleComparison() {
  const { content } = useSiteContent();
  const shared = content.productPageShared;
  return (
    <section className="bg-[#0A1931] py-20 text-[#F9F8F3] md:py-28">
      <div className="container-atlas">
        <div className="grid gap-8 md:grid-cols-[.65fr_1.35fr] md:items-end">
          <div>
            <SectionLabel light>{shared.comparisonLabel}</SectionLabel>
            <h2 className="mt-5 font-display text-5xl leading-[.94] md:text-6xl">
              {shared.comparisonTitle}
            </h2>
          </div>
          <p className="max-w-lg text-sm leading-7 text-[#F9F8F3]/60">{shared.comparisonDescription}</p>
        </div>
        <div className="mt-12 overflow-hidden rounded-xl border border-[#F9F8F3]/15">
          <div className="hidden grid-cols-[1fr_1.25fr_1.25fr] bg-[#D49A32] text-[#0A1931] md:grid">
            <div className="p-5 font-ui text-[10px] font-bold uppercase tracking-[.15em]">
              {shared.comparisonCol1}
            </div>
            <div className="border-l border-[#0A1931]/15 p-5 font-ui text-[10px] font-bold uppercase tracking-[.15em]">
              {shared.comparisonCol2}
            </div>
            <div className="border-l border-[#0A1931]/15 p-5 font-ui text-[10px] font-bold uppercase tracking-[.15em]">
              {shared.comparisonCol3}
            </div>
          </div>
          {shared.comparisonRows.map((row) => (
            <div
              key={row.criterion}
              className="grid border-t border-[#F9F8F3]/15 md:grid-cols-[1fr_1.25fr_1.25fr]"
            >
              <div className="border-b border-[#F9F8F3]/10 bg-[#F9F8F3]/[.04] p-5 font-ui text-xs font-bold text-[#D49A32] md:border-b-0 md:p-6">
                {row.criterion}
              </div>
              <div className="border-b border-[#F9F8F3]/10 p-5 text-sm leading-6 text-[#F9F8F3]/75 md:border-l md:border-b-0 md:p-6">
                <span className="mb-2 block font-ui text-[9px] font-bold uppercase tracking-[.12em] text-[#D49A32] md:hidden">
                  {shared.comparisonCol2}
                </span>
                {row.insurance}
              </div>
              <div className="p-5 text-sm leading-6 text-[#F9F8F3]/50 md:border-l md:border-[#F9F8F3]/15 md:p-6">
                <span className="mb-2 block font-ui text-[9px] font-bold uppercase tracking-[.12em] text-[#F9F8F3]/45 md:hidden">
                  {shared.comparisonCol3}
                </span>
                {row.protection}
              </div>
            </div>
          ))}
        </div>
        <p className="mt-5 text-xs text-[#F9F8F3]/45">{shared.comparisonFootnote}</p>
      </div>
    </section>
  );
}

function AboutPage() {
  const { content } = useSiteContent();
  const about = content.aboutPage;
  return (
    <Shell>
      <main className="pt-[78px]">
        <section className="bg-[#0A1931] py-24 md:py-36 text-[#F9F8F3]">
          <div className="container-atlas grid gap-10 md:grid-cols-[1fr_.8fr] md:items-end">
            <div>
              <SectionLabel light>{about.heroLabel}</SectionLabel>
              <h1 className="mt-6 max-w-3xl font-display text-5xl leading-[.95] md:text-7xl">
                {about.heroTitlePrefix}
                <em className="text-[#C02228]">{about.heroTitleHighlight}</em>
              </h1>
            </div>
            <p className="max-w-md text-base leading-8 text-[#F9F8F3]/70">{about.heroDescription}</p>
          </div>
        </section>

        <section className="container-atlas grid gap-12 py-20 md:grid-cols-2 md:py-32 items-center">
          <div className="flex h-[420px] md:h-[520px] w-full items-center justify-center rounded-2xl bg-gradient-to-br from-[#E8E4D8] to-[#EDE9DE] shadow-inner p-12">
            <img
              src={about.imageUrl}
              alt={content.brand.logoAlt}
              className="w-full max-w-[280px] object-contain drop-shadow-xl"
            />
          </div>
          <div className="flex flex-col justify-center">
            <SectionLabel>{about.essenceLabel}</SectionLabel>
            <h2 className="mt-6 font-display text-4xl leading-[1.05] text-[#0A1931] md:text-5xl">
              {about.essenceTitle}
            </h2>
            <p className="mt-7 text-base leading-8 text-[#222222]/70">{about.essenceParagraph1}</p>
            <p className="mt-5 text-base leading-8 text-[#222222]/70">{about.essenceParagraph2}</p>

            <div className="mt-10 grid gap-5 border-t border-[#0A1931]/15 pt-8">
              {about.pillars.map((item, i) => (
                <div key={i} className="flex items-start gap-4">
                  <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-[#C02228]/10 text-[#C02228]">
                    <Check size={16} strokeWidth={2.5} />
                  </span>
                  <div>
                    <h4 className="font-ui text-sm font-bold uppercase tracking-[.1em] text-[#0A1931]">
                      {item.title}
                    </h4>
                    <p className="mt-1 text-sm text-[#222222]/60">{item.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {(about.extraSections ?? []).filter((s) => s.imageUrl || s.title || s.text).length > 0 && (
          <section className="container-atlas grid gap-16 pb-20 md:pb-28">
            {(about.extraSections ?? [])
              .filter((s) => s.imageUrl || s.title || s.text)
              .map((sec) => {
                const hasCopy = Boolean(sec.eyebrow || sec.title || sec.text);
                if (!hasCopy && sec.imageUrl) {
                  return (
                    <div
                      key={sec.id}
                      className="mx-auto w-full max-w-4xl overflow-hidden rounded-2xl border border-[#0A1931]/10 bg-[#E8E4D8]/40 shadow-md"
                    >
                      <img
                        src={sec.imageUrl}
                        alt={sec.title || 'Apresentação'}
                        className="max-h-[540px] w-full object-cover"
                      />
                    </div>
                  );
                }

                const imageFirst = (sec.imagePosition || 'left') === 'left';
                return (
                  <div
                    key={sec.id}
                    className="grid items-center gap-10 border-t border-[#0A1931]/10 pt-14 md:grid-cols-2 md:gap-14"
                  >
                    {sec.imageUrl && (
                      <div
                        className={`overflow-hidden rounded-2xl border border-[#0A1931]/10 bg-[#E8E4D8]/50 shadow-md ${
                          imageFirst ? 'md:order-1' : 'md:order-2'
                        }`}
                      >
                        <img
                          src={sec.imageUrl}
                          alt={sec.title || 'Apresentação'}
                          className="h-[340px] w-full object-cover md:h-[420px]"
                        />
                      </div>
                    )}
                    <div
                      className={`flex flex-col justify-center ${
                        imageFirst ? 'md:order-2' : 'md:order-1'
                      }`}
                    >
                      {sec.eyebrow && <SectionLabel>{sec.eyebrow}</SectionLabel>}
                      {sec.title && (
                        <h3 className="mt-4 font-display text-3xl leading-[1.08] text-[#0A1931] md:text-4xl">
                          {sec.title}
                        </h3>
                      )}
                      {sec.text && (
                        <p className="mt-5 whitespace-pre-line text-base leading-8 text-[#222222]/75">
                          {sec.text}
                        </p>
                      )}
                    </div>
                  </div>
                );
              })}
          </section>
        )}

        <Partners />
      </main>
    </Shell>
  );
}

function InfoPage({ type }: { type: 'solutions' | 'insights' | 'contact' }) {
  const { content } = useSiteContent();
  const pageData =
    type === 'solutions'
      ? {
          label: 'Soluções Empresariais',
          title: 'Seu negócio merece uma proteção que entende o negócio.',
          text: 'Do pequeno comércio à operação que não pode parar, construímos uma estratégia de seguros alinhada aos seus riscos, contratos e próximos movimentos.',
        }
      : type === 'insights'
        ? {
            label: 'Insights',
            title: 'Decisões mais claras começam com informação.',
            text: 'Um espaço para conversar sobre proteção, planejamento e as escolhas que ajudam você a viver e empreender com mais tranquilidade.',
          }
        : {
            label: content.contactInfo.pageLabel,
            title: content.contactInfo.pageTitle,
            text: content.contactInfo.pageDescription,
          };

  return (
    <Shell>
      <main className="pt-[78px]">
        <section className="bg-[#0A1931] py-24 text-[#F9F8F3] md:py-36">
          <div className="container-atlas max-w-5xl">
            <SectionLabel light>{pageData.label}</SectionLabel>
            <h1 className="mt-7 max-w-4xl font-display text-6xl leading-[.88] md:text-8xl">
              {pageData.title}
            </h1>
            <p className="mt-8 max-w-xl text-base leading-8 text-[#F9F8F3]/65">{pageData.text}</p>
          </div>
        </section>
        {type === 'contact' ? (
          <ContactPanel />
        ) : type === 'insights' ? (
          <InsightsPanel />
        ) : (
          <SolutionsPanel />
        )}
      </main>
    </Shell>
  );
}

function AttendantContactBlock({ att }: { att: AttendantItem }) {
  const msg = att.prefilledMessage ? `?text=${encodeURIComponent(att.prefilledMessage)}` : '';
  return (
    <div className={att.photoUrl ? 'flex flex-col gap-6 sm:flex-row sm:items-start' : ''}>
      {att.photoUrl && (
        <img
          src={att.photoUrl}
          alt={att.name}
          className="h-28 w-28 shrink-0 rounded-2xl border border-[#0A1931]/10 object-cover shadow-md sm:h-36 sm:w-36"
        />
      )}
      <div>
        <p className="font-script text-5xl text-[#D49A32]">{att.name}</p>
        {att.role && (
          <p className="mt-2 font-ui text-xs uppercase tracking-[.15em] text-[#222222]/55">
            {att.role}
          </p>
        )}
        <div className="mt-8 grid gap-4 text-sm text-[#222222]/70">
          {(att.displayPhone || att.whatsappNumber) && (
            <a
              href={
                att.whatsappNumber
                  ? `https://wa.me/${att.whatsappNumber}${msg}`
                  : `tel:${att.displayPhone}`
              }
              target={att.whatsappNumber ? '_blank' : undefined}
              rel={att.whatsappNumber ? 'noreferrer' : undefined}
              className="flex items-center gap-3 hover:text-[#C02228]"
            >
              <MessageCircle size={18} className="text-[#C02228]" />
              <span>
                {att.displayPhone || att.whatsappNumber}
                {att.phoneLabel ? (
                  <span className="ml-2 text-xs text-[#222222]/45">({att.phoneLabel})</span>
                ) : null}
              </span>
            </a>
          )}
          {att.email && (
            <a href={`mailto:${att.email}`} className="flex items-center gap-3 hover:text-[#C02228]">
              <Mail size={18} className="text-[#C02228]" />
              <span>
                {att.email}
                {att.emailLabel ? (
                  <span className="ml-2 text-xs text-[#222222]/45">({att.emailLabel})</span>
                ) : null}
              </span>
            </a>
          )}
          {att.socialHandle && (
            <a
              href={att.socialUrl || '#'}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-3 hover:text-[#C02228]"
            >
              <Instagram size={18} className="text-[#C02228]" /> {att.socialHandle}
            </a>
          )}
          {att.businessHours && (
            <span className="flex items-center gap-3">
              <Clock3 size={18} className="text-[#C02228]" /> {att.businessHours}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}

function ContactPanel() {
  const { content } = useSiteContent();
  const openWhatsappPicker = useWhatsappPicker();
  const info = content.contactInfo;
  const primaryPhone =
    info.phones.find((p) => p.type === 'whatsapp' && p.whatsappNumber) ?? info.phones[0];
  const attendants = getAttendants(info);
  const extraAttendants = attendants.slice(1);
  const leftAttendants = extraAttendants.filter(
    (a) => (a.contactPagePosition || 'left-column') === 'left-column',
  );
  const rightAttendants = extraAttendants.filter((a) => a.contactPagePosition === 'right-column');
  const belowAttendants = extraAttendants.filter((a) => a.contactPagePosition === 'below-full');

  return (
    <section className="container-atlas py-20 md:py-28">
      <div className="grid gap-12 md:grid-cols-2">
        <div className="grid content-start gap-12">
          <div className={attendants[0]?.photoUrl ? 'flex flex-col gap-6 sm:flex-row sm:items-start' : ''}>
            {attendants[0]?.photoUrl && (
              <img
                src={attendants[0].photoUrl}
                alt={attendants[0].name || info.brokerName}
                className="h-28 w-28 shrink-0 rounded-2xl border border-[#0A1931]/10 object-cover shadow-md sm:h-36 sm:w-36"
              />
            )}
            <div>
              <p className="font-script text-5xl text-[#D49A32]">
                {attendants[0]?.name || info.brokerName}
              </p>
              <p className="mt-2 font-ui text-xs uppercase tracking-[.15em] text-[#222222]/55">
                {attendants[0]?.role || info.brokerRole}
              </p>
              <div className="mt-10 grid gap-4 text-sm text-[#222222]/70">
              {info.phones.map((phone, idx) => (
                <a
                  key={phone.id}
                  href={
                    phone.type === 'whatsapp' && phone.whatsappNumber
                      ? `https://wa.me/${phone.whatsappNumber}${phone.prefilledMessage ? `?text=${encodeURIComponent(phone.prefilledMessage)}` : ''}`
                      : `tel:${phone.display}`
                  }
                  target={phone.type === 'whatsapp' ? '_blank' : undefined}
                  rel={phone.type === 'whatsapp' ? 'noreferrer' : undefined}
                  className="flex items-center gap-3 hover:text-[#C02228]"
                  data-testid={idx === 0 ? 'contact-panel-whatsapp' : `contact-panel-phone-${idx}`}
                >
                  {phone.type === 'whatsapp' ? (
                    <MessageCircle size={18} className="text-[#C02228]" />
                  ) : (
                    <Phone size={18} className="text-[#C02228]" />
                  )}
                  <span>
                    {phone.display}
                    {phone.label ? <span className="ml-2 text-xs text-[#222222]/45">({phone.label})</span> : null}
                  </span>
                </a>
              ))}
              {info.emails.map((item, idx) => {
                const params = new URLSearchParams();
                if (item.prefilledSubject) params.set('subject', item.prefilledSubject);
                if (item.prefilledBody) params.set('body', item.prefilledBody);
                const query = params.toString();
                return (
                  <a
                    key={item.id}
                    href={`mailto:${item.email}${query ? `?${query}` : ''}`}
                    className="flex items-center gap-3 hover:text-[#C02228]"
                    data-testid={idx === 0 ? 'contact-panel-email' : `contact-panel-email-${idx}`}
                  >
                    <Mail size={18} className="text-[#C02228]" />
                    <span>
                      {item.email}
                      {item.label ? <span className="ml-2 text-xs text-[#222222]/45">({item.label})</span> : null}
                    </span>
                  </a>
                );
              })}
              {info.socials.map((soc, idx) => {
                const SocIcon = getSocialIcon(soc.platform);
                return (
                  <a
                    key={soc.id}
                    href={soc.url}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-3 hover:text-[#C02228]"
                    data-testid={idx === 0 ? 'contact-panel-instagram' : `contact-panel-social-${idx}`}
                  >
                    <SocIcon size={18} className="text-[#C02228]" /> {soc.handle}
                  </a>
                );
              })}
              <span className="flex items-center gap-3">
                <Clock3 size={18} className="text-[#C02228]" /> {info.businessHours}
              </span>
            </div>
            </div>
          </div>

          {leftAttendants.map((att) => (
            <div key={att.id} className="border-t border-[#0A1931]/10 pt-10">
              <AttendantContactBlock att={att} />
            </div>
          ))}
        </div>

        <div className="grid content-start gap-10">
          <div className="rounded-xl bg-[#E8E4D8] p-7 md:p-10">
            <p className="font-ui text-[10px] font-bold uppercase tracking-[.15em] text-[#C02228]">
              {info.digitalCardLabel}
            </p>
            <h2 className="mt-4 font-display text-4xl leading-none text-[#0A1931]">
              {info.digitalCardTitle}
            </h2>
            <p className="mt-5 text-sm leading-7 text-[#222222]/65">{info.digitalCardDescription}</p>
            {(attendants.length > 0 || primaryPhone) && (
              <button
                type="button"
                onClick={() => openWhatsappPicker()}
                className="button-atlas mt-8 inline-flex items-center gap-3 rounded-full bg-[#C02228] px-6 py-4 font-ui text-xs font-bold uppercase tracking-[.13em] text-[#F9F8F3]"
                data-testid="contact-panel-button"
              >
                {info.digitalCardButton} <ArrowRight size={15} />
              </button>
            )}
          </div>

          {rightAttendants.map((att) => (
            <div key={att.id} className="border-t border-[#0A1931]/10 pt-8">
              <AttendantContactBlock att={att} />
            </div>
          ))}
        </div>
      </div>

      {belowAttendants.length > 0 && (
        <div className="mt-16 grid gap-12 border-t border-[#0A1931]/10 pt-14 md:grid-cols-2 lg:grid-cols-3">
          {belowAttendants.map((att) => (
            <AttendantContactBlock key={att.id} att={att} />
          ))}
        </div>
      )}
    </section>
  );
}

function SolutionsPanel() {
  return (
    <section className="container-atlas py-20 md:py-28">
      <div className="grid gap-px overflow-hidden rounded-xl border border-[#0A1931]/10 bg-[#0A1931]/10 md:grid-cols-3">
        {[
          ['Mapeamento', 'Entender os riscos que podem interromper sua operação.', CircleHelp],
          ['Estratégia', 'Combinar coberturas, limites e franquias com inteligência.', ShieldCheck],
          ['Continuidade', 'Construir o caminho de volta para a sua empresa seguir.', ArrowRight],
        ].map(([title, text, Icon], i) => {
          const SolutionIcon = Icon as IconType;
          return (
            <div key={title as string} className="bg-[#F9F8F3] p-7 md:p-9">
              <span className="font-ui text-[10px] font-bold text-[#C02228]">0{i + 1}</span>
              <SolutionIcon className="mt-12 text-[#0A1931]" size={24} strokeWidth={1.5} />
              <h2 className="mt-6 font-display text-3xl text-[#0A1931]">{title as string}</h2>
              <p className="mt-3 text-sm leading-6 text-[#222222]/60">{text as string}</p>
            </div>
          );
        })}
      </div>
    </section>
  );
}

function InsightsPanel() {
  const articles = [
    ['Seguro não é tudo igual', 'As perguntas que ajudam a comparar uma proteção de verdade.'],
    ['O valor de um bom planejamento', 'Como transformar objetivos grandes em próximos passos possíveis.'],
    ['Quando a casa pede cuidado', 'Pequenas decisões que fazem diferença para proteger seu lar.'],
  ];
  return (
    <section className="container-atlas py-20 md:py-28">
      <div className="grid gap-4 md:grid-cols-3">
        {articles.map(([title, text], i) => (
          <article key={title} className="group border-t-2 border-[#0A1931] py-7" data-testid={`article-insight-${i}`}>
            <div className="flex justify-between font-ui text-[10px] font-bold uppercase tracking-[.13em] text-[#C02228]">
              <span>Leitura {i + 1}</span>
            </div>
            <h2 className="mt-12 font-display text-3xl leading-tight text-[#0A1931] group-hover:text-[#C02228]">
              {title}
            </h2>
            <p className="mt-4 text-sm leading-6 text-[#222222]/60">{text}</p>
            <Link
              href={`/insights/${i}`}
              className="editorial-link mt-8 inline-flex items-center gap-2 font-ui text-[10px] font-bold uppercase tracking-[.13em] text-[#0A1931]"
              data-testid={`button-read-insight-${i}`}
            >
              Ler insight <ArrowRight className="arrow" size={14} />
            </Link>
          </article>
        ))}
      </div>
    </section>
  );
}

function Router() {
  const { content } = useSiteContent();
  const [pathname] = useLocation();
  const [match, params] = useRoute('/seguros/:slug');
  const product = match ? content.products.find((item) => item.slug === params?.slug) : undefined;

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <ErrorBoundary resetKey={pathname}>
      <Switch>
        <Route path="/" component={Home} />
        <Route path="/sobre" component={AboutPage} />
        <Route path="/contato">{() => <InfoPage type="contact" />}</Route>
        <Route path="/admin" component={AdminPage} />
        <Route path="/seguros/:slug">{() => (product ? <ProductPage product={product} /> : <NotFound />)}</Route>
        <Route component={NotFound} />
      </Switch>
    </ErrorBoundary>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <SiteContentProvider>
        <TooltipProvider>
          <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, '')}>
            <Router />
          </WouterRouter>
          <Toaster />
        </TooltipProvider>
      </SiteContentProvider>
    </QueryClientProvider>
  );
}

export default App;
