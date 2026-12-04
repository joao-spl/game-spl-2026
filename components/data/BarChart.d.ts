export interface BarDatum { label: string; value: number; /** Texto exibido (ex.: "1.201"). */ display?: string; }
/** Gráfico de barras do deck: série histórica em cinza #7F7F7F, ano corrente em marinho, meta como linha rosa tracejada com valor. Rótulos em Host Grotesk. */
export interface BarChartProps {
  title?: string;
  data: BarDatum[];
  /** Meta para a barra destacada. */
  target?: { value: number; label?: string };
  /** Altura da área de barras em px. Padrão 300. */
  height?: number;
  barWidth?: number;
  gap?: number;
  /** Índice da barra destacada (padrão "last"). */
  highlight?: 'last' | number;
  style?: React.CSSProperties;
}
export declare function BarChart(props: BarChartProps): JSX.Element;
