/** Placa (seta de madeira) de cada universo: 1 A Primeira Travessia, 2 Zona de Descobertas, 3 Ponto de Virada, 4 No Topo da Jornada. */
export interface PhaseSignProps {
  /** Fase/trimestre 1–4. */
  phase?: 1 | 2 | 3 | 4;
  /** Altura em px (a placa inclui a haste). Padrão 320. */
  height?: number;
  style?: React.CSSProperties;
}
export declare function PhaseSign(props: PhaseSignProps): JSX.Element;
