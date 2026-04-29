const jobs = [
  {
    id: 1,
    title: "Frontend Developer",
    company: "Google",
    location: "Remote"
  },
  {
    id: 2,
    title: "Backend Developer",
    company: "Amazon",
    location: "USA"
  },
  {
    id: 3,
    title: "Full Stack Developer",
    company: "Meta",
    location: "Remote"
  }
];

const jobsContainer = document.getElementById("jobs");
const searchInput = document.getElementById("search");

function displayJobs(data) {
  jobsContainer.innerHTML = "";
  data.forEach(job => {
    const div = document.createElement("div");
    div.classList.add("job");

    div.innerHTML = `
      <h3>${job.title}</h3>
      <p>${job.company}</p>
      <p>${job.location}</p>
    `;

    div.onclick = () => {
      localStorage.setItem("selectedJob", JSON.stringify(job));
      window.location.href = "job.html";
    };

    jobsContainer.appendChild(div);
  });
}

searchInput.addEventListener("input", () => {
  const keyword = searchInput.value.toLowerCase();
  const filtered = jobs.filter(job =>
    job.title.toLowerCase().includes(keyword)
  );
  displayJobs(filtered);
});

displayJobs(jobs);
