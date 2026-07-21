let display = document.getElementById('display');
let operationDisplay = document.getElementById('operationDisplay');
let expression = '';
let lastOperator = null;
let shouldResetDisplay = false;
let history = [];
let isDarkMode = true;

// Load history from localStorage
function loadHistory() {
    const saved = localStorage.getItem('calculatorHistory');
    if (saved) {
        history = JSON.parse(saved);
    }
}

// Save history to localStorage
function saveHistory() {
    localStorage.setItem('calculatorHistory', JSON.stringify(history));
}

// Update operation display
function updateOperationDisplay() {
    if (expression && lastOperator) {
        const operatorSymbol = lastOperator === '*' ? '×' : lastOperator === '/' ? '÷' : lastOperator;
        operationDisplay.textContent = expression + ' ' + operatorSymbol;
    } else {
        operationDisplay.textContent = '';
    }
}

function appendNumber(num) {
    if (shouldResetDisplay) {
        display.value = '';
        shouldResetDisplay = false;
    }

    // Prevent multiple decimal points
    if (num === '.' && display.value.includes('.')) {
        return;
    }

    // Prevent leading zeros
    if (display.value === '0' && num !== '.') {
        display.value = num;
    } else {
        display.value += num;
    }
}

function appendOperator(operator) {
    if (display.value === '') {
        return;
    }

    if (lastOperator !== null && !shouldResetDisplay) {
        calculate();
    }

    expression = display.value;
    lastOperator = operator;
    shouldResetDisplay = true;
    updateOperationDisplay();
}

function appendPercentage() {
    if (display.value === '') {
        return;
    }

    const currentValue = parseFloat(display.value);
    if (Number.isNaN(currentValue)) {
        return;
    }

    if (expression !== '' && lastOperator !== null) {
        const baseValue = parseFloat(expression);
        let result;

        switch (lastOperator) {
            case '+':
                result = baseValue + (baseValue * currentValue / 100);
                break;
            case '-':
                result = baseValue - (baseValue * currentValue / 100);
                break;
            case '*':
                result = baseValue * currentValue / 100;
                break;
            case '/':
                result = baseValue / (currentValue / 100);
                break;
            default:
                return;
        }

        result = Math.round(result * 100000000) / 100000000;
        display.value = result;
        operationDisplay.textContent = `${baseValue} ${lastOperator === '*' ? '×' : lastOperator === '/' ? '÷' : lastOperator} ${currentValue}% =`;
        shouldResetDisplay = true;
        expression = '';
        lastOperator = null;
        return;
    }

    display.value = currentValue / 100;
    shouldResetDisplay = true;
}

function calculate() {
    if (expression === '' || lastOperator === null || display.value === '') {
        return;
    }

    try {
        let result;
        let num1 = parseFloat(expression);
        let num2 = parseFloat(display.value);

        switch (lastOperator) {
            case '+':
                result = num1 + num2;
                break;
            case '-':
                result = num1 - num2;
                break;
            case '*':
                result = num1 * num2;
                break;
            case '/':
                if (num2 === 0) {
                    display.value = 'Error';
                    shouldResetDisplay = true;
                    lastOperator = null;
                    operationDisplay.textContent = '';
                    return;
                }
                result = num1 / num2;
                break;
            default:
                return;
        }

        // Round to avoid floating point errors
        result = Math.round(result * 100000000) / 100000000;

        // Add to history
        const operatorSymbol = lastOperator === '*' ? '×' : lastOperator === '/' ? '÷' : lastOperator;
        const historyEntry = expression + ' ' + operatorSymbol + ' ' + num2 + ' = ' + result;
        history.unshift(historyEntry);
        if (history.length > 50) {
            history.pop();
        }
        saveHistory();

        operationDisplay.textContent = `${expression} ${operatorSymbol} ${num2} =`;
        display.value = result;
        shouldResetDisplay = true;
        expression = '';
        lastOperator = null;
    } catch (error) {
        display.value = 'Error';
        shouldResetDisplay = true;
        expression = '';
        lastOperator = null;
        operationDisplay.textContent = '';
    }
}

function clearDisplay() {
    display.value = '';
    expression = '';
    lastOperator = null;
    shouldResetDisplay = false;
    operationDisplay.textContent = '';
}

function deleteLast() {
    display.value = display.value.toString().slice(0, -1);
    if (display.value === '') {
        display.value = '';
    }
}

// Settings Modal Functions
function openSettings() {
    document.getElementById('settingsModal').classList.add('show');
    displayHistory();
}

function closeSettings() {
    document.getElementById('settingsModal').classList.remove('show');
}

function displayHistory() {
    const historyContainer = document.getElementById('historyContainer');
    if (history.length === 0) {
        historyContainer.innerHTML = '<p class="no-history">No history yet</p>';
        return;
    }

    historyContainer.innerHTML = '';
    history.forEach((item) => {
        const historyItem = document.createElement('div');
        historyItem.className = 'history-item';
        historyItem.textContent = item;
        historyItem.onclick = function() {
            const result = item.split('=')[1].trim();
            const calculation = item.split('=')[0].trim();
            display.value = result;
            operationDisplay.textContent = `${calculation} =`;
            shouldResetDisplay = true;
        };
        historyContainer.appendChild(historyItem);
    });
}

function clearHistory() {
    if (confirm('Are you sure you want to clear all history?')) {
        history = [];
        saveHistory();
        displayHistory();
    }
}

// Theme Toggle
function toggleTheme() {
    const themeToggle = document.getElementById('themeToggle');
    const body = document.body;
    
    isDarkMode = !isDarkMode;
    
    if (isDarkMode) {
        body.classList.remove('light-mode');
        localStorage.setItem('theme', 'dark');
    } else {
        body.classList.add('light-mode');
        localStorage.setItem('theme', 'light');
    }
}

// Load theme on startup
function loadTheme() {
    const savedTheme = localStorage.getItem('theme');
    const themeToggle = document.getElementById('themeToggle');
    
    if (savedTheme === 'light') {
        isDarkMode = false;
        document.body.classList.add('light-mode');
        themeToggle.checked = true;
    } else {
        isDarkMode = true;
        document.body.classList.remove('light-mode');
        themeToggle.checked = false;
    }
}

// Close modal when clicking outside
window.onclick = function(event) {
    const modal = document.getElementById('settingsModal');
    if (event.target === modal) {
        closeSettings();
    }
}

// Allow keyboard input
document.addEventListener('keydown', function(event) {
    const key = event.key;

    if (/^[0-9.]$/.test(key)) {
        appendNumber(key);
    } else if (key === '+' || key === '-') {
        event.preventDefault();
        appendOperator(key);
    } else if (key === '*') {
        event.preventDefault();
        appendOperator(key);
    } else if (key === '/') {
        event.preventDefault();
        appendOperator(key);
    } else if (key === '%') {
        event.preventDefault();
        appendPercentage();
    } else if (key === 'Enter' || key === '=') {
        event.preventDefault();
        calculate();
    } else if (key === 'Backspace') {
        event.preventDefault();
        deleteLast();
    } else if (key === 'Escape') {
        event.preventDefault();
        clearDisplay();
    }
});

// Initialize
loadHistory();
loadTheme();
