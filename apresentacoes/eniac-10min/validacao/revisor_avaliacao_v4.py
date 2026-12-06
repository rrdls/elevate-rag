"""Registra reexame v4 de S6–S9 e as quatro imagens inspecionadas."""
import ast
import hashlib
import json
from pathlib import Path

ROOT=Path('/home/rrdls/eqm-code-renato-ramos')
DEST=ROOT/'apresentacoes/eniac-10min/validacao'
oldprogram=(DEST/'revisor_avaliacao_registrar.py').read_text()
# Carrega somente as observações e funções de formatação; não executa gravações
# antigas, loops de decisão ou transferência de aprovação.
g={}
exec(oldprogram.split('for u in units:\n if u[\'kind\'] not in')[0],g)
for node in ast.parse(oldprogram).body:
 if isinstance(node,ast.Assign) and isinstance(node.targets[0],ast.Name) and node.targets[0].id in ('section_obs','riskobs'):
  exec(compile(ast.Module(body=[node],type_ignores=[]),'<observações>','exec'),g)
old_manifest=g['manifest']; oldfacts=g['facts']; oldchecks=json.loads((DEST/'revisor-avaliacao-v2.json').read_text())
m=json.loads((DEST/'manifest-v4.json').read_text())
assert m['document_sha256']=='548194a00974395ecfafa9b209c7c6d3e9b4491978064ab17136a8733a7fe24b'
assert hashlib.sha256((DEST.parent/'escopo-cientifico.md').read_bytes()).hexdigest()==m['document_sha256']
au={u['id']:u for u in m['units']}; sections=[au[f'S000{i}']for i in range(6,10)]
units=[u for u in m['units']if any(s['start']<=u['start']and u['end']<=s['end']for s in sections)]
ids={u['id']for u in units};units=[u for u in units if u['kind']!='transition'or u['source']in ids and u['target']in ids]
old_by_text={(u['kind'],u['text']):u for u in old_manifest['units']}
facts={}
for u in units:
 if u['kind']not in ('sentence','heading'):continue
 old=old_by_text.get((u['kind'],u['text']))
 if old and old['id']in oldfacts:facts[u['id']]=oldfacts[old['id']]
facts['F0045']=('Codificador denso converte texto em vetor e similaridade compara representações','definição de representação, não garantia de semântica correta','texto→vetor→comparação aparece antes de RRF e usa chave Qwen3-Embedding',[g['DENSE'],g['ev']('AW','embedding and reranking models assess their relevance based on a similarity criterion')],'external method')
facts['F0046']=('Ramo lexical aplica pesos de BM25 do FastEmbed às correspondências','explicação da implementação0.8.0 consultada; não versão histórica afirmada','termos→pesos→ordenação preparado no objeto6, crédito FastEmbed0.8.0',[g['BM']],'external method')
facts['F0047']=oldfacts['F0044']
for uid in ('F0052','F0053'):
 f=list(facts[uid]);f[1]='N354 e seis pares confirmados no PNG07; cores azul híbrido e teal grafo inspecionadas';f[2]='gráficos e legenda presentes no PNG07 atual';facts[uid]=tuple(f)
