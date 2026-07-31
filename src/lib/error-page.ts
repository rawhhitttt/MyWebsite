export function renderErrorPage(): string {
  return `<!DOCTYPE html>
<html lang="en" class="dark">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>500 — Server Error</title>
    <style>
      body { background-color: #121212; color: #f8f8f8; font-family: system-ui, sans-serif; display: flex; height: 100vh; align-items: center; justify-content: center; margin: 0; }
      .card { text-align: center; max-width: 420px; padding: 2rem; border-radius: 1.5rem; background: #1e1e1e; border: 1px solid rgba(255,255,255,0.1); }
      h1 { font-size: 3rem; margin: 0 0 0.5rem 0; color: #eb5e28; }
      p { opacity: 0.7; font-size: 0.95rem; margin-bottom: 1.5rem; }
      a { display: inline-block; background: #eb5e28; color: #fff; text-decoration: none; padding: 0.75rem 1.5rem; border-radius: 9999px; font-weight: 600; }
    </style>
  </head>
  <body>
    <div class="card">
      <h1>500</h1>
      <p>Something went wrong on our end. Please try refreshing or go back home.</p>
      <a href="/">Go Home</a>
    </div>
  </body>
</html>`;
}
