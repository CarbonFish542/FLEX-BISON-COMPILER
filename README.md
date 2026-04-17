# Flex & Bison Web Calculator 

A modern, full-stack compiler design project demonstrating the end-to-end pipeline of lexical and syntax analysis. This application uses **Flex** (Lexer) and **Bison** (Parser) to build a high-performance arithmetic engine, integrated with a **Node.js** backend and a sleek, developer-first dark-mode UI.

---

##  Project Structure

```text
/
├── backend/
│   ├── package.json      # Node dependency manifest
│   └── server.js         # Express server with dynamic port & engine logic
├── flex_bison/
│   ├── calc.l            # Flex specification (Lexer)
│   ├── calc.y            # Bison specification (Parser & AST)
│   └── calc.exe          # Compiled engine (Windows)
├── frontend/
│   ├── index.html        # Interactive UI Dashboard
│   ├── style.css         # Modern dark-mode styling
│   └── app.js            # Result-in-display logic & Tree rendering
├── Dockerfile            # Container config for cloud hosting (Render)
├── render.yaml           # Blueprint for one-click deployment
├── build.bat             # Automated Windows build script
├── .gitignore            # Clean-repo rules
└── README.md             # Project documentation
```

---

##  Live Demo & Hosting
This project is configured for one-click deployment on **Render** via **Docker**.

Live Demo: https://flex-bison-calculator.onrender.com/

### How to host on Render:
1.  **Push** all files to your GitHub repository.
2.  Go to [Render Dashboard](https://dashboard.render.com) → **New +** → **Blueprint**.
3.  Connect your GitHub repo.
4.  Render will use the `render.yaml` and `Dockerfile` to automatically install compilers, build the engine, and host your site!

---

##  Local Setup & Execution

### 1. Prerequisites (Windows)
-   **Flex & Bison**: [GnuWin32](http://gnuwin32.sourceforge.net/) or **MSYS2**.
-   **GCC**: Standard C compiler added to your System `PATH`.
-   **Node.js**: [nodejs.org](https://nodejs.org/) installed.

### 2. Compilation
To build the internal calculator engine, run the automated script in the root directory:
```powershell
.\build.bat
```

### 3. Run the App
Navigate to the `backend` folder and start the server:
```bash
cd backend
npm install
node server.js
```
The application will be live at `http://localhost:3000`.

---

##  Features
-   **End-to-End Visualizer**: Trace how a string is tokenized and parsed into a formal structure.
-   **Interactive Parse Tree**: Real-time rendering of the Abstract Syntax Tree (AST) using a centralized organizational layout.
-   **Result-in-Display Logic**: Modern calculator UX where results appear directly in the main screen while the expression moves to a secondary history line.
-   **Cross-Platform Engine**: Integrated backend that handles both Windows and Linux binaries for easy deployment.
-   **Cloud Ready**: Fully containerized with Docker for 24/7 free hosting.

---

##  Academic Concepts Covered
-   **Lexical Analysis**: DFA-based tokenization using Flex.
-   **Syntax Analysis**: LALR(1) parsing using Bison grammar rules.
-   **AST Generation**: Building hierarchical nodes in C to represent operator precedence.
-   **Backend Middleware**: Bridging native C executables with modern web APIs.
