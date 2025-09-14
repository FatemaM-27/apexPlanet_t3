   const questions = [
            {
                question: "Which HTML tag is used to create the largest heading?",
                options: ["<h6>", "<h1>", "<header>", "<heading>"],
                correct: 1
            },
            {
                question: "What does CSS stand for?",
                options: ["Computer Style Sheets", "Creative Style Sheets", "Cascading Style Sheets", "Colorful Style Sheets"],
                correct: 2
            },
            {
                question: "Which JavaScript method is used to add an element to the end of an array?",
                options: ["append()", "push()", "add()", "insert()"],
                correct: 1
            },
            {
                question: "What is the correct way to link an external CSS file?",
                options: ["<css>style.css</css>", "<link rel='stylesheet' href='style.css'>", "<style src='style.css'>", "<stylesheet>style.css</stylesheet>"],
                correct: 1
            },
            {
                question: "Which CSS property is used to change the background color?",
                options: ["bgcolor", "color", "background-color", "bg-color"],
                correct: 2
            }
        ];

        let currentQuestion = 0;
        let score = 0;
        let selectedAnswer = null;

        function loadQuestion() {
            const question = questions[currentQuestion];
            document.getElementById('questionNumber').textContent = `Question ${currentQuestion + 1} of ${questions.length}`;
            document.getElementById('questionText').textContent = question.question;
            
            const optionsContainer = document.getElementById('optionsContainer');
            optionsContainer.innerHTML = '';
            
            question.options.forEach((option, index) => {
                const optionDiv = document.createElement('div');
                optionDiv.className = 'option';
                optionDiv.textContent = option;
                optionDiv.onclick = () => selectOption(index);
                optionsContainer.appendChild(optionDiv);
            });

            // Update progress bar
            const progress = ((currentQuestion + 1) / questions.length) * 100;
            document.getElementById('progressFill').style.width = progress + '%';

            // Reset button state
            document.getElementById('nextBtn').disabled = true;
            selectedAnswer = null;
        }

        function selectOption(index) {
            // Remove previous selections
            const options = document.querySelectorAll('.option');
            options.forEach(opt => opt.classList.remove('selected'));
            
            // Select current option
            options[index].classList.add('selected');
            selectedAnswer = index;
            document.getElementById('nextBtn').disabled = false;
        }

        function nextQuestion() {
            const question = questions[currentQuestion];
            const options = document.querySelectorAll('.option');
            
            // Show correct/incorrect answers
            options.forEach((option, index) => {
                if (index === question.correct) {
                    option.classList.add('correct');
                } else if (index === selectedAnswer && index !== question.correct) {
                    option.classList.add('incorrect');
                }
            });

            // Update score
            if (selectedAnswer === question.correct) {
                score++;
                // Removed confetti for individual questions
            }

            // Wait for animation, then proceed
            setTimeout(() => {
                currentQuestion++;
                if (currentQuestion < questions.length) {
                    loadQuestion();
                } else {
                    showResults();
                }
            }, 1500);
        }

        function showResults() {
            document.getElementById('quizSection').style.display = 'none';
            document.getElementById('resultsSection').style.display = 'block';
            
            const percentage = Math.round((score / questions.length) * 100);
            document.getElementById('scoreDisplay').textContent = `${score}/${questions.length} (${percentage}%)`;
            
            const feedback = document.getElementById('feedback');
            if (percentage >= 80) {
                feedback.textContent = "Excellent! You're a web dev superstar! 🌟";
                feedback.className = 'feedback excellent';
                createMassiveConfetti();
            } else if (percentage >= 60) {
                feedback.textContent = "Good job! Keep practicing and you'll be amazing! 👍";
                feedback.className = 'feedback good';
            } else {
                feedback.textContent = "Keep learning! Every expert was once a beginner! 📚";
                feedback.className = 'feedback needs-improvement';
            }
        }

        function restartQuiz() {
            currentQuestion = 0;
            score = 0;
            selectedAnswer = null;
            document.getElementById('quizSection').style.display = 'block';
            document.getElementById('resultsSection').style.display = 'none';
            loadQuestion();
        }

        function createConfetti() {
            for (let i = 0; i < 5; i++) {
                const confetti = document.createElement('div');
                confetti.className = 'confetti';
                confetti.style.left = Math.random() * 100 + 'vw';
                confetti.style.backgroundColor = ['#667eea', '#764ba2', '#48bb78', '#ed8936', '#f56565'][Math.floor(Math.random() * 5)];
                confetti.style.animationDelay = Math.random() * 2 + 's';
                document.body.appendChild(confetti);
                
                setTimeout(() => confetti.remove(), 3000);
            }
        }

        function createMassiveConfetti() {
            for (let i = 0; i < 20; i++) {
                setTimeout(() => createConfetti(), i * 100);
            }
        }

        // Initialize quiz
        loadQuestion();

        // Add keyboard support
        document.addEventListener('keydown', (e) => {
            if (e.key >= '1' && e.key <= '4') {
                const optionIndex = parseInt(e.key) - 1;
                const options = document.querySelectorAll('.option');
                if (options[optionIndex] && !options[optionIndex].classList.contains('correct') && !options[optionIndex].classList.contains('incorrect')) {
                    selectOption(optionIndex);
                }
            } else if (e.key === 'Enter' && !document.getElementById('nextBtn').disabled) {
                nextQuestion();
            }
        });