import { parseDocument } from 'htmlparser2';
import getMetaContent from './getMetaContent.js';

function getSourceImageFromHtml(html) {
  if (!html) throw new Error('There is nothing to load here');

  // returns og:image from parent site
  return getMetaContent(parseDocument(html), (property) =>
    property.includes('og:image')
  );
}

export default getSourceImageFromHtml;
