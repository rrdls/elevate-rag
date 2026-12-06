#!/usr/bin/env python3
"""Reexame separado das unidades semanticamente idênticas e imagens10–12."""
import copy
import datetime
import hashlib
import json
from pathlib import Path
import re
import struct

ROOT=Path('/home/rrdls/eqm-code-renato-ramos')
B=ROOT/'apresentacoes/eniac-10min/validacao'
oldm=json.loads((B/'manifest-v2.json').read_text())
newm=json.loads((B/'manifest-v4.json').read_text())
seed=json.loads((B/'revisor-sintese-v2.json').read_text())
canonical=json.loads((B/'review-v4.json').read_text())
expected='548194a00974395ecfafa9b209c7c6d3e9b4491978064ab17136a8733a7fe24b'
assert newm['document_sha256']==expected
assert hashlib.sha256((B.parent/'escopo-cientifico.md').read_bytes()).hexdigest()==expected
old={u['id']:u for u in oldm['units']};new={u['id']:u for u in newm['units']}
mapping={}
for uid in seed['scope']['units']:
    matches=[u for u in new.values()if u['text']==old[uid]['text']and u['kind']==old[uid]['kind']]
    assert len(matches)==1,(uid,len(matches))
    mapping[uid]=matches[0]['id']

# Leitura semântica realizada: novos contextos de conceitos, ordem e notas.
# Estas passagens não aprovam a teoria externa por este parecer; demonstram
# somente que as dependências da síntese aparecem anteriormente na v4.
dependencies=[
 ('P0004','O ramal é um trecho horizontal dos pontos de coleta; a prumada é o encaminhamento vertical; o subcoletor é o trecho inferior que conduz às tubulações enterradas [CAIXA, 2023].'),
 ('P0008','Um componente normalizado agrupa nomes originais do catálogo: TUBO reúne variantes de instalação.'),
 ('P0008','Aqui é importante distinguir dois limites: k minúsculo limita os candidatos; K maiúsculo vale três e limita a saída final.'),
 ('P0012','O indicador principal, Hit em três, conta uma descrição como acerto quando pelo menos um dos até três códigos finais é aceitável.'),
 ('P0012','É uma comparação de métodos completos: há diferenças no contexto final e na pós-validação, então não isolamos causalmente o efeito do grafo.'),
]
for uid,quote in dependencies:assert quote in new[uid]['text']

sources=copy.deepcopy(seed['sources'])
for source in sources:assert hashlib.sha256(Path(source['path']).read_bytes()).hexdigest()==source['sha256'],source['id']
renderp=B/'recibo-render.json';render=json.loads(renderp.read_text())
contentp=B.parent/'conteudo.json'
assert render['content_sha256']==hashlib.sha256(contentp.read_bytes()).hexdigest()
assert not render['errors']
for sid,p in [('N_RENDER_V4',renderp),('N_CONTENT_V4',contentp)]:
    sources.append({'id':sid,'path':str(p),'sha256':hashlib.sha256(p.read_bytes()).hexdigest(),'role':'evidence'})
visual=[]
for index in [10,11,12]:
    p=B.parent/'slides'/f'{index:02d}.png';raw=p.read_bytes()
    width,height=struct.unpack('>II',raw[16:24])
    row=next(x for x in render['slides']if x['index']==index)
    assert hashlib.sha256(raw).hexdigest()==row['image_sha256']
    assert (width,height)==(1920,1080)
    assert not row['missing']and not row['overflow']and row['fontLoaded']
    obs={
      10:'Imagem aberta por view_image: título e três cartões sem corte;96,61% e maior consumo visíveis; faixa de futuro não implica execução; autores Ramos/Fileto UFSC e Calvetti Pontificia Universidad Católica de Chile legíveis; rodapé preserva estatuto de propostas.',
      11:'Imagem aberta por view_image: sete colunas e seis linhas integralmente visíveis; números conferidos célula a célula contra tabela1; vírgulas decimais e ganhos pp preservados;N354,k/K e legenda existencial aparecem sem sobreposição. Rodapé diferencia taxas percentuais de k e ganho pp.',
      12:'Imagem aberta por view_image: sequência813→683→354 tem setas de leitura corretas;329fora da avaliação e332códigos estão em caixas distintas; as quatro ressalvas, incluindo ausência de segundo anotador e motivos individuais, são legíveis e não cortadas. Crédito no rodapé visível.',
    }[index]
    visual.append({'slide':index,'path':str(p),'sha256':row['image_sha256'],'width':width,'height':height,'method':'view_image: inspeção direta de cada imagem, além da conferência de bytes/recibo','observation':obs})

