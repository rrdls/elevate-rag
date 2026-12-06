"""Monta o parecer independente do conteúdo congelado v2; não aprova renderização."""
import hashlib
import json
from pathlib import Path

ROOT = Path('/home/rrdls/eqm-code-renato-ramos')
DEST = ROOT / 'apresentacoes/eniac-10min/validacao'
M = json.loads((DEST / 'manifest-v2.json').read_text())
R = json.loads((DEST / 'review-v2.json').read_text())
assert M['document_sha256'] == '7c26c203e1e1ee7d6e872ad9bc6436cc68def416cb52be7494bdd97d1a9fe971'
sections = [u for u in M['units'] if u['id'] in ['S0001','S0002','S0003','S0004','S0005']]
units = {u['id']:u for u in M['units'] if any(u['start'] >= s['start'] and u['end'] <= s['end'] for s in sections)}
sources = []
def src(sid, rel, **extra):
    path = ROOT / rel
    data = path.read_bytes()
    sources.append(dict(id=sid,path=str(path),sha256=hashlib.sha256(data).hexdigest(),role='evidence',**extra))
    return data.decode()
article = src('M_ART','artefatos-artigo/template-latex/sbc-template.tex')
pipe = src('M_PIPE','src/chain_kg/pipeline.py')
store = src('M_STORE','src/chain_kg/graphdb_store.py')
ontology = src('M_ONT','src/chain_kg/ontology/base.ttl')
graph = src('M_GRAPH','src/sinapi_graphdb/kg/sinapi_kg.ttl')
ibge = src('M_IBGE','dissertacao-nova-versao-template-ufsc/validacao/fundamentacao-mecanismos/fontes/ibge2017sinapi.txt',reference='IBGE2017',url='https://biblioteca.ibge.gov.br/visualizacao/livros/liv99992.pdf',retrieved_at='2026-10-14T05:35:31.152926+00:00',version='2017',extent='excerpt',identity_check=dict(status='PASS',reason='Folha de rosto identifica IBGE, título Métodos de cálculo, Rio de Janeiro 2017; ficha indica v.43 e ISBN978-85-240-4408-3.',quote='Sistema nacional de pesquisa de custos e índices da construção civil :\n   métodos de cálculo / IBGE, Coordenação de Índices de Preços. – Rio de\n   Janeiro : IBGE, 2017.'))
src('M_BIB','apresentacoes/eniac-10min/fontes.md')
src('M_CAIXA89714','dissertacao-nova-versao-template-ufsc/validacao/grafo-sinapi/fontes/esgoto-89714.txt')
src('M_CAIXA89800','dissertacao-nova-versao-template-ufsc/validacao/grafo-sinapi/fontes/esgoto-89800.txt')
src('M_CAIXA89848','dissertacao-nova-versao-template-ufsc/validacao/grafo-sinapi/fontes/esgoto-89848.txt')
src('M_CAIXAIDENT','dissertacao-nova-versao-template-ufsc/validacao/grafo-sinapi/fontes/esgoto-identidade.txt')
src('M_NORMAL','src/component_normalization/INHI/SINAPI-CT-INSTALACOES-PREDIAIS-DE-ESGOTO-TUBOS-E-CONEXOES.json')
E = {
 'intro':('M_ART','The proposed approach links construction service descriptions to standardized SINAPI service items through a staged LLM+KG pipeline.'),
 'author':('M_ART',r'\author{Renato Ramos\inst{1}, Renato Fileto\inst{1}, Diego Calvetti\inst{2}}'),
 'ibge':('M_IBGE','Sistema Nacional de Pesquisa de\nCustos e Índices da Construção Civil'),
 'example':('M_ART',r'As a running example, consider \texttt{PVC ACESSÓRIOS - PVC ESGOTO - TUBO PVC PONTA-BOLSA C/ VIROLA - 100 MM - 4"}.'),
 'alternatives':('M_ART','the description does not specify whether the tube is installed in a ramal, prumada, or subcoletor aéreo'),
 'graph':('M_ART','This scope comprises 3,174 SINAPI services, 35 technical documentation units, 307 normalized component groups, 133 attribute types, and 1,227 attribute values.'),
 'structure':('M_ONT','kg:pertenceAoCaderno a owl:ObjectProperty .'),
 'pipeline':('M_ART','The pipeline processes \\(d_i\\) through SINAPI Class Selection, Functional Group Selection, Documentation Selection, Component Resolution, Attribute Extraction, KG Candidate Retrieval, and LLM Disambiguation.'),
 'expand':('M_PIPE','expanded_components = kg_store.original_components_for_normalized(\n            component_item.caderno,\n            component_item.componente,\n        )'),
 'score':('M_STORE','BIND(COALESCE(?matchCount, 0) AS ?score)'),
 'cut':('M_PIPE','global_candidates = _dedupe_service_candidates(\n        global_candidates,\n        branch_order_by_code=candidate_branch_order_by_code,\n    )[:limit_candidates]'),
 'final':('M_ART','In the experiments, \\(K=3\\), so final-linking results are reported as Hit@3.'),
 'labels':('M_ART','empty, null, non-applicable, or non-listed values are discarded'),
 'calls':('M_ART','For the proposed pipeline, stages before KG Candidate Retrieval are executed once per model and input description, because they do not depend on \\(k\\).'),
}
source_text = {s['id']:Path(s['path']).read_text() for s in sources}
for key,(sid,quote) in E.items():
    assert quote in source_text[sid], (key,quote)

