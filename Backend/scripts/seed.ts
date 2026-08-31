import mongoose from 'mongoose';
import dotenv from 'dotenv';
import bcrypt from 'bcrypt';
import { User } from '../src/models/User';
import { Language } from '../src/models/Language';
import { Curriculum } from '../src/models/Curriculum';
import { Lesson } from '../src/models/Lesson';
import { Worksheet } from '../src/models/Worksheet';
import { Flashcard } from '../src/models/Flashcard';
import { Assessment } from '../src/models/Assessment';
import { Translation } from '../src/models/Translation';
import { OfflineResource } from '../src/models/OfflineResource';
import { connectDB } from '../src/config/db';

dotenv.config();

const seedDatabase = async () => {
  try {
    await connectDB();
    console.log('Connected to MongoDB database, starting seed...');

    // Clear existing data
    await User.deleteMany({});
    await Language.deleteMany({});
    await Curriculum.deleteMany({});
    await Lesson.deleteMany({});
    await Worksheet.deleteMany({});
    await Flashcard.deleteMany({});
    await Assessment.deleteMany({});
    await Translation.deleteMany({});
    await OfflineResource.deleteMany({});

    // 1. Seed Languages
    await Language.create([
      {
        code: 'hi',
        name: 'Hindi',
        nativeName: 'हिन्दी',
        supported: true,
        translationAvailable: true,
        speechRecognitionAvailable: true,
        textToSpeechAvailable: true,
        offlineAvailable: true,
      },
      {
        code: 'sat',
        name: 'Santhali',
        nativeName: 'ᱥᱟᱱᱛᱟᱲᱤ',
        supported: true,
        translationAvailable: true,
        speechRecognitionAvailable: true,
        textToSpeechAvailable: true,
        offlineAvailable: true,
      },
      {
        code: 'hoc',
        name: 'Ho',
        nativeName: 'ᱦᱳ',
        supported: true,
        translationAvailable: true,
        speechRecognitionAvailable: false,
        textToSpeechAvailable: false,
        offlineAvailable: true,
      },
      {
        code: 'unr',
        name: 'Mundari',
        nativeName: 'मुंडारी',
        supported: true,
        translationAvailable: true,
        speechRecognitionAvailable: false,
        textToSpeechAvailable: false,
        offlineAvailable: true,
      },
      {
        code: 'en',
        name: 'English',
        nativeName: 'English',
        supported: true,
        translationAvailable: true,
        speechRecognitionAvailable: true,
        textToSpeechAvailable: true,
        offlineAvailable: true,
      },
    ]);

    // 2. Seed Users
    const salt = await bcrypt.genSalt(10);
    const passwordHash = await bcrypt.hash('password123', salt);

    const sunita = await User.create({
      name: 'Sunita Sharma',
      email: 'sunita.sharma@gov.in',
      passwordHash,
      role: 'teacher',
      preferredLanguage: 'hi',
      targetLanguage: 'sat',
      teacherId: 'TCH-JH-8831',
    });

    await User.create({
      name: 'Demo Teacher',
      email: 'teacher@palash.ai',
      passwordHash,
      role: 'teacher',
      preferredLanguage: 'hi',
      targetLanguage: 'sat',
      teacherId: 'TCH-DEMO-001',
    });

    // 3. Seed Lessons
    await Lesson.create([
      {
        title: 'Foundational Counting 1 to 10 (गिनती १ से १०)',
        classLevel: 1,
        subject: 'Numeracy',
        topic: 'Counting & Numbers',
        language: 'sat',
        learningOutcome: 'FLN-M1.2: Counts up to 10 concrete objects accurately and associates with quantity.',
        duration: 30,
        objective: 'Students will recognize number symbols 1 to 10, count concrete stones/leaves, and pronounce numbers in both Hindi and Santhali.',
        teacherScript: 'नमस्ते बच्चों! आज हम अपनी उंगलियों और पत्तों की मदद से 1 से 10 तक गिनती सीखेंगे। मेरे साथ बोलिए: एक, दो, तीन, चार, पांच!',
        translatedScript: '[Prototype translation] Johar gidrako! Tehen abo abonak titi katup ar sakam te mit khon gel dhabic lekhabo ceda. In songe menpe: Mit, Bar, Pe, Pon, Mone!',
        activities: [
          'Take 10 tamarind seeds (इमली के बीज) or pebbles from the math kit. Group them in pairs while counting aloud in Santhali.',
          'Form circle on the ground and pass a ball while counting 1-10 in Santhali.'
        ],
        examples: [
          '1 = Mit (एक / 1)',
          '2 = Bar (दो / 2)',
          '3 = Pe (तीन / 3)',
          '4 = Pon (चार / 4)',
          '5 = Mone (पांच / 5)',
          '6 = Turui (छह / 6)',
          '7 = Eae (सात / 7)',
          '8 = Iral (आठ / 8)',
          '9 = Are (नौ / 9)',
          '10 = Gel (दस / 10)'
        ],
        practiceQuestions: [
          'How do you say number 3 in Santhali? (Pe / ᱯᱮ)',
          'Count these 5 leaves in mother tongue: Mit, Bar, Pe, Pon, Mone.'
        ],
        assessment: 'Call 3 children individually to hold up 4 stones and say "Pon" (ᱯᱚᱱ) in Santhali.',
        homework: 'Count and tell your parents how many clay cups or plates are in your kitchen using Santhali number words.',
        createdBy: sunita._id,
      },
      {
        title: 'Plants and Trees Around Our Village (हमारे आस-पास के पेड़-पौधे)',
        classLevel: 2,
        subject: 'EVS / Science',
        topic: 'Local Flora & Parts of Plant',
        language: 'sat',
        learningOutcome: 'FLN-E2.1: Identifies 5 common local trees, their medicinal uses, and basic plant parts in home & school languages.',
        duration: 40,
        objective: 'Children will identify local trees (Sal, Mahua, Neem) and express plant parts (leaf, root, fruit, flower) bilingually.',
        teacherScript: 'बच्चों, हमारे स्कूल के पास बहुत सारे पेड़ हैं। क्या आप बता सकते हैं कि इस महुआ और साल के पेड़ को संथाली में क्या कहते हैं?',
        translatedScript: '[Prototype translation] Gidrako, abonak school dhare te adkhete dare menaka. Apepe ror dareya noa Matkom ar Sarjom dare reak katha?',
        activities: [
          'Nature Walk in school courtyard: Collect fallen leaves of Sal (Sarjom) and Mahua (Matkom).',
          'Leaf rubbing art on drawing paper while labeling parts in Hindi and Ol Chiki.'
        ],
        examples: [
          'Tree = Dare (ᱫᱟᱨᱮ)',
          'Leaf = Sakam (ᱥᱟᱠᱟᱢ)',
          'Flower = Baha (ᱵᱟᱦᱟ)',
          'Fruit = Jojo / Jo (ᱡᱚ)',
          'Root = Rehed (ᱨᱮᱦᱮᱫ)'
        ],
        practiceQuestions: [
          'What is the Santhali name for Sal tree? (Sarjom)',
          'Which part of the plant absorbs water from soil? (Rehed / Root)'
        ],
        assessment: 'Show flashcard of a flower and ask children to shout "Baha!".',
        homework: 'Bring one fallen leaf from home and share its name in your mother tongue tomorrow.',
        createdBy: sunita._id,
      },
      {
        title: 'Shapes and Patterns in Santhal Sohrai Art (आकृतियाँ और सोहराय कला)',
        classLevel: 2,
        subject: 'Mathematics',
        topic: 'Geometry & 2D Shapes',
        language: 'sat',
        learningOutcome: 'FLN-M2.4: Identifies circle, triangle, rectangle and square in cultural mural wall paintings.',
        duration: 35,
        objective: 'Connect mathematical geometric shapes with traditional village Sohrai wall patterns.',
        teacherScript: 'सोहराय पर्व में हम घर की दीवारों पर जो सुंदर चित्र बनाते हैं, उसमें कौन से आकार छुपे होते हैं? आइए देखें!',
        translatedScript: '[Prototype translation] Sohrai parab re abo orak bhit re jahan chehre chitar ko abo benawa, ona re chet rokom chitar lukao menaka? Dela nelabo!',
        activities: [
          'Draw triangular fish and circular peacocks using colored chalk on slate.',
          'Identify triangles in tribal border designs.'
        ],
        examples: [
          'Circle = Gol (ᱜᱚᱞ)',
          'Triangle = Pe-konia (ᱯᱮ-ᱠᱳᱱᱤᱭᱟ)',
          'Square = Pon-konia (ᱯᱚᱱ-ᱠᱳᱱᱤᱭᱟ)'
        ],
        practiceQuestions: [
          'How many sides does a triangle have? (3 / Pe)',
          'Find a circular object in our classroom.'
        ],
        assessment: 'Children sort shape flashcards into matching bins.',
        homework: 'Look at the wall paintings at home and count how many triangles you can spot.',
        createdBy: sunita._id,
      }
    ]);

    // 4. Seed Worksheets
    await Worksheet.create([
      {
        title: 'Bilingual Worksheet: Counting 1 to 10 (1 से 10 तक गिनती)',
        classLevel: 1,
        subject: 'Numeracy',
        topic: 'Counting',
        language: 'sat',
        difficulty: 'beginner',
        questions: [
          {
            type: 'Counting',
            questionTextHindi: 'नीचे दिए गए सेबों को गिनकर सही संथाली संख्या चुनें।',
            questionTextTarget: 'Noa seb ko lekha kate thik Santhali el bachao me.',
            options: ['Bar (2)', 'Pe (3)', 'Pon (4)', 'Mone (5)'],
            correctAnswer: 'Pon (4)',
            image: '🍎 🍎 🍎 🍎',
            explanation: 'There are 4 apples. In Santhali, 4 is Pon (ᱯᱚᱱ).'
          },
          {
            type: 'Image identification',
            questionTextHindi: 'पत्तियों (Sakam) की संख्या पहचानिए।',
            questionTextTarget: 'Sakam reak lekhaye pe.',
            options: ['Mit (1)', 'Bar (2)', 'Pe (3)', 'Turui (6)'],
            correctAnswer: 'Pe (3)',
            image: '🌿 🌿 🌿',
            explanation: 'There are 3 leaves. In Santhali, 3 is Pe (ᱯᱮ).'
          },
          {
            type: 'Multiple Choice',
            questionTextHindi: '"पांच" (5) को संथाली में क्या कहते हैं?',
            questionTextTarget: '"Five" (5) do Santhali te chet mena?',
            options: ['Mone (ᱢᱚᱬᱮ)', 'Turui (ᱛᱩᱨᱩᱭ)', 'Iral (ᱤᱨᱟᱹᱞ)', 'Gel (ᱜᱮᱞ)'],
            correctAnswer: 'Mone (ᱢᱚᱬᱮ)',
            image: '🖐️',
            explanation: '5 fingers on a hand = Mone (ᱢᱚᱬᱮ).'
          }
        ],
        createdBy: sunita._id,
      },
      {
        title: 'Bilingual Worksheet: Trees & Nature (पेड़ और पर्यावरण)',
        classLevel: 2,
        subject: 'EVS',
        topic: 'Plants & Nature',
        language: 'sat',
        difficulty: 'beginner',
        questions: [
          {
            type: 'Matching',
            questionTextHindi: 'चित्र देखकर सही संथाली शब्द का मिलान करें: 🌳 (पेड़)',
            questionTextTarget: 'Chitar nel kate thik katha milao me: 🌳',
            options: ['Dare (ᱫᱟᱨᱮ)', 'Dak (ᱫᱟᱜ)', 'Baha (ᱵᱟᱦᱟ)', 'Orak (ᱚᱲᱟᱜ)'],
            correctAnswer: 'Dare (ᱫᱟᱨᱮ)',
            image: '🌳',
            explanation: 'Tree in Santhali is Dare (ᱫᱟᱨᱮ).'
          },
          {
            type: 'Circle the answer',
            questionTextHindi: 'फूल (Flower) के लिए सही संथाली शब्द पर निशान लगाएं:',
            questionTextTarget: 'Baha reak chitar bachao me:',
            options: ['Baha (ᱵᱟᱦᱟ)', 'Sakam (ᱥᱟᱠᱟᱢ)', 'Rehed (ᱨᱮᱦᱮᱫ)', 'Jojo (ᱡᱚ)'],
            correctAnswer: 'Baha (ᱵᱟᱦᱟ)',
            image: '🌸',
            explanation: 'Flower in Santhali is Baha (ᱵᱟᱦᱟ).'
          }
        ],
        createdBy: sunita._id,
      }
    ]);

    // 5. Seed Flashcards
    await Flashcard.create([
      {
        title: 'Animals & Birds (पशु और पक्षी)',
        category: 'Animals',
        language: 'sat',
        cards: [
          { HindiText: 'हाथी (Haathi)', targetText: 'Hati (ᱦᱟᱹᱛᱤ)', pronunciation: 'Haa-ti', image: '🐘' },
          { HindiText: 'बाघ / शेर (Sher)', targetText: 'Kul / Tarup (ᱛᱟᱹᱨᱩᱵ)', pronunciation: 'Kool / Taa-roop', image: '🐅' },
          { HindiText: 'गाय (Gaay)', targetText: 'Gai (ᱜᱟᱹᱭ)', pronunciation: 'Gaai', image: '🐄' },
          { HindiText: 'चिड़िया (Chidiya)', targetText: 'CheRe (ᱪᱮᱬᱮ)', pronunciation: 'Che-re', image: '🐦' },
          { HindiText: 'कुत्ता (Kutta)', targetText: 'Seta (ᱥᱮᱛᱟ)', pronunciation: 'Say-taa', image: '🐕' },
          { HindiText: 'बिल्ली (Billi)', targetText: 'Pusi (ᱯᱩᱥᱤ)', pronunciation: 'Poo-si', image: '🐈' }
        ],
        createdBy: sunita._id,
      },
      {
        title: 'Numbers 1 to 10 (गिनती १ से १०)',
        category: 'Numbers',
        language: 'sat',
        cards: [
          { HindiText: 'एक (Ek - 1)', targetText: 'Mit (ᱢᱤᱫ)', pronunciation: 'Mit', image: '1️⃣' },
          { HindiText: 'दो (Do - 2)', targetText: 'Bar (ᱵᱟᱨ)', pronunciation: 'Baar', image: '2️⃣' },
          { HindiText: 'तीन (Teen - 3)', targetText: 'Pe (ᱯᱮ)', pronunciation: 'Pay', image: '3️⃣' },
          { HindiText: 'चार (Chaar - 4)', targetText: 'Pon (ᱯᱚᱱ)', pronunciation: 'Pon', image: '4️⃣' },
          { HindiText: 'पांच (Paanch - 5)', targetText: 'Mone (ᱢᱚᱬᱮ)', pronunciation: 'Mo-nay', image: '5️⃣' },
        ],
        createdBy: sunita._id,
      },
      {
        title: 'Nature & Surroundings (प्रकृति और पर्यावरण)',
        category: 'Nature',
        language: 'sat',
        cards: [
          { HindiText: 'पानी (Paani)', targetText: 'Dak (ᱫᱟᱜ)', pronunciation: 'Daak', image: '💧' },
          { HindiText: 'पेड़ (Ped)', targetText: 'Dare (ᱫᱟᱨᱮ)', pronunciation: 'Daa-ray', image: '🌳' },
          { HindiText: 'सूरज (Sooraj)', targetText: 'Sing / Ber (ᱥᱤᱧ)', pronunciation: 'Sing', image: '☀️' },
          { HindiText: 'चाँद (Chaand)', targetText: 'Chando (ᱪᱟᱸᱫᱚ)', pronunciation: 'Chaan-do', image: '🌙' },
          { HindiText: 'फूल (Phool)', targetText: 'Baha (ᱵᱟᱦᱟ)', pronunciation: 'Baa-haa', image: '🌸' }
        ],
        createdBy: sunita._id,
      }
    ]);

    // 6. Seed Curriculum Items
    await Curriculum.create([
      {
        classLevel: 1,
        subject: 'Mathematics / Numeracy',
        topic: 'Counting Objects (1-10)',
        learningOutcome: 'FLN-M1.2: Counts up to 10 concrete objects accurately and associates with quantity.',
        lessonContent: 'Foundational concept bridging Hindi counting with Santhali home terminology.',
        activities: ['Counting tamarind seeds in pairs', 'Circle passing game with Ol Chiki numbers'],
        assessment: 'Oral recognition of numbers 1-10.',
        language: 'sat',
        version: '1.0'
      },
      {
        classLevel: 1,
        subject: 'Language & Literacy',
        topic: 'Everyday Classroom Vocabulary',
        learningOutcome: 'FLN-L1.1: Understands teacher instructions in bilingual medium and responds with gestures/words.',
        lessonContent: 'Classroom phrases: stand up, sit down, open book, drink water.',
        activities: ['Action song: Johar Gidrako', 'Flashcard pairing'],
        assessment: 'Responding to simple instructions.',
        language: 'sat',
        version: '1.0'
      },
      {
        classLevel: 2,
        subject: 'Environmental Studies',
        topic: 'Plants, Trees and Forests',
        learningOutcome: 'FLN-E2.1: Identifies 5 common local trees and expresses plant parts bilingually.',
        lessonContent: 'Understanding local biodiversity of Dumka district (Sal, Mahua, Neem).',
        activities: ['Collecting leaves from school yard', 'Leaf rubbing on slate'],
        assessment: 'Naming 3 trees in Santhali.',
        language: 'sat',
        version: '1.0'
      }
    ]);

    // 7. Seed Assessments
    await Assessment.create([
      {
        title: 'FLN Numeracy Baseline Check (Class 1)',
        classLevel: 1,
        subject: 'Numeracy',
        learningOutcome: 'Recognize quantities 1-10 in Santhali & Hindi',
        language: 'sat',
        questions: [
          {
            question: 'चित्र में कितने आम (Amba) हैं? (🍎 🍎 🍎)',
            targetLanguageQuestion: 'Chitar re tinak amba menaka? (🍎 🍎 🍎)',
            options: ['Bar (2)', 'Pe (3)', 'Pon (4)', 'Mone (5)'],
            correctAnswer: 'Pe (3)',
            explanation: '3 apples = Pe (ᱯᱮ) in Santhali.'
          },
          {
            question: 'हाथ की उंगलियों की संख्या कितनी होती है? (🖐️)',
            targetLanguageQuestion: 'Titi katup reak lekhaye pe:',
            options: ['Pon (4)', 'Mone (5)', 'Turui (6)', 'Eae (7)'],
            correctAnswer: 'Mone (5)',
            explanation: '5 fingers = Mone (ᱢᱚᱬᱮ).'
          }
        ],
        createdBy: sunita._id,
      }
    ]);

    // 8. Seed Translations
    await Translation.create([
      {
        sourceLanguage: 'hi',
        targetLanguage: 'sat',
        sourceText: 'बच्चों, किताब खोलो।',
        translatedText: 'Gidrako, apeyaak puthi jhij pe.',
        category: 'Classroom Instruction',
        educationalContext: 'Morning classroom setup',
        source: 'FLN-Dumka-Verified',
        confidence: 0.98,
        validated: true,
      },
      {
        sourceLanguage: 'hi',
        targetLanguage: 'sat',
        sourceText: 'पानी पीना है?',
        translatedText: 'Dak nu sana meya?',
        category: 'Student Care',
        educationalContext: 'Hydration and hygiene',
        source: 'FLN-Dumka-Verified',
        confidence: 0.96,
        validated: true,
      },
      {
        sourceLanguage: 'hi',
        targetLanguage: 'sat',
        sourceText: 'आज हम पक्षियों के नाम सीखेंगे।',
        translatedText: 'Tehen abo cheRe koReak nutum ceda.',
        category: 'Lesson Intro',
        educationalContext: 'EVS lesson opener',
        source: 'FLN-Dumka-Verified',
        confidence: 0.95,
        validated: true,
      }
    ]);

    // 9. Seed Offline Resources Manifest
    await OfflineResource.create([
      {
        type: 'lesson',
        resourceId: 'res-fln-num-01',
        language: 'sat',
        version: '1.0.4',
        size: 3400,
        checksum: 'sha256-a1b2c3d4e5f6',
        downloadable: true,
        requiredForOffline: true,
      },
      {
        type: 'flashcard',
        resourceId: 'res-fc-animals-01',
        language: 'sat',
        version: '1.2.0',
        size: 8900,
        checksum: 'sha256-f6e5d4c3b2a1',
        downloadable: true,
        requiredForOffline: true,
      },
      {
        type: 'translation',
        resourceId: 'res-dict-santhali-core',
        language: 'sat',
        version: '2.1.0',
        size: 14200,
        checksum: 'sha256-9988776655',
        downloadable: true,
        requiredForOffline: true,
      }
    ]);

    console.log('Database seeded successfully with all initial modules and demo accounts!');
    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
};

seedDatabase();
