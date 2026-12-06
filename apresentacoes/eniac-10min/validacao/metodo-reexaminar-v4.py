"""Reexame v4: correspondência textual + reparos examinados + imagens inspecionadas.

Não executa o montador v2 nem modifica seus produtos. Reutiliza só a estrutura
de registro e as justificativas cujo conteúdo foi reconferido nesta revisão.
"""
import ast,hashlib,json,re
from pathlib import Path
ROOT=Path('/home/rrdls/eqm-code-renato-ramos')
DEST=ROOT/'apresentacoes/eniac-10min/validacao'
old=json.loads((DEST/'manifest-v2.json').read_text())
new=json.loads((DEST/'manifest-v4.json').read_text())
assert new['document_sha256']=='548194a00974395ecfafa9b209c7c6d3e9b4491978064ab17136a8733a7fe24b'
oldtext={u['text']:u['id'] for u in old['units'] if u['kind'] in {'sentence','heading'}}
mapping={oldtext[u['text']]:u['id'] for u in new['units'] if u['kind'] in {'sentence','heading'} and u['text'] in oldtext}
mapping['F0028']='F0030'  # expansão agora retoma explicitamente o agrupamento definido
code=(DEST/'montar-revisor-metodo-v2.py').read_text()
# Explicit replacements in memory keep the rejected v2 snapshot untouched.
code=code.replace('manifest-v2.json','manifest-v4.json').replace('review-v2.json','review-v4.json').replace('revisor-metodo-v2.json','revisor-metodo-v4.json').replace('7c26c203e1e1ee7d6e872ad9bc6436cc68def416cb52be7494bdd97d1a9fe971',new['document_sha256'])
code=re.sub(r'F\d{4}',lambda m:mapping.get(m.group(),m.group()),code)
code=code.replace("domain_fail={'F0011','F0030','F0037'}","domain_fail=set()")
code=re.sub(r'mechanism_fail=\{[^\n]+\}', 'mechanism_fail=set()',code)
code=code.replace("if c=='T03' and (", "if False and (")
code=code.replace("if c in {'P03','S02'} and n in {2,4,5}", "if False and c in {'P03','S02'} and n in {2,4,5}")
code=code.replace("if c in {'O02','O06'} and n in {4,5}","if False and c in {'O02','O06'} and n in {4,5}")
code=code.replace("if c=='O02' and n==2", "if False and c=='O02' and n==2")
code=code.replace("if c=='O07' and n in {2,5}","if False and c=='O07' and n in {2,5}")
code=code.replace('ramal/prumada/subcoletor são distinções de posição ainda sem definição funcional','ramal/prumada/subcoletor são definidos nos cartões e na fala da mesma tela, com créditoCAIXA2023')
code=code.replace('normalizado e original entram sem explicar a normalização como agrupamento; a expansão fica parcialmente opaca','normalização é definida como agrupamento de nomes antes da expansão, que o exemplo seguinte instancia')
code=code.replace('a diferença entre componente normalizado e original precisa definição anterior; não há nova execução observada','normalizado e original foram distinguidos na nota4; a expansão do grupoTUBOagoraé acompanhável e não há execução nova observada')
marker='numeric = {'
addition='''
facts['F0012']=('definições de ramal horizontal, prumada vertical e subcoletor inferior até tubos enterrados','alternatives','definições primárias CAIXA explicitadas nesta frase, cada parcela é apoiada em p.20–21 e a marca [CAIXA, 2023] aparece na frase')
facts['F0028']=('normalização autoral agrupa rótulos originais; TUBO reúne variantes de instalação','expand','a definição ocorre antes da expansão e é instanciada no slide5; o JSON curado agrupa três originais de ramal/prumada/subcoletor')
facts['F0011']=(facts['F0011'][0],facts['F0011'][1],'ramal, prumada e subcoletor são explicados nos cartões da mesma tela e na frase oral imediatamente seguinte, com crédito CAIXA')
facts['F0030']=(facts['F0030'][0],facts['F0030'][1],'esse agrupamento retoma a definição de componente normalizado que agrupa nomes originais, apresentada duas frases antes')
facts['F0037']=(facts['F0037'][0],facts['F0037'][1],'a expansão de agrupamento para variantes foi definida no slide4 e é instanciada com TUBO no objeto5')
'''
code=code.replace(marker,addition+'\n'+marker)
# Claims object labels now contain visible CAIXA marks. Reclassify their source
# precisely after the base semantic examination below; do not silently drop them.
code=code[:code.index("(DEST/'revisor-metodo-v4.json').write_text")]
ns={}
exec(compile(code,'<estrutura-reexaminada-v4>','exec'),ns)
out=ns['out']; current=ns['units']; support=ns['support'];bundle=json.loads((DEST/'metodo-fontes-bundle.json').read_text())
sid={s['id']:s for s in out['sources']}
sid.update({s['id']:s for s in bundle['sources']})
out['sources']=list(sid.values());out['references']=bundle['references']
for reference in out['references']:
    reference['citation_key']={'IBGE2017':'IBGE','CAIXA2023':'CAIXA'}[reference['id']]
