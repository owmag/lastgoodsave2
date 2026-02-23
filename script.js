const followerWrapper = document.getElementById('follower-wrapper');
const followerText = document.getElementById('follower-text');
const highlightGrid = document.getElementById('highlight-grid');
const letterGrid = document.getElementById('letter-grid');
const centerLetter = document.getElementById('center-letter');
const letterM = document.getElementById('letter-m');
const letterA = document.getElementById('letter-a');
const letterR = document.getElementById('letter-r');
const letterJ = document.getElementById('letter-j');
const bottomW = document.getElementById('bottom-w');
const bottomLetter1 = document.getElementById('bottom-letter-1');
const bottomLetter2 = document.getElementById('bottom-letter-2');
const bottomLetter3 = document.getElementById('bottom-letter-3');
const bottomLetter4 = document.getElementById('bottom-letter-4');
const bottomLetter5 = document.getElementById('bottom-letter-5');
const bottomLetter6 = document.getElementById('bottom-letter-6');
const bottomLetter7 = document.getElementById('bottom-letter-7');
const bottomLetter8 = document.getElementById('bottom-letter-8');
const bottomLetter9 = document.getElementById('bottom-letter-9');
const bottomLetter10 = document.getElementById('bottom-letter-10');
const bottomLetter11 = document.getElementById('bottom-letter-11');
const bottomLetter12 = document.getElementById('bottom-letter-12');
const bottomLetter13 = document.getElementById('bottom-letter-13');
const bottomLetter14 = document.getElementById('bottom-letter-14');
const bottomLetter15 = document.getElementById('bottom-letter-15');
const bottomLetter16 = document.getElementById('bottom-letter-16');
const bottomLetter17 = document.getElementById('bottom-letter-17');
const bottomLetter18 = document.getElementById('bottom-letter-18');
const bottomLetter19 = document.getElementById('bottom-letter-19');
const backArrow = document.createElement('div');
backArrow.id = 'backArrow';
backArrow.innerHTML = '←'; 
document.body.appendChild(backArrow);

const offsetX = 20; // Distance in pixels to offset horizontally from cursor
const offsetY = 20; // Distance in pixels to offset vertically from cursor
const padding = 20; // Distance from edge before snapping

let cols = 0;
let rows = 0;
let expandedCell = null;
let isMouseDown = false; 
let mouseDownOnCell = null; // track which cell was pressed
let isHoveringBackArrow = false;
let arrowMouseDown = false;
let justCollapsed = false;

