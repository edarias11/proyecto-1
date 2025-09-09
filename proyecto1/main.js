// Datos JSON para Dashboard
const data = [
  { nombre: "Elias", edad: 25, categoria: "Desarrollador" },
  { nombre: "Ana", edad: 30, categoria: "Diseñadora" },
  { nombre: "Carlos", edad: 28, categoria: "Desarrollador" },
  { nombre: "Maria", edad: 32, categoria: "QA" },
];

// Referencias DOM
const tableBody = document.getElementById("tableBody");
const searchName = document.getElementById("searchName");
const filterCategory = document.getElementById("filterCategory");

// Llenar select con categorías únicas
const categorias = [...new Set(data.map((d) => d.categoria))];
categorias.forEach((cat) => {
  const option = document.createElement("option");
  option.value = cat;
  option.textContent = cat;
  filterCategory.appendChild(option);
});

// Renderizar tabla
function renderTable(filteredData) {
  tableBody.innerHTML = "";
  filteredData.forEach((item) => {
    const row = document.createElement("tr");
    row.innerHTML = `<td>${item.nombre}</td><td>${item.edad}</td><td>${item.categoria}</td>`;
    tableBody.appendChild(row);
  });
}

// Filtrado
function filterData() {
  const nameFilter = searchName.value.toLowerCase();
  const categoryFilter = filterCategory.value;

  const filtered = data.filter((item) => {
    return (
      item.nombre.toLowerCase().includes(nameFilter) &&
      (categoryFilter === "" || item.categoria === categoryFilter)
    );
  });

  renderTable(filtered);
}

searchName.addEventListener("input", filterData);
filterCategory.addEventListener("change", filterData);

// Inicial render
renderTable(data);

// Canvas simple: gráfico de barras
const canvas = document.getElementById("canvasChart");
const ctx = canvas.getContext("2d");
const valores = [25, 30, 28, 32];
ctx.fillStyle = "teal";
valores.forEach((val, i) => {
  ctx.fillRect(i * 70 + 20, 150 - val * 3, 50, val * 3);
});
