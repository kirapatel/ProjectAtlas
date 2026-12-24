import { SyntheticEvent, useEffect, useMemo, useState } from "react";

type IconName =
  | "grid"
  | "components"
  | "tokens"
  | "docs"
  | "governance"
  | "analytics"
  | "search"
  | "bell"
  | "chevron"
  | "arrow"
  | "sparkles"
  | "plus"
  | "check"
  | "clock"
  | "users"
  | "layers"
  | "trend"
  | "more"
  | "send"
  | "close";

function Icon({ name, className = "h-5 w-5" }: { name: IconName; className?: string }) {
  const paths: Record<IconName, React.ReactNode> = {
    grid: (
      <>
        <rect x="3" y="3" width="7" height="7" rx="2" />
        <rect x="14" y="3" width="7" height="7" rx="2" />
        <rect x="3" y="14" width="7" height="7" rx="2" />
        <rect x="14" y="14" width="7" height="7" rx="2" />
      </>
    ),
    components: (
      <>
        <path d="m12 3 7 4-7 4-7-4 7-4Z" />
        <path d="m5 12 7 4 7-4" />
        <path d="m5 17 7 4 7-4" />
      </>
    ),
    tokens: (
      <>
        <circle cx="8" cy="8" r="5" />
        <circle cx="16" cy="16" r="5" />
      </>
    ),
    docs: (
      <>
        <path d="M5 3h10l4 4v14H5V3Z" />
        <path d="M15 3v5h4M8 12h8M8 16h6" />
      </>
    ),
    governance: (
      <>
        <path d="M12 3 20 6v5c0 5.2-3.4 8.6-8 10-4.6-1.4-8-4.8-8-10V6l8-3Z" />
        <path d="m9 12 2 2 4-4" />
      </>
    ),
    analytics: (
      <>
        <path d="M4 20V10M10 20V4M16 20v-7M22 20H2" />
      </>
    ),
    search: <><circle cx="11" cy="11" r="7" /><path d="m20 20-4-4" /></>,
    bell: (
      <>
        <path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9ZM10 21h4" />
      </>
    ),
    chevron: <path d="m9 18 6-6-6-6" />,
    arrow: <path d="m5 12 14 0m-5-5 5 5-5 5" />,
    sparkles: (
      <>
        <path d="m12 3 1.1 3.2L16 8l-2.9 1.8L12 13l-1.1-3.2L8 8l2.9-1.8L12 3Z" />
        <path d="m5 14 .8 2.2L8 17l-2.2.8L5 20l-.8-2.2L2 17l2.2-.8L5 14ZM19 12l.7 1.3L21 14l-1.3.7L19 16l-.7-1.3L17 14l1.3-.7L19 12Z" />
      </>
    ),
    plus: <path d="M12 5v14M5 12h14" />,
    check: <path d="m5 12 4 4L19 6" />,
    clock: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>,
    users: <><path d="M16 20v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M9 10a4 4 0 1 0 0-8" /><path d="M17 11a4 4 0 0 0 0-8M22 20v-2a4 4 0 0 0-3-3.9" /></>,
    layers: <><path d="m12 2 9 5-9 5-9-5 9-5Z" /><path d="m3 12 9 5 9-5M3 17l9 5 9-5" /></>,
    trend: <><path d="m3 17 6-6 4 4 8-8" /><path d="M15 7h6v6" /></>,
    more: <><circle cx="5" cy="12" r="1" fill="currentColor" stroke="none" /><circle cx="12" cy="12" r="1" fill="currentColor" stroke="none" /><circle cx="19" cy="12" r="1" fill="currentColor" stroke="none" /></>,
    send: <><path d="m22 2-7 20-4-9-9-4 20-7Z" /><path d="M22 2 11 13" /></>,
    close: <path d="m6 6 12 12M18 6 6 18" />,
  };

  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {paths[name]}
    </svg>
  );
}

const navItems: { label: string; icon: IconName }[] = [
  { label: "Dashboard", icon: "grid" },
  { label: "Components", icon: "components" },
  { label: "Design Tokens", icon: "tokens" },
  { label: "Documentation", icon: "docs" },
  { label: "Governance", icon: "governance" },
  { label: "Analytics", icon: "analytics" },
];

const recent = [
  { name: "Primary Button", category: "Actions", version: "v3.4.0", updated: "2h ago", type: "button" },
  { name: "Text Input", category: "Forms", version: "v2.8.1", updated: "Yesterday", type: "input" },
  { name: "Global Navigation", category: "Navigation", version: "v4.1.0", updated: "2d ago", type: "nav" },
  { name: "Product Card", category: "Data Display", version: "v1.9.2", updated: "3d ago", type: "card" },
];

const catalogue = [
  { name: "Button", category: "Actions", status: "Stable", version: "3.4.0", initials: "Bt", color: "bg-blue-50 text-blue-600" },
  { name: "Text Input", category: "Forms", status: "Stable", version: "2.8.1", initials: "In", color: "bg-violet-50 text-violet-600" },
  { name: "Data Table", category: "Data Display", status: "Stable", version: "2.2.0", initials: "Tb", color: "bg-cyan-50 text-cyan-700" },
  { name: "Side Navigation", category: "Navigation", status: "Beta", version: "1.6.0", initials: "Nv", color: "bg-indigo-50 text-indigo-600" },
  { name: "Modal", category: "Feedback", status: "Stable", version: "3.0.2", initials: "Md", color: "bg-amber-50 text-amber-700" },
  { name: "Date Picker", category: "Forms", status: "Review", version: "0.9.4", initials: "Dp", color: "bg-rose-50 text-rose-600" },
];

const pageDetails: Record<string, { title: string; subtitle: string; crumb: string }> = {
  Dashboard: { title: "Design System Overview", subtitle: "Discover, manage and reuse approved components across products.", crumb: "Overview" },
  Components: { title: "Component Catalogue", subtitle: "Browse, evaluate and implement approved interface components.", crumb: "Components" },
  "Design Tokens": { title: "Design Tokens", subtitle: "The shared visual foundations powering every Atlas product.", crumb: "Foundations" },
  Documentation: { title: "Documentation", subtitle: "Guidance, patterns and standards for building consistent experiences.", crumb: "Documentation" },
  Governance: { title: "Governance & Reviews", subtitle: "Review component proposals and maintain library quality.", crumb: "Governance" },
  Analytics: { title: "Adoption Analytics", subtitle: "Measure component adoption, reuse and discovery across products.", crumb: "Analytics" },
};

const docs = [
  { title: "Getting started with Atlas", section: "Foundations", description: "Install the library, connect design assets and ship your first interface.", time: "6 min read" },
  { title: "Component contribution guide", section: "Contribution", description: "Standards and workflow for proposing a new shared component.", time: "9 min read" },
  { title: "Accessibility standards", section: "Guidelines", description: "Build inclusive experiences that meet WCAG 2.2 AA requirements.", time: "12 min read" },
  { title: "Using design tokens", section: "Foundations", description: "Apply semantic colour, typography and spacing tokens consistently.", time: "7 min read" },
  { title: "Content design principles", section: "Guidelines", description: "Write clear, concise product copy for enterprise workflows.", time: "5 min read" },
  { title: "Release and migration policy", section: "Engineering", description: "Versioning, deprecations and safe component migration practices.", time: "8 min read" },
];

type ComponentItem = (typeof catalogue)[number] & {
  id?: number;
  description?: string;
  owner?: string;
  usage_guidelines?: string;
  code_example?: string;
  accessibility_guidelines?: string;
};
type BackendComponent = {
  id: number;
  name: string;
  description: string;
  category: string;
  version: string;
  owner: string;
  status: string;
  usage_guidelines: string;
  code_example: string;
  accessibility_guidelines: string;
};
type DesignToken = {
  id: number;
  name: string;
  category: string;
  value: string;
  description: string;
};

