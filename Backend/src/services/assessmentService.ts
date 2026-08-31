import { PrototypeContentProvider } from '../integrations/ai/PrototypeContentProvider';
import { ContentGenerationProvider, AssessmentGenerationRequest } from '../integrations/ai/ContentGenerationProvider';
import { Assessment } from '../models/Assessment';
import { ValidationError, NotFoundError } from '../utils/errors';

const contentProvider: ContentGenerationProvider = new PrototypeContentProvider();

export const generateAssessment = async (request: AssessmentGenerationRequest, userId?: string) => {
  const { classLevel, subject, learningOutcome, language } = request;
  if (!classLevel || !subject || !learningOutcome || !language) {
    throw new ValidationError('classLevel, subject, learningOutcome, and language are required');
  }

  const generatedContent = await contentProvider.generateAssessment(request);

  const assessment = await Assessment.create({
    title: `Assessment: ${subject}`,
    classLevel,
    subject,
    learningOutcome,
    language,
    questions: generatedContent.questions,
    createdBy: userId,
  });

  return assessment;
};

export const getAssessments = async (query: any) => {
  const { page = 1, limit = 20, classLevel, subject, language } = query;
  
  const filter: any = {};
  if (classLevel) filter.classLevel = Number(classLevel);
  if (subject) filter.subject = subject;
  if (language) filter.language = language;

  const skip = (Number(page) - 1) * Number(limit);

  const items = await Assessment.find(filter).skip(skip).limit(Number(limit)).sort({ createdAt: -1 });
  const total = await Assessment.countDocuments(filter);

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

export const getAssessmentById = async (id: string) => {
  const assessment = await Assessment.findById(id);
  if (!assessment) throw new NotFoundError('Assessment not found');
  return assessment;
};

export const submitAssessment = async (id: string, answers: any) => {
  const assessment = await Assessment.findById(id);
  if (!assessment) throw new NotFoundError('Assessment not found');
  
  let correctCount = 0;
  const detailedResults = assessment.questions.map((q: any, index: number) => {
    const isCorrect = q.correctAnswer === answers[index];
    if (isCorrect) correctCount++;
    return {
      question: q.question,
      isCorrect,
      correctAnswer: q.correctAnswer,
      providedAnswer: answers[index]
    };
  });

  return {
    score: correctCount,
    total: assessment.questions.length,
    percentage: (correctCount / assessment.questions.length) * 100,
    detailedResults
  };
};
