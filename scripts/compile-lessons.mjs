import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const AUTHORED_DIR = path.join(ROOT, 'content', 'authored');
const ENRICHMENTS_DIR = path.join(ROOT, 'content', 'enrichments');
const OUT_DATA_DIR = path.join(ROOT, 'public', 'data');
const OUT_LESSONS_DIR = path.join(OUT_DATA_DIR, 'lessons');

fs.mkdirSync(OUT_LESSONS_DIR, { recursive: true });

const MODULE_META = {
  1: { title: 'Sons do Inglês, Cumprimentos e Sobrevivência', cefr: 'A1' },
  2: { title: 'Rotina, Presente Simples e Vida Cotidiana', cefr: 'A1' },
  3: { title: 'Passado, Histórias e Experiências', cefr: 'A2' },
  4: { title: 'Futuro, Planos, Viagens e Pedidos', cefr: 'A2' },
  5: { title: 'Present Perfect, Conexão Passado–Presente e Modais', cefr: 'B1' },
  6: { title: 'Comparações, Condicionais e Conversa Natural', cefr: 'B1' },
  7: { title: 'Phrasal Verbs, Voz Passiva e Discurso Indireto', cefr: 'B2' },
  8: { title: 'Inglês Profissional, Reuniões e Negociação', cefr: 'B2' },
  9: { title: 'Nuances, Inversões e Conectores Avançados', cefr: 'C1' },
  10: { title: 'Idioms, Connected Speech e Fluência Autêntica', cefr: 'C1' },
};

// Load all enrichment files
const enrichmentsByLesson = {};
if (fs.existsSync(ENRICHMENTS_DIR)) {
  for (const file of fs.readdirSync(ENRICHMENTS_DIR).filter((f) => f.endsWith('.json')).sort()) {
    const parsed = JSON.parse(fs.readFileSync(path.join(ENRICHMENTS_DIR, file), 'utf8'));
    Object.assign(enrichmentsByLesson, parsed);
  }
}

function stripMarkdownInline(str) {
  return str
    .replace(/\*\*/g, '')
    .replace(/__/g, '')
    .replace(/\*([^*\n]+)\*/g, '$1')
    .replace(/`([^`]+)`/g, '$1')
    .replace(/[`*]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

function stripLeadingDecor(str) {
  return stripMarkdownInline(str)
    .replace(/^\d+\.\s*/, '')
    .trim();
}

function splitMarkdownTableRow(line) {
  const trimmed = line.trim().replace(/^\|/, '').replace(/\|$/, '');
  return trimmed.split('|').map((c) => stripMarkdownInline(c.trim()));
}

function isSeparatorRow(line) {
  return /^\|?\s*:?-{2,}:?\s*(\|\s*:?-{2,}:?\s*)+\|?$/.test(line.trim());
}

function parseBlocksFromLines(lines) {
  const blocks = [];
  let i = 0;

  while (i < lines.length) {
    const trimmed = lines[i].trim();
    if (!trimmed || /^---+$/.test(trimmed)) {
      i++;
      continue;
    }

    const subMatch = trimmed.match(/^#{2,4}\s+(.+)$/);
    if (subMatch) {
      blocks.push({ type: 'subheading', text: stripLeadingDecor(subMatch[1]) });
      i++;
      continue;
    }

    if (trimmed.startsWith('|') && i + 1 < lines.length && isSeparatorRow(lines[i + 1])) {
      const headers = splitMarkdownTableRow(trimmed);
      i += 2;
      const rows = [];
      while (i < lines.length && lines[i].trim().startsWith('|')) {
        const row = splitMarkdownTableRow(lines[i]);
        if (row.some((c) => c.length > 0)) rows.push(row);
        i++;
      }
      if (headers.length && rows.length) {
        blocks.push({ type: 'table', headers, rows });
      }
      continue;
    }

    if (/^([*\-]|\d+\.)\s+/.test(trimmed)) {
      const items = [];
      while (i < lines.length) {
        const l = lines[i].trim();
        if (!l) {
          i++;
          break;
        }
        const m = l.match(/^(?:[*\-]|\d+\.)\s+(.+)$/);
        if (m) {
          items.push(stripMarkdownInline(m[1]));
          i++;
        } else {
          break;
        }
      }
      if (items.length) blocks.push({ type: 'list', items });
      continue;
    }

    const pLines = [];
    while (i < lines.length) {
      const l = lines[i].trim();
      if (!l || l.startsWith('#') || l.startsWith('|') || /^---+$/.test(l) || /^([*\-]|\d+\.)\s+/.test(l)) {
        break;
      }
      pLines.push(stripMarkdownInline(l));
      i++;
    }
    if (pLines.length) {
      blocks.push({ type: 'paragraph', text: pLines.join(' ') });
    }
  }

  return blocks;
}

function parseVocabFromBullet(item) {
  // Format: "Good morning (/ɡʊd ˈmɔːrnɪŋ/) = Bom dia"
  // or: "Good morning /ɡʊd ˈmɔːrnɪŋ/ = Bom dia"
  const mParen = item.match(/^(.+?)\s*\(([^)]+)\)\s*(?:=|—|–|:)\s*(.+)$/);
  if (mParen) {
    const en = mParen[1].trim();
    const ipa = mParen[2].trim();
    const pt = mParen[3].trim();
    if (en.length >= 2 && en.length <= 70 && pt.length >= 2 && pt.length <= 140) {
      return { en, ipa, pt };
    }
  }
  const mSlash = item.match(/^(.+?)\s*(\/[^/]+\/)\s*(?:=|—|–|:)\s*(.+)$/);
  if (mSlash) {
    const en = mSlash[1].trim();
    const ipa = mSlash[2].trim();
    const pt = mSlash[3].trim();
    if (en.length >= 2 && en.length <= 70 && pt.length >= 2 && pt.length <= 140) {
      return { en, ipa, pt };
    }
  }
  const mSimple = item.match(/^(.+?)\s*=\s*(.+)$/);
  if (mSimple) {
    const en = mSimple[1].trim();
    const pt = mSimple[2].trim();
    if (en.length >= 2 && en.length <= 70 && pt.length >= 2 && pt.length <= 140) {
      return { en, pt };
    }
  }
  return null;
}

