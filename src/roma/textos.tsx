import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { loadFont } from "@remotion/google-fonts/Cinzel";
import { loadFont as loadSerif } from "@remotion/google-fonts/CormorantGaramond";
import { COR, entre } from "./base";

const { fontFamily: CINZEL } = loadFont("normal", { weights: ["400", "700", "900"], subsets: ["latin", "latin-ext"] });
const { fontFamily: SERIF } = loadSerif("italic", { weights: ["500"], subsets: ["latin", "latin-ext"] });

const useS = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  return f / fps;
};

// Aparece em "em" e some depois de "dur" segundos (tempos relativos à cena).
const usaVisivel = (em: number, dur: number) => {
  const t = useS();
  return Math.min(entre(t, em, em + 0.6), 1 - entre(t, em + dur - 0.6, em + dur));
};

const sombra = "0 4px 24px rgba(0,0,0,0.85), 0 0 2px rgba(0,0,0,0.9)";

// Cartão de data: "218 a.C." grande + descrição. Fica no alto, à esquerda.
export const Data: React.FC<{ data: string; texto: string; em?: number; dur?: number }> = ({ data, texto, em = 0.3, dur = 6 }) => {
  const v = usaVisivel(em, dur);
  const { width } = useVideoConfig();
  return (
    <AbsoluteFill style={{ padding: `${width * 0.045}px ${width * 0.05}px`, opacity: v }}>
      <div style={{ transform: `translateX(${(1 - v) * -40}px)` }}>
        <div style={{ fontFamily: CINZEL, fontWeight: 900, fontSize: width * 0.052, color: COR.ouroClaro, letterSpacing: 4, textShadow: sombra, lineHeight: 1 }}>{data}</div>
        <div style={{ height: 3, width: width * 0.16 * v, background: COR.ouro, margin: `${width * 0.008}px 0` }} />
        <div style={{ fontFamily: CINZEL, fontWeight: 700, fontSize: width * 0.019, color: "#f1ead9", letterSpacing: 2, textShadow: sombra, maxWidth: width * 0.45 }}>{texto}</div>
      </div>
    </AbsoluteFill>
  );
};

