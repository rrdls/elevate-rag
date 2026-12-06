#!/usr/bin/env python3
"""Serialize individually authored judgments for the new opening only."""
import hashlib
import json
from datetime import datetime, timezone
from pathlib import Path

BASE=Path(__file__).resolve().parent
ROOT=BASE.parents[2]
manifest=json.loads((BASE/"manifest-texto.json").read_text())
review=json.loads((BASE/"review-texto.json").read_text())
units={u["id"]:u for u in manifest["units"]}
sources=[]
witnesses={u["id"]:{"unit":u["id"],"quote":u["text"]} for u in units.values() if u["kind"] in {"sentence","heading","paragraph"}}
checks={}
now=datetime.now(timezone.utc).isoformat()
old_sources={s["id"]:s for s in review["sources"]}
pdf=ROOT/"dissertacao-nova-versao-template-ufsc/validacao/introducao/fontes/originais/tcu-2014.pdf"
pdf_hash=hashlib.sha256(pdf.read_bytes()).hexdigest()
srcdir=ROOT/"dissertacao-nova-versao-template-ufsc/validacao/introducao-mecanismos/fontes/coordenacao"
url="https://portal.tcu.gov.br/publicacoes-institucionais/cartilha-manual-ou-tutorial/orientacoes-para-elaboracao-de-planilhas-orcamentarias-de-obras-publicas"
title="Orientações para elaboração de planilhas orçamentárias de obras públicas"

def source(sid,path,role="evidence",**extra):
    path=Path(path).resolve()
    sources.append({"id":sid,"path":str(path),"sha256":hashlib.sha256(path.read_bytes()).hexdigest(),"role":role,**extra})
    return path.read_text()

def witness(wid,sid,quote):
    text=Path(next(s["path"] for s in sources if s["id"]==sid)).read_text()
    assert quote in text,(wid,sid)
    witnesses[wid]={"source":sid,"quote":quote}

tcu_path=ROOT/"dissertacao-nova-versao-template-ufsc/validacao/introducao/fontes/extracoes/tcu-2014.txt"
tcu_text=tcu_path.read_text()
identity="Brasil. Tribunal de Contas da União.\n     Orientações para elaboração de planilhas orçamentárias de obras\n   públicas / Tribunal de Contas da União, Coordenação-Geral de Controle\n   Externo da Área de Infraestrutura e da Região Sudeste. – Brasília : TCU,\n   2014."
assert identity in tcu_text
source("TCU",tcu_path,reference="R_TCU",original_path=str(pdf),original_sha256=pdf_hash,consulted_at=old_sources.get("TCU",{}).get("consulted_at",now),version="Edição Brasília 2014, páginas impressas 18, 20–21 e 37–38; conferidas no PDF físico 23, 25–26 e 42–43",extent="excerpt",identity_check={"status":"PASS","reason":"Conferi capa, ficha catalográfica e passagens no PDF original de 2014. A extração corresponde ao mesmo manual e as páginas impressas foram reconciliadas com o PDF.","quote":identity})
portal_original=srcdir/"tcu-portal-consulta-v4.txt"
portal_copy=BASE/"ancora-tcu-portal.txt"
if not portal_copy.exists():
    portal_copy.write_bytes(portal_original.read_bytes())
assert portal_copy.read_bytes()==portal_original.read_bytes(),"Cópia do snapshot primário divergiu"
portal=source("M_PORTAL",portal_copy,"metadata",authority="institution",url=url,original_path=str(portal_original),original_sha256=hashlib.sha256(portal_original.read_bytes()).hexdigest(),consulted_at=old_sources.get("M_PORTAL",{}).get("consulted_at",now),consultation_note="Cópia fiel do snapshot autorizado da consulta de 15/10/2026; não é nova captura. Título/data/identidade e ausência de aviso no registro reconferidos por abertura direta do portal nesta tarefa, sem inferir vigência legal.")
front=source("M_FRONT",srcdir/"tcu-identificacao-primaria-v4.txt","metadata",authority="institution",original_path=str(pdf),original_sha256=pdf_hash,consulted_at=old_sources.get("M_FRONT",{}).get("consulted_at",now))
bib=source("BIB",BASE/"ancora-bibliografia-tcu.txt","bibliography")
pipe=source("PIPE",ROOT/"src/chain_kg/pipeline.py")
article=source("ART",ROOT/"artefatos-artigo/template-latex/sbc-template.tex")
old_path=ROOT/"apresentacoes/eniac-10min/expansao-12min/ROTEIRO-FALA-12MIN.md"
source("BEFORE",old_path,"context_before")
source("AFTER",old_path,"context_after")
source("PLAN",BASE/"PLANEJAMENTO.md","original")
source("ORIGINAL",BASE/"NOVA-ABERTURA.md","original")
source("SCAN_ORIGINAL",BASE/"manifest-texto-v1.json","original")

witness("TCU_PROCESS","TCU","O ciclo de orçamentação de uma obra começa com uma análise minuciosa dos projetos, em que se busca\nrelacionar e quantificar todos os serviços necessários.")
witness("TCU_QUANT","TCU","Com base na relação de serviços levantados, devem ser especificadas as respectivas unidades de\nmedição e calculados os quantitativos")
witness("TCU_COST","TCU","Na segunda etapa do processo, são calculados os custos unitários de cada serviço.")
witness("TCU_REF","TCU","O uso de sistemas referenciais de custos, a exemplo\ndo Sicro e do Sinapi, racionaliza o processo")
witness("TCU_UNIT","TCU","2.8 Custo Unitário: É o custo de um determinado serviço por unidade de medida")
witness("TCU_SHEET","TCU","2.12 Planilha orçamentária ou orçamento sintético é a relação de todos os serviços com as\nrespectivas unidades de medida, quantidades e preços unitários")
witness("TCU_COLUMNS","TCU","descrição do serviço;\n             unidade de medida;\n             quantidade do serviço;\n             preço unitário do serviço; e\n             preço total de cada serviço.")
witness("TCU_BDI","TCU","Finalmente, na terceira e última etapa, é definido o BDI que será utilizado e obtido o preço final do orçamento.")
witness("TCU_ID","M_FRONT",identity)
witness("TCU_PORTAL","M_PORTAL",portal.split("L42:")[0])
witness("PIPE_INPUT","PIPE","source_text = text.strip()")
witness("PIPE_PRODUCT","PIPE","product_text=source_text,\n            source_excerpt=source_text,")
witness("PIPE_RUN","PIPE","return _run_pipeline_class_component(\n        text=text,\n        products=products,")
witness("PIPE_OUTPUT","PIPE",'"candidates": [candidate.model_dump() for candidate in global_candidates],\n        "disambiguation": (')
witness("ART_QUANT","ART","quantity, unit, and source metadata are stored for provenance but not used as linking evidence.")
witness("ART_TARGET","ART","The proposed approach links construction service descriptions to standardized SINAPI service items through a staged LLM+KG pipeline.")
witness("CONTEXT_BEFORE","BEFORE","Investigamos a associação de descrições de projetos a serviços de referência, combinando modelos de linguagem e grafo de conhecimento.")
witness("CONTEXT_AFTER","AFTER","O SINAPI é o Sistema Nacional de Pesquisa de Custos e Índices da Construção Civil [IBGE, 2017]. Neste trabalho, queremos associar uma descrição de projeto a um serviço identificado por código nesse catálogo.")
witness("CONTEXT_EXAMPLE","AFTER","Vamos acompanhar um tubo para esgoto, com dimensão nominal de 100 milímetros.")
witness("PLAN_SIMPLE","PLAN","As setas representam uma visão simplificada de organização do orçamento, não uma execução automática, uma sequência completa de precificação ou uma cópia do fluxograma do TCU.")
witness("PLAN_LIMIT","PLAN","A associação não deve ser desenhada como extração de quantidades, cálculo de preços ou automação do orçamento inteiro.")
witness("PLAN_TIME","PLAN","A duração fica **não reequilibrada, por pedido do usuário**")
witness("OLD_FLOW","SCAN_ORIGINAL","Projeto → Serviços e quantidades → Custos de referência → Planilha orçamentária.")
witness("OLD_CAPTION","SCAN_ORIGINAL","Esquema simplificado; síntese visual autoral baseada em TCU [2014, p. 18, 20–21, 37–38].")

