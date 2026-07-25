
import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import styles from './EvolutionChain.module.css';
import { getPokemonByName } from '../../services/api';
import { capitalize, getOfficialArtwork } from '../../utils/helpers';

function extractChain(chain) {
  const result = [];
  let current = chain;
  while (current) {
    result.push({
      name: current.species.name,
      min_level: current.evolution_details?.[0]?.min_level,
      trigger: current.evolution_details?.[0]?.trigger?.name,
      item: current.evolution_details?.[0]?.item?.name,
    });
    current = current.evolves_to?.[0];
  }
  return result;
}

export function EvolutionChain({ chain }) {
  const [evolutions, setEvolutions] = useState([]);

  useEffect(() => {
    if (!chain) return;
    const stages = extractChain(chain.chain);
    Promise.all(stages.map(s => getPokemonByName(s.name).catch(() => null)))
      .then(pokemons => {
        setEvolutions(stages.map((s, i) => ({ ...s, pokemon: pokemons[i] })));
      });
  }, [chain]);

  if (!evolutions.length) return null;

  return (
    <div className={styles.chain}>
      {evolutions.map((evo, i) => (
        <div key={evo.name} className={styles.stageWrap}>
          {i > 0 && (
            <div className={styles.arrow}>
              <span className={styles.arrowIcon}>→</span>
              {evo.min_level && <span className={styles.evoDetail}>Lv. {evo.min_level}</span>}
              {evo.item && <span className={styles.evoDetail}>{capitalize(evo.item)}</span>}
            </div>
          )}
          <Link to={`/pokemon/${evo.name}`} className={styles.stage}>
            {evo.pokemon && (
              <img
                src={getOfficialArtwork(evo.pokemon.id)}
                alt={capitalize(evo.name)}
                className={styles.img}
                width={80}
                height={80}
              />
            )}
            <span className={styles.name}>{capitalize(evo.name)}</span>
          </Link>
        </div>
      ))}
    </div>
  );
}
