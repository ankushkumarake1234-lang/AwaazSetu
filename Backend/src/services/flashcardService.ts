import { PrototypeContentProvider } from '../integrations/ai/PrototypeContentProvider';
import { ContentGenerationProvider, FlashcardGenerationRequest } from '../integrations/ai/ContentGenerationProvider';
import { Flashcard } from '../models/Flashcard';
import { ValidationError, NotFoundError } from '../utils/errors';

const contentProvider: ContentGenerationProvider = new PrototypeContentProvider();

export const generateFlashcards = async (request: FlashcardGenerationRequest, userId?: string) => {
  const { category, language, count } = request;
  if (!category || !language || !count) {
    throw new ValidationError('category, language, and count are required');
  }

  const generatedContent = await contentProvider.generateFlashcards(request);

  const flashcard = await Flashcard.create({
    title: `Flashcards: ${category}`,
    category,
    language,
    cards: generatedContent.cards,
    createdBy: userId,
  });

  return flashcard;
};

export const getFlashcards = async (query: any) => {
  const { page = 1, limit = 20, category, language } = query;
  
  const filter: any = {};
  if (category) filter.category = category;
  if (language) filter.language = language;

  const skip = (Number(page) - 1) * Number(limit);

  const items = await Flashcard.find(filter).skip(skip).limit(Number(limit)).sort({ createdAt: -1 });
  const total = await Flashcard.countDocuments(filter);

  return {
    items,
    pagination: {
      page: Number(page),
      limit: Number(limit),
      total,
      totalPages: Math.ceil(total / Number(limit)),
    },
  };
};

export const getFlashcardById = async (id: string) => {
  const flashcard = await Flashcard.findById(id);
  if (!flashcard) throw new NotFoundError('Flashcard not found');
  return flashcard;
};

export const updateFlashcard = async (id: string, data: any) => {
  const flashcard = await Flashcard.findByIdAndUpdate(id, data, { new: true });
  if (!flashcard) throw new NotFoundError('Flashcard not found');
  return flashcard;
};

export const deleteFlashcard = async (id: string) => {
  const flashcard = await Flashcard.findByIdAndDelete(id);
  if (!flashcard) throw new NotFoundError('Flashcard not found');
  return { message: 'Flashcard deleted successfully' };
};