def remap_anchor(a):
    a=copy.deepcopy(a)
    if 'unit'in a:
        if a['unit']in mapping:a['unit']=mapping[a['unit']]
        else:
            matches=[u for u in new.values()if u['kind']==old[a['unit']]['kind']and u['text']==old[a['unit']]['text']]
            assert len(matches)==1,a
            a['unit']=matches[0]['id']
        assert a['quote']in new[a['unit']]['text']
    return a

checks=[]
for original in seed['checks']:
    c=copy.deepcopy(original);c['unit']=mapping[c['unit']]
    c['anchors']=[remap_anchor(a)for a in c['anchors']]
    # Atualiza IDs citados no motivo apenas quando o texto foi correspondido
    # exatamente por tipo e conteúdo; não usa a identidade numérica como prova.
    c['reason']=re.sub(r'\b[HFPSTO]\d{4}\b',lambda x:mapping.get(x.group(),x.group()),c['reason'])
    uid=c['unit'];cid=c['criterion']
    if cid in ['F12','F13','F16']and c['status']=='PASS':
        relevant=[dependencies[2],dependencies[3]]if uid in [mapping[x]for x in ['F0070','F0073','F0077','F0081','F0082','F0083','F0090']]else[dependencies[1],dependencies[4]]
        c['anchors'] += [{'unit':dep,'quote':q}for dep,q in relevant]
        c['reason']+=' Reexame v4: as novas notas anteriores mantêm definições de limites/Hit e a divisão interpretação/consulta; não surgiu uma dependência atrasada.'
    if cid=='O05':
        index=int(uid[1:]);v=next(v for v in visual if v['slide']==index)
        c['status']='PASS';c['reason']=v['observation']+' Inspeção destaPNG1920×1080, não só doJSON.'
        c['anchors'] += [{'source':'N_RENDER_V4','quote':v['sha256']}]
    if cid=='S06':
        index=int(uid[1:]);v=next(v for v in visual if v['slide']==index)
        c['status']='PASS';c['reason']='Objeto e narrativa foram confrontados na imagem atual. '+v['observation']
        c['anchors'] += [{'source':'N_RENDER_V4','quote':v['sha256']}]
    if uid==mapping['F0073']:
        c['anchors'].append({'source':'N_ART','quote':'\\texttt{gemini-3.1-flash-lite} & 15 & 96.61 & 82.49 & 14.12 & 97.46 & 83.05'})
    checks.append(c)

attrs=[]
for original in seed['attribution_reviews']:
    a=copy.deepcopy(original);olduid=a['unit'];a['unit']=mapping[olduid]
    assert a['unit_sha256']==hashlib.sha256(new[a['unit']]['text'].encode()).hexdigest()
    for claim in a['claims']:
        claim['id']=claim['id'].replace(f'N-{olduid}-',f'N-V4-{a["unit"]}-',1)
        claim['reason']=re.sub(r'\b[HFPSTO]\d{4}\b',lambda x:mapping.get(x.group(),x.group()),claim['reason'])
        if olduid=='F0073':
            claim['support'].append({'source':'N_ART','quote':'\\texttt{gemini-3.1-flash-lite} & 15 & 96.61 & 82.49 & 14.12 & 97.46 & 83.05','locator':'Tabela1, linhaGemini/k15: máximo96,61% e comparadores explícitos'})
        assert new[a['unit']]['text'][claim['start']:claim['end']]==claim['quote']
    a['reason']+=' Reexaminada a mesma redação na posição e nas dependências atuais da v4; a imagem correspondente também foi consultada quando objeto.'
    attrs.append(a)
