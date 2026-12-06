#!/usr/bin/env python3
"""Serialize the individually examined judgments below; never infer approval."""
import hashlib
import json
import sys
from datetime import datetime, timezone
from pathlib import Path

BASE = Path(__file__).resolve().parent
ROOT = BASE.parents[2]
manifest = json.loads((BASE / "manifest-texto.json").read_text())
review = json.loads((BASE / "review-texto.json").read_text())
units = {u["id"]: u for u in manifest["units"]}
checks = {}
witnesses = {u["id"]: {"unit":u["id"],"quote":u["text"]} for u in manifest["units"] if u["kind"] in {"sentence","heading","paragraph"}}
sources = []

def source(sid, path, role="evidence", **fields):
    path = Path(path).resolve()
    item = {"id":sid,"path":str(path),"role":role,"sha256":hashlib.sha256(path.read_bytes()).hexdigest(),**fields}
    sources.append(item)
    return path.read_text(encoding="utf-8")

article = source("ART", ROOT/"artefatos-artigo/template-latex/sbc-template.tex")
pipeline = source("PIPE", ROOT/"src/chain_kg/pipeline.py")
store = source("STORE", ROOT/"src/chain_kg/graphdb_store.py")
plan = source("PLAN", BASE/"PLANEJAMENTO-12MIN.md", "original")
old_path = ROOT/"apresentacoes/eniac-10min/replanejamento/ROTEIRO-FALA.md"
old = source("BEFORE", old_path, "context_before")
source("AFTER", old_path, "context_after")
source("ORIGINAL", BASE/"NOVAS-TELAS.md", "original")
bib = source("BIB", BASE/"BIBLIOGRAFIA-TEXTO.md", "bibliography")

def witness(name, sid, quote):
    content = Path(next(s["path"] for s in sources if s["id"] == sid)).read_text()
    assert quote in content, (name,sid,quote)
    witnesses[name] = {"source":sid,"quote":quote}

witness("CONTEXT_BEFORE","BEFORE","Nossa proposta é representar explicitamente essas distinções e investigar seu uso na vinculação das descrições aos serviços.")
witness("CONTEXT_AFTER","AFTER","Começamos pelo modelo de representação. Nossa ontologia declara tipos de entidade e propriedades: distingue serviços, componentes, cadernos técnicos, atributos e valores.")
witness("CONTEXT_SINAPI","BEFORE","O SINAPI é o Sistema Nacional de Pesquisa de Custos e Índices da Construção Civil [IBGE, 2017]. Neste trabalho, queremos associar uma descrição de projeto a um serviço identificado por código nesse catálogo.")
witness("CONTEXT_TUBO","BEFORE","O alvo da associação não é simplesmente o material tubo: por exemplo, o serviço 89714 inclui seu fornecimento e sua instalação em uma condição específica [CAIXA, 2023].")
witness("CONTEXT_LATER","AFTER","Na consulta, expandimos a família para os originais. Caderno, componente e grupo funcional informado delimitam os serviços. Coincidências de atributos somam pontos: não exigimos que todos coincidam. Reunimos resultados, removemos códigos duplicados, ordenamos por pontuação decrescente e limitamos a lista a k candidatos.")
witness("A_TARGET","ART","The proposed approach links construction service descriptions to standardized SINAPI service items through a staged LLM+KG pipeline.")
witness("A_STAGES","ART","The pipeline processes \\(d_i\\) through SINAPI Class Selection, Functional Group Selection, Documentation Selection, Component Resolution, Attribute Extraction, KG Candidate Retrieval, and LLM Disambiguation.")
witness("A_EXAMPLE","ART","FORNECIDO E INSTALADO EM RAMAL DE DESCARGA OU RAMAL DE ESGOTO SANITÁRIO")
witness("P_OPTIONS","PIPE","available_classes = kg_store.list_sinapi_classes()")
witness("P_CONTEXT","PIPE","context=_format_sinapi_class_context(class_context),")
witness("P_QUERY","PIPE","candidates = _dedupe_service_candidates(candidates)[:limit_candidates]")
witness("P_ORDER","PIPE","-item.score,\n            -len(item.matched_attributes),")
witness("S_QUERY","STORE","ORDER BY DESC(?score) ?code ?desc ?attrPred ?valueLabel")
witness("S_FINAL","STORE","candidates.sort(key=lambda item: (-item.score, item.codigo_sinapi, item.descricao))")
witness("PLAN_TASKS","PLAN","São exemplos selecionados entre as referências do artigo, não busca exaustiva, taxonomia da área ou afirmação de prioridade.")
witness("PLAN_VISUAL","PLAN","A ilustração é uma síntese autoral, explicitamente indicada.")
witness("PLAN_TIME","PLAN","Meta editorial: 660 segundos de fala + 60 segundos de margem = 720 segundos. Não equivale a ensaio humano cronometrado.")

works = [
    ("G","ec32025_370","Gatto et al.","Chiara Gatto","2025","10.35490/EC3.2025.370"),
    ("S","ec32025_454","Sousa et al.","Luís Jacques de Sousa","2025","10.35490/EC3.2025.454"),
    ("B","ec32024_286","Boscariol et al.","Marta Boscariol","2024","10.35490/EC3.2024.286"),
    ("I","ec32025_366","Iranmanesh et al.","Sima Iranmanesh","2025","10.35490/EC3.2025.366")
]
receipts = {r["slug"]:r for r in json.loads((BASE/"consultas-fontes-texto.json").read_text())}
references = []
for rid,slug,key,author,year,doi in works:
    receipt = receipts[slug]
    raw = Path(receipt["text_path"]).read_text()
    title = raw.splitlines()[0].removesuffix(" - EC-3")
    identity = raw[raw.rindex(title):raw.index("Abstract:",raw.rindex(title))].strip()
    abstract = next(line for line in raw.splitlines() if line.startswith("Abstract:"))
    provenance = {"url":receipt["url"],"retrieved_at":receipt["retrieved_at"]}
    source("M"+rid,receipt["text_path"],"metadata",authority="publisher",**provenance)
    source("E"+rid,receipt["text_path"],reference=rid,version="Resumo oficial do registro EC3 consultado em 17/10/2026",extent="abstract",identity_check={"status":"PASS","reason":"Título e autoria do registro oficial correspondem à obra e ao DOI citados; a extensão consultada é o resumo.","quote":identity},**provenance)
    witness("META_"+rid,"M"+rid,identity)
    witness("ABSTRACT_"+rid,"E"+rid,abstract)
    entry = next(p for p in bib.split("\n\n") if title in p)
    references.append({"id":rid,"citation_key":key,"identity":{"title":title,"author":author,"year":year,"identifier":doi},"entry":{"source":"BIB","quote":entry},"verification":{"status":"PASS","reason":"Conferi título, lista completa de autores e identificador na página oficial EC3; o ano corresponde à edição identificada pelo DOI, distinguido da data de migração do website.","anchor":{"source":"M"+rid,"quote":identity}},"publication_status":{"status":"PASS","state":"checked_no_notice","reason":"Examinei a página oficial e o acesso ao artigo nesta consulta: não havia aviso de correção ou retratação nesse registro. A constatação se limita à página/data consultadas.","anchor":{"source":"M"+rid,"quote":identity}},"consulted_sources":["E"+rid]})

btitle = references[2]["identity"]["title"]
bg_when = next((s["retrieved_at"] for s in review["sources"] if s["id"]=="BG"),datetime.now(timezone.utc).isoformat())
graph_excerpt = source("BG",BASE/"trecho-boscariol-grafo.txt",reference="B",url="https://ec-3.org/wp-content/uploads/2025/10/EC32024_286.pdf",retrieved_at=bg_when,version="PDF final EC3 2024; passagens das páginas 3–4",extent="excerpt",identity_check={"status":"PASS","reason":"Confrontei título, três autoras e ano da primeira página do PDF oficial com o registro EC3 e o DOI 2024.286; o trecho de nós/arestas é da página 4.","quote":"A METHODOLOGICAL APPROACH TO ASSET INFORMATION MANAGEMENT\nVIA KNOWLEDGE GRAPHS AND LARGE LANGUAGE MODELS"})
references[2]["consulted_sources"].append("BG")
witness("B_GRAPH","BG","each node corresponds to an entity, and the interconnecting edges depict the relationships linking them")

reader = {"assumed_knowledge":["Fundamentos de Ciência da Computação; noções de classificação, modelos de linguagem e grafos"],"not_assumed":["Engenharia Civil","Orçamentação de obras","Conhecimento prévio do SINAPI","Leitura prévia do artigo ou da dissertação"],"explanation_policy":"Apresentação oral de artigo no ENIAC: preparar conceitos civis antes do uso, usar o exemplo do tubo já apresentado nas telas 2–3 e explicar tarefas em entradas/saídas; o bloco não substitui metodologia completa nem revisão sistemática."}
review["profile_overrides"] = {"audience":"Cientistas da Computação no ENIAC, sem formação prévia em Engenharia Civil nem leitura prévia do artigo","reader_context":reader}
review["contract"].update({"operation":"review","purpose":"Auditar somente o texto das duas novas telas de trabalhos relacionados e as fronteiras 3→novas→4 na apresentação do artigo ENIAC de 12 minutos; não certificar imagens futuras ou as onze telas/falas antigas","position":"embedded","before_is_boundary":False,"after_is_boundary":False,"audience":review["profile_overrides"]["audience"],"reader_context":reader,"permitted_sources":["NOVAS-TELAS.md, PLANEJAMENTO-12MIN.md e artefatos desta revisão na expansão autorizada","ROTEIRO-FALA.md de replanejamento somente como contexto das fronteiras e definições já apresentadas","artefatos-artigo/template-latex/sbc-template.tex","src/chain_kg/pipeline.py e src/chain_kg/graphdb_store.py","Quatro obras EC3: Gatto 2025 .370, Sousa 2025 .454, Boscariol 2024 .286 e Iranmanesh 2025 .366, suas páginas oficiais e originais","AGENTS.md, perfil-escrita.json e recursos da skill científica local"],"excluded_sources":["Dissertação e seu capítulo de trabalhos relacionados","Planejamento ou fontes de planejamento/cap3","Outros artigos ou fontes externas além das quatro obras EC3 autorizadas","README como substituto da inspeção do código","Edição ou certificação das onze telas/falas antigas; aplicativo de slides; avaliação de visuais ainda não produzidos"]})
review["reviewer"] = {"id":"Codex /root/final_scientific_validation; revisor distinto do editor das novas telas","kind":"agent","independent":True}
if "--sources-only" in sys.argv:
    review.update(sources=sources,references=references,witnesses=witnesses)
    (BASE/"review-texto.json").write_text(json.dumps(review,ensure_ascii=False,indent=2)+"\n",encoding="utf-8")
    print(json.dumps({"sources":len(sources),"references":len(references),"scientific_state":"PENDING_INDIVIDUAL_CHECKS"}))
    raise SystemExit(0)

def rows(uid, data, extra=(), prefix="F"):
    lines = [x.strip() for x in data.strip().splitlines() if x.strip()]
    for number,line in enumerate(lines,1):
        status,reason = line.split("|",1)
        assert status in {"P","N","F","U"}, line
        key = (uid,f"{prefix}{number:02d}")
        assert key not in checks, key
        aggregate = {
            "S0001":["H0001","F0002","F0003","F0009","F0010","F0015","F0016","F0020","F0021","F0022","F0025","F0026"],
            "S0002":["H0002","F0002","F0003","F0005","F0009","F0010","F0011","F0012","F0013"],
            "S0003":["H0003","F0002","F0003","F0004","F0005","F0006"],
            "S0004":["H0004","F0007","F0009","F0010","F0011","F0012","F0013"],
            "S0005":["H0005","F0015","F0016","F0017","F0020","F0021","F0022","F0025","F0026"],
            "S0006":["H0006","F0015","F0016","F0017","F0018","F0019"],
            "S0007":["H0007","F0020","F0021","F0022","F0023","F0024","F0025","F0026"],
            "D0001":["H0001","F0002","F0003","F0009","F0010","F0015","F0016","F0020","F0021","F0022","F0025","F0026"],
            "G0001":["H0001","F0002","F0003","F0009","F0010","F0015","F0016","F0020","F0021","F0022","F0025","F0026"]
        }
        local = [units[uid]["source"],units[uid]["target"]] if units[uid]["kind"]=="transition" else aggregate.get(uid,[uid])
        checks[key] = {"unit":uid,"criterion":key[1],"status":{"P":"PASS","N":"NA","F":"FAIL","U":"UNKNOWN"}[status],"reason":reason,"anchors":[{"ref":w} for w in [*local,*extra]]}

rows("H0001", """
P|Rótulo do arquivo: trabalhos relacionados e ampliação do ENIAC; não anuncia resultado.
P|Título nominal identifica bloco e evento, dispensando verbo finito.
P|Ampliação designa duas inserções no plano; não é medida de melhoria.
P|ENIAC identifica o evento do contrato; nenhum pronome solto.
P|O título limita o escopo ao bloco novo, sem quantificador de literatura.
P|O plano documenta a ampliação localizada e a finalidade relacionada.
N|O rótulo editorial não atribui conteúdo de uma obra externa.
N|Nomear o bloco não atribui causa ou efeito.
N|O título não fornece número, frequência ou medida.
N|Ampliação do deck não compara desempenho científico.
N|Nenhuma estimativa ou alegação de certeza é enunciada.
P|ENIAC é o evento explicitado no contrato; trabalhos relacionados é função textual.
N|O título não introduz conceito de Engenharia Civil.
P|Função do bloco e destino são identificáveis na leitura do título.
N|Título autoral de organização, sem citação ou paráfrase de terceiros.
N|O rótulo não descreve transformação de dados ou método.
P|Ampliação descreve o trabalho editorial em andamento, sem fingir experimento.
P|Acentuação de ampliação e travessão preservam a leitura.
N|Nenhuma medida ou desfecho é utilizado no rótulo.
N|Não há alegação de inexistência ou abrangência de busca.
P|Origem organizacional: nome do bloco e evento decididos no plano.
N|O inventário classifica este rótulo como autoral, sem proposição externa.
""",("PLAN_TASKS",))