meta_quote=portal.split("L42:")[0]
review["references"]=[{"id":"R_TCU","citation_key":"2014","identity":{"title":title,"author":"TCU","year":"2014","identifier":url},"entry":{"source":"BIB","quote":bib.strip()},"verification":{"status":"PASS","reason":"Conferi título, autoria institucional completa, ano 2014 e URL no portal/ficha original. As marcas [TCU, 2014] e TCU [2014, páginas...] apontam à mesma obra; a chave interna 2014 resolve ambas sem dispensar o nome visível TCU.","anchor":{"source":"M_PORTAL","quote":meta_quote}},"publication_status":{"status":"PASS","state":"checked_no_notice","reason":"A página oficial reaberta nesta tarefa apresenta o manual de 2014 sem aviso de correção/retratação nesse registro; uso conceitual da edição, sem alegação sobre legislação vigente.","anchor":{"source":"M_PORTAL","quote":meta_quote}},"consulted_sources":["TCU"]}]
reader={"assumed_knowledge":["Fundamentos de Ciência da Computação","Noções gerais de dados textuais, modelos e grafos"],"not_assumed":["Engenharia Civil","Orçamentação de obras","SINAPI e seus catálogos","Leitura prévia do artigo"],"explanation_policy":"Abertura oral de congresso: preparar serviços, quantidades, custo unitário e planilha antes da associação; a tela seguinte define SINAPI e apresenta o tubo. A abertura não ensina um orçamento completo nem a metodologia computacional inteira."}
review["profile_overrides"]={"audience":"Cientistas da Computação no ENIAC, sem formação prévia em Engenharia Civil ou leitura prévia do artigo","reader_context":reader}
review["contract"].update(operation="review",position="embedded",before_is_boundary=False,after_is_boundary=False,audience=review["profile_overrides"]["audience"],reader_context=reader,purpose="Auditar apenas especificação textual e fala da nova abertura inserida entre capa e antiga tela 2, agora 3; preservar 13 telas/notas antigas e não reequilibrar o tempo nesta rodada, sem certificar duração total ou adequação a 10/12 minutos; não certificar diagrama renderizado neste gate",permitted_sources=["NOVA-ABERTURA.md e PLANEJAMENTO.md desta abertura","Manual TCU 2014 autorizado e sua extração, páginas impressas 18, 20–21 e 37–38","Metadados primários TCU v4 autorizados e reabertura da mesma página institucional","src/chain_kg/pipeline.py e artigo SBC para o recorte próprio","ROTEIRO-FALA-12MIN.md anterior somente como contexto das fronteiras","AGENTS.md, perfil-escrita.json e skill científica local com seus recursos"],excluded_sources=["Redação ou alteração da dissertação e capítulos não autorizados","Outras fontes externas e alegações de vigência legal","README como prova substituta do código","Edição de imagens, aplicativo ou 13 telas/falas antigas","Certificação visual do diagrama ainda fora deste escopo textual","Reequilíbrio de duração ou novos resultados experimentais"])
review["reviewer"]={"id":"Codex /root/final_scientific_validation; revisor distinto do editor da nova abertura","kind":"agent","independent":True}

def rows(uid,data,extra=(),prefix="F"):
    local=[units[uid]["source"],units[uid]["target"]] if units[uid]["kind"]=="transition" else [uid]
    if units[uid]["kind"] in {"section","document","fragment"}:
        local=[u["id"] for u in units.values() if u["kind"] in {"sentence","heading"} and units[uid]["start"]<=u["start"] and u["end"]<=units[uid]["end"]]
    for n,line in enumerate([s.strip() for s in data.strip().splitlines() if s.strip()],1):
        status,reason=line.split("|",1)
        key=(uid,f"{prefix}{n:02d}")
        assert key not in checks and status in {"P","N","F","U"},key
        checks[key]={"unit":uid,"criterion":key[1],"status":{"P":"PASS","N":"NA","F":"FAIL","U":"UNKNOWN"}[status],"reason":reason,"anchors":[{"ref":w} for w in [*local,*extra]]}

if __import__("sys").argv[1:]==["--sources-only"]:
    review.update(sources=sources,witnesses=witnesses)
    (BASE/"review-texto.json").write_text(json.dumps(review,ensure_ascii=False,indent=2)+"\n")
    print(json.dumps({"sources":len(sources),"references":len(review["references"]),"scope":"TEXT_ONLY_NOT_APPROVED"}))
    raise SystemExit(0)

# The explicit unit/criterion judgments follow; no rule fills scientific PASS states.
rows("H0001","""
P|Título editorial nomeia a ponte entre projeto e orçamento, sem anunciar um experimento.
P|Do projeto ao orçamento identifica origem e destino temáticos; título nominal dispensa verbo.
P|O título não promete orçamento automatizado; a própria abertura delimita o recorte.
P|Projeto e orçamento são objetos nomeados diretamente, sem pronome concorrente.
P|O alcance é a nova contextualização, não o orçamento integral executado pelo estudo.
P|O planejamento define exatamente esta ponte antes do exemplo do tubo.
N|O título autoral não atribui proposição específica a uma fonte externa.
N|A direção temática não declara causa de desempenho.
N|Não há quantidade, medida ou estatística no título.
N|Não há comparação de resultados ou superioridade.
N|Não se enuncia inferência ou certeza estatística.
P|Orçamento será situado por serviços/quantidades/custos na própria abertura; o título apenas anuncia esse assunto.
P|O título anuncia a preparação do domínio, sem pressupor conhecimento de regra civil.
P|Origem e destino mantêm uma relação temática legível, sem inciso ambíguo.
N|É rótulo autoral do roteiro, sem paráfrase de título publicado.
N|O rótulo não descreve execução automática ou algoritmo.
P|É nome de contextualização, não alegação de que o estudo produziu um orçamento.
P|Projeto e orçamento estão grafados corretamente.
N|Não se usa desfecho, categoria de sucesso ou medida.
N|Não há alegação de ausência ou abrangência de busca.
P|Origem organizational: título escolhido no planejamento para a nova inserção.
N|Nenhuma proposição externa é afirmada pelo título nominal.
""",("PLAN_SIMPLE",))

rows("H0002","""
P|O rótulo distingue cópia visível de fala de apoio.
P|Construção nominal identifica a camada de apresentação.
P|Visível significa conteúdo destinado à tela, não legibilidade certificada de imagem.
P|O rótulo se refere à subseção imediatamente seguinte.
P|O alcance é a cópia da nova abertura, sem quantificador científico.
P|O planejamento distingue o texto visível e a fala, antes da geração.
N|Nome editorial próprio não atribui achado a terceiros.
N|Não existe relação causal no rótulo.
N|Não há valor, frequência ou medida.
N|Não se compara desempenho de técnicas.
N|Não há teste ou estimativa estatística.
N|O rótulo não usa conceito técnico dependente de definição.
N|Não há conceito civil no nome da camada.
P|Duas palavras indicam função editorial sem sobrecarga.
N|O rótulo é autoral, sem material emprestado.
N|Não há descrição de procedimento computacional.
P|Destino editorial não é tratado como imagem já aprovada.
P|Visível está acentuado e concorda com texto.
N|Não se introduz medida ou regra de sucesso.
N|Não há declaração de nulidade ou exaustividade.
P|Inventário classifica a unidade como rótulo organizacional.
N|Não há proposição de terceiros neste rótulo.
""")

rows("H0003","""
P|O rótulo anuncia o corpo destinado à exposição oral.
P|Fala é título nominal de uma camada, sem proposição sintaticamente incompleta.
P|A camada é oral; não indica ensaio medido ou tempo de execução.
P|O referente é o conjunto de parágrafos seguintes da nova abertura.
P|O rótulo não amplia o escopo para notas antigas.
P|O plano prevê fala integral nova mantendo os corpos anteriores.
N|É nome de organização própria, sem atribuição externa.
N|O rótulo não contém causalidade.
N|Não há duração, número ou valor estatístico.
N|Não se compara desempenho ou tempo.
N|Não se apresenta estimativa ou certeza científica.
N|Fala não exige definição técnica para esse público.
N|A camada editorial não demanda conceito de Civil.
P|Uma palavra identifica claramente a função dos próximos parágrafos.
N|O rótulo não é empréstimo de fonte científica.
N|Não há algoritmo ou transformação descrito no título.
P|Fala designa conteúdo para apresentar, sem presumir ensaio humano executado.
P|Fala está grafada corretamente.
N|Nenhuma medida ou critério de sucesso é introduzido.
N|Não há alegação de ausência ou cobertura de busca.
P|Origem organizational do rótulo é a estrutura do roteiro.
N|Não existe proposição externa nessa designação editorial.
""")

