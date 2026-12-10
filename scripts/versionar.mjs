// Ejecutar con node scripts/versionar.mjs antes del commit si cambian los recursos.
import { createHash } from "node:crypto";
import { readFileSync, writeFileSync } from "node:fs";

const root = new URL("../", import.meta.url);
const hashes = new Map();

function versionar(url, ruta) {
  if (!hashes.has(ruta)) {
    const bytes = readFileSync(new URL(ruta, root));
    hashes.set(
      ruta,
      createHash("sha256").update(bytes).digest("hex").slice(0, 12),
    );
  }
  return ruta + "?v=" + hashes.get(ruta);
}

// El HTML debe apuntar a la versión final del CSS y del JS.
for (const archivo of ["css/estilos.css", "js/app.js", "index.html"]) {
  const destino = new URL(archivo, root);
  const origen = readFileSync(destino, "utf8");
  const actualizado = origen.replace(
    /((?:images|css|js)\/[\w.-]+\.(?:png|webp|svg|jpe?g|css|js))(?:\?v=[\da-f]+)?/g,
    versionar,
  );
  if (actualizado !== origen) writeFileSync(destino, actualizado);
}
