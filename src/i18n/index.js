import en from './en.js';
import tr from './tr.js';
import de from './de.js';
import es from './es.js';
import pt from './pt.js';
import fr from './fr.js';
import pl from './pl.js';

export const LANGUAGES = { en, tr, de, es, pt, fr, pl };

function format(template, vars) {
  return template.replace(/\{(\w+)\}/g, (match, key) => (key in vars ? String(vars[key]) : match));
}

function lookup(dict, key) {
  return key.split('.').reduce((node, part) => (node == null ? undefined : node[part]), dict);
}

/**
 * Returns a translator for `language`, falling back to English for unknown
 * languages and for keys a translation doesn't define.
 */
export function createI18n(language = 'en', defaults = {}) {
  const dict = LANGUAGES[language] ?? en;
  const t = (key, vars = {}) => {
    const value = lookup(dict, key) ?? lookup(en, key) ?? key;
    return typeof value === 'string' ? format(value, { ...defaults, ...vars }) : value;
  };
  return {
    language: LANGUAGES[language] ? language : 'en',
    t,
    commandAliases: dict.commandAliases ?? {},
    loopAliases: dict.loopAliases ?? {},
    radioOffWords: dict.radioOffWords ?? [],
  };
}
