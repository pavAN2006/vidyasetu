import { ContentLanguage, GradeLevel, SubjectType } from '../types.ts';

export interface QuizQuestionItem {
  id: string;
  prompt: string;
  options: string[];
  correctAnswer: string;
  hint: string;
  explanation: string;
}

export interface StandaloneQuiz {
  id: string;
  title: string;
  grade: GradeLevel;
  subject: SubjectType;
  language: ContentLanguage;
  questions: QuizQuestionItem[];
}

export const STANDALONE_QUIZZES: StandaloneQuiz[] = [
  // ===================== CLASS 1 (3 quizzes) =====================
  {
    id: 'qz-c1-math',
    title: 'Counting & Shapes Quiz',
    grade: 'Class 1',
    subject: 'Mathematics',
    language: 'en',
    questions: [
      { id: 'c1m1', prompt: 'How many corners does a triangle have?', options: ['2', '3', '4'], correctAnswer: '3', hint: 'Think of a samosa!', explanation: 'A triangle always has 3 sides and 3 corners.' },
      { id: 'c1m2', prompt: 'What comes right after 7?', options: ['6', '8', '9'], correctAnswer: '8', hint: 'Count: 6, 7, ...', explanation: '8 comes right after 7.' },
      { id: 'c1m3', prompt: 'Which shape is round like a bangle?', options: ['Circle', 'Square', 'Triangle'], correctAnswer: 'Circle', hint: 'It has zero corners.', explanation: 'A circle is round with no corners.' },
      { id: 'c1m4', prompt: '2 apples + 3 apples = ?', options: ['4', '5', '6'], correctAnswer: '5', hint: 'Hold up 2 fingers and 3 fingers.', explanation: '2 + 3 equals 5 apples.' },
    ],
  },
  {
    id: 'qz-c1-kn',
    title: 'ನನ್ನ ಕುಟುಂಬ ಮತ್ತು ಬಣ್ಣಗಳು',
    grade: 'Class 1',
    subject: 'Kannada',
    language: 'kn',
    questions: [
      { id: 'c1k1', prompt: 'ಮನೆಯ ಹಿರಿಯರು ಯಾರು?', options: ['ಅಜ್ಜಿ-ತಾತ', 'ಬೆಂಚು', 'ಕಲ್ಲು'], correctAnswer: 'ಅಜ್ಜಿ-ತಾತ', hint: 'ಅಪ್ಪ-ಅಮ್ಮನ ತಂದೆ-ತಾಯಿ.', explanation: 'ಸರಿ! ಅಜ್ಜಿ ಮತ್ತು ತಾತ ಮನೆಯ ಹಿರಿಯರು.' },
      { id: 'c1k2', prompt: 'ಮರದ ಎಲೆ ಯಾವ ಬಣ್ಣದ್ದಾಗಿರುತ್ತದೆ?', options: ['ಹಸಿರು', 'ನೀಲಿ', 'ಕಪ್ಪು'], correctAnswer: 'ಹಸಿರು', hint: 'ತೋಟದಲ್ಲಿರುವ ಹುಲ್ಲಿನ ಬಣ್ಣ.', explanation: 'ಭೇಷ್! ಎಲೆಗಳು ಹಸಿರು ಬಣ್ಣದಲ್ಲಿರುತ್ತವೆ.' },
      { id: 'c1k3', prompt: 'ಪಕ್ವವಾದ ಮಾವಿನ ಹಣ್ಣಿನ ಬಣ್ಣ?', options: ['ಹಳದಿ', 'ಬಿಳಿ', 'ಕಂದು'], correctAnswer: 'ಹಳದಿ', hint: 'ಸೂರ್ಯನ ಬಣ್ಣದಂತೆ.', explanation: 'ಸರಿ! ಪಕ್ವವಾದ ಮಾವಿನ ಹಣ್ಣು ಹಳದಿಯಾಗಿರುತ್ತದೆ.' },
      { id: 'c1k4', prompt: 'ಶಾಲೆಯಲ್ಲಿ ಶಿಕ್ಷಕರಿಗೆ ಬೆಳಿಗ್ಗೆ ಏನು ಹೇಳುತ್ತೇವೆ?', options: ['ಶುಭೋದಯ', 'ಶುಭರಾತ್ರಿ', 'ವಿದಾಯ'], correctAnswer: 'ಶುಭೋದಯ', hint: 'ಬೆಳಗಿನ ಸಮಯದಲ್ಲಿ ಹೇಳುವ ಶುಭಾಶಯ.', explanation: 'ಸರಿ! ಬೆಳಿಗ್ಗೆ ಶುಭೋದಯ ಹೇಳಬೇಕು.' },
    ],
  },
  {
    id: 'qz-c1-hi',
    title: 'रंग और गिनती प्रश्नोत्तरी',
    grade: 'Class 1',
    subject: 'Hindi',
    language: 'hi',
    questions: [
      { id: 'c1h1', prompt: 'टमाटर किस रंग का होता है?', options: ['लाल', 'नीला', 'काला'], correctAnswer: 'लाल', hint: 'सब्ज़ी की टोकरी में चमकता रंग।', explanation: 'शाबाश! पका टमाटर लाल होता है।' },
      { id: 'c1h2', prompt: 'आसमान दिन में कैसा दिखता है?', options: ['नीला', 'हरा', 'भूरा'], correctAnswer: 'नीला', hint: 'ऊपर बादलों के पीछे देखें।', explanation: 'सही! दिन में आसमान नीला दिखता है।' },
      { id: 'c1h3', prompt: '1 + 4 कितना होता है?', options: ['3', '5', '6'], correctAnswer: '5', hint: '4 के बाद एक और गिनें।', explanation: 'सही! 1 और 4 मिलकर 5 होते हैं।' },
      { id: 'c1h4', prompt: 'मित्र के मदद करने पर क्या कहते हैं?', options: ['धन्यवाद', 'अलविदा', 'नहीं'], correctAnswer: 'धन्यवाद', hint: 'यह एक अच्छा शब्द है।', explanation: 'बहुत बढ़िया! हमें धन्यवाद कहना चाहिए।' },
    ],
  },

  // ===================== CLASS 2 (3 quizzes) =====================
  {
    id: 'qz-c2-math',
    title: 'Mango Math Challenge',
    grade: 'Class 2',
    subject: 'Mathematics',
    language: 'en',
    questions: [
      { id: 'c2m1', prompt: 'Asha has 5 mangoes and gets 3 more. Total?', options: ['7', '8', '9'], correctAnswer: '8', hint: 'Start at 5 and count 3 more.', explanation: '5 + 3 = 8 mangoes!' },
      { id: 'c2m2', prompt: 'Which shape has 4 equal sides?', options: ['Square', 'Circle', 'Triangle'], correctAnswer: 'Square', hint: 'Look at a chess box tile.', explanation: 'A square has 4 equal straight sides.' },
      { id: 'c2m3', prompt: '10 minus 4 equals?', options: ['5', '6', '7'], correctAnswer: '6', hint: 'Count back 4 from 10.', explanation: '10 − 4 = 6.' },
      { id: 'c2m4', prompt: 'How many tens are in 30?', options: ['2', '3', '4'], correctAnswer: '3', hint: '10 + 10 + 10 = 30.', explanation: 'There are 3 tens in 30.' },
    ],
  },
  {
    id: 'qz-c2-evs',
    title: 'Plants & Animals Basics',
    grade: 'Class 2',
    subject: 'EVS',
    language: 'en',
    questions: [
      { id: 'c2e1', prompt: 'Which part of a plant grows underground?', options: ['Root', 'Leaf', 'Flower'], correctAnswer: 'Root', hint: 'It drinks water from the soil.', explanation: 'Roots grow under the soil.' },
      { id: 'c2e2', prompt: 'Which animal gives us milk?', options: ['Cow', 'Crow', 'Frog'], correctAnswer: 'Cow', hint: 'It says "Moo!"', explanation: 'Cows give us nutritious milk.' },
      { id: 'c2e3', prompt: 'Where do birds usually build nests?', options: ['In trees', 'Under rivers', 'Inside buses'], correctAnswer: 'In trees', hint: 'Look up at the green branches.', explanation: 'Birds build safe nests on tree branches.' },
      { id: 'c2e4', prompt: 'Which gives us light during the day?', options: ['The Sun', 'A pebble', 'A notebook'], correctAnswer: 'The Sun', hint: 'It rises bright every morning in the sky.', explanation: 'The Sun brightens our whole day.' },
    ],
  },
  {
    id: 'qz-c2-eng',
    title: 'Polite Words & Stories',
    grade: 'Class 2',
    subject: 'English',
    language: 'en',
    questions: [
      { id: 'c2l1', prompt: 'Opposite of "BIG" is...', options: ['Small', 'Tall', 'Fast'], correctAnswer: 'Small', hint: 'Think of an ant vs an elephant.', explanation: 'Small is the opposite of big.' },
      { id: 'c2l2', prompt: 'Plural of "Book" is...', options: ['Books', 'Bookes', 'Bookies'], correctAnswer: 'Books', hint: 'Just add one letter at the end.', explanation: 'More than one book is called books.' },
      { id: 'c2l3', prompt: 'What did the crow drop into the water pot?', options: ['Pebbles', 'Leaves', 'Papers'], correctAnswer: 'Pebbles', explanation: 'The crow dropped tiny pebbles so the water rose.', hint: 'Small smooth stones.' },
      { id: 'c2l4', prompt: 'Opposite of "HAPPY" is...', options: ['Sad', 'Bright', 'Warm'], correctAnswer: 'Sad', hint: 'When you lose a toy.', explanation: 'Sad is the opposite of happy.' },
    ],
  },

  // ===================== CLASS 3 (3 quizzes) =====================
  {
    id: 'qz-c3-math',
    title: 'Addition, Subtraction & Time',
    grade: 'Class 3',
    subject: 'Mathematics',
    language: 'en',
    questions: [
      { id: 'c3m1', prompt: 'How many minutes are in 1 hour?', options: ['30', '60', '100'], correctAnswer: '60', hint: 'The long hand goes all the way around once.', explanation: '1 hour equals 60 minutes.' },
      { id: 'c3m2', prompt: '24 + 15 = ?', options: ['38', '39', '40'], correctAnswer: '39', hint: 'Add 20+10, then 4+5.', explanation: '24 + 15 = 39.' },
      { id: 'c3m3', prompt: '3 groups of 5 pencils = ?', options: ['12', '15', '18'], correctAnswer: '15', hint: 'Skip count: 5, 10, 15.', explanation: '3 × 5 = 15 pencils.' },
      { id: 'c3m4', prompt: 'Half of 20 is?', options: ['8', '10', '12'], correctAnswer: '10', hint: 'Split 20 into 2 equal groups.', explanation: 'Half of 20 is 10.' },
    ],
  },
  {
    id: 'qz-c3-evs',
    title: 'Leaves, Soil & Seasons',
    grade: 'Class 3',
    subject: 'EVS',
    language: 'en',
    questions: [
      { id: 'c3e1', prompt: 'What carries water across a leaf?', options: ['Veins', 'Seeds', 'Petals'], correctAnswer: 'Veins', hint: 'Tiny lines on the back of a leaf.', explanation: 'Leaf veins move water and food.' },
      { id: 'c3e2', prompt: 'Which season brings dark clouds and rain?', options: ['Monsoon', 'Summer', 'Winter'], correctAnswer: 'Monsoon', hint: 'We carry umbrellas in this season.', explanation: 'Monsoon is the rainy season.' },
      { id: 'c3e3', prompt: 'Which insects make sweet honey?', options: ['Bees', 'Ants', 'Butterflies'], correctAnswer: 'Bees', hint: 'They buzz around flowers.', explanation: 'Honeybees turn nectar into honey.' },
      { id: 'c3e4', prompt: 'Which sense organ helps us hear music?', options: ['Ears', 'Nose', 'Eyes'], correctAnswer: 'Ears', hint: 'Located on both sides of your head.', explanation: 'We hear sounds with our ears.' },
    ],
  },
  {
    id: 'qz-c3-kn',
    title: 'ಕನ್ನಡ ಪರಿಸರ ರಸಪ್ರಶ್ನೆ',
    grade: 'Class 3',
    subject: 'Kannada',
    language: 'kn',
    questions: [
      { id: 'c3k1', prompt: 'ಸಸ್ಯಕ್ಕೆ ಆಹಾರ ತಯಾರಿಸುವ ಭಾಗ ಯಾವುದು?', options: ['ಎಲೆ', 'ಬೇರು', 'ಕಲ್ಲು'], correctAnswer: 'ಎಲೆ', hint: 'ಹಸಿರು ಬಣ್ಣದ ಭಾಗ.', explanation: 'ಸರಿ! ಎಲೆಗಳು ಆಹಾರ ತಯಾರಿಸುತ್ತವೆ.' },
      { id: 'c3k2', prompt: 'ನಮ್ಮಲ್ಲಿ ಎಷ್ಟು ಮುಖ್ಯ ಋತುಗಳಿವೆ?', options: ['ಮೂರು', 'ಒಂದು', 'ಹತ್ತು'], correctAnswer: 'ಮೂರು', hint: 'ಬೇಸಿಗೆ, ಮಳೆಗಾಲ ಮತ್ತು...', explanation: 'ಸರಿ! ಬೇಸಿಗೆ, ಮಳೆಗಾಲ, ಚಳಿಗಾಲ.' },
      { id: 'c3k3', prompt: 'ಮಳೆಯಿಂದ ರಕ್ಷಣೆ ಪಡೆಯಲು ಏನು ಬಳಸುತ್ತೇವೆ?', options: ['ಛತ್ರಿ', 'ಪೆನ್ಸಿಲ್', 'ಪುಸ್ತಕ'], correctAnswer: 'ಛತ್ರಿ', hint: 'ಮಳೆ ಬರುವಾಗ ಹಿಡಿಯುವ ಸಾಧನ.', explanation: 'ಭೇಷ್! ಛತ್ರಿ ಮಳೆಯಿಂದ ರಕ್ಷಿಸುತ್ತದೆ.' },
      { id: 'c3k4', prompt: 'ಪಾರಿವಾಳಕ್ಕೆ ಸಹಾಯ ಮಾಡಿದ ಪುಟ್ಟ ಜೀವಿ?', options: ['ಇರುವೆ', 'ಸಿಂಹ', 'ಹುಲಿ'], correctAnswer: 'ಇರುವೆ', hint: 'ಕಥೆಯಲ್ಲಿ ಎಲೆಯ ಮೇಲೆ ತೇಲಿದ ಜೀವಿ.', explanation: 'ಸರಿ! ಇರುವೆ ಪಾರಿವಾಳಕ್ಕೆ ಸಹಾಯ ಮಾಡಿತು.' },
    ],
  },

  // ===================== CLASS 4 (3 quizzes) =====================
  {
    id: 'qz-c4-evs',
    title: 'Water Cycle & Space Quiz',
    grade: 'Class 4',
    subject: 'EVS',
    language: 'en',
    questions: [
      { id: 'c4e1', prompt: 'What turns pond water into vapour?', options: ['Sun’s heat', 'Moonlight', 'Soil'], correctAnswer: 'Sun’s heat', hint: 'It shines warmly every day.', explanation: 'Heat from the Sun causes evaporation.' },
      { id: 'c4e2', prompt: 'Which planet is called the Red Planet?', options: ['Mars', 'Earth', 'Venus'], correctAnswer: 'Mars', hint: 'Covered in rusty red dust.', explanation: 'Mars is known as the Red Planet.' },
      { id: 'c4e3', prompt: 'Which planet do we live on?', options: ['Earth', 'Saturn', 'Jupiter'], correctAnswer: 'Earth', hint: 'Our blue-and-green home.', explanation: 'Earth is our home planet.' },
      { id: 'c4e4', prompt: 'How can we save water at home?', options: ['Close dripping taps', 'Leave taps open', 'Waste rainwater'], correctAnswer: 'Close dripping taps', hint: 'Every drop counts.', explanation: 'Closing taps saves liters of water daily.' },
    ],
  },
  {
    id: 'qz-c4-math',
    title: 'Coins, Multiplication & Money',
    grade: 'Class 4',
    subject: 'Mathematics',
    language: 'en',
    questions: [
      { id: 'c4m1', prompt: 'If you have 2 ten-rupee notes and 5 rupees, total?', options: ['₹20', '₹25', '₹30'], correctAnswer: '₹25', hint: '10 + 10 + 5.', explanation: 'You have ₹25 in total.' },
      { id: 'c4m2', prompt: '6 × 4 = ?', options: ['20', '24', '28'], correctAnswer: '24', hint: 'Double 6, then double again.', explanation: '6 × 4 = 24.' },
      { id: 'c4m3', prompt: 'How many ₹5 coins make ₹20?', options: ['3', '4', '5'], correctAnswer: '4', hint: '5, 10, 15, 20.', explanation: 'Four ₹5 coins equal ₹20.' },
      { id: 'c4m4', prompt: '100 − 35 = ?', options: ['55', '65', '75'], correctAnswer: '65', hint: '65 + 35 = 100.', explanation: '100 minus 35 equals 65.' },
    ],
  },
  {
    id: 'qz-c4-hi',
    title: 'पानी और पेड़ बचाएँ',
    grade: 'Class 4',
    subject: 'Hindi',
    language: 'hi',
    questions: [
      { id: 'c4h1', prompt: 'पेड़ हमें कौन-सी साफ़ हवा देते हैं?', options: ['ऑक्सीजन', 'धुआँ', 'धूल'], correctAnswer: 'ऑक्सीजन', hint: 'जिस हवा में हम साँस लेते हैं।', explanation: 'शाबाश! पेड़ हमें ऑक्सीजन देते हैं।' },
      { id: 'c4h2', prompt: 'पानी बचाने का सही तरीका क्या है?', options: ['नल बंद रखना', 'पानी बहाना', 'नल खुला छोड़ना'], correctAnswer: 'नल बंद रखना', hint: 'काम पूरा होते ही नल बंद करें।', explanation: 'सही! नल बंद रखने से बहुत पानी बचता है।' },
      { id: 'c4h3', prompt: 'गर्मियों में चिड़ियों के लिए छत पर क्या रखें?', options: ['एक कटोरा पानी', 'पत्थर', 'प्लास्टिक'], correctAnswer: 'एक कटोरा पानी', hint: 'प्यासे पक्षियों को क्या चाहिए?', explanation: 'बहुत अच्छा! इससे पक्षियों की प्यास बुझती है।' },
      { id: 'c4h4', prompt: 'वर्षा का पानी कहाँ सहेजना चाहिए?', options: ['टंकी में', 'सड़क पर', 'नाली में'], correctAnswer: 'टंकी में', hint: 'जहाँ साफ़ पानी रखा जाता है।', explanation: 'सही! वर्षा जल टंकी में सहेजा जा सकता है।' },
    ],
  },

  // ===================== CLASS 5 (3 quizzes) =====================
  {
    id: 'qz-c5-math',
    title: 'Fractions & Equal Shares',
    grade: 'Class 5',
    subject: 'Mathematics',
    language: 'en',
    questions: [
      { id: 'c5m1', prompt: '1/4 + 2/4 = ?', options: ['3/4', '3/8', '1/2'], correctAnswer: '3/4', hint: 'Add the top numbers only.', explanation: 'With the same denominator, 1+2 = 3, so 3/4.' },
      { id: 'c5m2', prompt: 'How many quarters (1/4) make 1 whole?', options: ['2', '3', '4'], correctAnswer: '4', hint: 'Cut a roti into 4 pieces.', explanation: 'Four quarters make 1 whole.' },
      { id: 'c5m3', prompt: 'Half of 1/2 is...', options: ['1/4', '1', '2'], correctAnswer: '1/4', hint: 'Split half a roti equally again.', explanation: 'Half of one-half is one-quarter (1/4).' },
      { id: 'c5m4', prompt: 'Which fraction is bigger: 1/2 or 1/4?', options: ['1/2', '1/4', 'Both equal'], correctAnswer: '1/2', hint: 'Sharing with 2 friends vs 4 friends.', explanation: '1/2 gives a larger piece than 1/4.' },
    ],
  },
  {
    id: 'qz-c5-heroes',
    title: 'Indian Scientists & Heroes',
    grade: 'Class 5',
    subject: 'EVS',
    language: 'en',
    questions: [
      { id: 'c5h1', prompt: 'Who discovered the Raman Effect?', options: ['C.V. Raman', 'Tenali Rama', 'Akbar'], correctAnswer: 'C.V. Raman', hint: 'He studied the blue sea.', explanation: 'Sir C.V. Raman won the Nobel Prize for the Raman Effect.' },
      { id: 'c5h2', prompt: 'Who is remembered as the Missile Man of India?', options: ['Dr. A.P.J. Abdul Kalam', 'Birbal', 'Kalidasa'], correctAnswer: 'Dr. A.P.J. Abdul Kalam', hint: 'He also became President of India.', explanation: 'Dr. A.P.J. Abdul Kalam inspired millions of students.' },
      { id: 'c5h3', prompt: 'Who opened one of India’s first schools for girls?', options: ['Savitribai Phule', 'Mina', 'Asha'], correctAnswer: 'Savitribai Phule', hint: 'A brave teacher from Maharashtra.', explanation: 'Savitribai Phule championed education for girls.' },
      { id: 'c5h4', prompt: 'On what date is National Science Day celebrated?', options: ['28 February', '15 August', '2 October'], correctAnswer: '28 February', hint: 'Honors the discovery of the Raman Effect.', explanation: '28 February honors Sir C.V. Raman’s discovery.' },
    ],
  },
  {
    id: 'qz-c5-eng',
    title: 'Reading & Grammar Mastery',
    grade: 'Class 5',
    subject: 'English',
    language: 'en',
    questions: [
      { id: 'c5l1', prompt: 'Which word is a VERB (action word)?', options: ['Run', 'Apple', 'Blue'], correctAnswer: 'Run', hint: 'Which one tells what someone does?', explanation: '"Run" is an action word (verb).' },
      { id: 'c5l2', prompt: 'Which word is a NOUN (naming word)?', options: ['Library', 'Quickly', 'Jump'], correctAnswer: 'Library', hint: 'A place where books live.', explanation: '"Library" names a place, so it is a noun.' },
      { id: 'c5l3', prompt: 'Past tense of "READ" (pronounced red) or "WRITE"? Past of WRITE:', options: ['Wrote', 'Writed', 'Writing'], correctAnswer: 'Wrote', hint: 'Yesterday I ___ a story.', explanation: '"Wrote" is the past tense of write.' },
      { id: 'c5l4', prompt: 'Synonym (same meaning) for "BRAVE":', options: ['Courageous', 'Sleepy', 'Tiny'], correctAnswer: 'Courageous', hint: 'Not afraid to try.', explanation: 'Courageous means brave.' },
    ],
  },
];