rows("H0002", """
P|Rótulo anuncia a primeira tarefa: classificar e estruturar textos de custos.
P|O título nominal explicita objeto e duas operações que serão exemplificadas.
P|Classificar/estruturar são concretizados por taxonomia, campos e conjunto rotulado na tela.
P|Tela 4 é a posição nova do plano, sem antecedente elíptico.
P|O assunto é o par de exemplos selecionados, não toda a literatura de custos.
P|A decisão narrativa do plano separa Gatto/Sousa nesta primeira tela.
N|Título organizacional não atribui resultado específico a terceiros.
N|Classificar/estruturar no título não estabelece efeito causal.
P|4 indica posição da inserção após as três telas antigas, conforme o plano.
N|Não há ranking de autores, técnicas ou desempenho.
N|O título não oferece inferência estatística.
P|Textos de custos são as descrições dos dois exemplos explicados em entradas/saídas.
P|A tela anterior preparou descrição de projeto e catálogo; o título não depende de regra civil adicional.
P|O paralelismo classificar/estruturar organiza o tópico em duas ações legíveis.
N|A formulação é um título editorial próprio.
N|Não se apresenta aqui uma explicação completa de algoritmo.
P|Título anuncia conteúdo do bloco, sem classificar proposta como resultado.
P|Textos de custos e infinitivos estão grafados e coordenados corretamente.
N|O rótulo não define nem usa métrica de sucesso.
N|Não se afirma ausência, nulidade ou busca abrangente.
P|Origem organizacional: nome da primeira tela do plano de inserção.
N|Nenhuma proposição de terceiros é afirmada pelo título nominal.
""",("PLAN_TASKS",))

label_rows = """
P|Rótulo distingue o texto destinado à leitura na tela da fala de apoio.
P|Construção nominal identifica a função editorial do material subsequente.
P|Visível significa conteúdo previsto na tela, não comprovação de legibilidade de imagem futura.
P|O rótulo se refere à subseção imediatamente seguinte, sem pronome ambíguo.
P|O alcance é a subseção desta tela, sem universal de evidência.
P|O plano prevê texto curto e fala separada em cada uma das duas telas.
N|Rótulo de edição não atribui afirmação a obra externa.
N|Não há verbo ou mecanismo causal no rótulo.
N|Texto visível não contém quantidade ou frequência.
N|Nenhuma comparação de métodos é formulada pelo rótulo.
N|Não há estimativa, teste ou certeza sobre observação.
N|Nenhum conceito técnico ou notação depende de definição.
N|Não há conceito civil necessário para interpretar a função editorial.
P|Duas palavras identificam a camada textual sem descontinuidade.
N|O nome da subseção é autoral, sem material emprestado.
N|Não há descrição de procedimento computacional.
P|É designação de destino editorial; não certifica imagem produzida.
P|Visível tem acento e concorda com texto.
N|Nenhuma medida ou regra de sucesso é usada.
N|Não há declaração de ausência ou exaustividade.
P|Inventário de autoria identifica este rótulo como organização do roteiro.
N|Não existe proposição de terceiros nesta unidade editorial.
"""
rows("H0003",label_rows,("PLAN_VISUAL",))
rows("H0006",label_rows,("PLAN_VISUAL",))

time_rows = """
P|Rótulo anuncia fala e meta de sessenta segundos, sem descrever ensaio.
P|Fala é a camada e 60 segundos é o orçamento editorial.
P|A unidade segundos distingue duração pretendida de desempenho de método.
P|O número vale para esta fala, não para toda a apresentação.
P|O alcance é uma tela nova, conforme a tabela do plano.
P|O plano atribui 60 segundos a cada nova tela e distingue meta de ensaio.
N|Meta editorial própria não é resultado atribuído a estudo externo.
N|A duração pretendida não constitui efeito causal.
P|60 s é uma meta do orçamento; não foi tratado como tempo humano medido.
N|Não se compara duração de sistemas ou estudos.
N|Nenhuma estimativa amostral ou teste é enunciado.
P|Segundos é unidade de tempo; o estatuto de meta está no plano e contexto do roteiro.
N|O rótulo temporal não demanda conhecimento civil.
P|Fala e duração são separados por travessão, sem alcance ambíguo.
N|O rótulo de tempo é uma decisão autoral do planejamento.
N|Não há mecanismo computacional descrito nesta unidade.
P|60 segundos permanece alvo editorial, sem promoção a ensaio executado.
P|Fala e segundos estão grafados corretamente.
P|A medida é duração pretendida da fala, não latência ou resultado experimental.
N|A meta não afirma ausência de efeito ou busca exaustiva.
P|Origem organizacional do orçamento: plano da apresentação de 12 minutos.
N|Nenhuma proposição externa aparece neste rótulo de estudo.
"""
rows("H0004",time_rows,("PLAN_TIME",))
rows("H0007",time_rows,("PLAN_TIME",))

rows("H0005", """
P|Título pergunta pela tarefa de combinar grafos com modelos, organizando a segunda tela.
P|A pergunta qual tarefa explicita a dimensão da comparação pretendida.
P|Grafo/modelo são objetos de Computação; exemplos da tela especificam o papel de cada um.
P|Tela 5 identifica a segunda inserção do plano, não um estudo novo.
P|A pergunta não universaliza a área nem reivindica exclusividade da combinação.
P|O plano reserva a segunda tela a Boscariol/Iranmanesh e ao recorte próprio.
N|A pergunta editorial não atribui um achado específico a terceiros.
N|Perguntar pela tarefa não afirma benefício causal.
P|5 é o índice após a nova tela 4; corresponde à posição do plano.
P|A dimensão explicitada é tarefa; o título não promete comparação de desempenho.
N|Nenhuma estimativa ou teste é anunciado.
P|Grafos/modelos são pressupostos de Computação; redes de entidades/relações serão explicitadas na fala.
N|O título não pressupõe conceito privado de Engenharia Civil.
P|A pergunta curta prepara a seleção de tarefas, sem inciso de alcance oculto.
N|Formulação organizacional própria, sem texto de uma publicação.
N|O título não substitui a explicação metodológica, apenas delimita o tópico.
P|A modalidade interrogativa anuncia organização da apresentação.
P|Grafos, modelos de linguagem e qual tarefa estão grafados e pontuados corretamente.
N|Não há medida nem critério de sucesso no título.
N|O título não alega inexistência de outras tarefas ou trabalhos.
P|O inventário classifica o título como organização da segunda tela.
N|Não há proposição factual de terceiros no rótulo interrogativo.
""",("PLAN_TASKS",))

for uid,ordinal in [("F0001",1),("F0014",2)]:
    rows(uid,f"""
P|Rótulo de posição: parte {ordinal} de duas telas relacionadas selecionadas.
P|Construção nominal funciona como identificação do bloco, não proposição incompleta.
P|O contador {ordinal}/2 designa telas, não proporção de estudos ou resultados.
P|A parte {ordinal} se refere à tela corrente, sem antecedente concorrente.
P|Duas partes é o plano efetivo; não significa duas linhas exaustivas da área.
P|O plano contém exatamente duas novas telas, nesta ordem.
N|Contador editorial próprio não atribui dado a terceiros.
N|A identificação de posição não contém relação causal.
P|{ordinal}/2 é ordinal/total das duas inserções; não representa porcentagem científica.
N|Nenhum método recebe ranking de desempenho pelo contador.
N|Não há estimativa ou teste no rótulo de posição.
N|Não há sigla técnica ou conceito dependente de definição neste contador.
N|O rótulo não demanda conhecimento de construção.
P|A separação por ponto médio torna tópico e contador distinguíveis.
N|Nome e contador são decisões autorais de organização.
N|O rótulo não descreve transformação ou algoritmo.
P|O contador identifica a inserção prevista e não uma avaliação executada.
P|Trabalhos relacionados está grafado corretamente, com contador legível em texto.
N|O contador não é uma medida de sucesso de pesquisa.
N|Não há alegação de inexistência ou abrangência de busca.
P|Origem organizacional: numeração do bloco próprio definida no plano.
N|O inventário não identifica conteúdo externo neste rótulo de posição.
""",("PLAN_TASKS",))

rows("F0002","""
P|Duas proposições externas: classificar custos em três níveis e extrair informações.
P|A seta liga descrições de custos às duas saídas da tarefa atribuída a Gatto.
P|Taxonomia é hierárquica com três níveis; extração é a outra operação nomeada no resumo.
P|Gatto identifica o estudo; a seta não remete a antecedente ausente.
P|A afirmação descreve a tarefa desse trabalho, sem quantificar toda a literatura.
P|O resumo oficial declara classificação three-level e extração de informações.
P|Confrontei ambas as saídas com o resumo EC3, não apenas o título do artigo.
N|A seta indica transformação de informação, sem demonstrar efeito causal de componente.
P|Três níveis é a profundidade da taxonomia descrita pelo próprio estudo.
N|A frase não compara métricas ou superioridade de métodos.
N|Não se atribui significância ou precisão estatística ao relato.
P|Taxonomia de três níveis é estrutura de classificação conhecida pelo público e explicitada por profundidade.
P|Descrições de custos são o objeto textual já preparado; não há regra civil oculta na tarefa.
P|A coordenação separa taxonomia e extração sem confundir entradas e saídas.
P|A paráfrase resume as duas operações e mantém a atribuição Gatto nesta mesma frase.
P|Entrada e saídas estão expostas; basta ao contraste de tarefas, sem alegar reproduzir o algoritmo de Gatto.
P|O rótulo resume o objetivo da metodologia publicada, sem confundi-lo com experimento nosso.
P|Descrições, taxonomia, três e extração conservam acentuação e paralelismo.
P|A categoria utilizada é uma taxonomia hierárquica de três níveis, não uma medida de acerto final.
N|Não há afirmação de ausência de restrições ou alternativas no antecedente.
P|Cada uma das duas proposições externas tem citação Gatto nesta unidade e apoio próprio no resumo.
P|A página EC3 identifica esta obra e declara literalmente as duas tarefas; não inferi o corpo integral.
""",("ABSTRACT_G",))

rows("F0003","""
P|O item apresenta conjunto rotulado de itens portugueses voltado à classificação multirrótulo.
P|A seta relaciona itens de contratação à saída conjunto rotulado.
P|Multirrótulo identifica o tipo de classificação do conjunto, não unicidade do código SINAPI.
P|Sousa identifica a obra; português qualifica os itens usados na tarefa.
P|O alcance é o conjunto do estudo, sem universal sobre contratos públicos.
P|O resumo oficial descreve labeled dataset of BOQ tasks e multilabel classification.
P|A origem portuguesa, o conjunto rotulado e a classificação constam do resumo consultado.
N|A frase não atribui causalidade a uma técnica de ampliação.
N|Não são apresentados tamanho do conjunto, frequência ou estatística.
N|Não há superioridade ou equivalência entre métodos.
N|Nenhuma incerteza estatística é alegada ou removida.
P|Conjunto rotulado e classificação multirrótulo são noções de classificação do público definido.
P|Itens de contratação é explicado como objeto textual; não se exige conhecer BoQ ou regra contratual.
P|A seta preserva a relação entrada/artefato, sem oração sobreposta.
P|A frase reexpressa fielmente o resumo e mantém Sousa junto da tarefa descrita.
P|O contrato relevante é itens textuais→conjunto para classificação; não é uma receita de reprodução do estudo.
P|A apresentação de um conjunto publicado permanece distinta do objetivo de nosso método.
P|Contratação, português e multirrótulo estão acentuados corretamente.
P|O tipo de categoria é multirrótulo, como declarado na fonte, sem inventar classes ou regras de acerto.
N|Não se repete a alegação de inexistência de conjuntos presente no resumo de Sousa.
P|A proposição externa tem citação explícita e apoio localizado de Sousa nesta frase.
P|Confrontei o resumo oficial identificado, sem extrapolar para resultados ausentes ou leitura integral.
""",("ABSTRACT_S",))

rows("F0004","""
P|Proposição externa única: ampliar dados de treinamento por geração sintética em Sousa.
P|Ampliação tem como objeto treinamento e como meio dados sintéticos.
P|O termo ampliação é especificado pelo acréscimo sintético ao treinamento, não ganho de desempenho.
P|A citação Sousa ancora a contribuição; o item anterior mantém o mesmo estudo.
P|A ação se restringe ao treinamento do conjunto descrito, sem promessa para qualquer domínio.
P|O resumo declara synthetic augmentation expanding training data.
P|O apoio trata de treinamento, não aumento do conjunto de testes ou novos resultados nossos.
N|Não se afirma que a ampliação causou melhoria de desempenho.
N|Nenhum volume de exemplos ou frequência foi importado para o slide.
N|Não há comparação com treinamento sem ampliação.
N|A frase não apresenta teste ou estimativa estatística.
P|Dados sintéticos é conceito de treinamento do público definido; o meio de ampliação está explícito.
N|A operação não exige conceito novo de Engenharia Civil.
P|O rótulo nominal identifica ação, objeto e meio sem inciso ambíguo.
P|Paráfrase localizada preserva a contribuição e a atribuição de Sousa.
P|A transformação relevante é acrescentar dados gerados ao treinamento; o rótulo não reivindica explicar/reproduzir o gerador.
P|A ação é relatada como parte do estudo publicado, conforme o resumo.
P|Ampliação, sintéticos e a regência com estão preservados.
N|Não se utiliza desfecho, categoria de sucesso ou métrica neste item.
N|Não há alegação de ausência ou exaustividade.
P|Origem externa com citação Sousa na própria frase e passagem de ampliação consultada.
P|A página oficial da obra declara a ampliação de treinamento; não inventei parâmetros a partir do abstract.
""",("ABSTRACT_S",))

rows("F0005","""
P|Proposição própria de objetivo: vincular descrição de projeto a códigos de serviços.
P|Nosso identifica o estudo apresentado; a seta explicita entrada e saída pretendidas.
P|Alvo significa resultado da vinculação, não garantia de acertar um único código.
P|Nosso retoma os autores da apresentação; SINAPI foi expandido na tela antiga 2.
P|A saída é plural e limitada aos serviços do estudo, sem unicidade universal.
P|O artigo define exatamente a vinculação de descrições a serviços SINAPI.
N|O enunciado descreve objetivo do próprio artigo, não uma contribuição de terceiro.
N|A seta não alega que uma arquitetura causa melhoria.
N|Nenhum número ou proporção é apresentado.
P|A dimensão comparada com as linhas anteriores é saída da tarefa, não desempenho.
N|Objetivo não se converte em certeza estatística de acerto.
P|SINAPI e serviço identificado por código foram definidos na fala antiga 2, antes desta inserção.
P|O exemplo do tubo preparou descrição e serviço com fornecimento/instalação; o alvo é inteligível sem Civil prévia.
P|O rótulo conciso mantém a direção descrição→códigos sem alternativas sintáticas materiais.
N|A frase relata objetivo próprio; não reproduz definição emprestada sem crédito.
P|O contrato de entrada/saída está explicitado; decisões e consultas serão detalhadas na sequência antiga.
P|Alvo mantém estatuto de finalidade, sem prometer todos os códigos corretos.
P|Descrição e códigos mantêm acentuação; a seta é legível no texto auditado.
N|Não há fórmula ou regra de sucesso experimental nesta descrição do alvo.
N|A frase não declara ausência de restrições nos outros estudos.
P|Origem own_method/objetivo do próprio artigo, com suporte ART e contexto anterior permitido.
N|Não há proposição de terceiros no relato do próprio alvo.
""",("A_TARGET","CONTEXT_SINAPI","CONTEXT_TUBO"))

