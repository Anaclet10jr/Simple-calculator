  let currentValue = '0';
    let previousValue = '';
    let operator = null;
    let shouldResetDisplay = false;

    const display = document.getElementById('display');
    const expression = document.getElementById('expression');

    function updateDisplay(value) {
      const num = parseFloat(value);
      let formatted = isNaN(num) ? value : num.toLocaleString('en-US', { maximumFractionDigits: 10 });
      // Preserve trailing decimal point or zeros after decimal
      if (value.toString().endsWith('.')) formatted += '.';
      display.textContent = formatted;
      animatePop(display);
    }

    function animatePop(el) {
      el.classList.remove('pop');
      void el.offsetWidth;
      el.classList.add('pop');
    }

    function inputDigit(digit) {
      if (shouldResetDisplay) {
        currentValue = digit;
        shouldResetDisplay = false;
      } else {
        currentValue = currentValue === '0' ? digit : currentValue + digit;
      }
      updateDisplay(currentValue);
    }

    function inputDecimal() {
      if (shouldResetDisplay) {
        currentValue = '0.';
        shouldResetDisplay = false;
      } else if (!currentValue.includes('.')) {
        currentValue += '.';
      }
      updateDisplay(currentValue);
    }

    function setOperator(op) {
      if (operator && !shouldResetDisplay) {
        calculate(true);
      }
      previousValue = currentValue;
      operator = op;
      shouldResetDisplay = true;
      const symbols = { '+': '+', '-': '−', '*': '×', '/': '÷' };
      expression.textContent = `${parseFloat(previousValue).toLocaleString()} ${symbols[op]}`;
    }

    function calculate(chaining = false) {
      if (!operator || !previousValue) return;
      const prev = parseFloat(previousValue);
      const curr = parseFloat(currentValue);
      let result;
      switch (operator) {
        case '+': result = prev + curr; break;
        case '-': result = prev - curr; break;
        case '*': result = prev * curr; break;
        case '/':
          if (curr === 0) { showError(); return; }
          result = prev / curr;
          break;
      }
      const symbols = { '+': '+', '-': '−', '*': '×', '/': '÷' };
      if (!chaining) {
        expression.textContent = `${parseFloat(previousValue).toLocaleString()} ${symbols[operator]} ${parseFloat(currentValue).toLocaleString()} =`;
        operator = null;
      }
      currentValue = String(parseFloat(result.toFixed(10)));
      previousValue = currentValue;
      shouldResetDisplay = true;
      updateDisplay(currentValue);
    }

    function clearAll() {
      currentValue = '0';
      previousValue = '';
      operator = null;
      shouldResetDisplay = false;
      expression.textContent = '';
      updateDisplay('0');
    }

    function toggleSign() {
      currentValue = String(parseFloat(currentValue) * -1);
      updateDisplay(currentValue);
    }

    function inputPercent() {
      currentValue = String(parseFloat(currentValue) / 100);
      updateDisplay(currentValue);
    }

    function showError() {
      display.textContent = 'Error';
      animatePop(display);
      setTimeout(clearAll, 1200);
    }

    // Keyboard support
    document.addEventListener('keydown', (e) => {
      if (e.key >= '0' && e.key <= '9') inputDigit(e.key);
      else if (e.key === '.') inputDecimal();
      else if (e.key === '+') setOperator('+');
      else if (e.key === '-') setOperator('-');
      else if (e.key === '*') setOperator('*');
      else if (e.key === '/') { e.preventDefault(); setOperator('/'); }
      else if (e.key === 'Enter' || e.key === '=') calculate();
      else if (e.key === 'Escape') clearAll();
      else if (e.key === 'Backspace') {
        currentValue = currentValue.length > 1 ? currentValue.slice(0, -1) : '0';
        updateDisplay(currentValue);
      }
    });