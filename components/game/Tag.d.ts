/** Etiqueta retangular com letreiro itálico branco: NOVIDADE!, NOVO MODELO!, MUDANÇA!. */
export interface TagProps {
  children?: React.ReactNode;
  /** laranja (padrão, novidade) · rosa · verde · marinho · azul. */
  tone?: 'laranja' | 'rosa' | 'verde' | 'marinho' | 'azul';
  /** Tamanho da fonte em px. Padrão 28. */
  size?: number;
  style?: React.CSSProperties;
}
export declare function Tag(props: TagProps): JSX.Element;