rows("F0001","""
P|Três operações externas foram examinadas: identificar serviços, quantificá-los e avaliar custos unitários.
P|Orçamentar é o processo; serviços e seus custos são os objetos explicitamente nomeados.
P|Custos unitários significa valor por unidade de serviço, explicitado na fala; avaliar não é adjetivo de superioridade.
P|Seus retoma serviços, não projeto ou estudo computacional.
P|Envolve apresenta componentes do processo de referência do manual, sem afirmar sequência completa ou vigência legal.
P|TCU p.37 relaciona/quantifica serviços e calcula custos unitários em etapas distintas.
P|A citação TCU está nesta frase e o trecho do processo sustenta as três operações.
N|A frase descreve componentes de um processo, sem atribuir ganho causal à tecnologia.
P|As grandezas são quantidade de serviço e custo por unidade; não há preço numérico ou base monetária inventada.
N|Não se compara orçamento, método ou desempenho entre estudos.
N|Não se apresenta estimativa numérica ou precisão estatística.
P|Quantificar e unitário são termos de medida; a fala local explicita o sentido de custo unitário, sem sigla civil opaca.
P|A própria frase apresenta serviços/quantidades/custos como partes da orçamentação, em vez de exigir conhecer esse processo.
P|Identificar, quantificar e avaliar são infinitivos paralelos com objetos recuperáveis.
P|A paráfrase preserva o processo conceitual do TCU e mantém crédito na própria frase.
P|A abertura enumera operações relevantes e seus objetos; não reivindica ensinar ou executar a precificação completa.
P|Envolve descreve o contexto do manual, sem dizer que nosso método calcula custos.
P|Orçamentar, serviços e unitários mantêm acentuação e paralelismo.
P|Custo unitário mantém o significado custo por unidade de serviço, correspondente à definição do TCU p.18.
N|Não há alegação de ausência de procedimentos ou alternativas.
P|Cada uma das três parcelas externas possui citação local e apoio consultado do manual identificado.
P|Confrontei p.18 e p.37 do PDF original e sua extração, sem tratar metadados como leitura do conteúdo.
""",("TCU_PROCESS","TCU_QUANT","TCU_COST","TCU_UNIT"))

rows("F0002","""
P|Inventariei projeto, serviços/quantidades, referências de custo e planilha como síntese factual simplificada.
P|As setas identificam os objetos de origem e chegada do esquema, não agentes de automação.
P|Custos de referência são apoio à avaliação de serviços; simplificado não significa orçamento completo.
P|Cada rótulo nomeia seu objeto; a legenda seguinte qualifica este mesmo esquema.
P|A leitura é delimitada pelo esquema simplificado; não se apresenta a sequência como receita completa ou única.
P|TCU p.37 parte do projeto/serviços e usa sistemas referenciais; p.20–21 descreve a planilha.
P|A linha corrigida contém sua própria citação [TCU, 2014], sem depender do crédito da legenda seguinte.
N|As setas indicam organização de informação, não causa de benefício econômico ou qualidade.
P|Quantidade e referência de custo são tipos de informação; nenhum número ou preço foi atribuído ao esquema.
N|A direção das setas não é ranking de técnicas ou comparação de desempenho.
N|Não se afirma precisão estatística ou validade de um orçamento estimado.
P|Projeto e planilha são explicados na fala da mesma tela; referência é dado de custo consultável, sem supor conhecer SINAPI ainda.
P|O esquema expõe quais informações entram na organização do orçamento para o público sem Civil.
P|A sequência de quatro zonas é legível no texto; a legibilidade do desenho será examinada em outro gate.
P|A síntese tem citação local e legenda de autoria; não é reproduzida como figura original do TCU.
P|É visão de organização, não algoritmo de cálculo: omite deliberadamente a precificação completa, declarada pelo qualificador e plano.
P|O esquema não é apresentado como execução real do nosso sistema.
P|Referência e planilha orçamentária conservam acentuação; setas separam os rótulos.
P|Quantidades/custos são grandezas distintas, mantidas sem confundir valor unitário com quantidade ou total calculado.
N|Não se alega ausência de outras etapas; o TCU ainda descreve BDI, não negado pelo esquema simplificado.
P|O reparo resolveu o crédito local da proposição externa; cada vínculo factual é apoiado no manual.
P|Confrontei as passagens p.20–21 e p.37–38 do original; o esquema continua mais limitado que o fluxo completo da fonte.
""",("TCU_PROCESS","TCU_REF","TCU_SHEET","TCU_BDI","PLAN_SIMPLE"))

rows("F0003","""
P|Examinei três funções: esquema simplificado, autoria da síntese prevista e base conceitual TCU com páginas.
P|Esquema é o objeto da legenda; autoral qualifica a representação e baseada indica a fonte do conteúdo.
P|Simplificado limita a abrangência; autoral distingue redesenho esquemático de cópia do fluxograma original.
P|A legenda se refere ao fluxo imediatamente anterior, sem antecedente gráfico externo indeterminado.
P|As páginas indicam os trechos usados, não leitura integral ou atualização legal do manual.
P|O plano prevê síntese própria e as páginas citadas tratam custo unitário, planilha e processo.
P|A base externa é explicitamente TCU nesta frase; as páginas foram localizadas no original.
N|Não se atribui efeito causal a simplificação ou desenho.
P|18, 20–21 e 37–38 são páginas impressas, conferidas como PDF 23, 25–26 e 42–43, não resultados científicos.
N|A legenda não compara desempenho ou qualidade entre métodos.
N|Não se formula teste, estimativa ou certeza empírica.
P|TCU é a autoria institucional identificada na bibliografia; páginas por extenso evita a segmentação indevida do p. original.
P|O qualificador simplificado previne o leitor sem Civil de tomar o esquema como procedimento completo.
P|O ponto e vírgula liga qualificação e autoria; a referência agora permanece inteira em uma unidade.
P|Crédito e síntese autoral estão transparentes; não se reivindica autoria das definições do manual.
N|A nota de autoria não descreve um mecanismo computacional ou rotina de cálculo.
P|A legenda especifica a representação a produzir; este exame textual não certifica a imagem renderizada.
P|Síntese, simplificado e páginas estão grafados corretamente; intervalos de páginas preservam o sentido.
N|As páginas são localizadores bibliográficos, sem medida ou regra de sucesso.
N|Não se declara inexistência de outras etapas ou abrangência de literatura.
P|Origem da representação é proposta própria e origem dos conceitos é TCU, com crédito explícito na mesma unidade.
P|Os quatro núcleos de páginas citados foram lidos no PDF e correspondem ao conteúdo usado na síntese, sem inventar paginação.
""",("TCU_UNIT","TCU_SHEET","TCU_PROCESS","PLAN_SIMPLE"))

rows("F0004","""
P|Proposição própria de recorte: associar uma descrição a um serviço de referência.
P|Nosso identifica o estudo; a seta define a entrada textual e a saída pretendida.
P|Referência é o item de serviço em catálogo, explicitado na fala e na próxima tela.
P|Nosso retoma os autores apresentados na capa, não o TCU.
P|O recorte não promete código único, acerto universal ou orçamento completo.
P|Artigo e interface run_pipeline trabalham com texto e retornam candidatos/desambiguação de serviços.
N|A frase descreve o estudo próprio, sem proposição emprestada ao TCU.
N|A seta não atribui melhora causal a modelos ou grafo.
N|Não há valor, frequência ou estatística de resultados.
P|A faixa diferencia vinculação de orçamento completo, sem comparar desempenho.
N|Não se oferece garantia estatística de associação correta.
P|Descrição e referência são noções de vinculação; catálogo será concretizado por SINAPI na próxima tela, sem usar sigla antes de definir.
P|O recorte distingue identificar um serviço de quantificar/precificar a obra, dependência civil preparada pela abertura.
P|Entrada e saída permanecem na mesma expressão, sem verbo ou referente oculto material.
N|O objetivo é do próprio artigo apresentado, não uma definição de terceiro apropriada.
P|A interface de entrada/saída é proporcional a uma declaração de recorte; a metodologia computacional será exposta depois.
P|Recorte mantém estatuto de tarefa, sem apresentar novo resultado experimental.
P|Descrição, serviço e referência estão acentuados corretamente.
N|Não se define medida de acerto nesta declaração de alvo.
N|Não se afirma ausência de efeito ou capacidade de outros estudos.
P|Origem own_method com suporte no artigo e no código inspecionado.
N|Não existe proposição de terceiros no recorte do próprio trabalho.
""",("ART_TARGET","PIPE_INPUT","PIPE_OUTPUT","CONTEXT_BEFORE","CONTEXT_AFTER"))

