/* ==========================================================================
   Himnario Ipechi Tomé — PWA (100% fiel a Android v2.1)
   Offline-first, Safari iOS standalone, Motor de Acordes, Búsqueda y Mis Listas
   ========================================================================== */
(function () {
  'use strict';

  // -------------------- SVG Icons (Material Rounded style) --------------------
  const ICONS = {
    menu: '<svg width="23" height="23" viewBox="0 0 24 24" fill="currentColor"><path d="M4 18h16c.55 0 1-.45 1-1s-.45-1-1-1H4c-.55 0-1 .45-1 1s.45 1 1 1zm0-5h16c.55 0 1-.45 1-1s-.45-1-1-1H4c-.55 0-1 .45-1 1s.45 1 1 1zM3 7c0 .55.45 1 1 1h16c.55 0 1-.45 1-1s-.45-1-1-1H4c-.55 0-1 .45-1 1z"/></svg>',
    moon: '<svg width="21" height="21" viewBox="0 0 24 24" fill="currentColor"><path d="M12.01 2c-5.52 0-10 4.48-10 10s4.48 10 10 10c3.64 0 6.82-1.95 8.56-4.86.34-.57-.12-1.28-.78-1.18-.57.09-1.15.13-1.75.13-4.97 0-9-4.03-9-9 0-1.69.47-3.27 1.28-4.62.33-.55-.08-1.26-.72-1.29-.52-.12-1.05-.18-1.59-.18z"/></svg>',
    sun: '<svg width="21" height="21" viewBox="0 0 24 24" fill="currentColor"><path d="M12 7c-2.76 0-5 2.24-5 5s2.24 5 5 5 5-2.24 5-5-2.24-5-5-5zM2 13h2c.55 0 1-.45 1-1s-.45-1-1-1H2c-.55 0-1 .45-1 1s.45 1 1 1zm18 0h2c.55 0 1-.45 1-1s-.45-1-1-1h-2c-.55 0-1 .45-1 1s.45 1 1 1zM11 2v2c0 .55.45 1 1 1s1-.45 1-1V2c0-.55-.45-1-1-1s-1 .45-1 1zm0 18v2c0 .55.45 1 1 1s1-.45 1-1v-2c0-.55-.45-1-1-1s-1 .45-1 1zM5.99 4.58a.996.996 0 0 0-1.41 0 .996.996 0 0 0 0 1.41l1.06 1.06c.39.39 1.03.39 1.41 0s.39-1.03 0-1.41L5.99 4.58zm12.37 12.37a.996.996 0 0 0-1.41 0 .996.996 0 0 0 0 1.41l1.06 1.06c.39.39 1.03.39 1.41 0a.996.996 0 0 0 0-1.41l-1.06-1.06zm1.06-10.96a.996.996 0 0 0 0-1.41.996.996 0 0 0-1.41 0l-1.06 1.06c-.39.39-.39 1.03 0 1.41s1.03.39 1.41 0l1.06-1.06zM7.05 18.36a.996.996 0 0 0 0-1.41.996.996 0 0 0-1.41 0l-1.06 1.06c-.39.39-.39 1.03 0 1.41s1.03.39 1.41 0l1.06-1.06z"/></svg>',
    back: '<svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M19 11H7.83l4.88-4.88c.39-.39.39-1.03 0-1.42a.996.996 0 0 0-1.41 0l-6.59 6.59a.996.996 0 0 0 0 1.41l6.59 6.59a.996.996 0 1 0 1.41-1.41L7.83 13H19c.55 0 1-.45 1-1s-.45-1-1-1z"/></svg>',
    search: '<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M15.5 14h-.79l-.28-.27a6.5 6.5 0 0 0 1.48-5.34c-.47-2.78-2.79-5-5.59-5.34a6.505 6.505 0 0 0-7.27 7.27c.34 2.8 2.56 5.12 5.34 5.59a6.5 6.5 0 0 0 5.34-1.48l.27.28v.79l4.25 4.25c.41.41 1.08.41 1.49 0 .41-.41.41-1.08 0-1.49L15.5 14zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"/></svg>',
    close: '<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M18.3 5.71a.996.996 0 0 0-1.41 0L12 10.59 7.11 5.7A.996.996 0 1 0 5.7 7.11L10.59 12 5.7 16.89a.996.996 0 1 0 1.41 1.41L12 13.41l4.89 4.89a.996.996 0 1 0 1.41-1.41L13.41 12l4.89-4.89c.38-.38.38-1.02 0-1.4z"/></svg>',
    down: '<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M7.41 8.59 12 13.17l4.59-4.58L18 10l-6 6-6-6z"/></svg>',
    up: '<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M7.41 15.41 12 10.83l4.59 4.58L18 14l-6-6-6 6z"/></svg>',
    chevLeft: '<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M15.41 7.41 14 6l-6 6 6 6 1.41-1.41L10.83 12z"/></svg>',
    chevRight: '<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M10 6 8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z"/></svg>',
    book: '<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M21 5c-1.11-.35-2.33-.5-3.5-.5-1.95 0-4.05.4-5.5 1.5-1.45-1.1-3.55-1.5-5.5-1.5S2.45 4.9 1 6v14.65c0 .25.25.5.5.5.1 0 .15-.05.25-.05C3.1 20.45 5.05 20 6.5 20c1.95 0 4.05.4 5.5 1.5 1.35-.85 3.8-1.5 5.5-1.5 1.65 0 3.35.3 4.75 1.05.1.05.15.05.25.05.25 0 .5-.25.5-.5V6c-.6-.45-1.25-.75-2-1zm0 13.5c-1.1-.35-2.3-.5-3.5-.5-1.7 0-4.15.65-5.5 1.5V8c1.35-.85 3.8-1.5 5.5-1.5 1.2 0 2.4.15 3.5.5v11.5z"/></svg>',
    carpeta: '<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm-5 5h-2v5.5a2.5 2.5 0 1 1-1.5-2.29V7h3.5v2z"/></svg>',
    note: '<svg width="19" height="19" viewBox="0 0 24 24" fill="currentColor"><path d="M12 3v10.55c-.59-.34-1.27-.55-2-.55-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4V7h4V3h-6z"/></svg>',
    noteOutline: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18V5l10-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="16" cy="16" r="3"/></svg>',
    copy: '<svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M16 1H4c-1.1 0-2 .9-2 2v14h2V3h12V1zm3 4H8c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h11c1.1 0 2-.9 2-2V7c0-1.1-.9-2-2-2zm0 16H8V7h11v14z"/></svg>',
    queueMusic: '<svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M15 6H3v2h12V6zm0 4H3v2h12v-2zM3 16h8v-2H3v2zM17 6v8.18c-.31-.11-.65-.18-1-.18-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3V8h3V6h-5z"/></svg>',
    playlist: '<svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M3 10h11v2H3v-2zm0-4h11v2H3V6zm0 8h7v2H3v-2zm13-1v8l6-4-6-4z"/></svg>',
    church: '<svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M18 12.22V9l-5-2.5V5h2V3h-2V1h-2v2H9v2h2v1.5L6 9v3.22L2 14v8h8v-3c0-1.1.9-2 2-2s2 .9 2 2v3h8v-8l-4-1.78z"/></svg>',
    stories: '<svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M19 1l-5 5v11l5-4.5V1zM1 6v14.65c0 .25.25.5.5.5.1 0 .15-.05.25-.05C3.1 20.45 5.05 20 6.5 20c1.95 0 4.05.4 5.5 1.5V6c-1.45-1.1-3.55-1.5-5.5-1.5S2.45 4.9 1 6zm22 13.5V6c-.6-.45-1.25-.75-2-1v13.5c-1.1-.35-2.3-.5-3.5-.5-1.7 0-4.15.65-5.5 1.5v2c1.35-.85 3.8-1.5 5.5-1.5 1.65 0 3.35.3 4.75 1.05.41.21.75-.19.75-.55z"/></svg>',
    title: '<svg width="19" height="19" viewBox="0 0 24 24" fill="currentColor"><path d="M5 5.5C5 6.33 5.67 7 6.5 7h4v10.5c0 .83.67 1.5 1.5 1.5s1.5-.67 1.5-1.5V7h4c.83 0 1.5-.67 1.5-1.5S18.33 4 17.5 4h-11C5.67 4 5 4.67 5 5.5z"/></svg>',
    subject: '<svg width="19" height="19" viewBox="0 0 24 24" fill="currentColor"><path d="M13 17H5c-.55 0-1 .45-1 1s.45 1 1 1h8c.55 0 1-.45 1-1s-.45-1-1-1zm6-8H5c-.55 0-1 .45-1 1s.45 1 1 1h14c.55 0 1-.45 1-1s-.45-1-1-1zM5 15h14c.55 0 1-.45 1-1s-.45-1-1-1H5c-.55 0-1 .45-1 1s.45 1 1 1zM4 6c0 .55.45 1 1 1h14c.55 0 1-.45 1-1s-.45-1-1-1H5c-.55 0-1 .45-1 1z"/></svg>',
    check: '<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M9 16.17 4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/></svg>',
    add: '<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z"/></svg>',
    more: '<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M12 8c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2zm0 2c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm0 6c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2z"/></svg>',
    edit: '<svg width="19" height="19" viewBox="0 0 24 24" fill="currentColor"><path d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04a.996.996 0 0 0 0-1.41l-2.34-2.34a.996.996 0 0 0-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z"/></svg>',
    trash: '<svg width="19" height="19" viewBox="0 0 24 24" fill="currentColor"><path d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z"/></svg>',
    refresh: '<svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor"><path d="M17.65 6.35A7.958 7.958 0 0 0 12 4c-4.42 0-7.99 3.58-7.99 8s3.57 8 7.99 8c3.73 0 6.84-2.55 7.73-6h-2.08A5.99 5.99 0 0 1 12 18c-3.31 0-6-2.69-6-6s2.69-6 6-6c1.66 0 3.14.69 4.22 1.78L13 11h7V4l-2.35 2.35z"/></svg>',
    iosShare: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8"/><polyline points="16 6 12 2 8 6"/><line x1="12" y1="2" x2="12" y2="15"/></svg>'
  };

  // -------------------- TransposeEngine & Musical Parser (1:1 LogicaAcordes.kt) --------------------
  const NOTAS = ['DO', 'DO#', 'RE', 'RE#', 'MI', 'FA', 'FA#', 'SOL', 'SOL#', 'LA', 'LA#', 'SI'];
  const BEMOLES = ['DO', 'REb', 'RE', 'MIb', 'MI', 'FA', 'SOLb', 'SOL', 'LAb', 'LA', 'SIb', 'SI'];
  const NOTAS_AMERICANAS = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];
  const BEMOLES_AMERICANOS = ['C', 'Db', 'D', 'Eb', 'E', 'F', 'Gb', 'G', 'Ab', 'A', 'Bb', 'B'];
  const FLAT_MAJOR_INDICES = new Set([1, 3, 5, 8, 10]);
  const FLAT_MINOR_INDICES = new Set([0, 2, 3, 5, 7, 10]);
  const RAICES = Array.from(new Set([...NOTAS, ...BEMOLES])).sort((a, b) => b.length - a.length);
  const CHORD_THEMES = ['AZUL', 'ROJO', 'VERDE', 'NARANJA', 'MORADO'];
  const ACCENTS = [
    { id: 'morado', color: '#6650A4', label: 'Morado' },
    { id: 'indigo', color: '#3F51B5', label: 'Índigo' },
    { id: 'azul', color: '#1E5AA8', label: 'Azul' },
    { id: 'celeste', color: '#006874', label: 'Celeste' },
    { id: 'turquesa', color: '#006A60', label: 'Turquesa' },
    { id: 'verde', color: '#2B6A45', label: 'Verde' },
    { id: 'oliva', color: '#5C631E', label: 'Oliva' },
    { id: 'ambar', color: '#825500', label: 'Ámbar' },
    { id: 'naranja', color: '#9B451B', label: 'Naranja' },
    { id: 'rojo', color: '#9C4146', label: 'Rojo' },
    { id: 'rosa', color: '#984061', label: 'Rosa' },
    { id: 'grafito', color: '#4B5563', label: 'Grafito' }
  ];

  const TransposeEngine = {
    normalizeAccidentals(value) {
      return String(value || '').replace(/♯/g, '#').replace(/♭/g, 'b').trim();
    },
    scaleNotes(useFlats, useAmerican) {
      if (useAmerican) return useFlats ? BEMOLES_AMERICANOS : NOTAS_AMERICANAS;
      return useFlats ? BEMOLES : NOTAS;
    },
    rootOf(value) {
      const normalized = this.normalizeAccidentals(value);
      const upper = normalized.toUpperCase();
      return RAICES.find((r) => upper.startsWith(r.toUpperCase())) || null;
    },
    noteIndex(value) {
      const root = this.rootOf(value);
      if (!root) return null;
      let idx = NOTAS.indexOf(root);
      if (idx >= 0) return idx;
      idx = BEMOLES.indexOf(root);
      return idx >= 0 ? idx : null;
    },
    calculateSemitones(originalKey, newKey) {
      const orig = this.noteIndex(originalKey);
      const target = this.noteIndex(newKey);
      if (orig === null || target === null) return 0;
      return ((target - orig + 18) % 12) - 6;
    },
    prefersFlatsForShift(originalKey, isMinor, semitones) {
      const orig = this.noteIndex(originalKey) ?? 0;
      const target = (((orig + semitones) % 12) + 12) % 12;
      return isMinor ? FLAT_MINOR_INDICES.has(target) : FLAT_MAJOR_INDICES.has(target);
    },
    transposeChord(chord, semitones, useFlats, forceAccidental, useAmerican) {
      return String(chord).split('/').map((part) => {
        const normalized = this.normalizeAccidentals(part);
        const root = this.rootOf(normalized);
        const index = this.noteIndex(normalized);
        if (root === null || index === null) return part;
        const suffix = normalized.slice(root.length);
        const shift = ((semitones % 12) + 12) % 12;
        const targetIndex = (index + shift) % 12;
        let newRoot;
        if (shift === 0 && !forceAccidental && !useAmerican) {
          newRoot = root;
        } else {
          const targetFlats = (shift === 0 && !forceAccidental) ? root.includes('b') : !!useFlats;
          newRoot = this.scaleNotes(targetFlats, !!useAmerican)[targetIndex];
        }
        return newRoot + suffix;
      }).join('/');
    },
    formatSavedKeyLabel(originalKey, isMinor, saved, useAmerican) {
      const orig = this.noteIndex(originalKey || 'DO') ?? 0;
      const idx = (((orig + saved.semitones) % 12) + 12) % 12;
      const note = this.scaleNotes(!!saved.useFlats, !!useAmerican)[idx];
      return isMinor ? note + 'm' : note;
    }
  };

  function songKeyScope(songId, customListId) {
    return customListId ? `list::${customListId}::${songId}` : `song::${songId}`;
  }

  const MUSICAL_HEADING_RE = /^(?:I{1,3}|IV|V|VI{1,3}|IX|X|CORO|VARIACI[ÓO]N|PUENTE|ESTRIBILLO)(?:\s+(?:[IVX]+|[0-9]+))?[:.]?$/i;
  const STANZA_BREAK_RE = /^(?:I{1,3}|IV|V|VI{1,3}|IX|X|CORO)$/i;
  const ISOLATED_ROMAN_RE = /\b(I{1,3}|IV|V|VI{1,3}|IX|X)\b/g;

  function isMusicalHeading(text) {
    return MUSICAL_HEADING_RE.test(String(text || '').trim());
  }

  function hasMusicalChords(lyrics) {
    return String(lyrics || '').split('\n').some((line) => line.startsWith('@') && line.slice(1).trim().length > 0);
  }

  function plainMusicalLyrics(lyrics) {
    return String(lyrics || '')
      .split('\n')
      .filter((l) => !l.startsWith('@') && !l.startsWith('+') && l !== '>' && l !== '~')
      .map((l) => ((l.startsWith('>') || l.startsWith('~')) ? l.slice(1) : l).replace(/[\[\]]/g, ''))
      .join('\n');
  }

  function parseMusicalStanzas(lyrics, showChords = true) {
    const result = [];
    let stanza = [];
    let pending = [];
    let bracketDepth = 0;

    function flush() {
      if (stanza.length > 0) {
        result.push(stanza);
        stanza = [];
      }
    }

    function addLine(raw, anchors) {
      const bracketRanges = [];
      let clean = '';
      let boldStart = 0;
      for (let i = 0; i < raw.length; i++) {
        const ch = raw[i];
        if (ch === '[') {
          if (bracketDepth === 0) boldStart = clean.length;
          bracketDepth++;
        } else if (ch === ']') {
          if (bracketDepth > 0) {
            bracketDepth--;
            if (bracketDepth === 0) bracketRanges.push([boldStart, clean.length]);
          }
        } else {
          clean += ch;
        }
      }
      if (bracketDepth > 0) bracketRanges.push([boldStart, clean.length]);

      const trimmedStart = clean.replace(/^\s+/, '');
      const leading = clean.length - trimmedStart.length;
      const lyric = clean.trim();
      const uppercase = lyric.toUpperCase();

      const mapped = anchors
        .slice()
        .sort((a, b) => a.offset - b.offset)
        .map((anchor) => {
          const rawOffset = Math.max(0, anchor.offset);
          const cleanPos = rawOffset <= raw.length
            ? raw.slice(0, rawOffset).replace(/[\[\]]/g, '').length - leading
            : (raw.replace(/[\[\]]/g, '').length - leading) + (rawOffset - raw.length);
          if (cleanPos > lyric.length) {
            return { offset: uppercase.length, name: anchor.name, extraChars: cleanPos - lyric.length };
          }
          let offset = Math.max(0, Math.min(lyric.length, cleanPos));
          while (offset < lyric.length && /\s/.test(lyric[offset])) offset++;
          return { offset: lyric.slice(0, offset).toUpperCase().length, name: anchor.name, extraChars: 0 };
        });

      if (STANZA_BREAK_RE.test(lyric)) flush();
      if (uppercase.length > 0 || mapped.length > 0) {
        const boldRanges = [];
        for (const [s, e] of bracketRanges) {
          const cs = Math.max(0, Math.min(lyric.length, s - leading));
          const ce = Math.max(0, Math.min(lyric.length, e - leading));
          if (cs < ce) {
            boldRanges.push([lyric.slice(0, cs).toUpperCase().length, lyric.slice(0, ce).toUpperCase().length]);
          }
        }
        ISOLATED_ROMAN_RE.lastIndex = 0;
        let m;
        while ((m = ISOLATED_ROMAN_RE.exec(uppercase)) !== null) {
          const rs = m.index;
          const re = m.index + m[0].length;
          const inside = boldRanges.some(([bs, be]) => rs >= bs && re <= be);
          if (!inside) boldRanges.push([rs, re]);
        }
        stanza.push({ text: uppercase, boldRanges, chords: mapped });
      }
    }

    String(lyrics || '').split('\n').forEach((line) => {
      if (line.startsWith('@')) {
        if (showChords) {
          const body = line.slice(1);
          const re = /\S+/g;
          let m;
          while ((m = re.exec(body)) !== null) {
            pending.push({ offset: m.index, name: m[0] });
          }
        }
      } else if (line.startsWith('+')) {
        if (showChords) {
          addLine(line.slice(1), pending);
          pending = [];
        }
      } else if (line.startsWith('~')) {
        if (!showChords) {
          addLine(line.slice(1), []);
        }
      } else if (line.startsWith('>')) {
        addLine(line.slice(1), showChords ? pending : []);
        pending = [];
      } else {
        if (showChords && pending.length > 0) {
          addLine('', pending);
          pending = [];
        }
        if (line.trim().length === 0) flush();
        else addLine(line, []);
      }
    });
    if (showChords && pending.length > 0) addLine('', pending);
    flush();
    return result;
  }

  function joinMusicalHeadings(stanzas) {
    const result = [];
    for (const stanza of stanzas) {
      const prev = result[result.length - 1];
      const first = stanza.find((l) => l.text.trim().length > 0);
      if (
        prev && prev.length > 0 &&
        prev.every((l) => l.chords.length === 0 && isMusicalHeading(l.text)) &&
        first && !isMusicalHeading(first.text)
      ) {
        result[result.length - 1] = prev.concat(stanza);
      } else {
        result.push(stanza);
      }
    }
    return result;
  }

  // -------------------- Search Helpers (1:1 FuncionesAuxiliares.kt) --------------------
  const ACCENT_MAP = { 'Á': 'a', 'É': 'e', 'Í': 'i', 'Ó': 'o', 'Ú': 'u', 'á': 'a', 'é': 'e', 'í': 'i', 'ó': 'o', 'ú': 'u' };
  function foldSearchText(str) {
    return String(str || '').replace(/[ÁÉÍÓÚáéíóú]/g, (c) => ACCENT_MAP[c] || c).toLowerCase();
  }

  function stripLeadingPunct(str) {
    return String(str || '').trim().replace(/^[¿¡?!]+/, '').trim();
  }

  function normalizeForSearch(str) {
    return stripLeadingPunct(foldSearchText(str));
  }

  function normalizeForSort(str) {
    return foldSearchText(str).trim();
  }

  function isAllDigits(str) {
    return /^\d+$/.test(str);
  }

  function matchesTitleSearch(title, normalizedQuery) {
    const normTitle = normalizeForSearch(title);
    if (isAllDigits(normalizedQuery)) return normTitle.startsWith(normalizedQuery);
    return normTitle.includes(normalizedQuery);
  }

  function matchesRepertoireSearch(number, title, query) {
    if (isAllDigits(query)) return String(number).startsWith(query);
    return matchesTitleSearch(title, query);
  }

  function findMatchingLyricLine(lyrics, normalizedQuery) {
    if (!normalizedQuery) return null;
    const lines = plainMusicalLyrics(lyrics).split('\n');
    for (const rawLine of lines) {
      const line = rawLine.trim();
      if (line && !isMusicalHeading(line) && foldSearchText(line).includes(normalizedQuery)) {
        return line;
      }
    }
    return null;
  }

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function formatChordHtml(chord) {
    return escapeHtml(chord).replace(/([b♭#♯]|[0-9]+)/g, (m) => {
      if (m === 'b' || m === '♭') return '<span class="chord-flat">♭</span>';
      if (m === '#' || m === '♯') return '<span class="chord-sharp">♯</span>';
      return `<sup class="chord-ext">${m}</sup>`;
    });
  }

  function highlightTextHtml(text, normalizedQuery, skipIfDigits) {
    const str = String(text || '');
    if (!normalizedQuery || (skipIfDigits && isAllDigits(normalizedQuery))) return escapeHtml(str);
    const folded = foldSearchText(str);
    let out = '';
    let pos = 0;
    let idx = folded.indexOf(normalizedQuery, pos);
    while (idx !== -1) {
      out += escapeHtml(str.slice(pos, idx));
      out += '<span class="search-hl">' + escapeHtml(str.slice(idx, idx + normalizedQuery.length)) + '</span>';
      pos = idx + normalizedQuery.length;
      idx = folded.indexOf(normalizedQuery, pos);
    }
    out += escapeHtml(str.slice(pos));
    return out;
  }

  function escapeLyricsHtml(str) {
    return escapeHtml(str).replace(/\/{2,}|\\{2,}/g, (match) => {
      if (match[0] === '/') {
        return `<span class="repeat-open">${match}</span>`;
      }
      const slashes = '/'.repeat(match.length);
      return `<span class="repeat-close" aria-label="${match}">${slashes}</span>`;
    });
  }

  function formatBoldRangesHtml(text, boldRanges) {
    if (!boldRanges || boldRanges.length === 0) return escapeLyricsHtml(text);
    const sorted = boldRanges.slice().sort((a, b) => a[0] - b[0]);
    const merged = [];
    for (const r of sorted) {
      const last = merged[merged.length - 1];
      if (last && r[0] <= last[1]) last[1] = Math.max(last[1], r[1]);
      else merged.push([r[0], r[1]]);
    }
    let out = '';
    let pos = 0;
    for (const [s, e] of merged) {
      if (s > pos) out += escapeLyricsHtml(text.slice(pos, s));
      out += '<strong>' + escapeLyricsHtml(text.slice(s, e)) + '</strong>';
      pos = e;
    }
    if (pos < text.length) out += escapeLyricsHtml(text.slice(pos));
    return out;
  }

  function sliceBoldRanges(boldRanges, start, end) {
    const out = [];
    for (const [s, e] of boldRanges) {
      const cs = Math.max(s, start);
      const ce = Math.min(e, end);
      if (cs < ce) out.push([cs - start, ce - start]);
    }
    return out;
  }

  function formatNotaLabel(nota) {
    const clean = String(nota || '').replace(/^Por\s+/i, '').toLowerCase();
    return clean ? clean[0].toUpperCase() + clean.slice(1) : nota;
  }

  // -------------------- App State & Persistence --------------------
  const state = {
    data: null,
    catalog: [],
    catalogById: new Map(),
    // Preferences
    theme: localStorage.getItem('himnario_theme') || 'SISTEMA',
    accent: localStorage.getItem('himnario_accent') || 'morado',
    fontPercentage: Math.max(60, Math.min(200, parseInt(localStorage.getItem('himnario_font_pct') || '100', 10) || 100)),
    showChords: localStorage.getItem('himnario_show_chords') === 'true',
    useAmericanNotation: localStorage.getItem('himnario_american_notation') === 'true',
    chordColorTheme: CHORD_THEMES.includes(localStorage.getItem('himnario_chord_color')) ? localStorage.getItem('himnario_chord_color') : 'AZUL',
    customLists: loadCustomLists(),
    savedSongKeys: loadSavedSongKeys(),
    // Runtime navigation & UI state
    stack: [{ route: 'home' }],
    homeTab: 'himnario', // 'himnario' | 'carpeta'
    searchState: {
      home: { text: '', byLyrics: false },
      alabanzas: { text: '', byLyrics: false },
      notaList: { text: '', byLyrics: false },
      allChoruses: { text: '', byLyrics: false }
    },
    semitones: 0,
    useFlats: false,
    manualAccidentalChoice: false,
    activeKeyScope: null,
    wakeLock: null,
    swRegistration: null,
    dataSignature: '',
    lastUpdateCheckAt: 0,
    navTransition: 'forward' // 'forward' | 'back' | 'none'
  };

  function loadCustomLists() {
    try {
      const parsed = JSON.parse(localStorage.getItem('himnario_custom_lists') || '[]');
      if (Array.isArray(parsed)) {
        return parsed.filter((l) => l && l.id && l.name && Array.isArray(l.songIds));
      }
    } catch (_) {}
    return [];
  }

  function saveCustomLists() {
    try {
      localStorage.setItem('himnario_custom_lists', JSON.stringify(state.customLists));
    } catch (_) {}
  }

  function loadSavedSongKeys() {
    try {
      const parsed = JSON.parse(localStorage.getItem('himnario_saved_keys_v1') || '{}');
      if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
        return parsed;
      }
    } catch (_) {}
    return {};
  }

  function saveSavedSongKeys() {
    try {
      localStorage.setItem('himnario_saved_keys_v1', JSON.stringify(state.savedSongKeys));
    } catch (_) {}
  }

  function saveCurrentSongKeyState() {
    if (!state.activeKeyScope) return;
    if (state.semitones === 0 && !state.manualAccidentalChoice) {
      delete state.savedSongKeys[state.activeKeyScope];
    } else {
      state.savedSongKeys[state.activeKeyScope] = {
        semitones: state.semitones,
        useFlats: !!state.useFlats,
        manualAccidental: !!state.manualAccidentalChoice
      };
    }
    saveSavedSongKeys();
  }

  function isDarkNow() {
    if (state.theme === 'OSCURO') return true;
    if (state.theme === 'CLARO') return false;
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  }

  function getTabletFactor() {
    const shortest = Math.min(window.innerWidth || 360, window.innerHeight || 640);
    if (shortest >= 840) return 1.28;
    if (shortest >= 600) return 1.18;
    return 1.0;
  }

  function applyThemeAndScale() {
    const dark = isDarkNow();
    document.documentElement.dataset.theme = dark ? 'dark' : 'light';
    document.documentElement.dataset.accent = state.accent;
    const tabletFactor = getTabletFactor();
    const isTablet = tabletFactor > 1.0;
    document.documentElement.dataset.tablet = isTablet ? 'true' : 'false';
    const uiScale = (1 + (state.fontPercentage - 100) / 200) * tabletFactor;
    const w = window.innerWidth || 360;
    const barScale = Math.min(uiScale, Math.max(0.75, w / 260));
    document.documentElement.style.setProperty('--base-font-px', (19.2 * tabletFactor).toFixed(2) + 'px');
    document.documentElement.style.setProperty('--font-pct', String(state.fontPercentage));
    document.documentElement.style.setProperty('--ui-scale', uiScale.toFixed(3));
    document.documentElement.style.setProperty('--bar-scale', barScale.toFixed(3));

    const meta = document.getElementById('meta-theme-color');
    if (meta) meta.setAttribute('content', dark ? '#141218' : '#FAF8FF');
    const ios = document.getElementById('ios-status-bar');
    if (ios) ios.setAttribute('content', dark ? 'black-translucent' : 'default');
  }

  function toggleTheme() {
    document.documentElement.classList.add('no-theme-transition');
    state.theme = isDarkNow() ? 'CLARO' : 'OSCURO';
    localStorage.setItem('himnario_theme', state.theme);
    state.navTransition = 'none';
    applyThemeAndScale();
    renderCurrent();
    requestAnimationFrame(() => requestAnimationFrame(() => {
      document.documentElement.classList.remove('no-theme-transition');
    }));
  }

  function setAccent(accentId) {
    state.accent = accentId;
    localStorage.setItem('himnario_accent', accentId);
    state.navTransition = 'none';
    applyThemeAndScale();
    renderDrawer();
    renderCurrent();
  }

  function changeFontPercentage(delta) {
    const next = Math.max(60, Math.min(200, state.fontPercentage + delta));
    if (next === state.fontPercentage) return;
    state.fontPercentage = next;
    localStorage.setItem('himnario_font_pct', String(next));
    state.navTransition = 'none';
    applyThemeAndScale();
    renderCurrent();
  }

  // -------------------- Wake Lock (pantalla encendida en letras) --------------------
  async function updateWakeLock(shouldKeepOn) {
    if (!('wakeLock' in navigator)) return;
    try {
      if (shouldKeepOn && !state.wakeLock) {
        state.wakeLock = await navigator.wakeLock.request('screen');
        state.wakeLock.addEventListener('release', () => { state.wakeLock = null; });
      } else if (!shouldKeepOn && state.wakeLock) {
        await state.wakeLock.release();
        state.wakeLock = null;
      }
    } catch (_) {}
  }

  document.addEventListener('visibilitychange', () => {
    const cur = currentView();
    if (document.visibilityState === 'visible' && cur && cur.route === 'lyrics') {
      updateWakeLock(true);
    }
  });

  // -------------------- Toast & Clipboard --------------------
  let toastTimer = null;
  function showToast(msg) {
    const el = document.getElementById('toast');
    if (!el) return;
    el.textContent = msg;
    el.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { el.hidden = true; }, 2200);
  }

  async function copyText(text, successMsg) {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(text);
      } else {
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);
      }
      showToast(successMsg);
    } catch (_) {
      showToast('No se pudo copiar');
    }
  }

  // -------------------- Catalog Builder --------------------
  function buildCatalog(data) {
    const catalog = [];
    const byId = new Map();
    const push = (item) => { catalog.push(item); byId.set(item.id, item); };

    data.hymns.forEach((h) => push({
      id: 'H_' + h.number,
      source: 'HIMNARIO',
      title: h.title,
      number: h.number,
      lyrics: h.lyrics,
      keyNote: h.keyNote || 'DO',
      isMinor: !!h.isMinor,
      subtitle: 'Himnario · Nº ' + h.number
    }));

    data.praises.forEach((p) => push({
      id: 'P_' + p.title,
      source: 'CARPETA',
      title: p.title,
      number: p.number,
      lyrics: p.lyrics,
      keyNote: p.keyNote || 'DO',
      isMinor: !!p.isMinor,
      subtitle: 'Carpeta · Nº ' + p.number
    }));

    // Coritos ANTES de Alabanzas (mismo orden que Android v2.1)
    data.chorusCategories.forEach((cat) => {
      const niceCat = formatNotaLabel(cat.name);
      cat.items.forEach((c) => push({
        id: c.id,
        source: 'CORITOS',
        title: c.name,
        number: null,
        lyrics: c.lyrics,
        keyNote: c.keyNote || 'DO',
        isMinor: !!c.isMinor,
        category: c.category || cat.name,
        badge: niceCat,
        subtitle: 'Coritos · ' + niceCat
      }));
    });

    data.otros.forEach((o) => push({
      id: 'A_' + o.title,
      source: 'ALABANZAS',
      title: o.title,
      number: null,
      lyrics: o.lyrics,
      keyNote: o.keyNote || 'DO',
      isMinor: !!o.isMinor,
      subtitle: 'Alabanzas'
    }));

    state.catalog = catalog;
    state.catalogById = byId;
  }

  // -------------------- Navigation Stack + Browser History --------------------
  function currentView() {
    return state.stack[state.stack.length - 1];
  }

  function navigate(view, opts) {
    closeOverlays();
    state.navTransition = (opts && opts.dir) ? opts.dir : 'forward';
    if (opts && opts.replace) {
      state.stack[state.stack.length - 1] = view;
      try { history.replaceState({ depth: state.stack.length - 1 }, ''); } catch (_) {}
    } else {
      state.stack.push(view);
      try { history.pushState({ depth: state.stack.length - 1 }, ''); } catch (_) {}
    }
    renderCurrent();
  }

  function goBack() {
    closeOverlays();
    if (state.stack.length > 1) {
      state.navTransition = 'back';
      state.stack.pop();
      renderCurrent();
    }
  }

  window.addEventListener('popstate', () => {
    closeOverlays();
    if (document.getElementById('drawer').classList.contains('open')) {
      closeDrawer();
      return;
    }
    if (state.stack.length > 1) {
      state.navTransition = 'back';
      state.stack.pop();
      renderCurrent();
    }
  });

  // -------------------- Drawer --------------------
  function renderDrawer() {
    const drawer = document.getElementById('drawer');
    const ver = (state.data && state.data.version) ? state.data.version : '2.1';
    drawer.innerHTML = `
      <div class="drawer-scroll">
        <div class="drawer-header">
          <h2 class="drawer-title">Menú</h2>
          <button class="topbar-icon-btn primary" id="drawer-close-btn" aria-label="Cerrar menú">${ICONS.close}</button>
        </div>
        <button class="drawer-item" data-nav="alabanzas">
          <span class="drawer-item-icon">${ICONS.note}</span>
          <span>Alabanzas</span>
        </button>
        <button class="drawer-item" data-nav="notaList">
          <span class="drawer-item-icon">${ICONS.queueMusic}</span>
          <span>Coritos</span>
        </button>
        <button class="drawer-item" data-nav="misListas">
          <span class="drawer-item-icon">${ICONS.playlist}</span>
          <span>Mis listas</span>
        </button>
        <div class="drawer-divider"></div>
        <div class="drawer-section-label">Himnos clasificados</div>
        <button class="drawer-item" data-nav="himnosFunebres">
          <span class="drawer-item-icon">${ICONS.church}</span>
          <span>Himnos Fúnebres</span>
        </button>
        <button class="drawer-item" data-nav="himnosPredica">
          <span class="drawer-item-icon">${ICONS.stories}</span>
          <span>Himnos de Predicación en la Calle</span>
        </button>
        <div class="drawer-divider"></div>
        <div class="drawer-section-label">Color del tema</div>
        <div class="drawer-accent-row">
          ${ACCENTS.map((a) => `
            <button class="accent-dot ${state.accent === a.id ? 'selected' : ''}"
                    data-accent="${a.id}"
                    style="background:${a.color}"
                    aria-label="Color ${a.label}"
                    title="${a.label}"></button>
          `).join('')}
        </div>
        ${!isAppInstalledStandalone() ? `
          <div class="drawer-divider"></div>
          <button class="drawer-install-cta" id="drawer-install-btn">
            <span class="drawer-install-cta-icon">${ICONS.iosShare}</span>
            <span class="drawer-install-cta-text">
              <strong>Instalar en iPhone (sin internet)</strong>
              <span>Ver pasos para agregar al inicio</span>
            </span>
          </button>
        ` : ''}
      </div>
      <div class="drawer-footer">Himnario Ipechi Tomé · v${escapeHtml(ver)}</div>
    `;

    drawer.querySelector('#drawer-close-btn').addEventListener('click', closeDrawer);
    drawer.querySelectorAll('[data-nav]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const target = btn.getAttribute('data-nav');
        closeDrawer();
        navigate({ route: target });
      });
    });
    drawer.querySelectorAll('[data-accent]').forEach((btn) => {
      btn.addEventListener('click', () => setAccent(btn.getAttribute('data-accent')));
    });
    const drawerInstallBtn = drawer.querySelector('#drawer-install-btn');
    if (drawerInstallBtn) {
      drawerInstallBtn.addEventListener('click', () => {
        closeDrawer();
        openInstallTutorialModal();
      });
    }
  }

  function openDrawer() {
    renderDrawer();
    document.getElementById('drawer-scrim').hidden = false;
    const d = document.getElementById('drawer');
    d.setAttribute('aria-hidden', 'false');
    requestAnimationFrame(() => d.classList.add('open'));
  }

  function closeDrawer() {
    const d = document.getElementById('drawer');
    d.classList.remove('open');
    d.setAttribute('aria-hidden', 'true');
    document.getElementById('drawer-scrim').hidden = true;
  }

  document.getElementById('drawer-scrim').addEventListener('click', closeDrawer);

  // -------------------- Overlays / Popovers --------------------
  function closeOverlays() {
    document.getElementById('overlay-root').innerHTML = '';
  }

  function openSearchModeMenu(anchorEl, searchByLyrics, supportsNumberSearch, onSelect) {
    closeOverlays();
    const rect = anchorEl.getBoundingClientRect();
    const root = document.getElementById('overlay-root');
    const backdrop = document.createElement('div');
    backdrop.className = 'popover-backdrop';
    backdrop.addEventListener('click', closeOverlays);

    const menu = document.createElement('div');
    menu.className = 'dropdown-menu';
    menu.style.left = Math.max(10, Math.min(window.innerWidth - 236, rect.left)) + 'px';
    menu.style.top = Math.min(window.innerHeight - 150, rect.bottom + 6) + 'px';
    menu.innerHTML = `
      <button class="dropdown-item ${!searchByLyrics ? 'selected' : ''}" data-mode="title">
        <span>${ICONS.title}</span>
        <span style="flex:1">
          ${supportsNumberSearch ? 'Por título o Nº' : 'Por título'}
          <span class="dropdown-item-sub">${supportsNumberSearch ? 'Ej: 120 o Gracia' : 'Filtra por nombre'}</span>
        </span>
        ${!searchByLyrics ? ICONS.check : ''}
      </button>
      <button class="dropdown-item ${searchByLyrics ? 'selected' : ''}" data-mode="lyrics">
        <span>${ICONS.subject}</span>
        <span style="flex:1">
          Por letra
          <span class="dropdown-item-sub">Busca dentro de las estrofas</span>
        </span>
        ${searchByLyrics ? ICONS.check : ''}
      </button>
    `;
    menu.querySelector('[data-mode="title"]').addEventListener('click', () => { closeOverlays(); onSelect(false); });
    menu.querySelector('[data-mode="lyrics"]').addEventListener('click', () => { closeOverlays(); onSelect(true); });

    root.appendChild(backdrop);
    root.appendChild(menu);
  }

  function openTransposeMenu(anchorEl, originalKeyNote, isMinor, onChanged) {
    closeOverlays();
    const rect = anchorEl.getBoundingClientRect();
    const root = document.getElementById('overlay-root');
    const backdrop = document.createElement('div');
    backdrop.className = 'popover-backdrop';
    backdrop.addEventListener('click', closeOverlays);

    const origRoot = TransposeEngine.rootOf(originalKeyNote || 'DO') || 'DO';
    const origIdx = TransposeEngine.noteIndex(origRoot) ?? 0;
    const suffix = isMinor ? 'm' : '';

    const menu = document.createElement('div');
    menu.className = 'dropdown-menu transpose-menu';

    const uiScale = 1 + (state.fontPercentage - 100) / 200;
    const menuScale = Math.min(uiScale, 1.40);
    const estWidth = Math.min(Math.round(268 * menuScale), window.innerWidth - 16);
    const leftPos = Math.max(8, Math.min(window.innerWidth - estWidth - 8, rect.left));
    const topPos = Math.max(8, Math.min(window.innerHeight - 240, rect.bottom + 6));
    menu.style.left = leftPos + 'px';
    menu.style.top = topPos + 'px';
    menu.style.maxHeight = Math.max(200, window.innerHeight - topPos - 14) + 'px';

    function renderMenuContent() {
      const canonicalNotes = TransposeEngine.scaleNotes(state.useFlats, false);
      const displayNotes = TransposeEngine.scaleNotes(state.useFlats, state.useAmericanNotation);
      const activeIdx = (((origIdx + state.semitones) % 12) + 12) % 12;
      const latinSelected = !state.useAmericanNotation;
      const sharpSelected = !state.useFlats;
      const origLabel = displayNotes[origIdx] + suffix;
      const showReset = state.semitones !== 0 || state.manualAccidentalChoice;

      menu.innerHTML = `
        <div class="transpose-card-body">
          <button type="button" class="transpose-switch-row" id="toggle-chords-item" role="switch" aria-checked="${state.showChords}">
            <span class="transpose-switch-label">
              <span class="transpose-switch-icon">${ICONS.note}</span>
              <span>Mostrar notas</span>
            </span>
            <span class="m3-switch ${state.showChords ? 'on' : ''}" aria-hidden="true">
              <span class="m3-switch-thumb"></span>
            </span>
          </button>

          <div class="transpose-divider"></div>

          <div class="transpose-section-header">
            <div class="notation-pill ${!latinSelected ? 'is-second' : ''}" role="group" aria-label="Sistema de notación">
              <span class="seg-slide-thumb" aria-hidden="true"></span>
              <button type="button" class="notation-btn ${latinSelected ? 'active' : ''}" data-notation="latin" aria-label="Cifrado latino DO RE MI" aria-pressed="${latinSelected}">DO</button>
              <button type="button" class="notation-btn ${!latinSelected ? 'active' : ''}" data-notation="american" aria-label="Cifrado americano C D E" aria-pressed="${!latinSelected}">C</button>
            </div>
            <div class="accidental-pill ${!sharpSelected ? 'is-second' : ''}" role="group" aria-label="Alteraciones">
              <span class="seg-slide-thumb" aria-hidden="true"></span>
              <button type="button" class="accidental-btn ${sharpSelected ? 'active' : ''}" data-acc="sharp" aria-label="Sostenidos" aria-pressed="${sharpSelected}">♯</button>
              <button type="button" class="accidental-btn ${!sharpSelected ? 'active' : ''}" data-acc="flat" aria-label="Bemoles" aria-pressed="${!sharpSelected}">♭</button>
            </div>
          </div>

          <div class="transpose-grid">
            ${displayNotes.map((n, idx) => {
              const isSel = idx === activeIdx;
              const isOrig = idx === origIdx;
              const canonicalKey = canonicalNotes[idx];
              return `
                <button type="button"
                        class="transpose-key-tile ${isSel ? 'selected' : ''} ${isOrig && !isSel ? 'original' : ''}"
                        data-key="${canonicalKey}">
                  ${formatChordHtml(n + suffix)}
                </button>
              `;
            }).join('')}
          </div>

          ${showReset ? `
            <button type="button" class="transpose-reset-btn" id="btn-reset-key">
              ${ICONS.refresh}
              <span>Volver a original (${formatChordHtml(origLabel)})</span>
            </button>
          ` : ''}

          <div class="transpose-divider"></div>

          <div class="transpose-colors-row">
            <span class="transpose-section-label">Color</span>
            <div class="transpose-colors-dots">
              ${CHORD_THEMES.map((c) => `
                <button type="button"
                        class="chord-color-dot ${state.chordColorTheme === c ? 'selected' : ''}"
                        data-chord-color="${c}"
                        style="background:var(--chord-${c})"
                        aria-label="Color de acordes ${c}"></button>
              `).join('')}
            </div>
          </div>
        </div>
      `;

      menu.querySelector('#toggle-chords-item').addEventListener('click', () => {
        state.showChords = !state.showChords;
        localStorage.setItem('himnario_show_chords', String(state.showChords));
        renderMenuContent();
        onChanged();
      });

      menu.querySelectorAll('[data-notation]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const nextAmerican = btn.getAttribute('data-notation') === 'american';
          if (state.useAmericanNotation === nextAmerican) return;
          state.useAmericanNotation = nextAmerican;
          localStorage.setItem('himnario_american_notation', String(state.useAmericanNotation));
          const pill = menu.querySelector('.notation-pill');
          if (pill) pill.classList.toggle('is-second', nextAmerican);
          menu.querySelectorAll('[data-notation]').forEach((b) => {
            const active = (b.getAttribute('data-notation') === 'american') === nextAmerican;
            b.classList.toggle('active', active);
            b.setAttribute('aria-pressed', String(active));
          });
          setTimeout(() => { renderMenuContent(); }, 210);
          onChanged();
        });
      });

      menu.querySelectorAll('[data-acc]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const nextFlat = btn.getAttribute('data-acc') === 'flat';
          if (state.useFlats === nextFlat && state.manualAccidentalChoice) return;
          state.useFlats = nextFlat;
          state.manualAccidentalChoice = true;
          saveCurrentSongKeyState();
          const pill = menu.querySelector('.accidental-pill');
          if (pill) pill.classList.toggle('is-second', nextFlat);
          menu.querySelectorAll('[data-acc]').forEach((b) => {
            const active = (b.getAttribute('data-acc') === 'flat') === nextFlat;
            b.classList.toggle('active', active);
            b.setAttribute('aria-pressed', String(active));
          });
          setTimeout(() => { renderMenuContent(); }, 210);
          onChanged();
        });
      });

      menu.querySelectorAll('[data-key]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const chosen = btn.getAttribute('data-key');
          const shift = TransposeEngine.calculateSemitones(origRoot, chosen);
          state.semitones = shift;
          if (shift === 0 && !state.manualAccidentalChoice) {
            state.useFlats = TransposeEngine.prefersFlatsForShift(originalKeyNote, !!isMinor, 0);
          } else if (chosen.includes('#') || chosen.includes('♯')) {
            state.useFlats = false;
          } else if (chosen.includes('b') || chosen.includes('♭')) {
            state.useFlats = true;
          } else if (!state.manualAccidentalChoice) {
            state.useFlats = TransposeEngine.prefersFlatsForShift(originalKeyNote, !!isMinor, shift);
          }
          saveCurrentSongKeyState();
          if (!state.showChords) {
            state.showChords = true;
            localStorage.setItem('himnario_show_chords', 'true');
          }
          closeOverlays();
          onChanged();
        });
      });

      const resetBtn = menu.querySelector('#btn-reset-key');
      if (resetBtn) {
        resetBtn.addEventListener('click', () => {
          state.semitones = 0;
          state.useFlats = TransposeEngine.prefersFlatsForShift(originalKeyNote, !!isMinor, 0);
          state.manualAccidentalChoice = false;
          saveCurrentSongKeyState();
          closeOverlays();
          onChanged();
        });
      }

      menu.querySelectorAll('[data-chord-color]').forEach((btn) => {
        btn.addEventListener('click', () => {
          state.chordColorTheme = btn.getAttribute('data-chord-color');
          localStorage.setItem('himnario_chord_color', state.chordColorTheme);
          renderMenuContent();
          onChanged();
        });
      });
    }

    renderMenuContent();
    root.appendChild(backdrop);
    root.appendChild(menu);
  }

  // -------------------- Shared Component Builders --------------------
  function fontControlsHtml() {
    return `
      <div class="font-controls" aria-label="Tamaño de letra">
        <button class="font-ctrl-btn" data-font="-10" ${state.fontPercentage <= 60 ? 'disabled' : ''} aria-label="Reducir tamaño de letra">A−</button>
        <span class="font-ctrl-divider"></span>
        <span class="font-ctrl-pct">${state.fontPercentage}%</span>
        <span class="font-ctrl-divider"></span>
        <button class="font-ctrl-btn" data-font="10" ${state.fontPercentage >= 200 ? 'disabled' : ''} aria-label="Aumentar tamaño de letra">A+</button>
      </div>
    `;
  }

  function bindFontControls(container) {
    container.querySelectorAll('[data-font]').forEach((btn) => {
      btn.addEventListener('click', () => changeFontPercentage(parseInt(btn.getAttribute('data-font'), 10)));
    });
  }

  function searchFieldHtml({ value, placeholder, byLyrics, elevated }) {
    return `
      <div class="search-pill ${elevated ? 'elevated' : ''}" data-search-pill>
        <button type="button" class="search-mode-btn ${byLyrics ? 'lyrics-mode' : ''}" data-search-mode>
          <span>${byLyrics ? 'Letra' : 'Título'}</span>
          ${ICONS.down}
        </button>
        <span class="search-mode-divider"></span>
        <input class="search-input" type="search" enterkeyhint="search" autocomplete="off" spellcheck="false"
               value="${escapeHtml(value)}" placeholder="${escapeHtml(placeholder)}" aria-label="${escapeHtml(placeholder)}" />
        ${value
          ? `<button type="button" class="search-trailing-btn" data-search-clear aria-label="Limpiar búsqueda">${ICONS.close}</button>`
          : `<span class="search-trailing-btn" aria-hidden="true">${ICONS.search}</span>`
        }
      </div>
    `;
  }

  function bindScrollHeaderEffects(scrollEl, headerEl, shadowEl, fabEl, onCollapseChange) {
    let collapsed = false;
    function update() {
      const y = scrollEl.scrollTop;
      const scrolled = y > 0;
      if (headerEl) headerEl.classList.toggle('scrolled', scrolled);
      if (shadowEl) shadowEl.classList.toggle('visible', scrolled);
      if (fabEl) fabEl.classList.toggle('visible', y > 240);

      const hasOverflow = scrollEl.scrollHeight > scrollEl.clientHeight + 24;
      let nextCollapsed = collapsed;
      if (y === 0) nextCollapsed = false;
      else if (y > 42 && hasOverflow) nextCollapsed = true;
      else if (y < 10) nextCollapsed = false;

      if (nextCollapsed !== collapsed) {
        collapsed = nextCollapsed;
        if (onCollapseChange) onCollapseChange(collapsed);
      }
    }
    scrollEl.addEventListener('scroll', update, { passive: true });
    if (fabEl) {
      fabEl.addEventListener('click', () => scrollEl.scrollTo({ top: 0, behavior: 'smooth' }));
    }
  }

  function screenAnimClass() {
    if (state.navTransition === 'back') return 'enter-back';
    if (state.navTransition === 'none') return 'enter-none';
    return '';
  }

  // -------------------- Screen: Home (Himnario / Carpeta) --------------------
  function renderHome(app) {
    let isCarpeta = state.homeTab === 'carpeta';
    const ss = state.searchState.home;
    const dark = isDarkNow();
    const ver = (state.data && state.data.version) ? state.data.version : '2.3.1';
    const homePlaceholder = () => isCarpeta
      ? (ss.byLyrics ? 'Letra en Carpeta' : 'Nº o título en Carpeta')
      : (ss.byLyrics ? 'Letra en Himnario' : 'Nº o título en Himnario');
    const placeholder = homePlaceholder();

    const tabletFactor = getTabletFactor();
    const isTablet = tabletFactor > 1.0;
    const isLandscape = window.innerWidth >= 560 && window.innerWidth > window.innerHeight;
    const uiScale = (1 + (state.fontPercentage - 100) / 200) * tabletFactor;
    const paneWidth = Math.max(240, window.innerWidth - 16);
    const homeBarScale = Math.min(uiScale, Math.max(0.75, paneWidth / 248));
    const landscapeControlsScale = Math.min(uiScale, isTablet ? 1.55 : 1.32);

    const topRowHtml = `
      <div class="topbar-wrap" style="--bar-scale:${homeBarScale.toFixed(3)}">
        <div class="topbar-row">
          <div class="home-left-capsule">
            <button class="home-menu-btn" id="open-menu-btn" aria-label="Menú">${ICONS.menu}</button>
            <span class="home-capsule-divider"></span>
            <button class="home-theme-btn" id="toggle-theme-btn" aria-label="Cambiar tema"
                    style="color:${dark ? 'var(--theme-icon-moon)' : 'var(--theme-icon-sun)'}">
              ${dark ? ICONS.moon : ICONS.sun}
            </button>
          </div>
          <div class="home-mini-logo-center" id="home-mini-logo">
            <img src="./icons/escudo.png" alt="Himnario Ipechi Tomé" />
          </div>
          ${fontControlsHtml()}
        </div>
        <div class="home-brand-collapse" id="home-brand-box">
          <img class="home-brand-logo" src="./icons/escudo.png" alt="" />
          <h1 class="home-brand-title">Himnario Ipechi Tomé</h1>
        </div>
      </div>
    `;

    const tabsHtml = `
      <div class="repertoire-selector-wrap ${isTablet ? 'tablet-centered' : ''}" style="--bar-scale:${homeBarScale.toFixed(3)}">
        <div class="repertoire-selector ${isCarpeta ? 'carpeta' : ''}" role="tablist">
          <div class="repertoire-pill-indicator" aria-hidden="true"></div>
          <button class="repertoire-tab ${!isCarpeta ? 'active' : ''}" data-tab="himnario" role="tab" aria-selected="${!isCarpeta}">
            ${ICONS.book}<span>Himnario</span>
          </button>
          <button class="repertoire-tab ${isCarpeta ? 'active' : ''}" data-tab="carpeta" role="tab" aria-selected="${isCarpeta}">
            ${ICONS.carpeta}<span>Carpeta</span>
          </button>
        </div>
      </div>
    `;

    const searchHtml = `<div class="search-wrap ${isTablet && !isLandscape ? 'tablet-centered' : ''}">${searchFieldHtml({ value: ss.text, placeholder, byLyrics: ss.byLyrics, elevated: false })}</div>`;

    if (isLandscape) {
      const compactSidebar = !isTablet;
      app.innerHTML = `
        <div class="screen ${screenAnimClass()}">
          <div class="home-layout ${isTablet ? 'tablet-landscape' : 'phone-landscape'}">
            <aside class="landscape-sidebar ${compactSidebar ? 'compact' : ''}" aria-label="Menú de secciones">
              ${compactSidebar ? `
                <div class="sidebar-compact-header">
                  <div class="sidebar-compact-brand">
                    <img src="./icons/escudo.png" alt="Himnario Ipechi Tomé" />
                    <span>Himnario</span>
                  </div>
                  <button class="sidebar-theme-circle" id="toggle-theme-btn" aria-label="Cambiar tema"
                          style="color:${dark ? 'var(--theme-icon-moon)' : 'var(--theme-icon-sun)'}">
                    ${dark ? ICONS.moon : ICONS.sun}
                  </button>
                </div>
              ` : `
                <div class="sidebar-tablet-header">
                  <img src="./icons/escudo.png" alt="Himnario Ipechi Tomé" />
                  <div class="sidebar-tablet-brand-text">
                    <strong>Himnario</strong>
                    <span>Ipechi Tomé</span>
                  </div>
                </div>
              `}
              <div class="sidebar-scroll-wrap">
                <div class="sidebar-scroll-list" id="sidebar-scroll">
                  <button class="sidebar-row ${!isCarpeta ? 'active' : ''}" data-tab="himnario" aria-selected="${!isCarpeta}">
                    <span class="sidebar-row-icon">${ICONS.book}</span><span>Himnario</span>
                  </button>
                  <button class="sidebar-row ${isCarpeta ? 'active' : ''}" data-tab="carpeta" aria-selected="${isCarpeta}">
                    <span class="sidebar-row-icon">${ICONS.carpeta}</span><span>Carpeta</span>
                  </button>
                  <div class="sidebar-divider"></div>
                  <button class="sidebar-row" data-nav="notaList">
                    <span class="sidebar-row-icon">${ICONS.queueMusic}</span><span>Coritos</span>
                  </button>
                  <button class="sidebar-row" data-nav="alabanzas">
                    <span class="sidebar-row-icon">${ICONS.note}</span><span>Alabanzas</span>
                  </button>
                  <button class="sidebar-row" data-nav="misListas">
                    <span class="sidebar-row-icon">${ICONS.playlist}</span><span>Mis listas</span>
                  </button>
                  <div class="sidebar-divider"></div>
                  <div class="sidebar-section-label">Himnos clasificados</div>
                  <button class="sidebar-row" data-nav="himnosFunebres">
                    <span class="sidebar-row-icon">${ICONS.church}</span><span>Himnos Fúnebres</span>
                  </button>
                  <button class="sidebar-row" data-nav="himnosPredica">
                    <span class="sidebar-row-icon">${ICONS.stories}</span><span>Predicación en la Calle</span>
                  </button>
                  <div class="sidebar-divider"></div>
                  <div class="sidebar-section-label">Color del tema</div>
                  <div class="sidebar-accent-row">
                    ${ACCENTS.map((a) => `
                      <button class="accent-dot ${state.accent === a.id ? 'selected' : ''}"
                              data-accent="${a.id}"
                              style="background:${a.color}"
                              aria-label="Color ${a.label}"
                              title="${a.label}"></button>
                    `).join('')}
                  </div>
                  ${compactSidebar ? `<div class="sidebar-compact-version">v${escapeHtml(ver)}</div>` : ''}
                </div>
                <div class="sidebar-scrollbar-track" id="sidebar-track" hidden>
                  <div class="sidebar-scrollbar-thumb" id="sidebar-thumb"></div>
                </div>
              </div>
              ${!compactSidebar ? `
                <div class="sidebar-tablet-footer">
                  <button class="sidebar-theme-pill" id="toggle-theme-btn">
                    <span style="color:${dark ? 'var(--theme-icon-moon)' : 'var(--theme-icon-sun)'}">${dark ? ICONS.moon : ICONS.sun}</span>
                    <span>${dark ? 'Tema oscuro' : 'Tema claro'}</span>
                  </button>
                  <div class="sidebar-tablet-version">Himnario Ipechi Tomé · v${escapeHtml(ver)}</div>
                </div>
              ` : ''}
            </aside>
            <div class="home-right-pane">
              <div class="landscape-right-topbar" style="--bar-scale:${landscapeControlsScale.toFixed(3)}">
                <div class="landscape-search-slot">
                  ${searchFieldHtml({ value: ss.text, placeholder, byLyrics: ss.byLyrics, elevated: false })}
                </div>
                ${fontControlsHtml()}
              </div>
              <div class="list-scroll-wrap">
                <div class="list-top-shadow" id="list-shadow"></div>
                <div class="scroll-area" id="home-scroll">
                  <div class="song-list ${isTablet ? 'tablet-landscape-list' : ''}" id="home-list"></div>
                </div>
              </div>
            </div>
          </div>
          <div class="fab-stack">
            <button class="fab-scroll-top" id="fab-top" aria-label="Ir al inicio">${ICONS.up}</button>
          </div>
        </div>
      `;
    } else {
      app.innerHTML = `
        <div class="screen ${screenAnimClass()}">
          <div class="header-surface animate-scroll" id="home-header">
            ${topRowHtml}
            ${tabsHtml}
            ${searchHtml}
          </div>
          <div class="list-scroll-wrap">
            <div class="list-top-shadow" id="list-shadow"></div>
            <div class="scroll-area" id="home-scroll">
              <div class="song-list ${isTablet ? 'tablet-centered' : ''}" id="home-list"></div>
            </div>
          </div>
          <div class="fab-stack">
            <button class="fab-scroll-top" id="fab-top" aria-label="Ir al inicio">${ICONS.up}</button>
          </div>
        </div>
      `;
    }

    const menuBtn = app.querySelector('#open-menu-btn');
    if (menuBtn) menuBtn.addEventListener('click', openDrawer);
    const themeBtn = app.querySelector('#toggle-theme-btn');
    if (themeBtn) themeBtn.addEventListener('click', toggleTheme);
    bindFontControls(app);

    const listEl = app.querySelector('#home-list');
    const scrollEl = app.querySelector('#home-scroll');
    const searchPill = app.querySelector('[data-search-pill]');
    const inputEl = app.querySelector('.search-input');
    const selectorEl = app.querySelector('.repertoire-selector');

    app.querySelectorAll('[data-tab]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const tab = btn.getAttribute('data-tab');
        if (state.homeTab !== tab) {
          state.homeTab = tab;
          isCarpeta = tab === 'carpeta';
          if (selectorEl) selectorEl.classList.toggle('carpeta', isCarpeta);
          app.querySelectorAll('[data-tab]').forEach((b) => {
            const active = b.getAttribute('data-tab') === tab;
            b.classList.toggle('active', active);
            b.setAttribute('aria-selected', String(active));
          });
          if (ss.text) {
            ss.text = '';
            inputEl.value = '';
            updateSearchClearIcon(app, '', () => {});
          }
          inputEl.placeholder = homePlaceholder();
          inputEl.blur();
          scrollEl.scrollTop = 0;
          populateList();
        }
      });
    });

    app.querySelectorAll('.landscape-sidebar [data-nav]').forEach((btn) => {
      btn.addEventListener('click', () => {
        navigate({ route: btn.getAttribute('data-nav') });
      });
    });

    app.querySelectorAll('.landscape-sidebar [data-accent]').forEach((btn) => {
      btn.addEventListener('click', () => setAccent(btn.getAttribute('data-accent')));
    });

    // Barra vertical dinámica del menú lateral (Opción A — 1:1 con Android)
    const sidebarScroll = app.querySelector('#sidebar-scroll');
    const sidebarTrack = app.querySelector('#sidebar-track');
    const sidebarThumb = app.querySelector('#sidebar-thumb');
    if (sidebarScroll && sidebarTrack && sidebarThumb) {
      const updateSidebarScrollbar = () => {
        const maxScroll = sidebarScroll.scrollHeight - sidebarScroll.clientHeight;
        if (maxScroll <= 2) {
          sidebarTrack.hidden = true;
          sidebarScroll.classList.remove('has-overflow');
          return;
        }
        sidebarTrack.hidden = false;
        sidebarScroll.classList.add('has-overflow');
        const trackH = sidebarTrack.clientHeight || sidebarScroll.clientHeight;
        const thumbFraction = Math.max(0.18, Math.min(0.85, sidebarScroll.clientHeight / sidebarScroll.scrollHeight));
        const thumbH = Math.max(24, trackH * thumbFraction);
        const maxTravel = Math.max(0, trackH - thumbH);
        const progress = Math.max(0, Math.min(1, sidebarScroll.scrollTop / maxScroll));
        sidebarThumb.style.height = `${thumbH}px`;
        sidebarThumb.style.transform = `translateY(${(progress * maxTravel).toFixed(1)}px)`;
      };
      sidebarScroll.addEventListener('scroll', updateSidebarScrollbar, { passive: true });
      requestAnimationFrame(updateSidebarScrollbar);
    }

    function populateList() {
      const query = normalizeForSearch(ss.text);
      const source = isCarpeta ? state.data.praises : state.data.hymns;
      let items;
      if (!query) {
        items = source.map((s) => ({ song: s, snippet: null }));
      } else if (ss.byLyrics) {
        items = [];
        for (const s of source) {
          const snip = findMatchingLyricLine(s.lyrics, query);
          if (snip) items.push({ song: s, snippet: snip });
        }
      } else {
        items = source
          .filter((s) => matchesRepertoireSearch(s.number, s.title, query))
          .map((s) => ({ song: s, snippet: null }));
      }

      if (items.length === 0) {
        listEl.innerHTML = `<div class="empty-msg">${isCarpeta ? 'No se encontraron canciones en Carpeta.' : 'No se encontraron himnos.'}</div>`;
        return;
      }

      listEl.innerHTML = items.map(({ song, snippet }) => {
        const displayTitle = isCarpeta ? song.title.toUpperCase() : song.title;
        const titleHtml = snippet === null ? highlightTextHtml(displayTitle, query, true) : escapeHtml(displayTitle);
        return `
          <button class="song-row" data-song-num="${song.number}">
            <span class="song-row-num-wrap">
              <span class="song-row-num">${song.number}</span>
              <span class="song-row-dot"></span>
            </span>
            <span class="song-row-text">
              <span class="song-row-title single-line">${titleHtml}</span>
              ${snippet ? `<span class="song-row-snippet">${highlightTextHtml(snippet, query, false)}</span>` : ''}
            </span>
          </button>
        `;
      }).join('');

      listEl.querySelectorAll('.song-row').forEach((row) => {
        row.addEventListener('click', () => {
          const num = parseInt(row.getAttribute('data-song-num'), 10);
          if (isCarpeta) {
            const idx = state.data.praises.findIndex((p) => p.number === num);
            if (idx >= 0) navigate({ route: 'lyrics', kind: 'carpeta', index: idx });
          } else {
            const idx = state.data.hymns.findIndex((h) => h.number === num);
            if (idx >= 0) navigate({ route: 'lyrics', kind: 'himnario', index: idx });
          }
        });
      });
    }

    populateList();

    inputEl.addEventListener('input', () => {
      ss.text = inputEl.value;
      scrollEl.scrollTop = 0;
      updateSearchClearIcon(app, ss.text, () => {
        ss.text = '';
        inputEl.value = '';
        scrollEl.scrollTop = 0;
        populateList();
        inputEl.focus();
      });
      populateList();
    });

    const clearBtn = app.querySelector('[data-search-clear]');
    if (clearBtn) {
      clearBtn.addEventListener('click', () => {
        ss.text = '';
        renderCurrent();
      });
    }

    app.querySelector('[data-search-mode]').addEventListener('click', (e) => {
      openSearchModeMenu(e.currentTarget, ss.byLyrics, true, (byLyrics) => {
        ss.byLyrics = byLyrics;
        renderCurrent();
      });
    });

    bindScrollHeaderEffects(
      scrollEl,
      app.querySelector('#home-header'),
      app.querySelector('#list-shadow'),
      app.querySelector('#fab-top'),
      isLandscape ? null : (collapsed) => {
        const brand = app.querySelector('#home-brand-box');
        const mini = app.querySelector('#home-mini-logo');
        if (brand) brand.classList.toggle('collapsed', collapsed);
        if (mini) mini.classList.toggle('visible', collapsed);
        if (searchPill) searchPill.classList.toggle('elevated', collapsed || scrollEl.scrollTop > 0);
      }
    );
    if (!isLandscape) {
      scrollEl.addEventListener('scroll', () => {
        if (searchPill) searchPill.classList.toggle('elevated', scrollEl.scrollTop > 0);
      }, { passive: true });
    }
  }

  function updateSearchClearIcon(scope, val, onClear) {
    const pill = scope.querySelector('[data-search-pill]');
    if (!pill) return;
    const existing = pill.querySelector('.search-trailing-btn');
    if (!existing) return;
    if (val && existing.tagName !== 'BUTTON') {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'search-trailing-btn';
      btn.setAttribute('data-search-clear', '');
      btn.setAttribute('aria-label', 'Limpiar búsqueda');
      btn.innerHTML = ICONS.close;
      btn.addEventListener('click', () => {
        onClear();
        updateSearchClearIcon(scope, '', onClear);
      });
      existing.replaceWith(btn);
    } else if (!val && existing.tagName === 'BUTTON') {
      const span = document.createElement('span');
      span.className = 'search-trailing-btn';
      span.setAttribute('aria-hidden', 'true');
      span.innerHTML = ICONS.search;
      existing.replaceWith(span);
    }
  }

  // -------------------- Standard TopBar HTML Helper --------------------
  function computeToolbarScale(nominalWidth) {
    const uiScale = (1 + (state.fontPercentage - 100) / 200) * getTabletFactor();
    const avail = Math.max(240, (window.innerWidth || 360) - 16);
    return Math.min(uiScale, Math.max(0.75, avail / nominalWidth));
  }

  function standardTopBarHtml({ title, copyable, isLyrics, readerNumber, hasChords, activeKeyLabel, flat }) {
    const actionCount = 1 + (copyable ? 1 : 0) + (isLyrics ? 1 : 0);
    const hasReaderNumber = Boolean(isLyrics && readerNumber);
    const hasActiveKeyPill = Boolean(isLyrics && hasChords && state.showChords);
    const keyBadgeExtra = hasActiveKeyPill ? 26 : 0;
    const baseActionW = hasReaderNumber ? (hasActiveKeyPill ? 34 : 36) : 44;
    const actionsWidth = baseActionW * actionCount + keyBadgeExtra;
    const fontControlsWidth = 114;
    const nominalWidth = hasReaderNumber
      ? Math.max(actionsWidth, fontControlsWidth) * 2 + 44
      : (!isLyrics && title ? actionsWidth + fontControlsWidth + 80 : actionsWidth + fontControlsWidth);
    const barScale = computeToolbarScale(nominalWidth);
    const rowClasses = [
      'topbar-row',
      hasReaderNumber ? 'lyrics-number-bar' : '',
      hasReaderNumber && hasActiveKeyPill ? 'has-key-pill' : ''
    ].filter(Boolean).join(' ');

    return `
      <div class="header-surface ${flat ? '' : 'animate-scroll'}" id="std-header" style="--bar-scale:${barScale.toFixed(3)}">
        <div class="topbar-wrap">
          <div class="${rowClasses}">
            <button class="topbar-icon-btn primary" id="btn-back" aria-label="Volver">${ICONS.back}</button>
            ${copyable ? `<button class="topbar-icon-btn" id="btn-copy" aria-label="Copiar">${ICONS.copy}</button>` : ''}
            ${isLyrics ? (
              hasActiveKeyPill
                ? `<button class="key-badge-pill" id="btn-chords" aria-label="Opciones de transposición">${ICONS.note}<span>${formatChordHtml(activeKeyLabel)}</span></button>`
                : `<button class="topbar-icon-btn" id="btn-chords" ${hasChords ? '' : 'disabled'} aria-label="Opciones de transposición">${hasChords ? ICONS.noteOutline : ICONS.note}</button>`
            ) : ''}
            ${!isLyrics && title ? `<div class="topbar-inline-title-slot"><div class="topbar-inline-title" id="inline-title">${escapeHtml(title)}</div></div>` : ''}
            ${hasReaderNumber ? `<div class="topbar-reader-number">${escapeHtml(readerNumber)}</div>` : ''}
            ${fontControlsHtml()}
          </div>
          ${!isLyrics && title ? `
            <div class="topbar-expanded-title-wrap" id="expanded-title-wrap">
              <h1 class="topbar-expanded-title">${escapeHtml(title)}</h1>
            </div>
          ` : ''}
        </div>
      </div>
    `;
  }

  // -------------------- Screen: Alabanzas (Otros) --------------------
  function renderAlabanzas(app) {
    const ss = state.searchState.alabanzas;
    const placeholder = ss.byLyrics ? 'Buscar letra en alabanzas' : 'Buscar alabanzas';
    const barScale = computeToolbarScale(44 + 114 + 80);

    app.innerHTML = `
      <div class="screen ${screenAnimClass()}">
        <div class="header-surface animate-scroll" id="std-header" style="--bar-scale:${barScale.toFixed(3)}">
          <div class="topbar-wrap">
            <div class="topbar-row">
              <button class="topbar-icon-btn primary" id="btn-back" aria-label="Volver">${ICONS.back}</button>
              <div class="topbar-inline-title-slot"><div class="topbar-inline-title" id="inline-title">Alabanzas</div></div>
              ${fontControlsHtml()}
            </div>
            <div class="topbar-expanded-title-wrap" id="expanded-title-wrap">
              <h1 class="topbar-expanded-title">Alabanzas</h1>
            </div>
          </div>
          <div class="search-wrap">${searchFieldHtml({ value: ss.text, placeholder, byLyrics: ss.byLyrics, elevated: false })}</div>
        </div>
        <div class="list-scroll-wrap">
          <div class="list-top-shadow" id="list-shadow"></div>
          <div class="scroll-area" id="page-scroll">
            <div class="song-list" id="page-list"></div>
          </div>
        </div>
        <div class="fab-stack">
          <button class="fab-scroll-top" id="fab-top" aria-label="Ir al inicio">${ICONS.up}</button>
        </div>
      </div>
    `;

    app.querySelector('#btn-back').addEventListener('click', goBack);
    bindFontControls(app);
    const listEl = app.querySelector('#page-list');
    const scrollEl = app.querySelector('#page-scroll');
    const inputEl = app.querySelector('.search-input');
    const searchPill = app.querySelector('[data-search-pill]');

    function populate() {
      const q = normalizeForSearch(ss.text);
      let items;
      if (!q) items = state.data.otros.map((o, idx) => ({ item: o, idx, snippet: null }));
      else if (ss.byLyrics) {
        items = [];
        state.data.otros.forEach((o, idx) => {
          const s = findMatchingLyricLine(o.lyrics, q);
          if (s) items.push({ item: o, idx, snippet: s });
        });
      } else {
        items = state.data.otros
          .map((o, idx) => ({ item: o, idx, snippet: null }))
          .filter(({ item }) => matchesTitleSearch(item.title, q));
      }

      if (items.length === 0) {
        listEl.innerHTML = '<div class="empty-msg">No se encontraron alabanzas.</div>';
        return;
      }
      listEl.innerHTML = items.map(({ item, idx, snippet }) => `
        <button class="song-row" data-idx="${idx}">
          <span class="song-row-icon">${ICONS.note}</span>
          <span class="song-row-text">
            <span class="song-row-title">${snippet === null ? highlightTextHtml(item.title, q, false) : escapeHtml(item.title)}</span>
            ${snippet ? `<span class="song-row-snippet">${highlightTextHtml(snippet, q, false)}</span>` : ''}
          </span>
        </button>
      `).join('');
      listEl.querySelectorAll('.song-row').forEach((row) => {
        row.addEventListener('click', () => navigate({ route: 'lyrics', kind: 'alabanzas', index: parseInt(row.getAttribute('data-idx'), 10) }));
      });
    }
    populate();

    inputEl.addEventListener('input', () => {
      ss.text = inputEl.value;
      scrollEl.scrollTop = 0;
      updateSearchClearIcon(app, ss.text, () => { ss.text = ''; inputEl.value = ''; populate(); inputEl.focus(); });
      populate();
    });
    const clearBtn = app.querySelector('[data-search-clear]');
    if (clearBtn) clearBtn.addEventListener('click', () => { ss.text = ''; renderCurrent(); });
    app.querySelector('[data-search-mode]').addEventListener('click', (e) => {
      openSearchModeMenu(e.currentTarget, ss.byLyrics, false, (byLyrics) => { ss.byLyrics = byLyrics; renderCurrent(); });
    });

    bindScrollHeaderEffects(scrollEl, app.querySelector('#std-header'), app.querySelector('#list-shadow'), app.querySelector('#fab-top'), (collapsed) => {
      app.querySelector('#expanded-title-wrap').classList.toggle('collapsed', collapsed);
      app.querySelector('#inline-title').classList.toggle('visible', collapsed);
    });
    scrollEl.addEventListener('scroll', () => {
      if (searchPill) searchPill.classList.toggle('elevated', scrollEl.scrollTop > 0);
    }, { passive: true });
  }

  // -------------------- Screen: Coritos (NotaList — header plano, igual a Android) --------------------
  function getAllCorosSorted() {
    return state.data.chorusCategories
      .flatMap((cat) => cat.items)
      .slice()
      .sort((a, b) => normalizeForSort(a.name).localeCompare(normalizeForSort(b.name)));
  }

  function renderNotaList(app) {
    const ss = state.searchState.notaList;
    const placeholder = ss.byLyrics ? 'Buscar letra en coritos' : 'Buscar coritos';
    const allCoros = getAllCorosSorted();
    const barScale = computeToolbarScale(44 + 114 + 80);

    app.innerHTML = `
      <div class="screen ${screenAnimClass()}">
        <div class="header-surface" id="std-header" style="--bar-scale:${barScale.toFixed(3)}">
          <div class="topbar-wrap">
            <div class="topbar-row">
              <button class="topbar-icon-btn primary" id="btn-back" aria-label="Volver">${ICONS.back}</button>
              ${fontControlsHtml()}
            </div>
            <div class="topbar-expanded-title-wrap">
              <h1 class="topbar-expanded-title">Coritos</h1>
            </div>
          </div>
          <div class="search-wrap">${searchFieldHtml({ value: ss.text, placeholder, byLyrics: ss.byLyrics, elevated: false })}</div>
        </div>
        <div class="list-scroll-wrap">
          <div class="scroll-area" id="page-scroll">
            <div id="nota-content"></div>
          </div>
        </div>
        <div class="fab-stack">
          <button class="fab-scroll-top" id="fab-top" aria-label="Ir al inicio">${ICONS.up}</button>
        </div>
      </div>
    `;

    app.querySelector('#btn-back').addEventListener('click', goBack);
    bindFontControls(app);
    const contentEl = app.querySelector('#nota-content');
    const scrollEl = app.querySelector('#page-scroll');
    const inputEl = app.querySelector('.search-input');

    function populate() {
      const q = normalizeForSearch(ss.text);
      if (!q) {
        contentEl.className = 'nota-list';
        contentEl.innerHTML = `
          <button class="primary-pill-btn" id="btn-all-choruses">Ver todos los coritos</button>
          ${state.data.chorusCategories.map((cat) => `
            <button class="nota-block" data-nota="${escapeHtml(cat.name)}">${escapeHtml(formatNotaLabel(cat.name))}</button>
          `).join('')}
        `;
        contentEl.querySelector('#btn-all-choruses').addEventListener('click', () => navigate({ route: 'allChoruses' }));
        contentEl.querySelectorAll('[data-nota]').forEach((b) => {
          b.addEventListener('click', () => navigate({ route: 'chorusList', nota: b.getAttribute('data-nota') }));
        });
        return;
      }

      contentEl.className = 'song-list';
      let matches;
      if (ss.byLyrics) {
        matches = [];
        allCoros.forEach((c, idx) => {
          const s = findMatchingLyricLine(c.lyrics, q);
          if (s) matches.push({ c, idx, snippet: s });
        });
      } else {
        matches = allCoros
          .map((c, idx) => ({ c, idx, snippet: null }))
          .filter(({ c }) => matchesTitleSearch(c.name, q));
      }

      if (matches.length === 0) {
        contentEl.innerHTML = '<div class="empty-msg">No se encontraron coritos.</div>';
        return;
      }

      contentEl.innerHTML = matches.map(({ c, idx, snippet }) => `
        <button class="song-row" data-cidx="${idx}">
          <span class="song-row-icon">${ICONS.note}</span>
          <span class="song-row-text">
            <span class="song-row-title">
              ${snippet === null ? highlightTextHtml(c.name, q, false) : escapeHtml(c.name)}
              <span class="song-row-cat">${escapeHtml(formatNotaLabel(c.category))}</span>
            </span>
            ${snippet ? `<span class="song-row-snippet">${highlightTextHtml(snippet, q, false)}</span>` : ''}
          </span>
        </button>
      `).join('');
      contentEl.querySelectorAll('.song-row').forEach((row) => {
        row.addEventListener('click', () => {
          navigate({ route: 'lyrics', kind: 'coritos', allCategories: true, index: parseInt(row.getAttribute('data-cidx'), 10) });
        });
      });
    }
    populate();

    inputEl.addEventListener('input', () => {
      ss.text = inputEl.value;
      scrollEl.scrollTop = 0;
      updateSearchClearIcon(app, ss.text, () => { ss.text = ''; inputEl.value = ''; populate(); inputEl.focus(); });
      populate();
    });
    const clearBtn = app.querySelector('[data-search-clear]');
    if (clearBtn) clearBtn.addEventListener('click', () => { ss.text = ''; renderCurrent(); });
    app.querySelector('[data-search-mode]').addEventListener('click', (e) => {
      openSearchModeMenu(e.currentTarget, ss.byLyrics, false, (byLyrics) => { ss.byLyrics = byLyrics; renderCurrent(); });
    });
    bindScrollHeaderEffects(scrollEl, null, null, app.querySelector('#fab-top'), null);
  }

  // -------------------- Screen: Coritos por Tonalidad --------------------
  function renderChorusList(app, nota) {
    const cat = state.data.chorusCategories.find((c) => c.name === nota);
    const list = (cat ? cat.items : []).slice().sort((a, b) => normalizeForSort(a.name).localeCompare(normalizeForSort(b.name)));

    app.innerHTML = `
      <div class="screen ${screenAnimClass()}">
        ${standardTopBarHtml({ title: nota, copyable: false, isLyrics: false })}
        <div class="list-scroll-wrap">
          <div class="list-top-shadow" id="list-shadow"></div>
          <div class="scroll-area" id="page-scroll">
            <div class="song-list">
              ${list.map((c, idx) => `
                <button class="song-row" data-idx="${idx}">
                  <span class="song-row-icon">${ICONS.note}</span>
                  <span class="song-row-text"><span class="song-row-title">${escapeHtml(c.name)}</span></span>
                </button>
              `).join('')}
            </div>
          </div>
        </div>
        <div class="fab-stack">
          <button class="fab-scroll-top" id="fab-top" aria-label="Ir al inicio">${ICONS.up}</button>
        </div>
      </div>
    `;

    app.querySelector('#btn-back').addEventListener('click', goBack);
    bindFontControls(app);
    app.querySelectorAll('.song-row').forEach((row) => {
      row.addEventListener('click', () => {
        navigate({ route: 'lyrics', kind: 'coritos', nota, allCategories: false, index: parseInt(row.getAttribute('data-idx'), 10) });
      });
    });
    bindScrollHeaderEffects(app.querySelector('#page-scroll'), app.querySelector('#std-header'), app.querySelector('#list-shadow'), app.querySelector('#fab-top'), (collapsed) => {
      app.querySelector('#expanded-title-wrap').classList.toggle('collapsed', collapsed);
      app.querySelector('#inline-title').classList.toggle('visible', collapsed);
    });
  }

  // -------------------- Screen: Todos los Coritos --------------------
  function renderAllChoruses(app) {
    const ss = state.searchState.allChoruses;
    const placeholder = ss.byLyrics ? 'Buscar letra en coritos' : 'Buscar en todos los coritos';
    const allCoros = getAllCorosSorted();
    const barScale = computeToolbarScale(44 + 114 + 80);

    app.innerHTML = `
      <div class="screen ${screenAnimClass()}">
        <div class="header-surface animate-scroll" id="std-header" style="--bar-scale:${barScale.toFixed(3)}">
          <div class="topbar-wrap">
            <div class="topbar-row">
              <button class="topbar-icon-btn primary" id="btn-back" aria-label="Volver">${ICONS.back}</button>
              <div class="topbar-inline-title-slot"><div class="topbar-inline-title" id="inline-title">Todos los coritos</div></div>
              ${fontControlsHtml()}
            </div>
            <div class="topbar-expanded-title-wrap" id="expanded-title-wrap">
              <h1 class="topbar-expanded-title">Todos los coritos</h1>
            </div>
          </div>
          <div class="search-wrap">${searchFieldHtml({ value: ss.text, placeholder, byLyrics: ss.byLyrics, elevated: false })}</div>
        </div>
        <div class="list-scroll-wrap">
          <div class="list-top-shadow" id="list-shadow"></div>
          <div class="scroll-area" id="page-scroll">
            <div class="song-list" id="page-list"></div>
          </div>
        </div>
        <div class="fab-stack">
          <button class="fab-scroll-top" id="fab-top" aria-label="Ir al inicio">${ICONS.up}</button>
        </div>
      </div>
    `;

    app.querySelector('#btn-back').addEventListener('click', goBack);
    bindFontControls(app);
    const listEl = app.querySelector('#page-list');
    const scrollEl = app.querySelector('#page-scroll');
    const inputEl = app.querySelector('.search-input');
    const searchPill = app.querySelector('[data-search-pill]');

    function populate() {
      const q = normalizeForSearch(ss.text);
      let items;
      if (!q) items = allCoros.map((c, idx) => ({ c, idx, snippet: null }));
      else if (ss.byLyrics) {
        items = [];
        allCoros.forEach((c, idx) => {
          const s = findMatchingLyricLine(c.lyrics, q);
          if (s) items.push({ c, idx, snippet: s });
        });
      } else {
        items = allCoros
          .map((c, idx) => ({ c, idx, snippet: null }))
          .filter(({ c }) => matchesTitleSearch(c.name, q));
      }

      if (items.length === 0) {
        listEl.innerHTML = '<div class="empty-msg">No se encontraron coritos.</div>';
        return;
      }

      listEl.innerHTML = items.map(({ c, idx, snippet }) => `
        <button class="song-row" data-idx="${idx}">
          <span class="song-row-icon">${ICONS.note}</span>
          <span class="song-row-text">
            <span class="song-row-title">
              ${snippet === null ? highlightTextHtml(c.name, q, false) : escapeHtml(c.name)}
              <span class="song-row-cat">${escapeHtml(formatNotaLabel(c.category))}</span>
            </span>
            ${snippet ? `<span class="song-row-snippet">${highlightTextHtml(snippet, q, false)}</span>` : ''}
          </span>
        </button>
      `).join('');

      listEl.querySelectorAll('.song-row').forEach((row) => {
        row.addEventListener('click', () => {
          navigate({ route: 'lyrics', kind: 'coritos', allCategories: true, index: parseInt(row.getAttribute('data-idx'), 10) });
        });
      });
    }
    populate();

    inputEl.addEventListener('input', () => {
      ss.text = inputEl.value;
      scrollEl.scrollTop = 0;
      updateSearchClearIcon(app, ss.text, () => { ss.text = ''; inputEl.value = ''; populate(); inputEl.focus(); });
      populate();
    });
    const clearBtn = app.querySelector('[data-search-clear]');
    if (clearBtn) clearBtn.addEventListener('click', () => { ss.text = ''; renderCurrent(); });
    app.querySelector('[data-search-mode]').addEventListener('click', (e) => {
      openSearchModeMenu(e.currentTarget, ss.byLyrics, false, (byLyrics) => { ss.byLyrics = byLyrics; renderCurrent(); });
    });

    bindScrollHeaderEffects(scrollEl, app.querySelector('#std-header'), app.querySelector('#list-shadow'), app.querySelector('#fab-top'), (collapsed) => {
      app.querySelector('#expanded-title-wrap').classList.toggle('collapsed', collapsed);
      app.querySelector('#inline-title').classList.toggle('visible', collapsed);
    });
    scrollEl.addEventListener('scroll', () => {
      if (searchPill) searchPill.classList.toggle('elevated', scrollEl.scrollTop > 0);
    }, { passive: true });
  }

  // -------------------- Screen: Himnos Clasificados --------------------
  function renderClassifiedHymns(app, title, selectionKey) {
    const nums = new Set(selectionKey === 'funebres' ? state.data.funeralNumbers : state.data.sermonNumbers);
    const list = state.data.hymns.filter((h) => nums.has(h.number));

    app.innerHTML = `
      <div class="screen ${screenAnimClass()}">
        ${standardTopBarHtml({ title, copyable: false, isLyrics: false })}
        <div class="list-scroll-wrap">
          <div class="list-top-shadow" id="list-shadow"></div>
          <div class="scroll-area" id="page-scroll">
            <div class="song-list">
              ${list.map((h, idx) => `
                <button class="song-row" data-idx="${idx}">
                  <span class="song-row-num-wrap">
                    <span class="song-row-num">${h.number}</span>
                    <span class="song-row-dot"></span>
                  </span>
                  <span class="song-row-text"><span class="song-row-title single-line">${escapeHtml(h.title)}</span></span>
                </button>
              `).join('')}
            </div>
          </div>
        </div>
        <div class="fab-stack">
          <button class="fab-scroll-top" id="fab-top" aria-label="Ir al inicio">${ICONS.up}</button>
        </div>
      </div>
    `;

    app.querySelector('#btn-back').addEventListener('click', goBack);
    bindFontControls(app);
    app.querySelectorAll('.song-row').forEach((row) => {
      row.addEventListener('click', () => {
        navigate({ route: 'lyrics', kind: 'himnario', selection: selectionKey, index: parseInt(row.getAttribute('data-idx'), 10) });
      });
    });
    bindScrollHeaderEffects(app.querySelector('#page-scroll'), app.querySelector('#std-header'), app.querySelector('#list-shadow'), app.querySelector('#fab-top'), (collapsed) => {
      app.querySelector('#expanded-title-wrap').classList.toggle('collapsed', collapsed);
      app.querySelector('#inline-title').classList.toggle('visible', collapsed);
    });
  }

  // -------------------- Screen: Mis Listas & Detalle --------------------
  function openNameModal({ title, initialName, confirmLabel, onConfirm }) {
    closeOverlays();
    const root = document.getElementById('overlay-root');
    const scrim = document.createElement('div');
    scrim.className = 'modal-scrim';
    scrim.innerHTML = `
      <div class="modal-card">
        <h3 class="modal-title">${escapeHtml(title)}</h3>
        <input class="modal-input" id="list-name-input" type="text" maxlength="50"
               placeholder="Ej: Culto domingo" value="${escapeHtml(initialName || '')}" />
        <div class="modal-actions">
          <button class="text-btn" id="modal-cancel">Cancelar</button>
          <button class="text-btn" id="modal-ok">${escapeHtml(confirmLabel)}</button>
        </div>
      </div>
    `;
    scrim.addEventListener('click', (e) => { if (e.target === scrim) closeOverlays(); });
    const input = scrim.querySelector('#list-name-input');
    const okBtn = scrim.querySelector('#modal-ok');
    function sync() { okBtn.disabled = input.value.trim().length === 0; }
    sync();
    input.addEventListener('input', sync);
    input.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' && input.value.trim()) {
        const val = input.value.trim();
        closeOverlays();
        onConfirm(val);
      }
    });
    scrim.querySelector('#modal-cancel').addEventListener('click', closeOverlays);
    okBtn.addEventListener('click', () => {
      const val = input.value.trim();
      if (val) { closeOverlays(); onConfirm(val); }
    });
    root.appendChild(scrim);
    setTimeout(() => { input.focus(); input.select(); }, 30);
  }

  function openConfirmDeleteModal(list) {
    closeOverlays();
    const root = document.getElementById('overlay-root');
    const scrim = document.createElement('div');
    scrim.className = 'modal-scrim';
    scrim.innerHTML = `
      <div class="modal-card">
        <h3 class="modal-title">Eliminar lista</h3>
        <p style="margin:0;color:var(--on-surface-variant);line-height:1.4">
          ¿Deseas eliminar "${escapeHtml(list.name)}"? Las canciones seguirán en el himnario.
        </p>
        <div class="modal-actions">
          <button class="text-btn" id="modal-cancel">Cancelar</button>
          <button class="text-btn danger" id="modal-del">Eliminar</button>
        </div>
      </div>
    `;
    scrim.addEventListener('click', (e) => { if (e.target === scrim) closeOverlays(); });
    scrim.querySelector('#modal-cancel').addEventListener('click', closeOverlays);
    scrim.querySelector('#modal-del').addEventListener('click', () => {
      state.customLists = state.customLists.filter((l) => l.id !== list.id);
      saveCustomLists();
      const prefix = `list::${list.id}::`;
      let changedKeys = false;
      Object.keys(state.savedSongKeys).forEach((k) => {
        if (k.startsWith(prefix)) {
          delete state.savedSongKeys[k];
          changedKeys = true;
        }
      });
      if (changedKeys) saveSavedSongKeys();
      closeOverlays();
      showToast('Lista eliminada');
      renderCurrent();
    });
    root.appendChild(scrim);
  }

  function renderMisListas(app) {
    app.innerHTML = `
      <div class="screen ${screenAnimClass()}">
        ${standardTopBarHtml({ title: 'Mis listas', copyable: false, isLyrics: false })}
        <div class="list-scroll-wrap">
          <div class="list-top-shadow" id="list-shadow"></div>
          <div class="scroll-area" id="page-scroll">
            <div class="lists-container" id="lists-container">
              ${state.customLists.length === 0 ? `
                <div class="empty-lists-card">
                  <span style="color:var(--primary)">${ICONS.playlist}</span>
                  <div style="font-weight:600;font-size:16px">Aún no tienes listas creadas.</div>
                  <div style="color:var(--on-surface-variant);font-size:14px;line-height:1.4">
                    Crea una lista para armar el orden de himnos, alabanzas y coritos de un culto o ensayo.
                  </div>
                </div>
              ` : state.customLists.map((list) => {
                const count = list.songIds.filter((id) => state.catalogById.has(id)).length;
                const sub = count === 0 ? 'Lista vacía' : count === 1 ? '1 canción' : `${count} canciones`;
                return `
                  <div class="list-card">
                    <button class="list-card-main" data-open-list="${escapeHtml(list.id)}">
                      <span class="list-card-avatar">${ICONS.playlist}</span>
                      <span style="min-width:0">
                        <div class="list-card-title">${escapeHtml(list.name)}</div>
                        <div class="list-card-sub">${sub}</div>
                      </span>
                    </button>
                    <button class="topbar-icon-btn" data-list-menu="${escapeHtml(list.id)}" aria-label="Opciones de lista">${ICONS.more}</button>
                  </div>
                `;
              }).join('')}
            </div>
          </div>
        </div>
        <div class="fab-stack">
          <button class="fab-extended" id="btn-new-list">${ICONS.add}<span>Nueva lista</span></button>
        </div>
      </div>
    `;

    app.querySelector('#btn-back').addEventListener('click', goBack);
    bindFontControls(app);
    app.querySelector('#btn-new-list').addEventListener('click', () => {
      openNameModal({
        title: 'Nueva lista',
        initialName: '',
        confirmLabel: 'Crear',
        onConfirm: (name) => {
          const id = 'L_' + Date.now();
          state.customLists.push({ id, name, songIds: [] });
          saveCustomLists();
          navigate({ route: 'customList', listId: id });
        }
      });
    });

    app.querySelectorAll('[data-open-list]').forEach((b) => {
      b.addEventListener('click', () => navigate({ route: 'customList', listId: b.getAttribute('data-open-list') }));
    });

    app.querySelectorAll('[data-list-menu]').forEach((b) => {
      b.addEventListener('click', (e) => {
        const list = state.customLists.find((l) => l.id === b.getAttribute('data-list-menu'));
        if (!list) return;
        closeOverlays();
        const rect = e.currentTarget.getBoundingClientRect();
        const root = document.getElementById('overlay-root');
        const backdrop = document.createElement('div');
        backdrop.className = 'popover-backdrop';
        backdrop.addEventListener('click', closeOverlays);
        const menu = document.createElement('div');
        menu.className = 'dropdown-menu';
        menu.style.left = Math.max(10, Math.min(window.innerWidth - 190, rect.right - 180)) + 'px';
        menu.style.top = Math.min(window.innerHeight - 120, rect.bottom + 4) + 'px';
        menu.style.minWidth = '176px';
        menu.innerHTML = `
          <button class="dropdown-item" id="opt-rename">${ICONS.edit}<span>Renombrar</span></button>
          <button class="dropdown-item" id="opt-delete" style="color:var(--error)">${ICONS.trash}<span>Eliminar</span></button>
        `;
        menu.querySelector('#opt-rename').addEventListener('click', () => {
          openNameModal({
            title: 'Renombrar lista',
            initialName: list.name,
            confirmLabel: 'Guardar',
            onConfirm: (newName) => {
              list.name = newName;
              saveCustomLists();
              renderCurrent();
            }
          });
        });
        menu.querySelector('#opt-delete').addEventListener('click', () => openConfirmDeleteModal(list));
        root.appendChild(backdrop);
        root.appendChild(menu);
      });
    });

    bindScrollHeaderEffects(app.querySelector('#page-scroll'), app.querySelector('#std-header'), app.querySelector('#list-shadow'), null, (collapsed) => {
      app.querySelector('#expanded-title-wrap').classList.toggle('collapsed', collapsed);
      app.querySelector('#inline-title').classList.toggle('visible', collapsed);
    });
  }

  function formatCustomListForCopy(list) {
    const lines = [];
    list.songIds.forEach((id) => {
      const s = state.catalogById.get(id);
      if (!s) return;
      const prefix = s.source === 'HIMNARIO' ? `Himno ${s.number}`
        : s.source === 'CARPETA' ? `Carpeta ${s.number}`
        : s.source === 'CORITOS' ? (s.badge ? `Corito (${s.badge})` : 'Corito')
        : 'Alabanza';
      const saved = state.savedSongKeys[songKeyScope(s.id, list.id)];
      const keySuffix = (saved && (saved.semitones !== 0 || saved.manualAccidental))
        ? ` [${TransposeEngine.formatSavedKeyLabel(s.keyNote, s.isMinor, saved, state.useAmericanNotation)}]`
        : '';
      lines.push(`${lines.length + 1}. ${prefix} — ${s.title.toUpperCase()}${keySuffix}`);
    });
    return lines.length > 0 ? `${list.name}\n\n${lines.join('\n')}` : list.name;
  }

  function openAddSongsModal(list) {
    closeOverlays();
    const root = document.getElementById('overlay-root');
    const scrim = document.createElement('div');
    scrim.className = 'modal-scrim';
    let searchText = '';
    let byLyrics = false;
    let selectedSource = null;

    const SOURCES = [
      { id: null, label: 'Todo' },
      { id: 'HIMNARIO', label: 'Himnario' },
      { id: 'CARPETA', label: 'Carpeta' },
      { id: 'CORITOS', label: 'Coritos' },
      { id: 'ALABANZAS', label: 'Alabanzas' }
    ];

    scrim.innerHTML = `
      <div class="modal-card picker-card">
        <div style="display:flex;align-items:center;padding:14px 8px 6px 20px">
          <div style="flex:1;min-width:0">
            <div style="font-size:17px;font-weight:700">Agregar a lista</div>
            <div style="font-size:13px;color:var(--on-surface-variant);white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${escapeHtml(list.name)}</div>
          </div>
          <button class="text-btn" id="picker-done">Listo</button>
        </div>
        <div style="padding:4px 16px" id="picker-search-wrap"></div>
        <div class="chips-outer">
          <div class="chips-row" id="picker-chips"></div>
          <button class="chips-scroll-arrow left" id="chips-left" hidden aria-label="Ver anteriores">${ICONS.chevLeft}</button>
          <button class="chips-scroll-arrow right" id="chips-right" hidden aria-label="Ver más categorías">${ICONS.chevRight}</button>
        </div>
        <div style="height:1px;background:color-mix(in srgb,var(--outline-variant) 50%,transparent)"></div>
        <div class="scroll-area" id="picker-list"></div>
      </div>
    `;

    scrim.addEventListener('click', (e) => { if (e.target === scrim) { closeOverlays(); renderCurrent(); } });
    scrim.querySelector('#picker-done').addEventListener('click', () => { closeOverlays(); renderCurrent(); });

    const searchWrap = scrim.querySelector('#picker-search-wrap');
    const chipsEl = scrim.querySelector('#picker-chips');
    const leftArr = scrim.querySelector('#chips-left');
    const rightArr = scrim.querySelector('#chips-right');
    const listEl = scrim.querySelector('#picker-list');

    function syncChipArrows() {
      leftArr.hidden = chipsEl.scrollLeft <= 2;
      rightArr.hidden = chipsEl.scrollLeft + chipsEl.clientWidth >= chipsEl.scrollWidth - 2;
    }
    chipsEl.addEventListener('scroll', syncChipArrows, { passive: true });
    leftArr.addEventListener('click', () => chipsEl.scrollBy({ left: -160, behavior: 'smooth' }));
    rightArr.addEventListener('click', () => chipsEl.scrollBy({ left: 160, behavior: 'smooth' }));

    function renderChips() {
      chipsEl.innerHTML = SOURCES.map((s) => `
        <button class="filter-chip ${selectedSource === s.id ? 'active' : ''}" data-src="${s.id || ''}">${s.label}</button>
      `).join('');
      chipsEl.querySelectorAll('[data-src]').forEach((b) => {
        b.addEventListener('click', () => {
          const id = b.getAttribute('data-src') || null;
          selectedSource = selectedSource === id ? null : id;
          renderChips();
          renderItems();
        });
      });
      requestAnimationFrame(syncChipArrows);
    }

    function renderSearchBox() {
      const ph = byLyrics ? 'Buscar letra...' : 'Buscar Nº o título';
      searchWrap.innerHTML = searchFieldHtml({ value: searchText, placeholder: ph, byLyrics, elevated: false });
      const inp = searchWrap.querySelector('.search-input');
      inp.addEventListener('input', () => {
        searchText = inp.value;
        updateSearchClearIcon(searchWrap, searchText, () => { searchText = ''; inp.value = ''; renderItems(); inp.focus(); });
        renderItems();
      });
      const clr = searchWrap.querySelector('[data-search-clear]');
      if (clr) clr.addEventListener('click', () => { searchText = ''; renderSearchBox(); renderItems(); });
      searchWrap.querySelector('[data-search-mode]').addEventListener('click', (e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        // Mini inline menu inside modal (keep modal open)
        const existing = scrim.querySelector('.dropdown-menu');
        if (existing) existing.remove();
        const menu = document.createElement('div');
        menu.className = 'dropdown-menu';
        menu.style.left = Math.max(12, Math.min(window.innerWidth - 236, rect.left)) + 'px';
        menu.style.top = Math.min(window.innerHeight - 140, rect.bottom + 4) + 'px';
        menu.innerHTML = `
          <button class="dropdown-item ${!byLyrics ? 'selected' : ''}" data-m="t">
            <span>${ICONS.title}</span>
            <span style="flex:1">Por título o Nº<span class="dropdown-item-sub">Ej: 120 o Gracia</span></span>
            ${!byLyrics ? ICONS.check : ''}
          </button>
          <button class="dropdown-item ${byLyrics ? 'selected' : ''}" data-m="l">
            <span>${ICONS.subject}</span>
            <span style="flex:1">Por letra<span class="dropdown-item-sub">Busca dentro de las estrofas</span></span>
            ${byLyrics ? ICONS.check : ''}
          </button>
        `;
        menu.querySelector('[data-m="t"]').addEventListener('click', () => { byLyrics = false; menu.remove(); renderSearchBox(); renderItems(); });
        menu.querySelector('[data-m="l"]').addEventListener('click', () => { byLyrics = true; menu.remove(); renderSearchBox(); renderItems(); });
        scrim.appendChild(menu);
      });
    }

    function renderItems() {
      const q = normalizeForSearch(searchText);
      const base = selectedSource ? state.catalog.filter((s) => s.source === selectedSource) : state.catalog;
      let items;
      if (!q) items = base.map((s) => ({ song: s, snippet: null }));
      else if (byLyrics) {
        items = [];
        for (const s of base) {
          const snip = findMatchingLyricLine(s.lyrics, q);
          if (snip) items.push({ song: s, snippet: snip });
        }
      } else {
        items = base
          .filter((s) => (s.number !== null ? matchesRepertoireSearch(s.number, s.title, q) : matchesTitleSearch(s.title, q)))
          .map((s) => ({ song: s, snippet: null }));
      }

      if (items.length === 0) {
        listEl.innerHTML = '<div class="empty-msg">No se encontraron canciones.</div>';
        return;
      }

      const existing = new Set(list.songIds);
      listEl.innerHTML = items.slice(0, 450).map(({ song, snippet }) => {
        const added = existing.has(song.id);
        const upper = song.title.toUpperCase();
        const titleHtml = snippet === null ? highlightTextHtml(upper, q, false) : escapeHtml(upper);
        return `
          <button class="picker-row" data-toggle-song="${escapeHtml(song.id)}">
            <span style="flex:1;min-width:0;display:flex;flex-direction:column;gap:2px">
              <span style="font-size:15px;color:var(--on-surface);line-height:1.3">${titleHtml}</span>
              <span style="font-size:12px;color:var(--on-surface-variant)">${escapeHtml(song.subtitle)}</span>
              ${snippet ? `<span style="font-size:12px;color:var(--on-surface-variant);white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${highlightTextHtml(snippet, q, false)}</span>` : ''}
            </span>
            <span class="picker-add-circle ${added ? 'added' : ''}">${added ? ICONS.check : ICONS.add}</span>
          </button>
        `;
      }).join('');

      listEl.querySelectorAll('[data-toggle-song]').forEach((row) => {
        row.addEventListener('click', () => {
          const id = row.getAttribute('data-toggle-song');
          const pos = list.songIds.indexOf(id);
          if (pos >= 0) list.songIds.splice(pos, 1);
          else list.songIds.push(id);
          saveCustomLists();
          const added = list.songIds.includes(id);
          const circle = row.querySelector('.picker-add-circle');
          circle.classList.toggle('added', added);
          circle.innerHTML = added ? ICONS.check : ICONS.add;
        });
      });
    }

    root.appendChild(scrim);
    renderSearchBox();
    renderChips();
    renderItems();
  }

  function renderCustomListDetail(app, listId) {
    const list = state.customLists.find((l) => l.id === listId);
    if (!list) {
      app.innerHTML = `<div class="screen">${standardTopBarHtml({ title: 'Lista no encontrada', copyable: false, isLyrics: false })}</div>`;
      app.querySelector('#btn-back').addEventListener('click', goBack);
      bindFontControls(app);
      return;
    }

    const resolved = [];
    list.songIds.forEach((id, rawIdx) => {
      const song = state.catalogById.get(id);
      if (song) resolved.push({ rawIdx, song });
    });

    app.innerHTML = `
      <div class="screen ${screenAnimClass()}">
        ${standardTopBarHtml({ title: list.name, copyable: resolved.length > 0, isLyrics: false })}
        <div class="list-scroll-wrap">
          <div class="list-top-shadow" id="list-shadow"></div>
          <div class="scroll-area" id="page-scroll">
            ${resolved.length === 0 ? `
              <div style="padding:72px 24px;text-align:center;display:flex;flex-direction:column;align-items:center;gap:14px">
                <div style="color:var(--on-surface-variant);font-size:calc(var(--base-font-px) * var(--font-pct) / 100)">Esta lista está vacía.</div>
                <button class="primary-pill-btn" style="width:auto;padding:12px 22px" id="btn-empty-add">Agregar canciones</button>
              </div>
            ` : `
              <div style="padding:6px 0 92px 0">
                ${resolved.map(({ rawIdx, song }, visualIdx) => {
                  const savedKey = state.savedSongKeys[songKeyScope(song.id, list.id)];
                  const savedKeyLabel = (savedKey && (savedKey.semitones !== 0 || savedKey.manualAccidental))
                    ? TransposeEngine.formatSavedKeyLabel(song.keyNote, song.isMinor, savedKey, state.useAmericanNotation)
                    : null;
                  return `
                  <div class="custom-song-row">
                    <button class="custom-song-click" data-open-idx="${rawIdx}">
                      <span class="custom-song-index">${visualIdx + 1}</span>
                      <span style="flex:1;min-width:0">
                        <div class="song-row-title">${escapeHtml(song.title.toUpperCase())}</div>
                        <div class="custom-song-subtitle-row">
                          <span class="custom-song-subtitle">${escapeHtml(song.subtitle)}</span>
                          ${savedKeyLabel ? `<span class="custom-song-saved-key">· 🎵 ${formatChordHtml(savedKeyLabel)}</span>` : ''}
                        </div>
                      </span>
                    </button>
                    <span class="custom-song-actions">
                      <button class="mini-action-btn" data-move-up="${visualIdx}" ${visualIdx === 0 ? 'disabled' : ''} aria-label="Subir">${ICONS.up}</button>
                      <button class="mini-action-btn" data-move-down="${visualIdx}" ${visualIdx === resolved.length - 1 ? 'disabled' : ''} aria-label="Bajar">${ICONS.down}</button>
                      <button class="mini-action-btn" data-remove-raw="${rawIdx}" aria-label="Quitar">${ICONS.close}</button>
                    </span>
                  </div>
                `;
                }).join('')}
              </div>
            `}
          </div>
        </div>
        <div class="fab-stack">
          <button class="fab-scroll-top" id="fab-top" aria-label="Ir al inicio">${ICONS.up}</button>
          <button class="fab-extended" id="btn-add-songs">${ICONS.add}<span>Agregar</span></button>
        </div>
      </div>
    `;

    app.querySelector('#btn-back').addEventListener('click', goBack);
    bindFontControls(app);
    const copyBtn = app.querySelector('#btn-copy');
    if (copyBtn) copyBtn.addEventListener('click', () => copyText(formatCustomListForCopy(list), 'Lista copiada'));

    app.querySelector('#btn-add-songs').addEventListener('click', () => openAddSongsModal(list));
    const emptyAdd = app.querySelector('#btn-empty-add');
    if (emptyAdd) emptyAdd.addEventListener('click', () => openAddSongsModal(list));

    app.querySelectorAll('[data-open-idx]').forEach((b) => {
      b.addEventListener('click', () => {
        navigate({ route: 'lyrics', kind: 'customList', listId: list.id, listIndex: parseInt(b.getAttribute('data-open-idx'), 10) });
      });
    });

    app.querySelectorAll('[data-move-up]').forEach((b) => {
      b.addEventListener('click', () => {
        const vi = parseInt(b.getAttribute('data-move-up'), 10);
        if (vi <= 0) return;
        const from = resolved[vi].rawIdx;
        const to = resolved[vi - 1].rawIdx;
        const [moved] = list.songIds.splice(from, 1);
        list.songIds.splice(to, 0, moved);
        saveCustomLists();
        renderCurrent();
      });
    });

    app.querySelectorAll('[data-move-down]').forEach((b) => {
      b.addEventListener('click', () => {
        const vi = parseInt(b.getAttribute('data-move-down'), 10);
        if (vi >= resolved.length - 1) return;
        const from = resolved[vi].rawIdx;
        const to = resolved[vi + 1].rawIdx;
        const [moved] = list.songIds.splice(from, 1);
        list.songIds.splice(to, 0, moved);
        saveCustomLists();
        renderCurrent();
      });
    });

    app.querySelectorAll('[data-remove-raw]').forEach((b) => {
      b.addEventListener('click', () => {
        const rawIdx = parseInt(b.getAttribute('data-remove-raw'), 10);
        list.songIds.splice(rawIdx, 1);
        saveCustomLists();
        renderCurrent();
      });
    });

    bindScrollHeaderEffects(app.querySelector('#page-scroll'), app.querySelector('#std-header'), app.querySelector('#list-shadow'), app.querySelector('#fab-top'), (collapsed) => {
      app.querySelector('#expanded-title-wrap').classList.toggle('collapsed', collapsed);
      app.querySelector('#inline-title').classList.toggle('visible', collapsed);
    });
  }

  // -------------------- Screen: Lyrics Reader --------------------
  function resolveLyricsContext(view) {
    if (view.kind === 'customList') {
      const list = state.customLists.find((l) => l.id === view.listId);
      if (!list) return null;
      const song = state.catalogById.get(list.songIds[view.listIndex]);
      if (!song) return null;
      let prevIdx = null;
      for (let i = view.listIndex - 1; i >= 0; i--) {
        if (state.catalogById.has(list.songIds[i])) { prevIdx = i; break; }
      }
      let nextIdx = null;
      for (let i = view.listIndex + 1; i < list.songIds.length; i++) {
        if (state.catalogById.has(list.songIds[i])) { nextIdx = i; break; }
      }
      const readerNumber = song.number !== null ? String(song.number) : null;
      const copyToast = song.source === 'HIMNARIO' ? 'Himno copiado' : song.source === 'CORITOS' ? 'Corito copiado' : 'Alabanza copiada';
      return {
        songId: song.id,
        customListId: list.id,
        title: song.title,
        lyrics: song.lyrics,
        keyNote: song.keyNote,
        isMinor: song.isMinor,
        readerNumber,
        copyToast,
        canPrev: prevIdx !== null,
        canNext: nextIdx !== null,
        goPrev: () => navigate({ ...view, listIndex: prevIdx }, { replace: true, dir: 'back' }),
        goNext: () => navigate({ ...view, listIndex: nextIdx }, { replace: true, dir: 'forward' })
      };
    }

    let list = [];
    let copyToast = 'Letra copiada';
    if (view.kind === 'himnario') {
      if (view.selection === 'funebres') {
        const s = new Set(state.data.funeralNumbers);
        list = state.data.hymns.filter((h) => s.has(h.number));
      } else if (view.selection === 'predicacion') {
        const s = new Set(state.data.sermonNumbers);
        list = state.data.hymns.filter((h) => s.has(h.number));
      } else {
        list = state.data.hymns;
      }
      copyToast = 'Himno copiado';
    } else if (view.kind === 'carpeta') {
      list = state.data.praises;
      copyToast = 'Alabanza copiada';
    } else if (view.kind === 'alabanzas') {
      list = state.data.otros;
      copyToast = 'Alabanza copiada';
    } else if (view.kind === 'coritos') {
      if (view.allCategories || !view.nota) list = getAllCorosSorted();
      else {
        const cat = state.data.chorusCategories.find((c) => c.name === view.nota);
        list = (cat ? cat.items : []).slice().sort((a, b) => normalizeForSort(a.name).localeCompare(normalizeForSort(b.name)));
      }
      copyToast = 'Corito copiado';
    }

    const item = list[view.index];
    if (!item) return null;
    const title = item.title || item.name;
    const songId = view.kind + '_' + (item.id || item.number || title);
    const readerNumber = item.number !== undefined && item.number !== null ? String(item.number) : null;

    return {
      songId,
      title,
      lyrics: item.lyrics,
      keyNote: item.keyNote || 'DO',
      isMinor: !!item.isMinor,
      readerNumber,
      copyToast,
      canPrev: view.index > 0,
      canNext: view.index < list.length - 1,
      goPrev: () => navigate({ ...view, index: view.index - 1 }, { replace: true, dir: 'back' }),
      goNext: () => navigate({ ...view, index: view.index + 1 }, { replace: true, dir: 'forward' })
    };
  }

  function splitLineIntoWords(text) {
    const words = [];
    const re = /\S+\s*/g;
    let m;
    while ((m = re.exec(text)) !== null) {
      words.push({ start: m.index, end: m.index + m[0].length });
    }
    if (words.length === 0 && text.length > 0) {
      words.push({ start: 0, end: text.length });
    }
    return words;
  }

  function renderMusicalStanzasHtml(lyrics, showChords, chordColorVar, semitones, useFlats, forceAccidental, useAmerican) {
    const rawStanzas = parseMusicalStanzas(lyrics, showChords)
      .map((stanza) => (showChords ? stanza : stanza.filter((l) => l.text.trim().length > 0)))
      .filter((s) => s.length > 0);
    const stanzas = joinMusicalHeadings(rawStanzas);

    return stanzas.map((stanza) => {
      if (!showChords) {
        const plainLines = stanza
          .filter((l) => l.text.trim().length > 0)
          .map((l) => formatBoldRangesHtml(l.text, l.boldRanges));
        if (!plainLines.length) return '';
        return `
          <div class="stanza">
            <div class="lyric-line-plain">${plainLines.join('<br>')}</div>
          </div>
        `;
      }
      return `
      <div class="stanza">
        ${stanza.map((line) => {
          // Línea instrumental (acordes sin letra)
          if (!line.text) {
            return `
              <div class="instrumental-row">
                ${line.chords.map((a) => `<span class="chord-label" style="color:${chordColorVar}">${formatChordHtml(TransposeEngine.transposeChord(a.name, semitones, useFlats, forceAccidental, useAmerican))}</span>`).join('')}
              </div>
            `;
          }
          // Línea con letra sin acordes (sin hueco vacío de acorde encima)
          if (line.chords.length === 0) {
            return `
              <div class="lyric-line-chords-block no-chords">
                <div class="lyric-seg-text">${formatBoldRangesHtml(line.text, line.boldRanges)}</div>
              </div>
            `;
          }

          // Agrupamos por palabras completas (.lyric-word con flex-wrap:nowrap) para que
          // un acorde en medio de una palabra nunca parta esa palabra en dos líneas.
          const allAnchors = line.chords
            .map((a) => ({
              offset: Math.max(0, Math.min(line.text.length, a.offset)),
              extraChars: a.extraChars || 0,
              name: TransposeEngine.transposeChord(a.name, semitones, useFlats, forceAccidental, useAmerican)
            }))
            .sort((a, b) => (a.offset - b.offset) || (a.extraChars - b.extraChars));
          const anchors = allAnchors.filter((a) => a.extraChars === 0);
          const trailingAnchors = allAnchors.filter((a) => a.extraChars > 0);

          const words = splitLineIntoWords(line.text);
          const wordsHtml = words.map((word, wIdx) => {
            const isLast = wIdx === words.length - 1;
            const wordAnchors = anchors.filter((a) =>
              isLast ? (a.offset >= word.start && a.offset <= word.end) : (a.offset >= word.start && a.offset < word.end)
            );
            const segments = [];
            let cursor = word.start;
            for (let i = 0; i < wordAnchors.length; i++) {
              const pos = Math.max(cursor, Math.min(word.end, wordAnchors[i].offset));
              if (pos > cursor) {
                segments.push({ chord: '', start: cursor, end: pos });
              }
              const names = [wordAnchors[i].name];
              while (i + 1 < wordAnchors.length && Math.min(word.end, wordAnchors[i + 1].offset) <= pos) {
                i++;
                names.push(wordAnchors[i].name);
              }
              const nextPos = i + 1 < wordAnchors.length ? Math.min(word.end, wordAnchors[i + 1].offset) : word.end;
              segments.push({ chord: names.join(' '), start: pos, end: nextPos });
              cursor = nextPos;
            }
            if (cursor < word.end) {
              segments.push({ chord: '', start: cursor, end: word.end });
            }

            const segsHtml = segments.map((seg) => {
              const textSlice = line.text.slice(seg.start, seg.end);
              const subBold = sliceBoldRanges(line.boldRanges, seg.start, seg.end);
              const chordHtml = seg.chord
                ? `<span class="chord-label" style="color:${chordColorVar}">${formatChordHtml(seg.chord)}</span>`
                : `<span class="chord-label empty" aria-hidden="true">&nbsp;</span>`;
              return `<span class="lyric-seg">${chordHtml}<span class="lyric-seg-text">${textSlice ? formatBoldRangesHtml(textSlice, subBold) : '&nbsp;'}</span></span>`;
            }).join('');

            return `<span class="lyric-word">${segsHtml}</span>`;
          }).join('');

          let trailingHtml = '';
          if (trailingAnchors.length > 0) {
            let prevEndCol = 0;
            trailingHtml = trailingAnchors.map((a) => {
              const deltaChars = Math.max(0, a.extraChars - prevEndCol);
              const gapEm = Math.max(0.45, deltaChars * 0.58).toFixed(2);
              prevEndCol = Math.max(prevEndCol, a.extraChars) + a.name.length;
              return `<span class="lyric-trailing-spacer" style="flex:0 1 ${gapEm}em;width:${gapEm}em" aria-hidden="true"></span>` +
                `<span class="lyric-seg lyric-seg-trailing"><span class="chord-label" style="color:${chordColorVar}">${formatChordHtml(a.name)}</span><span class="lyric-seg-text" aria-hidden="true">&nbsp;</span></span>`;
            }).join('');
          }

          return `
            <div class="lyric-line-chords-block">
              <div class="lyric-chord-row">${wordsHtml}${trailingHtml}</div>
            </div>
          `;
        }).join('')}
      </div>
    `;
    }).join('');
  }

  function renderLyrics(app, view) {
    const ctx = resolveLyricsContext(view);
    if (!ctx) {
      app.innerHTML = `<div class="screen">${standardTopBarHtml({ title: 'Canción no encontrada', copyable: false, isLyrics: false })}</div>`;
      app.querySelector('#btn-back').addEventListener('click', goBack);
      bindFontControls(app);
      return;
    }

    const keyScope = songKeyScope(ctx.songId, ctx.customListId || null);
    if (state.activeKeyScope !== keyScope) {
      state.activeKeyScope = keyScope;
      const saved = state.savedSongKeys[keyScope];
      if (saved) {
        state.semitones = Math.max(-6, Math.min(6, parseInt(saved.semitones, 10) || 0));
        state.useFlats = !!saved.useFlats;
        state.manualAccidentalChoice = !!saved.manualAccidental;
      } else {
        state.semitones = 0;
        state.useFlats = TransposeEngine.prefersFlatsForShift(ctx.keyNote, ctx.isMinor, 0);
        state.manualAccidentalChoice = false;
      }
    }

    const songHasChords = hasMusicalChords(ctx.lyrics);
    const showingChords = songHasChords && state.showChords;
    const origRoot = TransposeEngine.rootOf(ctx.keyNote) || 'DO';
    const origIdx = TransposeEngine.noteIndex(origRoot) ?? 0;
    const scaleNotes = TransposeEngine.scaleNotes(state.useFlats, state.useAmericanNotation);
    const activeNote = scaleNotes[(((origIdx + state.semitones) % 12) + 12) % 12];
    const activeKeyLabel = activeNote + (ctx.isMinor ? 'm' : '');
    const chordColorVar = `var(--chord-${state.chordColorTheme})`;
    const isLandscape = window.innerWidth > window.innerHeight;
    const isLandscapeTwoCol = !showingChords && window.innerWidth >= 700 && isLandscape;
    const isLandscapeChords = showingChords && isLandscape;

    app.innerHTML = `
      <div class="screen ${screenAnimClass()}">
        ${standardTopBarHtml({
          title: null,
          copyable: true,
          isLyrics: true,
          readerNumber: ctx.readerNumber,
          hasChords: songHasChords,
          activeKeyLabel
        })}
        <div class="list-scroll-wrap">
          <div class="list-top-shadow" id="list-shadow"></div>
          <div class="scroll-area" id="lyrics-scroll">
            <div class="lyrics-scroll">
              <h1 class="lyrics-title">${escapeHtml(ctx.title)}</h1>
              <div class="lyrics-body ${isLandscapeTwoCol ? 'two-col' : ''} ${isLandscapeChords ? 'landscape-chords' : ''}">
                ${renderMusicalStanzasHtml(ctx.lyrics, showingChords, chordColorVar, state.semitones, state.useFlats, state.manualAccidentalChoice, state.useAmericanNotation)}
              </div>
            </div>
          </div>
        </div>
        <div class="lyrics-nav">
          <button class="lyrics-nav-btn" id="btn-prev" ${ctx.canPrev ? '' : 'disabled'}>
            ${ICONS.chevLeft}<span>Anterior</span>
          </button>
          <button class="lyrics-nav-btn" id="btn-next" ${ctx.canNext ? '' : 'disabled'}>
            <span>Siguiente</span>${ICONS.chevRight}
          </button>
        </div>
      </div>
    `;

    app.querySelector('#btn-back').addEventListener('click', goBack);
    bindFontControls(app);

    app.querySelector('#btn-copy').addEventListener('click', () => {
      const clean = plainMusicalLyrics(`${ctx.title}\n\n${ctx.lyrics}`);
      copyText(clean, ctx.copyToast);
    });

    const chordsBtn = app.querySelector('#btn-chords');
    if (chordsBtn && songHasChords) {
      chordsBtn.addEventListener('click', (e) => {
        openTransposeMenu(e.currentTarget, ctx.keyNote, ctx.isMinor, () => {
          const prevScroll = app.querySelector('#lyrics-scroll');
          const savedTop = prevScroll ? prevScroll.scrollTop : 0;
          state.navTransition = 'none';
          renderCurrent();
          const nextScroll = app.querySelector('#lyrics-scroll');
          if (nextScroll && savedTop > 0) nextScroll.scrollTop = savedTop;
        });
      });
    }

    app.querySelector('#btn-prev').addEventListener('click', () => { if (ctx.canPrev) ctx.goPrev(); });
    app.querySelector('#btn-next').addEventListener('click', () => { if (ctx.canNext) ctx.goNext(); });

    bindScrollHeaderEffects(app.querySelector('#lyrics-scroll'), app.querySelector('#std-header'), app.querySelector('#list-shadow'), null, null);
  }

  // -------------------- Main Router --------------------
  function renderCurrent() {
    if (!state.data) return;
    const app = document.getElementById('app');
    const view = currentView();
    updateWakeLock(view.route === 'lyrics');

    switch (view.route) {
      case 'home': renderHome(app); break;
      case 'alabanzas': renderAlabanzas(app); break;
      case 'notaList': renderNotaList(app); break;
      case 'chorusList': renderChorusList(app, view.nota); break;
      case 'allChoruses': renderAllChoruses(app); break;
      case 'himnosFunebres': renderClassifiedHymns(app, 'Himnos Fúnebres', 'funebres'); break;
      case 'himnosPredica': renderClassifiedHymns(app, 'Himnos de Predicación en la Calle', 'predicacion'); break;
      case 'misListas': renderMisListas(app); break;
      case 'customList': renderCustomListDetail(app, view.listId); break;
      case 'lyrics': renderLyrics(app, view); break;
      default: renderHome(app); break;
    }
  }

  // -------------------- iPhone (Safari) Install Tutorial + Auto-Update + Service Worker --------------------
  function isAppInstalledStandalone() {
    return window.navigator.standalone === true ||
      (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches);
  }

  function isInAppBrowserIOS() {
    const ua = navigator.userAgent || '';
    return /FBAN|FBAV|Instagram|Line\/|MicroMessenger|WhatsApp|CriOS|FxiOS|EdgiOS/i.test(ua);
  }

  function computeDataSignature(data) {
    if (!data) return '';
    let chars = 0;
    (data.hymns || []).forEach((h) => { chars += (h.lyrics || '').length; });
    (data.praises || []).forEach((p) => { chars += (p.lyrics || '').length; });
    (data.otros || []).forEach((o) => { chars += (o.lyrics || '').length; });
    (data.chorusCategories || []).forEach((c) => {
      (c.items || []).forEach((i) => { chars += (i.lyrics || '').length; });
    });
    return `${data.version || ''}|${(data.hymns || []).length}|${(data.praises || []).length}|${(data.otros || []).length}|${chars}`;
  }

  function openInstallTutorialModal() {
    if (isAppInstalledStandalone()) return;
    closeOverlays();
    const notSafari = isInAppBrowserIOS();

    const root = document.getElementById('overlay-root');
    const scrim = document.createElement('div');
    scrim.className = 'modal-scrim';

    scrim.innerHTML = `
      <div class="modal-card install-modal-card">
        <div class="install-modal-header">
          <img src="./icons/escudo.png" alt="Escudo Ipechi" class="install-modal-logo" />
          <div class="install-modal-badge">iPhone · 100% sin internet</div>
          <h3 class="install-modal-title">Instala el Himnario en tu iPhone</h3>
          <p class="install-modal-sub">Agrégalo a tu pantalla de inicio en 3 pasos desde Safari para abrirlo como app normal y sin internet.</p>
        </div>

        ${notSafari ? `
          <div class="install-warn-box">
            <strong>Importante:</strong> ábrelo primero en <strong>Safari</strong> (si llegaste desde WhatsApp, toca el ícono de la brújula abajo a la derecha).
          </div>
        ` : ''}

        <div class="install-steps">
          <div class="install-step">
            <span class="install-step-num">1</span>
            <div class="install-step-body">
              <div class="install-step-title">Toca el botón Compartir <span class="install-inline-icon">${ICONS.iosShare}</span></div>
              <div class="install-step-desc">Está en la barra inferior de Safari (el cuadrado con la flecha hacia arriba).</div>
            </div>
          </div>
          <div class="install-step">
            <span class="install-step-num">2</span>
            <div class="install-step-body">
              <div class="install-step-title">Toca «Agregar a inicio» <span class="install-inline-badge">+</span></div>
              <div class="install-step-desc">Desliza un poco hacia abajo en el menú hasta ver esa opción.</div>
            </div>
          </div>
          <div class="install-step">
            <span class="install-step-num">3</span>
            <div class="install-step-body">
              <div class="install-step-title">Toca «Agregar» arriba a la derecha</div>
              <div class="install-step-desc">¡Listo! Ya tendrás el ícono del Himnario en tu pantalla, listo para usar sin internet.</div>
            </div>
          </div>
        </div>

        <div class="install-modal-actions">
          <button class="text-btn" id="btn-install-later">Ahora no</button>
          <button class="primary-pill-btn install-done-btn" id="btn-install-ok">Entendido</button>
        </div>
      </div>
    `;

    const markSeenAndClose = () => {
      localStorage.setItem('himnario_install_tutorial_seen', '1');
      closeOverlays();
      renderInstallBanner();
    };

    scrim.addEventListener('click', (e) => { if (e.target === scrim) markSeenAndClose(); });
    scrim.querySelector('#btn-install-later').addEventListener('click', markSeenAndClose);
    scrim.querySelector('#btn-install-ok').addEventListener('click', markSeenAndClose);

    root.appendChild(scrim);
  }

  function renderInstallBanner() {
    const banner = document.getElementById('ios-install-banner');
    if (!banner) return;
    if (isAppInstalledStandalone() || localStorage.getItem('himnario_install_banner_hidden') === '1') {
      banner.hidden = true;
      return;
    }

    banner.hidden = false;
    banner.innerHTML = `
      <img src="./icons/escudo.png" alt="" class="install-banner-logo" />
      <div class="ios-install-text">
        <strong>Instala el Himnario en tu iPhone</strong><br />
        Úsalo como app y 100% sin internet
      </div>
      <button class="install-banner-cta" id="btn-banner-install">Ver pasos</button>
      <button class="mini-action-btn" id="dismiss-ios-banner" aria-label="Cerrar">${ICONS.close}</button>
    `;

    banner.querySelector('#btn-banner-install').addEventListener('click', () => {
      openInstallTutorialModal();
    });

    banner.querySelector('#dismiss-ios-banner').addEventListener('click', () => {
      localStorage.setItem('himnario_install_banner_hidden', '1');
      banner.hidden = true;
    });
  }

  function setupInstallGuide() {
    if (isAppInstalledStandalone()) return;

    if (localStorage.getItem('himnario_install_tutorial_seen') !== '1') {
      setTimeout(() => {
        if (!isAppInstalledStandalone() && document.getElementById('overlay-root').childElementCount === 0) {
          openInstallTutorialModal();
        }
      }, 450);
    } else {
      renderInstallBanner();
    }
  }

  function showUpdateReadyBanner() {
    const existing = document.getElementById('pwa-update-pill');
    if (existing) return;
    const pill = document.createElement('div');
    pill.id = 'pwa-update-pill';
    pill.className = 'update-ready-pill';
    pill.innerHTML = `
      <span>Nueva versión lista</span>
      <button type="button" class="update-ready-btn" id="btn-reload-update">Actualizar</button>
    `;
    pill.querySelector('#btn-reload-update').addEventListener('click', () => location.reload());
    document.body.appendChild(pill);
  }

  async function checkRepertoireUpdate() {
    if (!navigator.onLine) return;
    const now = Date.now();
    if (now - state.lastUpdateCheckAt < 25000) return;
    state.lastUpdateCheckAt = now;

    try {
      if (state.swRegistration) {
        state.swRegistration.update().catch(() => {});
      }
      const res = await fetch('./data/repertorio.json', { cache: 'no-cache' });
      if (!res.ok) return;
      const fresh = await res.json();
      const freshSig = computeDataSignature(fresh);
      if (state.dataSignature && freshSig && freshSig !== state.dataSignature) {
        state.data = fresh;
        state.dataSignature = freshSig;
        buildCatalog(state.data);
        const scroller = document.querySelector('#lyrics-scroll, #page-scroll');
        const savedTop = scroller ? scroller.scrollTop : 0;
        state.navTransition = 'none';
        renderCurrent();
        const nextScroller = document.querySelector('#lyrics-scroll, #page-scroll');
        if (nextScroller && savedTop > 0) nextScroller.scrollTop = savedTop;
        showToast('Repertorio actualizado');
      }
    } catch (_) {}
  }

  function registerServiceWorker() {
    if (!('serviceWorker' in navigator)) return;
    if (location.protocol !== 'https:' && location.hostname !== 'localhost' && location.hostname !== '127.0.0.1') return;

    let reloading = false;
    navigator.serviceWorker.addEventListener('controllerchange', () => {
      if (reloading) return;
      const view = currentView();
      if (view && view.route === 'lyrics') {
        // No interrumpir en medio de una canción: mostrar botón discreto
        showUpdateReadyBanner();
      } else {
        reloading = true;
        location.reload();
      }
    });

    navigator.serviceWorker.register('./sw.js').then((reg) => {
      state.swRegistration = reg;
    }).catch(() => {});
  }

  // -------------------- Bootstrap --------------------
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible') {
      checkRepertoireUpdate();
    }
  });

  window.addEventListener('online', () => {
    checkRepertoireUpdate();
  });

  window.addEventListener('resize', () => {
    applyThemeAndScale();
    if (state.data && (currentView().route === 'home' || currentView().route === 'lyrics')) {
      renderCurrent();
    }
  });

  if (window.matchMedia) {
    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', () => {
      if (state.theme === 'SISTEMA') {
        applyThemeAndScale();
        renderCurrent();
      }
    });
  }

  async function init() {
    applyThemeAndScale();
    registerServiceWorker();
    try {
      const res = await fetch('./data/repertorio.json');
      if (!res.ok) throw new Error('HTTP ' + res.status);
      state.data = await res.json();
      state.dataSignature = computeDataSignature(state.data);
      state.lastUpdateCheckAt = Date.now();
      buildCatalog(state.data);
      try { history.replaceState({ depth: 0 }, ''); } catch (_) {}
      renderCurrent();
      setupInstallGuide();
    } catch (err) {
      document.getElementById('app').innerHTML = `
        <div style="padding:40px 24px;text-align:center">
          <h2>No se pudo cargar el Himnario</h2>
          <p style="color:var(--on-surface-variant)">Abre esta página una vez con conexión a internet para guardar todas las letras sin conexión.</p>
        </div>
      `;
    }
  }

  init();
})();
