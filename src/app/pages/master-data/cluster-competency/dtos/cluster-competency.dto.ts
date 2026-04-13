import { AspectDto } from '../../aspect/dtos/aspect.dto';

export interface ClusterCompetencyDto {
  id: number;
  aspectId: number;
  clusterCompetency: string;
  createdBy: string;
  updatedBy: string;
  createdAt: Date;
  updatedAt: Date;
  aspect?: AspectDto;
}
