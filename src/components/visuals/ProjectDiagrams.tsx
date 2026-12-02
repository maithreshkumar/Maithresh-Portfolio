import type { DiagramKind } from '../../data/projects';

interface ProjectDiagramProps {
  kind: DiagramKind;
  compact?: boolean;
}

export function ProjectDiagram({ kind, compact = false }: ProjectDiagramProps) {
  return (
    <div className="relative overflow-hidden rounded-xl border border-slate-800/90 bg-[#060A11] p-3">
      <div className="tech-grid-fine pointer-events-none absolute inset-0 opacity-70" />
      <div className="relative z-10 mb-2 flex items-center justify-between gap-2 border-b border-slate-800/70 pb-1.5">
        <span className="font-mono text-[10px] uppercase tracking-wider text-cyan-300/90">
          {kind === 'zaslon' && 'ARCHITECTURE // TELEPORTATION QDS (3-QUBIT)'}
          {kind === 'chaincontrol' && 'ARCHITECTURE // BESU QBFT + RECONCILIATION'}
          {kind === 'dfir' && 'ARCHITECTURE // CASE-ISOLATED FORENSIC RAG'}
          {kind === 'ecdat' && 'ARCHITECTURE // DETERMINISTIC PQC PIPELINE'}
        </span>
        <span className="rounded border border-slate-700/80 bg-slate-900/90 px-1.5 py-0.5 font-mono text-[9px] uppercase tracking-wider text-slate-400">
          Illustrative Diagram
        </span>
      </div>

      <div className={compact ? 'h-40 sm:h-44' : 'h-56 sm:h-64'}>
        {kind === 'zaslon' && <ZaslonDiagram />}
        {kind === 'chaincontrol' && <ChainControlDiagram />}
        {kind === 'dfir' && <DfirDiagram />}
        {kind === 'ecdat' && <EcdatDiagram />}
      </div>
    </div>
  );
}

