export  function renderHomePage(){


  return `
  <!doctype html>
  <html lang="es">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width,initial-scale=1">
    <title>Página de Inicio - SuperHéroes</title>

    <style>
      :root{--bg:#0f1724;--card:#0b1220;--accent:#06b6d4;--text:#e6f0f2}
      *{box-sizing:border-box}
      body{
        margin:0;min-height:100vh;display:flex;align-items:center;justify-content:center;
        background:linear-gradient(180deg,var(--bg),#071025);
        font-family:Inter,system-ui,Segoe UI,Arial;color:var(--text)
      }
      .card{
        width:min(720px,92%);
        background:linear-gradient(180deg,rgba(255,255,255,0.02),rgba(0,0,0,0.05));
        padding:28px;border-radius:12px;
        box-shadow:0 6px 24px rgba(2,6,23,0.6);
        border:1px solid rgba(255,255,255,0.03)
      }
      h1{margin:0 0 8px;font-size:28px}
      p{margin:0 0 18px;line-height:1.45;color:rgba(230,240,242,0.9)}
      .actions{display:flex;gap:10px;margin-bottom:12px}
      a.button{
        padding:10px 14px;border-radius:8px;text-decoration:none;
        font-weight:600;background:var(--accent);color:#022;
        box-shadow:0 6px 18px rgba(6,182,212,0.14)
      }
      a.ghost{
        background:transparent;border:1px solid rgba(255,255,255,0.06);
        color:var(--text)
      }
      footer{margin-top:18px;font-size:13px;color:rgba(230,240,242,0.7)}
      @media(max-width:420px){h1{font-size:22px}}
    </style>
  </head>

  <body>
    <main class="card">
      <h1>Bienvenido a SuperHéroes</h1>
      <p>Esta es una página de inicio mínima para tu API de superhéroes. Desde aquí podés navegar a los endpoints.</p>

      <div class="actions">
        <a class="button" href="/api/heroes">Ver todos los héroes</a>
      </div>

      <div class="actions">
        <a class="button" href="/api/heroes/ID_AQUI">Buscar por ID</a>

       
      </div>

      
      <div class="actions">
        <a class="button" href="/api/heroes/buscar/atributo/valor">Buscar por atributo</a>
      </div>

      <div class="actions">
        <a class="button" href="/api/heroes/mayores-30">Héroes mayores de 30</a>
      </div>

      <div class="actions">
        <a class="button" href="/api/crear">crear super heroe</a>
      </div>

<div class="actions">
        <a class="button" href="/api/eliminarSuperheroe">eliminar super heroe</a>
      </div>

 
</div>




      <footer>
        <p>API de Superhéroes </p>
      </footer>
    </main>
  </body>
  </html>
  `;
}

