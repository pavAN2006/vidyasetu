import { GradeNumber, LanguageFilter, StudentTab, SubjectId, UiLanguage, UserRole } from '../types.ts';

export interface TranslationDictionary {
  langButtonLabel: string;
  brand: {
    name: string;
    subtitle: string;
  };
  status: {
    offline: string;
    synced: string;
    toggleDark: string;
    toggleLight: string;
  };
  demoBar: {
    label: string;
    roles: Record<UserRole, string>;
  };
  bottomNav: Record<StudentTab, string>;
  home: {
    kicker: string;
    greeting: string;
    starsCount: string;
    streakCount: string;
    continueKicker: string;
    heroTitle: string;
    heroMeta: string;
    keepLearning: string;
    stepOf: string;
    chooseClass: string;
    classLabel: Record<GradeNumber, string>;
    languageAndSize: string;
    filters: Record<LanguageFilter, string>;
    exploreSubjects: string;
    lessonSingular: string;
    lessonPlural: string;
    subjects: Record<SubjectId, { name: string; sub: string }>;
  };
  phasePlaceholder: {
    title: string;
    subtitle: string;
    backToLearn: string;
  };
}

export const TRANSLATIONS: Record<UiLanguage, TranslationDictionary> = {
  en: {
    langButtonLabel: 'EN',
    brand: {
      name: 'VidyaSetu',
      subtitle: 'DIGITAL CLASSROOM',
    },
    status: {
      offline: 'Offline Mode',
      synced: 'Synced',
      toggleDark: 'Low-Power Dark Mode',
      toggleLight: 'Classroom Light Mode',
    },
    demoBar: {
      label: 'DEMO VIEW',
      roles: {
        student: 'Student',
        teacher: 'Teacher',
        school_admin: 'School Admin',
        education_officer: 'Education Officer',
      },
    },
    bottomNav: {
      learn: 'Learn',
      activities: 'Activities',
      vault: 'Offline Vault',
      qa: 'Q&A',
    },
    home: {
      kicker: 'YOUR LEARNING SPACE',
      greeting: 'Ready to learn?',
      starsCount: '12 stars',
      streakCount: '3-day streak',
      continueKicker: 'CONTINUE LEARNING',
      heroTitle: 'Count with mangoes',
      heroMeta: 'Class 2 · Mathematics · 2/4',
      keepLearning: 'Keep learning',
      stepOf: 'Step',
      chooseClass: 'Choose your class',
      classLabel: {
        1: 'Class 1',
        2: 'Class 2',
        3: 'Class 3',
        4: 'Class 4',
        5: 'Class 5',
      },
      languageAndSize: 'Lesson language & size',
      filters: {
        all: 'All',
        en: 'English',
        kn: 'ಕನ್ನಡ',
        hi: 'हिन्दी',
        lite: 'Smallest (<100 KB)',
      },
      exploreSubjects: 'Explore subjects',
      lessonSingular: 'lesson',
      lessonPlural: 'lessons',
      subjects: {
        math: { name: 'Mathematics', sub: 'Numbers, shapes & counting' },
        evs: { name: 'EVS', sub: 'Plants, water & village life' },
        english: { name: 'English', sub: 'Words, stories & reading' },
        kannada: { name: 'ಕನ್ನಡ', sub: 'Kannada letters & poems' },
        hindi: { name: 'हिन्दी', sub: 'Hindi swar & short tales' },
      },
    },
    phasePlaceholder: {
      title: 'Phase 1 Complete — Student Home & App Shell Ready',
      subtitle: 'This view is scheduled for Phase 2. Switch back to Student → Learn to inspect the Phase 1 screen.',
      backToLearn: 'Back to Learn',
    },
  },
  kn: {
    langButtonLabel: 'ಕ',
    brand: {
      name: 'VidyaSetu',
      subtitle: 'ಡಿಜಿಟಲ್ ತರಗತಿ',
    },
    status: {
      offline: 'ಆಫ್‌ಲೈನ್ ಮೋಡ್',
      synced: 'ಸಿಂಕ್ ಆಗಿದೆ',
      toggleDark: 'ಕಡಿಮೆ ವಿದ್ಯುತ್ ಡಾರ್ಕ್ ಮೋಡ್',
      toggleLight: 'ತರಗತಿ ಬೆಳಕಿನ ಮೋಡ್',
    },
    demoBar: {
      label: 'ಡೆಮೊ ನೋಟ',
      roles: {
        student: 'ವಿದ್ಯಾರ್ಥಿ',
        teacher: 'ಶಿಕ್ಷಕರು',
        school_admin: 'ಶಾಲಾ ಅಡ್ಮಿನ್',
        education_officer: 'ಶಿಕ್ಷಣಾಧಿಕಾರಿ',
      },
    },
    bottomNav: {
      learn: 'ಕಲಿಕೆ',
      activities: 'ಚಟುವಟಿಕೆಗಳು',
      vault: 'ಆಫ್‌ಲೈನ್ ವಾಲ್ಟ್',
      qa: 'ಪ್ರಶ್ನೋತ್ತರ',
    },
    home: {
      kicker: 'ನಿಮ್ಮ ಕಲಿಕಾ ತಾಣ',
      greeting: 'ಕಲಿಯಲು ಸಿದ್ಧರಿದ್ದೀರಾ?',
      starsCount: '12 ನಕ್ಷತ್ರಗಳು',
      streakCount: '3-ದಿನದ ಸರಣಿ',
      continueKicker: 'ಕಲಿಕೆ ಮುಂದುವರಿಸಿ',
      heroTitle: 'ಮಾವಿನ ಹಣ್ಣುಗಳ ಎಣಿಕೆ',
      heroMeta: 'ತರಗತಿ 2 · ಗಣಿತ · 2/4',
      keepLearning: 'ಕಲಿಕೆ ಮುಂದುವರಿಸಿ',
      stepOf: 'ಹಂತ',
      chooseClass: 'ನಿಮ್ಮ ತರಗತಿ ಆರಿಸಿ',
      classLabel: {
        1: 'ತರಗತಿ 1',
        2: 'ತರಗತಿ 2',
        3: 'ತರಗತಿ 3',
        4: 'ತರಗತಿ 4',
        5: 'ತರಗತಿ 5',
      },
      languageAndSize: 'ಪಾಠದ ಭಾಷೆ ಮತ್ತು ಗಾತ್ರ',
      filters: {
        all: 'ಎಲ್ಲಾ',
        en: 'English',
        kn: 'ಕನ್ನಡ',
        hi: 'हिन्दी',
        lite: 'ಅತಿ ಚಿಕ್ಕದು (<100 KB)',
      },
      exploreSubjects: 'ವಿಷಯಗಳನ್ನು ನೋಡಿ',
      lessonSingular: 'ಪಾಠ',
      lessonPlural: 'ಪಾಠಗಳು',
      subjects: {
        math: { name: 'ಗಣಿತ', sub: 'ಸಂಖ್ಯೆ, ಆಕಾರ ಮತ್ತು ಎಣಿಕೆ' },
        evs: { name: 'ಪರಿಸರ ಅಧ್ಯಯನ', sub: 'ಗಿಡ, ನೀರು ಮತ್ತು ಗ್ರಾಮ ಜೀವನ' },
        english: { name: 'English', sub: 'ಪದಗಳು ಮತ್ತು ಕಥೆಗಳು' },
        kannada: { name: 'ಕನ್ನಡ', sub: 'ಸ್ವರ, ವ್ಯಂಜನ ಮತ್ತು ಕವಿತೆ' },
        hindi: { name: 'हिन्दी', sub: 'ಹಿಂದಿ ಅಕ್ಷರ ಮತ್ತು ಕಥೆಗಳು' },
      },
    },
    phasePlaceholder: {
      title: 'ಹಂತ 1 ಪೂರ್ಣ — ಕಲಿಕೆ ಪರದೆ ಸಿದ್ಧವಾಗಿದೆ',
      subtitle: 'ಈ ವಿಭಾಗವನ್ನು ಹಂತ 2 ರಲ್ಲಿ ನಿರ್ಮಿಸಲಾಗುವುದು. ವಿದ್ಯಾರ್ಥಿ → ಕಲಿಕೆ ಗೆ ಹಿಂತಿರುಗಿ.',
      backToLearn: 'ಕಲಿಕೆಗೆ ಹಿಂತಿರುಗಿ',
    },
  },
  hi: {
    langButtonLabel: 'हि',
    brand: {
      name: 'VidyaSetu',
      subtitle: 'डिजिटल कक्षा',
    },
    status: {
      offline: 'ऑफ़लाइन मोड',
      synced: 'सिंक हो गया',
      toggleDark: 'लो-पावर डार्क मोड',
      toggleLight: 'कक्षा प्रकाश मोड',
    },
    demoBar: {
      label: 'डेमो दृश्य',
      roles: {
        student: 'छात्र',
        teacher: 'शिक्षक',
        school_admin: 'स्कूल एडमिन',
        education_officer: 'शिक्षा अधिकारी',
      },
    },
    bottomNav: {
      learn: 'सीखें',
      activities: 'गतिविधियाँ',
      vault: 'ऑफ़लाइन वॉल्ट',
      qa: 'प्रश्न-उत्तर',
    },
    home: {
      kicker: 'आपका शिक्षण स्थान',
      greeting: 'सीखने के लिए तैयार हैं?',
      starsCount: '12 सितारे',
      streakCount: '3-दिन की लय',
      continueKicker: 'सीखना जारी रखें',
      heroTitle: 'आमों से गिनती सीखें',
      heroMeta: 'कक्षा 2 · गणित · 2/4',
      keepLearning: 'आगे बढ़ें',
      stepOf: 'चरण',
      chooseClass: 'अपनी कक्षा चुनें',
      classLabel: {
        1: 'कक्षा 1',
        2: 'कक्षा 2',
        3: 'कक्षा 3',
        4: 'कक्षा 4',
        5: 'कक्षा 5',
      },
      languageAndSize: 'पाठ की भाषा और आकार',
      filters: {
        all: 'सभी',
        en: 'English',
        kn: 'ಕನ್ನಡ',
        hi: 'हिन्दी',
        lite: 'सबसे छोटा (<100 KB)',
      },
      exploreSubjects: 'विषय चुनें',
      lessonSingular: 'पाठ',
      lessonPlural: 'पाठ',
      subjects: {
        math: { name: 'गणित', sub: 'संख्याएँ, आकार और गिनती' },
        evs: { name: 'पर्यावरण (EVS)', sub: 'पौधे, पानी और गाँव जीवन' },
        english: { name: 'English', sub: 'शब्द, कहानियाँ और पठन' },
        kannada: { name: 'ಕನ್ನಡ', sub: 'कन्नड़ अक्षर और कविताएँ' },
        hindi: { name: 'हिन्दी', sub: 'हिन्दी स्वर और छोटी कहानियाँ' },
      },
    },
    phasePlaceholder: {
      title: 'चरण 1 पूर्ण — छात्र होम तैयार है',
      subtitle: 'यह अनुभाग चरण 2 में जोड़ा जाएगा। छात्र → सीखें पर वापस जाएँ।',
      backToLearn: 'सीखें पर लौटें',
    },
  },
};
