const API = "http://localhost:3001";
const $ = (id) => document.getElementById(id);
const form = $("form-pais");

async function solicitud(ruta, opciones = {}) {
  const respuesta = await fetch(`${API}${ruta}`, {
    ...opciones,
    headers: { "Content-Type": "application/json", ...(opciones.headers || {}) }
  });
  const datos = respuesta.status === 204 ? null : await respuesta.json();
  if (!respuesta.ok) {
    const detalle = datos?.detalles ? datos.detalles.join("; ") : (datos?.error || "Error en la solicitud");
    throw new Error(detalle);
  }
  return datos;
}

function mensaje(texto, error = false) {
  $("mensaje").textContent = texto;
  $("mensaje").className = error ? "error" : "ok";
}

async function salud() {
  try {
    const s = await solicitud("/api/salud");
    $("estado").textContent = `Backend: ${s.backend} | MySQL: ${s.base_datos}`;
    $("estado").style.color = "#15803d";
  } catch {
    $("estado").textContent = "Servicio no disponible. Compruebe los contenedores.";
    $("estado").style.color = "#b91c1c";
  }
}

async function cargar() {
  try {
    const paises = await solicitud("/api/pais");
    $("lista").replaceChildren();
    paises.forEach(p => {
      const tr = document.createElement("tr");
      [p.nombre, p.codigo, p.capital, p.continente].forEach(v => {
        const td = document.createElement("td"); td.textContent = v; tr.appendChild(td);
      });
      const td = document.createElement("td");
      const editar = document.createElement("button");
      editar.textContent = "Editar"; editar.className = "editar";
      editar.onclick = () => {
        $("id").value = p.id; $("nombre").value = p.nombre;
        $("codigo").value = p.codigo; $("capital").value = p.capital;
        $("continente").value = p.continente; $("titulo-form").textContent = "Editar país";
        window.scrollTo({top: 0, behavior: "smooth"});
      };
      const eliminar = document.createElement("button");
      eliminar.textContent = "Eliminar"; eliminar.className = "eliminar";
      eliminar.onclick = async () => {
        if (!confirm(`¿Eliminar ${p.nombre}?`)) return;
        try { await solicitud(`/api/pais/${p.id}`, {method:"DELETE"}); mensaje("País eliminado."); await cargar(); }
        catch(e) { mensaje(e.message, true); }
      };
      td.append(editar, eliminar); tr.appendChild(td); $("lista").appendChild(tr);
    });
    if (!paises.length) $("lista").textContent = "No hay países registrados.";
  } catch (e) {
    mensaje(`No se pudo cargar el catálogo: ${e.message}`, true);
  }
}

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  const id = $("id").value;
  const datos = {
    nombre: $("nombre").value.trim(),
    codigo: $("codigo").value.trim().toUpperCase(),
    capital: $("capital").value.trim(),
    continente: $("continente").value.trim()
  };
  try {
    await solicitud(id ? `/api/pais/${id}` : "/api/pais", {
      method: id ? "PUT" : "POST", body: JSON.stringify(datos)
    });
    mensaje(id ? "País actualizado correctamente." : "País creado correctamente.");
    form.reset(); $("id").value = ""; $("titulo-form").textContent = "Registrar país";
    await cargar();
  } catch (err) { mensaje(err.message, true); }
});

$("cancelar").onclick = () => {
  form.reset(); $("id").value = ""; $("titulo-form").textContent = "Registrar país"; mensaje("");
};
$("recargar").onclick = async () => { await salud(); await cargar(); };
(async () => { await salud(); await cargar(); setInterval(salud, 10000); })();
