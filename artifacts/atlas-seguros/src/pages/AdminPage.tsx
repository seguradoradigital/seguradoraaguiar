import { type ChangeEvent, type FormEvent, useEffect, useRef, useState } from 'react';
import { Link } from 'wouter';
import {
  ArrowDown,
  ArrowLeft,
  ArrowUp,
  Check,
  Cloud,
  CloudOff,
  Copy,
  Download,
  ExternalLink,
  ImagePlus,
  Lock,
  LogOut,
  Plus,
  RefreshCw,
  RotateCcw,
  Trash2,
  Upload,
} from 'lucide-react';
import { useSiteContent } from '@/lib/site-content-context';
import {
  defaultSiteContent,
  getAttendants,
  getFooterContactCards,
  uploadOrReadImage,
  type AboutExtraSection,
  type AttendantContactPosition,
  type AttendantItem,
  type FooterCardLocation,
  type FooterCardSize,
  type FooterContactCard,
  type FooterLogoLocation,
  type PartnerItem,
  type SiteContent,
  type SocialPlatform,
} from '@/lib/site-content';

const IMAGE_ACCEPT =
  'image/*,.png,.jpg,.jpeg,.webp,.svg,.gif,.avif,.bmp,.ico,.heic,.heif,.tiff,.jfif';
import {
  checkSupabaseConnection,
  saveContentToSupabase,
  SUPABASE_SETUP_SQL,
} from '@/lib/supabase-cms';

export const ADMIN_PASSWORD = 'Seguradora2026On';
export const ADMIN_AUTH_KEY = 'atlas_seguros_admin_authenticated';

type AdminTab =
  | 'geral'
  | 'hero'
  | 'solucoes'
  | 'parceria_sobre'
  | 'parceiros'
  | 'contatos'
  | 'rodape';

const TABS: { id: AdminTab; label: string }[] = [
  { id: 'geral', label: 'Geral & Logos' },
  { id: 'hero', label: 'Hero (Topo)' },
  { id: 'solucoes', label: 'Soluções & Seguros' },
  { id: 'parceria_sobre', label: 'Parceria & Sobre' },
  { id: 'parceiros', label: 'Parceiros (Fotos)' },
  { id: 'contatos', label: 'Contatos, E-mails & CTA' },
  { id: 'rodape', label: 'Rodapé' },
];

function FieldLabel({ children }: { children: string }) {
  return (
    <label className="mb-1.5 block font-ui text-[11px] font-bold uppercase tracking-[.12em] text-[#0A1931]/75">
      {children}
    </label>
  );
}

function TextInput({
  label,
  value,
  onChange,
  placeholder,
  type = 'text',
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  type?: string;
}) {
  return (
    <div>
      <FieldLabel>{label}</FieldLabel>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full rounded-lg border border-[#0A1931]/15 bg-white px-3.5 py-2.5 text-sm text-[#0A1931] outline-none transition focus:border-[#C02228] focus:ring-1 focus:ring-[#C02228]"
      />
    </div>
  );
}

function TextAreaInput({
  label,
  value,
  onChange,
  rows = 3,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  rows?: number;
}) {
  return (
    <div>
      <FieldLabel>{label}</FieldLabel>
      <textarea
        rows={rows}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-lg border border-[#0A1931]/15 bg-white px-3.5 py-2.5 text-sm text-[#0A1931] outline-none transition focus:border-[#C02228] focus:ring-1 focus:ring-[#C02228]"
      />
    </div>
  );
}

function ImageUploadField({
  label,
  value,
  defaultValue,
  onChange,
  contain = false,
}: {
  label: string;
  value: string;
  defaultValue?: string;
  onChange: (dataUrl: string) => void;
  contain?: boolean;
}) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [error, setError] = useState('');

  const handleFile = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setError('');
    try {
      const imageUrl = await uploadOrReadImage(file, 'site');
      onChange(imageUrl);
    } catch {
      setError('Não foi possível carregar essa imagem.');
    } finally {
      e.target.value = '';
    }
  };

  return (
    <div className="rounded-xl border border-[#0A1931]/12 bg-[#F9F8F3] p-4">
      <FieldLabel>{label}</FieldLabel>
      <div className="mt-2 flex flex-col gap-4 sm:flex-row sm:items-center">
        <div className="flex h-24 w-36 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-[#0A1931]/10 bg-white p-1.5">
          {value ? (
            <img
              src={value}
              alt={label}
              className={`h-full w-full rounded ${contain ? 'object-contain' : 'object-cover'}`}
            />
          ) : (
            <span className="text-xs text-[#0A1931]/40">Sem imagem</span>
          )}
        </div>
        <div className="flex flex-1 flex-wrap items-center gap-2">
          <input
            ref={inputRef}
            type="file"
            accept={IMAGE_ACCEPT}
            onChange={handleFile}
            className="hidden"
          />
          <button
            type="button"
            onClick={() => inputRef.current?.click()}
            className="inline-flex items-center gap-2 rounded-lg bg-[#0A1931] px-4 py-2.5 font-ui text-xs font-bold text-[#F9F8F3] transition hover:bg-[#152c52]"
          >
            <Upload size={14} />
            Subir foto do dispositivo
          </button>
          {defaultValue && value !== defaultValue && (
            <button
              type="button"
              onClick={() => onChange(defaultValue)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#0A1931]/20 bg-white px-3 py-2.5 font-ui text-xs font-bold text-[#0A1931] hover:bg-[#EDE9DE]"
            >
              <RotateCcw size={13} />
              Restaurar padrão
            </button>
          )}
        </div>
      </div>
      <p className="mt-2 text-[11px] text-[#0A1931]/50">
        Aceita qualquer formato de imagem (PNG, JPG, WEBP, SVG, GIF, AVIF, etc.).
      </p>
      {error && <p className="mt-1 text-xs font-medium text-[#C02228]">{error}</p>}
    </div>
  );
}

function SectionCard({ title, subtitle, children }: { title: string; subtitle?: string; children: React.ReactNode }) {
  return (
    <div className="rounded-2xl border border-[#0A1931]/10 bg-white p-6 shadow-sm">
      <div className="mb-5 border-b border-[#0A1931]/10 pb-4">
        <h2 className="font-display text-2xl text-[#0A1931]">{title}</h2>
        {subtitle && <p className="mt-1 text-xs text-[#222222]/60">{subtitle}</p>}
      </div>
      <div className="grid gap-4">{children}</div>
    </div>
  );
}

export function AdminPasswordGate({ onAuthenticated }: { onAuthenticated: () => void }) {
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (password === ADMIN_PASSWORD) {
      sessionStorage.setItem(ADMIN_AUTH_KEY, 'true');
      onAuthenticated();
    } else {
      setError('Senha incorreta. Tente novamente.');
    }
  };

  return (
    <div className="grid min-h-screen place-items-center bg-[#EDE9DE] p-4">
      <div className="w-full max-w-md rounded-2xl border border-[#0A1931]/10 bg-[#F9F8F3] p-8 shadow-2xl">
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#0A1931] text-[#D49A32]">
          <Lock size={20} />
        </div>
        <h1 className="mt-5 font-display text-3xl text-[#0A1931]">Área Administrativa</h1>
        <p className="mt-2 text-sm text-[#222222]/65">
          Digite a senha de acesso para editar textos, fotos, parceiros e contatos do site.
        </p>
        <form onSubmit={handleSubmit} className="mt-6 grid gap-4">
          <div>
            <FieldLabel>Senha de acesso</FieldLabel>
            <input
              type="password"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                if (error) setError('');
              }}
              placeholder="Digite a senha..."
              autoFocus
              className="w-full rounded-lg border border-[#0A1931]/15 bg-white px-4 py-3 text-sm text-[#0A1931] outline-none focus:border-[#C02228] focus:ring-1 focus:ring-[#C02228]"
              data-testid="input-admin-password"
            />
          </div>
          {error && <p className="text-xs font-semibold text-[#C02228]">{error}</p>}
          <button
            type="submit"
            className="rounded-lg bg-[#C02228] px-5 py-3 font-ui text-xs font-bold uppercase tracking-[.12em] text-[#F9F8F3] transition hover:bg-[#a01c21]"
            data-testid="button-admin-login"
          >
            Entrar no painel
          </button>
        </form>
        <Link
          href="/"
          className="mt-6 inline-flex items-center gap-2 text-xs font-semibold text-[#0A1931]/65 hover:text-[#0A1931]"
        >
          <ArrowLeft size={14} /> Voltar para o site
        </Link>
      </div>
    </div>
  );
}

