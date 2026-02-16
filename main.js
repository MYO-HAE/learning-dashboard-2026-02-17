import './style.css';

// Learning data from learning-progress.json
const learningData = {
  python_cs50p: {
    current_week: 4,
    current_topic: "Libraries (import, Standard Library)",
    lessons_completed: [
      "Intro to Functions",
      "Parameters + Return Values", 
      "Conditionals (if/elif/else)",
      "Loops (for/while)",
      "Nested Loops + Loop Control",
      "Exceptions - try/except blocks",
      "Libraries - import, Standard Library"
    ],
    total_weeks: 9,
    topics: [
      { week: 0, title: "Functions", lessons: ["Intro to Functions", "Parameters + Return Values"] },
      { week: 1, title: "Conditionals", lessons: ["Conditionals (if/elif/else)"] },
      { week: 2, title: "Loops", lessons: ["Loops (for/while)", "Nested Loops + Loop Control"] },
      { week: 3, title: "Exceptions", lessons: ["Exceptions - try/except blocks"] },
      { week: 4, title: "Libraries", lessons: ["Libraries - import, Standard Library"], current: true },
      { week: 5, title: "Unit Tests", lessons: ["Unit Tests - pytest, assertions"], pending: true },
      { week: 6, title: "File I/O", lessons: ["File I/O - read/write files"], pending: true },
      { week: 7, title: "Regex", lessons: ["Regular Expressions - pattern matching"], pending: true },
      { week: 8, title: "OOP", lessons: ["Object-Oriented Programming - classes"], pending: true },
      { week: 9, title: "Et Cetera", lessons: ["Final Topics - decorators, generators"], pending: true }
    ]
  },
  math_for_ai: {
    current_module: "calculus",
    current_topic: "Gradients and Gradient Descent",
    lessons_completed: [
      "What is a Vector?",
      "Dot Product + Cosine Similarity",
      "Matrices + Matrix Multiplication",
      "Derivatives - The slope of a function",
      "Chain Rule - How gradients flow",
      "Partial Derivatives",
      "Gradient Vector - Direction of steepest ascent"
    ],
    modules: [
      { 
        name: "Linear Algebra", 
        lessons: [
          "What is a Vector?",
          "Dot Product + Cosine Similarity", 
          "Matrices + Matrix Multiplication",
          "Eigenvalues & Eigenvectors"
        ],
        completed: 3
      },
      { 
        name: "Calculus", 
        lessons: [
          "Derivatives - The slope of a function",
          "Chain Rule - How gradients flow",
          "Partial Derivatives",
          "Gradient Vector - Direction of steepest ascent",
          "Gradient Descent - Optimization algorithm"
        ],
        completed: 4,
        current: true
      },
      { 
        name: "Probability & Stats", 
        lessons: [
          "Distributions - Normal, Binomial",
          "Bayes' Theorem - Updating beliefs",
          "Expectation & Variance"
        ],
        pending: true
      },
      { 
        name: "Optimization", 
        lessons: [
          "Convexity - Global vs local minima",
          "Stochastic Gradient Descent",
          "Learning Rate Schedules"
        ],
        pending: true
      }
    ]
  }
};

const today = new Date().toLocaleDateString('en-US', { 
  weekday: 'long', 
  year: 'numeric', 
  month: 'long', 
  day: 'numeric' 
});