function ZaslonDiagram() {
  return (
    <svg viewBox="0 0 640 240" className="h-full w-full" fill="none" role="img" aria-label="Zaslon-QDS teleportation digital signature architecture diagram">
      {/* Alice Node */}
      <rect x="18" y="28" width="142" height="106" rx="10" fill="#0B1322" stroke="#22D3EE" strokeOpacity="0.6" />
      <text x="32" y="50" fill="#67E8F9" fontSize="11" fontFamily="JetBrains Mono, monospace" fontWeight="600">ALICE NODE</text>
      <text x="32" y="68" fill="#CBD5E1" fontSize="10" fontFamily="Inter, sans-serif">SHA-512 Digest</text>
      <text x="32" y="84" fill="#94A3B8" fontSize="9.5" fontFamily="JetBrains Mono, monospace">q0: msg | q1: Bell½</text>
      <rect x="32" y="96" width="114" height="24" rx="5" fill="#111C30" stroke="#38BDF8" strokeOpacity="0.35" />
      <text x="41" y="112" fill="#A5F3FC" fontSize="9" fontFamily="JetBrains Mono, monospace">Z/X Pauli Eigenstates</text>

      {/* Quantum Channel / CUDA-Q + SeQUeNCe */}
      <rect x="210" y="20" width="214" height="114" rx="10" fill="#101124" stroke="#8B5CF6" strokeOpacity="0.65" />
      <text x="224" y="42" fill="#C4B5FD" fontSize="11" fontFamily="JetBrains Mono, monospace" fontWeight="600">CUDA-Q + SeQUeNCe</text>
      <text x="224" y="60" fill="#CBD5E1" fontSize="9.5" fontFamily="Inter, sans-serif">Bell Pair H(q1), CX(q1,q2)</text>
      <text x="224" y="76" fill="#CBD5E1" fontSize="9.5" fontFamily="Inter, sans-serif">Bell Meas + Classical Delivery</text>
      <rect x="224" y="90" width="186" height="30" rx="6" fill="#171632" stroke="#A78BFA" strokeOpacity="0.35" />
      <text x="234" y="109" fill="#DDD6FE" fontSize="9" fontFamily="JetBrains Mono, monospace">MySQL Encrypted Job Queue</text>

      {/* Bob Node */}
      <rect x="476" y="28" width="146" height="106" rx="10" fill="#0B1322" stroke="#10B981" strokeOpacity="0.6" />
      <text x="490" y="50" fill="#6EE7B7" fontSize="11" fontFamily="JetBrains Mono, monospace" fontWeight="600">BOB VERIFIER</text>
      <text x="490" y="68" fill="#CBD5E1" fontSize="10" fontFamily="Inter, sans-serif">Pauli Correction (q2)</text>
      <text x="490" y="84" fill="#94A3B8" fontSize="9.5" fontFamily="JetBrains Mono, monospace">One-Time Consume</text>
      <rect x="490" y="96" width="118" height="24" rx="5" fill="#0B221D" stroke="#10B981" strokeOpacity="0.35" />
      <text x="498" y="112" fill="#A7F3D0" fontSize="9" fontFamily="JetBrains Mono, monospace">Optional AES-256-GCM</text>

      {/* Attack Lab */}
      <rect x="148" y="160" width="340" height="62" rx="10" fill="#18101C" stroke="#F59E0B" strokeOpacity="0.5" />
      <text x="164" y="181" fill="#FCD34D" fontSize="10.5" fontFamily="JetBrains Mono, monospace" fontWeight="600">ISOLATED ATTACK LAB (COUNTERFACTUAL)</text>
      <text x="164" y="198" fill="#CBD5E1" fontSize="9.5" fontFamily="Inter, sans-serif">Intercept/Resend · Correction MITM · Replay · Independent Forger</text>
      <text x="164" y="212" fill="#94A3B8" fontSize="9" fontFamily="JetBrains Mono, monospace">Detection: Fisher Exact Test + Holm Correction + Wilson CI</text>

      {/* Arrows */}
      <path d="M160 76 H210" stroke="#22D3EE" strokeWidth="1.8" strokeDasharray="4 3" />
      <path d="M424 76 H476" stroke="#8B5CF6" strokeWidth="1.8" strokeDasharray="4 3" />
      <path d="M317 134 V160" stroke="#F59E0B" strokeWidth="1.5" strokeDasharray="3 3" />
    </svg>
  );
}

