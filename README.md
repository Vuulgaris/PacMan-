# Pacman Program

This is a **Pacman game** implemented in JavaScript. The program allows the player to control Pacman using the arrow keys and navigate through a grid while collecting coins and avoiding ghosts. The game features a scoring system, game over condition, and animation effects.

## Instructions

1. Open the `index.html` file in a web browser.
2. Use the arrow keys (up, down, left, right) to control the movement of Pacman.
3. Navigate Pacman through the grid, collecting coins (represented by small dots) and avoiding ghosts (represented by colored squares).
4. Each time Pacman collects a coin, the score increases by 10 points. The current score is displayed at the top of the game screen.
5. If Pacman collides with a ghost, the game is over. The game over screen will be displayed, and Pacman and the ghosts will disappear.
6. To restart the game, refresh the web page.

## Program Details

The program consists of the following main components:

- `container`: The HTML element that serves as the game screen container.
- `pacman`: An object representing Pacman, with `x` and `y` properties representing the current coordinates.
- `ghost1`, `ghost2`, `ghost3`, `ghost4`: Objects representing the ghosts, each with `x`, `y`, and `last_dir` properties.
- `score`: A variable to store the current score.
- `lost`: A boolean variable indicating whether the game is lost.
- `spin`: A variable to control the rotation of the game screen when the game is lost.
- `grid`: A 2D array representing the game grid, with different values for different elements (coins, bricks, stars, and empty spaces).

The program includes the following functions:

- `displayGrid()`: Renders the game grid on the screen, representing different elements as HTML div elements.
- `coinCheck()`: Checks if Pacman is on a coin or star and updates the score accordingly.
- `lossCheck(ghost_style)`: Checks if Pacman collides with a ghost and triggers the game over condition if necessary.
- `displayPac()`: Updates the position of Pacman on the screen.
- `initialize()`: Initializes the game by calling necessary functions to display Pacman, check for coins, and render the grid.
- Key event listeners: Listens for arrow key presses and updates Pacman's position accordingly, taking into account the game grid and collision with bricks.
- `ghosted()`: Function to handle the movement of the ghosts. It randomly selects a direction for each ghost, avoiding the last direction, and updates their positions on the screen.
- `setInterval()` calls: These intervals control the game logic. The first interval sets the game to start after a certain delay, hiding the game's loading message. The second interval checks for collisions between Pacman and ghosts at a faster rate. The third interval updates the positions of the ghosts at regular intervals.

Feel free to explore and enjoy playing Pacman!

**Note:** This program assumes the presence of HTML and CSS elements with specific IDs and styles, which are not included in this readme.
