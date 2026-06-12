const express = require("express");

const app = express();

function gcd(a, b) {
    while (b !== 0) {
        let temp = b;
        b = a % b;
        a = temp;
    }
    return a;
}

function lcm(a, b) {
    return (a * b) / gcd(a, b);
}

app.get("/jannatulbakiya214_gmail_com", (req, res) => {

    const x = req.query.x;
    const y = req.query.y;

    const numX = Number(x);
    const numY = Number(y);

    const validX =
        Number.isInteger(numX) &&
        numX > 0;

    const validY =
        Number.isInteger(numY) &&
        numY > 0;

    if (!validX || !validY) {
        return res.send("NaN");
    }

    return res.send(String(lcm(numX, numY)));
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});