import { useState, useEffect } from 'react';
import { getPokemonByName, getSpecies, getEvolutionChain } from '../services/api';

export function usePokemon(nameOrId) {
  const [pokemon, setPokemon] = useState(null);
  const [species, setSpecies] = useState(null);
  const [evolutionChain, setEvolutionChain] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!nameOrId) return;
    let cancelled = false;
    async function load() {
      setLoading(true);
      setError(null);
      try {
        const poke = await getPokemonByName(nameOrId);
        if (cancelled) return;
        setPokemon(poke);
        try {
          const sp = await getSpecies(poke.id);
          if (cancelled) return;
          setSpecies(sp);
          if (sp.evolution_chain?.url) {
            const evo = await getEvolutionChain(sp.evolution_chain.url);
            if (!cancelled) setEvolutionChain(evo);
          }
        } catch {}
      } catch (err) {
        if (!cancelled) setError(err.message);
      } finally {
        if (!cancelled) setLoading(false);
      }
    }
    load();
    return () => { cancelled = true; };
  }, [nameOrId]);

  return { pokemon, species, evolutionChain, loading, error };
}
