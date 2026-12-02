export type DiagramKind = 'zaslon' | 'chaincontrol' | 'dfir' | 'ecdat';

export interface StatusItem {
  capability: string;
  status: 'Implemented' | 'Foundation' | 'Planned';
  detail: string;
}

export interface FeaturedProject {
  id: string;
  code: string;
  title: string;
  subtitle: string;
  domain: string;
  diagram: DiagramKind;
  accent: 'cyan' | 'blue' | 'violet' | 'emerald';
  overview: string;
  problem: string;
  solution: string;
  architectureSummary: string[];
  technologies: string[];
  implementationDetails: string[];
  securityConsiderations: string[];
  verifiedOutcomes: string[];
  statusMatrix: StatusItem[];
  githubUrl?: string;
  liveDemoUrl?: string;
  repoStatusNote: string;
}

export interface AdditionalProject {
  id: string;
  title: string;
  category: string;
  summary: string;
  stack: string[];
  verifiedDetail: string;
  githubUrl?: string;
}

export const FEATURED_PROJECTS: FeaturedProject[] = [
  {
    id: 'zaslon-qds',
    code: 'SIH26141',
    title: 'Zaslon-QDS',
    subtitle: 'Teleportation-Based Quantum Digital Signature & Attack Detection Lab',
    domain: 'Quantum Security · Cryptography',
    diagram: 'zaslon',
    accent: 'violet',
    overview:
      'A three-node local research laboratory (Alice, Bob, and Attack) implementing a discrete-variable quantum-teleportation digital signature workflow with empirical channel, protocol, replay, and forgery experiments.',
    problem:
      'Quantum digital signature experiments often conflate confidentiality with authenticity, mix simulator backends without cross-validation, or expose privileged role keys directly to browser clients.',
    solution:
      'Built a Docker-isolated multi-service topology separating signer/verifier React consoles from a trusted FastAPI gateway, encrypted MySQL quantum job queue, and a dedicated NVIDIA CUDA-Q quantum worker paired with SeQUeNCe classical transport and Qiskit Aer cross-validation.',
    architectureSummary: [
      'Browser UIs (Alice, Bob, Attack) connect through role-restricted nginx proxies that inject server-side API keys and reject cross-role routes.',
      'FastAPI gateway streams bounded uploads, computes SHA-512 digests, and enqueues encrypted signing/verification jobs in MySQL 9.7.2.',
      'Single isolated quantum worker runs Bell diagnostic and Bell measurement in CUDA-Q (q0 message qubit, q1/q2 Bell pair), simulates classical control delivery in SeQUeNCe, and executes receiver Pauli correction.',
      'Attack node conducts counterfactual channel, intercept/resend, MITM correction-bit, replay, and forgery experiments without ever receiving private verifier evidence.',
    ],
    technologies: [
      'NVIDIA CUDA-Q',
      'SeQUeNCe',
      'Qiskit Aer',
      'FastAPI',
      'MySQL 9.7.2',
      'React + TypeScript',
      'SHA-512',
      'AES-256-GCM + scrypt',
      'Docker Compose',
    ],
    implementationDetails: [
      'Active protocol uses 3-qubit teleportation circuits with alternating Z- and X-basis Pauli eigenstates (not BB84/64)—512 digest bits × 2 candidate values × 4 states = 4,096 sequential state transmissions per signature.',
      'Explicitly separates QDS authenticity/integrity from optional payload confidentiality (AES-256-GCM with scrypt-derived keys) and server HMAC artifact attestation.',
      'Statistical attack detection evaluates independent honest vs. attacked Z/X control-state errors via one-sided Fisher exact tests, Holm family-wise correction, and Wilson confidence intervals.',
      'Supports CUDA-Q GPU execution with explicit (never silent) qpp-cpu fallback, Qiskit Aer cross-validation via verify_cudaq.py, and NumPy state-vector reference mode.',
    ],
    securityConsiderations: [
      'Explicitly documents claim boundaries: configured 5% mismatch threshold is labelled CONFIGURED_EXPERIMENTAL, not a proven security theorem.',
      'Atomic one-time-use consume ledger blocks artifact replay even under concurrent submissions.',
      'Browser bundles contain zero role credentials; cross-role requests fail closed with 401/403.',
    ],
    verifiedOutcomes: [
      'Validated teleportation core across NumPy reference, Qiskit Aer, and CUDA-Q tests.',
      'Verified artifact/session binding, one-time consumption replay defenses, and Z/X channel disturbance detection in automated suites.',
      'Full Docker Compose stack (frontend, API, MySQL, CUDA-Q worker) and evaluation audit reports documented in repository.',
    ],
    statusMatrix: [
      {
        capability: '3-Qubit Teleportation Signing & Verification',
        status: 'Implemented',
        detail: 'Alternating Z/X eigenstates across CUDA-Q, Qiskit Aer, and NumPy reference engines.',
      },
      {
        capability: 'SeQUeNCe Delivery + Encrypted MySQL Job Queue',
        status: 'Implemented',
        detail: 'Staged Bell measurement -> SeQUeNCe classical delivery -> CUDA-Q receiver recovery.',
      },
      {
        capability: 'Counterfactual Attack Lab & Fisher/Holm Detection',
        status: 'Implemented',
        detail: 'Channel, correction-MITM, replay, impersonation, and forgery experiments.',
      },
      {
        capability: 'Multi-Verifier Transferability Proof',
        status: 'Planned',
        detail: 'Explicitly scoped as experimental prototype work; no formal information-theoretic proof claimed.',
      },
    ],
    githubUrl: 'https://github.com/maithreshkumar/Zaslon-QDS',
    repoStatusNote: 'Public GitHub repository verified; no public live deployment.',
  },
  {
    id: 'chaincontrol',
    code: 'SIH26125',
    title: 'ChainControl',
    subtitle: 'Decentralized Identity, Cryptographic RBAC & Defense Asset Governance',
    domain: 'Blockchain Security · Enterprise IAM',
    diagram: 'chaincontrol',
    accent: 'cyan',
    overview:
      'An enterprise decentralized identity, role-based access control, and physical/digital defense asset governance platform built for Bharat Electronics Limited (BEL Problem Statement 26125) on a private 4-node Hyperledger Besu network.',
    problem:
      'Centralized identity and asset databases create single points of failure where privileged administrators or compromised DBAs can silently alter ownership records, bypass approvals, or forge custody logs.',
    solution:
      'Anchored identity states, cryptographic permissions, and ERC-721 asset ownership hashes on a 4-node Hyperledger Besu QBFT blockchain while pairing off-chain AES-256-GCM envelope-encrypted MinIO storage with continuous DB-vs-chain reconciliation.',
    architectureSummary: [
      '4-Node Hyperledger Besu QBFT private network (Chain ID 1337) hosting IdentityRegistry.sol, TrustAccessManager.sol, and AssetRegistry.sol (Solidity 0.8.24 / OpenZeppelin).',
      'Django REST Framework backend with Web3.py transaction service, distributed Redis nonce manager, and Celery event indexer.',
      'EIP-191 did:ethr challenge-response authentication backed by single-use 32-byte nonces in Redis (300s TTL) and fail-closed on-chain revocation checks.',
      'Continuous Reconciliation Service cross-verifies MySQL projections against on-chain ownerOf() truth and self-heals discrepancies.',
    ],
    technologies: [
      'Hyperledger Besu (QBFT)',
      'Solidity 0.8.24 / Hardhat',
      'Django / DRF',
      'MySQL',
      'Redis & Celery',
      'MinIO (AES-256-GCM)',
      'React 18 + TypeScript',
      'Web3.py & Zustand',
    ],
    implementationDetails: [
      'Envelope encryption pipeline hashes raw artifacts with SHA-256, encrypts payloads via unique 256-bit DEKs wrapped by a KEK using AES-256-GCM (96-bit IV), stores ciphertext in MinIO, and anchors the digest on-chain.',
      'Multi-stage custody transfer enforces Owner Request -> Recipient Acceptance -> Department Manager Approval -> On-Chain Finalization.',
      'Includes an internal Blockchain Explorer, 4-Node QBFT Health telemetry panel, and a 6-scenario Interactive Security Lab demonstrating unauthorized minting, DBA table tampering reconciliation, file corruption detection, replay blocking, and revoked-key rejection.',
    ],
    securityConsiderations: [
      'Django superuser status is isolated from blockchain smart-contract authority (TrustAccessManager.sol roles).',
      'Revoked identities are rejected fail-closed even when presenting mathematically valid EIP-191 signatures.',
      'Redis atomic nonce consumption eliminates authentication challenge replay attacks.',
    ],
    verifiedOutcomes: [
      '14/14 Hardhat smart-contract unit tests passing across IdentityRegistry, TrustAccessManager, and AssetRegistry.',
      'Verified Django API test suites covering replay protection, fail-closed revocation, department/clearance scoping, SHA-256 hashing, and envelope encryption.',
      'React + TypeScript + Vite production frontend compilation verified.',
    ],
    statusMatrix: [
      {
        capability: 'Besu 4-Node QBFT & 3 Solidity Contracts',
        status: 'Implemented',
        detail: 'IdentityRegistry, TrustAccessManager, and ERC-721 AssetRegistry tested (14/14 Hardhat tests).',
      },
      {
        capability: 'DID Challenge Auth & Envelope Encryption',
        status: 'Implemented',
        detail: 'EIP-191 + Redis nonce lock + SHA-256 anchoring + AES-256-GCM MinIO storage.',
      },
      {
        capability: 'Continuous DB Reconciliation & 6 Attack Demos',
        status: 'Implemented',
        detail: 'Detects MySQL projection tampering vs. Besu state and self-heals projections.',
      },
    ],
    githubUrl: 'https://github.com/maithreshkumar/ChainControl',
    repoStatusNote: 'Public GitHub repository verified; runs locally via scripts or Docker Compose.',
  },
  {
    id: 'autonomous-dfir',
    code: 'DFIR-AI',
    title: 'AI-Powered Autonomous Digital Forensics Investigator',
    subtitle: 'Case-Isolated Evidence Vault, Dual Hashing & Grounded Forensic RAG',
    domain: 'Digital Forensics · AI Security',
    diagram: 'dfir',
    accent: 'blue',
    overview:
      'A full-stack digital forensics investigation platform uniting cryptographic evidence preservation, append-only chain of custody, chronological timeline reconstruction, and a 10-stage model-agnostic AI reasoning pipeline.',
    problem:
      'Generic AI assistants applied to forensic investigations risk cross-case data contamination, unverified hallucinations without artifact citations, and broken chain-of-custody guarantees.',
    solution:
      'Decoupled core forensic invariants—raw-byte SHA-256/SHA-512 acquisition hashing, immutable custody ledgers, and AES-256 encrypted case-partitioned vector storage—from pluggable local/API LLM providers, backed by an automated Claim Verification Engine.',
    architectureSummary: [
      'React 18 + TypeScript + Vite + Zustand frontend computing authentic Web Crypto SHA-256/512 digests prior to multipart FormData evidence upload.',
      'Django REST Framework backend with MySQL persistence (dfir_db) enforcing strict user ownership and case_id partitioning across cases, evidence, timeline, findings, and chat threads.',
      'CaseIsolatedVectorStore stores 1024D embeddings (Qwen3-0.6B via Ollama or deterministic SHA-256 fallback) alongside Fernet AES-256 encrypted chunk payloads.',
      '10-stage explainable pipeline routes queries, retrieves hybrid evidence (0.6 cosine + 0.4 lexical), reasons via pluggable AIProvider, and validates claims as SUPPORTED, UNSUPPORTED, or CONTRADICTED.',
    ],
    technologies: [
      'Django REST Framework',
      'React 18 + Vite + TS',
      'MySQL (dfir_db)',
      'SHA-256 & SHA-512',
      'AES-256 (Fernet)',
      'Ollama (Qwen2.5 / Qwen3)',
      'Hybrid Vector RAG',
      'Zustand',
    ],
    implementationDetails: [
      'Chunked streaming hashing writes raw bytes to disk and computes dual MD5/SHA-256/SHA-512 baselines stored identically across Evidence and ChainOfCustody tables.',
      'Compromised evidence detection marks mismatched artifacts INTEGRITY_STATUS = COMPROMISED and automatically excludes their vector chunks from RAG retrieval.',
      'Pluggable AIProvider factory supports qwen_local (Ollama qwen2.5:1.5b), other_local (LM Studio/vLLM), API proxy, and an offline deterministic rule-based engine.',
      'Deterministic-first timeline extraction normalizes JSON alerts, CSV logs (browser, USB, process, network), and syslog timestamps to UTC without blocking on Docker/Plaso.',
    ],
    securityConsiderations: [
      'Strict case isolation prevents vector chunks from Case A from ever entering retrieval results for Case B.',
      'Tampered files cannot silently poison AI answers—integrity failure locks vector chunks out of RAG context.',
      'Prompt-injection defenses and claim-grounding checks tested in automated backend test suite.',
    ],
    verifiedOutcomes: [
      '65 integration and architectural invariant tests passing with 0 failures (custody, timeline, tampering, RAG isolation, performance budget).',
      'Profiled and optimized 10-file forensic ingestion pipeline: timeline extraction 1.2957s -> 0.0023s; warm Ollama pipeline 5.23s -> 3.03s (0.1393s deterministic).',
      'Verified real extraction/RAG retrieval on Project Orion / DFIR_CASE_2 datasets without synthetic placeholder pollution.',
    ],
    statusMatrix: [
      {
        capability: 'Dual Hashing, Chain of Custody & Tamper Exclusion',
        status: 'Implemented',
        detail: 'Raw-byte SHA-256/512 baselines + immutable custody log + compromised RAG exclusion.',
      },
      {
        capability: 'Case-Isolated Hybrid RAG & Claim Verification',
        status: 'Implemented',
        detail: '1024D MySQL vector store, Fernet AES-256 content encryption, SUPPORTED/CONTRADICTED checks.',
      },
      {
        capability: 'Pluggable Local/API Providers & Timeline Engine',
        status: 'Implemented',
        detail: 'Ollama Qwen2.5/Qwen3 + deterministic fallback; 65 passing backend tests.',
      },
      {
        capability: 'Containerized Plaso Super-Timeline Execution',
        status: 'Foundation',
        detail: 'Deterministic parsers handle structured logs directly; Docker Plaso adapter probes safely when available.',
      },
    ],
    githubUrl: 'https://github.com/maithreshkumar/Digital-Forensics',
    repoStatusNote: 'Public GitHub repository verified; designed for local Django + Vite + MySQL + Ollama.',
  },
  {
    id: 'ecdat-qrypta',
    code: 'SIH PS 26164',
    title: 'Post-Quantum Crypto-Agility Scanner — ECDAT (Qrypta)',
    subtitle: 'Deterministic Cryptographic Discovery, Mosca Risk & PQC Migration Planner',
    domain: 'Post-Quantum Cryptography · AppSec · GRC',
    diagram: 'ecdat',
    accent: 'emerald',
    overview:
      'An intentionally deterministic enterprise cryptographic discovery and post-quantum migration-analysis platform built for SIH Problem Statement 26164—avoiding LLM guesswork in risk classification and migration mapping.',
    problem:
      'Organizations preparing for NIST FIPS 203/204/205 and Harvest-Now-Decrypt-Later (HNDL) threats lack visibility into where RSA, ECDSA, and weak symmetric modes are embedded and which dependencies block safe post-quantum transition.',
    solution:
      'Architected a tenant-scoped FastAPI + Celery/Redis + MySQL + MinIO vertical slice combining hostile-artifact-safe extraction, Python AST & X.509 discovery, Mosca XYZ risk evaluation, 8-dimension crypto-agility scoring, and a purpose-aware migration DAG.',
    architectureSummary: [
      'React 19 + TypeScript workspace (dashboard, discovery, inventory, quantum-risk, agility, migration, audit, policies, pqc-lab routes) backed by tenant-scoped FastAPI REST & SSE endpoints.',
      'Hostile-artifact ingestion boundary unpacks archives with path-traversal, symlink/hardlink, file-count, byte-expansion, and compression-ratio bomb defenses—never executing uploaded code.',
      'Deterministic intelligence engine evaluates findings against a versioned JSON knowledge base covering RSA, ECDSA, ECDH, X25519, AES-256-GCM, AES-ECB, SHA-256, ML-KEM, ML-DSA, SLH-DSA, and CNSA 2.0 profiles.',
      'Purpose-aware recommendation rules guarantee context correctness (e.g., signature RSA maps to ML-DSA / SLH-DSA, never ML-KEM; HNDL is excluded from signature-only uses).',
    ],
    technologies: [
      'FastAPI & Pydantic',
      'SQLAlchemy 2 & Alembic',
      'MySQL & MinIO',
      'Celery & Redis',
      'React 19 + TypeScript',
      'Python AST & cryptography',
      'ML-KEM / ML-DSA / SLH-DSA',
      'AES-256-GCM / SHA-256',
    ],
    implementationDetails: [
      'Implements Mosca inequality (X + Y > Z) margin calculation and locked 35/30/25/10 weighted migration priority scoring across technical exposure, timeline urgency, business impact, and exposure.',
      'Distinguishes CAPABILITY, CONFIGURED, INDIRECT_USAGE, and CONFIRMED_USAGE evidence classes so inventory noise does not inflate findings.',
      'Includes an 8-dimension weighted Crypto-Agility assessment scorer (algorithm abstraction, config flexibility, API coupling, schema, protocol, key management, dependency provider, test readiness).',
      'Provides both web API and qrypta CLI outputting structured JSON occurrences, purpose-aware risk, and explicit parser errors.',
    ],
    securityConsiderations: [
      'Uploaded repositories and archives are statically parsed in isolated workspaces and never executed.',
      'Parser failure sets scan status to PARTIAL or FAILED—never misreported as "no findings".',
      'Raw private keys and secrets are stripped from logs, API responses, and finding evidence.',
    ],
    verifiedOutcomes: [
      'Implemented vertical slice verified across safe archive ingestion, Mosca XYZ/HNDL risk engine, locked priority scoring, migration DAG, Celery state machine, and CLI.',
      'Explicitly separates Implemented, Foundation, and Planned modules in docs/IMPLEMENTATION_MAP.md.',
    ],
    statusMatrix: [
      {
        capability: 'Safe Archive Ingestion, Mosca XYZ, HNDL & Migration DAG',
        status: 'Implemented',
        detail: 'Deterministic risk engine, locked 35/30/25/10 priority formula, versioned PQC knowledge base, CLI.',
      },
      {
        capability: 'Python AST, Manifest, X.509 Certs & 8-Dim Agility Scoring',
        status: 'Foundation',
        detail: 'Working contracts and Python/X.509/config adapters; additional language Tree-sitter adapters scoped next.',
      },
      {
        capability: 'Binary LIEF, OCI Containers, Live TLS Probe & CycloneDX CBOM',
        status: 'Planned',
        detail: 'Explicitly documented on the roadmap in IMPLEMENTATION_MAP.md; not presented as complete.',
      },
    ],
    repoStatusNote: 'Verified local prototype (SIH PS 26164 / Qrypta); not published on public GitHub.',
  },
];

