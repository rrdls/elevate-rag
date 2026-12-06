#!/usr/bin/env python3
"""Parecer separado S10–S12: juízos localizados, sem alterar o canônico."""
import copy
import datetime
import hashlib
import json
from pathlib import Path
import re

ROOT = Path('/home/rrdls/eqm-code-renato-ramos')
B = ROOT / 'apresentacoes/eniac-10min/validacao'
M = json.loads((B / 'manifest-v2.json').read_text())
R = json.loads((B / 'review-v2.json').read_text())
assert M['document_sha256'] == '7c26c203e1e1ee7d6e872ad9bc6436cc68def416cb52be7494bdd97d1a9fe971'
live_document_sha256 = hashlib.sha256((B.parent / 'escopo-cientifico.md').read_bytes()).hexdigest()
U = {x['id']: x for x in M['units']}
SECTIONS = [U[x] for x in ['S0010', 'S0011', 'S0012']]
local = {k: u for k, u in U.items() if any(u['start'] >= s['start'] and u['end'] <= s['end'] for s in SECTIONS)}
sources = []
content = {}
for sid, rel, role in [
    ('N_ART', 'artefatos-artigo/template-latex/sbc-template.tex', 'evidence'),
    ('N_C6', 'dissertacao-nova-versao-template-ufsc/textos/avaliacao-experimental.tex', 'evidence'),
    ('N_C7', 'dissertacao-nova-versao-template-ufsc/textos/resultados-discussao.tex', 'evidence'),
    ('N_GOLD', 'data/consolidated/gold/dataset_gold.json', 'evidence'),
    ('N_EVAL', 'src/evaluation_kg/evaluator.py', 'evidence'),
    ('N_PIPE', 'src/chain_kg/pipeline.py', 'evidence'),
    ('N_AUTHOR1', 'dissertacao-nova-versao-template-ufsc/validacao/avaliacao-experimental-mecanismos/fontes/relato-autor-referencia-v1.txt', 'evidence'),
    ('N_AUTHOR2', 'dissertacao-nova-versao-template-ufsc/validacao/avaliacao-experimental-mecanismos/fontes/relato-autor-referencia-v2.txt', 'evidence'),
    ('N_PLAN', 'apresentacoes/eniac-10min/PLANO.md', 'evidence'),
    ('N_NUM', 'apresentacoes/eniac-10min/validacao/parecer-numerico.md', 'evidence'),
]:
    p = ROOT / rel
    data = p.read_bytes()
    content[sid] = data.decode()
    sources.append({'id': sid, 'path': str(p), 'sha256': hashlib.sha256(data).hexdigest(), 'role': role})

def A(uid, quote=None):
    return {'unit': uid, 'quote': quote or U[uid]['text']}

def E(sid, quote):
    assert quote in content[sid], (sid, quote)
    return {'source': sid, 'quote': quote}

W_RESULT = E('N_ART', 'The proposed LLM+KG pipeline achieved higher Hit@3 than the baseline in all six model--\\(k\\) configurations, with gains from 10.73 to 32.77 percentage points.')
W_METHOD = E('N_ART', 'The linking pipeline separates language-dependent decisions, produced by the LLM as JSON outputs, from deterministic operations executed over the KG.')
W_TOKENS = E('N_C7', 'médias de 6,31 e 6,35 chamadas na proposta, frente a uma na abordagem híbrida, e razões de tokens entre 2,49 e 5,66.')
W_COUNT = E('N_C6', 'Dentre as descrições únicas, 354 possuem um item anotado com códigos aceitáveis e integram a avaliação; as outras 329 apresentam a lista de itens de referência vazia.')
W_UNIQUE = E('N_C6', 'O processamento das sete fontes produziu 813 descrições, reduzidas a 683 após a consolidação de 130 ocorrências textuais excedentes.')
W_GOLD = E('N_C6', 'O padrão de referência foi anotado pelo autor, engenheiro civil.')
W_A1 = E('N_AUTHOR1', 'ia sugeria e eu conferia. eu sou engenheiro civil')
W_A2 = E('N_AUTHOR2', 'tudo')
W_LIMIT = E('N_C6', 'Os materiais preservados não documentam um protocolo de revisão por outro profissional nem medidas de concordância entre anotadores; portanto, não sustentam uma alegação de validação independente da referência.')
W_EMPTY = E('N_C6', 'O arquivo de referência não registra um motivo individual para cada entrada vazia')
W_ALT = E('N_C6', 'as listas de códigos finais contêm de um a nove códigos.')
W_332 = E('N_C6', 'A união dos códigos aceitáveis das 354 descrições contém 332 códigos distintos.')
W_HIT = E('N_EVAL', 'if any(disambiguation_hit(gold_code, list(pred_codes)) for gold_code in gold_codes):')
W_CAND = E('N_EVAL', 'if any(disambiguation_hit(gold_code, list(candidate_codes)) for gold_code in gold_codes):')

