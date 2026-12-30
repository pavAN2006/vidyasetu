import { ContentLanguage, GradeLevel, SubjectType, UiLanguage, UserRole } from '../types.ts';

export interface UiTranslation {
  header: {
    brand: string;
    subtitle: string;
    offlineMode: string;
    syncedMode: string;
    syncedToast: string;
    languageLabel: string;
    toggleTheme: string;
    homeAriaLabel: string;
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
  footer: {
    tagline: string;
    resetDemo: string;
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
    lessonsWord: string;
    matchingLessonsHeading: string;
    clearFilters: string;
    subjects: Record<SubjectType, string>;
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
    voiceMissingNote: string;
    downloadedPrefix: string;
    fontSizeAria: string;
    stepLabel: string;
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
    tapMatchSubtitleKn: string;
    tapMatchSubtitleHi: string;
    matchedOf: string;
    roundLabel: string;
    roundTitles: { fruits: string; animals: string; shapes: string };
    picturesCol: string;
    wordsColKn: string;
    wordsColHi: string;
    listenBtn: string;
    stopBtn: string;
    initialBanner: string;
    selectedPromptPrefix: string;
    selectedPromptMidKn: string;
    selectedPromptMidHi: string;
    wrongBannerPrefix: string;
    wrongTryAgain: string;
    tryAgainBtn: string;
    starBannerPrefix: string;
    goodMatchPrefix: string;
    meansLabel: string;
    nextRoundBtn: string;
    moreActivitiesBtn: string;
    playAgainBtn: string;
    mathEyebrowPrefix: string;
    mathProblemOf: string;
    chooseAnswerLabel: string;
    showHintBtn: string;
    hideHintBtn: string;
    hintTitle: string;
    mathWrongFeedback: string;
    mathSuccessTitle: string;
    nextProblemBtn: string;
  };
  vault: {
    eyebrow: string;
    title: string;
    subtitle: string;
    bannerSaved: string;
    bannerSizeSuffix: string;
    autoPickBtn: string;
    openSaved: string;
    removeSaved: string;
    emptyTitle: string;
    emptyBody: string;
  };
  library: {
    searchPlaceholder: string;
    searchAria: string;
    searchingWeb: string;
    offlineSearchNotice: string;
    showingCachedNotice: string;
    webErrorNotice: string;
    viewDetails: string;
    openInNewTab: string;
    externalNotice: string;
    destinationLabel: string;
    authorLabel: string;
    sourceLabel: string;
    categoryLabel: string;
    closeDrawer: string;
    multiLanguageLabel: string;
    allClassesRange: string;
    categories: {
      all: string;
      textbooks: string;
      storybooks: string;
      offline_ready: string;
      web_books: string;
    };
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
    titleRequiredError: string;
    languageLabel: string;
    nextStep: string;
    backStep: string;
    fileLimitText: string;
    safeBadge: string;
    largeBadge: string;
    replaceFile: string;
    useSampleFile: string;
    fileTooLargeError: string;
    activityTypeLabel: string;
    activityTypes: {
      counting: string;
      match: string;
      reading: string;
    };
    promptLabel: string;
    lessonTextLabel: string;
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
    offlineNotice: string;
    teacherPick: string;
    approve: string;
    reject: string;
    approvalQueued: string;
    rejectionQueued: string;
    queuedOfflineBadge: string;
    pendingReviewBadge: string;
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
  aiExtras: {
    recommendedNext: string;
    masteryBadge: string;
    glossaryHint: string;
    glossaryClose: string;
    socraticHintLabel: string;
    draftWithAi: string;
    translateBtn: string;
    scanPhotoBtn: string;
    doubtClustersTitle: string;
    clusterBtn: string;
    adminAiReviewBtn: string;
    officerPlanTitle: string;
    officerPlanBtn: string;
    generatingLabel: string;
  };
  kidsUi: {
    sidebar: {
      library: string;
      myShelf: string;
      playLearn: string;
      askTeacher: string;
      starJar: string;
    };
    heroGreeting: string;
    heroSubtitle: string;
    continueReading: string;
    pickedForYou: string;
    searchPlaceholder: string;
    voiceSearchAria: string;
    voiceListening: string;
    genresTitle: string;
    allGenres: string;
    genres: {
      stories: string;
      science: string;
      math: string;
      heroes: string;
    };
    minRead: string;
    previewTitle: string;
    explainSimply: string;
    saveToShelf: string;
    savedOnShelf: string;
    readStoryOffline: string;
    readOnline: string;
    warmTryAgain: string;
    badgeUnlocked: string;
    selectBookPrompt: string;
  };
}

export const TRANSLATIONS: Record<UiLanguage, UiTranslation> = {
  en: {
    header: {
      brand: 'VidyaSetu',
      subtitle: '/ DIGITAL CLASSROOM',
      offlineMode: '• Connected',
      syncedMode: '• Connected',
      syncedToast: 'Saved to VidyaSetu library',
      languageLabel: 'LANGUAGE',
      toggleTheme: 'Toggle theme',
      homeAriaLabel: 'Go to Student Learn Home',
    },
    demoStrip: {
      label: 'DEMO VIEW',
      roles: {
        student: 'Student',
        teacher: 'Teacher',
        admin: 'School Admin',
        officer: 'Education Officer',
      },
      mobileRoles: {
        student: ['Student'],
        teacher: ['Teacher'],
        admin: ['School', 'Admin'],
        officer: ['Education', 'Officer'],
      },
    },
    bottomNav: {
      learn: 'Learn',
      activities: 'Activities',
      vault: 'My Bookmarks',
      qa: 'Q&A',
    },
    footer: {
      tagline: 'VidyaSetu · Digital classroom & library for Classes 1–5',
      resetDemo: 'Reset Demo Data',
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
      lessonsWord: 'lessons',
      matchingLessonsHeading: 'Matching lessons',
      clearFilters: 'Clear filters',
      subjects: {
        Mathematics: 'Mathematics',
        EVS: 'EVS',
        English: 'English',
        Kannada: 'ಕನ್ನಡ',
        Hindi: 'ಹಿಂದಿ',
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
      saveOffline: 'Bookmark',
      savedOffline: 'Bookmarked',
      downloadHtml: 'Download',
      printQrCard: 'Print QR card',
      audioCaption: 'Audio needs an installed voice.',
      voiceMissingNote: 'Regional voice not installed in this browser — highlighting reading text instead.',
      downloadedPrefix: 'Downloaded',
      fontSizeAria: 'Reading text size',
      stepLabel: 'Step',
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
      tapMatchSubtitleKn: 'Tap a picture, then tap its Kannada word.',
      tapMatchSubtitleHi: 'Tap a picture, then tap its Hindi word.',
      matchedOf: 'of 3 matched',
      roundLabel: 'Round',
      roundTitles: {
        fruits: 'Fruits',
        animals: 'Animals',
        shapes: 'Shapes',
      },
      picturesCol: 'PICTURES',
      wordsColKn: 'WORDS · ಕನ್ನಡ',
      wordsColHi: 'WORDS · हिन्दी',
      listenBtn: 'Listen',
      stopBtn: 'Stop',
      initialBanner: 'Listen to any picture before you choose.',
      selectedPromptPrefix: 'selected — Now tap the',
      selectedPromptMidKn: 'Kannada word for',
      selectedPromptMidHi: 'Hindi word for',
      wrongBannerPrefix: 'Not quite — Try again.',
      wrongTryAgain: 'Look closely for the word matching',
      tryAgainBtn: 'Try again',
      starBannerPrefix: 'You earned a star!',
      goodMatchPrefix: 'Good match!',
      meansLabel: 'means',
      nextRoundBtn: 'Play next round',
      moreActivitiesBtn: 'More activities',
      playAgainBtn: 'Play again',
      mathEyebrowPrefix: 'MATH LAB',
      mathProblemOf: 'Problem',
      chooseAnswerLabel: 'CHOOSE YOUR ANSWER',
      showHintBtn: 'Show visual hint',
      hideHintBtn: 'Hide visual hint',
      hintTitle: 'Count one at a time',
      mathWrongFeedback: 'Not quite — tap Show visual hint or try another number.',
      mathSuccessTitle: 'You earned a star!',
      nextProblemBtn: 'Next problem',
    },
    vault: {
      eyebrow: 'READING LIST',
      title: 'My Bookmarks',
      subtitle: 'Your saved books and reading list synced with VidyaSetu.',
      bannerSaved: 'bookmarked books',
      bannerSizeSuffix: 'in your reading list',
      autoPickBtn: 'Recommended Pack',
      openSaved: 'Open book',
      removeSaved: 'Remove',
      emptyTitle: 'No bookmarks yet',
      emptyBody: 'Open any book and tap Bookmark to add it to your reading list.',
    },
    library: {
      searchPlaceholder: 'Search lessons, StoryWeaver, Open Library, Gutendex...',
      searchAria: 'Search digital library',
      searchingWeb: 'Searching Open Library & Gutendex...',
      offlineSearchNotice: 'Showing local books and cached web books.',
      showingCachedNotice: 'Showing cached web results from this device.',
      webErrorNotice: 'Some public book servers did not respond. Showing available results.',
      viewDetails: 'Details',
      openInNewTab: 'Open in new tab',
      externalNotice: 'Opens safely in a new browser tab.',
      destinationLabel: 'Destination',
      authorLabel: 'Author',
      sourceLabel: 'Source',
      categoryLabel: 'Category',
      closeDrawer: 'Close details',
      multiLanguageLabel: 'EN · ಕನ್ನಡ · हिन्दी',
      allClassesRange: 'Classes 1–5',
      categories: {
        all: 'All',
        textbooks: 'Textbooks',
        storybooks: 'Storybooks',
        offline_ready: 'Offline-Ready',
        web_books: 'Web Books',
      },
    },
    qa: {
      eyebrow: 'CLASSROOM HELP',
      title: 'Ask a question',
      subtitle: 'Questions are shared only with your class and teacher.',
      offlineNotice: 'New questions are sent directly to your teacher.',
      syncedNotice: 'Live · New questions are sent directly to your teacher.',
      statusAnswered: 'Teacher answered',
      statusWaiting: 'Waiting for reply',
      statusQueued: 'Waiting for reply',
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
      titleRequiredError: 'Please enter a lesson title to continue.',
      languageLabel: 'Lesson language',
      nextStep: 'Next step',
      backStep: 'Back',
      fileLimitText: 'Limit: less than 5 MB',
      safeBadge: '2G/3G Safe',
      largeBadge: 'Under 5 MB',
      replaceFile: 'Choose file',
      useSampleFile: 'Use sample file',
      fileTooLargeError: 'File exceeds 5 MB limit. Please select a lighter file under 5 MB.',
      activityTypeLabel: 'Activity type',
      activityTypes: {
        counting: 'Visual counting',
        match: 'Tap to match',
        reading: 'Reading lesson',
      },
      promptLabel: 'Prompt',
      lessonTextLabel: 'Lesson text',
      correctAnswerLabel: 'Correct answer',
      previewEyebrow: 'AUTO-SVG PREVIEW',
      offlineSubmitNotice: 'Offline now. Submit queues this upload for review after sync.',
      syncedSubmitNotice: 'Ready to publish. Submit sends this book for School Admin review.',
      submitUpload: 'Submit upload',
      confirmQueuedTitle: 'Upload submitted — Waiting for School Admin review.',
      confirmSyncedTitle: 'Upload submitted — Waiting for School Admin review.',
      confirmQueuedBadge: 'Pending review',
      confirmSyncedBadge: 'Pending review',
      startAnother: 'Start another upload',
    },
    admin: {
      eyebrow: 'SCHOOL ADMIN / REVIEW',
      title: 'Pending uploads',
      subtitle: 'Review teacher lessons before students see them.',
      pendingLabel: 'pending',
      showingQueueLabel: 'Live moderation queue',
      offlineNotice: '',
      teacherPick: 'Teacher Pick',
      approve: 'Approve',
      reject: 'Reject',
      approvalQueued: 'Approved',
      rejectionQueued: 'Rejected',
      queuedOfflineBadge: 'Pending review',
      pendingReviewBadge: 'Pending review',
      footerNote: 'Approved books appear immediately in the Student Library.',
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
      footerNote: 'Fixture data 1–7 July · Live updates as learners complete lessons',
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
    aiExtras: {
      recommendedNext: 'Recommended Next',
      masteryBadge: 'Mastery',
      glossaryHint: 'Tap any word above for a quick meaning.',
      glossaryClose: 'Close',
      socraticHintLabel: 'Socratic Hint',
      draftWithAi: 'Draft Lesson with AI',
      translateBtn: 'Translate',
      scanPhotoBtn: 'Scan Textbook Photo',
      doubtClustersTitle: 'Q&A Doubt Clusters',
      clusterBtn: 'Group doubts with AI',
      adminAiReviewBtn: 'AI Review',
      officerPlanTitle: '7-Day Cluster Action Plan',
      officerPlanBtn: 'Generate 7-Day Plan',
      generatingLabel: 'Thinking...',
    },
    kidsUi: {
      sidebar: {
        library: 'Library',
        myShelf: 'My Bookmarks',
        playLearn: 'Play & Learn',
        askTeacher: 'Ask Teacher',
        starJar: 'Star Jar',
      },
      heroGreeting: 'Hi Explorer! Ready for today’s story?',
      heroSubtitle: 'Pick a colorful picture book, listen aloud, and earn shiny stars!',
      continueReading: 'Continue Reading',
      pickedForYou: 'Picked Just for You',
      searchPlaceholder: 'Search stories, space, mango math...',
      voiceSearchAria: 'Search by voice',
      voiceListening: 'Listening...',
      genresTitle: 'Explore Genres',
      allGenres: 'All',
      genres: {
        stories: 'Magical Stories',
        science: 'Curious World',
        math: 'Math & Puzzles',
        heroes: 'Little Heroes',
      },
      minRead: 'min read',
      previewTitle: 'Story Preview',
      explainSimply: 'Explain Simply',
      saveToShelf: 'Bookmark',
      savedOnShelf: 'Bookmarked',
      readStoryOffline: 'Read Book',
      readOnline: 'Read Online ↗',
      warmTryAgain: 'Almost! Good try — check the clue below and try once more.',
      badgeUnlocked: 'Story Explorer Badge!',
      selectBookPrompt: 'Tap any storybook card to peek inside!',
    },
  },
  kn: {
    header: {
      brand: 'VidyaSetu',
      subtitle: '/ ಡಿಜಿಟಲ್ ತರಗತಿ',
      offlineMode: '• ಆಫ್‌ಲೈನ್ ಮೋಡ್',
      syncedMode: '• ಸಿಂಕ್ ಆಗಿದೆ',
      syncedToast: 'ಶಾಲಾ ಸರ್ವರ್‌ನೊಂದಿಗೆ ಸಿಂಕ್ ಆಗಿದೆ',
      languageLabel: 'ಭಾಷೆ',
      toggleTheme: 'ಥೀಮ್ ಬದಲಿಸಿ',
      homeAriaLabel: 'ವಿದ್ಯಾರ್ಥಿ ಕಲಿಕಾ ಪುಟಕ್ಕೆ ಹೋಗಿ',
    },
    demoStrip: {
      label: 'ಡೆಮೊ ನೋಟ',
      roles: {
        student: 'ವಿದ್ಯಾರ್ಥಿ',
        teacher: 'ಶಿಕ್ಷಕರು',
        admin: 'ಶಾಲಾ ಅಡ್ಮಿನ್',
        officer: 'ಶಿಕ್ಷಣಾಧಿಕಾರಿ',
      },
      mobileRoles: {
        student: ['ವಿದ್ಯಾರ್ಥಿ'],
        teacher: ['ಶಿಕ್ಷಕರು'],
        admin: ['ಶಾಲಾ', 'ಅಡ್ಮಿನ್'],
        officer: ['ಶಿಕ್ಷಣ', 'ಅಧಿಕಾರಿ'],
      },
    },
    bottomNav: {
      learn: 'ಕಲಿಕೆ',
      activities: 'ಚಟುವಟಿಕೆ',
      vault: 'ಉಳಿಸಿದ್ದು',
      qa: 'ಪ್ರಶ್ನೆಗಳು',
    },
    footer: {
      tagline: 'ವಿದ್ಯಾಸೇತು · ತರಗತಿ 1–5 ಡಿಜಿಟಲ್ ಗ್ರಂಥಾಲಯ',
      resetDemo: 'ಡೆಮೊ ಡೇಟಾ ಮರುಹೊಂದಿಸಿ',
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
      lessonsWord: 'ಪಾಠಗಳು',
      matchingLessonsHeading: 'ಹೊಂದಾಣಿಕೆ ಪಾಠಗಳು',
      clearFilters: 'ಫಿಲ್ಟರ್ ತೆರವುಗೊಳಿಸಿ',
      subjects: {
        Mathematics: 'ಗಣಿತ',
        EVS: 'ಪರಿಸರ ಅಧ್ಯಯನ',
        English: 'ಇಂಗ್ಲಿಷ್',
        Kannada: 'ಕನ್ನಡ',
        Hindi: 'ಹಿಂದಿ',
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
      saveOffline: 'ಬುಕ್‌ಮಾರ್ಕ್',
      savedOffline: 'ಬುಕ್‌ಮಾರ್ಕ್ ಆಗಿದೆ',
      downloadHtml: 'ಡೌನ್‌ಲೋಡ್',
      printQrCard: 'QR ಕಾರ್ಡ್ ಮುದ್ರಿಸಿ',
      audioCaption: 'ಧ್ವನಿಗಾಗಿ ಸಾಧನದಲ್ಲಿ ವಾಯ್ಸ್ ಇರಬೇಕು.',
      voiceMissingNote: 'ಈ ಬ್ರೌಸರ್‌ನಲ್ಲಿ ಪ್ರಾದೇಶಿಕ ಧ್ವನಿ ಇಲ್ಲ — ಓದುವ ಪಠ್ಯವನ್ನು ಹೈಲೈಟ್ ಮಾಡಲಾಗಿದೆ.',
      downloadedPrefix: 'ಡೌನ್‌ಲೋಡ್ ಆಗಿದೆ:',
      fontSizeAria: 'ಅಕ್ಷರದ ಗಾತ್ರ',
      stepLabel: 'ಹಂತ',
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
      tapMatchSubtitleKn: 'ಚಿತ್ರವನ್ನು ಟ್ಯಾಪ್ ಮಾಡಿ, ನಂತರ ಅದರ ಕನ್ನಡ ಪದ ಟ್ಯಾಪ್ ಮಾಡಿ.',
      tapMatchSubtitleHi: 'ಚಿತ್ರವನ್ನು ಟ್ಯಾಪ್ ಮಾಡಿ, ನಂತರ ಅದರ ಹಿಂದಿ ಪದ ಟ್ಯಾಪ್ ಮಾಡಿ.',
      matchedOf: '/ 3 ಜೋಡಿಸಲಾಗಿದೆ',
      roundLabel: 'ಸುತ್ತು',
      roundTitles: {
        fruits: 'ಹಣ್ಣುಗಳು',
        animals: 'ಪ್ರಾಣಿಗಳು',
        shapes: 'ಆಕಾರಗಳು',
      },
      picturesCol: 'ಚಿತ್ರಗಳು',
      wordsColKn: 'ಪದಗಳು · ಕನ್ನಡ',
      wordsColHi: 'ಪದಗಳು · हिन्दी',
      listenBtn: 'ಕೇಳಿ',
      stopBtn: 'ನಿಲ್ಲಿಸಿ',
      initialBanner: 'ಆಯ್ಕೆ ಮಾಡುವ ಮೊದಲು ಯಾವುದೇ ಚಿತ್ರವನ್ನು ಕೇಳಿ.',
      selectedPromptPrefix: 'ಆಯ್ಕೆಯಾಗಿದೆ — ಈಗ',
      selectedPromptMidKn: 'ಕನ್ನಡ ಪದ ಟ್ಯಾಪ್ ಮಾಡಿ:',
      selectedPromptMidHi: 'ಹಿಂದಿ ಪದ ಟ್ಯಾಪ್ ಮಾಡಿ:',
      wrongBannerPrefix: 'ಸರಿಯಾಗಿಲ್ಲ — ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.',
      wrongTryAgain: 'ಈ ಚಿತ್ರಕ್ಕೆ ಸರಿಯಾದ ಪದ ಹುಡುಕಿ:',
      tryAgainBtn: 'ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ',
      starBannerPrefix: 'ನೀವು ನಕ್ಷತ್ರ ಗೆದ್ದಿದ್ದೀರಿ!',
      goodMatchPrefix: 'ಸರಿ ಜೋಡಿ!',
      meansLabel: 'ಎಂದರೆ',
      nextRoundBtn: 'ಮುಂದಿನ ಸುತ್ತು ಆಡಿ',
      moreActivitiesBtn: 'ಇನ್ನಷ್ಟು ಚಟುವಟಿಕೆಗಳು',
      playAgainBtn: 'ಮತ್ತೆ ಆಡಿ',
      mathEyebrowPrefix: 'ಗಣಿತ ಲ್ಯಾಬ್',
      mathProblemOf: 'ಲೆಕ್ಕ',
      chooseAnswerLabel: 'ನಿಮ್ಮ ಉತ್ತರವನ್ನು ಆರಿಸಿ',
      showHintBtn: 'ದೃಶ್ಯ ಸುಳಿವು ತೋರಿಸಿ',
      hideHintBtn: 'ಸುಳಿವು ಮರೆಮಾಡಿ',
      hintTitle: 'ಒಂದೊಂದಾಗಿ ಎಣಿಸಿ',
      mathWrongFeedback: 'ಸರಿಯಾಗಿಲ್ಲ — ಸುಳಿವು ನೋಡಿ ಅಥವಾ ಬೇರೆ ಸಂಖ್ಯೆ ಪ್ರಯತ್ನಿಸಿ.',
      mathSuccessTitle: 'ನೀವು ನಕ್ಷತ್ರ ಗೆದ್ದಿದ್ದೀರಿ!',
      nextProblemBtn: 'ಮುಂದಿನ ಲೆಕ್ಕ',
    },
    vault: {
      eyebrow: 'ಓದುವ ಪಟ್ಟಿ',
      title: 'ನನ್ನ ಬುಕ್‌ಮಾರ್ಕ್‌ಗಳು',
      subtitle: 'ನೀವು ಆಯ್ಕೆ ಮಾಡಿದ ಪುಸ್ತಕಗಳ ಪಟ್ಟಿ.',
      bannerSaved: 'ಬುಕ್‌ಮಾರ್ಕ್ ಮಾಡಿದ ಪುಸ್ತಕಗಳು',
      bannerSizeSuffix: 'ನಿಮ್ಮ ಪಟ್ಟಿಯಲ್ಲಿ',
      autoPickBtn: 'ಶಿಫಾರಸು ಪಟ್ಟಿ',
      openSaved: 'ಪುಸ್ತಕ ತೆರೆಯಿರಿ',
      removeSaved: 'ತೆಗೆಯಿರಿ',
      emptyTitle: 'ಇನ್ನೂ ಬುಕ್‌ಮಾರ್ಕ್‌ಗಳಿಲ್ಲ',
      emptyBody: 'ಪಟ್ಟಿಗೆ ಸೇರಿಸಲು ಯಾವುದೇ ಪುಸ್ತಕದಲ್ಲಿ "ಬುಕ್‌ಮಾರ್ಕ್" ಒತ್ತಿರಿ.',
    },
    library: {
      searchPlaceholder: 'ಪಾಠಗಳು, StoryWeaver, Open Library, Gutendex ಹುಡುಕಿ...',
      searchAria: 'ಡಿಜಿಟಲ್ ಗ್ರಂಥಾಲಯ ಹುಡುಕಿ',
      searchingWeb: 'Open Library & Gutendex ಹುಡುಕುತ್ತಿದೆ...',
      offlineSearchNotice: 'ಆಫ್‌ಲೈನ್ ಮೋಡ್ · ಸ್ಥಳೀಯ ಪಾಠಗಳು ಮತ್ತು ಉಳಿಸಿದ ವೆಬ್ ಪುಸ್ತಕಗಳು ಮಾತ್ರ.',
      showingCachedNotice: 'ಈ ಸಾಧನದಲ್ಲಿ ಉಳಿಸಿದ ವೆಬ್ ಫಲಿತಾಂಶಗಳನ್ನು ತೋರಿಸುತ್ತಿದೆ.',
      webErrorNotice: 'ಕೆಲವು ಪುಸ್ತಕ ಸರ್ವರ್‌ಗಳು ಪ್ರತಿಕ್ರಿಯಿಸಲಿಲ್ಲ. ಲಭ್ಯವಿರುವ ಫಲಿತಾಂಶಗಳನ್ನು ತೋರಿಸುತ್ತಿದೆ.',
      viewDetails: 'ವಿವರಗಳು',
      openInNewTab: 'ಹೊಸ ಟ್ಯಾಬ್‌ನಲ್ಲಿ ತೆರೆಯಿರಿ',
      externalNotice: 'ಹೊಸ ಬ್ರೌಸರ್ ಟ್ಯಾಬ್‌ನಲ್ಲಿ ಸುರಕ್ಷಿತವಾಗಿ ತೆರೆಯುತ್ತದೆ.',
      destinationLabel: 'ತಾಣ',
      authorLabel: 'ಲೇಖಕರು',
      sourceLabel: 'ಮೂಲ',
      categoryLabel: 'ವರ್ಗ',
      closeDrawer: 'ವಿವರ ಮುಚ್ಚಿ',
      multiLanguageLabel: 'EN · ಕನ್ನಡ · हिन्दी',
      allClassesRange: 'ತರಗತಿ 1–5',
      categories: {
        all: 'ಎಲ್ಲಾ',
        textbooks: 'ಪಠ್ಯಪುಸ್ತಕಗಳು',
        storybooks: 'ಕಥಾ ಪುಸ್ತಕಗಳು',
        offline_ready: 'ಆಫ್‌ಲೈನ್ ಸಿದ್ಧ',
        web_books: 'ವೆಬ್ ಪುಸ್ತಕಗಳು',
      },
    },
    qa: {
      eyebrow: 'ತರಗತಿ ಸಹಾಯ',
      title: 'ಪ್ರಶ್ನೆ ಕೇಳಿ',
      subtitle: 'ಪ್ರಶ್ನೆಗಳನ್ನು ನಿಮ್ಮ ತರಗತಿ ಮತ್ತು ಶಿಕ್ಷಕರೊಂದಿಗೆ ಮಾತ್ರ ಹಂಚಿಕೊಳ್ಳಲಾಗುತ್ತದೆ.',
      offlineNotice: 'ಆಫ್‌ಲೈನ್ ಮೋಡ್ · ಹೊಸ ಪ್ರಶ್ನೆಗಳು ಶಾಲೆಯ Wi-Fi ಗಾಗಿ ಕಾಯುತ್ತವೆ.',
      syncedNotice: 'ನೇರ · ಹೊಸ ಪ್ರಶ್ನೆಗಳನ್ನು ಶಿಕ್ಷಕರಿಗೆ ಕಳುಹಿಸಲಾಗಿದೆ.',
      statusAnswered: 'ಶಿಕ್ಷಕರು ಉತ್ತರಿಸಿದ್ದಾರೆ',
      statusWaiting: 'ಉತ್ತರಕ್ಕಾಗಿ ಕಾಯುತ್ತಿದೆ',
      statusQueued: 'ಉತ್ತರಕ್ಕಾಗಿ ಕಾಯುತ್ತಿದೆ',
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
      titleRequiredError: 'ಮುಂದುವರಿಯಲು ದಯವಿಟ್ಟು ಪಾಠದ ಶೀರ್ಷಿಕೆಯನ್ನು ನಮೂದಿಸಿ.',
      languageLabel: 'ಪಾಠದ ಭಾಷೆ',
      nextStep: 'ಮುಂದಿನ ಹಂತ',
      backStep: 'ಹಿಂದೆ',
      fileLimitText: 'ಮಿತಿ: 5 MB ಗಿಂತ ಕಡಿಮೆ',
      safeBadge: '2G/3G ಸುರಕ್ಷಿತ',
      largeBadge: '5 MB ಒಳಗೆ',
      replaceFile: 'ಫೈಲ್ ಆಯ್ಕೆಮಾಡಿ',
      useSampleFile: 'ಮಾದರಿ ಫೈಲ್ ಬಳಸಿ',
      fileTooLargeError: 'ಫೈಲ್ 5 MB ಗಿಂತ ದೊಡ್ಡದಾಗಿದೆ. 5 MB ಗಿಂತ ಚಿಕ್ಕ ಫೈಲ್ ಆಯ್ಕೆಮಾಡಿ.',
      activityTypeLabel: 'ಚಟುವಟಿಕೆ ವಿಧ',
      activityTypes: {
        counting: 'ದೃಶ್ಯ ಎಣಿಕೆ',
        match: 'ಜೋಡಿಸಿ ಆಟ',
        reading: 'ಓದುವ ಪಾಠ',
      },
      promptLabel: 'ಪ್ರಶ್ನೆ / ಸೂಚನೆ',
      lessonTextLabel: 'ಪಾಠದ ವಿವರ',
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
      offlineNotice: 'ಆಫ್‌ಲೈನ್ ಮೋಡ್ · Wi-Fi ಸಿಂಕ್ ಆಗುವವರೆಗೆ ನಿರ್ಧಾರಗಳು ಸರತಿಯಲ್ಲಿರುತ್ತವೆ.',
      teacherPick: 'ಶಿಕ್ಷಕರ ಆಯ್ಕೆ',
      approve: 'ಅನುಮೋದಿಸಿ',
      reject: 'ತಿರಸ್ಕರಿಸಿ',
      approvalQueued: 'ಅನುಮೋದನೆ ಸರತಿಯಲ್ಲಿದೆ',
      rejectionQueued: 'ತಿರಸ್ಕಾರ ಸರತಿಯಲ್ಲಿದೆ',
      queuedOfflineBadge: 'ಶಿಕ್ಷಕರಿಂದ ಸರತಿಯಲ್ಲಿದೆ',
      pendingReviewBadge: 'ಪರಿಶೀಲನೆಗೆ ಬಾಕಿ',
      footerNote: 'ಅನುಮೋದಿತ ಪುಸ್ತಕಗಳು ವಿದ್ಯಾರ್ಥಿ ಗ್ರಂಥಾಲಯದಲ್ಲಿ ತಕ್ಷಣ ಕಾಣಿಸುತ್ತವೆ.',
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
      footerNote: 'ಮಾದರಿ ದತ್ತಾಂಶ 1–7 ಜುಲೈ · ಪಾಠ ಪೂರ್ಣಗೊಂಡಂತೆ ನೇರ ಅಪ್‌ಡೇಟ್',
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
    aiExtras: {
      recommendedNext: 'ಮುಂದೆ ಶಿಫಾರಸು',
      masteryBadge: 'ಪರಿಣತಿ',
      glossaryHint: 'ಅರ್ಥ ನೋಡಲು ಮೇಲಿನ ಯಾವುದೇ ಪದವನ್ನು ಟ್ಯಾಪ್ ಮಾಡಿ.',
      glossaryClose: 'ಮುಚ್ಚಿ',
      socraticHintLabel: 'ಮಾರ್ಗದರ್ಶಕ ಸುಳಿವು',
      draftWithAi: 'AI ಮೂಲಕ ಪಾಠ ರಚಿಸಿ',
      translateBtn: 'ಅನುವಾದಿಸಿ',
      scanPhotoBtn: 'ಪಠ್ಯಪುಸ್ತಕ ಫೋಟೋ ಸ್ಕ್ಯಾನ್',
      doubtClustersTitle: 'ಪ್ರಶ್ನೆಗಳ ಗುಂಪುಗಳು',
      clusterBtn: 'AI ಮೂಲಕ ಗುಂಪು ಮಾಡಿ',
      adminAiReviewBtn: 'AI ಪರಿಶೀಲನೆ',
      officerPlanTitle: '7 ದಿನಗಳ ಕ್ಲಸ್ಟರ್ ಕ್ರಿಯಾ ಯೋಜನೆ',
      officerPlanBtn: '7 ದಿನಗಳ ಯೋಜನೆ ರಚಿಸಿ',
      generatingLabel: 'ರಚಿಸುತ್ತಿದೆ...',
    },
    kidsUi: {
      sidebar: {
        library: 'ಗ್ರಂಥಾಲಯ',
        myShelf: 'ಬುಕ್‌ಮಾರ್ಕ್',
        playLearn: 'ಆಟ ಮತ್ತು ಕಲಿಕೆ',
        askTeacher: 'ಶಿಕ್ಷಕರನ್ನು ಕೇಳಿ',
        starJar: 'ನಕ್ಷತ್ರ ಜಾರ್',
      },
      heroGreeting: 'ಹಾಯ್ ಪುಟ್ಟ ಅನ್ವೇಷಕ! ಇಂದಿನ ಕಥೆಗೆ ಸಿದ್ಧವೇ?',
      heroSubtitle: 'ಬಣ್ಣದ ಕಥಾ ಪುಸ್ತಕ ಆರಿಸಿ, ಕೇಳಿ ಮತ್ತು ಹೊಳೆಯುವ ನಕ್ಷತ್ರಗಳನ್ನು ಗೆಲ್ಲಿ!',
      continueReading: 'ಓದುವುದನ್ನು ಮುಂದುವರಿಸಿ',
      pickedForYou: 'ನಿಮಗಾಗಿ ವಿಶೇಷ ಆಯ್ಕೆ',
      searchPlaceholder: 'ಕಥೆಗಳು, ವಿಜ್ಞಾನ, ಗಣಿತ ಹುಡುಕಿ...',
      voiceSearchAria: 'ಧ್ವನಿಯ ಮೂಲಕ ಹುಡುಕಿ',
      voiceListening: 'ಕೇಳುತ್ತಿದೆ...',
      genresTitle: 'ಕಥಾ ವಿಭಾಗಗಳು',
      allGenres: 'ಎಲ್ಲಾ',
      genres: {
        stories: 'ಮಾಂತ್ರಿಕ ಕಥೆಗಳು',
        science: 'ಕುತೂಹಲದ ಜಗತ್ತು',
        math: 'ಗಣಿತ ಮತ್ತು ಒಗಟು',
        heroes: 'ಪುಟ್ಟ ಸಾಧಕರು',
      },
      minRead: 'ನಿಮಿಷ ಓದು',
      previewTitle: 'ಕಥೆಯ ಮುನ್ನೋಟ',
      explainSimply: 'ಸುಲಭವಾಗಿ ವಿವರಿಸಿ',
      saveToShelf: 'ಬುಕ್‌ಮಾರ್ಕ್ ಮಾಡಿ',
      savedOnShelf: 'ಬುಕ್‌ಮಾರ್ಕ್ ಆಗಿದೆ',
      readStoryOffline: 'ಪುಸ್ತಕ ಓದಿ',
      readOnline: 'ಆನ್‌ಲೈನ್ ಓದಿ ↗',
      warmTryAgain: 'ಬಹಳ ಹತ್ತಿರ! ಕೆಳಗಿನ ಸುಳಿವು ನೋಡಿ ಮತ್ತೊಮ್ಮೆ ಪ್ರಯತ್ನಿಸಿ.',
      badgeUnlocked: 'ಕಥಾ ಅನ್ವೇಷಕ ಬ್ಯಾಡ್ಜ್!',
      selectBookPrompt: 'ಒಳಗೆ ನೋಡಲು ಯಾವುದೇ ಪುಸ್ತಕವನ್ನು ಟ್ಯಾಪ್ ಮಾಡಿ!',
    },
  },
  hi: {
    header: {
      brand: 'VidyaSetu',
      subtitle: '/ डिजिटल कक्षा',
      offlineMode: '• ऑफ़लाइन मोड',
      syncedMode: '• सिंक हो गया',
      syncedToast: 'स्कूल सर्वर के साथ सिंक हो गया',
      languageLabel: 'भाषा',
      toggleTheme: 'थीम बदलें',
      homeAriaLabel: 'छात्र सीखें होम पर जाएँ',
    },
    demoStrip: {
      label: 'डेमो दृश्य',
      roles: {
        student: 'छात्र',
        teacher: 'शिक्षक',
        admin: 'स्कूल एडमिन',
        officer: 'शिक्षा अधिकारी',
      },
      mobileRoles: {
        student: ['छात्र'],
        teacher: ['शिक्षक'],
        admin: ['स्कूल', 'एडमिन'],
        officer: ['शिक्षा', 'अधिकारी'],
      },
    },
    bottomNav: {
      learn: 'सीखें',
      activities: 'गतिविधियाँ',
      vault: 'बुकमार्क',
      qa: 'सवाल',
    },
    footer: {
      tagline: 'विद्यासेतु · कक्षा 1–5 डिजिटल पुस्तकालय',
      resetDemo: 'डेमो डेटा रीसेट करें',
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
      lessonsWord: 'पाठ',
      matchingLessonsHeading: 'मिलते-जुलते पाठ',
      clearFilters: 'फ़िल्टर हटाएँ',
      subjects: {
        Mathematics: 'गणित',
        EVS: 'पर्यावरण अध्ययन',
        English: 'अंग्रेज़ी',
        Kannada: 'कन्नड़',
        Hindi: 'हिन्दी',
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
      saveOffline: 'बुकमार्क',
      savedOffline: 'बुकमार्क किया गया',
      downloadHtml: 'डाउनलोड',
      printQrCard: 'QR कार्ड प्रिंट करें',
      audioCaption: 'ऑडियो के लिए डिवाइस में आवाज़ होनी चाहिए।',
      voiceMissingNote: 'इस ब्राउज़र में क्षेत्रीय आवाज़ नहीं है — पढ़ने का पाठ हाईलाइट किया गया है।',
      downloadedPrefix: 'डाउनलोड हुआ:',
      fontSizeAria: 'फ़ॉन्ट आकार',
      stepLabel: 'चरण',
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
      tapMatchSubtitleKn: 'पहले चित्र टैप करें, फिर उसका कन्नड़ शब्द चुनें।',
      tapMatchSubtitleHi: 'पहले चित्र टैप करें, फिर उसका हिन्दी शब्द चुनें।',
      matchedOf: '/ 3 मिलाए गए',
      roundLabel: 'दौर',
      roundTitles: {
        fruits: 'फल',
        animals: 'जानवर',
        shapes: 'आकार',
      },
      picturesCol: 'चित्र',
      wordsColKn: 'शब्द · ಕನ್ನಡ',
      wordsColHi: 'शब्द · हिन्दी',
      listenBtn: 'सुनें',
      stopBtn: 'रोकें',
      initialBanner: 'चुनने से पहले किसी भी चित्र को सुनें।',
      selectedPromptPrefix: 'चुना गया — अब',
      selectedPromptMidKn: 'कन्नड़ शब्द टैप करें:',
      selectedPromptMidHi: 'हिन्दी शब्द टैप करें:',
      wrongBannerPrefix: 'सही नहीं — फिर कोशिश करें।',
      wrongTryAgain: 'इसके लिए सही शब्द खोजें:',
      tryAgainBtn: 'फिर कोशिश करें',
      starBannerPrefix: 'आपको एक सितारा मिला!',
      goodMatchPrefix: 'बढ़िया मिलान!',
      meansLabel: 'का अर्थ है',
      nextRoundBtn: 'अगला दौर खेलें',
      moreActivitiesBtn: 'अधिक गतिविधियाँ',
      playAgainBtn: 'फिर से खेलें',
      mathEyebrowPrefix: 'गणित लैब',
      mathProblemOf: 'सवाल',
      chooseAnswerLabel: 'अपना उत्तर चुनें',
      showHintBtn: 'दृश्य संकेत दिखाएँ',
      hideHintBtn: 'संकेत छुपाएँ',
      hintTitle: 'एक-एक करके गिनें',
      mathWrongFeedback: 'सही नहीं — संकेत देखें या दूसरी संख्या चुनें।',
      mathSuccessTitle: 'आपको एक सितारा मिला!',
      nextProblemBtn: 'अगला सवाल',
    },
    vault: {
      eyebrow: 'पठन सूची',
      title: 'मेरे बुकमार्क',
      subtitle: 'आपकी सहेजी गई किताबें और पठन सूची।',
      bannerSaved: 'बुकमार्क की गई किताबें',
      bannerSizeSuffix: 'आपकी सूची में',
      autoPickBtn: 'सुझाई गई सूची',
      openSaved: 'किताब खोलें',
      removeSaved: 'हटाएँ',
      emptyTitle: 'अभी कोई बुकमार्क नहीं है',
      emptyBody: 'अपनी सूची में जोड़ने के लिए किसी भी किताब पर "बुकमार्क" दबाएँ।',
    },
    library: {
      searchPlaceholder: 'पाठ, StoryWeaver, Open Library, Gutendex खोजें...',
      searchAria: 'डिजिटल लाइब्रेरी खोजें',
      searchingWeb: 'Open Library और Gutendex खोज रहे हैं...',
      offlineSearchNotice: 'ऑफ़लाइन मोड · केवल स्थानीय पाठ और कैश की गई किताबें दिख रही हैं।',
      showingCachedNotice: 'इस डिवाइस पर कैश किए गए वेब परिणाम दिख रहे हैं।',
      webErrorNotice: 'कुछ पुस्तक सर्वर उपलब्ध नहीं हैं। उपलब्ध परिणाम दिखा रहे हैं।',
      viewDetails: 'विवरण',
      openInNewTab: 'नए टैब में खोलें',
      externalNotice: 'नए ब्राउज़र टैब में सुरक्षित रूप से खुलता है।',
      destinationLabel: 'डोमेन',
      authorLabel: 'लेखक',
      sourceLabel: 'स्रोत',
      categoryLabel: 'श्रेणी',
      closeDrawer: 'विवरण बंद करें',
      multiLanguageLabel: 'EN · ಕನ್ನಡ · हिन्दी',
      allClassesRange: 'कक्षा 1–5',
      categories: {
        all: 'सभी',
        textbooks: 'पाठ्यपुस्तकें',
        storybooks: 'कहानी पुस्तकें',
        offline_ready: 'ऑफ़लाइन तैयार',
        web_books: 'वेब पुस्तकें',
      },
    },
    qa: {
      eyebrow: 'कक्षा सहायता',
      title: 'सवाल पूछें',
      subtitle: 'सवाल केवल आपकी कक्षा और शिक्षक के साथ साझा किए जाते हैं।',
      offlineNotice: 'ऑफ़लाइन मोड · नए सवाल स्कूल Wi-Fi का इंतज़ार करेंगे।',
      syncedNotice: 'लाइव · नए सवाल सीधे आपके शिक्षक को भेजे जाते हैं।',
      statusAnswered: 'शिक्षक ने उत्तर दिया',
      statusWaiting: 'जवाब का इंतज़ार',
      statusQueued: 'जवाब का इंतज़ार',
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
      titleRequiredError: 'आगे बढ़ने के लिए कृपया पाठ का शीर्षक लिखें।',
      languageLabel: 'पाठ की भाषा',
      nextStep: 'अगला चरण',
      backStep: 'पीछे',
      fileLimitText: 'सीमा: 5 MB से कम',
      safeBadge: '2G/3G सुरक्षित',
      largeBadge: '5 MB से कम',
      replaceFile: 'फ़ाइल चुनें',
      useSampleFile: 'नमूना फ़ाइल उपयोग करें',
      fileTooLargeError: 'फ़ाइल 5 MB से बड़ी है। कृपया 5 MB से हल्की फ़ाइल चुनें।',
      activityTypeLabel: 'गतिविधि प्रकार',
      activityTypes: {
        counting: 'दृश्य गिनती',
        match: 'मिलान खेल',
        reading: 'पठन पाठ',
      },
      promptLabel: 'प्रश्न / निर्देश',
      lessonTextLabel: 'पाठ सामग्री',
      correctAnswerLabel: 'सही उत्तर',
      previewEyebrow: 'स्वतः SVG पूर्वावलोकन',
      offlineSubmitNotice: 'अभी ऑफ़लाइन है। सिंक के बाद यह अपलोड समीक्षा के लिए जाएगा।',
      syncedSubmitNotice: 'कनेक्टेड। सबमिट करने पर यह स्कूल एडमिन समीक्षा में जाएगा।',
      submitUpload: 'अपलोड जमा करें',
      confirmQueuedTitle: 'अपलोड कतारबद्ध — आपका ड्राफ़्ट इस डिवाइस पर सुरक्षित है।',
      confirmSyncedTitle: 'अपलोड भेजा गया — स्कूल एडमिन समीक्षा की प्रतीक्षा में।',
      confirmQueuedBadge: 'स्कूल Wi-Fi का इंतज़ार',
      confirmSyncedBadge: 'समीक्षा के लिए लंबित',
      startAnother: 'एक और अपलोड शुरू करें',
    },
    admin: {
      eyebrow: 'स्कूल एडमिन / समीक्षा',
      title: 'लंबित अपलोड',
      subtitle: 'छात्रों को दिखने से पहले शिक्षक के पाठों की समीक्षा करें।',
      pendingLabel: 'लंबित',
      showingQueueLabel: 'अंतिम सिंक कतार दिखा रहा है',
      offlineNotice: 'ऑफ़लाइन मोड · स्कूल Wi-Fi सिंक होने तक निर्णय कतार में रहेंगे।',
      teacherPick: 'शिक्षक पसंद',
      approve: 'स्वीकृत करें',
      reject: 'अस्वीकार करें',
      approvalQueued: 'स्वीकृति कतारबद्ध',
      rejectionQueued: 'अस्वीकृति कतारबद्ध',
      queuedOfflineBadge: 'शिक्षक से कतारबद्ध',
      pendingReviewBadge: 'समीक्षा के लिए लंबित',
      footerNote: 'स्वीकृत किताबें तुरंत छात्र पुस्तकालय में दिखाई देती हैं।',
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
      footerNote: 'नमूना डेटा 1–7 जुलाई · पाठ पूरा होने पर लाइव अपडेट',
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
    aiExtras: {
      recommendedNext: 'आगे के लिए सुझाव',
      masteryBadge: 'दक्षता',
      glossaryHint: 'अर्थ देखने के लिए ऊपर किसी भी शब्द पर टैप करें।',
      glossaryClose: 'बंद करें',
      socraticHintLabel: 'मार्गदर्शक संकेत',
      draftWithAi: 'AI से पाठ बनाएँ',
      translateBtn: 'अनुवाद करें',
      scanPhotoBtn: 'पाठ्यपुस्तक फ़ोटो स्कैन करें',
      doubtClustersTitle: 'सवाल समूह',
      clusterBtn: 'AI से समूह बनाएँ',
      adminAiReviewBtn: 'AI समीक्षा',
      officerPlanTitle: '7-दिवसीय क्लस्टर कार्य योजना',
      officerPlanBtn: '7-दिन की योजना बनाएँ',
      generatingLabel: 'तैयार कर रहे हैं...',
    },
    kidsUi: {
      sidebar: {
        library: 'पुस्तकालय',
        myShelf: 'बुकमार्क',
        playLearn: 'खेलें और सीखें',
        askTeacher: 'शिक्षक से पूछें',
        starJar: 'सितारा जार',
      },
      heroGreeting: 'नमस्ते नन्हे खोजकर्ता! आज की कहानी के लिए तैयार?',
      heroSubtitle: 'रंग-बिरंगी कहानी चुनें, सुनें और चमकते सितारे जीतें!',
      continueReading: 'पढ़ना जारी रखें',
      pickedForYou: 'खास आपके लिए',
      searchPlaceholder: 'कहानियाँ, अंतरिक्ष, आम गणित खोजें...',
      voiceSearchAria: 'आवाज़ से खोजें',
      voiceListening: 'सुन रहे हैं...',
      genresTitle: 'रंगीन विषय चुनें',
      allGenres: 'सभी',
      genres: {
        stories: 'जादुई कहानियाँ',
        science: 'जिज्ञासा की दुनिया',
        math: 'गणित और पहेलियाँ',
        heroes: 'नन्हे नायक',
      },
      minRead: 'मिनट पठन',
      previewTitle: 'कहानी की झलक',
      explainSimply: 'आसान भाषा में समझाएँ',
      saveToShelf: 'बुकमार्क करें',
      savedOnShelf: 'बुकमार्क किया गया',
      readStoryOffline: 'किताब पढ़ें',
      readOnline: 'ऑनलाइन पढ़ें ↗',
      warmTryAgain: 'बहुत करीब! नीचे दिया गया संकेत देखें और फिर कोशिश करें।',
      badgeUnlocked: 'कहानी खोजकर्ता बैज!',
      selectBookPrompt: 'अंदर देखने के लिए किसी भी किताब पर टैप करें!',
    },
  },
};
