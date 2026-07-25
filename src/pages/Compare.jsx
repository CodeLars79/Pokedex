import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getPokemonByName } from '../services/api';
import { useApp } from '../context/AppContext';
import { getPokemonArtwork, capitalizeFirst, formatPokemonId, getTypeColor, formatHeight, formatWeight } from '../utils/pokemonUtils';
import TypeBadge from '../components/ui/TypeBadge';
import StatBar from '../components/ui/StatBar';
import { PokeballLoader } from '../components/ui/LoadingSkeleton';
import SearchBar from '../components/ui/SearchBar';
import styles from './Compare.module.css';

function PokemonSlot({ pokemon, onRemove, onLoad }) {
  const [input, setInput] = useState('');

  const handleLoad = async (name) => {
    if (!name.trim()) return;
    try {
      const p = await getPokemonByName(name.toLowerCase().trim());
      onLoad(p);
    } catch {
      alert(`Pokémon "${name}" not found`);
    }
  };

  if (!pokemon) {
    return (
      <div className={styles.emptySlot}>
        <div className={styles.emptyIcon}>+</div>
        <p>Select a Pokémon to compare</p>
        <div className={styles.slotSearch}>
          <SearchBar
            placeholder="Search Pokémon..."
            onSearch={(name) => handleLoad(name)}
          />
        </div>
      </div>
    );
  }

  const primaryType = pokemon.types[0]?.type?.name;
  const typeColor = getTypeColor(primaryType);

  return (
    <div className={styles.slot} style={{ '--type-color': typeColor }}>
      <div className={styles.slotBg} />
      <button className={styles.removeBtn} onClick={onRemove} aria-label="Remove">✕</button>
      <div className={styles.slotHeader}>
        <img src={getPokemonArtwork(pokemon.id)} alt={pokemon.name} className={styles.slotImg} />
        <div>
          <p className={styles.slotId}>{formatPokemonId(pokemon.id)}</p>
          <h2 className={styles.slotName}>{capitalizeFirst(pokemon.name)}</h2>
          <div className={styles.slotTypes}>
            {pokemon.types.map((t, i) => <TypeBadge key={i} type={t.type.name} size="sm" />)}
          </div>
        </div>
      </div>
      <div className={styles.slotBasic}>
        <div><span>Height</span><strong>{formatHeight(pokemon.height)}</strong></div>
        <div><span>Weight</span><strong>{formatWeight(pokemon.weight)}</strong></div>
        <div><span>Base Exp</span><strong>{pokemon.base_experience || '—'}</strong></div>
      </div>
      <Link to={`/pokemon/${pokemon.name}`} className={styles.viewLink}>View Details →</Link>
    </div>
  );
}

export default function Compare() {
  const { compareList, addToCompare, removeFromCompare } = useApp();
  const [pokemon, setPokemon] = useState([null, null]);

  // Sync from context
  useEffect(() => {
    const loadAll = async () => {
      const loaded = await Promise.all(
        compareList.map(p => getPokemonByName(p.name))
      );
      setPokemon([loaded[0] || null, loaded[1] || null]);
    };
    if (compareList.length) loadAll().catch(() => {});
    else setPokemon([null, null]);
  }, [compareList]);

  const setSlot = (idx, p) => {
    setPokemon(prev => {
      const next = [...prev];
      next[idx] = p;
      return next;
    });
    if (p) addToCompare({ id: p.id, name: p.name, types: p.types });
  };

  const removeSlot = (idx) => {
    if (pokemon[idx]) removeFromCompare(pokemon[idx].id);
    setPokemon(prev => { const n=[...prev]; n[idx]=null; return n; });
  };

  const STAT_NAMES = ['hp', 'attack', 'defense', 'special-attack', 'special-defense', 'speed'];

  const getStat = (p, statName) =>
    p?.stats?.find(s => s.stat.name === statName)?.base_stat || 0;

  return (
    <div className={styles.page}>
      <div className="container">
        <h1 className={styles.title}>Compare Pokémon</h1>
        <p className={styles.subtitle}>Compare stats, types, and attributes side-by-side</p>

        <div className={styles.slots}>
          <PokemonSlot pokemon={pokemon[0]} onLoad={p => setSlot(0, p)} onRemove={() => removeSlot(0)} />
          <div className={styles.vsDiv}>
            <span>VS</span>
          </div>
          <PokemonSlot pokemon={pokemon[1]} onLoad={p => setSlot(1, p)} onRemove={() => removeSlot(1)} />
        </div>

        {pokemon[0] && pokemon[1] && (
          <div className={styles.comparison}>
            <h2 className={styles.compTitle}>Stat Comparison</h2>
            <div className={styles.compTable}>
              <div className={styles.compHeader}>
                <div className={styles.compName}>{capitalizeFirst(pokemon[0].name)}</div>
                <div className={styles.compStat}>Stat</div>
                <div className={styles.compName}>{capitalizeFirst(pokemon[1].name)}</div>
              </div>
              {STAT_NAMES.map(stat => {
                const v0 = getStat(pokemon[0], stat);
                const v1 = getStat(pokemon[1], stat);
                const winner = v0 > v1 ? 0 : v1 > v0 ? 1 : -1;
                return (
                  <div key={stat} className={styles.compRow}>
                    <div className={`${styles.compVal} ${winner === 0 ? styles.winner : ''}`}>{v0}</div>
                    <div className={styles.compStatName}>{stat.replace('-', ' ').toUpperCase()}</div>
                    <div className={`${styles.compVal} ${winner === 1 ? styles.winner : ''}`}>{v1}</div>
                  </div>
                );
              })}
              <div className={styles.compRow}>
                <div className={`${styles.compVal} ${styles.total} ${pokemon[0].stats.reduce((s,x)=>s+x.base_stat,0) > pokemon[1].stats.reduce((s,x)=>s+x.base_stat,0) ? styles.winner : ''}`}>
                  {pokemon[0].stats.reduce((s,x)=>s+x.base_stat,0)}
                </div>
                <div className={styles.compStatName}>TOTAL</div>
                <div className={`${styles.compVal} ${styles.total} ${pokemon[1].stats.reduce((s,x)=>s+x.base_stat,0) > pokemon[0].stats.reduce((s,x)=>s+x.base_stat,0) ? styles.winner : ''}`}>
                  {pokemon[1].stats.reduce((s,x)=>s+x.base_stat,0)}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
