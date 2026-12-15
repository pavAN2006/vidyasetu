import { db } from './index.ts';
import {
  schools,
  users,
  categories,
  resources,
  resourceFiles,
  tags,
  collections,
  bookmarks,
  questions,
  answers,
  votes,
  reports,
  moderationActions,
} from './schema.ts';
import { eq, desc, asc, and } from 'drizzle-orm';

// ============================================================================
// ZERO-CONFIG IN-MEMORY FALLBACK STORE (Rural Primary Schools — Classes 1–5)
// ============================================================================
const INITIAL_SCHOOLS = [
  {
    id: 1,
    name: 'Govt. Lower Primary School (GLPS), Mandya',
    udiseCode: '29220401201',
    district: 'Mandya',
    state: 'Karnataka',
    studentCount: 164,
    teacherCount: 6,
    createdAt: new Date(),
  },
  {
    id: 2,
    name: 'Govt. Model Primary School, Rampur Kalan',
    udiseCode: '09260204105',
    district: 'Sitapur',
    state: 'Uttar Pradesh',
    studentCount: 215,
    teacherCount: 8,
    createdAt: new Date(),
  },
  {
    id: 3,
    name: 'Govt. Higher Primary School (GHPS), Tumakuru',
    udiseCode: '29180702203',
    district: 'Tumakuru',
    state: 'Karnataka',
    studentCount: 192,
    teacherCount: 7,
    createdAt: new Date(),
  },
  {
    id: 4,
    name: 'Rajkiya Prathmik Vidyalaya, Sehore',
    udiseCode: '23330101809',
    district: 'Sehore',
    state: 'Madhya Pradesh',
    studentCount: 148,
    teacherCount: 5,
    createdAt: new Date(),
  },
];

const INITIAL_USERS = [
  {
    id: 1,
    uid: 'student-aarav-01',
    email: 'aarav.student@govschool.edu.in',
    name: 'Aarav Gowda',
    phone: '',
    role: 'student',
    schoolId: 1,
    classGrade: 'Class 3',
    preferredLanguage: 'en',
    verifiedTeacher: false,
    contributionPoints: 145,
    createdAt: new Date(),
  },
  {
    id: 2,
    uid: 'teacher-meera-01',
    email: 'meera.teacher@govschool.edu.in',
    name: 'Smt. Meera Devi',
    phone: '',
    role: 'teacher',
    schoolId: 1,
    classGrade: 'Class 3',
    preferredLanguage: 'kn',
    verifiedTeacher: true,
    contributionPoints: 890,
    createdAt: new Date(),
  },
  {
    id: 3,
    uid: 'teacher-suresh-01',
    email: 'suresh.teacher@govschool.edu.in',
    name: 'Shri Suresh Patil',
    phone: '',
    role: 'teacher',
    schoolId: 2,
    classGrade: 'Class 4',
    preferredLanguage: 'hi',
    verifiedTeacher: true,
    contributionPoints: 670,
    createdAt: new Date(),
  },
  {
    id: 4,
    uid: 'schooladmin-rajesh-01',
    email: 'principal.rajesh@govschool.edu.in',
    name: 'Dr. Rajesh Kulkarni (Headmaster)',
    phone: '',
    role: 'school_admin',
    schoolId: 1,
    classGrade: 'Class 5',
    preferredLanguage: 'en',
    verifiedTeacher: true,
    contributionPoints: 540,
    createdAt: new Date(),
  },
  {
    id: 5,
    uid: 'superadmin-officer-01',
    email: 'beo.kavita@education.gov.in',
    name: 'Smt. Kavita Nair (BEO)',
    phone: '',
    role: 'super_admin',
    schoolId: 1,
    classGrade: 'All',
    preferredLanguage: 'en',
    verifiedTeacher: true,
    contributionPoints: 980,
    createdAt: new Date(),
  },
];

const INITIAL_CATEGORIES = [
  { id: 1, kind: 'class', code: 'class-1', nameEn: 'Class 1', iconName: 'book', sortOrder: 1 },
  { id: 2, kind: 'class', code: 'class-2', nameEn: 'Class 2', iconName: 'book', sortOrder: 2 },
  { id: 3, kind: 'class', code: 'class-3', nameEn: 'Class 3', iconName: 'book', sortOrder: 3 },
  { id: 4, kind: 'class', code: 'class-4', nameEn: 'Class 4', iconName: 'book', sortOrder: 4 },
  { id: 5, kind: 'class', code: 'class-5', nameEn: 'Class 5', iconName: 'book', sortOrder: 5 },
  { id: 6, kind: 'subject', code: 'mathematics', nameEn: 'Mathematics', iconName: 'calculator', sortOrder: 10 },
  { id: 7, kind: 'subject', code: 'evs', nameEn: 'EVS', iconName: 'leaf', sortOrder: 11 },
  { id: 8, kind: 'subject', code: 'english', nameEn: 'English', iconName: 'book-open', sortOrder: 12 },
  { id: 9, kind: 'subject', code: 'kannada', nameEn: 'Kannada', iconName: 'languages', sortOrder: 13 },
  { id: 10, kind: 'subject', code: 'hindi', nameEn: 'Hindi', iconName: 'feather', sortOrder: 14 },
];

const INITIAL_TAGS = [
  { id: 1, slug: 'fln-nipun', labelEn: 'NIPUN Bharat FLN' },
  { id: 2, slug: 'picture-story', labelEn: 'Picture Story' },
  { id: 3, slug: 'counting-lab', labelEn: 'Counting & Numbers' },
  { id: 4, slug: 'read-aloud', labelEn: 'Read Aloud Ready' },
  { id: 5, slug: 'low-bandwidth', labelEn: 'Smallest (<100 KB)' },
];

