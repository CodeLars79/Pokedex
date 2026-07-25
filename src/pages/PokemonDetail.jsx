import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getPokemonByName, getSpecies, getEvolutionChain, getType } from '../services/api';
import { useApp } from '../context/AppContext';
import {
  getPokemonArtwork, getPokemonShiny, capitalizeFirst,
  getTypeColor, formatPokemonId, formatHeight, formatWeight
} from '../utils/pokemonUtils';
import TypeBadge from '../components/ui/TypeBadge';
import StatBar from '../components/ui/StatBar';
import FavoriteButton from '../components/ui/FavoriteButton';
import { PokeballLoader } from '../components/ui/LoadingSkeleton';
import ErrorMessage from '../components/ui/ErrorMessage';
import styles from './PokemonDetail.module.css';

function EvolutionChain({ chain }) {
  const renderChain = (node) => {
    const id = node.species?.url?.split('/').filter(Boolean).pop();
    const name = node.species?.name;
    return (
      <div key={name} className={styles.evoChain}>
        <div className={styles.evoNode}>
          <Link to={`/pokemon/${name}`} className={styles.evoLink}>
            {id && <img src={getPokemonArtwork(id)} alt={name} className={styles.evoImg} />}
            <span>{capitalizeFirst(name)}</span>
            {id && <span className={styles.evoId}>{formatPokemonId(id)}</span>}
          </Link>
        </div>
        {node.evolves_to?.length > 0 && (
          <div className={styles.evoChildren}>
            {node.evolves_to.map(child => (
              <div key={child.species.name} className={styles.evoRow}>
                <div className={styles.evoArrow}>
                  {child.evolution_details?.[0]?.min_level && (
                    <span className={styles.evoTrigger}>Lv. {child.evolution_details[0].min_level}</span>
                  )}
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path strokeLinecap="round" d="M9 5l7 7-7 7" />
                  </svg>
                </div>
                {renderChain(child)}
              </div>
            ))}
          </div>
        )}
      </div>
    );
  };
  return <div className={styles.evo}>{renderChain(chain)}</div>;
}

