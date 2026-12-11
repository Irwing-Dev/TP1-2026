const app = require("express")();
const port = 8080;

app.set("view engine", "ejs");

app.get("/", (req, res) => {
    res.render("index");
})

app.get("/fala", (req, res) => {
    res.render("fala");
})

app.get("/falaae", (req, res) => {
    res.render("ae");
})

app.listen(port, () => console.log(`Servidor rodando em: http://localhost:${port}`));