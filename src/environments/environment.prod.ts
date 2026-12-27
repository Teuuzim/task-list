export const environment = {
  production: true,
  // Public Firebase web config (same project as environment.ts); access is
  // enforced by Firestore security rules, not by keeping these values secret.
  firebase: {
    apiKey: "AIzaSyBcLDtUOjFqr-T-Za5XpgkfjQPlGFEQuZA",
    authDomain: "task-list-c5c72.firebaseapp.com",
    projectId: "task-list-c5c72",
    storageBucket: "task-list-c5c72.firebasestorage.app",
    messagingSenderId: "189260179598",
    appId: "1:189260179598:web:54adf9d911362850d741df"
  }
};
