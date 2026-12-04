const express = require("express");
const app = express();
const port = 8080;

let num = Math.floor(Math.random() * 31);

app.set('view engine', 'ejs');

app.get("/", (req, res) => {
    res.render("index");
});

app.post("/verificarnumero", (req, res) => {
    const randomnum = parseInt(req.body.randomnum);
    let result;
    if (randomnum == num) result = "Ah mlk, acertou miseravi";
    if (randomnum >= num + 5) result = "Quaaase mlk, foi muito alto";
    if (randomnum > num) result = "Quaaaaaaaaaaaase mlk, mas foi alto";
    if (randomnum <= num - 5) result = "Quaaase mlk, foi muito baixo";
    if (randomnum <= num) result = "Quaaaaaaaaaaase mlk, foi baixo";

    res.render("index", {x: result});
});

app.listen(port, () => console.log(`o servidor está rodando na casa do car- em: http://localhost:${port}`));