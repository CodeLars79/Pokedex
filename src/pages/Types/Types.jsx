
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import styles from './Types.module.css';
import { getTypes, getType } from '../../services/api';
import { getTypeColor, capitalize } from '../../utils/helpers';
import { LoadingSkeleton } from '../../components/LoadingSkeleton/LoadingSkeleton';
import { ErrorMessage } from '../../components/ErrorMessage/ErrorMessage';

export default function Types() {
  const [types, setTypes] = useState([]);
  const [typesData, setTypesData] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function load() {
      try {
        const data = await getTypes();
        const filtered = data.results.filter(t => !['unknown','shadow'].includes(t.name));
        setTypes(filtered);
        // Load count for each type
        const details = await Promise.all(filtered.map(t => getType(t.name)));
        const map = {};
        details.forEach(d => { map[d.name] = d; });
        setTypesData(map);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  if (loading) return <div className="container" style={{padding:'60px 0'}}><LoadingSkeleton count={18} /></div>;
  if (error) return <ErrorMessage message={error} />;

  return (
    <div className={styles.page}>
      <div className="container">
        <h1 className={styles.title}>Pokémon Types</h1>
        <p className={styles.subtitle}>Explore all {types.length} types, their strengths, weaknesses, and Pokémon</p>
        <div className={styles.grid}>
          {types.map(t => {
            const color = getTypeColor(t.name);
            const detail = typesData[t.name];
            const count = detail?.pokemon?.length || 0;
            return (
              <Link key={t.name} to={`/types/${t.name}`} className={styles.card} style={{ background: color.gradient }}>
                <span className={styles.typeLabel}>{capitalize(t.name)}</span>
                {count > 0 && <span className={styles.count}>{count} Pokémon</span>}
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}
