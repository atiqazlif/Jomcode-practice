// Kamus dwibahasa (Bahasa Melayu & English) untuk Mudah RPH.
// Nilai status dalam pangkalan data kekal 'Draf' atau 'Selesai'.

export const SUBJECTS = [
  { value: 'Bahasa Melayu', ms: 'Bahasa Melayu', en: 'Malay Language (BM)' },
  { value: 'Bahasa Inggeris', ms: 'Bahasa Inggeris', en: 'English Language' },
  { value: 'Matematik', ms: 'Matematik', en: 'Mathematics' },
  { value: 'Sains', ms: 'Sains', en: 'Science' },
  { value: 'Sejarah', ms: 'Sejarah', en: 'History' },
  { value: 'Pendidikan Islam', ms: 'Pendidikan Islam', en: 'Islamic Education' },
  { value: 'Pendidikan Moral', ms: 'Pendidikan Moral', en: 'Moral Education' },
  { value: 'Reka Bentuk & Teknologi', ms: 'Reka Bentuk & Teknologi', en: 'Design & Technology (RBT)' },
  { value: 'Pendidikan Jasmani & Kesihatan', ms: 'Pendidikan Jasmani & Kesihatan', en: 'Physical & Health Education' },
  { value: 'Lain-lain', ms: 'Lain-lain', en: 'Others' },
];

export function subjectLabel(value, lang) {
  const found = SUBJECTS.find((item) => item.value === value);
  return found ? found[lang] : value;
}

export function statusLabel(status, lang) {
  if (status === 'Selesai') {
    return lang === 'en' ? 'Completed' : 'Selesai';
  }
  return lang === 'en' ? 'Draft' : 'Draf';
}

export const SAMPLE_RPH = {
  ms: {
    masa: '08:00 - 09:00',
    subjek: 'Bahasa Melayu',
    kelas: '4 Bestari',
    tajuk: 'Kata Nama Am dan Kata Nama Khas',
    objektif:
      'Pada akhir PdP, murid dapat mengenal pasti dan membina sekurang-kurangnya 4 ayat menggunakan kata nama am dan kata nama khas dengan betul.',
    aktiviti:
      '1. Set induksi: Guru menunjukkan gambar suasana di sekolah.\n2. Aktiviti kumpulan: Murid mengelaskan kad perkataan kepada kata nama am dan khas.\n3. Penutup: Kuiz kilat dan rumusan PdP.',
    refleksi: '26/28 orang murid mencapai objektif pembelajaran. 2 orang murid diberi bimbingan pemulihan.',
    status: 'Selesai',
  },
  en: {
    masa: '09:30 - 10:30',
    subjek: 'Bahasa Inggeris',
    kelas: '4 Bestari',
    tajuk: 'Descriptive Adjectives — Places Around Us',
    objektif:
      'By the end of the lesson, pupils will be able to write at least 4 complete sentences using descriptive adjectives accurately.',
    aktiviti:
      '1. Warm-up: Teacher displays flashcards of Malaysian landmarks.\n2. Pair work: Pupils match adjectives and draft short descriptions.\n3. Wrap-up: Gallery walk and peer feedback.',
    refleksi: '27/28 pupils achieved the learning objective. 1 pupil received guided coaching.',
    status: 'Selesai',
  },
};

