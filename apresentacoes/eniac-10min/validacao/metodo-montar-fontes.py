"""Bundle de fontes efetivamente consultadas; não é gate de texto ou renderização."""
from datetime import datetime,timezone
from pathlib import Path
import hashlib,json
ROOT=Path('/home/rrdls/eqm-code-renato-ramos')
DEST=ROOT/'apresentacoes/eniac-10min/validacao'
now=datetime.now(timezone.utc).isoformat()
sources=[]
def source(sid,path,role,**extra):
    p=ROOT/path
    item=dict(id=sid,path=str(p),sha256=hashlib.sha256(p.read_bytes()).hexdigest(),role=role,**extra)
    sources.append(item)
    return p.read_text()
ibgerel='dissertacao-nova-versao-template-ufsc/validacao/fundamentacao-mecanismos/fontes/ibge2017sinapi.txt'
ibge=source('M_IBGE',ibgerel,'evidence',reference='IBGE2017',url='https://biblioteca.ibge.gov.br/visualizacao/livros/liv99992.pdf',retrieved_at='2026-10-14T05:35:31.152926+00:00',consulted_at=now,version='2017',extent='excerpt',identity_check=dict(status='PASS',reason='Título e identificação IBGE, ano2017, volume43 e ISBN conferidos na folha de rosto e ficha preservadas; a alegação permitida limita-se à expansão de SINAPI.',quote='Sistema nacional de pesquisa de custos e índices da construção civil :\n   métodos de cálculo / IBGE, Coordenação de Índices de Preços. – Rio de\n   Janeiro : IBGE, 2017.'))
source('M_IBGE_META',ibgerel,'metadata',url='https://biblioteca.ibge.gov.br/visualizacao/livros/liv99992.pdf',retrieved_at='2026-10-14T05:35:31.152926+00:00',authority='institution',consulted_at=now)
orig=ROOT/'src/sinapi_extract_taxonomy_deprecated/cadernos_tecnicos/pdfs/SINAPI-CT-INSTALACOES-PREDIAIS-DE-ESGOTO-TUBOS-E-CONEXOES.pdf'
sha=hashlib.sha256(orig.read_bytes()).hexdigest()
caixarel='dissertacao-nova-versao-template-ufsc/validacao/grafo-sinapi/fontes/esgoto-excertos.txt'
title='CADERNO TÉCNICO DE COMPOSIÇÕES INSTALAÇÕES PREDIAIS DE ESGOTO - TUBOS E CONEXÕES'
caixa=source('M_CAIXA',caixarel,'evidence',reference='CAIXA2023',original_path=str(orig),original_sha256=sha,consulted_at=now,version='Última Atualização08/2023; Aferido08/2022',extent='excerpt',identity_check=dict(status='PASS',reason='Capa identifica caderno de esgoto tubos e conexões, aferição08/2022 e atualização08/2023; introdução declara autoria institucional CAIXA. Páginas20–21 extraídas novamente do PDF original durante esta revisão coincidem com o excerto preservado.',quote='CADERNO TÉCNICO DE COMPOSIÇÕES\nINSTALAÇÕES PREDIAIS DE ESGOTO - TUBOS\n             E CONEXÕES'))
source('M_CAIXA_META',caixarel,'metadata',original_path=str(orig),original_sha256=sha,consulted_at=now,authority='institution')
bib=source('M_BIB_METODO','apresentacoes/eniac-10min/validacao/metodo-bibliografia.md','bibliography')
def ref(rid,key,title,author,year,identifier,entry,meta,metasupport,publication,support,sourceid):
    assert entry in bib
    return dict(id=rid,citation_key=key,identity=dict(title=title,author=author,year=year,identifier=identifier),entry=dict(source='M_BIB_METODO',quote=entry),verification=dict(status='PASS',reason=metasupport,anchor=dict(source=meta,quote=support)),publication_status=dict(status='PASS',state='checked_no_notice',reason=publication,anchor=dict(source=meta,quote=support)),consulted_sources=[sourceid])
refs=[ref('IBGE2017','IBGE, 2017','Sistema nacional de pesquisa de custos e índices da construção civil: métodos de cálculo','IBGE','2017','ISBN978-85-240-4408-3','IBGE. Sistema nacional de pesquisa de custos e índices da construção civil: métodos de cálculo. Rio de Janeiro: IBGE, 2017.','M_IBGE_META','Folha de rosto/ficha catalográfica primárias consultadas novamente; nome do sistema, autor institucional, ano e ISBN conferem.','O original institucional preservado identifica edição2017; não há aviso na folha de rosto/ficha consultadas. Não é garantia sobre avisos externos posteriores.','ISBN 978-85-240-4408-3','M_IBGE'),ref('CAIXA2023','CAIXA, 2023',title,'CAIXA ECONÔMICA FEDERAL','2023',str(orig),'CAIXA ECONÔMICA FEDERAL. Caderno técnico de composições: Instalações prediais de esgoto — tubos e conexões. SINAPI. Aferido em agosto de 2022; última atualização em agosto de 2023.','M_CAIXA_META','Capa, histórico e introdução identificam autoria institucional e última atualização08/2023, sem converter data interna de criação do PDF em ano da edição.','Histórico da versão consultada enumera alterações até08/2023; não há retratação/aviso adicional nesses elementos. Utiliza-se a versão local preservada, não se alega última edição online.','Última Atualização: 08/2023','M_CAIXA')]
for reference in refs:
    reference['citation_key']={'IBGE2017':'IBGE','CAIXA2023':'CAIXA'}[reference['id']]
anchors=[
dict(source='M_CAIXA',quote='Consideram-se ramais toda a tubulação horizontal que possibilita o escoamento dos efluentes vindos\n diretamente dos pontos de coleta através da gravidade;',locator='p.20, item5'),
dict(source='M_CAIXA',quote='As prumadas são constituídas pelos encaminhamentos verticais, formados pelos tubos de queda e\nsistema de ventilação;',locator='p.21, item5'),
dict(source='M_CAIXA',quote='Os subcoletores aéreos situados na parte inferior do edifício são\ndestinados a recolher e conduzir o esgoto até as tubulações enterradas.',locator='p.21, item5'),
]
for a in anchors:assert a['quote'] in caixa
out=dict(consulted_at=now,sources=sources,references=refs,support_for_repairs=anchors,limits=['Somente identidade nominal de SINAPI é apoiada pelo IBGE2017.','CAIXA2023apoia identidade técnica/definições; aceitabilidade no padrão de referência é resultado de curadoria própria e requer gold/artigo, não é dado institucional.','O recibo de acesso web CAIXA2026-10-13 retornou erro de redirecionamento; não foi reaproveitado como consulta bem-sucedida. A fonte utilizada é o original local autorizado, conferido diretamente.','Nomenclatura normalizada é agrupamento autoral, não categoria oficial CAIXA.','Nenhuma aprovação de texto/renderização é implícita neste bundle.'])
(DEST/'metodo-fontes-bundle.json').write_text(json.dumps(out,ensure_ascii=False,indent=2)+'\n')
print(json.dumps(dict(sources=len(sources),references=len(refs),pdf_sha256=sha,consulted_at=now)))