rows("F0005","""
P|Limitação própria: o estudo não calcula o orçamento completo.
P|O sujeito elíptico nós retoma nosso recorte e os autores da capa.
P|Completo é o processo mais amplo de serviços/quantidades/custos, contrastado com a associação.
P|Não calculamos refere-se ao método apresentado, não ao processo institucional TCU.
P|A negação é restrita ao recorte próprio e não nega que um orçamento possa ser calculado por outros meios.
P|Artigo define vinculação e o código recebe texto e devolve decisões/candidatos, sem uma saída de orçamento integral.
N|A limitação se refere ao próprio método, sem nova atribuição externa.
N|Não se afirma ausência de efeito causal.
N|Não há zero numérico, percentual ou tempo de execução alegado.
P|O contraste é entre alcance da associação e cálculo orçamentário completo, sem ranking de qualidade.
N|A negação não é resultado de teste estatístico ou prova de equivalência.
P|Orçamento foi situado pelas operações do texto visível; completo não esconde um termo técnico novo.
P|A limitação impede que o público interprete a vinculação como automação de toda a atividade civil.
P|A frase simples preserva o alcance da negação sobre orçamento completo.
N|O enunciado é limitação própria, não paráfrase de uma obra externa.
N|A frase limita o escopo; não pretende descrever um mecanismo ausente.
P|O presente negativo corresponde à interface e às saídas observadas, sem ampliar para todo código do repositório.
P|Não e orçamento mantêm acentuação; o verbo plural retoma os autores.
N|Não se usa uma regra de acerto ou desfecho experimental.
P|A ausência é delimitada à tarefa desta pipeline, verificada por entrada/saídas e objetivo, não inferida da falta de README.
P|Origem own_method/limitação, apoiada em artigo e código.
N|Não há proposição externa na declaração do alcance próprio.
""",("PIPE_RUN","PIPE_OUTPUT","ART_TARGET","PLAN_LIMIT"))

rows("F0006","""
P|Anúncio organizacional: situar a tarefa no orçamento antes da explicação computacional.
P|Vamos situar tem o apresentador como agente e a tarefa como objeto.
P|Antes indica ordem da exposição, não uma ordem obrigatória de todo projeto.
P|A tarefa retoma a associação anunciada na capa; modelos/grafos são o tema já nomeado ali.
P|A frase organiza esta apresentação, sem classificar todo o campo da orçamentação.
P|O plano determina inserir contexto entre capa e exemplo, sem antecipar a metodologia.
N|Anunciar a ordem própria não atribui resultado ou definição a terceiros.
N|Antes expressa ordem narrativa, sem causalidade científica.
N|Não há quantidade, duração ou medida.
N|Não se compara desempenho de abordagens.
N|A frase não apresenta teste ou certeza estatística.
P|Modelos/grafos são termos gerais de Computação já nomeados na capa; a frase não depende de algoritmo especializado.
P|Orçamentação é assunto que a frase anuncia explicar imediatamente, não requisito civil pressuposto.
P|A oração inicial e a principal deixam clara a pausa de contextualização.
N|É anúncio autoral da organização, sem material científico emprestado.
N|Não se descreve funcionamento de modelo ou grafo, apenas se anuncia que virá depois.
P|Vamos situar é ação imediata da fala, sem narrar um plano de experimento como executado.
P|Orçamentação está acentuada e a locução antes de falar mantém regência correta.
N|Não se usa medida, desfecho ou regra de sucesso.
N|Não há alegação de ausência ou de busca exaustiva.
P|Origem organizational do anúncio, documentada no planejamento da inserção.
N|Não existe proposição de terceiros nesta organização da exposição.
""",("CONTEXT_BEFORE","PLAN_SIMPLE"))

rows("F0007","""
P|Examinei origem nos serviços do projeto e três operações: identificar execução, quantificar e estimar custo unitário.
P|Orçamento é o processo; o que será executado são serviços e quantidades/custos são as grandezas associadas.
P|Medir quantidades não promete medição exata; o manual admite cálculo/estimativa conforme o serviço.
P|Os serviços são os previstos no projeto; os custos unitários pertencem a esses serviços, sem referente oculto.
P|É preciso exprime a caracterização conceitual do processo detalhado pelo TCU, sem enunciar obrigação legal vigente.
P|P.37 relaciona serviços a partir do projeto, calcula quantitativos e custos; p.38 detalha contagem/geometria/estimativa.
P|O TCU sustenta as parcelas na mesma frase citada, não apenas o tema geral de orçamento.
N|A sequência de operações não é alegação de efeito causal de software.
P|Quantidades e custos são grandezas por serviço, sem valores numéricos de obra ou preço corrente inventados.
N|Não há comparação de métodos ou desempenho.
N|A palavra estimar identifica a operação, sem trazer estimativa numérica, teste ou garantia de precisão.
P|Identificar o que será executado explica serviços; custo unitário será definido na mesma fala, sem sigla nova.
P|O processo é desdobrado em operações compreensíveis para quem não conhece orçamentação civil.
P|Os dois-pontos explicam a origem no projeto; os infinitivos seguem estrutura paralela.
P|A paráfrase preserva as operações conceituais da fonte, com crédito na própria frase.
P|Entradas do projeto e operações relevantes estão explicadas no nível introdutório; não se promete um algoritmo completo de preço.
P|A frase caracteriza um processo, sem relatar que ele foi executado por nosso sistema.
P|Serviços, projeto, quantidades e custos unitários mantêm acentuação/concordância.
P|Quantidades são de serviços; custo unitário continua custo por unidade, sem virar total ou métrica de acerto.
N|Não se afirma ausência de outras etapas, documentos ou condicionantes de orçamento.
P|Todas as parcelas externas são citadas e mapeadas às passagens do TCU consultadas.
P|Confrontei as páginas impressas 37–38 no PDF original e distingui processo conceitual de texto legal histórico.
""",("TCU_PROCESS","TCU_QUANT","TCU_COST","TCU_UNIT","TCU_BDI"))

rows("F0008","""
P|Duas proposições externas: definição de custo unitário e estrutura informacional da planilha.
P|Custo unitário é definido por unidade de serviço; planilha é o sujeito que reúne os campos explicitados.
P|Valores dos itens engloba preços unitários/totais, sem confundi-los com quantidade ou custo total calculado.
P|A unidade de serviço retoma o serviço orçado; a planilha é a representação introduzida no esquema.
P|A definição é conceitual, sem preço vigente ou regra legal nova e sem afirmar exatidão de todo orçamento.
P|TCU p.18 define custo por unidade; p.20 enumera descrição, unidade, quantidade, preços unitário e total.
P|A mesma citação local apoia duas parcelas diferentes, cada qual com passagem própria conferida.
N|Definir campos e medida não atribui benefício causal a uma ferramenta.
P|Custo unitário é valor por unidade e quantidade é grandeza do serviço; não há moeda/preço numérico ou denominador empírico a inventar.
N|Não se compara superioridade ou equivalência de métodos.
N|A definição e a lista de campos não são estimativa estatística ou alegação de significância.
P|A frase define custo unitário e apresenta campos da planilha, tornando recuperáveis os termos civis usados na abertura.
P|A definição e a composição da planilha fornecem as dependências necessárias ao público sem formação civil.
P|A coordenação e separa duas definições relacionadas sem ocultar suas unidades de interpretação.
P|A paráfrase mantém sentido e crédito TCU, sem copiar integralmente a redação da definição/fonte.
P|O contrato da planilha é explícito pelos campos; não se pretende ensinar composição de custos, BDI ou fórmula completa da obra.
P|O presente define conceito da edição 2014, sem alegar nova medição ou custo corrente.
P|Unitário, serviço, reúne e descrições mantêm acentuação, concordância e paralelismo da enumeração.
P|O nome custo unitário corresponde a custo por unidade de serviço, como na fonte; não é tratado como preço total da obra.
N|Não há alegação de ausência, equivalência estatística ou abrangência de busca.
P|Definição e estrutura são proposições externas com citação nesta frase e apoios específicos p.18/p.20–21.
P|Confrontei a definição e colunas no original, inclusive a distinção entre unitário e total, sem inferir pelo título do manual.
""",("TCU_UNIT","TCU_SHEET","TCU_COLUMNS"))

