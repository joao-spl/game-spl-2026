/** Avatar de pessoa emoldurado pela boia (verde/marinho): nome na faixa de cima, praça/cidade na de baixo. Embaixadores, vencedores, destaques. */
export interface AmbassadorAvatarProps {
  /** URL da foto (quadrada, rosto centralizado). Sem foto → espaço reservado tracejado "FOTO". */
  photo?: string;
  name?: string;
  /** Praça / cidade / área. */
  city?: string;
  /** Diâmetro total em px. Padrão 300. */
  size?: number;
  style?: React.CSSProperties;
}
export declare function AmbassadorAvatar(props: AmbassadorAvatarProps): JSX.Element;
