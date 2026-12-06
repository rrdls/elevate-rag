export function pdfSlides<T extends { hiddenInPdf?: boolean }>(slides: T[]): T[];
export function pdfPageMap(slides: { id: number; title: string; hiddenInPdf?: boolean }[]): { id: number; title: string; hidden_in_pdf: boolean; pdf_page: number | null }[];
