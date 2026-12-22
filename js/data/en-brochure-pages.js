/* ==========================================================================
   English A4 Whitepaper Pages · Cover & 12 Chapters (WP00–WP12, 13 Pages)
   ========================================================================== */

(function register(global, factory) {
  const NS = (global.PXSPresentation = global.PXSPresentation || {});
  NS.__sources = NS.__sources || [];
  NS.__sources.push(`(${factory.toString()})(typeof globalThis !== "undefined" ? globalThis : window);`);
  factory(global);
})(typeof globalThis !== "undefined" ? globalThis : window, function (global) {
  "use strict";

  const NS = (global.PXSPresentation = global.PXSPresentation || {});

  NS._dataKit.registerLocaleBrochurePages("en", [
    /* WP00 Cover (Page 01) */
    {
      id: "wp-00",
      chapter: "Cover",
      eyebrow: "PRODUCT WHITEPAPER · RELEASE 2.0",
      useGlobalTitle: true,
      title: "RUNE AI Enterprise Computing Platform 2.0",
      subtitle:
        "Heterogeneous GPU/NPU scheduling, private AI Hub, enterprise model gateway, and double-entry billing in one stack—deployed air-gapped in as fast as 0.5 days.",
      lead: "This whitepaper outlines the six-module architecture of Poxiaoshi RUNE AI 2.0—covering heterogeneous compute pooling, RuneBox cloud DevBox, Moha AI Hub, AIRouter gateway, 3D digital twin, and commercial billing—as an end-to-end blueprint for regional AI centers, enterprises, and universities.",
      layout: "wp-cover-page",
      columns: 1,
      media: {
        position: "background",
        ratio: 50,
        sourceType: "image",
        diagramId: "hero-prism",
        imageUrl: "assets/brand/cover-brochure-bg.jpg",
        fit: "cover"
      }
    },

    /* WP01 Industry Context (Page 02) */
    {
      id: "wp-01",
      chapter: "Industry Context",
      eyebrow: "01 · INDUSTRY CONTEXT",
      title: "Beyond GPU Scarcity: Bridging Engineering & Ops Unlocks ROI",
      subtitle:
        "With national AI compute surpassing 1,590 EFLOPS, unified software for compute, models, gateway, and billing is essential to cross the production chasm.",
      lead: "China's AI infrastructure has moved past pure hardware acquisition. The real barrier to ROI is the gap between 88% enterprise exploration and <10% production scale. RUNE AI 2.0 replaces 7–8 stitched open-source tools with one air-gapped platform—unifying NVIDIA and domestic silicon, securing weights in copy-proof vaults, and automating GPU-hour and Token settlement.",
      layout: "wp-standard-page",
      columns: 2,
      metrics: [
        {
          id: "w01-m1",
          value: "1,590 EFLOPS",
          label: "Total National AI Compute Capacity",
          note: "Public industry statistics; domestic chips rising rapidly"
        },
        {
          id: "w01-m2",
          value: "88% vs <10%",
          label: "Exploration Pilots vs. Scaled Production",
          note: "Requires an integrated build-and-operate software stack"
        }
      ],
      cards: [
        {
          id: "w01-c1",
          tag: "Infrastructure Gap",
          tone: "blue",
          title: "Fragmented Multi-Silicon & Unprotected Model Assets",
          body: "Mixed NVIDIA and domestic cards suffer queuing alongside idle waste; concurrent pulls of 100GB+ models choke shared storage, while fine-tuned weights lack copy protection."
        },
        {
          id: "w01-c2",
          tag: "Operations Gap",
          tone: "violet",
          title: "Ungoverned Agent Traffic & Single-Mode Monetization",
          body: "High-frequency AI Agents lack content guardrails and failover; bare-metal leasing leaves long-tail compute idle, and manual month-end billing stalls commercial growth."
        }
      ],
      media: {
        position: "bottom",
        ratio: 44,
        sourceType: "diagram",
        diagramId: "chasm-ribbon",
        caption: "Fig 01 | Conversion losses from AI exploration (88%) to production (<10%) and Poxiaoshi's solution path"
      }
    },

    /* WP02 Company Profile (Page 03) */
    {
      id: "wp-02",
      chapter: "Company Profile",
      eyebrow: "02 · COMPANY PROFILE",
      title: "A Decade of Cloud-Native DNA, Proven on 100+ PFLOPS Clusters",
      subtitle:
        "Hardware-neutral, full-stack self-developed software that protects compute sovereignty without single-chip or cloud lock-in.",
      lead: "Chengdu Poxiaoshi Technology is built by cloud-native engineering veterans (creators of KubeGems) with deep expertise in container scheduling, distributed storage, and AI systems. Supported by local architecture and 24/7 SLA teams, RUNE AI 2.0 runs air-gapped across NVIDIA and domestic accelerators—proven in production on a 400-card Ascend center (100+ PFLOPS) serving 10B+ monthly tokens.",
      layout: "wp-standard-page",
      columns: 2,
      accentTone: "blue",
      metrics: [
        {
          id: "w02-m1",
          value: "400 NPUs",
          label: "Dual-DC Ascend Production Cluster · 100+ PFLOPS",
          note: "24/7 operation with zero major production incidents"
        },
        {
          id: "w02-m2",
          value: "10B+ / mo",
          label: "Monthly Commercial Token Throughput",
          note: "Verified live in regional AI center; >97% gateway health"
        }
      ],
      cards: [
        {
          id: "w02-c1",
          tag: "Full-Stack & Neutral",
          tone: "blue",
          title: "In-House Core Engines Across International & Domestic Silicon",
          body: "Scheduling, P2P preheating, private AI Hub, and model gateway are built in-house for offline air-gapped delivery, allowing flexible hardware selection in every expansion phase."
        },
        {
          id: "w02-c2",
          tag: "Turnkey Vendor Delivery",
          tone: "emerald",
          title: "End-to-End Support from Rack Commissioning to Commercial Ops",
          body: "Deployed across regional AI centers, oil & gas, metallurgy, smart cities, and top universities with full architecture planning, model tuning, and operations enablement."
        }
      ],
      partners: [
        { id: "w02-pt1", name: "Basra Oil Company (BOC)", logoUrl: "assets/customers/basra.png" },
        { id: "w02-pt2", name: "Anton Oilfield Services", logoUrl: "assets/customers/anton.png" },
        { id: "w02-pt3", name: "China Mobile", logoUrl: "assets/customers/china-mobile.png" },
        { id: "w02-pt4", name: "NVIDIA", logoUrl: "assets/customers/nvidia.png" },
        { id: "w02-pt5", name: "China Earthquake Networks Center", logoUrl: "assets/customers/cenc.png" },
        { id: "w02-pt6", name: "SWUFE", logoUrl: "assets/customers/swufe.png" },
        { id: "w02-pt7", name: "Xi'an Jiaotong University", logoUrl: "assets/customers/swjtu.png" },
        { id: "w02-pt8", name: "CloudMinds Robotics", logoUrl: "assets/customers/cloudminds.png" },
        { id: "w02-pt9", name: "Wanwu Zhilian", logoUrl: "assets/customers/wanwuzhilian.png" }
      ],
      media: {
        position: "bottom",
        ratio: 40,
        sourceType: "diagram",
        diagramId: "dual-cluster-pulse",
        caption: "Fig 02 | Dual-DC 400-card domestic compute pooling & 10B+ monthly commercial Token telemetry"
      }
    },

    /* WP03 Product Overview 6-Card Matrix (Page 04) */
    {
      id: "wp-03",
      chapter: "Product Overview",
      eyebrow: "03 · PRODUCT OVERVIEW",
      title: "Product Suite: Six Integrated Modules for Full-Stack AI Compute",
      subtitle:
        "Unified across heterogeneous pooling, RuneBox DevBox, Moha AI Hub, AIRouter gateway, Billing Center, and 3D Digital Twin.",
      lead: "",
      layout: "wp-product-cards",
      columns: 2,
      accentTone: "blue",
      cards: [
        {
          id: "w03-c1",
          tag: "01 · Compute Scheduler",
          tone: "blue",
          logoUrl: "assets/brand/products/rune.svg",
          logoFit: "contain",
          title: "Rune Compute",
          body: "Abstracts NVIDIA and domestic accelerators into unified pools to lift cluster utilization.",
          kv: [{ k: "Key Impact", v: "+40% Utilization" }],
          bullets: [
            "Unified governance for NVIDIA, Ascend, Hygon DCU & more",
            "Guaranteed quotas + tidal borrowing across compute pools",
            "Dual-ecosystem PD disaggregation & 100GB+ fast preheating"
          ]
        },
        {
          id: "w03-c2",
          tag: "02 · Cloud DevBox",
          tone: "emerald",
          logoUrl: "assets/brand/products/runebox.png",
          logoFit: "contain",
          title: "RuneBox DevBox",
          body: "Combines second-level container startup with VM-grade persistent Linux environments.",
          kv: [{ k: "Core Feature", v: "SSH Direct · Full Persist" }],
          bullets: [
            "Native SSH for VS Code, Cursor, JetBrains & terminals",
            "Full-disk persistence across restarts, sleep & resizing",
            "One-click environment snapshots, rollback & team cloning"
          ]
        },
        {
          id: "w03-c3",
          tag: "03 · Private AI Hub",
          tone: "violet",
          logoUrl: "assets/brand/products/moha.svg",
          logoFit: "contain",
          title: "Moha AI Hub",
          body: "On-premises Hugging Face alternative uniting four asset types, SDKs, collaboration & vaulting.",
          kv: [{ k: "Security", v: "4 Assets · Copy-Proof" }],
          bullets: [
            "Hosts models, datasets, images & interactive Space apps",
            "Moha Python SDK / CLI fast pull & team review workflows",
            "Ciphertext storage & in-memory decryption prevent leaks"
          ]
        },
        {
          id: "w03-c4",
          tag: "04 · Model Gateway",
          tone: "amber",
          logoUrl: "assets/brand/products/airouter.svg",
          logoFit: "contain",
          title: "AIRouter Gateway",
          body: "High-availability LLM routing & monetization hub with failover, guardrails & subscriptions.",
          kv: [{ k: "Monetization", v: "Plans · Limits · Vouchers" }],
          bullets: [
            "Multi-channel failover & bidirectional content filtering",
            "Multi-dimensional Token metering, subscriptions & packs",
            "Plan-linked RPM/TPM throttling & voucher redemption"
          ]
        },
        {
          id: "w03-c5",
          tag: "05 · Financial Billing",
          tone: "blue",
          logoUrl: "assets/brand/products/billing.png",
          logoFit: "contain",
          title: "Billing Center",
          body: "Replaces manual spreadsheets by unifying GPU-hour and Token usage in one ledger.",
          kv: [{ k: "Accounting", v: "Double-Entry · Real-Time" }],
          bullets: [
            "Single ledger for GPU leasing, Token API & subscriptions",
            "Prepaid wallets, tiered discounts, chargeback & alerts",
            "Automated statements for internal chargeback & external ops"
          ]
        },
        {
          id: "w03-c6",
          tag: "06 · 3D DC Operations",
          tone: "slate",
          logoUrl: "assets/brand/products/digital-twin.png",
          logoFit: "contain",
          title: "3D Digital Twin",
          body: "Maps physical data centers to live cluster telemetry with zero-touch hardware inventory.",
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
        ratio: 46,
        sourceType: "diagram",
        diagramId: "three-engines-iso"
      }
    },

    /* WP04 Architecture & Differentiation (Page 05) */
    {
      id: "wp-04",
      chapter: "Product Overview",
      eyebrow: "04 · ARCHITECTURE & DIFFERENTIATION",
      title: "Decoupled Control & Fast Data Planes Cut Total TCO by 50%+",
      subtitle:
        "Autonomous cluster runtimes and database-free inference routing reduce integration and long-term TCO by over 50% compared to DIY OSS stacks.",
      lead: "The centralized control plane manages IAM, auditing, and modular licensing, while managed clusters operate autonomously—keeping training and inference running uninterrupted during upgrades. AIRouter's forwarding plane avoids database lookups to sustain millisecond high-concurrency agent traffic.",
      layout: "wp-matrix-page",
      columns: 2,
      accentTone: "blue",
      table: {
        headers: [
          "Evaluation Dimension",
          "Public Cloud AI",
          "Hardware-Locked",
          "DIY OSS Stack",
          "Poxiaoshi RUNE AI 2.0"
        ],
        highlightCol: 4,
        rows: [
          [
            "Sovereignty & OEM",
            "Cloud black-box; costly private",
            "Private, rigid vendor lock-in",
            "Private, no unified OEM portal",
            "Air-gapped offline + 5-portal OEM"
          ],
          [
            "Multi-Silicon Pooling",
            "Cloud-owned SKUs only",
            "Single chip vendor only",
            "Fragmented metrics & custom glue",
            "Unified NVIDIA & domestic pools"
          ],
          [
            "Warmup & Vaulting",
            "No private P2P or local vault",
            "Shared storage I/O bottlenecks",
            "No P2P or memory decryption",
            "5–8x P2P warmup + copy-proof vault"
          ],
          [
            "Hub, Gateway & Billing",
            "Split into pricey cloud SKUs",
            "No AI Hub or double-entry ledger",
            "Siloed auth; manual Excel",
            "Moha Hub + DB-free gateway + Billing"
          ]
        ]
      },
      callout: {
        label: "Selection Insight",
        text: "Poxiaoshi preserves data sovereignty and hardware neutrality while compressing nearly a year of custom system assembly into an air-gapped 0.5-day deployment."
      },
      media: {
        position: "top",
        ratio: 44,
        sourceType: "diagram",
        diagramId: "four-layer-iso",
        caption: "Fig 04 | Four-layer decoupled architecture with autonomous clusters and fast inference plane"
      }
    },

    /* WP05 Heterogeneous Compute & Scheduling (Page 06) */
    {
      id: "wp-05",
      chapter: "Core Capabilities",
      eyebrow: "05 · HETEROGENEOUS COMPUTE & SCHEDULING",
      title: "Guaranteed Quotas & Tidal Borrowing Lift Utilization 40%+",
      subtitle:
        "Unifies mixed GPU and domestic accelerator fleets under strict multi-tenant quotas to maximize effective cluster utilization.",
      lead: "For enterprises with multi-generation accelerator fleets, RUNE AI normalizes hardware telemetry across vendors, enforces Cluster → Tenant → Workspace 3-tier quotas, and applies tailored policies for multi-node distributed jobs and interactive dev workloads.",
      layout: "wp-standard-page",
      columns: 2,
      accentTone: "blue",
      cards: [
        {
          id: "w05-c1",
          tag: "Slicing & Tidal Borrowing",
          tone: "blue",
          title: "Dedicated & vGPU/vNPU Pools Coexist with Cross-Pool Tidal Borrowing",
          body: "Real-time fragmentation awareness protects Guaranteed capacity for mission-critical teams while letting fine-tuning and batch jobs borrow off-peak cards—reclaiming them gracefully at peak."
        },
        {
          id: "w05-c2",
          tag: "Sync Launch & Idle Sleep",
          tone: "emerald",
          title: "All-or-Nothing Multi-Card Scheduling & Automated Idle Reclaim",
          body: "Multi-node jobs launch synchronously only when every card is ready to eliminate idle stalls; idle dev containers auto-sleep to free cards for nightly batch runs with second-level wake-up."
        }
      ],
      media: {
        position: "bottom",
        ratio: 48,
        sourceType: "diagram",
        diagramId: "silicon-tidal-pool",
        caption: "Fig 05 | Three-pool tidal borrowing and real-time capacity watermark synergy"
      }
    },

    /* WP07 P2P Warmup, Marketplace & RuneBox (Page 07) */
    {
      id: "wp-07",
      chapter: "Core Capabilities",
      eyebrow: "06 · P2P PREHEATING, MARKETPLACE & RUNEBOX",
      title: "5–8x Faster Preheating, App Marketplace & Persistent RuneBox",
      subtitle:
        "Eliminates storage cold-start bottlenecks while pairing 50+ verified app templates with persistent VM-grade cloud DevBoxes.",
      lead: "When dozens of nodes pull 100GB+ weights simultaneously, object storage quickly saturates. RUNE AI turns idle local NVMe drives into a peer-to-peer read-only acceleration cache—compressing cold starts to minutes—while RuneBox and the App Marketplace streamline every stage of engineering.",
      layout: "wp-standard-page",
      columns: 2,
      accentTone: "emerald",
      cards: [
        {
          id: "w07-c1",
          tag: "Zero-Backhaul Cold Start",
          tone: "emerald",
          title: "Node-Level P2P Preheating & Hash-Verified Local NVMe Mounts",
          body: "Origin storage serves just a single seed copy while nodes exchange shards peer-to-peer; after 100% hash verification, containers mount local read-only NVMe volumes with zero network backhaul—5–8x faster scaling."
        },
        {
          id: "w07-c2",
          tag: "RuneBox & App Marketplace",
          tone: "blue",
          title: "SSH-Direct Persistent DevBox & 50+ AI + Cloud-Native Templates",
          body: "RuneBox supports VS Code/Cursor SSH direct access, full-disk persistence, and one-click snapshots; the Marketplace spans Label Studio, LLaMA-Factory, vLLM, EvalScope, Dify, PostgreSQL & DevOps Toolkits."
        }
      ],
      media: {
        position: "bottom",
        ratio: 46,
        sourceType: "diagram",
        diagramId: "p2p-constellation",
        caption: "Fig 06 | Constellation P2P shard transfer, integrity verification & local NVMe direct mount"
      }
    },

    /* WP08 AIRouter Gateway Comprehensive Overview (Page 08) */
    {
      id: "wp-08",
      chapter: "Core Capabilities",
      eyebrow: "07 · AIROUTER MODEL GATEWAY",
      title: "AIRouter Gateway: Failover, Dual Guardrails & Monetization",
      subtitle:
        "OpenAI & Anthropic-compatible enterprise model gateway unifying smart failover, bidirectional compliance, and commercial subscriptions.",
      lead: "As enterprise apps evolve into high-concurrency, tool-calling AI Agents, direct unmonitored model access introduces outage and data-leak risks. AIRouter uses a database-free forwarding plane to unify private inference clusters and controlled external APIs—delivering sub-second failover, real-time guardrails, granular Token metering, and voucher-ready monetization.",
      layout: "wp-standard-page",
      columns: 2,
      accentTone: "violet",
      cards: [
        {
          id: "w08-c1",
          tag: "Smart Routing & Guardrails",
          tone: "violet",
          title: "Multi-Channel Millisecond Failover & Bidirectional Content Compliance",
          body: "Continuously probes upstream health and capability tags (vision, reasoning, tools) to switch congested channels in milliseconds; enforces tenant/key RPM & TPM limits, IP allowlists, real-time input/output content filtering, and full audit logs.",
          kv: [{ k: "Protocol & Speed", v: "OpenAI / Anthropic Compatible · DB-Free Forwarding" }]
        },
        {
          id: "w08-c2",
          tag: "Commercial Metering & Ops",
          tone: "blue",
          title: "Granular Token Rates, Subscriptions, Tiered Limits & Vouchers",
          body: "Meters input, output, cache-hit, and reasoning tokens independently; supports monthly/annual subscriptions, add-on token packs, plan-linked rate limits, and trial/top-up voucher redemption integrated with Billing Center.",
          kv: [{ k: "Deduction Order", v: "Voucher → Token Pack → Subscription → Cash Wallet" }]
        }
      ],
      media: {
        position: "top",
        ratio: 43,
        sourceType: "diagram",
        diagramId: "gateway-lenses",
        caption: "Fig 07 | AIRouter dual security lenses (rate-limit & guardrails) and multi-channel failover routing"
      }
    },

    /* WP09 Moha AI Hub Comprehensive Overview (Page 09) */
    {
      id: "wp-09",
      chapter: "Core Capabilities",
      eyebrow: "08 · MOHA AI HUB & COPY-PROOF VAULT",
      title: "Moha AI Hub: Four Asset Types, SDK Workflows & Weight Vault",
      subtitle:
        "An on-premises Hugging Face alternative uniting models, datasets, images, and Spaces with team collaboration and copy-proof encryption.",
      lead: "An enterprise's durable AI moat lives in its proprietary datasets, fine-tuned weights, and model genealogy. Moha AI Hub brings open-source developer velocity inside your intranet—managing four core asset pillars with Python SDK/CLI tooling and org reviews, while end-to-end ciphertext storage and in-memory decryption keep valuable weights usable yet uncopyable.",
      layout: "wp-standard-page",
      columns: 2,
      accentTone: "emerald",
      cards: [
        {
          id: "w09-c1",
          tag: "4 Asset Pillars & SDK Hub",
          tone: "violet",
          title: "Models, Datasets, Images & Space Demos with One-Line SDK Pull",
          body: "Hosts LLM/multimodal checkpoints (including Ascend quantized weights), datasets, scanned OCI images, and zero-deploy Gradio/Streamlit Spaces; Moha Python SDK/CLI offers resumable chunked transfers, model cards, discussions, and org ACLs.",
          kv: [{ k: "Developer UX", v: "1-Line Moha SDK Pull · Scheduled Upstream Sync" }]
        },
        {
          id: "w09-c2",
          tag: "Lineage & Copy-Proof Vault",
          tone: "emerald",
          title: "Full Model Genealogy & In-Memory Decryption Prevent Weight Leaks",
          body: "Tracks immutable lineage across base models, fine-tunes, quantization, and datasets; protected weights stay encrypted at rest and in transit—even disk-level access yields zero plaintext—decrypting only in memory inside authorized containers.",
          kv: [{ k: "IP Guarantee", v: "Zero Plaintext on Disk · Usable Yet Uncopyable" }]
        }
      ],
      media: {
        position: "bottom",
        ratio: 43,
        sourceType: "diagram",
        diagramId: "moha-community-hub",
        caption: "Fig 08 | Moha AI Hub four asset pillars, Space demos, SDK toolchain & intranet collaboration"
      }
    },

    /* WP09-TWIN 3D Digital Twin Comprehensive Overview (Page 10) */
    {
      id: "wp-09-twin",
      chapter: "Core Capabilities",
      eyebrow: "09 · 3D DIGITAL TWIN TELEMETRY",
      title: "3D Digital Twin: Live Physical Mapping & Card-Level Alerts",
      subtitle:
        "Maps physical data centers directly to logical clusters for zero-touch hardware inventory, 4-level 3D drill-down, and instant slot-level fault isolation.",
      lead: "Across hundred- to thousand-card heterogeneous AI centers, flat metric tables obscure rack locations and thermal hotspots. Poxiaoshi 3D Digital Twin procedurally generates a live 3D datacenter for every managed cluster with zero manual ledger maintenance—giving ops teams one-screen visibility from room layout down to individual accelerator health.",
      layout: "wp-standard-page",
      columns: 2,
      accentTone: "blue",
      cards: [
        {
          id: "w09t-c1",
          tag: "4-Level 3D Spatial Drill-Down",
          tone: "blue",
          title: "Auto-Generated Room → Rack → Server → Card 3D Visualization",
          body: "Managed clusters auto-sync hardware topology and inventory via node agents; operators navigate 3D aisles and click any rack or server to inspect CPUs, accelerator slots, power modules, and cooling fans in real time.",
          kv: [{ k: "Ops Efficiency", v: "Zero-Touch Hardware Ledger · NOC & Demo Ready" }]
        },
        {
          id: "w09t-c2",
          tag: "Normalized Telemetry & Alerts",
          tone: "emerald",
          title: "Multi-Vendor Utilization, HBM, Power & Thermal Slot-Level Alerting",
          body: "Normalizes telemetry across NVIDIA, Ascend, and Hygon accelerators—tracking utilization, HBM bandwidth, node power, and thermal maps alongside container logs to highlight dropped cards, ECC faults, or overheating to the exact rack slot.",
          kv: [{ k: "Alert Loop", v: "Card-Level Telemetry + Instant Fault Slot Isolation" }]
        }
      ],
      media: {
        position: "top",
        ratio: 43,
        sourceType: "diagram",
        diagramId: "digital-twin-telemetry",
        caption: "Fig 09 | Four-level 3D spatial drill-down (Room → Rack → Node → Card) & tiered alerting"
      }
    },

    /* WP10 Solutions (Page 11) */
    {
      id: "wp-10",
      chapter: "Solutions",
      eyebrow: "10 · INDUSTRY SOLUTIONS",
      title: "Modular Blueprints for AI Center Monetization & Private Clouds",
      subtitle:
        "Composable architectures tailored for regional compute monetization, strict enterprise compliance, and high-concurrency academic research.",
      lead: "Compute owners pursue distinct goals: regional and telecom AI centers focus on retail monetization and long-tail absorption, while financial enterprises and universities prioritize air-gapped security and concurrent team sharing. RUNE AI's modular portals and engines adapt cleanly to each scenario.",
      layout: "wp-standard-page",
      columns: 2,
      accentTone: "blue",
      metrics: [
        {
          id: "w10-m1",
          value: "+45%",
          label: "Higher Regional AI Center Compute Absorption",
          note: "Container GPU leasing + retail Token APIs combined"
        },
        {
          id: "w10-m2",
          value: "3–5x",
          label: "More Concurrent University & Lab Teams Supported",
          note: "Fine-grained slicing + idle sleep + shared preheating"
        }
      ],
      cards: [
        {
          id: "w10-c1",
          tag: "External Monetization",
          tone: "blue",
          title: "Regional & Telecom AI Center Build-and-Operate Blueprint",
          body: "Pools heterogeneous silicon across rooms to host DeepSeek and Qwen models continuously, selling container GPU-hours and low-barrier Token plans via OEM portals and Billing Center."
        },
        {
          id: "w10-c2",
          tag: "Internal Secure Sharing",
          tone: "violet",
          title: "Compliant Enterprise Private Cloud & University AI Innovation Hub",
          body: "Delivers air-gapped 3-tier isolation, encrypted models, and bidirectional auditing for enterprises; equips universities with vGPU/vNPU slicing, 3-min VS Code DevBoxes, and shared datasets."
        }
      ],
      media: {
        position: "bottom",
        ratio: 44,
        sourceType: "diagram",
        diagramId: "dual-scenario-blueprint",
        caption: "Fig 10 | Enterprise air-gapped 3-tier isolation & university fractional-sharing dual blueprint"
      }
    },

    /* WP11 Business Model (Page 12 — aligned with PPT P24) */
    {
      id: "wp-11",
      chapter: "Business Model",
      eyebrow: "11 · BUSINESS MODEL & COOPERATION",
      title: "Tiered Per-Card Licensing, OEM Customization & Co-Development",
      subtitle:
        "Transparent card-count pricing and flexible partnership models spanning initial POCs to thousand-card production operations.",
      lead: "Poxiaoshi avoids hardware lock-in and opaque enterprise pricing: software is licensed transparently by managed GPU/accelerator count with modular selection and a free offline POC, while white-label OEM customization, industry co-development, and AI appliance partnerships accelerate ecosystem scale.",
      layout: "wp-standard-page",
      columns: 2,
      accentTone: "amber",
      cards: [
        {
          id: "w11-c1",
          tag: "Per-GPU/NPU Tiered Licensing",
          tone: "blue",
          title: "Transparent Card-Count Pricing, Modular Selection & Smooth Scaling",
          body: "Offline licenses scale transparently by managed accelerator count—choose Rune Compute, RuneBox, Moha Hub, AIRouter, Billing, and 3D Digital Twin as needed; supports annual subscriptions or perpetual buyouts starting from a free intranet POC.",
          kv: [{ k: "Fast Start", v: "Transparent Per-Card Tiers · Free POC · Sub or Buyout" }]
        },
        {
          id: "w11-c2",
          tag: "OEM & Ecosystem Partnerships",
          tone: "emerald",
          title: "White-Label OEM Delivery, Industry Editions & Joint Co-Operations",
          body: "Provides five-portal white-label OEM branding, SSO and ERP integration, bespoke industry co-development, pre-installed AI appliance bundling with domestic chip vendors, and joint regional AI center operations.",
          kv: [{ k: "Partnerships", v: "White-Label OEM · AI Appliances · Joint AI Center Ops" }]
        }
      ],
      media: {
        position: "bottom",
        ratio: 44,
        sourceType: "diagram",
        diagramId: "commercial-cooperation-models",
        caption: "Fig 11 | Tiered per-GPU licensing, white-label OEM customization & ecosystem partnership models"
      }
    },

    /* WP12 Customer Cases & Closing Contact (Page 13) */
    {
      id: "wp-12",
      chapter: "Customer Cases",
      eyebrow: "12 · PROVEN SUCCESS & CONTACT",
      title: "400-Card Ascend Center Serving 10B+ Monthly Tokens in Production",
      subtitle:
        "Full-stack dual-DC delivery live in commercial operation—powering 24/7 enterprise AI agents across multiple industries.",
      lead: "At a flagship regional AI center in Sichuan, Poxiaoshi delivered the full software stack across 400 Huawei Ascend 910 accelerators spanning two datacenters. Orchestrating 16–32 card PD-disaggregated inference services, the platform processes over 10 billion commercial tokens monthly at >97% gateway health across smart transport, urban logistics, and emergency response.",
      layout: "wp-closing-page",
      columns: 2,
      accentTone: "blue",
      cards: [
        {
          id: "w12-c1",
          tag: "Energy, Industry & Cities",
          tone: "blue",
          title: "Private AI Foundations for Oil & Gas, Steel & Smart Cities",
          body: "Delivers high-reliability hybrid compute and copy-proof model hosting—keeping sensitive data on-premises while powering visual inspection, safety Q&A, customer service, and engineering copilots."
        },
        {
          id: "w12-c2",
          tag: "Academia & Compute Partners",
          tone: "emerald",
          title: "High-Concurrency University Labs & Regional Compute Operators",
          body: "Enables cross-disciplinary AI teaching across top universities via fractional slicing, 30+ instant dev templates, and preheated datasets, while helping regional operators launch branded commercial portals."
        }
      ],
      media: {
        position: "bottom",
        ratio: 42,
        sourceType: "diagram",
        diagramId: "sichuan-benchmark-topology",
        caption: "Fig 12 | Dual-DC 400-card Ascend production topology & multi-industry commercial deployment"
      }
    }
  ]);
});
