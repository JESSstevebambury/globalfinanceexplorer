const flowSteps = [
  {
    title: "Income",
    text: "People and businesses earn money through work, sales, and services. This is the starting point for most financial activity."
  },
  {
    title: "Saving",
    text: "Some income is saved in banks or other accounts. Savings give banks funds that can later be lent to others."
  },
  {
    title: "Lending",
    text: "Banks lend money to households, businesses, and governments. Loans can help pay for homes, expansion, or public projects."
  },
  {
    title: "Investment",
    text: "Money can be invested in companies, bonds, or projects. Investment helps economies grow and can create future returns."
  },
  {
    title: "Trade",
    text: "When countries buy and sell goods and services, money crosses borders. This links national economies into one global system."
  }
];

const glossaryTerms = [
  {
    term: "Exchange Rate",
    meaning: "The price of one currency compared with another, such as how many euros one pound can buy."
  },
  {
    term: "Interest Rate",
    meaning: "The cost of borrowing money, or the reward for saving it."
  },
  {
    term: "Inflation",
    meaning: "A general increase in prices over time, which reduces how much money can buy."
  },
  {
    term: "Central Bank",
    meaning: "A national bank that manages monetary policy and supports financial stability."
  },
  {
    term: "Investment",
    meaning: "Using money now in the hope of gaining more value in the future."
  },
  {
    term: "Bond",
    meaning: "A way for governments or companies to borrow money from investors."
  }
];

const rateScenarios = [
  {
    title: "Weaker currency",
    text: "Exports may become cheaper for other countries to buy, but imports often become more expensive at home."
  },
  {
    title: "Balanced currency",
    text: "Imports and exports are not strongly affected by exchange rate changes."
  },
  {
    title: "Stronger currency",
    text: "Imports may become cheaper, but exports can be more expensive for customers in other countries."
  }
];

const scenarios = [
  {
    prompt: "A country’s currency suddenly becomes much weaker. Which outcome is most likely in the short term?",
    options: [
      "Imported goods become cheaper",
      "Imported goods become more expensive",
      "All loans disappear instantly"
    ],
    answer: 1,
    explanation: "A weaker currency means the country must give up more of its own money to buy foreign goods."
  },
  {
    prompt: "Why do banks matter in the financial system?",
    options: [
      "They connect savers and borrowers",
      "They decide what every price should be",
      "They replace governments"
    ],
    answer: 0,
    explanation: "Banks collect deposits from savers and turn some of those funds into loans for others."
  },
  {
    prompt: "Why might governments borrow money by selling bonds?",
    options: [
      "To fund spending on projects and services",
      "To stop all trade with other countries",
      "To remove taxes forever"
    ],
    answer: 0,
    explanation: "Governments often borrow to pay for infrastructure, services, or to cover budget gaps."
  }
];

const quizQuestions = [
  {
    question: "Which institution usually sets a country’s main interest rate?",
    options: ["Commercial banks", "Central bank", "Supermarkets"],
    answer: 1
  },
  {
    question: "What does an exchange rate compare?",
    options: [
      "The price of one currency against another",
      "The wages of two workers",
      "The value of two companies"
    ],
    answer: 0
  },
  {
    question: "Why do businesses borrow money?",
    options: [
      "To make investment and growth possible",
      "To avoid selling goods",
      "To cancel all risk"
    ],
    answer: 0
  },
  {
    question: "Which global organisation is known for helping countries facing financial crises?",
    options: ["IMF", "Olympic Committee", "Postal Union"],
    answer: 0
  },
  {
    question: "If inflation rises quickly, what usually happens to purchasing power?",
    options: [
      "It increases sharply",
      "It stays exactly the same",
      "It falls"
    ],
    answer: 2
  }
];

const flowButtons = document.querySelectorAll(".flowchart__step");
const flowPanel = document.getElementById("flow-panel");
const glossary = document.getElementById("glossary");
const rateRange = document.getElementById("rateRange");
const rateTitle = document.getElementById("rateTitle");
const rateText = document.getElementById("rateText");
const scenarioGrid = document.getElementById("scenario-grid");
const quizForm = document.getElementById("quiz-form");
const quizResult = document.getElementById("quiz-result");
const submitQuizButton = document.getElementById("submit-quiz");
const resetQuizButton = document.getElementById("reset-quiz");

function updateFlowPanel(index) {
  const step = flowSteps[index];
  flowPanel.innerHTML = `
    <h3>${step.title}</h3>
    <p>${step.text}</p>
  `;
}

flowButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const selectedIndex = Number(button.dataset.flow);
    flowButtons.forEach((item) => item.classList.remove("is-active"));
    button.classList.add("is-active");
    updateFlowPanel(selectedIndex);
  });
});

