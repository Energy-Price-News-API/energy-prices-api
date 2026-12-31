import axios from 'axios';
import sources from '../data/sources.json' with { type: 'json' };
import getArticleUrl from './getArticleUrl.js';
import getShortId from './getShortId.js';
import getDataFromHtml from './getDataFromHtml.js';
import getImage from './getImage.js';

async function getArticles() {
    let articles = {};

    sources.forEach(async (source) => {
        try {
            const response = await axios.get(source.site);
            const returnedArticles = getDataFromHtml(response.data);

            returnedArticles.forEach(async (returned) => {
                if (!returned.url) return; // link without a href

                const key = getShortId(returned.url)

                // now we have an array of multiple article's data to iterate through
                articles[
                    key
                    ] = {
                    // key is a "hash" of the url which works as unique ID
                    title: returned.title,
                    url: getArticleUrl(source.base, returned.url),
                    source: source.name,
                    region: source.region,
                };

                const articleUrl = Object.getOwnPropertyDescriptor(articles[key], 'url')

                articles[key] = { ...articles[key], image: await getImage(articleUrl.value) }
            });
        } catch (error) {
            console.log({ error });
            return;
        }
    });
    return articles;
}

export { getArticles };
