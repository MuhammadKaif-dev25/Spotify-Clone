// ---- Elements ----
let askInput = document.getElementById("ask-input");
let askBtn = document.getElementById("ask-btn");
let answerBox = document.getElementById("answer-box");
let viewLastAnswerLink = document.getElementById("view-last-answer");

let lastAnswer = ""; // remembers the most recent answer for "View last answer"

// ---- Enable the Ask button only once the user has typed something ----
askInput.addEventListener("input", () => {
    if (askInput.value.trim().length > 0) {
        askBtn.disabled = false;
        askBtn.classList.add("active");
    } else {
        askBtn.disabled = true;
        askBtn.classList.remove("active");
    }
});

// ---- Handle asking a question ----
// NOTE: this is a placeholder response, not a real AI call yet.
// Once your Express + AI backend route exists, replace the contents
// of this function with a fetch() to that route instead.
function getPlaceholderAnswer(question) {
    let lowerQ = question.toLowerCase();

    if (lowerQ.includes("cancel") || lowerQ.includes("subscription")) {
        return "You can cancel your Premium subscription anytime from Account settings > Subscription. Your Premium features stay active until the end of your current billing period.";
    }
    if (lowerQ.includes("password")) {
        return "To reset your password, go to the login page and select 'Forgot password'. We'll send a reset link to your registered email.";
    }
    if (lowerQ.includes("price") || lowerQ.includes("plan") || lowerQ.includes("premium")) {
        return "We offer three Premium plans: Individual, Student, and Duo. You can compare pricing and features on the Premium page.";
    }

    return "Thanks for your question! This is a placeholder response — once the AI backend is connected, this box will show a real generated answer based on what you asked.";
}

askBtn.addEventListener("click", () => {
    let question = askInput.value.trim();
    if (!question) return;

    let answer = getPlaceholderAnswer(question);
    lastAnswer = answer;

    answerBox.textContent = answer;
    answerBox.classList.add("visible");

    askInput.value = "";
    askBtn.disabled = true;
    askBtn.classList.remove("active");
});

// Let pressing Enter submit too (Shift+Enter still allows a new line)
askInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
        e.preventDefault();
        if (!askBtn.disabled) askBtn.click();
    }
});

// ---- "View last answer" link ----
viewLastAnswerLink.addEventListener("click", (e) => {
    e.preventDefault();
    if (!lastAnswer) {
        answerBox.textContent = "You haven't asked anything yet.";
    } else {
        answerBox.textContent = lastAnswer;
    }
    answerBox.classList.add("visible");
    answerBox.scrollIntoView({ behavior: "smooth", block: "center" });
});

// ---- Accordion: expand/collapse help article sections ----
document.querySelectorAll(".accordion-header").forEach((header) => {
    header.addEventListener("click", () => {
        let item = header.closest(".accordion-item");
        let wasOpen = item.classList.contains("open");

        // close all other open items first (accordion behavior: one open at a time)
        document.querySelectorAll(".accordion-item.open").forEach((openItem) => {
            openItem.classList.remove("open");
        });

        // reopen this one only if it wasn't already open
        if (!wasOpen) {
            item.classList.add("open");
        }
    });
});