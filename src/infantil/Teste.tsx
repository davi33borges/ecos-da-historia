// Teste de 12 s do estilo infantil (música de mentira a 120 BPM, letra provisória).
import React from "react";
import { Clipe } from "./Clipe";
import type { Linha, Musica } from "./kitInfantil";

const linha = (ini: number, fim: number, texto: string): Linha => {
  const ps = texto.split(" ");
  const passo = (fim - ini) / ps.length;
  return { ini, fim, palavras: ps.map((t, i) => ({ t, ini: ini + i * passo, fim: ini + (i + 1) * passo - 40 })) };
};

export const MUSICA_TESTE: Musica = {
  titulo: "Dança da Turma",
  bpm: 120,
  inicioMs: 0,
  audio: "infantil/teste/batida.wav",
  secoes: [
    { tipo: "intro", de: 0, ate: 2000 },
    { tipo: "estrofe", de: 2000, ate: 6000 },
    { tipo: "refrao", de: 6000, ate: 12000 },
  ],
  letra: [
    linha(2000, 3800, "Vamos todos balançar"),
    linha(4000, 5800, "Mexe o corpo sem parar"),
    linha(6000, 7900, "Pula pula pula alto"),
    linha(8000, 9900, "Bate palma pé no chão"),
    linha(10000, 11900, "Todo mundo na canção"),
  ],
};

export const InfantilTeste: React.FC = () => <Clipe musica={MUSICA_TESTE} />;