// Render the app
function render() {
  const app = document.getElementById('app');
  
  const pythonProgress = Math.round((learningData.python_cs50p.current_week / learningData.python_cs50p.total_weeks) * 100);
  const mathTotalLessons = learningData.math_for_ai.modules.reduce((a, m) => a + m.lessons.length, 0);
  const mathCompletedLessons = learningData.math_for_ai.lessons_completed.length;
  const mathProgress = Math.round((mathCompletedLessons / mathTotalLessons) * 100);
  
  app.innerHTML = `
    <header>
      <h1>Learning Progress Dashboard</h1>
      <p class="subtitle">CS50P Python + Math for AI/ML</p>
      <p class="date">${today}</p>
    </header>

    <div class="stats-grid">
      <div class="stat-card python">
        <div class="number">${learningData.python_cs50p.current_week}</div>
        <div class="label">Weeks Completed</div>
      </div>
      <div class="stat-card math">
        <div class="number">${mathCompletedLessons}</div>
        <div class="label">Math Lessons Done</div>
      </div>
      <div class="stat-card total">
        <div class="number">${learningData.python_cs50p.lessons_completed.length + mathCompletedLessons}</div>
        <div class="label">Total Lessons</div>
      </div>
      <div class="stat-card python">
        <div class="number">${pythonProgress}%</div>
        <div class="label">Python Track</div>
      </div>
    </div>

    <div class="today-focus">
      <h2>Today's Focus</h2>
      <div class="focus-grid">
        <div class="focus-item python">
          <h3>CS50P Python — Week ${learningData.python_cs50p.current_week}</h3>
          <div class="topic">${learningData.python_cs50p.current_topic}</div>
          <div class="description">Learn how to import and use Python's standard library modules like random, statistics, and more.</div>
        </div>
        <div class="focus-item math">
          <h3>Math for AI — Calculus</h3>
          <div class="topic">${learningData.math_for_ai.current_topic}</div>
          <div class="description">Understanding how gradient descent uses gradients to minimize loss functions in machine learning.</div>
        </div>
      </div>
    </div>

    <div class="tracks-section">
      <div class="track-card python">
        <div class="track-header">
          <h2><span class="icon">🐍</span> CS50P Python</h2>
          <span class="progress-text"><strong>${learningData.python_cs50p.current_week}</strong> / ${learningData.python_cs50p.total_weeks} weeks</span>
        </div>
        <div class="progress-bar">
          <div class="progress-fill" style="width: ${pythonProgress}%"></div>
        </div>
        <div class="lessons-list">
          ${learningData.python_cs50p.topics.map((topic, idx) => {
            const isCompleted = idx < learningData.python_cs50p.current_week;
            const isCurrent = idx === learningData.python_cs50p.current_week;
            const status = isCompleted ? 'completed' : isCurrent ? 'current' : 'pending';
            const icon = isCompleted ? '✓' : isCurrent ? '▶' : idx + 1;
            return `
              <div class="lesson-item ${status}">
                <div class="lesson-number">${icon}</div>
                <div class="lesson-content">
                  <div class="lesson-title">Week ${topic.week}: ${topic.title}</div>
                  <div class="lesson-meta">${topic.lessons.join(' • ')}</div>
                </div>
              </div>
            `;
          }).join('')}
        </div>
      </div>

      <div class="track-card math">
        <div class="track-header">
          <h2><span class="icon">📐</span> Math for AI/ML</h2>
          <span class="progress-text"><strong>${mathCompletedLessons}</strong> / ${mathTotalLessons} lessons</span>
        </div>
        <div class="progress-bar">
          <div class="progress-fill" style="width: ${mathProgress}%"></div>
        </div>
        <div class="lessons-list">
          ${learningData.math_for_ai.modules.map((module, mIdx) => {
            const moduleCompleted = module.completed || 0;
            return module.lessons.map((lesson, lIdx) => {
              const globalIdx = learningData.math_for_ai.modules.slice(0, mIdx).reduce((a, m) => a + m.lessons.length, 0) + lIdx;
              const isCompleted = globalIdx < mathCompletedLessons;
              const isCurrent = globalIdx === mathCompletedLessons;
              const status = isCompleted ? 'completed' : isCurrent ? 'current' : 'pending';
              const icon = isCompleted ? '✓' : isCurrent ? '▶' : globalIdx + 1;
              const isFirstInModule = lIdx === 0;
              return `
                <div class="lesson-item ${status}">
                  <div class="lesson-number">${icon}</div>
                  <div class="lesson-content">
                    <div class="lesson-title">${isFirstInModule ? `<strong>${module.name}:</strong> ` : ''}${lesson}</div>
                    ${isCurrent ? '<div class="lesson-meta">Current lesson — continue here</div>' : ''}
                  </div>
                </div>
              `;
            }).join('');
          }).join('')}
        </div>
      </div>
    </div>

    <div class="code-playground">
      <h2>Python Playground</h2>
      <p style="color: var(--text-secondary); margin-bottom: 1rem;">Test your CS50P code here. (Simulated execution for common patterns)</p>
      <div class="code-editor">
        <div class="code-header">
          <span>main.py</span>
          <button class="run-btn" onclick="runCode()">▶ Run</button>
        </div>
        <textarea class="code-input" id="codeInput" placeholder="# Type your Python code here...
# Example: Try using the random library
import random

names = ['Alice', 'Bob', 'Charlie']
print(random.choice(names))"># Try the random library
import random

# Generate a random number between 1 and 6 (like a dice)
dice = random.randint(1, 6)
print(f"You rolled: {dice}")

# Pick a random name
names = ['Alice', 'Bob', 'Charlie']
print(f"Selected: {random.choice(names)}")</textarea>
        <div class="code-output" id="codeOutput">
          <span style="color: var(--text-muted);">Click "Run" to execute code...</span>
        </div>
      </div>
    </div>

    <footer>
      <p>Learning Progress Dashboard • Built by OpenClaw Nightly Build</p>
      <p style="margin-top: 0.5rem;">Last updated: ${today}</p>
    </footer>
  `;
}

