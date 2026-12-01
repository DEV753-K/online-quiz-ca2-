# Online Quiz Application — QuizZone

**Made by:** Dev Bhardwaj  
**Branch:** Information Technology  
**Section:** A  
**Project:** 04 — Web Designing with Cloud Foundations

## Objective
Create an interactive beginner-level multiple-choice quiz using HTML, CSS and JavaScript.

## Features
- 10 questions on HTML, CSS, JavaScript, GitHub, AWS and computer fundamentals.
- Previous and Next navigation; previously selected answers remain visible.
- Instant correct/incorrect feedback and explanations.
- Progress indicator, final score, percentage and correct/incorrect counts.
- Restart button and mobile-friendly layout.

## Technologies
HTML5 for structure, CSS for styling and responsive design, JavaScript for quiz logic. No external libraries, server or database required.

## Run locally
Keep `index.html`, `style.css` and `script.js` in the same folder. Open `index.html` in a browser. Internet is not required.

## GitHub
Create a repository named `online-quiz-application`, upload these four project files, and commit. Optionally enable GitHub Pages from Settings > Pages using the main branch and root folder.

## AWS S3 deployment (planned, not yet deployed)
1. Create a dedicated practice S3 bucket.
2. Upload `index.html`, `style.css` and `script.js` to the bucket root.
3. In Properties, enable Static website hosting and set `index.html` as the index document.
4. For a public demo, configure public access for this dedicated bucket and grant public `s3:GetObject` permission only for its website objects. Do not upload personal or secret files. If public access is prohibited by your institution, use an approved hosting approach instead.
5. Open the bucket website endpoint and test all quiz features.

S3 website endpoints use HTTP; HTTPS can be provided with an appropriate CloudFront setup. AWS charges may apply. No deployment or GitHub repository has been created by this package.

## Learning outcomes
Variables, arrays, objects, functions, conditions, loops, DOM manipulation and event handling.

## Limitations and future improvements
This is a frontend practice quiz: answers are stored in memory, and refreshing the page resets the attempt. Once a question is answered, the selection is locked until restart. It is not intended for secure examinations. Future versions could add categories, timers and persistent score history.

## Demo
Open `index.html`, select an answer, navigate with Next and Previous, submit the final question, and restart.
