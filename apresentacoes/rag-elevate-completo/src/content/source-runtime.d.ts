import type { SourceNode, SourceValue } from './source-types';

type Runtime = {
  constants: unknown;
  bindings: unknown;
  useState: (initial: unknown, options: { key: string }) => [unknown, (next: unknown) => void];
  node: (name: string | (() => SourceNode), props: Record<string, unknown> | null, ...children: SourceValue[]) => SourceNode;
  copy: (value: string) => void;
};
type Evaluation = (runtime: Runtime) => SourceNode;
export const module1: Evaluation;
export const module2: Evaluation;
export const module3: Evaluation;
export const module4: Evaluation;