// Simple Python code simulator
window.runCode = function() {
  const input = document.getElementById('codeInput').value;
  const output = document.getElementById('codeOutput');
  
  try {
    let result = [];
    
    // Simple simulation for common patterns
    const lines = input.split('\n');
    let variables = {};
    let inFunction = false;
    
    for (const line of lines) {
      const trimmed = line.trim();
      if (trimmed.startsWith('#') || trimmed === '') continue;
      
      // Simulate print statements
      const printMatch = trimmed.match(/print\((.*)\)/);
      if (printMatch) {
        let content = printMatch[1];
        // Handle f-strings
        if (content.startsWith('f"') || content.startsWith("f'")) {
          content = content.slice(2, -1);
          content = content.replace(/\{(\w+)\}/g, (match, varName) => {
            if (varName === 'dice' && variables.dice) return variables.dice;
            if (varName.startsWith('random.')) {
              if (varName.includes('randint')) {
                const args = varName.match(/randint\((\d+),\s*(\d+)\)/);
                if (args) return Math.floor(Math.random() * (parseInt(args[2]) - parseInt(args[1]) + 1)) + parseInt(args[1]);
              }
              if (varName.includes('choice')) {
                const listMatch = varName.match(/choice\((\w+)\)/);
                if (listMatch && variables[listMatch[1]]) {
                  const arr = variables[listMatch[1]];
                  return arr[Math.floor(Math.random() * arr.length)];
                }
              }
            }
            return match;
          });
        }
        // Handle direct variable printing
        if (variables[content]) {
          content = variables[content];
        }
        result.push(content);
      }
      
      // Simulate variable assignment with random
      const randMatch = trimmed.match(/(\w+)\s*=\s*random\.randint\((\d+),\s*(\d+)\)/);
      if (randMatch) {
        const min = parseInt(randMatch[2]);
        const max = parseInt(randMatch[3]);
        variables[randMatch[1]] = Math.floor(Math.random() * (max - min + 1)) + min;
      }
      
      // Simulate list assignment
      const listMatch = trimmed.match(/(\w+)\s*=\s*\[(.*)\]/);
      if (listMatch && !trimmed.includes('random')) {
        const items = listMatch[2].match(/'([^']+)'/g);
        if (items) {
          variables[listMatch[1]] = items.map(i => i.slice(1, -1));
        }
      }
    }
    
    if (result.length === 0) {
      output.innerHTML = '<span class="success">Code executed successfully (no output)</span>';
    } else {
      output.innerHTML = '<pre class="success">' + result.join('\n') + '</pre>';
    }
  } catch (err) {
    output.innerHTML = '<span class="error">Error: ' + err.message + '</span>';
  }
};

// Initialize
document.addEventListener('DOMContentLoaded', render);