export default function AdminPage() {
  const [authenticated, setAuthenticated] = useState(
    () => sessionStorage.getItem(ADMIN_AUTH_KEY) === 'true',
  );
  const { content, isSaving, updateContent, resetContent } = useSiteContent();
  const [activeTab, setActiveTab] = useState<AdminTab>('geral');
  const [selectedProductIndex, setSelectedProductIndex] = useState(0);
  const [statusMessage, setStatusMessage] = useState('');
  const [cloudStatus, setCloudStatus] = useState<{ ok: boolean; reason?: string } | null>(null);
  const newPartnerFileRef = useRef<HTMLInputElement>(null);
  const importFileRef = useRef<HTMLInputElement>(null);

  const refreshCloudStatus = async () => {
    const res = await checkSupabaseConnection();
    setCloudStatus(res);
    return res;
  };

  useEffect(() => {
    if (authenticated) {
      void refreshCloudStatus();
    }
  }, [authenticated]);

  if (!authenticated) {
    return <AdminPasswordGate onAuthenticated={() => setAuthenticated(true)} />;
  }

  const notify = (msg: string) => {
    setStatusMessage(msg);
    setTimeout(() => setStatusMessage(''), 3000);
  };

  const patch = <K extends keyof SiteContent>(section: K, value: Partial<SiteContent[K]>) => {
    updateContent((prev) => ({
      ...prev,
      [section]: {
        ...(prev[section] as object),
        ...value,
      },
    }));
  };

  const handleLogout = () => {
    sessionStorage.removeItem(ADMIN_AUTH_KEY);
    setAuthenticated(false);
  };

  const handleAddPartnerPhoto = async (e: ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files ?? []);
    if (!files.length) return;
    try {
      const newPartners: PartnerItem[] = await Promise.all(
        files.map(async (file, idx) => {
          const imageUrl = await uploadOrReadImage(file, 'partners');
          const cleanName = file.name.replace(/\.[^/.]+$/, '').slice(0, 32) || 'Parceiro';
          return {
            id: `p-${Date.now()}-${idx}`,
            name: cleanName,
            subtitle: '',
            colorHex: '#0A1931',
            imageUrl,
          };
        }),
      );
      updateContent((prev) => ({
        ...prev,
        partners: {
          ...prev.partners,
          items: [...prev.partners.items, ...newPartners],
        },
      }));
      notify(`${newPartners.length} parceiro(s) adicionado(s) com foto!`);
    } finally {
      e.target.value = '';
    }
  };

  const handlePartnerItemPhoto = async (partnerId: string, e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const imageUrl = await uploadOrReadImage(file, 'partners');
      updateContent((prev) => ({
        ...prev,
        partners: {
          ...prev.partners,
          items: prev.partners.items.map((item) =>
            item.id === partnerId ? { ...item, imageUrl } : item,
          ),
        },
      }));
      notify('Foto do parceiro atualizada!');
    } finally {
      e.target.value = '';
    }
  };

  const movePartner = (index: number, direction: -1 | 1) => {
    const target = index + direction;
    if (target < 0 || target >= content.partners.items.length) return;
    updateContent((prev) => {
      const items = [...prev.partners.items];
      const [removed] = items.splice(index, 1);
      items.splice(target, 0, removed);
      return { ...prev, partners: { ...prev.partners, items } };
    });
  };

  const handleExportJson = () => {
    const blob = new Blob([JSON.stringify(content, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `backup-seguradora-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    notify('Backup exportado!');
  };

  const handleImportJson = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      const parsed = JSON.parse(text) as SiteContent;
      if (!parsed.brand || !parsed.hero || !parsed.partners) {
        notify('Arquivo de backup inválido.');
        return;
      }
      updateContent(parsed);
      notify('Backup importado com sucesso!');
    } catch {
      notify('Erro ao ler arquivo JSON.');
    } finally {
      e.target.value = '';
    }
  };

  const currentProduct = content.products[selectedProductIndex] ?? content.products[0];

  const updateCurrentProduct = (updater: (p: SiteContent['products'][number]) => SiteContent['products'][number]) => {
    updateContent((prev) => ({
      ...prev,
      products: prev.products.map((prod, idx) =>
        idx === selectedProductIndex ? updater(prod) : prod,
      ),
    }));
  };

  return (
    <div className="min-h-screen bg-[#EDE9DE] text-[#0A1931]">
      <header className="sticky top-0 z-40 border-b border-[#0A1931]/10 bg-[#F9F8F3]/95 backdrop-blur">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-4">
          <div className="flex items-center gap-3">
            <img
              src={content.brand.logoUrl}
              alt="Logo"
              className="h-10 w-auto rounded object-contain"
            />
            <div>
              <h1 className="font-display text-2xl leading-none text-[#0A1931]">
                Painel Administrativo
              </h1>
              <p className="mt-1 text-[11px] text-[#222222]/60">
                {isSaving ? 'Salvando alterações...' : 'Todas as alterações são salvas automaticamente'}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* Supabase status badge hidden from client view — sync happens automatically in background */}
            {statusMessage && (
              <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100 px-3 py-1.5 text-xs font-semibold text-emerald-800">
                <Check size={13} /> {statusMessage}
              </span>
            )}
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#0A1931]/20 bg-white px-3.5 py-2 font-ui text-xs font-bold text-[#0A1931] hover:bg-[#E8E4D8]"
            >
              <ExternalLink size={14} /> Ver Site
            </Link>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#0A1931] px-3.5 py-2 font-ui text-xs font-bold text-[#F9F8F3] hover:bg-[#172e55]"
            >
              <LogOut size={14} /> Sair
            </button>
          </div>
        </div>

        <div className="mx-auto flex max-w-6xl gap-1 overflow-x-auto px-4 pb-3">
          {TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`whitespace-nowrap rounded-lg px-4 py-2 font-ui text-xs font-bold transition ${
                activeTab === tab.id
                  ? 'bg-[#C02228] text-[#F9F8F3] shadow-sm'
                  : 'bg-white/70 text-[#0A1931]/75 hover:bg-white hover:text-[#0A1931]'
              }`}
              data-testid={`admin-tab-${tab.id}`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </header>

      <main className="mx-auto grid max-w-6xl gap-6 px-4 py-8">
        {activeTab === 'geral' && (
          <>
            <SectionCard title="Identidade & Logo" subtitle="Nome da corretora, título da aba e logo principal">
              <div className="grid gap-4 md:grid-cols-2">
                <TextInput
                  label="Título da aba do navegador"
                  value={content.brand.siteTitle}
                  onChange={(v) => patch('brand', { siteTitle: v })}
                />
                <TextInput
                  label="Nome da empresa"
                  value={content.brand.companyName}
                  onChange={(v) => patch('brand', { companyName: v })}
                />
              </div>
              <TextInput
                label="Texto alternativo da logo (acessibilidade)"
                value={content.brand.logoAlt}
                onChange={(v) => patch('brand', { logoAlt: v })}
              />
              <ImageUploadField
                label="Logo principal (Cabeçalho)"
                value={content.brand.logoUrl}
                defaultValue={defaultSiteContent.brand.logoUrl}
                onChange={(v) => patch('brand', { logoUrl: v })}
                contain
              />
              <div className="rounded-xl border border-[#0A1931]/12 bg-[#F9F8F3] p-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <FieldLabel>{`Tamanho da Logo no Cabeçalho (${content.brand.logoSizePx || 88}px)`}</FieldLabel>
                  <button
                    type="button"
                    onClick={() => patch('brand', { logoSizePx: defaultSiteContent.brand.logoSizePx })}
                    className="text-[11px] font-bold text-[#0A1931]/65 hover:text-[#C02228]"
                  >
                    Restaurar tamanho padrão ({defaultSiteContent.brand.logoSizePx}px)
                  </button>
                </div>
                <input
                  type="range"
                  min={32}
                  max={180}
                  step={2}
                  value={content.brand.logoSizePx || 88}
                  onChange={(e) => patch('brand', { logoSizePx: Number(e.target.value) })}
                  className="mt-2 w-full accent-[#C02228]"
                  data-testid="slider-brand-logo-size"
                />
                <div className="mt-3 rounded-lg border border-[#0A1931]/10 bg-white p-4">
                  <p className="mb-2 text-[10px] font-bold uppercase tracking-[.15em] text-[#0A1931]/45">
                    Prévia ao vivo do cabeçalho:
                  </p>
                  <div className="flex items-center justify-between gap-4 border-b border-[#0A1931]/10 pb-2">
                    <img
                      src={content.brand.logoUrl}
                      alt={content.brand.logoAlt}
                      style={{ height: `${content.brand.logoSizePx || 88}px` }}
                      className="w-auto object-contain transition-all duration-150"
                      data-testid="preview-brand-logo"
                    />
                    <div className="hidden items-center gap-4 text-[10px] font-bold uppercase tracking-[.12em] text-[#0A1931]/60 sm:flex">
                      <span>{content.header.navHome}</span>
                      <span>{content.header.navAbout}</span>
                      <span>{content.header.navProducts}</span>
                      <span>{content.header.navContact}</span>
                      <span className="rounded-full bg-[#C02228] px-3 py-1.5 text-[#F9F8F3]">
                        {content.header.ctaButton}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </SectionCard>

            <SectionCard title="Cabeçalho (Menu Superior)">
              <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-5">
                <TextInput
                  label="Link Início"
                  value={content.header.navHome}
                  onChange={(v) => patch('header', { navHome: v })}
                />
                <TextInput
                  label="Link Sobre"
                  value={content.header.navAbout}
                  onChange={(v) => patch('header', { navAbout: v })}
                />
                <TextInput
                  label="Menu Seguros"
                  value={content.header.navProducts}
                  onChange={(v) => patch('header', { navProducts: v })}
                />
                <TextInput
                  label="Link Contato"
                  value={content.header.navContact}
                  onChange={(v) => patch('header', { navContact: v })}
                />
                <TextInput
                  label="Botão CTA"
                  value={content.header.ctaButton}
                  onChange={(v) => patch('header', { ctaButton: v })}
                />
              </div>
            </SectionCard>
          </>
        )}

        {activeTab === 'hero' && (
          <SectionCard title="Seção Hero (Topo da Página Inicial)" subtitle="Imagem de fundo, título principal e subtítulo">
            <ImageUploadField
              label="Foto de fundo da Hero"
              value={content.hero.imageUrl}
              defaultValue={defaultSiteContent.hero.imageUrl}
              onChange={(v) => patch('hero', { imageUrl: v })}
            />
            <TextInput
              label="Descrição da imagem (alt)"
              value={content.hero.imageAlt}
              onChange={(v) => patch('hero', { imageAlt: v })}
            />
            <div className="grid gap-4 md:grid-cols-3">
              <TextInput
                label="Título Linha 1"
                value={content.hero.titleLine1}
                onChange={(v) => patch('hero', { titleLine1: v })}
              />
              <TextInput
                label="Título Linha 2 (antes do destaque)"
                value={content.hero.titleLine2Prefix}
                onChange={(v) => patch('hero', { titleLine2Prefix: v })}
              />
              <TextInput
                label="Palavra em destaque (vermelho cursivo)"
                value={content.hero.titleHighlight}
                onChange={(v) => patch('hero', { titleHighlight: v })}
              />
            </div>
            <TextAreaInput
              label="Subtítulo da Hero"
              value={content.hero.subtitle}
              onChange={(v) => patch('hero', { subtitle: v })}
              rows={3}
            />
          </SectionCard>
        )}

        {activeTab === 'solucoes' && (
          <>
            <SectionCard title="Seção Soluções Completas (Home)">
              <div className="grid gap-4 md:grid-cols-4">
                <TextInput
                  label="Rótulo superior"
                  value={content.solutions.label}
                  onChange={(v) => patch('solutions', { label: v })}
                />
                <TextInput
                  label="Título (início)"
                  value={content.solutions.titlePrefix}
                  onChange={(v) => patch('solutions', { titlePrefix: v })}
                />
                <TextInput
                  label="Título (destaque vermelho)"
                  value={content.solutions.titleHighlight}
                  onChange={(v) => patch('solutions', { titleHighlight: v })}
                />
                <TextInput
                  label="Título (final)"
                  value={content.solutions.titleSuffix}
                  onChange={(v) => patch('solutions', { titleSuffix: v })}
                />
              </div>
              <TextAreaInput
                label="Descrição da seção"
                value={content.solutions.description}
                onChange={(v) => patch('solutions', { description: v })}
              />
              <TextAreaInput
                label="Nota de rodapé dos cards"
                value={content.solutions.footnote}
                onChange={(v) => patch('solutions', { footnote: v })}
                rows={2}
              />
              <div className="grid gap-4 md:grid-cols-2">
                <TextInput
                  label="Botão do card (Desktop)"
                  value={content.solutions.cardExploreDesktop}
                  onChange={(v) => patch('solutions', { cardExploreDesktop: v })}
                />
                <TextInput
                  label="Botão do card (Celular)"
                  value={content.solutions.cardExploreMobile}
                  onChange={(v) => patch('solutions', { cardExploreMobile: v })}
                />
              </div>
            </SectionCard>

            <SectionCard title="Editar Seguros / Produtos" subtitle="Selecione um produto para editar foto, textos, coberturas e detalhes">
              <div className="flex flex-wrap gap-2">
                {content.products.map((prod, idx) => (
                  <button
                    key={prod.slug}
                    type="button"
                    onClick={() => setSelectedProductIndex(idx)}
                    className={`rounded-lg px-3.5 py-2 font-ui text-xs font-bold transition ${
                      selectedProductIndex === idx
                        ? 'bg-[#0A1931] text-[#F9F8F3]'
                        : 'border border-[#0A1931]/15 bg-[#F9F8F3] text-[#0A1931] hover:bg-[#E8E4D8]'
                    }`}
                  >
                    {prod.title}
                  </button>
                ))}
              </div>

              {currentProduct && (
                <div className="mt-4 grid gap-4 rounded-xl border border-[#0A1931]/10 bg-[#F9F8F3]/60 p-5">
                  <ImageUploadField
                    label={`Foto do card — ${currentProduct.title}`}
                    value={currentProduct.image}
                    defaultValue={defaultSiteContent.products[selectedProductIndex]?.image}
                    onChange={(v) => updateCurrentProduct((p) => ({ ...p, image: v }))}
                  />
                  <div className="grid gap-4 md:grid-cols-4">
                    <TextInput
                      label="Título"
                      value={currentProduct.title}
                      onChange={(v) => updateCurrentProduct((p) => ({ ...p, title: v }))}
                    />
                    <TextInput
                      label="Eyebrow (subtítulo curto)"
                      value={currentProduct.eyebrow}
                      onChange={(v) => updateCurrentProduct((p) => ({ ...p, eyebrow: v }))}
                    />
                    <TextInput
                      label="Ênfase (página do produto)"
                      value={currentProduct.emphasis}
                      onChange={(v) => updateCurrentProduct((p) => ({ ...p, emphasis: v }))}
                    />
                    <TextInput
                      label="Subtítulo no menu"
                      value={currentProduct.navSub}
                      onChange={(v) => updateCurrentProduct((p) => ({ ...p, navSub: v }))}
                    />
                  </div>
                  <TextAreaInput
                    label="Descrição"
                    value={currentProduct.description}
                    onChange={(v) => updateCurrentProduct((p) => ({ ...p, description: v }))}
                  />

                  <div className="grid gap-3">
                    <FieldLabel>Tópicos de cobertura (O que entra na conversa)</FieldLabel>
                    {currentProduct.bullets.map((bullet, bIdx) => (
                      <input
                        key={bIdx}
                        type="text"
                        value={bullet}
                        onChange={(e) => {
                          const next = [...currentProduct.bullets];
                          next[bIdx] = e.target.value;
                          updateCurrentProduct((p) => ({ ...p, bullets: next }));
                        }}
                        className="w-full rounded-lg border border-[#0A1931]/15 bg-white px-3.5 py-2 text-sm text-[#0A1931] outline-none focus:border-[#C02228]"
                      />
                    ))}
                  </div>

                  <div className="grid gap-3">
                    <FieldLabel>Blocos de detalhe (Como ajudamos)</FieldLabel>
                    {currentProduct.details.map((det, dIdx) => (
                      <div key={dIdx} className="grid gap-2 rounded-lg border border-[#0A1931]/10 bg-white p-3 md:grid-cols-2">
                        <input
                          type="text"
                          value={det.title}
                          onChange={(e) => {
                            const next = currentProduct.details.map((item, i) =>
                              i === dIdx ? { ...item, title: e.target.value } : item,
                            );
                            updateCurrentProduct((p) => ({ ...p, details: next }));
                          }}
                          placeholder="Título do detalhe"
                          className="rounded-lg border border-[#0A1931]/15 px-3 py-2 text-sm font-semibold text-[#0A1931] outline-none focus:border-[#C02228]"
                        />
                        <input
                          type="text"
                          value={det.text}
                          onChange={(e) => {
                            const next = currentProduct.details.map((item, i) =>
                              i === dIdx ? { ...item, text: e.target.value } : item,
                            );
                            updateCurrentProduct((p) => ({ ...p, details: next }));
                          }}
                          placeholder="Descrição"
                          className="rounded-lg border border-[#0A1931]/15 px-3 py-2 text-sm text-[#0A1931] outline-none focus:border-[#C02228]"
                        />
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </SectionCard>

            <SectionCard title="Textos compartilhados das páginas internas de Seguros">
              <div className="grid gap-4 md:grid-cols-2">
                <TextInput
                  label="Botão CTA da página do seguro"
                  value={content.productPageShared.heroCta}
                  onChange={(v) => patch('productPageShared', { heroCta: v })}
                />
                <TextInput
                  label="Selo da imagem"
                  value={content.productPageShared.heroBadge}
                  onChange={(v) => patch('productPageShared', { heroBadge: v })}
                />
              </div>
              <div className="grid gap-4 md:grid-cols-3">
                <TextInput
                  label="Rótulo 'Como ajudamos'"
                  value={content.productPageShared.howWeHelpLabel}
                  onChange={(v) => patch('productPageShared', { howWeHelpLabel: v })}
                />
                <TextInput
                  label="Título (início)"
                  value={content.productPageShared.howWeHelpTitlePrefix}
                  onChange={(v) => patch('productPageShared', { howWeHelpTitlePrefix: v })}
                />
                <TextInput
                  label="Título (destaque vermelho)"
                  value={content.productPageShared.howWeHelpTitleHighlight}
                  onChange={(v) => patch('productPageShared', { howWeHelpTitleHighlight: v })}
                />
              </div>
              <TextAreaInput
                label="Descrição 'Como ajudamos'"
                value={content.productPageShared.howWeHelpDescription}
                onChange={(v) => patch('productPageShared', { howWeHelpDescription: v })}
                rows={2}
              />
              <div className="grid gap-4 md:grid-cols-2">
                <TextInput
                  label="Rótulo 'Nosso compromisso'"
                  value={content.productPageShared.ethicsLabel}
                  onChange={(v) => patch('productPageShared', { ethicsLabel: v })}
                />
                <TextInput
                  label="Título 'Nosso compromisso'"
                  value={content.productPageShared.ethicsTitle}
                  onChange={(v) => patch('productPageShared', { ethicsTitle: v })}
                />
              </div>
              <TextInput
                label="Rótulo 'O que entra na conversa'"
                value={content.productPageShared.coverageLabel}
                onChange={(v) => patch('productPageShared', { coverageLabel: v })}
              />
            </SectionCard>
          </>
        )}

        {activeTab === 'parceria_sobre' && (
          <>
            <SectionCard title="Seção 'Uma parceria próxima' (Home)">
              <div className="grid gap-4 md:grid-cols-3">
                <TextInput
                  label="Rótulo"
                  value={content.partnershipHome.label}
                  onChange={(v) => patch('partnershipHome', { label: v })}
                />
                <TextInput
                  label="Título (início)"
                  value={content.partnershipHome.titlePrefix}
                  onChange={(v) => patch('partnershipHome', { titlePrefix: v })}
                />
                <TextInput
                  label="Título (destaque vermelho)"
                  value={content.partnershipHome.titleHighlight}
                  onChange={(v) => patch('partnershipHome', { titleHighlight: v })}
                />
              </div>
              <TextAreaInput
                label="Texto descritivo"
                value={content.partnershipHome.description}
                onChange={(v) => patch('partnershipHome', { description: v })}
              />
              <div className="grid gap-3 md:grid-cols-3">
                {content.partnershipHome.highlights.map((hl, idx) => (
                  <TextInput
                    key={idx}
                    label={`Destaque ${idx + 1}`}
                    value={hl}
                    onChange={(v) => {
                      const next = [...content.partnershipHome.highlights];
                      next[idx] = v;
                      patch('partnershipHome', { highlights: next });
                    }}
                  />
                ))}
              </div>
              <TextInput
                label="Texto do link para Sobre Nós"
                value={content.partnershipHome.linkText}
                onChange={(v) => patch('partnershipHome', { linkText: v })}
              />
            </SectionCard>

            <SectionCard title="Página 'Sobre Nós' (/sobre)">
              <div className="grid gap-4 md:grid-cols-3">
                <TextInput
                  label="Rótulo superior"
                  value={content.aboutPage.heroLabel}
                  onChange={(v) => patch('aboutPage', { heroLabel: v })}
                />
                <TextInput
                  label="Título (início)"
                  value={content.aboutPage.heroTitlePrefix}
                  onChange={(v) => patch('aboutPage', { heroTitlePrefix: v })}
                />
                <TextInput
                  label="Título (destaque vermelho)"
                  value={content.aboutPage.heroTitleHighlight}
                  onChange={(v) => patch('aboutPage', { heroTitleHighlight: v })}
                />
              </div>
              <TextAreaInput
                label="Texto introdutório"
                value={content.aboutPage.heroDescription}
                onChange={(v) => patch('aboutPage', { heroDescription: v })}
              />
              <ImageUploadField
                label="Foto / Logo da seção Sobre Nós"
                value={content.aboutPage.imageUrl}
                defaultValue={defaultSiteContent.aboutPage.imageUrl}
                onChange={(v) => patch('aboutPage', { imageUrl: v })}
                contain
              />
              <div className="grid gap-4 md:grid-cols-2">
                <TextInput
                  label="Rótulo Essência"
                  value={content.aboutPage.essenceLabel}
                  onChange={(v) => patch('aboutPage', { essenceLabel: v })}
                />
                <TextInput
                  label="Título Essência"
                  value={content.aboutPage.essenceTitle}
                  onChange={(v) => patch('aboutPage', { essenceTitle: v })}
                />
              </div>
              <TextAreaInput
                label="Parágrafo 1"
                value={content.aboutPage.essenceParagraph1}
                onChange={(v) => patch('aboutPage', { essenceParagraph1: v })}
              />
              <TextAreaInput
                label="Parágrafo 2"
                value={content.aboutPage.essenceParagraph2}
                onChange={(v) => patch('aboutPage', { essenceParagraph2: v })}
              />
              <div className="grid gap-3">
                <FieldLabel>Pilares de atendimento</FieldLabel>
                {content.aboutPage.pillars.map((pillar, idx) => (
                  <div key={idx} className="grid gap-3 rounded-lg border border-[#0A1931]/10 bg-[#F9F8F3] p-3 md:grid-cols-2">
                    <TextInput
                      label={`Pilar ${idx + 1} - Título`}
                      value={pillar.title}
                      onChange={(v) => {
                        const next = content.aboutPage.pillars.map((p, i) =>
                          i === idx ? { ...p, title: v } : p,
                        );
                        patch('aboutPage', { pillars: next });
                      }}
                    />
                    <TextInput
                      label={`Pilar ${idx + 1} - Texto`}
                      value={pillar.text}
                      onChange={(v) => {
                        const next = content.aboutPage.pillars.map((p, i) =>
                          i === idx ? { ...p, text: v } : p,
                        );
                        patch('aboutPage', { pillars: next });
                      }}
                    />
                  </div>
                ))}
              </div>
            </SectionCard>

            <SectionCard
              title="Fotos & Apresentações Extras (Página /sobre)"
              subtitle="Suba quantas fotos quiser abaixo dos textos principais. Opcionalmente, adicione um nome/título e texto ao lado da foto como apresentação."
            >
              {(() => {
                const sections = content.aboutPage.extraSections || [];
                const saveSections = (next: AboutExtraSection[]) =>
                  patch('aboutPage', { extraSections: next });
                const updateAt = (idx: number, partial: Partial<AboutExtraSection>) =>
                  saveSections(sections.map((s, i) => (i === idx ? { ...s, ...partial } : s)));
                const moveSection = (idx: number, dir: -1 | 1) => {
                  const target = idx + dir;
                  if (target < 0 || target >= sections.length) return;
                  const copy = [...sections];
                  const [item] = copy.splice(idx, 1);
                  copy.splice(target, 0, item);
                  saveSections(copy);
                };

                return (
                  <div className="grid gap-4">
                    {sections.map((sec, idx) => (
                      <div
                        key={sec.id}
                        className="grid gap-4 rounded-xl border border-[#0A1931]/15 bg-[#F9F8F3] p-4"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#0A1931]/10 pb-2.5">
                          <span className="font-ui text-xs font-bold uppercase tracking-[.12em] text-[#0A1931]">
                            Bloco #{idx + 1} — {sec.title || 'Foto / Apresentação'}
                          </span>
                          <div className="flex items-center gap-1.5">
                            <button
                              type="button"
                              onClick={() => moveSection(idx, -1)}
                              disabled={idx === 0}
                              className="rounded border border-[#0A1931]/15 bg-white p-1.5 text-[#0A1931] hover:bg-[#E8E4D8] disabled:opacity-30"
                              title="Mover para cima"
                            >
                              <ArrowUp size={13} />
                            </button>
                            <button
                              type="button"
                              onClick={() => moveSection(idx, 1)}
                              disabled={idx === sections.length - 1}
                              className="rounded border border-[#0A1931]/15 bg-white p-1.5 text-[#0A1931] hover:bg-[#E8E4D8] disabled:opacity-30"
                              title="Mover para baixo"
                            >
                              <ArrowDown size={13} />
                            </button>
                            <button
                              type="button"
                              onClick={() => {
                                saveSections(sections.filter((_, i) => i !== idx));
                                notify('Bloco removido!');
                              }}
                              className="inline-flex items-center gap-1 rounded border border-[#C02228]/30 bg-[#C02228]/10 px-2.5 py-1 text-xs font-semibold text-[#C02228] hover:bg-[#C02228] hover:text-white"
                            >
                              <Trash2 size={12} /> Excluir
                            </button>
                          </div>
                        </div>

                        <ImageUploadField
                          label="Foto do bloco (PNG, JPG, WEBP, etc.)"
                          value={sec.imageUrl}
                          onChange={(url) => updateAt(idx, { imageUrl: url })}
                        />

                        <div className="grid gap-3 md:grid-cols-3">
                          <TextInput
                            label="Rótulo superior (opcional)"
                            value={sec.eyebrow || ''}
                            onChange={(v) => updateAt(idx, { eyebrow: v })}
                            placeholder="Ex: Apresentação"
                          />
                          <TextInput
                            label="Nome / Título (opcional)"
                            value={sec.title || ''}
                            onChange={(v) => updateAt(idx, { title: v })}
                            placeholder="Ex: Sirlei Aguiar"
                          />
                          <div>
                            <FieldLabel>Posição da foto</FieldLabel>
                            <select
                              value={sec.imagePosition || 'left'}
                              onChange={(e) =>
                                updateAt(idx, {
                                  imagePosition: e.target.value as 'left' | 'right',
                                })
                              }
                              className="w-full rounded-lg border border-[#0A1931]/15 bg-white px-3.5 py-2.5 text-sm text-[#0A1931]"
                            >
                              <option value="left">Foto à esquerda, texto à direita</option>
                              <option value="right">Texto à esquerda, foto à direita</option>
                            </select>
                          </div>
                        </div>

                        <TextAreaInput
                          label="Texto de apresentação (opcional — deixe vazio para exibir só a foto)"
                          value={sec.text || ''}
                          onChange={(v) => updateAt(idx, { text: v })}
                          rows={3}
                        />
                      </div>
                    ))}

                    <button
                      type="button"
                      onClick={() => {
                        const newSec: AboutExtraSection = {
                          id: `about-sec-${Date.now()}`,
                          imageUrl: '',
                          eyebrow: 'Apresentação',
                          title: '',
                          text: '',
                          imagePosition: 'left',
                        };
                        saveSections([...sections, newSec]);
                        notify('Novo bloco adicionado à página Sobre!');
                      }}
                      className="inline-flex w-fit items-center gap-1.5 rounded-lg bg-[#0A1931] px-4 py-2.5 font-ui text-xs font-bold text-[#F9F8F3] hover:bg-[#172e55]"
                    >
                      <Plus size={14} /> Adicionar foto / apresentação
                    </button>
                  </div>
                );
              })()}
            </SectionCard>
          </>
        )}

        {activeTab === 'parceiros' && (
          <>
            <SectionCard title="Textos da Seção de Parcerias">
              <div className="grid gap-4 md:grid-cols-2">
                <TextInput
                  label="Rótulo"
                  value={content.partners.label}
                  onChange={(v) => patch('partners', { label: v })}
                />
                <TextInput
                  label="Título principal"
                  value={content.partners.title}
                  onChange={(v) => patch('partners', { title: v })}
                />
              </div>
              <TextInput
                label="Texto inferior"
                value={content.partners.footnote}
                onChange={(v) => patch('partners', { footnote: v })}
              />
            </SectionCard>

            <SectionCard
              title="Parceiros Individuais (Subir Fotos)"
              subtitle="Adicione cada parceiro separadamente subindo a foto direto do seu dispositivo (aceita qualquer formato de imagem: PNG, JPG, WEBP, SVG, GIF, AVIF, etc.)."
            >
              <div className="flex flex-wrap items-center gap-3">
                <input
                  ref={newPartnerFileRef}
                  type="file"
                  accept={IMAGE_ACCEPT}
                  multiple
                  onChange={handleAddPartnerPhoto}
                  className="hidden"
                  data-testid="input-add-partner-photo"
                />
                <button
                  type="button"
                  onClick={() => newPartnerFileRef.current?.click()}
                  className="inline-flex items-center gap-2 rounded-lg bg-[#C02228] px-4 py-3 font-ui text-xs font-bold uppercase tracking-[.1em] text-[#F9F8F3] shadow-sm transition hover:bg-[#a01c21]"
                  data-testid="button-add-partner-photo"
                >
                  <ImagePlus size={16} />
                  Adicionar parceiro com foto do dispositivo
                </button>
                <button
                  type="button"
                  onClick={() => {
                    updateContent((prev) => ({
                      ...prev,
                      partners: {
                        ...prev.partners,
                        items: [
                          ...prev.partners.items,
                          {
                            id: `p-${Date.now()}`,
                            name: 'Nova Seguradora',
                            subtitle: 'SEGUROS',
                            colorHex: '#0A1931',
                          },
                        ],
                      },
                    }));
                    notify('Parceiro adicionado!');
                  }}
                  className="inline-flex items-center gap-2 rounded-lg border border-[#0A1931]/20 bg-white px-4 py-3 font-ui text-xs font-bold uppercase tracking-[.1em] text-[#0A1931] hover:bg-[#F9F8F3]"
                >
                  <Plus size={16} />
                  Adicionar parceiro (texto)
                </button>
              </div>

              <div className="mt-4 grid gap-3">
                {content.partners.items.map((partner, idx) => (
                  <div
                    key={partner.id}
                    className="flex flex-col gap-4 rounded-xl border border-[#0A1931]/12 bg-[#F9F8F3] p-4 md:flex-row md:items-center"
                    data-testid={`admin-partner-row-${idx}`}
                  >
                    <div className="flex h-[4.65rem] w-[9.4rem] shrink-0 flex-col items-center justify-center overflow-hidden rounded-lg border border-[#0A1931]/15 bg-white px-3 text-center">
                      {partner.imageUrl ? (
                        <img
                          src={partner.imageUrl}
                          alt={partner.name}
                          className="max-h-[3.5rem] max-w-[7.8rem] object-contain"
                        />
                      ) : (
                        <>
                          <span
                            className="font-ui text-lg font-extrabold leading-none tracking-[-.04em]"
                            style={{ color: partner.colorHex || '#0A1931' }}
                          >
                            {partner.name}
                          </span>
                          {partner.subtitle && (
                            <span className="mt-1 font-ui text-[8px] font-semibold uppercase tracking-[.04em] text-[#222222]/50">
                              {partner.subtitle}
                            </span>
                          )}
                        </>
                      )}
                    </div>

                    <div className="grid flex-1 gap-3 sm:grid-cols-3">
                      <TextInput
                        label="Nome"
                        value={partner.name}
                        onChange={(v) => {
                          updateContent((prev) => ({
                            ...prev,
                            partners: {
                              ...prev.partners,
                              items: prev.partners.items.map((item) =>
                                item.id === partner.id ? { ...item, name: v } : item,
                              ),
                            },
                          }));
                        }}
                      />
                      <TextInput
                        label="Subtítulo (se usar texto)"
                        value={partner.subtitle}
                        onChange={(v) => {
                          updateContent((prev) => ({
                            ...prev,
                            partners: {
                              ...prev.partners,
                              items: prev.partners.items.map((item) =>
                                item.id === partner.id ? { ...item, subtitle: v } : item,
                              ),
                            },
                          }));
                        }}
                      />
                      <div>
                        <FieldLabel>Cor do texto</FieldLabel>
                        <input
                          type="color"
                          value={partner.colorHex || '#0A1931'}
                          onChange={(e) => {
                            const colorHex = e.target.value;
                            updateContent((prev) => ({
                              ...prev,
                              partners: {
                                ...prev.partners,
                                items: prev.partners.items.map((item) =>
                                  item.id === partner.id ? { ...item, colorHex } : item,
                                ),
                              },
                            }));
                          }}
                          className="h-[42px] w-full cursor-pointer rounded-lg border border-[#0A1931]/15 bg-white p-1"
                        />
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-[#0A1931] px-3 py-2 font-ui text-xs font-bold text-[#F9F8F3] hover:bg-[#172e55]">
                        <Upload size={13} />
                        {partner.imageUrl ? 'Trocar foto' : 'Subir foto'}
                        <input
                          type="file"
                          accept={IMAGE_ACCEPT}
                          onChange={(e) => handlePartnerItemPhoto(partner.id, e)}
                          className="hidden"
                        />
                      </label>
                      {partner.imageUrl && (
                        <button
                          type="button"
                          onClick={() => {
                            updateContent((prev) => ({
                              ...prev,
                              partners: {
                                ...prev.partners,
                                items: prev.partners.items.map((item) =>
                                  item.id === partner.id ? { ...item, imageUrl: undefined } : item,
                                ),
                              },
                            }));
                          }}
                          className="rounded-lg border border-[#0A1931]/20 bg-white px-2.5 py-2 font-ui text-xs font-bold text-[#0A1931] hover:bg-[#EDE9DE]"
                          title="Remover foto e usar texto"
                        >
                          Usar texto
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => movePartner(idx, -1)}
                        disabled={idx === 0}
                        className="rounded-lg border border-[#0A1931]/15 bg-white p-2 text-[#0A1931] disabled:opacity-30"
                        title="Mover para cima"
                      >
                        <ArrowUp size={14} />
                      </button>
                      <button
                        type="button"
                        onClick={() => movePartner(idx, 1)}
                        disabled={idx === content.partners.items.length - 1}
                        className="rounded-lg border border-[#0A1931]/15 bg-white p-2 text-[#0A1931] disabled:opacity-30"
                        title="Mover para baixo"
                      >
                        <ArrowDown size={14} />
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          updateContent((prev) => ({
                            ...prev,
                            partners: {
                              ...prev.partners,
                              items: prev.partners.items.filter((item) => item.id !== partner.id),
                            },
                          }));
                        }}
                        className="rounded-lg bg-[#C02228]/10 p-2 text-[#C02228] hover:bg-[#C02228] hover:text-white"
                        title="Excluir parceiro"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </SectionCard>
          </>
        )}

        {activeTab === 'contatos' && (
          <>
            <SectionCard
              title="Atendentes (WhatsApp & Página de Contatos)"
              subtitle="Adicione, edite ou exclua atendentes. Ao clicar em botões de WhatsApp no site, o visitante escolhe com qual atendente deseja falar. Novas atendentes também aparecem na página /contato."
            >
              <div className="grid gap-4 md:grid-cols-2">
                <TextInput
                  label="Título da janela de escolha de atendente"
                  value={content.contactInfo.attendantsModalTitle || 'Com quem você gostaria de falar?'}
                  onChange={(v) => patch('contactInfo', { attendantsModalTitle: v })}
                />
                <TextInput
                  label="Subtítulo da janela de escolha"
                  value={
                    content.contactInfo.attendantsModalSubtitle ||
                    'Escolha uma de nossas atendentes para iniciar o atendimento no WhatsApp.'
                  }
                  onChange={(v) => patch('contactInfo', { attendantsModalSubtitle: v })}
                />
              </div>

              {(() => {
                const attendants = getAttendants(content.contactInfo);
                const saveAttendants = (next: AttendantItem[]) => {
                  patch('contactInfo', { attendants: next });
                };
                const updateAttendantAt = (idx: number, partial: Partial<AttendantItem>) => {
                  saveAttendants(attendants.map((a, i) => (i === idx ? { ...a, ...partial } : a)));
                };
                const moveAttendant = (idx: number, dir: -1 | 1) => {
                  const target = idx + dir;
                  if (target < 0 || target >= attendants.length) return;
                  const copy = [...attendants];
                  const [item] = copy.splice(idx, 1);
                  copy.splice(target, 0, item);
                  saveAttendants(copy);
                };

                return (
                  <div className="grid gap-4">
                    {attendants.map((att, idx) => (
                      <div
                        key={att.id}
                        className="grid gap-4 rounded-xl border border-[#0A1931]/15 bg-[#F9F8F3] p-4"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#0A1931]/10 pb-2.5">
                          <span className="font-ui text-xs font-bold uppercase tracking-[.12em] text-[#0A1931]">
                            Atendente #{idx + 1} — {att.name || 'Sem nome'}
                          </span>
                          <div className="flex items-center gap-1.5">
                            <button
                              type="button"
                              onClick={() => moveAttendant(idx, -1)}
                              disabled={idx === 0}
                              className="rounded border border-[#0A1931]/15 bg-white p-1.5 text-[#0A1931] hover:bg-[#E8E4D8] disabled:opacity-30"
                              title="Mover para cima"
                            >
                              <ArrowUp size={13} />
                            </button>
                            <button
                              type="button"
                              onClick={() => moveAttendant(idx, 1)}
                              disabled={idx === attendants.length - 1}
                              className="rounded border border-[#0A1931]/15 bg-white p-1.5 text-[#0A1931] hover:bg-[#E8E4D8] disabled:opacity-30"
                              title="Mover para baixo"
                            >
                              <ArrowDown size={13} />
                            </button>
                            <button
                              type="button"
                              onClick={() => {
                                saveAttendants(attendants.filter((_, i) => i !== idx));
                                notify('Atendente removida.');
                              }}
                              className="inline-flex items-center gap-1 rounded border border-[#C02228]/30 bg-[#C02228]/10 px-2.5 py-1 text-xs font-semibold text-[#C02228] hover:bg-[#C02228] hover:text-white"
                            >
                              <Trash2 size={12} /> Excluir
                            </button>
                          </div>
                        </div>

                        <div className="grid gap-3 md:grid-cols-3">
                          <TextInput
                            label="Nome da atendente"
                            value={att.name}
                            onChange={(v) => updateAttendantAt(idx, { name: v })}
                            placeholder="Ex: Vanessa Aguiar"
                          />
                          <TextInput
                            label="Cargo / Especialidade"
                            value={att.role}
                            onChange={(v) => updateAttendantAt(idx, { role: v })}
                            placeholder="Ex: Corretora de Seguros"
                          />
                          <div>
                            <FieldLabel>Posição na página de Contatos</FieldLabel>
                            <select
                              value={att.contactPagePosition || 'left-column'}
                              onChange={(e) =>
                                updateAttendantAt(idx, {
                                  contactPagePosition: e.target.value as AttendantContactPosition,
                                })
                              }
                              className="w-full rounded-lg border border-[#0A1931]/15 bg-white px-3.5 py-2.5 text-sm text-[#0A1931]"
                            >
                              <option value="left-column">Coluna esquerda (Padrão)</option>
                              <option value="right-column">Coluna direita (Abaixo do card digital)</option>
                              <option value="below-full">Abaixo em destaque (Grade)</option>
                            </select>
                          </div>
                        </div>

                        <div className="grid gap-3 md:grid-cols-3">
                          <TextInput
                            label="Telefone formatado"
                            value={att.displayPhone}
                            onChange={(v) => updateAttendantAt(idx, { displayPhone: v })}
                            placeholder="(62) 9 9962-1647"
                          />
                          <TextInput
                            label="WhatsApp (somente dígitos com DDI)"
                            value={att.whatsappNumber}
                            onChange={(v) =>
                              updateAttendantAt(idx, { whatsappNumber: v.replace(/\D/g, '') })
                            }
                            placeholder="5562999621647"
                          />
                          <TextInput
                            label="Rótulo do telefone"
                            value={att.phoneLabel || ''}
                            onChange={(v) => updateAttendantAt(idx, { phoneLabel: v })}
                            placeholder="Ex: WhatsApp Principal"
                          />
                        </div>

                        <div className="grid gap-3 md:grid-cols-4">
                          <TextInput
                            label="E-mail (opcional)"
                            value={att.email || ''}
                            onChange={(v) => updateAttendantAt(idx, { email: v })}
                            placeholder="email@corretora.com"
                          />
                          <TextInput
                            label="Rótulo do e-mail (opcional)"
                            value={att.emailLabel || ''}
                            onChange={(v) => updateAttendantAt(idx, { emailLabel: v })}
                            placeholder="Ex: E-mail Comercial"
                          />
                          <TextInput
                            label="Instagram / Rede (opcional)"
                            value={att.socialHandle || ''}
                            onChange={(v) => updateAttendantAt(idx, { socialHandle: v })}
                            placeholder="@perfil"
                          />
                          <TextInput
                            label="Link da rede social (opcional)"
                            value={att.socialUrl || ''}
                            onChange={(v) => updateAttendantAt(idx, { socialUrl: v })}
                            placeholder="https://instagram.com/..."
                          />
                        </div>

                        <div className="grid gap-3 md:grid-cols-2">
                          <TextInput
                            label="Horário de atendimento (opcional)"
                            value={att.businessHours || ''}
                            onChange={(v) => updateAttendantAt(idx, { businessHours: v })}
                            placeholder="Segunda a sexta, das 8h às 18h"
                          />
                          <TextInput
                            label="Mensagem pronta no WhatsApp (opcional)"
                            value={att.prefilledMessage || ''}
                            onChange={(v) => updateAttendantAt(idx, { prefilledMessage: v })}
                            placeholder="Olá! Gostaria de fazer uma cotação."
                          />
                        </div>

                        <div className="grid gap-2">
                          <div className="flex items-center justify-between">
                            <FieldLabel>Foto da atendente (opcional — aparece na página de Contatos e na escolha do WhatsApp)</FieldLabel>
                            {att.photoUrl && (
                              <button
                                type="button"
                                onClick={() => updateAttendantAt(idx, { photoUrl: '' })}
                                className="text-xs font-semibold text-[#C02228] hover:underline"
                              >
                                Remover foto
                              </button>
                            )}
                          </div>
                          <ImageUploadField
                            label="Subir foto da atendente"
                            value={att.photoUrl || ''}
                            onChange={(url) => updateAttendantAt(idx, { photoUrl: url })}
                          />
                        </div>
                      </div>
                    ))}

                    <button
                      type="button"
                      onClick={() => {
                        const newAtt: AttendantItem = {
                          id: `att-${Date.now()}`,
                          name: 'Nova Atendente',
                          role: 'Consultora de Seguros',
                          whatsappNumber: '5562999621647',
                          displayPhone: '(62) 9 0000-0000',
                          phoneLabel: 'WhatsApp',
                          email: '',
                          emailLabel: '',
                          socialHandle: '',
                          socialUrl: '',
                          businessHours: 'Segunda a sexta, das 8h às 18h',
                          prefilledMessage: 'Olá! Gostaria de atendimento.',
                          photoUrl: '',
                          contactPagePosition: 'left-column',
                        };
                        saveAttendants([...attendants, newAtt]);
                        notify('Nova atendente adicionada!');
                      }}
                      className="inline-flex w-fit items-center gap-1.5 rounded-lg bg-[#C02228] px-4 py-2.5 font-ui text-xs font-bold text-[#F9F8F3] hover:bg-[#9e1b20]"
                    >
                      <Plus size={14} /> Adicionar nova atendente
                    </button>
                  </div>
                );
              })()}
            </SectionCard>

            <SectionCard title="Corretora Responsável & Horário">
              <div className="grid gap-4 md:grid-cols-3">
                <TextInput
                  label="Nome exibido"
                  value={content.contactInfo.brokerName}
                  onChange={(v) => patch('contactInfo', { brokerName: v })}
                />
                <TextInput
                  label="Cargo / Subtítulo"
                  value={content.contactInfo.brokerRole}
                  onChange={(v) => patch('contactInfo', { brokerRole: v })}
                />
                <TextInput
                  label="Horário de atendimento"
                  value={content.contactInfo.businessHours}
                  onChange={(v) => patch('contactInfo', { businessHours: v })}
                />
              </div>
            </SectionCard>

            <SectionCard title="Telefones & WhatsApp" subtitle="Adicione quantos contatos desejar e personalize a mensagem pronta de cada botão">
              <div className="grid gap-3">
                {content.contactInfo.phones.map((phone) => (
                  <div key={phone.id} className="grid gap-3 rounded-xl border border-[#0A1931]/10 bg-[#F9F8F3] p-4">
                    <div className="grid items-end gap-3 md:grid-cols-[1fr_1fr_1fr_auto_auto]">
                      <TextInput
                        label="Rótulo"
                        value={phone.label}
                        onChange={(v) =>
                          patch('contactInfo', {
                            phones: content.contactInfo.phones.map((p) =>
                              p.id === phone.id ? { ...p, label: v } : p,
                            ),
                          })
                        }
                      />
                      <TextInput
                        label="Número formatado"
                        value={phone.display}
                        onChange={(v) =>
                          patch('contactInfo', {
                            phones: content.contactInfo.phones.map((p) =>
                              p.id === phone.id ? { ...p, display: v } : p,
                            ),
                          })
                        }
                      />
                      <TextInput
                        label="Dígitos (ex: 5562999621647)"
                        value={phone.whatsappNumber}
                        onChange={(v) =>
                          patch('contactInfo', {
                            phones: content.contactInfo.phones.map((p) =>
                              p.id === phone.id ? { ...p, whatsappNumber: v.replace(/\D/g, '') } : p,
                            ),
                          })
                        }
                      />
                      <div>
                        <FieldLabel>Tipo</FieldLabel>
                        <select
                          value={phone.type}
                          onChange={(e) =>
                            patch('contactInfo', {
                              phones: content.contactInfo.phones.map((p) =>
                                p.id === phone.id
                                  ? { ...p, type: e.target.value as 'whatsapp' | 'phone' }
                                  : p,
                              ),
                            })
                          }
                          className="rounded-lg border border-[#0A1931]/15 bg-white px-3 py-2.5 text-sm text-[#0A1931]"
                        >
                          <option value="whatsapp">WhatsApp</option>
                          <option value="phone">Telefone</option>
                        </select>
                      </div>
                      <button
                        type="button"
                        onClick={() =>
                          patch('contactInfo', {
                            phones: content.contactInfo.phones.filter((p) => p.id !== phone.id),
                          })
                        }
                        className="rounded-lg bg-[#C02228]/10 p-2.5 text-[#C02228] hover:bg-[#C02228] hover:text-white"
                        title="Remover contato"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                    {phone.type === 'whatsapp' && (
                      <TextInput
                        label="Mensagem pronta ao clicar no botão do WhatsApp"
                        value={phone.prefilledMessage ?? ''}
                        placeholder="Ex: Olá! Gostaria de falar sobre seguros."
                        onChange={(v) =>
                          patch('contactInfo', {
                            phones: content.contactInfo.phones.map((p) =>
                              p.id === phone.id ? { ...p, prefilledMessage: v } : p,
                            ),
                          })
                        }
                      />
                    )}
                  </div>
                ))}
              </div>
              <div>
                <button
                  type="button"
                  onClick={() =>
                    patch('contactInfo', {
                      phones: [
                        ...content.contactInfo.phones,
                        {
                          id: `tel-${Date.now()}`,
                          label: 'Novo Contato',
                          display: '(62) 9 0000-0000',
                          whatsappNumber: '5562900000000',
                          type: 'whatsapp',
                          prefilledMessage: 'Olá! Gostaria de falar sobre seguros.',
                        },
                      ],
                    })
                  }
                  className="inline-flex items-center gap-2 rounded-lg bg-[#0A1931] px-4 py-2.5 font-ui text-xs font-bold text-[#F9F8F3] hover:bg-[#172e55]"
                  data-testid="button-add-phone"
                >
                  <Plus size={15} /> Adicionar contato
                </button>
              </div>
            </SectionCard>

            <SectionCard title="E-mails" subtitle="Adicione quantos e-mails desejar e personalize o assunto/mensagem pronta">
              <div className="grid gap-3">
                {content.contactInfo.emails.map((item) => (
                  <div key={item.id} className="grid gap-3 rounded-xl border border-[#0A1931]/10 bg-[#F9F8F3] p-4">
                    <div className="grid items-end gap-3 md:grid-cols-[1fr_1.4fr_auto]">
                      <TextInput
                        label="Rótulo"
                        value={item.label}
                        onChange={(v) =>
                          patch('contactInfo', {
                            emails: content.contactInfo.emails.map((e) =>
                              e.id === item.id ? { ...e, label: v } : e,
                            ),
                          })
                        }
                      />
                      <TextInput
                        label="Endereço de E-mail"
                        type="email"
                        value={item.email}
                        onChange={(v) =>
                          patch('contactInfo', {
                            emails: content.contactInfo.emails.map((e) =>
                              e.id === item.id ? { ...e, email: v } : e,
                            ),
                          })
                        }
                      />
                      <button
                        type="button"
                        onClick={() =>
                          patch('contactInfo', {
                            emails: content.contactInfo.emails.filter((e) => e.id !== item.id),
                          })
                        }
                        className="rounded-lg bg-[#C02228]/10 p-2.5 text-[#C02228] hover:bg-[#C02228] hover:text-white"
                        title="Remover e-mail"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                    <div className="grid gap-3 md:grid-cols-2">
                      <TextInput
                        label="Assunto pronto do e-mail"
                        value={item.prefilledSubject ?? ''}
                        onChange={(v) =>
                          patch('contactInfo', {
                            emails: content.contactInfo.emails.map((e) =>
                              e.id === item.id ? { ...e, prefilledSubject: v } : e,
                            ),
                          })
                        }
                      />
                      <TextInput
                        label="Mensagem pronta do e-mail"
                        value={item.prefilledBody ?? ''}
                        onChange={(v) =>
                          patch('contactInfo', {
                            emails: content.contactInfo.emails.map((e) =>
                              e.id === item.id ? { ...e, prefilledBody: v } : e,
                            ),
                          })
                        }
                      />
                    </div>
                  </div>
                ))}
              </div>
              <div>
                <button
                  type="button"
                  onClick={() =>
                    patch('contactInfo', {
                      emails: [
                        ...content.contactInfo.emails,
                        {
                          id: `mail-${Date.now()}`,
                          label: 'Novo E-mail',
                          email: 'contato@seudominio.com.br',
                        },
                      ],
                    })
                  }
                  className="inline-flex items-center gap-2 rounded-lg bg-[#0A1931] px-4 py-2.5 font-ui text-xs font-bold text-[#F9F8F3] hover:bg-[#172e55]"
                  data-testid="button-add-email"
                >
                  <Plus size={15} /> Adicionar e-mail
                </button>
              </div>
            </SectionCard>

            <SectionCard title="Redes Sociais" subtitle="Adicione, edite ou exclua botões de redes sociais (aparecem no rodapé e na página de contato)">
              <div className="grid gap-3">
                {content.contactInfo.socials.map((soc) => (
                  <div key={soc.id} className="grid items-end gap-3 rounded-xl border border-[#0A1931]/10 bg-[#F9F8F3] p-4 md:grid-cols-[.9fr_1fr_1fr_1.4fr_auto]">
                    <div>
                      <FieldLabel>Ícone / Rede</FieldLabel>
                      <select
                        value={soc.platform ?? 'instagram'}
                        onChange={(e) =>
                          patch('contactInfo', {
                            socials: content.contactInfo.socials.map((s) =>
                              s.id === soc.id
                                ? { ...s, platform: e.target.value as SocialPlatform }
                                : s,
                            ),
                          })
                        }
                        className="w-full rounded-lg border border-[#0A1931]/15 bg-white px-3 py-2.5 text-sm text-[#0A1931]"
                      >
                        <option value="instagram">Instagram</option>
                        <option value="facebook">Facebook</option>
                        <option value="linkedin">LinkedIn</option>
                        <option value="youtube">YouTube</option>
                        <option value="tiktok">TikTok</option>
                        <option value="website">Site / Link</option>
                      </select>
                    </div>
                    <TextInput
                      label="Rótulo"
                      value={soc.label}
                      onChange={(v) =>
                        patch('contactInfo', {
                          socials: content.contactInfo.socials.map((s) =>
                            s.id === soc.id ? { ...s, label: v } : s,
                          ),
                        })
                      }
                    />
                    <TextInput
                      label="@Usuário"
                      value={soc.handle}
                      onChange={(v) =>
                        patch('contactInfo', {
                          socials: content.contactInfo.socials.map((s) =>
                            s.id === soc.id ? { ...s, handle: v } : s,
                          ),
                        })
                      }
                    />
                    <TextInput
                      label="Link completo (URL)"
                      value={soc.url}
                      onChange={(v) =>
                        patch('contactInfo', {
                          socials: content.contactInfo.socials.map((s) =>
                            s.id === soc.id ? { ...s, url: v } : s,
                          ),
                        })
                      }
                    />
                    <button
                      type="button"
                      onClick={() =>
                        patch('contactInfo', {
                          socials: content.contactInfo.socials.filter((s) => s.id !== soc.id),
                        })
                      }
                      className="rounded-lg bg-[#C02228]/10 p-2.5 text-[#C02228] hover:bg-[#C02228] hover:text-white"
                      title="Remover rede social"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                ))}
              </div>
              <div>
                <button
                  type="button"
                  onClick={() =>
                    patch('contactInfo', {
                      socials: [
                        ...content.contactInfo.socials,
                        {
                          id: `soc-${Date.now()}`,
                          label: 'Instagram',
                          handle: '@perfil',
                          url: 'https://instagram.com/',
                          platform: 'instagram',
                        },
                      ],
                    })
                  }
                  className="inline-flex items-center gap-2 rounded-lg bg-[#0A1931] px-4 py-2.5 font-ui text-xs font-bold text-[#F9F8F3] hover:bg-[#172e55]"
                  data-testid="button-add-social"
                >
                  <Plus size={15} /> Adicionar rede social
                </button>
              </div>
            </SectionCard>

            <SectionCard title="Seção CTA Final ('Comece por uma conversa') & Página de Contato">
              <div className="grid gap-4 md:grid-cols-2">
                <TextInput
                  label="CTA Final - Rótulo"
                  value={content.contactBand.label}
                  onChange={(v) => patch('contactBand', { label: v })}
                />
                <TextInput
                  label="CTA Final - Botão"
                  value={content.contactBand.buttonText}
                  onChange={(v) => patch('contactBand', { buttonText: v })}
                />
              </div>
              <div className="grid gap-4 md:grid-cols-3">
                <TextInput
                  label="CTA Final - Título Linha 1"
                  value={content.contactBand.titleLine1}
                  onChange={(v) => patch('contactBand', { titleLine1: v })}
                />
                <TextInput
                  label="CTA Final - Título Linha 2 (início)"
                  value={content.contactBand.titleLine2Prefix}
                  onChange={(v) => patch('contactBand', { titleLine2Prefix: v })}
                />
                <TextInput
                  label="CTA Final - Destaque vermelho"
                  value={content.contactBand.titleHighlight}
                  onChange={(v) => patch('contactBand', { titleHighlight: v })}
                />
              </div>
              <TextAreaInput
                label="CTA Final - Descrição"
                value={content.contactBand.description}
                onChange={(v) => patch('contactBand', { description: v })}
                rows={2}
              />

              <hr className="my-2 border-[#0A1931]/10" />

              <div className="grid gap-4 md:grid-cols-2">
                <TextInput
                  label="Página Contato - Rótulo"
                  value={content.contactInfo.pageLabel}
                  onChange={(v) => patch('contactInfo', { pageLabel: v })}
                />
                <TextInput
                  label="Página Contato - Título"
                  value={content.contactInfo.pageTitle}
                  onChange={(v) => patch('contactInfo', { pageTitle: v })}
                />
              </div>
              <TextAreaInput
                label="Página Contato - Descrição"
                value={content.contactInfo.pageDescription}
                onChange={(v) => patch('contactInfo', { pageDescription: v })}
                rows={2}
              />
              <div className="grid gap-4 md:grid-cols-3">
                <TextInput
                  label="Card Digital - Rótulo"
                  value={content.contactInfo.digitalCardLabel}
                  onChange={(v) => patch('contactInfo', { digitalCardLabel: v })}
                />
                <TextInput
                  label="Card Digital - Título"
                  value={content.contactInfo.digitalCardTitle}
                  onChange={(v) => patch('contactInfo', { digitalCardTitle: v })}
                />
                <TextInput
                  label="Card Digital - Botão"
                  value={content.contactInfo.digitalCardButton}
                  onChange={(v) => patch('contactInfo', { digitalCardButton: v })}
                />
              </div>
              <TextAreaInput
                label="Card Digital - Descrição"
                value={content.contactInfo.digitalCardDescription}
                onChange={(v) => patch('contactInfo', { digitalCardDescription: v })}
                rows={2}
              />
            </SectionCard>
          </>
        )}

        {activeTab === 'rodape' && (
          <>
            <SectionCard
              title="Logo Principal do Rodapé (Tamanho e Posição)"
              subtitle="Escolha uma imagem própria para o rodapé (ou use a principal), ajuste o tamanho com prévia e defina onde ela aparece"
            >
              <ImageUploadField
                label="Logo do rodapé (deixe padrão para usar a mesma do cabeçalho)"
                value={content.footer.logoUrl || content.brand.logoUrl}
                defaultValue={content.brand.logoUrl}
                onChange={(v) => patch('footer', { logoUrl: v === content.brand.logoUrl ? '' : v })}
                contain
              />

              <div className="grid gap-4 md:grid-cols-2">
                <div className="rounded-xl border border-[#0A1931]/12 bg-[#F9F8F3] p-4">
                  <FieldLabel>{`Tamanho da Logo no Rodapé (${content.footer.logoSizePx || 56}px)`}</FieldLabel>
                  <input
                    type="range"
                    min={28}
                    max={160}
                    step={2}
                    value={content.footer.logoSizePx || 56}
                    onChange={(e) => patch('footer', { logoSizePx: Number(e.target.value) })}
                    className="mt-2 w-full accent-[#C02228]"
                    data-testid="slider-footer-logo-size"
                  />
                  <div className="mt-3 rounded-lg border border-[#0A1931]/10 bg-white p-3">
                    <p className="mb-2 text-[10px] font-bold uppercase tracking-[.12em] text-[#0A1931]/45">
                      Prévia do tamanho:
                    </p>
                    <img
                      src={content.footer.logoUrl || content.brand.logoUrl}
                      alt={content.brand.logoAlt}
                      style={{ height: `${content.footer.logoSizePx || 56}px` }}
                      className="w-auto object-contain transition-all duration-150"
                      data-testid="preview-footer-logo"
                    />
                  </div>
                </div>

                <div className="rounded-xl border border-[#0A1931]/12 bg-[#F9F8F3] p-4">
                  <FieldLabel>Onde a logo principal aparece no rodapé</FieldLabel>
                  <select
                    value={content.footer.logoPosition || 'col1'}
                    onChange={(e) =>
                      patch('footer', {
                        logoPosition: e.target.value as 'col1' | 'top-center' | 'col4' | 'bottom',
                      })
                    }
                    className="mt-2 w-full rounded-lg border border-[#0A1931]/15 bg-white px-3.5 py-2.5 text-sm text-[#0A1931]"
                    data-testid="select-footer-logo-position"
                  >
                    <option value="col1">Coluna 1 (Esquerda, acima do texto)</option>
                    <option value="top-center">Topo centralizado do rodapé</option>
                    <option value="col4">Coluna 4 (Direita, acima do card Fale comigo)</option>
                    <option value="bottom">Barra inferior (ao lado do copyright)</option>
                  </select>
                  <p className="mt-3 text-xs text-[#222222]/60">
                    Os botões circulares de WhatsApp, E-mails e Redes Sociais exibidos no rodapé são gerenciados na aba{' '}
                    <button
                      type="button"
                      onClick={() => setActiveTab('contatos')}
                      className="font-bold text-[#C02228] underline"
                    >
                      Contatos, E-mails & CTA
                    </button>
                    , incluindo número, mensagem pronta e novos botões sociais.
                  </p>
                </div>
              </div>
            </SectionCard>

            <SectionCard
              title="Logos Extras no Rodapé"
              subtitle="Adicione outras logos ou selos no rodapé escolhendo o tamanho e o local onde cada uma deve aparecer"
            >
              <div className="grid gap-3">
                {(content.footer.extraLogos ?? []).map((extra) => (
                  <div
                    key={extra.id}
                    className="grid gap-4 rounded-xl border border-[#0A1931]/12 bg-[#F9F8F3] p-4 md:grid-cols-[auto_1fr_1fr_auto]"
                  >
                    <div className="flex h-20 w-28 items-center justify-center rounded-lg border border-[#0A1931]/10 bg-white p-2">
                      <img
                        src={extra.imageUrl}
                        alt={extra.alt}
                        style={{ height: `${Math.min(extra.sizePx, 64)}px` }}
                        className="w-auto object-contain"
                      />
                    </div>
                    <div className="grid gap-2">
                      <TextInput
                        label="Descrição (alt)"
                        value={extra.alt}
                        onChange={(v) =>
                          patch('footer', {
                            extraLogos: content.footer.extraLogos.map((item) =>
                              item.id === extra.id ? { ...item, alt: v } : item,
                            ),
                          })
                        }
                      />
                      <div>
                        <FieldLabel>{`Tamanho (${extra.sizePx}px)`}</FieldLabel>
                        <input
                          type="range"
                          min={20}
                          max={140}
                          step={2}
                          value={extra.sizePx}
                          onChange={(e) =>
                            patch('footer', {
                              extraLogos: content.footer.extraLogos.map((item) =>
                                item.id === extra.id ? { ...item, sizePx: Number(e.target.value) } : item,
                              ),
                            })
                          }
                          className="w-full accent-[#C02228]"
                        />
                      </div>
                    </div>
                    <div className="grid gap-2">
                      <div>
                        <FieldLabel>Local no rodapé</FieldLabel>
                        <select
                          value={extra.location}
                          onChange={(e) =>
                            patch('footer', {
                              extraLogos: content.footer.extraLogos.map((item) =>
                                item.id === extra.id
                                  ? { ...item, location: e.target.value as FooterLogoLocation }
                                  : item,
                              ),
                            })
                          }
                          className="w-full rounded-lg border border-[#0A1931]/15 bg-white px-3 py-2 text-sm text-[#0A1931]"
                        >
                          <option value="col1">Coluna 1 (Abaixo dos botões)</option>
                          <option value="col2">Coluna 2 (Abaixo de Navegue)</option>
                          <option value="col3">Coluna 3 (Abaixo de Proteção)</option>
                          <option value="col4">Coluna 4 (Abaixo do card Fale comigo)</option>
                          <option value="bottom">Barra inferior (Rodapé)</option>
                        </select>
                      </div>
                      <label className="inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-lg bg-[#0A1931] px-3 py-2 font-ui text-xs font-bold text-[#F9F8F3] hover:bg-[#172e55]">
                        <Upload size={13} /> Trocar imagem
                        <input
                          type="file"
                          accept={IMAGE_ACCEPT}
                          onChange={async (e) => {
                            const file = e.target.files?.[0];
                            if (!file) return;
                            const url = await uploadOrReadImage(file, 'footer-logos');
                            patch('footer', {
                              extraLogos: content.footer.extraLogos.map((item) =>
                                item.id === extra.id ? { ...item, imageUrl: url } : item,
                              ),
                            });
                            e.target.value = '';
                          }}
                          className="hidden"
                        />
                      </label>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        patch('footer', {
                          extraLogos: content.footer.extraLogos.filter((item) => item.id !== extra.id),
                        })
                      }
                      className="self-start rounded-lg bg-[#C02228]/10 p-2.5 text-[#C02228] hover:bg-[#C02228] hover:text-white"
                      title="Remover logo extra"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                ))}
              </div>
              <div>
                <label className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-[#C02228] px-4 py-2.5 font-ui text-xs font-bold uppercase tracking-[.1em] text-[#F9F8F3] hover:bg-[#a01c21]">
                  <ImagePlus size={15} /> Adicionar nova logo no rodapé
                  <input
                    type="file"
                    accept={IMAGE_ACCEPT}
                    onChange={async (e) => {
                      const file = e.target.files?.[0];
                      if (!file) return;
                      const url = await uploadOrReadImage(file, 'footer-logos');
                      patch('footer', {
                        extraLogos: [
                          ...(content.footer.extraLogos ?? []),
                          {
                            id: `flogo-${Date.now()}`,
                            imageUrl: url,
                            alt: file.name.replace(/\.[^/.]+$/, '') || 'Logo rodapé',
                            sizePx: 48,
                            location: 'col1',
                          },
                        ],
                      });
                      notify('Logo adicionada ao rodapé!');
                      e.target.value = '';
                    }}
                    className="hidden"
                  />
                </label>
              </div>
            </SectionCard>

            <SectionCard title="Textos, Links e Card 'Fale comigo' do Rodapé">
              <TextAreaInput
                label="Texto institucional abaixo da logo"
                value={content.footer.description}
                onChange={(v) => patch('footer', { description: v })}
                rows={2}
              />
              <div className="grid gap-4 md:grid-cols-2">
                <TextInput
                  label="Título coluna 1 (Navegue)"
                  value={content.footer.navTitle}
                  onChange={(v) => patch('footer', { navTitle: v })}
                />
                <TextInput
                  label="Título coluna 2 (Proteção)"
                  value={content.footer.productsTitle}
                  onChange={(v) => patch('footer', { productsTitle: v })}
                />
              </div>

              <div className="grid gap-2 rounded-xl border border-[#0A1931]/10 bg-[#F9F8F3] p-4">
                <FieldLabel>Links da coluna Navegue</FieldLabel>
                {(content.footer.navLinks ?? []).map((link) => (
                  <div key={link.id} className="grid items-end gap-2 md:grid-cols-[1fr_1fr_auto]">
                    <TextInput
                      label="Texto do link"
                      value={link.label}
                      onChange={(v) =>
                        patch('footer', {
                          navLinks: content.footer.navLinks.map((l) =>
                            l.id === link.id ? { ...l, label: v } : l,
                          ),
                        })
                      }
                    />
                    <TextInput
                      label="Rota / URL (ex: /sobre ou https://...)"
                      value={link.href}
                      onChange={(v) =>
                        patch('footer', {
                          navLinks: content.footer.navLinks.map((l) =>
                            l.id === link.id ? { ...l, href: v } : l,
                          ),
                        })
                      }
                    />
                    <button
                      type="button"
                      onClick={() =>
                        patch('footer', {
                          navLinks: content.footer.navLinks.filter((l) => l.id !== link.id),
                        })
                      }
                      className="rounded-lg bg-[#C02228]/10 p-2.5 text-[#C02228] hover:bg-[#C02228] hover:text-white"
                    >
                      <Trash2 size={15} />
                    </button>
                  </div>
                ))}
                <div>
                  <button
                    type="button"
                    onClick={() =>
                      patch('footer', {
                        navLinks: [
                          ...(content.footer.navLinks ?? []),
                          { id: `fn-${Date.now()}`, label: 'Novo Link', href: '/' },
                        ],
                      })
                    }
                    className="mt-1 inline-flex items-center gap-1.5 rounded-lg bg-[#0A1931] px-3 py-2 font-ui text-xs font-bold text-[#F9F8F3]"
                  >
                    <Plus size={14} /> Adicionar link
                  </button>
                </div>
              </div>

              <div className="grid gap-4 rounded-xl border border-[#0A1931]/10 bg-[#F9F8F3] p-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <FieldLabel>Cards do Rodapé ('Fale comigo' e outros)</FieldLabel>
                    <p className="text-xs text-[#222222]/60">
                      Crie quantos cards quiser, suba uma logo no lugar do nome principal, edite todos os textos, escolha o local e o tamanho de cada card.
                    </p>
                  </div>
                </div>

                {(() => {
                  const cards = getFooterContactCards(content.footer);
                  const updateCards = (next: FooterContactCard[]) => {
                    patch('footer', { contactCards: next });
                  };
                  const updateCardAt = (idx: number, partial: Partial<FooterContactCard>) => {
                    updateCards(cards.map((c, i) => (i === idx ? { ...c, ...partial } : c)));
                  };
                  const moveCard = (idx: number, dir: -1 | 1) => {
                    const target = idx + dir;
                    if (target < 0 || target >= cards.length) return;
                    const copy = [...cards];
                    const [item] = copy.splice(idx, 1);
                    copy.splice(target, 0, item);
                    updateCards(copy);
                  };

                  return (
                    <div className="grid gap-4">
                      {cards.map((card, idx) => (
                        <div
                          key={card.id}
                          className="grid gap-4 rounded-xl border border-[#0A1931]/15 bg-white p-4"
                        >
                          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#0A1931]/10 pb-2.5">
                            <span className="font-ui text-xs font-bold uppercase tracking-[.12em] text-[#0A1931]">
                              Card #{idx + 1} — {card.label || card.name || 'Sem título'}
                            </span>
                            <div className="flex items-center gap-1.5">
                              <button
                                type="button"
                                onClick={() => moveCard(idx, -1)}
                                disabled={idx === 0}
                                className="rounded border border-[#0A1931]/15 p-1.5 text-[#0A1931] hover:bg-[#F9F8F3] disabled:opacity-30"
                                title="Mover para cima"
                              >
                                <ArrowUp size={13} />
                              </button>
                              <button
                                type="button"
                                onClick={() => moveCard(idx, 1)}
                                disabled={idx === cards.length - 1}
                                className="rounded border border-[#0A1931]/15 p-1.5 text-[#0A1931] hover:bg-[#F9F8F3] disabled:opacity-30"
                                title="Mover para baixo"
                              >
                                <ArrowDown size={13} />
                              </button>
                              <button
                                type="button"
                                onClick={() => {
                                  updateCards(cards.filter((_, i) => i !== idx));
                                  notify('Card removido do rodapé.');
                                }}
                                className="inline-flex items-center gap-1 rounded border border-[#C02228]/30 bg-[#C02228]/10 px-2.5 py-1 text-xs font-semibold text-[#C02228] hover:bg-[#C02228] hover:text-white"
                              >
                                <Trash2 size={12} /> Excluir
                              </button>
                            </div>
                          </div>

                          <div className="grid gap-3 md:grid-cols-3">
                            <TextInput
                              label="Rótulo superior (opcional)"
                              value={card.label}
                              onChange={(v) => updateCardAt(idx, { label: v })}
                              placeholder="Ex: Fale comigo"
                            />
                            <TextInput
                              label="Nome / Título em destaque"
                              value={card.name}
                              onChange={(v) => updateCardAt(idx, { name: v })}
                              placeholder="Ex: Vanessa Aguiar"
                            />
                            <TextInput
                              label="Cargo / Subtítulo (opcional)"
                              value={card.role}
                              onChange={(v) => updateCardAt(idx, { role: v })}
                              placeholder="Ex: Corretora de Seguros"
                            />
                          </div>

                          <div className="grid gap-3 rounded-lg border border-[#0A1931]/10 bg-[#F9F8F3] p-3">
                            <div className="flex flex-wrap items-center justify-between gap-2">
                              <FieldLabel>Logo / Foto do Card (opcional — substitui o nome principal)</FieldLabel>
                              {card.logoUrl && (
                                <button
                                  type="button"
                                  onClick={() => updateCardAt(idx, { logoUrl: '' })}
                                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#C02228] hover:underline"
                                >
                                  <Trash2 size={12} /> Remover foto do card
                                </button>
                              )}
                            </div>
                            <ImageUploadField
                              label="Subir foto ou logo (PNG, JPG, WEBP, SVG, etc.)"
                              value={card.logoUrl || ''}
                              contain
                              onChange={(url) => updateCardAt(idx, { logoUrl: url })}
                            />
                            {card.logoUrl && (
                              <div className="grid gap-3 md:grid-cols-2 md:items-center">
                                <div>
                                  <FieldLabel>{`Tamanho da logo no card (${card.logoSizePx || 56}px)`}</FieldLabel>
                                  <input
                                    type="range"
                                    min={24}
                                    max={140}
                                    step={2}
                                    value={card.logoSizePx || 56}
                                    onChange={(e) =>
                                      updateCardAt(idx, { logoSizePx: Number(e.target.value) })
                                    }
                                    className="w-full accent-[#C02228]"
                                  />
                                </div>
                                <label className="flex cursor-pointer items-center gap-2 text-xs font-medium text-[#0A1931]">
                                  <input
                                    type="checkbox"
                                    checked={card.hideNameWhenLogo !== false}
                                    onChange={(e) =>
                                      updateCardAt(idx, { hideNameWhenLogo: e.target.checked })
                                    }
                                    className="h-4 w-4 accent-[#C02228]"
                                  />
                                  Ocultar o "Nome / Título em destaque" enquanto houver logo
                                </label>
                              </div>
                            )}
                          </div>

                          <div className="grid gap-3 md:grid-cols-2">
                            <TextInput
                              label="Texto do botão (deixe vazio para ocultar botão)"
                              value={card.buttonText}
                              onChange={(v) => updateCardAt(idx, { buttonText: v })}
                              placeholder="Ex: Abrir canal de atendimento"
                            />
                            <div>
                              <FieldLabel>Ação ao clicar no botão</FieldLabel>
                              <select
                                value={card.action || 'modal'}
                                onChange={(e) =>
                                  updateCardAt(idx, {
                                    action: e.target.value as FooterContactCard['action'],
                                  })
                                }
                                className="w-full rounded-lg border border-[#0A1931]/15 bg-white px-3.5 py-2.5 text-sm text-[#0A1931]"
                              >
                                <option value="modal">Abrir janela de triagem rápida</option>
                                <option value="whatsapp">Abrir WhatsApp principal com mensagem pronta</option>
                                <option value="page">Ir para página /contato</option>
                                <option value="url">Abrir link personalizado (URL externa)</option>
                              </select>
                            </div>
                          </div>

                          {card.action === 'url' && (
                            <TextInput
                              label="Link personalizado do botão (URL)"
                              value={card.actionUrl || ''}
                              onChange={(v) => updateCardAt(idx, { actionUrl: v })}
                              placeholder="https://..."
                            />
                          )}

                          <div className="grid gap-3 md:grid-cols-2">
                            <div>
                              <FieldLabel>Onde este card aparece no rodapé</FieldLabel>
                              <select
                                value={card.location || 'col4'}
                                onChange={(e) =>
                                  updateCardAt(idx, {
                                    location: e.target.value as FooterCardLocation,
                                  })
                                }
                                className="w-full rounded-lg border border-[#0A1931]/15 bg-white px-3.5 py-2.5 text-sm text-[#0A1931]"
                              >
                                <option value="col4">Coluna 4 — Direita (Padrão)</option>
                                <option value="col1">Coluna 1 — Esquerda (Abaixo dos ícones)</option>
                                <option value="col2">Coluna 2 — Navegue</option>
                                <option value="col3">Coluna 3 — Proteção</option>
                                <option value="top-row">Topo do rodapé (Acima das colunas)</option>
                                <option value="bottom-row">Parte inferior (Acima do copyright)</option>
                              </select>
                            </div>
                            <div>
                              <FieldLabel>Tamanho do card</FieldLabel>
                              <select
                                value={card.size || 'normal'}
                                onChange={(e) =>
                                  updateCardAt(idx, {
                                    size: e.target.value as FooterCardSize,
                                  })
                                }
                                className="w-full rounded-lg border border-[#0A1931]/15 bg-white px-3.5 py-2.5 text-sm text-[#0A1931]"
                              >
                                <option value="compact">Compacto (Pequeno)</option>
                                <option value="normal">Padrão (Médio)</option>
                                <option value="large">Grande (Destaque)</option>
                              </select>
                            </div>
                          </div>
                        </div>
                      ))}

                      <button
                        type="button"
                        onClick={() => {
                          const newCard: FooterContactCard = {
                            id: `fc-${Date.now()}`,
                            label: 'Atendimento',
                            name: 'Novo Card',
                            logoUrl: '',
                            logoSizePx: 56,
                            hideNameWhenLogo: true,
                            role: 'Fale com nossa equipe',
                            buttonText: 'Entrar em contato',
                            action: 'modal',
                            actionUrl: '',
                            location: 'col4',
                            size: 'normal',
                          };
                          updateCards([...cards, newCard]);
                          notify('Novo card adicionado ao rodapé!');
                        }}
                        className="inline-flex w-fit items-center gap-1.5 rounded-lg bg-[#0A1931] px-4 py-2.5 font-ui text-xs font-bold text-[#F9F8F3] hover:bg-[#172e55]"
                      >
                        <Plus size={14} /> Adicionar novo card no rodapé
                      </button>
                    </div>
                  );
                })()}
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                <TextInput
                  label="Texto de Copyright (esquerda)"
                  value={content.footer.copyrightText}
                  onChange={(v) => patch('footer', { copyrightText: v })}
                />
                <TextInput
                  label="Texto legal / SUSEP (direita)"
                  value={content.footer.legalText}
                  onChange={(v) => patch('footer', { legalText: v })}
                />
              </div>
            </SectionCard>

            {/* Supabase DB and Backup sections removed from client-facing admin.
                Sync to Supabase still happens automatically in the background via loadSiteContent/saveSiteContent. */}
          </>
        )}
      </main>
    </div>
  );
}
