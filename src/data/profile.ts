export interface ExpertiseArea {
  id: string;
  title: string;
  tagline: string;
  description: string;
  concepts: string[];
  accent: 'cyan' | 'blue' | 'violet' | 'emerald';
  evidenceNote: string;
}

export interface TimelineItem {
  id: string;
  period: string;
  category: 'Education' | 'Engineering' | 'Certification' | 'Security Lab' | 'Learning';
  title: string;
  organization: string;
  summary: string;
  highlights: string[];
}

export interface ResearchTopic {
  id: string;
  title: string;
  status: 'Completed / Implemented' | 'Ongoing Exploration' | 'Future Interest';
  domain: string;
  summary: string;
  anchors: string[];
}

export const PROFILE = {
  name: 'Maithresh Kumar',
  formalName: 'S. Maithresh Kumar',
  headline: 'Securing the Future. Engineering What Comes Next.',
  supportingIdentity: [
    'Cybersecurity',
    'AI Security',
    'Software Engineering',
    'Research',
    'GRC',
  ],
  location: 'Hyderabad, Telangana, India',
  email: 'maithreshkumar08@gmail.com',
  github: 'https://github.com/maithreshkumar',
  githubHandle: 'maithreshkumar',
  linkedin: 'https://www.linkedin.com/in/maithresh-kumar-9b1b58380/',
  resumePdfPath: '/Maithresh-Kumar-Resume.pdf',
  education: {
    degree: 'B.Tech, Cyber Security',
    institution: 'Malla Reddy University',
    period: '2025 – 2029',
    status: 'Undergraduate',
  },
  aboutLead:
    'I am a Cybersecurity undergraduate at Malla Reddy University focused on building verifiable security systems across cryptography, digital forensics, blockchain infrastructure, and AI application security.',
  aboutBody: [
    'My engineering work centers on replacing implicit trust with measurable controls: cryptographic integrity anchoring, fail-closed authorization boundaries, isolated evidence pipelines, and deterministic risk scoring.',
    'Alongside hands-on software and security engineering, I actively study Governance, Risk, and Compliance (GRC) frameworks—including ISO/IEC 27001, NIST SP 800-53, and privacy regulations such as India’s DPDP Act, COPPA, and FERPA—to understand how technical controls align with regulatory accountability.',
  ],
};

export const EXPERTISE_AREAS: ExpertiseArea[] = [
  {
    id: 'cybersecurity-engineering',
    title: 'Cybersecurity Engineering',
    tagline: 'Fail-closed architectures, cryptographic integrity & defense labs',
    description:
      'Designing and implementing security boundaries in real software systems—envelope encryption, replay-resistant authentication, tamper-evident ledgers, host/network telemetry monitoring, and isolated threat-hunting workflows.',
    concepts: [
      'AES-256-GCM',
      'SHA-256 / SHA-512',
      'Challenge-Response Auth',
      'Wazuh SIEM',
      'Wireshark & Sigma / EVTX',
      'Fail-Closed RBAC',
    ],
    accent: 'cyan',
    evidenceNote: 'Applied across ChainControl, Zaslon-QDS, MetaShield, and Home SOC / DFIR builds.',
  },
  {
    id: 'ai-security',
    title: 'AI Security',
    tagline: 'Securing AI-powered applications, RAG pipelines & deepfake defenses',
    description:
      'Building deterministic guardrails around stochastic models—case-isolated vector retrieval, claim verification against raw evidence, PII/policy routing gates, real-time audio deepfake detection, and architectural threat modeling for autonomous agents.',
    concepts: [
      'RAG Case Isolation',
      'Claim Grounding & Provenance',
      'Deterministic Guardrails',
      'Audio Deepfake Detection',
      'Prompt-Injection Defense',
      'Agentic Payment Controls',
    ],
    accent: 'blue',
    evidenceNote: 'Implemented in Autonomous DFIR, Hiver AI Support Agent, Voice Cloning Detector, and AI Payment Firewall PRD.',
  },
  {
    id: 'software-engineering',
    title: 'Software Engineering',
    tagline: 'Full-stack distributed applications with clean boundaries',
    description:
      'Engineering modular backends, typed frontends, asynchronous worker queues, and containerized multi-service topologies with automated integration and security-boundary tests.',
    concepts: [
      'Python / FastAPI / Django DRF',
      'React / TypeScript / Vite',
      'MySQL & SQLAlchemy',
      'Celery / Redis',
      'Docker Compose',
      'Pytest & Hardhat',
    ],
    accent: 'cyan',
    evidenceNote: 'Production-structured vertical slices backed by automated unit, invariant, and API tests.',
  },
  {
    id: 'cybersecurity-research',
    title: 'Cybersecurity Research',
    tagline: 'Teleportation-based QDS, post-quantum agility & hardware attestation',
    description:
      'Exploring emerging cryptographic and systems security problems from first principles—quantum-teleportation digital signature simulations, Mosca XYZ post-quantum migration scoring, and RATS-aligned remote attestation.',
    concepts: [
      'CUDA-Q & Qiskit Aer',
      'SeQUeNCe Simulation',
      'NIST PQC (ML-KEM / ML-DSA / SLH-DSA)',
      'Fisher / Holm Attack Stats',
      'RATS Attestation & OPA',
      'Digital Forensics Provenance',
    ],
    accent: 'violet',
    evidenceNote: 'Backed by explicit claim boundaries, threat models, and empirical validation harnesses.',
  },
  {
    id: 'grc',
    title: 'Governance, Risk & Compliance',
    tagline: 'Privacy regulation alignment, control mapping & risk assessment',
    description:
      'Studying and translating regulatory mandates and security governance standards into concrete engineering requirements—data minimization, session TTL eviction, audit trail immutability, and risk prioritization models.',
    concepts: [
      'DPDP Act',
      'COPPA & FERPA',
      'ISO/IEC 27001 / 27002 / 27005',
      'NIST SP 800-53r5 & 800-37r2',
      'GDPR / CCPA / HIPAA Controls',
      'Risk & Policy Mapping',
    ],
    accent: 'emerald',
    evidenceNote: 'Focused study & engineering alignment (e.g., MetaShield controls); no unverified commercial audits claimed.',
  },
];

