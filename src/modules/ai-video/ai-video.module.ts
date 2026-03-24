import { Module } from '@nestjs/common';
import { AiVideoController } from './controllers/ai-video.controller';
import { AiVideoOrchestratorService } from './services/ai-video-orchestrator.service';

@Module({
  controllers: [AiVideoController],
  providers: [AiVideoOrchestratorService],
  exports: [AiVideoOrchestratorService],
})
export class AiVideoModule {}