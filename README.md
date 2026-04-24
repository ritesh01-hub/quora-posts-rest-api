# 📝 QuoraPosts — REST API Practice

A full-stack CRUD web app built with **Node.js**, **Express**, and **EJS** — simulating a Quora-style post feed. Built to practice RESTful routing, HTTP methods, and server-side rendering.

---

## 🚀 Features

- View all posts
- View a single post in detail
- Create a new post
- Edit an existing post
- Delete a post
- UUID-based unique IDs for each post
- Method Override support for PATCH & DELETE from HTML forms

---

## 🛠️ Tech Stack

| Layer      | Technology              |
|------------|-------------------------|
| Runtime    | Node.js                 |
| Framework  | Express.js v5           |
| Templating | EJS (Embedded JS)       |
| Styling    | CSS (static file)       |
| Utilities  | uuid, method-override   |

---

## 📁 Project Structure

```
backEndPractice/
├── public/
│   └── style.css
├── views/
│   ├── index.ejs      # All posts
│   ├── show.ejs       # Single post detail
│   ├── edit.ejs       # Edit post form
│   └── news.ejs       # Create new post form
├── index.js           # Main server file
├── package.json
└── .gitignore
```

---

## 🔗 RESTful Routes

| Method | Route              | Description          |
|--------|--------------------|----------------------|
| GET    | `/posts`           | Show all posts       |
| GET    | `/posts/new`       | Show create form     |
| POST   | `/posts`           | Create a new post    |
| GET    | `/posts/:id`       | Show a single post   |
| GET    | `/posts/:id/edit`  | Show edit form       |
| PATCH  | `/posts/:id`       | Update a post        |
| DELETE | `/posts/:id`       | Delete a post        |

---

## ⚙️ Getting Started

### Prerequisites
- [Node.js](https://nodejs.org/) installed

### Installation

```bash
# Clone the repository
git clone https://github.com/ritesh01-hub/backEndPractice.git

# Navigate into the project
cd backEndPractice

# Install dependencies
npm install

# Start the server
node index.js
```

Then open your browser and visit: **http://localhost:8080/posts**

---

## 📌 Notes

- Post data is stored **in-memory** — it resets every time the server restarts.
- This is intentional for learning purposes. A future version will integrate **MongoDB** for persistent storage.

---

## 🔮 Planned Improvements

- [ ] Connect to MongoDB with Mongoose
- [ ] Add input validation
- [ ] Improve UI with Bootstrap or Tailwind CSS
- [ ] Add user authentication

---

## 👨‍💻 Author

**Ritesh Tiwari**  
GitHub: [@ritesh01-hub](https://github.com/ritesh01-hub)
