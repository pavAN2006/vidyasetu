import { LanguageCode } from '../types.ts';

export type { LanguageCode };

export interface TranslationDictionary {
  langName: string;
  shortCode: string;
  speechLocale: string;
  status: {
    synced: string;
    offline: string;
    lightMode: string;
    darkMode: string;
  };
  roles: {
    label: string;
    student: string;
    teacher: string;
    schoolAdmin: string;
    educationOfficer: string;
  };
  nav: {
    learn: string;
    activities: string;
    vault: string;
    qa: string;
    upload: string;
    admin: string;
  };
  gamification: {
    starsEarned: string;
    dayStreak: string;
    continueLearning: string;
    resumeLesson: string;
    startFirstLesson: string;
  };
  hero: {
    title: string;
    subtitle: string;
    searchPlaceholder: string;
    chooseClass: string;
    chooseSubject: string;
    allClasses: string;
    allSubjects: string;
    allLanguages: string;
    smallestBadge: string;
  };
  classes: Record<string, string>;
  subjects: Record<string, string>;
  sections: {
    lessonsList: string;
    offlineVaultTitle: string;
    offlineVaultSubtitle: string;
    offlineEmpty: string;
    collections: string;
  };
  actions: {
    openLesson: string;
    saveOffline: string;
    savedOffline: string;
    downloadHtml: string;
    qrCard: string;
    listen: string;
    stopListening: string;
    uploadLesson: string;
    askDoubt: string;
    shareTip: string;
    report: string;
    account: string;
    clearFilters: string;
    selfCheckQuiz: string;
  };
  activities: {
    title: string;
    subtitle: string;
    matchTab: string;
    mathTab: string;
    matchInstruction: string;
    listenWord: string;
    matchedGreat: string;
    tryAgainHint: string;
    nextRound: string;
    mathInstruction: string;
    showVisualHint: string;
    hideVisualHint: string;
    correctAnswer: string;
    tryAnotherNumber: string;
    nextProblem: string;
  };
}