// Landing cascade animation on resize (all start same time, cascade landing)
function landingCascadeAnimation() {
  // Generate random characters for each letter
  const nonLetters = '0123456789!@#$%^&*()_+-=[]{}|;:,.<>?/~`';
  
  const cascadeLanding = (element, finalLetter, landingDelay) => {
    // Generate 6 random characters
    const randomChars = [];
    for (let i = 0; i < 6; i++) {
      let randomChar;
      do {
        randomChar = nonLetters[Math.floor(Math.random() * nonLetters.length)];
      } while (randomChars.includes(randomChar));
      randomChars.push(randomChar);
    }
    
    let currentIndex = 0;
    let isLanding = false;
    
    const animateChar = () => {
      if (!isLanding) {
        // Keep shuffling random characters
        element.textContent = randomChars[currentIndex];
        currentIndex = (currentIndex + 1) % randomChars.length;
        setTimeout(animateChar, 125);
      } else {
        // Land on final letter
        element.textContent = finalLetter;
      }
    };
    
    // Start shuffling immediately
    animateChar();
    
    // Set landing time
    setTimeout(() => {
      isLanding = true;
    }, landingDelay);
  };
  
  // All letters start shuffling at the same time (0ms), but land with cascading delays
  // OMAR J letters with cascading landing
  cascadeLanding(centerLetter, 'O', 0);    // O - lands immediately
  cascadeLanding(letterM, 'M', 50);        // M - lands after 50ms
  cascadeLanding(letterA, 'A', 100);       // A - lands after 100ms
  cascadeLanding(letterR, 'R', 150);       // R - lands after 150ms
  cascadeLanding(letterJ, 'J', 200);       // J - lands after 200ms

  // FULL-STACK DEVELOPER letters with cascading landing
  cascadeLanding(bottomW, 'F', 250);           // F - lands after 250ms
  cascadeLanding(bottomLetter1, 'U', 300);     // U - lands after 300ms
  cascadeLanding(bottomLetter2, 'L', 350);     // L - lands after 350ms
  cascadeLanding(bottomLetter3, 'L', 400);     // L - lands after 400ms
  cascadeLanding(bottomLetter4, '-', 450);     // - - lands after 450ms
  cascadeLanding(bottomLetter5, 'S', 500);     // S - lands after 500ms
  cascadeLanding(bottomLetter6, 'T', 550);    // T - lands after 550ms
  cascadeLanding(bottomLetter7, 'A', 600);    // A - lands after 600ms
  cascadeLanding(bottomLetter8, 'C', 650);    // C - lands after 650ms
  cascadeLanding(bottomLetter9, 'K', 700);    // K - lands after 700ms
  cascadeLanding(bottomLetter10, ' ', 750);   // (space) - lands after 750ms
  cascadeLanding(bottomLetter11, 'D', 800);   // D - lands after 800ms
  cascadeLanding(bottomLetter12, 'E', 850);   // E - lands after 850ms
  cascadeLanding(bottomLetter13, 'V', 900);   // V - lands after 900ms
  cascadeLanding(bottomLetter14, 'E', 950);   // E - lands after 950ms
  cascadeLanding(bottomLetter15, 'L', 1000);  // L - lands after 1000ms
  cascadeLanding(bottomLetter16, 'O', 1050);  // O - lands after 1050ms
  cascadeLanding(bottomLetter17, 'P', 1100);  // P - lands after 1100ms
  cascadeLanding(bottomLetter18, 'E', 1150);  // E - lands after 1150ms
  cascadeLanding(bottomLetter19, 'R', 1200);  // R - lands after 1200ms
}

window.addEventListener('resize', () => {
  // If there's an expanded cell, collapse it properly to re-enable follower text
  if (expandedCell) {
    collapseCell(expandedCell);
  } else {
    // Re-enable follower text if no cell was expanded
    followerWrapper.style.display = 'block';
  }
  
  mouseDownOnCell = null;    // clear pressed cell ref
  isMouseDown = false;       // reset mouse state
  
  setupGrid();
  setupLetterGrid();
  spawnProjects();
  landingCascadeAnimation();      // Apply cascading animation on resize
});

// Setup grid cells based on viewport size
function setupGrid() {
  highlightGrid.innerHTML = ''; // Clear existing cells if any
  cols = Math.ceil(window.innerWidth / 30);
  rows = Math.ceil(window.innerHeight / 30);  
  const totalCells = cols * rows;
  highlightGrid.style.gridTemplateColumns = Array(cols).fill('30px').join(' ');
  highlightGrid.style.gridTemplateRows = Array(rows).fill('30px').join(' ');  

  // Create empty grid
  for (let i = 0; i < totalCells; i++) {
    const cell = document.createElement('div');
    cell.className = 'highlight-cell';
    highlightGrid.appendChild(cell);
  }
}

function darkenHex(hex, amount = 40) {
  const num = parseInt(hex.slice(1), 16);
  let r = (num >> 16) - amount;
  let g = ((num >> 8) & 0x00FF) - amount;
  let b = (num & 0x0000FF) - amount;
  r = r < 0 ? 0 : r;
  g = g < 0 ? 0 : g;
  b = b < 0 ? 0 : b;
  return `#${(r << 16 | g << 8 | b).toString(16).padStart(6, '0')}`;
}

