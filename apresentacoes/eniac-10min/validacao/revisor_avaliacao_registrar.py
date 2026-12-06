"""Registro independente da leitura semântica de S6–S9, versão congelada v2.

Somente formata julgamentos examinados; não executa o gate nem aprova imagens.
"""
import hashlib
import json
from pathlib import Path

ROOT = Path('/home/rrdls/eqm-code-renato-ramos')
DEST = ROOT / 'apresentacoes/eniac-10min/validacao'
manifest = json.loads((DEST/'manifest-v2.json').read_text())
assert manifest['document_sha256'] == '7c26c203e1e1ee7d6e872ad9bc6436cc68def416cb52be7494bdd97d1a9fe971'
catalog = json.loads((ROOT/'.agents/skills/write-scientific-text/references/criteria.json').read_text())['criteria']
all_units = {u['id']:u for u in manifest['units']}
sections = [all_units[f'S000{i}'] for i in range(6,10)]
units = [u for u in manifest['units'] if any(s['start'] <= u['start'] and u['end'] <= s['end'] for s in sections)]
units = [u for u in units if u['kind'] != 'transition' or (all_units[u['source']] in units and all_units[u['target']] in units)]

paths = {
 'AP':'artefatos-artigo/template-latex/sbc-template.tex',
 'A6':'dissertacao-nova-versao-template-ufsc/textos/avaliacao-experimental.tex',
 'A7':'dissertacao-nova-versao-template-ufsc/textos/resultados-discussao.tex',
 'AE':'src/evaluation_kg/evaluator.py',
 'AQ':'src/sinapi/qdrant_simple.py',
 'AB':'src/semantic_baseline/pipeline.py',
 'AK':'src/chain_kg/pipeline.py',
 'AR':'dissertacao-nova-versao-template-ufsc/validacao/avaliacao-experimental/fontes/qdrant-hibrida.txt',
 'AF':'dissertacao-nova-versao-template-ufsc/validacao/fundamentacao-mecanismos/fontes/fastembed.txt',
 'AM':'dissertacao-nova-versao-template-ufsc/validacao/fundamentacao-mecanismos/fontes/fastembed-metadata.txt',
 'AW':'dissertacao-nova-versao-template-ufsc/validacao/fundamentacao-mecanismos/fontes/qwen.txt',
 'AL':'dissertacao-nova-versao-template-ufsc/validacao/avaliacao-experimental-mecanismos/fontes/hibrida-langchain-qdrant110-extensao-v6.txt',
}
texts={k:(ROOT/p).read_text() for k,p in paths.items()}
sources=[{'id':k,'path':str(ROOT/p),'sha256':hashlib.sha256((ROOT/p).read_bytes()).hexdigest(),'role':'metadata' if k=='AM' else 'evidence'} for k,p in paths.items()]
def ev(source, quote, locator='trecho conferido diretamente'):
 assert quote in texts[source], (source,quote)
 return {'source':source,'quote':quote,'locator':locator}
TABLE=ev('AP','\\texttt{gemini-3.1-flash-lite} & 15 & 96.61 & 82.49 & 14.12 & 97.46 & 83.05', 'Tabela 1')
MET=ev('AE','if any(disambiguation_hit(gold_code, list(pred_codes)) for gold_code in gold_codes):','evaluate_chunk, Hit@K')
NEST=ev('A7','Nos registros examinados, nenhum acerto final ocorre sem que um código aceitável esteja na lista, e nenhum código final está fora da lista fornecida','seção recuperação')
COST=ev('A7','com médias de 6,31 e 6,35 chamadas por descrição','seção consumo')
SHARE=ev('AK','variant_token_usage_collector = _clone_token_usage_collector(\n                prefix_token_usage_collector\n            )','loop das variantes de k')
RRF=ev('AR','RRF considers the positions of results within each query and boosts those that appear closer to the top in multiple sets of results.','Reciprocal Rank Fusion')
BM=ev('AF','Implements traditional BM25 in a form of sparse embeddings.\n    Uses a count of tokens in the document to evaluate the importance of the token.','Bm25 docstring, v0.8.0')
DENSE=ev('AW','The final embedding is derived from the hidden state of the last layer corresponding to this [EOS] token.','Embedding Models')

