## Project Structure
├── .gitignore ├── package.json ├── playwright.config.js ├── tests/ │ └── example.spec.js ├── tests-examples/ │ └── demo-todo-app.spec.js

Installing playwrite : 
npm init playwright@latest
choose javascript 

Execution : 
npx playwright test --project=chromium -g "Login with valid credentials" --headed

npx playwright test tests/example.spec.js -g "Login with valid credentials" --headed

Show report 

npx playwright show-report