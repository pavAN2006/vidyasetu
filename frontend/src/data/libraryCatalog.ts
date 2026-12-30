import { GradeLevel, KidGenre, LessonItem, LibraryBookItem } from '../types.ts';
import { ARCHIVE_ILLUSTRATED_BOOKS, GUTENBERG_CLASSICS } from './gutenbergClassics.ts';

export { ARCHIVE_ILLUSTRATED_BOOKS, GUTENBERG_CLASSICS };

const ALL_GRADES: GradeLevel[] = ['Class 1', 'Class 2', 'Class 3', 'Class 4', 'Class 5'];

const STORYWEAVER_LESSON: LessonItem = {
  id: 'portal-storyweaver-kn-en-hi',
  lessonCode: 'STORYWEAVER',
  slug: 'storyweaver-banyan-friends',
  title: 'StoryWeaver — The Banyan Tree Friends',
  objective: 'A picture-book tale about friendship and sharing under the village banyan tree.',
  grade: 'Class 2',
  subject: 'English',
  language: 'en',
  sizeKb: 48,
  authorName: 'Pratham Books · StoryWeaver',
  isTeacherPick: true,
  genre: 'stories',
  readMinutes: 4,
  sectionHeading: 'Page 1 · Under the old banyan',
  bodyText:
    'At the edge of the village stood a wide banyan tree with swinging roots. Every afternoon, Mina the sparrow, Raju the squirrel, and Chintu the frog gathered beneath its cool green shade.',
  pages: [
    'At the edge of the quiet village stood an ancient banyan tree whose long aerial roots hung down like natural swings. Children loved resting on its cool earthen platform, and the leafy canopy sheltered dozens of sparrows, squirrels, and garden frogs.\n\nEvery afternoon, when the sun climbed high and warm over the paddy fields, Mina the brown sparrow, Raju the striped squirrel, and Chintu the green pond frog gathered beneath its shade. They swapped stories about cloud shapes and shared crunchy seeds they had found along the footpath.',
    'One windy Tuesday in July, dark monsoon clouds rolled across the sky before anyone expected rain. Sharp gusts whipped through the banyan branches and sent dry twigs dancing across the courtyard.\n\nSuddenly, a strong blast shook the upper branch where Mina lived. Her cozy woven feather nest slipped from the fork of the tree and tumbled softly onto the wet grass below. Mina fluttered down and chirped sadly, wondering how one tiny bird could carry a heavy nest back up before dusk.',
    'Raju scurried down the trunk in three quick leaps and inspected the fallen nest. "Do not worry, Mina! The base is still strong, and we have two pairs of helping paws," he said cheerfully.\n\nChintu hopped over from the lotus pond with a bright idea. "I know where smooth, sticky river clay sits near the reeds! If Raju collects sturdy dry twigs and I carry soft mud, we can anchor your nest securely into the thickest branch."',
    'For the next hour, the three friends worked in steady rhythm. Raju raced up the rough bark carrying two twigs at a time, choosing a sheltered fork hidden safely behind broad green leaves.\n\nChintu patted cool mud along the wooden base while Mina wove soft cotton threads and grass blades inside. Even when a gentle drizzle began tapping the leaves, nobody gave up or complained.',
    'Just as golden sunlight broke back through the clouds before sunset, the new home was complete. It looked rounder, deeper, and twice as sturdy as before.\n\nMina hopped inside and bounced gently to test its strength. "It feels like a royal cradle!" she sang happily, waving both wings down at her smiling friends.',
    'That evening, all three companions sat side by side on a mossy branch, sharing sweet fallen banyan figs under the first twinkling stars.\n\nAs cool evening air drifted over the village, Mina realized that a strong home is built not just from mud and twigs, but from friends who stand together when storms arrive.',
  ],
  visualType: 'family',
  visualItems: [
    { label: 'Mina', subLabel: 'Sparrow' },
    { label: 'Raju', subLabel: 'Squirrel' },
    { label: 'Chintu', subLabel: 'Frog' },
  ],
  summaryText: 'When friends help one another, every big problem becomes small.',
  quiz: [
    {
      id: 'sw-q1',
      prompt: 'Where did Mina, Raju, and Chintu meet every afternoon?',
      options: ['Under the banyan tree', 'Inside a train', 'On a mountain peak'],
      correctAnswer: 'Under the banyan tree',
      explanation: 'Wonderful! They met under the cool green shade of the banyan tree.',
    },
    {
      id: 'sw-q2',
      prompt: 'What helped them rebuild the nest quickly?',
      options: ['Working together as a team', 'Arguing loudly', 'Waiting until next month'],
      correctAnswer: 'Working together as a team',
      explanation: 'Great reading! Teamwork made the nest even stronger.',
    },
  ],
  completionRewardText: 'Story Explorer badge earned! Teamwork makes stories shine.',
};