# Observações particulares: conteúdo, delimitação/medida, dependência recuperável,
# procedência, condições semânticas aplicáveis. Não são decisões pelo nome do critério.
facts={
'H0006':('Comparação de implementações completas nas entradas comuns','354 entradas positivas; não ablação causal','métodos definidos em S4–S5; híbrido em O6',[ev('A6','A comparação considera os métodos completos; o delineamento não isola experimentalmente a contribuição de cada etapa da proposta.')],'comp'),
'F0040':('Base de avaliação 354, três projetos e recorte de 3174 serviços','354 descreve entradas, 3174 serviços, não catálogo integral','referência não vazia definida pelo código aceitável',[ev('AP','the dataset contained 683 unique descriptions.'),ev('A6','O grafo local conferido contém 9.888 serviços, dos quais 3.174 pertencem ao recorte: 2.343 em INHI e 831 em INEL.')],'num'),
'F0041':('Entradas comuns aos métodos vêm de três agrupamentos públicos','354 descrições elegíveis; não 401 associações de origem','elegíveis significa referência não vazia no subtítulo',[ev('AP','Both approaches use the same input descriptions, SINAPI service set, installation scope, candidate-list size')],'num'),
'F0042':('Comparador recupera diretamente, sem escolhas intermediárias','troca de mecanismo de recuperação, não equivalência dos contextos','busca híbrida é decomposta na frase seguinte',[ev('AB','mode=retrieval_mode,'),ev('AP','replaces staged symbolic interpretation with direct retrieval.')],'method'),
'F0043':('Codificação densa e ponderação lexical BM25 são duas operações distintas','definições emprestadas; Qdrant Hybrid não explicita BM25','texto→vetor e termos→pesos são apresentados antes da fusão',[DENSE,BM],'external method'),
'F0044':('RRF reúne posições das duas recuperações antes do modelo','fusão por postos, não soma bruta dos scores','sigla expandida Reciprocal Rank Fusion na própria unidade',[RRF,ev('AL','query=hybrid_fusion or models.FusionQuery(fusion=models.Fusion.RRF),')],'external method'),
'F0045':('Duas famílias de modelo cruzadas com três limites de candidatos','k=5,10,15; seis pares de comparação entre métodos','nomes dos dois modelos estão em O6',[ev('AP','candidate-list sizes \\(k \\in \\{5,10,15\\}\\)') if '\\(k \\in \\{5,10,15\\}\\)' in texts['AP'] else TABLE],'num method'),
'F0046':('Hit@3 exige interseção não vazia entre códigos finais e referência','até três saídas; um alvo basta; não correção integral','indicador definido na frase, K=3 já em S4',[MET],'metric method num'),
'F0047':('Contextos e pós-validação diferentes impedem interpretação causal isolada','comparação completa; não afirma ausência de efeito do grafo','diferenças específicas estão em C6 e código AB versus AK',[ev('A6','O contexto final não é idêntico entre as estratégias.'),ev('AB','if not code or code in seen or code not in by_code:')],'comp causal absence'),
'H0007':('Proposta tem Hit@3 agregado maior nos seis pares','modelo e k comuns em cada par; universo N354','Hit@3 definido em S6',[TABLE],'metric comp num'),
'F0048':('Extremos das seis diferenças são 10,73 e32,77pp','pontos percentuais, não porcentagem relativa;N354','mesma métrica Hit@3 dos seis pares',[TABLE,ev('AP','with gains from 10.73 to 32.77 percentage points.')],'metric comp num'),
'F0049':('Dois gráficos representam todos os seis pares','mesma base N354 em cada condição, não todas as populações','gráficos previstos em O7; presença final depende de render',[TABLE],'metric num visual'),
'F0050':('Legenda atribui azul ao híbrido e turquesa ao grafo','codificação visual planejada; ainda sem inspeção de imagens','dois métodos já definidos em S4 e S6',[],'visual'),
'F0051':('Seis ganhos descritivos positivos de Hit@3','10,73–32,77pp no conjunto, não ganho por entrada','proposta e comparador retomados dos gráficos',[TABLE,ev('AP','with gains from 10.73 to 32.77 percentage points.')],'metric comp num'),
'F0052':('Hit@3 híbrido aumenta de k5 para10 para15 em ambos modelos','afirmação descritiva dessas três condições, não lei causal','lista de candidatos e k definidos S4/S6',[TABLE,ev('AP','\\texttt{gpt-5.4-nano} & 5  & 86.72 & 61.86 & 24.86 & 87.01 & 62.71')],'metric comp num'),
'F0053':('Maior Hit@3 proposto é Gemini15:96,61 contra82,49','melhor = máximo entre seis condições da proposta,N354','Gemini recupera nome completo de O6/O7',[TABLE],'metric comp num'),
'F0054':('Resultados descritivos não demonstram significância nem domínio individual','não afirma ausência de significância real; teste não foi aplicado','conjunto refere-se às354 descrições desta avaliação',[ev('A7','As diferenças são descritivas dos registros e das condições examinados, sem interpretação de significância estatística ou extrapolação populacional.')],'metric comp uncertainty absence'),
'H0008':('Ter um código aceitável candidato não implica selecioná-lo','necessidade funcional da escolha final, ilustrada por três perdas','recuperar e escolher diferem conforme S4',[NEST],'metric method absence'),
'F0055':('Recorte diagnóstico é Gemini15 com354 entradas','melhor refere-se ao máximo96,61 de S7','k=15 candidatos, não15saídas',[TABLE],'metric comp num'),
'F0056':('Diagnóstico separa disponibilidade de alvo e escolha final','são dois indicadores definidos, não ablação causal','recuperação antecede seleção no fluxo S4',[MET,NEST],'metric method'),
'F0057':('345 de354 têm algum alvo entre candidatos Gemini15','máximo15 candidatos, não lista obrigatoriamente completa','melhor condição remete a subtítulo S8 e S7',[ev('A7','a proposta oferece uma alternativa aceitável em 345 descrições e seleciona alguma alternativa aceitável em 342.')],'metric comp num'),
'F0058':('Candidate Recall do artigo usa existência, não cobertura integral dos alvos','algum alvo basta para indicador1; universo354','nome operacional explicado aqui e O8',[ev('AP','which equals 1 when at least one valid target SINAPI code appears in the candidate list passed to LLM Disambiguation, and 0 otherwise.')],'metric method absence'),
'F0059':('342 de354 conservam acerto final na mesma condição','conservam é autorizado pelo aninhamento observado, não só totais','mesma condição Gemini15 e mesmo padrão de referência',[NEST,TABLE],'metric num'),
'F0060':('345 acertos candidatos menos342 finais deixam três perdas finais','nenhum acerto final surge sem alvo; subtração identificável','Portanto retoma contagens no mesmo universo',[NEST,ev('A7','As três perdas posteriores correspondem à diferença de 0,85 ponto percentual')],'metric num inference'),
'F0061':('Separar indicadores localiza perdas sem garantir resposta correta','localizar = etapa entre candidatos e saída, não causa interna do LLM','essa distinção retoma disponibilidade versus seleção',[NEST,MET],'metric absence inference'),
'F0062':('As medidas existenciais não garantem correção integral de saídas','contraexemplo: um código aceitável e dois incorretos passa Hit@3','dois indicadores são Candidate Recall e Hit@3 de O8',[MET,ev('A6','a seleção com um código aceitável e outros inadequados pode satisfazer Hit@3')],'metric absence inference'),
'H0009':('Hit@3 maior acompanhou maior consumo atribuído','acompanhamento descritivo, não relação causal demonstrada','ganho retoma S7; consumo explicado nesta seção',[COST,TABLE],'comp num'),
'F0063':('Contadores por descrição não são dinheiro nem latência','não existe conversão por preços nem comparação temporal homogênea','indicadores detalhados em O9:tokens e chamadas',[ev('A7','Também não se convertem tokens em custo monetário: não foi definido um protocolo de preços, cobrança e data para essa análise.')],'method absence'),
'F0064':('Há contrapartida operacional aos ganhos de Hit@3','de graça é metáfora explicitamente limitada a recursos, não cobrança','unidades concretas vêm nas duas frases seguintes',[COST],'comp'),
'F0065':('Razão das médias de tokens vai de2,49a5,66','divisão grafo/híbrido no mesmo modelo/k,N354; sem somar variantes','comparador retoma método híbrido S6',[ev('A7','GPT-5.4 nano & 15 & 17.437,27 & 7.012,95 & 2,49'),ev('A7','Gemini 3.1 Flash Lite & 5 & 16.113,08 & 2.849,10 & 5,66')],'metric comp num'),
'F0066':('Chamadas atribuídas médias aproximam6,3contra1','2234/354=6,31 e2248/354=6,35; arredondamento oral coerente','chamadas por descrição não número fixo de sete etapas',[COST,ev('A7','A abordagem híbrida registra uma chamada de desambiguação por descrição')],'metric comp num'),
'F0067':('Contadores não medem dinheiro/latência e prefixo é copiado por k','somar variantes contaria prefixo duas vezes; não independência física','esses contadores retoma tokens/chamadas;prefixo referido no objeto',[SHARE,ev('A7','não são uma medição do total físico de requisições da execução conjunta.')],'method absence'),
'F0068':('Validade limitada a duas classes e354 referências positivas','não avalia rejeição de329 vazias; não generaliza ao SINAPI todo','classes já explicitadas S3/O9; não vazia em S6',[ev('A6','as outras 329 apresentam a lista de itens de referência vazia.'),ev('A6','não fornece, por esse protocolo, uma medida da identificação correta de casos fora do catálogo')],'metric num absence'),
'F0069':('Sem repetições independentes ou concordância documentada','ausência documental delimitada; não incapacidade de produzir concordância','anotadores refere-se ao padrão de referência do estudo',[ev('A7','Cada condição conserva uma previsão por descrição, sem protocolo de repetições independentes que quantifique variabilidade.'),ev('A6','Os materiais preservados não documentam um protocolo de revisão por outro profissional nem medidas de concordância entre anotadores;')],'absence uncertainty'),
}

