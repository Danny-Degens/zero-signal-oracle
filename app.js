// Sample oracle narratives
const narratives = [
  "The blockchain whispers of a quiet accumulation. A steady stream of small transactions, building a narrative of patient capital.",
  "An oracle of silence speaks: no movement, no signal. The wallet remains dormant, waiting for the next chapter.",
  "A surge of activity detected. The oracle's voice grows louder, narrating a tale of sudden confidence and bold moves.",
  "The signal is weak but present. A subtle pulse, like a heartbeat, suggesting a cautious optimism in the market.",
  "A constellation of small trades forms a pattern. The oracle interprets this as a sign of decentralized wisdom.",
  "The wallet is in a state of flux. The oracle reads this as a narrative of exploration and experimentation.",
  "A quiet revolution. The oracle sees a series of small, consistent actions that speak of long-term commitment.",
  "A sudden burst of energy. The oracle's narrative shifts to one of urgency and decisive action.",
  "The oracle speaks in riddles. A series of transactions that hint at a deeper, perhaps hidden, strategy.",
  "A calm sea. The oracle interprets this as a period of stability and strategic patience."
];

// DOM elements
const outputElement = document.getElementById('oracle-output');
const generateButton = document.getElementById('generate-btn');

// Function to generate a random oracle narrative
function generateOracle() {
  const randomIndex = Math.floor(Math.random() * narratives.length);
  outputElement.textContent = narratives[randomIndex];
}

// Event listener for the button
generateButton.addEventListener('click', generateOracle);

// Generate an initial oracle on page load
window.addEventListener('load', generateOracle);