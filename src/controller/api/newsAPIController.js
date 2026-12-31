import axios from 'axios';
import sources from '../../data/sources.json' with { type: 'json' };
import regions from '../../data/regions.json' with { type: 'json' };
import getArticleUrl from '../../utils/getArticleUrl.js';
import getShortId from '../../utils/getShortId.js';
import getDataFromHtml from '../../utils/getDataFromHtml.js';
import getSourceImageFromHtml from '../../utils/getSourceImageFromHtml.js';
import pagination from '../../utils/paginate.js';
import truncation from '../../utils/truncate.js';
import { getArticles } from '../../utils/getArticles.js';
const defaultImage =
  'https://raw.githubusercontent.com/MizouziE/energy-prices-api/master/public/img/energy-prices-api-socials.png';

let articles = {};

async function fetchArticles() {
  articles = await getArticles();
}
fetchArticles();

// fetch every 30 minutes
setInterval(() => {
  console.log("updating catalogue...");
  fetchArticles();
}, 1000 * 60 * 30);

const sourceObject = async(source,baseUrl)=>{
  const response = await axios.get(source.site);
  const sourceImageLink =   getSourceImageFromHtml( response.data); // image link for each source
  const sourceUrl = baseUrl+`/${source.name.toLowerCase().replace(/ /g, '')}`; //url for each source endpoint
  return      {SourceName: source.name,
              SourceEndPoint:sourceUrl,
              Image: /^((http|https):\/\/)/.test(sourceImageLink)
              ? sourceImageLink
              : defaultImage,
              Region:source.region
                }     
}

const controller = {
  getNews: (req, res) => {
    if (!!parseInt(req.query.trunc)) {
      const truncatedArticles = truncation(req, res, articles);
      return res.json(truncatedArticles);
    }

    if (parseInt(req.query.page)) {
      const paginatedArticles = pagination(req,res,articles);
      return res.json(paginatedArticles)
    }

    return res.json(articles);
  },
  getNewsBySource: async (req, res) => {
    const sourceId = (req.params.sourceId).toLowerCase();
    const singleSourceArticles = {};

    const sourceSite = sources.filter(
      (source) => source.name.toLowerCase().replace(/ /g, '') == sourceId
    )[0].site;
    const sourceBase = sources.filter(
      (source) => source.name.toLowerCase().replace(/ /g, '') == sourceId
    )[0].base;
    const sourceName = sources.filter(
      (source) => source.name.toLowerCase().replace(/ /g, '') == sourceId
    )[0].name;

    try {
      const response = await axios.get(sourceSite);
      const returnedArticlesSingle = getDataFromHtml(response.data);

      returnedArticlesSingle.forEach(async (returnedSingle) => {
        if (!returnedSingle.url) return; // link without a href

        const url = getArticleUrl(sourceBase, returnedSingle.url);

        singleSourceArticles[
          getShortId(url) // "hash" of the url which works as unique ID
        ] = {
          title: returnedSingle.title,
          url,
          source: sourceName,
          image: /^((http|https):\/\/)/.test(returnedSingle.image)
            ? returnedSingle.image
            : defaultImage,
        };
      });
      if (!!parseInt(req.query.trunc)) {
        const truncatedArticles = truncation(req, res, singleSourceArticles);
        return res.json(truncatedArticles);
      }
  
      if (parseInt(req.query.page)) {
        const paginatedArticles = pagination(req,res,singleSourceArticles);
        return res.json(paginatedArticles)
      }

      return res.json(singleSourceArticles);
      
    } catch (error) {
      console.log({ error });
      return;
    }
  },
  getSources : async (req,res) =>{
    const sourcesWithEndPoint = {};
   
      
    for (let i = 0; i < sources.length; i++) {
        let source = sources[i];
        try {
            
            const hosturl = `${req.protocol}://${req.get('host')}`; // url of host
            const apipath = req.originalUrl; //url of apipath
            let sourceObj = await sourceObject(source,hosturl+apipath)
            
            sourcesWithEndPoint[
              getShortId(source.site)  // "hash" of the url which works as unique ID
              ] = sourceObj
            }
        catch (error) {
              console.log({error });
                }
      }
      if (parseInt(req.query.page)) {
        const paginatedArticles = pagination(req,res,sourcesWithEndPoint);
        return res.json(paginatedArticles)
      }
    return res.json( sourcesWithEndPoint);
    },
  
  getRegions: async (req,res) =>{
    const regionsWithEndPoint = {};
    const hosturl = `${req.protocol}://${req.get('host')}`; // url of host
    const apipath = req.originalUrl; //url of apipath
    regions.forEach((region)=>{
        const regionUrl = hosturl + apipath + `/${region.name.toLowerCase().replace(/ /g, '')}`;
        regionsWithEndPoint[ // "hash" of the url which works as unique ID
        getShortId(regionUrl)
        ] = {name:region.name,
           url: hosturl + apipath + `/${region.name.toLowerCase().replace(/ /g, '')}`
            } ;
          })
      if (parseInt(req.query.page)) {
        const paginatedRegions = pagination(req,res,regionsWithEndPoint);
        return res.json(paginatedRegions)
      }
    return res.json(regionsWithEndPoint);    
  },
  
  getSourcesByRegion : async (req, res) => {
    const regionId = req.params.regionId;
    const sourcesByRegion = {};
    const sourcesRegion = sources.filter(
      (source) => source.region.toLowerCase().replace(/ /g, '') == regionId
    )
    for (let i = 0; i < sourcesRegion.length; i++) {
      let source = sourcesRegion[i];
      try {
        
          const hosturl = `${req.protocol}://${req.get('host')}`; // url of host
          const apipath = req.originalUrl.replace(req.url,'/sources'); //url of apipath
          let sourceObj = await sourceObject(source,hosturl+apipath)
          
          sourcesByRegion[
            getShortId(source.site)  // "hash" of the url which works as unique ID
            ] = sourceObj;
          }
      catch (error) {
            console.log({error });
              }
    }
    if (parseInt(req.query.page)) {
      const paginatedSourcesByRegion = pagination(req,res,sourcesByRegion);
      return res.json(paginatedSourcesByRegion)
    }

    return res.json(sourcesByRegion);      
  }
};

export default controller;
