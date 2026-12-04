/** Título padrão dos slides: linhas curtas, sentence case, mesclando Regular e Bold (marque o bold com **asteriscos**). */
export interface SlideTitleProps {
  /** Uma string por linha. Ex.: ["Uma **lojinha**", "ainda **maior**"]. */
  lines: string[];
  /** mega 180px · section 120px · title 60px (padrão) · title-sm 40px. */
  size?: 'mega' | 'section' | 'title' | 'title-sm';
  /** ink = marinho #00185C (padrão) · white = sobre fundos escuros/cenários. */
  tone?: 'ink' | 'white';
  /** Rótulo acima, em caixa alta (ex.: "FASE 1"). */
  eyebrow?: string;
  /** Linha de apoio abaixo, 24px Regular. */
  subtitle?: string;
  align?: 'left' | 'center' | 'right';
  style?: React.CSSProperties;
}
export declare function SlideTitle(props: SlideTitleProps): JSX.Element;