const NCERT_LESSON: LessonItem = {
  id: 'portal-ncert-textbooks',
  lessonCode: 'NCERT EVS',
  slug: 'ncert-wonders-of-sky',
  title: 'NCERT — Why Is the Sky Blue?',
  objective: 'Explore sunlight, air, clouds, and rainbows with simple curiosity.',
  grade: 'Class 4',
  subject: 'EVS',
  language: 'en',
  sizeKb: 52,
  authorName: 'NCERT Primary Reader',
  isTeacherPick: false,
  genre: 'science',
  readMinutes: 4,
  sectionHeading: 'Sunlight carries seven secret colors',
  bodyText:
    'Sunlight looks white to our eyes, but it is actually made of seven bright colors—just like the rainbow you see after rain.',
  pages: [
    'Have you ever woken up early, stepped outside your front door, and looked straight up at the wide morning sky? Even when no clouds float overhead, the sky shines with a soft, bright blue glow.\n\nSunlight looks plain white to our eyes when it shines on paper or stone. Yet hidden inside every single beam of sunlight are seven rainbow colors traveling together.',
    'If you have ever seen a rainbow curve over wet fields after an afternoon shower, you have seen sunlight unpack its secret colors: violet, indigo, blue, green, yellow, orange, and red.\n\nLong ago, curious scientists discovered that sunlight is really a team of colorful light waves moving at slightly different rhythms through space.',
    'Before sunlight reaches our playground, it has to pass through Earth’s invisible blanket of air, called the atmosphere. That blanket is packed with billions of tiny gas molecules and specks of dust.\n\nAs white sunlight zooms through the air, long red and orange waves glide mostly straight ahead, almost without bumping into anything.',
    'Short blue light waves, however, bump straight into those tiny gas molecules in the air! Every bump bounces the blue waves sideways, upward, and downward in every direction.\n\nScientists call this bouncing of light "scattering." Because blue light scatters across the whole atmosphere, wherever we look in the daytime sky, blue light reaches our eyes.',
    'Later in the evening, when the sun sinks low near the hills and trees, sunlight must travel through a much thicker slice of air to reach us.\n\nBy the time it arrives, much of the blue light has already scattered away high above, leaving warm orange, gold, and rosy pink light to paint the sunset clouds.',
    'The next time you see a deep blue noon sky or a glowing orange sunset, remember the invisible dance happening high above your head.\n\nA beam of sunlight, a blanket of clean air, and a little bit of physics work together every single day to paint Earth’s giant ceiling.',
  ],
  visualType: 'water_cycle',
  visualItems: [
    { label: 'Sunlight', subLabel: '7 colors' },
    { label: 'Air', subLabel: 'Tiny particles' },
    { label: 'Blue Sky', subLabel: 'Scattered light' },
  ],
  summaryText: 'Blue light spreads everywhere in the air, giving our daytime sky its color.',
  quiz: [
    {
      id: 'ncert-q1',
      prompt: 'How many colors are hidden inside white sunlight?',
      options: ['Two', 'Seven', 'Ten'],
      correctAnswer: 'Seven',
      explanation: 'Awesome! Just like a rainbow, white sunlight contains seven colors.',
    },
    {
      id: 'ncert-q2',
      prompt: 'Which color spreads across the daytime sky the most?',
      options: ['Blue', 'Black', 'Brown'],
      correctAnswer: 'Blue',
      explanation: 'Curious Mind badge earned! Blue light scatters across the sky.',
    },
  ],
  completionRewardText: 'Curious Mind badge earned! You unlocked a sky mystery.',
};

