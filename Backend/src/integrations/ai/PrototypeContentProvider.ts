import { 
  ContentGenerationProvider, 
  LessonGenerationRequest, 
  WorksheetGenerationRequest, 
  FlashcardGenerationRequest, 
  AssessmentGenerationRequest 
} from './ContentGenerationProvider';

export class PrototypeContentProvider implements ContentGenerationProvider {
  async generateLesson(request: LessonGenerationRequest): Promise<any> {
    await new Promise((resolve) => setTimeout(resolve, 600));
    const lang = request.targetLanguage.toUpperCase();
    return {
      title: `${request.topic} (${request.subject} - Class ${request.classLevel})`,
      objective: request.learningOutcome || `Students will understand key concepts of ${request.topic} using concrete props, visual cues, and ${lang} mother-tongue bridge vocabulary.`,
      teacherScript: `नमस्ते बच्चों! आज हम ${request.topic} के बारे में बहुत मजेदार तरीके से सीखेंगे। ध्यान से सुनिए और मेरे साथ बोलिए।`,
      translatedScript: `[Prototype translation — ${lang}] Johar gidrako! Tehen abo ${request.topic} reak katha ceda. In sala rorpe ar chitar nelpe.`,
      activities: [
        `Hands-on activity: Group work using classroom flashcards and seeds/sticks to practice ${request.topic} in pairs.`,
        `Mother-tongue concept discussion comparing Hindi terms with ${lang} local terms.`
      ],
      examples: [
        `Key concept 1: Introduction to ${request.topic}`,
        `Key concept 2: Mother-tongue term comparison in ${lang}`,
        `Key concept 3: Daily life application in Jharkhand village context`
      ],
      practiceQuestions: [
        `Guided practice: Teacher provides Hindi cue and children respond with ${lang} terms.`,
        `Pair practice: Students quiz each other on key vocabulary.`
      ],
      assessment: `Oral check: Call 2 student pairs to demonstrate understanding in ${lang}.`,
      homework: `Share today's ${request.topic} lesson story with family members at home.`
    };
  }

  async generateWorksheet(request: WorksheetGenerationRequest): Promise<any> {
    await new Promise((resolve) => setTimeout(resolve, 700));
    const questions = [];
    const count = request.numberOfQuestions || 3;
    for (let i = 1; i <= count; i++) {
      questions.push({
        type: i === 1 ? 'Counting' : i === 2 ? 'Multiple Choice' : 'Image identification',
        questionTextHindi: `प्रश्न ${i}: ${request.topic} से संबंधित सही उत्तर चुनिए।`,
        questionTextTarget: `[Prototype] Kuli ${i}: ${request.topic} reak thik telang bachao me.`,
        options: [`Option A (${i})`, `Option B (${i + 2})`, `Option C (${i + 4})`, `Option D (${i + 6})`],
        correctAnswer: `Option A (${i})`,
        image: i === 1 ? '🍎 🍎 🍎 🍎 🍎' : i === 2 ? '🌿 🌿 🌿' : '☀️ ☀️',
        explanation: `Explanation for question ${i} on ${request.topic} (${request.difficulty || 'beginner'} level)`
      });
    }
    return { questions };
  }

  async generateFlashcards(request: FlashcardGenerationRequest): Promise<any> {
    await new Promise((resolve) => setTimeout(resolve, 600));
    const samplePool = [
      { emoji: '🌳', HindiText: 'पेड़ (Ped)', targetText: 'Dare (ᱫᱟᱨᱮ)', pronunciation: 'Daa-ray' },
      { emoji: '💧', HindiText: 'पानी (Paani)', targetText: 'Dak (ᱫᱟᱜ)', pronunciation: 'Daak' },
      { emoji: '☀️', HindiText: 'सूरज (Sooraj)', targetText: 'Ber / Sing (ᱥᱤᱧ)', pronunciation: 'Sing' },
      { emoji: '🌙', HindiText: 'चाँद (Chaand)', targetText: 'Chando (ᱪᱟᱸᱫᱚ)', pronunciation: 'Chaan-do' },
      { emoji: '🌸', HindiText: 'फूल (Phool)', targetText: 'Baha (ᱵᱟᱦᱟ)', pronunciation: 'Baa-haa' },
      { emoji: '🐦', HindiText: 'चिड़िया (Chidiya)', targetText: 'CheRe (ᱪᱮᱬᱮ)', pronunciation: 'Che-re' },
      { emoji: '🐘', HindiText: 'हाथी (Haathi)', targetText: 'Hati (ᱦᱟᱹᱛᱤ)', pronunciation: 'Haa-ti' },
      { emoji: '🐄', HindiText: 'गाय (Gaay)', targetText: 'Gai (ᱜᱟᱹᱭ)', pronunciation: 'Gaai' },
      { emoji: '📚', HindiText: 'किताब (Kitaab)', targetText: 'Puthi (ᱯᱩᱛᱷᱤ)', pronunciation: 'Pu-thi' },
      { emoji: '🏠', HindiText: 'घर (Ghar)', targetText: 'Orak (ᱚᱲᱟᱜ)', pronunciation: 'O-rak' },
    ];
    const count = request.count || 5;
    return { cards: samplePool.slice(0, count) };
  }

  async generateAssessment(request: AssessmentGenerationRequest): Promise<any> {
    await new Promise((resolve) => setTimeout(resolve, 600));
    return {
      questions: [
        {
          question: `इनमें से ${request.subject} का सही विकल्प कौन सा है?`,
          targetLanguageQuestion: `[Prototype] Noa ko mud re ${request.subject} reak thik telang chet kana?`,
          options: ["विकल्प 1 (Option A)", "विकल्प 2 (Option B)", "विकल्प 3 (Option C)", "विकल्प 4 (Option D)"],
          correctAnswer: "विकल्प 1 (Option A)",
          explanation: `अवधारणा स्पष्टीकरण: ${request.learningOutcome}`
        },
        {
          question: `चित्र में दी गई वस्तु की संख्या पहचानिए। (🍎 🍎 🍎)`,
          targetLanguageQuestion: `[Prototype] Chitar re em akana jinis reak lekhaye pe. (🍎 🍎 🍎)`,
          options: ["Bar (2)", "Pe (3)", "Pon (4)", "Mone (5)"],
          correctAnswer: "Pe (3)",
          explanation: "3 वस्तुएं सही संख्या दर्शाती हैं। (Pe in Santhali)"
        }
      ]
    };
  }
}
