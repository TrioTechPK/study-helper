function getSentences() {
  const text = document.getElementById("notesInput").value.trim();
  if (!text) return [];
  return text.split(".").map(s => s.trim()).filter(s => s.length > 5);
}

function generateFlashcards() {
  const sentences = getSentences();
  const output = document.getElementById("outputArea");
  output.innerHTML = "<h3>Your Flashcards:</h3>";

  sentences.forEach((sentence, index) => {
    output.innerHTML += `
      <div class="card">
        <strong>Card #${index + 1}:</strong><br>
        ${sentence}.
      </div>
    `;
  });
}
function generateQuiz() {
  const sentences = getSentences();
  const output = document.getElementById("outputArea");
  output.innerHTML = "<h3>Fill-in-the-Blank Quiz:</h3>";

  sentences.forEach((sentence, index) => {
    const words = sentence.split(" ");
    const targetIndex = words.findIndex(w => w.length > 5);
    if (targetIndex !== -1) {
      const answer = words[targetIndex];
      words[targetIndex] = "____";
      output.innerHTML += `
        <div class="card">
          <strong>Q${index + 1}:</strong> ${words.join(" ")}.<br><br>
          <details>
            <summary style="cursor:pointer; color:#22c55e;">Show Answer</summary>
            <p><strong>${answer}</strong></p>
          </details>
        </div>
      `;
    }
  });
}