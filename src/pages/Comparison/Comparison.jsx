
import { useState, useEffect } from 'react';
import styles from './Comparison.module.css';
import { getPokemonByName, getAllPokemonList } from '../../services/api';
import { useDebounce } from '../../hooks/useDebounce';
import { getOfficialArtwork, capitalize, getTypeColor, STAT_COLORS, STAT_MAX } from '../../utils/helpers';
import { TypeBadge } from '../../components/TypeBadge/TypeBadge';
import { EmptyState } from '../../components/EmptyState/EmptyState';

function PokemonSelector({ label, selected, onSelect }) {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [allPokemon, setAllPokemon] = useState([]);
  const debounced = useDebounce(query, 300);

  useEffect(() => { getAllPokemonList().then(d => setAllPokemon(d.results)).catch(() => {}); }, []);

  useEffect(() => {
    if (!debounced) { setResults([]); return; }
    setResults(allPokemon.filter(p => p.name.includes(debounced.toLowerCase())).slice(0, 6));
  }, [debounced, allPokemon]);

  const handleSelect = async (name) => {
    const p = await getPokemonByName(name).catch(() => null);
    if (p) { onSelect(p); setQuery(''); setResults([]); }
  };

  return (
    <div className={styles.selector}>
      <label className={styles.selectorLabel}>{label}</label>
      {selected ? (
        <div className={styles.selectedPokemon} style={{ '--type-color': getTypeColor(selected.types[0].type.name).bg }}>
          <div className={styles.selBg} />
          <button className={styles.clearBtn} onClick={() => onSelect(null)}>✕</button>
          <img src={getOfficialArtwork(selected.id)} alt={capitalize(selected.name)} className={styles.selImg} />
          <div className={styles.selName}>{capitalize(selected.name)}</div>
          <div className={styles.selTypes}>
            {selected.types.map(t => <TypeBadge key={t.type.name} type={t.type.name} />)}
          </div>
        </div>
      ) : (
        <div className={styles.inputWrap}>
          <input
            className={styles.input}
            value={query}
            onChange={e => setQuery(e.target.value)}
            placeholder="Search Pokémon…"
          />
          {results.length > 0 && (
            <ul className={styles.dropdown}>
              {results.map(r => (
                <li key={r.name} className={styles.dropItem} onClick={() => handleSelect(r.name)}>
                  {capitalize(r.name)}
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  );
}

export default function Comparison() {
  const [pokemon1, setPokemon1] = useState(null);
  const [pokemon2, setPokemon2] = useState(null);

  const getStats = (p) => p?.stats?.reduce((acc, s) => ({ ...acc, [s.stat.name]: s.base_stat }), {}) || {};
  const stats1 = getStats(pokemon1);
  const stats2 = getStats(pokemon2);
  const statNames = pokemon1?.stats?.map(s => s.stat.name) || [];

  return (
    <div className={styles.page}>
      <div className="container">
        <h1 className={styles.title}>Compare Pokémon</h1>
        <p className={styles.subtitle}>Select two Pokémon to compare their stats side by side</p>

        <div className={styles.selectors}>
          <PokemonSelector label="Pokémon 1" selected={pokemon1} onSelect={setPokemon1} />
          <div className={styles.vsCircle}>VS</div>
          <PokemonSelector label="Pokémon 2" selected={pokemon2} onSelect={setPokemon2} />
        </div>

        {(!pokemon1 || !pokemon2) && (
          <EmptyState title="Select two Pokémon to compare" icon="⚖️" description="Use the search above to pick Pokémon and see their stats" />
        )}

        {pokemon1 && pokemon2 && (
          <div className={styles.compareSection}>
            <div className={styles.statsCompare}>
              <div className={styles.statsLeft}>
                {statNames.map(s => {
                  const info = STAT_COLORS[s] || {};
                  const v1 = stats1[s] || 0;
                  const pct = (v1 / STAT_MAX) * 100;
                  const isHigher = v1 > (stats2[s] || 0);
                  return (
                    <div key={s} className={styles.statRowLeft}>
                      <span className={`${styles.statVal} ${isHigher ? styles.winner : ''}`}>{v1}</span>
                      <div className={styles.statTrack}>
                        <div className={styles.statFill} style={{ width: `${pct}%`, background: info.color || '#68A090' }} />
                      </div>
                      <span className={styles.statName}>{info.label || capitalize(s)}</span>
                    </div>
                  );
                })}
              </div>
              <div className={styles.statsRight}>
                {statNames.map(s => {
                  const info = STAT_COLORS[s] || {};
                  const v2 = stats2[s] || 0;
                  const pct = (v2 / STAT_MAX) * 100;
                  const isHigher = v2 > (stats1[s] || 0);
                  return (
                    <div key={s} className={styles.statRowRight}>
                      <span className={styles.statName}>{info.label || capitalize(s)}</span>
                      <div className={styles.statTrack}>
                        <div className={styles.statFill} style={{ width: `${pct}%`, background: info.color || '#68A090' }} />
                      </div>
                      <span className={`${styles.statVal} ${isHigher ? styles.winner : ''}`}>{v2}</span>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className={styles.detailsRow}>
              {[pokemon1, pokemon2].map((p, i) => (
                <div key={p.id} className={styles.detailCard}>
                  <div className={styles.detailRow}>
                    <span>Height</span>
                    <strong>{(p.height/10).toFixed(1)} m</strong>
                  </div>
                  <div className={styles.detailRow}>
                    <span>Weight</span>
                    <strong>{(p.weight/10).toFixed(1)} kg</strong>
                  </div>
                  <div className={styles.detailRow}>
                    <span>Base Exp</span>
                    <strong>{p.base_experience ?? '—'}</strong>
                  </div>
                  <div className={styles.detailRow}>
                    <span>Abilities</span>
                    <strong>{p.abilities.map(a => capitalize(a.ability.name)).join(', ')}</strong>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