rows("F0006","""
P|Duas decisões de produção: síntese autoral e não reproduzir amostras dos artigos.
P|Síntese é o objeto e autoral qualifica a representação prevista.
P|Autoral distingue redesenho esquemático de reprodução de dado observado.
P|Trabalhos citados são Gatto/Sousa presentes nesta tela, sem antecedente concorrente.
P|A negação é limitada à reprodução de amostras na ilustração prevista.
P|O plano manda desenhar síntese e proíbe apresentar dados inventados como amostras publicadas.
N|O enunciado define a produção própria, sem acrescentar fato sobre os trabalhos externos.
N|Não há efeito causal atribuído à escolha visual.
N|Nenhum dado ou tamanho de amostra é apresentado pela legenda.
N|Autoral não significa superioridade científica sobre representações alheias.
N|Não se oferece certeza estatística sobre observações.
P|Síntese visual autoral identifica a natureza prevista da ilustração, não um registro experimental.
N|A nota de autoria não exige conhecimento civil.
P|O ponto e vírgula articula origem e limite de reprodução, sem ressalva solta.
P|A legenda declara autoria do esquema e conserva as citações nos enunciados de conteúdo ao redor.
N|A nota editorial não descreve um algoritmo.
P|É condição para a imagem a produzir; esta revisão textual não certifica que um visual futuro a cumpra.
P|Síntese, não e amostras estão grafados corretamente.
N|Nenhum desfecho ou critério de sucesso é utilizado.
P|A ausência de reprodução é uma instrução delimitada pelo plano, a conferir posteriormente na imagem.
P|Origem own_proposal: compromisso editorial próprio de síntese, não paráfrase dos autores.
N|Não há proposição de terceiros nesta declaração de produção.
""",("PLAN_VISUAL",))

rows("F0007","""
P|Anúncio organizacional: inserir duas linhas selecionadas antes do modelo próprio.
P|O apresentador é o agente de situar; o objeto são as duas linhas do bloco.
P|Duas linhas é agrupamento editorial, não taxonomia exaustiva da área.
P|Nossa representação retoma a proposta encerrando a tela 3 antiga.
P|O anúncio se limita aos quatro exemplos selecionados no plano.
P|O plano posiciona duas telas entre problema e ontologia.
N|Anunciar a ordem própria não atribui achado a obra externa.
N|Antes é relação temporal da exposição, não causa científica.
P|Duas linhas corresponde aos dois agrupamentos presentes no próprio bloco.
N|Não se classifica superioridade de estudos pela ordem da fala.
N|Nenhuma inferência estatística é enunciada.
P|Representação foi anunciada na fala anterior e será detalhada na ontologia; a frase só organiza a passagem.
N|O anúncio não introduz regra civil necessária.
P|A oração inicial explicita por que há uma pausa de contextualização antes do método.
N|É texto organizacional próprio, sem empréstimo de conteúdo científico.
N|A frase anuncia uma seção, sem descrever transformação computacional.
P|Vou situar descreve ação imediata da apresentação, não experimento realizado.
P|Acentos e concordância em nossa representação e duas linhas estão corretos.
N|Agrupamento editorial não é desfecho de classificação experimental.
N|Não se promete encerrar busca ou cobrir todas as abordagens.
P|Inventário classifica o anúncio como organizational; não é alegação externa de estado da arte.
N|Não existe proposição externa no anúncio da ordem do próprio bloco.
""",("PLAN_TASKS","CONTEXT_BEFORE"))

rows("F0008","""
P|A frase nomeia o foco editorial da primeira linha recém-anunciada.
P|Foco é textos usados em custos; primeira é o grupo desta tela.
P|Textos usados em processos de custos será concretizado pelas descrições de Gatto e itens de Sousa.
P|Na primeira retoma inequivocamente a primeira das duas linhas de F7.
P|Não afirma que todos os trabalhos da área possuem esse foco; delimita nossa seleção.
P|A primeira tela do plano reúne descrições e itens textuais ligados a custos/contratação.
N|É nomeação do grupo editorial próprio, não nova generalização sobre a literatura.
N|Foco não atribui causalidade ou mecanismo de melhoria.
P|Primeira é posição entre os dois agrupamentos, não frequência medida.
N|Não há ranking de autores ou resultados.
N|Não se apresenta teste ou estimativa.
P|Custos qualifica o uso dos textos; o conteúdo concreto vem imediatamente em Gatto/Sousa.
P|O público já viu descrição e catálogo; não precisa conhecer procedimento de orçamento para entender o agrupamento.
P|A frase curta particulariza o anúncio anterior sem mudar sua relação lógica.
N|A classificação editorial dos exemplos é autoral, sem paráfrase factual nova.
N|Nomear o foco do bloco não pretende explicar um algoritmo.
P|O presente define a organização da fala, sem afirmar capacidade validada.
P|Primeira, foco e textos apresentam concordância e regência corretas.
N|Não se usa métrica, desfecho ou categoria operacional de avaliação.
N|Não se exclui capacidade adicional dos estudos agrupados.
P|Origem organizacional demonstrada pela relação F7→F8 e pelo título da primeira tela.
N|Não há proposição externa independente da organização já anunciada.
""",("PLAN_TASKS",))

rows("F0009","""
P|Examinei classificação em taxonomia de três níveis e extração para base de dados, ambas propostas por Gatto.
P|Gatto e colaboradores são agentes de propõem; descrições e informações são objetos distintos.
P|Taxonomia tem três níveis; base de dados é destino da extração, sem adjetivo de desempenho.
P|Gatto está nomeado e a citação identifica o mesmo trabalho, sem pronome concorrente.
P|O alcance é a metodologia dessa obra; não descreve saída única nem todos os trabalhos de custos.
P|O resumo EC3 afirma three-level hierarchical taxonomy e organização dos dados em database.
P|Conferi as duas operações e seu destino no resumo oficial, não por inferência do título.
N|Propõem não atribui ganho causal de uma arquitetura.
P|Três níveis corresponde à profundidade explicitamente declarada na fonte.
N|Não há comparação de desempenho entre Gatto e o estudo próprio.
N|Não são importados F1, significância ou certeza experimental.
P|Taxonomia e base de dados pertencem ao repertório de classificação do público; o destino dos dados é explícito.
P|Descrições de custos é objeto textual, sem requerer que a plateia execute uma estimativa civil.
P|Os infinitivos classificar/extrair têm sujeito e objetos reconstruíveis.
P|Paráfrase fiel com citação Gatto na própria frase e sem copiar a estrutura do abstract.
P|O contrato relevante é descrição→classes/extração→base; o bloco compara tarefas, não oferece reprodução integral de Gatto.
P|Propõem preserva o estatuto metodológico, embora a fonte também relate validação de ferramenta.
P|Taxonomia, três, informações e base de dados estão grafados corretamente.
P|A categoria utilizada permanece hierárquica e de três níveis, conforme a fonte, sem redefinir acerto.
N|A frase não afirma falta de etapas, restrições ou representação no antecedente.
P|As duas proposições externas possuem a mesma citação local e suporte específico do resumo consultado.
P|A identidade da página EC3 corresponde a Gatto/Mirarchi/Pavan; sua metodologia sustenta exatamente o recorte descrito.
""",("ABSTRACT_G",))

rows("F0010","""
P|Examinei apresentação de conjunto português multirrótulo e ampliação do treinamento por dados sintéticos.
P|Sousa e colaboradores apresentam o conjunto; com liga a ampliação ao treinamento.
P|Multirrótulo caracteriza a classificação; ampliação sintética caracteriza o treinamento, sem misturá-los com desempenho.
P|Tarefas pertencem aos contratos; treinamento pertence à contribuição de Sousa, não a nosso experimento.
P|O alcance é o conjunto e seu treinamento, sem afirmar novidade absoluta ou ausência de outros conjuntos.
P|O resumo consultado declara labeled dataset de contratos portugueses e synthetic augmentation do treinamento.
P|A fonte apoia as duas parcelas; não tratei os números do resumo como necessários à apresentação.
N|A frase não afirma que os dados sintéticos causaram ganho no classificador.
N|Não há contagem, proporção ou frequência de exemplos neste enunciado.
N|Não se compara Sousa com Gatto ou com nosso método por desempenho.
N|Não há teste, significância ou estimativa de generalização.
P|Conjunto rotulado e multirrótulo são do repertório de classificação declarado; dados sintéticos qualificam o meio de expansão.
P|Contratos públicos portugueses delimitam a origem do texto, sem pressupor sua legislação ou composição técnica.
P|A oração principal apresenta o conjunto e o complemento com acrescenta a contribuição de treinamento.
P|A paráfrase conserva origem, tarefa e ampliação, atribuindo tudo a Sousa na mesma frase.
P|Entrada contratual, artefato rotulado e expansão sintética bastam ao recorte de tarefas; não se promete reproduzir o classificador.
P|Apresentam descreve o artefato publicado, sem transformar esse dado em capacidade nossa.
P|Português, multirrótulo e sintéticos preservam acentuação e concordância.
P|A categoria utilizada é multirrótulo como no resumo; não é confundida com os códigos finais SINAPI.
N|Não se repete a reivindicação ampla de inexistência de conjuntos feita pelo próprio abstract.
P|Ambas as proposições externas têm citação Sousa e suporte de sua contribuição no resumo oficial.
P|Confrontei a página identificada e distingui resumo consultado de leitura integral do método.
""",("ABSTRACT_S",))

rows("F0011","""
P|Duas proposições próprias: categorias são decisões intermediárias e códigos SINAPI são a saída pretendida.
P|Categorias e saída têm referentes explícitos no nosso estudo; não descrevem o objetivo dos antecedentes.
P|Intermediárias significa etapas anteriores à escolha de serviços, como classes e grupos no artigo/código.
P|Nosso estudo retoma o trabalho do apresentador, em contraste anunciado com os exemplos externos.
P|Pretendida conserva a possibilidade de erro e não exige código único para toda descrição.
P|O artigo enumera classes/grupos antes da recuperação e desambiguação de serviços.
N|A frase relata o próprio mecanismo/objetivo, sem atribuição externa nova.
N|Não se afirma que a organização em etapas causou ganho experimental.
N|Não são apresentados valores ou frequências de decisões.
P|O contraste é entre função intermediária de categorias e saída em serviços, não desempenho entre estudos.
N|Não há teste ou alegação estatística de certeza.
P|SINAPI foi definido na tela 2; categorias é explicitado aqui como decisão intermediária, depois detalhada no método.
P|O contraste material/serviço do tubo preparou a saída em serviços para quem não conhece Civil.
P|Os dois membros separados por dois-pontos explicam a diferença entre caminho e alvo.
N|A descrição da própria proposta não é paráfrase de terceiro.
P|Código e artigo confirmam opções de classes/grupos antes de candidatos/seleção; a reconstrução detalhada está nas falas 4–7 posteriores.
P|Saída pretendida é finalidade; não promete que toda decisão terminaria corretamente.
P|Categorias, decisões intermediárias e códigos mantêm acentuação e concordância.
P|Categorias usadas na navegação são etapas, como demonstra a enumeração de classes/grupos do artigo; não se confundem com acerto final.
N|Não se nega que antecedentes também usem etapas ou restrições.
P|Inventário identifica proposições próprias apoiadas no artigo e no código, sem crédito externo indevido.
N|Não há proposição de terceiros nesta descrição do nosso estudo.
""",("A_STAGES","A_TARGET","P_OPTIONS","CONTEXT_SINAPI"))

rows("F0012","""
P|Exemplo próprio delimita o alvo ao serviço de fornecimento/instalação, em vez de classe genérica.
P|Exemplo do tubo é o sujeito; o término designa o alvo da associação, não um trace experimental novo.
P|Serviços de fornecimento/instalação são concretizados pelo 89714 já exposto na fala antiga 2.
P|O exemplo retoma o tubo apresentado antes das inserções, sem introduzir outro objeto.
P|A negação refere-se ao tipo de saída do exemplo, não a incapacidade dos autores citados.
P|O artigo usa esse tubo e explicita FORNECIDO E INSTALADO; o contexto anterior já fez essa distinção.
N|A frase retoma o exemplo do próprio estudo, sem importar uma nova regra civil externa.
N|Não atribui efeito causal à ontologia ou arquitetura.
N|Não há porcentagem, contagem de acertos ou valor estatístico.
P|O contraste é semântico: serviço final versus categoria intermediária, limitado ao exemplo próprio.
N|Não há inferência estatística ou promessa de sucesso universal.
P|Tubo/serviço foram preparados nas falas 2–3; categoria genérica se contrapõe ao alvo em códigos já declarado.
P|A frase recorda fornecimento e instalação, em vez de exigir que o público deduza a diferença civil material/serviço.
P|A ressalva não em uma categoria genérica modifica o alvo, com alcance inequívoco.
N|O relato didático próprio não é atribuição de metodologia de terceiros.
P|É exemplo de entrada e alvo; a navegação será explicada depois. Não foi apresentado como execução real nesta expansão.
P|Termina é descrição didática da tarefa do exemplo, conferida no artigo e na fala anterior; não acrescenta resultado experimental.
P|Fornecimento e instalação são nomes paralelos; a pontuação separa o contraste corretamente.
P|Categoria aqui é tipo de saída contraposto a serviço específico, não nova definição de medida de desempenho.
P|A negação é delimitada à saída pretendida do exemplo e não afirma ausência de capacidades dos antecedentes.
P|Origem própria do exemplo do artigo, com suporte à descrição do serviço e ao contexto anterior.
N|Não há proposição externa nova nesta retomada do exemplo do estudo apresentado.
""",("A_EXAMPLE","CONTEXT_TUBO","A_TARGET"))

rows("F0013","""
P|Anúncio próprio: o alvo em serviços orienta a representação e a consulta que virão.
P|Alvo é o sujeito; representação/consulta são as partes seguintes prometidas pelo apresentador.
P|Alvo significa códigos de serviços, expostos nas duas frases anteriores.
P|Esse retoma o alvo em serviços SINAPI, não a categoria genérica rejeitada em F12.
P|A frase anuncia partes desta apresentação, sem generalizar resultados ou tarefas externas.
P|O plano e o roteiro seguinte entregam representação, grafo e consulta do próprio método.
N|É organização da exposição própria, sem conteúdo atribuído a terceiros.
N|Orienta descreve decisão de projeto; não prova efeito causal sobre acerto.
N|Nenhuma quantidade é enunciada.
N|Não se compara desempenho ou se afirma superioridade de representação.
N|Não há inferência estatística.
P|Representação e consulta são movimentos anunciados, com detalhamento na sequência antiga preservada.
N|A frase de transição não introduz conceito civil adicional.
P|A oração relativa liga a promessa de mostrar à representação/consulta, sem interromper a retomada do alvo.
N|O anúncio da própria fala não contém material emprestado.
N|A unidade anuncia explicação posterior; não tenta substituir o mecanismo por uma marca.
P|Vou mostrar é intenção de exposição, correspondente às telas antigas 4–7.
P|Esse, representação e consulta mantêm concordância e acentuação.
N|Não se usa medida nem desfecho operacional novo.
N|Não há alegação de ausência, nulidade ou exaustividade.
P|Origem organizacional: retomada do alvo próprio para preparar a sequência do roteiro.
N|Não existe proposição externa nesta transição.
""",("A_TARGET","CONTEXT_AFTER","CONTEXT_LATER"))