# Observações por unidade, feitas após a leitura do artigo, da implementação e do grafo.
# A tabela é deliberadamente sem aprovação automática: os defeitos abaixo bloqueiam o v2.
facts = {
'H0001':('rótulo da tarefa descrição→código SINAPI','intro','SINAPI é expandido no próprio objeto e na fala do slide1'),
'F0001':('subtítulo identifica vinculação e as duas tecnologias usadas','intro','modelo de linguagem e grafo são apresentados funcionalmente nos slides3–5'),
'F0002':('apresentador é Renato Ramos, vinculado à UFSC','author','UFSC está expandida na capa'),
'F0003':('autoria inclui Fileto na UFSC e Calvetti na PUC Chile','author','o antecedente de Este é o trabalho apresentado'),
'F0004':('expansão nominal de SINAPI coincide com folha de rosto IBGE2017','ibge','a própria frase expande a sigla'),
'F0005':('objetivo autoral: associar descrições de serviço aos códigos do SINAPI','intro','desse sistema retoma SINAPI na frase anterior'),
'F0006':('proposta combina interpretação do modelo e estrutura do grafo','intro','a descrição operacional é entregue nos slides3–5, sem reivindicar correção garantida'),
'F0007':('anúncio organizacional da sequência problema→método→experimento','intro','não contém resultado nem conceito de terceiro novo'),
'H0002':('rótulo anuncia multiplicidade de alternativas para uma descrição','alternatives','a descrição e três códigos são mostrados no objeto2'),
'F0008':('exemplo omite a posição de instalação embora informe tubo','example','posição é uma distinção do catálogo, não um campo inferido pelo modelo'),
'F0009':('abreviação didática do tubo PVC de dimensão nominal100mm','example','cem milímetros é dimensão nominal, não comprimento geométrico'),
'F0010':('entrada do exemplo não informa onde instalar','example','a ausência é apenas no texto mostrado, não em todo documento do projeto'),
'F0011':('referência admite alternativas de ramal, prumada e subcoletor aéreo','alternatives','os três termos civis ainda não são explicados para o público ENIAC'),
'F0012':('objetivo da proposta não se reduz à semelhança de palavras','intro','não afirma que similaridade lexical seja inútil ou que o comparador só a utilize'),
'F0013':('objetivo procura códigos aceitáveis sem completar a informação ausente','intro','é finalidade declarada, não garantia empírica de toda saída'),
'F0014':('omissão de posição justifica política de múltiplas alternativas','alternatives','Essa ausência retoma exatamente a omissão de posição de instalação'),
'F0015':('classifica o exemplo como didático e nega nova execução','example','artigo fornece o exemplo; nenhuma nova inferência foi executada nesta revisão'),
'H0003':('título anuncia representação do catálogo para as decisões','graph','não promete inferência automática de compatibilidade'),
'F0016':('grafo próprio torna relações e opções consultáveis','structure','consultabilidade é comprovada por search_services e seus filtros'),
'F0017':('serviços são representados por entidades e relações','structure','o contraste com lista de textos é representação própria, não alegação de impossibilidade da busca textual'),
'F0018':('recorte experimental possui3174serviços nas classesINHI/INEL','graph','contagem é do recorte avaliado, não de todos os serviços do SINAPI'),
'F0019':('estrutura própria conecta classe, grupo, caderno, componente, serviço e atributos','structure','caderno é explicado na frase seguinte; o exemplo do slide5 instancia componente e atributo'),
'F0020':('caderno identifica documentação técnica de uma família no grafo próprio','structure','a delimitação Na nossa representação evita afirmar uma definição institucional universal'),
'F0021':('organização permite consultar opções por contexto','structure','Essa organização retoma entidades/relações da estrutura, não os números da amostra'),
'F0022':('grafo fornece opções mas não comprova sozinho compatibilidade','score','a negação limita a alegação; atributos são escores e decisão continua com modelo'),
'H0004':('título combina interpretação textual e consulta estruturada','pipeline','diagrama separa grafo e modelo em vez de usar GraphDB como explicação'),
'F0023':('cinco etapas interpretativas antecedem recuperação e escolha final','pipeline','a contagem é de etapas, não de chamadas'),
'F0024':('pipeline descrito tem sete etapas conceituais','pipeline','número confere com a enumeração do artigo'),
'F0025':('primeiras cinco decisões selecionam classe, grupo, caderno, componente e atributos','pipeline','a sequência preserva as decisões do artigo sem reduzi-las a uma só chamada'),
'F0026':('opções oferecidas ao modelo são obtidas do grafo','labels','a consulta de combinações de atributos é feita antes da chamada de resolução'),
'F0027':('implementação verifica rótulos e prepara consultas, instrução não é garantia','labels','não equipara validação de rótulo a correção técnica do resultado final'),
'F0028':('recuperação expande componente normalizado para originais e lista serviços','expand','normalizado versus original está usado antes de explicar qual agrupamento foi realizado'),
'F0029':('desambiguação é escolha final pelo modelo entre candidatos apresentados','intro','isto é introduz definição local do procedimento; não afirma validação garantida de pertinência'),
'F0030':('k limita candidatos e K=3 limita códigos finais','final','a letra maiúscula distingue o limite final do limite de recuperação'),
'F0031':('sete etapas não impõem sete chamadas obrigatórias','calls','recuperação é determinística e ramos/reuso alteram chamadas'),
'H0005':('título retoma exemplo do tubo e suas alternativas','alternatives','não transforma o exemplo em resultado medido novo'),
'F0032':('exemplo didático não completa a informação ausente','example','informação ausente é a posição descrita no slide2'),
'F0033':('caminho didático identifica INHI, grupo esgoto, caderno e TUBO','example','TUBO é grupo normalizado no grafo, não texto oficial completo do componente'),
'F0034':('texto100mm vira atributo dimensão nominal=100MM','example','não introduz mensuração física ou precisão experimental'),
'F0035':('grupo TUBO expande para variantes originais do catálogo','expand','o público ainda não recebeu definição explícita de normalização como agrupamento de rótulos'),
'F0036':('consulta filtra ramo e pontua coincidência exata de atributos','score','igualdade usa UCASE dos rótulos e escore soma predicados coincidentes'),
'F0037':('candidatos são reunidos, deduplicados e truncados emk','cut','corte global segue ordenação por escore, coincidências, ramo e código no código-fonte'),
'F0038':('escore de atributos não exige coincidência de todos','score','OPTIONAL e COALESCE0 permitem candidatos com ausência de acerto'),
'F0039':('três códigos são alternativas de referência, não promessa de saída tripla','alternatives','a condição é omissão da posição; referência e saída de execução permanecem distintas'),
}