const INITIAL_RESOURCES = [
  {
    id: 1,
    title: 'Counting & Adding with Mangoes',
    description: 'Visual Class 1 guide using mangoes, pebbles, and fingers to count from 1 to 20 and add two groups.',
    classGrade: 'Class 1',
    subject: 'Mathematics',
    language: 'en',
    resourceType: 'notes',
    authorName: 'Smt. Meera Devi',
    uploaderUid: 'teacher-meera-01',
    schoolId: 1,
    license: 'CC BY-SA 4.0',
    tagsCsv: 'NIPUN Bharat FLN,Counting & Numbers,Smallest (<100 KB)',
    status: 'approved',
    reviewerComment: 'Clear Class 1 NIPUN Bharat numeracy guide (42 KB).',
    reviewedByUid: 'superadmin-officer-01',
    isTeacherPick: true,
    viewsCount: 412,
    downloadsCount: 198,
    fileSizeKb: 42,
    pageCount: 3,
    contentBody: JSON.stringify([
      {
        page: 1,
        heading: '1. Counting Objects Around Us (1 to 10)',
        body: 'Touch each mango once as you say the number aloud: 1, 2, 3, 4, 5. You can practice counting with tamarind seeds, small pebbles, or sticks in the schoolyard. Putting objects in a neat row helps us never skip a number.',
        keyFormula: 'Count one-by-one: 🥭 + 🥭 + 🥭 = 3 Mangoes',
      },
      {
        page: 2,
        heading: '2. Putting Groups Together (Addition)',
        body: 'When Asha picks 4 yellow mangoes and Ravi picks 3 mangoes, we join both baskets together. Start at 4 and count 3 steps forward: 5, 6, 7! So 4 + 3 = 7 mangoes in total.',
        keyFormula: '4 + 3 = 7  (Start at 4, jump 3 steps forward)',
      },
      {
        page: 3,
        heading: '3. Making a Bundle of Ten',
        body: 'When you collect 10 sticks, tie them with a thread into 1 Ten-Bundle. Eleven is 1 Ten-Bundle and 1 loose stick. Twelve is 1 Ten-Bundle and 2 loose sticks. Grouping by tens makes counting fast and fun!',
        keyFormula: '10 Loose Sticks = 1 Bundle of Ten (10)',
      },
    ]),
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 6),
  },
  {
    id: 2,
    title: 'Our Village Water & Clean Habits',
    description: 'Class 3 Environmental Studies story explaining rain, village ponds, safe drinking water, and handwashing.',
    classGrade: 'Class 3',
    subject: 'EVS',
    language: 'en',
    resourceType: 'notes',
    authorName: 'Smt. Meera Devi',
    uploaderUid: 'teacher-meera-01',
    schoolId: 1,
    license: 'CC BY-SA 4.0',
    tagsCsv: 'Picture Story,Read Aloud Ready,Smallest (<100 KB)',
    status: 'approved',
    reviewerComment: 'Great rural EVS context with clean water steps.',
    reviewedByUid: 'schooladmin-rajesh-01',
    isTeacherPick: true,
    viewsCount: 365,
    downloadsCount: 174,
    fileSizeKb: 58,
    pageCount: 3,
    contentBody: JSON.stringify([
      {
        page: 1,
        heading: '1. Where Does Village Water Come From?',
        body: 'Rain falls from dark monsoon clouds and fills our village lake, wells, and handpumps. Trees near ponds hold rainwater inside the soil with their roots so wells stay full even in summer.',
        keyFormula: 'Clouds → Rain → Wells, Ponds & Rivers',
      },
      {
        page: 2,
        heading: '2. Keeping Drinking Water Safe',
        body: 'Always store drinking water in a clean, covered pot. Use a ladle with a long handle instead of dipping fingers into the pot. Boiling or filtering water removes tiny unseen germs.',
        keyFormula: 'Cover the Pot + Use a Clean Ladle = Safe Water',
      },
      {
        page: 3,
        heading: '3. Every Drop Counts!',
        body: 'Close taps tightly after washing hands with soap. Water used to rinse vegetables at home can be poured gently onto Tulsi or curry leaf plants in the courtyard.',
        keyFormula: 'Save Water: Reuse Rinse Water for Plants',
      },
    ]),
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 5),
  },
  {
    id: 3,
    title: 'ಕನ್ನಡ ವರ್ಣಮಾಲೆ ಮತ್ತು ಸರಳ ಪದಗಳು',
    description: 'Class 2 Kannada foundational reading pack with Swaragaḷu (ಸ್ವರಗಳು), everyday village words, and read-aloud rhythm.',
    classGrade: 'Class 2',
    subject: 'Kannada',
    language: 'kn',
    resourceType: 'notes',
    authorName: 'Smt. Meera Devi',
    uploaderUid: 'teacher-meera-01',
    schoolId: 1,
    license: 'CC BY-SA 4.0',
    tagsCsv: 'NIPUN Bharat FLN,Read Aloud Ready,Smallest (<100 KB)',
    status: 'approved',
    reviewerComment: 'Verified DSERT Karnataka Class 2 Kannada script accuracy.',
    reviewedByUid: 'superadmin-officer-01',
    isTeacherPick: true,
    viewsCount: 518,
    downloadsCount: 289,
    fileSizeKb: 38,
    pageCount: 3,
    contentBody: JSON.stringify([
      {
        page: 1,
        heading: '೧. ಸ್ವರಗಳು (ಅ ಇಂದ ಅಃ ವರೆಗೆ)',
        body: 'ಮಕ್ಕಳೇ, ಪ್ರತಿ ಅಕ್ಷರವನ್ನು ಗಟ್ಟಿಯಾಗಿ ಓದಿ: ಅ (ಅಮ್ಮ), ಆ (ಆನೆ), ಇ (ಇಲಿ), ಈ (ಈರುಳ್ಳಿ), ಉ (ಉಂಗುರ), ಊ (ಊಟ). ಅಕ್ಷರದ ಆಕಾರವನ್ನು ಬೆರಳಿನಿಂದ ಮರಳಿನ ಮೇಲೆ ಅಥವಾ ಸ್ಲೇಟಿನ ಮೇಲೆ ಬರೆದು ಅಭ್ಯಾಸ ಮಾಡಿ.',
        keyFormula: 'ಅ - ಅಮ್ಮ  |  ಆ - ಆನೆ  |  ಇ - ಇಲಿ  |  ಉ - ಉಂಗುರ',
      },
      {
        page: 2,
        heading: '೨. ಎರಡು ಅಕ್ಷರದ ಸರಳ ಪದಗಳು',
        body: 'ಒತ್ತಕ್ಷರವಿಲ್ಲದ ಸರಳ ಪದಗಳನ್ನು ಜೋಡಿಸಿ ಓದಿ: ಮನೆ (House), ಮರ (Tree), ನದಿ (River), ಹೂವು (Flower), ಕಮಲ (Lotus). ಪ್ರತಿದಿನ ಐದು ಹೊಸ ಪದಗಳನ್ನು ನಿಮ್ಮ ನೋಟ್‌ಬುಕ್‌ನಲ್ಲಿ ಬರೆಯಿರಿ.',
        keyFormula: 'ಮ + ನೆ = ಮನೆ  |  ಮ + ರ = ಮರ  |  ನ + ದಿ = ನದಿ',
      },
      {
        page: 3,
        heading: '೩. ನಮ್ಮ ಶಾಲೆಯ ಪುಟ್ಟ ಕವಿತೆ',
        body: 'ನಮ್ಮ ಶಾಲೆ ಚಂದದ ಶಾಲೆ, ಗೆಳೆಯರೆಲ್ಲಾ ಒಟ್ಟಿಗೆ ಬರುವೆವು. ಪುಸ್ತಕ ಓದಿ, ಆಟವ ಆಡಿ, ಹೊಸ ಹೊಸ ವಿಷಯ ಕಲಿಯುವೆವು! ಈ ಪದ್ಯವನ್ನು ತರಗತಿಯಲ್ಲಿ ತಾಳಬದ್ಧವಾಗಿ ಹಾಡಿ.',
        keyFormula: 'ಓದು + ಬರಹ + ಆಟ = ಸಂತಸದ ಕಲಿಕೆ',
      },
    ]),
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 4),
  },
  {
    id: 4,
    title: 'अक्षर ज्ञान और चित्र शब्द (स्वर एवं व्यंजन)',
    description: 'Class 1 Hindi FLN picture-word primer covering Swar (अ–अः) and simple two-letter words for early readers.',
    classGrade: 'Class 1',
    subject: 'Hindi',
    language: 'hi',
    resourceType: 'notes',
    authorName: 'Shri Suresh Patil',
    uploaderUid: 'teacher-suresh-01',
    schoolId: 2,
    license: 'CC BY-SA 4.0',
    tagsCsv: 'NIPUN Bharat FLN,Picture Story,Smallest (<100 KB)',
    status: 'approved',
    reviewerComment: 'Excellent Class 1 Hindi early-reading primer (36 KB).',
    reviewedByUid: 'superadmin-officer-01',
    isTeacherPick: true,
    viewsCount: 476,
    downloadsCount: 245,
    fileSizeKb: 36,
    pageCount: 3,
    contentBody: JSON.stringify([
      {
        page: 1,
        heading: '१. स्वर पहचानो और बोलो (अ से ऊ तक)',
        body: 'बच्चों, आइए चित्र देखकर स्वर बोलें: अ से अनार (Pomegranate), आ से आम (Mango), इ से इमली (Tamarind), ई से ईख (Sugarcane), उ से उल्लू (Owl)। हर अक्षर को तीन बार ज़ोर से बोलकर स्लेट पर लिखें।',
        keyFormula: 'अ - अनार  |  आ - आम  |  इ - इमली  |  ई - ईख',
      },
      {
        page: 2,
        heading: '२. बिना मात्रा के दो अक्षर वाले शब्द',
        body: 'दो अक्षरों को जोड़कर शब्द बनाओ: घ + र = घर (Home), फ + ल = फल (Fruit), ज + ल = जल (Water), न + ल = नल (Tap), क + म + ल = कमल (Lotus)।',
        keyFormula: 'घ + र = घर  |  फ + ल = फल  |  ज + ल = जल',
      },
      {
        page: 3,
        heading: '३. छोटे वाक्य पढ़ो',
        body: 'अमन घर चल। फल चख। जल भर कर रख। अब किताब पढ़। धीरे-धीरे उंगली रखकर हर शब्द को साफ़ आवाज़ में पढ़िए।',
        keyFormula: 'उंगली रखकर पढ़ना = तेज़ और साफ़ पठन',
      },
    ]),
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 4),
  },
  {
    id: 5,
    title: 'Phonics & Words at the Village Market',
    description: 'Class 2 English vocabulary story introducing fruits, vegetables, polite greetings, and sight words.',
    classGrade: 'Class 2',
    subject: 'English',
    language: 'en',
    resourceType: 'worksheet',
    authorName: 'Smt. Meera Devi',
    uploaderUid: 'teacher-meera-01',
    schoolId: 1,
    license: 'CC BY-SA 4.0',
    tagsCsv: 'Read Aloud Ready,Picture Story,Smallest (<100 KB)',
    status: 'approved',
    reviewerComment: 'Engaging English speaking practice for rural primary classes.',
    reviewedByUid: 'schooladmin-rajesh-01',
    isTeacherPick: false,
    viewsCount: 304,
    downloadsCount: 152,
    fileSizeKb: 48,
    pageCount: 3,
    contentBody: JSON.stringify([
      {
        page: 1,
        heading: '1. Good Morning at the Market',
        body: 'Meena goes to the Sunday market with her grandfather. She smiles and says, "Good morning, Auntie!" Using polite words like "Please", "Thank you", and "Excuse me" makes everyone happy.',
        keyFormula: 'Polite Words: Good Morning · Please · Thank You',
      },
      {
        page: 2,
        heading: '2. Sounds of Short Vowels (a, e, i, o, u)',
        body: 'Read these basket words aloud: B-A-G (bag), P-E-N (pen), P-I-N (pin), P-O-T (pot), C-U-P (cup). Clap once for each sound you hear!',
        keyFormula: 'bag · pen · pin · pot · cup',
      },
      {
        page: 3,
        heading: '3. Describing Fruits by Color',
        body: 'Look at the market stalls: The banana is yellow. The guava is green. The tomato is red. Try making one new sentence about your favorite fruit!',
        keyFormula: 'The [fruit] is [color]. Example: The banana is yellow.',
      },
    ]),
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 3),
  },
  {
    id: 6,
    title: 'ಸಂಖ್ಯೆಗಳ ಆಟ: ಕೂಡುವ ಮತ್ತು ಕಳೆಯುವ ವಿಧಾನ',
    description: 'Class 3 Kannada Mathematics guide on 2-digit addition with carry and number-line subtraction.',
    classGrade: 'Class 3',
    subject: 'Mathematics',
    language: 'kn',
    resourceType: 'worksheet',
    authorName: 'Smt. Meera Devi',
    uploaderUid: 'teacher-meera-01',
    schoolId: 3,
    license: 'CC BY-SA 4.0',
    tagsCsv: 'Counting & Numbers,Smallest (<100 KB)',
    status: 'approved',
    reviewerComment: 'Clear place-value explanation in Kannada.',
    reviewedByUid: 'superadmin-officer-01',
    isTeacherPick: false,
    viewsCount: 289,
    downloadsCount: 141,
    fileSizeKb: 54,
    pageCount: 2,
    contentBody: JSON.stringify([
      {
        page: 1,
        heading: '೧. ಹತ್ತುಗಳು ಮತ್ತು ಬಿಡಿಗಳು (Place Value)',
        body: '೨೪ ಎಂಬ ಸಂಖ್ಯೆಯಲ್ಲಿ ೨ ಹತ್ತುಗಳು (೨೦) ಮತ್ತು ೪ ಬಿಡಿಗಳು ಇರುತ್ತವೆ. ಕೂಡುವಾಗ ಮೊದಲು ಬಿಡಿ ಸ್ಥಾನದ ಸಂಖ್ಯೆಗಳನ್ನು ಕೂಡಿ, ನಂತರ ಹತ್ತುಗಳ ಸ್ಥಾನದ ಸಂಖ್ಯೆಗಳನ್ನು ಕೂಡಿರಿ.',
        keyFormula: '೨೪ + ೧೩ = (೨೦ + ೧೦) + (೪ + ೩) = ೩೭',
      },
      {
        page: 2,
        heading: '೨. ಸಂಖ್ಯಾರೇಖೆಯ ಮೇಲೆ ಕಳೆಯುವುದು',
        body: '೧೫ ರಿಂದ ೬ ಕಳೆಯಲು, ಸಂಖ್ಯಾರೇಖೆಯ ಮೇಲೆ ೧೫ ರಲ್ಲಿ ನಿಂತು ೬ ಹೆಜ್ಜೆ ಹಿಂದಕ್ಕೆ ಜಿಗಿಯಿರಿ: ೧೪, ೧೩, ೧೨, ೧೧, ೧೦, ೯! ಉತ್ತರ ೯.',
        keyFormula: '೧೫ − ೬ = ೯ (೬ ಹೆಜ್ಜೆ ಹಿಂದಕ್ಕೆ ಜಿಗಿಯಿರಿ)',
      },
    ]),
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 3),
  },
  {
    id: 7,
    title: 'भिन्न और रोटी के हिस्से (Fractions with Roti)',
    description: 'Class 4 Hindi Mathematics lesson teaching halves (1/2), quarters (1/4), and equal sharing using rotis and farm plots.',
    classGrade: 'Class 4',
    subject: 'Mathematics',
    language: 'hi',
    resourceType: 'notes',
    authorName: 'Shri Suresh Patil',
    uploaderUid: 'teacher-suresh-01',
    schoolId: 2,
    license: 'CC BY-SA 4.0',
    tagsCsv: 'Counting & Numbers,Smallest (<100 KB)',
    status: 'approved',
    reviewerComment: 'Relatable everyday fraction examples in Hindi.',
    reviewedByUid: 'superadmin-officer-01',
    isTeacherPick: true,
    viewsCount: 334,
    downloadsCount: 162,
    fileSizeKb: 62,
    pageCount: 2,
    contentBody: JSON.stringify([
      {
        page: 1,
        heading: '१. आधा (1/2) क्या होता है?',
        body: 'जब एक गोल रोटी को बिल्कुल दो बराबर टुकड़ों में बाँटा जाता है, तो हर टुकड़ा आधा (1/2) कहलाता है। दो आधे टुकड़ों को मिलाने से फिर से एक पूरी रोटी बनती है।',
        keyFormula: '1/2 + 1/2 = 1 पूरी रोटी',
      },
      {
        page: 2,
        heading: '२. चौथाई (1/4) की पहचान',
        body: 'यदि एक कागज़ को पहले आधा मोड़ें और फिर एक बार और आधा मोड़ें, तो हमें 4 बराबर हिस्से मिलते हैं। उनमें से एक हिस्सा एक-चौथाई (1/4) होता है।',
        keyFormula: '1/4 + 1/4 + 1/4 + 1/4 = 1 पूरा भाग',
      },
    ]),
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 2),
  },
  {
    id: 8,
    title: 'ನಮ್ಮ ಸುತ್ತಲಿನ ಸಸ್ಯಗಳು ಮತ್ತು ಪ್ರಾಣಿಗಳು',
    description: 'Class 4 Kannada EVS field guide to roots, leaves, insects, birds, and caring for school gardens.',
    classGrade: 'Class 4',
    subject: 'EVS',
    language: 'kn',
    resourceType: 'notes',
    authorName: 'Smt. Meera Devi',
    uploaderUid: 'teacher-meera-01',
    schoolId: 3,
    license: 'CC BY-SA 4.0',
    tagsCsv: 'Picture Story,Smallest (<100 KB)',
    status: 'approved',
    reviewerComment: 'Aligned with Karnataka Class 4 Parisara Adhyayana.',
    reviewedByUid: 'schooladmin-rajesh-01',
    isTeacherPick: false,
    viewsCount: 241,
    downloadsCount: 118,
    fileSizeKb: 74,
    pageCount: 2,
    contentBody: JSON.stringify([
      {
        page: 1,
        heading: '೧. ಬೇರು ಮತ್ತು ಎಲೆಗಳ ಕೆಲಸ',
        body: 'ಸಸ್ಯದ ಬೇರುಗಳು ಮಣ್ಣಿನಿಂದ ನೀರು ಮತ್ತು ಖನಿಜಗಳನ್ನು ಹೀರಿಕೊಳ್ಳುತ್ತವೆ. ಹಸಿರು ಎಲೆಗಳು ಸೂರ್ಯನ ಬೆಳಕಿನಲ್ಲಿ ಸಸ್ಯಕ್ಕೆ ಆಹಾರ ತಯಾರಿಸುತ್ತವೆ.',
        keyFormula: 'ಬೇರು = ನೀರು ಹೀರುವುದು  |  ಎಲೆ = ಆಹಾರ ತಯಾರಿಕೆ',
      },
      {
        page: 2,
        heading: '೨. ಪಕ್ಷಿಗಳು ಮತ್ತು ಅವುಗಳ ಗೂಡುಗಳು',
        body: 'ಗುಬ್ಬಚ್ಚಿ, ಕಾಗೆ ಮತ್ತು ಗೀಜಗನ ಹಕ್ಕಿಗಳು ಹುಲ್ಲು, ಕಡ್ಡಿ ಮತ್ತು ಹತ್ತಿಯಿಂದ ಸುಂದರ ಗೂಡುಗಳನ್ನು ಕಟ್ಟುತ್ತವೆ. ಬೇಸಿಗೆಯಲ್ಲಿ ಪಕ್ಷಿಗಳಿಗೆ ಒಂದು ಬಟ್ಟಲಿನಲ್ಲಿ ನೀರು ಇಡೋಣ.',
        keyFormula: 'ಪಕ್ಷಿಗಳಿಗೆ ನೀರು ಮತ್ತು ನೆರಳು ನೀಡುವುದು ನಮ್ಮ ಕರ್ತವ್ಯ',
      },
    ]),
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 2),
  },
  {
    id: 9,
    title: 'The Little Sparrow & Solar Energy',
    description: 'Class 5 English reading comprehension story plus simple grammar practice on verbs and adjectives.',
    classGrade: 'Class 5',
    subject: 'English',
    language: 'en',
    resourceType: 'notes',
    authorName: 'Dr. Rajesh Kulkarni (Headmaster)',
    uploaderUid: 'schooladmin-rajesh-01',
    schoolId: 1,
    license: 'CC BY-SA 4.0',
    tagsCsv: 'Read Aloud Ready,Picture Story',
    status: 'approved',
    reviewerComment: 'Illustrated Class 5 English reading comprehension.',
    reviewedByUid: 'superadmin-officer-01',
    isTeacherPick: true,
    viewsCount: 389,
    downloadsCount: 185,
    fileSizeKb: 142,
    pageCount: 2,
    contentBody: JSON.stringify([
      {
        page: 1,
        heading: '1. The School Roof Lights Up',
        body: 'Chintu the little sparrow perched near the roof of Govt. Primary School. One sunny morning, shiny blue solar panels were placed on the roof. Now the classroom fans spun quietly even when the village power went off!',
        keyFormula: 'Sunlight → Solar Panel → Clean Classroom Electricity',
      },
      {
        page: 2,
        heading: '2. Finding Action Words (Verbs)',
        body: 'In our story, words like "perched", "placed", and "spun" tell us what happened. They are called Action Words or Verbs. Underline two verbs in your English notebook today.',
        keyFormula: 'Verb = Action Word (run, read, shine, build)',
      },
    ]),
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24),
  },
  {
    id: 10,
    title: 'Multiplication Tables & Area of a Farm',
    description: 'Class 5 Mathematics workbook connecting multiplication tables (2–12) to measuring rectangular garden beds.',
    classGrade: 'Class 5',
    subject: 'Mathematics',
    language: 'en',
    resourceType: 'worksheet',
    authorName: 'Shri Suresh Patil',
    uploaderUid: 'teacher-suresh-01',
    schoolId: 4,
    license: 'CC BY-SA 4.0',
    tagsCsv: 'Counting & Numbers,Smallest (<100 KB)',
    status: 'approved',
    reviewerComment: 'Practical Class 5 geometry and multiplication link.',
    reviewedByUid: 'superadmin-officer-01',
    isTeacherPick: false,
    viewsCount: 276,
    downloadsCount: 134,
    fileSizeKb: 68,
    pageCount: 2,
    contentBody: JSON.stringify([
      {
        page: 1,
        heading: '1. Multiplication as Fast Addition',
        body: 'If our school garden has 6 rows of marigold plants and each row has 8 plants, we do not need to count one by one. Multiply 6 × 8 = 48 marigold plants!',
        keyFormula: 'Rows × Plants per Row = Total Plants (6 × 8 = 48)',
      },
      {
        page: 2,
        heading: '2. Perimeter & Area of a Rectangle',
        body: 'Perimeter is the fence length around the garden. Area is the soil space inside the garden. For a 5 m long and 3 m wide bed, Area = 5 × 3 = 15 sq. meters.',
        keyFormula: 'Area = Length × Breadth  |  Perimeter = 2 × (L + B)',
      },
    ]),
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 18),
  },
  {
    id: 11,
    title: 'ಹಳ್ಳಿಯ ಜಾತ್ರೆ — ಕಥೆ ಮತ್ತು ಪ್ರಶ್ನೋತ್ತರ',
    description: 'Pending Class 4 Kannada comprehension story about a rural village fair with new vocabulary words.',
    classGrade: 'Class 4',
    subject: 'Kannada',
    language: 'kn',
    resourceType: 'worksheet',
    authorName: 'Smt. Meera Devi',
    uploaderUid: 'teacher-meera-01',
    schoolId: 1,
    license: 'CC BY-SA 4.0',
    tagsCsv: 'Picture Story,Smallest (<100 KB)',
    status: 'pending',
    reviewerComment: '',
    reviewedByUid: '',
    isTeacherPick: false,
    viewsCount: 14,
    downloadsCount: 0,
    fileSizeKb: 46,
    pageCount: 2,
    contentBody: JSON.stringify([
      {
        page: 1,
        heading: '೧. ಜಾತ್ರೆಯ ಸಂಭ್ರಮ',
        body: 'ನಮ್ಮ ಊರಿನ ಜಾತ್ರೆಗೆ ಬಣ್ಣದ ತೋರಣಗಳನ್ನು ಕಟ್ಟಿದ್ದರು. ಮಕ್ಕಳು ಕಡಲೆಪುರಿ, ಬಲೂನು ಮತ್ತು ಮಣ್ಣಿನ ಆಟಿಕೆಗಳನ್ನು ನೋಡಿ ಖುಷಿಪಟ್ಟರು.',
        keyFormula: 'ಹೊಸ ಪದಗಳು: ತೋರಣ, ಸಂಭ್ರಮ, ಆಟಿಕೆ',
      },
      {
        page: 2,
        heading: '೨. ಉತ್ತರಿಸಿ ನೋಡೋಣ',
        body: 'ಪ್ರಶ್ನೆ ೧: ಜಾತ್ರೆಗೆ ಊರನ್ನು ಹೇಗೆ ಸಿಂಗರಿಸಿದ್ದರು? ಪ್ರಶ್ನೆ ೨: ಮಕ್ಕಳಿಗೆ ಜಾತ್ರೆಯಲ್ಲಿ ಏನೇನು ಇಷ್ಟವಾಯಿತು?',
        keyFormula: 'ಪೂರ್ಣ ವಾಕ್ಯದಲ್ಲಿ ಉತ್ತರ ಬರೆಯಿರಿ',
      },
    ]),
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 5),
  },
  {
    id: 12,
    title: 'हमारे गाँव के पौधे और स्वच्छ हवा',
    description: 'Pending Class 5 Hindi EVS worksheet on neem, peepal, and kitchen gardens for school eco-clubs.',
    classGrade: 'Class 5',
    subject: 'EVS',
    language: 'hi',
    resourceType: 'worksheet',
    authorName: 'Shri Suresh Patil',
    uploaderUid: 'teacher-suresh-01',
    schoolId: 2,
    license: 'CC BY-SA 4.0',
    tagsCsv: 'Smallest (<100 KB)',
    status: 'pending',
    reviewerComment: '',
    reviewedByUid: '',
    isTeacherPick: false,
    viewsCount: 9,
    downloadsCount: 0,
    fileSizeKb: 52,
    pageCount: 2,
    contentBody: JSON.stringify([
      {
        page: 1,
        heading: '१. नीम और पीपल हमारे मित्र',
        body: 'पेड़ हमें छाया, फल और स्वच्छ ऑक्सीजन देते हैं। विद्यालय के आँगन में एक-एक पौधा लगाकर उसकी देखभाल करना हम सबकी ज़िम्मेदारी है।',
        keyFormula: 'एक बच्चा, एक पेड़ = हरा-भरा विद्यालय',
      },
      {
        page: 2,
        heading: '२. पौधों की देखभाल के 3 नियम',
        body: '१. सुबह या शाम को पानी दें। २. जड़ों के पास सूखे पत्ते की खाद डालें। ३. छोटे पौधों को बकरियों से बचाने के लिए बाड़ लगाएँ।',
        keyFormula: 'पानी + धूप + मिट्टी = स्वस्थ पौधा',
      },
    ]),
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 2),
  },
];

