export interface JabatanInsertBodyDto {
    jabatan: string;
    jenisJabatan: string;
    statusRequirement: string;
    aspectCalculate: Array<string>;
    createdBy?: string;
    updatedBy?: string;
    clusterRequirements: Array<ClusterRequirementsInsertBodyDto>;
}
  
export interface ClusterRequirementsInsertBodyDto {
    clusterCompetencyId: number;
    bobot: number;
    competencyRequirements: Array<CompetencyRequirementsInsertBodyDto>;
}
  
export interface CompetencyRequirementsInsertBodyDto {
    competencyId: number;
    score: number;
}
  