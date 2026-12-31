const { DomUtils } = require('htmlparser2');

// content of the first <meta> whose property attribute satisfies the given check
function getMetaContent(document, matchesProperty) {
  const meta = DomUtils.findOne(
    (element) =>
      element.name === 'meta' && matchesProperty(element.attribs.property ?? ''),
    document.children
  );

  return meta?.attribs.content;
}

module.exports = getMetaContent;