const INITIAL_COLLECTIONS = [
  {
    id: 1,
    title: 'NIPUN Bharat Foundational Literacy & Numeracy (Class 1–2)',
    description: 'Zero-data starter pack combining Class 1 Mango Counting, Kannada Swaragaḷu, and Hindi Akshar Gyan.',
    creatorUid: 'teacher-meera-01',
    creatorName: 'Smt. Meera Devi',
    classGrade: 'Class 1',
    subject: 'Mathematics',
    resourceIdsCsv: '1,3,4,5',
    isPublic: true,
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 48),
  },
  {
    id: 2,
    title: 'Rural EVS & Fractions Bridge Pack (Class 3–5)',
    description: 'Multilingual EVS and visual Math lessons curated for shared classroom tablets.',
    creatorUid: 'teacher-suresh-01',
    creatorName: 'Shri Suresh Patil',
    classGrade: 'Class 4',
    subject: 'EVS',
    resourceIdsCsv: '2,6,7,8,9',
    isPublic: true,
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24),
  },
];

const INITIAL_BOOKMARKS = [
  {
    id: 1,
    userUid: 'student-aarav-01',
    resourceId: 1,
    lastPageRead: 2,
    progressPercent: 67,
    savedOffline: true,
    updatedAt: new Date(Date.now() - 1000 * 60 * 45),
  },
  {
    id: 2,
    userUid: 'student-aarav-01',
    resourceId: 3,
    lastPageRead: 1,
    progressPercent: 33,
    savedOffline: true,
    updatedAt: new Date(Date.now() - 1000 * 60 * 20),
  },
];

