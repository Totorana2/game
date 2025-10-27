
export enum ArtStyle {
  FANTASY = '판타지',
  SCIFI = '공상 과학',
  ANIME = '아니메',
  PIXEL_ART = '픽셀 아트',
  CYBERPUNK = '사이버펑크',
  STEAMPUNK = '스팀펑크'
}

export interface CharacterProfile {
  name: string;
  characterClass: string;
  abilities: { name: string; description: string }[];
  backstory: string;
}
