const BASE_URL = 'https://pokeapi.co/api/v2';
const cache = new Map();

async function fetchWithCache(url) {
  if (cache.has(url)) return cache.get(url);
  const res = await fetch(url);
  if (!res.ok) throw new Error(`API Error: ${res.status} ${res.statusText}`);
  const data = await res.json();
  cache.set(url, data);
  return data;
}

export async function getPokemon(limit = 20, offset = 0) {
  return fetchWithCache(`${BASE_URL}/pokemon?limit=${limit}&offset=${offset}`);
}
export async function getPokemonByName(name) {
  return fetchWithCache(`${BASE_URL}/pokemon/${String(name).toLowerCase()}`);
}
export async function getPokemonById(id) {
  return fetchWithCache(`${BASE_URL}/pokemon/${id}`);
}
export async function getSpecies(idOrName) {
  return fetchWithCache(`${BASE_URL}/pokemon-species/${idOrName}`);
}
export async function getEvolutionChain(url) {
  return fetchWithCache(url);
}
export async function getTypes() {
  return fetchWithCache(`${BASE_URL}/type?limit=20`);
}
export async function getType(idOrName) {
  return fetchWithCache(`${BASE_URL}/type/${idOrName}`);
}
export async function getAbilities(limit = 50, offset = 0) {
  return fetchWithCache(`${BASE_URL}/ability?limit=${limit}&offset=${offset}`);
}
export async function getAbility(idOrName) {
  return fetchWithCache(`${BASE_URL}/ability/${idOrName}`);
}
export async function getRegions() {
  return fetchWithCache(`${BASE_URL}/region`);
}
export async function getRegion(idOrName) {
  return fetchWithCache(`${BASE_URL}/region/${idOrName}`);
}
export async function getPokedex(idOrName) {
  return fetchWithCache(`${BASE_URL}/pokedex/${idOrName}`);
}
export async function getGeneration(idOrName) {
  return fetchWithCache(`${BASE_URL}/generation/${idOrName}`);
}
export async function searchPokemon(query) {
  const q = query.toLowerCase().trim();
  if (!q) return [];
  try {
    const pokemon = await getPokemonByName(q);
    return [pokemon];
  } catch {
    const data = await fetchWithCache(`${BASE_URL}/pokemon?limit=1302&offset=0`);
    return data.results.filter(p => p.name.includes(q)).slice(0, 10);
  }
}
export async function getAllPokemonList() {
  return fetchWithCache(`${BASE_URL}/pokemon?limit=1302&offset=0`);
}