# Cada campo codifica uma observação diferente do teste, não um resumo único
# reciclado para todos os critérios da unidade.
INFO = {
 'H0010': dict(what='Lema conclusivo: interpretação pelo modelo e estruturação pelo grafo', origin='organizational', scope='síntese desta proposta, não capacidade universal de qualquer grafo', terms='modelo e grafo retomam a divisão de responsabilidades já exibida no slide4', syntax='duas construções paralelas no infinitivo, com ponto separando as responsabilidades', time='infinitivos usados como lema, sem transformar trabalho futuro em execução', method='A síntese remete às sete etapas do slide4 e ao exemplo do slide5; não precisa repetir o fluxo na conclusão', support=[W_METHOD]),
 'F0070': dict(what='Hit@3 maior em cada um dos seis pares modelo–k do recorte', origin='own_result', scope='seis configurações avaliadas, com restrição expressa ao recorte', terms='Hit@3 já foi definido no slide6 como presença de algum alvo na saída', syntax='proposta é sujeito, alcançou é o verbo e Hit@3 é a dimensão comparada', time='alcançou relata resultados preservados, não previsão de novas entradas', number='seis pares de dois modelos e três limites, cada qual com354 descrições; os seis ganhos são positivos', compare='comparador híbrido e mesmo modelo/k são definidos nos slides6–7 e detalhados no apoio11', support=[W_RESULT]),
 'F0071': dict(what='Contribuição própria combina interpretação do texto e representação consultável do catálogo', origin='own_method', scope='combinação realizada neste trabalho, sem prioridade absoluta ou inédita universal', terms='representação consultável é o grafo de entidades/relações do slide3 e consultas do slide4', syntax='a contribuição é o sujeito e combinar especifica os dois produtos relacionados', time='presente conclusivo descreve o artefato executado, não uma extensão futura', method='Entrada textual é interpretada em opções, as opções orientam consultas e a lista volta à decisão; slides4–5 tornam esse encadeamento reconstruível', support=[W_METHOD]),
 'F0072': dict(what='Responsabilidades linguísticas do modelo; organização de opções/candidatos pelo grafo; preservação da avaliação de erros', origin='own_method', scope='responsabilidades deste pipeline; a ressalva nega que o grafo dispense avaliar erros', terms='opções são rótulos intermediários e candidatos são serviços recuperados, separados no slide4', syntax='ponto e vírgula separa agentes distintos; sem substituir incide sobre a avaliação, não elimina a recuperação', time='faz e organiza descrevem o funcionamento implementado; a negação conserva a necessidade de análise', method='O modelo escolhe rótulos admissíveis, consultas determinísticas recuperam serviços e a desambiguação usa a lista; o exemplo do slide5 fornece entrada/intermediários', support=[W_METHOD]),
 'F0073': dict(what='Vantagem descritiva nas seis condições; máximo96,61%; maior consumo de tokens', origin='own_result', scope='no recorte estudado limita as três proposições; não significa significância ou acerto por entrada', terms='Hit em três é a leitura oral de Hit@3; tokens são os contadores delimitados no slide9', syntax='teve e chegou compartilham proposta; com mais consumo qualifica a contrapartida do mesmo conjunto', time='teve e chegou relatam observações de registros salvos', number='96,61% corresponde a342/354 na condiçãoGemini/k15; a razão de tokens é superior a1 nas seis comparações', compare='maior nas seis condições compara proposta e híbrido sob mesmo modelo/k; máximo identificado no slide7', support=[W_RESULT, W_TOKENS]),
 'F0074': dict(what='Ampliar recorte e avaliar entradas sem correspondência são propostas, não resultados', origin='own_proposal', scope='próximos passos: não afirma rejeição correta dos329 excluídos nem catálogo já ampliado', terms='entradas sem correspondência são casos fora da vinculação positiva avaliada; o slide9 já delimita esse universo', syntax='dois infinitivos coordenados são sujeitos de são; não capacidades demonstradas explicita o estatuto', time='próximos passos anuncia futuro e nega execução demonstrada', method='É proposta de ampliação/avaliação, sem protocolo executado, taxa de rejeição ou nova classe inventados', support=[W_COUNT]),
 'F0075': dict(what='Agradecimento final', origin='organizational', scope='encerramento da fala principal', terms='muito obrigado é fórmula de agradecimento, não avaliação científica', syntax='fórmula nominal convencional de cortesia, sem fragmento usado como resultado', time='ato de fala presente de encerramento', support=[]),
 'F0076': dict(what='Abertura para perguntas', origin='organizational', scope='convite à discussão posterior, não parte adicional dos resultados', terms='perguntas significa discussão oral com a plateia', syntax='primeira pessoa singular identifica o apresentador; para as perguntas explicita disponibilidade', time='presente de disponibilidade, não previsão de duração efetivamente medida', support=[]),
 'H0011': dict(what='Rótulo do apoio com seis pares comparativos', origin='organizational', scope='seis pares entre dois métodos sob dois modelos/três valores de k', terms='pares retoma o desenho de condições comuns do slide6', syntax='sintagma nominal identifica uma tabela de comparação, não prometendo novos experimentos', time='rótulo sem verbo temporal ou resultado futuro', number='a tabela contém seis linhas, não doze repetições independentes', support=[W_RESULT]),
 'F0077': dict(what='Denominador354; k como candidatos; K3 como limite de saídas; ganho empp', origin='own_definition', scope='todas as linhas da tabela usam354 e máximo3 saídas; máximo foi explicado antes no slide4', terms='N identifica descrições por condição, k é limite de candidatos e K é limite de respostas; pp é definido por extenso', syntax='quatro campos separados por pontos médios explicitam denominação e unidade', time='legenda operacional dos registros existentes, não planejamento de nova amostra', number='354 é o denominador de cada condição e3 o limite final, não a quantidade obrigatória retornada', method='A legenda torna recuperáveis denominador, dois limites e unidade da diferença; o cálculo de ganho é explicado em F0081', support=[W_COUNT, E('N_C6', 'O limite final é $K=3$') if 'O limite final é $K=3$' in content['N_C6'] else E('N_C6', 'o limite final $K=3$')]),
 'F0078': dict(what='Apoio excluído dos nove minutos editoriais estimados', origin='organizational', scope='plano de fala, não ensaio cronometrado ou garantia de velocidade humana', terms='slide de apoio distingue anexo para perguntas de sequência oral principal', syntax='a aposição fora dos nove minutos delimita a posição do apoio', time='estimados mantém o estatuto editorial; não relata apresentação já cronometrada', number='nove minutos é o orçamento planejado de540segundos, com1minuto de margem para10minutos', support=[E('N_PLAN', 'Total: 540s.')]),
 'F0079': dict(what='Instrução para usar apoio somente se houver pergunta de configuração', origin='organizational', scope='condicional editorial se houver pergunta, não afirma frequência de perguntas', terms='configuração específica corresponde a modelo e valor de k na tabela', syntax='infinitivo usar tem o apresentador como executor implícito e se houver é a condição', time='instrução futura condicional, não ocorrência registrada', support=[]),
 'F0080': dict(what='Regra editorial de comparar pares sob mesmo modelo e mesmo k', origin='own_definition', scope='sempre modifica a regra de leitura da tabela, não universaliza superioridade científica', terms='modelo e k são os fatores de comparação explicitados no slide6 e cabeçalho do apoio', syntax='dois objetos paralelos de mesmo delimitam a comparabilidade em vez de misturar linhas', time='infinitivo instrucional; não afirma que toda condição possível já foi testada', compare='a comparação fixa modelo e k e varia somente método dentro de cada par preservado', support=[E('N_C6', 'A comparação é organizada em seis pares de condições, mantendo modelo e $k$ comuns e variando a estratégia.')]),
 'F0081': dict(what='Ganho operacional empp é subtração de taxas de Hit, não variação relativa', origin='own_definition', scope='definição utilizada nas seis linhas, sem dividir ganho pela taxa do comparador', terms='pontos percentuais designa diferença absoluta de taxas; não é ganho relativo emporcentagem', syntax='ponto e vírgula contrasta definição positiva e leitura explicitamente excluída', time='presente definicional corresponde ao cálculo realmente aplicado', number='96,61−82,49=14,12pp; não é14,12% de variação relativa', compare='proposta menos híbrido sob mesmo modelo/k, com unidadepp e não razão', method='A operação de subtração é explícita e pode ser reconstruída com qualquer linha da tabela', support=[E('N_C6', 'Para cada medida proporcional, a diferença é expressa em pontos percentuais como cem vezes o valor da proposta menos o da abordagem de comparação.')]),
 'F0082': dict(what='Colunas de candidatos medem presença de algum código aceitável', origin='own_definition', scope='ao menos um é condição existencial por descrição, não correção de toda a lista', terms='código aceitável refere-se ao conjunto de referência; candidatos são a lista anterior à decisão', syntax='colunas é sujeito e presença de ao menos um define o evento contado', time='presente descreve medida efetivamente agregada', number='porcentagem de indicadores binários sobre354 por condição, não proporção de alvos de cada entrada', method='Interseção não vazia entre referência e lista de aték candidatos fornece1; caso contrário0; é a operação do avaliador', support=[W_CAND]),
 'F0083': dict(what='Proibição de interpretar Candidate Recall como recuperação de todos os alvos', origin='own_definition', scope='nega recuperação integral de todos; não afirma inexistência de listas que eventualmente recuperem todos', terms='essa medida retoma inequívoca e imediatamente as colunas de candidatos de F0082', syntax='não chamar é orientação interpretativa; todos está no objeto da leitura negada', time='instrução de interpretação atual, não prognóstico de desempenho', number='o indicador binário não divide o número de alvos recuperados pelo total de códigos aceitáveis', method='Uma interseção com um código já satisfaz a medida, mesmo se a referência tiver mais alternativas', support=[W_CAND]),
 'H0012': dict(what='Rótulo de explicação da construção da referência', origin='organizational', scope='anotação deste estudo, não protocolo universal de gold standard', terms='referência é o conjunto anotado de códigos aceitáveis usado para contar acertos', syntax='como anuncia explicação de processo, entregue no objeto e notas seguintes', time='foi construída aponta para procedimento executado, não planejado', method='O apoio apresenta extração/consolidação, seleção354, auxílio automático e conferência humana com seus limites', support=[W_GOLD, W_A1, W_A2]),
 'F0084': dict(what='Anotação pelo autor engenheiro civil e sugestões conferidas manualmente', origin='own_method', scope='um autor conferente; não sugere anotação totalmente automática ou segunda validação independente', terms='autor é Renato Ramos, explicitado emF0088; conferidas significa decisão humana sobre sugestões', syntax='dois sintagmas nominais separados por ponto médio mantêm autoria e auxílio distintos', time='conferidas é particípio de ação relatada pelo autor', method='Sugestões deIA são verificadas pelo autor contra informações do grafo e documentos; dados não registram concordância independente', support=[W_A1, W_A2]),
 'F0085': dict(what='Identificação de apoio para perguntas', origin='organizational', scope='anexo fora da fala principal planejada', terms='apoio indica consulta opcional, já definido no slide11', syntax='rótulo nominal convencional, não conclusão factual truncada', time='organização da apresentação, sem realização experimental', support=[]),
 'F0086': dict(what='813 descrições extraídas consolidadas em683 únicas', origin='own_method', scope='sete fontes selecionadas; consolidação textual, não decisão de equivalência semântica', terms='extraídas são entradas de linhas e únicas são textos após regra de consolidação descrita emC6', syntax='sujeito813 e resultado683 estão ligados por foram consolidadas em, distinguindo antes/depois', time='passado relata processamento preservado, sem nova extração', number='813−683=130 ocorrências excedentes;683 não é quantidade de descrições avaliadas', method='Extração das planilhas precede consolidação por igualdade textual com proveniência; números não sugerem classificação semântica de duplicados', support=[W_UNIQUE]),
 'F0087': dict(what='354 entradas com códigos incluídas;329 restantes fora das métricas', origin='own_method', scope='somente referências não vazias entram no benchmark;329 não são negativos avaliados', terms='benchmark designa o conjunto comparativo; referência é o conjunto de códigos anotados', syntax='ponto e vírgula contrasta subconjunto incluído e complemento excluído sem misturar denominadores', time='usa e não entram descrevem seleção efetivamente aplicada', number='354+329=683; ambos métodos compartilham354 e as329 não compõem os denominadores de qualidade', method='Selecionam-se entradas cujo gold_items contém códigos de referência; não há taxa de rejeição dos vazios', support=[W_COUNT]),
 'F0088': dict(what='Renato Ramos anotou; engenheiro civil; auxílio automático; conferência no grafo e documentos', origin='own_method', scope='relato do próprio autor, sem auditoria independente de todos os códigos', terms='sugestões são hipóteses auxiliares, grafo/documentação são as bases de conferência relatadas', syntax='porRenato identifica agente; apostoengenheiro civil qualifica formação; com introduz auxílio e conferência', time='foi anotada relata procedimento passado segundo esclarecimentos do autor', method='IA sugere e o autor examina a sugestão com descrições/atributos no grafo e documentosSINAPI; não é aceite automático', support=[W_A1, W_A2]),
 'F0089': dict(what='Código sugerido não era aceito automaticamente', origin='own_method', scope='nega aceite automático; não garante que nenhum erro humano persistiu', terms='código sugerido retoma sugestões automáticas deF0088, não um código produzido em nova execução', syntax='não modifica aceitoautomaticamente; permanece possível aceite posterior à conferência', time='imperfeitoera descreve a política de anotação passada', method='Conferência humana entre sugestão e decisão é o controle relatado; não se inventa uma validação programática adicional', support=[W_A1, W_A2]),
 'F0090': dict(what='Referência admite códigos múltiplos quando texto permite variantes compatíveis', origin='own_method', scope='pode aceitar é possibilidade condicional, não obrigação de enumerar todas as alternativas ou de o modelo retorná-las', terms='variantes compatíveis são alternativas da referência, exemplificadas pelo tubo e posições nos slides2/5', syntax='quando delimita a condição e mais de um explicita multiplicidade sem exigir nove códigos em cada caso', time='presente descreve política anotada, não extensão futura', number='listas efetivas de códigos1–9; saída final limita-se a3, não se exige recuperar todos', method='Uma entrada pode ter um itemgold com vários códigos aceitáveis; o indicador testa presença de algum', support=[W_ALT, W_HIT]),
 'F0091': dict(what='Não há segundo anotador independente documentado; motivos individuais incompletos', origin='own_method', scope='documentado e completos restringem ausência ao acervo, sem afirmar ausência de qualquer cuidado humano', terms='segundo anotador significa pessoa independente do autor; exclusões são as329 entradas sem referência', syntax='nem coordena duas limitações distintas de documentação e não oferece motivos inventados', time='presente descreve limites do registro disponível, não prova histórica de inexistência de ato não registrado', number='todas restringe completude da documentação das329, sem atribuir frequência por motivo', support=[W_LIMIT, W_EMPTY]),
}