def support(key):
    sid,quote = E[key]
    return {'source':sid,'quote':quote,'locator': {'M_ART':'§3–4 do artigo local','M_PIPE':'funções de recuperação/deduplicação','M_STORE':'GraphDBKGStore.search_services','M_ONT':'propriedades da ontologia','M_IBGE':'folha de rosto'}[sid]}

def anchor(uid, quote=None):
    return {'unit':uid,'quote':quote or units[uid]['text']}

checks=[]
def add(uid,c,status,reason,extra=None):
    anchors=[anchor(uid)]
    if extra: anchors.append({k:v for k,v in extra.items() if k in ('source','quote')})
    checks.append(dict(unit=uid,criterion=c,status=status,reason=reason,anchors=anchors))

numeric = {'F0009':'100mm é dimensão nominal do tubo no exemplo, não medida de comprimento', 'F0018':'3174 é contagem de serviços apenas INHI/INEL do recorte experimental','F0023':'cinco decisões intermediárias e decisão final correspondem à enumeração1–7','F0024':'sete etapas correspondem aos sete nomes listados no §3.3','F0025':'cinco primeiras etapas correspondem à lista classe/grupo/caderno/componente/atributos','F0028':'sexta etapa é recuperação após cinco decisões interpretativas','F0030':'k é teto de candidatos e K=3 é teto de saída, não três códigos necessariamente corretos','F0031':'nega equivalência etapas/chamadas; o artigo documenta reuso do prefixo','F0034':'cem milímetros corresponde ao valor100MM do exemplo','F0037':'k é teto global depois da união/deduplicação','F0039':'três se refere às alternativas mostradas89714/89800/89848, não tamanho garantido da saída'}
domain_fail={'F0011','F0028','F0035'}
mechanism_fail={'F0028','F0035'}
organizational={'H0001','H0002','H0003','H0004','H0005','F0001','F0007','F0015','F0032'}
method=set(facts)-organizational-{'F0002','F0003','F0004','F0008','F0009','F0010','F0011','F0014','F0018','F0034','F0039'}

