"""Verifica ou restaura o template salvo, sem sobrescrever dados locais."""
import argparse
import hashlib
import json
import shutil
from pathlib import Path

BASE = Path(__file__).resolve().parent


def sha(path):
    return hashlib.sha256(path.read_bytes()).hexdigest()


def verificar(base=BASE):
    manifest = json.loads((base / 'manifesto.json').read_text())
    template = json.loads((base / 'nativo/template.json').read_text())
    assert template['id'] == manifest['template_id']
    assert template['referenceCount'] == len(template['referenceSlides']) == 3
    assert not template['brandAssets'] and not template['designSystem']['brand']['assetMaterialIds']
    assert not ({'requirement', 'outline', 'pages', 'materials', 'materialIds'} & set(template))
    expected = {'nativo/template.json', 'design-system.json', 'uso.json', 'gerenciar_padrao.py'}
    expected |= {'nativo/' + a['file'] for a in template['referenceSlides']}
    assert set(manifest['files']) == expected
    for relative, expected_hash in manifest['files'].items():
        path = (base / relative).resolve()
        assert path.is_relative_to(base.resolve()), relative
        assert sha(path) == expected_hash, relative
    assert json.loads((base / 'design-system.json').read_text()) == template['designSystem']
    for item in template['referenceSlides']:
        path = base / 'nativo' / item['file']
        assert path.read_bytes().startswith(b'\x89PNG\r\n\x1a\n')
    return template


def restaurar(data_root, base=BASE):
    template = verificar(base)
    root = data_root.expanduser().resolve()
    target = root / 'templates' / template['id']
    source = base / 'nativo'
    files = [p for p in source.rglob('*') if p.is_file()]
    if target.exists():
        for path in files:
            dest = target / path.relative_to(source)
            if not dest.is_file() or sha(dest) != sha(path):
                raise RuntimeError('Template local diferente; nenhuma alteração foi feita: ' + str(dest))
        extras = {p.relative_to(target) for p in target.rglob('*') if p.is_file()} - {p.relative_to(source) for p in files}
        if extras:
            raise RuntimeError('Template local contém arquivos extras; nenhuma alteração foi feita.')
        return {'status': 'already-present-identical', 'path': str(target)}
    target.parent.mkdir(parents=True, exist_ok=True)
    shutil.copytree(source, target)
    assert all(sha(target / p.relative_to(source)) == sha(p) for p in files)
    return {'status': 'restored', 'path': str(target)}


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('action', choices=['verificar', 'restaurar'])
    parser.add_argument('--data-root', type=Path, default=Path.home() / 'codex-slides-eniac-piloto/data')
    args = parser.parse_args()
    template = verificar()
    result = {'status': 'verified', 'template_id': template['id'], 'references': 3}
    if args.action == 'restaurar':
        result.update(restaurar(args.data_root))
    print(json.dumps(result, ensure_ascii=False))


if __name__ == '__main__':
    main()
