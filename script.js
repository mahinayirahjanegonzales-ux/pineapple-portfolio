const hireBtn = document.getElementById("hireBtn");
const resumeBtn = document.getElementById("resumeBtn");
const hireModal = document.getElementById("hireModal");
const resumeModal = document.getElementById("resumeModal");
const closeHire = document.getElementById("closeHire");
const closeResume = document.getElementById("closeResume");

hireBtn.onclick = () => hireModal.style.display = "flex";
resumeBtn.onclick = () => resumeModal.style.display = "flex";

closeHire.onclick = () => hireModal.style.display = "none";
closeResume.onclick = () => resumeModal.style.display = "none";

window.onclick = (e) => {
  if (e.target === hireModal) hireModal.style.display = "none";
  if (e.target === resumeModal) resumeModal.style.display = "none";
};