def anchor(u): return {'unit':u['id'],'quote':u['text']}
checks=[]; attrs=[]
fchecks={
'F01':lambda f:f'Inventário atômico: {f[0]}; alcance: {f[1]}.',
'F02':lambda f:f'Reformulação sem acrescentar agente ou objeto: {f[0]}.',
'F03':lambda f:f'Interpretação operacional, sem adjetivo autossuficiente: {f[1]}.',
'F04':lambda f:f'Antecedentes e elipses recuperados: {f[2]}.',
'F05':lambda f:f'Domínio e negações conferidos: {f[1]}.',
'F06':lambda f:f'Confronto com evidência localizada: {f[0]}; {f[1]}.',
'F07':lambda f:f'Empréstimo externo confrontado com a fonte citada: {f[0]}.',
'F08':lambda f:f'Não isolamento causal declarado para {f[0]}; contexto e pós-validação diferem.',
'F09':lambda f:f'Unidade/base e arredondamento: {f[1]}.',
'F10':lambda f:f'Comparação reconstruída: {f[0]}; condição {f[1]}.',
'F11':lambda f:f'Força da conclusão limitada: {f[1]}.',
'F12':lambda f:f'Dependências terminológicas disponíveis: {f[2]}.',
'F13':lambda f:f'Não exige regra privada de Engenharia Civil: {f[2]}; códigos aceitáveis são os da referência.',
'F14':lambda f:f'A estrutura separa objeto e qualificação: {f[0]}; {f[1]}.',
'F15':lambda f:f'Paráfrase operacional da fonte externa, sem transcrição não delimitada: {f[0]}.',
'F16':lambda f:f'Reconstrução no nível da exposição oral: {f[0]}; entrada/operação/saída {f[2]}; limites {f[1]}.',
'F17':lambda f:f'Estatuto preservado: {f[0]}; não é experimento novo nem capacidade geral.',
'F18':lambda f:f'Leitura pt-BR de «{f[0]}»: concordância, acentos e paralelismo preservam a interpretação descrita.',
'F19':lambda f:f'Medida interpretada conforme avaliador: {f[0]}; {f[1]}.',
'F20':lambda f:f'Negação delimitada, não prova universal de inexistência: {f[1]}.',
'F21':lambda f:f'Origem e subdivisões registradas em attribution_reviews: {f[0]}.',
'F22':lambda f:f'Conteúdo externo cotejado diretamente: {f[0]}; {f[1]}.',
}
conditional={'F07':'external','F08':'causal','F09':'num','F10':'comp','F11':'uncertainty','F15':'external','F16':'method','F19':'metric','F20':'absence','F22':'external'}
for u in units:
 if u['kind'] not in ('sentence','heading'): continue
 f=facts[u['id']]; flags=f[4].split(); aids=[anchor(u)]+[{k:v for k,v in e.items() if k!='locator'} for e in f[3]]
 for c in [x for x in catalog if u['kind'] in x['scopes']]:
  cid=c['id']; status='PASS'; reason=fchecks[cid](f)
  if cid in conditional and conditional[cid] not in flags:
   status='NA'; reason=f'Nesta unidade, «{f[0]}», não há '+{'F07':'proposição de terceiros','F08':'atribuição ou negação de causalidade','F09':'quantidade ou estimativa numérica','F10':'comparação de desempenho ou equivalência','F11':'inferência estatística ou estimativa de incerteza','F15':'empréstimo externo identificável','F16':'descrição material de transformação','F19':'medida de sucesso utilizada','F20':'alegação de ausência/equivalência','F22':'material de terceiros'}[cid]+'.'
  if u['id']=='F0043' and cid in ('F07','F15','F21','F22'):
   status='FAIL';reason='A citação [Qdrant, s.d.] aponta para Hybrid and Multi-Stage Queries, que não contém BM25 nem explica texto→vetor; dividir crédito entre primários de embeddings/BM25 e manter Qdrant para RRF. Fontes AF/AW consultadas demonstram mecanismo, mas não corrigem a citação visível da versão v2.'
  if 'visual' in flags and cid in ('F06','F17'):
   status='UNKNOWN';reason=f'{f[0]} requer imagem atual; conteúdo especifica cores e séries, porém ainda não há render conferido neste parecer.'
  checks.append({'unit':u['id'],'criterion':cid,'status':status,'reason':reason,'anchors':aids})
 # Divisões de unidades mistas preservam todas as proposições e offsets.
 text=u['text']; delimiters={
 'F0040':[' · '], 'F0043':['; '], 'F0047':[': ', ', então '],
 'F0048':[' · '], 'F0050':['; '], 'F0053':[': ', ', contra '],
 'F0054':[', não '], 'F0055':[' · '], 'F0058':[': ', ', não '],
 'F0063':[' · '], 'F0067':[', e '], 'F0068':[': ', ', a avaliação ', ' e não '], 'F0069':[' nem ']
 }.get(u['id'],[])
 cuts={0,len(text)}
 for delim in delimiters:
  at=text.find(delim)
  if at>=0:cuts.add(at+len(delim))
 cuts=sorted(cuts);claims=[]
 for j,(a,b) in enumerate(zip(cuts,cuts[1:]),1):
  origin='external' if 'external' in flags else 'own_inference' if 'inference' in flags or 'absence' in flags else 'organizational' if not f[3] else 'own_method' if 'method' in flags else 'own_result'
  claims.append({'id':f'A-{u["id"]}-{j:02d}','start':a,'end':b,'quote':text[a:b],'origin':origin,'mode':'paraphrase' if origin=='external' else 'label' if origin=='organizational' else 'authorial','status':'FAIL' if u['id']=='F0043' else 'UNKNOWN' if 'visual' in flags else 'PASS','reason':f'{f[0]}; {f[1]}.','support':f[3], 'citations':[{'reference':'AR-QDRANT','quote':'[Qdrant, s.d.]'}] if origin=='external' else []})
 attrs.append({'unit':u['id'],'unit_sha256':hashlib.sha256(text.encode()).hexdigest(),'status':'FAIL' if u['id']=='F0043' else 'UNKNOWN' if 'visual' in flags else 'PASS','reason':f[0]+'; decomposição completa, ressalvas não eliminadas.','claims':claims})

