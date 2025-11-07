/*-------------------------------- Constants --------------------------------*/

/*-------------------------------- Variables --------------------------------*/

/*------------------------ Cached Element References ------------------------*/
const calculator = document.querySelector('#calculator');
const buttons = document.querySelectorAll('.button');
const display = document.querySelector('.display'); // matches class in HTML

/*----------------------------- Event Listeners -----------------------------*/
buttons.forEach((button) => {
  button.addEventListener('click', (event) => {
    const value = event.target.innerText;

    // Clear the display if 'C' is pressed
    if (value === 'C') {
      display.textContent = '';
      return;
    }

    // Evaluate the expression if '=' is pressed
    if (value === '=') {
      try {
        // Use eval to calculate the math expression shown on screen
        display.textContent = eval(display.textContent);
      } catch {
        // Show an error if expression is invalid
        display.textContent = 'Error';
      }
      return;
    }

    // Otherwise, add the clicked value to the display
    display.textContent += value;
  });
});

/*-------------------------------- Functions --------------------------------*/
// No extra functions needed 