// Setup letter grid - same structure as main grid
function setupLetterGrid() {
  letterGrid.innerHTML = ''; // Clear existing cells if any
  const letterCols = Math.ceil(window.innerWidth / 30);
  const letterRows = Math.ceil(window.innerHeight / 30);
  const totalLetterCells = letterCols * letterRows;
  
  letterGrid.style.gridTemplateColumns = Array(letterCols).fill('30px').join(' ');
  letterGrid.style.gridTemplateRows = Array(letterRows).fill('30px').join(' ');

  // Create letter grid cells
  for (let i = 0; i < totalLetterCells; i++) {
    const cell = document.createElement('div');
    cell.className = 'letter-grid-cell';
    letterGrid.appendChild(cell);
  }
  
  // Position O in top row, 7 columns from the right (moved 2 left)
  const startCol = letterCols - 7; // 7 columns from the right (was 5)
  const startRow = 1; // Second row (moved down one)
  
  // Calculate position of the starting cell
  const cellX = startCol * 30 + 15; // Center of the cell horizontally
  const cellY = startRow * 30 + 15; // Center of the cell vertically
  
  centerLetter.style.left = cellX + 'px';
  centerLetter.style.top = cellY + 'px';
  centerLetter.style.transform = 'translate(-50%, -50%)';
  
  // Position M, A, R letters right next to O
  const letterSpacing = 30; // One grid square width
  
  // M - right next to O
  letterM.style.left = (cellX + letterSpacing) + 'px';
  letterM.style.top = cellY + 'px';
  letterM.style.transform = 'translate(-50%, -50%)';
  
  // A - right next to M
  letterA.style.left = (cellX + letterSpacing * 2) + 'px';
  letterA.style.top = cellY + 'px';
  letterA.style.transform = 'translate(-50%, -50%)';
  
  // R - right next to A
  letterR.style.left = (cellX + letterSpacing * 3) + 'px';
  letterR.style.top = cellY + 'px';
  letterR.style.transform = 'translate(-50%, -50%)';
  
  // J - one blank space after R
  letterJ.style.left = (cellX + letterSpacing * 5) + 'px'; // Skip one position (4) for blank space
  letterJ.style.top = cellY + 'px';
  letterJ.style.transform = 'translate(-50%, -50%)';
  
  // Check if screen is smaller than 22 squares (660px)
  const isSmallScreen = window.innerWidth < 660;
  
  if (isSmallScreen) {
    // Split into two rows with empty row between: FULL-STACK (fifth last row) and DEVELOPER (third last row)
    const developerRow = letterRows - 3; // Third last row
    const fullStackRow = letterRows - 5; // Fifth last row (two above developer row)
    const endCol = letterCols - 2; // Second most right column
    const endCellX = endCol * 30 + 15;
    
    // DEVELOPER row (bottom row) - R on second most right, others follow left
    const developerCellY = developerRow * 30 + 15;
    bottomLetter19.style.left = endCellX + 'px';
    bottomLetter19.style.top = developerCellY + 'px';
    bottomLetter19.style.transform = 'translate(-50%, -50%)';
    
    // Position DEVELOPER letters (E, P, E, L, O, V, E, D) to the left of R
    const developerLetters = [
      bottomLetter18, bottomLetter17, bottomLetter16, bottomLetter15, bottomLetter14,
      bottomLetter13, bottomLetter12, bottomLetter11, bottomLetter10
    ];
    
    developerLetters.forEach((letter, index) => {
      letter.style.left = (endCellX - letterSpacing * (index + 1)) + 'px';
      letter.style.top = developerCellY + 'px';
      letter.style.transform = 'translate(-50%, -50%)';
    });
    
    // FULL-STACK row (row above) - K on second most right, others follow left
    const fullStackCellY = fullStackRow * 30 + 15;
    bottomLetter9.style.left = endCellX + 'px'; // K
    bottomLetter9.style.top = fullStackCellY + 'px';
    bottomLetter9.style.transform = 'translate(-50%, -50%)';
    
    // Position FULL-STACK letters (C, A, T, S, -, L, L, U, F) to the left of K
    const fullStackLetters = [
      bottomLetter8, bottomLetter7, bottomLetter6, bottomLetter5, bottomLetter4,
      bottomLetter3, bottomLetter2, bottomLetter1, bottomW
    ];
    
    fullStackLetters.forEach((letter, index) => {
      letter.style.left = (endCellX - letterSpacing * (index + 1)) + 'px';
      letter.style.top = fullStackCellY + 'px';
      letter.style.transform = 'translate(-50%, -50%)';
    });
    
  } else {
    // Original single row layout - R on second most right, others follow left (third last row)
    const bottomRow = letterRows - 3; // Third last row (moved up one more)
    const endCol = letterCols - 2; // Second most right column
    const endCellX = endCol * 30 + 15;
    const bottomCellY = bottomRow * 30 + 15;
    
    // R - second most right position (final letter)
    bottomLetter19.style.left = endCellX + 'px';
    bottomLetter19.style.top = bottomCellY + 'px';
    bottomLetter19.style.transform = 'translate(-50%, -50%)';
    
    // Position all other letters to the left of R
    const letters = [
      bottomLetter18, bottomLetter17, bottomLetter16, bottomLetter15, bottomLetter14,
      bottomLetter13, bottomLetter12, bottomLetter11, bottomLetter10, bottomLetter9,
      bottomLetter8, bottomLetter7, bottomLetter6, bottomLetter5, bottomLetter4,
      bottomLetter3, bottomLetter2, bottomLetter1, bottomW
    ];
    
    letters.forEach((letter, index) => {
      letter.style.left = (endCellX - letterSpacing * (index + 1)) + 'px';
      letter.style.top = bottomCellY + 'px';
      letter.style.transform = 'translate(-50%, -50%)';
    });
  }
}