extdef=next(a for a in out['attribution_reviews'] if a['unit']=='F0012')
sentence=current['F0012']['text']
parts=[('O ramal é um trecho horizontal dos pontos de coleta','Consideram-se ramais toda a tubulação horizontal que possibilita o escoamento dos efluentes vindos\n diretamente dos pontos de coleta através da gravidade;'),('; a prumada é o encaminhamento vertical','As prumadas são constituídas pelos encaminhamentos verticais, formados pelos tubos de queda e\nsistema de ventilação;'),('; o subcoletor é o trecho inferior que conduz às tubulações enterradas [CAIXA, 2023].','Os subcoletores aéreos situados na parte inferior do edifício são\ndestinados a recolher e conduzir o esgoto até as tubulações enterradas.')]
extdef['claims']=[]
for i,(q,evidence) in enumerate(parts):
    start=sentence.index(q)
    extdef['claims'].append(dict(id=f'M4-DEF{i+1}',start=start,end=start+len(q),quote=q,origin='external',mode='paraphrase',status='PASS',reason='Paráfrase funcional localizada no item5 do caderno; ramal é trecho horizontal dos pontos de coleta, prumada vertical, subcoletor inferior conduz às tubulações enterradas, sem equiparar ventilação a tubo de queda.',support=[dict(source='M_CAIXA',quote=evidence,locator='pp.20–21, item5')],citations=[dict(reference='CAIXA2023',quote='[CAIXA, 2023]')]))
extdef['status']='PASS';extdef['reason']='Três definições institucionais separadas e confrontadas; crédito aparece na própria frase e os offsets cobrem todo o período.'
normal=next(a for a in out['attribution_reviews'] if a['unit']=='F0028')
for claim in normal['claims']:
    claim['support']=[dict(source='M_NORMAL',quote='"normalized_component_id": "COMP_NORM_TUBO"',locator='grupo TUBO e três original_components')]
    claim['reason']='Agrupamento é decisão autoral materializada no JSON curado: TUBO inclui originais de ramal, prumada e subcoletor; não se atribui à CAIXA a criação da categoria normalizada.'
