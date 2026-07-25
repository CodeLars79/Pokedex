export const TYPE_COLORS = {
  normal:   { bg: '#A8A878', light: '#C6C6A7', text: '#fff', gradient: 'linear-gradient(135deg, #A8A878, #C6C6A7)' },
  fire:     { bg: '#F08030', light: '#F5AC78', text: '#fff', gradient: 'linear-gradient(135deg, #F08030, #F5AC78)' },
  water:    { bg: '#6890F0', light: '#9DB7F5', text: '#fff', gradient: 'linear-gradient(135deg, #6890F0, #9DB7F5)' },
  electric: { bg: '#F8D030', light: '#FAE078', text: '#333', gradient: 'linear-gradient(135deg, #F8D030, #FAE078)' },
  grass:    { bg: '#78C850', light: '#A7DB8D', text: '#fff', gradient: 'linear-gradient(135deg, #78C850, #A7DB8D)' },
  ice:      { bg: '#98D8D8', light: '#BCE6E6', text: '#333', gradient: 'linear-gradient(135deg, #98D8D8, #BCE6E6)' },
  fighting: { bg: '#C03028', light: '#D67873', text: '#fff', gradient: 'linear-gradient(135deg, #C03028, #D67873)' },
  poison:   { bg: '#A040A0', light: '#C183C1', text: '#fff', gradient: 'linear-gradient(135deg, #A040A0, #C183C1)' },
  ground:   { bg: '#E0C068', light: '#EBD69D', text: '#333', gradient: 'linear-gradient(135deg, #E0C068, #EBD69D)' },
  flying:   { bg: '#A890F0', light: '#C6B7F5', text: '#fff', gradient: 'linear-gradient(135deg, #A890F0, #C6B7F5)' },
  psychic:  { bg: '#F85888', light: '#FA92B2', text: '#fff', gradient: 'linear-gradient(135deg, #F85888, #FA92B2)' },
  bug:      { bg: '#A8B820', light: '#C6D16E', text: '#fff', gradient: 'linear-gradient(135deg, #A8B820, #C6D16E)' },
  rock:     { bg: '#B8A038', light: '#D1C17D', text: '#fff', gradient: 'linear-gradient(135deg, #B8A038, #D1C17D)' },
  ghost:    { bg: '#705898', light: '#A292BC', text: '#fff', gradient: 'linear-gradient(135deg, #705898, #A292BC)' },
  dragon:   { bg: '#7038F8', light: '#A27DFA', text: '#fff', gradient: 'linear-gradient(135deg, #7038F8, #A27DFA)' },
  dark:     { bg: '#705848', light: '#A29288', text: '#fff', gradient: 'linear-gradient(135deg, #705848, #A29288)' },
  steel:    { bg: '#B8B8D0', light: '#D1D1E0', text: '#333', gradient: 'linear-gradient(135deg, #B8B8D0, #D1D1E0)' },
  fairy:    { bg: '#EE99AC', light: '#F4BDC9', text: '#fff', gradient: 'linear-gradient(135deg, #EE99AC, #F4BDC9)' },
};

export const STAT_COLORS = {
  hp:              { color: '#FF5959', label: 'HP' },
  attack:          { color: '#F5AC78', label: 'ATK' },
  defense:         { color: '#FAE078', label: 'DEF' },
  'special-attack':  { color: '#9DB7F5', label: 'SP.ATK' },
  'special-defense': { color: '#A7DB8D', label: 'SP.DEF' },
  speed:           { color: '#FA92B2', label: 'SPD' },
};

export const STAT_MAX = 255;

export const GENERATION_NAMES = {
  'generation-i':    'Generation I',
  'generation-ii':   'Generation II',
  'generation-iii':  'Generation III',
  'generation-iv':   'Generation IV',
  'generation-v':    'Generation V',
  'generation-vi':   'Generation VI',
  'generation-vii':  'Generation VII',
  'generation-viii': 'Generation VIII',
  'generation-ix':   'Generation IX',
};

export function capitalize(str) {
  if (!str) return '';
  return str.charAt(0).toUpperCase() + str.slice(1).replace(/-/g, ' ');
}

export function formatPokemonId(id) {
  return `#${String(id).padStart(4, '0')}`;
}

export function getTypeColor(type) {
  return TYPE_COLORS[type] || { bg: '#68A090', light: '#96D9D6', text: '#fff', gradient: 'linear-gradient(135deg, #68A090, #96D9D6)' };
}

export function getOfficialArtwork(id) {
  return `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png`;
}

export function getShinyArtwork(id) {
  return `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/shiny/${id}.png`;
}

export function cmToFeetInches(cm) {
  const totalInches = Math.round(cm * 0.393701);
  const feet = Math.floor(totalInches / 12);
  const inches = totalInches % 12;
  return `${feet}'${inches}"`;
}

export function kgToLbs(kg) {
  return (kg * 2.20462).toFixed(1);
}

export function extractIdFromUrl(url) {
  const parts = url.split('/').filter(Boolean);
  return parseInt(parts[parts.length - 1]);
}

export function getRandomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

export const TOTAL_POKEMON = 1025;
