/** Indicador de destaque: rótulo Bold, prefixo pequeno alinhado ao topo (R$) e número grande Montserrat Bold. */
export interface KpiStatProps {
  label?: string;
  value: string | number;
  /** Ex.: "R$". */
  prefix?: string;
  /** Ex.: "%", "mi", "un.". */
  suffix?: string;
  /** Tamanho do número em px. Padrão 96. */
  size?: number;
  tone?: 'ink' | 'white';
  align?: 'left' | 'center' | 'right';
  style?: React.CSSProperties;
}
export declare function KpiStat(props: KpiStatProps): JSX.Element;