function expandCell(cell) {
  expandedCell = cell;
  cell.classList.add('expanded');
  backArrow.classList.add('show');
  
  // Disable follower text when project is expanded
  followerWrapper.style.display = 'none';
  
  // Slide letters up when project opens
  slideLettersUp();

  const cells = Array.from(highlightGrid.children);
  const clickedIndex = cells.indexOf(cell);
  const clickedRow = Math.floor(clickedIndex / cols);
  const clickedCol = clickedIndex % cols;

  highlightGrid.style.transition = 'grid-template-columns 0.4s ease, grid-template-rows 0.4s ease';

  const colSizes = Array.from({ length: cols }, (_, c) =>
    c === clickedCol ? `${window.innerWidth}px` : `0px`
  );
  const rowSizes = Array.from({ length: rows }, (_, r) =>
    r === clickedRow ? `${window.innerHeight}px` : `0px`
  );

  highlightGrid.style.gridTemplateColumns = colSizes.join(' ');
  highlightGrid.style.gridTemplateRows = rowSizes.join(' ');

  cell.style.gridColumn = `${clickedCol + 1} / span 1`;
  cell.style.gridRow = `${clickedRow + 1} / span 1`;
  cell.style.zIndex = 1000;
}

function collapseCell(cell) {
  cell.classList.remove('expanded');
  backArrow.classList.remove('show');
  expandedCell = null;
  
  // Re-enable follower text when project is collapsed
  followerWrapper.style.display = 'block';
  
  // Set flag to prevent immediate hover effects
  justCollapsed = true;
  followerText.textContent = '';
  followerWrapper.style.opacity = 0;
  
  // Clear flag on next mouse move
  setTimeout(() => { justCollapsed = false; }, 50);
  
  // Bring letters back down to original position
  const letters = [
    centerLetter, letterM, letterA, letterR, letterJ,
    bottomW, bottomLetter1, bottomLetter2, bottomLetter3, bottomLetter4,
    bottomLetter5, bottomLetter6, bottomLetter7, bottomLetter8, bottomLetter9,
    bottomLetter10, bottomLetter11, bottomLetter12, bottomLetter13, bottomLetter14,
    bottomLetter15, bottomLetter16, bottomLetter17, bottomLetter18, bottomLetter19
  ];
  
  letters.forEach(letter => {
    if (letter) {
      letter.classList.remove('text-slide-up');
      letter.classList.remove('text-slide-down');
    }
  });

  const normalSize = 30;

  highlightGrid.style.transition = 'grid-template-columns 0.4s ease, grid-template-rows 0.4s ease';
  highlightGrid.style.gridTemplateColumns = Array(cols).fill(`${normalSize}px`).join(' ');
  highlightGrid.style.gridTemplateRows = Array(rows).fill(`${normalSize}px`).join(' ');

  cell.style.gridColumn = '';
  cell.style.gridRow = '';
  cell.style.zIndex = '';
}

// Back arrow event handlers
backArrow.addEventListener('mousedown', (e) => {
  arrowMouseDown = true;
  backArrow.style.opacity = 0.6;
  e.preventDefault();
});