for uid,(observation,key,context) in facts.items():
    external=uid=='F0004'
    u=units[uid]; a=support(key)
    for c in [x['criterion'] for x in R['checks'] if x['unit']==uid]:
        status='PASS'
        reason={
          'F01':f'Proposição/rótulo inventariado: {observation}; {context}.',
          'F02':f'A leitura sujeito–relação–objeto é {observation}; nenhum agente novo precisa ser inferido.',
          'F03':f'Escopo operacional: {observation}; {context}.',
          'F04':f'Referentes conferidos: {context}; o núcleo local é {observation}.',
          'F05':f'Domínio da afirmação: {observation}; {context}; não foi lida como universal fora do estudo.',
          'F06':f'O suporte localizado {key} autoriza {observation}; não foi usado o modelo como fonte.',
          'F12':f'Dependência terminológica examinada: {context}; leitura local {observation}.',
          'F13':f'O leitor sem Civil consegue recuperar a função da unidade: {observation}; {context}.',
          'F14':f'A unidade exprime uma função local ({observation}); {context}; as coordenações não ampliam seu alcance.',
          'F16':f'Percurso operacional de {observation}: {context}; entradas e opções vêm do exemplo/diagrama dos slides3–5, não apenas do nome de ferramenta.',
          'F17':f'O estatuto é {"rótulo/organização" if uid in organizational else "fato nominal externo" if external else "relato do estudo ou de sua política"}: {observation}; não se introduziu execução nova.',
          'F18':f'Leitura em português conferida para {observation}; acentos, concordância e distinção de caixa em k/K preservam os referentes.',
          'F21':f'Origem examinada integralmente: {observation}; {"a frase traz [IBGE, 2017] e o título institucional foi consultado" if external else "o apoio é o artigo/artefato autoral ou função organizacional, conforme o inventário de proposições"}.',
        }.get(c)
        if c=='F07':
            status='PASS' if external else 'NA';reason=('A expansão SINAPI confere com a folha de rosto e ficha do IBGE2017; a marca [IBGE, 2017] aparece na própria frase.' if external else f'Nesta unidade a afirmação é {observation}, própria do estudo ou rótulo; não se atribui conteúdo de terceiro nem se usa citação externa.')
        if c=='F08':
            if uid=='F0014': reason='A explicação é da política adotada para entradas subespecificadas: a falta de posição leva a admitir alternativas, não demonstra efeito causal experimental.'
            else: status='NA';reason=f'{observation} não atribui efeito causal, nem causalidade ausente; descreve política, identidade, mecanismo computacional ou rótulo.'
        if c=='F09':
            if uid in numeric: reason=numeric[uid]+'.'
            else: status='NA';reason=f'{observation} não apresenta medida, quantidade, frequência ou proporção a calcular.'
        if c=='F10':
            if uid in {'F0012','F0017','F0038'}: reason=f'A distinção é conceitual ({observation}), não ranking de desempenho; {context}.'
            else: status='NA';reason=f'{observation} não contém comparação de desempenho, equivalência ou ranking; sequência de etapas não é ranking empírico.'
        if c=='F11': status='NA';reason=f'{observation} não estima população, intervalo ou significância; contagens/limites quando presentes são especificação do estudo.'
        if c=='F12' and uid in domain_fail: status='FAIL';reason=f'Dependência não preparada: {context}. Acrescentar explicação funcional antes deste primeiro uso ou remissão imediatamente acessível, sem pressupor Civil.'
        if c=='F13' and uid in domain_fail: status='FAIL';reason=f'Para o público ENIAC, {context}. O exemplo não permite ainda explicar a diferença material sem conhecimento privado.'
        if c=='F15':
            if external: reason='Paráfrase nominal de SINAPI, com crédito [IBGE, 2017], fiel à folha de rosto; não é reivindicada como definição criada pelos autores.'
            else: status='NA';reason=f'A unidade apresenta {observation}, não citação/tradução/paráfrase identificável de terceiro; relato do próprio artigo permanece atribuído ao estudo.'
        if c=='F16':
            if uid not in method: status='NA';reason=f'A função desta unidade é {observation}, não descrever transformação material; o mecanismo é desenvolvido nos slides4–5.'
            elif uid in mechanism_fail: status='FAIL';reason=f'{observation} depende de explicar que rótulos originais foram agrupados num componente normalizado; {context}. Explicitar o vínculo muitos→um antes de usar sua expansão.'
        if c=='F19': status='NA';reason=f'{observation} não introduz desfecho ou métrica de avaliação; aceitabilidade é a política do alvo, não uma taxa de acerto.'
        if c=='F20':
            if uid in {'F0008','F0010','F0015','F0022','F0027','F0031','F0038','F0039','F0032'}: reason=f'Negação delimitada: {observation}; {context}; não se infere inexistência global de serviço ou ausência de efeito estatístico.'
            else: status='NA';reason=f'{observation} não declara nulidade, equivalência, inexistência ou abrangência de uma busca.'
        if c=='F22':
            if external: reason='O original IBGE2017 consultado traz a denominação Sistema Nacional de Pesquisa de Custos e Índices da Construção Civil; a unidade só expande a sigla, sem lhe atribuir resultados deste estudo.'
            else: status='NA';reason=f'Inventário identifica {observation} como organizacional, método/resultado próprio ou exemplo do artigo; nenhuma proposição externa nesta frase precisa confronto adicional de obra de terceiro.'
        assert reason,(uid,c)
        add(uid,c,status,reason,a)

