export interface ClusterCompetencyShortDto {
  id: number;
  clusterCompetency: string;
  aspect: {
    id: number;
    aspect: string;
  };
};

export interface CompetencyDto {
  id: number;
  clusterCompetencyId: number;
  competency: string;
  createdBy: string;
  updatedBy: string;
  createdAt: Date;
  updatedAt: Date;
  clusterCompetency: ClusterCompetencyShortDto;
}