function ChainControlDiagram() {
  return (
    <svg viewBox="0 0 640 240" className="h-full w-full" fill="none" role="img" aria-label="ChainControl Hyperledger Besu QBFT and reconciliation architecture diagram">
      {/* Identity Auth */}
      <rect x="18" y="24" width="174" height="86" rx="10" fill="#0B1322" stroke="#22D3EE" strokeOpacity="0.6" />
      <text x="32" y="46" fill="#67E8F9" fontSize="10.5" fontFamily="JetBrains Mono, monospace" fontWeight="600">DID CHALLENGE AUTH</text>
      <text x="32" y="64" fill="#CBD5E1" fontSize="9.5" fontFamily="Inter, sans-serif">did:ethr · EIP-191 Sign</text>
      <text x="32" y="80" fill="#94A3B8" fontSize="9" fontFamily="JetBrains Mono, monospace">Redis Nonce Lock (300s)</text>
      <text x="32" y="96" fill="#6EE7B7" fontSize="9" fontFamily="JetBrains Mono, monospace">Fail-Closed Revocation</text>

      {/* Django + Web3 */}
      <rect x="228" y="24" width="180" height="86" rx="10" fill="#0D1729" stroke="#3B82F6" strokeOpacity="0.6" />
      <text x="242" y="46" fill="#93C5FD" fontSize="10.5" fontFamily="JetBrains Mono, monospace" fontWeight="600">DJANGO DRF + WEB3</text>
      <text x="242" y="64" fill="#CBD5E1" fontSize="9.5" fontFamily="Inter, sans-serif">SHA-256 + AES-256-GCM DEK</text>
      <text x="242" y="80" fill="#94A3B8" fontSize="9" fontFamily="JetBrains Mono, monospace">MinIO Ciphertext Storage</text>
      <text x="242" y="96" fill="#94A3B8" fontSize="9" fontFamily="JetBrains Mono, monospace">Multi-Stage Custody Flow</text>

      {/* 4-Node Besu */}
      <rect x="444" y="24" width="178" height="192" rx="10" fill="#091521" stroke="#10B981" strokeOpacity="0.6" />
      <text x="458" y="46" fill="#6EE7B7" fontSize="10.5" fontFamily="JetBrains Mono, monospace" fontWeight="600">BESU 4-NODE QBFT</text>
      <text x="458" y="62" fill="#94A3B8" fontSize="9" fontFamily="JetBrains Mono, monospace">Chain ID 1337 · Solidity</text>
      <rect x="458" y="76" width="150" height="32" rx="6" fill="#0E2226" stroke="#22D3EE" strokeOpacity="0.3" />
      <text x="466" y="96" fill="#A5F3FC" fontSize="9.5" fontFamily="JetBrains Mono, monospace">IdentityRegistry.sol</text>
      <rect x="458" y="116" width="150" height="32" rx="6" fill="#0E2226" stroke="#3B82F6" strokeOpacity="0.3" />
      <text x="466" y="136" fill="#BFDBFE" fontSize="9.5" fontFamily="JetBrains Mono, monospace">TrustAccessManager</text>
      <rect x="458" y="156" width="150" height="38" rx="6" fill="#0E2226" stroke="#10B981" strokeOpacity="0.35" />
      <text x="466" y="174" fill="#A7F3D0" fontSize="9.5" fontFamily="JetBrains Mono, monospace">AssetRegistry ERC-721</text>
      <text x="466" y="187" fill="#94A3B8" fontSize="8.5" fontFamily="JetBrains Mono, monospace">SHA-256 Anchor + Freeze</text>

      {/* Continuous Reconciliation */}
      <rect x="18" y="136" width="390" height="80" rx="10" fill="#0B1322" stroke="#F59E0B" strokeOpacity="0.45" />
      <text x="32" y="158" fill="#FCD34D" fontSize="10.5" fontFamily="JetBrains Mono, monospace" fontWeight="600">CONTINUOUS DB RECONCILIATION & SECURITY LAB</text>
      <text x="32" y="176" fill="#CBD5E1" fontSize="9.5" fontFamily="Inter, sans-serif">Cross-verifies MySQL projections vs. Besu ownerOf() on-chain truth</text>
      <text x="32" y="194" fill="#94A3B8" fontSize="9" fontFamily="JetBrains Mono, monospace">Auto-alerts DBA tampering & self-heals projection · 6 Attack Scenarios</text>

      <path d="M192 67 H228" stroke="#22D3EE" strokeWidth="1.6" />
      <path d="M408 67 H444" stroke="#3B82F6" strokeWidth="1.6" />
      <path d="M408 176 H444" stroke="#F59E0B" strokeWidth="1.6" strokeDasharray="4 3" />
    </svg>
  );
}