const componentInformation: Record<string, { description: string; owner: string; guidelines: string[]; code: string; preview: string }> = {
  Button: {
    description: "Triggers an action or event, such as submitting a form, opening a dialog or moving to the next step.",
    owner: "Core Experience",
    guidelines: ["Use one primary action per task area.", "Write concise, action-led labels.", "Preserve a 44px minimum interactive target."],
    code: '<Button variant="primary" size="medium">\n  Save changes\n</Button>',
    preview: "button",
  },
  "Primary Button": {
    description: "The highest-emphasis action used to advance or complete a key user task.",
    owner: "Core Experience",
    guidelines: ["Use only once within a focused task area.", "Use a verb-led label that predicts the outcome.", "Never rely on colour alone to communicate state."],
    code: '<Button variant="primary">\n  Continue\n</Button>',
    preview: "button",
  },
  "Text Input": {
    description: "Allows users to enter and edit a single line of text, with support for labels, help text and validation.",
    owner: "Forms & Validation",
    guidelines: ["Always provide a persistent visible label.", "Show validation near the field after interaction.", "Use helper text only when it adds meaningful context."],
    code: '<TextInput\n  label="Email address"\n  type="email"\n  placeholder="name@company.com"\n/>',
    preview: "input",
  },
  "Data Table": {
    description: "Organises structured data into rows and columns for efficient scanning, comparison and analysis.",
    owner: "Data Experiences",
    guidelines: ["Use clear, concise column headings.", "Right-align numeric values for comparison.", "Provide sorting only where it supports a real task."],
    code: '<DataTable\n  columns={columns}\n  rows={results}\n  sortable\n/>',
    preview: "table",
  },
  "Side Navigation": {
    description: "Provides persistent navigation between primary destinations within a product or workspace.",
    owner: "Navigation Systems",
    guidelines: ["Keep labels short and mutually exclusive.", "Show one clearly selected destination.", "Group related destinations under meaningful headings."],
    code: '<SideNavigation\n  items={navigationItems}\n  activeId="components"\n/>',
    preview: "nav",
  },
  "Global Navigation": {
    description: "Connects users to the highest-level destinations and utilities available across the product suite.",
    owner: "Navigation Systems",
    guidelines: ["Reserve for product-level destinations.", "Keep utility actions visually distinct.", "Maintain the current location indicator."],
    code: '<GlobalNavigation\n  product="Atlas"\n  items={primaryLinks}\n/>',
    preview: "nav",
  },
  Modal: {
    description: "Focuses attention on a required decision or task without navigating away from the current context.",
    owner: "Core Experience",
    guidelines: ["Use only for focused, interruptive tasks.", "Provide a clear title and close action.", "Return focus to the invoking control when closed."],
    code: '<Modal open={isOpen} onClose={closeModal}\n  title="Archive component">\n  <ArchiveConfirmation />\n</Modal>',
    preview: "modal",
  },
  "Date Picker": {
    description: "Enables users to select a single date or date range from a calendar or by direct text entry.",
    owner: "Forms & Validation",
    guidelines: ["Allow keyboard entry for known dates.", "Use the locale-appropriate date format.", "Do not disable dates without explaining why."],
    code: '<DatePicker\n  label="Start date"\n  value={startDate}\n  onChange={setStartDate}\n/>',
    preview: "date",
  },
  "Product Card": {
    description: "Summarises a product, service or resource with supporting metadata and a clear next action.",
    owner: "Commerce Patterns",
    guidelines: ["Keep the whole card focused on one destination.", "Use consistent image ratios across a collection.", "Show only metadata needed for comparison."],
    code: '<ProductCard\n  title="Atlas Enterprise"\n  description="Design at scale"\n  href="/products/atlas"\n/>',
    preview: "card",
  },
};

function getComponentInformation(item: ComponentItem) {
  const fallback = {
    description: `${item.name} component`,
    owner: "Design System Team",
    guidelines: ["Follow the design system usage guidelines."],
    code: "",
  };

  const staticInfo = componentInformation[item.name] ?? fallback;

  const backendGuidelines = item.usage_guidelines
    ?.split(/\r?\n/)
    .filter((line) => line.trim());

  return {
    ...item,
    ...staticInfo,
    description: item.description || staticInfo.description,
    owner: item.owner || staticInfo.owner,
    guidelines: backendGuidelines?.length
      ? backendGuidelines
      : staticInfo.guidelines,
    code: item.code_example || staticInfo.code,
    accessibilityGuidelines: item.accessibility_guidelines || "",
    version: item.version.replace(/^v/, ""),
  };
}
type ComponentDetail = ReturnType<typeof getComponentInformation>;

