"""Corrige apenas o bundle bibliográfico; não altera parecer ou slides v4."""
from pathlib import Path
from datetime import datetime,timezone
import copy,hashlib,json,sys
ROOT=Path('/home/rrdls/eqm-code-renato-ramos')
DEST=ROOT/'apresentacoes/eniac-10min/validacao'
data=copy.deepcopy(json.loads((DEST/'metodo-fontes-bundle.json').read_text()))
sources={s['id']:s for s in data['sources']}
refs={r['id']:r for r in data['references']}
texts={sid:Path(s['path']).read_text() for sid,s in sources.items()}
ibge=refs['IBGE2017']
ibge['identity']['identifier']='978-85-240-4408-3'
ibge['entry']['quote']=texts['M_BIB_METODO'].split('\n\n')[0]
ibge['verification']['anchor']['quote']=texts['M_IBGE_META']
ibge['verification']['reason']='Reconferida a folha de rosto e ficha catalográfica primárias: título completo com Métodos de cálculo, autoria IBGE, ano2017 e ISBN978-85-240-4408-3 estão na mesma passagem de verificação e na entrada bibliográfica integral. Não se usa só o ISBN como prova de identidade.'
meta=ROOT/'dissertacao-nova-versao-template-ufsc/validacao/referencial/fontes/esg-metadata-local-v7.txt'
source=sources['M_CAIXA_META']
source.update(path=str(meta),sha256=hashlib.sha256(meta.read_bytes()).hexdigest(),consulted_at=datetime.now(timezone.utc).isoformat())
texts['M_CAIXA_META']=meta.read_text()
caixa=refs['CAIXA2023']
caixa['identity'].update(author='CAIXA',identifier='SINAPI-CT-INSTALACOES-PREDIAIS-DE-ESGOTO-TUBOS-E-CONEXOES.pdf')
caixa['entry']['quote']=texts['M_BIB_METODO'].split('\n\n')[1].strip()
caixa['verification'].update(reason='Reconferidos capa, introdução primária e registro arquivístico transparente do original local: a fonte diz A CAIXA apresenta, a capa identifica título e atualização08/2023, e o último campo identifica expressamente o filename preservado, sem fingir que esse nome consta da capa. O identificador é arquivístico, não DOI nem caminho absoluto.',anchor=dict(source='M_CAIXA_META',quote=texts['M_CAIXA_META']))
history='HISTÓRICO DE REVISÕES\nData      Revisão\n08/2022   - Atualização dos coeficientes aferidos no Ciclo 1.\n10/2022   - Descontinuação das composições de códigos 89862, 89863, 104331 a 104340,\n          104342 e 104349.\n11/2022   - Descontinuação da composição de código 89859.\n08/2023   - Revisão do texto de introdução do grupo de composições.'
assert history in texts['M_CAIXA']
caixa['publication_status'].update(state='corrected',reason='Histórico real da versão local p2relido: atualização08/2022, descontinuações10/2022e11/2022 e revisão da introdução08/2023. Usa-se a edição documental preservada, sem alegar vigência online atual nem ausência eterna de avisos; data de criação do PDF2025não redefine a edição.',anchor=dict(source='M_CAIXA',quote=history))
data['sources']=list(sources.values());data['references']=list(refs.values())
data['scope']='Correção da integridade de metadados/entradas dos mesmos trabalhos já lidos; nenhum texto, diagrama, resultado ou parecer semântico v4 foi alterado.'
data['corrections']=[dict(reference='IBGE2017',reason='Entrada ampliada à linha bibliográfica integral comISBN; âncora ampliada para folha de rosto/ficha completa, contendo título/autoria/ano/ISBN.'),dict(reference='CAIXA2023',reason='Autoria identificável na fonte: CAIXA. Identificador arquivístico: filename real do original; âncora usa capa+introdução+campo arquivístico transparente já existente, com proveniência doPDF e hash.')]
sys.path.insert(0,str(ROOT/'.agents/skills/write-scientific-text/scripts'))
from review_integrity import normalized,identity_matches,primary_provenance
for sid,s in sources.items():
    assert hashlib.sha256(Path(s['path']).read_bytes()).hexdigest()==s['sha256'],sid
    s_for_gate=dict(s,text=texts[sid])
    if s['role']=='metadata':assert primary_provenance(s_for_gate),sid
for ref in data['references']:
    entry=ref['entry'];identity=ref['identity']
    assert entry['quote'] in texts[entry['source']]
    assert all(normalized(v)in normalized(entry['quote'])for v in identity.values()),ref['id']
    verification=ref['verification'];sid=verification['anchor']['source']
    assert verification['anchor']['quote']in texts[sid]
    assert identity_matches(dict(sources[sid],text=texts[sid]),verification['anchor'],identity,verification),ref['id']
    for sid in ref['consulted_sources']:
        quote=sources[sid]['identity_check']['quote']
        assert quote in texts[sid]
        assert normalized(identity['title'])in normalized(quote),ref['id']
data['integrity_checks']=['Hashes atuais de todas as fontes conferidos.','Entradas integrais contêm título/autoria/ano/identificador.','identity_matches e primary_provenance executados com as funções reais da skill e todas as verificações locais passaram.','Não é novo gate científico; escopo do texto continua idêntico.']
(DEST/'metodo-referencias-corrigidas-v4.json').write_text(json.dumps(data,ensure_ascii=False,indent=2)+'\n')
print(json.dumps(dict(sources=len(sources),references=len(refs),status='BIBLIOGRAPHIC_INTEGRITY_CHECKS_PASS_NOT_FULL_GATE')))
