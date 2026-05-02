const preview = document.getElementById("preview");

function render() {
  const data = JSON.parse(localStorage.getItem("resume") || "{}");
  preview.innerHTML = `
    <h1 class="text-2xl font-bold">${data.name || ""}</h1>
    <p>${data.role || ""}</p>
    <p>${data.skills || ""}</p>
  `;
}

function saveData() {
  const data = {
    name: document.getElementById("name").value,
    role: document.getElementById("role").value,
    skills: document.getElementById("skills").value
  };
  localStorage.setItem("resume", JSON.stringify(data));
  render();
}

function downloadPDF() {
  html2pdf().from(preview).save();
}

render();