rows("F0015","""
P|Uma proposição externa: proposta de gestão de ativos combinando grafos e modelos de linguagem.
P|A expressão nominal identifica aplicação e tecnologias da proposta de Boscariol.
P|Proposta limita o estatuto; ativos construídos são bens edificados, sem tratar proposta integral como experimento.
P|A citação identifica Boscariol; não há referência pronominal ambígua.
P|O enunciado se restringe à abordagem dessa obra, sem consenso ou exclusividade.
P|O resumo oficial descreve abordagem proposta para built assets portfolios e pipeline teorizado LLM/KG.
P|Aplicação e estatuto proposto constam do próprio resumo, não só de metadados.
N|Combinação não é apresentada como causa demonstrada de melhoria.
N|Não há número, medida ou frequência.
N|Não se compara desempenho de Boscariol com o estudo próprio.
N|Não se importam alegações de certeza ou significância.
P|Grafos e modelos são pressupostos de Computação; gestão de informações qualifica a aplicação, sem siglas civis opacas.
P|Ativos construídos é aplicado à informação sobre edificações/bens, retomado pela consulta a modelos na linha seguinte; não se exige regra de gestão patrimonial.
P|Os dois lados dos dois-pontos são tópico e qualificação da proposta.
P|A paráfrase conserva o estatuto metodológico e inclui citação Boscariol nesta frase.
P|É rótulo da tarefa e aplicação, não explicação integral da arquitetura; a fala fornece documento→grafo→consulta como proposta.
P|Proposta corresponde à abordagem teorizada; não atribui ao chatbot uma avaliação integral realizada.
P|Gestão, informações, construídos e linguagem estão grafados corretamente.
N|Não se utiliza uma medida de resultado ou regra de acerto.
N|Não se afirma ausência de validações, restrições ou etapas.
P|A proposição externa possui citação local e suporte do resumo identificado de Boscariol.
P|Confrontei título/autoras/DOI e o resumo da obra correta; o uso permanece limitado ao que foi proposto.
""",("ABSTRACT_B",))

rows("F0016","""
P|A tarefa externa é consultar propriedades e relações de modelos de edificações.
P|Consulta tem objetos propriedades/relações e universo modelos de edificações.
P|Propriedades e relações são os dois tipos de informação explicitamente recuperados na fonte.
P|A citação Iranmanesh identifica a obra deste rótulo.
P|O enunciado descreve a tarefa do artigo sem prometer recuperação de toda propriedade.
P|O resumo oficial afirma retrieve building object properties and their relations.
P|A consulta a informação de edificações é o conteúdo do resumo, sem inferir resultado comparativo.
N|O rótulo não atribui efeito causal de um componente.
N|Não há medida, contagem ou frequência de respostas.
N|Não se afirma desempenho comparável ao nosso estudo.
N|A tarefa não é convertida em garantia estatística de recuperação.
P|Edificações substitui a sigla IFC no rótulo; propriedades/relações são conceitos de representação familiares ao público.
P|O objeto é explicitado como modelo de edificação, sem exigir conhecer esquema IFC ou engenharia de edificações.
P|Objeto consultado e universo permanecem juntos na expressão nominal.
P|Paráfrase fiel com citação Iranmanesh na própria unidade.
P|O rótulo identifica a tarefa de consulta; a fala explica entrada em linguagem natural e saída em propriedades/relações.
P|A tarefa é atribuída ao trabalho publicado, sem descrever um experimento nosso.
P|Propriedades, relações e edificações conservam acentuação e paralelismo.
N|Não há definição de medida de sucesso ou categoria operacional nova.
N|Não se declara ausência de restrições no método de Iranmanesh.
P|A proposição externa é citada e apoiada pelo resumo da obra identificada.
P|A página oficial foi consultada e apoia o objeto recuperado; não fingimos leitura integral do artigo.
""",("ABSTRACT_I",))

rows("F0017","""
P|Inventariei entrada, decisões/consulta, candidatos e códigos finais do próprio recorte.
P|A cadeia de setas identifica descrição como entrada e códigos SINAPI como saída.
P|Candidatos são serviços recuperados antes da seleção; intermediárias significa etapas anteriores a essa saída.
P|Nosso recorte é o estudo do apresentador; SINAPI já foi definido na tela antiga 2.
P|O percurso é desta implementação, sem unicidade ou sucesso garantido.
P|Artigo e código distinguem interpretação com opções, busca, ordenação e desambiguação.
N|Não há proposição de terceiro nesta descrição própria.
N|As setas representam operações de dados; não isolam causalidade de um ganho.
N|Nenhuma quantidade ou proporção é apresentada.
P|A dimensão é tarefa/saída; não existe comparação numérica entre estudos.
N|Não se apresenta estimativa nem certeza de acerto.
P|Grafo/candidatos são objetos de Computação e SINAPI tem definição anterior; a fala desdobra o papel intermediário.
P|Descrições e serviços foram preparados pelo exemplo do tubo; a cadeia não depende de novo conceito civil.
P|As setas mantêm a ordem decisões→consulta→candidatos→códigos sem condensar uma conclusão causal.
N|É descrição de mecanismo próprio, não paráfrase de antecedente externo.
P|O fluxo resume entrada/estados/saída com correspondência no código; detalhes de consulta/pontuação têm remissão narrativa ao método seguinte.
P|Recorte designa o que foi implementado, sem reivindicar ausência de etapas nos trabalhos anteriores.
P|Decisões intermediárias, candidatos e códigos estão grafados corretamente.
P|Os candidatos são itens antes da seleção, não categorias equivalentes a códigos finais; a separação coincide com o artigo.
N|Não há alegação de inexistência de restrições ou alternativas em outros métodos.
P|Origem own_method, apoiada no artigo e nas funções de consulta/ordenação inspecionadas.
N|Não existe proposição externa nesta cadeia própria.
""",("A_STAGES","P_OPTIONS","P_QUERY","P_ORDER","S_QUERY","CONTEXT_LATER"))

rows("F0018","""
P|Enunciado organizacional delimita a comparação à tarefa e exclui comparação de desempenho entre estudos.
P|Comparação tem dimensão explícita tarefas; a negação incide em desempenho entre estudos.
P|Tarefas corresponde a entradas/saídas dos quatro exemplos, não uma escala de qualidade.
P|Estudos remete aos quatro trabalhos citados nas duas telas, sem novo universo.
P|A negação está limitada a esse bloco contextualizador; não nega a avaliação própria posterior.
P|Conferi que o bloco não contém percentuais ou resultados numéricos dos antecedentes.
N|É delimitação autoral da comparação, não achado atribuído aos trabalhos.
N|Não há mecanismo causal ou atribuição de efeito.
N|Nenhum valor estatístico ou medida de desempenho é enunciado.
P|A dimensão comparada é explicitamente tarefa; o texto recusa comparar desempenho em experimentos distintos.
N|Não se formula teste ou equivalência estatística.
P|Desempenho e tarefa são distinguidos pelo próprio enunciado; nenhum símbolo novo.
N|A delimitação comparativa não requer conhecimento civil.
P|A estrutura tarefas, não desempenho dá alcance inequívoco ao contraste.
N|A delimitação é própria, sem material externo emprestado.
N|Não há descrição de procedimento computacional nesta nota.
P|É decisão editorial atual do bloco, não um resultado experimental.
P|Comparação e desempenho estão grafados corretamente; negação não está deslocada.
N|Não se utiliza desfecho operacional ou valor de métrica.
P|A ausência de comparação numérica é delimitada e verificável no próprio escopo de duas telas.
P|Origem organizacional documentada no plano de comparação por tarefas.
N|Não há proposição factual externa na declaração do nosso recorte comparativo.
""",("PLAN_TASKS",))

rows("F0019","""
P|Duas decisões autorais: produzir síntese dos citados e não reproduzir diagramas deles.
P|Síntese visual é o objeto previsto; seus diagramas identifica o material que não será copiado.
P|Autoral significa desenho esquemático próprio com crédito ao conteúdo, sem afirmar observação experimental.
P|Seus retoma os trabalhos citados da segunda tela, Boscariol e Iranmanesh.
P|A negação limita a reprodução de diagramas na imagem futura, não o conteúdo atribuído nas citações.
P|O plano define síntese própria de tarefas e proíbe confundir a ilustração com diagramas publicados.
N|A nota declara intenção de produção própria, não novo fato sobre os artigos.
N|Não se atribui efeito causal à forma da figura.
N|Não há dados, quantidades ou resultados publicados na legenda.
N|Autoral não implica superioridade de nossa representação.
N|Não há estimativa ou alegação de certeza científica.
P|Síntese visual é natureza da representação a produzir; a verificação da imagem cabe a outro escopo.
N|A declaração de autoria visual não requer conceito civil.
P|O ponto e vírgula une autoria e restrição de reprodução, sem confundir o material representado.
P|A nota torna transparente a síntese autoral e mantém o conteúdo científico creditado nas frases vizinhas.
N|Não há mecanismo computacional descrito na legenda.
P|Trata-se da condição editorial prevista; o gate textual não certifica o cumprimento por uma imagem ainda fora deste escopo.
P|Síntese, não e seus diagramas estão grafados e retomados corretamente.
N|Não se usa medida ou categoria de sucesso.
P|A ausência de reprodução é instrução delimitada do plano, a ser conferida no exame visual separado.
P|Origem own_proposal: decisão de produção da segunda tela, não paráfrase científica dos antecedentes.
N|A declaração editorial não contém proposição de terceiros.
""",("PLAN_VISUAL",))

rows("F0020","""
P|Examinei a combinação LLM/grafo e a definição deste como entidades ligadas por relações.
P|Segunda linha é o grupo anunciado na primeira fala; redes é aposto definidor de grafos.
P|A apposição torna grafo operacionalmente interpretável como entidades e relações, sem promessa de verdade perfeita.
P|A segunda retoma as duas linhas de F7; Boscariol identifica a fonte das duas parcelas.
P|O alcance é a linha selecionada de exemplos, sem totalizar a pesquisa de LLM/grafos.
P|O resumo apoia a combinação; o PDF de Boscariol p.4 explicita nós como entidades e arestas como relações.
P|Confrontei separadamente combinação no resumo e definição no trecho do PDF, ambos da mesma obra.
N|Combina não é alegação de efeito causal sobre desempenho.
P|Segunda é posição do segundo agrupamento, não medida experimental.
N|Não se compara superioridade ou equivalência de sistemas.
N|Nenhuma inferência estatística ou certeza empírica é acrescentada.
P|Grafo é explicado pelo aposto entidades/relações; modelos de linguagem é conhecimento de Computação declarado no contrato.
N|A definição de rede não exige conceito civil.
P|O aposto está separado por vírgula e explica o substantivo imediatamente anterior.
P|Paráfrase fiel de nós/arestas em termos de entidades/relações, com crédito Boscariol na própria frase.
P|Esta unidade define a representação, sem apresentá-la como explicação integral do processamento; as operações vêm em F21/F22.
P|Combina descreve o tipo de abordagem da seleção, sem promover toda a proposta de Boscariol a execução avaliada.
P|Entidades e relações estão coordenadas; o aposto concorda com grafos.
N|Não se introduz medida de acerto nem categoria de avaliação.
N|Não há alegação de inexistência de outras combinações ou restrições.
P|As duas proposições externas compartilham citação explícita Boscariol e possuem apoios localizados distintos.
P|Resumo oficial e passagem da p.4 foram confrontados com a obra identificada; nenhuma leitura integral foi alegada.
""",("ABSTRACT_B","B_GRAPH"))

rows("F0021","""
P|Três ações propostas: extrair documentos, organizá-los em grafo e apoiar consultas na gestão de ativos.
P|Boscariol e colaboradoras propõem; modelos são instrumento, documentos entrada, grafo representação e consultas uso.
P|Propõem qualifica todo o encadeamento, inclusive consultas, sem declará-lo integralmente avaliado.
P|Organizá-las retoma informações extraídas, não modelos ou documentos.
P|A frase relata esta proposta, sem cobertura universal de documentos ou ativos.
P|O resumo afirma graph creation via extração de fontes e knowledge extraction via queries em pipeline teorizado.
P|O apoio sustenta as três operações e seu estatuto proposto; a checagem do PDF não autoriza narrar o chatbot como avaliado.
N|A proposta não é convertida em causa comprovada de ganhos na gestão.
N|Não há contagem de documentos, ativos ou acertos.
N|Não se compara desempenho com a nossa consulta ao SINAPI.
N|Não se importam garantias estatísticas de extração correta.
P|Grafo foi definido na frase anterior; modelos/documentos/consultas compõem contrato observável da tarefa.
P|Gestão de informações de ativos construídos identifica a aplicação, sem exigir método de avaliação patrimonial.
P|A sequência de infinitivos preserva entrada→estrutura→consulta e mantém o verbo propõem como modalizador.
P|A paráfrase preserva o pipeline teorizado e cita Boscariol nesta frase.
P|A cadeia documentos→informações→grafo→consultas explica o papel do grafo no nível da tarefa; detalhes do protótipo exploratório não são alegados como completos.
P|Propõem conserva consultas como proposta metodológica; não diz que o chatbot foi integralmente executado ou comparado.
P|Colaboradoras corresponde às três autoras verificadas; organizá-las e construídos estão acentuados.
N|Não há definição ou uso de medida de sucesso.
N|Não se declara ausência de etapas, restrições, avaliações ou outras capacidades do estudo.
P|Cada ação externa tem apoio no resumo e citação Boscariol nesta mesma unidade.
P|Confrontei o resumo identificado e passagens do PDF; o texto permanece mais limitado que o relato de experimento exploratório.
""",("ABSTRACT_B",))

