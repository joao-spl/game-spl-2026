/** Moeda "bume" (selo redondo marinho) de cada fase — a pontuação do game. */
export interface BumeTokenProps {
  /** Fase 1–4 (barco, árvore, iglu, montanhas). */
  phase?: 1 | 2 | 3 | 4;
  /** Diâmetro em px. Padrão 160. */
  size?: number;
  style?: React.CSSProperties;
}
export declare function BumeToken(props: BumeTokenProps): JSX.Element;
