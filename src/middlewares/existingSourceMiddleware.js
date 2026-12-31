import sources from '../data/sources.json' with { type: 'json' };
import path from 'path';
const existingSources = sources.map((source) => source.name);

//Finds sourceId match within existingSources, if not, return 404 page not found.
function existingSourceMiddleware(req, res, next) {
  const sourceId = (req.params.sourceId).toLowerCase();
  const sourceFound = existingSources.filter(
    (source) => source.toLowerCase().replace(/ /g, '') === sourceId
  );
  if (sourceFound.length === 0) {
    return res.status(404).sendFile(path.resolve('./src/views/not-found.html'));
  }
  next();
}

export default existingSourceMiddleware;