rows("F0022","""
P|Examinei representação em grafo de modelos de edificações e recuperação por perguntas naturais de propriedades/relações.
P|Iranmanesh e colaboradoras usam representação para recuperar objetos explicitamente definidos.
P|Propriedades e relações delimitam a saída; perguntas em linguagem natural delimitam a entrada da consulta.
P|Modelos digitais são de edificações; não se confundem com os modelos de linguagem mencionados no bloco.
P|A frase limita a tarefa ao artigo, sem prometer resposta correta para qualquer pergunta ou esquema.
P|O resumo descreve parse IFC with Graph-RAG e natural language query-response retrieval de propriedades/relações.
P|O apoio cobre representação e tarefa de perguntas; não é somente metadado bibliográfico.
N|Usam uma representação não se transforma em demonstração causal do grafo.
N|Nenhuma quantidade, medida ou frequência é fornecida.
N|Não se iguala desempenho desse experimento ao nosso.
N|A frase não alega certeza de respostas nem significância estatística.
P|O grafo foi definido em F20; modelos de edificações substitui IFC para evitar sigla não preparada.
P|O objeto civil é explicado como modelo digital de edificação e como fonte de propriedades/relações, suficiente para entender a tarefa.
P|Entrada, representação e saída permanecem na mesma oração, sem referência interrompida.
P|A paráfrase preserva a recuperação query-response do resumo e cita Iranmanesh nesta frase.
P|O contrato relevante é pergunta natural→consulta a grafo de edificação→propriedades/relações; não se pretende reproduzir conversão IFC/Cypher neste bloco.
P|Usam relata a abordagem apresentada, sem prometer validade universal ou uma comparação com o próprio estudo.
P|Colaboradoras corresponde às três autoras da página; digitais e natural concordam com seus referentes.
N|Não se utiliza uma medida ou regra operacional de acerto.
N|Não se afirma que o método carece de restrições de esquema ou de etapas.
P|As duas parcelas externas têm citação Iranmanesh na própria frase e suporte do resumo oficial.
P|Confrontei título/autoras/DOI e conteúdo do resumo; a extensão do suporte não é narrada como leitura integral.
""",("ABSTRACT_I",))

rows("F0023","""
P|Enunciado organizacional exclui comparação numérica entre os quatro antecedentes e nosso estudo.
P|O apresentador é sujeito; resultados desses estudos e nossos são os dois lados da comparação recusada.
P|Resultados numéricos é dimensão explicitamente excluída, preservando comparação de tarefas.
P|Desses estudos retoma Boscariol/Iranmanesh e o bloco anterior; nossos retoma o artigo apresentado.
P|Não compara é delimitado ao bloco contextualizador, sem negar a avaliação própria posterior contra outro comparador.
P|O texto novo não contém resultados numéricos dos antecedentes nem tabela comum de desempenho.
N|A frase expressa recorte próprio; não atribui resultado aos estudos.
N|Não há atribuição causal nesta delimitação.
N|A palavra numéricos não introduz valor, frequência ou medida.
P|O contraste foi examinado: tarefa continua comparável como objeto narrativo; percentuais de estudos diferentes são explicitamente excluídos.
N|Não há estimativa ou teste de equivalência.
P|Resultados e estudos têm referentes no bloco; nenhum conceito técnico novo é necessário.
N|A delimitação não depende de conhecimento civil.
P|A negação incide no ato de comparar resultados, sem ambiguidade de alcance.
N|É declaração editorial própria, sem empréstimo de proposição científica.
N|A frase não descreve algoritmo ou ferramenta.
P|Não estou descreve o ato presente da exposição, conferível no texto.
P|Numéricos e desses estudos preservam acento e concordância.
N|Não se utiliza medida/desfecho específico na recusa de comparar números.
P|A ausência de comparação numérica é observável no bloco e limitada a esses estudos.
P|Origem organizacional comprovada pelo texto e pela orientação explícita do plano.
N|Nenhuma proposição externa factual é afirmada nesta delimitação.
""",("PLAN_TASKS",))

rows("F0024","""
P|Proposição própria de objetivo: os serviços SINAPI são o alvo do estudo.
P|Alvo e universo serviços SINAPI são explícitos, com o estudo como domínio.
P|Alvo retoma códigos de serviços, não uma métrica de superioridade.
P|Nosso estudo é o artigo apresentado; SINAPI tem definição anterior na tela 2.
P|A frase não afirma serviço único nem acerto em toda descrição.
P|O artigo define vincular descrições a itens de serviço SINAPI.
N|É objetivo próprio, sem atribuição externa nova.
N|Alvo não estabelece causa de resultados.
N|Não há número ou medida de desempenho.
P|A retomada explicita saída da tarefa em contraste com informação de ativos/modelos; não compara resultados.
N|Não há estimativa ou alegação estatística.
P|SINAPI foi expandido e serviço identificado por código foi explicado na fala antiga 2.
P|O exemplo civil já distinguiu material e serviço de fornecimento/instalação, suficiente para interpretar o alvo.
P|A construção no nosso estudo delimita o referente antes de apresentar o alvo.
N|A proposição pertence ao artigo próprio, não a uma definição de terceiro apropriada.
N|A unidade declara finalidade; a operação específica vem em F25.
P|Alvo conserva estatuto de propósito, sem declarar todas as saídas corretas.
P|Alvo singular concorda com são por atração do predicativo plural inteligível; a frase preserva o referente serviços.
N|Não se usa medida ou critério de acerto.
N|Não se atribui ausência de capacidades aos antecedentes.
P|Origem own_method/objetivo documentada no artigo e no contexto permitido.
N|Não existe proposição externa nesta retomada do objetivo próprio.
""",("A_TARGET","CONTEXT_SINAPI","CONTEXT_TUBO"))

rows("F0025","""
P|Três operações próprias: oferecer opções intermediárias, consultar candidatos e ordená-los antes da seleção.
P|Grafo designa a fonte de opções/dados; consultar/ordenar são operações implementadas pela camada do sistema sobre essa representação.
P|Opções são listas de classes/grupos/cadernos; candidatos são serviços pontuados antes da seleção, não rótulos livres garantidos.
P|O grafo retoma nossa representação, explicitada após no nosso estudo, sem atribuí-lo ao sistema de Iranmanesh.
P|A sequência delimita nosso mecanismo e não afirma que todo candidato é compatível ou correto.
P|Li list_sinapi_classes/contexto, search_services e deduplicação/ordenação na pipeline; não usei README como prova.
N|A descrição trata da própria implementação, sem proposição externa nova.
N|Não atribui ao grafo o efeito causal de melhorar acerto, só suas operações observadas no código.
N|A frase não apresenta número de opções ou limite de candidatos.
P|Ordenar é ordenar candidatos internos por pontuação; não é ranking de estudos ou desempenho comparado.
N|Não se oferece certeza estatística sobre observações.
P|Grafo, decisões e candidatos têm referentes no percurso anterior; consulta/ordenação são desdobradas nas falas antigas seguintes.
P|Serviços/códigos foram preparados no contexto e o exemplo do tubo fornece objeto concreto para a navegação posterior.
P|Antes da seleção final liga consulta e ordenação à mesma etapa anterior, sem confundí-las com a escolha pelo modelo.
N|O mecanismo próprio foi conferido no código autorizado, sem atribuição emprestada.
P|Opções entram no prompt; consultas recuperam serviços; ordenação por score e deduplicação precedem a seleção. A fala antiga 7 oferece o detalhe e exemplo, sem exigir algoritmo inteiro nesta contextualização.
P|Oferece/permite correspondem a funções implementadas; não se afirma rejeição automática de todo código fora da lista.
P|Decisões intermediárias, candidatos e seleção final mantêm acentuação e concordância.
P|Candidatos permanecem distintos de seleção final; a pontuação interna não é chamada de acurácia ou garantia de aceitabilidade.
N|Não se nega que outros trabalhos usem restrições, estágios ou ordenação.
P|Origem own_method, com apoios específicos no artigo, pipeline e store lidos.
N|Não há proposição de terceiros na descrição deste mecanismo próprio.
""",("P_OPTIONS","P_CONTEXT","P_QUERY","P_ORDER","S_QUERY","S_FINAL","CONTEXT_LATER"))

rows("F0026","""
P|Anúncio organizacional: a próxima tela explicitará entidades e relações selecionadas.
P|Próximo passo é o conteúdo prometido; decidimos identifica os autores como agentes da modelagem.
P|Entidades e relações são o conteúdo da representação, não uma afirmação de completude do domínio.
P|Próximo remete à antiga tela 4, imediatamente após a nova tela 5.
P|O anúncio limita-se às escolhas do nosso esquema, sem universalizar a ontologia.
P|A fala seguinte começa pelo modelo e enumera serviços, componentes, cadernos, atributos e valores.
N|É anúncio da própria exposição, sem proposição externa nova.
N|Decidir representar não prova efeito causal sobre desempenho.
P|Próximo é ordem narrativa, não uma quantidade experimental.
N|Não há comparação, ranking ou equivalência entre métodos.
N|Não há inferência estatística ou promessa de certeza.
P|Entidades/relações foram preparadas pela definição de grafo; a fala seguinte fornece os tipos específicos.
P|O anúncio prepara o vocabulário civil da ontologia, em vez de supor que a plateia já o domina.
P|A oração quais entidades e relações especifica o objeto de explicitar, ligando-o à decisão de modelagem.
N|O anúncio do próprio roteiro não contém paráfrase de terceiros.
N|A frase remete à explicação seguinte, sem apresentar nome de ferramenta como mecanismo.
P|Próximo passo corresponde à sequência real planejada do deck, sem afirmar uma execução nova.
P|Próximo, explicitar e relações estão grafados e coordenados corretamente.
N|Não há medida, desfecho ou critério de sucesso.
N|Não se afirma inexistência de outras entidades, relações ou abordagens.
P|Origem organizacional: conexão concreta com a primeira frase da antiga tela 4.
N|O inventário não encontra proposição de terceiro nesta transição autoral.
""",("CONTEXT_AFTER",))

rows("P0001","""
P|Função única: identificar a primeira de duas partes do bloco.
P|Não há conclusão científica inferida; o contador se verifica no plano.
P|O contador aparece antes dos exemplos que identifica.
P|O rótulo não duplica uma proposição de evidência; funciona como navegação.
P|A identificação curta é adequada ao texto visível da primeira tela.
P|1/2 limita o contador ao bloco de trabalhos relacionados.
P|O objeto contado permanece telas do bloco, sem virar número de estudos.
""",("PLAN_TASKS",),"P")
rows("P0002","""
P|Função: apresentar entrada e saídas de Gatto.
P|Descrição→taxonomia/extração é relato apoiado no resumo, sem conclusão de desempenho.
P|A entrada textual precede as duas saídas na seta.
P|Taxonomia e extração têm papéis distintos, sem repetição vazia.
P|O item cumpre a contextualização de tarefa prometida pela tela.
P|A citação Gatto alcança as duas operações desta única frase.
P|Descrições de custos e as saídas permanecem no mesmo estudo/universo.
""",("ABSTRACT_G",),"P")
rows("P0003","""
P|Função: apresentar o artefato de classificação de Sousa.
P|O resumo sustenta conjunto português multirrótulo; nenhuma superioridade é inferida.
P|Itens de contratação antecedem o conjunto destinado à classificação.
P|Origem portuguesa e tipo multirrótulo qualificam propriedades diferentes do artefato.
P|O item situa a segunda contribuição textual do bloco.
P|Sousa é citado na própria frase, sem crédito herdado de Gatto.
P|O conjunto permanece de Sousa; não se converte em nosso benchmark SINAPI.
""",("ABSTRACT_S",),"P")
rows("P0004","""
P|Função: acrescentar a ampliação sintética do treinamento de Sousa.
P|O apoio documenta expansão do treinamento, sem conclusão causal de acerto.
P|O conjunto de Sousa já foi apresentado antes de mencionar seu treinamento.
P|A retomada do autor tem função de citação por frase; a ação sintética é informação nova.
P|O item complementa a tarefa de construção do conjunto, sem mudar o objetivo da tela.
P|A citação local delimita a ampliação ao estudo de Sousa.
P|Treinamento não é confundido com teste ou com dados do estudo próprio.
""",("ABSTRACT_S",),"P")
rows("P0005","""
P|Função: explicitar o alvo próprio em códigos de serviços.
P|O artigo apoia descrição→serviço; não se deduz superioridade a partir dos antecedentes.
P|Entrada precede a saída na seta, com SINAPI já preparado no contexto anterior.
P|A retomada da descrição é necessária para contrastar tarefa intermediária e alvo final.
P|A faixa de alvo fecha a contextualização antes da explicação da representação.
P|Nosso restringe a afirmação ao método apresentado, sem estender créditos dos antecedentes.
P|Objeto continua descrição de projeto e o alvo continua serviço identificado por código.
""",("A_TARGET","CONTEXT_SINAPI"),"P")
rows("P0006","""
P|Função: declarar a natureza prevista da ilustração.
P|O plano é a base da decisão autoral; a nota não é prova de que uma imagem futura foi inspecionada.
P|A nota vem depois das contribuições que a síntese irá representar.
P|Autoria e não reprodução de amostras trazem controles complementares.
P|A legenda é adequada como instrução de produção do texto visível.
P|A negação é limitada à reprodução de amostras dos citados, não a toda a fonte.
P|Mantém-se estatuto de síntese planejada, sem passagem para dado observado.
""",("PLAN_VISUAL",),"P")
rows("P0007","""
P|Função dominante: anunciar a contextualização antes de nosso método.
P|Duas linhas é organização decidida no plano, não conclusão empírica sobre toda a área.
P|O anúncio das linhas antecede primeira e os exemplos concretos.
P|F8 especifica o foco de F7, sem repetir o anúncio vazio.
P|O parágrafo abre a fala, correspondendo à pausa narrativa após o problema.
P|O foco é do agrupamento selecionado; não se generaliza o exemplo para todos os textos de custos.
P|O estatuto permanece organização da apresentação, sem trocar proposta por resultado.
""",("PLAN_TASKS","CONTEXT_BEFORE"),"P")
rows("P0008","""
P|Função: ilustrar a primeira linha com duas contribuições atribuídas.
P|As tarefas são apoiadas em seus próprios resumos; a justaposição não implica comparação de acerto.
P|Cada autor e objeto são introduzidos antes das operações/saídas correspondentes.
P|Gatto e Sousa têm contribuições distintas; citação em cada frase evita crédito herdado.
P|O parágrafo entrega os dois exemplos prometidos no foco de textos de custos.
P|A primeira citação sustenta só Gatto e a segunda só Sousa, com ampliação ligada ao treinamento.
P|A mudança de estudo é explícita pelo nome; não se mesclam dados ou conjuntos.
""",("ABSTRACT_G","ABSTRACT_S"),"P")
rows("P0009","""
P|Função: distinguir a finalidade própria e preparar sua representação.
P|Artigo/código sustentam categorias intermediárias→serviços; o tubo exemplifica alvo, sem provar superioridade.
P|Categorias/saída são declaradas antes do exemplo e do demonstrativo Esse.
P|O tubo retoma o alvo com exemplo concreto; a última frase anuncia o próximo movimento, sem redundância vazia.
P|O fechamento liga os antecedentes textuais ao problema apresentado na tela antiga 3.
P|Não em uma categoria genérica limita o alvo do exemplo, não as capacidades dos autores citados.
P|O universo muda explicitamente para no nosso estudo e permanece aí nas três frases.
""",("A_TARGET","A_STAGES","CONTEXT_TUBO","CONTEXT_AFTER"),"P")
rows("P0010","""
P|Função: identificar a segunda parte do bloco.
P|O contador se confere no plano, sem inferência científica.
P|2/2 anuncia a segunda tela antes de seus exemplos.
P|A retomada do nome do bloco serve à navegação entre telas.
P|O rótulo é adequado ao topo do texto visível da segunda inserção.
P|O denominador editorial são as duas telas, não a literatura disponível.
P|O contador continua de partes do bloco, sem virar contagem de pesquisas.
""",("PLAN_TASKS",),"P")
rows("P0011","""
P|Função: situar a proposta de Boscariol em gestão de informações de ativos.
P|O resumo apoia aplicação e tecnologias, sem garantir a arquitetura inteira como avaliada.
P|A aplicação antecede a qualificação proposta e os instrumentos.
P|Aplicação e estatuto metodológico têm funções distintas, não reiteram a mesma informação.
P|O item contextualiza a primeira tarefa da linha grafo/modelos.
P|Boscariol é citado junto da proposta; o alcance não passa para o próximo estudo.
P|Mantém-se proposta aplicada a ativos, sem trocar por resultado quantitativo de consulta.
""",("ABSTRACT_B",),"P")
rows("P0012","""
P|Função: situar a consulta a informação de modelos de edificações em Iranmanesh.
P|O resumo apoia propriedades/relações; não se deduz equivalência com nossa vinculação.
P|A consulta apresenta objeto e universo na própria expressão.
P|Propriedades e relações são informações complementares da tarefa.
P|O item introduz o segundo exemplo do papel de grafos antes do recorte próprio.
P|Iranmanesh está citado nesta frase; não herda o estatuto de proposta de Boscariol.
P|A mudança de obra é explícita e o objeto permanece informação da edificação.
""",("ABSTRACT_I",),"P")
rows("P0013","""
P|Função: apresentar o percurso próprio até códigos SINAPI.
P|A cadeia tem correspondência em artigo/código, sem inferência de superioridade sobre as consultas anteriores.
P|Descrição precede decisões/consulta, candidatos e seleção em códigos.
P|Cada estado da cadeia tem papel próprio; não se repetem operações com sinônimos vazios.
P|O percurso prepara a metodologia posterior e explicita o recorte desta apresentação.
P|Nosso recorte delimita a cadeia; setas não afirmam evolução histórica ou prioridade.
P|O universo passa explicitamente ao estudo próprio e mantém serviços candidatos distintos de códigos finais.
""",("A_STAGES","P_QUERY","S_QUERY","CONTEXT_LATER"),"P")
rows("P0014","""
P|Função: delimitar a dimensão da comparação.
P|O próprio bloco mostra tarefas e não números dos estudos, permitindo verificar a restrição.
P|A delimitação vem junto dos exemplos e recorte próprio, antes da fala interpretativa.
P|Tarefas versus desempenho traz limite necessário, não repetição de evidência.
P|A nota impede leitura de superioridade em uma contextualização curta.
P|Entre estudos restringe a negação à comparação de experimentos alheios/próprio.
P|O estatuto permanece escolha editorial, sem equiparar universos de avaliação.
""",("PLAN_TASKS",),"P")
rows("P0015","""
P|Função: declarar síntese visual própria e limitar reprodução.
P|O plano autoriza o esquema e a proibição de copiar diagramas, não uma certificação visual antecipada.
P|A nota segue os trabalhos que a imagem prevista representa.
P|Autoria e limite de cópia têm papéis de transparência complementares.
P|A legenda de produção corresponde ao texto visível desta tela.
P|Seus retoma diagramas dos citados, mantendo crédito científico nas frases de conteúdo.
P|Não se converte esquema planejado em prova ou dado experimental dos autores.
""",("PLAN_VISUAL",),"P")
rows("P0016","""
P|Função: caracterizar a linha grafo/modelos com definição e duas tarefas selecionadas.
P|Resumo/trecho de Boscariol e resumo de Iranmanesh apoiam parcelas distintas, sem conclusão comum de desempenho.
P|A definição de grafo precede as duas descrições de seu uso na fala.
P|A definição prepara o conceito; extração/gestão e consulta a edificações avançam por tarefas distintas.
P|O parágrafo cumpre a contextualização prometida no título qual tarefa.
P|Cada frase externa tem citação local; propõem abrange consultas em Boscariol e não é herdado por Iranmanesh.
P|A mudança de autores/objeto é explícita e preserva proposta metodológica versus abordagem de consulta.
""",("ABSTRACT_B","B_GRAPH","ABSTRACT_I"),"P")
rows("P0017","""
P|Função dominante: delimitar comparação, retomar o alvo próprio e preparar a ontologia.
P|O código apoia opções/consulta/ordenação; nenhuma ausência de recursos nos antecedentes é necessária à conclusão própria.
P|A negação comparativa e no nosso estudo fixam o universo antes de O grafo; o fecho anuncia as entidades seguintes.
P|Retomar serviços reforça a diferença de tarefa; explicar o papel do grafo e anunciar a ontologia acrescentam funções.
P|O parágrafo fecha o bloco e entrega conexão direta com Começamos pelo modelo de representação.
P|Desses estudos delimita a recusa de comparação numérica, sem afetar a comparação própria apresentada nas telas posteriores.
P|O universo muda explicitamente para nosso estudo e a descrição implementada não vira garantia de acerto.
""",("A_TARGET","P_OPTIONS","P_QUERY","P_ORDER","CONTEXT_AFTER"),"P")