section_obs={
6:('compara desenho, comparador, fatores e regra existencial antes dos números','O6 decompõe denso/texto→vetor, lexical/termos→pesos e fusão/posições; a citação BM25 incorreta bloqueia atribuição, não os números próprios','k candidatos versus K3 saída e igualdade de entradas, não identidade de validações'),
7:('mostra todos os seis pares, extremos e melhor condição, sem selecionar pares convenientes','todas as taxas de O7 coincidem com Tabela1; escala0–100 prevista e cores exigem render','mesmo N354 e mesmos modelos/k; limita alcance a comparação descritiva'),
8:('separa disponibilidade de alvo e escolha final na condição Gemini15','345/354=97,46 e342/354=96,61; aninhamento observado confirma três perdas; um código aceitável basta em ambos indicadores','mesma condição e mesmos354; não é comparação de todas as saídas corretas'),
9:('coloca contrapartida operacional e restrições de validade ao lado do ganho','razões2,49–5,66 e chamadas6,31/6,35/1 confrontadas; prefixo copiado impede soma física; não dinheiro/latência','duas classes,354positivas,329nãoavaliadas; ausência documental de concordância/repetições'),
}
for u in units:
 if u['kind'] in ('sentence','heading'):continue
 sn=next(i for i,s in zip(range(6,10),sections) if s['start']<=u['start'] and u['end']<=s['end'])
 so=section_obs[sn]; aids=[anchor(u)]; support=[TABLE] if sn==7 else [NEST,MET,TABLE] if sn==8 else [COST,SHARE] if sn==9 else [MET,RRF,BM]
 if u['kind']=='transition':aids=[anchor(all_units[u['source']]),anchor(all_units[u['target']])]
 for c in [c for c in catalog if u['kind'] in c['scopes']]:
  cid=c['id'];status='PASS'
  reasons={
 'P01':f'Função local: {so[0]}; cada frase é dado, mecanismo ou ressalva desse movimento.',
 'P02':f'Cadeia examinada: {so[1]}; não precisa premissa causal adicional.',
 'P03':f'Ordem das dependências: {so[2]}; preparação está no subtítulo/objeto antes da nota interpretativa.',
 'P04':f'Retomadas têm função: {so[2]}; os valores abreviados da tela são interpretados na fala, não nova amostra.',
 'P05':f'Sob o título S{sn}, o parágrafo {so[0]}; não introduz mecanismo de outra pesquisa.',
 'P06':f'Alcance das condições localizado: {so[2]}; citação RRF em sua própria frase e ressalvas no mesmo slide.',
 'P07':f'Universo/estatuto mantido: {so[2]}.',
 'T01':f'Conexão entre as duas âncoras é especificação/continuação do movimento: {so[0]}.',
 'T02':f'Conectivo lido entre as duas âncoras não transforma descrição em causalidade; cadeia local: {so[1]}.',
 'T03':f'Referentes nos dois lados conservam identidade: {so[2]}; não há troca de métrica por sinônimo.',
 'T04':f'Condições na fronteira preservadas: {so[2]}; limitações não viram resultado positivo.',
 'T05':f'Avanço local pertinente: {so[0]}; segunda âncora especifica dado, operação ou limite da primeira.',
 'S01':f'Título e conteúdo correspondem: seção {so[0]}.',
 'S02':f'Reconstrução e exemplo examinados: {so[1]}. Para S6 bastam ramos entrada→representação→ranking→fusão→modelo, público computação/IA e exemplo da proposta S5; cálculo RRF completo não é central ao argumento de dez minutos. S7–S9 usam contagens/razões explícitas como exemplos quantitativos.',
 'S03':f'Produto local: {so[0]}; condições entregues: {so[2]}.',
 'S04':f'Dados versus interpretação distinguidos: {so[1]}; nenhuma significância/ablação afirmada.',
 'S05':'Não há revisão/comparação com estudos anteriores: apenas implementações do próprio estudo.',
 'S06':f'Objeto O{sn} é necessário à função: {so[0]}; números e mecanismo: {so[1]}; render ainda delegado.',
 'S07':f'Não é síntese final do documento; S{sn} apresenta avaliação/resultado/diagnóstico/limites locais.',
 'S08':f'Aplicam-se contrato de dez minutos e tela sintética com notas: {so[0]}; não foi imposta norma externa.',
 'O01':f'O objeto permite verificar visualmente que a seção {so[0]}.',
 'O02':f'Rótulos e bases definidos: {so[2]}; explicação quantitativa: {so[1]}.',
 'O03':f'Proveniência confrontada: {so[1]}; não são valores simulados nem novas inferências.',
 'O04':f'Operações examinadas: {so[1]}; escala0–100 prevista em O7, efetivação requer render.',
 'O05':'UNKNOWN: ainda não há imagem atual inspecionada; JSON e códigos de cor não provam legibilidade ou disposição.',
 'O06':f'Contrato computacional: {so[1]}; operações são as consultadas no código/documentação, sem garantia de compatibilidade por simples recuperação.',
 'O07':f'Origem da representação autoral e dados próprios: {so[1]}; fontes do próprio artigo localizadas no campo source.',
 }
  reason=reasons[cid]
  if cid in ('S05','S07'):status='NA'
  if cid=='S04' and sn==6:status='NA';reason='S6 apresenta desenho e comparador; não traz resultados nem discussão de achados.'
  if cid=='O05':status='UNKNOWN'
  if cid=='O06' and sn!=6:status='NA';reason=f'O{sn} contém indicadores, valores e limites, não algoritmo, consulta ou transformação executável.'
  if cid=='O07' and sn==6:status='FAIL';reason='BM25 e texto→vetor são material externo; o crédito Qdrant Hybrid não sustenta a definição BM25. AF/AW apoiam a operação, mas precisam referência/citação própria no objeto v3.'
  if sn==6 and cid in ('P06','S02'):status='FAIL';reason+=' Atribuição lexical/densa ainda inadequada em F43/O6, conforme finding A-F01.'
  checks.append({'unit':u['id'],'criterion':cid,'status':status,'reason':reason,'anchors':aids+[{k:v for k,v in e.items() if k!='locator'} for e in support]})
 if u['kind']=='object':
  text=u['text'];claims=[];offset=0
  for idx,line in enumerate(text.splitlines(keepends=True),1):
   if any(c.isalnum() for c in line):
    external=sn==6 and any(x in line for x in ('Densa:','Lexical:','RRF ('))
    failing=external and 'RRF (' not in line
    claims.append({'id':f'A-{u["id"]}-{idx:02d}','start':offset,'end':offset+len(line),'quote':line,'origin':'external' if external else 'own_result' if sn in (7,8,9) else 'own_method','mode':'paraphrase' if external else 'authorial','status':'FAIL' if failing else 'PASS','reason':so[1] if not external else 'RRF sustentado em AR; denso/BM25 precisam substituir crédito inespecífico Qdrant por fontes próprias consultadas AW/AF.','support':[RRF] if external and not failing else [DENSE] if 'Densa:' in line else [BM] if 'Lexical:' in line else support,'citations':[{'reference':'AR-QDRANT','quote':'[Qdrant, s.d.]'}] if external else []})
   offset+=len(line)
  attrs.append({'unit':u['id'],'unit_sha256':hashlib.sha256(text.encode()).hexdigest(),'status':'FAIL' if sn==6 else 'PASS','reason':so[0]+'; conteúdo examinado linha a linha, interpretação visual O05 permanece pendente.','claims':claims})

