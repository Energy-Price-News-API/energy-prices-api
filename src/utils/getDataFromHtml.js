import { parseDocument, DomUtils } from 'htmlparser2';
import getMetaContent from './getMetaContent.js';
import getTitle from './getTitle.js';
import keywords from '../data/keywords.js';

function getDataFromHtml(html) {
  if (!html) throw new Error('There is nothing to load here');

  const document = parseDocument(html);

  // og:image from parent site
  const image = getMetaContent(document, (property) =>
    property.includes('og:image')
  );

  const links = DomUtils.getElementsByTagName('a', document).map((link) => ({
    text: DomUtils.textContent(link),
    url: link.attribs.href,
  }));

  // search for each given keyword from keyword file/array
  return keywords.flatMap((keyword) =>
    links
      .filter(({ text }) => text.includes(keyword))
      .map(({ text, url }) => ({
        title: getTitle(text.replace(/(\r\n|\n|\r)/gm, '').trim()),
        url,
        image,
      }))
  );
}

export default getDataFromHtml;
