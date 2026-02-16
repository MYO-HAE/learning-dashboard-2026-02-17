(function(){const a=document.createElement("link").relList;if(a&&a.supports&&a.supports("modulepreload"))return;for(const e of document.querySelectorAll('link[rel="modulepreload"]'))o(e);new MutationObserver(e=>{for(const s of e)if(s.type==="childList")for(const i of s.addedNodes)i.tagName==="LINK"&&i.rel==="modulepreload"&&o(i)}).observe(document,{childList:!0,subtree:!0});function c(e){const s={};return e.integrity&&(s.integrity=e.integrity),e.referrerPolicy&&(s.referrerPolicy=e.referrerPolicy),e.crossOrigin==="use-credentials"?s.credentials="include":e.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function o(e){if(e.ep)return;e.ep=!0;const s=c(e);fetch(e.href,s)}})();const n={python_cs50p:{current_week:4,current_topic:"Libraries (import, Standard Library)",lessons_completed:["Intro to Functions","Parameters + Return Values","Conditionals (if/elif/else)","Loops (for/while)","Nested Loops + Loop Control","Exceptions - try/except blocks","Libraries - import, Standard Library"],total_weeks:9,topics:[{week:0,title:"Functions",lessons:["Intro to Functions","Parameters + Return Values"]},{week:1,title:"Conditionals",lessons:["Conditionals (if/elif/else)"]},{week:2,title:"Loops",lessons:["Loops (for/while)","Nested Loops + Loop Control"]},{week:3,title:"Exceptions",lessons:["Exceptions - try/except blocks"]},{week:4,title:"Libraries",lessons:["Libraries - import, Standard Library"],current:!0},{week:5,title:"Unit Tests",lessons:["Unit Tests - pytest, assertions"],pending:!0},{week:6,title:"File I/O",lessons:["File I/O - read/write files"],pending:!0},{week:7,title:"Regex",lessons:["Regular Expressions - pattern matching"],pending:!0},{week:8,title:"OOP",lessons:["Object-Oriented Programming - classes"],pending:!0},{week:9,title:"Et Cetera",lessons:["Final Topics - decorators, generators"],pending:!0}]},math_for_ai:{current_topic:"Gradients and Gradient Descent",lessons_completed:["What is a Vector?","Dot Product + Cosine Similarity","Matrices + Matrix Multiplication","Derivatives - The slope of a function","Chain Rule - How gradients flow","Partial Derivatives","Gradient Vector - Direction of steepest ascent"],modules:[{name:"Linear Algebra",lessons:["What is a Vector?","Dot Product + Cosine Similarity","Matrices + Matrix Multiplication","Eigenvalues & Eigenvectors"],completed:3},{name:"Calculus",lessons:["Derivatives - The slope of a function","Chain Rule - How gradients flow","Partial Derivatives","Gradient Vector - Direction of steepest ascent","Gradient Descent - Optimization algorithm"],completed:4,current:!0},{name:"Probability & Stats",lessons:["Distributions - Normal, Binomial","Bayes' Theorem - Updating beliefs","Expectation & Variance"],pending:!0},{name:"Optimization",lessons:["Convexity - Global vs local minima","Stochastic Gradient Descent","Learning Rate Schedules"],pending:!0}]}},g=new Date().toLocaleDateString("en-US",{weekday:"long",year:"numeric",month:"long",day:"numeric"});function b(){const v=document.getElementById("app"),a=Math.round(n.python_cs50p.current_week/n.python_cs50p.total_weeks*100),c=n.math_for_ai.modules.reduce((s,i)=>s+i.lessons.length,0),o=n.math_for_ai.lessons_completed.length,e=Math.round(o/c*100);v.innerHTML=`
    <header>
      <h1>Learning Progress Dashboard</h1>
      <p class="subtitle">CS50P Python + Math for AI/ML</p>
      <p class="date">${g}</p>
    </header>

    <div class="stats-grid">
      <div class="stat-card python">
        <div class="number">${n.python_cs50p.current_week}</div>
        <div class="label">Weeks Completed</div>
      </div>
      <div class="stat-card math">
        <div class="number">${o}</div>
        <div class="label">Math Lessons Done</div>
      </div>
      <div class="stat-card total">
        <div class="number">${n.python_cs50p.lessons_completed.length+o}</div>
        <div class="label">Total Lessons</div>
      </div>
      <div class="stat-card python">
        <div class="number">${a}%</div>
        <div class="label">Python Track</div>
      </div>
    </div>

    <div class="today-focus">
      <h2>Today's Focus</h2>
      <div class="focus-grid">
        <div class="focus-item python">
          <h3>CS50P Python — Week ${n.python_cs50p.current_week}</h3>
          <div class="topic">${n.python_cs50p.current_topic}</div>
          <div class="description">Learn how to import and use Python's standard library modules like random, statistics, and more.</div>
        </div>
        <div class="focus-item math">
          <h3>Math for AI — Calculus</h3>
          <div class="topic">${n.math_for_ai.current_topic}</div>
          <div class="description">Understanding how gradient descent uses gradients to minimize loss functions in machine learning.</div>
        </div>
      </div>
    </div>

    <div class="tracks-section">
      <div class="track-card python">
        <div class="track-header">
          <h2><span class="icon">🐍</span> CS50P Python</h2>
          <span class="progress-text"><strong>${n.python_cs50p.current_week}</strong> / ${n.python_cs50p.total_weeks} weeks</span>
        </div>
        <div class="progress-bar">
          <div class="progress-fill" style="width: ${a}%"></div>
        </div>
        <div class="lessons-list">
          ${n.python_cs50p.topics.map((s,i)=>{const r=i<n.python_cs50p.current_week,p=i===n.python_cs50p.current_week,l=r?"completed":p?"current":"pending",u=r?"✓":p?"▶":i+1;return`
              <div class="lesson-item ${l}">
                <div class="lesson-number">${u}</div>
                <div class="lesson-content">
                  <div class="lesson-title">Week ${s.week}: ${s.title}</div>
                  <div class="lesson-meta">${s.lessons.join(" • ")}</div>
                </div>
              </div>
            `}).join("")}
        </div>
      </div>

      <div class="track-card math">
        <div class="track-header">
          <h2><span class="icon">📐</span> Math for AI/ML</h2>
          <span class="progress-text"><strong>${o}</strong> / ${c} lessons</span>
        </div>
        <div class="progress-bar">
          <div class="progress-fill" style="width: ${e}%"></div>
        </div>
        <div class="lessons-list">
          ${n.math_for_ai.modules.map((s,i)=>(s.completed,s.lessons.map((r,p)=>{const l=n.math_for_ai.modules.slice(0,i).reduce((f,y)=>f+y.lessons.length,0)+p,u=l<o,t=l===o,h=u?"completed":t?"current":"pending",m=u?"✓":t?"▶":l+1;return`
                <div class="lesson-item ${h}">
                  <div class="lesson-number">${m}</div>
                  <div class="lesson-content">
                    <div class="lesson-title">${p===0?`<strong>${s.name}:</strong> `:""}${r}</div>
                    ${t?'<div class="lesson-meta">Current lesson — continue here</div>':""}
                  </div>
                </div>
              `}).join(""))).join("")}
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
      <p style="margin-top: 0.5rem;">Last updated: ${g}</p>
    </footer>
  `}window.runCode=function(){const v=document.getElementById("codeInput").value,a=document.getElementById("codeOutput");try{let c=[];const o=v.split(`
`);let e={},s=!1;for(const i of o){const r=i.trim();if(r.startsWith("#")||r==="")continue;const p=r.match(/print\((.*)\)/);if(p){let t=p[1];(t.startsWith('f"')||t.startsWith("f'"))&&(t=t.slice(2,-1),t=t.replace(/\{(\w+)\}/g,(h,m)=>{if(m==="dice"&&e.dice)return e.dice;if(m.startsWith("random.")){if(m.includes("randint")){const d=m.match(/randint\((\d+),\s*(\d+)\)/);if(d)return Math.floor(Math.random()*(parseInt(d[2])-parseInt(d[1])+1))+parseInt(d[1])}if(m.includes("choice")){const d=m.match(/choice\((\w+)\)/);if(d&&e[d[1]]){const f=e[d[1]];return f[Math.floor(Math.random()*f.length)]}}}return h})),e[t]&&(t=e[t]),c.push(t)}const l=r.match(/(\w+)\s*=\s*random\.randint\((\d+),\s*(\d+)\)/);if(l){const t=parseInt(l[2]),h=parseInt(l[3]);e[l[1]]=Math.floor(Math.random()*(h-t+1))+t}const u=r.match(/(\w+)\s*=\s*\[(.*)\]/);if(u&&!r.includes("random")){const t=u[2].match(/'([^']+)'/g);t&&(e[u[1]]=t.map(h=>h.slice(1,-1)))}}c.length===0?a.innerHTML='<span class="success">Code executed successfully (no output)</span>':a.innerHTML='<pre class="success">'+c.join(`
`)+"</pre>"}catch(c){a.innerHTML='<span class="error">Error: '+c.message+"</span>"}};document.addEventListener("DOMContentLoaded",b);