riskobs={
'R0004':'Sempre limita-se à base comum N354 dos seis gráficos; não afirma resultado universal ou repetibilidade.',
'R0005':'Melhor = maior Hit@3 da proposta entre as seis condições,96,61 emGemini15; não menor consumo.',
'R0006':'Melhor condição retoma máximo de Hit@3 exibido no slide7; N354,k15explicitados.',
'R0007':'Melhor retoma Gemini15 do subtítulo;345é disponibilidade de alvo nessa condição, não máximo independente.',
'R0008':'Não recuperação de todos os alvos é negação correta de interpretação integral da métrica existencial.',
'R0009':'Não garante boa resposta limita suficiência da recuperação, conforme três perdas observadas.',
'R0010':'Não garante restringe leitura dos dois indicadores; um código aceitável não torna todos corretos.',
'R0011':'Todos os códigos é propriedade expressamente não demonstrada porHit@3/CandidateRecall;contraexemplo umaceitável+doiserrados.'
}
risks=[{'id':r['id'],'status':'PASS','reason':riskobs[r['id']],'anchors':[anchor(all_units[r['unit']])]} for r in manifest['risks'] if r['id'] in riskobs]
report={
 'reviewer':{'id':'/root/revisar_slides_avaliacao','kind':'agent','independence':'Não redigiu nem modificou conteúdo; revisão separada de S6–S9. Não equivale a revisão por pares.'},
 'document_sha256':manifest['document_sha256'],'protocol_sha256':manifest['protocol_sha256'],
 'scope':{'sections':['S0006','S0007','S0008','S0009'],'units':[u['id'] for u in units],'exclusions':'Transições entre slides, documento global e imagem final a cargo do coordenador. Nenhum fonteiro/experimento executado.'},
 'checks':checks,'attribution_reviews':attrs,'risk_reviews':risks,'sources':sources,
 'findings':[
 {'id':'A-F01','priority':'blocking','units':['F0043','O0006','P0012','S0006'],'defect':'Crédito de BM25/texto→vetor em Qdrant Hybrid não apoia as duas transformações específicas.','repair':'Adicionar primário de codificação textual e FastEmbed/BM25 com metadados e entrada bibliográfica; subdividir marcas no objeto e frase, mantendo RRF emQdrant.','sources':['AF','AM','AW','AR']},
 {'id':'A-V01','priority':'pending','units':['F0049','F0050','O0006','O0007','O0008','O0009'],'defect':'Render não inspecionado; cores/legibilidade/gráficos ainda não confirmados.','repair':'Coordenador revisar imagens atuais, eixo0–100, valores, contextoN354 e escalas.'},
 ],
 'semantic_notes':['Três perdas S8 são sustentadas por cruzamento individual de candidatos/saídas e ausência de acerto final sem alvo disponível, não apenas subtração agregada.','Não identifiquei divergência nos 24 valores principais Hit@3, extremos pp,345/342/354,razões2,49–5,66 e chamadas6,31/6,35/1.','Expressão descritiva de S7 não alega significância nem superioridade por descrição; S9 não converte tokens em dinheiro/latência.'],
 'references':[],
 'reference_handoff':'AR-QDRANT deve ligar à referência canônica Hybrid and Multi-Stage Queries. AF/AW são fontes primárias consultadas para diagnosticar/corrigir, não referências visíveis válidas emv2. Coordenador deve integrar metadados e créditos emv3.',
}
# Bundle separado logicamente no mesmo arquivo: os registros antigos são pistas de
# proveniência, não aprovação transferida. Conteúdo, identidade e hashes relidos.
old=json.loads((ROOT/'dissertacao-nova-versao-template-ufsc/validacao/fundamentacao-mecanismos/review-v26.json').read_text())
refs=[json.loads(json.dumps(r)) for r in old['references'] if r['id'] in ('R_QWEN','R_FEM')]
bundleids={'BIB','M_QWEN','E_QWEN','M_FEM','E_FEM'}
bundle_sources=[json.loads(json.dumps(s)) for s in old['sources'] if s['id'] in bundleids]
for s in bundle_sources:
 p=Path(s['path']); actual=hashlib.sha256(p.read_bytes()).hexdigest()
 assert actual==s['sha256'],s['id']
 if s['role']=='evidence':
  s['identity_check']['reason']='Identidade reconferida nesta revisão: título Qwen no HTML e registro arXiv v1/autores; módulo FastEmbed pelo URL raw e path da API oficial v0.8.0. Snapshot local primário consultado, sem nova consulta remota nem certificação do ambiente histórico.'
