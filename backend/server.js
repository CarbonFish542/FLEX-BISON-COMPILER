const express = require('express');
const cors = require('cors');
const { exec } = require('child_process');
const path = require('path');
const fs = require('fs');

const app = express();
app.use(cors());
app.use(express.json());

// Serve static frontend files
app.use(express.static(path.join(__dirname, '../frontend')));

app.post('/api/calculate', (req, res) => {
    const expression = req.body.expression;
    if (!expression) {
        return res.status(400).json({ error: 'Expression is required' });
    }

    // Write expression to a temporary file instead of dealing with stdin cross-platform shell tricky escapes
    const tempFile = path.join(__dirname, 'temp_expr.txt');
    fs.writeFileSync(tempFile, expression);

    // Path to the compiled executable (Linux = calc, Windows = calc.exe)
    const isWin = process.platform === 'win32';
    const exeName = isWin ? 'calc.exe' : 'calc';
    const calcExe = path.join(__dirname, `../flex_bison/${exeName}`);
    
    if (!fs.existsSync(calcExe)) {
        return res.status(500).json({ error: `${exeName} not found! Please compile the C code first.` });
    }

    // Execute passing the tempFile using standard input redirect
    const cmd = `"${calcExe}" < "${tempFile}"`;

    exec(cmd, (error, stdout, stderr) => {
        // Clean up temp file
        if (fs.existsSync(tempFile)) {
            fs.unlinkSync(tempFile);
        }

        if (error && stdout.trim() === "") {
            console.error(`exec error: ${error}`);
            console.error(`stderr: ${stderr}`);
            return res.status(500).json({ error: 'Failed to execute calculator engine.' });
        }
        
        try {
            // Our calc program outputs purely JSON
            const resultObj = JSON.parse(stdout);
            res.json(resultObj);
        } catch (e) {
            console.error(`JSON Parse error: ${e}\nStdout was: ${stdout}`);
            res.status(500).json({ error: 'Invalid output from calculator engine. Parsing error.', raw: stdout });
        }
    });

});

const PORT = process.env.PORT || 3000;
app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server starting on port ${PORT}`);
});
