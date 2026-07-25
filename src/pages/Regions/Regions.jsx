
import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import styles from './Regions.module.css';
import { getRegions } from '../../services/api';
import { capitalize } from '../../utils/helpers';
import { LoadingSkeleton } from '../../components/LoadingSkeleton/LoadingSkeleton';

const REGION_INFO = {
  kanto:   { gen: 'Gen I',   games: 'Red, Blue, Yellow', desc: 'The original region where Pokémon adventures began.' },
  johto:   { gen: 'Gen II',  games: 'Gold, Silver, Crystal', desc: 'A mountainous region west of Kanto.' },
  hoenn:   { gen: 'Gen III', games: 'Ruby, Sapphire, Emerald', desc: 'A tropical region with vast oceans.' },
  sinnoh:  { gen: 'Gen IV',  games: 'Diamond, Pearl, Platinum', desc: 'A snowy northern region with Mt. Coronet.' },
  unova:   { gen: 'Gen V',   games: 'Black, White, B2, W2', desc: 'A metropolitan region inspired by New York.' },
  kalos:   { gen: 'Gen VI',  games: 'X, Y', desc: 'A beautiful region inspired by France.' },
  alola:   { gen: 'Gen VII', games: 'Sun, Moon, US, UM', desc: 'A tropical island paradise.' },
  galar:   { gen: 'Gen VIII',games: 'Sword, Shield', desc: 'A UK-inspired region with giant Pokémon.' },
  paldea:  { gen: 'Gen IX',  games: 'Scarlet, Violet', desc: 'An open-world region inspired by Spain.' },
};

const REGION_EMOJIS = { kanto: '🌸', johto: '🏔️', hoenn: '🌊', sinnoh: '❄️', unova: '🏙️', kalos: '🗼', alola: '🌺', galar: '⚔️', paldea: '🌞' };

export default function Regions() {
  const [regions, setRegions] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getRegions().then(d => setRegions(d.results)).catch(() => {}).finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="container" style={{padding:'60px 0'}}><LoadingSkeleton count={9} /></div>;

  return (
    <div className={styles.page}>
      <div className="container">
        <h1 className={styles.title}>Regions</h1>
        <p className={styles.subtitle}>Explore the many regions of the Pokémon world</p>
        <div className={styles.grid}>
          {regions.map(r => {
            const info = REGION_INFO[r.name] || {};
            return (
              <Link key={r.name} to={`/regions/${r.name}`} className={styles.card}>
                <span className={styles.emoji}>{REGION_EMOJIS[r.name] || '🌍'}</span>
                <div>
                  <div className={styles.regionName}>{capitalize(r.name)}</div>
                  {info.gen && <div className={styles.gen}>{info.gen} · {info.games}</div>}
                  {info.desc && <p className={styles.desc}>{info.desc}</p>}
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}