for r in refs:
 r['consulted_sources']=[s for s in r['consulted_sources'] if s in bundleids]
 r['verification']['reason']='Reconferidos diretamente metadados primários preservados e entrada bibliográfica: '+('Qwen v1 de 5 jun.2025,12autores na ordem original; há versão posteriorv3, não alegada como consultada.' if r['id']=='R_QWEN' else 'Qdrant mantém o módulo fastembed/sparse/bm25.py na tag0.8.0; sem data editorial declarada, s.d. Versão explicativa consultada, não dependência histórica comprovada.')
 r['publication_status']['reason']='Exame limitado ao snapshot primário versionado preservado: '+('o registro declara v1 e posteriorv3; nenhuma correção invalidante consta nesse snapshot. Não é busca atual exaustiva.' if r['id']=='R_QWEN' else 'API identifica tag0.8.0 e SHA do arquivo; não há aviso invalidante nessa representação. Não se afirma checagem atual de todos os issues nem estado histórico do experimento.')
 r['presentation_citation_key']='Qwen3-Embedding' if r['id']=='R_QWEN' else 'FastEmbed 0.8.0'
 for field in ('entry','verification','publication_status'):
  a=r[field] if field=='entry' else r[field]['anchor']
  s=next(s for s in bundle_sources if s['id']==a['source'])
  assert a['quote'] in Path(s['path']).read_text()
