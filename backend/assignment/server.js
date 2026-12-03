const http = require("http");

const server = http.createServer((req, res) => {

    console.log("URL:", req.url);
    console.log("Method:", req.method);

    if (req.url == "/home") {
        res.writeHead(200, { "Content-Type": "text/html" });

        res.end(`
            <h1>Welcome to Home</h1>
            <img src="https://picsum.photos/id/1015/200/150">

            <br><br>
            <a href="/about">About</a>
            <a href="/service">Service</a>
            <a href="/contact">Contact</a>
        `);
    }

    else if (req.url == "/about") {
        res.writeHead(200, { "Content-Type": "text/html" });

        res.end(`
            <h1>Welcome to About</h1>
            <img src="https://picsum.photos/id/1011/200/150">

            <br><br>
            <a href="/home">Home</a>
            <a href="/service">Service</a>
            <a href="/contact">Contact</a>
        `);
    }

    else if (req.url == "/service") {
        res.writeHead(200, { "Content-Type": "text/html" });

        res.end(`
            <h1>Welcome to Service</h1>
            <img src="https://picsum.photos/id/1025/200/150">

            <br><br>
            <a href="/home">Home</a>
            <a href="/about">About</a>
            <a href="/contact">Contact</a>
        `);
    }

    else if (req.url == "/contact" && req.method == "GET") {
        res.writeHead(200, { "Content-Type": "text/html" });

        res.end(`
            <h1>Contact Form</h1>
            <img src="https://picsum.photos/id/1012/200/150">

            <br><br>

            <a href="/home">Home</a>
            <a href="/about">About</a>
            <a href="/service">Service</a>

            <br><br>

            <form action="/contact" method="POST">

                <input type="text" name="name" placeholder="Enter Name">

                <br><br>

                <input type="email" name="email" placeholder="Enter Email">

                <br><br>

                <button type="submit">Submit</button>

            </form>
        `);
    }

   else if (req.url == "/contact" && req.method == "POST") {

    let body = [];

    req.on("data", (chunk) => {
        body.push(chunk);
    });

    req.on("end", () => {

        const buffer = Buffer.concat(body);
        const data = buffer.toString();

        const formData = new URLSearchParams(data);

        console.log("Name:", formData.get("name"));
        console.log("Email:", formData.get("email"));

        res.end("Form Submitted Successfully");

    });

}

    else {
        res.writeHead(404, { "Content-Type": "text/html" });
        res.end("<h1>Page Not Found</h1>");
    }

});

server.listen(3000, "127.0.0.1", () => {
    console.log("Server Started at port 3000");
});
