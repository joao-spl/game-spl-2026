/** Espaço reservado tracejado para imagens que serão inseridas depois no PPT: logo SPL, fotos de pessoas e de prêmios. */
export interface ImageSlotProps {
  width?: number | string;
  height?: number | string;
  /** rect (logo) · rounded (foto de produto) · circle (foto de pessoa). */
  shape?: 'rect' | 'rounded' | 'circle';
  /** Texto do espaço. Padrão "Logo SPL". */
  label?: string;
  /** dark = traço marinho (sobre céu, ciano, branco) · light = traço branco (sobre marinho/cenário). */
  tone?: 'dark' | 'light';
  fontSize?: number;
  style?: React.CSSProperties;
}
export declare function ImageSlot(props: ImageSlotProps): JSX.Element;
