// Small architecture diagrams for project cards. Pure SVG, theme colors.
type Kind = "orchestrator" | "pipeline" | "rag";

const Box = ({ x, y, w = 92, label, accent = "#22d3ee" }: { x: number; y: number; w?: number; label: string; accent?: string }) => (
  <g>
    <rect x={x} y={y} width={w} height={30} rx={8} fill="#0e0e17" stroke={accent} strokeOpacity={0.7} />
    <text x={x + w / 2} y={y + 19} textAnchor="middle" fontSize={10} fill="#d6d6e6" fontFamily="var(--font-jetbrains), monospace">
      {label}
    </text>
  </g>
);
const Arrow = ({ d }: { d: string }) => <path d={d} stroke="#8b5cf6" strokeOpacity={0.8} fill="none" markerEnd="url(#arrow)" />;

export default function Diagram({ kind }: { kind: Kind }) {
  return (
    <svg viewBox="0 0 360 130" className="h-auto w-full" role="img" aria-label={`${kind} architecture diagram`}>
      <defs>
        <marker id="arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M0,0 L10,5 L0,10 z" fill="#8b5cf6" />
        </marker>
      </defs>
      {kind === "orchestrator" && (
        <>
          <Box x={4} y={50} w={70} label="Client" />
          <Box x={100} y={50} w={84} label="Gateway" accent="#8b5cf6" />
          <Box x={210} y={50} w={92} label="Orchestrator" accent="#ec4899" />
          <Box x={300} y={6} w={56} label="Agent" />
          <Box x={300} y={94} w={56} label="Agent" />
          <text x={328} y={70} textAnchor="middle" fontSize={11} fill="#9a9ab0">35+</text>
          <Arrow d="M74,65 H98" />
          <Arrow d="M184,65 H208" />
          <Arrow d="M302,58 L318,38" />
          <Arrow d="M302,72 L318,92" />
        </>
      )}
      {kind === "pipeline" && (
        <>
          <Box x={4} y={50} w={64} label="Upload" />
          <Box x={92} y={50} w={52} label="S3" accent="#8b5cf6" />
          <Box x={168} y={50} w={52} label="SQS" accent="#8b5cf6" />
          <Box x={244} y={10} w={112} label="AI extraction" accent="#ec4899" />
          <Box x={244} y={90} w={112} label="Status monitor" />
          <Arrow d="M68,65 H90" />
          <Arrow d="M144,65 H166" />
          <Arrow d="M220,60 L242,30" />
          <Arrow d="M220,70 L242,100" />
        </>
      )}
      {kind === "rag" && (
        <>
          <Box x={4} y={50} w={60} label="Query" />
          <Box x={86} y={50} w={84} label="LangGraph" accent="#ec4899" />
          <Box x={192} y={10} w={88} label="Retriever" accent="#8b5cf6" />
          <Box x={192} y={90} w={88} label="LLM" accent="#8b5cf6" />
          <Box x={300} y={10} w={56} label="Vectors" />
          <Arrow d="M64,65 H84" />
          <Arrow d="M170,58 L190,30" />
          <Arrow d="M170,72 L190,100" />
          <Arrow d="M280,25 H298" />
          <Arrow d="M236,40 V88" />
        </>
      )}
    </svg>
  );
}