assert set(INFO) == {k for k,u in local.items() if u['kind'] in {'sentence','heading'}}

def check_sentence(uid, cid):
    d=INFO[uid];u=U[uid];q=u['text'];anchors=[A(uid)]+d['support']
    external=False
    rules={
      'F01':('PASS', d['what']+'; as parcelas são separadas no inventário de proposições.'),
      'F02':('PASS', d['syntax']),
      'F03':('PASS', d['terms']),
      'F04':('PASS', {
        'H0010':'Modelo e grafo retomam os dois agentes apresentados no fluxo; não são outras arquiteturas.',
        'F0070':'A proposta é o pipelinecomgrafo; seisconfigurações retoma os seisparesmodelo/k de slide7.',
        'F0071':'A contribuição refere-se à combinação própria desta apresentação, não a toda a literatura.',
        'F0072':'O modelo e o grafo retomam os agentes deF0071; semsubstituir limita o papel do grafo.',
        'F0073':'A proposta conserva o referente do método comgrafo; no recorteestudado retoma354entradas.',
        'F0074':'Aqui refere-se à avaliação apresentada, não a qualquer possível estudo futuro.',
        'F0075':'O agradecimento é pronunciado pelo apresentador, sem referente científico elíptico.',
        'F0076':'Fico identifica o apresentador; perguntas são da plateia após a conclusão.',
        'H0011':'Os seispares designam os paresmodelo/k comuns aos métodos na tabela seguinte.',
        'F0077':'N,k eK têm referentes separados: descrições, candidatos e saídas finais.',
        'F0078':'Slide deapoio refere-se ao11atual, não à sequência de10slides da fala principal.',
        'F0079':'Usar tem apresentador como executor; configuraçãoespecífica é uma linha da tabela11.',
        'F0080':'Mesmo modelo emesmo k exige comparar os dois métodos dentro de uma linha, não entre linhas distintas.',
        'F0081':'O ganho retoma a colunaGanho pp; as taxas são Hit@3grafo eHit@3híbrido da mesma linha.',
        'F0082':'As colunas decandidatos são as duasúltimas, distintas das duascolunas deHit@3.',
        'F0083':'Essa medida retoma imediatamente a presença de algum alvo entre candidatos emF0082.',
        'H0012':'A referência é o padrão de códigos aceitáveis desteestudo, não uma referência bibliográfica.',
        'F0084':'Autor é RenatoRamos, explicitado emF0088; sugestõesautomáticas não são outro anotador.',
        'F0085':'Slide deapoio identifica o12atual, fora da fala planejada.',
        'F0086':'As descrições são as entradas extraídas; únicas identifica o produto da consolidação das mesmasfontes.',
        'F0087':'As outras329 são o complemento de354dentre683, não outroprojeto ou amostra independente.',
        'F0088':'RenatoRamos é o autor conferente; no grafo e na documentação especifica onde verificava sugestões.',
        'F0089':'Um código sugerido retoma as sugestõesautomáticas deF0088; aceito implica decisão de anotação, não saída do pipeline.',
        'F0090':'A referência conserva o conjunto anotado; descrição é a entrada evariantes são possíveis serviços alternativos.',
        'F0091':'Todas as exclusões são329entradas sem referência; segundoanotador seria independente deRenatoRamos.',
      }[uid]),
      'F05':('PASS', d['scope']),
      'F06':('PASS', ('Função editorial própria: '+d['what'] if d['origin']=='organizational' and not d['support'] else 'A base própria localizada confronta '+d['what'].lower())+'. Não é atribuído ao modelo conhecimento factual como fonte.'),
      'F07':('NA','O inventário desta unidade contém '+d['origin']+' do estudo ou da apresentação, sem citação ou atribuição externa nesta frase; não se dispensa suporte dos fatos próprios.'),
      'F08':('NA','A unidade '+q+' não identifica efeito causal de componente, causa estatística ou mecanismo causal demonstrado; '+d['scope']+'.'),
      'F09':('PASS',d['number']) if 'number'in d else ('NA','O enunciado trata de '+d['what'].lower()+' sem quantidade, proporção, frequência ou estatística.'),
      'F10':('PASS',d['compare']) if 'compare'in d else ('NA','Não se faz comparação de desempenho em '+q+'; a função é '+d['what'].lower()+'.'),
      'F11':('PASS','Os resultados são descritivos do recorte e das seis condições; não há inferência estatística ou promessa de certeza fora dos registros. '+d['number']) if uid in {'F0070','F0073'} else ('NA','Não há estimativa de incerteza ou inferência estatística nesta unidade: '+d['what']+'.'),
      'F12':('PASS',d['terms']) if uid not in {'F0075','F0076','F0078','F0079','F0085'} else ('NA','O rótulo/instrução '+q+' não introduz sigla, símbolo ou termo técnico que demande definição.'),
      'F13':('PASS',d['terms']+' Os slides2–6 anteriores já oferecem exemplo do tubo e regra de aceitabilidade sem exigir formação civil.') if uid not in {'F0075','F0076','F0078','F0079','F0085'} else ('NA','A unidade é orientação/ato de fala, sem conceito da construção necessário à sua compreensão: '+q),
      'F14':('PASS',d['syntax']+' A leitura preserva as condições expressas sem acrescentar oração implícita.'),
      'F15':('NA','Não há citação literal ou paráfrase atribuída a terceiros nesta unidade; '+d['what']+' pertence ao relato próprio. O reuso do artigo próprio é explicitado nos campos source dos slides.'),
      'F16':('PASS',d['method']) if 'method'in d else ('NA','Não há transformação material explicada nesta unidade; '+d['what']+' é resultado, limitação documental ou organização, e não substitui mecanismo por uma marca.'),
      'F17':('PASS',d['time']),
      'F18':('PASS',d['syntax']+' A acentuação e a concordância de '+q+' preservam essa leitura.'),
      'F19':('PASS', ('A regra existencial definida emF0082/slide6 exige algum código aceitável, não todos. '+d.get('number',d['terms']))) if uid in {'F0070','F0073','F0077','F0081','F0082','F0083','F0090'} else ('NA','Não se introduz medida de sucesso em '+q+'; '+d['what']+' não é uma taxa ou categoria de desempenho.'),
      'F20':('PASS',d['scope']) if uid in {'F0072','F0074','F0081','F0083','F0087','F0089','F0091'} else ('NA','A proposição '+d['what'].lower()+' não é alegação de inexistência, equivalência, ausência de efeito ou abrangência de busca.'),
      'F21':('PASS','Origem '+d['origin']+' inventariada por proposição: '+d['what']+'. As fontes próprias são localizadas; não há dispensa de uma afirmação externa por suposto conhecimento comum.'),
      'F22':('NA','Não há proposição de terceiros nesta unidade conforme inventário; '+d['what']+' é ato editorial, método, medida, resultado ou proposta dos autores. Fontes próprias continuam confrontadas emF06.'),
    }
    status,reason=rules[cid]
    return {'unit':uid,'criterion':cid,'status':status,'reason':reason,'anchors':anchors}