export const TRANSLATIONS: Record<LanguageCode, TranslationDictionary> = {
  en: {
    langName: 'English',
    shortCode: 'EN',
    speechLocale: 'en-IN',
    status: {
      synced: 'Synced',
      offline: 'Offline Mode',
      lightMode: 'Light',
      darkMode: 'Dark',
    },
    roles: {
      label: 'Role',
      student: 'Student',
      teacher: 'Teacher',
      schoolAdmin: 'School Admin',
      educationOfficer: 'Education Officer',
    },
    nav: {
      learn: 'Learn',
      activities: 'Activities',
      vault: 'Offline Vault',
      qa: 'Q&A',
      upload: 'Upload',
      admin: 'Admin',
    },
    gamification: {
      starsEarned: 'Stars Earned',
      dayStreak: 'Day Streak',
      continueLearning: 'Continue Learning',
      resumeLesson: 'Resume Lesson',
      startFirstLesson: 'Pick a lesson below to begin!',
    },
    hero: {
      title: 'Learn, Play & Read Offline',
      subtitle: 'Primary lessons for Classes 1 to 5 in English, Kannada, and Hindi.',
      searchPlaceholder: 'Search numbers, plants, stories, alphabet...',
      chooseClass: 'Choose Your Class',
      chooseSubject: 'Choose a Subject',
      allClasses: 'All (1–5)',
      allSubjects: 'All Subjects',
      allLanguages: 'All Languages',
      smallestBadge: 'Smallest (<100 KB)',
    },
    classes: {
      'Class 1': 'Class 1',
      'Class 2': 'Class 2',
      'Class 3': 'Class 3',
      'Class 4': 'Class 4',
      'Class 5': 'Class 5',
    },
    subjects: {
      Mathematics: 'Mathematics',
      EVS: 'EVS',
      English: 'English',
      Kannada: 'Kannada',
      Hindi: 'Hindi',
    },
    sections: {
      lessonsList: 'Primary Lessons',
      offlineVaultTitle: 'My Offline Vault',
      offlineVaultSubtitle: 'Saved on your device — opens anytime with zero mobile data.',
      offlineEmpty: 'No lessons saved offline yet. Tap "Save Offline" on any lesson card.',
      collections: 'Teacher Study Packs',
    },
    actions: {
      openLesson: 'Open Lesson',
      saveOffline: 'Save Offline',
      savedOffline: 'Saved Offline',
      downloadHtml: 'Download (<30 KB)',
      qrCard: 'QR Card',
      listen: 'Listen',
      stopListening: 'Stop',
      uploadLesson: 'Upload Lesson',
      askDoubt: 'Ask a Question',
      shareTip: 'Teacher Tip',
      report: 'Report',
      account: 'Account',
      clearFilters: 'Reset Filters',
      selfCheckQuiz: 'Self-Check Quiz',
    },
    activities: {
      title: 'Interactive Learning Activities',
      subtitle: 'Tap to learn words and numbers — earns stars offline!',
      matchTab: 'Tap-to-Match',
      mathTab: 'Visual Math Lab',
      matchInstruction: '1. Tap a picture on the left (or tap Listen). 2. Tap the matching word on the right.',
      listenWord: 'Listen',
      matchedGreat: 'Great match! +2 Stars',
      tryAgainHint: 'Almost! Listen closely and try another word.',
      nextRound: 'Next Set',
      mathInstruction: 'Count the blocks or hop on the number line, then tap the answer!',
      showVisualHint: 'Show Visual Hint',
      hideVisualHint: 'Hide Visual Hint',
      correctAnswer: 'Well done! +3 Stars',
      tryAnotherNumber: 'Not quite! Tap "Show Visual Hint" and count together.',
      nextProblem: 'Next Problem',
    },
  },
  kn: {
    langName: 'ಕನ್ನಡ',
    shortCode: 'ಕ',
    speechLocale: 'kn-IN',
    status: {
      synced: 'ಸಿಂಕ್ ಆಗಿದೆ',
      offline: 'ಆಫ್‌ಲೈನ್ ಮೋಡ್',
      lightMode: 'ಬೆಳಕು',
      darkMode: 'ಕತ್ತಲೆ',
    },
    roles: {
      label: 'ಪಾತ್ರ',
      student: 'ವಿದ್ಯಾರ್ಥಿ',
      teacher: 'ಶಿಕ್ಷಕರು',
      schoolAdmin: 'ಶಾಲಾ ಮುಖ್ಯಸ್ಥರು',
      educationOfficer: 'ಶಿಕ್ಷಣಾಧಿಕಾರಿ',
    },
    nav: {
      learn: 'ಕಲಿಕೆ',
      activities: 'ಚಟುವಟಿಕೆ',
      vault: 'ಆಫ್‌ಲೈನ್',
      qa: 'ಪ್ರಶ್ನೋತ್ತರ',
      upload: 'ಅಪ್‌ಲೋಡ್',
      admin: 'ಆಡಳಿತ',
    },
    gamification: {
      starsEarned: 'ಗಳಿಸಿದ ನಕ್ಷತ್ರಗಳು',
      dayStreak: 'ದಿನದ ಸರಣಿ',
      continueLearning: 'ಕಲಿಕೆ ಮುಂದುವರಿಸಿ',
      resumeLesson: 'ಪಾಠ ಮುಂದುವರಿಸಿ',
      startFirstLesson: 'ಕಲಿಯಲು ಕೆಳಗಿನ ಪಾಠವನ್ನು ಆರಿಸಿ!',
    },
    hero: {
      title: 'ಆಫ್‌ಲೈನ್‌ನಲ್ಲಿ ಕಲಿಯಿರಿ ಮತ್ತು ಆಡಿ',
      subtitle: '1 ರಿಂದ 5ನೇ ತರಗತಿಯ ಪಾಠಗಳು ಕನ್ನಡ, ಇಂಗ್ಲಿಷ್ ಮತ್ತು ಹಿಂದಿಯಲ್ಲಿ.',
      searchPlaceholder: 'ಸಂಖ್ಯೆಗಳು, ಸಸ್ಯಗಳು, ಕಥೆಗಳು ಹುಡುಕಿ...',
      chooseClass: 'ನಿಮ್ಮ ತರಗತಿ ಆರಿಸಿ',
      chooseSubject: 'ವಿಷಯವನ್ನು ಆರಿಸಿ',
      allClasses: 'ಎಲ್ಲಾ (1–5)',
      allSubjects: 'ಎಲ್ಲಾ ವಿಷಯಗಳು',
      allLanguages: 'ಎಲ್ಲಾ ಭಾಷೆಗಳು',
      smallestBadge: 'ಚಿಕ್ಕ ಫೈಲ್ (<100 KB)',
    },
    classes: {
      'Class 1': 'ತರಗತಿ 1',
      'Class 2': 'ತರಗತಿ 2',
      'Class 3': 'ತರಗತಿ 3',
      'Class 4': 'ತರಗತಿ 4',
      'Class 5': 'ತರಗತಿ 5',
    },
    subjects: {
      Mathematics: 'ಗಣಿತ',
      EVS: 'ಪರಿಸರ ಅಧ್ಯಯನ',
      English: 'ಇಂಗ್ಲಿಷ್',
      Kannada: 'ಕನ್ನಡ',
      Hindi: 'ಹಿಂದಿ',
    },
    sections: {
      lessonsList: 'ಪ್ರಾಥಮಿಕ ಪಾಠಗಳು',
      offlineVaultTitle: 'ನನ್ನ ಆಫ್‌ಲೈನ್ ಸಂಗ್ರಹ',
      offlineVaultSubtitle: 'ಇಂಟರ್ನೆಟ್ ಇಲ್ಲದೆ ಯಾವಾಗ ಬೇಕಾದರೂ ಓದಬಹುದು.',
      offlineEmpty: 'ಇನ್ನೂ ಯಾವುದೇ ಪಾಠ ಉಳಿಸಿಲ್ಲ. ಪಾಠದ ಮೇಲೆ "ಆಫ್‌ಲೈನ್ ಉಳಿಸಿ" ಒತ್ತಿ.',
      collections: 'ಶಿಕ್ಷಕರ ಪಾಠ ಗುಚ್ಛಗಳು',
    },
    actions: {
      openLesson: 'ಪಾಠ ತೆರೆಯಿರಿ',
      saveOffline: 'ಆಫ್‌ಲೈನ್ ಉಳಿಸಿ',
      savedOffline: 'ಉಳಿಸಲಾಗಿದೆ',
      downloadHtml: 'ಡೌನ್‌ಲೋಡ್ (<30 KB)',
      qrCard: 'QR ಕಾರ್ಡ್',
      listen: 'ಕೇಳಿ',
      stopListening: 'ನಿಲ್ಲಿಸಿ',
      uploadLesson: 'ಪಾಠ ಸೇರಿಸಿ',
      askDoubt: 'ಪ್ರಶ್ನೆ ಕೇಳಿ',
      shareTip: 'ಶಿಕ್ಷಕರ ಸಲಹೆ',
      report: 'ವರದಿ',
      account: 'ಖಾತೆ',
      clearFilters: 'ಫಿಲ್ಟರ್ ತೆರವು',
      selfCheckQuiz: 'ಸ್ವಯಂ ಪರೀಕ್ಷೆ',
    },
    activities: {
      title: 'ಕಲಿಕಾ ಚಟುವಟಿಕೆಗಳು',
      subtitle: 'ಪದ ಮತ್ತು ಸಂಖ್ಯೆಗಳನ್ನು ಟ್ಯಾಪ್ ಮಾಡಿ ಕಲಿಯಿರಿ — ನಕ್ಷತ್ರ ಗಳಿಸಿ!',
      matchTab: 'ಜೋಡಿಸಿ ಕಲಿಯಿರಿ',
      mathTab: 'ಗಣಿತ ಪ್ರಯೋಗಾಲಯ',
      matchInstruction: '1. ಎಡಭಾಗದ ಚಿತ್ರ ಒತ್ತಿ (ಅಥವಾ ಕೇಳಿ). 2. ಬಲಭಾಗದ ಸರಿಯಾದ ಪದ ಒತ್ತಿ.',
      listenWord: 'ಕೇಳಿ',
      matchedGreat: 'ಅದ್ಭುತ! +2 ನಕ್ಷತ್ರಗಳು',
      tryAgainHint: 'ಮತ್ತೊಮ್ಮೆ ಪ್ರಯತ್ನಿಸಿ! ಪದವನ್ನು ಗಮನಿಸಿ.',
      nextRound: 'ಮುಂದಿನ ಆಟ',
      mathInstruction: 'ಚೌಕಗಳನ್ನು ಎಣಿಸಿ ಅಥವಾ ಸಂಖ್ಯಾರೇಖೆಯ ಮೇಲೆ ಜಿಗಿದು ಉತ್ತರ ಒತ್ತಿ!',
      showVisualHint: 'ಚಿತ್ರ ಸುಳಿವು ತೋರಿಸಿ',
      hideVisualHint: 'ಸುಳಿವು ಮುಚ್ಚಿ',
      correctAnswer: 'ಸರಿಯಾದ ಉತ್ತರ! +3 ನಕ್ಷತ್ರಗಳು',
      tryAnotherNumber: 'ಮತ್ತೆ ಎಣಿಸಿ! "ಚಿತ್ರ ಸುಳಿವು ತೋರಿಸಿ" ಒತ್ತಿ.',
      nextProblem: 'ಮುಂದಿನ ಲೆಕ್ಕ',
    },
  },
  hi: {
    langName: 'हिन्दी',
    shortCode: 'हि',
    speechLocale: 'hi-IN',
    status: {
      synced: 'सिंक है',
      offline: 'ऑफ़लाइन मोड',
      lightMode: 'दिन',
      darkMode: 'रात',
    },
    roles: {
      label: 'भूमिका',
      student: 'विद्यार्थी',
      teacher: 'शिक्षक',
      schoolAdmin: 'प्रधानाध्यापक',
      educationOfficer: 'शिक्षा अधिकारी',
    },
    nav: {
      learn: 'पढ़ें',
      activities: 'गतिविधि',
      vault: 'ऑफ़लाइन',
      qa: 'सवाल-जवाब',
      upload: 'अपलोड',
      admin: 'प्रशासन',
    },
    gamification: {
      starsEarned: 'अर्जित सितारे',
      dayStreak: 'दिन की लय',
      continueLearning: 'पढ़ाई जारी रखें',
      resumeLesson: 'पाठ जारी रखें',
      startFirstLesson: 'शुरू करने के लिए नीचे से पाठ चुनें!',
    },
    hero: {
      title: 'ऑफ़लाइन सीखें, खेलें और पढ़ें',
      subtitle: 'कक्षा 1 से 5 के प्राथमिक पाठ हिन्दी, कन्नड़ और अंग्रेज़ी में।',
      searchPlaceholder: 'गिनती, पौधे, कहानी, वर्णमाला खोजें...',
      chooseClass: 'अपनी कक्षा चुनें',
      chooseSubject: 'विषय चुनें',
      allClasses: 'सभी (1–5)',
      allSubjects: 'सभी विषय',
      allLanguages: 'सभी भाषाएँ',
      smallestBadge: 'छोटी फ़ाइल (<100 KB)',
    },
    classes: {
      'Class 1': 'कक्षा 1',
      'Class 2': 'कक्षा 2',
      'Class 3': 'कक्षा 3',
      'Class 4': 'कक्षा 4',
      'Class 5': 'कक्षा 5',
    },
    subjects: {
      Mathematics: 'गणित',
      EVS: 'पर्यावरण अध्ययन',
      English: 'अंग्रेज़ी',
      Kannada: 'कन्नड़',
      Hindi: 'हिन्दी',
    },
    sections: {
      lessonsList: 'प्राथमिक पाठ',
      offlineVaultTitle: 'मेरा ऑफ़लाइन संग्रह',
      offlineVaultSubtitle: 'फ़ोन में सहेजे गए पाठ — बिना इंटरनेट कभी भी पढ़ें।',
      offlineEmpty: 'अभी कोई पाठ ऑफ़लाइन सहेजा नहीं गया है। किसी भी पाठ पर "ऑफ़लाइन सहेजें" दबाएँ।',
      collections: 'शिक्षक अध्ययन पैक',
    },
    actions: {
      openLesson: 'पाठ खोलें',
      saveOffline: 'ऑफ़लाइन सहेजें',
      savedOffline: 'सहेजा गया',
      downloadHtml: 'डाउनलोड (<30 KB)',
      qrCard: 'QR कार्ड',
      listen: 'सुनें',
      stopListening: 'रोकें',
      uploadLesson: 'पाठ जोड़ें',
      askDoubt: 'सवाल पूछें',
      shareTip: 'शिक्षक सुझाव',
      report: 'रिपोर्ट',
      account: 'खाता',
      clearFilters: 'फ़िल्टर हटाएँ',
      selfCheckQuiz: 'स्व-जाँच प्रश्नोत्तरी',
    },
    activities: {
      title: 'रोचक शिक्षण गतिविधियाँ',
      subtitle: 'छूकर शब्द और गिनती सीखें — ऑफ़लाइन सितारे जीतें!',
      matchTab: 'शब्द मिलान',
      mathTab: 'दृश्य गणित लैब',
      matchInstruction: '1. बाईं ओर चित्र छुएँ (या सुनें)। 2. दाईं ओर सही शब्द छुएँ।',
      listenWord: 'सुनें',
      matchedGreat: 'शाबाश! +2 सितारे',
      tryAgainHint: 'फिर से कोशिश करें! ध्यान से सुनें।',
      nextRound: 'अगला सेट',
      mathInstruction: 'ब्लॉक गिनें या संख्या रेखा पर कूदें और सही उत्तर छुएँ!',
      showVisualHint: 'चित्र संकेत देखें',
      hideVisualHint: 'संकेत छुपाएँ',
      correctAnswer: 'बहुत बढ़िया! +3 सितारे',
      tryAnotherNumber: 'दोबारा गिनें! "चित्र संकेत देखें" दबाएँ।',
      nextProblem: 'अगला सवाल',
    },
  },
};

export const LANGUAGE_LABELS: Record<LanguageCode, string> = {
  en: 'English',
  kn: 'ಕನ್ನಡ',
  hi: 'हिन्दी',
};
