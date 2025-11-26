const express = require("express")
const { getFoodItems } = require("./routes/food.controller")
const app = express()
const port = 3000

app.get("/getMenu", (req, res) => {
    getFoodItems(req, res);
})

app.listen(port, () => {
    console.log(`Example app listening at http://localhost:${port}`)
})