function DfirDiagram() {
  return (
    <svg viewBox="0 0 640 240" className="h-full w-full" fill="none" role="img" aria-label="Autonomous DFIR case-isolated RAG and chain of custody diagram">
      {/* Stage 1: Ingestion & Custody */}
      <rect x="18" y="24" width="174" height="106" rx="10" fill="#0B1322" stroke="#22D3EE" strokeOpacity="0.6" />
      <text x="32" y="46" fill="#67E8F9" fontSize="10.5" fontFamily="JetBrains Mono, monospace" fontWeight="600">EVIDENCE VAULT</text>
      <text x="32" y="64" fill="#CBD5E1" fontSize="9.5" fontFamily="Inter, sans-serif">Raw Disk Byte Hashing</text>
      <text x="32" y="80" fill="#94A3B8" fontSize="9" fontFamily="JetBrains Mono, monospace">MD5 + SHA-256 + SHA-512</text>
      <rect x="32" y="92" width="146" height="26" rx="5" fill="#0F1C2E" stroke="#10B981" strokeOpacity="0.4" />
      <text x="40" y="109" fill="#6EE7B7" fontSize="9" fontFamily="JetBrains Mono, monospace">Append-Only Custody</text>

      {/* Stage 2: Case-Isolated Vector Store */}
      <rect x="224" y="24" width="192" height="106" rx="10" fill="#0C1426" stroke="#3B82F6" strokeOpacity="0.65" />
      <text x="238" y="46" fill="#93C5FD" fontSize="10.5" fontFamily="JetBrains Mono, monospace" fontWeight="600">CASE-ISOLATED RAG</text>
      <text x="238" y="64" fill="#CBD5E1" fontSize="9.5" fontFamily="Inter, sans-serif">MySQL case_vector_chunks</text>
      <text x="238" y="80" fill="#94A3B8" fontSize="9" fontFamily="JetBrains Mono, monospace">1024D + Fernet AES-256</text>
      <rect x="238" y="92" width="164" height="26" rx="5" fill="#1E1624" stroke="#F43F5E" strokeOpacity="0.4" />
      <text x="246" y="109" fill="#FDA4AF" fontSize="9" fontFamily="JetBrains Mono, monospace">Tampered = Excluded</text>

      {/* Stage 3: Pluggable AI + Verification */}
      <rect x="448" y="24" width="174" height="106" rx="10" fill="#101225" stroke="#8B5CF6" strokeOpacity="0.65" />
      <text x="462" y="46" fill="#C4B5FD" fontSize="10.5" fontFamily="JetBrains Mono, monospace" fontWeight="600">AI & GROUNDING</text>
      <text x="462" y="64" fill="#CBD5E1" fontSize="9.5" fontFamily="Inter, sans-serif">10-Stage Reasoning</text>
      <text x="462" y="80" fill="#94A3B8" fontSize="9" fontFamily="JetBrains Mono, monospace">Qwen2.5 / RuleBased</text>
      <rect x="462" y="92" width="146" height="26" rx="5" fill="#13221F" stroke="#10B981" strokeOpacity="0.4" />
      <text x="470" y="109" fill="#A7F3D0" fontSize="9" fontFamily="JetBrains Mono, monospace">Claim Verify Engine</text>

      {/* Timeline & Retrieval Formula */}
      <rect x="18" y="152" width="604" height="64" rx="10" fill="#0B1322" stroke="#38BDF8" strokeOpacity="0.35" />
      <text x="32" y="173" fill="#67E8F9" fontSize="10" fontFamily="JetBrains Mono, monospace" fontWeight="600">HYBRID SCORING & UTC TIMELINE CORRELATION</text>
      <text x="32" y="191" fill="#CBD5E1" fontSize="9.5" fontFamily="Inter, sans-serif">Score = 0.6 × Cosine(1024D) + 0.4 × Lexical Overlap · Deterministic JSON/CSV/Syslog UTC Timeline</text>
      <text x="32" y="205" fill="#94A3B8" fontSize="9" fontFamily="JetBrains Mono, monospace">Verdicts: SUPPORTED | UNSUPPORTED | CONTRADICTED · 65 Invariant Tests Verified</text>

      <path d="M192 76 H224" stroke="#22D3EE" strokeWidth="1.6" />
      <path d="M416 76 H448" stroke="#3B82F6" strokeWidth="1.6" />
      <path d="M320 130 V152" stroke="#38BDF8" strokeWidth="1.5" strokeDasharray="3 3" />
    </svg>
  );
}

