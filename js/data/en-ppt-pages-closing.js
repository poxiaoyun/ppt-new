/* ==========================================================================
   English PPT Pages · Solutions, Business Model, Cases & Closing (P22–P26)
   ========================================================================== */

(function register(global, factory) {
  const NS = (global.PXSPresentation = global.PXSPresentation || {});
  NS.__sources = NS.__sources || [];
  NS.__sources.push(`(${factory.toString()})(typeof globalThis !== "undefined" ? globalThis : window);`);
  factory(global);
})(typeof globalThis !== "undefined" ? globalThis : window, function (global) {
  "use strict";

  const NS = (global.PXSPresentation = global.PXSPresentation || {});

  NS._dataKit.registerLocalePptSection("en", "closing", [
    /* P22 Solution 01 */
    {
      id: "ppt-20",
      chapter: "Solutions",
      eyebrow: "SOLUTION 01 · REGIONAL & TELECOM AI CENTERS",
      title: "Upgrade from Bare-Metal Leasing to Compute & Token Retail",
      subtitle:
        "Solves SMB adoption barriers by turning idle capacity into standardized, ready-to-call Model APIs alongside container leasing.",
      layout: "split-feature",
      columns: 1,
      accentTone: "blue",
      metrics: [
        {
          id: "p20-m1",
          value: "+45%",
          label: "Higher Long-Tail & Fragmented Compute Absorption",
          note: "Before vs. after adding Token API retail to bare-metal leasing (2025–2026)"
        },
        {
          id: "p20-m2",
          value: "Minutes",
          label: "Self-Service Tenant Onboarding & API Activation",
          note: "White-label OEM portal ready for instant purchase"
        }
      ],
      cards: [
        {
          id: "p20-c1",
          tag: "Commercial Architecture",
          tone: "blue",
          title: "Host Flagship Models on Multi-Silicon Pools & Monetize via Billing Center",
          body: "Run DeepSeek, Qwen, and vertical models continuously across Ascend or GPU pools—selling wholesale GPU-hours alongside tiered input/output/cache/reasoning Token APIs and monthly packages."
        }
      ],
      media: {
        position: "right",
        ratio: 54,
        sourceType: "diagram",
        diagramId: "regional-token-retail"
      }
    },

    /* P23 Solution 02 & 03 */
    {
      id: "ppt-21",
      chapter: "Solutions",
      eyebrow: "SOLUTION 02 & 03 · ENTERPRISE PRIVATE CLOUD & UNIVERSITIES",
      title: "One Modular Foundation for Compliant Enterprises & Research Labs",
      subtitle:
        "Tailor modules to buyer priorities—strict intranet governance for enterprises, or high-concurrency shared compute for academia.",
      layout: "split-feature",
      columns: 1,
      accentTone: "emerald",
      metrics: [
        {
          id: "p21-m1",
          value: "100% Private",
          label: "Core Datasets & Encrypted Weights Stay On-Premises",
          note: "Supports enterprise security & regulatory compliance"
        },
        {
          id: "p21-m2",
          value: "3–5x",
          label: "More Concurrent Research Teams on the Same Hardware",
          note: "vGPU/vNPU slicing + 3-min VS Code onboarding"
        }
      ],
      cards: [
        {
          id: "p21-c1",
          tag: "Enterprise / Finance / Gov Cloud",
          tone: "violet",
          title: "Air-Gapped Deployment, 3-Tier Org Isolation & Encrypted Model Auditing",
          body: "Deploys offline with enterprise SSO and Group → Subsidiary → Workspace quota isolation; copy-proof model storage and bidirectional gateway guardrails enforce strict GenAI compliance.",
          kv: [
            {
              k: "Core Value",
              v: "Zero Data Exfiltration · Full Security & Audit Readiness"
            }
          ]
        },
        {
          id: "p21-c2",
          tag: "Universities & AI Research Labs",
          tone: "emerald",
          title: "Fine-Grained Slicing & Shared Preheated Datasets End Peak Queuing",
          body: "vGPU/vNPU slicing and idle auto-sleep relieve lab bottlenecks; 30+ dev templates launch VS Code in 3 minutes, while Moha shares single-copy preheated foundation models and Space research demos.",
          kv: [
            {
              k: "Core Value",
              v: "3-Min Env Setup · Reusable Academic Model Genealogy"
            }
          ]
        }
      ],
      media: {
        position: "left",
        ratio: 54,
        sourceType: "diagram",
        diagramId: "dual-scenario-blueprint"
      }
    },

    /* P24 Business Model */
    {
      id: "ppt-22",
      chapter: "Business Model",
      eyebrow: "BUSINESS MODEL · FLEXIBLE LICENSING & PARTNERSHIPS",
      title: "Tiered Per-Card Licensing, OEM Customization & Co-Development",
      subtitle:
        "Transparent scaling from initial POC to thousand-card clusters with flexible software licensing and ecosystem collaboration models.",
      layout: "split-feature",
      columns: 1,
      accentTone: "amber",
      cards: [
        {
          id: "p22-c1",
          tag: "Per-GPU/NPU Tiered Licensing",
          tone: "blue",
          title: "Transparent Card-Count Pricing, Modular Selection & Smooth Scaling",
          body: "Licensed transparently by managed accelerator count with à-la-carte selection of Rune Compute, RuneBox, Moha Hub, AIRouter, Billing, and 3D Digital Twin; supports annual subscription or perpetual buyout after a free POC."
        },
        {
          id: "p22-c2",
          tag: "OEM & Ecosystem Partnerships",
          tone: "emerald",
          title: "White-Label OEM Delivery, Industry Editions & Joint Co-Operations",
          body: "Offers full-stack white-label OEM branding, SSO/ERP integration, bespoke feature co-development, pre-installed AI appliance bundling with hardware vendors, and joint AI center operations."
        }
      ],
      media: {
        position: "right",
        ratio: 55,
        sourceType: "diagram",
        diagramId: "commercial-cooperation-models"
      }
    },

    /* P25 Customer Cases */
    {
      id: "ppt-23",
      chapter: "Customer Cases",
      eyebrow: "CUSTOMER SUCCESS · BENCHMARK DEPLOYMENTS",
      title: "400-Card Ascend Center Live in Production Across Multiple Industries",
      subtitle: "",
      layout: "panoramic-stage",
      columns: 2,
      accentTone: "blue",
      cards: [
        {
          id: "p23-c1",
          tag: "Regional AI Center Flagship",
          tone: "blue",
          title: "400-Card Huawei Ascend Center in Sichuan: 10B+ Monthly Commercial Tokens",
          body: "Pools 400 Ascend 910 cards across two datacenters running 16–32 card PD-disaggregated flagship inference and 10+ TB of domain corpora for smart transport, logistics, and emergency response agents.",
          kv: [
            {
              k: "Live Proof",
              v: "24/7 Multi-Industry Agent Traffic · >97% Gateway Health"
            }
          ]
        },
        {
          id: "p23-c2",
          tag: "Cross-Industry Adoption",
          tone: "emerald",
          title: "Proven Across Oil & Gas, Steel, Smart Cities & Top Universities",
          body: "Powers private visual inspection and safety Q&A in energy and metallurgy, secures custom fine-tuned models in smart-city hubs, and supports high-concurrency AI teaching at leading universities."
        }
      ],
      media: {
        position: "right",
        ratio: 54,
        sourceType: "diagram",
        diagramId: "sichuan-benchmark-topology"
      }
    },

    /* P26 Closing CTA */
    {
      id: "ppt-24",
      chapter: "Closing",
      eyebrow: "PARTNER WITH POXIAOSHI · DEMO & ON-PREMISES POC",
      title: "Book an On-Premises POC to Turn Compute into Business Impact",
      subtitle:
        "Request a complimentary 1-on-1 heterogeneous architecture review and an offline POC license to validate the full stack inside your own intranet.",
      layout: "closing-cta",
      columns: 2,
      cards: [
        {
          id: "p24-c1",
          tag: "STEP 01 · FAST VALIDATION",
          tone: "blue",
          title: "Architecture Assessment & Offline POC",
          body: "Evaluate your existing GPU/Ascend fleet and benchmark PD inference, copy-proof vaulting, and gateway billing via offline bundles."
        },
        {
          id: "p24-c2",
          tag: "STEP 02 · PRODUCTION LAUNCH",
          tone: "emerald",
          title: "HA Production Rollout & Vendor SLA",
          body: "Complete multi-cluster production delivery, white-label OEM branding, and 24/7 enterprise vendor SLA support."
        }
      ],
      media: {
        position: "none",
        ratio: 45,
        sourceType: "diagram",
        diagramId: "hero-prism"
      }
    }
  ]);
});
