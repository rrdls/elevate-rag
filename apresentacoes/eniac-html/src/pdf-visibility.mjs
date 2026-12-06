// A slide remains in the web deck; only an explicit true excludes it from PDF.
export function pdfSlides(slides) {
  return slides.filter(slide => slide.hiddenInPdf !== true);
}

export function pdfPageMap(slides) {
  let page = 0;
  return slides.map(slide => ({
    id: slide.id,
    title: slide.title,
    hidden_in_pdf: slide.hiddenInPdf === true,
    pdf_page: slide.hiddenInPdf === true ? null : ++page,
  }));
}
