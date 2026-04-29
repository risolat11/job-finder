const saved = JSON.parse(localStorage.getItem("savedJobs")) || [];
const container = document.getElementById("savedJobs");

saved.forEach(job => {
  const div = document.createElement("div");
  div.classList.add("job");

  div.innerHTML = `
    <h3>${job.title}</h3>
    <p>${job.company}</p>
    <p>${job.location}</p>
  `;

  container.appendChild(div);
});