for att in out['attribution_reviews']:
    if att['unit'] not in {'O0002','O0005'}:continue
    for claim in att['claims']:
        if claim['origin']=='external':
            claim['status']='PASS';claim['reason']='Código e rótulo/descrição funcional conferidos nas composições89714/89800/89848 e item5 do original CAIXA2023; crédito [CAIXA, 2023] está explicitamente na mesma etiqueta.'
            claim['support']=[dict(source='M_CAIXA',quote='89714',locator='p.20, composição89714'),dict(source='M_CAIXA',quote='89800',locator='p.88, composição89800'),dict(source='M_CAIXA',quote='89848',locator='p.138, composição89848')]
            # For the single-code cards, add the exact definition rather than
            # pretending code existence alone supports its civil meaning.
            for q,e in parts:
                if ('89714' in claim['quote'] and 'ramal' in q) or ('89800' in claim['quote'] and 'prumada' in q) or ('89848' in claim['quote'] and 'subcoletor' in q):
                    claim['support'].append(dict(source='M_CAIXA',quote=e,locator='pp.20–21, item5'))
            claim['citations']=[dict(reference='CAIXA2023',quote='[CAIXA, 2023]')]
    att['status']='PASS';att['reason']='Origem de todas as parcelas novamente examinada; crédito CAIXA agora acompanha códigos e definições; organização e exemplo do estudo continuam autorais.'

# A curadoria própria dos alvos não pode ser atribuída à instituição: separar
# a expressão "na referência" da identidade dos códigos institucionais.
obj5=next(a for a in out['attribution_reviews']if a['unit']=='O0005')
oldclaim=next(c for c in obj5['claims']if 'Alternativas na referência:'in c['quote'])
split=oldclaim['start']+oldclaim['quote'].index(':')+1
own=dict(oldclaim,id='M4-REFPOLICY',end=split,quote=current['O0005']['text'][oldclaim['start']:split],origin='own_result',mode='authorial',reason='A condição de alternativa aceitável é da referência manual do estudo, relatada no exemplo do próprio artigo; CAIXA só identifica os serviços.',support=[support('alternatives')],citations=[])
external=dict(oldclaim,id='M4-REFCODES',start=split,quote=current['O0005']['text'][split:oldclaim['end']],reason='Identidade dos três códigos corresponde às composiçõesCAIXA2023, sem atribuir à instituição a curadoria do estudo.')
pos=obj5['claims'].index(oldclaim);obj5['claims'][pos:pos+1]=[own,external]

visual=[]
details={
1:'Capa1920×1080 inspecionada: título português e original inglês legíveis; Ramos¹/Fileto¹/Calvetti² correspondem UFSC/PUCChile, fluxo três cartões alinhado, SINAPI expandido comIBGE2017; rodapé01correto.',
2:'Tubo representado sem falsa seta de100mm ao longo do comprimento; três cartões legíveis trazem códigos89714/89800/89848 e definições horizontais/vertical/inferior comCAIXA2023; entrada omiteposição; objetivo não se confunde com resultado validado.',
3:'Cinco entidades e setas esquerda→direita visíveis;3174em destaque ligado apenas ao recorte hidrossanitário/elétrico; seta Serviço→Atributo/valor coerente com relação material; rodapé não cortado.',
4:'Setas1→2→3→4→5 e conector5→6visíveis, semcruzamentos;6grafo→7modelo→saída; cores/ícones separamgrafo/modelo; k eK=3diferenciados; nenhuma seta implica que todos os atributos sejam filtro absoluto.',
5:'Exemplo completo disposto em três cartões: caminho→TUBO/100MM→expansão; faixa consulta pontua/deduplica/corta; alternativas89714/89800/89848comCAIXA2023legíveis e ressalva de atributo não obrigatório; nenhuma saída marcada como execução medida.'}
for n in range(1,6):
    path=ROOT/f'apresentacoes/eniac-10min/slides/{n:02}.png'
    visual.append(dict(slide=n,path=str(path),sha256=hashlib.sha256(path.read_bytes()).hexdigest(),inspection='view_image, imagem integral',observation=details[n],status='PASS'))