function ComponentDetailView({ component, onBack }: { component: ComponentDetail; onBack: () => void }) {
  return (
    <div className="space-y-5">
      <div className="flex items-center">
        <button onClick={onBack} className="flex h-9 items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 text-[11px] font-semibold text-slate-600 transition hover:border-slate-300 hover:bg-slate-50">
          <Icon name="arrow" className="h-3.5 w-3.5 rotate-180" /> Back to catalogue
        </button>
        <span className="ml-4 text-[10px] text-slate-400">Components <span className="mx-1.5">/</span> {component.name}</span>
      </div>
      <section className="overflow-hidden rounded-xl border border-slate-200 bg-white">
        <div className="flex items-start border-b border-slate-100 p-6">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-sm font-bold text-blue-600">{component.name.slice(0, 2)}</div>
          <div className="ml-4">
            <div className="flex items-center gap-2.5"><h2 className="text-xl font-bold tracking-tight text-[#101a33]">{component.name}</h2><StatusPill status={component.status ?? "Stable"} /></div>
            <p className="mt-2 max-w-2xl text-[12px] leading-5 text-slate-500">{component.description}</p>
          </div>
          <div className="ml-auto flex gap-8 rounded-lg bg-slate-50 px-5 py-3">
            <div><div className="text-[9px] font-bold uppercase tracking-wide text-slate-400">Category</div><div className="mt-1 text-[11px] font-semibold text-slate-700">{component.category}</div></div>
            <div><div className="text-[9px] font-bold uppercase tracking-wide text-slate-400">Version</div><div className="mt-1 font-mono text-[11px] font-semibold text-slate-700">v{component.version}</div></div>
            <div><div className="text-[9px] font-bold uppercase tracking-wide text-slate-400">Owner</div><div className="mt-1 text-[11px] font-semibold text-slate-700">{component.owner}</div></div>
          </div>
        </div>
        <div className="grid grid-cols-[1.25fr_.75fr] gap-0">
          <div className="border-r border-slate-100 p-6">
            <div className="mb-4 flex items-center"><div><h3 className="text-sm font-bold text-slate-800">Design preview</h3><p className="mt-1 text-[10px] text-slate-400">Default interactive appearance</p></div><span className="ml-auto rounded-md bg-slate-100 px-2 py-1 text-[9px] font-semibold text-slate-500">Desktop</span></div>
            <div className="flex min-h-[260px] items-center justify-center rounded-xl border border-slate-200 bg-[#f7f9fc] p-8">
              {component.preview === "button" && <div className="flex gap-3"><button className="rounded-lg bg-blue-600 px-5 py-2.5 text-xs font-semibold text-white shadow-sm">Continue</button><button className="rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-xs font-semibold text-slate-700">Cancel</button></div>}
              {component.preview === "input" && <div className="w-full max-w-sm"><label className="mb-2 block text-[11px] font-semibold text-slate-700">Email address</label><input defaultValue="name@company.com" className="h-11 w-full rounded-lg border border-blue-500 bg-white px-3 text-xs text-slate-600 shadow-[0_0_0_3px_rgba(59,130,246,.1)] outline-none" /><p className="mt-2 text-[10px] text-slate-400">We’ll use this for account notifications.</p></div>}
              {component.preview === "nav" && <div className="w-full max-w-md overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm"><div className="flex h-12 items-center border-b border-slate-100 px-4"><span className="h-6 w-6 rounded bg-blue-600" /><span className="ml-2 text-[10px] font-bold">Atlas</span><div className="ml-auto flex gap-5 text-[9px] font-semibold text-slate-500"><span className="text-blue-600">Overview</span><span>Library</span><span>Guidelines</span></div></div><div className="h-24 bg-slate-50 p-4"><div className="h-2 w-24 rounded bg-slate-200" /></div></div>}
              {component.preview === "table" && <div className="w-full max-w-lg overflow-hidden rounded-lg border border-slate-200 bg-white"><div className="grid grid-cols-3 bg-slate-50 px-4 py-3 text-[9px] font-bold text-slate-500"><span>Component</span><span>Status</span><span>Usage</span></div>{[["Button", "Stable", "94%"], ["Modal", "Stable", "74%"], ["Date Picker", "Review", "42%"]].map((row) => <div key={row[0]} className="grid grid-cols-3 border-t border-slate-100 px-4 py-3 text-[9px] text-slate-600"><span className="font-semibold">{row[0]}</span><span>{row[1]}</span><span>{row[2]}</span></div>)}</div>}
              {component.preview === "modal" && <div className="w-full max-w-sm rounded-xl border border-slate-200 bg-white p-5 shadow-xl"><h4 className="text-sm font-bold">Archive component?</h4><p className="mt-2 text-[10px] leading-4 text-slate-500">This component will no longer be available for new projects.</p><div className="mt-5 flex justify-end gap-2"><button className="rounded-lg border border-slate-200 px-3 py-2 text-[10px] font-semibold">Cancel</button><button className="rounded-lg bg-blue-600 px-3 py-2 text-[10px] font-semibold text-white">Archive</button></div></div>}
              {component.preview === "date" && <div className="w-full max-w-xs rounded-xl border border-slate-200 bg-white p-4 shadow-sm"><div className="flex items-center text-[11px] font-bold"><Icon name="chevron" className="h-3 w-3 rotate-180" /><span className="mx-auto">April 2025</span><Icon name="chevron" className="h-3 w-3" /></div><div className="mt-4 grid grid-cols-7 gap-1 text-center text-[9px]">{["S","M","T","W","T","F","S",..."123456789101112131415161718192021".match(/1[0-9]|2[0-1]|[1-9]/g)!].map((day, i) => <span key={`${day}-${i}`} className={`flex h-6 items-center justify-center rounded ${day === "15" ? "bg-blue-600 text-white" : "text-slate-500"}`}>{day}</span>)}</div></div>}
              {component.preview === "card" && <div className="w-full max-w-sm overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm"><div className="h-28 bg-gradient-to-br from-blue-100 to-indigo-200" /><div className="p-4"><h4 className="text-xs font-bold">{component.name}</h4><p className="mt-2 text-[10px] leading-4 text-slate-500">{component.description.slice(0, 80)}...</p><button className="mt-4 text-[10px] font-bold text-blue-600">Learn more</button></div></div>}
            </div>
          </div>
          <div className="p-6">
            <h3 className="text-sm font-bold text-slate-800">Usage guidelines</h3>
            <div className="mt-4 space-y-3">{component.guidelines.map((guideline) => <div key={guideline} className="flex gap-3 text-[10px] leading-4 text-slate-600"><span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-emerald-50 text-emerald-600"><Icon name="check" className="h-2.5 w-2.5" /></span>{guideline}</div>)}</div>
              {component.accessibilityGuidelines && (
  <div className="mt-7 border-t border-slate-100 pt-6">
    <h3 className="text-sm font-bold text-slate-800">
      Accessibility guidelines
    </h3>
    <p className="mt-3 whitespace-pre-line text-[10px] leading-5 text-slate-600">
      {component.accessibilityGuidelines}
    </p>
  </div>
)}
            <div className="mt-7 border-t border-slate-100 pt-6"><div className="flex items-center"><h3 className="text-sm font-bold text-slate-800">Code example</h3><span className="ml-auto text-[9px] text-slate-400">React</span></div><pre className="mt-4 overflow-x-auto rounded-lg bg-[#0d1b3c] p-4 text-[10px] leading-5 text-blue-100"><code>{component.code}</code></pre></div>
          </div>
        </div>
      </section>
    </div>
  );
}

function StatusPill({ status }: { status: string }) {
  const style = status === "Approved" || status === "Stable" ? "bg-emerald-50 text-emerald-700" : status === "Changes requested" ? "bg-rose-50 text-rose-700" : status === "In review" || status === "Beta" ? "bg-blue-50 text-blue-700" : "bg-amber-50 text-amber-700";
  return <span className={`inline-flex items-center rounded-full px-2.5 py-1 text-[9px] font-bold ${style}`}><span className="mr-1.5 h-1.5 w-1.5 rounded-full bg-current opacity-70" />{status}</span>;
}

function WorkspacePage({page,
  components,
  designTokens,
  search,
  setSearch,
  category,
  setCategory,
  onNew,
  selectedComponent,
  onOpenComponent,
  onBack,
}: {
    page: string;
  components: ComponentItem[];
  designTokens: DesignToken[];
  search: string;
  setSearch: (value: string) => void;
  category: string;
  setCategory: (value: string) => void;
  onNew: () => void;
  selectedComponent: ComponentDetail | null;
  onOpenComponent: (item: ComponentItem) => void;
  onBack: () => void;
}) {
  const visible = components.filter((item) => (category === "All" || item.category === category) && `${item.name} ${item.category}`.toLowerCase().includes(search.toLowerCase()));

  if (page === "Components") {
    if (selectedComponent) return <ComponentDetailView component={selectedComponent} onBack={onBack} />;
    return (
      <section className="rounded-xl border border-slate-200 bg-white">
        <div className="flex items-center gap-3 border-b border-slate-100 p-5">
          <div className="relative max-w-md flex-1"><Icon name="search" className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" /><input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search all components..." className="h-10 w-full rounded-lg border border-slate-200 bg-slate-50 pl-10 pr-3 text-xs outline-none focus:border-blue-400 focus:bg-white" /></div>
          <select value={category} onChange={(e) => setCategory(e.target.value)} className="h-10 rounded-lg border border-slate-200 bg-white px-3 text-[11px] font-semibold text-slate-600 outline-none">
            {["All", "Actions", "Forms", "Data Display", "Navigation", "Feedback"].map((item) => <option key={item}>{item}</option>)}
          </select>
          <span className="ml-auto text-[10px] text-slate-400">{visible.length} components</span>
          <button onClick={onNew} className="flex h-10 items-center gap-2 rounded-lg bg-blue-600 px-4 text-xs font-semibold text-white hover:bg-blue-700"><Icon name="plus" className="h-4 w-4" /> New component</button>
        </div>
        <div className="grid grid-cols-3 gap-px bg-slate-100">
          {visible.map((item) => (
            <button key={item.name} onClick={() => onOpenComponent(item)} className="group bg-white p-5 text-left transition hover:bg-slate-50">
              <div className={`mb-5 flex h-24 items-center justify-center rounded-lg ${item.color.split(" ")[0]}`}><div className={`flex h-12 w-12 items-center justify-center rounded-xl bg-white text-sm font-bold shadow-sm ${item.color.split(" ")[1]}`}>{item.initials}</div></div>
              <div className="flex items-start"><div><h3 className="text-xs font-bold text-slate-800">{item.name}</h3><p className="mt-1 text-[10px] text-slate-400">{item.category} · v{item.version}</p></div><div className="ml-auto"><StatusPill status={item.status} /></div></div>
              <div className="mt-4 flex items-center border-t border-slate-100 pt-3 text-[9px] font-semibold text-blue-600 opacity-0 transition group-hover:opacity-100">Open component <Icon name="arrow" className="ml-auto h-3 w-3" /></div>
            </button>
          ))}
          {visible.length === 0 && <div className="col-span-3 bg-white py-20 text-center text-xs text-slate-400">No components match this search.</div>}
        </div>
      </section>
    );
  }


if (page === "Design Tokens") {
  const colors = designTokens.filter(
    (token) => token.category === "Colors"
  );

  const spacingTokens = designTokens.filter(
    (token) => token.category === "Spacing"
  );

  const otherTokens = designTokens.filter(
    (token) => token.category !== "Colors" && token.category !== "Spacing"
  );

  return (
    <div className="space-y-5">
      <section className="rounded-xl border border-slate-200 bg-white p-6">
        <div className="mb-5 flex items-center">
          <div>
            <h2 className="text-sm font-bold">Colour tokens</h2>
            <p className="mt-1 text-[11px] text-slate-400">
              Semantic palette for product interfaces
            </p>
          </div>
          <span className="ml-auto rounded-md bg-blue-50 px-2 py-1 font-mono text-[9px] text-blue-600">
            {colors.length} tokens
          </span>
        </div>

        <div className="grid grid-cols-6 gap-3">
          {colors.map((token) => (
            <button
              key={token.id}
              onClick={() => navigator.clipboard?.writeText(token.value)}
              className="overflow-hidden rounded-lg border border-slate-200 text-left hover:shadow-md"
            >
              <div className="h-20" style={{ backgroundColor: token.value }} />
              <div className="p-3">
                <div className="text-[10px] font-bold text-slate-700">
                  {token.name}
                </div>
                <div className="mt-1 font-mono text-[9px] text-slate-400">
                  {token.value}
                </div>
              </div>
            </button>
          ))}
        </div>
      </section>

      <div className="grid grid-cols-2 gap-5">
        <section className="rounded-xl border border-slate-200 bg-white p-6">
          <h2 className="text-sm font-bold">Typography</h2>
          <p className="mt-1 text-[11px] text-slate-400">
            Inter · Product type scale
          </p>

          <div className="mt-5 divide-y divide-slate-100">
            {[
              ["Display / 32", "Design at enterprise scale", "text-[28px] font-bold"],
              ["Heading / 24", "Design system foundations", "text-[22px] font-bold"],
              ["Title / 16", "Component guidance", "text-[16px] font-semibold"],
              ["Body / 14", "Clear and accessible product content.", "text-[13px]"]
            ].map(([label, sample, style]) => (
              <div key={label} className="flex items-center gap-5 py-4 first:pt-0">
                <span className="w-24 text-[9px] font-semibold text-slate-400">
                  {label}
                </span>
                <span className={style}>{sample}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-xl border border-slate-200 bg-white p-6">
          <h2 className="text-sm font-bold">Spacing scale</h2>
          <p className="mt-1 text-[11px] text-slate-400">
            Database-defined spacing tokens
          </p>

          <div className="mt-6 space-y-4">
            {spacingTokens.map((token) => (
              <div key={token.id} className="flex items-center gap-4">
                <span className="w-28 font-mono text-[9px] text-slate-500">
                  {token.name}
                </span>
                <div
                  className="h-3 rounded-sm bg-blue-500"
                  style={{ width: `calc(${token.value} * 3)` }}
                />
                <span className="text-[9px] text-slate-400">
                  {token.value}
                </span>
              </div>
            ))}
          </div>
        </section>
      </div>

      {otherTokens.length > 0 && (
        <section className="rounded-xl border border-slate-200 bg-white p-6">
          <h2 className="text-sm font-bold">Other design tokens</h2>
          <div className="mt-4 grid grid-cols-3 gap-4">
            {otherTokens.map((token) => (
              <div key={token.id} className="rounded-lg border border-slate-100 p-4">
                <p className="text-[10px] font-bold text-slate-700">
                  {token.name}
                </p>
                <p className="mt-2 font-mono text-sm text-blue-600">
                  {token.value}
                </p>
                <p className="mt-1 text-[10px] text-slate-400">
                  {token.description}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}


  if (page === "Documentation") {
    const visibleDocs = docs.filter((item) => `${item.title} ${item.section} ${item.description}`.toLowerCase().includes(search.toLowerCase()));
    return (
      <div className="grid grid-cols-[220px_1fr] gap-5">
        <aside className="h-fit rounded-xl border border-slate-200 bg-white p-4"><p className="px-2 text-[9px] font-bold uppercase tracking-wider text-slate-400">Browse topics</p>{["All documentation", "Foundations", "Components", "Guidelines", "Engineering", "Contribution"].map((item, i) => <button key={item} className={`mt-1 flex w-full items-center rounded-lg px-3 py-2.5 text-[11px] font-medium ${i === 0 ? "bg-blue-50 text-blue-700" : "text-slate-500 hover:bg-slate-50"}`}>{item}<Icon name="chevron" className="ml-auto h-3 w-3" /></button>)}</aside>
        <section className="rounded-xl border border-slate-200 bg-white"><div className="border-b border-slate-100 p-5"><div className="relative"><Icon name="search" className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" /><input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search documentation, guidelines and patterns..." className="h-11 w-full rounded-lg border border-slate-200 bg-slate-50 pl-10 text-xs outline-none focus:border-blue-400 focus:bg-white" /></div></div><div className="grid grid-cols-2 gap-px bg-slate-100">{visibleDocs.map((doc) => <button key={doc.title} className="group bg-white p-5 text-left hover:bg-slate-50"><div className="mb-4 flex h-9 w-9 items-center justify-center rounded-lg bg-blue-50 text-blue-600"><Icon name="docs" className="h-4 w-4" /></div><span className="text-[9px] font-bold uppercase tracking-wide text-blue-600">{doc.section}</span><h3 className="mt-2 text-xs font-bold">{doc.title}</h3><p className="mt-2 text-[10px] leading-4 text-slate-500">{doc.description}</p><div className="mt-4 flex items-center text-[9px] text-slate-400">{doc.time}<Icon name="arrow" className="ml-auto h-3 w-3 text-blue-500 opacity-0 group-hover:opacity-100" /></div></button>)}</div></section>
      </div>
    );
  }
const openRequests = components.filter(
  (item) => item.status === "Review"
).length;

const publishedComponents = components.filter(
  (item) => item.status === "Stable"
).length;

const rejectedComponents = components.filter(
  (item) => item.status === "Rejected"
).length;
  if (page === "Governance") {
      const openRequests = components.filter(
  (item) => item.status === "Review"
).length;

const publishedComponents = components.filter(
  (item) => item.status === "Stable"
).length;

const rejectedComponents = components.filter(
  (item) => item.status === "Rejected"
).length;
    const reviews: [
  string,
  string,
  string,
  string,
  string,
  string,
  number | undefined
][] = components
  .filter((item) => item.status === "Review")
  .map((item) => [
    item.name,
    item.category,
    item.owner || "Atlas Design System Team",
    "New component proposal",
    "In review",
    "Awaiting review",
    item.id,
  ]);
    async function updateReviewStatus(
  componentId: number | undefined,
  status: "Published" | "Rejected"
) {
  if (!componentId) return;

  try {
    await fetch("http://127.0.0.1:8000/api/csrf/", {
      credentials: "include",
    });

    const csrfToken = document.cookie
      .split("; ")
      .find((row) => row.startsWith("csrftoken="))
      ?.split("=")[1];

    if (!csrfToken) {
      throw new Error("CSRF token not found. Please refresh the page.");
    }

    const response = await fetch(
      `http://127.0.0.1:8000/api/components/${componentId}/`,
      {
        method: "PATCH",
        credentials: "include",
        headers: {
          "Content-Type": "application/json",
          "X-CSRFToken": decodeURIComponent(csrfToken),
        },
        body: JSON.stringify({ status }),
      }
    );

    if (!response.ok) {
      throw new Error("Unable to update component. Check your admin permissions.");
    }

    window.location.reload();
  } catch (error) {
    alert(error instanceof Error ? error.message : "Something went wrong.");
  }
}
    return (
      <div className="space-y-5">
       <div className="grid grid-cols-4 gap-4">
  {[
    [String(openRequests), "Open requests", "clock"],
    [String(rejectedComponents), "Rejected", "governance"],
    [String(publishedComponents), "Published", "check"],
    [String(components.length), "Total components", "trend"],
  ].map(([value, label, icon]) => (
    <div key={label} className="rounded-xl border border-slate-200 bg-white p-5">
      <div className="flex items-center">
        <div>
          <div className="text-2xl font-bold">{value}</div>
          <div className="mt-1 text-[10px] font-semibold text-slate-500">{label}</div>
        </div>
        <div className="ml-auto flex h-9 w-9 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
          <Icon name={icon as IconName} className="h-4 w-4" />
        </div>
      </div>
    </div>
  ))}
</div>
        <section className="overflow-hidden rounded-xl border border-slate-200 bg-white"><div className="flex items-center border-b border-slate-100 p-5"><div><h2 className="text-sm font-bold">Approval requests</h2><p className="mt-1 text-[10px] text-slate-400">Components awaiting design and engineering review</p></div><div className="ml-auto flex rounded-lg bg-slate-100 p-1">{["All", "Assigned to me", "Completed"].map((tab, i) => <button key={tab} className={`rounded-md px-3 py-1.5 text-[9px] font-semibold ${i === 0 ? "bg-white text-blue-600 shadow-sm" : "text-slate-500"}`}>{tab}</button>)}</div></div><div className="grid grid-cols-[1.4fr_.7fr_1fr_1fr_.8fr_.6fr] border-b border-slate-100 bg-slate-50 px-5 py-3 text-[9px] font-bold uppercase tracking-wide text-slate-400"><span>Component</span><span>Category</span><span>Submitted by</span><span>Review</span><span>Status</span><span>Updated</span></div>{reviews.map((review) => (
  <div
    key={review[6] || review[0]}
    className="grid w-full grid-cols-[1.2fr_.7fr_1fr_1fr_.8fr_.6fr_1fr] items-center gap-2 border-b border-slate-100 px-5 py-4 last:border-0 hover:bg-slate-50"
  >
    <span className="text-[11px] font-bold text-slate-700">{review[0]}</span>
    <span className="text-[10px] text-slate-500">{review[1]}</span>
    <span className="text-[10px] text-slate-600">{review[2]}</span>
    <span className="text-[10px] text-slate-500">{review[3]}</span>
    <span><StatusPill status={review[4]} /></span>
    <span className="text-[9px] text-slate-400">{review[5]}</span>

    <div className="flex items-center gap-2">
      <button
        onClick={() => updateReviewStatus(review[6] as number, "Published")}
        className="rounded-md bg-green-50 px-2 py-1 text-[10px] font-semibold text-green-700 hover:bg-green-100"
      >
        Approve
      </button>
      <button
        onClick={() => updateReviewStatus(review[6] as number, "Rejected")}
        className="rounded-md bg-red-50 px-2 py-1 text-[10px] font-semibold text-red-700 hover:bg-red-100"
      >
        Reject
      </button>
    </div>
  </div>
))}
</section>
      </div>
    );
  }

  const totalComponents = components.length;

const publishedCount = components.filter(
  (item) => item.status === "Stable"
).length;

const pendingCount = components.filter(
  (item) => item.status === "Review"
).length;

const rejectedCount = components.filter(
  (item) => item.status === "Rejected"
).length;

const draftCount = components.filter(
  (item) => item.status === "Draft"
).length;
const betaCount = components.filter(
  (item) => item.status === "Beta"
).length;
const adoptionRate =
  totalComponents > 0
    ? Math.round((publishedCount / totalComponents) * 100)
    : 0;

const categoryCounts = components.reduce<Record<string, number>>(
  (counts, item) => {
    counts[item.category] = (counts[item.category] || 0) + 1;
    return counts;
  },
  {}
);

const topCategories = Object.entries(categoryCounts)
  .sort((a, b) => b[1] - a[1])
  .slice(0, 5);
  return (
    <div className="space-y-5">
      <div className="grid grid-cols-4 gap-4">{[
  [`${adoptionRate}%`, "Published adoption", "Live data", "trend"],
  [String(totalComponents), "Total components", "Live data", "components"],
  [String(pendingCount), "Pending reviews", "Live data", "clock"],
  [String(rejectedCount), "Rejected components", "Live data", "governance"],
].map(([value, label, delta, icon]) => <div key={label} className="rounded-xl border border-slate-200 bg-white p-5"><div className="flex items-start"><div><div className="text-2xl font-bold">{value}</div><div className="mt-1 text-[10px] font-semibold text-slate-500">{label}</div><div className="mt-3 text-[9px] font-bold text-emerald-600">{delta} this month</div></div><div className="ml-auto flex h-9 w-9 items-center justify-center rounded-lg bg-blue-50 text-blue-600"><Icon name={icon as IconName} className="h-4 w-4" /></div></div></div>)}</div>
     <div className="grid grid-cols-[1.6fr_1fr] gap-5">
  <section className="rounded-xl border border-slate-200 bg-white p-6">
    <h2 className="text-sm font-bold">Component status distribution</h2>
    <p className="mt-1 text-[10px] text-slate-400">
      Current status of components in the Atlas catalogue
    </p>

    <div className="mt-8 space-y-6">
      {[
        ["Published", publishedCount],
        ["Pending review", pendingCount],
        ["Rejected", rejectedCount],
        ["Draft", draftCount],
        ["Beta", betaCount],
      ].map(([label, value]) => (
        <div key={label}>
          <div className="mb-2 flex text-[11px]">
            <span className="font-semibold text-slate-600">{label}</span>
            <span className="ml-auto font-bold text-slate-700">{value}</span>
          </div>
          <div className="h-2 overflow-hidden rounded-full bg-slate-100">
            <div
              className="h-full rounded-full bg-blue-500"
              style={{
                width: `${totalComponents > 0 ? (Number(value) / totalComponents) * 100 : 0}%`,
              }}
            />
          </div>
        </div>
      ))}
    </div>
  </section>

  <section className="rounded-xl border border-slate-200 bg-white p-6">
    <h2 className="text-sm font-bold">Components by category</h2>
    <p className="mt-1 text-[10px] text-slate-400">
      Number of components in each category
    </p>

    <div className="mt-5 space-y-5">
      {topCategories.map(([name, value], i) => (
        <div key={name}>
          <div className="mb-2 flex text-[10px]">
            <span className="font-semibold text-slate-600">
              {i + 1}. {name}
            </span>
            <span className="ml-auto font-bold text-slate-700">
              {value} components
            </span>
          </div>
          <div className="h-1.5 overflow-hidden rounded-full bg-slate-100">
            <div
              className="h-full rounded-full bg-blue-500"
              style={{
                width: `${totalComponents > 0 ? (value / totalComponents) * 100 : 0}%`,
              }}
            />
          </div>
        </div>
      ))}
    </div>
  </section>
</div>
    </div>
  );
}

function ComponentPreview({ type }: { type: string }) {
  return (
    <div className="flex h-[138px] items-center justify-center overflow-hidden rounded-t-xl border-b border-slate-100 bg-[#f7f9fc] px-5">
      {type === "button" && (
        <div className="flex items-center gap-2.5">
          <button className="rounded-lg bg-blue-600 px-4 py-2 text-xs font-semibold text-white shadow-sm">Continue</button>
          <button className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-700">Cancel</button>
        </div>
      )}
      {type === "input" && (
        <div className="w-full max-w-[235px]">
          <div className="mb-1.5 text-[10px] font-semibold text-slate-600">Email address</div>
          <div className="flex h-9 items-center rounded-lg border border-blue-500 bg-white px-3 text-[11px] text-slate-500 shadow-[0_0_0_3px_rgba(59,130,246,0.08)]">
            name@company.com
          </div>
        </div>
      )}
      {type === "nav" && (
        <div className="w-full max-w-[250px] overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm">
          <div className="flex h-9 items-center border-b border-slate-100 px-3">
            <div className="mr-auto flex items-center gap-1.5"><span className="h-4 w-4 rounded bg-blue-600" /><span className="h-2 w-10 rounded bg-slate-700" /></div>
            <div className="flex gap-3"><span className="h-1.5 w-6 rounded bg-blue-500" /><span className="h-1.5 w-6 rounded bg-slate-300" /><span className="h-1.5 w-6 rounded bg-slate-300" /></div>
          </div>
          <div className="h-11 bg-slate-50" />
        </div>
      )}
      {type === "card" && (
        <div className="flex w-full max-w-[235px] gap-3 rounded-lg border border-slate-200 bg-white p-2.5 shadow-sm">
          <div className="h-14 w-14 shrink-0 rounded-md bg-gradient-to-br from-blue-100 to-indigo-200" />
          <div className="flex-1 pt-1">
            <div className="h-2 w-4/5 rounded bg-slate-700" />
            <div className="mt-2 h-1.5 w-full rounded bg-slate-200" />
            <div className="mt-1.5 h-1.5 w-2/3 rounded bg-slate-200" />
            <div className="mt-2.5 h-2 w-9 rounded bg-blue-500" />
          </div>
        </div>
      )}
    </div>
  );
}

export default function App() {
  const [activeNav, setActiveNav] = useState("Dashboard");
  const [globalSearch, setGlobalSearch] = useState("");
  const [catalogueSearch, setCatalogueSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [componentData, setComponentData] = useState<ComponentItem[]>(catalogue);
  const [designTokens, setDesignTokens] = useState<DesignToken[]>([]);

  useEffect(() => {
  fetch("http://127.0.0.1:8000/api/design-tokens/")
    .then((response) => {
      if (!response.ok) {
        throw new Error("Failed to fetch design tokens");
      }
      return response.json();
    })
    .then((data) => {
      setDesignTokens(data.results);
    })
    .catch((error) => {
      console.error("Error loading design tokens:", error);
    });
}, []);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [aiInput, setAiInput] = useState("");
  const [aiMessage, setAiMessage] = useState("");
  const [newComponentOpen, setNewComponentOpen] = useState(false);
  const [newComponent, setNewComponent] = useState({ name: "", category: "Actions", description: "" });
  const [selectedComponent, setSelectedComponent] = useState<ComponentDetail | null>(null);
  useEffect(() => {
  fetch("http://127.0.0.1:8000/api/components/", {
    credentials: "include",
  })
    .then((response) => {
      if (!response.ok) {
        throw new Error("Failed to fetch components");
      }
      return response.json();
    })
    .then((data) => {
      const loadedComponents: ComponentItem[] = data.results.map(
        (item: BackendComponent) => ({
          ...item,
          category:
            item.category === "Buttons" ? "Actions" :
            item.category === "Cards" ? "Data Display" :
            item.category === "Other" ? "Feedback" :
            item.category,
          status:
  item.status === "Published" ? "Stable" :
  item.status === "Pending Review" ? "Review" :
  item.status === "Beta" ? "Beta" :
  item.status,
          initials: item.name
            .split(" ")
            .map((word) => word[0])
            .join("")
            .slice(0, 2)
            .toUpperCase(),
          color: "bg-blue-50 text-blue-600",
        })
      );

      const canSeeAllComponents = loadedComponents.some(
  (item) => item.status !== "Stable"
);

setComponentData([
  ...catalogue.filter(
    (staticItem) =>
      (canSeeAllComponents || staticItem.status === "Stable") &&
      !loadedComponents.some(
        (dbItem) => dbItem.name === staticItem.name
      )
  ),
  ...loadedComponents,
]);
    })
    .catch((error) => {
      console.error("Error loading components:", error);
    });
}, []);

  const filteredCatalogue = useMemo(() => {
    const query = (catalogueSearch || globalSearch).toLowerCase();
    return componentData.filter(
      (item) =>
        (category === "All" || item.category === category) &&
        (item.name.toLowerCase().includes(query) || item.category.toLowerCase().includes(query)),
    );
  }, [catalogueSearch, globalSearch, category, componentData]);

  const globalResults = globalSearch.trim()
    ? componentData.filter((item) => `${item.name} ${item.category}`.toLowerCase().includes(globalSearch.toLowerCase())).slice(0, 5)
    : [];

  function askAtlas(event: SyntheticEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!aiInput.trim()) return;
    answerAtlas(aiInput);
  }

  async function answerAtlas(question: string) {
  if (!question.trim()) return;

  try {
    // Get the CSRF cookie from Django
    await fetch("http://127.0.0.1:8000/api/csrf/", {
      credentials: "include",
    });

    // Read the CSRF token from the browser cookie
    const csrfToken = document.cookie
      .split("; ")
      .find((row) => row.startsWith("csrftoken="))
      ?.split("=")[1];

    if (!csrfToken) {
      throw new Error("CSRF token not found. Please refresh the page.");
    }

    // Send the question to Atlas Assistant
    const response = await fetch(
      "http://127.0.0.1:8000/api/assistant/",
      {
        method: "POST",
        credentials: "include",
        headers: {
          "Content-Type": "application/json",
          "X-CSRFToken": decodeURIComponent(csrfToken),
        },
        body: JSON.stringify({ question }),
      }
    );

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || "Atlas Assistant request failed.");
    }

    setAiMessage(data.answer);
    setAiInput("");
  } catch (error) {
    console.error("Atlas Assistant error:", error);
    setAiMessage(
      error instanceof Error
        ? error.message
        : "Unable to connect to Atlas Assistant."
    );
  }
}


async function createComponent(event: SyntheticEvent<HTMLFormElement>) {
  event.preventDefault();

  if (!newComponent.name.trim()) return;

  try {
    await fetch("http://127.0.0.1:8000/api/csrf/", {
      credentials: "include",
    });

    const csrfToken = document.cookie
      .split("; ")
      .find((row) => row.startsWith("csrftoken="))
      ?.split("=")[1];

    if (!csrfToken) {
      throw new Error("CSRF token not found. Please refresh the page.");
    }

    const categoryMap: Record<string, string> = {
      Actions: "Buttons",
      Forms: "Forms",
      "Data Display": "Cards",
      Navigation: "Navigation",
      Feedback: "Other",
    };

    const response = await fetch(
      "http://127.0.0.1:8000/api/components/",
      {
        method: "POST",
        credentials: "include",
        headers: {
          "Content-Type": "application/json",
          "X-CSRFToken": decodeURIComponent(csrfToken),
        },
        body: JSON.stringify({
          name: newComponent.name.trim(),
          description:
            newComponent.description.trim() ||
            "Component proposal submitted for governance review.",
          category: categoryMap[newComponent.category] || "Other",
          version: "0.1.0",
          owner: "Atlas Design System Team",
          status: "Pending Review",
        }),
      }
    );

    const data = await response.json();

    if (!response.ok) {
      throw new Error(
        data.detail || data.error || JSON.stringify(data)
      );
    }

    const savedComponent: ComponentItem = {
      ...data,
      category: data.category === "Buttons" ? "Actions" : data.category,
      status: data.status === "Pending Review" ? "Review" : data.status,
      initials: data.name
        .split(" ")
        .map((word: string) => word[0])
        .join("")
        .slice(0, 2)
        .toUpperCase(),
      color: "bg-blue-50 text-blue-600",
    };

    setComponentData((items) => [savedComponent, ...items]);

    setNewComponent({ name: "", category: "Actions", description: "" });
    setNewComponentOpen(false);
    setActiveNav("Components");
    setCatalogueSearch("");
    setCategory("All");

  } catch (error) {
    console.error("Error creating component:", error);
    alert(
      error instanceof Error
        ? error.message
        : "Unable to create component."
    );
  }
}


  function navigate(page: string) {
    setActiveNav(page);
    setSelectedComponent(null);
    setGlobalSearch("");
    setCatalogueSearch("");
    setCategory("All");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function openComponent(item: { name: string; category: string; version: string; status?: string }) {
    setSelectedComponent(getComponentInformation(item));
    setActiveNav("Components");
    setGlobalSearch("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <div className="min-h-screen bg-[#f5f7fa] text-slate-900">
      <aside className="fixed inset-y-0 left-0 z-30 flex w-[252px] flex-col border-r border-slate-200 bg-[#0b1735] text-white">
        <div className="flex h-[76px] items-center border-b border-white/10 px-6">
          <div className="relative mr-3 h-8 w-8">
            <span className="absolute left-0 top-1 h-5 w-5 rotate-45 rounded-[4px] bg-blue-500" />
            <span className="absolute bottom-1 right-0 h-5 w-5 rotate-45 rounded-[4px] border-2 border-sky-300" />
          </div>
          <div>
            <div className="text-[17px] font-bold tracking-tight">Project Atlas</div>
            <div className="mt-0.5 text-[9px] font-semibold uppercase tracking-[0.16em] text-slate-400">Design intelligence</div>
          </div>
        </div>

        <nav className="flex-1 px-3 py-6" aria-label="Primary navigation">
          <p className="mb-3 px-3 text-[10px] font-bold uppercase tracking-[0.14em] text-slate-500">Workspace</p>
          <div className="space-y-1">
            {navItems.map((item) => (
              <button
                key={item.label}
                onClick={() => navigate(item.label)}
                className={`group flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-[13px] font-medium transition ${
                  activeNav === item.label ? "bg-blue-600 text-white shadow-lg shadow-blue-950/20" : "text-slate-300 hover:bg-white/7 hover:text-white"
                }`}
              >
                <Icon name={item.icon} className={`h-[18px] w-[18px] ${activeNav === item.label ? "text-blue-100" : "text-slate-500 group-hover:text-slate-300"}`} />
                {item.label}
                {item.label === "Governance" && <span className="ml-auto rounded-full bg-amber-400/15 px-2 py-0.5 text-[10px] font-bold text-amber-300">18</span>}
              </button>
            ))}
          </div>
        </nav>

        <div className="p-3">
          <div className="rounded-xl border border-white/10 bg-white/[0.055] p-4">
            <div className="mb-3 flex items-center gap-2 text-xs font-semibold text-slate-200">
              <Icon name="sparkles" className="h-4 w-4 text-sky-400" /> Atlas AI
              <span className="ml-auto h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_0_3px_rgba(52,211,153,.12)]" />
            </div>
            <p className="text-[11px] leading-4 text-slate-400">Your design system assistant is online and ready.</p>
            <button onClick={() => { setActiveNav("Dashboard"); setTimeout(() => document.getElementById("atlas-ai")?.scrollIntoView({ behavior: "smooth" }), 0); }} className="mt-3 flex items-center gap-1.5 text-[11px] font-semibold text-sky-400 hover:text-sky-300">
              Start a conversation <Icon name="arrow" className="h-3 w-3" />
            </button>
          </div>
        </div>
        <div className="flex items-center gap-3 border-t border-white/10 p-4">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-blue-400 to-indigo-600 text-xs font-bold">AC</div>
          <div className="min-w-0">
            <div className="truncate text-xs font-semibold">Alex Chen</div>
            <div className="truncate text-[10px] text-slate-500">System Administrator</div>
          </div>
          <Icon name="more" className="ml-auto h-4 w-4 text-slate-500" />
        </div>
      </aside>

      <div className="ml-[252px] min-w-[900px]">
        <header className="sticky top-0 z-20 flex h-[76px] items-center border-b border-slate-200 bg-white/95 px-8 backdrop-blur">
          <div className="relative w-full max-w-[470px]">
            <Icon name="search" className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              value={globalSearch}
              onChange={(e) => setGlobalSearch(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && globalSearch.trim()) {
                  setCatalogueSearch(globalSearch);
                  setActiveNav("Components");
                  setGlobalSearch("");
                }
              }}
              placeholder="Search components, tokens, or guidelines..."
              className="h-10 w-full rounded-lg border border-slate-200 bg-slate-50 pl-10 pr-16 text-xs text-slate-700 outline-none transition focus:border-blue-400 focus:bg-white focus:ring-3 focus:ring-blue-100"
            />
            <span className="absolute right-3 top-1/2 -translate-y-1/2 rounded border border-slate-200 bg-white px-1.5 py-0.5 text-[9px] font-semibold text-slate-400">⌘ K</span>
            {globalSearch.trim() && (
              <div className="absolute left-0 right-0 top-12 overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xl shadow-slate-900/10">
                <div className="flex items-center border-b border-slate-100 px-4 py-2.5 text-[9px] font-bold uppercase tracking-wide text-slate-400">Component results <span className="ml-auto">{globalResults.length}</span></div>
                {globalResults.map((item) => (
                <button key={item.name} onClick={() => openComponent(item)} className="flex w-full items-center gap-3 border-b border-slate-50 px-4 py-3 text-left last:border-0 hover:bg-slate-50">
                    <span className={`flex h-8 w-8 items-center justify-center rounded-lg text-[10px] font-bold ${item.color}`}>{item.initials}</span>
                    <span><span className="block text-[11px] font-bold text-slate-700">{item.name}</span><span className="mt-0.5 block text-[9px] text-slate-400">{item.category} · v{item.version}</span></span>
                    <Icon name="arrow" className="ml-auto h-3.5 w-3.5 text-slate-300" />
                  </button>
                ))}
                {globalResults.length === 0 && <div className="px-4 py-6 text-center text-[10px] text-slate-400">No matching components found</div>}
                <button onClick={() => { setCatalogueSearch(globalSearch); setActiveNav("Components"); setGlobalSearch(""); }} className="flex w-full items-center justify-center gap-2 bg-slate-50 px-4 py-3 text-[10px] font-semibold text-blue-600">View all catalogue results <Icon name="arrow" className="h-3 w-3" /></button>
              </div>
            )}
          </div>
          <div className="ml-auto flex items-center gap-3">
            <div className="relative">
              <button onClick={() => setNotificationsOpen(!notificationsOpen)} aria-label="Notifications" className="relative flex h-9 w-9 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 hover:text-slate-800">
                <Icon name="bell" className="h-[18px] w-[18px]" />
                <span className="absolute right-2 top-1.5 h-2 w-2 rounded-full border-2 border-white bg-blue-600" />
              </button>
              {notificationsOpen && (
                <div className="absolute right-0 top-12 w-72 rounded-xl border border-slate-200 bg-white p-2 shadow-xl shadow-slate-900/10">
                  <div className="flex items-center px-2 py-2 text-xs font-bold">Notifications <button onClick={() => setNotificationsOpen(false)} className="ml-auto text-slate-400"><Icon name="close" className="h-4 w-4" /></button></div>
                  <div className="rounded-lg bg-blue-50 p-3 text-[11px] leading-4 text-slate-600"><strong className="text-slate-800">Review requested</strong><br />Date Picker is ready for accessibility review.</div>
                  <div className="p-3 text-[11px] leading-4 text-slate-500"><strong className="text-slate-700">Version published</strong><br />Primary Button v3.4.0 is now live.</div>
                </div>
              )}
            </div>
            <div className="h-6 w-px bg-slate-200" />
            <button className="flex items-center gap-2.5 rounded-lg p-1.5 hover:bg-slate-50">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-blue-500 to-indigo-700 text-[10px] font-bold text-white">AC</div>
              <div className="text-left">
                <div className="text-[11px] font-semibold text-slate-800">Alex Chen</div>
                <div className="text-[9px] text-slate-400">Admin</div>
              </div>
              <Icon name="chevron" className="h-3.5 w-3.5 rotate-90 text-slate-400" />
            </button>
          </div>
        </header>

        <main className="p-8">
          <section className="mb-7 flex items-end justify-between">
            <div>
              <div className="mb-2 flex items-center gap-2 text-[11px] font-semibold text-slate-400">
                <span>Atlas Design System</span><Icon name="chevron" className="h-3 w-3" /><span className="text-blue-600">{pageDetails[activeNav].crumb}</span>
              </div>
              <h1 className="text-[26px] font-bold tracking-[-0.025em] text-[#101a33]">{pageDetails[activeNav].title}</h1>
              <p className="mt-1.5 text-[13px] text-slate-500">{pageDetails[activeNav].subtitle}</p>
            </div>
            {activeNav === "Dashboard" && <button onClick={() => setNewComponentOpen(true)} className="flex h-10 items-center gap-2 rounded-lg bg-blue-600 px-4 text-xs font-semibold text-white shadow-sm shadow-blue-600/20 transition hover:bg-blue-700"><Icon name="plus" className="h-4 w-4" /> New component</button>}
          </section>

          {activeNav === "Dashboard" ? (
          <>
          <section className="grid grid-cols-4 gap-4">
            {[
              { label: "Total Components", value: "248", note: "+12 this month", icon: "layers" as IconName, color: "bg-blue-50 text-blue-600", trend: true },
              { label: "Active Teams", value: "12", note: "Across 8 products", icon: "users" as IconName, color: "bg-indigo-50 text-indigo-600" },
              { label: "Reuse Rate", value: "76%", note: "+4.2% vs last month", icon: "trend" as IconName, color: "bg-emerald-50 text-emerald-600", trend: true },
              { label: "Pending Reviews", value: "18", note: "6 require attention", icon: "clock" as IconName, color: "bg-amber-50 text-amber-600" },
            ].map((stat) => (
              <article key={stat.label} className="rounded-xl border border-slate-200 bg-white p-5 shadow-[0_1px_2px_rgba(15,23,42,.025)]">
                <div className="flex items-start">
                  <div className={`flex h-10 w-10 items-center justify-center rounded-lg ${stat.color}`}><Icon name={stat.icon} className="h-[19px] w-[19px]" /></div>
                  <button className="ml-auto text-slate-300 hover:text-slate-500"><Icon name="more" className="h-5 w-5" /></button>
                </div>
                <div className="mt-4 text-[24px] font-bold tracking-tight text-[#111b34]">{stat.value}</div>
                <div className="mt-0.5 text-[11px] font-semibold text-slate-600">{stat.label}</div>
                <div className={`mt-2 text-[10px] ${stat.trend ? "font-semibold text-emerald-600" : "text-slate-400"}`}>{stat.note}</div>
              </article>
            ))}
          </section>

          <section className="mt-7">
            <div className="mb-4 flex items-end justify-between">
              <div>
                <h2 className="text-[16px] font-bold text-[#111b34]">Recently updated</h2>
                <p className="mt-1 text-[11px] text-slate-400">Latest changes across the Atlas library</p>
              </div>
              <button className="flex items-center gap-1.5 text-[11px] font-semibold text-blue-600 hover:text-blue-700">View all updates <Icon name="arrow" className="h-3.5 w-3.5" /></button>
            </div>
            <div className="grid grid-cols-4 gap-4">
              {recent.map((item) => (
                <button key={item.name} onClick={() => openComponent({ ...item, status: "Stable" })} className="overflow-hidden rounded-xl border border-slate-200 bg-white text-left shadow-[0_1px_2px_rgba(15,23,42,.025)] transition hover:-translate-y-0.5 hover:border-blue-200 hover:shadow-lg hover:shadow-slate-900/5">
                  <ComponentPreview type={item.type} />
                  <div className="p-4">
                    <div className="flex items-start">
                      <div>
                        <div className="text-xs font-bold text-slate-800">{item.name}</div>
                        <div className="mt-1 text-[10px] text-slate-400">{item.category}</div>
                      </div>
                      <span className="ml-auto rounded-md bg-slate-100 px-2 py-1 font-mono text-[9px] font-semibold text-slate-500">{item.version}</span>
                    </div>
                    <div className="mt-3 flex items-center border-t border-slate-100 pt-3 text-[9px] text-slate-400">
                      <span className="mr-1.5 h-1.5 w-1.5 rounded-full bg-emerald-500" /> Updated {item.updated}
                      <Icon name="arrow" className="ml-auto h-3 w-3 text-slate-300" />
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </section>

          <div className="mt-7 grid grid-cols-[minmax(0,1.7fr)_minmax(300px,.72fr)] gap-5">
            <section className="overflow-hidden rounded-xl border border-slate-200 bg-white">
              <div className="flex items-center border-b border-slate-100 p-5">
                <div>
                  <h2 className="text-[16px] font-bold text-[#111b34]">Component catalogue</h2>
                  <p className="mt-1 text-[11px] text-slate-400">Browse approved building blocks</p>
                </div>
                <button onClick={() => navigate("Components")} className="ml-auto flex items-center gap-1.5 text-[11px] font-semibold text-blue-600">View catalogue <Icon name="arrow" className="h-3.5 w-3.5" /></button>
              </div>
              <div className="flex items-center gap-3 border-b border-slate-100 px-5 py-3">
                <div className="relative flex-1">
                  <Icon name="search" className="absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
                  <input value={catalogueSearch} onChange={(e) => setCatalogueSearch(e.target.value)} placeholder="Search catalogue..." className="h-9 w-full rounded-lg border border-slate-200 bg-slate-50 pl-9 pr-3 text-[11px] outline-none focus:border-blue-400 focus:bg-white" />
                </div>
                <div className="flex items-center gap-1 rounded-lg bg-slate-100 p-1">
                  {["All", "Forms", "Navigation", "Data Display"].map((filter) => (
                    <button key={filter} onClick={() => setCategory(filter)} className={`rounded-md px-2.5 py-1.5 text-[9px] font-semibold transition ${category === filter ? "bg-white text-blue-600 shadow-sm" : "text-slate-500 hover:text-slate-700"}`}>{filter}</button>
                  ))}
                </div>
              </div>
              <div className="grid grid-cols-2">
                {filteredCatalogue.map((item, index) => (
                  <button key={item.name} onClick={() => openComponent(item)} className={`flex items-center gap-3 p-4 text-left transition hover:bg-slate-50 ${index % 2 === 0 ? "border-r border-slate-100" : ""} ${index < Math.max(0, filteredCatalogue.length - 2) ? "border-b border-slate-100" : ""}`}>
                    <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg text-[11px] font-bold ${item.color}`}>{item.initials}</div>
                    <div className="min-w-0">
                      <div className="truncate text-[11px] font-bold text-slate-700">{item.name}</div>
                      <div className="mt-1 text-[9px] text-slate-400">{item.category} · v{item.version}</div>
                    </div>
                    <span className={`ml-auto flex items-center gap-1 rounded-full px-2 py-1 text-[8px] font-bold ${item.status === "Stable" ? "bg-emerald-50 text-emerald-600" : item.status === "Beta" ? "bg-blue-50 text-blue-600" : "bg-amber-50 text-amber-600"}`}>
                      {item.status === "Stable" && <span className="h-1 w-1 rounded-full bg-emerald-500" />}{item.status}
                    </span>
                    <Icon name="chevron" className="h-3 w-3 text-slate-300" />
                  </button>
                ))}
                {filteredCatalogue.length === 0 && <div className="col-span-2 py-12 text-center text-xs text-slate-400">No components match your search.</div>}
              </div>
            </section>

            <section id="atlas-ai" className="relative overflow-hidden rounded-xl bg-[#0d1b3c] p-5 text-white shadow-lg shadow-blue-950/10">
              <div className="absolute -right-16 -top-16 h-44 w-44 rounded-full bg-blue-500/15 blur-2xl" />
              <div className="relative flex items-start">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-500 shadow-lg shadow-blue-950/30"><Icon name="sparkles" className="h-5 w-5" /></div>
                <div className="ml-3">
                  <h2 className="text-sm font-bold">Ask Atlas AI</h2>
                  <div className="mt-1 flex items-center gap-1.5 text-[9px] text-blue-200"><span className="h-1.5 w-1.5 rounded-full bg-emerald-400" /> Online · Design system expert</div>
                </div>
              </div>
              <p className="relative mt-5 text-[11px] leading-[1.65] text-slate-300">Get instant guidance on components, accessibility, usage patterns and design decisions.</p>
              <div className="relative mt-4 space-y-2">
                {["Which component should I use for alerts?", "Show button accessibility guidelines", "How should I use colour tokens?"].map((prompt) => (
                  <button key={prompt} onClick={() => answerAtlas(prompt)} className="flex w-full items-center rounded-lg border border-white/10 bg-white/[0.055] px-3 py-2.5 text-left text-[9px] text-slate-300 transition hover:border-blue-400/40 hover:bg-white/10">
                    {prompt}<Icon name="chevron" className="ml-auto h-3 w-3 text-slate-500" />
                  </button>
                ))}
              </div>
              {aiMessage && <div className="relative mt-3 rounded-lg border border-blue-400/20 bg-blue-400/10 p-3 text-[9px] leading-4 text-blue-100">{aiMessage}</div>}
              <form onSubmit={askAtlas} className="relative mt-4">
                <input value={aiInput} onChange={(e) => setAiInput(e.target.value)} placeholder="Ask about your design system..." className="h-11 w-full rounded-lg border border-white/10 bg-white/[0.075] pl-3.5 pr-11 text-[10px] text-white outline-none placeholder:text-slate-500 focus:border-blue-400/60 focus:bg-white/10" />
                <button type="submit" aria-label="Send question" className="absolute right-1.5 top-1.5 flex h-8 w-8 items-center justify-center rounded-md bg-blue-500 text-white transition hover:bg-blue-400"><Icon name="send" className="h-3.5 w-3.5" /></button>
              </form>
              <p className="relative mt-3 text-center text-[8px] text-slate-600">AI responses may require team verification</p>
            </section>
          </div>
          </>
          ) : (
            <WorkspacePage
              page={activeNav}
              components={componentData}
              designTokens={designTokens}
              search={catalogueSearch}
              setSearch={setCatalogueSearch}
              category={category}
              setCategory={setCategory}
              onNew={() => setNewComponentOpen(true)}
              selectedComponent={selectedComponent}
              onOpenComponent={openComponent}
              onBack={() => setSelectedComponent(null)}
            />
          )}
          <footer className="mt-7 flex items-center justify-between border-t border-slate-200 pt-5 text-[9px] text-slate-400">
            <span>Project Atlas · Enterprise Design System Platform</span>
            <span>Library synced 4 minutes ago</span>
          </footer>
        </main>
      </div>
      {newComponentOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/45 p-6 backdrop-blur-[2px]" onMouseDown={() => setNewComponentOpen(false)}>
          <form onSubmit={createComponent} onMouseDown={(e) => e.stopPropagation()} className="w-full max-w-[500px] rounded-2xl border border-slate-200 bg-white shadow-2xl shadow-slate-950/20">
            <div className="flex items-start border-b border-slate-100 p-6">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600"><Icon name="components" className="h-5 w-5" /></div>
              <div className="ml-3"><h2 className="text-base font-bold text-slate-900">Create a new component</h2><p className="mt-1 text-[11px] text-slate-400">Submit a component proposal for governance review.</p></div>
              <button type="button" onClick={() => setNewComponentOpen(false)} className="ml-auto flex h-8 w-8 items-center justify-center rounded-lg text-slate-400 hover:bg-slate-100"><Icon name="close" className="h-4 w-4" /></button>
            </div>
            <div className="space-y-5 p-6">
              <label className="block"><span className="mb-2 block text-[11px] font-bold text-slate-700">Component name</span><input autoFocus required value={newComponent.name} onChange={(e) => setNewComponent({ ...newComponent, name: e.target.value })} placeholder="e.g. Inline Notification" className="h-11 w-full rounded-lg border border-slate-200 px-3.5 text-xs outline-none focus:border-blue-400 focus:ring-3 focus:ring-blue-100" /></label>
              <label className="block"><span className="mb-2 block text-[11px] font-bold text-slate-700">Category</span><select value={newComponent.category} onChange={(e) => setNewComponent({ ...newComponent, category: e.target.value })} className="h-11 w-full rounded-lg border border-slate-200 bg-white px-3.5 text-xs outline-none focus:border-blue-400">{["Actions", "Forms", "Data Display", "Navigation", "Feedback"].map((item) => <option key={item}>{item}</option>)}</select></label>
              <label className="block"><span className="mb-2 block text-[11px] font-bold text-slate-700">Purpose and context <span className="font-normal text-slate-400">(optional)</span></span><textarea value={newComponent.description} onChange={(e) => setNewComponent({ ...newComponent, description: e.target.value })} placeholder="Describe the user need this component addresses..." rows={4} className="w-full resize-none rounded-lg border border-slate-200 p-3.5 text-xs leading-5 outline-none focus:border-blue-400 focus:ring-3 focus:ring-blue-100" /></label>
              <div className="rounded-lg bg-blue-50 p-3 text-[10px] leading-4 text-blue-700">New components begin in Review status. The Atlas governance team will assess accessibility, API and reuse potential.</div>
            </div>
            <div className="flex justify-end gap-2 border-t border-slate-100 bg-slate-50/70 p-4">
              <button type="button" onClick={() => setNewComponentOpen(false)} className="h-10 rounded-lg border border-slate-200 bg-white px-4 text-[11px] font-semibold text-slate-600 hover:bg-slate-50">Cancel</button>
              <button type="submit" className="flex h-10 items-center gap-2 rounded-lg bg-blue-600 px-4 text-[11px] font-semibold text-white hover:bg-blue-700"><Icon name="plus" className="h-3.5 w-3.5" /> Create proposal</button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
