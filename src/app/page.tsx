"use client";

import { Button } from "@/components/Button/Button";
import { Badge } from "@/components/Badge/Badge";
import { Input } from "@/components/Input/Input";
import { Card } from "@/components/Card/Card";
import { Typography } from "@/components/Typography/Typography";
import { Spinner } from "@/components/Spinner/Spinner";
import { Divider } from "@/components/Divider/Divider";
import { Avatar } from "@/components/Avatar/Avatar";
import { Tag } from "@/components/Tag/Tag";

/* ─── Color Swatch Data ─── */
const colorGroups = [
  {
    name: "Primary / Accent",
    colors: [
      { label: "Accent Base", value: "#f54b00" },
      { label: "Accent 300", value: "#cc3f00" },
      { label: "Accent 500", value: "#f76727" },
      { label: "Accent 700", value: "#fa9e76" },
      { label: "Primary", value: "#F55832" },
      { label: "Orange", value: "#F58032" },
    ],
  },
  {
    name: "Purple",
    colors: [
      { label: "Purple Base", value: "#6e45ff" },
      { label: "Purple 300", value: "#5c3ad4" },
      { label: "Purple 500", value: "#8664ff" },
      { label: "Purple 700", value: "#b6a2ff" },
      { label: "Purple 900", value: "#ebe5ff" },
      { label: "Meteora Purple", value: "#6F61C0" },
    ],
  },
  {
    name: "Status",
    colors: [
      { label: "Success", value: "#24c98d" },
      { label: "Danger", value: "#f04438" },
      { label: "Warning", value: "#f79009" },
      { label: "Info / Blue", value: "#36bffa" },
      { label: "Green", value: "#57D063" },
      { label: "Red", value: "#FC5841" },
    ],
  },
  {
    name: "Backgrounds",
    colors: [
      { label: "Base -2", value: "#08080c" },
      { label: "Base -1", value: "#12121c" },
      { label: "Base 0", value: "#181825" },
      { label: "Base 1", value: "#202031" },
      { label: "Base 2", value: "#262636" },
      { label: "Base 3", value: "#0d0d13" },
    ],
  },
  {
    name: "Gray Scale",
    colors: [
      { label: "Gray 300", value: "#2a2a3c" },
      { label: "Gray 400", value: "#434360" },
      { label: "Gray 500", value: "#565676" },
      { label: "Gray 600", value: "#6c6c89" },
      { label: "Gray 700", value: "#9595b2" },
      { label: "Gray 800", value: "#d1d1e0" },
    ],
  },
  {
    name: "Text",
    colors: [
      { label: "Primary", value: "#f9f9fb" },
      { label: "Primary Alt", value: "#8585a1" },
      { label: "Secondary", value: "#9595b2" },
      { label: "Tertiary", value: "#6c6c89" },
      { label: "Disabled", value: "#565676" },
      { label: "Title", value: "#F5F5FF" },
    ],
  },
];

/* ─── Section Wrapper ─── */
function Section({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="space-y-6">
      <div className="flex items-center gap-4">
        <h2 className="text-xl font-semibold text-v2-text-primary shrink-0">
          {title}
        </h2>
        <Divider />
      </div>
      {children}
    </section>
  );
}