# Parágrafos e seções: justificativas de argumento por slide, não aprovação por presença de tópicos.
slides={
1:('apresentar autoria, nome do sistema, objetivo e promessa de exposição','autoria→sigla→tarefa→combinação grafo/modelo→roteiro','autoria e identidade do estudo, sem resultado novo','não há decisão Civil a interpretar além da tarefa descrição→código, explicada pela capa'),
2:('motivar múltiplas alternativas com uma entrada subespecificada','tubo100mm→posição omitida→três alternativas→objetivo de não completar a lacuna','exemplo do próprio artigo, expressamente didático','ramal/prumada/subcoletor são distinções de posição ainda sem definição funcional'),
3:('explicar a representação que alimenta as decisões','serviços→entidades/relações→recorte3174→caderno→consultas→limite da compatibilidade','grafo próprio e seu recorte experimental, não universo SINAPI completo','cadeia de entidades e caderno é instanciada no tubo do slide5, sem prometer reprodução integral num slide'),
4:('separar decisões interpretativas e consulta determinística','cinco decisões→recuperação→escolha final→k/K→etapas versus chamadas','procedimento executado no estudo, sem garantia semântica','normalizado e original entram sem explicar a normalização como agrupamento; a expansão fica parcialmente opaca'),
5:('acompanhar a entrada por caminho, atributo, expansão e corte','tubo→classe/grupo/caderno/TUBO→100MM→expansão→escore→deduplicação/corte→limite das alternativas','exemplo didático do artigo com precisão adicional do código','a diferença entre componente normalizado e original precisa definição anterior; não há nova execução observada'),
}
for uid,u in units.items():
    if u['kind'] not in {'paragraph','section'}: continue
    n=next(i+1 for i,s in enumerate(sections) if s['start']<=u['start'] and u['end']<=s['end'])
    function,chain,scope,lim=slides[n]
    for c in [x['criterion'] for x in R['checks'] if x['unit']==uid]:
        st='PASS'
        reason={
        'P01':f'A função dominante é {function}; cada frase acrescenta identificação, explicação, condição ou limite no percurso {chain}.',
        'P02':f'Argumento reconstruído como {chain}; estatuto preservado: {scope}. Nenhum ganho experimental é inferido deste parágrafo.',
        'P03':f'Ordem examinada: {chain}; {lim}.',
        'P04':f'A retomada tem função de {function}; os termos repetidos mantêm o mesmo serviço/etapa no percurso {chain}, não simulam evidência independente.',
        'P05':f'O parágrafo cumpre {function}, coerente com o título do slide{n}; não antecipa resultado como fundamentação.',
        'P06':f'Âmbito local do apoio: {scope}; exemplo e ressalvas permanecem junto às afirmações em {chain}.',
        'P07':f'Universo mantido no slide{n}: {scope}; não há troca de3174serviços por354descrições nem de alternativas por saídas efetivas.',
        'S01':f'Título e conteúdo do slide{n} entregam {function}, pelo percurso {chain}.',
        'S02':f'Necessidade de exemplo examinada: {function}; {lim}. O exemplo do tubo é necessário para mostrar entrada, intermediários e alternativas, não é decoração.',
        'S03':f'A seção recebe a tarefa/exemplo anterior e entrega {function}; o passo seguinte pode usar {chain} sem inferir desempenho ainda.',
        'S06':f'O objeto do slide{n} representa {chain}, interpretado pela fala e pelos rótulos; função científica é {function}.',
        'S08':f'Formato adotado é fala ENIAC em português com orçamento de9min; o slide{n} exerce uma única função ({function}), sem impor estrutura de dissertação ou norma não consultada.',
        }.get(c)
        if c in {'S04','S05','S07'}:
            st='NA';reason={'S04':f'O slide{n} apresenta {scope}, sem resultados de desempenho ou discussão de inferência experimental.','S05':f'O slide{n} explica {function}, não revisa/compara literatura anterior.','S07':f'O slide{n} exerce função de {function}, não é síntese/conclusão final.'}[c]
        if c in {'P03','S02'} and n in {2,4,5} and (u['kind']=='section' or uid in {'P0004','P0008','P0010'}):
            st='FAIL';reason=f'Pré-requisito necessário ainda não apresentado: {lim}. Inserir definição curta antes do uso e conservar o exemplo didático.'
        if c=='S06': st='UNKNOWN';reason+= ' Correspondência semântica examinada, mas legibilidade e forma final ainda dependem das imagens não fornecidas (O05).'
        assert reason,(uid,c)
        add(uid,c,st,reason)