rows("F0009","""
P|Proposição própria: associar descrição de serviço à referência em catálogo é o recorte do estudo.
P|Recorte tem como conteúdo a ação associar; descrição é entrada e referência é alvo.
P|Referência no catálogo designa item de serviço, não quantidade extraída nem orçamento total.
P|Sua refere-se ao serviço descrito; nosso identifica o trabalho dos autores apresentados na capa.
P|O enunciado limita a tarefa, sem prometer associação perfeita ou um único código por descrição.
P|O artigo define vinculação a itens SINAPI; run_pipeline recebe texto e produz candidatos/desambiguação.
N|O alvo é do estudo próprio, sem proposição externa atribuída ao manual.
N|A ação de associar não é convertida em prova causal de melhoria.
N|Não há número de itens, taxa de acerto ou valor monetário.
P|O contraste é de alcance com a atividade de orçamento, sem comparar qualidade ou desempenho.
N|Não se enuncia certeza estatística de vinculação.
P|Catálogo é coleção de referências; a próxima tela o concretiza como SINAPI, ainda sem sigla civil não definida nesta abertura.
P|A frase distingue identificar o serviço de estimar suas quantidades/custos; essa distinção foi preparada pelo contexto da própria tela.
P|A construção é nosso recorte é associar, com entrada e alvo recuperáveis sem premissa sintática adicional.
N|É descrição da finalidade própria, não uma definição externa reclassificada como autoral.
P|O enunciado delimita entrada/saída; a metodologia completa permanece para as telas seguintes, sem nome de ferramenta usado como prova.
P|Recorte é objetivo investigado, não afirmação de que toda associação foi correta.
P|Descrição, serviço, referência e catálogo preservam acentuação; à sua referência mantém crase correta.
N|Não se define medida de sucesso na frase de finalidade.
N|Não se nega capacidade ou etapa de estudos externos.
P|Origem own_method, com evidência no artigo e no código do próprio estudo.
N|Nenhuma proposição de terceiro está presente nesta delimitação própria.
""",("ART_TARGET","PIPE_INPUT","PIPE_OUTPUT","CONTEXT_AFTER"))

rows("F0010","""
P|Duas limitações próprias examinadas: não estimar quantidades de serviços e não calcular orçamento completo.
P|Nós é o sujeito elíptico dos dois verbos; quantidades e orçamento são objetos distintos.
P|Quantidades significa quantidade de serviços da obra, não atributos como dimensão nominal que o vinculador pode interpretar.
P|As quantidades retoma a operação orçamentária recém-explicada, não o número de códigos candidatos.
P|As negações se restringem à pipeline e finalidade deste estudo, sem conclusão sobre todos os códigos do repositório.
P|O artigo trata quantidade como metadado de proveniência; entrada textual e saída de candidatos/desambiguação foram conferidas no código.
N|As limitações são do próprio método, sem nova afirmação externa.
N|Não estimar quantidade não é alegação de ausência causal de um efeito.
P|Quantidade é objeto não estimado nesta tarefa; nenhum zero, frequência ou resultado numérico foi inventado.
P|O alcance do vinculador é contrastado com etapas do orçamento, sem comparar desempenho.
N|A negativa de escopo não vem de teste estatístico ou de equivalência.
P|Quantidades e orçamento já foram situados; a negativa não introduz técnica civil nova.
P|A limitação impede confundir referência de serviço com medição/precificação da obra.
P|Nem coordena duas negações paralelas, com alcance determinado para cada objeto.
N|É limitação própria apoiada nos registros do método, sem paráfrase de terceiro.
N|A unidade declara fronteiras; não descreve mecanismo cuja transformação esteja sendo omitida.
P|O presente negativo corresponde ao contrato observado de texto→referências, sem inventar experimento de estimação.
P|Não, quantidades e orçamento mantêm acentuação e paralelismo verbal.
P|Quantidade de serviço não é confundida com dimensão nominal ou contagem de candidatos; nenhuma medida de acerto é derivada da negação.
P|A ausência é delimitada à tarefa observada e sustentada por interface/saídas e escopo do artigo, não por falta genérica de relato.
P|As duas limitações têm origem own_method e apoios próprios localizados.
N|Não há proposição de terceiros nessas limitações.
""",("ART_QUANT","PIPE_INPUT","PIPE_PRODUCT","PIPE_OUTPUT","ART_TARGET","PLAN_LIMIT"))

rows("F0011","""
P|Anúncio organizacional liga a associação delimitada ao exemplo da próxima tela.
P|Essa associação é o objeto que o apresentador e a plateia acompanharão; o exemplo é a concretização anunciada.
P|Associação significa descrição→referência no catálogo, não execução de orçamento completo.
P|Essa retoma a associação de F9, e agora remete à antiga tela 2 imediatamente seguinte.
P|O anúncio se limita a um exemplo didático, sem generalizar desempenho ou correção.
P|A fala seguinte define SINAPI e começa Vamos acompanhar um tubo para esgoto.
N|Anunciar a própria sequência não atribui fato científico a fonte externa.
N|A transição não contém relação causal.
P|Um exemplo indica a instância que será mostrada, não amostra estatística ou unidade de avaliação nova.
N|Não se compara desempenho ou resultado de métodos.
N|Não há inferência estatística ou garantia de certeza.
P|Associação retoma a tarefa já definida e instalação apenas nomeia o campo do exemplo que será explicado a seguir.
P|A frase prepara o exemplo civil em vez de presumir conhecimento de tubo/esgoto ou catálogo.
P|A construção focalizadora É essa associação mantém ligação inequívoca entre recorte e próximo movimento.
N|É anúncio autoral de organização, sem conteúdo externo emprestado.
N|A frase remete a exemplo, sem apresentar nome de algoritmo como mecanismo.
P|Vamos acompanhar anuncia exposição didática, não uma nova execução experimental.
P|É, associação e instalação estão acentuados; acompanhar concorda com vamos.
N|Não se utiliza medida de sucesso ou desfecho operacional.
N|Não se alega ausência, nulidade ou abrangência de busca.
P|Origem organizational demonstrada pela correspondência com o início da tela seguinte.
N|Não existe proposição externa na ponte para o exemplo próprio.
""",("CONTEXT_AFTER","CONTEXT_EXAMPLE"))

rows("P0001","""
P|Função: situar as operações de orçamento antes da associação.
P|O manual sustenta identificação, quantificação e custo unitário; nenhuma conclusão de desempenho é inferida.
P|A enumeração introduz os objetos que serão organizados no fluxo seguinte.
P|As três operações têm papéis distintos e não repetem a mesma tarefa.
P|O parágrafo cumpre contextualização curta para a plateia sem Civil.
P|A citação TCU está na própria frase e se aplica às três operações.
P|O estatuto permanece processo conceitual, sem virar execução do estudo próprio.
""",("TCU_PROCESS","TCU_COST"),"P")
rows("P0002","""
P|Função: apresentar a organização simplificada dos insumos de orçamento.
P|Projeto/quantidades/referências/planilha têm apoio localizado; as setas não demonstram automação ou benefício causal.
P|Os rótulos seguem da informação de projeto ao documento de orçamento, com qualificação de simplificação na legenda adjacente.
P|Cada zona acrescenta um tipo de informação, sem repetição de uma promessa genérica.
P|O fluxo dá contexto ao recorte e não substitui metodologia de precificação.
P|A citação agora está na própria linha; o crédito não depende somente da legenda.
P|Quantidades, custos e planilha continuam objetos de contexto, sem virar saídas da pipeline.
""",("TCU_PROCESS","TCU_REF","TCU_SHEET","PLAN_SIMPLE"),"P")
rows("P0003","""
P|Função: declarar autoria prevista, fonte e alcance do esquema.
P|A legenda qualifica a representação com base nas páginas efetivamente lidas, sem certificar o render.
P|A nota vem logo após o fluxo e suas páginas estão integradas em uma única unidade.
P|Simplificação, autoria e localização da fonte exercem controles diferentes, sem repetição vazia.
P|É transparência adequada à especificação textual do diagrama.
P|TCU e páginas estão na própria legenda, sem se confundir com resultado próprio.
P|Mantém-se síntese autoral baseada em fonte institucional, sem aparentar reprodução da figura original.
""",("TCU_UNIT","TCU_SHEET","TCU_PROCESS","PLAN_SIMPLE"),"P")
rows("P0004","""
P|Função: destacar o alvo específico do estudo em relação ao contexto amplo.
P|O artigo e a interface do código apoiam descrição→referência; não se deduz acerto garantido.
P|Entrada e saída são apresentadas antes da ressalva de alcance.
P|A faixa resume o recorte para orientar o restante da fala, com função distinta do orçamento contextual.
P|O destaque corresponde à pesquisa apresentada na capa e à próxima tela.
P|Nosso retoma o estudo, não atribui ao TCU a vinculação computacional investigada.
P|A mudança para a tarefa própria é explicitada; não mistura quantificação de obra com referência de serviço.
""",("ART_TARGET","PIPE_OUTPUT","CONTEXT_AFTER"),"P")
rows("P0005","""
P|Função: limitar o alcance da faixa de associação.
P|Entrada/saídas do código e objetivo do artigo delimitam que o estudo não entrega orçamento integral.
P|A limitação aparece imediatamente após o recorte que qualifica.
P|A negativa acrescenta fronteira necessária, em vez de repetir o alvo sem função.
P|A ressalva evita uma leitura de automação ampla indevida na abertura.
P|Não calculamos tem alcance sobre nosso método e orçamento completo, não sobre as fontes citadas.
P|A tarefa própria permanece identificação de referência, sem ampliar a saída para preços e totais.
""",("ART_TARGET","PIPE_OUTPUT","PLAN_LIMIT"),"P")
rows("P0006","""
P|Função: anunciar a contextualização que a fala desenvolverá.
P|A ordem da fala decorre do plano, não de inferência científica sem premissa.
P|O assunto orçamento é anunciado antes das operações do parágrafo seguinte.
P|A retomada da tarefa da capa tem função de ligação, sem repetir um resultado.
P|A frase abre a ponte narrativa, sem antecipar o mecanismo completo.
P|Antes de falar limita a ordem da exposição, não uma condição universal de orçamento.
P|O estatuto continua anúncio editorial, sem virar validação de modelos/grafos.
""",("CONTEXT_BEFORE",),"P")
rows("P0007","""
P|Função: explicar processo, custo unitário e planilha em linguagem acessível.
P|As operações têm base p.37–38, a definição p.18 e campos p.20–21; não se inventa uma nova regra de formação de preço.
P|Serviços/quantidades/custos são situados antes da explicação de unidade e da estrutura da planilha.
P|F8 especifica conceitos usados em F7; a retomada de custo unitário tem função definidora.
P|O parágrafo fornece contexto civil necessário antes da delimitação própria.
P|Cada frase externa possui citação TCU local; a segunda citação apoia duas parcelas mapeadas separadamente.
P|O universo permanece o processo conceitual da edição 2014; não se converte em obrigação legal vigente ou preço atual.
""",("TCU_PROCESS","TCU_QUANT","TCU_COST","TCU_UNIT","TCU_COLUMNS"),"P")
rows("P0008","""
P|Função: declarar o alvo próprio e suas duas fronteiras de escopo.
P|Artigo/código sustentam vinculação a referências; as negativas de quantidade/orçamento delimitam esse contrato, sem novos resultados.
P|A associação é declarada antes de limitar o que ela não calcula.
P|A negativa acrescenta escopo à declaração de alvo, sem repetir a descrição do orçamento.
P|O parágrafo retorna do contexto à pesquisa apresentada.
P|Não estimamos/nem calculamos limita a tarefa própria, não uma capacidade geral de LLMs.
P|Quantidades continuam grandeza de obra e não são confundidas com atributos como dimensão nominal.
""",("ART_TARGET","ART_QUANT","PIPE_OUTPUT","PLAN_LIMIT"),"P")
rows("P0009","""
P|Função: preparar o exemplo da tela seguinte.
P|A antiga tela 2 contém o tubo anunciado; nenhuma conclusão de desempenho é extraída dele.
P|Essa associação retoma o recorte antes de anunciar o exemplo.
P|A retomada associa tarefa e caso concreto, sem redundância sem papel narrativo.
P|O fecho conduz à definição de SINAPI e ao exemplo, como o planejamento exige.
P|Um exemplo é instância didática anunciada, sem generalização de resultados.
P|O estatuto permanece exposição didática da mesma tarefa de associação.
""",("CONTEXT_AFTER","CONTEXT_EXAMPLE"),"P")

