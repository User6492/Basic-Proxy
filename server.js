const express = require('express');
const fetch = require('node-fetch');
const app = express();

app.get('/', async (req, res) => {
    const target = req.query.url;

    if (!target) {
        return res.send(`
            <h2>Simple Proxy</h2>
            <form>
                <input name="url" placeholder="Enter URL" />
                <button>Go</button>
            </form>
        `);
    }

    try {
        const response = await fetch(target);
        let body = await response.text();

        // Basic fix for relative links
        body = body.replace(/(href|src)=["']\//g, `$1="${target}/`);

        res.send(body);
    } catch (err) {
        res.send("Error loading site");
    }
});

app.listen(3000, () => console.log("Running"));
