import { Curriculum } from '../models/Curriculum';
import { NotFoundError } from '../utils/errors';

export const getCurriculum = async (query: any) => {
  const { classLevel, subject, language } = query;
  
  const filter: any = {};
  if (classLevel) filter.classLevel = Number(classLevel);
  if (subject) filter.subject = subject;
  if (language) filter.language = language;

  const items = await Curriculum.find(filter).sort({ classLevel: 1, subject: 1 });
  return { items };
};

export const getCurriculumById = async (id: string) => {
  const curriculum = await Curriculum.findById(id);
  if (!curriculum) throw new NotFoundError('Curriculum not found');
  return curriculum;
};
