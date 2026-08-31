import { PrototypeContentProvider } from '../integrations/ai/PrototypeContentProvider';
import { ContentGenerationProvider, LessonGenerationRequest } from '../integrations/ai/ContentGenerationProvider';
import { Lesson } from '../models/Lesson';
import { ValidationError, NotFoundError } from '../utils/errors';

const contentProvider: ContentGenerationProvider = new PrototypeContentProvider();

export const generateLesson = async (request: LessonGenerationRequest, userId?: string) => {
  const { classLevel, subject, topic, targetLanguage, duration, learningOutcome } = request;
  if (!classLevel || !subject || !topic || !targetLanguage) {
    throw new ValidationError('classLevel, subject, topic, and targetLanguage are required');
  }

  const generatedContent = await contentProvider.generateLesson(request);

  const lesson = await Lesson.create({
    title: generatedContent.title || `Lesson on ${topic}`,
    classLevel,
    subject,
    topic,
    language: targetLanguage,
    learningOutcome,
    duration: duration || 30,
    objective: generatedContent.objective,
    teacherScript: generatedContent.teacherScript,
    translatedScript: generatedContent.translatedScript,
    activities: generatedContent.activities,
    examples: generatedContent.examples,
    practiceQuestions: generatedContent.practiceQuestions,
    assessment: generatedContent.assessment,
    homework: generatedContent.homework,
    createdBy: userId,
  });

  return lesson;
};

export const getLessons = async (query: any) => {
  const { page = 1, limit = 20, classLevel, subject, language } = query;
  
  const filter: any = {};
  if (classLevel) filter.classLevel = Number(classLevel);
  if (subject) filter.subject = subject;
  if (language) filter.language = language;

  const skip = (Number(page) - 1) * Number(limit);

  const items = await Lesson.find(filter).skip(skip).limit(Number(limit)).sort({ createdAt: -1 });
  const total = await Lesson.countDocuments(filter);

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

export const getLessonById = async (id: string) => {
  const lesson = await Lesson.findById(id);
  if (!lesson) throw new NotFoundError('Lesson not found');
  return lesson;
};

export const updateLesson = async (id: string, data: any) => {
  const lesson = await Lesson.findByIdAndUpdate(id, data, { new: true });
  if (!lesson) throw new NotFoundError('Lesson not found');
  return lesson;
};

export const deleteLesson = async (id: string) => {
  const lesson = await Lesson.findByIdAndDelete(id);
  if (!lesson) throw new NotFoundError('Lesson not found');
  return { message: 'Lesson deleted successfully' };
};