# Proposições atômicas com índices de caracteres relativos à unidade.
ATTR=[]
def claim(uid, start, end, origin, reason, support):
    text=U[uid]['text'];q=text[start:end]
    assert q.strip()
    return {'id':f'N-{uid}-{start:04d}-{end:04d}','start':start,'end':end,'quote':q,'origin':origin,'mode':'label' if origin=='organizational' else 'authorial','status':'PASS','reason':reason,'support':[dict(x,locator='fonte própria nominal consultada; passagem literal preservada') for x in support],'citations':[]}

SPLITS={
 'H0010':['Slide 10 — Interpretar com o modelo.','Estruturar com o grafo.'],
 'F0072':['O modelo faz as escolhas linguísticas;','o grafo organiza opções e candidatos,','sem substituir a necessidade de avaliar os erros.'],
 'F0073':['No recorte estudado, a proposta teve Hit em três maior nas seis configurações','e chegou a noventa e seis vírgula sessenta e um por cento,','com mais consumo de tokens.'],
 'F0074':['Ampliar o recorte','e avaliar entradas sem correspondência','são próximos passos, não capacidades demonstradas aqui.'],
 'F0077':['N = 354','· k: candidatos','· K = 3: saídas finais','· ganho em pontos percentuais'],
 'F0081':['O ganho é a subtração das taxas de Hit em três, em pontos percentuais;','não é variação percentual relativa.'],
 'F0084':['Anotação pelo autor,','engenheiro civil','· sugestões automáticas conferidas manualmente'],
 'F0086':['As oitocentas e treze descrições extraídas','foram consolidadas em seiscentas e oitenta e três únicas.'],
 'F0087':['O benchmark usa as trezentas e cinquenta e quatro com códigos de referência;','as outras trezentas e vinte e nove não entram nas métricas reportadas.'],
 'F0088':['A referência foi anotada por Renato Ramos,','engenheiro civil,','com sugestões automáticas','e conferência no grafo','e na documentação SINAPI.'],
 'F0091':['Não há segundo anotador independente documentado,','nem motivos individuais completos para todas as exclusões.'],
}
for uid,d in INFO.items():
    u=U[uid];parts=SPLITS.get(uid,[u['text']]);claims=[];pos=0
    for part in parts:
        start=u['text'].index(part,pos);end=start+len(part);pos=end
        claims.append(claim(uid,start,end,d['origin'],d['what']+'; esta parcela tem o alcance delimitado por: '+d['scope'],d['support']))
    ATTR.append({'unit':uid,'unit_sha256':hashlib.sha256(u['text'].encode()).hexdigest(),'status':'PASS','reason':'Todas as parcelas próprias/rótulos foram confrontadas; '+d['what']+'.','claims':claims})

