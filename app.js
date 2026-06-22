document.addEventListener('DOMContentLoaded', () => {
    // State management
    const state = {
        progress: 0,
        learningPath: [],
        assessmentCompleted: false,
        isPaused: false
    };

    // DOM Elements
    const startAssessmentButton = document.getElementById('start-assessment-btn');
    const restartAssessmentButton = document.getElementById('restart-assessment-btn');
    const assessmentResult = document.getElementById('assessment-result');
    const learningPathList = document.getElementById('learning-path');
    const progressBar = document.getElementById('progress-bar');
    const progressPercentage = document.getElementById('progress-percentage');
    const nextStepButton = document.getElementById('next-step-btn');
    const progressSlider = document.getElementById('progress-slider');
    const pauseProgressButton = document.getElementById('pause-progress-btn');
    const feedback = document.getElementById('feedback');

    // Initialize Learning Paths
    const availableLearningModules = [
        'AI Basics', 
        'Data Analysis with Python', 
        'Advanced Machine Learning', 
        'Cloud Computing Essentials', 
        'DevOps Foundations', 
        'Cybersecurity Fundamentals', 
        'Blockchain Technology', 
        'Digital Marketing Strategies'
    ];

    // Utility: Generate a random integer within a range
    function getRandomInt(min, max) {
        return Math.floor(Math.random() * (max - min + 1)) + min;
    }

    // Populate Learning Path
    function generateLearningPath() {
        const pathLength = getRandomInt(3, 5);
        const selectedModules = [...availableLearningModules].sort(() => 0.5 - Math.random()).slice(0, pathLength);
        state.learningPath = selectedModules;
        renderLearningPath();
        state.progress = 0;
        state.isPaused = false;
        renderProgress();
        nextStepButton.classList.remove('hidden');
        progressSlider.classList.remove('hidden');
        pauseProgressButton.classList.remove('hidden');
        restartAssessmentButton.classList.remove('hidden');
        feedback.textContent = 'New learning path generated! Start your journey!';
        feedback.classList.remove('hidden');
    }

    // Render Learning Path to the DOM
    function renderLearningPath() {
        learningPathList.innerHTML = '';
        if (state.learningPath.length === 0) {
            assessmentResult.classList.add('hidden');
            feedback.textContent = 'No learning modules generated. Please restart the assessment.';
            feedback.classList.remove('hidden');
            return;
        }
        state.learningPath.forEach((module, index) => {
            const li = document.createElement('li');
            li.textContent = `${index + 1}. ${module}`;
            learningPathList.appendChild(li);
        });
        assessmentResult.classList.remove('hidden');
        state.assessmentCompleted = true;
    }

    // Render Progress to the DOM
    function renderProgress() {
        progressBar.style.width = `${state.progress}%`;
        progressPercentage.textContent = `${state.progress}%`;
        progressSlider.value = state.progress;

        if (state.progress === 100) {
            nextStepButton.classList.add('hidden');
            pauseProgressButton.classList.add('hidden');
            feedback.textContent = 'Congratulations! You have completed your learning path.';
            feedback.classList.remove('hidden');
        } else {
            nextStepButton.textContent = `Next Step (Complete ${Math.min(state.progress + 20, 100)}% of your path)`;
            nextStepButton.classList.remove('hidden');
            pauseProgressButton.classList.remove('hidden');
            feedback.textContent = '';
            feedback.classList.add('hidden');
        }
    }

    // Update Progress
    function updateProgress() {
        if (state.isPaused) return;
        state.progress += 20; // Increment progress by 20%
        if (state.progress > 100) {
            state.progress = 100; // Cap progress at 100%
        }
        renderProgress();
    }

    // Event Listeners
    startAssessmentButton.addEventListener('click', () => {
        generateLearningPath();
    });

    restartAssessmentButton.addEventListener('click', () => {
        state.progress = 0; // Reset progress
        state.learningPath = [];
        state.assessmentCompleted = false;
        state.isPaused = false;
        pauseProgressButton.textContent = 'Pause Progress';
        renderLearningPath();
        renderProgress();
        feedback.textContent = 'Progress and learning path reset. Start a new assessment.';
        feedback.classList.remove('hidden');
    });

    nextStepButton.addEventListener('click', () => {
        updateProgress();
    });

    progressSlider.addEventListener('input', (event) => {
        const newProgress = parseInt(event.target.value);
        state.progress = newProgress;
        renderProgress();
        if (state.progress === 100) {
            feedback.textContent = 'Congratulations! You have completed your learning path.';
            feedback.classList.remove('hidden');
        } else {
            feedback.textContent = `Progress updated to ${state.progress}%. Keep going!`;
            feedback.classList.remove('hidden');
        }
    });

    pauseProgressButton.addEventListener('click', () => {
        state.isPaused = !state.isPaused;
        pauseProgressButton.textContent = state.isPaused ? 'Resume Progress' : 'Pause Progress';
    });

    // Initial Render
    renderProgress();
});
