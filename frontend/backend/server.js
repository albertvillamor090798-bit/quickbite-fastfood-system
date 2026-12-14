const express = require("express");
const app = express();

app.use(express.json());

app.post("/order", (req, res) => {

    const order = req.body;

    res.json({
        message: "Order received successfully",
        order: order
    });

});

app.listen(3000, () => {
    console.log("Server running on port 3000");
});
