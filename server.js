let paalla = false;

function teeKahvi(paalla) {
  return new Promise((resolve, reject) => {
    console.log("Käynnistetaan kahvikone...");

    setTimeout(() => {
      if (paalla) {
        resolve("Kahvi on valmis!");
      } else {
        reject("Kahvikone on poissa paaltä. Laita se päälle ensin!");
      }
    }, 2000);
  });
}

const express = require("express");
const app = express();
const PORT = 3000;

app.listen(PORT, () => {
  console.log(
    `Kahvikone serveri käynnissä osoiteessa http://localhost:${PORT}`,
  );
});

app.get("/set/on", (req, res) => {
  paalla = true;
  res.send("Kahvikone on PÄÄLLÄ");
});

app.get("/set/off", (req, res) => {
  paalla = false;
  res.send("Kahvikone on POIS PÄÄLTÄ");
});

app.get("/kahvi", (req, res) => {
  teeKahvi(paalla)
    .then((message) => res.send(message))
    .catch((error) => res.status(400).send(error));
});

app.get("/vaihda", (req, res) => {
  paalla = !paalla;
  res.send(`Kahvikone on nyt ${paalla ? "PÄÄLLÄ" : "POIS PÄÄLTÄ"}`);
});
