const SKIP_KEYS = new Set([
  'loc',
  'range',
  'start',
  'end',
  'extra',
  'leadingComments',
  'trailingComments',
  'innerComments',
  'tokens',
  'errors',
  'comments'
]);

export type AstNode = { type: string;[key: string]: unknown };

export type AstVisitor = (node: AstNode, depth: number) => void;

export function walkAst(node: unknown, visit: AstVisitor, depth = 0): void {
  if (!node || typeof node !== 'object') return;
  const n = node as AstNode;
  if (typeof n.type !== 'string') return;

  visit(n, depth);

  for (const key of Object.keys(n)) {
    if (SKIP_KEYS.has(key)) continue;
    const value = n[key];
    if (Array.isArray(value)) {
      for (const child of value) walkAst(child, visit, depth + 1);
    } else if (value && typeof value === 'object' && typeof (value as AstNode).type === 'string') {
      walkAst(value, visit, depth + 1);
    }
  }
}
