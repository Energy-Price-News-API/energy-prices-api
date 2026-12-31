const { parseDocument } = require('htmlparser2');
const getMetaContent = require('./getMetaContent');

function getSourceImageFromHtml(html) {
  if (!html) throw new Error('There is nothing to load here');

  // returns og:image from parent site
  return getMetaContent(parseDocument(html), (property) =>
    property.includes('og:image')
  );
}

module.exports = getSourceImageFromHtml;
