const ITALIAN_STOPWORDS = new Set([
  'a',
  'al',
  'alla',
  'alle',
  'allo',
  'con',
  'da',
  'dal',
  'dalla',
  'dalle',
  'dallo',
  'de',
  'degli',
  'dei',
  'del',
  'della',
  'delle',
  'dello',
  'di',
  'e',
  'ed',
  'gli',
  'i',
  'il',
  'in',
  'l',
  'la',
  'le',
  'lo',
  'nel',
  'nella',
  'nelle',
  'nello',
  'o',
  'per',
  'su',
  'sul',
  'sulla',
  'tra',
  'un',
  'una',
  'uno',
]);

export function normalizeSearchText(str: string): string {
  return str
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/ł/g, 'l')
    .replace(/[’'`]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export function matchesSearchQuery(
  rawQuery: string,
  fields: (string | undefined | null)[]
): boolean {
  const normalizedQuery = normalizeSearchText(rawQuery);
  if (!normalizedQuery) return true;

  const haystack = normalizeSearchText(fields.filter(Boolean).join(' '));
  if (!haystack) return false;

  if (haystack.includes(normalizedQuery)) {
    return true;
  }

  const allTokens = normalizedQuery
    .split(/[^a-z0-9]+/)
    .filter((token) => token.length > 0);
  if (allTokens.length <= 1) {
    return haystack.includes(normalizedQuery);
  }

  const meaningfulTokens = allTokens.filter(
    (token) => !ITALIAN_STOPWORDS.has(token)
  );
  const tokensToMatch =
    meaningfulTokens.length > 0 ? meaningfulTokens : allTokens;

  return tokensToMatch.every((token) => haystack.includes(token));
}
