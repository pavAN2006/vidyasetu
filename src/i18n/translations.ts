import { ContentLanguage, GradeLevel, SubjectType, UiLanguage, UserRole } from '../types.ts';

export interface UiTranslation {
  header: {
    brand: string;
    subtitle: string;
    offlineMode: string;
    syncedMode: string;
    languageLabel: string;
    toggleTheme: string;
  };
  demoStrip: {
    label: string;
    roles: Record<UserRole, string>;
    mobileRoles: Record<UserRole, [string, string?]>;
  };
  bottomNav: {
    learn: string;
    activities: string;
    vault: string;
    qa: string;
  };
  home: {
    eyebrow: string;
    title: string;
    subtitle: string;
    starsSuffix: string;
    streakSuffix: string;
    continueEyebrow: string;
    continueButton: string;
    chooseClass: string;
    classes: Record<GradeLevel, string>;
    filterTitle: string;
    filterAll: string;
    filterSmallest: string;
    exploreSubjects: string;
    subjects: Record<SubjectType, { name: string; count: string }>;
  };
  lessonList: {
    backToLearn: string;
    sampleLessonsSuffix: string;
    allClassesLabel: string;
    title: string;
    subtitle: string;
    openLesson: string;
    teacherPick: string;
    emptyState: string;
    resetFilter: string;
  };
  reader: {
    closeReader: string;
    savedCopyTag: string;
    onlineCopyTag: string;
    listen: string;
    stop: string;
    saveOffline: string;
    savedOffline: string;
    downloadHtml: string;
    printQrCard: string;
    audioCaption: string;
    quizTitle: string;
    questionOf: string;
    helperTap: string;
    tryAgainPrompt: string;
    earnedTitle: string;
    backToLearnBtn: string;
  };
  activities: {
    hubEyebrowPrefix: string;
    hubTitle: string;
    hubSubtitle: string;
    startBtn: string;
    tapMatchCardTitle: string;
    tapMatchCardDesc: string;
    mathLabCardTitle: string;
    mathLabCardDesc: string;
    backToActivities: string;
    wordGameEyebrowPrefix: string;
    tapMatchTitle: string;
    tapMatchSubtitle: string;
    matchedOf: string;
    picturesCol: string;
    wordsCol: string;
    listenBtn: string;
    stopBtn: string;
    initialBanner: string;
    selectedBannerSuffix: string;
    wrongBannerPrefix: string;
    wrongHintSuffix: string;
    tryAgainBtn: string;
    starBannerPrefix: string;
    meansLabel: string;
    moreActivitiesBtn: string;
    playAgainBtn: string;
    mathEyebrowPrefix: string;
    mathTitle: string;
    mathSubtitle: string;
    chooseAnswerLabel: string;
    showHintBtn: string;
    hideHintBtn: string;
    hintTitle: string;
    hintBody: string;
    mathWrongFeedback: string;
    mathSuccessTitle: string;
    mathSuccessBody: string;
  };
  vault: {
    eyebrow: string;
    title: string;
    subtitle: string;
    bannerSaved: string;
    bannerSizeSuffix: string;
    openSaved: string;
    removeSaved: string;
    emptyTitle: string;
    emptyBody: string;
  };
  qa: {
    eyebrow: string;
    title: string;
    subtitle: string;
    offlineNotice: string;
    syncedNotice: string;
    statusAnswered: string;
    statusWaiting: string;
    statusQueued: string;
    yourQuestionHeading: string;
    placeholder: string;
    saveQuestion: string;
    teacherAnswerLabel: string;
  };
  teacher: {
    eyebrow: string;
    title: string;
    subtitle: string;
    steps: [string, string, string];
    gradeLabel: string;
    subjectLabel: string;
    titleLabel: string;
    languageLabel: string;
    nextStep: string;
    backStep: string;
    fileLimitText: string;
    safeBadge: string;
    replaceFile: string;
    fileTooLargeError: string;
    activityTypeLabel: string;
    activityTypes: {
      counting: string;
      match: string;
      reading: string;
    };
    promptLabel: string;
    correctAnswerLabel: string;
    previewEyebrow: string;
    offlineSubmitNotice: string;
    syncedSubmitNotice: string;
    submitUpload: string;
    confirmQueuedTitle: string;
    confirmSyncedTitle: string;
    confirmQueuedBadge: string;
    confirmSyncedBadge: string;
    startAnother: string;
  };
  admin: {
    eyebrow: string;
    title: string;
    subtitle: string;
    pendingLabel: string;
    showingQueueLabel: string;
    teacherPick: string;
    approve: string;
    reject: string;
    approvalQueued: string;
    rejectionQueued: string;
    footerNote: string;
    emptyQueue: string;
  };
  officer: {
    eyebrow: string;
    title: string;
    subtitle: string;
    kpiLearners: string;
    kpiCompletion: string;
    kpiSchools: string;
    completionTitle: string;
    completionSub: string;
    languageUsageTitle: string;
    languageUsageSub: string;
    footerNote: string;
  };
  qr: {
    backToLesson: string;
    printCard: string;
    eyebrow: string;
    instruction: string;
    caption: string;
  };
  contentLanguages: Record<ContentLanguage, string>;
}

