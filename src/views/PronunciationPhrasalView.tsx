import { useMemo, useState } from 'react';
import { Headphones, Search, Shuffle } from 'lucide-react';
import { AudioButtons } from '../components/AudioButtons';
import {
  IRREGULAR_VERBS,
  PHRASAL_VERBS,
  SOUND_GUIDES,
  type PhrasalVerbItem,
} from '../lib/pronunciationData';
import { playSfx, speakEnglish } from '../lib/audio';

interface PronunciationPhrasalViewProps {
  showIpa: boolean;
  soundEnabled: boolean;
}

type SubTab = 'sons' | 'phrasal' | 'irregulares';
type PhrasalCategory = 'Todos' | PhrasalVerbItem['category'];

const PAIR_QUIZ_ITEMS = SOUND_GUIDES.flatMap((g) =>
  g.pairs.map((p) => ({
    guideTitle: g.title,
    wordA: p.wordA,
    ipaA: p.ipaA,
    ptA: p.ptA,
    wordB: p.wordB,
    ipaB: p.ipaB,
    ptB: p.ptB,
  }))
);

export function PronunciationPhrasalView({
  showIpa,
  soundEnabled,
}: PronunciationPhrasalViewProps) {
  const [tab, setTab] = useState<SubTab>('sons');
  const [query, setQuery] = useState('');
  const [phrasalCat, setPhrasalCat] = useState<PhrasalCategory>('Todos');

  // Minimal-pair listening trainer
  const [quizIdx, setQuizIdx] = useState(0);
  const [quizTarget, setQuizTarget] = useState<'A' | 'B'>('A');
  const [quizChoice, setQuizChoice] = useState<'A' | 'B' | null>(null);

  const currentPair = PAIR_QUIZ_ITEMS[quizIdx % PAIR_QUIZ_ITEMS.length];

  const handlePlayQuizTarget = () => {
    const word = quizTarget === 'A' ? currentPair.wordA : currentPair.wordB;
    speakEnglish(word, 0.92);
  };

  const handleAnswerPair = (pick: 'A' | 'B') => {
    if (quizChoice) return;
    setQuizChoice(pick);
    playSfx(pick === quizTarget ? 'correct' : 'wrong', soundEnabled);
  };

  const handleNextPair = () => {
    const nextIdx = (quizIdx + 1) % PAIR_QUIZ_ITEMS.length;
    const nextTarget: 'A' | 'B' = Math.random() < 0.5 ? 'A' : 'B';
    setQuizIdx(nextIdx);
    setQuizTarget(nextTarget);
    setQuizChoice(null);
    const nextItem = PAIR_QUIZ_ITEMS[nextIdx];
    speakEnglish(nextTarget === 'A' ? nextItem.wordA : nextItem.wordB, 0.92);
  };

  const filteredPhrasals = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PHRASAL_VERBS.filter((p) => {
      if (phrasalCat !== 'Todos' && p.category !== phrasalCat) return false;
      if (!q) return true;
      return (
        p.verb.toLowerCase().includes(q) ||
        p.pt.toLowerCase().includes(q) ||
        p.example.toLowerCase().includes(q)
      );
    });
  }, [query, phrasalCat]);

  const filteredIrregulars = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return IRREGULAR_VERBS;
    return IRREGULAR_VERBS.filter(
      (v) =>
        v.base.toLowerCase().includes(q) ||
        v.past.toLowerCase().includes(q) ||
        v.participle.toLowerCase().includes(q) ||
        v.pt.toLowerCase().includes(q)
    );
  }, [query]);

  return (
    <main className="page-container">
      <div style={{ marginBottom: 22 }}>
        <h1 className="trail-title">Pronúncia &amp; Phrasal Verbs</h1>
        <p className="trail-lead">
          Laboratório focado nos sons críticos do inglês para brasileiros, connected speech, {PHRASAL_VERBS.length} phrasal verbs essenciais e {IRREGULAR_VERBS.length} verbos irregulares com áudio.
        </p>
      </div>

      <div className="trail-toolbar">
        <div className="segmented" role="tablist" aria-label="Ferramentas de inglês">
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'sons'}
            className={tab === 'sons' ? 'active' : ''}
            onClick={() => {
              setTab('sons');
              setQuery('');
            }}
          >
            Sons Críticos ({SOUND_GUIDES.length})
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'phrasal'}
            className={tab === 'phrasal' ? 'active' : ''}
            onClick={() => {
              setTab('phrasal');
              setQuery('');
            }}
          >
            Phrasal Verbs ({PHRASAL_VERBS.length})
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'irregulares'}
            className={tab === 'irregulares' ? 'active' : ''}
            onClick={() => {
              setTab('irregulares');
              setQuery('');
            }}
          >
            Verbos Irregulares ({IRREGULAR_VERBS.length})
          </button>
        </div>

        {tab !== 'sons' && (
          <div className="search-box">
            <Search size={16} strokeWidth={1.8} />
            <input
              type="search"
              className="search-input"
              placeholder={
                tab === 'phrasal'
                  ? 'Buscar phrasal verb ou tradução...'
                  : 'Buscar verbo (ex.: go, went, comprar)...'
              }
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              aria-label="Buscar item"
            />
          </div>
        )}
      </div>

      {tab === 'sons' && (
        <>
          <section className="step-card" style={{ marginBottom: 24 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
              <div>
                <h2 className="step-subheading" style={{ margin: '0 0 4px' }}>
                  Treino rápido de pares mínimos
                </h2>
                <p className="stat-label" style={{ margin: 0 }}>
                  Foco: {currentPair.guideTitle}. Ouça a palavra e clique na que você identificou.
                </p>
              </div>
              <div style={{ display: 'flex', gap: 8 }}>
                <button type="button" className="btn-primary" onClick={handlePlayQuizTarget}>
                  <Headphones size={15} />
                  <span>Ouvir palavra</span>
                </button>
                <button type="button" className="btn-secondary" onClick={handleNextPair}>
                  <Shuffle size={15} />
                  <span>Próximo par</span>
                </button>
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 10, marginTop: 16 }}>
              {(['A', 'B'] as const).map((side) => {
                const word = side === 'A' ? currentPair.wordA : currentPair.wordB;
                const ipa = side === 'A' ? currentPair.ipaA : currentPair.ipaB;
                const pt = side === 'A' ? currentPair.ptA : currentPair.ptB;
                let cls = 'quiz-option';
                if (quizChoice) {
                  if (side === quizChoice) {
                    cls += side === quizTarget ? ' selected-correct' : ' selected-wrong';
                  } else if (side === quizTarget) {
                    cls += ' reveal-correct';
                  }
                }
                return (
                  <button
                    key={side}
                    type="button"
                    className={cls}
                    disabled={Boolean(quizChoice)}
                    onClick={() => handleAnswerPair(side)}
                  >
                    <span className="quiz-key">{side}</span>
                    <span>
                      <strong className="en-serif" style={{ fontSize: '1.1rem' }}>
                        {word}
                      </strong>
                      {showIpa && (
                        <span style={{ marginLeft: 8, color: 'var(--oxford)', fontSize: '0.84rem' }}>
                          {ipa}
                        </span>
                      )}
                      <span style={{ display: 'block', fontSize: '0.82rem', color: 'var(--muted)' }}>
                        {pt}
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>

            {quizChoice && (
              <div
                className={`quiz-feedback ${quizChoice === quizTarget ? 'ok' : 'err'}`}
                role="status"
                style={{ marginTop: 12 }}
              >
                {quizChoice === quizTarget
                  ? `Correto! Você identificou “${quizTarget === 'A' ? currentPair.wordA : currentPair.wordB}”.`
                  : `Quase lá — o áudio disse “${quizTarget === 'A' ? currentPair.wordA : currentPair.wordB}” (${quizTarget === 'A' ? currentPair.ipaA : currentPair.ipaB}). Ouça novamente para notar o contraste.`}
              </div>
            )}
          </section>

          <div className="sound-grid">
            {SOUND_GUIDES.map((guide) => (
              <article key={guide.id} className="sound-card">
                <div className="sound-card-head">
                  <span className="sound-symbol">{guide.symbol}</span>
                  <span className="sound-tag">{guide.tag}</span>
                </div>
                <h2 className="step-subheading" style={{ margin: 0, fontSize: '1.08rem' }}>
                  {guide.title}
                </h2>
                <p className="sound-tip">{guide.tip}</p>

                <div className="minimal-pairs">
                  {guide.pairs.map((p, idx) => (
                    <div key={idx} className="minimal-pair-row">
                      <div className="pair-words">
                        <span className="pair-en">
                          {p.wordA} <span style={{ color: 'var(--muted)', fontWeight: 400 }}>×</span> {p.wordB}
                        </span>
                        <span className="pair-sub">
                          {showIpa ? `${p.ipaA} · ${p.ipaB} — ` : ''}
                          {p.ptA} / {p.ptB}
                        </span>
                      </div>
                      <AudioButtons text={`${p.wordA}. ${p.wordB}`} compact />
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </>
      )}

      {tab === 'phrasal' && (
        <>
          <div style={{ marginBottom: 16 }}>
            <div className="segmented" role="tablist" aria-label="Filtrar phrasal verbs por categoria" style={{ flexWrap: 'wrap' }}>
              {(['Todos', 'Dia a dia', 'Trabalho', 'Viagem', 'Conversação'] as PhrasalCategory[]).map(
                (cat) => (
                  <button
                    key={cat}
                    type="button"
                    role="tab"
                    aria-selected={phrasalCat === cat}
                    className={phrasalCat === cat ? 'active' : ''}
                    onClick={() => setPhrasalCat(cat)}
                  >
                    {cat}
                  </button>
                )
              )}
            </div>
          </div>

          <div className="phrasal-grid">
            {filteredPhrasals.map((item) => (
              <article key={item.verb} className="phrasal-card">
                <div className="phrasal-top">
                  <div>
                    <div className="phrasal-verb">{item.verb}</div>
                    {showIpa && <div className="vocab-ipa">{item.ipa}</div>}
                  </div>
                  <span className="phrasal-cat">{item.category}</span>
                </div>
                <div className="phrasal-pt">{item.pt}</div>
                <div className="phrasal-example">
                  <div>
                    <div>{item.example}</div>
                    <div className="stat-label">{item.examplePt}</div>
                  </div>
                  <AudioButtons text={item.example} compact />
                </div>
              </article>
            ))}
          </div>
        </>
      )}

      {tab === 'irregulares' && (
        <div className="lesson-table-wrap" style={{ background: 'var(--surface)' }}>
          <table className="lesson-table">
            <thead>
              <tr>
                <th>Base</th>
                <th>Past Simple</th>
                <th>Past Participle</th>
                {showIpa && <th>IPA</th>}
                <th>Tradução</th>
                <th>Áudio</th>
              </tr>
            </thead>
            <tbody>
              {filteredIrregulars.map((v) => (
                <tr key={v.base}>
                  <td className="en-cell">{v.base}</td>
                  <td className="en-cell">{v.past}</td>
                  <td className="en-cell">{v.participle}</td>
                  {showIpa && <td style={{ color: 'var(--oxford)', fontSize: '0.84rem' }}>{v.ipa}</td>}
                  <td>{v.pt}</td>
                  <td>
                    <AudioButtons text={`${v.base}, ${v.past}, ${v.participle}`} compact />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </main>
  );
}
