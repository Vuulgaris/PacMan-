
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
    audioPlayed = false
    lost = false
    ready = false 
    spin = 0
    grid = [[2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2],
            [2, 1, 1, 1, 1, 1, 1, 2, 1, 1, 1, 1, 1, 1, 2],
            [2, 1, 1, 2, 1, 1, 1, 1, 1, 2, 2, 1, 2, 1, 2],
            [2, 1, 1, 1, 1, 1, 1, 1, 1, 1, 2, 1, 2, 1, 2],
            [2, 1, 1, 1, 1, 1, 2, 2, 1, 1, 2, 1, 2, 1, 2],
            [2, 1, 1, 1, 2, 1, 1, 1, 2, 1, 2, 1, 2, 1, 2],
            [2, 1, 1, 2, 2, 1, 2, 1, 1, 1, 2, 2, 2, 1, 2],
            [2, 1, 1, 1, 1, 1, 2, 1, 2, 1, 1, 1, 1, 1, 2],
            [2, 1, 1, 1, 2, 1, 1, 1, 2, 1, 2, 2, 2, 2, 2],
            [2, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 2, 1, 1, 2],
            [2, 2, 1, 1, 2, 2, 2, 0, 2, 2, 2, 1, 1, 2, 2],
            [2, 1, 1, 1, 2, 1, 1, 1, 1, 1, 1, 2, 1, 1, 2],
            [2, 2, 3, 2, 1, 1, 2, 2, 2, 1, 2, 2, 2, 1, 2],
            [2, 1, 1, 1, 1, 1, 2, 1, 2, 1, 1, 1, 1, 1, 2],
            [2, 1, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 1, 2],
            [2, 1, 1, 1, 1, 1, 1, 2, 1, 1, 1, 1, 1, 1, 2],
            [2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2]]


//funks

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
  if ((pac_style.top === ghost_style.top) && (pac_style.left === ghost_style.left) && ready === true) {
    gameover.style.display = 'flex';

    if (!audioPlayed) { // Check if the audio has already been played
      var audio = new Audio('/tunes/Death.mp3');
      audio.play();
      audioPlayed = true; // Set the flag to indicate that the audio has been played
      pac_style.display = 'none';
      ghost1_style.display = 'none';
      ghost2_style.display = 'none';
      ghost3_style.display = 'none';
      ghost4_style.display = 'none';
      lost = true;  
    }

    pac_style.display = 'none';
    ghost1_style.display = 'none';
    ghost2_style.display = 'none';
    ghost3_style.display = 'none';
    ghost4_style.display = 'none';
    lost = true;
  }
}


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
    var pac_x = pacman.x; // Assuming pacman_x is the x-coordinate of Pacman
    var pac_y = pacman.y; // Assuming pacman_y is the y-coordinate of Pacman
  
    var random_move = Math.random() < 0.3; // Change the probability to adjust the randomness
  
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
  
    if (ghost_y === 16) {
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
setInterval(() => {
ghost1.last_dir = parseInt(Math.random()*4)
ghost2.last_dir = parseInt(Math.random()*4)
ghost3.last_dir = parseInt(Math.random()*4)
ghost4.last_dir = parseInt(Math.random()*4)
let [new_ghost1_x, new_ghost1_y] = ghosted(ghost1.x, ghost1.y, ghost1.last_dir, ghost1_style);
let [new_ghost2_x, new_ghost2_y] = ghosted(ghost2.x, ghost2.y, ghost2.last_dir, ghost2_style);
let [new_ghost3_x, new_ghost3_y] = ghosted(ghost3.x, ghost3.y, ghost3.last_dir, ghost3_style);
let [new_ghost4_x, new_ghost4_y] = ghosted(ghost4.x, ghost4.y, ghost4.last_dir, ghost4_style);
ghost1.x = new_ghost1_x;
ghost1.y = new_ghost1_y;
ghost2.x = new_ghost2_x;
ghost2.y = new_ghost2_y;
ghost3.x = new_ghost3_x;
ghost3.y = new_ghost3_y;
ghost4.x = new_ghost4_x;
ghost4.y = new_ghost4_y;
if(lost === true){
    spin+= 360

    container.style.transform = 'rotate(' + spin +  'deg)'

}
}, 200);


