const form = document.getElementById("skillForm");
const resultDiv = document.getElementById("result");
const recommendationsList = document.getElementById("recommendations");
const backBtn = document.getElementById("backBtn");

function getRecommendations(data) {
  const { interests, goals, experience, time } = data;
  const recs = [];

  if (interests.includes("design")) recs.push("UI/UX Design", "Front-end Development");
  if (interests.includes("problem-solving")) recs.push("Software Engineering", "Data Science");
  if (interests.includes("business")) recs.push("Digital Marketing", "No-Code Tools");
  if (interests.includes("gaming")) recs.push("Game Development", "3D Animation");
  if (goals === "start a business") recs.push("Web Development", "Automation Tools");
  if (goals === "build apps") recs.push("Mobile App Development", "React Native");
  if (experience === "beginner") recs.push("Intro to Programming", "HTML & CSS Basics");
  if (time < 5) recs.push("Short crash courses or YouTube tutorials");

  return [...new Set(recs)];
}

function getResourceLinks(skill) {
  const links = {
    "UI/UX Design": "https://www.figma.com/resources/learn-design/",
    "Front-end Development": "https://www.freecodecamp.org/learn/front-end-development-libraries/",
    "Software Engineering": "https://www.theodinproject.com/",
    "Data Science": "https://www.kaggle.com/learn",
    "Digital Marketing": "https://learndigital.withgoogle.com/digitalunlocked/course/digital-marketing",
    "No-Code Tools": "https://www.nocodetools.com/",
    "Game Development": "https://learn.unity.com/",
    "3D Animation": "https://www.blender.org/",
    "Web Development": "https://www.freecodecamp.org/learn",
    "Automation Tools": "https://zapier.com/learn/",
    "Mobile App Development": "https://reactnative.dev/docs/getting-started",
    "React Native": "https://reactnative.dev/",
    "Intro to Programming": "https://www.codecademy.com/learn/learn-how-to-code",
    "HTML & CSS Basics": "https://www.w3schools.com/html/",
    "Short crash courses or YouTube tutorials": "https://www.youtube.com/@freecodecamp"
  };
  return links[skill] || `https://www.google.com/search?q=${encodeURIComponent(skill)}`;
}

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const interests = Array.from(document.getElementById("interests").selectedOptions).map(
    (opt) => opt.value
  );
  const goals = document.getElementById("goals").value;
  const experience = document.getElementById("experience").value;
  const time = Number(document.getElementById("time").value);

  const recommendations = getRecommendations({ interests, goals, experience, time });

  recommendationsList.innerHTML = "";
  recommendations.forEach((skill) => {
    const li = document.createElement("li");
    li.innerHTML = `
      <span>${skill}</span>
      <a href="${getResourceLinks(skill)}" target="_blank">Learn</a>
    `;
    recommendationsList.appendChild(li);
  });

  form.classList.add("hidden");
  resultDiv.classList.remove("hidden");
});

backBtn.addEventListener("click", () => {
  resultDiv.classList.add("hidden");
  form.classList.remove("hidden");
});