export const AI_SECURITY_PILLARS = [
  {
    title: 'Case-Isolated RAG & Claim Grounding',
    project: 'Autonomous DFIR Investigator',
    detail:
      'Vector chunks in MySQL are AES-256 encrypted at rest and strictly partitioned by user and case_id. Every AI forensic claim is verified against raw disk evidence and tagged SUPPORTED, UNSUPPORTED, or CONTRADICTED; tampered artifacts are excluded from retrieval.',
  },
  {
    title: 'Deterministic Safety Routing for LLM Agents',
    project: 'Hiver AI Support Agent',
    detail:
      'Separates neural intent classification (DistilRoBERTa) and grounded generation (Qwen3-4B) from deterministic post-generation validation that blocks PII echoing, stale URLs, and sensitive-data requests, defaulting to ESCALATE on low confidence or risk.',
  },
  {
    title: 'Real-Time Voice Cloning & Deepfake Defense',
    project: 'Voice Cloning Detector',
    detail:
      'Combines a 2.16B-parameter XLS-R-2B Anti-Deepfake transformer (FP16 CUDA) with dual-signal DSP spectral/jitter analysis over 150ms WebSocket audio streams and a modular SynthID provenance check slot.',
  },
  {
    title: 'Agentic Financial Control Plane (Architecture Draft)',
    project: 'AI Payment Firewall PRD',
    detail:
      'Exploratory product and security architecture placing an identity verification, policy evaluation, merchant trust, risk scoring, human approval, and immutable audit layer between autonomous AI agents and financial payment APIs.',
  },
];

export const GRC_FRAMEWORKS = [
  {
    name: 'DPDP Act (India)',
    scope: 'Personal Data Protection & Consent Boundaries',
    alignment:
      'Studying purpose limitation, fiduciary accountability, explicit consent workflows, and technical safeguards for personal data processing in web and AI systems.',
  },
  {
    name: 'COPPA & FERPA',
    scope: 'Youth & Educational Data Privacy',
    alignment:
      'Examining strict data-minimization rules, parental/institutional authorization gates, and access-control boundaries for minors’ and student records.',
  },
  {
    name: 'ISO/IEC 27001, 27002 & 27005',
    scope: 'ISMS Governance & Risk Management',
    alignment:
      'Mapping technical controls—such as cryptographic key separation, tamper-evident logging (Control A.8.11 in MetaShield), and risk matrices—to formal ISMS practices.',
  },
  {
    name: 'NIST SP 800-53r5, 800-37r2 & CNSA 2.0',
    scope: 'Security Controls, RMF & PQC Readiness',
    alignment:
      'Applying NIST control families and CNSA 2.0 / FIPS 203–205 transition guidance inside cryptographic inventory and risk-assessment tooling (Qrypta / ECDAT).',
  },
];