# Transições inteiramente internas; transições entre slides ficam fora deste parecer.
for uid,u in units.items():
    if u['kind']!='transition':continue
    a,b=units[u['source']],units[u['target']]
    n=next(i+1 for i,s in enumerate(sections) if s['start']<=u['start'] and u['end']<=s['end'])
    name={'sentence':'especificação ou avanço de uma premissa local','paragraph':'passagem do enunciado curto à explicação oral'}[u['boundary']]
    for c in [x['criterion'] for x in R['checks'] if x['unit']==uid]:
        st='PASS'
        reason={
          'T01':f'Relação: {name}; origem «{a["text"][:95]}» é retomada por «{b["text"][:95]}» no percurso {slides[n][1]}.',
          'T02':f'O conectivo efetivo, quando presente, anuncia {name}, não conclusão estatística; «{a["text"][:75]}» / «{b["text"][:75]}» permanecem no mesmo passo do slide{n}.',
          'T03':f'Referentes preservados entre «{a["text"][:80]}» e «{b["text"][:80]}»: mesmo exemplo/estrutura e mesmas opções do slide{n}, sem mudar código por componente.',
          'T04':f'Escopo antes/depois é {slides[n][2]}; «{b["text"][:100]}» não promove alternativa didática a execução nem seleção a garantia.',
          'T05':f'O destino acrescenta o próximo elo de {slides[n][1]}; a retomada de «{a["text"][:70]}» evita novo tópico não anunciado.',
        }[c]
        if c=='T03' and (u['source'] in {'F0010','F0027','F0034'} or u['target'] in domain_fail):
            st='FAIL';reason=f'A identidade textual é retomada, mas o destino «{b["text"][:130]}» usa distinção Civil/componente normalizado sem definição prévia; resolver o pré-requisito apontado em F12/F13.'
        checks.append(dict(unit=uid,criterion=c,status=st,reason=reason,anchors=[anchor(a['id']),anchor(b['id'])]))

for n in range(1,6):
    uid=f'O{n:04}';u=units[uid]
    for c in [x['criterion'] for x in R['checks'] if x['unit']==uid]:
        st='PASS'
        reason={
        'O01':f'O objeto{n} torna observável {slides[n][1]}; é necessário a {slides[n][0]}, não ilustração decorativa.',
        'O02':f'Rótulos e unidades conferidos no objeto{n}; {slides[n][3]}.',
        'O03':f'Proveniência: {slides[n][2]}; as relações/valores foram cotejados com artigo, grafo e implementação, sem execução nova.',
        'O04':f'Representação é qualitativa; valores quando presentes são contagem do recorte ou tamanho de lista, sem eixo nem escala inferencial. Sequência {slides[n][1]} não significa precisão garantida.',
        'O05':f'JSON do objeto{n} permite interpretar semanticamente {slides[n][0]}, mas nenhuma imagem renderizada foi fornecida para conferir tamanho, disposição, linhas ou créditos visíveis.',
        'O06':f'A sequência {slides[n][1]} corresponde ao artigo e ao código: scoring não filtra todos os atributos e a decisão final é do modelo, não inferência automática do grafo.',
        'O07':f'Representação nova dos autores; origem do conteúdo é {slides[n][2]}; título/autoria e referência ao artigo ficam explícitos no source do objeto{n}.',
        }[c]
        if c=='O05':st='UNKNOWN'
        if c=='O04' and n in {1,2,3}:st='NA';reason=f'O objeto{n} não representa escala quantitativa, transformação matemática ou conclusão por gráfico; 100mm/3174, quando presentes, são rótulo técnico/contagem própria, não geometria nem eixo.'
        if c=='O06' and n==2:st='NA';reason='O objeto2 identifica entrada e alternativas do exemplo, não contém algoritmo, modelo executável ou consulta.'
        if c in {'O02','O06'} and n in {4,5}:st='FAIL';reason=f'Componente normalizado e expansão para originais são materiais ao fluxo do objeto{n}, mas não se explica o agrupamento anterior; apresentar muitos rótulos originais→grupo TUBO e expansão inversa.'
        if c=='O02' and n==2:st='FAIL';reason='Os rótulos ramal, prumada e subcoletor aéreo são distinções decisivas, mas não são definidos para o leitor sem Civil; usar breve explicação ou desenho interpretável.'
        if c=='O07' and n in {2,5}:st='FAIL';reason=f'Os códigos89714/89800/89848 e seus significados técnicos são material institucional SINAPI. O objeto{n} cita só Artigo/código; acrescentar crédito explícito à fonte primária CAIXA efetivamente consultada, distinguindo diagrama autoral de conteúdo externo.'
        add(uid,c,st,reason,support({1:'intro',2:'alternatives',3:'graph',4:'pipeline',5:'score'}[n]))

