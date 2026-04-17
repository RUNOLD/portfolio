"use client";

import { motion } from "framer-motion";
import { Highlight, themes } from "prism-react-renderer";
import { Database, Server, Webhook, Zap, Activity, CheckCircle2, ServerCrash } from "lucide-react";

interface Metric {
  label: string;
  value: string;
  icon: React.ElementType;
  trend: string;
}

interface ProjectDetailProps {
  title?: string;
  subtitle?: string;
  challenge?: string;
  stack?: {
    components: { name: string; description: string; icon: React.ElementType }[];
    description: string;
  };
  feature?: {
    title: string;
    description: string;
    codeSnippet: string;
    language: string;
  };
  metrics?: Metric[];
}

const DEFAULT_CODE_SNIPPET = `export async function handlePaystackWebhook(req: Request) {
  const signature = req.headers.get('x-paystack-signature');
  const body = await req.text();
  
  if (!verifySignature(body, signature, process.env.PAYSTACK_SECRET!)) {
    return new Response('Invalid signature', { status: 401 });
  }

  const event = JSON.parse(body);

  if (event.event === 'charge.success') {
    await prisma.$transaction(async (tx) => {
      // 1. Update Rent Ledger
      const rent = await tx.rent.update({
        where: { reference: event.data.reference },
        data: { status: 'PAID', paidAt: new Date() }
      });

      // 2. Trigger automated payout split
      await tx.payoutQueue.create({
        data: {
          tenantId: rent.tenantId,
          amount: rent.amount - platformFee,
          status: 'PENDING'
        }
      });
    });
  }

  return new Response('OK', { status: 200 });
}`;

const defaultData: ProjectDetailProps = {
  title: "Ayoola Property Management (APMS)",
  subtitle: "Enterprise-grade real estate operations platform",
  challenge:
    "Managing real-time rent settlements via Paystack webhooks posed significant concurrency and race-condition threats. When multiple webhooks hit our endpoints simultaneously for the same transaction, it risked double-crediting tenant accounts or creating orphaned settlement ledgers in our platform. We had to guarantee idempotency under heavy load constraints.",
  stack: {
    description: "Orchestrating robust data relations for the APMS ecosystem utilizing precise schema constraints.",
    components: [
      { name: "PostgreSQL", description: "ACID-compliant persistent data store with strict foreign-key relations.", icon: Database },
      { name: "Prisma ORM", description: "Type-safe database interactions with complex nested writes and interactive transactions.", icon: Server },
      { name: "Paystack / Webhooks", description: "Event-driven financial ledgers and automated disbursement splits.", icon: Webhook },
    ],
  },
  feature: {
    title: "Idempotent Webhook Transactions",
    description: "To ensure bulletproof reliability during rent settlements, we utilize Prisma interactive transactions ($transaction). This guarantees that updating the rent ledger and injecting the background payout task happen atomically. If the Paystack network flakes or our internal parsing fails, the entire transaction rolls back—preventing orphaned financial records.",
    codeSnippet: DEFAULT_CODE_SNIPPET,
    language: "typescript",
  },
  metrics: [
    { label: "Payout Accuracy", value: "99.9%", trend: "+100% Reliability", icon: CheckCircle2 },
    { label: "DB Queries", value: "40%", trend: "Optimized Load time", icon: Zap },
    { label: "Uptime", value: "99.99%", trend: "High availability", icon: Activity },
  ],
};

