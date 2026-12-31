const proxy = 'https://12ft.io/';

// Sites behind the proxy mix relative and absolute links, and only relative ones need the site's address
function getArticleUrl(base, url) {
  if (base.startsWith(proxy) && /^https?:\/\//.test(url)) {
    return proxy + url;
  }

  return base + url;
}

export default getArticleUrl;
