exports.seed = async function (knex) {
  const paises = [
    { nombre: "Ecuador", codigo: "ECU", capital: "Quito", continente: "América del Sur" },
    { nombre: "Colombia", codigo: "COL", capital: "Bogotá", continente: "América del Sur" },
    { nombre: "Perú", codigo: "PER", capital: "Lima", continente: "América del Sur" },
    { nombre: "Chile", codigo: "CHL", capital: "Santiago", continente: "América del Sur" },
    { nombre: "Argentina", codigo: "ARG", capital: "Buenos Aires", continente: "América del Sur" },
    { nombre: "Brasil", codigo: "BRA", capital: "Brasilia", continente: "América del Sur" },
    { nombre: "México", codigo: "MEX", capital: "Ciudad de México", continente: "América del Norte" },
    { nombre: "Canadá", codigo: "CAN", capital: "Ottawa", continente: "América del Norte" },
    { nombre: "España", codigo: "ESP", capital: "Madrid", continente: "Europa" },
    { nombre: "Francia", codigo: "FRA", capital: "París", continente: "Europa" },
    { nombre: "Japón", codigo: "JPN", capital: "Tokio", continente: "Asia" },
    { nombre: "Australia", codigo: "AUS", capital: "Canberra", continente: "Oceanía" }
  ];

  for (const pais of paises) {
    await knex("pais")
      .insert(pais)
      .onConflict("codigo")
      .ignore();
  }
};
