<<<<<<< HEAD
# Flex & Bison Web Calculator 🚀

A modern, full-stack compiler design project demonstrating lexical and syntax analysis. This application uses **FLEX** and **BISON** to build a functional arithmetic engine, with a **Node.js** backend and a sleek, interactive dark-mode UI for visualizing tokens and parse trees.

## 📂 Project Structure

```text
/
├── backend/
│   ├── package.json      # Node.js dependencies
│   └── server.js         # Express server calling the internal calc engine
├── flex_bison/
│   ├── calc.l            # FLEX specification (Lexical Analyzer)
│   ├── calc.y            # BISON specification (Syntax Parser)
│   └── build.bat         # Compilation script
├── frontend/
│   ├── index.html        # Modern UI Dashboard
│   ├── style.css         # Cursor-inspired dark theme
│   └── app.js            # Frontend logic & Tree rendering
├── .gitignore            # Git exclusion rules
└── README.md             # Project documentation
```

## ⚙️ System Setup

Before running the application, ensure you have the following tools installed:

### 1. Compilers (Windows)
- **Flex & Bison**: [GnuWin32](http://gnuwin32.sourceforge.net/) or **MSYS2** (`pacman -S flex bison`).
- **GCC**: Part of MinGW or MSYS2.
Ensure these are added to your System **PATH**.

### 2. Node.js
- Download and install from [nodejs.org](https://nodejs.org/).

---

## 💻 Compilation & Execution

1. **Compile the Parser Engine**:
   Run the build script in the project root:
   ```powershell
   .\build.bat
   ```

2. **Start the Backend**:
   Navigate to the `backend` folder and start the server:
   ```bash
   cd backend
   npm install
   node server.js
   ```

3. **Enjoy!**:
   Open Your browser at `http://localhost:3000`.

---

## ✨ Features
- **Visual Tokenization**: Real-time display of lexical tokens.
- **Dynamic Parse Tree**: Interactive hierarchical visualization of the expression's syntax structure.
- **Premium UI**: Sleek dark-mode interface with smooth animations and result-in-display logic.
- **LALR Parsing**: Robust mathematics evaluation using Bison's lookahead parsing.
=======
# FLEX-BISON-COMPILER
A full-stack implementation of a compiler for arithmetic expressions. This project demonstrates lexical tokenization, context-free grammar parsing (LALR), and Abstract Syntax Tree (AST) generation. Built with C, Node.js, and a premium CSS-driven visualization dashboard.
>>>>>>> 1211c2b468131e3cf8680f024ae16ad078506d7d