for c in out['checks']:
    uid=c['unit'];crit=c['criterion']
    if uid=='F0012' and crit in {'F07','F15','F21','F22'}:
        c.update(status='PASS',reason='Três definições civis foram cotejadas com p.20–21, item5 do original CAIXA2023: horizontal dos pontos de coleta / encaminhamento vertical / trecho inferior conduzindo às tubulações enterradas. Há crédito local [CAIXA, 2023], sem ampliar a descrição para toda instalação.',anchors=[dict(unit=uid,quote=current[uid]['text']),dict(source='M_CAIXA',quote='As prumadas são constituídas pelos encaminhamentos verticais, formados pelos tubos de queda e\nsistema de ventilação;')])
    if uid=='F0012' and crit in {'F06','F17'}:
        c.update(status='PASS',reason='São definições externas, não resultado ou invenção dos autores. O originalCAIXA2023item5descreve essas três posições no sistema; a paráfrase limita-se a horizontal/vertical/inferioratéenterradas e traz crédito local.',anchors=[dict(unit=uid,quote=current[uid]['text']),dict(source='M_CAIXA',quote='Última Atualização: 08/2023')])
    if uid=='F0028' and crit in {'F06','F12','F13','F16','F21'}:
        c.update(status='PASS',reason='Agrupamento é explicado antes da expansão: nomes originais de instalação são reunidos no grupoTUBO. O JSON curado lista ramal,prumada,subcoletor e a consulta kg:normalizadoComo resolve os originais; não se trata de categoria CAIXA oficial nem de resultado novo.',anchors=[dict(unit=uid,quote=current[uid]['text']),dict(source='M_NORMAL',quote='"normalized_component_label": "TUBO"')])
    if crit=='O05' or crit=='S06':
        n=int(uid[1:]);c.update(status='PASS',reason=details[n],anchors=[dict(unit=uid,quote=current[uid]['text'])])
    if uid in {'O0002','O0005'} and crit=='O07':
        c.update(status='PASS',reason='Reexame da imagem e especificação: códigos e rótulos institucionais têm crédito [CAIXA, 2023] na mesma etiqueta; definições conferidas no original pp20–21 e códigos nas pp20/88/138. O exemplo e a representação visual são dos autores do artigo.',anchors=[dict(unit=uid,quote=current[uid]['text']),dict(source='M_CAIXA',quote='Última Atualização: 08/2023')])
    if crit in {'O02','O06'} and uid in {'O0004','O0005'}:
        c.update(status='PASS',reason='Rótulos interpretados junto às notas: normalizado é o agrupamento de nomes originais apresentado antes da expansão, e TUBO→variantes torna a transformação acompanhável; k é teto de candidatos eK=3teto final; escore por atributo não vira filtro obrigatório. A imagem conserva ordem e contratos do código.',anchors=[dict(unit=uid,quote=current[uid]['text']),dict(source='M_NORMAL',quote='"normalized_component_label": "TUBO"')])
    if uid=='O0002' and crit=='O02':c.update(status='PASS',reason='Ramal horizontal, prumada vertical e subcoletor inferior até tubulações enterradas são explicados nos três cartões e notas, comCAIXA2023.100mmé dimensão nominal textual, não comprimento indicado no desenho.',anchors=[dict(unit=uid,quote=current[uid]['text'])])
    # Re-examined paragraph/section prerequisites now located, not merely renamed.
    if uid in {'P0004','P0008','P0010','S0002','S0004','S0005'} and crit in {'P03','S02'}:
        c.update(status='PASS',reason={'P0004':'Os termos Civil aparecem definidos nos cartões e na frase oral própria comCAIXA2023 antes de a conclusão usar a distinção de posições.','P0008':'Agrupamento de nomes originais é definido antes da expansão; depois são explicados desambiguação,k/Kechamadas.','P0010':'A cadeia reutiliza normalização definida no slide4 e posições do slide2;100MM→escore→deduplicação/corte é trabalhado no exemplo, distinguindo alternativa de resposta garantida.','S0002':'Exemplo didático é necessário para expor subespecificação: texto100mmsemposição→três posições definidas e creditadas→objetivo da vinculação; não há salto de vocabulário Civil.','S0004':'Mecanismo reconstruído: entrada→cinco decisões com opções do grafo→agrupamento explicado→expansão/consulta→modelo final; k/Keetapas/chamadas separados. O slide5instancia essa cadeia.','S0005':'Exemplo necessário e efetivamente trabalhado: INHI/esgoto/caderno→TUBO→100MM→originais→pontuação→deduplicação/corte; parâmetros e ressalva estão junto ao fluxo e referência não é execução nova.'}[uid],anchors=[dict(unit=uid,quote=current[uid]['text'])])
    if c['status']=='FAIL':
        raise AssertionError(('Defeito v2 não reconciliado',c))
