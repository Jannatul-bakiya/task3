const express = require("express");
const app = express();

function gcd(a, b) {
    while (b !== 0) {
        let t = b;
        b = a % b;
        a = t;
    }
    return a;
}

function lcm(a, b) {
    return (a / gcd(a, b)) * b; // IMPORTANT FIX
}

app.get("/jannatulbakiya214_gmail_com", (req, res) => {
    const x = Number(req.query.x);
    const y = Number(req.query.y);

    if (!Number.isInteger(x) || !Number.isInteger(y) || x <= 0 || y <= 0) {
        return res.send("NaN");
    }

    const result = lcm(x, y);

    return res.send(result.toString());
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log("Server running"));