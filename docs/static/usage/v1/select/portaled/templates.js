const templates = ['Classic', 'Modern', 'Creative', 'Academic', 'Technical', 'Compact'].flatMap(style =>
  ['SK', 'EN'].map(language => ({ value: `${style}-${language}`, text: `${style} CV (${language})` }))
);

/**
 * Serve the dialog demo's paginated options without an API server.
 * @param {string} url Request built by wje-options with search, page and size.
 * @returns {Promise<object>} One page of matching CV templates.
 */
export async function getTemplates(url) {
  const params = new URL(url, document.baseURI).searchParams;
  const search = (params.get('search') || '').trim().toLowerCase();
  const page = Number(params.get('page'));
  const size = Number(params.get('size'));
  const matches = templates.filter(template => template.text.toLowerCase().includes(search));
  return {
    number: page,
    totalPages: Math.ceil(matches.length / size),
    data: matches.slice(page * size, (page + 1) * size)
  };
}
