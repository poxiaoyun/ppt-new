/* ==========================================================================
   English PPT Pages · Cover, Industry, Company & Product Overview (P01–P10)
   ========================================================================== */

(function register(global, factory) {
  const NS = (global.PXSPresentation = global.PXSPresentation || {});
  NS.__sources = NS.__sources || [];
  NS.__sources.push(`(${factory.toString()})(typeof globalThis !== "undefined" ? globalThis : window);`);
  factory(global);
})(typeof globalThis !== "undefined" ? globalThis : window, function (global) {
  "use strict";

  const NS = (global.PXSPresentation = global.PXSPresentation || {});

  NS._dataKit.registerLocalePptSection("en", "intro", [
    /* P01 Cover */
    {
      id: "ppt-01",
      chapter: "Cover",
      eyebrow: "ENTERPRISE AI COMPUTING PLATFORM · RELEASE 2.0",
      useGlobalTitle: true,
      title: "RUNE AI Enterprise Computing Platform 2.0",
      subtitle:
        "Heterogeneous GPU/NPU scheduling, private AI Hub, enterprise model gateway, and double-entry billing in one stack—deployed air-gapped in as fast as 0.5 days.",
      layout: "cover-hero",
      columns: 2,
      cards: [
        {
          id: "p01-c1",
          tag: "Heterogeneous Compute",
          tone: "blue",
          title: "+40% Multi-Silicon Pooling Efficiency",
          body: ""
        },
        {
          id: "p01-c2",
          tag: "Private Model Vault",
          tone: "blue",
          title: "Encrypted Weights, Usable Yet Uncopyable",
          body: ""
        },
        {
          id: "p01-c3",
          tag: "Agent Traffic Governance",
          tone: "violet",
          title: "Millisecond Failover & Dual Guardrails",
          body: ""
        },
        {
          id: "p01-c4",
          tag: "Automated Billing",
          tone: "violet",
          title: "Unified GPU-Hour & Token Settlement",
          body: ""
        }
      ],
      media: {
        position: "background",
        ratio: 48,
        sourceType: "image",
        diagramId: "hero-prism",
        imageUrl: "assets/brand/cover-ppt-bg.jpg",
        fit: "cover"
      }
    },

    /* P02 Industry Context 01 */
    {
      id: "ppt-02",
      chapter: "Industry Context",
      eyebrow: "INDUSTRY CONTEXT 01 · MARKET REALITY",
      title: "Beyond GPU Scarcity: <10% Production Adoption Is the Real Bottleneck",
      subtitle:
        "National AI compute has surpassed 1,590 EFLOPS, yet most enterprise pilots stall between proof-of-concept and scaled monetization.",
      layout: "split-feature",
      columns: 1,
      accentTone: "blue",
      metrics: [
        {
          id: "p02-m1",
          value: "1,590 EFLOPS",
          label: "Total National AI Compute Capacity",
          note: "MIIT press briefing (China AI compute capacity, as of end-2025); domestic silicon rising"
        },
        {
          id: "p02-m2",
          value: "88% vs <10%",
          label: "Enterprise AI Exploration vs. Production Scale",
          note: "McKinsey 'The State of AI' (2025): adoption in ≥1 function vs. enterprise/agent scale"
        }
      ],
      cards: [
        {
          id: "p02-c1",
          tag: "Core Bottleneck",
          tone: "blue",
          title: "Compute Is Available—Software Engineering & Operations Are Missing",
          body: "Hardware alone no longer differentiates AI centers. Turning raw accelerators into secure, observable, and monetizable AI services requires a unified software foundation."
        }
      ],
      media: {
        position: "right",
        ratio: 54,
        sourceType: "diagram",
        diagramId: "chasm-ribbon"
      }
    },

    /* P03 Industry Context 02 */
    {
      id: "ppt-03",
      chapter: "Industry Context",
      eyebrow: "INDUSTRY CONTEXT 02 · DUAL FRACTURE",
      title: "Compute Fragmentation & Operational Gaps Stall Monetization",
      subtitle:
        "Most AI centers and enterprises face two structural gaps across underlying heterogeneous infrastructure and upper-layer commercial operations.",
      layout: "split-feature",
      columns: 1,
      accentTone: "violet",
      cards: [
        {
          id: "p03-c1",
          tag: "Infrastructure Gap",
          tone: "blue",
          title: "Siloed Multi-Vendor Silicon, Slow Cold Starts & Unprotected Weights",
          body: "NVIDIA and domestic accelerators are managed separately, causing simultaneous queuing and idle waste. Concurrent pulls of 100GB+ weights choke storage, while fine-tuned models lack copy protection."
        },
        {
          id: "p03-c2",
          tag: "Operations Gap",
          tone: "violet",
          title: "Ungoverned Agent Traffic, Bare-Metal Only Sales & Manual Reconciliation",
          body: "High-frequency AI Agent calls lack failover and bidirectional content guardrails. Bare-metal leasing leaves long-tail capacity idle, while month-end spreadsheet billing blocks scale."
        }
      ],
      media: {
        position: "right",
        ratio: 54,
        sourceType: "diagram",
        diagramId: "dual-fracture-anatomy"
      }
    },

    /* P04 Company Profile 01 */
    {
      id: "ppt-04",
      chapter: "Company Profile",
      eyebrow: "ABOUT POXIAOSHI 01 · CLOUD-NATIVE DNA",
      title: "A Decade of Cloud-Native Engineering, Hardware-Neutral by Design",
      subtitle:
        "Poxiaoshi builds full-stack AI infrastructure software free from single-vendor hardware or public-cloud lock-in.",
      layout: "split-feature",
      columns: 1,
      accentTone: "emerald",
      cards: [
        {
          id: "p04-c1",
          tag: "Full-Stack Self-Developed",
          tone: "blue",
          title: "Proven Open-Source Cloud-Native Roots Across Scheduling, Hub & Gateway",
          body: "Led by veterans of large-scale container platforms (creators of KubeGems), Poxiaoshi builds its scheduling engine, P2P preheating, private model hub, and high-speed gateway completely in-house."
        },
        {
          id: "p04-c2",
          tag: "Multi-Silicon Neutrality",
          tone: "emerald",
          title: "Unified Support for NVIDIA & Domestic Accelerators, Air-Gapped Ready",
          body: "Delivers unified pooling and observability across NVIDIA, Ascend, Hygon, MetaX, and more—giving customers full hardware bargaining power and zero public-internet dependency.",
          kv: [
            {
              k: "Delivery Assurance",
              v: "100% Air-Gapped Offline Packages · Enterprise Security & Compliance Ready"
            }
          ]
        }
      ],
      partners: [
        { id: "p04-pt1", name: "Basra Oil Company (BOC)", logoUrl: "assets/customers/basra.png" },
        { id: "p04-pt2", name: "Anton Oilfield Services", logoUrl: "assets/customers/anton.png" },
        { id: "p04-pt3", name: "China Mobile", logoUrl: "assets/customers/china-mobile.png" },
        { id: "p04-pt4", name: "NVIDIA", logoUrl: "assets/customers/nvidia.png" },
        { id: "p04-pt5", name: "China Earthquake Networks Center", logoUrl: "assets/customers/cenc.png" },
        { id: "p04-pt6", name: "SWUFE", logoUrl: "assets/customers/swufe.png" },
        { id: "p04-pt7", name: "Xi'an Jiaotong University", logoUrl: "assets/customers/swjtu.png" },
        { id: "p04-pt8", name: "CloudMinds Robotics", logoUrl: "assets/customers/cloudminds.png" },
        { id: "p04-pt9", name: "Wanwu Zhilian", logoUrl: "assets/customers/wanwuzhilian.png" }
      ],
      media: {
        position: "left",
        ratio: 53,
        sourceType: "diagram",
        diagramId: "xinchuang-ecosystem-orbit"
      }
    },

    /* P05 Company Profile 02 */
    {
      id: "ppt-05",
      chapter: "Company Profile",
      eyebrow: "ABOUT POXIAOSHI 02 · PRODUCTION TRACK RECORD",
      title: "Production-Proven on 100+ PFLOPS Clusters & Multi-Industry Deployments",
      subtitle:
        "Continuously operating in large regional AI centers and leading energy, manufacturing, and university environments under high concurrency.",
      layout: "split-feature",
      columns: 1,
      accentTone: "blue",
      metrics: [
        {
          id: "p05-m1",
          value: "400 NPUs",
          label: "Dual-DC Ascend 910 Production Cluster · 100+ PFLOPS",
          note: "24/7 card-level telemetry, zero major incidents (Sichuan regional center, H2 2025–2026)"
        },
        {
          id: "p05-m2",
          value: "10B+ / mo",
          label: "Monthly Production Commercial Token Throughput",
          note: "Same 400-card cluster live telemetry (H2 2025–2026); >97% gateway health"
        }
      ],
      cards: [
        {
          id: "p05-c1",
          tag: "Commercial Footprint",
          tone: "blue",
          title: "50+ Verified Templates Running Across AI Centers, Energy, Industry & Academia",
          body: "Supports dual-DC heterogeneous pooling, multi-node PD-disaggregated inference, and automated multi-tenant billing—delivered air-gapped and ready for day-one operations."
        }
      ],
      media: {
        position: "right",
        ratio: 53,
        sourceType: "diagram",
        diagramId: "dual-cluster-pulse"
      }
    },

    /* P06 Product Overview 01 */
    {
      id: "ppt-06",
      chapter: "Product Overview",
      eyebrow: "PRODUCT OVERVIEW 01 · SIX CORE PRODUCTS",
      title: "Product Suite: Six Integrated Modules Delivering Full-Stack AI Compute",
      subtitle:
        "From heterogeneous scheduling, cloud DevBox, and private AI Hub to model gateway, double-entry billing, and 3D digital twin—unified out of the box.",
      layout: "product-cards",
      columns: 3,
      accentTone: "blue",
      cards: [
        {
          id: "p06-c1",
          tag: "01 · Compute Scheduler",
          tone: "blue",
          logoUrl: "assets/brand/products/rune.svg",
          logoFit: "contain",
          title: "Rune Compute",
          body: "Abstracts NVIDIA and domestic accelerators into unified pools to boost effective utilization.",
          kv: [{ k: "Key Impact", v: "+40% Effective Utilization" }],
          bullets: [
            "Unified governance for NVIDIA, Ascend, Hygon DCU & more",
            "Guaranteed quotas + tidal borrowing across compute pools",
            "Dual-ecosystem PD disaggregation & 100GB+ fast preheating"
          ]
        },
        {
          id: "p06-c2",
          tag: "02 · Cloud DevBox",
          tone: "emerald",
          logoUrl: "assets/brand/products/runebox.png",
          logoFit: "contain",
          title: "RuneBox DevBox",
          body: "Combines second-level container startup with VM-grade persistent Linux environments.",
          kv: [{ k: "Core Feature", v: "SSH Direct · Full Persistence" }],
          bullets: [
            "Native SSH for VS Code, Cursor, JetBrains & terminals",
            "Full-disk persistence across restarts, sleep & resizing",
            "One-click environment snapshots, rollback & team cloning"
          ]
        },
        {
          id: "p06-c3",
          tag: "03 · Private AI Hub",
          tone: "violet",
          logoUrl: "assets/brand/products/moha.svg",
          logoFit: "contain",
          title: "Moha AI Hub",
          body: "On-premises Hugging Face alternative uniting four AI asset types, SDKs, collaboration & vaulting.",
          kv: [{ k: "Security", v: "4 Asset Types · Copy-Proof" }],
          bullets: [
            "Hosts models, datasets, images & interactive Space apps",
            "Moha Python SDK / CLI fast pull & team review workflows",
            "Ciphertext storage & in-memory decryption prevent leaks"
          ]
        },
        {
          id: "p06-c4",
          tag: "04 · Model Gateway",
          tone: "amber",
          logoUrl: "assets/brand/products/airouter.svg",
          logoFit: "contain",
          title: "AIRouter Gateway",
          body: "High-availability LLM routing & monetization hub with failover, guardrails, and subscriptions.",
          kv: [{ k: "Monetization", v: "Plans · Tiered Limits · Vouchers" }],
          bullets: [
            "Multi-channel failover & bidirectional content filtering",
            "Multi-dimensional Token metering, subscriptions & packs",
            "Plan-linked RPM/TPM throttling & voucher redemption"
          ]
        },
        {
          id: "p06-c5",
          tag: "05 · Financial Billing",
          tone: "blue",
          logoUrl: "assets/brand/products/billing.png",
          logoFit: "contain",
          title: "Billing Center",
          body: "Replaces manual spreadsheets by unifying GPU-hour and Token usage in one double-entry ledger.",
          kv: [{ k: "Accounting", v: "Double-Entry · Real-Time Audit" }],
          bullets: [
            "Single ledger for GPU leasing, Token API & subscriptions",
            "Prepaid wallets, tiered discounts, chargeback & alerts",
            "Automated financial statements for internal & external ops"
          ]
        },
        {
          id: "p06-c6",
          tag: "06 · 3D DC Operations",
          tone: "slate",
          logoUrl: "assets/brand/products/digital-twin.png",
          logoFit: "contain",
          title: "3D Digital Twin",
          body: "Maps physical data centers to live cluster telemetry with automated zero-touch hardware inventory.",
          kv: [{ k: "Ops View", v: "Room → Rack → Node → Card" }],
          bullets: [
            "4-level 3D drill-down into temp, power & utilization maps",
            "Auto-discovered hardware ledger & instant fault isolation",
            "Multi-cluster panoramic view for NOC ops & executive demos"
          ]
        }
      ],
      media: {
        position: "none",
        ratio: 54,
        sourceType: "diagram",
        diagramId: "three-engines-iso"
      }
    },

    /* P07 Product Overview 02 */
    {
      id: "ppt-07",
      chapter: "Product Overview",
      eyebrow: "PRODUCT OVERVIEW 02 · FIVE PORTALS",
      title: "Five Decoupled Portals: Frictionless Self-Service & Full OEM Branding",
      subtitle:
        "Keeps developers focused on model engineering while empowering ops, finance, and infrastructure teams with dedicated governance consoles.",
      layout: "split-feature",
      columns: 1,
      accentTone: "violet",
      cards: [
        {
          id: "p07-c1",
          tag: "Developer & Ecosystem Side",
          tone: "blue",
          title: "Portal Marketplace & Tenant Self-Service Console",
          body: "Portal delivers custom white-label branding for model catalogs and compute packages; Console gives AI teams self-service access to inference, fine-tuning, RuneBox, and Moha Hub."
        },
        {
          id: "p07-c2",
          tag: "Operations & Governance Side",
          tone: "violet",
          title: "BOSS, Billing Center & 3D Digital Twin Consoles",
          body: "Purpose-built for operations, finance, and datacenter teams to govern multi-cluster quotas, gateway routes, double-entry financial ledgers, and 3D rack-to-card telemetry."
        }
      ],
      media: {
        position: "left",
        ratio: 54,
        sourceType: "diagram",
        diagramId: "five-portals-arc"
      }
    },

    /* P08 System Architecture */
    {
      id: "ppt-08",
      chapter: "Product Overview",
      eyebrow: "SYSTEM ARCHITECTURE · FOUR-LAYER DESIGN",
      title: "Platform Architecture: Four Decoupled Layers, Zero-Downtime Upgrades",
      subtitle: "",
      layout: "panoramic-stage",
      columns: 2,
      accentTone: "blue",
      cards: [
        {
          id: "p08-c1",
          tag: "Four Loosely Coupled Layers",
          tone: "blue",
          title: "Clean Separation from Multi-Silicon Foundation to Five Portals",
          body: "L1–L4 boundaries stay crisp: L1 abstracts heterogeneous chips and storage, L2 pools and accelerates compute, L3 delivers six core engines, and L4 serves five specialized portals."
        },
        {
          id: "p08-c2",
          tag: "Security & Autonomous Clusters",
          tone: "emerald",
          title: "Full-Stack Compliance & Control-Plane Isolation for Uninterrupted AI Jobs",
          body: "Multi-tenant isolation, copy-proof model vaults, unified auditing, and 3D telemetry span all layers; decoupled cluster runtimes keep training and inference online during upgrades."
        }
      ],
      media: {
        position: "right",
        ratio: 54,
        sourceType: "diagram",
        diagramId: "four-layer-iso"
      }
    },

    /* P09 Core Value */
    {
      id: "ppt-09",
      chapter: "Product Overview",
      eyebrow: "PROBLEM SOLVING · CORE VALUE",
      title: "Core Value: Replace 7–8 Stitched OSS Tools, Deploy in 0.5 Days",
      subtitle:
        "Eliminates 9–12 months of fragile custom integration across separate schedulers, registries, gateways, and billing tools.",
      layout: "split-feature",
      columns: 1,
      accentTone: "emerald",
      metrics: [
        {
          id: "p09-m1",
          value: "0.5 Days",
          label: "Fastest Full-Stack Air-Gapped Deployment",
          note: "Driver-ready hosts via standard offline bundle; replaces 9–12 mo assembly"
        },
        {
          id: "p09-m2",
          value: "50%+",
          label: "Lower Integration & Long-Term Operations TCO",
          note: "24-month TCO model vs. DIY 7–8 OSS tools on a 100-card cluster (2026)"
        }
      ],
      cards: [
        {
          id: "p09-c1",
          tag: "Unified Identity & Ledger",
          tone: "blue",
          title: "Single Source of Truth for Accounts, Quotas, Telemetry & Billing",
          body: "Org RBAC, workspace quotas, real-time card metrics, and billing orders share one data plane—eliminating brittle sync scripts and enabling exact per-job and per-token auditing."
        },
        {
          id: "p09-c2",
          tag: "Air-Gapped Sovereignty",
          tone: "emerald",
          title: "Public-Cloud Self-Service Experience, 100% Inside Your Intranet",
          body: "Delivered via verified offline bundles with zero external network dependency—keeping sensitive datasets, fine-tuned weights, and prompts strictly inside your security perimeter."
        }
      ],
      media: {
        position: "left",
        ratio: 54,
        sourceType: "diagram",
        diagramId: "architecture-tco-curve"
      }
    },

    /* P10 Competitive Differentiation */
    {
      id: "ppt-10",
      chapter: "Product Overview",
      eyebrow: "COMPETITIVE DIFFERENTIATION · LANDSCAPE MATRIX",
      title: "Differentiation: Zero Cloud or Hardware Lock-In, Scheduling Meets Ops",
      subtitle:
        "Preserves hardware bargaining power and data sovereignty while integrating a private AI Hub, high-speed gateway, and double-entry billing.",
      layout: "comparison-matrix",
      columns: 2,
      accentTone: "blue",
      table: {
        headers: [
          "Evaluation Dimension",
          "Public Cloud AI Platforms",
          "Hardware-Locked Platforms",
          "DIY Open-Source Stack",
          "Poxiaoshi RUNE AI 2.0"
        ],
        highlightCol: 4,
        rows: [
          [
            "Sovereignty & OEM",
            "Multi-tenant cloud hosted; high private-deploy overhead",
            "Private deploy, but rigid vendor lock-in",
            "Private, lacks unified portal & OEM",
            "Air-gapped offline + 5-portal OEM"
          ],
          [
            "Heterogeneous Pooling",
            "Cloud-owned instance SKUs only",
            "Single chip vendor ecosystem only",
            "Fragmented metrics & custom glue code",
            "Unified NVIDIA & domestic NPU pools"
          ],
          [
            "Cold Start & Vaulting",
            "No private P2P warmup or local vault",
            "Shared storage chokes under concurrency",
            "No P2P preheating or memory decryption",
            "5–8x faster P2P warmup + copy-proof vault"
          ],
          [
            "AI Hub & Model Gateway",
            "Split into pricey standalone cloud SKUs",
            "Hardware-focused; no Hub or gateway",
            "Siloed logins; no content guardrails",
            "Built-in Moha Hub + DB-free fast gateway"
          ],
          [
            "Commercial Billing",
            "Cloud vendor bills you—not your tenants",
            "Ops-only; no commercial plans/ledger",
            "No double-entry ledger; manual Excel",
            "Billing Center: GPU-hour + Token ledger"
          ]
        ]
      },
      callout: {
        label: "Key Takeaway",
        text: "Poxiaoshi is one of the few neutral vendors delivering heterogeneous scheduling, a private Hugging Face-class AI Hub, a high-speed model gateway, and commercial billing in one air-gapped platform."
      },
      media: {
        position: "none",
        ratio: 50,
        sourceType: "diagram",
        diagramId: "three-engines-iso"
      }
    }
  ]);
});
