firebase.initializeApp({
  apiKey: "AIzaSyBojzjtRqTff7Un8u4Se1lZXa_SocUYlMg",
  authDomain: "projetotemperatura3103.firebaseapp.com",
  databaseURL: "https://projetotemperatura3103-default-rtdb.firebaseio.com",
  projectId: "projetotemperatura3103",
});
window.db = firebase.database();
window.tempRef = db.ref("temperatura");
window.histRef = db.ref("h");
