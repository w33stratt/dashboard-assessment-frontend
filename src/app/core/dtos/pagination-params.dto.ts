export interface PaginationParamsDto {
  page: number;
  size: number;
  search?: string;
  sortBy?: string;
  order?: string;
  unit?: string;
}

export interface PaginationParamsDto2 {
  page: number;
  limit: number;
  //   sort_by: string;
  search?: string;
  sortBy?: string;
  order?: string;
  unit?: string;
}
