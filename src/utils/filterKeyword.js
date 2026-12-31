/**
 *
 * @param keyword the keyword to filter
 * @returns string where space is replaced by %20
 */

export default function filterKeyword(keyword) {
  return keyword.replaceAll(/\s/g, '%20');
};