function EcdatDiagram() {
  return (
    <svg viewBox="0 0 640 240" className="h-full w-full" fill="none" role="img" aria-label="ECDAT Qrypta deterministic PQC scanner and migration DAG architecture diagram">
      {/* Hostile-Safe Ingestion */}
      <rect x="18" y="24" width="174" height="106" rx="10" fill="#0B1322" stroke="#10B981" strokeOpacity="0.6" />
      <text x="32" y="46" fill="#6EE7B7" fontSize="10.5" fontFamily="JetBrains Mono, monospace" fontWeight="600">SAFE INGESTION</text>
      <text x="32" y="64" fill="#CBD5E1" fontSize="9.5" fontFamily="Inter, sans-serif">Static Parse Only (No Exec)</text>
      <text x="32" y="80" fill="#94A3B8" fontSize="9" fontFamily="JetBrains Mono, monospace">ZIP/TAR Bomb & Link Guard</text>
      <rect x="32" y="92" width="146" height="26" rx="5" fill="#0F1F24" stroke="#22D3EE" strokeOpacity="0.35" />
      <text x="40" y="109" fill="#A5F3FC" fontSize="9" fontFamily="JetBrains Mono, monospace">Python AST + X.509</text>

      {/* Deterministic Risk */}
      <rect x="224" y="24" width="192" height="106" rx="10" fill="#0B1322" stroke="#22D3EE" strokeOpacity="0.6" />
      <text x="238" y="46" fill="#67E8F9" fontSize="10.5" fontFamily="JetBrains Mono, monospace" fontWeight="600">DETERMINISTIC RISK</text>
      <text x="238" y="64" fill="#CBD5E1" fontSize="9.5" fontFamily="Inter, sans-serif">Mosca Inequality: X + Y &gt; Z</text>
      <text x="238" y="80" fill="#94A3B8" fontSize="9" fontFamily="JetBrains Mono, monospace">Priority: 35 / 30 / 25 / 10</text>
      <rect x="238" y="92" width="164" height="26" rx="5" fill="#0D192B" stroke="#3B82F6" strokeOpacity="0.4" />
      <text x="246" y="109" fill="#BFDBFE" fontSize="9" fontFamily="JetBrains Mono, monospace">8-Dim Agility Scoring</text>

      {/* Migration Mapping */}
      <rect x="448" y="24" width="174" height="106" rx="10" fill="#101225" stroke="#8B5CF6" strokeOpacity="0.6" />
      <text x="462" y="46" fill="#C4B5FD" fontSize="10.5" fontFamily="JetBrains Mono, monospace" fontWeight="600">PURPOSE-AWARE DAG</text>
      <text x="462" y="64" fill="#CBD5E1" fontSize="9" fontFamily="JetBrains Mono, monospace">RSA/ECDSA Sig → ML-DSA</text>
      <text x="462" y="80" fill="#CBD5E1" fontSize="9" fontFamily="JetBrains Mono, monospace">Alt Sig → SLH-DSA</text>
      <text x="462" y="96" fill="#6EE7B7" fontSize="9" fontFamily="JetBrains Mono, monospace">KEM-DEM → ML-KEM +</text>
      <text x="462" y="110" fill="#6EE7B7" fontSize="9" fontFamily="JetBrains Mono, monospace">AES-256-GCM / SHA-256</text>

      {/* Status Boundary Strip */}
      <rect x="18" y="152" width="604" height="64" rx="10" fill="#0B1322" stroke="#10B981" strokeOpacity="0.35" />
      <text x="32" y="173" fill="#6EE7B7" fontSize="10" fontFamily="JetBrains Mono, monospace" fontWeight="600">NON-LLM DETERMINISTIC KNOWLEDGE BASE & SCOPE DISCIPLINE</text>
      <text x="32" y="191" fill="#CBD5E1" fontSize="9.5" fontFamily="Inter, sans-serif">Implemented: Safe Ingestion, Mosca/HNDL, Priority, Migration DAG, Celery/Redis, CLI</text>
      <text x="32" y="205" fill="#94A3B8" fontSize="9" fontFamily="JetBrains Mono, monospace">Foundation: Python AST, X.509, Agility | Planned: LIEF Binaries, OCI, Live TLS, CBOM</text>

      <path d="M192 76 H224" stroke="#10B981" strokeWidth="1.6" />
      <path d="M416 76 H448" stroke="#22D3EE" strokeWidth="1.6" />
      <path d="M320 130 V152" stroke="#10B981" strokeWidth="1.5" strokeDasharray="3 3" />
    </svg>
  );
}