const INITIAL_QUESTIONS = [
  {
    id: 1,
    title: 'How do I count faster when adding 8 + 5?',
    body: 'I sometimes lose count on my fingers when adding numbers bigger than 10 in Class 2 Math. Is there an easy trick?',
    classGrade: 'Class 2',
    subject: 'Mathematics',
    language: 'en',
    authorUid: 'student-aarav-01',
    authorName: 'Aarav Gowda',
    authorRole: 'student',
    isBestPractice: false,
    attachmentTitle: '',
    upvotesCount: 14,
    answersCount: 2,
    resolved: true,
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 30),
  },
  {
    id: 2,
    title: 'ಕನ್ನಡ ಒತ್ತಕ್ಷರಗಳನ್ನು ಸುಲಭವಾಗಿ ಹೇಗೆ ಅಭ್ಯಾಸ ಮಾಡುವುದು?',
    body: '೩ನೇ ತರಗತಿಯಲ್ಲಿ "ಅಮ್ಮ", "ಅಣ್ಣ", "ಹಳ್ಳಿ" ಪದಗಳನ್ನು ಬರೆಯುವಾಗ ಒತ್ತಕ್ಷರ ಎಲ್ಲಿ ಹಾಕಬೇಕೆಂದು ಗೊಂದಲವಾಗುತ್ತದೆ.',
    classGrade: 'Class 3',
    subject: 'Kannada',
    language: 'kn',
    authorUid: 'student-aarav-01',
    authorName: 'Aarav Gowda',
    authorRole: 'student',
    isBestPractice: false,
    attachmentTitle: '',
    upvotesCount: 19,
    answersCount: 1,
    resolved: true,
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 18),
  },
  {
    id: 3,
    title: 'Using tamarind seeds & chalk circles for Class 1–3 multi-grade classrooms',
    body: 'Teacher Best Practice: Draw 3 big chalk circles (Ones, Tens, Hundreds) on the veranda floor so Class 1, 2, and 3 children can jump into place values together.',
    classGrade: 'Class 3',
    subject: 'Mathematics',
    language: 'en',
    authorUid: 'teacher-meera-01',
    authorName: 'Smt. Meera Devi',
    authorRole: 'teacher',
    isBestPractice: true,
    attachmentTitle: 'Floor-Chalk-Place-Value-Guide.pdf (38 KB)',
    upvotesCount: 27,
    answersCount: 1,
    resolved: false,
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 12),
  },
  {
    id: 4,
    title: 'आधा (1/2) और चौथाई (1/4) में कौन बड़ा होता है?',
    body: '4 बड़ा नंबर है, फिर भी 1/4 से 1/2 बड़ा क्यों होता है? कृपया आसान उदाहरण से बताइए।',
    classGrade: 'Class 4',
    subject: 'Mathematics',
    language: 'hi',
    authorUid: 'student-aarav-01',
    authorName: 'Aarav Gowda',
    authorRole: 'student',
    isBestPractice: false,
    attachmentTitle: '',
    upvotesCount: 11,
    answersCount: 1,
    resolved: true,
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 6),
  },
];

const INITIAL_ANSWERS = [
  {
    id: 1,
    questionId: 1,
    body: 'Great question, Aarav! Use the "Make 10" trick: Keep 8 in your head, borrow 2 from 5 to make 10, and then add the remaining 3. 10 + 3 = 13!',
    authorUid: 'teacher-meera-01',
    authorName: 'Smt. Meera Devi',
    authorRole: 'teacher',
    verifiedTeacher: true,
    isBestAnswer: true,
    helpfulCount: 16,
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 28),
  },
  {
    id: 2,
    questionId: 1,
    body: 'You can also hop on the Visual Math Lab number line: start at 8 and tap 5 hops forward to land on 13.',
    authorUid: 'teacher-suresh-01',
    authorName: 'Shri Suresh Patil',
    authorRole: 'teacher',
    verifiedTeacher: true,
    isBestAnswer: false,
    helpfulCount: 7,
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 25),
  },
  {
    id: 3,
    questionId: 2,
    body: 'ಒಂದೇ ಅಕ್ಷರದ ಶಬ್ದ ಎರಡು ಬಾರಿ ಒತ್ತಿ ಕೇಳಿಸಿದಾಗ (ಉದಾ: ಅ-ಮ್-ಮ = ಅಮ್ಮ), ಕೆಳಗೆ ಅದೇ ಅಕ್ಷರದ ಒತ್ತಕ್ಷರ ಬರುತ್ತದೆ. ಮೊದಲು ನಿಧಾನವಾಗಿ ಶಬ್ದ ಒಡೆದು ಓದಿ ಅಭ್ಯಾಸ ಮಾಡಿ!',
    authorUid: 'teacher-meera-01',
    authorName: 'Smt. Meera Devi',
    authorRole: 'teacher',
    verifiedTeacher: true,
    isBestAnswer: true,
    helpfulCount: 14,
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 15),
  },
  {
    id: 4,
    questionId: 3,
    body: 'We tried this in our Rampur primary school veranda! Even shy Class 1 students loved counting bundles of ten twigs.',
    authorUid: 'teacher-suresh-01',
    authorName: 'Shri Suresh Patil',
    authorRole: 'teacher',
    verifiedTeacher: true,
    isBestAnswer: false,
    helpfulCount: 9,
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 9),
  },
  {
    id: 5,
    questionId: 4,
    body: 'सोचो तुम्हारे पास एक रोटी है। अगर उसे 2 बच्चों में बाँटोगे (1/2) तो बड़ा टुकड़ा मिलेगा। अगर उसी रोटी को 4 बच्चों में बाँटोगे (1/4) तो टुकड़ा छोटा हो जाएगा! इसलिए 1/2 बड़ा है।',
    authorUid: 'teacher-suresh-01',
    authorName: 'Shri Suresh Patil',
    authorRole: 'teacher',
    verifiedTeacher: true,
    isBestAnswer: true,
    helpfulCount: 12,
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 4),
  },
];

