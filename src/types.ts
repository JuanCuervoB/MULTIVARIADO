export interface ModelCoefficient {
  predictor: string;
  label: string;
  description: string;
  estimate: number;
  se: number;
  tStat: number;
  pValue: number;
  pString: string;
  type: 'numeric' | 'categorical' | 'intercept';
  category?: 'financial' | 'engagement' | 'loyalty' | 'marketing' | 'system';
}

export interface DescriptiveStat {
  variable: string;
  label: string;
  n: number;
  mean: number;
  median: number;
  sd: number;
  min: number;
  max: number;
  includedInModel: boolean;
  exclusionReason?: string;
}

export interface PredictionInputs {
  monthly_income: number;
  membership_years: number;
  num_purchases: number;
  avg_session_min: number;
  satisfaction_score: number;
  email_subscriber: 'yes' | 'no';
  loyalty_program: 'yes' | 'no';
  social_media_follower: 'yes' | 'no';
  preferred_channel: 'in_store' | 'online' | 'both';
}

export interface StatisticalTest {
  name: string;
  statistic: number;
  pValue: number;
  pString: string;
  decision: string;
  meaning: string;
}

export interface AssumptionCheck {
  category: string;
  title: string;
  status: 'passed' | 'warning' | 'failed';
  description: string;
  tests: StatisticalTest[];
}

export interface MarketingRecommendation {
  title: string;
  impact: number;
  text: string;
  difficulty: string;
  action: string;
  colorClass: string;
}

