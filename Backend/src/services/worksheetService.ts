import { PrototypeContentProvider } from '../integrations/ai/PrototypeContentProvider';
import { ContentGenerationProvider, WorksheetGenerationRequest } from '../integrations/ai/ContentGenerationProvider';
import { Worksheet } from '../models/Worksheet';
import { ValidationError, NotFoundError } from '../utils/errors';

const contentProvider: ContentGenerationProvider = new PrototypeContentProvider();

export const generateWorksheet = async (request: WorksheetGenerationRequest, userId?: string) => {
  const { classLevel, subject, topic, targetLanguage, difficulty, numberOfQuestions } = request;
  if (!classLevel || !subject || !topic || !targetLanguage || !numberOfQuestions) {
    throw new ValidationError('classLevel, subject, topic, targetLanguage, and numberOfQuestions are required');
  }

  const generatedContent = await contentProvider.generateWorksheet(request);

  const worksheet = await Worksheet.create({
    title: `Worksheet on ${topic}`,
    classLevel,
    subject,
    topic,
    language: targetLanguage,
    difficulty: difficulty || 'beginner',
    questions: generatedContent.questions,
    createdBy: userId,
  });

  return worksheet;
};

export const getWorksheets = async (query: any) => {
  const { page = 1, limit = 20, classLevel, subject, language } = query;
  
  const filter: any = {};
  if (classLevel) filter.classLevel = Number(classLevel);
  if (subject) filter.subject = subject;
  if (language) filter.language = language;

  const skip = (Number(page) - 1) * Number(limit);

  const items = await Worksheet.find(filter).skip(skip).limit(Number(limit)).sort({ createdAt: -1 });
  const total = await Worksheet.countDocuments(filter);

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

export const getWorksheetById = async (id: string) => {
  const worksheet = await Worksheet.findById(id);
  if (!worksheet) throw new NotFoundError('Worksheet not found');
  return worksheet;
};

export const updateWorksheet = async (id: string, data: any) => {
  const worksheet = await Worksheet.findByIdAndUpdate(id, data, { new: true });
  if (!worksheet) throw new NotFoundError('Worksheet not found');
  return worksheet;
};

export const deleteWorksheet = async (id: string) => {
  const worksheet = await Worksheet.findByIdAndDelete(id);
  if (!worksheet) throw new NotFoundError('Worksheet not found');
  return { message: 'Worksheet deleted successfully' };
};