export const TIMELINE_ITEMS: TimelineItem[] = [
  {
    id: 'edu-btech',
    period: '2025 – 2029',
    category: 'Education',
    title: 'B.Tech in Cyber Security',
    organization: 'Malla Reddy University · Hyderabad, Telangana',
    summary:
      'Undergraduate degree building foundational and applied competence across computer networks, cryptography, operating systems, digital forensics, and secure software engineering.',
    highlights: ['Focus: Cryptography, DFIR, Network Security, AI Security & GRC'],
  },
  {
    id: 'cert-cisco',
    period: 'Verified Credential',
    category: 'Certification',
    title: 'Introduction to Cybersecurity & Introduction to Packet Tracer',
    organization: 'Cisco Networking Academy',
    summary:
      'Foundational training in threat landscapes, network defense concepts, and simulated network topology inspection via Cisco Packet Tracer.',
    highlights: ['Cisco Networking Academy', 'Network topology & threat fundamentals'],
  },
  {
    id: 'cert-nasscom',
    period: 'Sep 2026',
    category: 'Certification',
    title: 'Exploratory Data Analysis — Gold Certificate (70%)',
    organization: 'FutureSkills Prime · NASSCOM IT-ITeS SSC (MeitY)',
    summary:
      'Cleared government-approved competency assessment (NSQF Level 5, Credential ID FSP/2026/9/10388953) covering statistical analysis and structured data evaluation.',
    highlights: ['Gold Category (≥70%)', 'Credential ID: FSP/2026/9/10388953'],
  },
  {
    id: 'labs-soc',
    period: 'Practical Labs',
    category: 'Security Lab',
    title: 'SOC Operations, Threat Hunting & Isolated Malware Analysis',
    organization: 'Self-Directed Virtualized Security Labs',
    summary:
      'Deployed Wazuh SIEM on Ubuntu Server for endpoint monitoring; analyzed Windows EVTX logs with Chainsaw and Sigma rules mapped to MITRE ATT&CK; examined malware filesystem and DNS behavior inside an isolated VM using Wireshark.',
    highlights: ['Wazuh SIEM', 'Chainsaw + Sigma + MITRE ATT&CK', 'Isolated VM + Private DNS + Wireshark'],
  },
  {
    id: 'eng-projects',
    period: '2026',
    category: 'Engineering',
    title: 'Flagship Security Systems & Research Prototypes',
    organization: 'Independent Security & Systems Engineering',
    summary:
      'Architected and built full-stack systems for Zaslon-QDS, ChainControl, AI-Powered Autonomous Digital Forensics Investigator, Post-Quantum Crypto-Agility Scanner (ECDAT), MetaShield, and Real-Time Voice Cloning Detection.',
    highlights: ['Quantum Teleportation QDS', 'Hyperledger Besu QBFT', 'Case-Isolated DFIR RAG', 'PQC Migration DAG'],
  },
  {
    id: 'learning-devsecops',
    period: 'Active Learning',
    category: 'Learning',
    title: 'DevOps, DevSecOps & Confidential Computing Exploration',
    organization: 'Ongoing Technical Progression',
    summary:
      'Currently learning CI/CD security automation, container hardening, and infrastructure-as-code security alongside early exploration of confidential computing remote attestation (AttestGate prototype).',
    highlights: ['Currently learning DevOps / DevSecOps', 'Docker isolation & OPA policy gates'],
  },
];

