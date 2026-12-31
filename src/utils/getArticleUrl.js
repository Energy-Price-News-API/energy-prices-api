const proxy = 'https://12ft.io/';

// Sites mix relative and absolute links, and only relative ones need the site's address
function getArticleUrl(base, url) {
  if (/^https?:\/\//.test(url)) {
    return base.startsWith(proxy) ? proxy + url : url;
  }

  return base + url;
}

export default getArticleUrl;
