import { useEffect, useState } from "react";
import { Navigate, Link } from "react-router-dom";
import { Plus, Trash2, Save, LogOut, Check, ExternalLink } from "lucide-react";
import { api, formatApiError } from "../lib/api";
import { useAuth } from "../lib/auth";

const TABS = [
  { id: "services", label: "Serviços" },
  { id: "lengths", label: "Comprimentos" },
  { id: "site", label: "Studio" },
];

function uid() {
  return "id-" + Math.random().toString(36).slice(2, 10);
}

function Field({ label, value, onChange, multiline, placeholder, testId }) {
  const Cmp = multiline ? "textarea" : "input";
  return (
    <label className="block">
      <span className="text-[10px] uppercase tracking-[0.2em] text-[#9F8271] block mb-1.5">
        {label}
      </span>
      <Cmp
        value={value || ""}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        rows={multiline ? 3 : undefined}
        data-testid={testId}
        className="w-full px-4 py-2.5 rounded-xl border border-[#2A2725]/15 bg-[#F8F6F4] focus:outline-none focus:border-[#9F8271] transition-colors text-sm text-[#2A2725] font-light leading-relaxed"
      />
    </label>
  );
}

function ServiceEditor({ service, onChange, onRemove, gIdx, sIdx }) {
  const update = (k, v) => onChange({ ...service, [k]: v });
  return (
    <div
      className="p-5 rounded-2xl border border-[#2A2725]/10 bg-[#F8F6F4] space-y-3"
      data-testid={`service-editor-${gIdx}-${sIdx}`}
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        <Field
          label="Nome"
          value={service.name}
          onChange={(v) => update("name", v)}
          testId={`svc-name-${gIdx}-${sIdx}`}
        />
        <Field
          label="Subtítulo"
          value={service.subtitle}
          onChange={(v) => update("subtitle", v)}
          testId={`svc-subtitle-${gIdx}-${sIdx}`}
        />
      </div>
      <Field
        label="Descrição"
        value={service.description}
        onChange={(v) => update("description", v)}
        multiline
        testId={`svc-desc-${gIdx}-${sIdx}`}
      />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        <Field
          label="Preço (texto livre)"
          value={service.priceFrom}
          onChange={(v) => update("priceFrom", v)}
          placeholder="A partir de R$ 120"
          testId={`svc-price-${gIdx}-${sIdx}`}
        />
        <Field
          label="Observação (opcional)"
          value={service.note}
          onChange={(v) => update("note", v)}
          testId={`svc-note-${gIdx}-${sIdx}`}
        />
      </div>
      <button
        type="button"
        onClick={onRemove}
        className="text-xs uppercase tracking-[0.18em] text-red-700/80 hover:text-red-800 inline-flex items-center gap-2 mt-2"
        data-testid={`svc-remove-${gIdx}-${sIdx}`}
      >
        <Trash2 size={14} strokeWidth={1.5} /> Remover serviço
      </button>
    </div>
  );
}

