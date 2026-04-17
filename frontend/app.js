document.addEventListener('DOMContentLoaded', () => {
    let currentExpression = '';
    const display = document.getElementById('calc-display');
    const expressionDisplay = document.getElementById('calc-expression');
    const outputSection = document.getElementById('output-section');
    let evaluated = false;

    const updateDisplay = () => {
        if (!evaluated) {
            display.textContent = currentExpression || '0';
            display.style.fontSize = ''; // Reset to CSS default
            display.style.color = 'var(--text-primary)';
        }
    };
    
    updateDisplay(); // Init

    // Handle all calculator buttons
    document.querySelectorAll('.calc-keypad .btn').forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove error state if any
            display.parentElement.classList.remove('shake');
            display.style.color = 'var(--text-primary)';

            if (btn.hasAttribute('data-value')) {
                const val = btn.getAttribute('data-value');
                if (evaluated) {
                    if (['+', '-', '*', '/'].includes(val)) {
                        // Continue expression from previous result
                        evaluated = false;
                    } else {
                        // Start new expression
                        currentExpression = '';
                        expressionDisplay.textContent = '';
                        evaluated = false;
                    }
                }
                currentExpression += val;
                updateDisplay();
            } else if (btn.hasAttribute('data-action')) {
                const action = btn.getAttribute('data-action');
                
                if (action === 'clear') {
                    currentExpression = '';
                    expressionDisplay.textContent = '';
                    evaluated = false;
                    updateDisplay();
                } else if (action === 'backspace') {
                    if (evaluated) {
                        expressionDisplay.textContent = '';
                        evaluated = false;
                    } else {
                        currentExpression = currentExpression.slice(0, -1);
                    }
                    updateDisplay();
                } else if (action === 'evaluate') {
                    if (currentExpression.trim() !== '' && !evaluated) {
                        evaluateExpression(currentExpression);
                    }
                }
            }
        });
    });

    async function evaluateExpression(expression) {
        display.style.color = 'var(--text-muted)';
        
        // Clear previous
        document.getElementById('tokens-list').innerHTML = '';
        document.getElementById('parse-tree').innerHTML = '';

        try {
            const response = await fetch('/api/calculate', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ expression })
            });

            const data = await response.json();

            expressionDisplay.textContent = expression + ' =';
            evaluated = true;

            if (data.error && data.error !== null) {
                display.textContent = `Error: ${data.error}`;
                display.style.fontSize = '1.2rem';
                display.style.color = 'var(--error)';
                display.parentElement.classList.add('shake');
                setTimeout(() => display.parentElement.classList.remove('shake'), 400);
            } else {
                display.textContent = data.result;
                display.style.fontSize = '2.25rem';
                display.style.color = 'var(--text-primary)';
                currentExpression = data.result.toString();
            }

            renderTokens(data.tokens);
            renderTree(data.tree);

            // Smooth scroll to output
            outputSection.scrollIntoView({ behavior: 'smooth', block: 'start' });

        } catch (err) {
            expressionDisplay.textContent = expression + ' =';
            display.textContent = 'Server Error';
            display.style.fontSize = '1.2rem';
            display.style.color = 'var(--error)';
            evaluated = true;
            console.error(err);
        }
    }

    function renderTokens(tokens) {
        const list = document.getElementById('tokens-list');
        list.innerHTML = '';
        if (!tokens || tokens.length === 0) {
            list.innerHTML = '<li><span class="text-muted">No tokens</span></li>';
            return;
        }
        
        tokens.forEach((t, index) => {
            const li = document.createElement('li');
            
            let typeClass = '';
            if (t.type === 'NUMBER') typeClass = 'type-number';
            else if (t.type.includes('Parentheses')) typeClass = 'type-paren';
            else typeClass = 'type-operator';
            
            li.className = typeClass;
            li.style.animationDelay = `${index * 0.05}s`;
            
            li.innerHTML = `
                <span class="token-value">${t.value}</span>
                <span class="token-type" style="color: inherit">${t.type}</span>
            `;
            list.appendChild(li);
        });
    }

    function buildTreeHTML(node) {
        if (!node) return '';
        
        let typeClass = 'type-operator';
        if (!isNaN(node.name) || node.name.includes('.')) typeClass = 'type-number'; // Check if number
        else if (node.name === '(' || node.name === ')') typeClass = 'type-paren';
        
        let html = `<li>
            <span class="node-name ${typeClass}">${node.name}</span>`;
            
        if (node.children && node.children.length > 0) {
            html += `<ul>`;
            node.children.forEach(child => {
                html += buildTreeHTML(child);
            });
            html += `</ul>`;
        }
        
        html += `</li>`;
        return html;
    }

    function renderTree(tree) {
        const container = document.getElementById('parse-tree');
        if (!tree) {
            container.innerHTML = '<p class="text-muted">No tree generated</p>';
            return;
        }
        
        container.innerHTML = `<ul class="css-tree">${buildTreeHTML(tree)}</ul>`;
    }
});
