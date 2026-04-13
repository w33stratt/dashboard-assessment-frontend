export interface JabatanUpdateBodyDto {
    jabatan: string;
    jenisJabatan: string;
    statusRequirement: string;
    createdBy?: string;
    updatedBy?: string;
    clusterRequirements: Array<clusterRequirementsUpdateBodyDto>;
  }
  
  export interface clusterRequirementsUpdateBodyDto {
    clusterRequirementId: number;
    bobot: number;
    competencyRequirements: Array<competencyRequirementsUpdateBodyDto>;
  }
  
  export interface competencyRequirementsUpdateBodyDto {
    competencyRequirementId: number;
    score: number;
  }
  