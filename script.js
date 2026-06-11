// handling events and collecting the file

const zone = document.querySelector(".drop-zone");
const fileInput = document.getElementById("fileInput");
let file;
let headers = [];
let parsedData = [];

// variables for select elements
const xAxisSelect = document.getElementById("x-axis");
const yAxisSelect = document.getElementById("y-axis");
const chartTypeSelect = document.getElementById("chart-type");
const categorySelect = document.getElementById("category");
const drawBtn = document.getElementById("draw-btn");

const backgroundColor = {
  // ASTON MARTIN
  "Aston Martin": "#006F62",
  "Aston Martin Thor Team": "#006F62",
  "Heart of Racing Team": "#006F62",
  7: "#006F62",
  9: "#2FAF9D",

  // TOYOTA
  Toyota: "#D6001C",
  "Toyota Racing": "#D6001C",
  "007": "#D6001C",
  "008": "#FF4D63",

  // FERRARI
  Ferrari: "#DC0000",
  "Ferrari AF Corse": "#DC0000",
  "AF Corse": "#DC0000",
  "Vista AF Corse": "#DC0000",
  50: "#DC0000",
  51: "#FF5A5A",
  83: "#B00000",
  21: "#FF8080",
  54: "#FF9D9D",

  // CADILLAC
  Cadillac: "#C9C9C9",
  "Cadillac Hertz Team Jota": "#C9C9C9",
  12: "#C9C9C9",
  38: "#8F8F8F",

  // BMW
  BMW: "#0066B1",
  "BMW M Team WRT": "#0066B1",
  "Team WRT": "#0066B1",
  15: "#0066B1",
  20: "#4DA3FF",
  32: "#7DBDFF",
  69: "#A6D1FF",

  // GENESIS
  Genesis: "#F97316",
  "Genesis Magma Racing": "#F97316",
  17: "#F97316",
  19: "#FFB066",

  // ALPINE
  Alpine: "#0090FF",
  "Alpine Endurance Team": "#0090FF",
  35: "#0090FF",
  36: "#66BDFF",

  // PEUGEOT
  Peugeot: "#8B8B8B",
  "Peugeot Totalenergies": "#8B8B8B",
  93: "#8B8B8B",
  94: "#C0C0C0",

  // MCLAREN
  McLaren: "#FF8700",
  "Garage 59": "#FF8700",
  10: "#FF8700",
  58: "#FFB25C",

  // CORVETTE
  Corvette: "#FFD100",
  "TF Sport": "#FFD100",
  "Racing Team Turkey by TF": "#FFE066",
  33: "#FFD100",
  34: "#FFE066",

  // MERCEDES
  Mercedes: "#00D2BE",
  "Iron Lynx": "#00D2BE",
  61: "#00D2BE",
  79: "#66F2E0",

  // FORD
  Ford: "#003399",
  "Proton Competition": "#003399",
  77: "#003399",
  88: "#5C85FF",

  // LEXUS
  Lexus: "#9E9E9E",
  "Akkodis ASP Team": "#9E9E9E",
  78: "#9E9E9E",
  87: "#C7C7C7",

  // PORSCHE
  Porsche: "#E60012",
  "Manthey DK Engineering": "#E60012",
  "The Bend Manthey": "#FF5A5A",
  91: "#E60012",
  92: "#FF5A5A",
};

// event listeners

zone.addEventListener("dragover", (e) => {
  e.preventDefault();
  zone.classList.add("dragover");
});

zone.addEventListener("dragleave", () => {
  zone.classList.remove("dragover");
});

fileInput.addEventListener("change", (e) => {
  file = e.target.files[0];
  handleFile(file);

  alert(`${file.name} has been uploaded successfully.`);
});

zone.addEventListener("drop", (e) => {
  e.preventDefault();
  zone.classList.remove("dragover");
  file = e.dataTransfer.files[0];
  handleFile(file);
  alert(`${file.name} has been uploaded successfully.`);
  // console.log(file);
});

// handling the file thats been collected via drag and drop/ file dialog

// parsing via papaparse

function handleFile(file) {
  Papa.parse(file, {
    header: true,
    delimiter: ";",
    complete: function (results) {
      parsedData = results.data;
      headers = results.meta.fields;
      populateSelect(xAxisSelect, headers);
      populateSelect(yAxisSelect, headers);
      populateSelect(chartTypeSelect, ["line", "bar", "scatter"]);
      if (file.name.includes("Analysis")) {
        populateSelect(categorySelect, ["HYPERCAR", "LMGT3"]);
      }
      // const labels = parsedData.map((row) => row.POS);
      // const gaps = parsedData.map((row) => Number(row.GAP_FIRST));
      // renderChart(labels, gaps);
    },
  });
}

// CHART
// let chart;
// function renderChart(labels, data) {
//   const ctx = document.getElementById("chart");

//   if (chart) chart.destroy();

//   chart = new Chart(ctx, {
//     type: "bar",
//     data: {
//       labels,
//       datasets: [
//         {
//           label: "Gap",
//           data,
//         },
//       ],
//     },
//     options: {
//       responsive: true,
//       maintainAspectRatio: false,
//     },
//   });
//   ctx.classList.add("active");
// }