risks=[]
for risk in newm['risks']:
    if risk['unit']not in mapping.values():continue
    matches=[r for r in oldm['risks']if r['unit']in mapping and mapping[r['unit']]==risk['unit']and r['quote']==risk['quote']and r['category']==risk['category']]
    assert len(matches)==1,risk
    oldr=next(x for x in seed['risk_reviews']if x['id']==matches[0]['id'])
    risks.append({'id':risk['id'],'status':oldr['status'],'reason':oldr['reason'],'anchors':[remap_anchor(a)for a in oldr['anchors']]})

expected_pairs={(c['unit'],c['criterion'])for c in canonical['checks']if c['unit']in mapping.values()}
assert expected_pairs=={(c['unit'],c['criterion'])for c in checks}
assert len(expected_pairs)==len(checks)
assert not [c for c in checks if c['status']in ['FAIL','UNKNOWN']]
for a in attrs:
    text=new[a['unit']]['text'];covered={i for c in a['claims']for i in range(c['start'],c['end'])}
    assert all(not ch.isalnum()or i in covered for i,ch in enumerate(text)),a['unit']

out={
 'reviewer':copy.deepcopy(seed['reviewer']),
 'recorded_at':datetime.datetime.now(datetime.timezone.utc).isoformat(),
 'document_sha256':expected,'manifest_sha256':hashlib.sha256((B/'manifest-v4.json').read_bytes()).hexdigest(),'protocol_sha256':newm['protocol_sha256'],
 'scope':dict(seed['scope'],units=list(mapping.values()),excluded_cross_section_transitions=['T0090','T0092'],not_approved='Não aprova o documento inteiro, sua integração, browser doapp, PDF/PPTX ou tempo de ensaio humano; somente o escopo delegado e as trêsPNGs inspecionadas.'),
 'contract':copy.deepcopy(seed['contract']),
 'sources':sources,'checks':checks,'attribution_reviews':attrs,'risk_reviews':risks,'findings':[],'pending':[],
 'reexamination':{'old_document_sha256':oldm['document_sha256'],'new_document_sha256':expected,'unit_correspondence_by_exact_kind_and_text':mapping,'previous_record_sha256':hashlib.sha256((B/'revisor-sintese-v2.json').read_bytes()).hexdigest(),'semantic_observation':'Todas as56unidades são idênticas emtexto/tipo. Releitura integral dos slides10–12 e notas anteriores modificadas: novas definições de domínio, componente normalizado e fontes da busca não alteram o sentido da conclusão. Hit/pontospercentuais/alternativas continuam preparados antes do uso. Não houve mudança de números, recorte, afiliações ou estatuto dos próximos passos.','dependency_anchors':[{'unit':u,'quote':q}for u,q in dependencies]},
 'visual_reviews':visual,
 'summary':{'content':'56unidades e732critérios reexaminados,28inventários deorigem,133proposições e2riscos. Nenhum defeito material encontrado nesta versão delegada; sem extrapolação na conclusão ou motivos329inventados.','visual':'Trêsimagens atuais abertas individualmente; seispendências visuais anteriores agoraPASS com observação localizada e hashes. Aprovação final depende da integração/gate global atuais.'},
}
p=B/'revisor-sintese-v4.json'
if p.exists():
    previous=json.loads(p.read_text())
    assert previous['reviewer']['id']=='/root/conferir_numeros_eniac'and previous['document_sha256']==expected
p.write_text(json.dumps(out,ensure_ascii=False,indent=2)+'\n')
print(json.dumps({'path':str(p),'units':len(mapping),'checks':len(checks),'attrs':len(attrs),'claims':sum(len(a['claims'])for a in attrs),'risks':len(risks),'unknown':len(out['pending']),'sha256':hashlib.sha256(p.read_bytes()).hexdigest()},ensure_ascii=False))
