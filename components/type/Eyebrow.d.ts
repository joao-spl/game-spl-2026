/** Rótulo de contexto acima do título: "FASE 1" (caixa alta, Regular) ou frase curta em Bold ("A expedição começou!"). */
export interface EyebrowProps {
  children: React.ReactNode;
  /** Caixa alta com tracking (padrão true). */
  caps?: boolean;
  bold?: boolean;
  tone?: 'ink' | 'white';
  style?: React.CSSProperties;
}
export declare function Eyebrow(props: EyebrowProps): JSX.Element;