const INITIAL_REPORTS = [
  {
    id: 1,
    reporterUid: 'teacher-meera-01',
    reporterName: 'Smt. Meera Devi',
    targetType: 'resource',
    targetId: 9,
    targetTitle: 'The Little Sparrow & Solar Energy (142 KB)',
    reason: 'Suggest adding a 2-line Kannada glossary box at the end of Page 1 for Class 5 rural readers.',
    status: 'open',
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 5),
  },
];

const INITIAL_MODERATION_ACTIONS = [
  {
    id: 1,
    actorUid: 'superadmin-officer-01',
    actorName: 'Smt. Kavita Nair (BEO)',
    actionType: 'approve_resource',
    targetType: 'resource',
    targetId: 3,
    notes: 'Verified DSERT Class 2 Kannada Swaragaḷu lesson (38 KB — 2G/3G safe).',
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 14),
  },
  {
    id: 2,
    actorUid: 'schooladmin-rajesh-01',
    actorName: 'Dr. Rajesh Kulkarni (Headmaster)',
    actionType: 'verify_teacher',
    targetType: 'user',
    targetId: 2,
    notes: 'Verified primary school teacher profile for Smt. Meera Devi (GLPS Mandya).',
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 26),
  },
];

function nextMemId<T extends { id: number }>(items: T[]): number {
  return items.reduce((max, item) => (item.id > max ? item.id : max), 0) + 1;
}

const memStore = {
  schools: INITIAL_SCHOOLS.map((s) => ({ ...s })),
  users: INITIAL_USERS.map((u) => ({ ...u })),
  categories: INITIAL_CATEGORIES.map((c) => ({ ...c })),
  tags: INITIAL_TAGS.map((t) => ({ ...t })),
  resources: INITIAL_RESOURCES.map((r) => ({ ...r })),
  collections: INITIAL_COLLECTIONS.map((c) => ({ ...c })),
  bookmarks: INITIAL_BOOKMARKS.map((b) => ({ ...b })),
  questions: INITIAL_QUESTIONS.map((q) => ({ ...q })),
  answers: INITIAL_ANSWERS.map((a) => ({ ...a })),
  votes: [] as Array<{ id: number; userUid: string; targetType: string; targetId: number; createdAt: Date }>,
  reports: INITIAL_REPORTS.map((r) => ({ ...r })),
  moderationActions: INITIAL_MODERATION_ACTIONS.map((m) => ({ ...m })),
};

let hasSeeded = false;
let seedPromise: Promise<void> | null = null;
let useInMemoryFallback = !process.env.SQL_HOST;

