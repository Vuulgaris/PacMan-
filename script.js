let container = document.getElementById("container")
    pac_style = document.getElementById("pacman").style
    ghost1_style = document.getElementById("ghost1").style
    ghost2_style = document.getElementById("ghost2").style
    ghost3_style = document.getElementById("ghost3").style
    ghost4_style = document.getElementById("ghost4").style
    pacman = {x:1, y:1}
    ghost1 = {x:1, y:1, last_dir: parseInt(Math.random()*4)};
    ghost2 = {x:1, y:1, last_dir: parseInt(Math.random()*4)};
    ghost3 = {x:1, y:1, last_dir: parseInt(Math.random()*4)};
    ghost4 = {x:1, y:1, last_dir: parseInt(Math.random()*4)};
    score = 0
    lost = false
    ready = false
    audioPlayed = false;  
    spin = 0
    grid = [[2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2],
            [2, 1, 1, 1, 1, 1, 1, 2, 1, 1, 1, 1, 1, 1, 2],
            [2, 1, 1, 2, 1, 1, 1, 1, 1, 2, 2, 1, 2, 1, 2],
            [2, 1, 1, 1, 1, 1, 1, 1, 1, 1, 2, 1, 2, 1, 2],
            [2, 1, 1, 1, 1, 1, 2, 2, 1, 1, 2, 1, 2, 1, 2],
            [2, 1, 1, 1, 2, 1, 1, 1, 2, 1, 2, 1, 2, 1, 2],
            [2, 1, 1, 2, 2, 1, 2, 1, 1, 1, 2, 1, 2, 1, 2],
            [2, 1, 1, 1, 1, 1, 2, 1, 2, 1, 1, 1, 1, 1, 2],
            [2, 1, 1, 1, 2, 1, 1, 1, 2, 1, 2, 2, 1, 1, 2],
            [2, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 2],
            [2, 2, 1, 1, 2, 2, 2, 0, 2, 2, 2, 1, 1, 2, 2],
            [2, 1, 1, 1, 2, 1, 1, 1, 1, 1, 1, 2, 1, 1, 2],
            [2, 2, 3, 2, 1, 1, 2, 2, 2, 1, 2, 2, 2, 1, 2],
            [2, 1, 1, 1, 1, 1, 2, 1, 2, 1, 1, 1, 1, 1, 2],
            [2, 1, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 1, 2],
            [2, 1, 1, 1, 1, 1, 1, 2, 1, 1, 1, 1, 1, 1, 2],
            [2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2]]
    
//funk

function displayGrid(){
    container.innerHTML= null
    for(var y = 0;y<grid.length;y++){
        container.innerHTML += '<div class="row"></div>'
        for(var x = 0;x<grid[0].length;x++){
            if(grid[y][x] == 1){
                container.innerHTML += '\n<div class="coin"></div>'
            }
            else if(grid[y][x] == 2){
            container.innerHTML += '\n<div class="brick"></div>'
            }

            else if(grid[y][x] == 3){
                container.innerHTML += '\n<div class="star"></div>'
            }
            else{
                container.innerHTML += '\n<div class="empty"></div>'
                
            }
        }
    }
}
function coinCheck(){
    if(grid[pacman.y][pacman.x] === 1 || 3){
        grid[pacman.y][pacman.x] = 0
        score+= 10
        document.getElementById('score').innerText = score
        
    }
}
function lossCheck(ghost_style) {
    if ((pac_style.top === ghost_style.top) && (pac_style.left === ghost_style.left) && ready === true && !audioPlayed) {
        gameover.style.display = 'flex';
        var audio = new Audio('tunes/Death.mp3');
        audio.play();
        audioPlayed = true; // Set the variable to true to indicate audio has been played
        pac_style.display = 'none';
        ghost1_style.display = 'none';
        ghost2_style.display = 'none';
        ghost3_style.display = 'none';
        ghost4_style.display = 'none';
        lost = true;
    }
}
function playIntroMusic() {
  var audio = new Audio('tunes/Intro.mp3');
  audio.play();
}

// Variable to keep track of whether intro music has played
var introMusicPlayed = false;

// Event listener for keydown
document.addEventListener("keydown", function(event) {
  // Check if intro music has not been played yet and it's the first keydown event
  if (!introMusicPlayed) {
    // Play the intro music
    playIntroMusic();
    // Set the introMusicPlayed variable to true to prevent playing it again
    introMusicPlayed = true;
  }
  
  // Rest of your existing keydown event handling code goes here...
  // ...
});
function displayPac(){
    pac_style.top = ((pacman.y)*30)+'px'
    pac_style.left = ((pacman.x)*30)+'px'  
}
function intialize(){
    displayPac()
    coinCheck()
    displayGrid() 
}

