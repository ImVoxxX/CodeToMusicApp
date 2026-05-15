import { useMemo } from 'react';
import { analyzeCode } from '@/core/parser/astParser';
import { mapToMusic } from '@/core/mapper/musicMapper';

export function useCodeAnalysis(code: string) {
  const analysis = useMemo(() => analyzeCode(code), [code]);
  const score = useMemo(() => mapToMusic(analysis), [analysis]);
  return { analysis, score };
}
