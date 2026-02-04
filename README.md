<h1>💰 Money Manager Frontend</h1>

<p>
  A modern <strong>React-based frontend</strong> for a Money Management application.
  This project provides a clean UI for managing accounts, categories, transactions,
  and summaries, with authentication and protected routes.
</p>

<hr />

<h2>✨ Features</h2>
<ul>
  <li>🔐 User Authentication (Login & Register)</li>
  <li>🛡 Protected Routes</li>
  <li>📊 Dashboard with financial overview</li>
  <li>💳 Account management</li>
  <li>🗂 Category management</li>
  <li>🧾 Transaction list with filters</li>
  <li>📈 Summary view</li>
  <li>🧩 Reusable components (Modal, Navbar, Forms)</li>
  <li>🌐 API integration layer</li>
</ul>

<hr />

<h2>🗂 Project Structure</h2>

<pre>
MONEY-MANAGER-FRONTEND
├── node_modules
├── public
├── src
│   ├── assets
│   ├── components
│   │   ├── Accounts.jsx
│   │   ├── Categories.jsx
│   │   ├── Dashboard.jsx
│   │   ├── FilterForm.jsx
│   │   ├── Home.jsx
│   │   ├── Login.jsx
│   │   ├── Modal.jsx
│   │   ├── Navbar.jsx
│   │   ├── ProtectedRoute.jsx
│   │   ├── Register.jsx
│   │   ├── Summary.jsx
│   │   └── TransactionList.jsx
│   ├── services
│   │   └── api.js
│   ├── utils
│   │   └── auth.js
│   ├── App.jsx
│   └── index.css
├── .gitignore
├── eslint.config.js
├── index.html
├── package.json
├── package-lock.json
└── README.md
</pre>

<hr />

<h2>🛠 Tech Stack</h2>
<ul>
  <li>React (JSX)</li>
  <li>JavaScript (ES6+)</li>
  <li>CSS</li>
  <li>React Router</li>
  <li>Axios / Fetch API</li>
  <li>ESLint</li>
</ul>

<hr />

<h2>🚀 Getting Started</h2>

<h3>Prerequisites</h3>
<ul>
  <li>Node.js (v16+ recommended)</li>
  <li>npm or yarn</li>
</ul>

<h3>Installation</h3>

<pre>
git clone https://github.com/your-username/money-manager-frontend.git
cd money-manager-frontend
npm install
</pre>

<h3>Running the Application</h3>

<pre>
npm run dev
</pre>

<p>
  The app will be available at:
  <br />
  <strong>http://localhost:5173</strong> (Vite)
  <br />
  or
  <br />
  <strong>http://localhost:3000</strong> (CRA)
</p>

<hr />

<h2>🔌 API Configuration</h2>

<p>
  API calls are handled in:
</p>

<pre>src/services/api.js</pre>

<p>
  Authentication helpers are located in:
</p>

<pre>src/utils/auth.js</pre>

<p>
  Ensure the backend API is running and the base URL is configured correctly.
</p>

<hr />

<h2>🔐 Authentication</h2>
<ul>
  <li>Login and Register pages manage authentication</li>
  <li>Auth tokens are stored using utility helpers</li>
  <li>Protected routes restrict access to authorized users only</li>
</ul>

<hr />

<h2>📌 Future Enhancements</h2>
<ul>
  <li>📱 Responsive UI improvements</li>
  <li>📊 Charts and analytics</li>
  <li>🌍 Multi-currency support</li>
  <li>🧪 Testing (unit & integration)</li>
  <li>🌙 Dark mode</li>
</ul>

<hr />

<h2>🤝 Contributing</h2>
<p>
  Contributions are welcome!
</p>
<ol>
  <li>Fork the repository</li>
  <li>Create a new branch</li>
  <li>Commit your changes</li>
  <li>Open a Pull Request</li>
</ol>
