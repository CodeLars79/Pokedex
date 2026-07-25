
import { useParams, Link } from 'react-router-dom';
import { useEffect } from 'react';
import styles from './PokemonDetail.module.css';
import { usePokemon } from '../../hooks/usePokemon';
import { useRecentlyViewed } from '../../context/RecentlyViewedContext';
import { TypeBadge } from '../../components/TypeBadge/TypeBadge';
import { StatBar } from '../../components/StatBar/StatBar';
import { FavoriteButton } from '../../components/FavoriteButton/FavoriteButton';
import { EvolutionChain } from '../../components/EvolutionChain/EvolutionChain';
import { LoadingSkeleton } from '../../components/LoadingSkeleton/LoadingSkeleton';
import { ErrorMessage } from '../../components/ErrorMessage/ErrorMessage';
import { getOfficialArtwork, getShinyArtwork, capitalize, getTypeColor, formatPokemonId, GENERATION_NAMES } from '../../utils/helpers';
import { useState } from 'react';

const TYPE_EFFECTIVENESS = {
  fire: { weakTo: ['water','rock','ground'], resistantTo: ['fire','grass','ice','bug','steel','fairy'] },
  water: { weakTo: ['electric','grass'], resistantTo: ['fire','water','ice','steel'] },
  grass: { weakTo: ['fire','ice','poison','flying','bug'], resistantTo: ['water','electric','grass','ground'] },
  electric: { weakTo: ['ground'], resistantTo: ['electric','flying','steel'] },
  ice: { weakTo: ['fire','fighting','rock','steel'], resistantTo: ['ice'] },
  fighting: { weakTo: ['flying','psychic','fairy'], resistantTo: ['bug','rock','dark'] },
  poison: { weakTo: ['ground','psychic'], resistantTo: ['grass','fighting','poison','bug','fairy'] },
  ground: { weakTo: ['water','grass','ice'], resistantTo: ['poison','rock'], immuneTo: ['electric'] },
  flying: { weakTo: ['electric','ice','rock'], resistantTo: ['grass','fighting','bug'], immuneTo: ['ground'] },
  psychic: { weakTo: ['bug','ghost','dark'], resistantTo: ['fighting','psychic'] },
  bug: { weakTo: ['fire','flying','rock'], resistantTo: ['grass','fighting','ground'] },
  rock: { weakTo: ['water','grass','fighting','ground','steel'], resistantTo: ['normal','fire','poison','flying'] },
  ghost: { weakTo: ['ghost','dark'], resistantTo: ['poison','bug'], immuneTo: ['normal','fighting'] },
  dragon: { weakTo: ['ice','dragon','fairy'], resistantTo: ['fire','water','electric','grass'] },
  dark: { weakTo: ['fighting','bug','fairy'], resistantTo: ['ghost','dark'], immuneTo: ['psychic'] },
  steel: { weakTo: ['fire','fighting','ground'], resistantTo: ['normal','grass','ice','flying','psychic','bug','rock','dragon','steel','fairy'], immuneTo: ['poison'] },
  fairy: { weakTo: ['poison','steel'], resistantTo: ['fighting','bug','dark'], immuneTo: ['dragon'] },
  normal: { weakTo: ['fighting'], immuneTo: ['ghost'] },
};

function getWeaknessesResistances(types) {
  const weak = new Set();
  const resist = new Set();
  const immune = new Set();
  types.forEach(t => {
    const info = TYPE_EFFECTIVENESS[t] || {};
    (info.weakTo || []).forEach(x => weak.add(x));
    (info.resistantTo || []).forEach(x => resist.add(x));
    (info.immuneTo || []).forEach(x => immune.add(x));
  });
  return { weaknesses: [...weak], resistances: [...resist], immunities: [...immune] };
}