rows("T0001","""
P|F7 enumera as operações e F8 especifica custo unitário/planilha, como explicação de dependências.
P|A justaposição explicativa não transforma as etapas em inferência de qualidade.
P|Custo unitário mantém o sentido de custo por unidade de serviço e planilha retoma o documento contextual.
P|O contexto continua conceitual TCU 2014, sem passagem a legislação vigente.
P|Definição e campos acrescentam entendimento útil à enumeração anterior.
""",("TCU_UNIT","TCU_COLUMNS"),"T")
rows("T0002","""
P|F9 declara a associação e F10 delimita duas operações que não pertencem ao recorte.
P|Não/nem expressam limitação de escopo, sem uma conclusão causal.
P|Quantidades retoma a operação de orçamento, não contagem de candidatos da associação.
P|A negativa é da tarefa própria e não generaliza incapacidade de modelos de linguagem.
P|A ressalva impede confundir o objetivo com automação integral de orçamento.
""",("ART_QUANT","PIPE_OUTPUT","PLAN_LIMIT"),"T")
rows("T0003","""
P|A enumeração das operações é representada por uma organização esquemática dos objetos.
P|As setas têm função de organização, sem portanto ou promessa de execução automática.
P|Serviços/quantidades/custos retêm o mesmo sentido entre enumeração e fluxo.
P|O esquema é explicitamente simplificado, não a totalidade das etapas do manual.
P|O fluxo dá uma representação compacta das informações que o texto acaba de situar.
""",("TCU_PROCESS","PLAN_SIMPLE"),"T")
rows("T0004","""
P|O fluxo é imediatamente qualificado por alcance/autoria/fonte da síntese.
P|Esquema simplificado é qualificação, não evidência de superioridade.
P|Esquema se refere às quatro zonas anteriores, e TCU identifica a fonte conceitual.
P|A legenda conserva o fluxo como síntese limitada, não cópia ou processo completo.
P|O avanço previne interpretar a imagem futura como resultado experimental ou original do TCU.
""",("PLAN_SIMPLE",),"T")
rows("T0005","""
P|Da qualificação do contexto passa-se ao alvo específico da pesquisa.
P|Nosso recorte anuncia a mudança de contexto, sem deduzir o método do manual.
P|Nosso se refere aos autores da capa; referência é o alvo do vinculador.
P|O estudo próprio não herda a obrigação de calcular as quantidades e preços do contexto.
P|O destaque mostra onde a pesquisa se situa dentro da atividade apresentada.
""",("ART_TARGET","PLAN_LIMIT"),"T")
rows("T0006","""
P|O recorte em associação é qualificado pela negativa de orçamento completo.
P|Não calculamos exprime limite, sem concluir ausência causal de benefício.
P|Nós retoma Nosso recorte e orçamento retoma o processo mais amplo.
P|A saída não é ampliada de referência a total orçado.
P|A ressalva afasta leitura de automação de todas as operações do fluxo.
""",("PIPE_OUTPUT","PLAN_LIMIT"),"T")
rows("T0007","""
P|A nota visível é seguida da fala, com troca de camada marcada pelo título Fala.
P|Antes de falar inicia o discurso oral, sem derivar uma conclusão da ressalva.
P|Tarefa retoma a associação apresentada na capa e na faixa de recorte.
P|A fala prepara o mesmo assunto sem converter a cópia visível em uma leitura sequencial duplicada.
P|A camada oral explica o esquema que a tela apenas resume.
""",("CONTEXT_BEFORE",),"T")
rows("T0008","""
P|O anúncio da contextualização é seguido das operações e definições prometidas.
P|A passagem é especificação, sem conectivo causal artificial.
P|A tarefa continua associação situada na orçamentação, não um novo cálculo próprio.
P|O texto muda de organização autoral a conteúdo TCU com citações locais explícitas.
P|O avanço entrega contexto concreto em vez de deixar a atividade civil apenas nomeada.
""",("TCU_PROCESS","TCU_UNIT"),"T")
rows("T0009","""
P|O processo amplo é seguido da delimitação da parte investigada no estudo.
P|Nosso recorte anuncia contraste de alcance, sem alegar superioridade do vinculador.
P|Serviço e quantidades preservam seus objetos; catálogo é o repositório de referências a apresentar em seguida.
P|As operações do orçamento não são narradas como saídas realizadas pela pipeline.
P|A passagem explica por que uma tarefa de Computação se insere nesse contexto civil.
""",("ART_TARGET","ART_QUANT","PIPE_OUTPUT"),"T")
rows("T0010","""
P|O recorte e suas limitações levam ao anúncio de uma instância didática da associação.
P|É essa associação é retomada enfática, não inferência causal.
P|Essa aponta a descrição→referência, não à estimação de quantidades que foi excluída.
P|O exemplo continua ilustração, sem virar avaliação adicional.
P|O fechamento se conecta à próxima fala, que define SINAPI e apresenta o tubo.
""",("CONTEXT_AFTER","CONTEXT_EXAMPLE"),"T")

