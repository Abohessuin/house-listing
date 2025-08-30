export interface ModelMedia {
  title: string;
  video: string;
  banner: string;
  description: string;
}

export interface HouseModeling {
  id: string;
  model: string;
  houseType: string;
  media: ModelMedia;
}