export async function ensureSeeded(): Promise<void> {
  if (useInMemoryFallback || hasSeeded) return;
  if (seedPromise) return seedPromise;

  seedPromise = (async () => {
    try {
      const existingSchools = await db.select().from(schools).orderBy(asc(schools.id));
      if (existingSchools.length > 0) {
        for (const cat of INITIAL_CATEGORIES) {
          await db
            .insert(categories)
            .values({
              kind: cat.kind,
              code: cat.code,
              nameEn: cat.nameEn,
              iconName: cat.iconName,
              sortOrder: cat.sortOrder,
            })
            .onConflictDoUpdate({
              target: categories.code,
              set: {
                kind: cat.kind,
                nameEn: cat.nameEn,
                iconName: cat.iconName,
                sortOrder: cat.sortOrder,
              },
            });
        }

        for (let i = 0; i < Math.min(existingSchools.length, INITIAL_SCHOOLS.length); i++) {
          const dbSchool = existingSchools[i];
          const seedSchool = INITIAL_SCHOOLS[i];
          if (dbSchool && seedSchool) {
            await db
              .update(schools)
              .set({
                name: seedSchool.name,
                district: seedSchool.district,
                state: seedSchool.state,
                studentCount: seedSchool.studentCount,
                teacherCount: seedSchool.teacherCount,
              })
              .where(eq(schools.id, dbSchool.id));
          }
        }

        const existingResources = await db.select().from(resources).orderBy(asc(resources.id));
        for (let i = 0; i < INITIAL_RESOURCES.length; i++) {
          const dbRes = existingResources[i];
          const seedRes = INITIAL_RESOURCES[i];
          if (dbRes && seedRes) {
            await db
              .update(resources)
              .set({
                title: seedRes.title,
                description: seedRes.description,
                classGrade: seedRes.classGrade,
                subject: seedRes.subject,
                language: seedRes.language,
                resourceType: seedRes.resourceType,
                authorName: seedRes.authorName,
                tagsCsv: seedRes.tagsCsv,
                status: seedRes.status,
                reviewerComment: seedRes.reviewerComment,
                isTeacherPick: seedRes.isTeacherPick,
                fileSizeKb: seedRes.fileSizeKb,
                pageCount: seedRes.pageCount,
                contentBody: seedRes.contentBody,
              })
              .where(eq(resources.id, dbRes.id));
          } else if (!dbRes && seedRes) {
            await db.insert(resources).values({
              title: seedRes.title,
              description: seedRes.description,
              classGrade: seedRes.classGrade,
              subject: seedRes.subject,
              language: seedRes.language,
              resourceType: seedRes.resourceType,
              authorName: seedRes.authorName,
              uploaderUid: seedRes.uploaderUid,
              schoolId: existingSchools[0]?.id ?? 1,
              license: seedRes.license,
              tagsCsv: seedRes.tagsCsv,
              status: seedRes.status,
              reviewerComment: seedRes.reviewerComment,
              reviewedByUid: seedRes.reviewedByUid,
              isTeacherPick: seedRes.isTeacherPick,
              viewsCount: seedRes.viewsCount,
              downloadsCount: seedRes.downloadsCount,
              fileSizeKb: seedRes.fileSizeKb,
              pageCount: seedRes.pageCount,
              contentBody: seedRes.contentBody,
            });
          }
        }

        const existingQuestions = await db.select().from(questions).orderBy(asc(questions.id));
        for (let i = 0; i < Math.min(existingQuestions.length, INITIAL_QUESTIONS.length); i++) {
          const dbQ = existingQuestions[i];
          const seedQ = INITIAL_QUESTIONS[i];
          if (dbQ && seedQ) {
            await db
              .update(questions)
              .set({
                title: seedQ.title,
                body: seedQ.body,
                classGrade: seedQ.classGrade,
                subject: seedQ.subject,
                language: seedQ.language,
                authorName: seedQ.authorName,
              })
              .where(eq(questions.id, dbQ.id));
          }
        }

        const existingAnswers = await db.select().from(answers).orderBy(asc(answers.id));
        for (let i = 0; i < Math.min(existingAnswers.length, INITIAL_ANSWERS.length); i++) {
          const dbA = existingAnswers[i];
          const seedA = INITIAL_ANSWERS[i];
          if (dbA && seedA) {
            await db
              .update(answers)
              .set({
                body: seedA.body,
                authorName: seedA.authorName,
              })
              .where(eq(answers.id, dbA.id));
          }
        }

        const existingCollections = await db.select().from(collections).orderBy(asc(collections.id));
        for (let i = 0; i < Math.min(existingCollections.length, INITIAL_COLLECTIONS.length); i++) {
          const dbC = existingCollections[i];
          const seedC = INITIAL_COLLECTIONS[i];
          if (dbC && seedC) {
            await db
              .update(collections)
              .set({
                title: seedC.title,
                description: seedC.description,
                classGrade: seedC.classGrade,
                subject: seedC.subject,
              })
              .where(eq(collections.id, dbC.id));
          }
        }

        hasSeeded = true;
        return;
      }

      const insertedSchools = await db
        .insert(schools)
        .values(
          INITIAL_SCHOOLS.map((s) => ({
            name: s.name,
            udiseCode: s.udiseCode,
            district: s.district,
            state: s.state,
            studentCount: s.studentCount,
            teacherCount: s.teacherCount,
          }))
        )
        .returning();

      const school1Id = insertedSchools[0]?.id ?? 1;
      const school2Id = insertedSchools[1]?.id ?? 2;
      const school3Id = insertedSchools[2]?.id ?? 3;
      const school4Id = insertedSchools[3]?.id ?? 4;
      const schoolIdMap: Record<number, number> = {
        1: school1Id,
        2: school2Id,
        3: school3Id,
        4: school4Id,
      };

      await db.insert(users).values(
        INITIAL_USERS.map((u) => ({
          uid: u.uid,
          email: u.email,
          name: u.name,
          phone: u.phone,
          role: u.role,
          schoolId: schoolIdMap[u.schoolId] ?? school1Id,
          classGrade: u.classGrade,
          preferredLanguage: u.preferredLanguage,
          verifiedTeacher: u.verifiedTeacher,
          contributionPoints: u.contributionPoints,
        }))
      );

      await db.insert(categories).values(
        INITIAL_CATEGORIES.map((c) => ({
          kind: c.kind,
          code: c.code,
          nameEn: c.nameEn,
          iconName: c.iconName,
          sortOrder: c.sortOrder,
        }))
      );

      await db.insert(tags).values(
        INITIAL_TAGS.map((t) => ({
          slug: t.slug,
          labelEn: t.labelEn,
        }))
      );

      const insertedResources = await db
        .insert(resources)
        .values(
          INITIAL_RESOURCES.map((r) => ({
            title: r.title,
            description: r.description,
            classGrade: r.classGrade,
            subject: r.subject,
            language: r.language,
            resourceType: r.resourceType,
            authorName: r.authorName,
            uploaderUid: r.uploaderUid,
            schoolId: schoolIdMap[r.schoolId] ?? school1Id,
            license: r.license,
            tagsCsv: r.tagsCsv,
            status: r.status,
            reviewerComment: r.reviewerComment,
            reviewedByUid: r.reviewedByUid,
            isTeacherPick: r.isTeacherPick,
            viewsCount: r.viewsCount,
            downloadsCount: r.downloadsCount,
            fileSizeKb: r.fileSizeKb,
            pageCount: r.pageCount,
            contentBody: r.contentBody,
          }))
        )
        .returning();

      for (const res of insertedResources) {
        await db.insert(resourceFiles).values({
          resourceId: res.id,
          fileName: `${res.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').slice(0, 40) || 'lesson'}.pdf`,
          fileUrl: `/api/resources/${res.id}/download`,
          mimeType:
            res.resourceType === 'audio'
              ? 'audio/mpeg'
              : res.resourceType === 'video'
              ? 'video/mp4'
              : 'application/pdf',
          fileSizeKb: res.fileSizeKb,
          scanStatus: 'clean',
        });
      }

      await db.insert(collections).values([
        {
          title: INITIAL_COLLECTIONS[0].title,
          description: INITIAL_COLLECTIONS[0].description,
          creatorUid: INITIAL_COLLECTIONS[0].creatorUid,
          creatorName: INITIAL_COLLECTIONS[0].creatorName,
          classGrade: INITIAL_COLLECTIONS[0].classGrade,
          subject: INITIAL_COLLECTIONS[0].subject,
          resourceIdsCsv: `${insertedResources[0]?.id ?? 1},${insertedResources[2]?.id ?? 3},${insertedResources[3]?.id ?? 4}`,
          isPublic: true,
        },
        {
          title: INITIAL_COLLECTIONS[1].title,
          description: INITIAL_COLLECTIONS[1].description,
          creatorUid: INITIAL_COLLECTIONS[1].creatorUid,
          creatorName: INITIAL_COLLECTIONS[1].creatorName,
          classGrade: INITIAL_COLLECTIONS[1].classGrade,
          subject: INITIAL_COLLECTIONS[1].subject,
          resourceIdsCsv: `${insertedResources[1]?.id ?? 2},${insertedResources[5]?.id ?? 6},${insertedResources[6]?.id ?? 7}`,
          isPublic: true,
        },
      ]);

      if (insertedResources[0] && insertedResources[2]) {
        await db.insert(bookmarks).values([
          {
            userUid: 'student-aarav-01',
            resourceId: insertedResources[0].id,
            lastPageRead: 2,
            progressPercent: 67,
            savedOffline: true,
          },
          {
            userUid: 'student-aarav-01',
            resourceId: insertedResources[2].id,
            lastPageRead: 1,
            progressPercent: 33,
            savedOffline: true,
          },
        ]);
      }

      const insertedQuestions = await db
        .insert(questions)
        .values(
          INITIAL_QUESTIONS.map((q) => ({
            title: q.title,
            body: q.body,
            classGrade: q.classGrade,
            subject: q.subject,
            language: q.language,
            authorUid: q.authorUid,
            authorName: q.authorName,
            authorRole: q.authorRole,
            isBestPractice: q.isBestPractice,
            attachmentTitle: q.attachmentTitle,
            upvotesCount: q.upvotesCount,
            answersCount: q.answersCount,
            resolved: q.resolved,
          }))
        )
        .returning();

      if (
        insertedQuestions[0] &&
        insertedQuestions[1] &&
        insertedQuestions[2] &&
        insertedQuestions[3]
      ) {
        await db.insert(answers).values([
          { ...INITIAL_ANSWERS[0], questionId: insertedQuestions[0].id },
          { ...INITIAL_ANSWERS[1], questionId: insertedQuestions[0].id },
          { ...INITIAL_ANSWERS[2], questionId: insertedQuestions[1].id },
          { ...INITIAL_ANSWERS[3], questionId: insertedQuestions[2].id },
          { ...INITIAL_ANSWERS[4], questionId: insertedQuestions[3].id },
        ]);
      }

      await db.insert(reports).values([
        {
          reporterUid: 'teacher-meera-01',
          reporterName: 'Smt. Meera Devi',
          targetType: 'resource',
          targetId: insertedResources[8]?.id ?? 9,
          targetTitle: 'The Little Sparrow & Solar Energy (142 KB)',
          reason: 'Suggest adding a 2-line Kannada glossary box at the end of Page 1 for Class 5 rural readers.',
          status: 'open',
        },
      ]);

      await db.insert(moderationActions).values([
        {
          actorUid: 'superadmin-officer-01',
          actorName: 'Smt. Kavita Nair (BEO)',
          actionType: 'approve_resource',
          targetType: 'resource',
          targetId: insertedResources[2]?.id ?? 3,
          notes: 'Verified DSERT Class 2 Kannada Swaragaḷu lesson (38 KB — 2G/3G safe).',
        },
        {
          actorUid: 'schooladmin-rajesh-01',
          actorName: 'Dr. Rajesh Kulkarni (Headmaster)',
          actionType: 'verify_teacher',
          targetType: 'user',
          targetId: 2,
          notes: 'Verified primary school teacher profile for Smt. Meera Devi (GLPS Mandya).',
        },
      ]);

      hasSeeded = true;
    } catch (error) {
      console.warn('PostgreSQL unavailable in ensureSeeded, activating Zero-Config In-Memory Fallback:', error);
      useInMemoryFallback = true;
    } finally {
      seedPromise = null;
    }
  })();

  return seedPromise;
}

export async function getOrCreateUser(
  uid: string,
  email: string,
  name?: string,
  role?: string,
  classGrade?: string,
  schoolId?: number
) {
  await ensureSeeded();
  if (!useInMemoryFallback) {
    try {
      const existing = await db.select().from(users).where(eq(users.uid, uid));
      if (existing.length > 0) {
        return existing[0];
      }

      const allSchools = await db.select().from(schools);
      const defaultSchoolId = schoolId || allSchools[0]?.id || 1;

      const inserted = await db
        .insert(users)
        .values({
          uid,
          email,
          name: name || email.split('@')[0] || 'Student',
          role: role || 'student',
          schoolId: defaultSchoolId,
          classGrade: classGrade || 'Class 3',
          preferredLanguage: 'en',
          verifiedTeacher:
            role === 'teacher' || role === 'school_admin' || role === 'super_admin',
          contributionPoints: 10,
        })
        .onConflictDoUpdate({
          target: users.uid,
          set: { email },
        })
        .returning();

      return inserted[0];
    } catch (error) {
      console.warn('Falling back to in-memory getOrCreateUser:', error);
      useInMemoryFallback = true;
    }
  }

  const existing = memStore.users.find((u) => u.uid === uid);
  if (existing) return existing;
  const newUser = {
    id: nextMemId(memStore.users),
    uid,
    email,
    name: name || email.split('@')[0] || 'Student',
    phone: '',
    role: role || 'student',
    schoolId: schoolId || 1,
    classGrade: classGrade || 'Class 3',
    preferredLanguage: 'en',
    verifiedTeacher: role === 'teacher' || role === 'school_admin' || role === 'super_admin',
    contributionPoints: 10,
    createdAt: new Date(),
  };
  memStore.users.push(newUser);
  return newUser;
}

export async function getBootstrapData(userUid?: string) {
  await ensureSeeded();
  if (!useInMemoryFallback) {
    try {
      const [
        allSchools,
        allCategories,
        allResources,
        allCollections,
        allQuestions,
        allAnswers,
        allUsers,
        allReports,
        allModerationActions,
      ] = await Promise.all([
        db.select().from(schools).orderBy(asc(schools.id)),
        db.select().from(categories).orderBy(asc(categories.sortOrder)),
        db.select().from(resources).orderBy(desc(resources.createdAt)),
        db.select().from(collections).orderBy(desc(collections.createdAt)),
        db.select().from(questions).orderBy(desc(questions.createdAt)),
        db.select().from(answers).orderBy(desc(answers.helpfulCount)),
        db.select().from(users).orderBy(desc(users.contributionPoints)),
        db.select().from(reports).orderBy(desc(reports.createdAt)),
        db.select().from(moderationActions).orderBy(desc(moderationActions.createdAt)),
      ]);

      const userBookmarks = userUid
        ? await db.select().from(bookmarks).where(eq(bookmarks.userUid, userUid))
        : [];

      const validCodes = new Set(INITIAL_CATEGORIES.map((c) => c.code));
      const validLangs = new Set(['en', 'kn', 'hi']);
      const validSubjects = new Set(['Mathematics', 'EVS', 'English', 'Kannada', 'Hindi']);

      return {
        schools: allSchools,
        categories: allCategories.filter((c) => validCodes.has(c.code)),
        resources: allResources.filter(
          (r) => validLangs.has(r.language) && validSubjects.has(r.subject)
        ),
        collections: allCollections,
        questions: allQuestions.filter((q) => validLangs.has(q.language)),
        answers: allAnswers,
        users: allUsers,
        reports: allReports,
        moderationActions: allModerationActions,
        bookmarks: userBookmarks,
      };
    } catch (error) {
      console.warn('PostgreSQL query failed in getBootstrapData, using in-memory store:', error);
      useInMemoryFallback = true;
    }
  }

  return {
    schools: memStore.schools,
    categories: memStore.categories,
    resources: [...memStore.resources].sort(
      (a, b) => b.createdAt.getTime() - a.createdAt.getTime()
    ),
    collections: memStore.collections,
    questions: [...memStore.questions].sort(
      (a, b) => b.createdAt.getTime() - a.createdAt.getTime()
    ),
    answers: [...memStore.answers].sort((a, b) => b.helpfulCount - a.helpfulCount),
    users: [...memStore.users].sort((a, b) => b.contributionPoints - a.contributionPoints),
    reports: memStore.reports,
    moderationActions: memStore.moderationActions,
    bookmarks: userUid
      ? memStore.bookmarks.filter((b) => b.userUid === userUid)
      : memStore.bookmarks,
  };
}

