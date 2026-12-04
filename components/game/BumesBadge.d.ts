/** Selo verde "25 BUMES" — custo de um prêmio, recompensa de uma missão, total acumulado. */
export interface BumesBadgeProps {
  value: number | string;
  /** Diâmetro em px. Padrão 132. */
  size?: number;
  /** Texto abaixo do número. Padrão "BUMES". */
  label?: string;
  /** Cor de fundo (padrão var(--accent-bumes) verde). */
  color?: string;
  style?: React.CSSProperties;
}
export declare function BumesBadge(props: BumesBadgeProps): JSX.Element;