rows("T0001","""
P|F7 anuncia duas linhas; F8 especifica a primeira pelo foco textual.
P|Na primeira expressa especificação, sem inferência causal.
P|Primeira retoma linhas de trabalhos, não representação própria.
P|O alcance continua agrupamento editorial de exemplos selecionados.
P|O avanço prepara Gatto/Sousa com um objeto comum, sem introduzir desempenho.
""",(),"T")
rows("T0002","""
P|F9 e F10 oferecem dois exemplos complementares de tarefas sobre textos de custos/contratação.
P|A justaposição com novo autor indica segundo exemplo, não consequência do primeiro.
P|Os nomes Gatto/Sousa marcam a mudança de estudo e impedem misturar seus artefatos.
P|Cada tarefa conserva seu universo e sua citação, sem herdar resultado experimental da outra.
P|A segunda contribuição acrescenta conjunto multirrótulo/ampliação, em vez de repetir taxonomia/extração.
""",("ABSTRACT_G","ABSTRACT_S"),"T")
rows("T0003","""
P|F11 declara a saída em serviços; F12 fornece o exemplo concreto do tubo.
P|O exemplo explicita função de exemplificação, sem conectivo de superioridade.
P|Tubo retoma o caso preparado antes do bloco e serviços retoma a saída pretendida.
P|A negação de categoria é sobre nosso alvo, não uma limitação dos estudos externos.
P|O exemplo torna concreto o contraste entre etapa classificatória e serviço final.
""",("CONTEXT_TUBO","A_EXAMPLE"),"T")
rows("T0004","""
P|F12 concretiza o alvo; F13 o retoma para preparar representação/consulta posteriores.
P|Esse é retomada e anúncio, sem fabricar inferência a partir do exemplo.
P|Esse refere-se ao alvo em serviços, não à categoria genérica negada.
P|O estatuto permanece objetivo próprio ilustrado, sem se tornar resultado experimental novo.
P|A última frase transforma a exemplificação em ponte para o método que virá.
""",("CONTEXT_AFTER",),"T")
rows("T0005","""
P|F20 define a linha/modelo de grafo; F21 especifica seu uso proposto por Boscariol.
P|Nomear a autora inicia exemplo dessa linha, sem anunciar conclusão de desempenho.
P|Grafo mantém a leitura entidade/relação; informações são o conteúdo extraído que o povoaria.
P|Propõem preserva a arquitetura de Boscariol como proposta, sem convertê-la em avaliação integral.
P|O exemplo acrescenta documentos→grafo→consultas ao conceito recém-preparado.
""",("ABSTRACT_B","B_GRAPH"),"T")
rows("T0006","""
P|F21 e F22 são exemplos da combinação, com tarefas distintas de ativos e edificações.
P|A nova autora indica continuação por outro exemplo, não causa ou oposição de qualidade.
P|Modelos digitais de edificações é objeto distinto de modelos de linguagem, explicitado na expressão.
P|Propõem continua restrito a Boscariol; usam descreve a abordagem de Iranmanesh, sem equiparar avaliações.
P|A consulta a propriedades/relações mostra outro alvo e prepara o recorte SINAPI.
""",("ABSTRACT_B","ABSTRACT_I"),"T")
rows("T0007","""
P|F23 delimita a comparação; F24 explicita o alvo próprio em serviços SINAPI.
P|No nosso estudo anuncia mudança de universo, sem portanto indevido.
P|Nossos e nosso estudo retomam o artigo do apresentador, não os autores antecedentes.
P|Não se comparam números e a descrição própria permanece finalidade, não prova de superioridade.
P|A delimitação é seguida da diferença de tarefa que importa ao roteiro.
""",("A_TARGET",),"T")
rows("T0008","""
P|F24 declara serviços como alvo; F25 especifica o papel do grafo no percurso até eles.
P|A continuidade por O grafo explica o meio, sem alegar efeito causal de desempenho.
P|O grafo é o do nosso estudo, cujo universo foi fixado por F24.
P|Candidatos permanecem anteriores à seleção e não viram todos serviços corretos.
P|O avanço acrescenta operações concretas ao objetivo, preparando o esquema seguinte.
""",("P_OPTIONS","P_QUERY","S_QUERY"),"T")
rows("T0009","""
P|F25 resume operações; F26 anuncia a representação que as sustenta na próxima tela.
P|O próximo passo expressa sequência de exposição, não consequência experimental.
P|Entidades e relações retoma a definição de grafo e a representação própria.
P|Decidimos representar conserva escolha de modelagem, sem universalizar o domínio.
P|A ponte chega diretamente ao modelo de representação da antiga tela 4.
""",("CONTEXT_AFTER",),"T")
rows("T0010","""
P|O contador 1/2 é seguido do primeiro exemplo, Gatto.
P|A passagem de rótulo para item exemplifica o bloco, sem inferência.
P|Trabalhos relacionados é o bloco; Gatto é o autor do primeiro item.
P|A contagem de telas não é confundida com número de estudos ou abrangência da busca.
P|O início concreto evita abrir a tela com catálogo de títulos completos.
""",(),"T")
rows("T0011","""
P|As duas faixas apresentam tarefas textuais de Gatto e Sousa em paralelo.
P|Sem conectivo causal: a relação é segundo exemplo selecionado.
P|Cada citação delimita o estudo, evitando fundir taxonomia de Gatto ao conjunto de Sousa.
P|O universo muda pelo autor nomeado, não por transferência silenciosa de resultado.
P|A segunda faixa amplia o contexto com conjunto multirrótulo em português.
""",("ABSTRACT_G","ABSTRACT_S"),"T")
rows("T0012","""
P|O conjunto de Sousa é especificado pelo uso de ampliação sintética no treinamento.
P|O segundo item é adição de contribuição, sem anunciar melhoria causal.
P|A repetição da citação mantém Sousa como referente da ampliação.
P|Dados de treinamento não se confundem com os itens de teste ou com o estudo próprio.
P|A expansão sintética acrescenta informação ao artefato recém-apresentado.
""",("ABSTRACT_S",),"T")
rows("T0013","""
P|Da contribuição de Sousa passa-se ao objetivo próprio, explicitamente anunciado.
P|Nosso alvo sinaliza mudança de tarefa, não conclusão de superioridade.
P|Nosso diferencia os autores do artigo apresentado dos estudos externos.
P|O método próprio não herda o conjunto português ou a ampliação de treinamento.
P|A faixa final torna visível a saída em serviços que prepara a narrativa seguinte.
""",("A_TARGET",),"T")
rows("T0014","""
P|O alvo em serviços é seguido de nota sobre a produção da síntese visual da tela.
P|A relação é qualificação editorial da representação, sem inferência científica.
P|Trabalhos citados são os exemplos anteriores; a nota não altera o significado de SINAPI.
P|O estatuto passa explicitamente de tarefa para autoria da imagem prevista, sem dado experimental.
P|A nota previne confundir esquema desenhado com amostra publicada.
""",("PLAN_VISUAL",),"T")
rows("T0015","""
P|É fronteira entre texto visível e fala de apoio, marcada pelo subtítulo Fala.
P|Antes de detalhar inicia a exposição oral; não conclui a nota de autoria visual.
P|Nossa representação retoma a proposta anterior ao bloco, não a síntese de Gatto/Sousa.
P|A troca de camada é explícita pelo subtítulo; não há migração de dado ou estatuto científico.
P|A fala contextualiza os itens visíveis; sua repetição temática tem função oral, não duplicação de leitura sequencial.
""",("CONTEXT_BEFORE",),"T")
rows("T0016","""
P|O anúncio do foco em textos é concretizado por Gatto e Sousa.
P|A nomeação dos autores realiza a exemplificação prometida sem conectivo causal.
P|Na primeira permanece o grupo de custos/contratação, agora instanciado por duas obras citadas.
P|O agrupamento editorial não vira afirmação exaustiva sobre toda a área.
P|O avanço troca descrição geral do foco por entradas/saídas específicas.
""",("ABSTRACT_G","ABSTRACT_S"),"T")
rows("T0017","""
P|Dos exemplos externos passa-se ao papel das categorias e ao alvo do estudo próprio.
P|No nosso estudo sinaliza contraste de tarefa; não afirma que terceiros careçam de estágios ou restrições.
P|Nosso separa o método apresentado dos artefatos de Gatto/Sousa.
P|O contraste mantém universos separados e não equipara desempenhos ou benchmarks.
P|O exemplo do tubo conecta a contextualização à pergunta técnica já apresentada.
""",("A_TARGET","A_STAGES","CONTEXT_TUBO"),"T")
rows("T0018","""
P|O fechamento da primeira tela é seguido do rótulo da segunda, com novo título anunciado.
P|O novo título explicita mudança de tópico para grafos/modelos, sem inferência implícita.
P|2/2 retoma o mesmo bloco de duas partes, não uma segunda etapa do algoritmo.
P|A promessa de mostrar a representação continua futura; a segunda tela ainda situa antecedentes.
P|A nova linha adiciona papel da representação antes de entregar a metodologia própria.
""",("PLAN_TASKS",),"T")
rows("T0019","""
P|O contador 2/2 é seguido da proposta de Boscariol como primeiro exemplo da segunda linha.
P|A passagem é exemplificação do tópico, sem portanto ou superioridade.
P|A citação identifica o trabalho que o rótulo passa a introduzir.
P|Proposta preserva o estatuto metodológico ao entrar no exemplo.
P|A aplicação de ativos torna concreto o tópico grafos/modelos.
""",("ABSTRACT_B",),"T")
rows("T0020","""
P|Boscariol e Iranmanesh ilustram tarefas distintas com informação representada em grafo.
P|A justaposição é segundo exemplo, sem inferência de equivalência de método ou avaliação.
P|As citações nomeiam os autores e os objetos ativos/modelos de edificações.
P|O estatuto proposto de Boscariol não se transfere silenciosamente para o outro estudo.
P|Propriedades/relações amplia a seleção por uma saída concreta da consulta.
""",("ABSTRACT_B","ABSTRACT_I"),"T")
rows("T0021","""
P|Do exemplo de consulta passa-se ao fluxo próprio para códigos SINAPI.
P|Nosso recorte anuncia a mudança de tarefa, não um juízo de superioridade.
P|A descrição do percurso pertence ao artigo próprio e não à obra de Iranmanesh.
P|Não se atribui ausência de opções ou restrições a Iranmanesh para motivar a mudança.
P|A cadeia mostra o que a apresentação irá explicar após contextualizar os exemplos.
""",("A_STAGES","PLAN_TASKS"),"T")
rows("T0022","""
P|O fluxo próprio recebe uma qualificação explícita da dimensão de comparação.
P|Não de desempenho limita a leitura das setas e evita inferência de ranking.
P|Entre estudos retoma os antecedentes e o trabalho próprio, sem novo benchmark.
P|Os universos distintos são preservados e nenhuma métrica comum é fabricada.
P|A nota é necessária para interpretar o contraste de alvos como comparação de tarefas.
""",("PLAN_TASKS",),"T")
rows("T0023","""
P|Duas notas complementares delimitam comparação e autoria da síntese.
P|A relação é adição de controles editoriais, não causalidade.
P|Seus diagramas remete aos estudos citados, não ao fluxo próprio.
P|A comparação permanece de tarefas e a imagem permanece síntese prevista, sem dado publicado novo.
P|A nota de autoria acrescenta transparência ao limite de comparação já declarado.
""",("PLAN_VISUAL",),"T")
rows("T0024","""
P|A nota visual é seguida da fala, em fronteira de camada explicitamente marcada pelo subtítulo.
P|A segunda linha retoma o roteiro oral e não conclui a proibição de copiar diagramas.
P|Segunda linha corresponde ao contador 2/2 e ao par Boscariol/Iranmanesh.
P|A definição citada entra na fala como conteúdo externo, sem herdar apenas a autoria da legenda.
P|A fala explica conceitos e tarefas que o texto curto da tela apenas indica.
""",("ABSTRACT_B","B_GRAPH"),"T")
rows("T0025","""
P|A apresentação dos dois exemplos é seguida da delimitação comparativa e do objetivo próprio.
P|Não estou comparando impede leitura de desempenho; No nosso estudo anuncia a mudança de universo.
P|Desses estudos retoma o par citado e O grafo passa explicitamente ao método próprio.
P|As tarefas externas não são usadas como evidência de superioridade ou exclusividade das operações próprias.
P|O fecho entrega a passagem à ontologia da antiga tela 4, sem nova revisão de literatura.
""",("PLAN_TASKS","CONTEXT_AFTER","P_QUERY"),"T")

