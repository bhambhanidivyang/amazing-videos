export interface ScenePlan {
  sceneNumber: number;
  title: string;
  narration: string;
  visualPrompt: string;
  durationSec: number;
  transitionToNext: 'fade' | 'cut' | 'dissolve';
  videoMode: 'START_ONLY' | 'START_END';
  startFramePrompt: string;
  endFramePrompt?: string;
}