report['correction_bundle']={
 'purpose':'Fontes/refs reconferidas para nova versão; v2 continua reprovada nos créditos especificados.',
 'sources':bundle_sources,'references':refs,
 'suggested_object_labels':[
 'Densa: texto → vetor numérico → similaridade entre vetores [Qwen3-Embedding]',
 'Lexical: termos → pesos BM25 → ordenação por correspondência [FastEmbed 0.8.0]',
 'RRF (Reciprocal Rank Fusion): combina posições nas duas listas [Qdrant, s.d.]'],
 'suggested_sentence_replacement':'A parte densa transforma o texto em um vetor numérico e compara vetores [Qwen3-Embedding]. A parte lexical pondera correspondências de termos com BM25 [FastEmbed 0.8.0].',
 'visible_bibliography_additions':[
 'Qwen3-Embedding — Zhang, Yanzhao et al. Qwen3 Embedding: Advancing Text Embedding and Reranking Through Foundation Models. arXiv:2506.05176v1, 2025. https://arxiv.org/abs/2506.05176v1. Versão v1 consultada; existe versão posterior.',
 'FastEmbed 0.8.0 — Qdrant. fastembed/sparse/bm25.py. Código-fonte, tag v0.8.0, s.d. https://github.com/qdrant/fastembed/blob/v0.8.0/fastembed/sparse/bm25.py. Uso explicativo; não certifica versão histórica do experimento.'],
 'support':[DENSE,BM,RRF],
 'bounded_support':'O texto Qwen descreve obtenção do embedding e relevância por similaridade; o módulo FastEmbed explicita pesos por frequência/comprimento. Não se inferem valores efetivos de hyperparâmetros históricos nem estado completo do servidor.'}
(DEST/'revisor-avaliacao-v2.json').write_text(json.dumps(report,ensure_ascii=False,indent=2)+'\n')
print(json.dumps({'units':len(units),'checks':len(checks),'attributions':len(attrs),'risks':len(risks),'output':str(DEST/'revisor-avaliacao-v2.json')},ensure_ascii=False))
