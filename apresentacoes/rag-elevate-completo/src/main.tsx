import React from 'react';
import { createRoot } from 'react-dom/client';
import { flushSync } from 'react-dom';
import { App } from './App';
import { SlideView } from './SlideView';
import { courseSlide } from './content/deck';
import type { CoursePage } from './content/source-types';
import '@fontsource-variable/jetbrains-mono';
import 'katex/dist/katex.min.css';
import './styles.css';

const root = createRoot(document.getElementById('root')!);

declare global {
  interface Window {
    medirAula?: (course: CoursePage) => Promise<{ space: number; heights: number[]; horizontal: string[] }>;
  }
}

if (new URLSearchParams(location.search).has('medir')) {
  window.medirAula = async course => {
    flushSync(() => root.render(<SlideView slide={courseSlide(course, 1)} total={1} />));
    const article = document.querySelector<HTMLElement>('.slide')!;
    await Promise.all([...article.querySelectorAll('img')].map(img => img.decode()));
    await document.fonts.ready;
    const body = article.querySelector<HTMLElement>('.slide-body')!;
    const foot = article.querySelector<HTMLElement>('footer')!;
    const r = body.getBoundingClientRect();
    const blocks = [...body.querySelectorAll<HTMLElement>('.source-block, .course-subtopics')];
    const areas = blocks.map(item => item.getBoundingClientRect());
    return { space: Math.floor(foot.getBoundingClientRect().top - r.top - 16),
      heights: areas.map(item => Math.ceil(item.bottom - r.top)),
      horizontal: [...article.querySelectorAll<HTMLElement>('.source-block *, h1')].filter(node => {
        if (node.closest('.katex-mathml')) return false;
        if (node.closest('svg') && node.tagName.toLowerCase() !== 'svg') return false;
        const a = node.getBoundingClientRect();
        return a.width > 0 && (a.right > r.right + 2 || a.left < r.left - 2);
      }).slice(0, 10).map(item => item.tagName + ': ' + item.textContent?.slice(0, 45)),
    };
  };
} else {
  root.render(<React.StrictMode><App /></React.StrictMode>);
}