export async function updateUserRoleOrProfile(
  uid: string,
  updates: {
    role?: string;
    classGrade?: string;
    preferredLanguage?: string;
    schoolId?: number;
    verifiedTeacher?: boolean;
  }
) {
  if (!useInMemoryFallback) {
    try {
      const result = await db
        .update(users)
        .set(updates)
        .where(eq(users.uid, uid))
        .returning();
      if (result[0]) {
        if (typeof updates.verifiedTeacher === 'boolean') {
          await db.insert(moderationActions).values({
            actorUid: 'schooladmin-rajesh-01',
            actorName: 'Headmaster',
            actionType: 'verify_teacher',
            targetType: 'user',
            targetId: result[0].id,
            notes: `${result[0].name} Verified Teacher badge set to ${updates.verifiedTeacher}`,
          });
        }
        return result[0];
      }
    } catch (error) {
      console.warn('Falling back to in-memory updateUserRoleOrProfile:', error);
      useInMemoryFallback = true;
    }
  }

  const target = memStore.users.find((u) => u.uid === uid);
  if (target) {
    Object.assign(target, updates);
    if (typeof updates.verifiedTeacher === 'boolean') {
      memStore.moderationActions.unshift({
        id: nextMemId(memStore.moderationActions),
        actorUid: 'schooladmin-rajesh-01',
        actorName: 'Headmaster',
        actionType: 'verify_teacher',
        targetType: 'user',
        targetId: target.id,
        notes: `${target.name} Verified Teacher badge set to ${updates.verifiedTeacher}`,
        createdAt: new Date(),
      });
    }
  }
  return target;
}

export async function createResourceUpload(payload: {
  title: string;
  description: string;
  classGrade: string;
  subject: string;
  language: string;
  resourceType: string;
  authorName: string;
  uploaderUid: string;
  schoolId: number;
  license: string;
  tagsCsv: string;
  fileSizeKb: number;
  pageCount: number;
  contentBody: string;
  fileName: string;
  autoApprove?: boolean;
}) {
  const status = payload.autoApprove ? 'approved' : 'pending';
  if (!useInMemoryFallback) {
    try {
      const inserted = await db
        .insert(resources)
        .values({
          title: payload.title,
          description: payload.description,
          classGrade: payload.classGrade,
          subject: payload.subject,
          language: payload.language,
          resourceType: payload.resourceType,
          authorName: payload.authorName,
          uploaderUid: payload.uploaderUid,
          schoolId: payload.schoolId,
          license: payload.license || 'CC BY-SA 4.0',
          tagsCsv: payload.tagsCsv,
          status,
          fileSizeKb: payload.fileSizeKb,
          pageCount: payload.pageCount,
          contentBody: payload.contentBody,
        })
        .returning();

      const resource = inserted[0];
      if (resource) {
        await db.insert(resourceFiles).values({
          resourceId: resource.id,
          fileName: payload.fileName || `${resource.id}-lesson.pdf`,
          fileUrl: `/api/resources/${resource.id}/download`,
          mimeType: 'application/pdf',
          fileSizeKb: payload.fileSizeKb,
          scanStatus: 'clean',
        });
      }
      return resource;
    } catch (error) {
      console.warn('Falling back to in-memory createResourceUpload:', error);
      useInMemoryFallback = true;
    }
  }

  const newRes = {
    id: nextMemId(memStore.resources),
    title: payload.title,
    description: payload.description,
    classGrade: payload.classGrade,
    subject: payload.subject,
    language: payload.language,
    resourceType: payload.resourceType,
    authorName: payload.authorName,
    uploaderUid: payload.uploaderUid,
    schoolId: payload.schoolId,
    license: payload.license || 'CC BY-SA 4.0',
    tagsCsv: payload.tagsCsv,
    status,
    reviewerComment: '',
    reviewedByUid: '',
    isTeacherPick: false,
    viewsCount: 1,
    downloadsCount: 0,
    fileSizeKb: payload.fileSizeKb,
    pageCount: payload.pageCount,
    contentBody: payload.contentBody,
    createdAt: new Date(),
  };
  memStore.resources.unshift(newRes);
  return newRes;
}

export async function reviewResourceUpload(payload: {
  resourceId: number;
  status: 'approved' | 'rejected';
  reviewerComment: string;
  reviewerUid: string;
  reviewerName: string;
  isTeacherPick?: boolean;
}) {
  if (!useInMemoryFallback) {
    try {
      const updated = await db
        .update(resources)
        .set({
          status: payload.status,
          reviewerComment: payload.reviewerComment,
          reviewedByUid: payload.reviewerUid,
          isTeacherPick: payload.isTeacherPick ?? false,
        })
        .where(eq(resources.id, payload.resourceId))
        .returning();

      await db.insert(moderationActions).values({
        actorUid: payload.reviewerUid,
        actorName: payload.reviewerName,
        actionType:
          payload.status === 'approved' ? 'approve_resource' : 'reject_resource',
        targetType: 'resource',
        targetId: payload.resourceId,
        notes: payload.reviewerComment || `Resource marked as ${payload.status}`,
      });

      if (updated[0]) return updated[0];
    } catch (error) {
      console.warn('Falling back to in-memory reviewResourceUpload:', error);
      useInMemoryFallback = true;
    }
  }

  const target = memStore.resources.find((r) => r.id === payload.resourceId);
  if (target) {
    target.status = payload.status;
    target.reviewerComment = payload.reviewerComment;
    target.reviewedByUid = payload.reviewerUid;
    target.isTeacherPick = payload.isTeacherPick ?? false;
  }
  memStore.moderationActions.unshift({
    id: nextMemId(memStore.moderationActions),
    actorUid: payload.reviewerUid,
    actorName: payload.reviewerName,
    actionType: payload.status === 'approved' ? 'approve_resource' : 'reject_resource',
    targetType: 'resource',
    targetId: payload.resourceId,
    notes: payload.reviewerComment || `Resource marked as ${payload.status}`,
    createdAt: new Date(),
  });
  return target;
}

export async function incrementResourceMetric(
  resourceId: number,
  field: 'views' | 'downloads'
) {
  if (!useInMemoryFallback) {
    try {
      const existing = await db
        .select()
        .from(resources)
        .where(eq(resources.id, resourceId));
      const current = existing[0];
      if (!current) return null;

      const updated = await db
        .update(resources)
        .set(
          field === 'views'
            ? { viewsCount: current.viewsCount + 1 }
            : { downloadsCount: current.downloadsCount + 1 }
        )
        .where(eq(resources.id, resourceId))
        .returning();
      return updated[0];
    } catch (error) {
      console.warn('Falling back to in-memory incrementResourceMetric:', error);
      useInMemoryFallback = true;
    }
  }

  const target = memStore.resources.find((r) => r.id === resourceId);
  if (target) {
    if (field === 'views') target.viewsCount += 1;
    else target.downloadsCount += 1;
  }
  return target || null;
}

export async function upsertBookmarkProgress(payload: {
  userUid: string;
  resourceId: number;
  lastPageRead: number;
  progressPercent: number;
  savedOffline: boolean;
}) {
  if (!useInMemoryFallback) {
    try {
      const existing = await db
        .select()
        .from(bookmarks)
        .where(
          and(
            eq(bookmarks.userUid, payload.userUid),
            eq(bookmarks.resourceId, payload.resourceId)
          )
        );

      if (existing.length > 0) {
        const updated = await db
          .update(bookmarks)
          .set({
            lastPageRead: payload.lastPageRead,
            progressPercent: payload.progressPercent,
            savedOffline: payload.savedOffline,
            updatedAt: new Date(),
          })
          .where(eq(bookmarks.id, existing[0].id))
          .returning();
        return updated[0];
      }

      const inserted = await db
        .insert(bookmarks)
        .values({
          userUid: payload.userUid,
          resourceId: payload.resourceId,
          lastPageRead: payload.lastPageRead,
          progressPercent: payload.progressPercent,
          savedOffline: payload.savedOffline,
        })
        .returning();
      return inserted[0];
    } catch (error) {
      console.warn('Falling back to in-memory upsertBookmarkProgress:', error);
      useInMemoryFallback = true;
    }
  }

  const existing = memStore.bookmarks.find(
    (b) => b.userUid === payload.userUid && b.resourceId === payload.resourceId
  );
  if (existing) {
    existing.lastPageRead = payload.lastPageRead;
    existing.progressPercent = payload.progressPercent;
    existing.savedOffline = payload.savedOffline;
    existing.updatedAt = new Date();
    return existing;
  }
  const created = {
    id: nextMemId(memStore.bookmarks),
    userUid: payload.userUid,
    resourceId: payload.resourceId,
    lastPageRead: payload.lastPageRead,
    progressPercent: payload.progressPercent,
    savedOffline: payload.savedOffline,
    updatedAt: new Date(),
  };
  memStore.bookmarks.unshift(created);
  return created;
}

