export const TYPE_COLORS = {
  normal: '#A8A878',
  fire: '#F08030',
  water: '#6890F0',
  electric: '#F8D030',
  grass: '#78C850',
  ice: '#98D8D8',
  fighting: '#C03028',
  poison: '#A040A0',
  ground: '#E0C068',
  flying: '#A890F0',
  psychic: '#F85888',
  bug: '#A8B820',
  rock: '#B8A038',
  ghost: '#705898',
  dragon: '#7038F8',
  dark: '#705848',
  steel: '#B8B8D0',
  fairy: '#EE99AC',
  stellar: '#40B5A5',
  unknown: '#68A090',
};

export const TYPE_TEXT_COLORS = {
  electric: '#1a1a00',
  ice: '#003333',
  ground: '#332800',
  steel: '#1a1a33',
  normal: '#1a1a00',
  bug: '#1a1e00',
};

export const getTypeColor = (type) => TYPE_COLORS[type?.toLowerCase()] || '#A8A878';
export const getTypeTextColor = (type) => TYPE_TEXT_COLORS[type?.toLowerCase()] || '#FFFFFF';

export const GENERATION_RANGES = {
  1: { name: 'Generation I', start: 1, end: 151, region: 'Kanto' },
  2: { name: 'Generation II', start: 152, end: 251, region: 'Johto' },
  3: { name: 'Generation III', start: 252, end: 386, region: 'Hoenn' },
  4: { name: 'Generation IV', start: 387, end: 493, region: 'Sinnoh' },
  5: { name: 'Generation V', start: 494, end: 649, region: 'Unova' },
  6: { name: 'Generation VI', start: 650, end: 721, region: 'Kalos' },
  7: { name: 'Generation VII', start: 722, end: 809, region: 'Alola' },
  8: { name: 'Generation VIII', start: 810, end: 905, region: 'Galar' },
  9: { name: 'Generation IX', start: 906, end: 1025, region: 'Paldea' },
};

export const getGeneration = (id) => {
  for (const [gen, range] of Object.entries(GENERATION_RANGES)) {
    if (id >= range.start && id <= range.end) return parseInt(gen);
  }
  return null;
};

export const STAT_COLORS = {
  hp: '#FF5959',
  attack: '#F5AC78',
  defense: '#FAE078',
  'special-attack': '#9DB7F5',
  'special-defense': '#A7DB8D',
  speed: '#FA92B2',
};

export const STAT_LABELS = {
  hp: 'HP',
  attack: 'ATK',
  defense: 'DEF',
  'special-attack': 'Sp.ATK',
  'special-defense': 'Sp.DEF',
  speed: 'SPD',
};

export const getPokemonArtwork = (id) =>
  `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png`;

export const getPokemonShiny = (id) =>
  `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/shiny/${id}.png`;

export const getPokemonId = (url) => {
  const parts = url.split('/').filter(Boolean);
  return parseInt(parts[parts.length - 1]);
};

export const formatPokemonId = (id) => `#${String(id).padStart(4, '0')}`;

export const capitalizeFirst = (str) =>
  str ? str.charAt(0).toUpperCase() + str.slice(1).replace(/-/g, ' ') : '';

export const formatHeight = (h) => `${(h / 10).toFixed(1)}m`;
export const formatWeight = (w) => `${(w / 10).toFixed(1)}kg`;