export default function Home() {
  return (
    <div className="min-h-screen bg-[#08080c] text-v2-text-primary">
      {/* ─── Hero ─── */}
      <header className="relative overflow-hidden border-b border-v2-border-secondary">
        <div className="absolute inset-0 bg-starter-meteo-gradient opacity-60" />
        <div className="relative max-w-7xl mx-auto px-6 py-20">
          <div className="flex items-center gap-3 mb-4">
            <div className="h-10 w-10 rounded-xl bg-v2-accent-400-base flex items-center justify-center">
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"
                  stroke="#fff"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
            <Badge variant="purple">v1.0</Badge>
          </div>
          <h1 className="text-v2-4xl md:text-v2-5xl font-bold tracking-tight mb-3">
            Meteora Design System
          </h1>
          <p className="text-v2-text-secondary text-lg max-w-2xl">
            The complete component library powering{" "}
            <span className="text-v2-accent-500 font-medium">
              app.meteora.ag
            </span>
            . Built with Tailwind CSS, TypeScript, and class-variance-authority.
          </p>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-12 space-y-16">
        {/* ─── Color Swatches ─── */}
        <Section title="Color Palette">
          <div className="space-y-8">
            {colorGroups.map((group) => (
              <div key={group.name}>
                <h3 className="text-sm font-medium text-v2-text-tertiary mb-3">
                  {group.name}
                </h3>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3">
                  {group.colors.map((c) => (
                    <div key={c.label} className="space-y-1.5">
                      <div
                        className="h-14 rounded-lg border border-white/5"
                        style={{ backgroundColor: c.value }}
                      />
                      <p className="text-xs text-v2-text-secondary truncate">
                        {c.label}
                      </p>
                      <p className="text-xxs text-v2-text-tertiary font-mono">
                        {c.value}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </Section>

        {/* ─── Typography ─── */}
        <Section title="Typography">
          <Card variant="bordered" className="space-y-5">
            <Typography variant="h1">Heading 1 — 2.25rem Bold</Typography>
            <Typography variant="h2">Heading 2 — 1.75rem Semibold</Typography>
            <Typography variant="h3">Heading 3 — 1.25rem Semibold</Typography>
            <Typography variant="h4">Heading 4 — 1.125rem Medium</Typography>
            <Typography variant="body">
              Body — 0.875rem regular. The quick brown fox jumps over the lazy
              dog. Meteora provides the most dynamic and sustainable liquidity on
              Solana.
            </Typography>
            <Typography variant="caption">
              Caption — 0.75rem tertiary text for supplementary information
            </Typography>
            <Typography variant="label">
              Label — 0.875rem medium uppercase tracking
            </Typography>
          </Card>
        </Section>

        {/* ─── Buttons ─── */}
        <Section title="Buttons">
          <div className="space-y-6">
            {/* Variant grid */}
            <div>
              <h3 className="text-sm font-medium text-v2-text-tertiary mb-3">
                Variants
              </h3>
              <div className="flex flex-wrap gap-3">
                <Button variant="primary">Primary</Button>
                <Button variant="secondary">Secondary</Button>
                <Button variant="purple">Purple</Button>
                <Button variant="neutral">Neutral</Button>
                <Button variant="neutral-outline">Neutral Outline</Button>
                <Button variant="negative">Negative</Button>
                <Button variant="success">Success</Button>
                <Button variant="success-secondary">Success Secondary</Button>
                <Button variant="success-outline">Success Outline</Button>
                <Button variant="link-neutral">Link Neutral →</Button>
              </div>
            </div>

            {/* Sizes */}
            <div>
              <h3 className="text-sm font-medium text-v2-text-tertiary mb-3">
                Sizes
              </h3>
              <div className="flex flex-wrap items-center gap-3">
                <Button size="sm">Small</Button>
                <Button size="md">Medium</Button>
                <Button size="lg">Large</Button>
                <Button size="xl">Extra Large</Button>
                <Button size="2xl">2XL</Button>
              </div>
            </div>

            {/* Disabled states */}
            <div>
              <h3 className="text-sm font-medium text-v2-text-tertiary mb-3">
                Disabled
              </h3>
              <div className="flex flex-wrap gap-3">
                <Button variant="primary" disabled>
                  Primary
                </Button>
                <Button variant="secondary" disabled>
                  Secondary
                </Button>
                <Button variant="purple" disabled>
                  Purple
                </Button>
                <Button variant="neutral" disabled>
                  Neutral
                </Button>
                <Button variant="negative" disabled>
                  Negative
                </Button>
                <Button variant="success" disabled>
                  Success
                </Button>
              </div>
            </div>
          </div>
        </Section>

        {/* ─── Badges ─── */}
        <Section title="Badges">
          <div className="flex flex-wrap gap-3">
            <Badge variant="default">Default</Badge>
            <Badge variant="success">Success</Badge>
            <Badge variant="danger">Danger</Badge>
            <Badge variant="warning">Warning</Badge>
            <Badge variant="info">Info</Badge>
            <Badge variant="purple">Purple</Badge>
          </div>
        </Section>

        {/* ─── Tags / Chips ─── */}
        <Section title="Tags / Chips">
          <div className="space-y-4">
            <div className="flex flex-wrap gap-3">
              <Tag variant="default">Default</Tag>
              <Tag variant="primary">Primary</Tag>
              <Tag variant="purple">Purple</Tag>
              <Tag variant="success">Success</Tag>
              <Tag variant="danger">Danger</Tag>
              <Tag variant="warning">Warning</Tag>
              <Tag variant="info">Info</Tag>
            </div>
            <div>
              <h3 className="text-sm font-medium text-v2-text-tertiary mb-3">
                Closable
              </h3>
              <div className="flex flex-wrap gap-3">
                <Tag variant="default" closable>
                  Closable
                </Tag>
                <Tag variant="primary" closable>
                  SOL/USDC
                </Tag>
                <Tag variant="purple" closable>
                  DLMM
                </Tag>
                <Tag variant="success" closable>
                  Active
                </Tag>
              </div>
            </div>
          </div>
        </Section>

        {/* ─── Inputs ─── */}
        <Section title="Inputs">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Input
              label="Default"
              placeholder="Enter amount..."
              helperText="This is helper text"
            />
            <Input
              label="Error State"
              placeholder="Invalid input"
              error
              helperText="This field is required"
              defaultValue="0.00"
            />
            <Input
              label="Disabled"
              placeholder="Cannot edit"
              disabled
              helperText="This input is disabled"
            />
          </div>
        </Section>

        {/* ─── Cards ─── */}
        <Section title="Cards">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card variant="base">
              <div className="space-y-2">
                <Typography variant="h4">Base Card</Typography>
                <Typography variant="body">
                  Default background with no border. Used for content sections.
                </Typography>
                <Badge variant="default">bg-v2-base-0</Badge>
              </div>
            </Card>
            <Card variant="elevated">
              <div className="space-y-2">
                <Typography variant="h4">Elevated Card</Typography>
                <Typography variant="body">
                  Elevated with shadow for prominent content areas.
                </Typography>
                <Badge variant="purple">shadow + bg-v2-base-1</Badge>
              </div>
            </Card>
            <Card variant="bordered">
              <div className="space-y-2">
                <Typography variant="h4">Bordered Card</Typography>
                <Typography variant="body">
                  Border-defined card for outlined containers.
                </Typography>
                <Badge variant="info">border-v2-border-secondary</Badge>
              </div>
            </Card>
          </div>
        </Section>

        {/* ─── Avatars ─── */}
        <Section title="Avatars">
          <div className="space-y-4">
            <div>
              <h3 className="text-sm font-medium text-v2-text-tertiary mb-3">
                Sizes with initials fallback
              </h3>
              <div className="flex items-center gap-4">
                <Avatar size="sm" name="Meteora Protocol" />
                <Avatar size="md" name="Solana DeFi" />
                <Avatar size="lg" name="John Doe" />
              </div>
            </div>
            <div>
              <h3 className="text-sm font-medium text-v2-text-tertiary mb-3">
                No name fallback
              </h3>
              <div className="flex items-center gap-4">
                <Avatar size="sm" />
                <Avatar size="md" />
                <Avatar size="lg" />
              </div>
            </div>
          </div>
        </Section>

        {/* ─── Spinners ─── */}
        <Section title="Spinners">
          <div className="flex items-center gap-6">
            <div className="flex flex-col items-center gap-2">
              <Spinner size="sm" />
              <span className="text-xs text-v2-text-tertiary">sm</span>
            </div>
            <div className="flex flex-col items-center gap-2">
              <Spinner size="md" />
              <span className="text-xs text-v2-text-tertiary">md</span>
            </div>
            <div className="flex flex-col items-center gap-2">
              <Spinner size="lg" />
              <span className="text-xs text-v2-text-tertiary">lg</span>
            </div>
          </div>
        </Section>

        {/* ─── Divider ─── */}
        <Section title="Divider">
          <Card variant="bordered" className="space-y-4">
            <Typography variant="body">Content above the divider</Typography>
            <Divider />
            <Typography variant="body">Content below the divider</Typography>
          </Card>
        </Section>

        {/* ─── Composed Example ─── */}
        <Section title="Composed Example">
          <Card variant="elevated" className="max-w-md space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Avatar size="md" name="SOL USDC" />
                <div>
                  <Typography variant="h4">SOL / USDC</Typography>
                  <Typography variant="caption">DLMM Pool</Typography>
                </div>
              </div>
              <Badge variant="success">Active</Badge>
            </div>
            <Divider />
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Typography variant="label">TVL</Typography>
                <Typography variant="h3" className="mt-1">
                  $4.2M
                </Typography>
              </div>
              <div>
                <Typography variant="label">24h Volume</Typography>
                <Typography variant="h3" className="mt-1">
                  $12.8M
                </Typography>
              </div>
            </div>
            <div className="flex gap-3">
              <Tag variant="primary">Bin Step: 5</Tag>
              <Tag variant="purple">Fee: 0.2%</Tag>
            </div>
            <div className="flex gap-3">
              <Button variant="primary" size="lg" className="flex-1">
                Deposit
              </Button>
              <Button variant="neutral-outline" size="lg" className="flex-1">
                Details
              </Button>
            </div>
          </Card>
        </Section>
      </main>

      {/* ─── Footer ─── */}
      <footer className="border-t border-v2-border-secondary py-8 mt-8">
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          <Typography variant="caption">
            Meteora Design System — Built for app.meteora.ag
          </Typography>
          <div className="flex items-center gap-2">
            <Spinner size="sm" />
            <Typography variant="caption">Live</Typography>
          </div>
        </div>
      </footer>
    </div>
  );
}
