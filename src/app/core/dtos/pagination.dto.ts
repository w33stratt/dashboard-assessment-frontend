export interface PaginationDto<T> {
  data: Array<T>;
  pagination: MetaDto;
}

export interface PaginationDto2<T> {
  data: Array<T>;
  pagination: MetaDTO2;
}

export interface MetaDto {
  currentPage: number;
  perPage: number;
  totalItems: number;
  totalPage: number;
}

export interface MetaDTO2 {
  page: number;
  limit: number;
  totalItems: number;
  totalPages: number;
}
