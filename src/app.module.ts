import { Module } from '@nestjs/common';
import { AiVideoModule } from './modules/ai-video/ai-video.module';

@Module({
  imports: [AiVideoModule],
  controllers: [],
  providers: [],
})
export class AppModule {}