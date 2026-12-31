import axios from 'axios';
import keywords from '../../data/keywords.js';
import twitterAccounts from '../../data/accounts.json' with { type: 'json' };
import filterKeyword from '../../utils/filterKeyword.js';
const tweets = [];

keywords.forEach((keyword) => {
  twitterAccounts.forEach(async (twitterAccount) => {
    await axios.get(
      'https://twitter.com/search?p=from%3A' +
        twitterAccount.account +
        `${filterKeyword(keyword)}`
    );

    tweets.push({
      'See tweets from': '@' + twitterAccount.account,
      link:
        'https://twitter.com/search?q=from%3A' +
        twitterAccount.account +
        `${filterKeyword(keyword)}`,
    });
  });
});

const controller = {
  getTwitterAccounts: (req, res) => {
    return res.json(tweets);
  },
};

export default controller;
