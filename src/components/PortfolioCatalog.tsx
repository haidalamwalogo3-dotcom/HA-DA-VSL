import { useEffect, useState } from 'react';
import { collection, getDocs, limit, orderBy, query } from 'firebase/firestore';
import { ArrowUpRight, X } from 'lucide-react';
import { BUNDLED_PORTFOLIO, CATEGORY_LABELS } from '../lib/catalog';
import { db, handleFirestoreError, OperationType } from '../lib/firebase';
import { PortfolioProject, ServiceCategory } from '../lib/types';
import { SafeImage } from './SafeImage';

interface PortfolioCatalogProps {
  onOrderSimilar: (category: ServiceCategory, referenceTitle: string) => void;
  refreshKey?: number;
}

type FilterOption = 'all' | ServiceCategory;

const FILTERS: { value: FilterOption; label: string }[] = [
  { value: 'all', label: 'Tous' },
  { value: 'affiches', label: 'Affiches & cartes' },
  { value: 'web', label: 'Sites web' },
  { value: 'video', label: 'Montage' },
  { value: 'clips', label: 'Clips' },
];

export function PortfolioCatalog({ onOrderSimilar, refreshKey = 0 }: PortfolioCatalogProps) {
  const [filter, setFilter] = useState<FilterOption>('all');
  const [projects, setProjects] = useState<PortfolioProject[]>(BUNDLED_PORTFOLIO);
  const [selected, setSelected] = useState<PortfolioProject | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    async function loadProjects() {
      setLoading(true);
      try {
        const q = query(
          collection(db, 'projects'),
          orderBy('createdAt', 'desc'),
          limit(24),
        );
        const snap = await getDocs(q);
        if (!active) return;
        const remote = snap.docs.map((d) => ({
          id: d.id,
          ...(d.data() as Omit<PortfolioProject, 'id'>),
        }));
        setProjects(remote.length > 0 ? [...remote, ...BUNDLED_PORTFOLIO] : BUNDLED_PORTFOLIO);
      } catch (err) {
        if (!active) return;
        try {
          handleFirestoreError(err, OperationType.LIST, 'projects');
        } catch (wrapped) {
          console.error(wrapped);
        }
        setProjects(BUNDLED_PORTFOLIO);
      } finally {
        if (active) setLoading(false);
      }
    }
    void loadProjects();
    return () => {
      active = false;
    };
  }, [refreshKey]);

  const visible =
    filter === 'all' ? projects : projects.filter((item) => item.category === filter);

  return (
    <section id="catalogue" className="relative overflow-hidden py-20 md:py-24 bg-[#061A5E] text-white">
      <div className="absolute inset-0 haida-grid-dark pointer-events-none" aria-hidden="true" />
      <div
        className="absolute top-0 left-1/3 w-[520px] h-[300px] rounded-full bg-[#0B43CC]/30 blur-3xl pointer-events-none"
        aria-hidden="true"
      />
      <div className="relative max-w-[1200px] mx-auto px-5 md:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div>
            <p className="text-xs font-semibold text-[#F7C600] mb-3 tracking-wide">
              Catalogue de nos réalisations
            </p>
            <h2
              className="font-display text-3xl md:text-4xl font-bold tracking-tight text-white"
              style={{ textWrap: 'balance' }}
            >
              Projets livrés et résultats mesurés
            </h2>
            <div className="w-16 h-1 haida-accent-bar mt-4" aria-hidden="true" />
          </div>

          <div
            role="tablist"
            aria-label="Filtrer les réalisations"
            className="flex flex-wrap items-center gap-1 p-1 bg-white/10 border border-white/15 backdrop-blur-sm"
          >
            {FILTERS.map((opt) => (
              <button
                key={opt.value}
                type="button"
                role="tab"
                aria-selected={filter === opt.value}
                onClick={() => setFilter(opt.value)}
                className={`px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  filter === opt.value
                    ? 'bg-[#F7C600] text-[#061A5E]'
                    : 'text-blue-100 hover:text-white'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3].map((n) => (
              <div key={n} className="bg-white/5 h-80 animate-pulse" />
            ))}
          </div>
        ) : visible.length === 0 ? (
          <div className="border border-white/15 p-10 text-center text-sm text-blue-100">
            Aucune réalisation enregistrée dans cette catégorie pour le moment.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {visible.map((project, index) => (
              <button
                key={project.id}
                type="button"
                onClick={() => setSelected(project)}
                className={`text-left group cursor-pointer flex flex-col justify-between bg-[#09206E]/70 border border-white/12 hover:border-[#F7C600]/55 hover:-translate-y-0.5 transition-all duration-200 overflow-hidden ${
                  index === 0 && filter === 'all' ? 'md:col-span-2 lg:col-span-2' : ''
                }`}
              >
                <div>
                  <div
                    className={`w-full overflow-hidden bg-[#041242] ${
                      index === 0 && filter === 'all' ? 'aspect-[16/9]' : 'aspect-[4/3]'
                    }`}
                  >
                    <SafeImage
                      src={project.imageUrl}
                      alt={project.title}
                      className={`w-full h-full transition-transform duration-300 group-hover:scale-[1.03] ${
                        project.imageFit === 'contain'
                          ? 'object-contain'
                          : 'object-cover object-top'
                      }`}
                    />
                  </div>
                  <div className="p-5 pb-0">
                    <div className="flex items-center gap-2 text-xs text-blue-200/75">
                      <span>{CATEGORY_LABELS[project.category]}</span>
                      <span aria-hidden="true">·</span>
                      <span>{project.client}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono tabular-nums">{project.year}</span>
                    </div>
                    <h3 className="mt-2 font-display text-lg md:text-xl font-semibold tracking-tight text-white group-hover:text-[#F7C600] transition-colors leading-snug">
                      {project.title}
                    </h3>
                    <p className="mt-2 text-sm text-blue-100/80 leading-relaxed line-clamp-2">
                      {project.summary}
                    </p>
                  </div>
                </div>

                <div className="mx-5 mt-5 mb-5 pt-4 border-t border-white/15 flex items-center justify-between gap-4 text-xs">
                  <span className="text-white font-medium line-clamp-1">{project.outcome}</span>
                  <span className="inline-flex items-center gap-1 text-[#F7C600] group-hover:text-white transition-colors whitespace-nowrap shrink-0 font-semibold">
                    Détails
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </button>
            ))}
          </div>
        )}
      </div>

      {selected && (
        <div
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          onClick={() => setSelected(null)}
        >
          <div
            className="bg-white text-[#061A5E] w-full max-w-2xl max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="aspect-[16/9] w-full overflow-hidden bg-[#061A5E] relative">
              <SafeImage
                src={selected.imageUrl}
                alt={selected.title}
                className={`w-full h-full ${
                  selected.imageFit === 'contain'
                    ? 'object-contain'
                    : 'object-cover object-top'
                }`}
              />
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Fermer la fiche"
                className="absolute top-4 right-4 p-2 bg-[#061A5E]/90 text-white hover:bg-[#0B43CC] transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-7 md:p-8">
              <div className="flex items-center gap-2 text-xs text-[#061A5E]/55">
                <span>{CATEGORY_LABELS[selected.category]}</span>
                <span aria-hidden="true">·</span>
                <span>{selected.client}</span>
                <span aria-hidden="true">·</span>
                <span className="font-mono tabular-nums">{selected.year}</span>
              </div>

              <h3
                id="project-modal-title"
                className="mt-2 font-display text-2xl md:text-3xl font-bold tracking-tight text-[#061A5E]"
              >
                {selected.title}
              </h3>

              <p className="mt-4 text-sm text-[#061A5E]/75 leading-relaxed">
                {selected.summary}
              </p>

              <div className="mt-6 py-4 border-y border-[#061A5E]/15">
                <p className="text-xs text-[#061A5E]/55 mb-1">Résultat mesuré</p>
                <p className="text-sm font-semibold text-[#061A5E]">{selected.outcome}</p>
              </div>

              <div className="mt-6">
                <p className="text-xs font-medium text-[#061A5E]/55 mb-2">Livrables inclus</p>
                <ul className="space-y-1.5 text-sm text-[#061A5E]/80">
                  {selected.deliverables.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <span className="text-[#F27D16] font-bold">—</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => {
                    const cat = selected.category;
                    const title = selected.title;
                    setSelected(null);
                    onOrderSimilar(cat, title);
                  }}
                  className="px-6 py-3 text-sm font-bold bg-[#0B43CC] text-white hover:bg-[#061A5E] transition-colors cursor-pointer"
                >
                  Commander un projet similaire
                </button>
                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  className="px-5 py-3 text-sm font-medium border border-[#061A5E]/25 text-[#061A5E] hover:border-[#061A5E] transition-colors cursor-pointer"
                >
                  Fermer
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
