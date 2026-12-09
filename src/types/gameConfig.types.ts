export type SceneId = 'sunflower' | 'tomato' | 'pumpkin';

// Configuration for each scene in the game
export interface SceneConfig {
  name: string;
  advanceMultiplier: number;
  stages: StageConfig[];
}

// Configuration for each stage within a scene
export interface StageConfig {
  income: {
    clickReward: number;
    growthFactor: number;
  };
  subStep: {
    subStepCost: number;
    growthFactor: number;
  };
}

export interface GameConfig {
  requiredSubSteps: number[];
  cloverPerAdvance: number;
  sceneOrder: SceneId[];
  scenes: Record<SceneId, SceneConfig>;
}
