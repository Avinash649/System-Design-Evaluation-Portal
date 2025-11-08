
export interface User {
  id: string;
  name: string;
  email: string;
}

export interface DesignStepData {
  problem: string;
  requirements: string;
  architecture: string;
  decisions: string;
}

export interface Evaluation {
  score: number;
  feedback: string;
  recommendations?: string[];
}

export interface Design {
  id: string;
  userId: string;
  title: string;
  steps: DesignStepData;
  evaluation: Evaluation | null;
  createdAt: string;
  updatedAt: string;
}
