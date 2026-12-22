/* ==========================================================================
   English PPT Pages · Core Capabilities (P11–P21)
   ========================================================================== */

(function register(global, factory) {
  const NS = (global.PXSPresentation = global.PXSPresentation || {});
  NS.__sources = NS.__sources || [];
  NS.__sources.push(`(${factory.toString()})(typeof globalThis !== "undefined" ? globalThis : window);`);
  factory(global);
})(typeof globalThis !== "undefined" ? globalThis : window, function (global) {
  "use strict";

  const NS = (global.PXSPresentation = global.PXSPresentation || {});

  NS._dataKit.registerLocalePptSection("en", "core", [
    /* P11 Core 01 */
    {
      id: "ppt-11",
      chapter: "Core Capabilities",
      eyebrow: "CORE ENGINE 01 · MULTI-POOL SCHEDULING",
      title: "Multi-Pool Scheduling: Unified Pooling & Tidal Borrowing Cut Idle Waste",
      subtitle:
        "Abstracts NVIDIA and domestic accelerators into SLA-tiered pools, dynamically shifting capacity between peak and off-peak workloads.",
      layout: "split-feature",
      columns: 1,
      accentTone: "blue",
      cards: [
        {
          id: "p11-c1",
          tag: "Fine-Grained Resource Pools",
          tone: "blue",
          title: "Dedicated, Fractional vGPU/vNPU & Tidal Shared Pools Under One Control Plane",
          body: "Heavy training and flagship inference run in dedicated pools for full topology bandwidth; dev/teaching jobs use vGPU/vNPU fractional slices; idle capacity flows into shared tidal pools with real-time headroom visibility.",
          kv: [
            {
              k: "Supported Silicon",
              v: "NVIDIA GPU · Huawei Ascend NPU · Hygon DCU · MetaX GPU · T-Head PPU · Cambricon MLU · Kunlunxin XPU · Iluvatar GPU"
            }
          ]
        },
        {
          id: "p11-c2",
          tag: "Pool-Scheduler Synergy",
          tone: "emerald",
          title: "Guaranteed Quotas, Cross-Pool Tidal Borrowing & Graceful Preemption",
          body: "Real-time pool watermarks enforce 3-tier quotas: high-priority workspaces keep Guaranteed capacity, batch fine-tuning borrows off-peak cards automatically, and peak traffic reclaims capacity smoothly."
        }
      ],
      media: {
        position: "right",
        ratio: 54,
        sourceType: "diagram",
        diagramId: "silicon-tidal-pool"
      }
    },

    /* P12 Core 02 */
    {
      id: "ppt-12",
      chapter: "Core Capabilities",
      eyebrow: "CORE ENGINE 02 · SYNC SCHEDULING & IDLE SLEEP",
      title: "Sync Scheduling & Idle Sleep: End Idle Waste, Boost Utilization 40%+",
      subtitle:
        "Eliminates the two biggest sources of cluster waste: partial-card startup deadlocks and overnight idle dev containers.",
      layout: "split-feature",
      columns: 1,
      accentTone: "amber",
      metrics: [
        {
          id: "p12-m1",
          value: "+40%",
          label: "Higher Effective Cluster Utilization",
          note: "Multi-pool tidal + sync scheduling + idle sleep vs. static allocation (2025–2026)"
        },
        {
          id: "p12-m2",
          value: "100%",
          label: "All-or-Nothing Launch for 16–32 Card Jobs",
          note: "Prevents partial-card deadlocks & idle waiting"
        }
      ],
      cards: [
        {
          id: "p12-c1",
          tag: "Topology-Aware Packing",
          tone: "blue",
          title: "All-or-Nothing Multi-Card Scheduling & Compact Topology Bin-Packing",
          body: "16–32 card distributed training or PD inference starts only when every required accelerator is ready, avoiding idle stalls; fragmentation compaction packs pods onto the same node/switch to cut cross-node traffic."
        },
        {
          id: "p12-c2",
          tag: "Idle Governance",
          tone: "amber",
          title: "Auto-Sleep for Idle Dev Environments & Low-Traffic Services",
          body: "Continuously tracks real compute load—automatically pausing idle dev containers after hours to free accelerators for nightly batch jobs while preserving workspace disks for second-level morning wake-up."
        }
      ],
      media: {
        position: "left",
        ratio: 55,
        sourceType: "diagram",
        diagramId: "volcano-gang-matrix"
      }
    },

    /* P13 Core 03 */
    {
      id: "ppt-13",
      chapter: "Core Capabilities",
      eyebrow: "CORE ENGINE 03 · DUAL-ECOSYSTEM PD INFERENCE",
      title: "PD Disaggregation: High Throughput & Low Latency on NVIDIA & Ascend",
      subtitle:
        "Independently scales Prefill and Decode pools on both NVIDIA and Huawei Ascend clusters so long prompts never stall streaming tokens.",
      layout: "split-feature",
      columns: 1,
      accentTone: "blue",
      cards: [
        {
          id: "p13-c1",
          tag: "Dual-Ecosystem Parity",
          tone: "blue",
          title: "Unified Disaggregation for NVIDIA (vLLM/SGLang/TRT-LLM) & Ascend (MindIE)",
          body: "Decouples compute-bound Prefill pools from memory-bound Decode pools, transferring KV-Cache directly over NVLink/RDMA and Ascend high-speed fabrics while scaling pool ratios dynamically by prompt length.",
          kv: [
            {
              k: "Production Outcome",
              v: "Unified Orchestration Across NVIDIA & Ascend · Higher Throughput & Stable TTFT"
            }
          ]
        },
        {
          id: "p13-c2",
          tag: "Production Service Governance",
          tone: "violet",
          title: "16–32 Card Disaggregated Deployments, LoRA Hot-Mount & 1-Click Gateway",
          body: "Launch multi-node NVIDIA or Ascend inference clusters right from the browser, tune engine parameters live, hot-mount LoRA adapters, and publish directly to AIRouter with public, tenant, or private ACLs."
        }
      ],
      media: {
        position: "left",
        ratio: 55,
        sourceType: "diagram",
        diagramId: "pd-optical-split"
      }
    },

    /* P14 Core 04 */
    {
      id: "ppt-14",
      chapter: "Core Capabilities",
      eyebrow: "CORE ENGINE 04 · NODE-LEVEL P2P PREHEATING",
      title: "Node-Level P2P Preheating: 5–8x Faster Cold Starts & Scaling",
      subtitle:
        "Eliminates object-storage I/O bottlenecks during concurrent 100GB+ weight pulls—serving containers from local NVMe with zero origin backhaul.",
      layout: "split-feature",
      columns: 1,
      accentTone: "emerald",
      metrics: [
        {
          id: "p14-m1",
          value: "5–8x",
          label: "Faster Large-Model Cold Start & Auto-Scaling",
          note: "Multi-node 100GB+ scale-out vs. single-point storage pull (Q4 2025–Q1 2026)"
        },
        {
          id: "p14-m2",
          value: "1 Read",
          label: "Single Seed Pull from Origin Object Storage",
          note: "Pure local NVMe read-only mounts during runtime"
        }
      ],
      cards: [
        {
          id: "p14-c1",
          tag: "Constellation P2P Transfer",
          tone: "emerald",
          title: "Idle Local NVMe Drives Power High-Bandwidth P2P Shard Distribution",
          body: "Origin storage serves just a single seed copy while compute nodes exchange weight and dataset shards peer-to-peer—aggregate distribution bandwidth grows linearly with cluster size."
        },
        {
          id: "p14-c2",
          tag: "Verified Local Direct Mount",
          tone: "blue",
          title: "100% Hash-Verified Shards Mounted Read-Only Locally—Zero Origin Backhaul",
          body: "Containers mount local NVMe volumes only after full cluster-wide hash integrity verification completes, eliminating cross-node storage traffic during live inference and training."
        }
      ],
      media: {
        position: "right",
        ratio: 54,
        sourceType: "diagram",
        diagramId: "p2p-constellation"
      }
    },

    /* P15 Core 05 */
    {
      id: "ppt-15",
      chapter: "Core Capabilities",
      eyebrow: "CORE ENGINE 05 · AI APP MARKETPLACE",
      title: "App Marketplace: Full AI Lifecycle & Rich Cloud-Native Ecosystem",
      subtitle:
        "50+ verified templates launch end-to-end AI workflows—from data labeling to evaluation—alongside enterprise cloud-native applications.",
      layout: "split-feature",
      columns: 1,
      accentTone: "blue",
      cards: [
        {
          id: "p15-c1",
          tag: "End-to-End AI Lifecycle",
          tone: "blue",
          title: "Unified Orchestration Across Labeling, Dev, Training, Serving & Evaluation",
          body: "Pre-packages Label Studio (multimodal labeling), Jupyter / PyTorch (dev), LLaMA-Factory (fine-tuning), vLLM / SGLang / MindIE (multi-silicon serving), and EvalScope (benchmarks), paired with Aim / TrackIO and Moha Hub."
        },
        {
          id: "p15-c2",
          tag: "Cloud-Native Ecosystem",
          tone: "emerald",
          title: "Beyond AI: Agents, Databases, Enterprise Apps & DevOps on One Platform",
          body: "Alongside AI agents & coding suites (Dify, Coze Studio, MaxKB, Open WebUI, Claude Code / Codex), runs PostgreSQL, MinIO, Cordys CRM, multi-language dev stacks, and DevOps Toolkits natively."
        }
      ],
      media: {
        position: "left",
        ratio: 52,
        sourceType: "image",
        diagramId: "three-engines-iso",
        imageUrl: "assets/screenshots/rune-app-market-2.png",
        frame: "browser",
        caption:
          "AI App Marketplace (supports white-label OEM branding; top-left label is a default demo): 50+ verified templates across AI workflows, agents & cloud-native apps"
      }
    },

    /* P16 Core 06 */
    {
      id: "ppt-15-runebox",
      chapter: "Core Capabilities",
      eyebrow: "CORE ENGINE 06 · RUNEBOX CLOUD DEVBOX",
      title: "RuneBox DevBox: SSH-Direct, Elastic Compute & Zero-Loss Persistence",
      subtitle:
        "Pairs second-level container startup, native IDE SSH access, and elastic GPU resizing with a full VM-grade Linux environment—ending ephemeral container resets.",
      layout: "split-feature",
      columns: 1,
      accentTone: "emerald",
      metrics: [
        {
          id: "p15rb-m1",
          value: "SSH Direct",
          label: "Zero-Config Access from VS Code, Cursor & JetBrains",
          note: "Preserves engineers' native local IDE workflow"
        },
        {
          id: "p15rb-m2",
          value: "Full-Disk Persist",
          label: "Lossless State Across Restarts, Sleep & GPU Resizing",
          note: "OS packages, configs & code directories stay intact"
        }
      ],
      cards: [
        {
          id: "p15rb-c1",
          tag: "SSH Direct & VM-Grade UX",
          tone: "blue",
          title: "Independent Root Filesystem, Background Daemons & Hot Compute Switching",
          body: "Connect mainstream IDEs over OpenSSH for remote debugging; install apt/pip/conda packages freely with persistent services, and seamlessly switch between CPU-only coding and multi-GPU/NPU runs."
        },
        {
          id: "p15rb-c2",
          tag: "Persistence & 1-Click Snapshots",
          tone: "emerald",
          title: "Persistent OS + Data Volumes with Instant Rollback & Team Cloning",
          body: "Both root disk and workspace volumes survive shutdowns, idle sleep, and node rescheduling; capture working dependencies as one-click snapshots for instant rollback or team-wide cloning."
        }
      ],
      media: {
        position: "right",
        ratio: 55,
        sourceType: "diagram",
        diagramId: "runebox-workspace"
      }
    },

    /* P17 AIRouter 01 */
    {
      id: "ppt-16",
      chapter: "Core Capabilities",
      eyebrow: "AIROUTER GATEWAY 01 · FAILOVER & GUARDRAILS",
      title: "AIRouter Gateway: Millisecond Failover & Bidirectional Guardrails",
      subtitle: "",
      layout: "panoramic-stage",
      columns: 2,
      accentTone: "violet",
      cards: [
        {
          id: "p16-c1",
          tag: "Smart Routing & Failover",
          tone: "blue",
          title: "Priority Multi-Channel Routing & Sub-Second Seamless Failover",
          body: "Continuously probes upstream health and capability tags (vision, reasoning, tool calling); automatically shifts traffic to healthy fallback clusters in milliseconds so production agents never stall."
        },
        {
          id: "p16-c2",
          tag: "Compliance Guardrails",
          tone: "violet",
          title: "Tenant-Level RPM/TPM Throttling & Bidirectional Content Auditing",
          body: "Inspects both input prompts and streaming outputs against custom sensitive-word policies in real time, combined with IP allowlists and complete audit trails for enterprise GenAI compliance."
        }
      ],
      media: {
        position: "right",
        ratio: 54,
        sourceType: "diagram",
        diagramId: "gateway-lenses"
      }
    },

    /* P18 AIRouter 02 */
    {
      id: "ppt-17",
      chapter: "Core Capabilities",
      eyebrow: "AIROUTER GATEWAY 02 · SUBSCRIPTIONS, LIMITS & VOUCHERS",
      title: "AIRouter Monetization: Subscriptions, Tiered Limits & Vouchers",
      subtitle:
        "Turns model APIs into a turnkey commercial business—from trial vouchers and recurring subscriptions to tiered enterprise plans.",
      layout: "split-feature",
      columns: 1,
      accentTone: "blue",
      cards: [
        {
          id: "p17-c1",
          tag: "Multi-Dimensional Metering",
          tone: "blue",
          title: "Granular Input/Output/Cache/Reasoning Token Rates & Flexible Plans",
          body: "Configure per-model tiered rates for input, output, prompt cache hits, and reasoning tokens; bundle monthly/annual subscriptions, add-on token packs, and shared team quotas with automatic deduction priority."
        },
        {
          id: "p17-c2",
          tag: "Tiered Throttling & Vouchers",
          tone: "violet",
          title: "Plan-Linked RPM/TPM Enforcement & Full-Lifecycle Voucher Redemption",
          body: "Automatically binds request rate, token throughput, and concurrency limits to each plan tier with overdraft circuit-breakers; issue and redeem trial vouchers, top-up cards, and channel promo codes."
        }
      ],
      media: {
        position: "left",
        ratio: 55,
        sourceType: "diagram",
        diagramId: "gateway-monetization-loop"
      }
    },

    /* P19 Moha 01 */
    {
      id: "ppt-17-moha-community",
      chapter: "Core Capabilities",
      eyebrow: "MOHA AI HUB 01 · FOUR ASSET TYPES & SDK COLLABORATION",
      title: "Moha AI Hub: Four Asset Types & Open-Source UX Inside Your Intranet",
      subtitle:
        "Centralizes models, datasets, images, and interactive apps while giving engineering teams fast intranet discovery and reuse.",
      layout: "split-feature",
      columns: 1,
      accentTone: "violet",
      cards: [
        {
          id: "p17mc-c1",
          tag: "Four AI Asset Pillars",
          tone: "blue",
          title: "Unified Hosting for Models, Datasets, Container Images & Space Apps",
          body: "Manages LLM/multimodal weights, training & eval datasets, and OCI base images; lets teams launch zero-deploy Gradio / Streamlit Space demos so stakeholders can test models directly in the browser."
        },
        {
          id: "p17mc-c2",
          tag: "Moha SDK & Team Hub",
          tone: "violet",
          title: "Moha Python SDK / CLI Fast Pulls with Discussions, Reviews & Org ACLs",
          body: "Supports resumable chunked transfers and local caching via Python SDK and CLI; includes model cards, discussion threads, peer reviews, favorites, and cross-department org permissions.",
          kv: [
            {
              k: "Developer Onboarding",
              v: "One-Line Moha SDK Pull for Models & Datasets · Full Intranet Speed"
            }
          ]
        }
      ],
      media: {
        position: "right",
        ratio: 55,
        sourceType: "diagram",
        diagramId: "moha-community-hub"
      }
    },

    /* P20 Moha 02 */
    {
      id: "ppt-18",
      chapter: "Core Capabilities",
      eyebrow: "MOHA AI HUB 02 · ASSET LINEAGE & COPY-PROOF VAULT",
      title: "Moha Asset Vault: Full Lineage & Copy-Proof Encrypted Weights",
      subtitle:
        "Combines Hugging Face-style version governance with end-to-end ciphertext protection so proprietary models stay usable yet uncopyable.",
      layout: "split-feature",
      columns: 1,
      accentTone: "emerald",
      cards: [
        {
          id: "p18-c1",
          tag: "Lineage & Versioning",
          tone: "emerald",
          title: "Immutable Asset Versioning & Visual Base-to-Fine-Tune Model Genealogy",
          body: "Freezes versions across models (including Ascend quantized weights), datasets, scanned OCI images, and Spaces; visually traces lineage from base checkpoints to fine-tunes with scheduled upstream sync."
        },
        {
          id: "p18-c2",
          tag: "Copy-Proof Weight Protection",
          tone: "amber",
          title: "End-to-End Ciphertext Storage & Instant In-Memory Authorized Decryption",
          body: "Weights stay encrypted on disk and in transit—even operators or contractors with disk access cannot copy usable files; authorized inference containers decrypt weights directly into memory at launch.",
          kv: [
            {
              k: "IP Protection",
              v: "Zero Plaintext Weights on Disk · Prevents Unauthorized Model Exfiltration"
            }
          ]
        }
      ],
      media: {
        position: "right",
        ratio: 54,
        sourceType: "diagram",
        diagramId: "moha-vault-lineage"
      }
    },

    /* P21 Digital Twin */
    {
      id: "ppt-19",
      chapter: "Core Capabilities",
      eyebrow: "DIGITAL TWIN · 4-LEVEL SPATIAL DRILL-DOWN",
      title: "3D Digital Twin: Live Cluster Mapping & Card-Level Telemetry",
      subtitle: "",
      layout: "panoramic-stage",
      columns: 2,
      accentTone: "blue",
      cards: [
        {
          id: "p19-c1",
          tag: "4-Level 3D Drill-Down",
          tone: "blue",
          title: "Auto-Generated Room → Rack → Server → Accelerator 3D Digital Twin",
          body: "Every managed cluster automatically projects into a 3D datacenter model—letting ops teams inspect rack layouts visually and click any node to inspect CPUs, GPUs/NPUs, PSUs, and fans live."
        },
        {
          id: "p19-c2",
          tag: "Card-Level Alerting",
          tone: "emerald",
          title: "Normalized Core Load, HBM Bandwidth, Power & Thermal Alerts in Seconds",
          body: "Normalizes multi-vendor telemetry curves alongside streaming container logs and tiered alerting—instantly flagging dropped cards, ECC errors, or thermal hotspots down to the exact rack slot."
        }
      ],
      media: {
        position: "right",
        ratio: 54,
        sourceType: "diagram",
        diagramId: "digital-twin-telemetry"
      }
    }
  ]);
});
