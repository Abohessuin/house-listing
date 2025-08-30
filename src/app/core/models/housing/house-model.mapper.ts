import { HouseModelDto, HouseModelsListResponseDto } from "./house-model.dto";
import { HouseModeling, ModelMedia } from "./house-modeling.model";


export function toHouseModel(dto: HouseModelDto): HouseModeling {
  const a = dto.attributes;
  const media: ModelMedia = {
    title: a.media?.title ?? '',
    video: a.media?.video ?? '',
    banner: a.media?.banner ?? '',
    description: a.media?.description ?? '',
  };

  return {
    id: String(dto.id),
    model: a.model,
    houseType: a.house_type,
    media,
  };
}

export function toHouseModels(
  resp: HouseModelsListResponseDto
): HouseModeling[] {
  return Array.isArray(resp?.data) ? resp.data.map(toHouseModel) : [];
}
