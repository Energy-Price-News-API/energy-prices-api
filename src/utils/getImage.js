import axios from "axios";
import { parseDocument } from "htmlparser2";
import getMetaContent from "./getMetaContent.js";
const defaultImage = 'https://energy-price-news.nosweat.cloud/img/energy-prices-api-socials.png'

async function getImage(url) {
    if (/^(https:\/\/12ft.io\/)/.test(url)) {

        url = url.slice(16);

    } else if (url.indexOf('http') !== url.lastIndexOf('http') 
        || url.match(/:\/\//) === null) {

        return defaultImage;

    }

    try {
        const response = await axios.get(url);
        const image = getMetaContent(
            parseDocument(response.data),
            (property) => property === "og:image"
        );

        if (typeof image !== "undefined") {
            return image;
        }
    } catch (error) {
        console.log(`Could not get image from ${url}: ${error.message}`);
    }

    return defaultImage;
}

export default getImage;