export const ADDITIONAL_PROJECTS: AdditionalProject[] = [
  {
    id: 'voice-deepfake',
    title: 'Real-Time AI Voice Cloning & Deepfake Detection',
    category: 'AI Security · Audio Forensics',
    summary:
      'Dual-pipeline deepfake detection combining a 2.16B-parameter XLS-R-2B Anti-Deepfake model (FP16 CUDA) with a sub-150ms WebSocket DSP engine (LFCC, phase, jitter/shimmer) and modular SynthID watermark provenance slot.',
    stack: ['PyTorch CUDA', 'FastAPI', 'WebSockets', 'FFmpeg', 'XLS-R-2B'],
    verifiedDetail: 'Explicitly surfaces SynthID availability as UNAVAILABLE when offline SDK is absent rather than faking watermark checks.',
    githubUrl: 'https://github.com/maithreshkumar/Real-Time-Voice-Cloning-Detection',
  },
  {
    id: 'metashield',
    title: 'MetaShield — Metadata Sanitization & Compliance Ledger',
    category: 'GRC Engineering · Privacy Security',
    summary:
      'Polyglot file sanitization platform (Java 21 / Spring Boot 3.3, Python 3.14 parsing daemon, C++ binary stream guard, SQLite WAL chained audit ledger) stripping EXIF/GPS, XMP, PDF trailers, and OOXML revisions with 1-hour session TTL eviction.',
    stack: ['Java 21 / Spring Boot', 'Python', 'C++', 'SQLite WAL', 'React / Vite'],
    verifiedDetail: 'Engineered with GDPR (data minimization), CCPA, HIPAA Safe Harbor, and ISO/IEC 27001 A.8.11 chained audit trail alignment.',
    githubUrl: 'https://github.com/maithreshkumar/metashield',
  },
  {
    id: 'hiver-agent',
    title: 'Evidence-First AI Support Agent with Safety Routing',
    category: 'AI Security · Deterministic Guardrails',
    summary:
      'Support automation pipeline pairing DistilRoBERTa intent classification and Qwen3-Embedding RAG with deterministic validation that enforces PII-leakage blocking, fraud/account-compromise escalation, and provenance consistency.',
    stack: ['DistilRoBERTa', 'Qwen3-4B / 0.6B', 'Python', 'Pytest'],
    verifiedDetail: '69 automated tests passing across classification, retrieval, leakage protection, and conservative AUTO_HANDLE / ESCALATE routing.',
    githubUrl: 'https://github.com/maithreshkumar/Hiver_amazon_support_agent',
  },
  {
    id: 'attestgate',
    title: 'AttestGate — Confidential Computing Attestation Gateway',
    category: 'Hardware Trust · Research Prototype',
    summary:
      'RATS-aligned remote attestation vertical slice releasing RSA-OAEP demonstration secrets only after nonce validation, OPA/Rego policy appraisal, and explicit provenance checks.',
    stack: ['FastAPI', 'OPA / Rego', 'SQLAlchemy / MySQL', 'React / Vite'],
    verifiedDetail: 'Explicitly returns VERIFIER_UNAVAILABLE for Intel TDX / AMD SEV-SNP until vendor verifiers are connected; uses isolated HMAC simulator for dev.',
  },
];
