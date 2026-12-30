// One file per language in src/translations: "card" holds the texts of the card,
// "editor" those of the visual editor. Options are [label, help text].
// To add a language, translate en.json and list it here. npm test finds missing texts.
import cs from './translations/cs.json';
import de from './translations/de.json';
import en from './translations/en.json';
import es from './translations/es.json';
import fr from './translations/fr.json';
import it from './translations/it.json';
import nl from './translations/nl.json';
import pl from './translations/pl.json';
import pt from './translations/pt.json';
import ptBR from './translations/pt-BR.json';
import sv from './translations/sv.json';

const LANGUAGES = { cs, de, en, es, fr, it, nl, pl, pt, 'pt-BR': ptBR, sv };

// Texts for a Home Assistant language: exact match, then without the region, then English.
export const textsFor = (language = 'en') => LANGUAGES[language] || LANGUAGES[language.split('-')[0]] || en;
