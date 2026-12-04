export type IllustrationName = 'arvore-1' | 'arvore-2' | 'arvore-3' | 'bandana' | 'barco' | 'bastao-trekking' | 'binoculo' | 'boia' | 'bota' | 'bussola' | 'cabana' | 'corda' | 'floco-de-neve' | 'fogueira' | 'iglu' | 'lamparina' | 'libelula' | 'luneta' | 'mapa' | 'mochila' | 'montanha-bandeira' | 'montanhas' | 'passaporte' | 'peixe' | 'pesca' | 'pin' | 'pinheiro' | 'rosa-dos-ventos';
/** Um dos 28 objetos ilustrados (granulado, chapado). Acento em slides; recorte gigante sangrando para fora do quadro em divisores de seção. */
export interface IllustrationProps {
  name?: IllustrationName;
  width?: number | string;
  height?: number | string;
  /** Rotação em graus (o deck inclina objetos ~ -10° a 15°). */
  rotate?: number;
  style?: React.CSSProperties;
  alt?: string;
}
export declare function Illustration(props: IllustrationProps): JSX.Element;