//key movements 

document.addEventListener("keyup", function (event) {
        if (event.key === "ArrowRight" && grid[pacman.y][pacman.x+1]!= 2) {
            pacman.x +=1
            console.log(pacman.x,pacman.y)
            intialize()
            pac_style.transform = 'rotate(0deg)'
            
        }
    });
document.addEventListener("keyup", function (event) {
    if (event.key === "ArrowLeft" && grid[pacman.y][pacman.x-1]!= 2) {
        pacman.x -=1
        console.log(pacman.x)
        pac_style.transform = 'rotate(180deg)'
        
        intialize()
        
    }
});
document.addEventListener("keyup", function (event) {
    if (event.key === "ArrowUp" && grid[pacman.y-1][pacman.x]!= 2) {
        pacman.y -=1
        pac_style.transform = 'rotate(270deg)'
        console.log(pacman.x)
        intialize()
        
        
    }
});
document.addEventListener("keyup", function (event) {
    if (event.key === "ArrowDown" && grid[pacman.y+1][pacman.x]!= 2) {
        pacman.y +=1
        pac_style.transform = 'rotate(90deg)'
        console.log(pacman.x)
        intialize()
        
    }
});
intialize()
function ghosted(ghost_x, ghost_y, last_dir, ghost_style) {
    var pac_x = pacman.x; 
    var pac_y = pacman.y; 
    var directions = [0, 1, 2, 3];
    directions.splice(last_dir, 1);

    var random_dir = directions[Math.floor(Math.random() * directions.length)];

    if (random_dir === 0 && ghost_x < pac_x && grid[ghost_y][ghost_x + 1] !== 2) {
        ghost_x++;
    } else if (random_dir === 1 && ghost_x > pac_x && grid[ghost_y][ghost_x - 1] !== 2) {
        ghost_x--;
    } else if (random_dir === 2 && ghost_y < pac_y && grid[ghost_y + 1][ghost_x] !== 2) {
        ghost_y++;
    } else if (random_dir === 3 && ghost_y > pac_y && grid[ghost_y - 1][ghost_x] !== 2) {
        ghost_y--;
    }
    last_dir = random_dir;

    ghost_style.left = (ghost_x * 30) + 'px';
    ghost_style.top = (ghost_y * 30) + 'px';

    if (ghost_y === 14) {
        ghost_y = 1;
        ghost_x = parseInt(Math.random() * 10 + 1);
        console.log(ghost_x);
    }
    return [ghost_x, ghost_y, last_dir];
}

    // Update ghost position based on the chosen direction
    if (random_dir === 0) {
        ghost_x++;
    } else if (random_dir === 1) {
        ghost_x--;
    } else if (random_dir === 2) {
        ghost_y++;
    } else if (random_dir === 3) {
        ghost_y--;
    }
    last_dir = random_dir;

    ghost_style.left = (ghost_x * 30) + 'px';
    ghost_style.top = (ghost_y * 30) + 'px';

    if (ghost_y === 14) {
        ghost_y = 1;
        ghost_x = parseInt(Math.random() * 10 + 1);
        console.log(ghost_x);
    }
    return [ghost_x, ghost_y, last_dir];
}



setInterval(() => {
    ready = true
    rdy.style.display = 'none'
    monk.style.display = 'none'
    
}, 3000);
setInterval(() => {
    lossCheck(ghost1_style);
    lossCheck(ghost2_style);
    lossCheck(ghost3_style);
    lossCheck(ghost4_style);

    
}, 10);
const ghosts = [
    { ghost: ghost1, style: ghost1_style },
    { ghost: ghost2, style: ghost2_style },
    { ghost: ghost3, style: ghost3_style },
    { ghost: ghost4, style: ghost4_style }
  ];
  
  setInterval(() => {
    ghosts.forEach((ghostObj) => {
        ghostObj.ghost.last_dir = parseInt(Math.random() * 4);
        const [new_ghost_x, new_ghost_y] = ghosted(
        ghostObj.ghost.x,
        ghostObj.ghost.y,
        ghostObj.ghost.last_dir,
        ghostObj.style
    );
    ghostObj.ghost.x = new_ghost_x;
    ghostObj.ghost.y = new_ghost_y;
});

    if (lost === true) {
        spin += 360;
        container.style.transform = 'rotate(' + spin + 'deg)';
    }
}, 300);
