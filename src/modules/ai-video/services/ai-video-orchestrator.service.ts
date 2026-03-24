import { Injectable } from '@nestjs/common';
import { CreateAiVideoDto } from '../dto/create-ai-video.dto';

@Injectable()
export class AiVideoOrchestratorService {
  async generateVideo(body: CreateAiVideoDto) {
    return {
      message: 'AI video pipeline started successfully',
      input: body,
    };
  }
}