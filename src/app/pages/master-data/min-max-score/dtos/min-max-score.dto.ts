import { AspectDto } from '../../aspect/dtos/aspect.dto';
import { RecommendationDto } from '../../recommendation/dtos/recommendation.dto';

export interface MinMaxScoreDto {
  id: number;
  aspectId: number;
  recommendationId: number;
  minimum: number;
  maximum: number;
  createdBy: string;
  updatedBy?: any;
  createdAt: string;
  updatedAt: string;
  aspect: AspectDto;
  reccomendation: RecommendationDto;
}