backArrow.addEventListener('mouseup', (e) => {
  backArrow.style.opacity = 1;
  if (!arrowMouseDown) return;
  arrowMouseDown = false;

  const rect = backArrow.getBoundingClientRect();
  const x = e.clientX;
  const y = e.clientY;

  if (x >= rect.left && x <= rect.right && y >= rect.top && y <= rect.bottom) {
    if (expandedCell) {
      collapseCell(expandedCell);
    }
  }
});

backArrow.addEventListener('mouseleave', () => {
  isHoveringBackArrow = false;
  if (arrowMouseDown) {
    backArrow.style.opacity = 1;
  }
});

backArrow.addEventListener('mouseenter', () => {
  if (justCollapsed) return; // Skip this hover event
  
  isHoveringBackArrow = true;
  followerText.textContent = 'Back';
  followerWrapper.style.opacity = 1; // Show the wrapper when hovering
  if (arrowMouseDown) {
    backArrow.style.opacity = 0.6;
  }
});

// Calculate which cells are reserved for letters
function getReservedLetterCells() {
  const reservedCells = new Set();
  const letterCols = Math.ceil(window.innerWidth / 30);
  const letterRows = Math.ceil(window.innerHeight / 30);
  
  // OMAR J letters (row 1, columns from startCol to startCol+5)
  const startCol = letterCols - 7; // 7 columns from the right
  const startRow = 1; // Second row
  
  // Reserve cells for O, M, A, R, blank space, and J
  for (let i = 0; i < 6; i++) {
    const col = startCol + i;
    reservedCells.add(`${startRow}-${col}`);
  }
  
  // Check if screen is smaller than 22 squares (660px)
  const isSmallScreen = window.innerWidth < 660;
  
  if (isSmallScreen) {
    // Split into two rows with empty row between: FULL-STACK (fifth last row) and DEVELOPER (third last row)
    const developerRow = letterRows - 3; // Third last row
    const fullStackRow = letterRows - 5; // Fifth last row (two above developer row)
    const endCol = letterCols - 2; // Second most right column
    
    // Reserve cells for DEVELOPER (9 letters: E, P, E, L, O, V, E, D, R)
    for (let i = 0; i < 9; i++) {
      const col = endCol - 8 + i; // Start from 8 positions left of endCol
      reservedCells.add(`${developerRow}-${col}`);
    }
    
    // Reserve cells for FULL-STACK (9 letters: F, U, L, L, -, S, T, A, C, K)
    for (let i = 0; i < 10; i++) {
      const col = endCol - 9 + i; // Start from 9 positions left of endCol
      reservedCells.add(`${fullStackRow}-${col}`);
    }
    
  } else {
    // Original single row layout - FULL-STACK DEVELOPER (third last row, columns from endCol-19 to endCol)
    const bottomRow = letterRows - 3; // Third last row
    const endCol = letterCols - 2; // Second most right column
    
    // Reserve cells for all 20 letters (FULL-STACK DEVELOPER)
    for (let i = 0; i < 20; i++) {
      const col = endCol - 19 + i; // Start from 19 positions left of endCol
      reservedCells.add(`${bottomRow}-${col}`);
    }
  }
  
  return reservedCells;
}

