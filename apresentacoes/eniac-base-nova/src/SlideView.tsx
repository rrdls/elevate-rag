import type { ReactNode } from 'react';
import { BriefcaseBusiness, GraduationCap, ExternalLink, FileX2 } from 'lucide-react';
import { SlideBody } from './SlideBody';
import links from './content/presentation-links.json';

export type Slide = { id: number; kind: string; title: string; accent: string; section: string; lines: string[]; notes: string; omitNotice?: boolean; hiddenInPdf?: boolean };
export function Frame({ slide, total, section, children, footer }: { slide: Slide; total: number; section?: string; children: ReactNode; footer?: ReactNode }) {
  return <article className="slide" data-slide={slide.id} data-kind={slide.kind} aria-label={`Slide ${slide.id}: ${slide.title}`}>
    <div className="slide-header"><span><i />ENIAC <b>· {slide.kind === 'cover' ? links.event.name : 'Vinculação de serviços SINAPI'}</b></span><span>{section ?? 'PILOTO HTML'}</span></div>
    {children}
    <footer className="slide-footer"><div>{footer}</div>{slide.hiddenInPdf && <span className="pdf-visibility-status no-print" title="Este slide permanece na apresentação web, mas não é incluído no PDF."><FileX2 size={18} strokeWidth={1.6} aria-hidden="true" />Oculto no PDF</span>}{slide.kind !== 'cover' && <span>{String(slide.id).padStart(2, '0')} / {total}</span>}</footer>
  </article>;
}

export function SlideView({ slide, total, compact = false }: { slide: Slide; total: number; compact?: boolean }) {
  if (slide.kind === 'cover') return <Frame slide={slide} total={total} section="ARTIGO · ENIAC 2026" footer={<span>Renato Ramos · Renato Fileto — UFSC &nbsp; | &nbsp; Diego Calvetti — UC Chile</span>}>
    <div className="cover-title"><h1>Knowledge Graph-Guided<br />Entity Linking with LLMs<br />for the Identification of<br /><em>Construction Cost Items</em></h1></div>
    <div className="cover-bottom"><div><div className="cover-authors">Renato Ramos · Renato Fileto</div><p>Universidade Federal de Santa Catarina</p><div className="cover-authors mt-4">Diego Calvetti</div><p>Pontificia Universidad Católica de Chile</p></div></div>
    <div className="cover-logos"><div className="cover-ufsc"><img src="./assets/ufsc.svg" alt="Brasão da Universidade Federal de Santa Catarina" /><span>UFSC</span></div><img src="./assets/ine.png" alt="Departamento de Informática e Estatística · CTC · UFSC" /><img className="cover-uc" src="./assets/uc-chile.jpg" alt="Pontificia Universidad Católica de Chile" /></div>
    <div className="cover-event"><img src={links.event.host_logo} alt={links.event.host_logo_alt} /></div>
  </Frame>;
  if (slide.kind === 'profile') return <Frame slide={slide} total={total} section="QUEM SOU EU" footer={<span>PPGCC · Universidade Federal de Santa Catarina</span>}>
    <div className="profile-layout"><div className="profile-copy"><span className="eyebrow !text-[20px]">APRESENTAÇÃO</span><h1>Renato<br /><em>Ramos</em></h1><div className="profile-affiliation"><GraduationCap size={38} strokeWidth={1.5} /><span>Mestrando no<br /><strong>PPGCC/UFSC</strong></span></div>{compact && <div className="profile-affiliation profile-employment"><BriefcaseBusiness size={38} strokeWidth={1.5} aria-hidden="true" /><span>Pesquisador de Engenharia e Tecnologia<br /><strong>Fundação CERTI</strong></span></div>}<a className="profile-linkedin" href={links.linkedin} target="_blank" rel="noreferrer"><ExternalLink size={30} strokeWidth={1.6} aria-hidden="true" /><span>linkedin.com/in/rrdls</span></a><div className="profile-funding"><span>Bolsista</span><img src="./assets/fapesc.png" alt="FAPESC · Fundação de Amparo à Pesquisa e Inovação do Estado de Santa Catarina" /></div></div><div className="profile-image-frame"><div className="profile-image-decoration" /><img src="./assets/renato-ramos.jpg" alt="Renato Ramos" className="profile-image" /><span className="profile-image-rule" /></div></div>
  </Frame>;
  if (slide.kind === 'thanks') return <Frame slide={slide} total={total} section={slide.section}><div className="slide-body"><SlideBody slide={slide}/></div></Frame>;
  const at = sAccentPosition(slide.title, slide.accent);
  return <Frame slide={slide} total={total} section={slide.section}><h1 className="slide-title">{at < 0 ? slide.title : <>{slide.title.slice(0, at)}<em>{slide.title.slice(at)}</em></>}</h1><div className="slide-body"><SlideBody slide={slide} compact={compact}/></div></Frame>;
}

function sAccentPosition(title: string, accent: string) { return accent ? title.lastIndexOf(accent) : -1; }
