// Select elements
const form = document.getElementById("confidenceForm");
const resultBox = document.getElementById("result");
const progressBar = document.getElementById("progress");

// Questions (example structure)
const questions = [
    { id: "q1", weight: 2 },
    { id: "q2", weight: 3 },
    { id: "q3", weight: 5 }
];

// Calculate confidence score
function calculateScore() {
    let totalScore = 0;
    let maxScore = 0;

    questions.forEach(q => {
        const selected = document.querySelector(`input[name="${q.id}"]:checked`);
        if (selected) {
            totalScore += parseInt(selected.value) * q.weight;
        }
        maxScore += 5 * q.weight;
    });

    return Math.round((totalScore / maxScore) * 100);
}

const uploadForm = document.getElementById("bookUploadForm");

uploadForm.addEventListener("submit", function(e){

    e.preventDefault();

    const title = document.getElementById("bookTitle").value;
    const author = document.getElementById("authorName").value;

    document.getElementById("uploadMessage").innerHTML =
    `
    <h3>✅ Book Submitted Successfully!</h3>
    <p>Book: ${title}</p>
    <p>Author: ${author}</p>
    <p>Your book is waiting for admin approval.</p>
    `;

    uploadForm.reset();

});

// Update progress bar
function updateProgress() {
    let answered = 0;

    questions.forEach(q => {
        const selected = document.querySelector(`input[name="${q.id}"]:checked`);
        if (selected) answered++;
    });

    const percent = (answered / questions.length) * 100;
    progressBar.style.width = percent + "%";
}

// Show result
function showResult(score) {
    let message = "";

    if (score >= 80) {
        message = "🔥 Very High Confidence!";
    } else if (score >= 50) {
        message = "👍 متوسط Confidence";
    } else {
        message = "💡 Low Confidence — Keep Improving!";
    }

    resultBox.innerHTML = `
        <h2>Your Confidence Score: ${score}%</h2>
        <p>${message}</p>
    `;
}

// Event listeners for inputs
document.querySelectorAll("input[type=radio]").forEach(input => {
    input.addEventListener("change", updateProgress);
});

// Form submit
form.addEventListener("submit", function (e) {
    e.preventDefault();

    const score = calculateScore();
    showResult(score);
});