rows("S0001","""
P|Do projeto ao orçamento é entregue como contexto e recorte, sem promessa de orçamento produzido pelo estudo.
P|A abertura explica serviços, quantidades, unidade e planilha; não precisa de cálculo de preços porque não ensina orçamento completo. O exemplo do tubo já está na próxima tela e deve permanecer lá.
P|A capa anuncia associação; a abertura situa seu contexto; a antiga tela 2 entrega catálogo/SINAPI e exemplo, sem remissão circular.
P|A síntese é conceitual e autoral, a tarefa própria é delimitada e nenhuma ilustração se transforma em nova execução/resultado.
N|Não há revisão de literatura nem comparação com trabalhos anteriores; o TCU é fonte conceitual localizada.
N|O input textual especifica um diagrama, mas não incorpora nem certifica seu render; a avaliação visual é outro registro.
N|A seção é abertura contextual, não conclusão final da pesquisa.
P|Citações locais, linguagem acessível e ausência de tempo prometido atendem ao contrato; preservar notas antigas não significa manter duração total.
""",("TCU_PROCESS","TCU_UNIT","TCU_COLUMNS","CONTEXT_BEFORE","CONTEXT_AFTER","PLAN_TIME"),"S")
rows("S0002","""
P|Texto visível reúne operações, fluxo, crédito, recorte e ressalva de alcance.
P|As zonas mostram tipos de informação sem números inventados; cálculos/exemplos de preço seriam decorativos para este objetivo de contextualização.
P|A cópia é explicada pela fala da mesma tela e prepara o alvo do exemplo seguinte.
P|Esquema simplificado é distinguido de execução automática, e a faixa própria não vira orçamento completo.
N|A seção não compara estudos ou sintetiza literatura; contextualiza conceitos do manual.
N|Não há objeto gráfico incorporado neste arquivo de texto; legibilidade e créditos na imagem serão examinados pelo coordenador.
N|O texto não exerce função de conclusão científica final.
P|A linha do fluxo recebeu citação própria e a legenda páginas integra; nenhuma duração ou contador foi acrescentado.
""",("TCU_PROCESS","TCU_SHEET","PLAN_SIMPLE","PLAN_LIMIT"),"S")
rows("S0003","""
P|Fala situa a atividade civil, explica medidas/campos e retorna à associação investigada.
P|As definições dão ao público o contexto necessário; o tubo da próxima tela basta como exemplo do recorte. A fala não promete ensinar composição completa de preços ou executar o orçamento.
P|Abertura oral vem após a capa e termina anunciando exatamente o exemplo entregue na tela seguinte.
P|Definições TCU não se tornam resultados nossos, e o recorte não é apresentado como ganho causal ou medição nova.
N|Não há trabalhos relacionados nem comparação bibliográfica nesta fala de contextualização.
N|A seção é texto oral, sem objeto a renderizar ou inspecionar neste gate.
N|O fecho é transição para o exemplo, não conclusão final do trabalho.
P|As duas frases externas têm crédito local; a fala não altera notas antigas nem declara adequação temporal a 10/12 minutos.
""",("TCU_UNIT","TCU_COLUMNS","ART_TARGET","CONTEXT_BEFORE","CONTEXT_AFTER","PLAN_TIME"),"S")

rows("G0001","""
P|O fragmento explica contexto amplo e delimita associação, preservando a finalidade de ponte entre capa e exemplo.
P|As únicas alterações de texto foram os reparos de crédito/segmentação feitos pelo coordenador; não houve mudança de método, números ou resultado próprio.
P|Conferi capa→abertura e abertura→antiga tela 2: a tarefa anunciada é situada e a definição SINAPI/tubo permanece acessível imediatamente depois.
""",("OLD_FLOW","OLD_CAPTION","CONTEXT_BEFORE","CONTEXT_AFTER","CONTEXT_EXAMPLE"),"G")
rows("D0001","""
N|Este gate certifica fragmento novo e fronteiras; não certifica título/resumo/conclusão do artigo ou todas as 14 telas.
P|Serviços, quantidades, custo unitário e referência permanecem distintos; páginas são localizadores, não resultados; duração total não é declarada.
P|O objetivo descrição→referência tem suporte no artigo, entrada/saídas do código e sequência do exemplo, sem nova contribuição ou resultado alegado.
P|Conceitos TCU têm crédito explícito e referência identificada; a síntese prevista é declarada autoral, sem alegação de figura original ou permissão institucional inventada.
P|O esquema é limitado e a associação exclui quantificação/orçamento completo; não há omissão de resultado negativo para construir narrativa de sucesso.
P|Conferi run_pipeline e sua estrutura de saída: texto de entrada e referências/candidatos/desambiguação de serviço. O recorte não afirma execução de preços/quantidades nem reprodução experimental.
P|A referência TCU 2014 corresponde ao manual original, ficha e portal; a extensão lida é explícita e não implica vigência legal atual.
P|Usei apenas texto/plano, fronteiras, TCU autorizado, artigo e código permitidos; não alterei o conteúdo, imagens, notas antigas, aplicativo, dissertação ou implementação.
P|O público sem Civil recebe operações, custo por unidade, campos da planilha e o limite do estudo; SINAPI ainda será definido na próxima tela, sem jargão civil privado necessário.
P|A versão atual tem 38 unidades: 3 títulos, 11 frases, 9 parágrafos, 10 transições, 3 seções e D/G; não há exclusões/objetos e as duas fronteiras externas foram examinadas.
P|A única referência tem autoria institucional, título, ano e URL conferidos; o snapshot histórico de portal conserva proveniência, com reconferência atual separada de captura nova.
P|Exame de contrato, texto recebido, critérios/proposições, consulta, confronto e regressão foi executado; o reparo inicial está reconciliado e não há fonte necessária aberta. Checkpoints registrarão essas ações antes do gate.
P|Os conceitos de orçamento/custo unitário/planilha concentram-se no manual institucional competente, proporcional a uma contextualização localizada. Uma edição não é múltipla corroboração; não se alega consenso, estatística setorial ou regra legal vigente.
""",("TCU_UNIT","TCU_SHEET","TCU_PROCESS","TCU_PORTAL","PIPE_RUN","PIPE_OUTPUT","ART_QUANT","CONTEXT_BEFORE","CONTEXT_AFTER","PLAN_TIME"),"D")

support={
    "PROCESS":("TCU",witnesses["TCU_PROCESS"]["quote"],"Página impressa 37, início de O Processo de Orçamentação de Obras; PDF p.42"),
    "QUANT":("TCU",witnesses["TCU_QUANT"]["quote"],"Página impressa 37, unidades de medição e quantitativos; PDF p.42; p.38 complementa levantamento"),
    "COST":("TCU",witnesses["TCU_COST"]["quote"],"Página impressa 37, segunda etapa; PDF p.42"),
    "REF":("TCU",witnesses["TCU_REF"]["quote"],"Página impressa 37, sistemas referenciais de custos; PDF p.42"),
    "UNIT":("TCU",witnesses["TCU_UNIT"]["quote"],"Página impressa 18, definição 2.8 Custo Unitário; PDF p.23"),
    "SHEET":("TCU",witnesses["TCU_SHEET"]["quote"],"Página impressa 20, definição 2.12; PDF p.25"),
    "COLUMNS":("TCU",witnesses["TCU_COLUMNS"]["quote"],"Página impressa 20, lista de colunas; modelo na p.21; PDF p.25–26"),
    "TARGET":("ART",witnesses["ART_TARGET"]["quote"],"Proposed Approach, objetivo de vinculação do próprio artigo"),
    "Q_META":("ART",witnesses["ART_QUANT"]["quote"],"Staged LLM+KG Linking Pipeline, entrada descritiva e metadados de proveniência"),
    "INPUT":("PIPE",witnesses["PIPE_INPUT"]["quote"],"run_pipeline, entrada textual sem estimação de quantidades"),
    "OUTPUT":("PIPE",witnesses["PIPE_OUTPUT"]["quote"],"_build_class_component_result_item, saídas de candidatos/desambiguação, sem orçamento completo"),
    "SIMPLE":("PLAN",witnesses["PLAN_SIMPLE"]["quote"],"Design planejado, fronteira da simplificação visual autoral"),
    "LIMIT":("PLAN",witnesses["PLAN_LIMIT"]["quote"],"Design planejado, limites da faixa de associação")
}
attrs={}
def attribute(uid,parts):
    text=units[uid]["text"]
    claims=[]
    cursor=0
    for n,(quote,origin,mode,status,reason,keys) in enumerate(parts,1):
        quote=text if quote is None else quote
        start=text.index(quote,cursor)
        end=start+len(quote)
        cursor=end
        anchors=[]
        citations={}
        for key in keys:
            sid,passage,locator=support[key]
            assert passage in Path(next(s["path"] for s in sources if s["id"]==sid)).read_text(),(uid,key)
            anchors.append({"source":sid,"quote":passage,"locator":locator})
            rid=next(s.get("reference") for s in sources if s["id"]==sid)
            if rid:
                token="[2014, páginas 18, 20–21 e 37–38]" if uid=="F0003" else "[TCU, 2014]"
                assert token in text,(uid,token)
                citations[rid]={"reference":rid,"quote":token}
        assert status in {"PASS","FAIL","UNKNOWN"}
        claims.append({"id":f"AB-{uid}-C{n:02d}","start":start,"end":end,"quote":quote,"origin":origin,"mode":mode,"status":status,"reason":reason,"support":anchors,"citations":list(citations.values())})
    attrs[uid]={"unit":uid,"unit_sha256":hashlib.sha256(text.encode()).hexdigest(),"status":"PASS","reason":"; ".join(c["reason"] for c in claims),"claims":claims}

