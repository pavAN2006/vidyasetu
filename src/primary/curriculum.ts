import { BadgeMilestone, Lesson, SchoolTelemetry, TeacherProfile } from './types.ts';

export const BADGE_MILESTONES: BadgeMilestone[] = [
  {
    id: 'first-spark',
    minStars: 3,
    icon: '🌟',
    title: { en: 'First Spark', kn: 'ಮೊದಲ ಕಿಡಿ', hi: 'पहली चमक' },
    subtitle: { en: 'Earn 3 stars', kn: '3 ನಕ್ಷತ್ರ ಗಳಿಸಿ', hi: '3 सितारे जीतें' },
  },
  {
    id: 'word-explorer',
    minStars: 10,
    icon: '🦋',
    title: { en: 'Word Explorer', kn: 'ಪದ ಅನ್ವೇಷಕ', hi: 'शब्द खोजी' },
    subtitle: { en: 'Earn 10 stars', kn: '10 ನಕ್ಷತ್ರ ಗಳಿಸಿ', hi: '10 सितारे जीतें' },
  },
  {
    id: 'math-builder',
    minStars: 20,
    icon: '🧮',
    title: { en: 'Math Builder', kn: 'ಗಣಿತ ಚತುರ', hi: 'गणित मित्र' },
    subtitle: { en: 'Earn 20 stars', kn: '20 ನಕ್ಷತ್ರ ಗಳಿಸಿ', hi: '20 सितारे जीतें' },
  },
  {
    id: 'village-champion',
    minStars: 35,
    icon: '🏆',
    title: { en: 'Vidya Champion', kn: 'ವಿದ್ಯಾ ಚಾಂಪಿಯನ್', hi: 'विद्या चैंपियन' },
    subtitle: { en: 'Earn 35 stars', kn: '35 ನಕ್ಷತ್ರ ಗಳಿಸಿ', hi: '35 सितारे जीतें' },
  },
];

export const INITIAL_TEACHERS: TeacherProfile[] = [
  {
    id: 't1',
    name: 'Lakshmi Devi',
    schoolName: 'Govt. Primary School, Mysuru Rural',
    subject: 'Kannada',
    verified: true,
    uploadsCount: 4,
  },
  {
    id: 't2',
    name: 'Ramesh Kulkarni',
    schoolName: 'Govt. Model Primary School, Dharwad',
    subject: 'Mathematics',
    verified: true,
    uploadsCount: 5,
  },
  {
    id: 't3',
    name: 'Sunita Sharma',
    schoolName: 'Rajkiya Prathmik Vidyalaya, Alwar',
    subject: 'Hindi',
    verified: true,
    uploadsCount: 3,
  },
  {
    id: 't4',
    name: 'Anil Gowda',
    schoolName: 'Govt. Lower Primary School, Mandya',
    subject: 'EVS',
    verified: false,
    uploadsCount: 1,
  },
];

export const DISTRICT_SCHOOLS: SchoolTelemetry[] = [
  {
    id: 's1',
    name: 'GHPS Mysuru Rural',
    udise: '29260101402',
    block: 'Mysuru South',
    activeLearners: 184,
    offlinePacksSaved: 412,
    completionRate: 78,
    regionalLanguagePct: 86,
  },
  {
    id: 's2',
    name: 'GLPS Mandya East',
    udise: '29220302801',
    block: 'Mandya Block',
    activeLearners: 142,
    offlinePacksSaved: 318,
    completionRate: 71,
    regionalLanguagePct: 91,
  },
  {
    id: 's3',
    name: 'RPV Alwar Gramin',
    udise: '08060401905',
    block: 'Alwar North',
    activeLearners: 210,
    offlinePacksSaved: 520,
    completionRate: 82,
    regionalLanguagePct: 88,
  },
  {
    id: 's4',
    name: 'GMPS Dharwad Cluster',
    udise: '29090200803',
    block: 'Dharwad Rural',
    activeLearners: 165,
    offlinePacksSaved: 389,
    completionRate: 74,
    regionalLanguagePct: 83,
  },
];