export default function PokemonDetail() {
  const { name } = useParams();
  const { addRecentlyViewed, addToCompare } = useApp();
  const [pokemon, setPokemon] = useState(null);
  const [species, setSpecies] = useState(null);
  const [evolution, setEvolution] = useState(null);
  const [weaknesses, setWeaknesses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [shiny, setShiny] = useState(false);
  const [tab, setTab] = useState('stats');

  useEffect(() => {
    setLoading(true);
    setError(null);
    setPokemon(null);
    setSpecies(null);
    setEvolution(null);
    setWeaknesses([]);

    getPokemonByName(name.toLowerCase())
      .then(async p => {
        setPokemon(p);
        addRecentlyViewed({ id: p.id, name: p.name, types: p.types });

        // Load species
        try {
          const s = await getSpecies(p.id);
          setSpecies(s);
          if (s.evolution_chain?.url) {
            const evo = await getEvolutionChain(s.evolution_chain.url);
            setEvolution(evo.chain);
          }
        } catch {}

        // Compute weaknesses
        try {
          const typeData = await Promise.all(p.types.map(t => getType(t.type.name)));
          const weak = new Set();
          const resist = new Set();
          const immune = new Set();
          typeData.forEach(t => {
            t.damage_relations.double_damage_from.forEach(d => weak.add(d.name));
            t.damage_relations.half_damage_from.forEach(d => resist.add(d.name));
            t.damage_relations.no_damage_from.forEach(d => immune.add(d.name));
          });
          // Remove cancelled weaknesses
          const finalWeak = [...weak].filter(w => !resist.has(w) && !immune.has(w));
          setWeaknesses(finalWeak);
        } catch {}

        setLoading(false);
      })
      .catch(e => { setError(e.message); setLoading(false); });
  }, [name]);

  if (loading) return <div className={styles.loadWrap}><PokeballLoader /></div>;
  if (error) return <ErrorMessage message={error} title={`Pokémon not found: ${name}`} />;
  if (!pokemon) return null;

  const primaryType = pokemon.types[0]?.type?.name;
  const typeColor = getTypeColor(primaryType);
  const artwork = shiny ? getPokemonShiny(pokemon.id) : getPokemonArtwork(pokemon.id);

  const flavorText = species?.flavor_text_entries
    ?.find(f => f.language.name === 'en')?.flavor_text
    .replace(/\f/g, ' ') || '';

  const genus = species?.genera?.find(g => g.language.name === 'en')?.genus || '';

  const TABS = [
    { id: 'stats', label: 'Stats' },
    { id: 'moves', label: 'Moves' },
    { id: 'evolution', label: 'Evolution' },
  ];

  return (
    <div className={styles.page}>
      {/* Background */}
      <div className={styles.heroBg} style={{ '--type-color': typeColor }} />

      <div className="container">
        {/* Nav */}
        <div className={styles.breadcrumb}>
          <Link to="/pokedex">← Pokédex</Link>
          {pokemon.id > 1 && (
            <Link to={`/pokemon/${pokemon.id - 1}`} className={styles.navBtn}>
              ‹ #{pokemon.id - 1}
            </Link>
          )}
          {pokemon.id < 1025 && (
            <Link to={`/pokemon/${pokemon.id + 1}`} className={styles.navBtn}>
              #{pokemon.id + 1} ›
            </Link>
          )}
        </div>

        <div className={styles.layout}>
          {/* Left: artwork */}
          <div className={styles.artSide}>
            <div className={styles.artCard} style={{ '--type-color': typeColor }}>
              <div className={styles.artBg} />
              <div className={styles.artActions}>
                <FavoriteButton pokemon={{ id: pokemon.id, name: pokemon.name, types: pokemon.types }} size="md" />
                <button
                  className={styles.shinyBtn}
                  onClick={() => setShiny(s => !s)}
                  aria-label="Toggle shiny"
                  title={shiny ? 'Show normal' : 'Show shiny'}
                >
                  ✨ {shiny ? 'Normal' : 'Shiny'}
                </button>
                <button
                  className={styles.compareBtn}
                  onClick={() => addToCompare({ id: pokemon.id, name: pokemon.name, types: pokemon.types })}
                  title="Add to compare"
                >
                  ⚖️ Compare
                </button>
              </div>
              <img
                src={artwork}
                alt={pokemon.name}
                className={styles.artwork}
                key={artwork}
              />
              <div className={styles.spriteRow}>
                {[
                  pokemon.sprites.front_default,
                  pokemon.sprites.back_default,
                  pokemon.sprites.front_shiny,
                  pokemon.sprites.back_shiny,
                ].filter(Boolean).map((src, i) => (
                  <img key={i} src={src} alt={`${pokemon.name} sprite ${i}`} className={styles.sprite} />
                ))}
              </div>
            </div>
          </div>

          {/* Right: info */}
          <div className={styles.infoSide}>
            <p className={styles.id}>{formatPokemonId(pokemon.id)}</p>
            <h1 className={styles.name}>{capitalizeFirst(pokemon.name)}</h1>
            {genus && <p className={styles.genus}>{genus}</p>}

            <div className={styles.types}>
              {pokemon.types.map((t, i) => (
                <Link key={i} to={`/types/${t.type.name}`}>
                  <TypeBadge type={t.type.name} size="lg" />
                </Link>
              ))}
            </div>

            {flavorText && <p className={styles.flavor}>{flavorText}</p>}

            {/* Basic stats */}
            <div className={styles.basicStats}>
              {[
                { label: 'Height', value: formatHeight(pokemon.height) },
                { label: 'Weight', value: formatWeight(pokemon.weight) },
                { label: 'Base Exp', value: pokemon.base_experience || '—' },
                { label: 'Base Happiness', value: species?.base_happiness ?? '—' },
                { label: 'Capture Rate', value: species?.capture_rate ?? '—' },
                { label: 'Generation', value: species?.generation?.name?.replace('generation-', 'Gen ').toUpperCase() || '—' },
              ].map(({ label, value }) => (
                <div key={label} className={styles.basicStat}>
                  <span>{label}</span>
                  <strong>{value}</strong>
                </div>
              ))}
            </div>

            {/* Abilities */}
            <div className={styles.section}>
              <h3 className={styles.sectionTitle}>Abilities</h3>
              <div className={styles.abilities}>
                {pokemon.abilities.map((a, i) => (
                  <Link key={i} to={`/abilities/${a.ability.name}`} className={`${styles.ability} ${a.is_hidden ? styles.hidden : ''}`}>
                    <span>{capitalizeFirst(a.ability.name)}</span>
                    {a.is_hidden && <span className={styles.hiddenLabel}>Hidden</span>}
                  </Link>
                ))}
              </div>
            </div>

            {/* Weaknesses */}
            {weaknesses.length > 0 && (
              <div className={styles.section}>
                <h3 className={styles.sectionTitle}>Weaknesses</h3>
                <div className={styles.types}>
                  {weaknesses.map(w => (
                    <Link key={w} to={`/types/${w}`}>
                      <TypeBadge type={w} size="md" />
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Tabs */}
        <div className={styles.tabs}>
          <div className={styles.tabList} role="tablist">
            {TABS.map(t => (
              <button
                key={t.id}
                role="tab"
                aria-selected={tab === t.id}
                className={`${styles.tab} ${tab === t.id ? styles.tabActive : ''}`}
                onClick={() => setTab(t.id)}
              >
                {t.label}
              </button>
            ))}
          </div>

          <div className={styles.tabContent}>
            {tab === 'stats' && (
              <div className={styles.statsPanel}>
                <div className={styles.statBars}>
                  {pokemon.stats.map(s => (
                    <StatBar key={s.stat.name} name={s.stat.name} value={s.base_stat} />
                  ))}
                  <div className={styles.totalStat}>
                    <span>TOTAL</span>
                    <strong>{pokemon.stats.reduce((sum, s) => sum + s.base_stat, 0)}</strong>
                  </div>
                </div>
                <div className={styles.heldItems}>
                  <h3 className={styles.sectionTitle}>Held Items</h3>
                  {pokemon.held_items.length > 0 ? (
                    <div className={styles.items}>
                      {pokemon.held_items.map((item, i) => (
                        <span key={i} className={styles.item}>{capitalizeFirst(item.item.name)}</span>
                      ))}
                    </div>
                  ) : <p className={styles.none}>No held items in the wild</p>}
                </div>
              </div>
            )}

            {tab === 'moves' && (
              <div className={styles.movesPanel}>
                <div className={styles.movesList}>
                  {pokemon.moves.slice(0, 60).map((m, i) => (
                    <span key={i} className={styles.move}>{capitalizeFirst(m.move.name)}</span>
                  ))}
                </div>
              </div>
            )}

            {tab === 'evolution' && (
              <div className={styles.evoPanel}>
                {evolution ? <EvolutionChain chain={evolution} /> : (
                  <p className={styles.none}>No evolution data available</p>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