export const RESEARCH_TOPICS: ResearchTopic[] = [
  {
    id: 'res-qds',
    title: 'Teleportation-Based Quantum Digital Signatures',
    status: 'Completed / Implemented',
    domain: 'Quantum Security',
    summary:
      'Simulated 3-qubit teleportation QDS workflows across CUDA-Q, SeQUeNCe, and Qiskit Aer with Fisher exact / Holm attack detection and explicit empirical claim boundaries.',
    anchors: ['Zaslon-QDS', 'Bell-Pair Teleportation', 'Holm Correction'],
  },
  {
    id: 'res-pqc',
    title: 'Post-Quantum Cryptographic Inventory & Agility',
    status: 'Completed / Implemented',
    domain: 'Post-Quantum Cryptography',
    summary:
      'Deterministic Mosca XYZ (X + Y > Z) risk modeling, purpose-aware RSA/ECDSA to ML-KEM/ML-DSA/SLH-DSA mapping, and 8-dimension agility scoring.',
    anchors: ['ECDAT / Qrypta', 'NIST FIPS 203/204/205', 'CNSA 2.0'],
  },
  {
    id: 'res-dfir',
    title: 'Verifiable AI-Assisted Digital Forensics',
    status: 'Completed / Implemented',
    domain: 'Digital Forensics & AI Security',
    summary:
      'Preventing LLM hallucination and cross-case data leakage in DFIR through dual SHA-256/512 baselines, case-isolated encrypted vector stores, and automated claim verification.',
    anchors: ['Autonomous DFIR', 'Chain of Custody', 'Claim Grounding'],
  },
  {
    id: 'res-blockchain',
    title: 'Permissioned Blockchain Asset & Identity Reconciliation',
    status: 'Completed / Implemented',
    domain: 'Blockchain Security',
    summary:
      'Detecting and self-healing off-chain relational database tampering by reconciling MySQL projections against Hyperledger Besu QBFT smart contract state.',
    anchors: ['ChainControl', 'Hyperledger Besu', 'did:ethr'],
  },
  {
    id: 'res-attestation',
    title: 'Confidential Computing & Remote Attestation Gateways',
    status: 'Ongoing Exploration',
    domain: 'Hardware & Cloud Trust',
    summary:
      'Studying RATS-aligned attestation flows, OPA/Rego appraisal policies, and fail-closed secret release boundaries via the AttestGate vertical slice.',
    anchors: ['AttestGate', 'RATS Architecture', 'OPA / Rego'],
  },
  {
    id: 'res-privacy',
    title: 'AI Governance, Privacy Regulations & Agentic Guardrails',
    status: 'Ongoing Exploration',
    domain: 'AI Security & GRC',
    summary:
      'Investigating control architectures for autonomous AI actions (AI Payment Firewall PRD) and engineering mappings for DPDP Act, COPPA, FERPA, and ISO/IEC 27001.',
    anchors: ['DPDP Act', 'COPPA / FERPA', 'Policy-Enforced Agents'],
  },
  {
    id: 'res-future',
    title: 'Cyber-Physical Digital Twins & eBPF Runtime Telemetry',
    status: 'Future Interest',
    domain: 'Systems & OT Security',
    summary:
      'Exploring kernel-level syscall observation with eBPF and physics-aware cyber-physical anomaly detection for industrial and critical infrastructure environments.',
    anchors: ['eBPF', 'ICS/OT Security', 'DevSecOps Learning'],
  },
];

export const RESUME_SUMMARY = {
  skills: [
    {
      group: 'Security & Forensics',
      items: ['Cybersecurity', 'Digital Forensics', 'Threat Hunting', 'Malware Analysis', 'Wazuh', 'Wireshark'],
    },
    {
      group: 'Cryptography & Distributed Systems',
      items: ['Hyperledger Besu', 'Blockchain', 'CUDA-Q', 'Quantum Computing', 'Post-Quantum Readiness'],
    },
    {
      group: 'Engineering & AI',
      items: ['Python', 'Django DRF / FastAPI', 'React / TypeScript', 'MySQL', 'Artificial Intelligence', 'Machine Learning'],
    },
  ],
  resumeProjects: [
    'Windows Threat Hunting Using EVTX and Sigma Rules — Chainsaw & Sigma analysis mapped to MITRE ATT&CK.',
    'Safe Malware Static and Dynamic Analysis — Isolated Windows VM, private-DNS monitoring & Wireshark.',
    'Digital Forensics Project — Django REST Framework, React/Vite & MySQL forensic case workflows.',
    'Wazuh-Based Home SOC / SIEM — Ubuntu Server deployment for endpoint monitoring & alert triage.',
    'ChainControl — Hyperledger Besu, Django & MySQL role-specific workflows and blockchain visualization.',
    'Zaslon-QDS — Quantum-teleportation-based signature workflow using CUDA-Q with Alice, Eve & Bob roles.',
    'Air-Gapped Secure File Transfer — Disconnected-environment protected data exchange workflow.',
    'Post-Quantum Cryptography Agility Scanner — Cryptographic usage assessment & PQC migration planning.',
  ],
};
