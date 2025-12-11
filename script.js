
const text = document.getElementById("text");
const voicesSelect = document.getElementById("voices");
const speakBtn = document.getElementById("speakBtn");

let voices = [];

function loadVoices() {
  voices = speechSynthesis.getVoices();
  voicesSelect.innerHTML = "";

  voices.forEach((voice, index) => {
    const option = document.createElement("option");
    option.value = index;
    option.textContent = `${voice.name} (${voice.lang})`;
    voicesSelect.appendChild(option);
  });
}

speechSynthesis.onvoiceschanged = loadVoices;

speakBtn.addEventListener("click", () => {
  if (text.value.trim() === "") {
    alert("Please type something!");
    return;
  }

  const utter = new SpeechSynthesisUtterance(text.value);
  utter.voice = voices[voicesSelect.value];
  utter.rate = 1;
  utter.pitch = 1;

  speechSynthesis.speak(utter);
});
