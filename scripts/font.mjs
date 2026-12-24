import { readFileSync } from 'node:fs'

export function fontFace(name, family, weight) {
  const directory = 'node_modules/@fontsource-variable/' + name
  const font = readFileSync(directory + '/files/' + name + '-latin-wght-normal.woff2').toString('base64')
  const license = readFileSync(directory + '/LICENSE', 'utf8')
  return `/*! ${license} */
@font-face {
  font-family: '${family} Variable';
  src: url(data:font/woff2;base64,${font}) format('woff2');
  font-weight: ${weight};
  font-display: swap;
}\n`
}