expected={(c['unit'],c['criterion']) for c in R['checks'] if c['unit'] in units}
assert expected=={(c['unit'],c['criterion']) for c in checks}

# Origem e offsets: frases próprias simples são atômicas; coordenações e objetos
# são repartidos conservando todos os caracteres alfanuméricos.
attribution=[];claim_counter=0
for template in R['attribution_reviews']:
    uid=template['unit']
    if uid not in units:continue
    u=units[uid]; text=u['text'];claims=[]
    if u['kind']=='object':
        import re
        # JSON text keys and values get separate origin examinations.
        tokens=list(re.finditer(r'"(?:[^"\\]|\\.)*"|[A-Za-zÀ-ÿ_]+|\d+',text))
        for token in tokens:
            q=token.group();start,end=token.span(); raw=q.strip('"')
            ext='SINAPI: Sistema Nacional' in raw or (uid in {'O0002','O0005'} and any(code in raw for code in ['89714','89800','89848']))
            key='ibge' if 'SINAPI: Sistema Nacional' in raw else { 'O0001':'author','O0002':'alternatives','O0003':'graph','O0004':'pipeline','O0005':'score'}[uid]
            is_key=text[end:].lstrip().startswith(':') or raw in {'json','section','labels','source','paper_title','authors','name','affiliation','affiliations'}
            origin='organizational' if is_key else 'external' if ext else 'own_method'
            mode='label' if is_key else 'paraphrase' if ext else 'authorial'
            status='FAIL' if ext and key!='ibge' else 'PASS'
            claim_counter+=1
            claims.append(dict(id=f'M{claim_counter:04}',start=start,end=end,quote=q,origin=origin,mode=mode,status=status,reason=f'{"Chave/rótulo organizador da especificação" if is_key else "Nome institucional do SINAPI conferido no IBGE2017" if key=="ibge" else "Código e distinção técnica institucional sem crédito CAIXA visível nesta unidade" if status=="FAIL" else "Conteúdo do próprio estudo/representação autoral cotejado com artigo e código"}: {raw}.',support=[] if is_key else [support(key)],citations=[dict(reference='IBGE2017',quote='[IBGE, 2017]')] if key=='ibge' and ext else []))
    else:
        observation,key,context=facts[uid]
        # Proposições coordenadas repartidas nos marcadores que efetivamente
        # introduzem outro sujeito/relação, sem atribuir todo período a um fato único.
        import re
        boundaries=[0]+[m.start() for m in re.finditer(r'; |: |, sozinha, |, não uma promessa|; não devemos| e Diego| e o que encontramos|, respeitando| e sem inventar|, não descrições',text)]+[len(text)]
        boundaries=sorted(set(boundaries))
        for start,end in zip(boundaries,boundaries[1:]):
            q=text[start:end]
            if not any(ch.isalnum() for ch in q):continue
            claim_counter+=1
            origin='external' if uid=='F0004' else 'organizational' if uid in organizational else 'own_result' if uid in {'F0002','F0003','F0011','F0018','F0039'} else 'own_method'
            claims.append(dict(id=f'M{claim_counter:04}',start=start,end=end,quote=q,origin=origin,mode='paraphrase' if origin=='external' else 'label' if origin=='organizational' else 'authorial',status='PASS',reason=f'{observation}; parcela «{q}» examinada como {origin}; {context}.',support=[support(key)],citations=[dict(reference='IBGE2017',quote='[IBGE, 2017]')] if uid=='F0004' else []))
    covered=set(i for c in claims for i in range(c['start'],c['end']))
    assert all(not ch.isalnum() or i in covered for i,ch in enumerate(text)),uid
    attribution.append(dict(unit=uid,unit_sha256=template['unit_sha256'],status='FAIL' if any(c['status']=='FAIL' for c in claims) else 'PASS',reason='Todas as parcelas alfanuméricas e os rótulos desta unidade foram classificados; defeitos externos, quando presentes, permanecem explicitamente FAIL.',claims=claims))

risk_reviews=[]
for risk in M['risks']:
    if risk['unit'] not in units:continue
    reasons={'R0001':'comprova está negado: o grafo não comprova compatibilidade sozinho; não é alegação indevida de garantia.','R0002':'isto integra a locução isto é, que define desambiguação como escolher códigos finais; não pronome sem antecedente.','R0003':'importante é orientação oral para distinguir k/K, diferença operacional explícita, não avaliação empírica sem critério.'}
    risk_reviews.append(dict(id=risk['id'],status='PASS',reason=reasons[risk['id']],anchors=[anchor(risk['unit'],risk['quote'])]))

