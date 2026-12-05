import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { pathToFileURL } from "node:url";
import path from "node:path";

/**
 * Serves /api/chat and /api/contact directly during `npm run dev`
 * so serverless endpoints work locally without needing `vercel dev`.
 */
function localApiPlugin() {
  return {
    name: "local-vercel-api",
    configureServer(server) {
      const env = loadEnv(server.config.mode, process.cwd(), "");
      for (const [key, val] of Object.entries(env)) {
        if (!(key in process.env)) {
          process.env[key] = val;
        }
      }

      const routes = {
        "/api/chat": path.resolve(process.cwd(), "api/chat.js"),
        "/api/contact": path.resolve(process.cwd(), "api/contact.js"),
      };

      server.middlewares.use(async (req, res, next) => {
        const pathname = (req.url || "").split("?")[0];
        const handlerFile = routes[pathname];
        if (!handlerFile) return next();

        // Collect raw request body for Node http.IncomingMessage
        const chunks = [];
        req.on("data", (chunk) => chunks.push(chunk));
        req.on("end", async () => {
          try {
            const raw = Buffer.concat(chunks).toString("utf8");
            req.body = raw ? JSON.parse(raw) : {};
          } catch {
            req.body = {};
          }

          // Polyfill Vercel-style res.status().json() / res.status().end()
          const expressRes = {
            statusCode: 200,
            setHeader: (...args) => res.setHeader(...args),
            status(code) {
              res.statusCode = code;
              return this;
            },
            json(payload) {
              if (!res.headersSent) {
                res.setHeader("Content-Type", "application/json; charset=utf-8");
              }
              res.end(JSON.stringify(payload));
            },
            end(body) {
              res.end(body);
            },
          };

          try {
            const mod = await import(
              `${pathToFileURL(handlerFile).href}?t=${Date.now()}`
            );
            await mod.default(req, expressRes);
          } catch (err) {
            console.error(`Local API error (${pathname}):`, err);
            res.statusCode = 500;
            res.setHeader("Content-Type", "application/json; charset=utf-8");
            res.end(JSON.stringify({ error: "Local API handler failed." }));
          }
        });
      });
    },
  };
}

export default defineConfig({
  plugins: [react(), tailwindcss(), localApiPlugin()],
});
