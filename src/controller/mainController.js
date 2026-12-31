import path from 'path';

const controller = {
  home: (req, res) => {
    return res.sendFile(path.resolve('./src/views/index.html'));
  },
};

export default controller;
