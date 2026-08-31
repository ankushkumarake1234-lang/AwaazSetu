import { PrototypeTranslationProvider } from '../integrations/translation/PrototypeTranslationProvider';
import { TranslationProvider } from '../integrations/translation/TranslationProvider';
import { Translation } from '../models/Translation';
import { ValidationError } from '../utils/errors';

// Dependency injection can be implemented later, for now we instantiate the prototype
const translationProvider: TranslationProvider = new PrototypeTranslationProvider();

export const translateText = async (
  text: string,
  sourceLanguage: string,
  targetLanguage: string,
  context?: string
) => {
  if (!text || !sourceLanguage || !targetLanguage) {
    throw new ValidationError('Text, sourceLanguage, and targetLanguage are required');
  }

  const result = await translationProvider.translate(text, sourceLanguage, targetLanguage, context);

  // Save to database for history/analytics (fire-and-forget or await)
  await Translation.create({
    sourceLanguage: result.sourceLanguage,
    targetLanguage: result.targetLanguage,
    sourceText: result.sourceText,
    translatedText: result.translatedText,
    educationalContext: context,
    source: result.provider,
    confidence: result.confidence,
    validated: result.validated,
  });

  return result;
};