const EPATHSHALA_LESSON: LessonItem = {
  id: 'portal-epathshala',
  lessonCode: 'EPATHSHALA',
  slug: 'epathshala-fraction-roti',
  title: 'ePathshala — The Equal Share Puzzle',
  objective: 'Learn halves, quarters, and fair sharing through a lunchbox story.',
  grade: 'Class 3',
  subject: 'Mathematics',
  language: 'hi',
  sizeKb: 46,
  authorName: 'ePathshala · NCERT',
  isTeacherPick: false,
  genre: 'math',
  readMinutes: 4,
  sectionHeading: 'एक रोटी के बराबर हिस्से',
  bodyText:
    'दोपहर की छुट्टी में मीना के पास एक गोल रोटी थी। उसके दोस्त रवि ने कहा, "चलो इसे बिल्कुल बराबर दो टुकड़ों में बाँटते हैं।"',
  pages: [
    'दोपहर की घंटी बजी और स्कूल के आँगन में बच्चे अपने टिफ़िन खोलकर बैठ गए। नीम के पेड़ की ठंडी छाया में मीना ने अपना डिब्बा खोला, जिसमें माँ की बनाई एक बड़ी गोल गरम रोटी रखी थी।\n\nतभी उसका दोस्त रवि अपना डिब्बा लेकर आया। मीना ने मुस्कुराकर कहा, "चलो आज हम दोनों इस एक रोटी को बिल्कुल बराबर बाँटकर खाते हैं।"',
    'रवि ने पूछा, "हम यह कैसे जानेंगे कि दोनों को बिल्कुल बराबर हिस्सा मिला है?" मीना ने रोटी को ठीक बीच से मोड़ा और सावधानी से दो समान टुकड़ों में तोड़ दिया।\n\nजब एक पूरी चीज़ के 2 बराबर हिस्से किए जाते हैं, तो हर हिस्सा आधा (1/2) कहलाता है। दोनों दोस्तों ने एक-एक आधा हिस्सा खुशी से लिया।',
    'अभी उन्होंने पहला निवाला लिया ही था कि उनकी सहेलियाँ अनन्या और राजू भी पानी की बोतलें लेकर वहाँ आ गए। अनन्या ने हँसते हुए कहा, "वाह, रोटी की खुशबू बहुत अच्छी आ रही है!"\n\nमीना और रवि ने एक-दूसरे को देखा और कहा, "चलो चारों मिलकर खाते हैं! हमारे पास दो बराबर आधे हिस्से पहले से ही हैं।"',
    'अब चुनौती यह थी कि 2 आधे टुकड़ों से 4 दोस्तों को बराबर हिस्सा कैसे मिले। राजू ने तुरंत बताया कि अगर हर आधे टुकड़े को फिर से ठीक बीच से मोड़कर तोड़ दिया जाए, तो चार बराबर टुकड़े बन जाएँगे।\n\nमीना और रवि ने अपने-अपने आधे हिस्से को बराबर दो भागों में बाँटा। अब पूरी रोटी के 4 एक जैसे टुकड़े तैयार थे!',
    'प्रत्येक दोस्त को मिला टुकड़ा एक-चौथाई (1/4) कहलाता है। नीचे लिखा अंक 4 बताता है कि पूरी रोटी के कितने बराबर टुकड़े हुए, और ऊपर लिखा अंक 1 बताता है कि हर बच्चे को कितना भाग मिला।\n\nसबने अपने-अपने हिस्से को ताली बजाकर सराहा और साथ बैठकर मज़े से भोजन किया।',
    'कक्षा में लौटकर चारों दोस्तों ने अपनी स्लेट पर गोल रोटी के चित्र बनाए और 1/2 तथा 1/4 लिखकर दिखाया। शिक्षक ने उनकी समझदारी की बहुत तारीफ़ की।\n\nमीना ने सीखा कि गणित केवल किताबों के सवाल नहीं हैं—दोस्ती में बराबर बाँटना भी सबसे प्यारा गणित है।',
  ],
  visualType: 'roti_fractions',
  visualItems: [
    { label: '1', subLabel: 'पूरी रोटी' },
    { label: '1/2', subLabel: 'दो हिस्से' },
    { label: '1/4', subLabel: 'चार हिस्से' },
  ],
  summaryText: 'बराबर बाँटने से हर किसी को सही हिस्सा मिलता है — यही भिन्न है।',
  quiz: [
    {
      id: 'ep-q1',
      prompt: '1 रोटी को 2 बराबर हिस्सों में बाँटने पर हर हिस्सा कितना होगा?',
      options: ['1/2', '1/3', '1/4'],
      correctAnswer: '1/2',
      explanation: 'शाबाश! 2 बराबर हिस्सों में से 1 हिस्सा 1/2 (आधा) कहलाता है।',
    },
    {
      id: 'ep-q2',
      prompt: '4 बराबर हिस्सों में से 1 हिस्से को क्या लिखते हैं?',
      options: ['1/2', '1/4', '4/1'],
      correctAnswer: '1/4',
      explanation: 'बहुत बढ़िया! इसे एक-चौथाई (1/4) कहते हैं।',
    },
  ],
  completionRewardText: 'Math Star बैज मिला! आपने बराबर बाँटना सीख लिया।',
};

