import type { GameConfig } from '../types/gameConfig.types';

export const config: GameConfig = {
  requiredSubSteps: [5, 10, 15, 20, 25],
  cloverPerAdvance: 1,

  sceneOrder: ['sunflower', 'tomato', 'pumpkin'],

  scenes: {
    sunflower: {
      name: 'Sunflower',
      advanceMultiplier: 5,
      stages: [
        {
          income: { clickReward: 100, growthFactor: 1.6 },
          subStep: { subStepCost: 50, growthFactor: 1.6 },
        },
        {
          income: { clickReward: 200, growthFactor: 1.7 },
          subStep: { subStepCost: 200, growthFactor: 1.7 },
        },
        {
          income: { clickReward: 400, growthFactor: 1.8 },
          subStep: { subStepCost: 800, growthFactor: 1.8 },
        },
        {
          income: { clickReward: 800, growthFactor: 1.9 },
          subStep: { subStepCost: 3000, growthFactor: 2.0 },
        },
        {
          income: { clickReward: 800, growthFactor: 1.9 },
          subStep: { subStepCost: 3000, growthFactor: 2.0 },
        },
      ],
    },
    tomato: {
      name: 'Tomato',
      advanceMultiplier: 5,
      stages: [
        {
          income: { clickReward: 1, growthFactor: 1.5 },
          subStep: { subStepCost: 10, growthFactor: 1.5 },
        },
        {
          income: { clickReward: 5, growthFactor: 1.6 },
          subStep: { subStepCost: 50, growthFactor: 1.6 },
        },
        {
          income: { clickReward: 10, growthFactor: 1.7 },
          subStep: { subStepCost: 200, growthFactor: 1.7 },
        },
        {
          income: { clickReward: 20, growthFactor: 1.8 },
          subStep: { subStepCost: 800, growthFactor: 1.8 },
        },
        {
          income: { clickReward: 50, growthFactor: 2.0 },
          subStep: { subStepCost: 3000, growthFactor: 2.0 },
        },
      ],
    },
    pumpkin: {
      name: 'Pumpkin',
      advanceMultiplier: 5,
      stages: [
        {
          income: { clickReward: 1, growthFactor: 1.5 },
          subStep: { subStepCost: 10, growthFactor: 1.5 },
        },
        {
          income: { clickReward: 5, growthFactor: 1.6 },
          subStep: { subStepCost: 50, growthFactor: 1.6 },
        },
        {
          income: { clickReward: 10, growthFactor: 1.7 },
          subStep: { subStepCost: 200, growthFactor: 1.7 },
        },
        {
          income: { clickReward: 20, growthFactor: 1.8 },
          subStep: { subStepCost: 800, growthFactor: 1.8 },
        },
        {
          income: { clickReward: 50, growthFactor: 2.0 },
          subStep: { subStepCost: 3000, growthFactor: 2.0 },
        },
      ],
    },
  },
};
