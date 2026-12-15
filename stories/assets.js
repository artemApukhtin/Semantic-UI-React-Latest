// Offline placeholder image shared by stories
/* eslint-disable import/prefer-default-export */
const svg =
  "<svg xmlns='http://www.w3.org/2000/svg' width='300' height='300'>" +
  "<rect width='100%' height='100%' fill='#e0e1e2'/>" +
  "<path d='M0 0L300 300M300 0L0 300' stroke='#bcbdbd' stroke-width='2'/>" +
  '</svg>'

export const imageSrc = `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`