export const TRANSLATIONS: Record<UiLanguage, UiTranslation> = {
  en: {
    header: {
      brand: 'VidyaSetu',
      subtitle: '/ DIGITAL CLASSROOM',
      offlineMode: '• Offline Mode',
      syncedMode: '• Synced',
      languageLabel: 'LANGUAGE',
      toggleTheme: 'Toggle theme',
    },
    demoStrip: {
      label: 'DEMO VIEW',
      roles: {
        student: 'Student',
        teacher: 'Teacher',
        school_admin: 'School Admin',
        education_officer: 'Education Officer',
      },
      mobileRoles: {
        student: ['Student'],
        teacher: ['Teacher'],
        school_admin: ['School', 'Admin'],
        education_officer: ['Education', 'Officer'],
      },
    },
    bottomNav: {
      learn: 'Learn',
      activities: 'Activities',
      vault: 'Offline Vault',
      qa: 'Q&A',
    },
    home: {
      eyebrow: 'YOUR LEARNING SPACE',
      title: 'Ready to learn?',
      subtitle: 'Choose a class and explore a lesson.',
      starsSuffix: 'stars',
      streakSuffix: '-day streak',
      continueEyebrow: 'CONTINUE LEARNING',
      continueButton: 'Keep learning',
      chooseClass: 'Choose your class',
      classes: {
        'Class 1': 'Class 1',
        'Class 2': 'Class 2',
        'Class 3': 'Class 3',
        'Class 4': 'Class 4',
        'Class 5': 'Class 5',
      },
      filterTitle: 'Lesson language & size',
      filterAll: 'All',
      filterSmallest: 'Smallest (<100 KB)',
      exploreSubjects: 'Explore subjects',
      subjects: {
        Mathematics: { name: 'Mathematics', count: '18 lessons' },
        EVS: { name: 'EVS', count: '12 lessons' },
        English: { name: 'English', count: '16 lessons' },
        Kannada: { name: 'ಕನ್ನಡ', count: '14 lessons' },
        Hindi: { name: 'ಹಿಂದಿ', count: '10 lessons' },
      },
    },
    lessonList: {
      backToLearn: 'Learn',
      sampleLessonsSuffix: 'SAMPLE LESSONS',
      allClassesLabel: 'ALL CLASSES',
      title: 'Find a lesson',
      subtitle: 'Choose a small lesson to open, listen to or save.',
      openLesson: 'Open lesson',
      teacherPick: 'Teacher Pick',
      emptyState: 'No lessons match this filter yet.',
      resetFilter: 'Show all lessons',
    },
    reader: {
      closeReader: 'Close reader',
      savedCopyTag: 'SAVED COPY',
      onlineCopyTag: 'LOCAL PACK',
      listen: 'Listen',
      stop: 'Stop',
      saveOffline: 'Save offline',
      savedOffline: 'Saved offline',
      downloadHtml: 'HTML <30 KB',
      printQrCard: 'Print QR card',
      audioCaption: 'Audio needs an installed voice.',
      quizTitle: 'Self-check quiz',
      questionOf: 'of',
      helperTap: 'Tap one answer. You can try again.',
      tryAgainPrompt: 'Not quite. Look back at the picture and try another answer.',
      earnedTitle: 'One star earned!',
      backToLearnBtn: 'Back to Learn',
    },
    activities: {
      hubEyebrowPrefix: 'PRACTICE',
      hubTitle: 'Learn by doing',
      hubSubtitle: 'Two quick games. No downloads needed.',
      startBtn: 'Start',
      tapMatchCardTitle: 'Tap to match',
      tapMatchCardDesc: 'Find the word for each fruit.',
      mathLabCardTitle: 'Visual math lab',
      mathLabCardDesc: 'Count mangoes and pick a number.',
      backToActivities: 'Activities',
      wordGameEyebrowPrefix: 'WORD GAME',
      tapMatchTitle: 'Tap to match',
      tapMatchSubtitle: 'Tap a picture, then tap its Kannada word.',
      matchedOf: 'of 3 matched',
      picturesCol: 'PICTURES',
      wordsCol: 'WORDS · ಕನ್ನಡ',
      listenBtn: 'Listen',
      stopBtn: 'Stop',
      initialBanner: 'Listen to any picture before you choose.',
      selectedBannerSuffix: 'selected — Now tap the Kannada word for',
      wrongBannerPrefix: 'Not quite — Look for the word for',
      wrongHintSuffix: 'Try the',
      tryAgainBtn: 'Try again',
      starBannerPrefix: 'You earned a star!',
      meansLabel: 'means',
      moreActivitiesBtn: 'More activities',
      playAgainBtn: 'Play again',
      mathEyebrowPrefix: 'MATH LAB',
      mathTitle: 'How many mangoes?',
      mathSubtitle: 'Count the mangoes. Tap the right number.',
      chooseAnswerLabel: 'CHOOSE YOUR ANSWER',
      showHintBtn: 'Show visual hint',
      hideHintBtn: 'Hide visual hint',
      hintTitle: 'Count one at a time',
      hintBody: 'Point to each mango as you count: 1, 2, 3, 4, 5.',
      mathWrongFeedback: 'Not quite — try tapping each mango to count 1 to 5.',
      mathSuccessTitle: 'You earned a star!',
      mathSuccessBody: 'There are five mangoes. You counted each one once.',
    },
    vault: {
      eyebrow: 'ON THIS DEVICE',
      title: 'Offline vault',
      subtitle: 'Saved lessons work without mobile data.',
      bannerSaved: 'saved lessons',
      bannerSizeSuffix: 'on this device',
      openSaved: 'Open saved lesson',
      removeSaved: 'Remove',
      emptyTitle: 'No saved lessons yet',
      emptyBody: 'Open any lesson and tap Save offline to read without mobile data.',
    },
    qa: {
      eyebrow: 'CLASSROOM HELP',
      title: 'Ask a question',
      subtitle: 'Questions are shared only with your class and teacher.',
      offlineNotice: 'Offline mode · New questions wait for school Wi-Fi.',
      syncedNotice: 'Synced · New questions are sent to your teacher.',
      statusAnswered: 'Teacher answered',
      statusWaiting: 'Waiting for reply',
      statusQueued: 'Queued offline',
      yourQuestionHeading: 'Your question',
      placeholder: 'What would you like to ask?',
      saveQuestion: 'Save question',
      teacherAnswerLabel: 'Teacher reply',
    },
    teacher: {
      eyebrow: 'TEACHER WORKSPACE',
      title: 'Upload a lesson',
      subtitle: 'Create a small lesson for your classroom.',
      steps: [
        '01 Curriculum & Language',
        '02 File & Activity Content',
        '03 Auto-SVG Preview & Submit',
      ],
      gradeLabel: 'Grade',
      subjectLabel: 'Subject',
      titleLabel: 'Lesson title',
      languageLabel: 'Lesson language',
      nextStep: 'Next step',
      backStep: 'Back',
      fileLimitText: 'Limit: less than 5 MB',
      safeBadge: '2G/3G Safe',
      replaceFile: 'Replace file',
      fileTooLargeError: 'File exceeds 5 MB limit. Please select a lighter file under 5 MB.',
      activityTypeLabel: 'Activity type',
      activityTypes: {
        counting: 'Visual counting',
        match: 'Tap to match',
        reading: 'Reading lesson',
      },
      promptLabel: 'Prompt',
      correctAnswerLabel: 'Correct answer',
      previewEyebrow: 'AUTO-SVG PREVIEW',
      offlineSubmitNotice: 'Offline now. Submit queues this upload for review after sync.',
      syncedSubmitNotice: 'Connected. Submit sends this lesson to School Admin review.',
      submitUpload: 'Submit upload',
      confirmQueuedTitle: 'Upload queued — Your draft is safe on this device.',
      confirmSyncedTitle: 'Upload sent — Waiting for School Admin review.',
      confirmQueuedBadge: 'Waiting for school Wi-Fi',
      confirmSyncedBadge: 'Sent for review',
      startAnother: 'Start another upload',
    },
    admin: {
      eyebrow: 'SCHOOL ADMIN / REVIEW',
      title: 'Pending uploads',
      subtitle: 'Review teacher lessons before students see them.',
      pendingLabel: 'pending',
      showingQueueLabel: 'Showing last synced queue',
      teacherPick: 'Teacher Pick',
      approve: 'Approve',
      reject: 'Reject',
      approvalQueued: 'Approval queued',
      rejectionQueued: 'Rejection queued',
      footerNote: 'Reviews are queued offline and sent when the school reconnects.',
      emptyQueue: 'All uploads have been reviewed.',
    },
    officer: {
      eyebrow: 'EDUCATION OFFICER / CLUSTER VIEW',
      title: 'Learning overview',
      subtitle: 'Activity and language trends across 12 schools.',
      kpiLearners: 'Active learners',
      kpiCompletion: 'Completion',
      kpiSchools: 'Schools synced',
      completionTitle: 'Activity completion',
      completionSub: 'Completed activities ÷ started activities',
      languageUsageTitle: 'Lesson language usage',
      languageUsageSub: 'Share of lessons opened',
      footerNote: 'Fixture data 1–7 July · Synced today, 09:20 IST',
    },
    qr: {
      backToLesson: 'Back to lesson',
      printCard: 'Print card',
      eyebrow: 'VIDYASETU / CLASSROOM NOTICEBOARD',
      instruction: 'Scan on School Wi-Fi — No Mobile Data Needed',
      caption: "Demo address · Requires the school's local lesson server.",
    },
    contentLanguages: {
      en: 'English',
      kn: 'ಕನ್ನಡ',
      hi: 'हिन्दी',
    },
  },
  kn: {
    header: {
      brand: 'VidyaSetu',
      subtitle: '/ ಡಿಜಿಟಲ್ ತರಗತಿ',
      offlineMode: '• ಆಫ್‌ಲೈನ್ ಮೋಡ್',
      syncedMode: '• ಸಿಂಕ್ ಆಗಿದೆ',
      languageLabel: 'ಭಾಷೆ',
      toggleTheme: 'ಥೀಮ್ ಬದಲಿಸಿ',
    },
    demoStrip: {
      label: 'ಡೆಮೊ ನೋಟ',
      roles: {
        student: 'ವಿದ್ಯಾರ್ಥಿ',
        teacher: 'ಶಿಕ್ಷಕರು',
        school_admin: 'ಶಾಲಾ ಅಡ್ಮಿನ್',
        education_officer: 'ಶಿಕ್ಷಣಾಧಿಕಾರಿ',
      },
      mobileRoles: {
        student: ['ವಿದ್ಯಾರ್ಥಿ'],
        teacher: ['ಶಿಕ್ಷಕರು'],
        school_admin: ['ಶಾಲಾ', 'ಅಡ್ಮಿನ್'],
        education_officer: ['ಶಿಕ್ಷಣ', 'ಅಧಿಕಾರಿ'],
      },
    },
    bottomNav: {
      learn: 'ಕಲಿಕೆ',
      activities: 'ಚಟುವಟಿಕೆ',
      vault: 'ಉಳಿಸಿದ್ದು',
      qa: 'ಪ್ರಶ್ನೆಗಳು',
    },
    home: {
      eyebrow: 'ನಿಮ್ಮ ಕಲಿಕಾ ಸ್ಥಳ',
      title: 'ಕಲಿಯಲು ಸಿದ್ಧವೇ?',
      subtitle: 'ತರಗತಿಯನ್ನು ಆರಿಸಿ, ಪಾಠವನ್ನು ನೋಡಿ.',
      starsSuffix: 'ನಕ್ಷತ್ರಗಳು',
      streakSuffix: 'ದಿನಗಳ ಸರಣಿ',
      continueEyebrow: 'ಕಲಿಕೆಯನ್ನು ಮುಂದುವರಿಸಿ',
      continueButton: 'ಪಾಠ ತೆರೆಯಿರಿ',
      chooseClass: 'ತರಗತಿ ಆರಿಸಿ',
      classes: {
        'Class 1': 'ತರಗತಿ 1',
        'Class 2': 'ತರಗತಿ 2',
        'Class 3': 'ತರಗತಿ 3',
        'Class 4': 'ತರಗತಿ 4',
        'Class 5': 'ತರಗತಿ 5',
      },
      filterTitle: 'ಪಾಠದ ಭಾಷೆ ಮತ್ತು ಗಾತ್ರ',
      filterAll: 'ಎಲ್ಲಾ',
      filterSmallest: 'ಚಿಕ್ಕದು (<100 KB)',
      exploreSubjects: 'ವಿಷಯಗಳನ್ನು ನೋಡಿ',
      subjects: {
        Mathematics: { name: 'ಗಣಿತ', count: '18 ಪಾಠಗಳು' },
        EVS: { name: 'ಪರಿಸರ ಅಧ್ಯಯನ', count: '12 ಪಾಠಗಳು' },
        English: { name: 'ಇಂಗ್ಲಿಷ್', count: '16 ಪಾಠಗಳು' },
        Kannada: { name: 'ಕನ್ನಡ', count: '14 ಪಾಠಗಳು' },
        Hindi: { name: 'ಹಿಂದಿ', count: '10 ಪಾಠಗಳು' },
      },
    },
    lessonList: {
      backToLearn: 'ಕಲಿಕೆ',
      sampleLessonsSuffix: 'ಮಾದರಿ ಪಾಠಗಳು',
      allClassesLabel: 'ಎಲ್ಲಾ ತರಗತಿಗಳು',
      title: 'ಪಾಠವನ್ನು ಹುಡುಕಿ',
      subtitle: 'ತೆರೆಯಲು, ಕೇಳಲು ಅಥವಾ ಉಳಿಸಲು ಚಿಕ್ಕ ಪಾಠವನ್ನು ಆರಿಸಿ.',
      openLesson: 'ಪಾಠ ತೆರೆಯಿರಿ',
      teacherPick: 'ಶಿಕ್ಷಕರ ಆಯ್ಕೆ',
      emptyState: 'ಈ ಆಯ್ಕೆಗೆ ಪಾಠಗಳು ಕಂಡುಬಂದಿಲ್ಲ.',
      resetFilter: 'ಎಲ್ಲಾ ಪಾಠ ತೋರಿಸಿ',
    },
    reader: {
      closeReader: 'ಪಾಠ ಮುಚ್ಚಿ',
      savedCopyTag: 'ಉಳಿಸಿದ ಪ್ರತಿ',
      onlineCopyTag: 'ಸ್ಥಳೀಯ ಪ್ಯಾಕ್',
      listen: 'ಕೇಳಿ',
      stop: 'ನಿಲ್ಲಿಸಿ',
      saveOffline: 'ಆಫ್‌ಲೈನ್ ಉಳಿಸಿ',
      savedOffline: 'ಉಳಿಸಲಾಗಿದೆ',
      downloadHtml: 'HTML <30 KB',
      printQrCard: 'QR ಕಾರ್ಡ್ ಮುದ್ರಿಸಿ',
      audioCaption: 'ಧ್ವನಿಗಾಗಿ ಸಾಧನದಲ್ಲಿ ವಾಯ್ಸ್ ಇರಬೇಕು.',
      quizTitle: 'ಚಿಕ್ಕ ರಸಪ್ರಶ್ನೆ',
      questionOf: 'ರಲ್ಲಿ',
      helperTap: 'ಒಂದು ಉತ್ತರವನ್ನು ಟ್ಯಾಪ್ ಮಾಡಿ. ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಬಹುದು.',
      tryAgainPrompt: 'ಸರಿಯಾಗಿಲ್ಲ. ಚಿತ್ರವನ್ನು ನೋಡಿ ಬೇರೆ ಉತ್ತರ ಪ್ರಯತ್ನಿಸಿ.',
      earnedTitle: 'ಒಂದು ನಕ್ಷತ್ರ ಲಭಿಸಿದೆ!',
      backToLearnBtn: 'ಕಲಿಕೆಗೆ ಹಿಂತಿರುಗಿ',
    },
    activities: {
      hubEyebrowPrefix: 'ಅಭ್ಯಾಸ',
      hubTitle: 'ಮಾಡಿ ಕಲಿಯಿರಿ',
      hubSubtitle: 'ಎರಡು ಚಿಕ್ಕ ಆಟಗಳು. ಡೌನ್‌ಲೋಡ್ ಬೇಕಿಲ್ಲ.',
      startBtn: 'ಪ್ರಾರಂಭಿಸಿ',
      tapMatchCardTitle: 'ಜೋಡಿಸಿ ಆಟ',
      tapMatchCardDesc: 'ಪ್ರತಿ ಹಣ್ಣಿಗೆ ಸರಿಯಾದ ಪದವನ್ನು ಹುಡುಕಿ.',
      mathLabCardTitle: 'ದೃಶ್ಯ ಗಣಿತ ಲ್ಯಾಬ್',
      mathLabCardDesc: 'ಮಾವಿನ ಹಣ್ಣು ಎಣಿಸಿ ಸಂಖ್ಯೆ ಆರಿಸಿ.',
      backToActivities: 'ಚಟುವಟಿಕೆ',
      wordGameEyebrowPrefix: 'ಪದ ಆಟ',
      tapMatchTitle: 'ಜೋಡಿಸಿ ಆಟ',
      tapMatchSubtitle: 'ಚಿತ್ರವನ್ನು ಟ್ಯಾಪ್ ಮಾಡಿ, ನಂತರ ಅದರ ಕನ್ನಡ ಪದ ಟ್ಯಾಪ್ ಮಾಡಿ.',
      matchedOf: '/ 3 ಜೋಡಿಸಲಾಗಿದೆ',
      picturesCol: 'ಚಿತ್ರಗಳು',
      wordsCol: 'ಪದಗಳು · ಕನ್ನಡ',
      listenBtn: 'ಕೇಳಿ',
      stopBtn: 'ನಿಲ್ಲಿಸಿ',
      initialBanner: 'ಆಯ್ಕೆ ಮಾಡುವ ಮೊದಲು ಯಾವುದೇ ಚಿತ್ರವನ್ನು ಕೇಳಿ.',
      selectedBannerSuffix: 'ಆಯ್ಕೆಯಾಗಿದೆ — ಈಗ ಕನ್ನಡ ಪದ ಟ್ಯಾಪ್ ಮಾಡಿ:',
      wrongBannerPrefix: 'ಸರಿಯಾಗಿಲ್ಲ — ಈ ಪದ ಹುಡುಕಿ:',
      wrongHintSuffix: 'ಪ್ರಯತ್ನಿಸಿ:',
      tryAgainBtn: 'ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ',
      starBannerPrefix: 'ನೀವು ನಕ್ಷತ್ರ ಗೆದ್ದಿದ್ದೀರಿ!',
      meansLabel: 'ಎಂದರೆ',
      moreActivitiesBtn: 'ಇನ್ನಷ್ಟು ಚಟುವಟಿಕೆಗಳು',
      playAgainBtn: 'ಮತ್ತೆ ಆಡಿ',
      mathEyebrowPrefix: 'ಗಣಿತ ಲ್ಯಾಬ್',
      mathTitle: 'ಎಷ್ಟು ಮಾವಿನ ಹಣ್ಣುಗಳಿವೆ?',
      mathSubtitle: 'ಮಾವಿನ ಹಣ್ಣುಗಳನ್ನು ಎಣಿಸಿ, ಸರಿಯಾದ ಸಂಖ್ಯೆಯನ್ನು ಟ್ಯಾಪ್ ಮಾಡಿ.',
      chooseAnswerLabel: 'ನಿಮ್ಮ ಉತ್ತರವನ್ನು ಆರಿಸಿ',
      showHintBtn: 'ದೃಶ್ಯ ಸುಳಿವು ತೋರಿಸಿ',
      hideHintBtn: 'ಸುಳಿವು ಮರೆಮಾಡಿ',
      hintTitle: 'ಒಂದೊಂದಾಗಿ ಎಣಿಸಿ',
      hintBody: 'ಪ್ರತಿ ಹಣ್ಣನ್ನು ತೋರಿಸುತ್ತಾ ಎಣಿಸಿ: 1, 2, 3, 4, 5.',
      mathWrongFeedback: 'ಸರಿಯಾಗಿಲ್ಲ — 1 ರಿಂದ 5 ರವರೆಗೆ ಒಂದೊಂದಾಗಿ ಎಣಿಸಿ.',
      mathSuccessTitle: 'ನೀವು ನಕ್ಷತ್ರ ಗೆದ್ದಿದ್ದೀರಿ!',
      mathSuccessBody: 'ಇಲ್ಲಿ ಐದು ಮಾವಿನ ಹಣ್ಣುಗಳಿವೆ. ನೀವು ಪ್ರತಿಯೊಂದನ್ನು ಒಮ್ಮೆ ಎಣಿಸಿದ್ದೀರಿ.',
    },
    vault: {
      eyebrow: 'ಈ ಸಾಧನದಲ್ಲಿ',
      title: 'ಆಫ್‌ಲೈನ್ ವಾಲ್ಟ್',
      subtitle: 'ಉಳಿಸಿದ ಪಾಠಗಳು ಮೊಬೈಲ್ ಡೇಟಾ ಇಲ್ಲದೆ ಕೆಲಸ ಮಾಡುತ್ತವೆ.',
      bannerSaved: 'ಉಳಿಸಿದ ಪಾಠಗಳು',
      bannerSizeSuffix: 'ಈ ಸಾಧನದಲ್ಲಿ',
      openSaved: 'ಉಳಿಸಿದ ಪಾಠ ತೆರೆಯಿರಿ',
      removeSaved: 'ತೆಗೆಯಿರಿ',
      emptyTitle: 'ಇನ್ನೂ ಉಳಿಸಿದ ಪಾಠಗಳಿಲ್ಲ',
      emptyBody: 'ಡೇಟಾ ಇಲ್ಲದೆ ಓದಲು ಯಾವುದೇ ಪಾಠದಲ್ಲಿ "ಆಫ್‌ಲೈನ್ ಉಳಿಸಿ" ಒತ್ತಿರಿ.',
    },
    qa: {
      eyebrow: 'ತರಗತಿ ಸಹಾಯ',
      title: 'ಪ್ರಶ್ನೆ ಕೇಳಿ',
      subtitle: 'ಪ್ರಶ್ನೆಗಳನ್ನು ನಿಮ್ಮ ತರಗತಿ ಮತ್ತು ಶಿಕ್ಷಕರೊಂದಿಗೆ ಮಾತ್ರ ಹಂಚಿಕೊಳ್ಳಲಾಗುತ್ತದೆ.',
      offlineNotice: 'ಆಫ್‌ಲೈನ್ ಮೋಡ್ · ಹೊಸ ಪ್ರಶ್ನೆಗಳು ಶಾಲೆಯ Wi-Fi ಗಾಗಿ ಕಾಯುತ್ತವೆ.',
      syncedNotice: 'ಸಿಂಕ್ ಆಗಿದೆ · ಹೊಸ ಪ್ರಶ್ನೆಗಳನ್ನು ಶಿಕ್ಷಕರಿಗೆ ಕಳುಹಿಸಲಾಗಿದೆ.',
      statusAnswered: 'ಶಿಕ್ಷಕರು ಉತ್ತರಿಸಿದ್ದಾರೆ',
      statusWaiting: 'ಉತ್ತರಕ್ಕಾಗಿ ಕಾಯುತ್ತಿದೆ',
      statusQueued: 'ಆಫ್‌ಲೈನ್ ಸರತಿಯಲ್ಲಿದೆ',
      yourQuestionHeading: 'ನಿಮ್ಮ ಪ್ರಶ್ನೆ',
      placeholder: 'ನೀವು ಏನು ಕೇಳಲು ಬಯಸುತ್ತೀರಿ?',
      saveQuestion: 'ಪ್ರಶ್ನೆ ಉಳಿಸಿ',
      teacherAnswerLabel: 'ಶಿಕ್ಷಕರ ಉತ್ತರ',
    },
    teacher: {
      eyebrow: 'ಶಿಕ್ಷಕರ ಕಾರ್ಯಸ್ಥಳ',
      title: 'ಪಾಠ ಅಪ್‌ಲೋಡ್ ಮಾಡಿ',
      subtitle: 'ನಿಮ್ಮ ತರಗತಿಗಾಗಿ ಚಿಕ್ಕ ಪಾಠವನ್ನು ರಚಿಸಿ.',
      steps: ['01 ಪಠ್ಯಕ್ರಮ ಮತ್ತು ಭಾಷೆ', '02 ಫೈಲ್ ಮತ್ತು ಚಟುವಟಿಕೆ', '03 SVG ಪೂರ್ವವೀಕ್ಷಣೆ'],
      gradeLabel: 'ತರಗತಿ',
      subjectLabel: 'ವಿಷಯ',
      titleLabel: 'ಪಾಠದ ಶೀರ್ಷಿಕೆ',
      languageLabel: 'ಪಾಠದ ಭಾಷೆ',
      nextStep: 'ಮುಂದಿನ ಹಂತ',
      backStep: 'ಹಿಂದೆ',
      fileLimitText: 'ಮಿತಿ: 5 MB ಗಿಂತ ಕಡಿಮೆ',
      safeBadge: '2G/3G ಸುರಕ್ಷಿತ',
      replaceFile: 'ಫೈಲ್ ಬದಲಿಸಿ',
      fileTooLargeError: 'ಫೈಲ್ 5 MB ಗಿಂತ ದೊಡ್ಡದಾಗಿದೆ. 5 MB ಗಿಂತ ಚಿಕ್ಕ ಫೈಲ್ ಆಯ್ಕೆಮಾಡಿ.',
      activityTypeLabel: 'ಚಟುವಟಿಕೆ ವಿಧ',
      activityTypes: {
        counting: 'ದೃಶ್ಯ ಎಣಿಕೆ',
        match: 'ಜೋಡಿಸಿ ಆಟ',
        reading: 'ಓದುವ ಪಾಠ',
      },
      promptLabel: 'ಪ್ರಶ್ನೆ / ಸೂಚನೆ',
      correctAnswerLabel: 'ಸರಿ ಉತ್ತರ',
      previewEyebrow: 'ಸ್ವಯಂ-SVG ಪೂರ್ವವೀಕ್ಷಣೆ',
      offlineSubmitNotice: 'ಈಗ ಆಫ್‌ಲೈನ್. ಸಿಂಕ್ ಆದ ನಂತರ ಪರಿಶೀಲನೆಗೆ ಕಳುಹಿಸಲಾಗುತ್ತದೆ.',
      syncedSubmitNotice: 'ಸಂಪರ್ಕದಲ್ಲಿದೆ. ಶಾಲಾ ಅಡ್ಮಿನ್ ಪರಿಶೀಲನೆಗೆ ಕಳುಹಿಸಲಾಗುತ್ತದೆ.',
      submitUpload: 'ಅಪ್‌ಲೋಡ್ ಸಲ್ಲಿಸಿ',
      confirmQueuedTitle: 'ಅಪ್‌ಲೋಡ್ ಸರತಿಯಲ್ಲಿದೆ — ನಿಮ್ಮ ಕರಡು ಈ ಸಾಧನದಲ್ಲಿ ಸುರಕ್ಷಿತವಾಗಿದೆ.',
      confirmSyncedTitle: 'ಅಪ್‌ಲೋಡ್ ಕಳುಹಿಸಲಾಗಿದೆ — ಶಾಲಾ ಅಡ್ಮಿನ್ ಪರಿಶೀಲನೆಗೆ ಕಾಯುತ್ತಿದೆ.',
      confirmQueuedBadge: 'ಶಾಲೆಯ Wi-Fi ಗಾಗಿ ಕಾಯುತ್ತಿದೆ',
      confirmSyncedBadge: 'ಪರಿಶೀಲನೆಗೆ ಕಳುಹಿಸಲಾಗಿದೆ',
      startAnother: 'ಮತ್ತೊಂದು ಅಪ್‌ಲೋಡ್ ಪ್ರಾರಂಭಿಸಿ',
    },
    admin: {
      eyebrow: 'ಶಾಲಾ ಅಡ್ಮಿನ್ / ಪರಿಶೀಲನೆ',
      title: 'ಬಾಕಿ ಇರುವ ಅಪ್‌ಲೋಡ್‌ಗಳು',
      subtitle: 'ವಿದ್ಯಾರ್ಥಿಗಳು ನೋಡುವ ಮೊದಲು ಶಿಕ್ಷಕರ ಪಾಠಗಳನ್ನು ಪರಿಶೀಲಿಸಿ.',
      pendingLabel: 'ಬಾಕಿ ಇವೆ',
      showingQueueLabel: 'ಕೊನೆಯ ಸಿಂಕ್ ಸರತಿ ತೋರಿಸುತ್ತಿದೆ',
      teacherPick: 'ಶಿಕ್ಷಕರ ಆಯ್ಕೆ',
      approve: 'ಅನುಮೋದಿಸಿ',
      reject: 'ತಿರಸ್ಕರಿಸಿ',
      approvalQueued: 'ಅನುಮೋದನೆ ಸರತಿಯಲ್ಲಿದೆ',
      rejectionQueued: 'ತಿರಸ್ಕಾರ ಸರತಿಯಲ್ಲಿದೆ',
      footerNote: 'ಪರಿಶೀಲನೆಗಳು ಆಫ್‌ಲೈನ್‌ನಲ್ಲಿ ಸಂಗ್ರಹವಾಗಿ ಶಾಲೆ ಮರುಸಂಪರ್ಕಿಸಿದಾಗ ಕಳುಹಿಸಲ್ಪಡುತ್ತವೆ.',
      emptyQueue: 'ಎಲ್ಲಾ ಅಪ್‌ಲೋಡ್‌ಗಳನ್ನು ಪರಿಶೀಲಿಸಲಾಗಿದೆ.',
    },
    officer: {
      eyebrow: 'ಶಿಕ್ಷಣಾಧಿಕಾರಿ / ಕ್ಲಸ್ಟರ್ ನೋಟ',
      title: 'ಕಲಿಕಾ ಅವಲೋಕನ',
      subtitle: '12 ಶಾಲೆಗಳ ಚಟುವಟಿಕೆ ಮತ್ತು ಭಾಷಾ ಪ್ರವೃತ್ತಿಗಳು.',
      kpiLearners: 'ಸಕ್ರಿಯ ಕಲಿಕಾರ್ಥಿಗಳು',
      kpiCompletion: 'ಪೂರ್ಣಗೊಳಿಸುವಿಕೆ',
      kpiSchools: 'ಸಿಂಕ್ ಆದ ಶಾಲೆಗಳು',
      completionTitle: 'ಚಟುವಟಿಕೆ ಪೂರ್ಣಗೊಳಿಸುವಿಕೆ',
      completionSub: 'ಪೂರ್ಣಗೊಂಡ ಚಟುವಟಿಕೆಗಳು ÷ ಪ್ರಾರಂಭಿಸಿದವು',
      languageUsageTitle: 'ಪಾಠ ಭಾಷಾ ಬಳಕೆ',
      languageUsageSub: 'ತೆರೆದ ಪಾಠಗಳ ಪಾಲು',
      footerNote: 'ಮಾದರಿ ದತ್ತಾಂಶ 1–7 ಜುಲೈ · ಇಂದು 09:20 IST ಸಿಂಕ್',
    },
    qr: {
      backToLesson: 'ಪಾಠಕ್ಕೆ ಹಿಂತಿರುಗಿ',
      printCard: 'ಕಾರ್ಡ್ ಮುದ್ರಿಸಿ',
      eyebrow: 'ವಿದ್ಯಾಸೇತು / ತರಗತಿ ಸೂಚನಾ ಫಲಕ',
      instruction: 'ಶಾಲಾ Wi-Fi ನಲ್ಲಿ ಸ್ಕ್ಯಾನ್ ಮಾಡಿ — ಮೊಬೈಲ್ ಡೇಟಾ ಬೇಕಿಲ್ಲ',
      caption: 'ಡೆಮೊ ವಿಳಾಸ · ಶಾಲೆಯ ಸ್ಥಳೀಯ ಪಾಠ ಸರ್ವರ್ ಅಗತ್ಯವಿದೆ.',
    },
    contentLanguages: {
      en: 'English',
      kn: 'ಕನ್ನಡ',
      hi: 'हिन्दी',
    },
  },
  hi: {
    header: {
      brand: 'VidyaSetu',
      subtitle: '/ डिजिटल कक्षा',
      offlineMode: '• ऑफ़लाइन मोड',
      syncedMode: '• सिंक हो गया',
      languageLabel: 'भाषा',
      toggleTheme: 'थीम बदलें',
    },
    demoStrip: {
      label: 'डेमो दृश्य',
      roles: {
        student: 'छात्र',
        teacher: 'शिक्षक',
        school_admin: 'स्कूल एडमिन',
        education_officer: 'शिक्षा अधिकारी',
      },
      mobileRoles: {
        student: ['छात्र'],
        teacher: ['शिक्षक'],
        school_admin: ['स्कूल', 'एडमिन'],
        education_officer: ['शिक्षा', 'अधिकारी'],
      },
    },
    bottomNav: {
      learn: 'सीखें',
      activities: 'गतिविधियाँ',
      vault: 'ऑफ़लाइन',
      qa: 'सवाल',
    },
    home: {
      eyebrow: 'आपकी कक्षा',
      title: 'सीखने के लिए तैयार ?',
      subtitle: 'कक्षा चुनें और पाठ देखें।',
      starsSuffix: 'सितारे',
      streakSuffix: 'दिन की लड़ी',
      continueEyebrow: 'सीखना जारी रखें',
      continueButton: 'पाठ खोलें',
      chooseClass: 'अपनी कक्षा चुनें',
      classes: {
        'Class 1': 'कक्षा 1',
        'Class 2': 'कक्षा 2',
        'Class 3': 'कक्षा 3',
        'Class 4': 'कक्षा 4',
        'Class 5': 'कक्षा 5',
      },
      filterTitle: 'पाठ की भाषा और आकार',
      filterAll: 'सभी',
      filterSmallest: 'सबसे छोटा (<100 KB)',
      exploreSubjects: 'विषय देखें',
      subjects: {
        Mathematics: { name: 'गणित', count: '18 पाठ' },
        EVS: { name: 'पर्यावरण अध्ययन', count: '12 पाठ' },
        English: { name: 'अंग्रेज़ी', count: '16 पाठ' },
        Kannada: { name: 'कन्नड़', count: '14 पाठ' },
        Hindi: { name: 'हिन्दी', count: '10 पाठ' },
      },
    },
    lessonList: {
      backToLearn: 'सीखें',
      sampleLessonsSuffix: 'नमूना पाठ',
      allClassesLabel: 'सभी कक्षाएँ',
      title: 'पाठ खोजें',
      subtitle: 'खोलने, सुनने या सहेजने के लिए एक छोटा पाठ चुनें।',
      openLesson: 'पाठ खोलें',
      teacherPick: 'शिक्षक पसंद',
      emptyState: 'इस फ़िल्टर से कोई पाठ नहीं मिला।',
      resetFilter: 'सभी पाठ दिखाएँ',
    },
    reader: {
      closeReader: 'पाठ बंद करें',
      savedCopyTag: 'सहेजी प्रति',
      onlineCopyTag: 'स्थानीय पैक',
      listen: 'सुनें',
      stop: 'रोकें',
      saveOffline: 'ऑफ़लाइन सहेजें',
      savedOffline: 'सहेजा गया',
      downloadHtml: 'HTML <30 KB',
      printQrCard: 'QR कार्ड प्रिंट करें',
      audioCaption: 'ऑडियो के लिए डिवाइस में आवाज़ होनी चाहिए।',
      quizTitle: 'खुद जाँचें',
      questionOf: 'में से',
      helperTap: 'एक उत्तर टैप करें। आप फिर से कोशिश कर सकते हैं।',
      tryAgainPrompt: 'सही नहीं है। चित्र देखें और दूसरा उत्तर चुनें।',
      earnedTitle: 'एक सितारा मिला!',
      backToLearnBtn: 'सीखें पर लौटें',
    },
    activities: {
      hubEyebrowPrefix: 'अभ्यास',
      hubTitle: 'करके सीखें',
      hubSubtitle: 'दो छोटे खेल। डाउनलोड की ज़रूरत नहीं।',
      startBtn: 'शुरू करें',
      tapMatchCardTitle: 'मिलान खेल',
      tapMatchCardDesc: 'हर फल के लिए सही शब्द खोजें।',
      mathLabCardTitle: 'दृश्य गणित लैब',
      mathLabCardDesc: 'आम गिनें और सही संख्या चुनें।',
      backToActivities: 'गतिविधियाँ',
      wordGameEyebrowPrefix: 'शब्द खेल',
      tapMatchTitle: 'मिलान खेल',
      tapMatchSubtitle: 'पहले चित्र टैप करें, फिर उसका कन्नड़ शब्द चुनें।',
      matchedOf: '/ 3 मिलाए गए',
      picturesCol: 'चित्र',
      wordsCol: 'शब्द · ಕನ್ನಡ',
      listenBtn: 'सुनें',
      stopBtn: 'रोकें',
      initialBanner: 'चुनने से पहले किसी भी चित्र को सुनें।',
      selectedBannerSuffix: 'चुना गया — अब इसका कन्नड़ शब्द टैप करें:',
      wrongBannerPrefix: 'सही नहीं — इसके लिए शब्द खोजें:',
      wrongHintSuffix: 'कोशिश करें:',
      tryAgainBtn: 'फिर कोशिश करें',
      starBannerPrefix: 'आपको एक सितारा मिला!',
      meansLabel: 'का अर्थ है',
      moreActivitiesBtn: 'अधिक गतिविधियाँ',
      playAgainBtn: 'फिर से खेलें',
      mathEyebrowPrefix: 'गणित लैब',
      mathTitle: 'कितने आम हैं?',
      mathSubtitle: 'आम गिनें। सही संख्या पर टैप करें।',
      chooseAnswerLabel: 'अपना उत्तर चुनें',
      showHintBtn: 'दृश्य संकेत दिखाएँ',
      hideHintBtn: 'संकेत छुपाएँ',
      hintTitle: 'एक-एक करके गिनें',
      hintBody: 'गिनते समय हर आम पर उंगली रखें: 1, 2, 3, 4, 5।',
      mathWrongFeedback: 'सही नहीं — हर आम को 1 से 5 तक गिनकर देखें।',
      mathSuccessTitle: 'आपको एक सितारा मिला!',
      mathSuccessBody: 'यहाँ पाँच आम हैं। आपने हर एक को एक बार गिना।',
    },
    vault: {
      eyebrow: 'इस डिवाइस पर',
      title: 'ऑफ़लाइन वॉल्ट',
      subtitle: 'सहेजे गए पाठ बिना मोबाइल डेटा के काम करते हैं।',
      bannerSaved: 'सहेजे गए पाठ',
      bannerSizeSuffix: 'इस डिवाइस पर',
      openSaved: 'सहेजा पाठ खोलें',
      removeSaved: 'हटाएँ',
      emptyTitle: 'अभी कोई पाठ सहेजा नहीं गया',
      emptyBody: 'बिना डेटा पढ़ने के लिए किसी भी पाठ में "ऑफ़लाइन सहेजें" दबाएँ।',
    },
    qa: {
      eyebrow: 'कक्षा सहायता',
      title: 'सवाल पूछें',
      subtitle: 'सवाल केवल आपकी कक्षा और शिक्षक के साथ साझा किए जाते हैं।',
      offlineNotice: 'ऑफ़लाइन मोड · नए सवाल स्कूल Wi-Fi का इंतज़ार करेंगे।',
      syncedNotice: 'सिंक हो गया · नए सवाल आपके शिक्षक को भेज दिए गए।',
      statusAnswered: 'शिक्षक ने उत्तर दिया',
      statusWaiting: 'जवाब का इंतज़ार',
      statusQueued: 'ऑफ़लाइन कतार में',
      yourQuestionHeading: 'आपका सवाल',
      placeholder: 'आप क्या पूछना चाहते हैं?',
      saveQuestion: 'सवाल सहेजें',
      teacherAnswerLabel: 'शिक्षक का उत्तर',
    },
    teacher: {
      eyebrow: 'शिक्षक कार्यक्षेत्र',
      title: 'पाठ अपलोड करें',
      subtitle: 'अपनी कक्षा के लिए एक छोटा पाठ बनाएँ।',
      steps: ['01 पाठ्यक्रम और भाषा', '02 फ़ाइल और सामग्री', '03 SVG पूर्वावलोकन'],
      gradeLabel: 'कक्षा',
      subjectLabel: 'विषय',
      titleLabel: 'पाठ का शीर्षक',
      languageLabel: 'पाठ की भाषा',
      nextStep: 'अगला चरण',
      backStep: 'पीछे',
      fileLimitText: 'सीमा: 5 MB से कम',
      safeBadge: '2G/3G सुरक्षित',
      replaceFile: 'फ़ाइल बदलें',
      fileTooLargeError: 'फ़ाइल 5 MB से बड़ी है। कृपया 5 MB से हल्की फ़ाइल चुनें।',
      activityTypeLabel: 'गतिविधि प्रकार',
      activityTypes: {
        counting: 'दृश्य गिनती',
        match: 'मिलान खेल',
        reading: 'पठन पाठ',
      },
      promptLabel: 'प्रश्न / निर्देश',
      correctAnswerLabel: 'सही उत्तर',
      previewEyebrow: 'स्वतः SVG पूर्वावलोकन',
      offlineSubmitNotice: 'अभी ऑफ़लाइन है। सिंक के बाद यह अपलोड समीक्षा के लिए जाएगा।',
      syncedSubmitNotice: 'कनेक्टेड। सबमिट करने पर यह स्कूल एडमिन समीक्षा में जाएगा।',
      submitUpload: 'अपलोड जमा करें',
      confirmQueuedTitle: 'अपलोड कतारबद्ध — आपका ड्राफ़्ट इस डिवाइस पर सुरक्षित है।',
      confirmSyncedTitle: 'अपलोड भेजा गया — स्कूल एडमिन समीक्षा की प्रतीक्षा में।',
      confirmQueuedBadge: 'स्कूल Wi-Fi का इंतज़ार',
      confirmSyncedBadge: 'समीक्षा के लिए भेजा गया',
      startAnother: 'एक और अपलोड शुरू करें',
    },
    admin: {
      eyebrow: 'स्कूल एडमिन / समीक्षा',
      title: 'लंबित अपलोड',
      subtitle: 'छात्रों को दिखने से पहले शिक्षक के पाठों की समीक्षा करें।',
      pendingLabel: 'लंबित',
      showingQueueLabel: 'अंतिम सिंक कतार दिखा रहा है',
      teacherPick: 'शिक्षक पसंद',
      approve: 'स्वीकृत करें',
      reject: 'अस्वीकार करें',
      approvalQueued: 'स्वीकृति कतारबद्ध',
      rejectionQueued: 'अस्वीकृति कतारबद्ध',
      footerNote: 'समीक्षाएँ ऑफ़लाइन सहेजी जाती हैं और स्कूल के फिर से जुड़ने पर भेजी जाती हैं।',
      emptyQueue: 'सभी अपलोड की समीक्षा हो चुकी है।',
    },
    officer: {
      eyebrow: 'शिक्षा अधिकारी / क्लस्टर दृश्य',
      title: 'सीखने का अवलोकन',
      subtitle: '12 विद्यालयों में गतिविधि और भाषा के रुझान।',
      kpiLearners: 'सक्रिय शिक्षार्थी',
      kpiCompletion: 'पूर्णता',
      kpiSchools: 'सिंक हुए विद्यालय',
      completionTitle: 'गतिविधि पूर्णता',
      completionSub: 'पूर्ण गतिविधियाँ ÷ शुरू गतिविधियाँ',
      languageUsageTitle: 'पाठ भाषा उपयोग',
      languageUsageSub: 'खोले गए पाठों का हिस्सा',
      footerNote: 'नमूना डेटा 1–7 जुलाई · आज 09:20 IST सिंक',
    },
    qr: {
      backToLesson: 'पाठ पर लौटें',
      printCard: 'कार्ड प्रिंट करें',
      eyebrow: 'विद्यासेतु / कक्षा सूचना पट्ट',
      instruction: 'स्कूल Wi-Fi पर स्कैन करें — मोबाइल डेटा की ज़रूरत नहीं',
      caption: 'डेमो पता · विद्यालय के स्थानीय पाठ सर्वर की आवश्यकता है।',
    },
    contentLanguages: {
      en: 'English',
      kn: 'ಕನ್ನಡ',
      hi: 'हिन्दी',
    },
  },
};