function spawnProjects() {
  const cells = Array.from(highlightGrid.children);
  const usedIndices = new Set();
  const reservedCells = getReservedLetterCells();

  // Define your portfolio items with bound colors
  const projects = [
    { name: "Project One",  color: "#ac5d53" },
    { name: "Project Two",  color: "#5EA4AC" },
    { name: "Project Three",color: "#9CA2AD" },
    { name: "Project Four", color: "#1A5AB9" },
    { name: "Project Five", color: "#DEDAB2" },
    { name: "Project Six",  color: "#047980" }
  ];

  document.addEventListener('mouseup', () => {
    arrowMouseDown = false;
    isMouseDown = false;
    mouseDownOnCell = null;
    backArrow.style.opacity = 1;
  });

  projects.forEach(project => {
    let randomIndex;
    let valid = false;

    while (!valid) {
      randomIndex = Math.floor(Math.random() * cells.length);
      const col = randomIndex % cols;
      const row = Math.floor(randomIndex / cols);
      const cellKey = `${row}-${col}`;
      
      // Check if cell is not reserved for letters and meets other criteria
      if (col !== cols - 1 && row !== rows - 1 && !usedIndices.has(randomIndex) && !reservedCells.has(cellKey)) {
        // Additional restrictions: no projects above top text or below bottom text
        const isSmallScreen = window.innerWidth < 660;
        let isValidRow = true;
        
        if (isSmallScreen) {
          // Small screen: no projects above OMAR J (row 1) or below FULL-STACK (fifth last row)
          const omarRow = 1; // OMAR J row
          const fullStackRow = Math.ceil(window.innerHeight / 30) - 5; // Fifth last row
          
          if (row <= omarRow || row >= fullStackRow) {
            isValidRow = false;
          }
        } else {
          // Large screen: no projects above OMAR J (row 1) or below FULL-STACK DEVELOPER (third last row)
          const omarRow = 1; // OMAR J row
          const bottomRow = Math.ceil(window.innerHeight / 30) - 3; // Third last row
          
          if (row <= omarRow || row >= bottomRow) {
            isValidRow = false;
          }
        }
        
        if (isValidRow) {
          valid = true;
        }
      }
    }

    usedIndices.add(randomIndex);
    const cell = cells[randomIndex];

    cell.classList.add('project-cell');
    cell.style.backgroundColor = project.color;
    cell.dataset.project = project.name;

    cell.addEventListener('mousedown', () => {
      if (cell.classList.contains('expanded')) return; // skip darkening if expanded
      isMouseDown = true;
      mouseDownOnCell = cell;
      cell.style.backgroundColor = darkenHex(project.color, 40);
    });

    cell.addEventListener('mouseenter', () => {
      if (justCollapsed) return; // Skip this hover event
      
      followerText.textContent = project.name;
      followerWrapper.style.opacity = 1; // Show the wrapper when hovering
      if (isMouseDown) {
        cell.style.backgroundColor = darkenHex(project.color, 40);
      }
    });

    cell.addEventListener('mouseleave', () => {
      if (isMouseDown) {
        cell.style.backgroundColor = project.color;
      }
    });

    const restoreColor = () => {
      cell.style.backgroundColor = project.color;
    };

    // Mouseup logic to expand/collapse
    cell.addEventListener('mouseup', () => {
      if (cell.classList.contains('expanded')) return; // do nothing if already expanded
      if (mouseDownOnCell !== cell) return;
      restoreColor();

      if (expandedCell && expandedCell !== cell) {
        collapseCell(expandedCell);
      }
      expandCell(cell);
    });

    // Restore color on mouse leave
    cell.addEventListener('mouseleave', restoreColor);
  });
}

// Init
setupGrid();
setupLetterGrid();
spawnProjects(); // Change number to how many project squares you want

// Separate animations for OMAR J (slide up) and FULL-STACK DEVELOPER (slide down)
function slideLettersUp() {
  console.log('Sliding letters up and down!'); // Debug log
  
  // OMAR J letters - slide UP
  const omarLetters = [centerLetter, letterM, letterA, letterR, letterJ];
  omarLetters.forEach(letter => {
    if (letter) {
      console.log('Sliding UP:', letter.id); // Debug log
      letter.classList.add('text-slide-up');
    }
  });
  
  // FULL-STACK DEVELOPER letters - slide DOWN
  const developerLetters = [
    bottomW, bottomLetter1, bottomLetter2, bottomLetter3, bottomLetter4,
    bottomLetter5, bottomLetter6, bottomLetter7, bottomLetter8, bottomLetter9,
    bottomLetter10, bottomLetter11, bottomLetter12, bottomLetter13, bottomLetter14,
    bottomLetter15, bottomLetter16, bottomLetter17, bottomLetter18, bottomLetter19
  ];
  
  developerLetters.forEach(letter => {
    if (letter) {
      console.log('Sliding DOWN:', letter.id); // Debug log
      letter.classList.add('text-slide-down');
    }
  });
}