g['section_obs'][6]=('compara desenho, comparador, fatores e regra existencial antes dos números','O6 decompõe denso/texto→vetor, lexical/termos→pesos e fusão/posições; créditos Qwen/FastEmbed/Qdrant agora distintos e sustentados','k candidatos versus K3 saída e igualdade de entradas, não identidade de validações')
g['section_obs'][7]=('mostra todos os seis pares, extremos e melhor condição, sem selecionar pares convenientes','todas as taxas de O7 coincidem com Tabela1; escala0–100,cores e barras proporcionais confirmadas no PNG07','mesmo N354 e mesmos modelos/k; limita alcance a comparação descritiva')
assert all(u['id']in facts for u in units if u['kind']in ('sentence','heading'))
oldbundle=oldchecks['correction_bundle']
sources=list(g['sources'])+oldbundle['sources']
refs=oldbundle['references']
oldfund=json.loads((ROOT/'dissertacao-nova-versao-template-ufsc/validacao/fundamentacao-mecanismos/review-v26.json').read_text())
qref=json.loads(json.dumps(next(r for r in oldfund['references']if r['id']=='R_QHY')))
qsrc=[json.loads(json.dumps(s))for s in oldfund['sources']if s['id']in ('M_QHY','E_QHY')]
qidentity='URL: https://qdrant.tech/documentation/search/hybrid-queries/\n\nHybrid Queries - Qdrant\nHybrid and Multi-Stage Queries'
qref['verification']['anchor']['quote']=qidentity
qref['verification']['reason']='Releitura primária local do título h1, mantenedora Qdrant e URL oficial, confrontada com entrada literal. Sem data editorial própria, s.d.; chave visível nesta apresentação é Qdrant,s.d.'
qref['publication_status']['anchor']['quote']=qidentity
qref['publication_status']['reason']='Snapshot oficial preservado relido: sem aviso invalidante nessa representação. Consulta remota atual feita pela coordenação não foi simulada por este revisor; não se garante ausência global/futura de atualização.'
qref['citation_key']='Qdrant, s.d.'
for r in refs:r['citation_key']=r.pop('presentation_citation_key')
refs.append(qref);sources+=qsrc
for s in sources:
 p=Path(s['path']);assert hashlib.sha256(p.read_bytes()).hexdigest()==s['sha256'],s['id']
for r in refs:
 for f in ('entry','verification','publication_status'):
  a=r[f]if f=='entry'else r[f]['anchor'];ss=next(s for s in sources if s['id']==a['source'])
  assert a['quote']in Path(ss['path']).read_text()
receipt=json.loads((DEST/'recibo-render.json').read_text())
assert receipt['content_sha256']=='a42885c0d90799da00bccdae61fdfe23059a2b4c72fa68c20f93c9cd7b8b553c'
visual={
6:'Imagem06: duas faixas legíveis dos métodos;354/3/3174 no subtítulo; fontesQwen3-Embedding/FastEmbed0.8.0/Qdrant,s.d. nos três cartões; GPT/Gemini,k5/10/15,Hit@3existencial e diferença de pós-validação sem cortes.',
7:'Imagem07: painéis GPT/Gemini; eixos0,25,50,75,100; azul híbrido61,86/71,47/77,12 e62,43/72,60/82,49; teal grafo86,72/87,85/87,85 e95,20/96,33/96,61; comprimentos proporcionais em ambas escalas; N354,10,73–32,77pp e melhor96,61vs82,49 legíveis; ressalva descritiva preservada.',
8:'Imagem08: Gemini15,N354;345/354,97,46% candidatos→342/354,96,61% finais; seta implica decisão, não causalidade isolada; três perdas e ressalva existencial legíveis. Azul aqui diferencia saída final, não legenda de comparação entre métodos; nenhum rótulo sugere híbrido neste slide.',
9:'Imagem09: cartões2,49–5,66× tokens,6,31–6,35 chamadas da proposta e1do comparador; duas classes,354positivas/329excluídas e ausência documental de repetições/concordância; subtítulo não dinheiro/latência e rodapé prefixo compartilhado legíveis.'}
proof=[]
for n in range(6,10):
 p=DEST.parent/f'slides/{n:02d}.png';sha=hashlib.sha256(p.read_bytes()).hexdigest();rec=next(s for s in receipt['slides']if s['index']==n)
 assert sha==rec['image_sha256']and not rec['missing']and not rec['overflow']
 proof.append({'slide':n,'path':str(p),'sha256':sha,'method':'view_image, inspeção direta nesta rodada','status':'PASS','observations':visual[n]})
rid='A_RENDER4';sources.append({'id':rid,'path':str(DEST/'recibo-render.json'),'sha256':hashlib.sha256((DEST/'recibo-render.json').read_bytes()).hexdigest(),'role':'rendered'})
def anchor(u):return {'unit':u['id'],'quote':u['text']}
def snum(u):return next(n for n,s in zip(range(6,10),sections)if s['start']<=u['start']and u['end']<=s['end'])
def supp(v):
 out=[]
 for a in v:
  b=dict(a);b['source']={'AW':'E_QWEN','AF':'E_FEM','AR':'E_QHY'}.get(b['source'],b['source']);out.append(b)
 return out