function GroupEditor({ group, onChange, onRemove, idx }) {
  const update = (k, v) => onChange({ ...group, [k]: v });
  const updateService = (sIdx, newSvc) => {
    const services = group.services.map((s, i) => (i === sIdx ? newSvc : s));
    update("services", services);
  };
  const removeService = (sIdx) => {
    update(
      "services",
      group.services.filter((_, i) => i !== sIdx)
    );
  };
  const addService = () => {
    update("services", [
      ...group.services,
      {
        id: uid(),
        name: "Novo serviço",
        subtitle: "",
        description: "",
        priceFrom: "",
        note: "",
      },
    ]);
  };

  return (
    <section
      className="p-6 md:p-8 rounded-[1.5rem] bg-[#EFEBE6]/40 border border-[#2A2725]/10 space-y-5"
      data-testid={`group-editor-${idx}`}
    >
      <div className="flex items-start justify-between gap-4 flex-wrap">
        <h3 className="font-serif text-2xl font-light text-[#2A2725]">
          {group.title || "Sem título"}
        </h3>
        <button
          type="button"
          onClick={onRemove}
          className="text-xs uppercase tracking-[0.18em] text-red-700/80 hover:text-red-800 inline-flex items-center gap-2"
          data-testid={`group-remove-${idx}`}
        >
          <Trash2 size={14} strokeWidth={1.5} /> Remover grupo
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        <Field
          label="Título do grupo"
          value={group.title}
          onChange={(v) => update("title", v)}
          testId={`group-title-${idx}`}
        />
        <Field
          label="Sobretítulo (overline)"
          value={group.overline}
          onChange={(v) => update("overline", v)}
          testId={`group-overline-${idx}`}
        />
      </div>
      <Field
        label="Texto introdutório"
        value={group.intro}
        onChange={(v) => update("intro", v)}
        multiline
        testId={`group-intro-${idx}`}
      />

      <div className="space-y-3">
        {group.services.map((s, i) => (
          <ServiceEditor
            key={s.id || i}
            service={s}
            gIdx={idx}
            sIdx={i}
            onChange={(ns) => updateService(i, ns)}
            onRemove={() => removeService(i)}
          />
        ))}
        <button
          type="button"
          onClick={addService}
          className="w-full py-3 rounded-2xl border border-dashed border-[#9F8271]/50 text-[#9F8271] text-xs uppercase tracking-[0.18em] hover:bg-[#9F8271]/5 inline-flex items-center justify-center gap-2"
          data-testid={`group-add-service-${idx}`}
        >
          <Plus size={14} strokeWidth={1.8} /> Adicionar serviço
        </button>
      </div>
    </section>
  );
}