function hashSeed(str) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function seededShuffle(arr, seedStr) {
  const copy = [...arr];
  let s = hashSeed(seedStr) || 1;
  for (let i = copy.length - 1; i > 0; i--) {
    s = (Math.imul(s, 1664525) + 1013904223) >>> 0;
    const j = s % (i + 1);
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function shuffleDifferent(tokens, seedStr) {
  if (tokens.length < 2) return [...tokens];
  for (let attempt = 0; attempt < 8; attempt++) {
    const candidate = seededShuffle(tokens, `${seedStr}-${attempt}`);
    if (candidate.join(' ') !== tokens.join(' ')) return candidate;
  }
  return [...tokens].reverse();
}

function parseMarkdownLesson(id, rawMd) {
  const lines = rawMd.replace(/\r\n/g, '\n').split('\n');
  let title = `Aula ${String(id).padStart(2, '0')}`;
  let leadLines = [];
  const sections = [];
  let currentSection = null;
  let seenTitle = false;

  for (const line of lines) {
    const h1 = line.match(/^#\s+(.+)$/);
    if (h1) {
      if (!seenTitle) {
        seenTitle = true;
        title = stripMarkdownInline(h1[1]).replace(/^Aula\s+\d+\s*[:–—-]\s*/i, '').trim();
        continue;
      }
      if (currentSection) sections.push(currentSection);
      currentSection = { title: stripLeadingDecor(h1[1]), lines: [] };
      continue;
    }

    if (!currentSection) {
      if (seenTitle && line.trim()) leadLines.push(stripMarkdownInline(line));
    } else {
      currentSection.lines.push(line);
    }
  }
  if (currentSection) sections.push(currentSection);

  const summary = leadLines.join(' ').trim() || `Estruturas essenciais e prática guiada da Aula ${String(id).padStart(2, '0')}.`;
  const rawSections = sections.map((s) => ({
    title: s.title,
    blocks: parseBlocksFromLines(s.lines),
  }));

  // Extract vocabulary from Vocabulário section + tables
  const vocab = [];
  const seenEn = new Set();

  for (const sec of rawSections) {
    const isVocabSec = /vocabul[áa]rio|express[õo]es|palavras/i.test(sec.title);
    for (const b of sec.blocks) {
      if (b.type === 'list' && b.items && isVocabSec) {
        for (const it of b.items) {
          const parsed = parseVocabFromBullet(it);
          if (parsed && !seenEn.has(parsed.en.toLowerCase())) {
            seenEn.add(parsed.en.toLowerCase());
            vocab.push(parsed);
          }
        }
      }
    }
  }

  // Also grab table rows if vocab < 6
  if (vocab.length < 6) {
    for (const sec of rawSections) {
      for (const b of sec.blocks) {
        if (b.type === 'table' && b.headers && b.rows) {
          const ipaCol = b.headers.findIndex((h) => /ipa|pron[úu]ncia/i.test(h));
          const ptCol = b.headers.findIndex((h) => /tradu[çc][ãa]o|significado|uso|portugu[êe]s/i.test(h));
          for (const row of b.rows) {
            const en = (row[0] || '').trim();
            const ipa = ipaCol >= 0 ? (row[ipaCol] || '').trim() : undefined;
            const pt = ptCol >= 0 ? (row[ptCol] || '').trim() : (row[row.length - 1] || '').trim();
            if (en && pt && !seenEn.has(en.toLowerCase()) && vocab.length < 10) {
              seenEn.add(en.toLowerCase());
              vocab.push({ en, ipa, pt });
            }
          }
        }
      }
    }
  }

  return { title, summary, rawSections, vocab };
}

function buildQuizzes(lessonId, vocab, enrichment, allVocabPool) {
  const quizzes = [];
  const lessonNum = String(lessonId).padStart(2, '0');

  const pickDistractors = (correctText, field, count, seedKey) => {
    const localPool = vocab
      .map((v) => v[field])
      .filter((x) => x && x.toLowerCase() !== correctText.toLowerCase());
    const globalPool = allVocabPool
      .map((v) => v[field])
      .filter((x) => x && x.toLowerCase() !== correctText.toLowerCase());

    const unique = [];
    const seen = new Set([correctText.toLowerCase()]);
    for (const item of seededShuffle(localPool, `${seedKey}-loc`).concat(
      seededShuffle(globalPool, `${seedKey}-glob`)
    )) {
      const key = item.toLowerCase();
      if (!seen.has(key)) {
        seen.add(key);
        unique.push(item);
        if (unique.length >= count) break;
      }
    }
    return unique;
  };

  // Quiz 1: Multiple choice (English -> Portuguese meaning)
  if (vocab[0]) {
    const target = vocab[0];
    const distractors = pickDistractors(target.pt, 'pt', 3, `q1-${lessonId}`);
    const options = seededShuffle([target.pt, ...distractors], `q1-opt-${lessonId}`);
    const correctIndex = options.indexOf(target.pt);
    quizzes.push({
      id: `l${lessonNum}-q1`,
      mode: 'choice',
      question: 'Qual é o significado mais natural desta expressão em português?',
      promptEn: target.en,
      promptIpa: target.ipa,
      options,
      correctIndex,
      feedbackCorrect: `Correto! “${target.en}” ${target.ipa ? `(${target.ipa}) ` : ''}significa “${target.pt}”.`,
      feedbackWrong: `A resposta correta é “${target.pt}”. Revise “${target.en}” ${target.ipa ? `(${target.ipa}) ` : ''}com o áudio acima para fixar o sentido.`,
    });
  }

  // Quiz 2: Multiple choice (Portuguese -> English expression)
  if (vocab[1]) {
    const target = vocab[1];
    const distractors = pickDistractors(target.en, 'en', 3, `q2-${lessonId}`);
    const options = seededShuffle([target.en, ...distractors], `q2-opt-${lessonId}`);
    const correctIndex = options.indexOf(target.en);
    quizzes.push({
      id: `l${lessonNum}-q2`,
      mode: 'choice',
      question: `Como dizer “${target.pt}” em inglês?`,
      options,
      correctIndex,
      feedbackCorrect: `Exato! “${target.en}” ${target.ipa ? `(${target.ipa}) ` : ''}é a forma natural para “${target.pt}”.`,
      feedbackWrong: `A forma correta é “${target.en}” ${target.ipa ? `(${target.ipa})` : ''}. Note a estrutura exata em inglês.`,
    });
  }

  // Quiz 3: Active Listening (Audio only -> identify PT meaning)
  const listenTarget = enrichment?.examples?.[0] || vocab[2] || vocab[0];
  if (listenTarget) {
    const enText = listenTarget.en;
    const ipaText = listenTarget.ipa;
    const ptText = listenTarget.pt;
    const otherPts = (enrichment?.examples?.slice(1) || [])
      .map((e) => e.pt)
      .concat(vocab.map((v) => v.pt))
      .filter((x) => x && x.toLowerCase() !== ptText.toLowerCase());
    const distractors = [];
    const seen = new Set([ptText.toLowerCase()]);
    for (const cand of seededShuffle(otherPts, `q3-${lessonId}`)) {
      if (!seen.has(cand.toLowerCase())) {
        seen.add(cand.toLowerCase());
        distractors.push(cand);
        if (distractors.length >= 3) break;
      }
    }
    const options = seededShuffle([ptText, ...distractors], `q3-opt-${lessonId}`);
    const correctIndex = options.indexOf(ptText);
    quizzes.push({
      id: `l${lessonNum}-q3`,
      mode: 'listening',
      question: 'Escuta ativa: ouça o áudio em inglês e escolha a tradução correta.',
      promptEn: enText,
      promptIpa: ipaText,
      options,
      correctIndex,
      feedbackCorrect: `Ótimo ouvido! A frase era “${enText}” — “${ptText}”.`,
      feedbackWrong: `O áudio disse “${enText}”, que significa “${ptText}”. Ouça em velocidade lenta (0.7x) para captar cada palavra.`,
    });
  }

  // Quiz 4: Sentence Builder (order real sentence tokens)
  const builderExample =
    enrichment?.examples?.find((e) => Array.isArray(e.tokens) && e.tokens.length >= 3) ||
    enrichment?.examples?.[1] ||
    enrichment?.examples?.[0];

  if (builderExample) {
    const tokens =
      Array.isArray(builderExample.tokens) && builderExample.tokens.length >= 3
        ? builderExample.tokens
        : builderExample.en.split(/\s+/).filter(Boolean);
    const shuffled = shuffleDifferent(tokens, `q4-build-${lessonId}`);
    quizzes.push({
      id: `l${lessonNum}-q4`,
      mode: 'builder',
      question: 'Monte a frase em inglês na ordem natural:',
      promptEn: builderExample.en,
      promptIpa: builderExample.ipa,
      promptPt: builderExample.pt,
      options: [],
      correctIndex: 0,
      builderTokens: tokens,
      builderShuffled: shuffled,
      feedbackCorrect: `Perfeito! Ordem natural: “${builderExample.en}”.`,
      feedbackWrong: `A ordem natural em inglês é: “${builderExample.en}”. Observe a posição do sujeito, auxiliar e verbo.`,
    });
  }

  return quizzes;
}

function main() {
  const files = fs
    .readdirSync(AUTHORED_DIR)
    .filter((f) => /^aula-\d+\.md$/.test(f))
    .sort();

  if (!files.length) {
    console.error('Nenhuma aula encontrada em content/authored/.');
    process.exit(1);
  }

  // Pass 1: parse all lessons to build global vocab pool
  const parsedLessons = files.map((file) => {
    const id = Number(file.match(/^aula-(\d+)\.md$/)[1]);
    const rawMd = fs.readFileSync(path.join(AUTHORED_DIR, file), 'utf8');
    const moduleId = Math.ceil(id / 6);
    const modMeta = MODULE_META[moduleId] || { title: `Módulo ${moduleId}`, cefr: 'A1' };
    const parsed = parseMarkdownLesson(id, rawMd);
    return { id, moduleId, modMeta, ...parsed };
  });

  const allVocabPool = parsedLessons.flatMap((l) => l.vocab);

  const courseIndexLessons = [];
  const flashcards = [];
  const auditIssues = [];

  for (const lesson of parsedLessons) {
    const enrichment = enrichmentsByLesson[String(lesson.id)];
    if (!enrichment || !enrichment.examples?.length || !enrichment.dialogue?.lines?.length) {
      auditIssues.push(`Aula ${lesson.id}: enriquecimento ausente ou incompleto.`);
    }

    const steps = [];
    const numStr = String(lesson.id).padStart(2, '0');

    // 1. Abertura
    steps.push({
      id: `l${numStr}-abertura`,
      kind: 'abertura',
      title: `Aula ${numStr}: ${lesson.title}`,
      lead: lesson.summary,
      previewItems: lesson.vocab.slice(0, 6),
    });

    // 2–4. Sections from Markdown (conceito, tabela, vocabulario, cultura)
    let cultureStep = null;
    for (let idx = 0; idx < lesson.rawSections.length; idx++) {
      const sec = lesson.rawSections[idx];
      const lower = sec.title.toLowerCase();

      if (/cultura|etiqueta|nuance|dica cultural|p[íi]lula/i.test(lower)) {
        cultureStep = {
          id: `l${numStr}-cultura`,
          kind: 'cultura',
          title: sec.title,
          blocks: sec.blocks,
        };
        continue;
      }

      if (/vocabul[áa]rio|express[õo]es/i.test(lower)) {
        steps.push({
          id: `l${numStr}-vocab`,
          kind: 'vocabulario',
          title: sec.title,
          vocabItems: lesson.vocab,
          blocks: sec.blocks,
        });
        continue;
      }

      const hasTable = sec.blocks.some((b) => b.type === 'table');
      steps.push({
        id: `l${numStr}-sec-${idx + 1}`,
        kind: hasTable ? 'tabela' : 'conceito',
        title: sec.title,
        blocks: sec.blocks,
      });
    }

    // 5. Everyday Examples
    if (enrichment?.examples?.length) {
      steps.push({
        id: `l${numStr}-exemplos`,
        kind: 'exemplos',
        title: 'Exemplos do Dia a Dia',
        lead: 'Ouça cada frase em velocidade normal e lenta para internalizar o ritmo real do inglês.',
        examples: enrichment.examples,
      });
    }

    // 6. Real Conversation (Dialogue)
    if (enrichment?.dialogue?.lines?.length) {
      steps.push({
        id: `l${numStr}-dialogo`,
        kind: 'dialogo',
        title: 'Conversação Real',
        dialogue: enrichment.dialogue,
      });
    }

    // 7. Cultural Pill
    if (cultureStep) {
      steps.push(cultureStep);
    }

    // 8. Practice (4 varied quizzes)
    const quizzes = buildQuizzes(lesson.id, lesson.vocab, enrichment, allVocabPool);
    if (quizzes.length < 4) {
      auditIssues.push(`Aula ${lesson.id}: menos de 4 práticas (${quizzes.length}).`);
    }
    for (const q of quizzes) {
      steps.push({
        id: q.id,
        kind: 'pratica',
        title: 'Prática',
        quiz: q,
      });
    }

    // 9. Resumo
    steps.push({
      id: `l${numStr}-resumo`,
      kind: 'resumo',
      title: 'Resumo da Aula',
      previewItems: lesson.vocab.slice(0, 6),
    });

    const lessonJson = {
      id: lesson.id,
      slug: `aula-${numStr}`,
      moduleId: lesson.moduleId,
      moduleTitle: lesson.modMeta.title,
      cefr: lesson.modMeta.cefr,
      title: lesson.title,
      summary: lesson.summary,
      estimatedMinutes: Math.max(8, Math.min(18, Math.round(steps.length * 1.1))),
      vocab: lesson.vocab,
      quizCount: quizzes.length,
      steps,
      rawSections: lesson.rawSections,
    };

    // Audit for markdown leftovers
    const serialized = JSON.stringify(lessonJson);
    if (/\*\*[^*]+\*\*/.test(serialized)) {
      auditIssues.push(`Aula ${lesson.id}: artefato de markdown "**" detectado.`);
    }

    fs.writeFileSync(
      path.join(OUT_LESSONS_DIR, `aula-${numStr}.json`),
      JSON.stringify(lessonJson, null, 2),
      'utf8'
    );

    courseIndexLessons.push({
      id: lesson.id,
      slug: `aula-${numStr}`,
      moduleId: lesson.moduleId,
      moduleTitle: lesson.modMeta.title,
      cefr: lesson.modMeta.cefr,
      title: lesson.title,
      summary: lesson.summary,
      estimatedMinutes: lessonJson.estimatedMinutes,
      stepCount: steps.length,
      quizCount: quizzes.length,
      vocabCount: lesson.vocab.length,
    });

    lesson.vocab.forEach((v, idx) => {
      flashcards.push({
        id: `fc-${numStr}-${idx + 1}`,
        lessonId: lesson.id,
        moduleId: lesson.moduleId,
        en: v.en,
        ipa: v.ipa,
        pt: v.pt,
      });
    });
  }

  const modules = Object.entries(MODULE_META).map(([idStr, meta]) => {
    const id = Number(idStr);
    return {
      id,
      title: meta.title,
      cefr: meta.cefr,
      lessonIds: courseIndexLessons.filter((l) => l.moduleId === id).map((l) => l.id),
    };
  });

  const courseIndex = {
    title: 'Folio · Curso de Inglês',
    totalLessons: courseIndexLessons.length,
    modules,
    lessons: courseIndexLessons,
  };

  fs.writeFileSync(
    path.join(OUT_DATA_DIR, 'course-index.json'),
    JSON.stringify(courseIndex, null, 2),
    'utf8'
  );
  fs.writeFileSync(
    path.join(OUT_DATA_DIR, 'flashcards.json'),
    JSON.stringify(flashcards, null, 2),
    'utf8'
  );

  console.log(`Compiladas ${courseIndexLessons.length} aulas em ${modules.length} módulos.`);
  console.log(`Flashcards SM-2 gerados: ${flashcards.length}.`);
  if (auditIssues.length) {
    console.error('Problemas na auditoria:\n' + auditIssues.join('\n'));
    process.exit(1);
  } else {
    console.log('Auditoria: 0 erros (100% exemplos, diálogos, >= 4 práticas variadas e 0 artefatos de markdown).');
  }
}

main();
