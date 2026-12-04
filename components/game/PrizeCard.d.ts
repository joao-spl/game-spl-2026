/** Card de prêmio (lojinha): fundo branco r=40px, foto do produto, selo de bumes sobreposto no canto, etiqueta opcional e nome em letreiro branco abaixo. */
export interface PrizeCardProps {
  /** URL da foto do produto (PNG recortado). Sem imagem → espaço reservado "FOTO DO PRÊMIO". */
  image?: string;
  name: string;
  /** Custo em bumes (selo verde). */
  bumes?: number | string;
  /** Texto da etiqueta (ex.: "Novidade!", "Novo modelo!"). */
  tag?: string;
  /** Largura do card em px. Padrão 300. */
  width?: number;
  style?: React.CSSProperties;
}
export declare function PrizeCard(props: PrizeCardProps): JSX.Element;
