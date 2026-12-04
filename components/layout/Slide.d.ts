/**
 * Quadro de slide 1920×1080: fundo (céu + ondas granuladas, cenário, cenário desfocado, ciano corporativo, marinho), selo no canto sup. direito e camada de conteúdo com margens 72/80px.
 * @startingPoint section="Slides" subtitle="Slide 1920×1080 com ondas, selo e título" viewport="1280x720"
 */
export interface SlideProps {
  /** ondas (padrão, conteúdo do game) · calmo (faixas leves) · liso · cenario (universo inteiro) · desfocado (teaser de trimestre) · corporativo (ciano SPL) · marinho. */
  background?: 'ondas' | 'calmo' | 'liso' | 'cenario' | 'desfocado' | 'corporativo' | 'marinho';
  /** Universo usado por cenario/desfocado (1–4). */
  phase?: 1 | 2 | 3 | 4;
  /** expedicao = selo do game · spl = espaço reservado para o logo SPL · none. */
  badge?: 'expedicao' | 'spl' | 'none';
  /** Padding CSS da camada de conteúdo. Padrão "72px 80px". */
  padding?: string;
  width?: number;
  height?: number;
  children?: React.ReactNode;
  style?: React.CSSProperties;
}
export declare function Slide(props: SlideProps): JSX.Element;