export function ProjectDetail(props: ProjectDetailProps) {
  // Merge incoming props with default template data
  const data = { ...defaultData, ...props };

  return (
    <div className="w-full max-w-6xl mx-auto px-6 pt-20 pb-28 font-sans text-slate-300">
      {/* Header section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="mb-16"
      >
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/10 bg-[#00f0ff]/10 mb-6">
          <ServerCrash className="w-4 h-4 text-[#00f0ff]" />
          <span className="text-xs font-medium text-[#00f0ff] uppercase tracking-wider">Architecture Deep Dive</span>
        </div>
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-white mb-4">{data.title}</h1>
        <p className="text-xl text-slate-400">{data.subtitle}</p>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Left Column: Challenge & Stack */}
        <div className="lg:col-span-4 space-y-12">
          {/* Section 1: The Challenge */}
          <section>
            <h2 className="text-white text-lg font-semibold mb-4 border-b border-white/10 pb-2">The Challenge</h2>
            <p className="leading-relaxed text-sm">{data.challenge}</p>
          </section>

          {/* Section 2: Stack Trace */}
          <section>
            <h2 className="text-white text-lg font-semibold mb-4 border-b border-white/10 pb-2">Stack Trace</h2>
            <p className="text-sm mb-6">{data.stack?.description}</p>
            <div className="space-y-4">
              {data.stack?.components.map((comp, idx) => {
                const Icon = comp.icon;
                return (
                  <div key={idx} className="flex gap-4 items-start p-4 rounded-xl bg-white/5 border border-white/5">
                    <div className="p-2 rounded-lg bg-[#020617] border border-white/10">
                      <Icon className="w-5 h-5 text-[#0ea5e9]" />
                    </div>
                    <div>
                      <h4 className="text-white text-sm font-medium mb-1">{comp.name}</h4>
                      <p className="text-xs text-slate-400 leading-relaxed">{comp.description}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        </div>

        {/* Right Column: Feature Spotlight & Outcomes */}
        <div className="lg:col-span-8 space-y-12">
          {/* Section 3: Feature Spotlight */}
          <section>
            <h2 className="text-white text-lg font-semibold mb-4 border-b border-white/10 pb-2">Feature Spotlight</h2>
            <div className="bg-[#0a0f25] rounded-3xl border border-white/10 overflow-hidden shadow-2xl flex flex-col md:flex-row">
              {/* Logic Explanation */}
              <div className="w-full md:w-5/12 p-8 border-b md:border-b-0 md:border-r border-white/10 flex flex-col justify-center">
                <h3 className="text-xl font-semibold text-white mb-4">{data.feature?.title}</h3>
                <p className="text-sm leading-relaxed text-slate-400">
                  {data.feature?.description}
                </p>
              </div>
              
              {/* Code Snippet */}
              <div className="w-full md:w-7/12 relative text-sm">
                <Highlight
                  theme={themes.nightOwl}
                  code={data.feature?.codeSnippet || ""}
                  language={data.feature?.language as any}
                >
                  {({ className, style, tokens, getLineProps, getTokenProps }) => (
                    <pre
                      className={`${className} p-6 overflow-x-auto h-full m-0 bg-transparent relative z-10`}
                      style={style}
                    >
                      {tokens.map((line, i) => (
                        <div key={i} {...getLineProps({ line })} className="table-row">
                          <span className="table-cell text-right pr-4 select-none opacity-30 text-xs font-mono">
                            {i + 1}
                          </span>
                          <span className="table-cell whitespace-pre font-mono">
                            {line.map((token, key) => (
                              <span key={key} {...getTokenProps({ token })} />
                            ))}
                          </span>
                        </div>
                      ))}
                    </pre>
                  )}
                </Highlight>
                <div className="absolute inset-0 bg-gradient-to-tr from-[#00f0ff]/5 to-transparent pointer-events-none" />
              </div>
            </div>
          </section>

          {/* Section 4: Performance Metric */}
          <section>
            <h2 className="text-white text-lg font-semibold mb-6 border-b border-white/10 pb-2">Outcomes & Metrics</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {data.metrics?.map((metric, idx) => {
                const Icon = metric.icon;
                return (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.1 }}
                    className="p-6 rounded-2xl bg-gradient-to-br from-white/5 to-[#0a0f25] border border-white/10 relative overflow-hidden group"
                  >
                    <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-30 transition-opacity">
                      <Icon className="w-16 h-16 text-[#00f0ff]" />
                    </div>
                    <div className="relative z-10">
                      <p className="text-sm text-slate-400 mb-2">{metric.label}</p>
                      <h4 className="text-3xl font-bold text-white mb-2">{metric.value}</h4>
                      <div className="inline-flex items-center text-xs text-[#fbbf24] bg-[#fbbf24]/10 px-2 py-1 rounded">
                        {metric.trend}
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
