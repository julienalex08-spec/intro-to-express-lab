const express = require("express");
const morgan = require("morgan");

const app = express();

app.use(morgan("dev"));

app.get("/greeting/:username", (req, res) => {
  const name = req.params.username;
  res.send(`Hello ${name}`);
});

app.get("/home", (req, res) => {
  res.send("home page");
});

app.get("/roll/:number", (req, res) => {
  const max = Number(req.params.number);
  const roll = Math.floor(Math.random() * (max + 1));
  res.send(`you rolled a ${roll}`);
});

app.get("/collectibles/:index", (req, res) => {
    const collectibles = [
    { name: 'shiny ball', price: 5.95 },
    { name: 'autographed picture of a dog', price: 10 },
    { name: 'vintage 1970s yogurt SOLD AS-IS', price: 0.99 }
  ];
const index = Number(req.params.index);
  const item = collectibles[index];

  if (!item) {
    return res.send("this item is not out yet")
}
  
    res.send(`So, you want the ${item.name}? For ${item.price}, it can be yours!`);

    
});

const shoes = [
  { name: "Birkenstocks", price: 50, type: "sandal" },
  { name: "Air Jordans", price: 500, type: "sneaker" },
  { name: "Air Mahomeses", price: 501, type: "sneaker" },
  { name: "Utility Boots", price: 20, type: "boot" },
  { name: "Velcro Sandals", price: 15, type: "sandal" },
  { name: "Jet Boots", price: 1000, type: "boot" },
  { name: "Fifty-Inch Heels", price: 175, type: "heel" }
];


    app.get("/shoes", (req, res) => {
  let results = shoes;

  const minPrice = Number(req.query["min-price"]);
  const maxPrice = Number(req.query["max-price"]);
  const type = req.query.type;

  if (!isNaN(minPrice)) {
    results = results.filter(shoe => shoe.price >= minPrice);
  }

  if (!isNaN(maxPrice)) {
    results = results.filter(shoe => shoe.price <= maxPrice);
  }

  if (type) {
    results = results.filter(shoe => shoe.type === type);
  }

  if (results.length === 0) {
    return res.send("No shoes match your search.");
  }

  let response = "Available shoes:\n\n";

  results.forEach(shoe => {
    response += `${shoe.name} — $${shoe.price} (${shoe.type})\n`;
  });

  res.send(response);
});



app.listen(3000, () => {
  console.log("Listening on port 3000");
});
