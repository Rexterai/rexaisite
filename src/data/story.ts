export interface StoryScene {
  id: string;
  number: string;
  phase: string;
  heading: string;
  narrative: string;
  visualType: 'spark' | 'rexai' | 'neural' | 'core' | 'genesis' | 'horizon';
  visualLabel: string;
}

export const STORY_SCENES: StoryScene[] = [
  {
    id: 'scene-1',
    number: '01',
    phase: 'Childhood Spark',
    heading: 'Watching Iron Man for the First Time',
    narrative:
      'When I was around four or five years old, I watched Iron Man for the first time.',
    visualType: 'spark',
    visualLabel: 'Origin Signal · Age 4–5',
  },
  {
    id: 'scene-2',
    number: '02',
    phase: 'Wonder & Discovery',
    heading: 'Marvel & Futuristic Technology',
    narrative:
      'I became fascinated by Marvel movies, futuristic technology, artificial intelligence and intelligent machines.',
    visualType: 'rexai',
    visualLabel: 'Holographic Curiosity · Early Vision',
  },
  {
    id: 'scene-3',
    number: '03',
    phase: 'Growing Ambition',
    heading: 'From Fascination to Real Purpose',
    narrative:
      'As I grew older, that fascination became a real ambition.',
    visualType: 'neural',
    visualLabel: 'Neural Architecture · Intent',
  },
  {
    id: 'scene-4',
    number: '04',
    phase: 'The Vision',
    heading: 'Imagining a Real-Life Jarvis',
    narrative:
      'I started imagining something bigger than a normal virtual assistant. I wanted to build my own Jarvis — an intelligent AI assistant that could understand me, communicate with me and help me control things in the real world.',
    visualType: 'core',
    visualLabel: 'Autonomous Voice & Real-World Control',
  },
  {
    id: 'scene-5',
    number: '05',
    phase: 'Genesis',
    heading: 'The Beginning of rex.ai',
    narrative:
      'That dream became the starting point of rex.ai.',
    visualType: 'genesis',
    visualLabel: 'System Initialization · rex.ai',
  },
  {
    id: 'scene-6',
    number: '06',
    phase: 'Looking Ahead',
    heading: 'Building the Future',
    narrative:
      'rex.ai is not just another software project. It represents a childhood dream that I decided to turn into reality.',
    visualType: 'horizon',
    visualLabel: 'Target Horizon · January 1, 2028',
  },
];