export const TEXT = {
  ms: {
    appTitle: 'Mudah RPH',
    appSubtitle: 'Studio Nota & Laporan RPH Guru',
    langLabel: 'Pilih bahasa antaramuka',
    logout: 'Log Keluar',

    // AuthForm
    badge: 'Portal Guru Dwibahasa',
    heroTitle: 'Tulis, susun & cetak laporan RPH dalam beberapa minit.',
    heroDesc: 'Direka ringkas supaya guru boleh fokus pada pengajaran.',
    feat1Title: 'Dwibahasa & Borang Pantas',
    feat1Desc: 'Tukar antaramuka BM atau English dengan 1 klik serta contoh templat segera.',
    feat2Title: 'Salin & Cetak PDF Rasmi',
    feat2Desc: 'Helaian laporan sedia dicetak bersama ruangan tandatangan pentadbir.',
    feat3Title: 'Privasi Akaun Terjamin',
    feat3Desc: 'Setiap rekod dilindungi oleh Row Level Security — hanya anda boleh akses.',
    tabLogin: 'Log Masuk',
    tabSignup: 'Daftar Baru',
    loginHeading: 'Selamat Kembali, Cikgu',
    loginSub: 'Masukkan email dan kata laluan untuk mengakses buku RPH anda.',
    signupHeading: 'Cipta Akaun Guru Baru',
    signupSub: 'Daftar sekali untuk mula menyimpan rekod RPH di awan.',
    emailLabel: 'Email Guru',
    emailPlaceholder: 'cikgu@sekolah.edu.my',
    passwordLabel: 'Kata Laluan',
    passwordHint: 'Minimum 6 aksara. Tampal kata laluan daripada pengurus kata laluan dibenarkan.',
    showPassword: 'Tunjukkan kata laluan',
    hidePassword: 'Sembunyikan kata laluan',
    loginBtn: 'Log Masuk ke Studio',
    signupBtn: 'Daftar Akaun Guru',
    switchToSignup: 'Belum ada akaun? Daftar baru',
    switchToLogin: 'Sudah ada akaun? Log masuk',

    // Dashboard & Filters
    welcomeLabel: 'Papan Pemuka RPH',
    statTotal: 'Jumlah RPH',
    statCompleted: 'Selesai',
    statDraft: 'Draf',
    statHint: 'Klik kad untuk tapis senarai',
    searchPlaceholder: 'Cari tajuk, subjek atau kelas...',
    searchAriaLabel: 'Cari rekod RPH',
    clearSearch: 'Kosongkan carian',
    filterAll: 'Semua',
    processing: 'Sedang memproses...',

    // RphForm
    createTitle: 'Tulis RPH Baru',
    editTitle: 'Edit RPH',
    editBadge: 'Mod Edit',
    fillSample: 'Isi Contoh',
    dateLabel: 'Tarikh',
    timeLabel: 'Masa',
    timePlaceholder: '08:00 - 09:00',
    subjectLabel: 'Subjek',
    statusLegend: 'Status RPH',
    classLabel: 'Kelas',
    classPlaceholder: '4 Bestari',
    topicLabel: 'Tajuk / Topik',
    topicPlaceholder: 'Kata Nama Am & Khas',
    objectiveLabel: 'Objektif Pembelajaran',
    objectivePlaceholder: 'Pada akhir PdP, murid dapat...',
    activityLabel: 'Aktiviti PdP',
    activityPlaceholder: '1. Set induksi...\n2. Aktiviti kumpulan...\n3. Penutup...',
    reflectionLabel: 'Refleksi',
    reflectionOptional: 'Pilihan',
    reflectionPlaceholder: '26/28 murid mencapai objektif...',
    saveNewBtn: 'Simpan RPH',
    saveEditBtn: 'Simpan Perubahan',
    cancelBtn: 'Batal',

    // RphList
    listTitle: 'Senarai Rekod RPH',
    loadingList: 'Memuatkan senarai RPH anda...',
    emptyTitle: 'Tiada rekod RPH ditemui',
    emptyDesc: 'Isi borang di sebelah kiri atau klik "Isi Contoh" untuk menulis nota RPH pertama anda.',
    classPrefix: 'Kelas',
    viewPrintBtn: 'Lihat & Cetak',
    editBtn: 'Edit',
    deleteBtn: 'Padam',

    // RphDetail
    sheetBadge: 'Helaian Laporan RPH Rasmi',
    sheetHeader: 'RANCANGAN PENGAJARAN HARIAN (RPH)',
    copyBtn: 'Salin Teks',
    copiedBtn: 'Disalin!',
    printBtn: 'Cetak / PDF',
    closeBtn: 'Tutup',
    metaDate: 'Tarikh',
    metaTime: 'Masa',
    metaSubject: 'Subjek',
    metaClass: 'Kelas',
    metaStatus: 'Status',
    metaTopic: 'Tajuk',
    secObjective: 'Objektif Pembelajaran',
    secActivity: 'Aktiviti PdP',
    secReflection: 'Refleksi',
    preparedBy: 'Disediakan oleh,',
    verifiedBy: 'Disemak oleh,',
    signatureRoleTeacher: 'Guru Mata Pelajaran',
    signatureRoleAdmin: 'Guru Besar / Pengetua',

    // Delete Dialog
    deleteTitle: 'Padam rekod RPH ini?',
    deleteDesc: 'Rekod ini akan dipadam secara kekal daripada pangkalan data anda dan tidak boleh dikembalikan.',
    deleteCancel: 'Batal',
    deleteConfirm: 'Ya, Padam',

    // Feedback
    msgLoginSuccess: 'Berjaya log masuk!',
    msgSignupSuccess: 'Akaun guru didaftarkan! Sila sahkan email (jika perlu) atau terus Log Masuk.',
    msgCreated: 'Rekod RPH berjaya disimpan!',
    msgUpdated: 'Rekod RPH berjaya dikemaskini!',
    msgDeleted: 'Rekod RPH telah dipadam.',
  },

  en: {
    appTitle: 'Mudah RPH',
    appSubtitle: 'Bilingual Lesson Plan Studio',
    langLabel: 'Select interface language',
    logout: 'Sign Out',

    // AuthForm
    badge: 'Bilingual Teacher Workspace',
    heroTitle: 'Write, organize & print daily lesson plans in minutes.',
    heroDesc: 'Designed with clarity so teachers can focus on teaching.',
    feat1Title: 'Bilingual & Fast Composer',
    feat1Desc: 'Switch between BM and English in 1 click, with instant sample templates.',
    feat2Title: 'Copy & Official PDF Print',
    feat2Desc: 'Clean printable lesson sheets complete with school sign-off lines.',
    feat3Title: 'Private Cloud Protection',
    feat3Desc: 'Protected by Row Level Security — only your account can view or edit your records.',
    tabLogin: 'Sign In',
    tabSignup: 'Create Account',
    loginHeading: 'Welcome Back, Teacher',
    loginSub: 'Enter your email and password to open your lesson plan book.',
    signupHeading: 'Create Teacher Account',
    signupSub: 'Register once to start saving your lesson plans securely in the cloud.',
    emailLabel: 'Teacher Email',
    emailPlaceholder: 'teacher@school.edu.my',
    passwordLabel: 'Password',
    passwordHint: 'Minimum 6 characters. Pasting from a password manager is supported.',
    showPassword: 'Show password',
    hidePassword: 'Hide password',
    loginBtn: 'Sign In to Studio',
    signupBtn: 'Create Teacher Account',
    switchToSignup: 'New here? Create an account',
    switchToLogin: 'Already have an account? Sign in',

    // Dashboard & Filters
    welcomeLabel: 'Lesson Plan Dashboard',
    statTotal: 'Total Plans',
    statCompleted: 'Completed',
    statDraft: 'Drafts',
    statHint: 'Click a card to filter list',
    searchPlaceholder: 'Search topic, subject, or class...',
    searchAriaLabel: 'Search lesson plans',
    clearSearch: 'Clear search',
    filterAll: 'All',
    processing: 'Processing...',

    // RphForm
    createTitle: 'New Lesson Plan',
    editTitle: 'Edit Plan',
    editBadge: 'Editing',
    fillSample: 'Fill Sample',
    dateLabel: 'Date',
    timeLabel: 'Time',
    timePlaceholder: '09:30 - 10:30',
    subjectLabel: 'Subject',
    statusLegend: 'Lesson Status',
    classLabel: 'Class',
    classPlaceholder: '4 Bestari',
    topicLabel: 'Lesson Topic',
    topicPlaceholder: 'Descriptive Adjectives',
    objectiveLabel: 'Learning Objectives',
    objectivePlaceholder: 'By the end of the lesson, pupils will be able to...',
    activityLabel: 'Teaching & Learning Activities',
    activityPlaceholder: '1. Warm-up...\n2. Group activity...\n3. Wrap-up...',
    reflectionLabel: 'Reflection',
    reflectionOptional: 'Optional',
    reflectionPlaceholder: '27/28 pupils achieved the objective...',
    saveNewBtn: 'Save Lesson Plan',
    saveEditBtn: 'Save Changes',
    cancelBtn: 'Cancel',

    // RphList
    listTitle: 'Saved Lesson Plans',
    loadingList: 'Loading your lesson plans...',
    emptyTitle: 'No lesson plans found',
    emptyDesc: 'Fill out the composer on the left or click "Fill Sample" to create your first plan.',
    classPrefix: 'Class',
    viewPrintBtn: 'View & Print',
    editBtn: 'Edit',
    deleteBtn: 'Delete',

    // RphDetail
    sheetBadge: 'Official Lesson Plan Sheet',
    sheetHeader: 'DAILY LESSON PLAN (RPH)',
    copyBtn: 'Copy Text',
    copiedBtn: 'Copied!',
    printBtn: 'Print / PDF',
    closeBtn: 'Close',
    metaDate: 'Date',
    metaTime: 'Time',
    metaSubject: 'Subject',
    metaClass: 'Class',
    metaStatus: 'Status',
    metaTopic: 'Topic',
    secObjective: 'Learning Objectives',
    secActivity: 'Teaching & Learning Activities',
    secReflection: 'Reflection',
    preparedBy: 'Prepared by,',
    verifiedBy: 'Verified by,',
    signatureRoleTeacher: 'Subject Teacher',
    signatureRoleAdmin: 'Headmaster / Principal',

    // Delete Dialog
    deleteTitle: 'Delete this lesson plan?',
    deleteDesc: 'This record will be permanently removed from your database and cannot be undone.',
    deleteCancel: 'Cancel',
    deleteConfirm: 'Yes, Delete',

    // Feedback
    msgLoginSuccess: 'Signed in successfully!',
    msgSignupSuccess: 'Account created! Verify your email (if required) or sign in now.',
    msgCreated: 'Lesson plan saved!',
    msgUpdated: 'Lesson plan updated!',
    msgDeleted: 'Lesson plan deleted.',
  },
};
