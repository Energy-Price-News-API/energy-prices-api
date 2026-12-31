const axios = require("axios");
const { parseDocument } = require("htmlparser2");
const getMetaContent = require("./getMetaContent");
const defaultImage = 'https://energy-price-news.nosweat.cloud/img/energy-prices-api-socials.png'

async function getImage(url) {
    if (/^(https:\/\/12ft.io\/)/.test(url)) {

        url = url.slice(16);

    } else if (url.indexOf('http') !== url.lastIndexOf('http') 
        || url.match(/:\/\//) === null) {

        return defaultImage;

    }
    const response = await axios.get(url);
    const image = getMetaContent(
        parseDocument(response.data),
        (property) => property === "og:image"
    );

    if (typeof image !== "undefined") {
        return image;
    }

    return defaultImage;
}

module.exports = getImage;