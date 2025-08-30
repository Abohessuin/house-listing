
export interface JsonApiErrorItemDto {
  title?: string;
  detail?: string;
  code?: string | number;
  status?: string | number;
  source?: {
    pointer?: string; // e.g., "/data/attributes/house_number"
    parameter?: string;
  };
}
