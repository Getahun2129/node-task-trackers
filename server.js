const http = require("http");
const fs = require("fs");
const url = require("url");
const taskManager = require("./taskManager");

const PORT = 8000;

const server = http.createServer((req, res) => {

    // HOME PAGE
    if (req.url === "/" && req.method === "GET") {
        const html = fs.readFileSync("./public/index.html");
        res.writeHead(200, { "Content-Type": "text/html" });
        return res.end(html);
    }

    // TASK PAGE
    if (req.url === "/tasks" && req.method === "GET") {
        const tasks = taskManager.getTasks();
        let html = fs.readFileSync("./public/tasks.html", "utf-8");

        const taskList = tasks.map(task => `
            <li>
                ${task.title}
                <form method="POST" action="/delete-task" style="display:inline;">
                    <input type="hidden" name="id" value="${task.id}">
                    <button>Delete</button>
                </form>
            </li>
        `).join("");

        html = html.replace("{{tasks}}", taskList);

        res.writeHead(200, { "Content-Type": "text/html" });
        return res.end(html);
    }
     
    // style
    if (req.url === "/style.css") {
    const css = fs.readFileSync("./public/style.css");
    res.writeHead(200, { "Content-Type": "text/css" });
    return res.end(css);
     }
    // ADD TASK
    if (req.url === "/add-task" && req.method === "POST") {
        let body = "";

        req.on("data", chunk => {
            body += chunk.toString();
        });

        req.on("end", () => {
            const title = new URLSearchParams(body).get("title");
            taskManager.createTask(title);

            res.writeHead(302, { Location: "/tasks" });
            res.end();
        });
        return;
    }

    // DELETE TASK
    if (req.url === "/delete-task" && req.method === "POST") {
        let body = "";

        req.on("data", chunk => {
            body += chunk.toString();
        });

        req.on("end", () => {
            const id = new URLSearchParams(body).get("id");
            taskManager.deleteTask(id);

            res.writeHead(302, { Location: "/tasks" });
            res.end();
        });
        return;
    }

    res.writeHead(404);
    res.end("Page not found");
});

server.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});