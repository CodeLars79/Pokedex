
import { useState } from 'react';
import { Link } from 'react-router-dom';
import styles from './Favorites.module.css';
import { useFavorites } from '../../hooks/useFavorites';
import { getOfficialArtwork, capitalize, getTypeColor } from '../../utils/helpers';
import { TypeBadge } from '../../components/TypeBadge/TypeBadge';
import { EmptyState } from '../../components/EmptyState/EmptyState';
import { FavoriteButton } from '../../components/FavoriteButton/FavoriteButton';

export default function Favorites() {
  const { favorites } = useFavorites();
  const [search, setSearch] = useState('');
  const [sort, setSort] = useState('default');

  let displayed = favorites.filter(p => p.name.includes(search.toLowerCase()));
  if (sort === 'name') displayed = [...displayed].sort((a,b) => a.name.localeCompare(b.name));
  if (sort === 'id') displayed = [...displayed].sort((a,b) => a.id - b.id);

  return (
    <div className={styles.page}>
      <div className="container">
        <div className={styles.header}>
          <div>
            <h1 className={styles.title}>Favorites</h1>
            <p className={styles.subtitle}>{favorites.length} saved Pokémon</p>
          </div>
        </div>

        {favorites.length === 0 ? (
          <EmptyState
            title="No favorites yet"
            description="Tap the heart icon on any Pokémon to save it here."
            icon="💔"
            action={<Link to="/pokedex" style={{ padding:'10px 24px', background:'var(--poke-red)', color:'white', borderRadius:'999px', fontWeight:700, fontSize:'0.9rem' }}>Browse Pokédex</Link>}
          />
        ) : (
          <>
            <div className={styles.controls}>
              <input
                className={styles.search}
                value={search}
                onChange={e => setSearch(e.target.value)}
                placeholder="Search favorites…"
              />
              <select className={styles.select} value={sort} onChange={e => setSort(e.target.value)}>
                <option value="default">Default</option>
                <option value="name">Name</option>
                <option value="id">Number</option>
              </select>
            </div>
            <div className={styles.grid}>
              {displayed.map(p => {
                const colors = getTypeColor(p.types?.[0] || 'normal');
                return (
                  <Link key={p.id} to={`/pokemon/${p.name}`} className={styles.card} style={{ '--type-gradient': colors.gradient }}>
                    <div className={styles.cardBg} />
                    <div className={styles.favBtn}><FavoriteButton pokemon={p} size="sm" /></div>
                    <img src={getOfficialArtwork(p.id)} alt={capitalize(p.name)} className={styles.img} />
                    <h3 className={styles.name}>{capitalize(p.name)}</h3>
                    <div className={styles.types}>
                      {p.types?.map(t => <TypeBadge key={t} type={t} size="sm" />)}
                    </div>
                  </Link>
                );
              })}
            </div>
            {displayed.length === 0 && <EmptyState title="No results" description={`No favorites match "${search}"`} icon="🔍" />}
          </>
        )}
      </div>
    </div>
  );
}