export default function PokemonDetail() {
  const { name } = useParams();
  const { pokemon, species, evolutionChain, loading, error } = usePokemon(name);
  const { addRecentlyViewed } = useRecentlyViewed();
  const [shiny, setShiny] = useState(false);
  const [activeTab, setActiveTab] = useState('stats');

  useEffect(() => {
    if (pokemon) {
      addRecentlyViewed({
        id: pokemon.id,
        name: pokemon.name,
        types: pokemon.types.map(t => t.type.name),
      });
    }
  }, [pokemon]);

  if (loading) return <div className="container" style={{ padding: '60px 0' }}><LoadingSkeleton type="detail" count={4} /></div>;
  if (error) return <ErrorMessage message={error} />;
  if (!pokemon) return null;

  const types = pokemon.types.map(t => t.type.name);
  const primaryColor = getTypeColor(types[0]);
  const { weaknesses, resistances, immunities } = getWeaknessesResistances(types);

  const engDesc = species?.flavor_text_entries?.find(e => e.language.name === 'en')?.flavor_text?.replace(/\f/g, ' ');
  const genus = species?.genera?.find(g => g.language.name === 'en')?.genus;

  const prevId = pokemon.id > 1 ? pokemon.id - 1 : null;
  const nextId = pokemon.id < 1025 ? pokemon.id + 1 : null;

  const favPokemon = { id: pokemon.id, name: pokemon.name, types };

  const artwork = shiny ? getShinyArtwork(pokemon.id) : getOfficialArtwork(pokemon.id);

  const tabs = ['stats', 'moves', 'evolution', 'details'];

  return (
    <div className={styles.page}>
      {/* Hero */}
      <div className={styles.hero} style={{ '--type-color': primaryColor.bg, '--type-gradient': primaryColor.gradient }}>
        <div className={styles.heroBg} />
        <div className={`${styles.heroContent} container`}>
          <div className={styles.breadcrumb}>
            <Link to="/pokedex">Pokédex</Link>
            <span>›</span>
            <span>{capitalize(pokemon.name)}</span>
          </div>

          <div className={styles.heroGrid}>
            <div className={styles.artworkWrap}>
              <div className={styles.artworkCircle} />
              <img
                src={artwork}
                alt={`${capitalize(pokemon.name)}${shiny ? ' (Shiny)' : ''}`}
                className={styles.artwork}
                onError={e => { e.target.src = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${pokemon.id}.png`; }}
              />
              <div className={styles.artworkControls}>
                <button className={`${styles.shinyBtn} ${shiny ? styles.shinyActive : ''}`} onClick={() => setShiny(s => !s)}>
                  ✨ {shiny ? 'Normal' : 'Shiny'}
                </button>
              </div>
              {/* Sprites */}
              <div className={styles.sprites}>
                {Object.values(pokemon.sprites).filter(s => typeof s === 'string' && s).slice(0, 4).map((s, i) => (
                  <img key={i} src={s} alt="" width={48} height={48} />
                ))}
              </div>
            </div>

            <div className={styles.heroInfo}>
              <div className={styles.heroTopRow}>
                <span className={styles.pokeId}>{formatPokemonId(pokemon.id)}</span>
                <FavoriteButton pokemon={favPokemon} size="lg" />
              </div>
              <h1 className={styles.pokeName}>{capitalize(pokemon.name)}</h1>
              {genus && <p className={styles.genus}>{genus}</p>}
              {engDesc && <p className={styles.desc}>{engDesc}</p>}

              <div className={styles.types}>
                {types.map(t => <TypeBadge key={t} type={t} size="lg" />)}
              </div>

              <div className={styles.basicStats}>
                <div className={styles.statItem}>
                  <span className={styles.statLabel}>Height</span>
                  <span className={styles.statVal}>{(pokemon.height / 10).toFixed(1)} m</span>
                </div>
                <div className={styles.statItem}>
                  <span className={styles.statLabel}>Weight</span>
                  <span className={styles.statVal}>{(pokemon.weight / 10).toFixed(1)} kg</span>
                </div>
                <div className={styles.statItem}>
                  <span className={styles.statLabel}>Base XP</span>
                  <span className={styles.statVal}>{pokemon.base_experience ?? '—'}</span>
                </div>
                <div className={styles.statItem}>
                  <span className={styles.statLabel}>Abilities</span>
                  <span className={styles.statVal}>
                    {pokemon.abilities.map(a => capitalize(a.ability.name)).join(', ')}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Nav between pokemon */}
      <div className={styles.pokeNav}>
        <div className={`${styles.pokeNavInner} container`}>
          {prevId ? (
            <Link to={`/pokemon/${prevId}`} className={styles.pokeNavBtn}>
              ← #{String(prevId).padStart(3,'0')}
            </Link>
          ) : <span />}
          {nextId ? (
            <Link to={`/pokemon/${nextId}`} className={styles.pokeNavBtn}>
              #{String(nextId).padStart(3,'0')} →
            </Link>
          ) : <span />}
        </div>
      </div>

      {/* Tabs */}
      <div className={`${styles.tabsWrap} container`}>
        <div className={styles.tabs} role="tablist">
          {tabs.map(t => (
            <button
              key={t}
              className={`${styles.tab} ${activeTab === t ? styles.tabActive : ''}`}
              onClick={() => setActiveTab(t)}
              role="tab"
              aria-selected={activeTab === t}
            >
              {capitalize(t)}
            </button>
          ))}
        </div>
      </div>

      <div className={`${styles.content} container`}>
        {/* Stats tab */}
        {activeTab === 'stats' && (
          <div className={styles.statsSection}>
            <div className={styles.statsCard}>
              <h3 className={styles.cardTitle}>Base Stats</h3>
              {pokemon.stats.map(s => (
                <StatBar key={s.stat.name} name={s.stat.name} value={s.base_stat} />
              ))}
              <div className={styles.totalStat}>
                <span>Total</span>
                <strong>{pokemon.stats.reduce((acc, s) => acc + s.base_stat, 0)}</strong>
              </div>
            </div>

            <div className={styles.typeChart}>
              <div className={styles.typeChartCard}>
                <h3 className={styles.cardTitle}>Weak To</h3>
                <div className={styles.typePills}>
                  {weaknesses.map(t => <TypeBadge key={t} type={t} />)}
                  {weaknesses.length === 0 && <span className={styles.none}>None</span>}
                </div>
              </div>
              <div className={styles.typeChartCard}>
                <h3 className={styles.cardTitle}>Resistant To</h3>
                <div className={styles.typePills}>
                  {resistances.map(t => <TypeBadge key={t} type={t} />)}
                  {resistances.length === 0 && <span className={styles.none}>None</span>}
                </div>
              </div>
              {immunities.length > 0 && (
                <div className={styles.typeChartCard}>
                  <h3 className={styles.cardTitle}>Immune To</h3>
                  <div className={styles.typePills}>
                    {immunities.map(t => <TypeBadge key={t} type={t} />)}
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Evolution tab */}
        {activeTab === 'evolution' && (
          <div className={styles.evoSection}>
            <h3 className={styles.cardTitle}>Evolution Chain</h3>
            <EvolutionChain chain={evolutionChain} />
          </div>
        )}

        {/* Moves tab */}
        {activeTab === 'moves' && (
          <div className={styles.movesSection}>
            <h3 className={styles.cardTitle}>Moves</h3>
            <div className={styles.movesGrid}>
              {pokemon.moves.slice(0, 40).map(m => (
                <div key={m.move.name} className={styles.moveChip}>
                  {capitalize(m.move.name)}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Details tab */}
        {activeTab === 'details' && species && (
          <div className={styles.detailsGrid}>
            <div className={styles.detailCard}>
              <h3 className={styles.cardTitle}>Species Info</h3>
              <table className={styles.detailTable}>
                <tbody>
                  <tr><td>Species</td><td>{genus || '—'}</td></tr>
                  <tr><td>Habitat</td><td>{capitalize(species.habitat?.name || 'Unknown')}</td></tr>
                  <tr><td>Color</td><td>{capitalize(species.color?.name || '—')}</td></tr>
                  <tr><td>Shape</td><td>{capitalize(species.shape?.name || '—')}</td></tr>
                  <tr><td>Generation</td><td>{GENERATION_NAMES[species.generation?.name] || '—'}</td></tr>
                  <tr><td>Base Happiness</td><td>{species.base_happiness ?? '—'}</td></tr>
                  <tr><td>Capture Rate</td><td>{species.capture_rate ?? '—'}</td></tr>
                  <tr><td>Growth Rate</td><td>{capitalize(species.growth_rate?.name || '—')}</td></tr>
                  <tr><td>Is Legendary</td><td>{species.is_legendary ? 'Yes ⭐' : 'No'}</td></tr>
                  <tr><td>Is Mythical</td><td>{species.is_mythical ? 'Yes ✨' : 'No'}</td></tr>
                </tbody>
              </table>
            </div>
            <div className={styles.detailCard}>
              <h3 className={styles.cardTitle}>Training</h3>
              <table className={styles.detailTable}>
                <tbody>
                  <tr><td>Base Experience</td><td>{pokemon.base_experience ?? '—'}</td></tr>
                  <tr><td>Height</td><td>{(pokemon.height / 10).toFixed(1)} m</td></tr>
                  <tr><td>Weight</td><td>{(pokemon.weight / 10).toFixed(1)} kg</td></tr>
                  <tr><td>Order</td><td>{pokemon.order}</td></tr>
                </tbody>
              </table>
            </div>
            <div className={styles.detailCard}>
              <h3 className={styles.cardTitle}>Held Items</h3>
              {pokemon.held_items.length > 0 ? (
                <ul className={styles.itemsList}>
                  {pokemon.held_items.map(item => (
                    <li key={item.item.name}>{capitalize(item.item.name)}</li>
                  ))}
                </ul>
              ) : <p className={styles.none}>No held items</p>}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