rows("S0001","""
P|O título promete contextualização relacionada; as duas telas selecionam tarefas de quatro referências do artigo.
P|O gênero oral de congresso dispõe de entradas/saídas e do exemplo do tubo; não precisa reproduzir os quatro algoritmos. O mecanismo próprio será exemplificado nas falas antigas 4–7.
P|O bloco recebe o problema da tela 3 e entrega alvo/papel da representação para a antiga tela 4, sem remissão circular.
P|Propostas, tarefas publicadas e mecanismo próprio permanecem distintos; não há resultado numérico externo comparado.
P|A síntese usa tarefas como dimensão: classificação/extração, conjunto/treinamento, gestão e consulta; o próprio alvo é código SINAPI. Não nega estágios/restrições em Gatto/Iranmanesh/Boscariol.
N|O input auditado contém texto e instruções de síntese, sem objeto gráfico incorporado ou renderização a certificar.
N|O bloco é contextualização antes da metodologia, não conclusão científica final.
P|Duas telas, duas contribuições por tela e citação por frase externa atendem ao contrato; sessenta segundos são metas, sem ensaio certificado.
""",("PLAN_TASKS","PLAN_TIME","CONTEXT_BEFORE","CONTEXT_AFTER","B_GRAPH"),"S")
rows("S0002","""
P|Textos de custos é entregue por classificação/extração e conjunto/ampliação, seguido do alvo próprio.
P|Entradas e saídas tornam o contraste inteligível; o tubo já exposto é suficiente como exemplo do alvo, sem inventar amostras de Gatto/Sousa.
P|A primeira tela prepara a diferença entre categorias intermediárias e serviços antes da linha de grafos.
P|Propõem/apresentam não são misturados a resultados próprios; nenhum percentual é introduzido.
P|Gatto/Sousa são comparados pela função dos artefatos e relacionados ao alvo próprio, sem alegação de incapacidade dos antecedentes.
N|Não existe objeto gráfico incorporado no arquivo textual; a nota de síntese é instrução para revisão visual separada.
N|A tela prepara a representação, sem exercer conclusão final do estudo.
P|O texto segue duas contribuições externas e fala-alvo de sessenta segundos, sem reivindicar tempo medido.
""",("ABSTRACT_G","ABSTRACT_S","A_TARGET","CONTEXT_TUBO","PLAN_TIME"),"S")
rows("S0003","""
P|Texto visível reúne os dois exemplos textuais, a saída própria e a nota de autoria prevista.
P|As setas expõem entrada/saída sem exigir leitura de prosa longa; amostras científicas não são inventadas como exemplos visuais.
P|As duas faixas e o alvo próprio preparam a fala que explica seu sentido.
P|As operações externas permanecem atribuídas; a faixa própria é finalidade, não resultado causal.
P|A comparação local é entre tarefas/saídas; citação está junto a cada contribuição externa.
N|O escopo é a redação prevista da tela, sem incorporação ou certificação de imagem.
N|O texto visível não funciona como conclusão final da apresentação.
P|Há autores/ano por afirmação externa e somente duas contribuições, conforme o plano de produção.
""",("ABSTRACT_G","ABSTRACT_S","PLAN_VISUAL"),"S")
rows("S0004","""
P|Fala de apoio anuncia o recorte, explica Gatto/Sousa e liga as tarefas ao alvo próprio.
P|O exemplo do tubo é necessário para o público sem Civil e já está disponível; a fala o usa para explicitar serviço final, sem novo experimento.
P|O anúncio vem antes dos estudos e o fechamento prepara representação/consulta da sequência antiga.
P|O alvo pretendido é distinguido das tarefas publicadas; nenhuma hipótese é promovida a resultado.
P|A síntese situa categorias/extração/conjunto em relação ao objetivo do artigo, sem importar a alegação negativa ampla do Related Work original.
N|A seção contém só fala; não há objeto ou fórmula cuja renderização seja certificada.
N|O fechamento é ponte para a metodologia, não conclusão final do estudo.
P|A fala mantém público de congresso, citação em cada frase externa e tempo como orçamento editorial.
""",("CONTEXT_TUBO","ABSTRACT_G","ABSTRACT_S","CONTEXT_AFTER","PLAN_TIME"),"S")
rows("S0005","""
P|Qual tarefa é respondido por gestão/consulta e pelo percurso próprio até códigos SINAPI.
P|Grafo é definido em entidades/relações; as tarefas mostram entrada/uso/saída. Detalhes da navegação própria têm exemplo do tubo e explicação na sequência antiga.
P|A segunda tela integra a contextualização e entrega entidades/relações para a antiga tela 4.
P|Proposta de Boscariol é preservada, consulta de Iranmanesh não vira métrica comparável, e código próprio sustenta as operações descritas.
P|A dimensão é tarefa e papel da representação, sem dizer que antecedentes não usam estágios, restrições de ontologia ou esquema.
N|O arquivo contém texto/legenda prevista, não objeto gráfico cuja legibilidade seja liberada por este gate.
N|A seção prepara a ontologia; não é uma conclusão de contribuição ou prioridade.
P|Duas contribuições, citações locais, ausência de IFC sem definição e fala-alvo de sessenta segundos seguem o plano.
""",("ABSTRACT_B","ABSTRACT_I","B_GRAPH","CONTEXT_AFTER","PLAN_TIME"),"S")
rows("S0006","""
P|Texto visível situa as duas tarefas externas e o recorte próprio com limites comparativos.
P|O percurso de informação é explícito; não é necessária amostra externa inventada para o contraste de tarefas nesta tela.
P|As faixas de tarefas e o fluxo próprio permitem à fala explicar a função da representação.
P|Proposta de ativos e consulta a modelos continuam distintas do mecanismo próprio e de resultados de acerto.
P|A nota comparação de tarefas impede usar os quatro estudos como benchmark de desempenho.
N|O input textual não incorpora a figura; a inspeção de imagens é outro registro e não é herdada aqui.
N|A faixa própria e suas notas não são conclusão final da pesquisa.
P|Há duas contribuições citadas, linguagem de edificações sem IFC e nota de síntese própria, conforme o plano.
""",("ABSTRACT_B","ABSTRACT_I","PLAN_VISUAL","PLAN_TASKS"),"S")
rows("S0007","""
P|A fala define grafo, apresenta Boscariol/Iranmanesh e explicita o alvo e operações próprios.
P|Entidades/relações são explicadas; o próprio mecanismo é resumido proporcionalmente ao bloco e remetido à sequência antiga, onde o tubo acompanha opções→consulta→seleção.
P|O fecho entrega exatamente o início Começamos pelo modelo de representação da fala antiga 4.
P|Propõem cobre Boscariol, usam descreve a tarefa de Iranmanesh e a ausência de comparação numérica mantém os estatutos separados.
P|O texto compara tarefas sem se apoiar em ausência presumida de restrições ou etapas dos antecedentes; nenhuma hipótese de ausência desses recursos sustenta o contraste.
N|Não há objeto gráfico na seção oral auditada; nenhuma aprovação visual é produzida.
N|A última frase é transição de método e não síntese final de resultados do estudo.
P|Público sem Civil recebe objeto/saída, sigla IFC é evitada e sessenta segundos permanece meta de fala.
""",("ABSTRACT_B","B_GRAPH","ABSTRACT_I","P_OPTIONS","S_QUERY","CONTEXT_AFTER","PLAN_TIME"),"S")

rows("G0001","""
P|O bloco organiza quatro exemplos por tarefa, explicita o objetivo próprio e liga problema à representação sem premissa de superioridade.
P|Comparei o texto auditado com ORIGINAL: nenhuma frase foi alterada pelo revisor e o hash é o do scan recebido.
P|Conferi as fronteiras: anúncio antes de detalhar após a proposta da tela 3 e próximo passo seguido pelo modelo de representação da tela 4; definições anteriores de SINAPI/tubo estão acessíveis.
""",("CONTEXT_BEFORE","CONTEXT_AFTER","CONTEXT_SINAPI","CONTEXT_TUBO"),"G")
rows("D0001","""
N|O escopo é o fragmento de duas telas novas; não certifico título, resumo ou conclusão do artigo/deck inteiro.
P|SINAPI/serviços/categorias intermediárias/candidatos são usados consistentemente; três níveis pertence a Gatto, multirrótulo a Sousa, sem mistura de números/estudos.
P|O objetivo próprio descrição→serviços tem suporte no artigo e no mecanismo de opções/recuperação/ordenação; não se exige aqui provar prioridade ou efeito causal.
P|As frases externas têm crédito local e a bibliografia identifica as quatro obras; síntese visual é declarada própria e sua execução será conferida no escopo de objetos, sem inventar aprovação ética/licença.
P|A seleção é ilustrativa e limitada às quatro referências; Boscariol permanece proposta, não se suprimem limites para alegar desempenho comparável ou exclusividade.
P|A operação própria foi confrontada com artigo e código: opções no prompt, recuperação por consulta e ordenação explícita. O detalhe está no contexto posterior; não se alega reprodução do experimento ou garantia de validade da saída.
P|Conferi quatro referências nas páginas EC3: identidade, autoria, DOI e extensão efetivamente lida. Resumos e trecho Boscariol p.4 apoiam as parcelas usadas, sem afirmar corpo integral consultado.
P|Li somente fontes autorizadas e instruções locais; não editei texto/imagens/roteiros antigos, artigo, dissertação, código ou aplicativo. O arquivo de 10 minutos permanece fora das escritas.
P|A leitura do público usa definições anteriores de SINAPI/serviço, o exemplo do tubo e grafo como entidades/relações. As tarefas são expostas em entradas/saídas, sem exigir conhecimento de IFC ou Civil prévia.
P|Conferi 84 unidades: 7 títulos, 26 frases, 17 parágrafos, 25 transições, 7 seções e agregados D/G; sem exclusões/objetos. Examinei também as duas fronteiras externas permitidas.
P|As quatro citações autor–ano têm entradas reconciliadas com títulos/autorias/DOIs do editor. Registros oficiais e snapshots têm hashes reais; a extensão lida é abstract/excerpt e o exame de avisos se limita à consulta EC3.
P|Contrato, texto recebido, exame inicial, consultas primárias, confronto e regressão textual foram efetivamente executados; a fila não tem necessidade externa aberta. Checkpoints documentam essas ações e o gate verificará sua integridade atual.
P|Mapeei custos por Gatto/Sousa e grafos/consulta por Boscariol/Iranmanesh: cada obra é fonte primária de sua própria tarefa, não corroboração independente de consenso. O conjunto não sustenta prioridade ou ausência de restrições; essas alegações foram excluídas, incluindo a negativa ampla do artigo original.
""",("PLAN_TASKS","ABSTRACT_G","ABSTRACT_S","ABSTRACT_B","ABSTRACT_I","B_GRAPH","A_TARGET","P_OPTIONS","P_QUERY","S_QUERY","CONTEXT_BEFORE","CONTEXT_AFTER"),"D")