OBJECTS={
 'O0010':dict(function='Sintetiza representação, mecanismo, melhorHit, contrapartida e propostas futuras; créditos autorais seguem confirmação',unit='Hit@3 é percentual e até96,61% é máximo observado; próximos passos não são medidos como capacidade',data='O máximo96,61 e maior consumo coincidem com artigo/contadores; as afiliações são relato dos autores noPLANO',math='Não há novo cálculo no objeto;96,61 é342/354 arredondado, sem supor que todas as saídas sejam corretas',procedure='Decisões intermediárias→candidatos→escolha final é a síntese do pipeline já explicado no slide4, não novo mecanismo',support=[W_RESULT,W_METHOD,W_TOKENS,E('N_PLAN','Ramos e Fileto, UFSC; Calvetti, Pontificia Universidad Católica de Chile.')]),
 'O0011':dict(function='Tabela de apoio conserva todas as seis condições e evita seleção só do melhorresultado',unit='Colunas distinguem modelo/k, percentuais deHit, ganhopp e percentual de descrições com alvo entre candidatos',data='Cada uma das seis linhas foi cotejada comtab:final-performance e com os12summaries recalculados dos4248JSONs',math='As diferenças são24,86/16,38/10,73 e32,77/23,73/14,12pp; nunca razões percentuais, e o denominador é354',procedure=None,support=[W_RESULT,W_HIT,W_CAND]),
 'O0012':dict(function='Explica formação do conjunto e anotação, incluindo os329excluídos e ausência de segundo anotador documentado',unit='813extraídas,683únicas,354não vazias,329vazias e332códigos distintos têm objetos/denominadores diferentes',data='Contagens conferidas na reanálise;IA/conferência nos relatos literais; motivos329 não inventados',math='354+329=683 e813−683=130;332 é união de códigos e não tamanho do benchmark',procedure='Sugestão automática→conferência pelo autor no grafo/documentos; códigos alternativos permitidos; não é anotação independente',support=[W_COUNT,W_UNIQUE,W_332,W_GOLD,W_A1,W_A2,W_LIMIT,W_EMPTY,W_ALT]),
}
TOKEN=re.compile(r'"(?:\\.|[^"\\])*"|(?<![\w.])-?\d+(?:\.\d+)?|\bjson\b')
for uid,d in OBJECTS.items():
    u=U[uid];claims=[];tokens=list(TOKEN.finditer(u['text']))
    for i,t in enumerate(tokens):
        raw=t.group();value=json.loads(raw) if raw.startswith('"') else raw
        following=u['text'][t.end():].lstrip();key=raw.startswith('"')and following.startswith(':')
        organizational=key or value=='json' or value in ['08 · CONCLUSÃO','APOIO · RESULTADOS COMPLETOS','APOIO · REFERÊNCIA E ESCOPO','Obrigado. Perguntas?','Modelo','k','Hit@3 grafo','Hit@3 híbrido','Ganho pp','Candidatos grafo','Candidatos híbrido']
        origin='organizational' if organizational else 'own_result'
        support=[] if organizational else d['support']
        reason=('Chave/rótulo estrutural do objeto; não é resultado quantitativo.' if organizational else d['data']+'; token/célula '+str(value)+'.')
        if isinstance(value,str)and('Próximos passos:'in value or 'próximos passos são propostas'in value):origin='own_proposal';reason='Ampliação e teste de rejeição são explicitamente futuros, não executados.'
        elif isinstance(value,str)and any(x in value for x in ['Representação:','Método:','Conferência','Alternativas de códigos','Sem segundo','motivos individuais']):origin='own_method';reason=d['procedure'] or d['data']
        # Cada célula de resultados é uma proposição; cabeçalhos e chaves também
        # recebem origem, sem esconder informação publicada no código JSON.
        if uid=='O0011'and not organizational:
            row_index=sum(1 for p in tokens[:i]if p.group()in ['"GPT-5.4 nano"','"Gemini 3.1 Flash Lite"'])-1
            if raw in ['"GPT-5.4 nano"','"Gemini 3.1 Flash Lite"']:row_index+=1
            if 0<=row_index<6:
                rows=[line for line in content['N_ART'].splitlines()if line.startswith('\\texttt{')and' & 'in line and any(model in line for model in ['gpt-5.4-nano','gemini-3.1-flash-lite'])]
                rows=rows[:6]
                support=support+[E('N_ART',rows[row_index])]
                reason+=' Linha literal daTabela1 foi cotejada; a coluna é determinada pelos cabeçalhos na mesma ordem.'
        # Rótulos com duas alegações recebem duas proposições sem perder offsets.
        splits=[]
        if uid=='O0010'and isinstance(value,str)and value.startswith('Evidência:'):
            split=u['text'].index(', com maior',t.start(),t.end())
            splits=[(t.start(),split,'own_result','Máximo96,61% é o melhorHit@3 observado naTabela1.',[W_RESULT,E('N_ART','\\texttt{gemini-3.1-flash-lite} & 15 & 96.61 & 82.49 & 14.12 & 97.46 & 83.05')]),(split,t.end(),'own_result','A contrapartida de maiortoken é suportada pelas seisrazões superiores a1.',[W_TOKENS])]
        elif uid=='O0010'and isinstance(value,str)and value.startswith('Próximos passos:'):
            split=u['text'].index(' e avaliar',t.start(),t.end())
            splits=[(t.start(),split,'own_proposal','Ampliar o recorte é objetivo futuro, não catálogo já ampliado.',[W_COUNT]),(split,t.end(),'own_proposal','Avaliar rejeição de entradas sem correspondência é futuro; as329não foram negativasavaliadas.',[W_COUNT])]
        if splits:
            for start,end,typ,why,sup in splits:claims.append(claim(uid,start,end,typ,why,sup))
        else:claims.append(claim(uid,t.start(),t.end(),origin,reason,support))
    ATTR.append({'unit':uid,'unit_sha256':hashlib.sha256(u['text'].encode()).hexdigest(),'status':'PASS','reason':d['function']+'; toda chave, rótulo e célula foi inventariada, sem descartar o conteúdoJSON como código não científico.','claims':claims})

