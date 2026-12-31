// List of news sources to scrape. Each entry looks like this:
//
// {
//   "name": "Example News",                      // shown in the API, and used in its url as "examplenews"
//   "site": "https://www.example.com/energy",    // page to scrape for article links
//   "base": "https://www.example.com",           // added to the front of relative links, like "/energy/article"
//   "region": "Europe"                           // Europe, Asia, Americas or Global
// }
//
// The base should not have a trailing slash, as relative links already start with one.
export default [
  {
    "name": "The Guardian",
    "site": "https://www.theguardian.com/uk/money",
    "base": "https://12ft.io/https://www.theguardian.com",
    "region": "Europe"
  },
  {
    "name": "The Times",
    "site": "https://www.thetimes.co.uk/environment",
    "base": "https://12ft.io/https://www.thetimes.co.uk",
    "region": "Europe"
  },
  {
    "name": "The Telegraph",
    "site": "https://www.telegraph.co.uk/money/",
    "base": "https://12ft.io/https://www.telegraph.co.uk",
    "region": "Europe"
  },
  {
    "name": "Metro UK",
    "site": "https://metro.co.uk/news/uk/",
    "base": "https://metro.co.uk",
    "region": "Europe"
  },
  {
    "name": "NewsBytes",
    "site": "https://www.newsbytesapp.com/",
    "base": "https://www.newsbytesapp.com",
    "region": "Asia"
  },
  {
    "name": "BBC news",
    "site": "https://www.bbc.com/news/science-environment-56837908",
    "base": "https://www.bbc.com",
    "region": "Europe"
  },
  {
    "name": "Sky news",
    "site": "https://news.sky.com/business",
    "base": "https://news.sky.com",
    "region": "Europe"
  },
  {
    "name": "Reuters",
    "site": "https://www.reuters.com/business/energy/",
    "base": "https://www.reuters.com",
    "region": "Europe"
  },
  {
    "name": "CNN",
    "site": "https://edition.cnn.com/business",
    "base": "https://edition.cnn.com",
    "region": "Americas"
  },
  {
    "name": "CNBC",
    "site": "https://www.cnbc.com/energy/",
    "base": "https://www.cnbc.com",
    "region": "Americas"
  },
  {
    "name": "ABC News",
    "site": "https://abcnews.go.com/wn",
    "base": "https://abcnews.com",
    "region": "Americas"
  },
  {
    "name": "The New York Times",
    "site": "https://www.nytimes.com/section/business",
    "base": "https://www.nytimes.com",
    "region": "Americas"
  },
  {
    "name": "ABP News",
    "site": "https://news.abplive.com/topic/energy-sector",
    "base": "https://news.abplive.com",
    "region": "Asia"
  },
  {
    "name": "Zee News",
    "site": "https://zeenews.india.com/tags/energy-sector.html",
    "base": "https://zeenews.india.com",
    "region": "Asia"
  },
  {
    "name": "The Economic Times",
    "site": "https://economictimes.indiatimes.com/industry/energy",
    "base": "https://economictimes.indiatimes.com",
    "region": "Asia"
  },
  {
    "name": "The Globe And Mail",
    "site": "https://www.theglobeandmail.com/business/industry-news/energy-and-resources/",
    "base": "https://www.theglobeandmail.com",
    "region": "Americas"
  },
  {
    "name": "Euronews",
    "site": "https://www.euronews.com/",
    "base": "https://www.euronews.com",
    "region": "Europe"
  },
  {
    "name": "The Economist",
    "site": "https://www.economist.com/",
    "base": "https://www.economist.com",
    "region": "Europe"
  },
  {
    "name": "NBC News",
    "site": "https://www.nbcnews.com/",
    "base": "https://www.nbcnews.com",
    "region": "Americas"
  },
  {
    "name": "FOX News",
    "site": "https://www.foxnews.com/category/us/energy",
    "base": "https://www.foxnews.com",
    "region": "Americas"
  },
  {
    "name": "Aaj Tak",
    "site": "https://www.aajtak.in/",
    "base": "https://www.aajtak.in",
    "region": "Asia"
  },
  {
    "name": "IEX",
    "site": "https://www.iexindia.com/csr_policy.aspx?id=T659smRTNHw%3d&mid=IT8b%2bZM5cBA%3d",
    "base": "https://www.iexindia.com",
    "region": "Asia"
  },
{
    "name": "Forbes",
    "site": "https://www.forbes.com/energy",
    "base": "https://www.forbes.com",
    "region": "Global"
  },
{
    "name": "Energy Voice",
    "site": "https://www.energyvoice.com/",
    "base": "https://www.energyvoice.com",
    "region": "Global"
  }
];
