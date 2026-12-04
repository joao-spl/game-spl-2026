/** Tabela sem fundo, fios brancos de 2px entre linhas e colunas, cabeçalho Bold centralizado, 1ª coluna Bold. */
export interface DataTableProps {
  columns: string[];
  rows: React.ReactNode[][];
  /** Larguras das colunas (CSS). */
  widths?: string[];
  firstColBold?: boolean;
  style?: React.CSSProperties;
}
export declare function DataTable(props: DataTableProps): JSX.Element;
