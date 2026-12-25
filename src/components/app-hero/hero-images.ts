export interface HeroImage {
  caption: string;
  url: string;
  title: string;
}

/**
 * @deprecated Use `HeroImage` instead of `IHeroImage`.
 */
export type IHeroImage = HeroImage;
