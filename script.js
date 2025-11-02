// Il tuo compito è creare un sito e-commerce per Smartphones. 
// L'homepage che stai per creare sarà la vetrina dei prodotti disponibili, con qualche informazione per ciascun prodotto. 
// Non sono richieste funzionalità di carrello/cassa.
// - Completa gli esercizi dall'1 al 6 SOLAMENTE con HTML
// - Completa gli altri esercizi con JS

//ESERCIZI IN HTML

// ESERCIZIO 1: Inserisci un tag h1 con il nome del tuo negozio
// ESERCIZIO 2: Aggiungi una tabella con i 5 prodotti più in vista del tuo negozio
// ESERCIZIO 3: Aggiungi per ogni prodotto un'immagine, un titolo, una descrizione e un prezzo
// ESERCIZIO 4: Per ogni elemento della tabella aggiungi un link di Amazon al prodotto esistente
// ESERCIZIO 5: Aggiungi un footer con il nome e l'indirizzo del tuo negozio
// ESERCIZIO 6: Aggiungi un campo testuale in cui l'utente può lasciare un commento su un prodotto (al momento non serve inserire nessuna "vera" funzionalità di POST/salvataggio!)

//ESERCIZI IN JS
// ESERCIZIO 7: Scrivi una funzione per cambiare il contenuto del tag h1 in qualcos'altro
function cambiaTitolo() {
  const h1 = document.querySelector("h1");
  h1.textContent = "Doveva essere un negozio, invece è una wishlist.";
}
// ESERCIZIO 8: Scrivi una funzione per cambiare il colore di background della pagina
function cambiaColoreSfondo() {
  document.body.style.backgroundColor = "#3c6589ff"; // Azzurro chiaro
}
// ESERCIZIO 9: Scrivi una funzione per cambiare l'indirizzo presente nel futuro in un altro, fittizio
function cambiaIndirizzoFooter() {
  const footer = document.querySelector("footer");
  footer.textContent = "Negozio di Smartphones - Via Fittizia 123, Città Esempio";
}
// ESERCIZIO 10: Scrivi una funzione per aggiungere una classe CSS ad ogni link Amazon della tabella usando il ciclo For
function aggiungiClasseLinkAmazon() {
  const linkAmazon = document.querySelectorAll("table a");
  for (let i = 0; i < linkAmazon.length; i++) {
    linkAmazon[i].classList.add("amazon-link");
  }
}

// ESERCIZIO 11: Scrivi una funzione per aggiungere/togliere una classe CSS a tutte le immagini della tabella; questa classe deve modificare la visibilità/invisibilità dell'immagine usando il ciclo For
function toggleVisibilitaImmagini() {
  const immagini = document.querySelectorAll("table img");
  for (let i = 0; i < immagini.length; i++) {
    immagini[i].classList.toggle("invisibile");
  }
}

// ESERCIZIO 12: Scrivi una funzione per cambiare il colore del prezzo di ogni prodotto in uno differente, ogni volta che viene invocata usando il ciclo For
function cambiaColorePrezzi() {
  const prezzi = document.querySelectorAll(".prezzo");
  for (let i = 0; i < prezzi.length; i++) {
    prezzi[i].style.color = i % 2 === 0 ? "red" : "blue";
  }
}

function ApplicaModifiche() {
  cambiaTitolo();
  cambiaColoreSfondo();
  cambiaIndirizzoFooter();
  aggiungiClasseLinkAmazon();
  toggleVisibilitaImmagini();
  cambiaColorePrezzi();
}

