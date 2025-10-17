mkdir merge-conflict-demo
cd merge-conflict-demo
git init
echo "function greet() { console.log('Hello World'); }" > App.js
git add App.js
git commit -m "Initial commit with greet function"
git branch feature1
git branch feature2
git checkout feature1
echo "function greet() { console.log('Hello from Feature 1 - Alice'); }" > App.js
git add App.js
git commit -m "Alice: Update greet function"
git checkout feature2
echo "function greet() { console.log('Hello from Feature 2 - Bob'); }" > App.js
git add App.js
git commit -m "Bob: Update greet function"
git checkout main
git merge feature1
git merge feature2








git add App.js
git commit -m "Resolved merge conflict between feature1 and feature2"