function renderGlossary() {
  glossary.innerHTML = glossaryTerms
    .map(
      (item, index) => `
        <article class="glossary__item">
          <button class="glossary__button" type="button" data-glossary="${index}" aria-expanded="false">
            <span>${item.term}</span>
            <span>+</span>
          </button>
          <div class="glossary__content">
            <p>${item.meaning}</p>
          </div>
        </article>
      `
    )
    .join("");

  document.querySelectorAll(".glossary__button").forEach((button) => {
    button.addEventListener("click", () => {
      const item = button.parentElement;
      const isOpen = item.classList.contains("is-open");

      document.querySelectorAll(".glossary__item").forEach((entry) => {
        entry.classList.remove("is-open");
        entry.querySelector(".glossary__button").setAttribute("aria-expanded", "false");
        entry.querySelector(".glossary__button span:last-child").textContent = "+";
      });

      if (!isOpen) {
        item.classList.add("is-open");
        button.setAttribute("aria-expanded", "true");
        button.querySelector("span:last-child").textContent = "−";
      }
    });
  });
}

function updateRateScenario() {
  const scenario = rateScenarios[Number(rateRange.value)];
  rateTitle.textContent = scenario.title;
  rateText.textContent = scenario.text;
}

rateRange.addEventListener("input", updateRateScenario);

function renderScenarios() {
  scenarioGrid.innerHTML = scenarios
    .map(
      (scenario, scenarioIndex) => `
        <article class="scenario">
          <h3>Scenario ${scenarioIndex + 1}</h3>
          <p>${scenario.prompt}</p>
          <div class="scenario__options">
            ${scenario.options
              .map(
                (option, optionIndex) => `
                  <button
                    class="choice"
                    type="button"
                    data-scenario="${scenarioIndex}"
                    data-option="${optionIndex}"
                  >
                    ${option}
                  </button>
                `
              )
              .join("")}
          </div>
          <p class="scenario__feedback" id="scenario-feedback-${scenarioIndex}">Choose an answer.</p>
        </article>
      `
    )
    .join("");

  document.querySelectorAll(".choice").forEach((button) => {
    button.addEventListener("click", () => {
      const scenarioIndex = Number(button.dataset.scenario);
      const optionIndex = Number(button.dataset.option);
      const scenario = scenarios[scenarioIndex];
      const buttons = document.querySelectorAll(`[data-scenario="${scenarioIndex}"]`);
      const feedback = document.getElementById(`scenario-feedback-${scenarioIndex}`);

      buttons.forEach((item) => {
        item.disabled = true;
        item.classList.remove("is-correct", "is-wrong");
      });

      buttons[scenario.answer].classList.add("is-correct");

      if (optionIndex !== scenario.answer) {
        button.classList.add("is-wrong");
      }

      feedback.textContent = scenario.explanation;
    });
  });
}

function renderQuiz() {
  quizForm.innerHTML = quizQuestions
    .map(
      (item, questionIndex) => `
        <article class="quiz-question">
          <fieldset>
            <legend>${questionIndex + 1}. ${item.question}</legend>
            ${item.options
              .map(
                (option, optionIndex) => `
                  <label class="quiz-option">
                    <input
                      type="radio"
                      name="question-${questionIndex}"
                      value="${optionIndex}"
                    />
                    <span>${option}</span>
                  </label>
                `
              )
              .join("")}
          </fieldset>
        </article>
      `
    )
    .join("");
}

function markQuiz() {
  let score = 0;

  quizQuestions.forEach((question, index) => {
    const selected = quizForm.querySelector(`input[name="question-${index}"]:checked`);
    if (selected && Number(selected.value) === question.answer) {
      score += 1;
    }
  });

  const percentage = Math.round((score / quizQuestions.length) * 100);
  let message = "Good start. Review the sections above and try again.";

  if (percentage === 100) {
    message = "Excellent work. You’ve built a strong understanding of the global financial system.";
  } else if (percentage >= 80) {
    message = "Great job. You understand most of the key ideas.";
  } else if (percentage >= 60) {
    message = "Nice progress. You’re getting the main ideas, but a quick review would help.";
  }

  quizResult.innerHTML = `
    <h3>You scored ${score} out of ${quizQuestions.length}</h3>
    <p>${message}</p>
  `;
}

function resetQuiz() {
  quizForm.reset();
  quizResult.innerHTML = `
    <h3>Your result will appear here</h3>
    <p>Try the quiz when you’re ready.</p>
  `;
}

submitQuizButton.addEventListener("click", markQuiz);
resetQuizButton.addEventListener("click", resetQuiz);

renderGlossary();
renderScenarios();
renderQuiz();
updateRateScenario();