out=dict(reviewer=dict(id='/root/revisar_slides_metodo',type='agent',independence='Não redigiu conteúdo, roteiro, diagramas nem app; revisão semântica independente do escopo1–5. Não equivale a revisão por pares.'),document_sha256=M['document_sha256'],protocol_sha256=M['protocol_sha256'],manifest_sha256=hashlib.sha256((DEST/'manifest-v2.json').read_bytes()).hexdigest(),scope=dict(sections=[s['id'] for s in sections],units=list(units),boundaries='Somente transições inteiramente contidas num dos slides1–5; conexões entre slides/documento são do coordenador.',rendering='Nenhuma imagem recebida; O05 e S06 UNKNOWN.'),sources=sources,checks=checks,attribution_reviews=attribution,references=[dict(id='IBGE2017',citation_key='IBGE, 2017',identity=dict(title='Sistema nacional de pesquisa de custos e índices da construção civil: métodos de cálculo',author='IBGE',year='2017',identifier='ISBN978-85-240-4408-3'),entry=dict(source='M_BIB',quote='IBGE. *Sistema nacional de pesquisa de custos e índices da construção civil: métodos de cálculo*. Rio de Janeiro: IBGE, 2017.'),verification=dict(status='PASS',reason='Identidade conferida na folha de rosto e ficha catalográfica do original institucional preservado; ISBN e edição coincidem.',anchor=dict(source='M_IBGE',quote='ISBN 978-85-240-4408-3')),publication_status=dict(status='PASS',state='checked_no_notice',reason='Folha de rosto/ficha da versão2017 preservada consultadas, sem aviso nesses elementos; alcance limitado ao original institucional fornecido.',anchor=dict(source='M_IBGE',quote='© IBGE. 2017')),consulted_sources=['M_IBGE'])],risk_reviews=risk_reviews,priority_defects=['O0002/O0005: fonte institucional dos códigos/descrições exige crédito CAIXA explícito e suporte primário.','F0011/O0002: explicar posição de instalação sem pressupor vocabulário Civil.','F0028/F0035/O0004/O0005: apresentar normalização como agrupamento de rótulos originais e explicitar expansão inversa.','O05 e S06: renderização não recebida; legibilidade/forma final não aprovadas.'],decision='REJECTED_WITH_LOCALIZED_DEFECTS_NOT_FINAL_GATE')
out['repair_evidence']=[
dict(targets=['O0002','F0011'],reason='Explicações institucionais de posição estão disponíveis, dispensando inventar funcionalidade ou pressupor Civil.',anchors=[
dict(source='M_CAIXA89714',quote='Consideram-se ramais toda a tubulação horizontal que possibilita o escoamento dos efluentes vindos\n diretamente dos pontos de coleta através da gravidade;'),
dict(source='M_CAIXA89714',quote='As prumadas são constituídas pelos encaminhamentos verticais, formados pelos tubos de queda e\nsistema de ventilação;'),
dict(source='M_CAIXA89714',quote='Estes recebem os\nencaminhamentos dos tubos de queda.')],locator='Caderno CAIXA, item5, pp.20–21'),
dict(targets=['F0028','F0035','O0004','O0005'],reason='Definir agrupamento autoral de rótulos originais em TUBO antes de apresentar expansão. O JSON curado contém os três originais ramal/prumada/subcoletor e a consulta resolve o vínculo inverso.',anchors=[dict(source='M_NORMAL',quote='"normalized_component_id": "COMP_NORM_TUBO"'),dict(source='M_NORMAL',quote='"component_label": "TUBO PVC SÉRIE NORMAL INSTALADO EM RAMAL"'),dict(source='M_STORE',quote='?component rdf:type kg:Componente ;\n             kg:normalizadoComo ?normalized ;\n             rdfs:label ?componentLabel .')],locator='JSON de normalização, grupoTUBO; GraphDBKGStore.original_components_for_normalized'),
dict(targets=['O0002','O0005'],reason='Crédito institucional precisa ligar as abreviações às descrições oficiais e a edição realmente lida; o artigo é fonte do exemplo e da referência curada, não autoria original da nomenclatura SINAPI.',anchors=[dict(source='M_CAIXAIDENT',quote='Última Atualização: 08/2023'),dict(source='M_CAIXA89714',quote='89714'),dict(source='M_CAIXA89800',quote='89800'),dict(source='M_CAIXA89848',quote='89848')],locator='capa/histórico e composições pp.20/88/138'),
]
for repair in out['repair_evidence']:
    for a in repair['anchors']:
        assert a['quote'] in source_text[a['source']],a
(DEST/'revisor-metodo-v2.json').write_text(json.dumps(out,ensure_ascii=False,indent=2)+'\n')
print(json.dumps(dict(units=len(units),checks=len(checks),attribution_units=len(attribution),claims=claim_counter,statuses={s:sum(c['status']==s for c in checks) for s in ['PASS','FAIL','UNKNOWN','NA']}),ensure_ascii=False))