// showing parameters with a pop up modal when queried via search-bar

const modalElement = document.getElementById("exampleModalCenteredScrollable");
const modal = new bootstrap.Modal(modalElement);
const searchBar = document.querySelector(".search-bar");
const modalBody = document.querySelector(".modal-body");
const modalTitle = document.querySelector(".modal-title");

searchBar.addEventListener("input", displayParam);

function displayParam() {
  let query = searchBar.value;
  if (query.trim().toLowerCase() === "parameters") {
    modalTitle.innerHTML = "Parameters";
    modalBody.innerHTML = "";
    const ol = document.createElement("ol");

    headers.forEach((header) => {
      const li = document.createElement("li");
      li.textContent = header;
      ol.appendChild(li);
    });
    modalBody.appendChild(ol);
    modal.show();
  } else if (headers.includes(query.trim().toUpperCase())) {
    modalTitle.innerHTML = `${query}`;
    modalBody.innerHTML = "";
    const ol = document.createElement("ol");
    const values = parsedData.map((row) => row[query]);

    values.forEach((value) => {
      const li = document.createElement("li");
      li.textContent = value;
      ol.appendChild(li);
    });
    modalBody.appendChild(ol);
    modal.show();
  }
}

// populating the select elements (x axis, y axis, chart type, category) after user uploads the file

function populateSelect(selectElement, options) {
  selectElement.innerHTML = "";

  options.forEach((option) => {
    const opt = document.createElement("option");

    opt.value = option;
    opt.textContent = option;

    selectElement.appendChild(opt);
  });
}

// adding listeners to the select elements and getting the values to then call the chart function

// xAxisSelect.addEventListener("change", updateChart);
// yAxisSelect.addEventListener("change", updateChart);
// chartTypeSelect.addEventListener("change", updateChart);

drawBtn.addEventListener("click", updateChart);

function updateChart() {
  const xAxis = xAxisSelect.value;
  const yAxis = yAxisSelect.value;
  const chartType = chartTypeSelect.value;
  const category = categorySelect.value;
  if (
    file.name.includes("Analysis") &&
    (!xAxis || !yAxis || !chartType || !category)
  )
    return;
  if (!xAxis || !yAxis || !chartType) return;

  // FILTER CATEGORY
  let filteredData = parsedData;

  if (file.name.includes("Analysis")) {
    filteredData = parsedData.filter((row) => row.CLASS === category);
  }

  // SCATTER CHART
  if (chartType === "scatter") {
    const groups = {};

    // GROUP ROWS
    filteredData.forEach((row) => {
      const key = row[xAxis];
      if (!groups[key]) {
        groups[key] = [];
      }
      groups[key].push(row);
    });

    const scatterData = [];
    // ITERATE GROUPS
    for (const group in groups) {
      const rows = groups[group];

      // SORT FASTEST
      rows.sort((a, b) => convertLap(a[yAxis]) - convertLap(b[yAxis]));

      // TAKE TOP 10
      const top10 = rows.slice(0, 10);

      // CREATE SCATTER POINTS
      top10.forEach((row) => {
        scatterData.push({
          x: group,
          y: Number(convertLap(row[yAxis])),
        });
      });
    }

    renderScatterChart(scatterData);

    return;
  }

  // BAR / LINE
  const labels = filteredData.map((row) => row[xAxis]);
  const data = filteredData.map((row) => Number(row[yAxis]));
  renderChart(labels, data, chartType);

  // const labels = parsedData.map((row) => row[xAxis]);
  // const data = parsedData.map((row) => Number(row[yAxis]));
  // renderChart(labels, data, chartType, category);
}

//helper function that fetches bg color for each unique team/number/manufacturer

// converting xx:xx.xxx laptime into seconds

function convertLap(lapTime) {
  lapTimeArr = lapTime.split(":");
  return Number(lapTimeArr[0]) * 60 + Number(lapTimeArr[1]);
}

// renderChart bar/line chart
let chart;
function renderChart(labels, data, type) {
  const ctx = document.getElementById("chart");

  if (chart) chart.destroy();

  chart = new Chart(ctx, {
    type: type,
    data: {
      labels: labels,
      datasets: [
        {
          label: yAxisSelect.value,
          data: data,
        },
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
    },
  });
  ctx.classList.add("active");
}

// SCATTER CHART
function renderScatterChart(scatterData) {
  const ctx = document.getElementById("chart");

  if (chart) chart.destroy();

  chart = new Chart(ctx, {
    type: "scatter",

    data: {
      datasets: [
        {
          label: yAxisSelect.value,
          data: scatterData,
          pointBackgroundColor: scatterData.map(
            (point) => backgroundColor[point.x]
          ),
          pointRadius: 6
        },
      ],
    },

    options: {
      responsive: true,
      maintainAspectRatio: false,
      scales: {
        x: {
          type: "category",
        },
      },
    },
  });

  ctx.classList.add("active");
}