document.addEventListener('mousemove', function(e) {
  // Only update follower text if not hovering over a project cell or back arrow
  if (!isHoveringBackArrow && !e.target.classList.contains('project-cell')) {
    followerText.textContent = ''; // Clear follower text when not hovering over specific elements
    followerWrapper.style.opacity = 0; // Hide the wrapper when empty
    return; // Skip positioning when hidden
  }

  const rect = followerWrapper.getBoundingClientRect();
  const windowWidth = window.innerWidth;
  const windowHeight = window.innerHeight;

  let left = e.clientX + offsetX;
  let top = e.clientY + offsetY;

  if (left + rect.width > windowWidth - padding) {
    left = windowWidth - rect.width - padding;
  }
  if (top + rect.height > windowHeight - padding) {
    top = windowHeight - rect.height - padding;
  }

  followerWrapper.style.left = left + 'px';
  followerWrapper.style.top = top + 'px';
  followerWrapper.style.opacity = 1;
});

// Prevent pinch zoom with ctrl+wheel
window.addEventListener('wheel', function(e) {
  if (e.ctrlKey) {
    e.preventDefault();
  }
}, { passive: false });

// Hide follower on mouse leave
document.addEventListener('mouseleave', function() {
  followerWrapper.style.opacity = 0;
});


// Modular animation function for any letter element
function animateLetter(element, finalLetter, delay = 0) {
  // Start with blank space
  element.textContent = '';
  
  // Generate 6 random non-letter characters
  const nonLetters = '0123456789!@#$%^&*()_+-=[]{}|;:,.<>?/~`';
  const randomChars = [];
  
  for (let i = 0; i < 6; i++) {
    let randomChar;
    do {
      randomChar = nonLetters[Math.floor(Math.random() * nonLetters.length)];
    } while (randomChars.includes(randomChar)); // Avoid duplicates
    randomChars.push(randomChar);
  }
  
  let currentIndex = 0;
  
  const animateChar = () => {
    if (currentIndex < randomChars.length) {
      element.textContent = randomChars[currentIndex];
      currentIndex++;
      setTimeout(animateChar, 125); // 125ms delay between characters
    } else {
      element.textContent = finalLetter; // Final letter
    }
  };
  
  // Start animation after specified delay
  setTimeout(animateChar, 250 + delay);
}

// Start the animation for all OMAR J letters with micro cascading delays
animateLetter(centerLetter, 'O', 0);    // O - starts immediately
animateLetter(letterM, 'M', 50);        // M - 50ms delay
animateLetter(letterA, 'A', 100);       // A - 100ms delay
animateLetter(letterR, 'R', 150);       // R - 150ms delay
animateLetter(letterJ, 'J', 200);       // J - 200ms delay

// Start the animation for all FULL-STACK DEVELOPER letters with micro cascading delays
animateLetter(bottomW, 'F', 250);           // F - 250ms delay
animateLetter(bottomLetter1, 'U', 300);     // U - 300ms delay
animateLetter(bottomLetter2, 'L', 350);     // L - 350ms delay
animateLetter(bottomLetter3, 'L', 400);     // L - 400ms delay
animateLetter(bottomLetter4, '-', 450);     // - - 450ms delay
animateLetter(bottomLetter5, 'S', 500);    // S - 500ms delay
animateLetter(bottomLetter6, 'T', 550);    // T - 550ms delay
animateLetter(bottomLetter7, 'A', 600);    // A - 600ms delay
animateLetter(bottomLetter8, 'C', 650);    // C - 650ms delay
animateLetter(bottomLetter9, 'K', 700);    // K - 700ms delay
animateLetter(bottomLetter10, ' ', 750);   // (space) - 750ms delay
animateLetter(bottomLetter11, 'D', 800);   // D - 800ms delay
animateLetter(bottomLetter12, 'E', 850);   // E - 850ms delay
animateLetter(bottomLetter13, 'V', 900);   // V - 900ms delay
animateLetter(bottomLetter14, 'E', 950);   // E - 950ms delay
animateLetter(bottomLetter15, 'L', 1000);  // L - 1000ms delay
animateLetter(bottomLetter16, 'O', 1050);  // O - 1050ms delay
animateLetter(bottomLetter17, 'P', 1100);  // P - 1100ms delay
animateLetter(bottomLetter18, 'E', 1150);  // E - 1150ms delay
animateLetter(bottomLetter19, 'R', 1200);  // R - 1200ms delay
