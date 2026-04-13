export interface MinMaxScoreRequestBodyDto {
  aspectId: number;
  recommendationId: number;
  minimum: number;
  maximum: number;
  createdBy: string;
  updatedBy: string;
}
