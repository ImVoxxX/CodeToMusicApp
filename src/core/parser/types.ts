export type MusicalNodeType =
  | 'function'
  | 'branch'
  | 'loop'
  | 'call'
  | 'return'
  | 'variable'
  | 'await';

export interface AstEvent {
  type: MusicalNodeType;
  rawType: string;
  depth: number;
  line: number;
}

export interface AstAnalysis {
  events: AstEvent[];
  functionCount: number;
  loopCount: number;
  branchCount: number;
  callCount: number;
  commentCount: number;
  maxDepth: number;
  lineCount: number;
  parseError: string | null;
}
