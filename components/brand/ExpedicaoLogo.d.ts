/** Selo do game (losango azul). Use no canto superior direito dos slides do game (240px) ou grande no encerramento. */
export interface ExpedicaoLogoProps {
  /** Largura em px. Padrão 240 (selo de canto). */
  width?: number;
  style?: React.CSSProperties;
  alt?: string;
}
export declare function ExpedicaoLogo(props: ExpedicaoLogoProps): JSX.Element;
