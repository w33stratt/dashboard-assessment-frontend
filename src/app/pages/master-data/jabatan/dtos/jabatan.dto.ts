import { clusterRequirementsUpdateBodyDto } from "./jabatan-update-body.dto";

export interface JabatanDto {
  id: number;
  jabatan: string;
  jenisJabatan: string;
  statusRequirement: string;
  createdBy: string;
  updatedBy: string | null;
  createdAt: string;
  updatedAt: string;
  clusterRequirements: Array<clusterRequirementsUpdateBodyDto>;
}