// Título central grande (abertura de capítulo, frases de efeito).
export const Titulo: React.FC<{ texto: string; sub?: string; em?: number; dur?: number; tam?: number; cor?: string; y?: string }> = ({ texto, sub, em = 0, dur = 4, tam = 0.075, cor = COR.ouroClaro, y = "13%" }) => {
  const v = usaVisivel(em, dur);
  const t = useS();
  const { width } = useVideoConfig();
  const escala = interpolate(t - em, [0, dur], [1.08, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <AbsoluteFill style={{ alignItems: "center", justifyContent: "flex-start", paddingTop: y, opacity: v }}>
      <div style={{ textAlign: "center", transform: `scale(${escala})` }}>
        <div style={{ fontFamily: CINZEL, fontWeight: 900, fontSize: width * tam, color: cor, letterSpacing: width * 0.006, textShadow: sombra, lineHeight: 1.05 }}>{texto}</div>
        {sub && <div style={{ fontFamily: SERIF, fontStyle: "italic", fontSize: width * 0.03, color: "#f1ead9", textShadow: sombra, marginTop: width * 0.008 }}>{sub}</div>}
      </div>
    </AbsoluteFill>
  );
};

// Citação com fonte (ex.: "— Suetônio").
export const Citacao: React.FC<{ texto: string; fonte: string; em?: number; dur?: number }> = ({ texto, fonte, em = 0, dur = 4 }) => {
  const v = usaVisivel(em, dur);
  const { width } = useVideoConfig();
  return (
    <AbsoluteFill style={{ alignItems: "center", justifyContent: "flex-start", paddingTop: "22%", opacity: v }}>
      <div style={{ textAlign: "center", maxWidth: width * 0.7 }}>
        <div style={{ fontFamily: SERIF, fontStyle: "italic", fontSize: width * 0.045, color: "#fff6e0", textShadow: sombra, lineHeight: 1.15 }}>“{texto}”</div>
        <div style={{ fontFamily: CINZEL, fontSize: width * 0.016, color: COR.ouro, letterSpacing: 3, marginTop: width * 0.01, textShadow: sombra }}>— {fonte}</div>
      </div>
    </AbsoluteFill>
  );
};

// Números grandes (ex.: "23", "+20").
export const Numero: React.FC<{ valor: number; prefixo?: string; legenda: string; em?: number; dur?: number; contar?: number }> = ({ valor, prefixo = "", legenda, em = 0, dur = 4, contar = 1 }) => {
  const v = usaVisivel(em, dur);
  const t = useS();
  const { width } = useVideoConfig();
  const n = Math.round(valor * entre(t, em, em + contar));
  return (
    <AbsoluteFill style={{ alignItems: "flex-end", justifyContent: "flex-start", padding: `${width * 0.05}px ${width * 0.06}px`, opacity: v }}>
      <div style={{ textAlign: "right" }}>
        <div style={{ fontFamily: CINZEL, fontWeight: 900, fontSize: width * 0.11, color: "#e23b2e", textShadow: sombra, lineHeight: 1 }}>{prefixo}{n.toLocaleString("pt-BR")}</div>
        <div style={{ fontFamily: CINZEL, fontWeight: 700, fontSize: width * 0.018, color: "#f1ead9", letterSpacing: 2, textShadow: sombra }}>{legenda}</div>
      </div>
    </AbsoluteFill>
  );
};

// Lista que vai aparecendo item a item (legado de Roma).
export const Lista: React.FC<{ itens: { em: number; a: string; b: string }[]; ate: number }> = ({ itens, ate }) => {
  const t = useS();
  const { width } = useVideoConfig();
  return (
    <AbsoluteFill style={{ justifyContent: "flex-start", padding: `${width * 0.05}px ${width * 0.06}px`, opacity: 1 - entre(t, ate - 0.6, ate) }}>
      {itens.map((it, i) => {
        const v = entre(t, it.em, it.em + 0.6);
        return (
          <div key={i} style={{ opacity: v, transform: `translateX(${(1 - v) * -30}px)`, marginBottom: width * 0.012, display: "flex", alignItems: "baseline", gap: width * 0.012 }}>
            <span style={{ fontFamily: CINZEL, fontWeight: 900, fontSize: width * 0.034, color: COR.ouroClaro, textShadow: sombra }}>{it.a}</span>
            <span style={{ fontFamily: SERIF, fontStyle: "italic", fontSize: width * 0.026, color: "#f1ead9", textShadow: sombra }}>{it.b}</span>
          </div>
        );
      })}
    </AbsoluteFill>
  );
};

// Tela final: nome do canal + chamada para like, inscrição e comentário.
export const Final: React.FC<{ comentar: number; like: number }> = ({ comentar, like }) => {
  const t = useS();
  const { width } = useVideoConfig();
  const v = entre(t, 0.3, 1.2);
  const botao = (em: number, texto: string, cor: string) => {
    const k = entre(t, em, em + 0.5);
    const pulso = 1 + Math.max(0, Math.sin((t - em) * 5)) * 0.04 * k;
    return (
      <div style={{ opacity: k, transform: `translateY(${(1 - k) * 30}px) scale(${pulso})`, background: cor, color: "white", fontFamily: CINZEL, fontWeight: 900, fontSize: width * 0.022, padding: `${width * 0.012}px ${width * 0.028}px`, borderRadius: width * 0.01, boxShadow: "0 8px 30px rgba(0,0,0,0.6)", letterSpacing: 2 }}>{texto}</div>
    );
  };
  return (
    <AbsoluteFill style={{ alignItems: "center", justifyContent: "flex-start", paddingTop: "9%", background: `linear-gradient(rgba(0,0,0,${0.7 * v}) 0%, rgba(0,0,0,${0.45 * v}) 45%, rgba(0,0,0,0) 70%)` }}>
      <div style={{ opacity: v, textAlign: "center" }}>
        <div style={{ fontFamily: CINZEL, fontSize: width * 0.018, color: COR.ouro, letterSpacing: 8 }}>CANAL</div>
        <div style={{ fontFamily: CINZEL, fontWeight: 900, fontSize: width * 0.075, color: COR.ouroClaro, textShadow: sombra, letterSpacing: 6 }}>ECOS DA HISTÓRIA</div>
      </div>
      <div style={{ display: "flex", gap: width * 0.02, marginTop: width * 0.03 }}>
        {botao(comentar, "💬 QUAL CAPÍTULO PRIMEIRO?", "#2c3e66")}
        {botao(like, "👍 LIKE", "#3a3a3a")}
        {botao(like + 0.4, "🔔 INSCREVA-SE", "#c4161c")}
      </div>
    </AbsoluteFill>
  );
};

// Vinheta e granulado leve para o "look" de documentário.
export const Vinheta: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <AbsoluteFill style={{ background: "radial-gradient(ellipse at center, rgba(0,0,0,0) 55%, rgba(0,0,0,0.65) 100%)" }} />
      <AbsoluteFill style={{ opacity: 0.06, backgroundImage: "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='200' height='200'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' seed='SEED'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>\")".replace("SEED", String(f % 7)) }} />
    </AbsoluteFill>
  );
};