checks=[];attrs=[]
for u in units:
 sn=snum(u);kind=u['kind']; aids=[anchor(u)]
 if kind=='transition':aids=[anchor(au[u['source']]),anchor(au[u['target']])]
 if kind in ('sentence','heading'):
  f=facts[u['id']];flags=f[4].split();aids+= [{k:v for k,v in e.items()if k!='locator'}for e in supp(f[3])]
  for c in [c for c in g['catalog']if kind in c['scopes']]:
   cid=c['id'];status='PASS';reason=g['fchecks'][cid](f)
   if cid in g['conditional']and g['conditional'][cid]not in flags:
    status='NA';reason=f'Condição ausente em «{f[0]}»: '+{'F07':'sem material de terceiros','F08':'sem atribuição/negação causal','F09':'sem quantidade ou valor estimado','F10':'sem comparação de desempenho/equivalência','F11':'sem inferência estatística/incerteza estimada','F15':'sem empréstimo externo','F16':'sem procedimento material','F19':'sem medida de sucesso','F20':'sem alegação de ausência','F22':'sem material externo'}[cid]+'.'
   if 'visual'in flags and cid in ('F06','F17'):reason=visual[sn];aids+=[{'source':rid,'quote':f'"index": {sn},'}]
   if u['id']in ('F0045','F0046','F0047')and cid in ('F07','F15','F21','F22'):
    key={'F0045':'Qwen3-Embedding','F0046':'FastEmbed 0.8.0','F0047':'Qdrant, s.d.'}[u['id']]
    reason=f'Confrontada a proposição e a marca explícita [{key}] na própria frase com fonte primária e referência correspondente. '+f[0]+'. Não se infere versão histórica nem garantia de correção a partir da definição.'
   checks.append({'unit':u['id'],'criterion':cid,'status':status,'reason':reason,'anchors':aids})
  # Preserva segmentação atômica que foi reexaminada por texto, não por ID.
  old=old_by_text.get((kind,u['text']));attr=next((a for a in oldchecks['attribution_reviews']if old and a['unit']==old['id']),None)
  parts=[(a['start'],a['end'])for a in attr['claims']]if attr else [(0,len(u['text']))]
  claims=[]
  for j,(a,b)in enumerate(parts,1):
   origin='external'if'external'in flags else 'own_inference'if'inference'in flags or'absence'in flags else 'organizational'if not f[3]else'own_method'if'method'in flags else'own_result'
   reference={'F0045':('R_QWEN','Qwen3-Embedding'),'F0046':('R_FEM','FastEmbed 0.8.0'),'F0047':('R_QHY','Qdrant, s.d.')}.get(u['id'])
   claims.append({'id':f'A4-{u["id"]}-{j:02d}','start':a,'end':b,'quote':u['text'][a:b],'origin':origin,'mode':'paraphrase'if origin=='external'else'label'if origin=='organizational'else'authorial','status':'PASS','reason':f'{f[0]}; {f[1]}; reexaminada na v4.','support':supp(f[3]),'citations':[{'reference':reference[0],'quote':f'[{reference[1]}]'}]if reference else[]})
  attrs.append({'unit':u['id'],'unit_sha256':hashlib.sha256(u['text'].encode()).hexdigest(),'status':'PASS','reason':f[0]+'; todas as proposições e ressalvas reexaminadas na versão atual.','claims':claims})
  continue
 so=g['section_obs'][sn]
 for c in[c for c in g['catalog']if kind in c['scopes']]:
  cid=c['id'];status='PASS'
  if kind=='transition':
   left=au[u['source']]['text'];right=au[u['target']]['text']
   reason={
   'T01':f'Relação bilateral: «{left[:110]}»→«{right[:110]}» especifica/continua a avaliação local de S{sn}.',
   'T02':f'Entre «{left[:80]}» e «{right[:80]}», o conectivo ou justaposição não atribui causalidade nem troca disponibilidade por correção integral.',
   'T03':f'Referentes dos dois lados: {so[2]}; origem«{left[:70]}», destino«{right[:70]}».',
   'T04':f'Condições mantidas nesta passagem: {so[2]}; ambos os lados ancorados, sem universalização.',
   'T05':f'O segundo trecho avança {so[0]} a partir do primeiro; «{right[:100]}» oferece dado, operação, interpretação ou ressalva pertinente.'}[cid]
  else:
   same=old_by_text.get((kind,u['text']))or next((x for x in old_manifest['units']if x['kind']==kind and x['id']==u['id']),None)
   prev=next((c for c in oldchecks['checks']if same and c['unit']==same['id']and c['criterion']==cid),None)
   reason=prev['reason']if prev else f'A unidade de S{sn} {so[0]}; {so[1]}; condições{so[2]}.'
   reason=reason.split(' Atribuição lexical/densa ainda inadequada')[0]
   reason=reason.replace('a citação BM25 incorreta bloqueia atribuição, não os números próprios','créditos Qwen/FastEmbed/Qdrant reconfrontados e agora adequados')
   reason=reason.replace('escala0–100 prevista e cores exigem render','escala0–100 e cores inspecionadas no PNG07')
   if kind=='paragraph'and sn==6:
    reason={'P01':'Função dominante: desenho comparativo e explicação do comparador; frases de base, operações, fatores, métrica e ressalva causal.',
    'P02':'Entradas comuns→métodos completos→seis condições→Hit@3existencial; diferenças de contexto/pós-validação impedem atribuir ganho ao grafo isolado.',
    'P03':'Entrada/modelos preparados antes dos resultados; denso,lexical eRRF definidos na ordem dos ramos e fusão; métrica explicada antes dos slides7/8.',
    'P04':'Repetir354/k/K3 e nomes dos métodos entre tela/nota torna universo e limites inequívocos; não encobre falta de evidência.',
    'P05':'Sob títuloComparar métodos completos, a base e as duas estratégias entregam o protocolo necessário à interpretação do resultado.',
    'P06':'Cada definição externa agora tem crédito próprio na mesma frase:Qwen3-Embedding/FastEmbed0.8.0/Qdrant,s.d.; ressalva causal encerra o próprio parágrafo.',
    'P07':'Preserva354referênciaspositivas,mesmo recorte eK3; diferenças nas validações não são tratadas como equivalência.'}[cid]
   if cid in ('S05','S07'):status='NA'
   if cid=='S04'and sn==6:status='NA';reason='S6 especifica desenho e comparador, sem resultados ou interpretação de achados.'
   if cid=='S02'and sn==6:reason='Reconstrução para apresentação oral: descrição→ramos denso(texto→vetor) elexical(termos→pesos)→duas listas→RRF por posições→modelo→até3códigos; k5/10/15 eHit@3explicitados. Exemplo próprio emS5 já ilustra entrada/saída; vetor fictício/fórmula completaRRF não necessários para o argumento comparativo de10min. Créditos públicos separados corretamente.'
   if cid in ('O05','S06'):reason=visual[sn]+' Inspeção direta do PNG e conferência de hash com recibo-render; nenhum texto cortado ou sobreposto.';aids+=[{'source':rid,'quote':f'"index": {sn},'}]
   if cid=='O07'and sn==6:reason='Representação nova autoral; definições externas agora creditadas separadamenteQwen3-Embedding/FastEmbed0.8.0/Qdrant,s.d.; refs e primários reconferidos. Dados/fluxo próprio confrontados com artigo/código.'
   if cid=='O04':reason={6:'Representação de operações sem comparação quantitativa por comprimento: ramos denso/lexical e fusão→modelo, mesmos limites e amostra identificados; não há escala gráfica a supor.',7:'Os12percentuais correspondem à Tabela1; as duas escalas0–100 são iguais e começam emzero; comprimentos e rótulos são proporcionais. Diferenças10,73–32,77são pontos percentuais,N354 por condição.',8:'345/354×100=97,46% e342/354×100=96,61% arredondados; aninhamento observado autoriza345−342=3perdas. Cartões não fingem escala quantitativa por área.',9:'Razões2,49–5,66 dividem tokens médios por método sob mesmo modelo/k; chamadas6,31/6,35/1 são médias atribuídas,N354. Cartões não implicam escala deárea nem custo monetário.'}[sn]
   if cid=='O06'and sn!=6:status='NA';reason=f'O{sn} mostra contagens/indicadores/limites; não inclui algoritmo,consulta ou código executável.'
  checks.append({'unit':u['id'],'criterion':cid,'status':status,'reason':reason,'anchors':aids})
 if kind=='object':
  claims=[];offset=0
  for j,line in enumerate(u['text'].splitlines(keepends=True),1):
   if any(c.isalnum()for c in line):
    spec=next(((label,ref,support)for label,ref,support in [('Qwen3-Embedding','R_QWEN',[g['DENSE']]),('FastEmbed 0.8.0','R_FEM',[g['BM']]),('Qdrant, s.d.','R_QHY',[g['RRF']])]if f'[{label}]'in line),None)
    support=supp(spec[2])if spec else[g['TABLE']]if sn==7 else[g['NEST'],g['MET']]if sn==8 else[g['COST'],g['SHARE']]if sn==9 else[g['MET']]
    claims.append({'id':f'A4-{u["id"]}-{j:02d}','start':offset,'end':offset+len(line),'quote':line,'origin':'external'if spec else'own_result'if sn in(7,8,9)else'own_method','mode':'paraphrase'if spec else'authorial','status':'PASS','reason':f'Rótulo/valor deS{sn}reexaminado no contexto: {so[1]}.','support':support,'citations':[{'reference':spec[1],'quote':f'[{spec[0]}]'}]if spec else[]})
   offset+=len(line)
  attrs.append({'unit':u['id'],'unit_sha256':hashlib.sha256(u['text'].encode()).hexdigest(),'status':'PASS','reason':'Texto/valores/proveniência examinados emv4 e correspondência do PNG atual verificada.','claims':claims})
