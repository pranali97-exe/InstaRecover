function showMessage(){
    alert("Welcome to InstaRecover!")
}
document.getElementById("recoveryForm")
.addEventListener("submit",function(event){
    event.preventDefault();
   
    let username=document.getElementById("username").value.trim();
    let method=document.getElementById("method").value;
    let message=document.getElementById("message");

    if(username === "" || method === "")
    {
        message.innerText="Please complete all feilds.";
    message.style.color ="red";
    } else{
        message.innerText="Demo recovery request submitted successfully!";
        message.style.color="lightgreen";

    }
});
function checkPassword(){
    let password= document.getElementById("pass").value;
    let result= document.getElementById("result");

    if(password.length<6){
        result.innerText="Weak Password";
        result.style.color="red";
    }

    else if(password.length<10){
        result.innerText="Medium Password";
        result.style.color="orange";
    }
    else{
        result.innerText="Strong Length";
        result.style.color="lightgreen";
    }
}

function checkQuiz(answer){
    let result=document.getElementById("quizResult");

    if(answer ==="T9#mK2!pL8")
        {
        result.innertext = "Correct! Great job!";
        result.style.color="lightgreen";

    }else{result.innertest="Incorrect. Try again!";
        result.style.color="red";
    }
}


document.addEventListener("DOMContentLoaded", function() {

    let questions = [
        {
            question: "Which is the safest password?",
            options: ["123456", "abc123", "T9#mK2!pL8"],
            answer: 2
        },
        {
            question: "What does 2FA mean?",
            options: [
                "Two Factor Authentication",
                "Two File Access",
                "Two Fast Accounts"
            ],
            answer: 0
        },
        {
            question: "What should you do with suspicious links?",
            options: [
                "Click them",
                "Ignore and report them",
                "Share them"
            ],
            answer: 1
        },
        {
            question: "Which information should you never share?",
            options: ["Your OTP", "Website name", "General knowledge"],
            answer: 0
        },
        {
            question: "Why should you update apps?",
            options: [
                "For security fixes",
                "To delete accounts",
                "To share passwords"
            ],
            answer: 0
        }
    ];

    let current = 0;
    let score = 0;
    let answered = false;

    let questionNumber = document.getElementById("questionNumber");
    let questionText = document.getElementById("questionText");
    let options = document.getElementById("options");
    let result = document.getElementById("quizResult");
    let nextBtn = document.getElementById("nextBtn");
    let finalScore = document.getElementById("finalScore");
    let retryBtn = document.getElementById("retryBtn");

    function showQuestion() {

        answered = false;

        questionNumber.innerText =
            "Question " + (current + 1) + " of 5";

        questionText.innerText = questions[current].question;

        options.innerHTML = "";

        result.innerText = "Choose your answer.";

        finalScore.innerText = "";

        nextBtn.disabled = true;
        nextBtn.style.display = "inline-block";

        retryBtn.style.display = "none";

        questions[current].options.forEach(function(option, index) {

            let button = document.createElement("button");

            button.innerText = option;
            button.type = "button";

            button.addEventListener("click", function() {
                checkAnswer(index);
            });

            options.appendChild(button);

        });
    }

    function checkAnswer(index) {

        if (answered) return;

        answered = true;

        if (index === questions[current].answer) {

            score++;

            result.innerText = "Correct! Well done!";
            result.style.color = "lightgreen";

        } else {

            result.innerText = "Incorrect! Keep learning.";
            result.style.color = "red";

        }

        nextBtn.disabled = false;
    }

    nextBtn.addEventListener("click", function() {

        current++;

        if (current < questions.length) {

            showQuestion();

        } else {

            questionNumber.innerText = "Quiz Completed!";

            questionText.innerText = "";
            options.innerHTML = "";
            result.innerText = "";

            nextBtn.style.display = "none";

            finalScore.innerText =
                "Your Final Score: " + score + "/5";

                if (score === 5) {
    finalScore.innerText += "\nExcellent! Perfect score!";
}
else if (score === 4) {
    finalScore.innerText += "\nGreat job!";
}
else if (score === 3) {
    finalScore.innerText += "\nGood effort!";
}
else {
    finalScore.innerText += "\nKeep learning and try again!";
}

            retryBtn.style.display = "inline-block";
        }

    });

    retryBtn.addEventListener("click", function() {

        current = 0;
        score = 0;

        showQuestion();

    });

    showQuestion();

});



document.addEventListener("DOMContentLoaded", function() {

    let checks = document.querySelectorAll(
        "#checklist input[type='checkbox']"
    );

    let result = document.getElementById("checklistResult");
    let bar = document.getElementById("progressBar");

    // Load saved progress
    let saved = JSON.parse(
        localStorage.getItem("checklistProgress") || "[]"
    );

    checks.forEach(function(check, index) {
        check.checked = saved[index] === true;
    });

    function updateProgress() {

        let completed = 0;

        checks.forEach(function(check) {
            if (check.checked) completed++;
        });

        let percentage = (completed / checks.length) * 100;

        result.innerText =
            completed + " of " + checks.length +
            " completed (" + percentage + "%)";

        bar.style.width = percentage + "%";

        // Save progress
        localStorage.setItem(
            "checklistProgress",
            JSON.stringify(
                Array.from(checks).map(check => check.checked)
            )
        );
    }

    checks.forEach(function(check) {
        check.addEventListener("change", updateProgress);
    });

    updateProgress();



// Reset button
let resetBtn = document.getElementById("resetChecklist");

resetBtn.addEventListener("click", function() {

    checks.forEach(function(check) {
        check.checked = false;
    });

    localStorage.removeItem("checklistProgress");
    updateProgress();

});

});