CHECKS=[]
for c in R['checks']:
    uid=c['unit'];cid=c['criterion']
    if uid not in local:continue
    u=U[uid]
    if u['kind']in {'sentence','heading'}:
        CHECKS.append(check_sentence(uid,cid));continue
    if u['kind']=='object':
        d=OBJECTS[uid]
        status,reason={
          'O01':('PASS',d['function']),
          'O02':('PASS',d['unit']),
          'O03':('PASS',d['data']),
          'O04':('PASS',d['math']),
          'O05':('UNKNOWN','O payload foi lido e reconciliado, mas a imagem final ainda não foi inspecionada: legibilidade, corte, diagramação e crédito visível não estão demonstrados nesta versão.'),
          'O06':('PASS',d['procedure']) if d['procedure'] else ('NA','A tabela de apoio contém resultados/definições de colunas, não algoritmo, modelo, consulta ou procedimento a executar; o cálculo das diferenças é examinado emO04.'),
          'O07':('PASS','Dados, representação textual e síntese são dos autores; o campo source identifica artigo/artefatos próprios e o inventário cobre todos os rótulos/células. Nenhum ativo externo ou figura copiada foi introduzido nesteJSON.'),
        }[cid]
        CHECKS.append(dict(unit=uid,criterion=cid,status=status,reason=reason,anchors=[A(uid)]+d['support']));continue
    if u['kind']=='paragraph':
        children=[x for x in U.values()if x.get('parent')==uid];first=children[0]['id'];last=children[-1]['id']
        funcs={'P0019':'anunciar resultado conclusivo delimitado','P0020':'encerrar argumento com contribuição, evidência, contrapartida e futuro distinto','P0021':'legendar base, limites e unidade da tabela','P0022':'orientar consulta opcional e leitura correta das medidas','P0023':'anunciar anotação humana assistida','P0024':'explicar população, decisão humana, alternativas e limites documentais'}
        progress={'P0019':'O recorte antecede a alegação de maiorHit; não há desfecho novo.','P0020':'A contribuição é retomada, seus agentes são separados, resultados/consumo entram depois e futuro/agradecimento fecham sem estatuto trocado.','P0021':'N,k,K epp são apresentados antes da tabela que os utiliza.','P0022':'Apoio opcional antecede regra de pares; depois defineganho, presença dealvo e leitura explicitamente excluída.','P0023':'Autor e formação aparecem antes deauxílio; as notas detalham quemconferiu.','P0024':'Extrair→consolidar→selecionar antecede explicar autor/conferência→alternativas→ausência de validação independente.'}
        univ={'P0019':'seis condições no recorte, não população universal','P0020':'artefato próprio eN354; futuro de rejeição permanece não avaliado','P0021':'N354 por linha, k variável, K máximo3 e diferença empp','P0022':'a mesma tabela de seis pares e regra existencial, sem troca para recall integral','P0023':'o autor anotador único e sugestões automáticas, sem segundoespecialista implícito','P0024':'813brutas→683únicas→354avaliadas+329vazias;332 não é confundido com entradas'}
        reasons={
          'P01':'Função dominante: '+funcs[uid]+'. As frases de '+first+' a '+last+' pertencem a esse movimento.',
          'P02':progress[uid]+' Não é necessária premissa adicional para chegar ao produto local.',
          'P03':progress[uid],
          'P04':('A retomada dos resultados no fecho recorda a contrapartida e não substitui a evidência dos slides7–9.' if uid=='P0020' else 'As partes de '+first+' a '+last+' cumprem funções distintas em '+funcs[uid]+'; nenhuma repetição numérica é tratada como nova evidência.'),
          'P05':'O bloco está no slide'+('10 de conclusão'if uid in ['P0019','P0020']else'11 de apoio quantitativo'if uid in ['P0021','P0022']else'12 de apoio de referência')+' e entrega '+funcs[uid]+'.',
          'P06':'O apoio é próprio e as ressalvas conservam alcance: '+univ[uid]+'. Não há citação externa final tentando apoiar todas as frases.',
          'P07':'O universo permanece '+univ[uid]+'.',
        }
        CHECKS.append(dict(unit=uid,criterion=cid,status='PASS',reason=reasons[cid],anchors=[A(first),A(last)]));continue
    if u['kind']=='transition':
        a=u['source'];b=u['target'];ta=U[a]['text'];tb=U[b]['text']
        relation={
          'T0052':'Especificação: contribuição conjunta→papéis separados de modelo/grafo.',
          'T0053':'Passagem de especificação do artefato→evidência quantitativa com contrapartida.',
          'T0054':'Contraste de estatuto: resultado observado→ampliação/rejeição futura explicitamente não demonstrada.',
          'T0055':'Encerramento: futuro delimitado→agradecimento, sem nova alegação científica.',
          'T0056':'Cortesia→convite a perguntas; não amplia o tempo planejado de resultados.',
          'T0057':'Apoio opcional→condição de consulta em resposta a pergunta.',
          'T0058':'Consulta de uma configuração→regra de comparar mesmo modelo/k.',
          'T0059':'Regra de pares→cálculo da diferença absoluta empp.',
          'T0060':'Definição da diferença deHit→definição de outra coluna, candidatos, sem confundi-las.',
          'T0061':'Definição existencial→negação da leitura de recuperação integral.',
          'T0062':'Rótulo de apoio→primeira etapa de formação da população813/683.',
          'T0063':'Consolidação683→partição354incluídas/329excluídas.',
          'T0064':'Seleção do benchmark→procedimento de anotação da referência que justifica a seleção.',
          'T0065':'Auxílio/conferência humana→negação do aceite automático.',
          'T0066':'Conferência→política condicional de alternativas aceitáveis.',
          'T0067':'Possibilidade de códigos alternativos→limite de documentação e independência.',
          'T0086':'Título/resultado sintético→nota oral que combina contribuição, resultado, consumo e futuro.',
          'T0088':'Legenda quantitativa→instruções de consulta e interpretação das mesmas colunas.',
          'T0090':'Autor/conferência resumidos→nota com fluxo populacional e detalhes/limites da anotação.',
        }.get(uid)
        assert relation,uid
        reasons={
          'T01':relation+' As duas unidades foram lidas diretamente.',
          'T02':('O conector portanto não aparece nesta fronteira; ' if 'portanto'not in ta.lower()+tb.lower()else'')+relation+' A relação decorre do conteúdo, sem conectivo causal inventado.',
          'T03':'A leitura bilateral mantém os referentes: origem '+a+' → destino '+b+'. '+relation,
          'T04':{
            'T0052':'A contribuição própria permanece neste artefato; separar papéis não universaliza capacidades deLLMs ou grafos.',
            'T0053':'Funcionamento do artefato passa a evidência no recorteestudado, sem portanto causal ou componente isolado.',
            'T0054':'Próximos passos e não capacidades demonstradas impedem trocar resultado por rejeiçãojávalidada.',
            'T0055':'Agradecer após futuro não converte proposta em comprovação nem adiciona evidência.',
            'T0056':'As duasfrases são atos de fala; não alteram o universo científico.',
            'T0057':'Fora dos9minutosestimados e se houver pergunta preservam o estatuto editorial/opcional.',
            'T0058':'Uma configuração específica é consultada comparando os métodos sob mesmomodelo/k, sem mistura.',
            'T0059':'O ganho continua restrito a cada par, com diferença empp, não razão entre condições distintas.',
            'T0060':'A mudança deHit para candidatos é explícita pelas colunas e regra existencial, sem equivalência de métricas.',
            'T0061':'Ao menosum é mantido ao negar recuperação integral, sem negar que uma lista possa recuperar todos.',
            'T0062':'O rótulo opcional introduz813brutas/683únicas como formação do conjunto, não como Ndaqualidade.',
            'T0063':'O complemento329é explicitamente excluído ao selecionar354de683, não tratado como negativosavaliados.',
            'T0064':'O benchmarkpositivo é seguido da construção da referência, sem fazerIA equivaler a segundoanotador.',
            'T0065':'A conferência humana autoriza negar aceiteautomático, não certificar ausência de erro humano.',
            'T0066':'Admitir variantescompatíveis é política condicional; não obriga aceitar sugestão ou devolver todas as alternativas.',
            'T0067':'Alternativas em códigos não provam independência; a ausência documental continua limitada ao acervo.',
            'T0086':'O resultado resumido mantém recorte/seisconfigurações e a nota acrescenta consumo/futurosem extrapolação.',
            'T0088':'N354,k,K epp conservam seus papéis; as notas negam leitura relativa e recuperaçãointegral.',
            'T0090':'Auxílio não muda para decisãoautomática; população e ausência de segundoanotador são explicitadas nasnotas.',
          }[uid],
          'T05':'O destino acrescenta função identificável, não duplicação: '+relation,
        }
        CHECKS.append(dict(unit=uid,criterion=cid,status='PASS',reason=reasons[cid],anchors=[A(a),A(b)]));continue
    if u['kind']=='section':
        slide={'S0010':'10','S0011':'11','S0012':'12'}[uid];oid='O00'+slide if False else {'S0010':'O0010','S0011':'O0011','S0012':'O0012'}[uid]
        reasonmap={
          'S01':('Conclusão sintetiza divisão de papéis, maiorHit/consumo e futuro, exatamente o anunciado pelo lema.'if uid=='S0010'else'Tabela entrega as seis comparações com base/limites e interpretação depp.'if uid=='S0011'else'O apoio entrega construção da referência: contagens, autor, auxílio, conferência, alternativas e limites documentais.'),
          'S02':('Fecho não precisa novo exemplo: slides4–5 já mostraram transformações; não introduz mecanismo/materialidade nova.'if uid=='S0010'else'Cada linha contém modelo/k e cinco colunas quantitativas; nota define pp e regra existencial, suficientes para reconstruir a leitura sem novo exemplo.'if uid=='S0011'else'Fluxo813→683→354/329 e sugestão→conferência é reconstruível; alternativas foram exemplificadas nos slides2/5. Não se inventa formulário individual inexistente.'),
          'S03':'As entradas conceituais dos slides2–9 são retomadas neste apoio/fecho; o produto é '+OBJECTS[oid]['function'].lower()+'.',
          'S04':('ObservaçãoHit e consumo se distingue de proposta ampliar/avaliar; não acrescenta eficácia não demonstrada.'if uid=='S0010'else'A tabela mantém resultados descritivos e nota nega variaçãorelativa/recallintegral, sem causalidade.'if uid=='S0011'else'O apoio relata método e limitações documentais, não apresenta resultado/desempenho nem inferência sobre efeito daIA.'),
          'S05':'Não há revisão de literatura nem comparação com estudos anteriores: apenas estudo próprio e seus dados/registro de anotação.',
          'S06':'O objeto'+oid+' está semanticamente coerente, mas sua legibilidade e layout dependem da imagem final ainda não inspecionada; O05 permaneceUNKNOWN.',
          'S07':('A conclusão usa resultados previamente exibidos e limita futuro a propostas, sem nova evidência.'if uid=='S0010'else'Este é apoio para perguntas, não conclusão ou síntese final do argumento.'),
          'S08':('Fecho de45s encerra10slides principais no orçamento editorial540s, com60sdemargem; não há ensaiohumano afirmado.'if uid=='S0010'else'Apoio está explicitamente fora dos9minutos estimados e reservado para consulta em perguntas, conformePLANO.'),
        }
        status='UNKNOWN'if cid=='S06'else'NA'if cid=='S05'or(cid=='S07'and uid!='S0010')or(cid=='S04'and uid=='S0012')else'PASS'
        CHECKS.append(dict(unit=uid,criterion=cid,status=status,reason=reasonmap[cid],anchors=[A(uid)]+OBJECTS[oid]['support']));continue
    raise AssertionError((uid,cid,u['kind']))