for uid,reason in [
    ("H0001","Rótulo editorial escolhido para contextualizar a pesquisa, sem afirmar uma execução de orçamento."),
    ("H0002","Nome autoral da camada de cópia visível; não incorpora conceito científico externo."),
    ("H0003","Nome autoral da camada oral; não afirma ensaio ou duração medida.")
]:
    attribute(uid,[(None,"organizational","label","PASS",reason,[])])

attribute("F0001",[
    ("Orçamentar envolve identificar","external","paraphrase","PASS","Identificação dos serviços é apoiada pelo início do processo descrito em TCU p.37.",["PROCESS"]),
    ("e quantificar serviços","external","paraphrase","PASS","Quantificar serviços é outra operação explicitamente descrita no mesmo processo.",["QUANT"]),
    ("e avaliar seus custos unitários","external","paraphrase","PASS","A segunda etapa do TCU calcula custos unitários, sem que a frase reivindique executar a etapa.",["COST"])
])
attribute("F0002",[
    ("Projeto → Serviços e quantidades","external","paraphrase","PASS","A relação projeto/serviços/quantidades sintetiza o início do processo e o levantamento descritos no manual.",["PROCESS","QUANT"]),
    ("→ Custos de referência","external","paraphrase","PASS","O manual inclui avaliação de custos com sistemas referenciais; o rótulo sintetiza esse apoio, sem prometer composição completa.",["COST","REF"]),
    ("→ Planilha orçamentária","external","paraphrase","PASS","A planilha reúne os serviços, unidades, quantidades e valores; a legenda limita o encadeamento a esquema simplificado.",["SHEET","COLUMNS"])
])
attribute("F0003",[
    ("Esquema simplificado","own_proposal","authorial","PASS","Qualificador editorial restringe a leitura do desenho planejado; não certifica um objeto renderizado.",["SIMPLE"]),
    ("síntese visual autoral","own_proposal","authorial","PASS","A representação é própria, com proibição explícita de reproduzir a figura original.",["SIMPLE"]),
    ("baseada em TCU","own_proposal","authorial","PASS","A declaração de origem remete às passagens conceituais efetivamente consultadas; as páginas e o nome TCU estão explícitos na própria legenda.",["UNIT","SHEET","PROCESS","QUANT"])
])
attribute("F0004",[(None,"own_method","authorial","PASS","O estudo próprio recebe descrição textual e tem referências de serviço como alvo, conforme artigo e código.",["TARGET","INPUT","OUTPUT"])])
attribute("F0005",[(None,"own_method","authorial","PASS","A limitação diz respeito à tarefa de vinculação da pipeline e suas saídas, não a uma alegação de incapacidade geral de modelos.",["TARGET","OUTPUT"])])
attribute("F0006",[(None,"organizational","authorial","PASS","O apresentador anuncia contextualização antes da metodologia; é organização própria da fala.",[])])
attribute("F0007",[
    ("O orçamento parte dos serviços previstos no projeto","external","paraphrase","PASS","A origem no projeto e na relação de serviços é declarada no processo TCU p.37.",["PROCESS"]),
    ("é preciso identificar o que será executado","external","paraphrase","PASS","A identificação dos serviços necessários é parte da análise do projeto na fonte, sem alegação de obrigação legal atual.",["PROCESS"]),
    ("medir as quantidades","external","paraphrase","PASS","As quantidades são calculadas/levantadas por unidade de medição; não se promete medição perfeita em todo caso.",["QUANT"]),
    ("e estimar os custos unitários","external","paraphrase","PASS","Custos unitários são a segunda etapa do processo relatado; a frase não fornece valor monetário atual.",["COST"])
])
attribute("F0008",[
    ("O custo unitário é o custo de uma unidade de serviço","external","paraphrase","PASS","A definição p.18 é custo de serviço por unidade de medida; a paráfrase preserva a grandeza.",["UNIT"]),
    ("e a planilha reúne descrições, unidades, quantidades e valores dos itens","external","paraphrase","PASS","A definição/lista de colunas p.20 e modelo p.21 sustentam cada campo citado, incluindo valores unitário e total.",["SHEET","COLUMNS"])
])
attribute("F0009",[(None,"own_method","authorial","PASS","O recorte é objetivo da própria pesquisa, com entrada de texto e referências/candidatos como saídas, sem novo resultado.",["TARGET","INPUT","OUTPUT"])])
attribute("F0010",[
    ("Não estimamos as quantidades","own_method","authorial","PASS","Quantidade é metadado de proveniência, não alvo estimado pela rotina; dimensão nominal é atributo diferente.",["Q_META","INPUT","OUTPUT"]),
    ("nem calculamos o orçamento completo.","own_method","authorial","PASS","A interface/saída é de vinculação e a finalidade do artigo não é calcular preços/totais da obra.",["TARGET","OUTPUT"])
])
attribute("F0011",[(None,"organizational","authorial","PASS","O fecho anuncia a instância didática efetivamente presente no início da antiga tela 2; não é nova execução.",[])])

expected={(c["unit"],c["criterion"]) for c in review["checks"]}
expected_attrs={a["unit"] for a in review["attribution_reviews"]}
assert set(checks)==expected,("checks",expected-set(checks),set(checks)-expected)
assert set(attrs)==expected_attrs,("atribuição",expected_attrs-set(attrs),set(attrs)-expected_attrs)
assert manifest["document_sha256"]==hashlib.sha256((BASE/"NOVA-ABERTURA.md").read_bytes()).hexdigest(),"Mudança de texto exige nova retomada"
assert review["source_requests"]==[],"Não eliminar fila anterior; reconciliar antes"
review.update(sources=sources,witnesses=witnesses,checks=[checks[(c["unit"],c["criterion"])] for c in review["checks"]],attribution_reviews=[attrs[a["unit"]] for a in review["attribution_reviews"]],coverage={"status":"PASS","reason":"Conferi toda a especificação/fala: 3 títulos, 11 frases, 9 parágrafos, 10 transições, 3 seções e D/G, sem exclusões ou objetos. A legenda voltou a uma unidade e o fluxo tem citação local. Capas/corpos antigos são contexto de duas fronteiras, sem certificação integral. A imagem renderizada não integra este gate.","anchors":[{"ref":"H0001"},{"ref":"F0002"},{"ref":"F0003"},{"ref":"F0011"},{"ref":"CONTEXT_BEFORE"},{"ref":"CONTEXT_AFTER"}]})
review["workflow"]["reconciliation"]={"status":"PASS","reason":"Conferi o scan e registro iniciais preservados: a falta de citação de F2 foi reparada no mesmo fluxo, e F3/F4 do primeiro scan foram reunidas na legenda com páginas por extenso. Nenhuma proposição científica foi abandonada; as demais unidades só foram renumeradas. A fila anterior estava vazia e não desapareceu pedido de fonte. As decisões da nova versão foram reexaminadas integralmente.","anchors":[{"ref":"OLD_FLOW"},{"ref":"OLD_CAPTION"},{"ref":"F0002"},{"ref":"F0003"},{"ref":"F0011"}]}
(BASE/"review-texto.json").write_text(json.dumps(review,ensure_ascii=False,indent=2)+"\n")
(BASE/"ancoras-checkpoints-texto.json").write_text(json.dumps([{"ref":"H0001"},{"ref":"F0001"},{"ref":"F0002"},{"ref":"F0003"},{"ref":"F0007"},{"ref":"F0008"},{"ref":"F0011"},{"ref":"TCU_UNIT"},{"ref":"TCU_PROCESS"},{"ref":"TCU_COLUMNS"},{"ref":"TCU_PORTAL"},{"ref":"PIPE_RUN"},{"ref":"PIPE_OUTPUT"},{"ref":"CONTEXT_BEFORE"},{"ref":"CONTEXT_AFTER"},{"ref":"OLD_FLOW"},{"ref":"OLD_CAPTION"}],ensure_ascii=False,indent=2)+"\n")
print(json.dumps({"checks":len(checks),"attribution_units":len(attrs),"claims":sum(len(a["claims"]) for a in attrs.values()),"sources":len(sources),"references":len(review["references"]),"text_sha256":manifest["document_sha256"]},ensure_ascii=False))