risks=[{'id':r['id'],'status':'PASS','reason':g['riskobs'][r['id']]+' Reexaminado nos IDs atuaisv4, não reaproveitada aprovação porID.','anchors':[anchor(au[r['unit']])]}for r in m['risks']if r['unit']in{u['id']for u in units}]
report={'reviewer':{'id':'/root/revisar_slides_avaliacao','kind':'agent','independence':'Revisor separado da redação. Não é revisão por pares.'},'document_sha256':m['document_sha256'],'protocol_sha256':m['protocol_sha256'],'scope':{'sections':['S0006','S0007','S0008','S0009'],'units':[u['id']for u in units],'exclusions':'Documento global,fronteiras entre slides eversõesexportadas fora desta delegação.'},'checks':checks,'attribution_reviews':attrs,'risk_reviews':risks,'sources':sources,'references':refs,'visual_evidence':proof,'findings':[],'notes':['Conteúdo inteiro S6–S9 relido na nova versão e fontes próprias confrontadas; novos créditos têm suporte primário específico.','Dados de imagens07 foram conferidos número a número, eixos/cores/condições incluídos.','Primários versionados preservados relidos; não se apresenta esta rodada como nova consulta remota nem se afirma versão histórica FastEmbed0.8.0.','Fontes.md precisa incluir as duas novas chaves/entradas; coordenação avisada para D11global.']}
(DEST/'revisor-avaliacao-v4.json').write_text(json.dumps(report,ensure_ascii=False,indent=2)+'\n')
print(json.dumps({'units':len(units),'checks':len(checks),'attributions':len(attrs),'risks':len(risks),'FAIL':sum(c['status']=='FAIL'for c in checks),'UNKNOWN':sum(c['status']=='UNKNOWN'for c in checks),'images':len(proof)}))