const KTBS_LESSON: LessonItem = {
  id: 'portal-ktbs-karnataka',
  lessonCode: 'KTBS KANNADA',
  slug: 'ktbs-savitribai-story',
  title: 'KTBS — ಸಾವಿತ್ರಿಬಾಯಿ ಫುಲೆ ಅವರ ಬೆಳಕು',
  objective: 'Inspiring Kannada story about India’s first woman teacher.',
  grade: 'Class 5',
  subject: 'Kannada',
  language: 'kn',
  sizeKb: 50,
  authorName: 'KTBS · Karnataka Textbook Society',
  isTeacherPick: false,
  genre: 'heroes',
  readMinutes: 4,
  sectionHeading: 'ಕಲಿಕೆಯ ಮೊದಲ ದೀಪ',
  bodyText:
    'ಹಿಂದಿನ ಕಾಲದಲ್ಲಿ ಹೆಣ್ಣು ಮಕ್ಕಳು ಶಾಲೆಗೆ ಹೋಗುವುದು ಸುಲಭವಾಗಿರಲಿಲ್ಲ. ಆದರೆ ಸಾವಿತ್ರಿಬಾಯಿ ಫುಲೆ ಅವರು ಧೈರ್ಯದಿಂದ ಮಕ್ಕಳಿಗೆ ಓದು ಮತ್ತು ಬರಹ ಕಲಿಸಲು ಪ್ರಾರಂಭಿಸಿದರು.',
  pages: [
    'ನೂರಾರು ವರ್ಷಗಳ ಹಿಂದೆ ನಮ್ಮ ದೇಶದ ಹಳ್ಳಿಗಳಲ್ಲಿ ಹೆಣ್ಣು ಮಕ್ಕಳು ಶಾಲೆಗೆ ಹೋಗಿ ಪುಸ್ತಕ ಓದುವುದು ಬಹಳ ಅಪರೂಪವಾಗಿತ್ತು. ಆ ಕಾಲದಲ್ಲಿ ಮಹಾರಾಷ್ಟ್ರದ ಪುಟ್ಟ ಊರಿನಲ್ಲಿ ಸಾವಿತ್ರಿಬಾಯಿ ಫುಲೆ ಎಂಬ ಧೈರ್ಯಶಾಲಿ ಮಹಿಳೆ ಬದುಕಿದ್ದರು.\n\nಎಲ್ಲ ಮಕ್ಕಳಿಗೂ ಅಕ್ಷರ ಕಲಿಯುವ ಹಕ್ಕು ಇರಬೇಕು ಎಂಬ ದೊಡ್ಡ ಕನಸು ಅವರ ಹೃದಯದಲ್ಲಿತ್ತು. ಪತಿ ಜ್ಯೋತಿರಾವ್ ಫುಲೆ ಅವರ ಸಹಾಯದಿಂದ ಸಾವಿತ್ರಿಬಾಯಿ ಸ್ವತಃ ಓದು ಬರಹ ಕಲಿತರು.',
    '1848 ರಲ್ಲಿ ಅವರು ಪುಣೆಯಲ್ಲಿ ಹೆಣ್ಣು ಮಕ್ಕಳಿಗಾಗಿಯೇ ಮೊದಲ ಶಾಲೆಯನ್ನು ಪ್ರಾರಂಭಿಸಿದರು. ಆರಂಭದಲ್ಲಿ ಕೇವಲ ಕೆಲವೇ ವಿದ್ಯಾರ್ಥಿನಿಯರು ಶಾಲೆಗೆ ಬರುತ್ತಿದ್ದರು, ಆದರೆ ಸಾವಿತ್ರಿಬಾಯಿ ಪ್ರತಿದಿನ ನಗುನಗುತ್ತಾ ಅವರನ್ನು ಸ್ವಾಗತಿಸುತ್ತಿದ್ದರು.\n\nಮಕ್ಕಳು ಅಕ್ಷರಗಳನ್ನು ಸ್ಲೇಟಿನ ಮೇಲೆ ಬರೆಯುವಾಗ ಅವರ ಕಣ್ಣುಗಳಲ್ಲಿ ಮೂಡುತ್ತಿದ್ದ ಬೆಳಕು ಸಾವಿತ್ರಿಬಾಯಿ ಅವರಿಗೆ ಅಪಾರ ಸಂತೋಷ ನೀಡುತ್ತಿತ್ತು.',
    'ಶಾಲೆಗೆ ನಡೆಯುವ ದಾರಿಯಲ್ಲಿ ಕೆಲವರು ಅವರನ್ನು ತಡೆಯಲು ಪ್ರಯತ್ನಿಸಿದರು. ಸಾವಿತ್ರಿಬಾಯಿ ತಮ್ಮ ಚೀಲದಲ್ಲಿ ಯಾವಾಗಲೂ ಒಂದು ಹೆಚ್ಚುವರಿ ಸೀರೆಯನ್ನು ಇಟ್ಟುಕೊಂಡು ಧೈರ್ಯದಿಂದ ಶಾಲೆ ತಲುಪುತ್ತಿದ್ದರು.\n\n"ನನ್ನ ಮಕ್ಕಳಿಗೆ ಪಾಠ ಹೇಳುವ ಕೆಲಸಕ್ಕಿಂತ ದೊಡ್ಡದು ಯಾವುದೂ ಇಲ್ಲ" ಎಂದು ಅವರು ಶಾಂತವಾಗಿ ಹೇಳಿ ಪಾಠವನ್ನು ಮುಂದುವರಿಸುತ್ತಿದ್ದರು.',
    'ಸಾವಿತ್ರಿಬಾಯಿ ಕೇವಲ ಅಕ್ಷರಗಳನ್ನು ಮಾತ್ರ ಕಲಿಸಲಿಲ್ಲ; ಅವರು ವಿಜ್ಞಾನ, ಗಣಿತ, ಕವಿತೆಗಳು ಮತ್ತು ಪರಿಸರ ಕಾಳಜಿಯನ್ನೂ ಕಲಿಸಿದರು. ಪ್ರತಿಯೊಂದು ಮಗುವೂ ಪ್ರಶ್ನೆ ಕೇಳಲು ಮತ್ತು ಆಲೋಚಿಸಲು ಅವರು ಪ್ರೋತ್ಸಾಹಿಸುತ್ತಿದ್ದರು.\n\nಬಡ ಮಕ್ಕಳಿಗೆ ಪಾಠ ಶಾಲೆ ಬಿಡದಂತೆ ತಡೆಯಲು ಅವರು ಪುಸ್ತಕಗಳು ಮತ್ತು ಉಪಹಾರದ ವ್ಯವಸ್ಥೆಯನ್ನೂ ಮಾಡಿಕೊಟ್ಟರು.',
    'ಕೆಲವೇ ವರ್ಷಗಳಲ್ಲಿ ಅವರ ಶಾಲೆಗಳ ಸಂಖ್ಯೆ ಒಂದರಿಂದ ಹತ್ತಕ್ಕೆ, ನಂತರ ಇನ್ನೂ ಹೆಚ್ಚಿಗೆ ಬೆಳೆಯಿತು. ಅಂದಿನ ವಿದ್ಯಾರ್ಥಿನಿಯರೇ ಮುಂದೆ ಶಿಕ್ಷಕಿಯರಾಗಿ ತಮ್ಮ ಊರುಗಳಲ್ಲಿ ಹೊಸ ಶಾಲೆಗಳನ್ನು ತೆರೆದರು.\n\nಅವರ ಶ್ರಮದಿಂದ ಜ್ಞಾನದ ದೀಪ ಒಂದು ಮನೆಯಿಂದ ಸಾವಿರಾರು ಮನೆಗಳಿಗೆ ಹರಡಿತು.',
    'ಇಂದು ನಾವು ತರಗತಿಯಲ್ಲಿ ಕುಳಿತು ಕಥೆ, ವಿಜ್ಞಾನ ಮತ್ತು ಗಣಿತದ ಪುಸ್ತಕಗಳನ್ನು ಓದುತ್ತಿರುವುದರ ಹಿಂದೆ ಸಾವಿತ್ರಿಬಾಯಿ ಫುಲೆ ಅವರಂತಹ ಮಹಾನ್ ಶಿಕ್ಷಕರ ಧೈರ್ಯವಿದೆ.\n\nಕಷ್ಟಗಳನ್ನು ಎದುರಿಸಿ ಕಲಿಕೆಯನ್ನು ಮುಂದುವರಿಸುವ ಪ್ರತಿಯೊಬ್ಬ ವಿದ್ಯಾರ್ಥಿಯಲ್ಲೂ ಅವರ ಬೆಳಕು ಇಂದಿಗೂ ಜೀವಂತವಾಗಿದೆ.',
  ],
  visualType: 'book',
  visualItems: [
    { label: 'ಶಿಕ್ಷಣ', subLabel: 'Education' },
    { label: 'ಧೈರ್ಯ', subLabel: 'Courage' },
    { label: 'ಬೆಳಕು', subLabel: 'Light' },
  ],
  summaryText: 'ಕಲಿಯುವ ಹಕ್ಕು ಮತ್ತು ಜ್ಞಾನದ ಬೆಳಕು ಪ್ರತಿಯೊಂದು ಮಗುವಿಗೂ ಸೇರಿದೆ.',
  quiz: [
    {
      id: 'ktbs-q1',
      prompt: 'ಸಾವಿತ್ರಿಬಾಯಿ ಫುಲೆ ಅವರು ಮಕ್ಕಳಿಗೆ ಏನು ಕಲಿಸಿದರು?',
      options: ['ಓದು ಮತ್ತು ಬರಹ', 'ಕೇವಲ ಆಟ', 'ಯಾವುದೂ ಇಲ್ಲ'],
      correctAnswer: 'ಓದು ಮತ್ತು ಬರಹ',
      explanation: 'ಭೇಷ್! ಅವರು ಧೈರ್ಯದಿಂದ ಮಕ್ಕಳಿಗೆ ಶಿಕ್ಷಣದ ಬೆಳಕು ನೀಡಿದರು.',
    },
    {
      id: 'ktbs-q2',
      prompt: 'ಕಷ್ಟಗಳು ಬಂದಾಗ ಸಾವಿತ್ರಿಬಾಯಿ ಅವರು ಏನು ಮಾಡಿದರು?',
      options: ['ಧೈರ್ಯದಿಂದ ಮುಂದುವರಿದರು', 'ಶಾಲೆ ಬಿಟ್ಟರು', 'ಮನೆಗೆ ಹೋದರು'],
      correctAnswer: 'ಧೈರ್ಯದಿಂದ ಮುಂದುವರಿದರು',
      explanation: 'ಅದ್ಭುತ! ಅವರ ಧೈರ್ಯ ನಮಗೆಲ್ಲರಿಗೂ ಸ್ಫೂರ್ತಿ.',
    },
  ],
  completionRewardText: '2 ರಲ್ಲಿ 2 ಪೂರ್ಣ! ಪುಟ್ಟ ಸಾಧಕ ಬ್ಯಾಡ್ಜ್ ನಿಮ್ಮದು.',
};

