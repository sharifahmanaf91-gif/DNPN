// ============================================================
//  TETAPAN LAMAN
// ============================================================
window.APP_CONFIG = {
  // E-mel Google pensyarah yang boleh buka "Dashboard Pensyarah".
  // Mesti sama dengan senarai dalam firestore.rules.
  teacherEmails: ["EMAIL_PENSYARAH@gmail.com"],

  // Tampal config dari Firebase Console → Project settings → Your apps → Web app.
  // Selagi apiKey kosong, laman berjalan dalam "mod tempatan":
  // tiada log masuk, markah hanya disimpan dalam peranti pelajar.
  firebase: {
    apiKey: "",
    authDomain: "",
    projectId: "",
    storageBucket: "",
    messagingSenderId: "",
    appId: "",
  },
};