export default function AdminDashboard() {
  const { user, logout } = useAuth();
  const [content, setContent] = useState(null);
  const [tab, setTab] = useState("services");
  const [saving, setSaving] = useState(false);
  const [savedAt, setSavedAt] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    api
      .get("/content")
      .then((r) => setContent(r.data))
      .catch((e) => setError(formatApiError(e.response?.data?.detail) || e.message));
  }, []);

  if (user === null) return null;
  if (user === false) return <Navigate to="/admin/login" replace />;
  if (!content)
    return (
      <div className="min-h-screen flex items-center justify-center text-[#2A2725]/60">
        Carregando...
      </div>
    );

  const setSite = (site) => setContent({ ...content, site });
  const setGroups = (serviceGroups) => setContent({ ...content, serviceGroups });
  const setLengths = (hairLengths) => setContent({ ...content, hairLengths });

  const onSave = async () => {
    setSaving(true);
    setError("");
    try {
      const { data } = await api.put("/content", content);
      setContent(data);
      setSavedAt(new Date());
    } catch (e) {
      setError(formatApiError(e.response?.data?.detail) || e.message);
    }
    setSaving(false);
  };

  const addGroup = () =>
    setGroups([
      ...content.serviceGroups,
      {
        id: uid(),
        title: "Novo grupo",
        overline: "",
        intro: "",
        services: [],
      },
    ]);

  const addLength = () =>
    setLengths([...content.hairLengths, { name: "Novo", detail: "" }]);

  return (
    <div className="min-h-screen bg-[#F8F6F4]" data-testid="admin-dashboard">
      {/* Top bar */}
      <header className="sticky top-0 z-40 backdrop-blur-xl bg-[#F8F6F4]/85 border-b border-[#2A2725]/10">
        <div className="max-w-6xl mx-auto px-6 md:px-10 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-6">
            <span className="font-serif text-xl text-[#2A2725]">
              Viviane <span className="italic text-[#9F8271]">Almeida</span>
              <span className="ml-2 text-[10px] uppercase tracking-[0.2em] text-[#9F8271]">
                / Admin
              </span>
            </span>
            <Link
              to="/"
              target="_blank"
              className="hidden sm:inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.18em] text-[#2A2725]/70 hover:text-[#2A2725]"
              data-testid="admin-view-site"
            >
              <ExternalLink size={12} strokeWidth={1.8} /> Ver site
            </Link>
          </div>
          <div className="flex items-center gap-3">
            {savedAt && (
              <span className="hidden sm:inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.18em] text-emerald-700">
                <Check size={12} strokeWidth={2} /> Salvo {savedAt.toLocaleTimeString("pt-BR")}
              </span>
            )}
            <button
              onClick={onSave}
              disabled={saving}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#2A2725] text-[#F8F6F4] text-xs uppercase tracking-[0.18em] hover:bg-[#9F8271] transition-colors disabled:opacity-50"
              data-testid="admin-save-btn"
            >
              <Save size={14} strokeWidth={1.8} />
              {saving ? "Salvando..." : "Salvar tudo"}
            </button>
            <button
              onClick={logout}
              className="inline-flex items-center justify-center h-10 w-10 rounded-full border border-[#2A2725]/15 hover:border-[#2A2725]/40 text-[#2A2725]/70"
              data-testid="admin-logout-btn"
              aria-label="Sair"
            >
              <LogOut size={14} strokeWidth={1.8} />
            </button>
          </div>
        </div>

        {/* Tabs */}
        <div className="max-w-6xl mx-auto px-6 md:px-10 flex gap-1 overflow-x-auto">
          {TABS.map((t) => (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className={`px-4 py-3 text-xs uppercase tracking-[0.18em] border-b-2 transition-colors whitespace-nowrap ${
                tab === t.id
                  ? "border-[#2A2725] text-[#2A2725]"
                  : "border-transparent text-[#2A2725]/50 hover:text-[#2A2725]"
              }`}
              data-testid={`admin-tab-${t.id}`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-6 md:px-10 py-10">
        {error && (
          <p
            className="mb-6 text-sm text-red-700 bg-red-50 border border-red-200 rounded-xl px-4 py-3"
            data-testid="admin-error"
          >
            {error}
          </p>
        )}

        {/* SERVICES TAB */}
        {tab === "services" && (
          <div className="space-y-6">
            {content.serviceGroups.map((g, i) => (
              <GroupEditor
                key={g.id || i}
                group={g}
                idx={i}
                onChange={(ng) =>
                  setGroups(
                    content.serviceGroups.map((x, j) => (i === j ? ng : x))
                  )
                }
                onRemove={() =>
                  setGroups(content.serviceGroups.filter((_, j) => j !== i))
                }
              />
            ))}
            <button
              onClick={addGroup}
              className="w-full py-5 rounded-[1.5rem] border-2 border-dashed border-[#2A2725]/20 text-[#2A2725]/60 hover:border-[#9F8271] hover:text-[#9F8271] inline-flex items-center justify-center gap-2 text-sm uppercase tracking-[0.18em]"
              data-testid="admin-add-group"
            >
              <Plus size={16} strokeWidth={1.8} /> Adicionar grupo de serviços
            </button>
          </div>
        )}

        {/* HAIR LENGTHS TAB */}
        {tab === "lengths" && (
          <div className="space-y-3">
            {content.hairLengths.map((l, i) => (
              <div
                key={i}
                className="p-5 rounded-2xl border border-[#2A2725]/10 bg-[#EFEBE6]/40 grid grid-cols-1 md:grid-cols-[1fr_2fr_auto] gap-3 items-end"
                data-testid={`length-editor-${i}`}
              >
                <Field
                  label="Nome"
                  value={l.name}
                  onChange={(v) =>
                    setLengths(
                      content.hairLengths.map((x, j) =>
                        i === j ? { ...x, name: v } : x
                      )
                    )
                  }
                  testId={`length-name-${i}`}
                />
                <Field
                  label="Detalhe"
                  value={l.detail}
                  onChange={(v) =>
                    setLengths(
                      content.hairLengths.map((x, j) =>
                        i === j ? { ...x, detail: v } : x
                      )
                    )
                  }
                  testId={`length-detail-${i}`}
                />
                <button
                  onClick={() =>
                    setLengths(content.hairLengths.filter((_, j) => j !== i))
                  }
                  className="h-11 px-4 rounded-xl text-xs uppercase tracking-[0.18em] text-red-700/80 hover:bg-red-50 inline-flex items-center gap-2 justify-center"
                  data-testid={`length-remove-${i}`}
                >
                  <Trash2 size={14} strokeWidth={1.5} />
                </button>
              </div>
            ))}
            <button
              onClick={addLength}
              className="w-full py-4 rounded-2xl border-2 border-dashed border-[#2A2725]/20 text-[#2A2725]/60 hover:border-[#9F8271] hover:text-[#9F8271] inline-flex items-center justify-center gap-2 text-sm uppercase tracking-[0.18em]"
              data-testid="admin-add-length"
            >
              <Plus size={16} strokeWidth={1.8} /> Adicionar comprimento
            </button>
          </div>
        )}

        {/* SITE TAB */}
        {tab === "site" && (
          <div className="space-y-6 max-w-3xl">
            <section
              className="p-6 md:p-8 rounded-[1.5rem] bg-[#EFEBE6]/40 border border-[#2A2725]/10 space-y-4"
              data-testid="site-info-editor"
            >
              <h3 className="font-serif text-2xl font-light text-[#2A2725]">
                Identidade
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <Field
                  label="Nome"
                  value={content.site.name}
                  onChange={(v) => setSite({ ...content.site, name: v })}
                  testId="site-name"
                />
                <Field
                  label="Tagline"
                  value={content.site.tagline}
                  onChange={(v) => setSite({ ...content.site, tagline: v })}
                  testId="site-tagline"
                />
              </div>
              <Field
                label="Título sobre / hero do bloco 'Sobre'"
                value={content.site.aboutTitle}
                onChange={(v) => setSite({ ...content.site, aboutTitle: v })}
                multiline
                testId="site-about-title"
              />
              <Field
                label="Texto biográfico"
                value={content.site.aboutBody}
                onChange={(v) => setSite({ ...content.site, aboutBody: v })}
                multiline
                testId="site-about-body"
              />
            </section>

            <section
              className="p-6 md:p-8 rounded-[1.5rem] bg-[#EFEBE6]/40 border border-[#2A2725]/10 space-y-4"
              data-testid="contact-info-editor"
            >
              <h3 className="font-serif text-2xl font-light text-[#2A2725]">
                Contato
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <Field
                  label="WhatsApp (somente números, com DDI)"
                  value={content.site.phoneDigits}
                  onChange={(v) =>
                    setSite({ ...content.site, phoneDigits: v.replace(/\D/g, "") })
                  }
                  placeholder="5511975501809"
                  testId="site-phone-digits"
                />
                <Field
                  label="WhatsApp (formato exibido)"
                  value={content.site.phoneDisplay}
                  onChange={(v) =>
                    setSite({ ...content.site, phoneDisplay: v })
                  }
                  placeholder="11 97550-1809"
                  testId="site-phone-display"
                />
                <Field
                  label="Instagram (@usuário)"
                  value={content.site.instagramHandle}
                  onChange={(v) =>
                    setSite({ ...content.site, instagramHandle: v })
                  }
                  testId="site-instagram-handle"
                />
                <Field
                  label="Instagram URL"
                  value={content.site.instagramUrl}
                  onChange={(v) =>
                    setSite({ ...content.site, instagramUrl: v })
                  }
                  testId="site-instagram-url"
                />
                <Field
                  label="E-mail"
                  value={content.site.email}
                  onChange={(v) => setSite({ ...content.site, email: v })}
                  testId="site-email"
                />
                <Field
                  label="Endereço"
                  value={content.site.addressStreet}
                  onChange={(v) =>
                    setSite({ ...content.site, addressStreet: v })
                  }
                  testId="site-address"
                />
              </div>
            </section>
          </div>
        )}
      </main>
    </div>
  );
}
