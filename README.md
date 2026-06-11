<div align="center">

# Tic Tac Toe Arena

<p>
  A modern single-player Tic Tac Toe game with a redesigned arena interface,
  difficulty modes, score tracking, and a smart computer opponent.
</p>

<p>
  <img alt="HTML" src="https://img.shields.io/badge/HTML-Structure-e34f26?style=for-the-badge&logo=html5&logoColor=white">
  <img alt="CSS" src="https://img.shields.io/badge/CSS-Styling-1572b6?style=for-the-badge&logo=css3&logoColor=white">
  <img alt="JavaScript" src="https://img.shields.io/badge/JavaScript-Logic-f7df1e?style=for-the-badge&logo=javascript&logoColor=111">
  <img alt="No Framework" src="https://img.shields.io/badge/No_Framework-Vanilla_JS-2fd6b5?style=for-the-badge">
</p>

</div>

---

## Project Overview

**Tic Tac Toe Arena** is a browser-based game where the player competes against the computer. The project uses only HTML, CSS, and JavaScript, so it is simple to run, easy to understand, and suitable for submission as a front-end mini project.

The interface was redesigned with a dark arena theme, clear controls, responsive layout, animated game cells, and improved visual feedback. The game also includes three AI difficulty levels, allowing the player to choose between a casual match and a more challenging game.

---

## Preview

<div align="center">

| Start Screen | Gameplay Screen |
| --- | --- |
| <img src="outputs/start-screen.png" alt="Start screen preview" width="360"> | <img src="outputs/gameplay.png" alt="Gameplay screen preview" width="360"> |

</div>

> Note: The screenshots may show an earlier captured version if they have not been regenerated after the redesign.

---

## Main Features

<table>
  <tr>
    <td><strong>Computer Opponent</strong></td>
    <td>Play against an automated opponent instead of a second local player.</td>
  </tr>
  <tr>
    <td><strong>Three Difficulty Levels</strong></td>
    <td>Beginner, Medium, and Advanced modes provide different levels of challenge.</td>
  </tr>
  <tr>
    <td><strong>Player Side Selection</strong></td>
    <td>The player can choose to play as X or O before starting a round.</td>
  </tr>
  <tr>
    <td><strong>Score Tracking</strong></td>
    <td>The game keeps track of X wins, O wins, and drawn rounds.</td>
  </tr>
  <tr>
    <td><strong>Responsive Design</strong></td>
    <td>The layout adapts for desktop, tablet, and mobile screen sizes.</td>
  </tr>
  <tr>
    <td><strong>Win Highlighting</strong></td>
    <td>The winning row, column, or diagonal is highlighted at the end of the round.</td>
  </tr>
</table>

---

## How to Run the Project

No installation is required.

1. Download or clone the project folder.
2. Open the project folder.
3. Double-click `index.html`.
4. The game will open in your browser.

Because the project uses plain browser scripts, it does not require Node.js, npm, Vite, React, or any other framework.

---

## How to Play

1. Click **Start Match** on the intro screen.
2. Select a difficulty level.
3. Choose whether you want to play as **X** or **O**.
4. Click any empty cell on the board to make your move.
5. The computer will automatically make its move after you.
6. The round ends when a player gets three marks in a row or when the board is full.
7. Click **Restart Round** to clear the board and play again while keeping the score.

---

## Difficulty Explanation

| Difficulty | Behavior | Best For |
| --- | --- | --- |
| **Beginner** | Makes random moves from the available empty cells. | New players or quick casual rounds. |
| **Medium** | Tries to win, blocks the player, takes the center, and prefers corners. | Balanced matches with basic strategy. |
| **Advanced** | Uses the minimax algorithm to calculate optimal moves. | Challenging gameplay where the computer is very hard to beat. |

---

## AI Logic

The computer opponent is written in `bot.js`.

- **Beginner AI** checks all empty cells and picks one randomly.
- **Medium AI** first searches for a winning move, then checks if it needs to block the player. If neither is needed, it chooses strong board positions like the center or corners.
- **Advanced AI** uses the minimax algorithm. This algorithm simulates possible future moves and chooses the option with the best final result for the computer.

This makes the difficulty system more meaningful because each mode behaves differently instead of only changing animation speed or delay.

---

## Design Improvements

The updated interface focuses on a cleaner and more submission-ready look.

<ul>
  <li>Dark arena-style background with stronger contrast.</li>
  <li>Modern rounded panels and button states.</li>
  <li>Clear status banner for turn information and results.</li>
  <li>Responsive board sizing for smaller screens.</li>
  <li>Animated marks when X or O is placed.</li>
  <li>Winning cells receive a highlighted finish effect.</li>
</ul>

---

## Project Structure

```text
Tic-Tac-Toe-main/
|-- assets/
|   `-- sky.jpg
|-- outputs/
|   |-- start-screen.png
|   `-- gameplay.png
|-- bot.js
|-- index.html
|-- README.md
|-- script.js
`-- style.css
```

### File Explanation

| File | Purpose |
| --- | --- |
| `index.html` | Contains the page structure, game board, controls, intro screen, and script links. |
| `style.css` | Handles the full visual design, layout, responsive behavior, animations, and theme. |
| `script.js` | Controls the game flow, player moves, score updates, restart behavior, and UI states. |
| `bot.js` | Contains the computer opponent logic for all difficulty levels. |
| `assets/sky.jpg` | Background image used in the visual theme. |
| `outputs/` | Stores screenshot images used in the README. |

---

## Technologies Used

<div align="center">

| Technology | Use |
| --- | --- |
| **HTML5** | Structure and semantic layout |
| **CSS3** | Styling, responsiveness, transitions, and theme |
| **JavaScript** | Game logic, AI decisions, score handling, and interactivity |

</div>

---

## Future Enhancements

- Add sound effects for moves, wins, and draws.
- Add a score reset button.
- Add a two-player local mode.
- Save scores using browser local storage.
- Regenerate screenshots after the redesign.

---

## Conclusion

This project demonstrates core front-end development skills using plain HTML, CSS, and JavaScript. It includes DOM manipulation, game state management, responsive design, simple animations, and AI-based decision making. The redesigned version gives the game a more polished appearance while keeping the code easy to understand and modify.
