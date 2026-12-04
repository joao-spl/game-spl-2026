/** Passo/regra numerada: círculo marinho com número branco Bold seguido de ponto ("1."). */
export interface StepNumberProps {
  n: number;
  /** Diâmetro em px. Padrão 104. */
  size?: number;
  /** Texto do passo (24px). Use <b> para destacar. */
  children?: React.ReactNode;
  /** stack = número acima do texto (grid de regras) · row = número à esquerda (lista). */
  layout?: 'stack' | 'row';
  style?: React.CSSProperties;
}
export declare function StepNumber(props: StepNumberProps): JSX.Element;