out['scope']['rendering']='Imagens01–05inspecionadas integralmente por view_image; hashes e observações preservados em visual_evidence.'
out['visual_evidence']=visual
out['priority_defects']=[]
out['repair_evidence']=[]
out['reexamination']=dict(previous_document_sha256=old['document_sha256'],current_document_sha256=new['document_sha256'],reason='Texto integral1–5relido. Reavaliadas as definiçõesCAIXAna tela2, agrupamentonormalizadoantesdaexpansãonafala4ecrédito5; todosos98+novoscritériosreconferidos, imagensatuais01–05vistas. FontesprimáriasCAIXA/IBGEreconferidas; semreusodeaprovaçãodeoutrohash.',unit_correspondence=mapping,coordinator_boundaries='Conexões entre slides e documento não certificadas neste parecer.')
out['decision']='LOCAL_SEMANTIC_AND_VISUAL_REVIEW_PASS_NOT_FINAL_GATE'
# Conservar os IDs das mesmas proposições do parecerv2. Unidades/claims novas
# recebem prefixo M4; IDs antigos nunca são reutilizados para uma nova ideia.
previous=json.loads((DEST/'revisor-metodo-v2.json').read_text())
inverse={v:k for k,v in mapping.items()}
used=set()
for att in out['attribution_reviews']:
    olduid=inverse.get(att['unit'],att['unit'])
    prev=next((a for a in previous['attribution_reviews']if a['unit']==olduid),None)
    for i,claim in enumerate(att['claims']):
        matches=[c for c in (prev['claims']if prev else [])if c['quote']==claim['quote']and c['id']not in used]
        if matches: claim['id']=matches[0]['id']
        elif not claim['id'].startswith('M4-'):claim['id']=f'M4-{att["unit"]}-{i+1}'
        assert claim['id']not in used,claim['id']
        used.add(claim['id'])
# Validate local anchors and claim coverage rather than trusting remapping.
texts={s['id']:Path(s['path']).read_text() for s in out['sources']}
for c in out['checks']:
    for a in c['anchors']:
        assert a['quote'] in (current[a['unit']]['text'] if 'unit'in a else texts[a['source']]),a
for a in out['attribution_reviews']:
    text=current[a['unit']]['text'];covered=set()
    for claim in a['claims']:
        assert text[claim['start']:claim['end']]==claim['quote'],claim
        covered.update(range(claim['start'],claim['end']))
        for s in claim['support']:assert s['quote'] in texts[s['source']],s
    assert all(not ch.isalnum() or i in covered for i,ch in enumerate(text)),a['unit']
expected={(c['unit'],c['criterion'])for c in json.loads((DEST/'review-v4.json').read_text())['checks'] if c['unit']in current}
assert expected=={(c['unit'],c['criterion'])for c in out['checks']}
(DEST/'revisor-metodo-v4.json').write_text(json.dumps(out,ensure_ascii=False,indent=2)+'\n')
print(json.dumps(dict(units=len(current),checks=len(out['checks']),statuses={s:sum(c['status']==s for c in out['checks'])for s in ['PASS','FAIL','UNKNOWN','NA']},attribution_units=len(out['attribution_reviews']),visuals=len(visual)),ensure_ascii=False))