RISKS=[]
for risk in M['risks']:
    if risk['unit']not in local:continue
    reason={'R0012':'Sempre rege a regra de leitura de pares sob mesmo modelo/k; não afirma superioridade universal ou que todas as configurações possíveis foram examinadas.','R0013':'Todos ocorre na leitura explicitamente negada de recuperação integral; a unidade preserva a definição existencial de Candidate Recall, não um universal de sucesso.'}[risk['id']]
    RISKS.append({'id':risk['id'],'status':'PASS','reason':reason,'anchors':[A(risk['unit'])]})

for a in ATTR:
    text=U[a['unit']]['text'];covered=set()
    for c in a['claims']:
        assert text[c['start']:c['end']]==c['quote']
        covered.update(range(c['start'],c['end']))
    missing=[(i,x)for i,x in enumerate(text)if x.isalnum()and i not in covered]
    assert not missing,(a['unit'],missing)
expected={(c['unit'],c['criterion'])for c in R['checks']if c['unit']in local}
assert expected=={(c['unit'],c['criterion'])for c in CHECKS}
assert len(CHECKS)==len(expected)
out={
 'reviewer':{'id':'/root/conferir_numeros_eniac','kind':'agent','independent':True,'independence_limit':'Revisor distinto do autor/coordenador dos slides, não revisão por pares/institucional; produziu antes apenas parecer numérico separado.'},
 'recorded_at':datetime.datetime.now(datetime.timezone.utc).isoformat(),
 'document_sha256':M['document_sha256'],'protocol_sha256':M['protocol_sha256'],'manifest_sha256':hashlib.sha256((B/'manifest-v2.json').read_bytes()).hexdigest(),
 'snapshot_note':{'target':'Texto congelado emmanifest-v2, lido antes da alteração coordenada posterior; não aprova o arquivo vivo de outra versão.','live_document_sha256_at_recording':live_document_sha256,'live_matches_target':live_document_sha256==M['document_sha256']},
 'scope':{'sections':['S0010','S0011','S0012'],'units':list(local),'unit_count':len(local),'criteria_count':len(CHECKS),'boundary_owner':'/root','excluded_cross_section_transitions':['T0087','T0089'],'not_approved':'Slides/imagens/exportações ainda sem aprovação visual; seis juízos visuais mantidosUNKNOWN.'},
 'contract':{'operation':'review','language':'pt-BR','audience':'Pesquisadores e participantes deComputação/IA doENIAC, sem presumir formação civil','purpose':'Conferir conclusão e doisapoios para apresentação de10minutos doartigo','permitted_sources':'PLANO.md e fontes nominais listadas emsources; artigo principal e dissertação atual para precisão, código/dados próprios preservados','excluded_sources':['dissertação antiga/qualificação','planos antigos','credenciais/.env','novas inferências ou servidores','manuscrito/app/dados/Git como destinos de edição']},
 'sources':sources,'checks':CHECKS,'attribution_reviews':ATTR,'risk_reviews':RISKS,'findings':[],
 'pending':[{'unit':c['unit'],'criterion':c['criterion'],'reason':c['reason']}for c in CHECKS if c['status']=='UNKNOWN'],
 'summary':{'content':'Não foi encontrado defeito semântico/númerico material nos slides10–12 desta versão. A síntese respeita o recorte, contrapartida e propostas; apoio12 não inventa motivos individuais das329exclusões.','visual':'Não examinado, bloqueia aprovação; payloadsemântico não equivale à imagemlegível.'},
}
p=B/'revisor-sintese-v2.json'
if p.exists():
    previous=json.loads(p.read_text())
    assert previous['reviewer']['id']=='/root/conferir_numeros_eniac'and previous['document_sha256']==M['document_sha256']
p.write_text(json.dumps(out,ensure_ascii=False,indent=2)+'\n')
print(json.dumps({'path':str(p),'units':len(local),'criteria':len(CHECKS),'attrs':len(ATTR),'claims':sum(len(a['claims'])for a in ATTR),'risks':len(RISKS),'unknown':len(out['pending']),'sha256':hashlib.sha256(p.read_bytes()).hexdigest()},ensure_ascii=False))
