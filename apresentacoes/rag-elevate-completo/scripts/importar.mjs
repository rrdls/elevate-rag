import assert from 'node:assert/strict';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import vm from 'node:vm';
import { parse } from 'acorn';
import { launchBrowser } from './browser.mjs';

const root = new URL('../', import.meta.url);
const file = name => new URL(name, root);
const fragments = [];
const result = [];
const forbidden = /^(?:eval|Function|window|globalThis|global|document|self|location|process|require|fetch|XMLHttpRequest|WebSocket|Worker|SharedWorker|EventSource|navigator|localStorage|sessionStorage|indexedDB|setTimeout|setInterval|dangerouslySetInnerHTML|innerHTML)$/;
const document = await launchBrowser();
const page = await document.newPage({ viewport: { width: 1650, height: 1000 } });
await page.setContent('<!doctype html><html><body></body></html>');
await page.addScriptTag({ path: file('node_modules/mermaid/dist/mermaid.min.js').pathname });
await page.evaluate(() => {
  window.mermaid.initialize({
    startOnLoad: false, securityLevel: 'strict', suppressErrorRendering: true,
    theme: 'base', flowchart: { htmlLabels: false, useMaxWidth: false }, themeVariables: {
      fontFamily: 'Arial, sans-serif', fontSize: '18px', primaryColor: '#e7f1f1', primaryTextColor: '#0f172a',
      primaryBorderColor: '#70aba4', lineColor: '#0f766e', secondaryColor: '#f1f5f9',
      tertiaryColor: '#f8fafc', actorBkg: '#e7f1f1', actorBorder: '#70aba4', actorTextColor: '#0f172a',
      signalColor: '#0f766e', signalTextColor: '#0f172a', edgeLabelBackground: '#ffffff',
    },
  });
});

const runtimeDeclarations = `
const DIL={useConstants:()=>runtime.constants,useAppData:select=>select({opGenui:{modelDataBindings:runtime.bindings}}),useState:runtime.useState,render:n=>n};
const __dil={Fragment:'fragment',jsx:runtime.node,copy:runtime.copy};
const Cite='cite',Link='link',AsyncImage='async-image',GenUI={copy:runtime.copy};
`;

try {
  await mkdir(file('public/assets/curso/'), { recursive: true });
  for (let module = 1; module <= 4; module++) {
    const original = JSON.parse(await readFile(file(`origem/modulo-${module}.componentes.json`), 'utf8'));
    const markdown = await readFile(file(`origem/modulo-${module}.md`), 'utf8');
    const ast = parse(original.code, { ecmaVersion: 'latest', sourceType: 'script' });
    function verify(node) {
      if (node.type === 'Identifier') assert.ok(!forbidden.test(node.name), `Identificador externo em M${module}: ${node.name}`);
      assert.ok(!['ImportExpression', 'ImportDeclaration', 'WithStatement'].includes(node.type), `Operação fora do runtime em M${module}`);
      if (node.type === 'NewExpression') assert.equal(node.callee.name, 'Set');
      for (const value of Object.values(node)) {
        if (Array.isArray(value)) value.filter(child => child?.type).forEach(verify);
        else if (value?.type) verify(value);
      }
    }
    verify(ast);
    assert.match(original.code, /^function __dilSafe[\s\S]*?\n\s*DIL\.render\(__dil\.jsx\(\(\)=>\{/);
    const code = original.code.replace(/\n(\s*)DIL\.render\(/, '\n$1return DIL.render(');
    const snippets = [...markdown.matchAll(/^```([\w+-]+)[ \t]*\n([\s\S]*?)^```[ \t]*$/gm)]
      .filter(match => match[1] !== 'svg')
      .map((match, index) => ({ language: match[1], text: match[2].trimEnd(), index }));
    assert.equal(snippets.length, Object.keys(original.widgets).length, `Blocos Markdown em M${module}`);
    for (const item of snippets) {
      if (item.language !== 'mermaid') continue;
      const name = `m${module}-mermaid-${item.index + 1}.svg`;
      const svg = await page.evaluate(async ({ name, text }) => {
        const { svg } = await window.mermaid.render(name.replace('.svg', ''), text);
        return svg;
      }, { name, text: item.text });
      assert.ok(svg.startsWith('<svg') && !/<script\b|<iframe\b|<image\b/i.test(svg), name);
      await writeFile(file('public/assets/curso/' + name), svg);
      item.image = name;
    }
    const script = `const runtime = {
      constants:${JSON.stringify(original.constants)},bindings:${JSON.stringify(original.bindings)},
      useState:(initial, {key})=>{states[key]=initial; return [initial,()=>{}]},copy:()=>{},
      node:(name,props,...children)=>typeof name==='function'?name():({name,props:props||{},children:children.flat(Infinity).filter(v=>v!=null&&typeof v!=='boolean')}),
    };
    const states={};
    const tree=(()=>{${runtimeDeclarations}\n${code}})();
    JSON.stringify({tree,states});
    `;
    const context = vm.createContext(Object.create(null), { codeGeneration: { strings: false, wasm: false } });
    const data = JSON.parse(vm.runInContext(script, context, { timeout: 2000 }));
    assert.equal(data.tree.name, 'fragment');
    const nodes = data.tree.children;
    assert.equal(nodes[0].name, 'title');
    const counts = {};
    function count(n) {
      if (typeof n !== 'object') return;
      counts[n.name] = (counts[n.name] ?? 0) + 1;
      n.children.forEach(count);
    }
    nodes.forEach(count);
    await writeFile(file(`src/content/m${module}-runtime.json`), JSON.stringify({ constants: original.constants, bindings: original.bindings }));
    fragments.push(`export function module${module}(runtime) {\n${runtimeDeclarations}\n${code}\n}\n`);
    result.push({ module, message: original.message, nodes, states: data.states, snippets,
      widgets: original.widgets, resolutions: original.resolutions, counts });
    console.log(`M${module} · ${nodes.length} blocos de nível superior · ${counts.svg ?? 0} SVGs no estado inicial · ${snippets.length} blocos de código/diagrama`);
  }
  await writeFile(file('src/content/source-runtime.js'), fragments.join('\n'));
  await writeFile(file('src/content/source.json'), JSON.stringify(result));
} finally {
  await page.close();
  await document.close();
}
