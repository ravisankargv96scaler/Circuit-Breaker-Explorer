export enum CircuitState {
  CLOSED = 'CLOSED',
  OPEN = 'OPEN',
  HALF_OPEN = 'HALF_OPEN',
}

export type TabId = 'problem' | 'solution' | 'simulation' | 'flowchart' | 'implementation' | 'quiz';

export interface TabDefinition {
  id: TabId;
  label: string;
  icon?: React.ReactNode;
}
