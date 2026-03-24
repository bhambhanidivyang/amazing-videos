import { Body, Controller, Post } from '@nestjs/common';
import { AiVideoOrchestratorService } from '../services/ai-video-orchestrator.service';
import { CreateAiVideoDto } from '../dto/create-ai-video.dto';

@Controller('ai-video')
export class AiVideoController {
  constructor(
    private readonly aiVideoOrchestratorService: AiVideoOrchestratorService,
  ) {}

  @Post('generate')
  async generate(@Body() body: CreateAiVideoDto) {
    return this.aiVideoOrchestratorService.generateVideo(body);
  }
}