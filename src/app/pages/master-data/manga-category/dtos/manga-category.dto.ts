export interface MangaCategoriesManga {
  id: number;
  uuid: string;
  mangaCategoryId: number;
  mangaFile: string;
  title: string;
  mangaCover: string;
  pathCover: string;
  pathManga: string;
  synopsis: string;
  overview: string;
  author: string;
  aboutAuthor: string;
  personalNumber: string;
  uploadBy: string;
  unit: string;
  viewCoulnt: number;
  approvalStatus: string;
  descStatus: string;
  approvalBy?: any;
  editorChoice: boolean;
  status: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface MangaCategoryDTO {
  id: number;
  uuid: string;
  name: string;
  personalNumber: string;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
  mangaCategoriesMangas: MangaCategoriesManga[];
}

export interface Pagination {
  page: number;
  limit: number;
  totalItems: number;
  totalPages: number;
  data: MangaCategoryDTO[];
}

export interface Response {
  message: string;
  status: number;
  data: MangaCategoryDTO;
}