export async function removeBookmark(userUid: string, resourceId: number) {
  if (!useInMemoryFallback) {
    try {
      await db
        .delete(bookmarks)
        .where(
          and(eq(bookmarks.userUid, userUid), eq(bookmarks.resourceId, resourceId))
        );
      return { removed: true };
    } catch (error) {
      console.warn('Falling back to in-memory removeBookmark:', error);
      useInMemoryFallback = true;
    }
  }

  memStore.bookmarks = memStore.bookmarks.filter(
    (b) => !(b.userUid === userUid && b.resourceId === resourceId)
  );
  return { removed: true };
}

export async function createQuestionOrPost(payload: {
  title: string;
  body: string;
  classGrade: string;
  subject: string;
  language: string;
  authorUid: string;
  authorName: string;
  authorRole: string;
  isBestPractice: boolean;
  attachmentTitle: string;
}) {
  if (!useInMemoryFallback) {
    try {
      const inserted = await db
        .insert(questions)
        .values({
          title: payload.title,
          body: payload.body,
          classGrade: payload.classGrade,
          subject: payload.subject,
          language: payload.language,
          authorUid: payload.authorUid,
          authorName: payload.authorName,
          authorRole: payload.authorRole,
          isBestPractice: payload.isBestPractice,
          attachmentTitle: payload.attachmentTitle,
          upvotesCount: 1,
          answersCount: 0,
          resolved: false,
        })
        .returning();
      return inserted[0];
    } catch (error) {
      console.warn('Falling back to in-memory createQuestionOrPost:', error);
      useInMemoryFallback = true;
    }
  }

  const created = {
    id: nextMemId(memStore.questions),
    title: payload.title,
    body: payload.body,
    classGrade: payload.classGrade,
    subject: payload.subject,
    language: payload.language,
    authorUid: payload.authorUid,
    authorName: payload.authorName,
    authorRole: payload.authorRole,
    isBestPractice: payload.isBestPractice,
    attachmentTitle: payload.attachmentTitle,
    upvotesCount: 1,
    answersCount: 0,
    resolved: false,
    createdAt: new Date(),
  };
  memStore.questions.unshift(created);
  return created;
}

export async function createAnswerReply(payload: {
  questionId: number;
  body: string;
  authorUid: string;
  authorName: string;
  authorRole: string;
  verifiedTeacher: boolean;
}) {
  if (!useInMemoryFallback) {
    try {
      const inserted = await db
        .insert(answers)
        .values({
          questionId: payload.questionId,
          body: payload.body,
          authorUid: payload.authorUid,
          authorName: payload.authorName,
          authorRole: payload.authorRole,
          verifiedTeacher: payload.verifiedTeacher,
          isBestAnswer: false,
          helpfulCount: 1,
        })
        .returning();

      const qRows = await db
        .select()
        .from(questions)
        .where(eq(questions.id, payload.questionId));
      if (qRows[0]) {
        await db
          .update(questions)
          .set({ answersCount: qRows[0].answersCount + 1 })
          .where(eq(questions.id, payload.questionId));
      }

      return inserted[0];
    } catch (error) {
      console.warn('Falling back to in-memory createAnswerReply:', error);
      useInMemoryFallback = true;
    }
  }

  const created = {
    id: nextMemId(memStore.answers),
    questionId: payload.questionId,
    body: payload.body,
    authorUid: payload.authorUid,
    authorName: payload.authorName,
    authorRole: payload.authorRole,
    verifiedTeacher: payload.verifiedTeacher,
    isBestAnswer: false,
    helpfulCount: 1,
    createdAt: new Date(),
  };
  memStore.answers.unshift(created);
  const q = memStore.questions.find((item) => item.id === payload.questionId);
  if (q) q.answersCount += 1;
  return created;
}

export async function markAnswerAsBest(questionId: number, answerId: number) {
  if (!useInMemoryFallback) {
    try {
      await db
        .update(answers)
        .set({ isBestAnswer: false })
        .where(eq(answers.questionId, questionId));

      const updated = await db
        .update(answers)
        .set({ isBestAnswer: true })
        .where(eq(answers.id, answerId))
        .returning();

      await db
        .update(questions)
        .set({ resolved: true })
        .where(eq(questions.id, questionId));

      return updated[0];
    } catch (error) {
      console.warn('Falling back to in-memory markAnswerAsBest:', error);
      useInMemoryFallback = true;
    }
  }

  for (const a of memStore.answers) {
    if (a.questionId === questionId) {
      a.isBestAnswer = a.id === answerId;
    }
  }
  const q = memStore.questions.find((item) => item.id === questionId);
  if (q) q.resolved = true;
  return memStore.answers.find((a) => a.id === answerId);
}

export async function toggleHelpfulVote(
  userUid: string,
  targetType: 'question' | 'answer',
  targetId: number
) {
  if (!useInMemoryFallback) {
    try {
      const existing = await db
        .select()
        .from(votes)
        .where(
          and(
            eq(votes.userUid, userUid),
            eq(votes.targetType, targetType),
            eq(votes.targetId, targetId)
          )
        );

      if (existing.length > 0) {
        return { alreadyVoted: true };
      }

      await db.insert(votes).values({
        userUid,
        targetType,
        targetId,
      });

      if (targetType === 'question') {
        const qRows = await db
          .select()
          .from(questions)
          .where(eq(questions.id, targetId));
        if (qRows[0]) {
          await db
            .update(questions)
            .set({ upvotesCount: qRows[0].upvotesCount + 1 })
            .where(eq(questions.id, targetId));
        }
      } else {
        const aRows = await db
          .select()
          .from(answers)
          .where(eq(answers.id, targetId));
        if (aRows[0]) {
          await db
            .update(answers)
            .set({ helpfulCount: aRows[0].helpfulCount + 1 })
            .where(eq(answers.id, targetId));
        }
      }

      return { voted: true };
    } catch (error) {
      console.warn('Falling back to in-memory toggleHelpfulVote:', error);
      useInMemoryFallback = true;
    }
  }

  const already = memStore.votes.find(
    (v) => v.userUid === userUid && v.targetType === targetType && v.targetId === targetId
  );
  if (already) return { alreadyVoted: true };

  memStore.votes.push({
    id: memStore.votes.length + 1,
    userUid,
    targetType,
    targetId,
    createdAt: new Date(),
  });

  if (targetType === 'question') {
    const q = memStore.questions.find((item) => item.id === targetId);
    if (q) q.upvotesCount += 1;
  } else {
    const a = memStore.answers.find((item) => item.id === targetId);
    if (a) a.helpfulCount += 1;
  }
  return { voted: true };
}

export async function createContentReport(payload: {
  reporterUid: string;
  reporterName: string;
  targetType: 'resource' | 'question' | 'answer';
  targetId: number;
  targetTitle: string;
  reason: string;
}) {
  if (!useInMemoryFallback) {
    try {
      const inserted = await db
        .insert(reports)
        .values({
          reporterUid: payload.reporterUid,
          reporterName: payload.reporterName,
          targetType: payload.targetType,
          targetId: payload.targetId,
          targetTitle: payload.targetTitle,
          reason: payload.reason,
          status: 'open',
        })
        .returning();
      return inserted[0];
    } catch (error) {
      console.warn('Falling back to in-memory createContentReport:', error);
      useInMemoryFallback = true;
    }
  }

  const created = {
    id: nextMemId(memStore.reports),
    reporterUid: payload.reporterUid,
    reporterName: payload.reporterName,
    targetType: payload.targetType,
    targetId: payload.targetId,
    targetTitle: payload.targetTitle,
    reason: payload.reason,
    status: 'open',
    createdAt: new Date(),
  };
  memStore.reports.unshift(created);
  return created;
}

export async function resolveContentReport(payload: {
  reportId: number;
  status: 'resolved' | 'dismissed';
  actorUid: string;
  actorName: string;
  notes: string;
}) {
  if (!useInMemoryFallback) {
    try {
      const updated = await db
        .update(reports)
        .set({ status: payload.status })
        .where(eq(reports.id, payload.reportId))
        .returning();

      await db.insert(moderationActions).values({
        actorUid: payload.actorUid,
        actorName: payload.actorName,
        actionType: 'resolve_report',
        targetType: 'report',
        targetId: payload.reportId,
        notes: payload.notes || `Report marked as ${payload.status}`,
      });

      return updated[0];
    } catch (error) {
      console.warn('Falling back to in-memory resolveContentReport:', error);
      useInMemoryFallback = true;
    }
  }

  const target = memStore.reports.find((r) => r.id === payload.reportId);
  if (target) target.status = payload.status;
  memStore.moderationActions.unshift({
    id: nextMemId(memStore.moderationActions),
    actorUid: payload.actorUid,
    actorName: payload.actorName,
    actionType: 'resolve_report',
    targetType: 'report',
    targetId: payload.reportId,
    notes: payload.notes || `Report marked as ${payload.status}`,
    createdAt: new Date(),
  });
  return target;
}

export async function createTeacherCollection(payload: {
  title: string;
  description: string;
  creatorUid: string;
  creatorName: string;
  classGrade: string;
  subject: string;
  resourceIdsCsv: string;
}) {
  if (!useInMemoryFallback) {
    try {
      const inserted = await db
        .insert(collections)
        .values({
          title: payload.title,
          description: payload.description,
          creatorUid: payload.creatorUid,
          creatorName: payload.creatorName,
          classGrade: payload.classGrade,
          subject: payload.subject,
          resourceIdsCsv: payload.resourceIdsCsv,
          isPublic: true,
        })
        .returning();
      return inserted[0];
    } catch (error) {
      console.warn('Falling back to in-memory createTeacherCollection:', error);
      useInMemoryFallback = true;
    }
  }

  const created = {
    id: nextMemId(memStore.collections),
    title: payload.title,
    description: payload.description,
    creatorUid: payload.creatorUid,
    creatorName: payload.creatorName,
    classGrade: payload.classGrade,
    subject: payload.subject,
    resourceIdsCsv: payload.resourceIdsCsv,
    isPublic: true,
    createdAt: new Date(),
  };
  memStore.collections.unshift(created);
  return created;
}