export const SEED_LESSONS: Lesson[] = [
  {
    id: 1,
    title: {
      en: 'Count with Village Friends',
      kn: 'ಹಳ್ಳಿಯ ಸ್ನೇಹಿತರೊಂದಿಗೆ ಎಣಿಕೆ',
      hi: 'गाँव के दोस्तों के साथ गिनती',
    },
    description: {
      en: 'Count mangoes, birds, and colorful blocks from 1 to 10.',
      kn: '1 ರಿಂದ 10 ರವರೆಗೆ ಮಾವಿನಹಣ್ಣು, ಪಕ್ಷಿ ಮತ್ತು ಕಟ್ಟೆಗಳನ್ನು ಎಣಿಸಿ.',
      hi: '1 से 10 तक आम, पक्षी और रंगीन ब्लॉक गिनें।',
    },
    grade: 1,
    subject: 'Mathematics',
    language: 'bilingual',
    type: 'Math Lab',
    sizeKb: 64,
    status: 'approved',
    teacherPick: true,
    authorName: 'Ramesh Kulkarni',
    authorVerified: true,
    schoolName: 'GMPS Dharwad',
    linkedMathTopic: 'addition',
    createdAt: '2026-11-10',
    pages: [
      {
        visualScene: 'counting',
        heading: {
          en: '1. Count One by One (1 to 5)',
          kn: '1. ಒಂದೊಂದಾಗಿ ಎಣಿಸಿ (1 ರಿಂದ 5)',
          hi: '1. एक-एक करके गिनें (1 से 5)',
        },
        body: {
          en: 'Touch each mango as you count aloud: 1, 2, 3, 4, 5. Counting slowly helps us never skip a number.',
          kn: 'ಪ್ರತಿ ಮಾವಿನಹಣ್ಣನ್ನು ಮುಟ್ಟಿ ಜೋರಾಗಿ ಎಣಿಸಿ: ೧, ೨, ೩, ೪, ೫. ನಿಧಾನವಾಗಿ ಎಣಿಸುವುದರಿಂದ ಯಾವುದೇ ಸಂಖ್ಯೆ ತಪ್ಪುವುದಿಲ್ಲ.',
          hi: 'हर आम को छूकर ज़ोर से गिनें: 1, 2, 3, 4, 5। धीरे गिनने से कोई संख्या छूटती नहीं है।',
        },
        highlightTip: {
          en: 'Tip: Count 5 fingers on one hand!',
          kn: 'ಸಲಹೆ: ಒಂದು ಕೈಯ 5 ಬೆರಳುಗಳನ್ನು ಎಣಿಸಿ!',
          hi: 'सुझाव: एक हाथ की 5 उँगलियाँ गिनें!',
        },
      },
      {
        visualScene: 'counting',
        heading: {
          en: '2. Putting Groups Together (+)',
          kn: '2. ಗುಂಪುಗಳನ್ನು ಸೇರಿಸುವುದು (+)',
          hi: '2. समूहों को मिलाना (+)',
        },
        body: {
          en: 'Asha has 3 blue blocks. Ravi gives her 2 green blocks. Put them together: 3 + 2 = 5 blocks in all!',
          kn: 'ಆಶಾ ಬಳಿ 3 ನೀಲಿ ಕಟ್ಟೆಗಳಿವೆ. ರವಿ 2 ಹಸಿರು ಕಟ್ಟೆಗಳನ್ನು ಕೊಡುತ್ತಾನೆ. ಒಟ್ಟು ಸೇರಿಸಿದರೆ: 3 + 2 = 5 ಕಟ್ಟೆಗಳು!',
          hi: 'आशा के पास 3 नीले ब्लॉक हैं। रवि उसे 2 हरे ब्लॉक देता है। कुल मिलाकर: 3 + 2 = 5 ब्लॉक!',
        },
        highlightTip: {
          en: '3 blocks + 2 blocks = 5 blocks',
          kn: '3 ಕಟ್ಟೆಗಳು + 2 ಕಟ್ಟೆಗಳು = 5 ಕಟ್ಟೆಗಳು',
          hi: '3 ब्लॉक + 2 ब्लॉक = 5 ब्लॉक',
        },
      },
      {
        visualScene: 'counting',
        heading: {
          en: '3. Hop Forward on the Number Line',
          kn: '3. ಸಂಖ್ಯಾರೇಖೆಯ ಮೇಲೆ ಮುಂದಕ್ಕೆ ಜಿಗಿಯಿರಿ',
          hi: '3. संख्या रेखा पर आगे कूदें',
        },
        body: {
          en: 'Start at 4 and hop 2 steps right: 5, then 6. That means 4 + 2 = 6!',
          kn: '4 ರಲ್ಲಿ ನಿಂತು 2 ಹೆಜ್ಜೆ ಬಲಕ್ಕೆ ಜಿಗಿಯಿರಿ: 5, ನಂತರ 6. ಅಂದರೆ 4 + 2 = 6!',
          hi: '4 से शुरू करें और 2 कदम दाएँ कूदें: 5, फिर 6। यानी 4 + 2 = 6!',
        },
        highlightTip: {
          en: 'Try the Visual Math Lab to practice hopping!',
          kn: 'ಜಿಗಿದು ಅಭ್ಯಾಸ ಮಾಡಲು ಗಣಿತ ಪ್ರಯೋಗಾಲಯ ತೆರೆಯಿರಿ!',
          hi: 'कूदने का अभ्यास करने के लिए दृश्य गणित लैब खोलें!',
        },
      },
    ],
    quiz: [
      {
        visualEmoji: '🥭🥭🥭 + 🥭🥭',
        question: {
          en: '3 mangoes and 2 more mangoes make how many?',
          kn: '3 ಮಾವಿನಹಣ್ಣು ಮತ್ತು ಇನ್ನೂ 2 ಮಾವಿನಹಣ್ಣು ಸೇರಿಸಿದರೆ ಎಷ್ಟು?',
          hi: '3 आम और 2 और आम मिलाकर कितने होते हैं?',
        },
        options: {
          en: ['4 mangoes', '5 mangoes', '6 mangoes'],
          kn: ['4 ಹಣ್ಣುಗಳು', '5 ಹಣ್ಣುಗಳು', '6 ಹಣ್ಣುಗಳು'],
          hi: ['4 आम', '5 आम', '6 आम'],
        },
        correctIndex: 1,
        explanation: {
          en: 'Count together: 1, 2, 3, then 4, 5. Total is 5!',
          kn: 'ಒಟ್ಟಾಗಿ ಎಣಿಸಿ: 1, 2, 3, ನಂತರ 4, 5. ಒಟ್ಟು 5!',
          hi: 'एक साथ गिनें: 1, 2, 3, फिर 4, 5। कुल 5!',
        },
      },
      {
        visualEmoji: '🔢 1, 2, 3, 4, __',
        question: {
          en: 'Which number comes right after 4?',
          kn: '4 ರ ನಂತರ ತಕ್ಷಣ ಯಾವ ಸಂಖ್ಯೆ ಬರುತ್ತದೆ?',
          hi: '4 के ठीक बाद कौन सी संख्या आती है?',
        },
        options: {
          en: ['3', '5', '7'],
          kn: ['3', '5', '7'],
          hi: ['3', '5', '7'],
        },
        correctIndex: 1,
        explanation: {
          en: 'When counting up: 4 is followed by 5.',
          kn: 'ಮುಂದಕ್ಕೆ ಎಣಿಸುವಾಗ 4 ರ ನಂತರ 5 ಬರುತ್ತದೆ.',
          hi: 'आगे गिनने पर 4 के बाद 5 आता है।',
        },
      },
    ],
  },
  {
    id: 2,
    title: {
      en: 'Meet Our Animal Friends',
      kn: 'ನಮ್ಮ ಪ್ರಾಣಿ ಸ್ನೇಹಿತರು',
      hi: 'हमारे पशु मित्रों से मिलें',
    },
    description: {
      en: 'Match animals, sounds, and names in English, Kannada & Hindi.',
      kn: 'ಪ್ರಾಣಿಗಳ ಚಿತ್ರ, ಧ್ವನಿ ಮತ್ತು ಹೆಸರುಗಳನ್ನು ಕನ್ನಡ ಹಾಗೂ ಇಂಗ್ಲಿಷ್‌ನಲ್ಲಿ ಜೋಡಿಸಿ.',
      hi: 'जानवरों के चित्र, आवाज़ और नाम हिन्दी व अंग्रेज़ी में मिलाएँ।',
    },
    grade: 1,
    subject: 'English',
    language: 'bilingual',
    type: 'Match',
    sizeKb: 58,
    status: 'approved',
    teacherPick: true,
    authorName: 'Lakshmi Devi',
    authorVerified: true,
    schoolName: 'GHPS Mysuru Rural',
    linkedMatchDeckId: 'animals',
    createdAt: '2026-11-12',
    pages: [
      {
        visualScene: 'animals',
        heading: {
          en: '1. Friendly Farm Animals',
          kn: '1. ಸಾಕು ಪ್ರಾಣಿಗಳು',
          hi: '1. पालतू जानवर',
        },
        body: {
          en: 'The cow gives us milk and says "Moo". The friendly dog guards our home and says "Woof".',
          kn: 'ಹಸು ನಮಗೆ ಹಾಲು ನೀಡುತ್ತದೆ ಮತ್ತು "ಅಂಬಾ" ಎನ್ನುತ್ತದೆ. ನಾಯಿ ನಮ್ಮ ಮನೆಯನ್ನು ಕಾಯುತ್ತದೆ.',
          hi: 'गाय हमें दूध देती है और "मूँ" कहती है। कुत्ता हमारे घर की रखवाली करता है।',
        },
        highlightTip: {
          en: 'Cow = ಹಸು = गाय',
          kn: 'Cow = ಹಸು = गाय',
          hi: 'Cow = गाय = ಹಸು',
        },
      },
      {
        visualScene: 'animals',
        heading: {
          en: '2. Birds & Forest Friends',
          kn: '2. ಹಕ್ಕಿಗಳು ಮತ್ತು ಕಾಡಿನ ಪ್ರಾಣಿಗಳು',
          hi: '2. पक्षी और जंगल के मित्र',
        },
        body: {
          en: 'A green parrot can fly high in the sky. An elephant is big and drinks water with its long trunk.',
          kn: 'ಹಸಿರು ಗಿಳಿ ಆಕಾಶದಲ್ಲಿ ಎತ್ತರಕ್ಕೆ ಹಾರುತ್ತದೆ. ಆನೆ ದೊಡ್ಡದಾಗಿದ್ದು ತನ್ನ ಸೊಂಡಿಲಿನಿಂದ ನೀರು ಕುಡಿಯುತ್ತದೆ.',
          hi: 'हरा तोता आसमान में ऊँचा उड़ता है। हाथी बहुत बड़ा है और सूँड़ से पानी पीता है।',
        },
        highlightTip: {
          en: 'Parrot = ಗಿಳಿ = तोता • Elephant = ಆನೆ = हाथी',
          kn: 'Parrot = ಗಿಳಿ • Elephant = ಆನೆ',
          hi: 'Parrot = तोता • Elephant = हाथी',
        },
      },
    ],
    quiz: [
      {
        visualEmoji: '🦜 🌳',
        question: {
          en: 'Which animal friend has wings and can fly?',
          kn: 'ಯಾವ ಪ್ರಾಣಿ ಮಿತ್ರನಿಗೆ ರೆಕ್ಕೆಗಳಿವೆ ಮತ್ತು ಹಾರಬಲ್ಲದು?',
          hi: 'किसके पास पंख हैं और वह उड़ सकता है?',
        },
        options: {
          en: ['Parrot', 'Elephant', 'Cow'],
          kn: ['ಗಿಳಿ', 'ಆನೆ', 'ಹಸು'],
          hi: ['तोता', 'हाथी', 'गाय'],
        },
        correctIndex: 0,
        explanation: {
          en: 'A parrot is a bird with green wings that flies in the sky!',
          kn: 'ಗಿಳಿ ಹಸಿರು ರೆಕ್ಕೆಗಳಿರುವ ಹಕ್ಕಿಯಾಗಿದ್ದು ಆಕಾಶದಲ್ಲಿ ಹಾರುತ್ತದೆ!',
          hi: 'तोता हरे पंखों वाला पक्षी है जो आसमान में उड़ता है!',
        },
      },
      {
        visualEmoji: '🐘 💧',
        question: {
          en: 'Which big animal drinks water using its long trunk?',
          kn: 'ಯಾವ ದೊಡ್ಡ ಪ್ರಾಣಿ ತನ್ನ ಉದ್ದನೆಯ ಸೊಂಡಿಲಿನಿಂದ ನೀರು ಕುಡಿಯುತ್ತದೆ?',
          hi: 'कौन सा बड़ा जानवर अपनी लंबी सूँड़ से पानी पीता है?',
        },
        options: {
          en: ['Cat', 'Fish', 'Elephant'],
          kn: ['ಬೆಕ್ಕು', 'ಮೀನು', 'ಆನೆ'],
          hi: ['बिल्ली', 'मछली', 'हाथी'],
        },
        correctIndex: 2,
        explanation: {
          en: 'The elephant uses its long trunk like a straw!',
          kn: 'ಆನೆ ತನ್ನ ಸೊಂಡಿಲನ್ನು ನೀರು ಕುಡಿಯಲು ಬಳಸುತ್ತದೆ!',
          hi: 'हाथी अपनी लंबी सूँड़ से पानी पीता है!',
        },
      },
    ],
  },
  {
    id: 3,
    title: {
      en: 'Blocks & Subtraction Stories',
      kn: 'ಕಟ್ಟೆಗಳು ಮತ್ತು ಕಳೆಯುವ ಕಥೆಗಳು',
      hi: 'ब्लॉक और घटाव की कहानियाँ',
    },
    description: {
      en: 'Learn subtraction visually by taking away blocks step by step.',
      kn: 'ಕಟ್ಟೆಗಳನ್ನು ತೆಗೆದುಹಾಕುವ ಮೂಲಕ ಕಳೆಯುವುದನ್ನು ದೃಶ್ಯವಾಗಿ ಕಲಿಯಿರಿ.',
      hi: 'ब्लॉक हटाकर चित्र के साथ घटाना सीखें।',
    },
    grade: 2,
    subject: 'Mathematics',
    language: 'hi',
    type: 'Math Lab',
    sizeKb: 72,
    status: 'approved',
    teacherPick: false,
    authorName: 'Sunita Sharma',
    authorVerified: true,
    schoolName: 'RPV Alwar Gramin',
    linkedMathTopic: 'subtraction',
    createdAt: '2026-11-15',
    pages: [
      {
        visualScene: 'counting',
        heading: {
          en: '1. What Does Minus (−) Mean?',
          kn: '1. ಕಳೆಯುವುದು (−) ಎಂದರೇನು?',
          hi: '1. घटाव (−) का क्या मतलब है?',
        },
        body: {
          en: 'Subtraction means taking away. If 7 birds sit on a branch and 2 fly away, count how many stay: 7 − 2 = 5.',
          kn: 'ಕಳೆಯುವುದು ಎಂದರೆ ತೆಗೆದುಹಾಕುವುದು. ಕೊಂಬೆಯ ಮೇಲೆ 7 ಹಕ್ಕಿಗಳು ಕುಳಿತಿದ್ದು 2 ಹಾರಿಹೋದರೆ ಉಳಿಯುವುದು: 7 − 2 = 5.',
          hi: 'घटाव का मतलब है कम करना या निकालना। अगर डाल पर 7 चिड़िया बैठी हैं और 2 उड़ गईं, तो बची: 7 − 2 = 5।',
        },
        highlightTip: {
          en: '7 − 2 = 5 (Jump backward 2 steps from 7!)',
          kn: '7 − 2 = 5 (7 ರಿಂದ 2 ಹೆಜ್ಜೆ ಹಿಂದಕ್ಕೆ ಜಿಗಿಯಿರಿ!)',
          hi: '7 − 2 = 5 (7 से 2 कदम पीछे कूदें!)',
        },
      },
      {
        visualScene: 'counting',
        heading: {
          en: '2. Sharing Pencils in Class',
          kn: '2. ತರಗತಿಯಲ್ಲಿ ಪೆನ್ಸಿಲ್ ಹಂಚಿಕೆ',
          hi: '2. कक्षा में पेंसिल बाँटना',
        },
        body: {
          en: 'Meera brought 9 pencils. She gave 4 pencils to her classmates. How many are left? 9 − 4 = 5 pencils.',
          kn: 'ಮೀರಾ 9 ಪೆನ್ಸಿಲ್‌ಗಳನ್ನು ತಂದಳು. ಅವಳು 4 ಪೆನ್ಸಿಲ್‌ಗಳನ್ನು ಗೆಳೆಯರಿಗೆ ಕೊಟ್ಟಳು. ಉಳಿದದ್ದು 9 − 4 = 5.',
          hi: 'मीरा 9 पेंसिल लाई। उसने 4 पेंसिल दोस्तों को दीं। कितनी बचीं? 9 − 4 = 5 पेंसिल।',
        },
        highlightTip: {
          en: 'Count back from 9: 8, 7, 6, 5!',
          kn: '9 ರಿಂದ ಹಿಂದಕ್ಕೆ ಎಣಿಸಿ: 8, 7, 6, 5!',
          hi: '9 से उल्टी गिनती करें: 8, 7, 6, 5!',
        },
      },
    ],
    quiz: [
      {
        visualEmoji: '🐦🐦🐦🐦🐦🐦🐦 (−2)',
        question: {
          en: '7 birds are on a tree. 2 fly away. How many remain?',
          kn: 'ಮರದ ಮೇಲೆ 7 ಹಕ್ಕಿಗಳಿವೆ. 2 ಹಾರಿಹೋದರೆ ಎಷ್ಟು ಉಳಿಯುತ್ತವೆ?',
          hi: 'पेड़ पर 7 चिड़िया हैं। 2 उड़ गईं। कितनी बचीं?',
        },
        options: {
          en: ['4 birds', '5 birds', '9 birds'],
          kn: ['4 ಹಕ್ಕಿಗಳು', '5 ಹಕ್ಕಿಗಳು', '9 ಹಕ್ಕಿಗಳು'],
          hi: ['4 चिड़िया', '5 चिड़िया', '9 चिड़िया'],
        },
        correctIndex: 1,
        explanation: {
          en: 'Taking away 2 from 7 leaves 5!',
          kn: '7 ರಲ್ಲಿ 2 ಕಳೆದರೆ 5 ಉಳಿಯುತ್ತದೆ!',
          hi: '7 में से 2 घटाने पर 5 बचता है!',
        },
      },
      {
        visualEmoji: '✏️ 9 − 4 = ?',
        question: {
          en: 'What is 9 − 4?',
          kn: '9 − 4 ಎಷ್ಟು?',
          hi: '9 − 4 कितना होता है?',
        },
        options: {
          en: ['5', '6', '13'],
          kn: ['5', '6', '13'],
          hi: ['5', '6', '13'],
        },
        correctIndex: 0,
        explanation: {
          en: 'Start at 9 and hop back 4 times to land on 5.',
          kn: '9 ರಿಂದ 4 ಹೆಜ್ಜೆ ಹಿಂದಕ್ಕೆ ಬಂದರೆ 5 ಸಿಗುತ್ತದೆ.',
          hi: '9 से 4 कदम पीछे जाने पर 5 आता है।',
        },
      },
    ],
  },
  {
    id: 4,
    title: {
      en: 'Our Neighbourhood Plants',
      kn: 'ನಮ್ಮ ಸುತ್ತಮುತ್ತಲಿನ ಸಸ್ಯಗಳು',
      hi: 'हमारे आसपास के पौधे',
    },
    description: {
      en: 'Discover roots, stems, green leaves, and how plants help our village.',
      kn: 'ಬೇರು, ಕಾಂಡ, ಹಸಿರು ಎಲೆಗಳು ಮತ್ತು ಸಸ್ಯಗಳ ಉಪಯೋಗಗಳನ್ನು ತಿಳಿಯಿರಿ.',
      hi: 'जड़, तना, हरी पत्तियाँ और पौधे हमारे गाँव की मदद कैसे करते हैं, जानें।',
    },
    grade: 2,
    subject: 'EVS',
    language: 'kn',
    type: 'Story',
    sizeKb: 68,
    status: 'approved',
    teacherPick: true,
    authorName: 'Lakshmi Devi',
    authorVerified: true,
    schoolName: 'GHPS Mysuru Rural',
    createdAt: '2026-11-18',
    pages: [
      {
        visualScene: 'plants',
        heading: {
          en: '1. Roots Drink Water Underground',
          kn: '1. ಬೇರುಗಳು ಮಣ್ಣಿನಿಂದ ನೀರು ಕುಡಿಯುತ್ತವೆ',
          hi: '1. जड़ें ज़मीन से पानी पीती हैं',
        },
        body: {
          en: 'Every plant starts from a tiny seed. Roots grow down into the soil to hold the plant firm and drink water.',
          kn: 'ಪ್ರತಿ ಸಸ್ಯವೂ ಒಂದು ಚಿಕ್ಕ ಬೀಜದಿಂದ ಬೆಳೆಯುತ್ತದೆ. ಬೇರುಗಳು ಮಣ್ಣಿನೊಳಗೆ ಬೆಳೆದು ನೀರು ಮತ್ತು ಪೋಷಕಾಂಶಗಳನ್ನು ಹೀರುತ್ತವೆ.',
          hi: 'हर पौधा एक छोटे बीज से उगता है। जड़ें मिट्टी में नीचे जाकर पौधे को मज़बूती से पकड़ती हैं और पानी सोखती हैं।',
        },
        highlightTip: {
          en: 'Roots = ಬೇರು • Soil = ಮಣ್ಣು',
          kn: 'ಬೇರು = Roots • ಮಣ್ಣು = Soil',
          hi: 'जड़ = Roots • मिट्टी = Soil',
        },
      },
      {
        visualScene: 'plants',
        heading: {
          en: '2. Leaves Are the Plant Kitchen',
          kn: '2. ಎಲೆಗಳು ಸಸ್ಯದ ಅಡುಗೆ ಮನೆ',
          hi: '2. पत्तियाँ पौधे की रसोई हैं',
        },
        body: {
          en: 'Green leaves use sunlight, air, and water to make food for the whole plant. Trees also give us cool shade and fresh air!',
          kn: 'ಹಸಿರು ಎಲೆಗಳು ಸೂರ್ಯನ ಬೆಳಕು, ಗಾಳಿ ಮತ್ತು ನೀರನ್ನು ಬಳಸಿ ಆಹಾರ ತಯಾರಿಸುತ್ತವೆ. ಮರಗಳು ನಮಗೆ ತಂಪಾದ ನೆರಳು ಮತ್ತು ಶುದ್ಧ ಗಾಳಿ ನೀಡುತ್ತವೆ!',
          hi: 'हरी पत्तियाँ धूप, हवा और पानी से पूरे पौधे के लिए भोजन बनाती हैं। पेड़ हमें ठंडी छाया और ताज़ी हवा देते हैं!',
        },
        highlightTip: {
          en: 'Sunlight + Water + Air = Plant Food',
          kn: 'ಬಿಸಿಲು + ನೀರು + ಗಾಳಿ = ಸಸ್ಯದ ಆಹಾರ',
          hi: 'धूप + पानी + हवा = पौधे का भोजन',
        },
      },
    ],
    quiz: [
      {
        visualEmoji: '🌱 💧',
        question: {
          en: 'Which part of a plant absorbs water from the soil?',
          kn: 'ಸಸ್ಯದ ಯಾವ ಭಾಗ ಮಣ್ಣಿನಿಂದ ನೀರನ್ನು ಹೀರುತ್ತದೆ?',
          hi: 'पौधे का कौन सा हिस्सा मिट्टी से पानी सोखता है?',
        },
        options: {
          en: ['Flowers', 'Roots', 'Seeds'],
          kn: ['ಹೂವುಗಳು', 'ಬೇರುಗಳು', 'ಬೀಜಗಳು'],
          hi: ['फूल', 'जड़ें', 'बीज'],
        },
        correctIndex: 1,
        explanation: {
          en: 'Roots grow inside the soil and pull water up into the stem!',
          kn: 'ಬೇರುಗಳು ಮಣ್ಣಿನೊಳಗೆ ಇದ್ದು ನೀರನ್ನು ಕಾಂಡಕ್ಕೆ ತಲುಪಿಸುತ್ತವೆ!',
          hi: 'जड़ें मिट्टी के अंदर रहती हैं और पानी को ऊपर खींचती हैं!',
        },
      },
      {
        visualEmoji: '🍃 ☀️',
        question: {
          en: 'What do green leaves need from the sky to make food?',
          kn: 'ಹಸಿರು ಎಲೆಗಳು ಆಹಾರ ತಯಾರಿಸಲು ಆಕಾಶದಿಂದ ಏನನ್ನು ಪಡೆಯುತ್ತವೆ?',
          hi: 'हरी पत्तियों को भोजन बनाने के लिए आसमान से क्या चाहिए?',
        },
        options: {
          en: ['Sunlight', 'Plastic', 'Stones'],
          kn: ['ಸೂರ್ಯನ ಬೆಳಕು', 'ಪ್ಲಾಸ್ಟಿಕ್', 'ಕಲ್ಲುಗಳು'],
          hi: ['सूरज की धूप', 'प्लास्टिक', 'पत्थर'],
        },
        correctIndex: 0,
        explanation: {
          en: 'Leaves use bright sunlight to cook food for the plant!',
          kn: 'ಎಲೆಗಳು ಸೂರ್ಯನ ಬೆಳಕಿನಿಂದ ಸಸ್ಯಕ್ಕೆ ಆಹಾರ ತಯಾರಿಸುತ್ತವೆ!',
          hi: 'पत्तियाँ धूप की मदद से पौधे के लिए भोजन बनाती हैं!',
        },
      },
    ],
  },
  {
    id: 5,
    title: {
      en: 'Kannada Varnamala Garden',
      kn: 'ಕನ್ನಡ ವರ್ಣಮಾಲಾ ಉದ್ಯಾನ',
      hi: 'कन्नड़ वर्णमाला बाग़',
    },
    description: {
      en: 'Learn Kannada vowels (ಸ್ವರಗಳು) and first words with sound & matching.',
      kn: 'ಕನ್ನಡ ಸ್ವರಗಳು (ಅ ಆ ಇ) ಮತ್ತು ಮೊದಲ ಪದಗಳನ್ನು ಆಲಿಸಿ ಹಾಗೂ ಜೋಡಿಸಿ ಕಲಿಯಿರಿ.',
      hi: 'कन्नड़ स्वर (ಅ ಆ ಇ) और पहले शब्दों को सुनकर व जोड़कर सीखें।',
    },
    grade: 3,
    subject: 'Kannada',
    language: 'kn',
    type: 'Match',
    sizeKb: 62,
    status: 'approved',
    teacherPick: true,
    authorName: 'Lakshmi Devi',
    authorVerified: true,
    schoolName: 'GHPS Mysuru Rural',
    linkedMatchDeckId: 'kannada-alpha',
    createdAt: '2026-11-20',
    pages: [
      {
        visualScene: 'alphabet_kn',
        heading: {
          en: '1. First Vowels: ಅ, ಆ, ಇ',
          kn: '1. ಮೊದಲ ಸ್ವರಗಳು: ಅ, ಆ, ಇ',
          hi: '1. पहले स्वर: ಅ, ಆ, ಇ',
        },
        body: {
          en: 'ಅ (a) as in ಅಮ್ಮ (Mother). ಆ (aa) as in ಆನೆ (Elephant). ಇ (i) as in ಇಲಿ (Mouse). Tap Listen to hear each sound!',
          kn: 'ಅ — ಅಮ್ಮ (Mother). ಆ — ಆನೆ (Elephant). ಇ — ಇಲಿ (Mouse). ಪ್ರತಿ ಅಕ್ಷರದ ಧ್ವನಿ ಕೇಳಲು "ಕೇಳಿ" ಬಟನ್ ಒತ್ತಿ!',
          hi: 'ಅ (अ) से ಅಮ್ಮ (माँ)। ಆ (आ) से ಆನೆ (हाथी)। ಇ (इ) से ಇಲಿ (चूहा)। हर अक्षर सुनने के लिए "सुनें" दबाएँ!',
        },
        highlightTip: {
          en: 'ಅ = ಅಮ್ಮ • ಆ = ಆನೆ • ಇ = ಇಲಿ',
          kn: 'ಅ - ಅಮ್ಮ • ಆ - ಆನೆ • ಇ - ಇಲಿ',
          hi: 'ಅ - ಅಮ್ಮ (माँ) • ಆ - ಆನೆ (हाथी)',
        },
      },
      {
        visualScene: 'alphabet_kn',
        heading: {
          en: '2. Friendly Consonants: ಕ, ಮ',
          kn: '2. ಸುಲಭ ವ್ಯಂಜನಗಳು: ಕ, ಮ',
          hi: '2. आसान व्यंजन: ಕ, ಮ',
        },
        body: {
          en: 'ಕ (ka) is for ಕಮಲ (Lotus). ಮ (ma) is for ಮರ (Tree). Practice matching these in the Tap-to-Match game!',
          kn: 'ಕ — ಕಮಲ (Lotus). ಮ — ಮರ (Tree). ಇವುಗಳನ್ನು "ಜೋಡಿಸಿ ಕಲಿಯಿರಿ" ಆಟದಲ್ಲಿ ಅಭ್ಯಾಸ ಮಾಡಿ!',
          hi: 'ಕ (क) से ಕಮಲ (कमल)। ಮ (म) से ಮರ (पेड़)। इन्हें "जोड़ मिलाएँ" खेल में अभ्यास करें!',
        },
        highlightTip: {
          en: 'ಕ = ಕಮಲ (Lotus) • ಮ = ಮರ (Tree)',
          kn: 'ಕ - ಕಮಲ • ಮ - ಮರ',
          hi: 'ಕ - ಕಮಲ • ಮ - ಮರ',
        },
      },
    ],
    quiz: [
      {
        visualEmoji: '🐘',
        question: {
          en: 'Which Kannada letter starts the word ಆನೆ (Elephant)?',
          kn: '"ಆನೆ" ಪದವು ಯಾವ ಕನ್ನಡ ಅಕ್ಷರದಿಂದ ಪ್ರಾರಂಭವಾಗುತ್ತದೆ?',
          hi: '"ಆನೆ" (हाथी) शब्द किस कन्नड़ अक्षर से शुरू होता है?',
        },
        options: {
          en: ['ಅ', 'ಆ', 'ಕ'],
          kn: ['ಅ', 'ಆ', 'ಕ'],
          hi: ['ಅ', 'ಆ', 'ಕ'],
        },
        correctIndex: 1,
        explanation: {
          en: 'ಆ (aa) is the second vowel and begins ಆನೆ (Elephant)!',
          kn: 'ಆ ಎರಡನೇ ಸ್ವರವಾಗಿದ್ದು, ಆನೆ ಪದದ ಮೊದಲ ಅಕ್ಷರವಾಗಿದೆ!',
          hi: 'ಆ दूसरा स्वर है और ಆನೆ शब्द इसी से शुरू होता है!',
        },
      },
      {
        visualEmoji: '🪷',
        question: {
          en: 'What does ಕಮಲ (Kamala) mean?',
          kn: '"ಕಮಲ" ಎಂದರೆ ಏನು?',
          hi: '"ಕಮಲ" (कमल) का क्या अर्थ है?',
        },
        options: {
          en: ['Lotus flower', 'Tree', 'Mouse'],
          kn: ['ಕಮಲದ ಹೂವು', 'ಮರ', 'ಇಲಿ'],
          hi: ['कमल का फूल', 'पेड़', 'चूहा'],
        },
        correctIndex: 0,
        explanation: {
          en: 'ಕಮಲ means Lotus flower!',
          kn: 'ಕಮಲ ಎಂದರೆ ಕೆರೆಯಲ್ಲಿ ಅರಳುವ ಕಮಲದ ಹೂವು!',
          hi: 'ಕಮಲ का अर्थ कमल का फूल है!',
        },
      },
    ],
  },
  {
    id: 6,
    title: {
      en: 'Equal Groups & Multiplication',
      kn: 'ಸಮ ಗುಂಪುಗಳು ಮತ್ತು ಗುಣಾಕಾರ',
      hi: 'बराबर समूह और गुणा के पैटर्न',
    },
    description: {
      en: 'Understand multiplication as repeated groups using colorful blocks.',
      kn: 'ಬಣ್ಣದ ಕಟ್ಟೆಗಳ ಸಮ ಗುಂಪುಗಳಿಂದ ಗುಣಾಕಾರವನ್ನು ಸುಲಭವಾಗಿ ಕಲಿಯಿರಿ.',
      hi: 'रंगीन ब्लॉकों के बराबर समूह बनाकर गुणा समझें।',
    },
    grade: 3,
    subject: 'Mathematics',
    language: 'en',
    type: 'Math Lab',
    sizeKb: 76,
    status: 'approved',
    teacherPick: true,
    authorName: 'Ramesh Kulkarni',
    authorVerified: true,
    schoolName: 'GMPS Dharwad',
    linkedMathTopic: 'multiplication',
    createdAt: '2026-11-22',
    pages: [
      {
        visualScene: 'shapes',
        heading: {
          en: '1. Multiplication Means Equal Groups',
          kn: '1. ಗುಣಾಕಾರ ಎಂದರೆ ಸಮ ಗುಂಪುಗಳು',
          hi: '1. गुणा का मतलब बराबर समूह',
        },
        body: {
          en: 'Imagine 3 plates with 2 laddoos on each plate. Instead of counting 2 + 2 + 2, we write 3 × 2 = 6!',
          kn: '3 ತಟ್ಟೆಗಳಲ್ಲಿ ಪ್ರತಿಯೊಂದರಲ್ಲೂ 2 ಲಡ್ಡುಗಳಿವೆ ಎಂದುಕೊಳ್ಳಿ. 2 + 2 + 2 ಎಂದು ಎಣಿಸುವ ಬದಲು 3 × 2 = 6 ಎಂದು ಬರೆಯುತ್ತೇವೆ!',
          hi: 'मान लीजिए 3 थालियों में हर एक में 2 लड्डू हैं। 2 + 2 + 2 की जगह हम 3 × 2 = 6 लिखते हैं!',
        },
        highlightTip: {
          en: '3 groups of 2 = 3 × 2 = 6',
          kn: '2 ರ 3 ಗುಂಪುಗಳು = 3 × 2 = 6',
          hi: '2 के 3 समूह = 3 × 2 = 6',
        },
      },
      {
        visualScene: 'shapes',
        heading: {
          en: '2. Skip Counting by 2s and 3s',
          kn: '2. 2 ಮತ್ತು 3 ರಂತೆ ಜಿಗಿದು ಎಣಿಸುವುದು',
          hi: '2. 2 और 3 के पहाड़े से गिनना',
        },
        body: {
          en: 'Hop 4 times by 3 steps: 3, 6, 9, 12. That gives 4 × 3 = 12!',
          kn: '3 ಹೆಜ್ಜೆಗಳಂತೆ 4 ಬಾರಿ ಜಿಗಿಯಿರಿ: 3, 6, 9, 12. ಅಂದರೆ 4 × 3 = 12!',
          hi: '3-3 कदम 4 बार कूदें: 3, 6, 9, 12। इससे बनता है 4 × 3 = 12!',
        },
        highlightTip: {
          en: '4 × 3 = 3 + 3 + 3 + 3 = 12',
          kn: '4 × 3 = 3 + 3 + 3 + 3 = 12',
          hi: '4 × 3 = 3 + 3 + 3 + 3 = 12',
        },
      },
    ],
    quiz: [
      {
        visualEmoji: '🟦🟦  🟦🟦  🟦🟦',
        question: {
          en: '3 groups of 2 blocks equal how many blocks?',
          kn: '2 ಕಟ್ಟೆಗಳ 3 ಗುಂಪುಗಳು ಒಟ್ಟು ಎಷ್ಟು ಕಟ್ಟೆಗಳಾಗುತ್ತವೆ?',
          hi: '2-2 ब्लॉकों के 3 समूह कुल कितने होते हैं?',
        },
        options: {
          en: ['5 blocks', '6 blocks', '8 blocks'],
          kn: ['5 ಕಟ್ಟೆಗಳು', '6 ಕಟ್ಟೆಗಳು', '8 ಕಟ್ಟೆಗಳು'],
          hi: ['5 ब्लॉक', '6 ब्लॉक', '8 ब्लॉक'],
        },
        correctIndex: 1,
        explanation: {
          en: '2 + 2 + 2 = 6, so 3 × 2 = 6!',
          kn: '2 + 2 + 2 = 6, ಆದ್ದರಿಂದ 3 × 2 = 6!',
          hi: '2 + 2 + 2 = 6, इसलिए 3 × 2 = 6!',
        },
      },
      {
        visualEmoji: '🐸 3 → 6 → 9 → 12',
        question: {
          en: 'What is 4 × 3?',
          kn: '4 × 3 ಎಷ್ಟು?',
          hi: '4 × 3 कितना होता है?',
        },
        options: {
          en: ['7', '10', '12'],
          kn: ['7', '10', '12'],
          hi: ['7', '10', '12'],
        },
        correctIndex: 2,
        explanation: {
          en: 'Four jumps of 3 land right on 12!',
          kn: '3 ರಂತೆ 4 ಜಿಗಿತಗಳು 12 ಕ್ಕೆ ತಲುಪುತ್ತವೆ!',
          hi: '3-3 के 4 कदम 12 पर पहुँचते हैं!',
        },
      },
    ],
  },
  {
    id: 7,
    title: {
      en: 'Water Cycle & Clean Village Wells',
      kn: 'ಜಲಚಕ್ರ ಮತ್ತು ಶುದ್ಧ ಹಳ್ಳಿಯ ಬಾವಿಗಳು',
      hi: 'जल चक्र और स्वच्छ गाँव के कुएँ',
    },
    description: {
      en: 'Explore how sun, clouds, and rain fill our lakes and wells.',
      kn: 'ಸೂರ್ಯ, ಮೋಡ ಮತ್ತು ಮಳೆ ಹೇಗೆ ನಮ್ಮ ಕೆರೆ ಮತ್ತು ಬಾವಿಗಳನ್ನು ತುಂಬಿಸುತ್ತವೆ ತಿಳಿಯಿರಿ.',
      hi: 'जानें कि सूरज, बादल और बारिश हमारे तालाब और कुओं को कैसे भरते हैं।',
    },
    grade: 4,
    subject: 'EVS',
    language: 'bilingual',
    type: 'Story',
    sizeKb: 82,
    status: 'approved',
    teacherPick: false,
    authorName: 'Anil Gowda',
    authorVerified: false,
    schoolName: 'GLPS Mandya East',
    createdAt: '2026-11-24',
    pages: [
      {
        visualScene: 'water',
        heading: {
          en: '1. Warm Sun Lifts Water Up',
          kn: '1. ಬಿಸಿಲು ನೀರನ್ನು ಆವಿಯನ್ನಾಗಿಸುತ್ತದೆ',
          hi: '1. सूरज की गर्मी पानी को ऊपर उठाती है',
        },
        body: {
          en: 'When the sun warms rivers and lakes, tiny invisible droplets rise into the sky as water vapor.',
          kn: 'ಸೂರ್ಯನ ಶಾಖದಿಂದ ನದಿ ಮತ್ತು ಕೆರೆಗಳ ನೀರು ಬಿಸಿಯಾಗಿ ಆವಿಯ ರೂಪದಲ್ಲಿ ಆಕಾಶಕ್ಕೆ ಏರುತ್ತದೆ.',
          hi: 'जब सूरज नदियों और तालाबों को गर्म करता है, तो पानी भाप बनकर आसमान में ऊपर उठता है।',
        },
        highlightTip: {
          en: 'Evaporation = ನೀರು ಆವಿಯಾಗುವುದು = वाष्पीकरण',
          kn: 'ಆವಿಯಾಗುವಿಕೆ = Evaporation',
          hi: 'वाष्पीकरण = Evaporation',
        },
      },
      {
        visualScene: 'water',
        heading: {
          en: '2. Clouds Bring Rain Back Home',
          kn: '2. ಮೋಡಗಳು ಮಳೆಯನ್ನು ತರುತ್ತವೆ',
          hi: '2. बादल बारिश वापस लाते हैं',
        },
        body: {
          en: 'High in the cool sky, vapor cools into clouds. When clouds grow heavy, rain falls to fill fields, ponds, and village wells!',
          kn: 'ಮೇಲೆ ತಂಪಾದ ಗಾಳಿಯಲ್ಲಿ ಆವಿ ಮೋಡವಾಗುತ್ತದೆ. ಮೋಡಗಳು ಭಾರವಾದಾಗ ಮಳೆ ಸುರಿದು ಹೊಲ, ಕೆರೆ ಮತ್ತು ಬಾವಿಗಳನ್ನು ತುಂಬಿಸುತ್ತದೆ!',
          hi: 'ठंडे आसमान में भाप बादल बन जाती है। बादल भारी होने पर बारिश होती है, जिससे खेत और कुएँ भरते हैं!',
        },
        highlightTip: {
          en: 'Save rainwater! Close taps tightly.',
          kn: 'ಮಳೆನೀರನ್ನು ಉಳಿಸಿ! ನಲ್ಲಿಗಳನ್ನು ಸರಿಯಾಗಿ ಮುಚ್ಚಿ.',
          hi: 'बारिश का पानी बचाएँ! नल बंद रखें।',
        },
      },
    ],
    quiz: [
      {
        visualEmoji: '☀️ 💧 → ☁️',
        question: {
          en: 'What heats lake water and turns it into vapor?',
          kn: 'ಕೆರೆಯ ನೀರನ್ನು ಬಿಸಿ ಮಾಡಿ ಆವಿಯನ್ನಾಗಿ ಮಾಡುವುದು ಯಾವುದು?',
          hi: 'तालाब के पानी को गर्म करके भाप कौन बनाता है?',
        },
        options: {
          en: ['The Sun', 'A Stone', 'Moonlight'],
          kn: ['ಸೂರ್ಯ', 'ಕಲ್ಲು', 'ಚಂದ್ರನ ಬೆಳಕು'],
          hi: ['सूरज', 'पत्थर', 'चाँदनी'],
        },
        correctIndex: 0,
        explanation: {
          en: 'Heat from the Sun evaporates water from lakes and rivers.',
          kn: 'ಸೂರ್ಯನ ಶಾಖವು ನೀರನ್ನು ಆವಿಯನ್ನಾಗಿ ಮಾಡುತ್ತದೆ.',
          hi: 'सूरज की गर्मी पानी को भाप में बदलती है।',
        },
      },
      {
        visualEmoji: '☁️ → 🌧️',
        question: {
          en: 'Where does rain fall from?',
          kn: 'ಮಳೆ ಎಲ್ಲಿಂದ ಬರುತ್ತದೆ?',
          hi: 'बारिश कहाँ से गिरती है?',
        },
        options: {
          en: ['Clouds', 'Roads', 'Roots'],
          kn: ['ಮೋಡಗಳಿಂದ', 'ರಸ್ತೆಗಳಿಂದ', 'ಬೇರುಗಳಿಂದ'],
          hi: ['बादलों से', 'सड़क से', 'जड़ों से'],
        },
        correctIndex: 0,
        explanation: {
          en: 'Cool clouds gather tiny water drops and release them as rain!',
          kn: 'ತಂಪಾದ ಮೋಡಗಳು ನೀರಿನ ಹನಿಗಳನ್ನು ಸೇರಿಸಿ ಮಳೆಯಾಗಿ ಸುರಿಸುತ್ತವೆ!',
          hi: 'ठंडे बादल पानी की बूंदों को इकट्ठा करके बारिश करते हैं!',
        },
      },
    ],
  },
  {
    id: 8,
    title: {
      en: 'Hindi Swar Mala (अ आ इ)',
      kn: 'ಹಿಂದಿ ಸ್ವರ ಮಾಲೆ (अ आ इ)',
      hi: 'हिन्दी स्वर माला (अ आ इ)',
    },
    description: {
      en: 'Recognize Hindi vowels with colorful village picture words.',
      kn: 'ಚಿತ್ರ ಪದಗಳೊಂದಿಗೆ ಹಿಂದಿ ಸ್ವರಗಳನ್ನು ಗುರುತಿಸಿ ಮತ್ತು ಕೇಳಿ.',
      hi: 'रंगीन चित्रों और शब्दों के साथ हिन्दी स्वर पहचानें और बोलें।',
    },
    grade: 4,
    subject: 'Hindi',
    language: 'hi',
    type: 'Match',
    sizeKb: 66,
    status: 'approved',
    teacherPick: false,
    authorName: 'Sunita Sharma',
    authorVerified: true,
    schoolName: 'RPV Alwar Gramin',
    linkedMatchDeckId: 'hindi-alpha',
    createdAt: '2026-11-26',
    pages: [
      {
        visualScene: 'alphabet_hi',
        heading: {
          en: '1. Three Friendly Swar: अ, आ, इ',
          kn: '1. ಮೊದಲ ಮೂರು ಹಿಂದಿ ಸ್ವರಗಳು: अ, आ, इ',
          hi: '1. पहले तीन स्वर: अ, आ, इ',
        },
        body: {
          en: 'अ से अनार (Pomegranate). आ से आम (Mango). इ से इमली (Tamarind). Tap Listen to hear the exact Hindi sound!',
          kn: 'अ — ಅನಾರ್ (ದಾಳಿಂಬೆ). आ — ಆಮ್ (ಮಾವಿನಹಣ್ಣು). इ — ಇಮಲಿ (ಹುಣಸೆಹಣ್ಣು). ಧ್ವನಿ ಕೇಳಲು "ಕೇಳಿ" ಒತ್ತಿ!',
          hi: 'अ से अनार। आ से आम। इ से इमली। सही उच्चारण सुनने के लिए "सुनें" बटन दबाएँ!',
        },
        highlightTip: {
          en: 'अ = अनार • आ = आम • इ = इमली',
          kn: 'अ = ಅನಾರ್ • आ = ಆಮ್ • इ = ಇಮಲಿ',
          hi: 'अ = अनार • आ = आम • इ = इमली',
        },
      },
      {
        visualScene: 'alphabet_hi',
        heading: {
          en: '2. Next Two Sounds: उ, क',
          kn: '2. ಮುಂದಿನ ಅಕ್ಷರಗಳು: उ, क',
          hi: '2. अगले अक्षर: उ, क',
        },
        body: {
          en: 'उ से उल्लू (Owl). क से कमल (Lotus). Practice these pairs inside the Tap-to-Match activity!',
          kn: 'उ — ಉಲ್ಲೂ (ಗೂಬೆ). क — ಕಮಲ್ (ಕಮಲ). ಇವುಗಳನ್ನು ಜೋಡಿಸಿ ಆಟದಲ್ಲಿ ಅಭ್ಯಾಸ ಮಾಡಿ!',
          hi: 'उ से उल्लू। क से कमल। इन जोड़ियों को "जोड़ मिलाएँ" गतिविधि में खेलें!',
        },
        highlightTip: {
          en: 'उ = उल्लू • क = कमल',
          kn: 'उ = ಉಲ್ಲೂ • क = ಕಮಲ್',
          hi: 'उ = उल्लू • क = कमल',
        },
      },
    ],
    quiz: [
      {
        visualEmoji: '🥭',
        question: {
          en: 'Which Hindi vowel matches आम (Mango)?',
          kn: '"आम" (ಮಾವಿನಹಣ್ಣು) ಪದಕ್ಕೆ ಸರಿಹೊಂದುವ ಸ್ವರ ಯಾವುದು?',
          hi: '"आम" शब्द किस स्वर से शुरू होता है?',
        },
        options: {
          en: ['अ', 'आ', 'उ'],
          kn: ['अ', 'आ', 'उ'],
          hi: ['अ', 'आ', 'उ'],
        },
        correctIndex: 1,
        explanation: {
          en: 'आ (aa) starts the word आम (Mango)!',
          kn: 'आ ಸ್ವರದಿಂದ आम ಪದ ಪ್ರಾರಂಭವಾಗುತ್ತದೆ!',
          hi: 'आ से आम शुरू होता है!',
        },
      },
      {
        visualEmoji: '🦉',
        question: {
          en: 'What starts with उ?',
          kn: 'उ ಅಕ್ಷರದಿಂದ ಪ್ರಾರಂಭವಾಗುವ ಪದ ಯಾವುದು?',
          hi: 'उ से कौन सा शब्द बनता है?',
        },
        options: {
          en: ['उल्लू (Owl)', 'अनार (Pomegranate)', 'कमल (Lotus)'],
          kn: ['उल्लू (ಗೂಬೆ)', 'अनार (ದಾಳಿಂಬೆ)', 'कमल (ಕಮಲ)'],
          hi: ['उल्लू', 'अनार', 'कमल'],
        },
        correctIndex: 0,
        explanation: {
          en: 'उ से उल्लू (Owl)!',
          kn: 'उ ನಿಂದ उल्लू (ಗೂಬೆ)!',
          hi: 'उ से उल्लू होता है!',
        },
      },
    ],
  },
  {
    id: 9,
    title: {
      en: 'The Kind Banyan Tree',
      kn: 'ದಯಾಳು ಆಲದ ಮರ',
      hi: 'दयालु बरगद का पेड़',
    },
    description: {
      en: 'A short Class 5 reading story about teamwork, care, and nature.',
      kn: 'ಒಗ್ಗಟ್ಟು ಮತ್ತು ಪ್ರಕೃತಿ ಪ್ರೇಮವನ್ನು ಸಾರುವ 5ನೇ ತರಗತಿಯ ಸುಂದರ ಕಥೆ.',
      hi: 'एकता और प्रकृति की देखभाल सिखाने वाली कक्षा 5 की कहानी।',
    },
    grade: 5,
    subject: 'English',
    language: 'en',
    type: 'Story',
    sizeKb: 84,
    status: 'approved',
    teacherPick: true,
    authorName: 'Lakshmi Devi',
    authorVerified: true,
    schoolName: 'GHPS Mysuru Rural',
    createdAt: '2026-11-28',
    pages: [
      {
        visualScene: 'story_tree',
        heading: {
          en: '1. The Thirsty Sapling',
          kn: '1. ಬಾಯಾರಿದ ಸಸಿ',
          hi: '1. प्यासा पौधा',
        },
        body: {
          en: 'In the middle of a sunny schoolyard stood a small banyan sapling. During summer, its leaves drooped in the heat.',
          kn: 'ಬಿಸಿಲಿನ ಶಾಲಾ ಆವರಣದ ಮಧ್ಯೆ ಒಂದು ಚಿಕ್ಕ ಆಲದ ಸಸಿ ಇತ್ತು. ಬೇಸಿಗೆಯಲ್ಲಿ ಬಿಸಿಲಿಗೆ ಅದರ ಎಲೆಗಳು ಬಾಡಿದ್ದವು.',
          hi: 'धूप से भरे स्कूल के आँगन में एक छोटा बरगद का पौधा था। गर्मी में उसकी पत्तियाँ मुरझाने लगीं।',
        },
        highlightTip: {
          en: 'New Word: Sapling = young baby tree',
          kn: 'ಹೊಸ ಪದ: Sapling = ಚಿಕ್ಕ ಸಸಿ',
          hi: 'नया शब्द: Sapling = छोटा पौधा',
        },
      },
      {
        visualScene: 'story_tree',
        heading: {
          en: '2. Children Share Their Water',
          kn: '2. ಮಕ್ಕಳು ನೀರು ಹಂಚಿಕೊಂಡರು',
          hi: '2. बच्चों ने पानी बाँटा',
        },
        body: {
          en: 'Five Class 5 friends decided to pour leftover water from their bottles around the sapling every afternoon after lunch.',
          kn: '5ನೇ ತರಗತಿಯ ಐದು ಸ್ನೇಹಿತರು ಪ್ರತಿದಿನ ಮಧ್ಯಾಹ್ನ ಊಟದ ನಂತರ ಉಳಿದ ನೀರನ್ನು ಆ ಸಸಿಗೆ ಹಾಕಲು ನಿರ್ಧರಿಸಿದರು.',
          hi: 'कक्षा 5 के पाँच दोस्तों ने रोज़ दोपहर भोजन के बाद अपनी बोतल का बचा पानी उस पौधे को देने का तय किया।',
        },
        highlightTip: {
          en: 'Small daily actions create big change!',
          kn: 'ಪ್ರತಿದಿನದ ಚಿಕ್ಕ ಸಹಾಯ ದೊಡ್ಡ ಬದಲಾವಣೆ ತರುತ್ತದೆ!',
          hi: 'रोज़ के छोटे काम बड़ा बदलाव लाते हैं!',
        },
      },
      {
        visualScene: 'story_tree',
        heading: {
          en: '3. Shade for the Whole School',
          kn: '3. ಇಡೀ ಶಾಲೆಗೆ ತಂಪು ನೆರಳು',
          hi: '3. पूरे स्कूल के लिए छाया',
        },
        body: {
          en: 'Years later, the banyan grew wide and strong. Birds nested in its branches, and students read stories happily under its cool shade.',
          kn: 'ಕೆಲವು ವರ್ಷಗಳ ನಂತರ ಆಲದ ಮರವು ದೊಡ್ಡದಾಗಿ ಬೆಳೆಯಿತು. ಹಕ್ಕಿಗಳು ಗೂಡು ಕಟ್ಟಿದವು ಮತ್ತು ಮಕ್ಕಳು ಅದರ ನೆರಳಿನಲ್ಲಿ ಕಥೆಗಳನ್ನು ಓದಿದರು.',
          hi: 'कुछ वर्षों बाद बरगद विशाल हो गया। चिड़ियों ने घोंसले बनाए और बच्चे उसकी ठंडी छाया में कहानियाँ पढ़ने लगे।',
        },
        highlightTip: {
          en: 'Moral: Care for trees, and they care for us.',
          kn: 'ನೀತಿ: ಮರಗಳನ್ನು ರಕ್ಷಿಸಿದರೆ ಅವು ನಮ್ಮನ್ನು ರಕ್ಷಿಸುತ್ತವೆ.',
          hi: 'सीख: पेड़ों की देखभाल करें, वे हमारी रक्षा करते हैं।',
        },
      },
    ],
    quiz: [
      {
        visualEmoji: '🌱 🫗',
        question: {
          en: 'How did the Class 5 friends help the young sapling?',
          kn: '5ನೇ ತರಗತಿಯ ಸ್ನೇಹಿತರು ಚಿಕ್ಕ ಸಸಿಗೆ ಹೇಗೆ ಸಹಾಯ ಮಾಡಿದರು?',
          hi: 'कक्षा 5 के दोस्तों ने छोटे पौधे की मदद कैसे की?',
        },
        options: {
          en: ['Watered it every day', 'Plucked its leaves', 'Ignored it'],
          kn: ['ಪ್ರತಿದಿನ ನೀರು ಹಾಕಿದರು', 'ಎಲೆಗಳನ್ನು ಕಿತ್ತರು', 'ನಿರ್ಲಕ್ಷಿಸಿದರು'],
          hi: ['रोज़ पानी दिया', 'पत्तियाँ तोड़ीं', 'ध्यान नहीं दिया'],
        },
        correctIndex: 0,
        explanation: {
          en: 'They poured leftover bottle water around it daily!',
          kn: 'ಅವರು ಪ್ರತಿದಿನ ಬಾಟಲಿಯ ಉಳಿದ ನೀರನ್ನು ಸಸಿಗೆ ಹಾಕಿದರು!',
          hi: 'उन्होंने रोज़ अपनी बोतल का बचा पानी पौधे को दिया!',
        },
      },
      {
        visualEmoji: '🌳 🐦 📖',
        question: {
          en: 'What did the grown banyan tree give to the school?',
          kn: 'ದೊಡ್ಡದಾದ ಆಲದ ಮರ ಶಾಲೆಗೆ ಏನು ನೀಡಿತು?',
          hi: 'बड़े बरगद के पेड़ ने स्कूल को क्या दिया?',
        },
        options: {
          en: ['Cool shade & bird homes', 'Plastic toys', 'Loud noise'],
          kn: ['ತಂಪು ನೆರಳು ಮತ್ತು ಹಕ್ಕಿ ಗೂಡುಗಳು', 'ಪ್ಲಾಸ್ಟಿಕ್ ಆಟಿಕೆ', 'ಗದ್ದಲ'],
          hi: ['ठंडी छाया और पक्षियों का घर', 'प्लास्टिक खिलौने', 'शोर'],
        },
        correctIndex: 0,
        explanation: {
          en: 'The tree gave cool shade for reading and shelter for birds!',
          kn: 'ಮರವು ಓದಲು ತಂಪು ನೆರಳು ಮತ್ತು ಹಕ್ಕಿಗಳಿಗೆ ಆಶ್ರಯ ನೀಡಿತು!',
          hi: 'पेड़ ने पढ़ने के लिए ठंडी छाया और पक्षियों को आश्रय दिया!',
        },
      },
    ],
  },
  {
    id: 10,
    title: {
      en: 'Sharing Roti & Equal Fractions',
      kn: 'ರೊಟ್ಟಿ ಹಂಚಿಕೆ ಮತ್ತು ಭಿನ್ನರಾಶಿಗಳು',
      hi: 'रोटी बाँटना और बराबर भिन्न',
    },
    description: {
      en: 'Understand halves (1/2) and quarters (1/4) using everyday village food.',
      kn: 'ದಿನನಿತ್ಯದ ಆಹಾರದ ಮೂಲಕ ಅರ್ಧ (1/2) ಮತ್ತು ಕಾಲು (1/4) ಭಾಗಗಳನ್ನು ಕಲಿಯಿರಿ.',
      hi: 'रोज़मर्रा के खाने से आधा (1/2) और चौथाई (1/4) भिन्न समझें।',
    },
    grade: 5,
    subject: 'Mathematics',
    language: 'bilingual',
    type: 'Story',
    sizeKb: 78,
    status: 'approved',
    teacherPick: false,
    authorName: 'Ramesh Kulkarni',
    authorVerified: true,
    schoolName: 'GMPS Dharwad',
    createdAt: '2026-12-01',
    pages: [
      {
        visualScene: 'fractions',
        heading: {
          en: '1. One Whole Split into Two Halves (1/2)',
          kn: '1. ಒಂದನ್ನು ಎರಡು ಸಮ ಅರ್ಧ ಭಾಗಗಳಾಗಿ ಮಾಡುವುದು (1/2)',
          hi: '1. एक पूरे के दो बराबर आधे हिस्से (1/2)',
        },
        body: {
          en: 'Two friends share 1 round roti equally. Fold and cut it down the middle. Each friend gets 1 out of 2 equal parts, written 1/2.',
          kn: 'ಇಬ್ಬರು ಸ್ನೇಹಿತರು 1 ರೊಟ್ಟಿಯನ್ನು ಸಮವಾಗಿ ಹಂಚಿಕೊಳ್ಳುತ್ತಾರೆ. ಮಧ್ಯದಲ್ಲಿ ಕತ್ತರಿಸಿದಾಗ ಪ್ರತಿಯೊಬ್ಬರಿಗೂ 2 ಸಮ ಭಾಗಗಳಲ್ಲಿ 1 ಭಾಗ ಸಿಗುತ್ತದೆ (1/2).',
          hi: 'दो दोस्त 1 गोल रोटी बराबर बाँटते हैं। बीच से काटने पर हर एक को 2 बराबर हिस्सों में से 1 भाग मिलता है, जिसे 1/2 लिखते हैं।',
        },
        highlightTip: {
          en: '1/2 + 1/2 = 1 Whole',
          kn: '1/2 + 1/2 = 1 ಪೂರ್ಣ',
          hi: '1/2 + 1/2 = 1 पूरा',
        },
      },
      {
        visualScene: 'fractions',
        heading: {
          en: '2. Sharing Among Four Friends (1/4)',
          kn: '2. ನಾಲ್ಕು ಜನರಲ್ಲಿ ಹಂಚಿಕೆ (1/4)',
          hi: '2. चार दोस्तों में बराबर बाँटना (1/4)',
        },
        body: {
          en: 'If 4 friends share 1 roti equally, cut each half again. Now there are 4 equal quarters! Each piece is 1/4.',
          kn: '4 ಸ್ನೇಹಿತರು 1 ರೊಟ್ಟಿಯನ್ನು ಹಂಚಿಕೊಂಡರೆ, ಪ್ರತಿಯೊಂದು ಅರ್ಧವನ್ನು ಮತ್ತೆ ಕತ್ತರಿಸಿ. ಈಗ 4 ಸಮ ಕಾಲುಭಾಗಗಳು ಆಗುತ್ತವೆ! ಪ್ರತಿಯೊಂದು 1/4.',
          hi: 'अगर 4 दोस्त 1 रोटी बाँटें, तो हर आधे को फिर काटें। अब 4 बराबर चौथाई टुकड़े हैं! हर टुकड़ा 1/4 है।',
        },
        highlightTip: {
          en: '2 quarters (2/4) = 1 half (1/2)!',
          kn: '2 ಕಾಲುಭಾಗಗಳು (2/4) = 1 ಅರ್ಧ (1/2)!',
          hi: '2 चौथाई (2/4) = 1 आधा (1/2)!',
        },
      },
    ],
    quiz: [
      {
        visualEmoji: '🫓 → 🌗 + 🌓',
        question: {
          en: 'How many equal halves make 1 whole roti?',
          kn: '1 ಪೂರ್ಣ ರೊಟ್ಟಿಯಾಗಲು ಎಷ್ಟು ಸಮ ಅರ್ಧಗಳು ಬೇಕು?',
          hi: '1 पूरी रोटी बनाने के लिए कितने बराबर आधे हिस्से चाहिए?',
        },
        options: {
          en: ['2 halves', '3 halves', '4 halves'],
          kn: ['2 ಅರ್ಧಗಳು', '3 ಅರ್ಧಗಳು', '4 ಅರ್ಧಗಳು'],
          hi: ['2 आधे', '3 आधे', '4 आधे'],
        },
        correctIndex: 0,
        explanation: {
          en: 'Two equal halves (1/2 + 1/2) fit back together as 1 whole!',
          kn: 'ಎರಡು ಸಮ ಅರ್ಧ ಭಾಗಗಳು ಸೇರಿದರೆ 1 ಪೂರ್ಣವಾಗುತ್ತದೆ!',
          hi: 'दो बराबर आधे हिस्से मिलकर 1 पूरा बनाते हैं!',
        },
      },
      {
        visualEmoji: '🍕 1/4 + 1/4 = ?',
        question: {
          en: 'If you eat 2 quarters (2/4) of a roti, how much did you eat?',
          kn: 'ನೀವು ರೊಟ್ಟಿಯ 2 ಕಾಲುಭಾಗಗಳನ್ನು (2/4) ತಿಂದರೆ ಎಷ್ಟು ತಿಂದಂತಾಯಿತು?',
          hi: 'यदि आप रोटी के 2 चौथाई (2/4) हिस्से खाते हैं, तो कितना खाया?',
        },
        options: {
          en: ['One whole', 'One half (1/2)', 'None'],
          kn: ['ಒಂದು ಪೂರ್ಣ', 'ಒಂದು ಅರ್ಧ (1/2)', 'ಏನೂ ಇಲ್ಲ'],
          hi: ['एक पूरा', 'एक आधा (1/2)', 'कुछ नहीं'],
        },
        correctIndex: 1,
        explanation: {
          en: 'Two quarters (2/4) are equal to one half (1/2)!',
          kn: 'ಎರಡು ಕಾಲುಭಾಗಗಳು ಒಂದು ಅರ್ಧಕ್ಕೆ ಸಮ!',
          hi: 'दो चौथाई हिस्से एक आधे के बराबर होते हैं!',
        },
      },
    ],
  },
  {
    id: 11,
    title: {
      en: 'Fruits Basket & Shapes Match',
      kn: 'ಹಣ್ಣುಗಳ ಬುಟ್ಟಿ ಮತ್ತು ಆಕಾರಗಳ ಆಟ',
      hi: 'फलों की टोकरी और आकृतियाँ',
    },
    description: {
      en: 'Learn fruit names and basic geometric shapes with tap-to-match cards.',
      kn: 'ಹಣ್ಣುಗಳು ಮತ್ತು ಆಕಾರಗಳ ಹೆಸರುಗಳನ್ನು ಜೋಡಿಸಿ ಕಲಿಯಿರಿ.',
      hi: 'फलों के नाम और आकृतियों को जोड़ मिलाकर सीखें।',
    },
    grade: 1,
    subject: 'Hindi',
    language: 'hi',
    type: 'Match',
    sizeKb: 54,
    status: 'approved',
    teacherPick: false,
    authorName: 'Sunita Sharma',
    authorVerified: true,
    schoolName: 'RPV Alwar Gramin',
    linkedMatchDeckId: 'fruits',
    createdAt: '2026-12-03',
    pages: [
      {
        visualScene: 'plants',
        heading: {
          en: '1. Healthy Village Fruits',
          kn: '1. ಆರೋಗ್ಯಕರ ಹಣ್ಣುಗಳು',
          hi: '1. सेहतमंद फल',
        },
        body: {
          en: 'Red apple (सेब / ಸೇಬು), yellow mango (आम / ಮಾವು), and sweet banana (केला / ಬಾಳೆಹಣ್ಣು) keep us strong and active.',
          kn: 'ಕೆಂಪು ಸೇಬು, ಹಳದಿ ಮಾವಿನಹಣ್ಣು ಮತ್ತು ಸಿಹಿ ಬಾಳೆಹಣ್ಣು ನಮಗೆ ಶಕ್ತಿ ಮತ್ತು ಆರೋಗ್ಯ ನೀಡುತ್ತವೆ.',
          hi: 'लाल सेब, मीठा आम और केला हमें ताकत और ऊर्जा देते हैं।',
        },
        highlightTip: {
          en: 'Apple = सेब • Mango = आम • Banana = केला',
          kn: 'ಸೇಬು = Apple • ಮಾವು = Mango • ಬಾಳೆಹಣ್ಣು = Banana',
          hi: 'सेब = Apple • आम = Mango • केला = Banana',
        },
      },
      {
        visualScene: 'shapes',
        heading: {
          en: '2. Round, Square & Triangle',
          kn: '2. ವೃತ್ತ, ಚೌಕ ಮತ್ತು ತ್ರಿಕೋನ',
          hi: '2. गोल, चौकोर और तिकोना',
        },
        body: {
          en: 'An orange looks like a circle! A sandwich slice looks like a triangle with 3 corners.',
          kn: 'ಕಿತ್ತಳೆ ಹಣ್ಣು ವೃತ್ತದಂತೆ ಕಾಣುತ್ತದೆ! ತ್ರಿಕೋನಕ್ಕೆ 3 ಮೂಲೆಗಳಿರುತ್ತವೆ.',
          hi: 'संतरा गोल वृत्त जैसा होता है! त्रिभुज के 3 कोने होते हैं।',
        },
        highlightTip: {
          en: 'Play Fruits & Shapes in Tap-to-Match!',
          kn: 'ಜೋಡಿಸಿ ಆಟದಲ್ಲಿ ಹಣ್ಣು ಮತ್ತು ಆಕಾರಗಳನ್ನು ಆಡಿ!',
          hi: 'जोड़ मिलाएँ में फल और आकृतियाँ खेलें!',
        },
      },
    ],
    quiz: [
      {
        visualEmoji: '🍌',
        question: {
          en: 'What is Banana called in Hindi?',
          kn: 'ಬಾಳೆಹಣ್ಣನ್ನು ಹಿಂದಿಯಲ್ಲಿ ಏನೆಂದು ಕರೆಯುತ್ತಾರೆ?',
          hi: 'केले को किस रंग का फल कहते हैं?',
        },
        options: {
          en: ['केला (Kela)', 'सेब (Seb)', 'संतरा (Santra)'],
          kn: ['केला', 'सेब', 'संतरा'],
          hi: ['पीला (Yellow)', 'नीला (Blue)', 'काला (Black)'],
        },
        correctIndex: 0,
        explanation: {
          en: 'Banana is called केला in Hindi and is bright yellow!',
          kn: 'ಬಾಳೆಹಣ್ಣನ್ನು ಹಿಂದಿಯಲ್ಲಿ केला ಎಂದು ಕರೆಯುತ್ತಾರೆ!',
          hi: 'पका केला चमकदार पीले रंग का होता है!',
        },
      },
      {
        visualEmoji: '🔺',
        question: {
          en: 'How many corners does a triangle have?',
          kn: 'ತ್ರಿಕೋನಕ್ಕೆ ಎಷ್ಟು ಮೂಲೆಗಳಿರುತ್ತವೆ?',
          hi: 'त्रिभुज में कितने कोने होते हैं?',
        },
        options: {
          en: ['2 corners', '3 corners', '4 corners'],
          kn: ['2 ಮೂಲೆಗಳು', '3 ಮೂಲೆಗಳು', '4 ಮೂಲೆಗಳು'],
          hi: ['2 कोने', '3 कोने', '4 कोने'],
        },
        correctIndex: 1,
        explanation: {
          en: 'Tri means three — every triangle has 3 sides and 3 corners!',
          kn: 'ತ್ರಿಕೋನಕ್ಕೆ 3 ಬದಿಗಳು ಮತ್ತು 3 ಮೂಲೆಗಳಿರುತ್ತವೆ!',
          hi: 'त्रिभुज में 3 भुजाएँ और 3 कोने होते हैं!',
        },
      },
    ],
  },
  {
    id: 12,
    title: {
      en: 'Sunlight, Energy & Shapes Lab',
      kn: 'ಸೂರ್ಯನ ಬೆಳಕು, ಶಕ್ತಿ ಮತ್ತು ಆಕಾರಗಳು',
      hi: 'धूप, ऊर्जा और आकृतियों की लैब',
    },
    description: {
      en: 'Connect everyday shapes to clean solar energy in our school.',
      kn: 'ನಮ್ಮ ಶಾಲೆಯ ಸೌರಶಕ್ತಿ ಫಲಕಗಳು ಮತ್ತು ಆಕಾರಗಳನ್ನು ಅನ್ವೇಷಿಸಿ.',
      hi: 'हमारे स्कूल की सौर ऊर्जा और ज्यामितीय आकृतियों को समझें।',
    },
    grade: 3,
    subject: 'EVS',
    language: 'en',
    type: 'Match',
    sizeKb: 70,
    status: 'approved',
    teacherPick: false,
    authorName: 'Ramesh Kulkarni',
    authorVerified: true,
    schoolName: 'GMPS Dharwad',
    linkedMatchDeckId: 'shapes',
    createdAt: '2026-12-05',
    pages: [
      {
        visualScene: 'solar_village',
        heading: {
          en: '1. Clean Power from the Sun',
          kn: '1. ಸೂರ್ಯನಿಂದ ಶುದ್ಧ ವಿದ್ಯುತ್',
          hi: '1. सूरज से स्वच्छ ऊर्जा',
        },
        body: {
          en: 'Many rural schools have rectangular solar panels on the roof. They catch sunlight and power classroom fans and tablets even when grid power goes out!',
          kn: 'ಅನೇಕ ಗ್ರಾಮೀಣ ಶಾಲೆಗಳ ಮೇಲ್ಛಾವಣಿಯಲ್ಲಿ ಆಯತಾಕಾರದ ಸೌರ ಫಲಕಗಳಿವೆ. ವಿದ್ಯುತ್ ಇಲ್ಲದಿದ್ದಾಗಲೂ ಇವು ಫ್ಯಾನ್ ಮತ್ತು ಟ್ಯಾಬ್ಲೆಟ್‌ಗಳಿಗೆ ಶಕ್ತಿ ನೀಡುತ್ತವೆ!',
          hi: 'कई ग्रामीण स्कूलों की छत पर आयताकार सोलर पैनल लगे हैं। बिजली कटने पर भी ये धूप से पंखे और टैबलेट चलाते हैं!',
        },
        highlightTip: {
          en: 'Solar energy is clean and never runs out!',
          kn: 'ಸೌರಶಕ್ತಿ ಶುದ್ಧವಾಗಿದೆ ಮತ್ತು ಎಂದಿಗೂ ಮುಗಿಯುವುದಿಲ್ಲ!',
          hi: 'सौर ऊर्जा स्वच्छ है और कभी खत्म नहीं होती!',
        },
      },
      {
        visualScene: 'shapes',
        heading: {
          en: '2. Finding Shapes in Our Classroom',
          kn: '2. ತರಗತಿಯಲ್ಲಿ ಆಕಾರಗಳನ್ನು ಹುಡುಕುವುದು',
          hi: '2. कक्षा में आकृतियाँ खोजना',
        },
        body: {
          en: 'Look around! The clock is a circle, the chalkboard is a rectangle, and a tiled square has 4 equal sides.',
          kn: 'ಸುತ್ತಲೂ ನೋಡಿ! ಗಡಿಯಾರ ವೃತ್ತಾಕಾರದಲ್ಲಿದೆ, ಕಪ್ಪುಹಲಗೆ ಆಯತಾಕಾರದಲ್ಲಿದೆ ಮತ್ತು ಚೌಕಕ್ಕೆ 4 ಸಮ ಬದಿಗಳಿವೆ.',
          hi: 'चारों ओर देखें! घड़ी गोल वृत्त है, ब्लैकबोर्ड आयत है, और वर्ग की 4 बराबर भुजाएँ होती हैं।',
        },
        highlightTip: {
          en: 'Square = 4 equal sides • Circle = No corners',
          kn: 'ಚೌಕ = 4 ಸಮ ಬದಿ • ವೃತ್ತ = ಮೂಲೆಗಳಿಲ್ಲ',
          hi: 'वर्ग = 4 बराबर भुजाएँ • वृत्त = बिना कोने',
        },
      },
    ],
    quiz: [
      {
        visualEmoji: '☀️ 🔋',
        question: {
          en: 'What do roof solar panels use to make electricity?',
          kn: 'ಮೇಲ್ಛಾವಣಿಯ ಸೌರ ಫಲಕಗಳು ವಿದ್ಯುತ್ ತಯಾರಿಸಲು ಏನನ್ನು ಬಳಸುತ್ತವೆ?',
          hi: 'छत के सोलर पैनल बिजली बनाने के लिए किसका उपयोग करते हैं?',
        },
        options: {
          en: ['Sunlight', 'Coal smoke', 'Mud'],
          kn: ['ಸೂರ್ಯನ ಬೆಳಕು', 'ಕಲ್ಲಿದ್ದಲು ಹೊಗೆ', 'ಮಣ್ಣು'],
          hi: ['सूरज की धूप', 'धुआँ', 'मिट्टी'],
        },
        correctIndex: 0,
        explanation: {
          en: 'Solar panels capture sunlight to generate clean electricity!',
          kn: 'ಸೌರ ಫಲಕಗಳು ಸೂರ್ಯನ ಬೆಳಕಿನಿಂದ ಶುದ್ಧ ವಿದ್ಯುತ್ ತಯಾರಿಸುತ್ತವೆ!',
          hi: 'सोलर पैनल धूप से स्वच्छ बिजली बनाते हैं!',
        },
      },
      {
        visualEmoji: '🟦',
        question: {
          en: 'Which shape has 4 equal sides?',
          kn: 'ಯಾವ ಆಕಾರಕ್ಕೆ 4 ಸಮ ಬದಿಗಳಿರುತ್ತವೆ?',
          hi: 'किस आकृति की 4 बराबर भुजाएँ होती हैं?',
        },
        options: {
          en: ['Circle', 'Triangle', 'Square'],
          kn: ['ವೃತ್ತ', 'ತ್ರಿಕೋನ', 'ಚೌಕ'],
          hi: ['वृत्त', 'त्रिभुज', 'वर्ग'],
        },
        correctIndex: 2,
        explanation: {
          en: 'A square always has 4 sides of equal length!',
          kn: 'ಚೌಕವು ಯಾವಾಗಲೂ 4 ಸಮ ಉದ್ದದ ಬದಿಗಳನ್ನು ಹೊಂದಿರುತ್ತದೆ!',
          hi: 'वर्ग की चारों भुजाएँ हमेशा बराबर होती हैं!',
        },
      },
    ],
  },
];
