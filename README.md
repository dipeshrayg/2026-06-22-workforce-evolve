# Workforce Evolve: Upskilling and Reskilling Platform for Automation Disruption

## Overview
Workforce Evolve is a modern single-page application designed to help users upskill and reskill in the face of automation and technological advancements. The platform guides users through a personalized learning journey based on their skills and provides a progress dashboard to track development in real-time.

This platform leverages clean typography, ample whitespace, and a professional palette of blues and whites to create a user-friendly and visually appealing experience.

### Features
- **Skill Assessment:** Users can start a skill assessment to receive personalized learning path recommendations based on available modules.
- **Personalized Learning Path:** A tailored set of courses is generated for each user, ensuring relevance and effectiveness.
- **Progress Tracking Dashboard:** Users can track their progress through their learning path with a visual representation of their completion percentage and guidance on the next steps.

The project is built with modern web technologies and demonstrates the following key skills:
- Interactive DOM manipulation and state management using JavaScript.
- Procedural generation of personalized learning paths.
- Dynamic updates to the UI, including progress bars and visibility toggles.
- Responsive design with an emphasis on clean, professional aesthetics.

---

## How to Run the Application

1. Clone the repository to your local machine:
   ```sh
   git clone https://github.com/your-repo/workforce-evolve.git
   ```

2. Navigate to the project directory:
   ```sh
   cd workforce-evolve
   ```

3. Open the `index.html` file in your browser. You can do this by:
   - Dragging the file into your browser.
   - Using a local HTTP server, such as `http-server` (e.g., `npx http-server` in the project directory).

4. Explore the app:
   - Click on **Start Assessment** in the skill assessment section to generate a personalized learning path.
   - Track your progress in the **Your Progress** section as you complete steps in your learning journey.

---

## User Controls

### 1. Skill Assessment Button
- **Control:** The "Start Assessment" button in the **Skill Assessment** section.
- **Action:** Clicking this button will generate a personalized learning path based on a selection of predefined modules.
- **Visual Response:** A list of learning modules tailored to the user will appear under the "Your Personalized Learning Path" heading.

### 2. Progress Tracking Dashboard
- **Control:** The **Next Step** button in the **Your Progress** section.
- **Action:** Clicking this button increments your progress by 20%.
- **Visual Response:** A progress bar updates visually to reflect the new completion percentage, and the text showing the current percentage also updates. When progress reaches 100%, an alert congratulates the user for completing their learning path.

---

## What This Project Demonstrates

1. **Interactive UI Design**: Users can interact with buttons to update their skill assessment and track progress dynamically.
2. **State Management**: The project uses a JavaScript object to manage the state of the application, including learning path data and progress percentage.
3. **Dynamic Content Rendering**: Personalized learning paths and progress bars are dynamically updated in real time.
4. **Responsive Design**: The layout and design adapt to different screen sizes, ensuring accessibility and usability across devices.
5. **Clean and Professional Design**: A focus on clean typography, whitespace, and a soothing blue and white palette to create a modern and professional user interface.

---

## File Structure

The project consists of the following files:

- **index.html:** The main entry point of the application. Provides the structure of the app and incorporates the linked CSS and JavaScript files.
- **app.js:** Handles all JavaScript logic for state management, events, and DOM manipulation.
- **styles.css:** Defines the styling and layout with a focus on clean and professional aesthetics.
- **README.md:** This file, which provides an overview of the application, instructions for running it, user controls, and descriptions of its key features.

---

## Technical Notes
- The full application runs in the browser and requires no additional build steps or servers.
- The application uses modern JavaScript (ES6+), so it is recommended to use the latest version of your browser for the best experience.

---

Thank you for exploring **Workforce Evolve**! If you have any feedback or encounter issues, please feel free to open a GitHub issue or reach out to the project contributors.