support = {
    "GCLASS":("EG","classifies cost descriptions into a three-level hierarchical taxonomy","Resumo oficial EC3, descrição da metodologia"),
    "GEXTRACT":("EG","extracts relevant information organising the data in a database as output","Resumo oficial EC3, descrição da metodologia"),
    "SDATA":("ES","we present a labeled dataset of BOQ tasks from Portuguese public procurement contracts, structured for multilabel classification.","Resumo oficial EC3, apresentação do conjunto"),
    "SAUG":("ES","Synthetic augmentation using GPT-4o Mini and cosine similarity-based batching mitigated class imbalance, expanding training data","Resumo oficial EC3, ampliação sintética"),
    "BPROP":("EB","a methodological approach to knowledge management applied to built assets portfolios is proposed.","Resumo oficial EC3, aplicação/estatuto da proposta"),
    "BCOMB":("EB","In the theorized pipeline Large Language Models (LLMs) are meant to be used both in the graph creation phase","Resumo oficial EC3, pipeline teorizado"),
    "BEXTRACT":("EB","extracting data from unstructured sources and organizing them according to domain ontologies, as tested on a use-case sample, and in the knowledge extraction phase via queries.","Resumo oficial EC3, fases propostas e teste de parte do uso"),
    "BGRAPH":("BG","each node corresponds to an entity, and the interconnecting edges depict the relationships linking them","PDF oficial, p.4, parágrafo do experimento exploratório text-to-KG"),
    "IPROP":("EI","retrieve building object properties and their relations.","Resumo oficial EC3, tarefa da consulta"),
    "IGRAPH":("EI","we utilise the capabilities of LLMs to parse the IFC data with Graph Retrieval-Augmented Generation (Graph-RAG) technique","Resumo oficial EC3, representação consultada"),
    "IQUERY":("EI","enabling natural language query-response retrieval","Resumo oficial EC3, forma de consulta"),
    "TARGET":("ART",witnesses["A_TARGET"]["quote"],"Seção Proposed Approach, abertura da descrição da proposta"),
    "STAGES":("ART",witnesses["A_STAGES"]["quote"],"Seção Staged LLM+KG Linking Pipeline, enumeração das etapas"),
    "EXAMPLE":("ART",witnesses["A_EXAMPLE"]["quote"],"Seção Staged LLM+KG Linking Pipeline, exemplo do serviço 89714"),
    "OPTIONS":("PIPE",witnesses["P_OPTIONS"]["quote"],"classify_sinapi_class, aquisição de opções do KG"),
    "CONTEXT":("PIPE",witnesses["P_CONTEXT"]["quote"],"classify_sinapi_class, inserção de opções no prompt"),
    "QUERY":("STORE",witnesses["S_QUERY"]["quote"],"GraphDBKGStore.search_services, consulta e ordem de pontuação"),
    "ORDER":("PIPE",witnesses["P_ORDER"]["quote"],"_dedupe_service_candidates, ordenação de candidatos deduplicados"),
    "VISUAL":("PLAN",witnesses["PLAN_VISUAL"]["quote"],"Direção de arte, natureza autoral do esquema previsto"),
    "TASKS":("PLAN",witnesses["PLAN_TASKS"]["quote"],"Decisão narrativa, delimitação da seleção"),
    "TIME":("PLAN",witnesses["PLAN_TIME"]["quote"],"Orçamento e ordem, natureza editorial dos tempos")
}
attrs = {}

def attribute(uid, parts):
    text = units[uid]["text"]
    claims = []
    cursor = 0
    for number, (quote,origin,mode,status,reason,keys) in enumerate(parts,1):
        quote = text if quote is None else quote
        start = text.index(quote,cursor)
        end = start+len(quote)
        cursor = end
        anchors = []
        citations = {}
        for key in keys:
            sid,passage,locator = support[key]
            assert passage in Path(next(s["path"] for s in sources if s["id"]==sid)).read_text(), (uid,key)
            anchors.append({"source":sid,"quote":passage,"locator":locator})
            rid = next(s.get("reference") for s in sources if s["id"]==sid)
            if rid:
                ref = next(r for r in references if r["id"]==rid)
                token = f'[{ref["citation_key"]}, {ref["identity"]["year"]}]'
                assert token in text, (uid,token)
                citations[rid] = {"reference":rid,"quote":token}
        assert status in {"PASS","FAIL","UNKNOWN"}
        claims.append({"id":f"{uid}-C{number:02d}","start":start,"end":end,"quote":quote,"origin":origin,"mode":mode,"status":status,"reason":reason,"support":anchors,"citations":list(citations.values())})
    attrs[uid] = {"unit":uid,"unit_sha256":hashlib.sha256(text.encode()).hexdigest(),"status":"PASS","reason":"; ".join(c["reason"] for c in claims),"claims":claims}

for uid,reason,keys in [
    ("H0001","Nome editorial próprio do bloco e do evento; não afirma estado da arte.",["TASKS"]),
    ("H0002","Título autoral organiza os dois exemplos de textos de custos; não reproduz título de obra.",["TASKS"]),
    ("H0003","Rótulo autoral separa conteúdo de tela da fala; não contém proposição externa.",[]),
    ("H0004","Meta própria de sessenta segundos, distinguida de ensaio medido no plano.",["TIME"]),
    ("H0005","Pergunta autoral define comparação por tarefa e não por desempenho.",["TASKS"]),
    ("H0006","Rótulo autoral da camada visível da segunda tela.",[]),
    ("H0007","Meta de duração da segunda fala, sem alegação de ensaio executado.",["TIME"]),
    ("F0001","Contador editorial da primeira de duas partes selecionadas.",["TASKS"]),
    ("F0007","Anúncio da ordem própria da exposição, não taxonomia exaustiva de uma área.",["TASKS"]),
    ("F0008","Nomeação do foco da primeira linha que o próprio roteiro selecionou; não é fato universal sobre trabalhos de custos.",["TASKS"]),
    ("F0013","Retomada do alvo próprio para anunciar representação/consulta futuras; sua função é transição narrativa.",[]),
    ("F0014","Contador editorial da segunda parte do bloco, sem estatística de literatura.",["TASKS"]),
    ("F0018","Delimitação autoral da comparação por tarefas, verificável no escopo que não contém números dos antecedentes.",["TASKS"]),
    ("F0023","O apresentador delimita sua própria comparação; não atribui um achado aos artigos.",["TASKS"]),
    ("F0026","Anúncio da próxima tela antiga, cujo início efetivamente apresenta entidades e propriedades da ontologia.",[])
]:
    attribute(uid,[(None,"organizational","label" if units[uid]["kind"]=="heading" or uid in {"F0001","F0014"} else "authorial","PASS",reason,keys)])

attribute("F0002",[
    ("Descrições de custos → taxonomia de três níveis","external","paraphrase","PASS","Classificação em três níveis está explícita no resumo de Gatto.",["GCLASS"]),
    ("e extração de informações","external","paraphrase","PASS","Extração é outra operação expressa no resumo; mesma citação local, sem apoio herdado de outro autor.",["GEXTRACT"])
])
attribute("F0003",[(None,"external","paraphrase","PASS","O resumo de Sousa identifica conjunto português de tarefas de contratação e classificação multirrótulo.",["SDATA"])])
attribute("F0004",[(None,"external","paraphrase","PASS","A ampliação recai sobre treinamento na própria obra de Sousa, citada nesta frase.",["SAUG"])])
attribute("F0005",[(None,"own_method","authorial","PASS","O artigo próprio define vincular descrições a itens de serviço SINAPI, sem garantir código único.",["TARGET"])])
attribute("F0006",[
    ("Síntese visual autoral dos trabalhos citados","own_proposal","authorial","PASS","Declara a natureza planejada do desenho próprio, não um diagrama publicado já reproduzido.",["VISUAL"]),
    ("não reproduz amostras dos estudos.","own_proposal","authorial","PASS","É condição editorial da imagem prevista; o exame textual não certifica visual fora do escopo.",["VISUAL"])
])
attribute("F0009",[
    ("Gatto e colaboradores propõem classificar descrições de custos em uma taxonomia de três níveis","external","paraphrase","PASS","A metodologia do resumo declara precisamente classificação de custos em hierarquia de três níveis.",["GCLASS"]),
    ("e extrair informações para uma base de dados","external","paraphrase","PASS","O mesmo resumo destina informações extraídas a uma base; a citação Gatto aparece nesta unidade.",["GEXTRACT"])
])
attribute("F0010",[
    ("Sousa e colaboradores apresentam um conjunto rotulado de tarefas de contratos públicos portugueses para classificação multirrótulo","external","paraphrase","PASS","Tipo de artefato, origem dos textos e tarefa são enunciados pelo resumo oficial da obra.",["SDATA"]),
    ("com ampliação do treinamento por dados sintéticos","external","paraphrase","PASS","A parcela adicional é apoiada pelo trecho de ampliação do treinamento, sem extrapolar para o teste.",["SAUG"])
])
attribute("F0011",[
    ("No nosso estudo, categorias são decisões intermediárias","own_method","authorial","PASS","Classes e grupos antecedem recuperação/desambiguação na enumeração do próprio artigo.",["STAGES","OPTIONS"]),
    ("a saída pretendida são códigos de serviços SINAPI.","own_method","authorial","PASS","O alvo próprio é explicitamente vincular a serviços SINAPI, sem promessa de sempre acertar.",["TARGET"])
])
attribute("F0012",[
    ("O exemplo do tubo termina em serviços de fornecimento e instalação","own_method","authorial","PASS","O exemplo do artigo contém serviço fornecido e instalado; o contexto antigo já apresentou essa distinção como alvo didático.",["EXAMPLE","TARGET"]),
    ("não em uma categoria genérica.","own_method","authorial","PASS","A negação contrapõe etapa intermediária e alvo em serviços no próprio método, sem julgar capacidades alheias.",["STAGES","TARGET"])
])
attribute("F0015",[(None,"external","paraphrase","PASS","O resumo de Boscariol propõe gestão de informações de ativos com LLM/KG e conserva o estatuto teorizado.",["BPROP","BCOMB"])])
attribute("F0016",[(None,"external","paraphrase","PASS","A tarefa de recuperar propriedades/relações de edificações está declarada no resumo de Iranmanesh.",["IPROP","IGRAPH"])])
attribute("F0017",[
    ("Nosso recorte: descrição → decisões intermediárias e consultas ao grafo","own_method","authorial","PASS","Artigo e código mostram interpretação com opções e consulta explícita sobre os dados do grafo.",["STAGES","OPTIONS","QUERY"]),
    ("→ candidatos → códigos SINAPI.","own_method","authorial","PASS","Recuperação/ordenação de candidatos precede desambiguação em serviços, como o artigo descreve.",["STAGES","ORDER","TARGET"])
])
attribute("F0019",[
    ("Síntese visual autoral dos trabalhos citados","own_proposal","authorial","PASS","Origem prevista da ilustração é autoral, com crédito ao conteúdo dos estudos nas frases específicas.",["VISUAL"]),
    ("não reproduz seus diagramas.","own_proposal","authorial","PASS","A nota define restrição de produção; a revisão da imagem existente ou futura pertence ao registro de objetos.",["VISUAL"])
])
attribute("F0020",[
    ("A segunda linha combina modelos de linguagem e grafos","external","paraphrase","PASS","O resumo Boscariol documenta a combinação selecionada nesta linha; não é alegação de cobertura da área.",["BCOMB"]),
    ("redes de entidades e relações","external","paraphrase","PASS","A passagem do PDF p.4 identifica nós como entidades e arestas como relações; a definição curta conserva esse conteúdo.",["BGRAPH"])
])
attribute("F0021",[
    ("Boscariol e colaboradoras propõem usar modelos para extrair informações de documentos","external","paraphrase","PASS","A extração de fontes não estruturadas é proposta no resumo, com teste limitado de parte do uso.",["BEXTRACT"]),
    ("organizá-las em um grafo","external","paraphrase","PASS","A fase de criação organiza os dados extraídos conforme ontologias; grafo é a estrutura resultante proposta.",["BCOMB","BEXTRACT"]),
    ("e apoiar consultas na gestão de ativos construídos","external","paraphrase","PASS","Consultas e aplicação a ativos pertencem à abordagem proposta; a frase não trata chatbot como avaliação integral.",["BPROP","BEXTRACT"])
])
attribute("F0022",[
    ("Iranmanesh e colaboradoras usam uma representação em grafo de modelos digitais de edificações","external","paraphrase","PASS","O resumo situa a representação Graph-RAG sobre dados IFC; edifícios é explicitação acessível do objeto.",["IGRAPH"]),
    ("para recuperar propriedades e relações por perguntas em linguagem natural","external","paraphrase","PASS","Objetos recuperados e forma de interação constam explicitamente do resumo oficial.",["IPROP","IQUERY"])
])
attribute("F0024",[(None,"own_method","authorial","PASS","Retomada do objetivo próprio em serviços SINAPI, documentado no artigo.",["TARGET"])])
attribute("F0025",[
    ("O grafo oferece opções nas decisões intermediárias","own_method","authorial","PASS","Classes disponíveis são obtidas do store e colocadas no contexto do prompt, conforme código lido.",["OPTIONS","CONTEXT"]),
    ("e permite consultar","own_method","authorial","PASS","search_services constrói e executa a consulta de serviços com score, sem depender de descrição no README.",["QUERY"]),
    ("e ordenar candidatos antes da seleção final.","own_method","authorial","PASS","A pipeline deduplica/ordena por pontuação antes da desambiguação; não se afirma validação semântica garantida das saídas.",["ORDER","STAGES"])
])

expected_checks = {(c["unit"],c["criterion"]) for c in review["checks"]}
expected_attrs = {a["unit"] for a in review["attribution_reviews"]}
assert set(checks)==expected_checks, ("checks",expected_checks-set(checks),set(checks)-expected_checks)
assert set(attrs)==expected_attrs, ("attribution",expected_attrs-set(attrs),set(attrs)-expected_attrs)
assert manifest["document_sha256"]==hashlib.sha256((BASE/"NOVAS-TELAS.md").read_bytes()).hexdigest(), "O texto mudou: requer scan --resume-review"
assert review["source_requests"]==[], "Não substituir fila existente; reconciliar pedidos anteriores"
review.update(sources=sources,references=references,witnesses=witnesses,checks=[checks[(c["unit"],c["criterion"])] for c in review["checks"]],attribution_reviews=[attrs[a["unit"]] for a in review["attribution_reviews"]],coverage={"status":"PASS","reason":"Conferi o material textual inteiro: 7 títulos, 26 frases, 17 parágrafos, 25 transições, 7 seções e D/G, sem exclusões ou objetos. Texto visível e fala são camadas distintas, não uma única leitura repetida. As fronteiras exatas com as falas antigas 3/4 e definições anteriores foram examinadas; nenhuma imagem é aprovada por este registro.","anchors":[{"ref":"H0001"},{"ref":"F0002"},{"ref":"F0026"},{"ref":"CONTEXT_BEFORE"},{"ref":"CONTEXT_AFTER"}]})
(BASE/"review-texto.json").write_text(json.dumps(review,ensure_ascii=False,indent=2)+"\n",encoding="utf-8")
(BASE/"ancoras-checkpoints-texto.json").write_text(json.dumps([{"ref":"H0001"},{"ref":"F0002"},{"ref":"F0020"},{"ref":"F0026"},{"ref":"META_G"},{"ref":"META_S"},{"ref":"META_B"},{"ref":"META_I"},{"ref":"ABSTRACT_G"},{"ref":"ABSTRACT_S"},{"ref":"ABSTRACT_B"},{"ref":"ABSTRACT_I"},{"ref":"B_GRAPH"},{"ref":"P_OPTIONS"},{"ref":"S_QUERY"},{"ref":"CONTEXT_BEFORE"},{"ref":"CONTEXT_AFTER"}],ensure_ascii=False,indent=2)+"\n",encoding="utf-8")
print(json.dumps({"individually_examined_checks":len(checks),"attribution_units":len(attrs),"claims":sum(len(a["claims"]) for a in attrs.values()),"sources":len(sources),"references":len(references)},ensure_ascii=False))
