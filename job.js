const job = JSON.parse(localStorage.getItem("selectedJob"));
const container = document.getElementById("jobDetail");

container.innerHTML = `
  <h2>${job.title}</h2>
  <p>Company: ${job.company}</p>
  <p>Location: ${job.location}</p>
`;

function saveJob() {
  let saved = JSON.parse(localStorage.getItem("savedJobs")) || [];
  saved.push(job);
  localStorage.setItem("savedJobs", JSON.stringify(saved));
  alert("Saved!");
}
