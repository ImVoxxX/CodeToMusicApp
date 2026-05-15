import { parse, type ParserOptions } from '@babel/parser';
import { walkAst, type AstNode } from './astWalker';
import type { AstAnalysis, AstEvent, MusicalNodeType } from './types';

const FUNCTION_TYPES = new Set([
  'FunctionDeclaration',
  'FunctionExpression',
  'ArrowFunctionExpression',
  'ClassMethod',
  'ObjectMethod'
]);

const LOOP_TYPES = new Set([
  'ForStatement',
  'WhileStatement',
  'DoWhileStatement',
  'ForOfStatement',
  'ForInStatement'
]);

const BRANCH_TYPES = new Set([
  'IfStatement',
  'SwitchStatement',
  'ConditionalExpression',
  'TryStatement'
]);

const TYPE_TO_MUSICAL: Record<string, MusicalNodeType> = {
  FunctionDeclaration: 'function',
  FunctionExpression: 'function',
  ArrowFunctionExpression: 'function',
  ClassMethod: 'function',
  ObjectMethod: 'function',
  IfStatement: 'branch',
  SwitchStatement: 'branch',
  ConditionalExpression: 'branch',
  TryStatement: 'branch',
  ForStatement: 'loop',
  WhileStatement: 'loop',
  DoWhileStatement: 'loop',
  ForOfStatement: 'loop',
  ForInStatement: 'loop',
  CallExpression: 'call',
  OptionalCallExpression: 'call',
  ReturnStatement: 'return',
  VariableDeclaration: 'variable',
  AwaitExpression: 'await'
};

const PARSE_OPTIONS: ParserOptions = {
  sourceType: 'module',
  errorRecovery: true,
  allowReturnOutsideFunction: true,
  allowAwaitOutsideFunction: true,
  allowImportExportEverywhere: true,
  plugins: ['typescript', 'jsx', 'classProperties', ['decorators', { decoratorsBeforeExport: false }]]
};

interface LocAware {
  loc?: { start?: { line?: number } };
}

interface BabelFile {
  type: 'File';
  program: AstNode;
  comments?: unknown[];
  errors?: Array<{ message?: string } | string>;
}

export function analyzeCode(code: string): AstAnalysis {
  const lineCount = Math.max(1, code.split('\n').length);

  let ast: BabelFile | null = null;
  let parseError: string | null = null;

  try {
    ast = parse(code, PARSE_OPTIONS) as unknown as BabelFile;
    if (ast.errors && ast.errors.length > 0) {
      const first = ast.errors[0];
      parseError = typeof first === 'string' ? first : (first.message ?? 'unknown parse error');
    }
  } catch (err) {
    parseError = err instanceof Error ? err.message : String(err);
  }

  const events: AstEvent[] = [];
  let functionCount = 0;
  let loopCount = 0;
  let branchCount = 0;
  let callCount = 0;
  let maxDepth = 0;
  let commentCount = 0;

  if (ast) {
    walkAst(ast.program ?? (ast as unknown as AstNode), (node, depth) => {
      if (depth > maxDepth) maxDepth = depth;

      const musical = TYPE_TO_MUSICAL[node.type];
      if (!musical) return;

      if (FUNCTION_TYPES.has(node.type)) functionCount++;
      if (LOOP_TYPES.has(node.type)) loopCount++;
      if (BRANCH_TYPES.has(node.type)) branchCount++;
      if (node.type === 'CallExpression' || node.type === 'OptionalCallExpression') callCount++;

      const line = (node as LocAware).loc?.start?.line ?? 0;
      events.push({ type: musical, rawType: node.type, depth, line });
    });

    commentCount = Array.isArray(ast.comments) ? ast.comments.length : 0;
  }

  return {
    events,
    functionCount,
    loopCount,
    branchCount,
    callCount,
    commentCount,
    maxDepth,
    lineCount,
    parseError
  };
}
