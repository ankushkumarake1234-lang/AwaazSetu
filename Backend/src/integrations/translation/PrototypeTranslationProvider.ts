import { TranslationProvider, TranslationResult } from './TranslationProvider';
import { mockTranslations } from '../../data/translations';

const DICTIONARY: Record<string, Record<string, string>> = {
  'बच्चों, अपनी किताब खोलो।': {
    sat: 'Gidrako, apeyaak puthi jhij pe.',
    hoc: 'Honko, apeya pustak ughao pe.',
    unr: 'Honko, apeya kitaab khol pe.',
    en: 'Children, open your books.'
  },
  'बच्चों, किताब खोलो।': {
    sat: 'Gidrako, puthi jhij pe.',
    hoc: 'Honko, pustak ughao pe.',
    unr: 'Honko, kitaab ughao pe.',
    en: 'Children, open the book.'
  },
  'एक से दस तक गिनती गिनो।': {
    sat: 'Mit khon gel dhabic lekhaye pe.',
    hoc: 'Miyad etey gel jaked lekae pe.',
    unr: 'Miyad te gel leka pe.',
    en: 'Count from one to ten.'
  },
  'इस पेड़ पर कितने सेब हैं?': {
    sat: 'Noa dare re tinak seb menaka?',
    hoc: 'Ne daru re cimin seb mena?',
    unr: 'Ne daru re cimin seb mena?',
    en: 'How many apples are on this tree?'
  },
  'सही उत्तर पर गोल घेरा लगाओ।': {
    sat: 'Thik telang re gol ger me.',
    hoc: 'Bugi telang re gol lagao me.',
    unr: 'Bugi jawab re gol daag lagao me.',
    en: 'Circle the correct answer.'
  },
  'इस शब्द को जोर से पढ़ो।': {
    sat: 'Noa katha do chokte parhao me.',
    hoc: 'Ne kaji do kete te parhao me.',
    unr: 'Ne kaji ke chok te parhao me.',
    en: 'Read this word loudly.'
  },
  'चित्रों का सही नाम से मिलान करो।': {
    sat: 'Chitar ko thik nutum songe milao me.',
    hoc: 'Chitar ko bugi nutum songe jorao me.',
    unr: 'Chitar ko bugi nutum sala milao me.',
    en: 'Match the pictures with the correct name.'
  },
  'श्यामपट्ट पर देखो।': {
    sat: 'Kalo board re nel pe.',
    hoc: 'Kalo board pai nel pe.',
    unr: 'Kalo board ta nel pe.',
    en: 'Look at the blackboard.'
  },
  'सभी बच्चे बैठ जाओ और सुनो।': {
    sat: 'Joto gidra durup pe ar anjom pe.',
    hoc: 'Soben honko dub pe ar aium pe.',
    unr: 'Soben honko dub pe ar aium pe.',
    en: 'All children sit down and listen.'
  },
  'नमस्ते': {
    sat: 'Johar (ᱡᱚᱦᱟᱨ)',
    hoc: 'Johar',
    unr: 'Johar',
    en: 'Hello / Greetings'
  },
  'पानी': {
    sat: 'Dak (ᱫᱟᱜ)',
    hoc: 'Da (ᱫᱟᱜ)',
    unr: 'Da',
    en: 'Water'
  },
  'किताब': {
    sat: 'Puthi (ᱯᱩᱛᱷᱤ)',
    hoc: 'Pustak',
    unr: 'Kitaab',
    en: 'Book'
  },
  'पेड़': {
    sat: 'Dare (ᱫᱟᱨᱮ)',
    hoc: 'Daru',
    unr: 'Daru',
    en: 'Tree'
  },
  'फूल': {
    sat: 'Baha (ᱵᱟᱦᱟ)',
    hoc: 'Baa',
    unr: 'Baha',
    en: 'Flower'
  },
};

export class PrototypeTranslationProvider implements TranslationProvider {
  async translate(text: string, sourceLanguage: string, targetLanguage: string, context?: string): Promise<TranslationResult> {
    // Simulate slight natural AI processing time
    await new Promise((resolve) => setTimeout(resolve, 400));

    const cleanText = text.trim();

    // Check exact or partial dictionary matches
    for (const [key, langMap] of Object.entries(DICTIONARY)) {
      if (cleanText.includes(key) || key.includes(cleanText)) {
        if (langMap[targetLanguage]) {
          return {
            sourceLanguage,
            targetLanguage,
            sourceText: text,
            translatedText: langMap[targetLanguage],
            confidence: 0.98,
            provider: 'vernacularedu-curated-fln',
            validated: true,
          };
        }
      }
    }

    // Check mock translations
    const foundMock = mockTranslations.find(t => t.hi === cleanText || t.sat === cleanText);
    if (foundMock) {
      const translated = targetLanguage === 'sat' ? foundMock.sat : foundMock.hi;
      return {
        sourceLanguage,
        targetLanguage,
        sourceText: text,
        translatedText: translated,
        confidence: 0.95,
        provider: 'vernacularedu-curated-fln',
        validated: true,
      };
    }

    // Smart fallback translation generator
    let translatedText = '';
    const langNames: Record<string, string> = {
      sat: 'Santhali',
      hoc: 'Ho',
      unr: 'Mundari',
      hi: 'Hindi',
      en: 'English'
    };

    const targetLangName = langNames[targetLanguage] || targetLanguage.toUpperCase();
    
    if (targetLanguage === 'sat') {
      if (cleanText.toLowerCase().includes('hello') || cleanText.includes('नमस्ते')) {
        translatedText = 'Johar! Gidrako ape chet leka menakpea?';
      } else if (cleanText.toLowerCase().includes('water') || cleanText.includes('पानी')) {
        translatedText = 'Dak nu sana meya? (Do you want water?)';
      } else if (cleanText.toLowerCase().includes('book') || cleanText.includes('किताब')) {
        translatedText = 'Apeyaak puthi jhij pe ar nel pe.';
      } else {
        translatedText = `[Prototype translation] Gidrako songe katha me: ${cleanText} (Santhali / Ol Chiki)`;
      }
    } else {
      translatedText = `[${targetLangName} Prototype] ${cleanText}`;
    }

    return {
      sourceLanguage,
      targetLanguage,
      sourceText: text,
      translatedText,
      confidence: 0.85,
      provider: 'vernacularedu-prototype-ai',
      validated: false,
    };
  }

  async detectLanguage(text: string): Promise<string> {
    return 'hi';
  }

  async getSupportedLanguages(): Promise<string[]> {
    return ['hi', 'sat', 'hoc', 'unr', 'en'];
  }
}
