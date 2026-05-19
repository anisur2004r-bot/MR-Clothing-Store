export type VoiceRegisterType =
  | 'Editorial, mood-setting'
  | 'Discovery, confident'
  | 'Sensory, specific'
  | 'Clear, reassuring'
  | 'Playful, incentive-led'
  | 'Urgent, decisive'
  | 'Warm, valued'
  | 'Helpful, honest'
  | 'Genuine, purposeful';

export interface Touchpoint {
  id: string;
  name: string;
  category: string;
  conversionGoal: string;
  register: VoiceRegisterType;
  toneExample: string;
  whyItWorks: string;
  tips: string[];
}

export interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  originalPrice?: number;
  discountPercent?: number;
  colorName: string;
  colors: { name: string; class: string }[];
  sizes: string[];
  stock: Record<string, number>;
  paragraph1: string;
  paragraph2: string;
  paragraph3: string;
  bulletPoints: string[];
  bestsellerHook?: string;
  modelInfo: string;
  deliveryText: string;
  returnsText: string;
  image: string;
}

export interface Review {
  id: string;
  name: string;
  rating: number;
  date: string;
  title: string;
  body: string;
  fitFeedback: string;
  verified: boolean;
}

export interface TestOption {
  option: string;
  copy: string;
  isOptimized: boolean;
  conversionLift: string;
  psychology: string;
}

export interface ABTestCase {
  id: string;
  elementName: string;
  statName: string;
  options: TestOption[];
  industryStat: string;
  pagesAffected: string[];
}
