import { IsIn, IsInt, IsOptional, IsString, Max, Min } from 'class-validator';

export class CreateAiVideoDto {
  @IsString()
  prompt: string;

  @IsOptional()
  @IsInt()
  @Min(1)
  @Max(20)
  maxScenes?: number;

  @IsOptional()
  @IsInt()
  @Min(1)
  @Max(20)
  sceneDurationSec?: number;

  @IsOptional()
  @IsIn(['16:9', '9:16', '1:1'])
  aspectRatio?: '16:9' | '9:16' | '1:1';
}