export const CURATED_PORTAL_BOOKS: LibraryBookItem[] = [
  {
    id: STORYWEAVER_LESSON.id,
    title: STORYWEAVER_LESSON.title,
    author: 'Pratham Books · StoryWeaver',
    description:
      'Illustrated Level 1–3 picture story about friendship and teamwork under the village banyan tree.',
    source: 'portal',
    sourceLabel: 'StoryWeaver',
    category: 'storybooks',
    genre: 'stories',
    readMinutes: 4,
    language: 'en',
    grades: ALL_GRADES,
    sizeKb: STORYWEAVER_LESSON.sizeKb,
    localLesson: STORYWEAVER_LESSON,
    officialPortalUrl: 'https://storyweaver.org.in/en/stories',
    destinationDomain: 'storyweaver.org.in',
  },
  {
    id: NCERT_LESSON.id,
    title: NCERT_LESSON.title,
    author: 'NCERT Primary Reader',
    description:
      'Read in-app how sunlight holds seven rainbow colors and why our morning sky glows bright blue.',
    source: 'portal',
    sourceLabel: 'NCERT',
    category: 'textbooks',
    genre: 'science',
    readMinutes: 4,
    language: 'en',
    grades: ALL_GRADES,
    sizeKb: NCERT_LESSON.sizeKb,
    localLesson: NCERT_LESSON,
    officialPortalUrl: 'https://ncert.nic.in/textbook.php',
    destinationDomain: 'ncert.nic.in',
  },
  {
    id: EPATHSHALA_LESSON.id,
    title: EPATHSHALA_LESSON.title,
    author: 'ePathshala · NCERT',
    description:
      'एक गोल रोटी के बराबर हिस्से करके आधा (1/2) और एक-चौथाई (1/4) सीखें।',
    source: 'portal',
    sourceLabel: 'ePathshala',
    category: 'textbooks',
    genre: 'math',
    readMinutes: 4,
    language: 'hi',
    grades: ALL_GRADES,
    sizeKb: EPATHSHALA_LESSON.sizeKb,
    localLesson: EPATHSHALA_LESSON,
    officialPortalUrl: 'https://epathshala.ncert.gov.in/',
    destinationDomain: 'epathshala.ncert.gov.in',
  },
  {
    id: KTBS_LESSON.id,
    title: KTBS_LESSON.title,
    author: 'Karnataka Textbook Society',
    description:
      'ಭಾರತದ ಮೊದಲ ಮಹಿಳಾ ಶಿಕ್ಷಕಿ ಸಾವಿತ್ರಿಬಾಯಿ ಫುಲೆ ಅವರ ಸ್ಫೂರ್ತಿದಾಯಕ ಕಥೆ.',
    source: 'portal',
    sourceLabel: 'KTBS',
    category: 'textbooks',
    genre: 'heroes',
    readMinutes: 4,
    language: 'kn',
    grades: ALL_GRADES,
    sizeKb: KTBS_LESSON.sizeKb,
    localLesson: KTBS_LESSON,
    officialPortalUrl: 'https://textbooks.karnataka.gov.in/',
    destinationDomain: 'textbooks.karnataka.gov.in',
  },
];

export function inferLessonGenre(lesson: LessonItem): KidGenre {
  if (lesson.genre) return lesson.genre;
  if (lesson.subject === 'Mathematics') return 'math';
  if (lesson.subject === 'EVS') return 'science';
  if (lesson.visualType === 'family') return 'heroes';
  return 'stories';
}

export function lessonToLibraryBook(lesson: LessonItem): LibraryBookItem {
  const genre = inferLessonGenre(lesson);
  const isStory = genre === 'stories' || genre === 'heroes';

  return {
    id: `local-${lesson.id}`,
    title: lesson.title,
    author: lesson.authorName,
    description: lesson.objective,
    source: 'local',
    sourceLabel: lesson.contentType === 'pdf' ? 'PDF' : 'VidyaSetu',
    category: isStory ? 'storybooks' : 'textbooks',
    genre,
    readMinutes: lesson.readMinutes || 3,
    language: lesson.language,
    grades: [lesson.grade],
    sizeKb: lesson.sizeKb,
    contentType: lesson.contentType,
    fileUrl: lesson.fileUrl,
    localLesson: lesson,
    isTeacherPick: lesson.isTeacherPick,
  };
}
