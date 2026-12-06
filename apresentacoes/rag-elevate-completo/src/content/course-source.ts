import { module1, module2, module3, module4 } from './source-runtime';
import source from './source.json';
import raw1 from './m1-runtime.json';
import raw2 from './m2-runtime.json';
import raw3 from './m3-runtime.json';
import raw4 from './m4-runtime.json';
import type { BlockRef, ModuleSource, SourceNode, SourceValue } from './source-types';

export const sourceModules = source as unknown as ModuleSource[];
const builders = [module1, module2, module3, module4];
const bindings = [raw1, raw2, raw3, raw4];

export function evaluateModule(index: number, state: Record<string, unknown>, update: (key: string, next: unknown) => void) {
  return builders[index - 1]({
    ...bindings[index - 1],
    useState: (initial, { key }) => [Object.hasOwn(state, key) ? state[key] : initial, next => update(key, next)],
    node: (name, props, ...children) => {
      if (typeof name === 'function') return name();
      return { name, props: props ?? {}, children: children.flat(Infinity).filter(v => v != null && typeof v !== 'boolean') };
    },
    copy: value => { void navigator.clipboard?.writeText(value); },
  }).children as SourceNode[];
}

export function sourceNode(nodes: SourceNode[], ref: BlockRef): SourceNode | undefined {
  let node: SourceValue | undefined = nodes[ref.index];
  for (const part of ref.path ?? []) node = typeof node === 'object' ? node.children[part] : undefined;
  return typeof node === 'object' ? node : undefined;
}
