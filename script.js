let container = document.getElementById("container"),
    pac_style = document.getElementById("pacman").style,
    ghost1_style = document.getElementById("ghost1").style,
    ghost2_style = document.getElementById("ghost2").style,
    ghost3_style = document.getElementById("ghost3").style,
    ghost4_style = document.getElementById("ghost4").style,
    pacman = {x:1, y:1},
    ghost1 = {x:parseInt(Math.random()*12)+1, y:1, tagged:false, imgname: 'ghost',last_dir: parseInt(Math.random()*3)},
    ghost2 = {x:parseInt(Math.random()*12)+1, y:1, tagged:false, imgname: 'N0f',last_dir: parseInt(Math.random()*3)},
    ghost3 = {x:parseInt(Math.random()*12)+1, y:1, tagged:false, imgname: 'YMXv' ,last_dir: parseInt(Math.random()*3)},
    ghost4 = {x:parseInt(Math.random()*12)+1, y:1, tagged:false, imgname: 'blue' ,last_dir: parseInt(Math.random()*3)},
    score = 0,
    lost = false,
    star = true,
    ready = false,
    introMusicPlayed = false,
    deathMusicPlayed = false,
    spin = 0,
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
            [2, 2, 1, 1, 2, 2, 2, 2, 2, 2, 2, 1, 1, 2, 2],
            [2, 1, 1, 1, 2, 1, 1, 3, 2, 1, 1, 1, 1, 1, 2],
            [2, 2, 2, 1, 1, 1, 2, 1, 2, 1, 2, 2, 2, 1, 2],
            [2, 1, 1, 1, 1, 1, 2, 2, 2, 1, 1, 1, 1, 1, 2],
            [2, 1, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 1, 2],
            [2, 1, 1, 1, 1, 1, 1, 2, 1, 1, 1, 1, 1, 1, 2],
            [2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2]];

const ghosts = [{ ghost: ghost1, style: ghost1_style },
                { ghost: ghost2, style: ghost2_style },
                { ghost: ghost3, style: ghost3_style },
                { ghost: ghost4, style: ghost4_style }];


function flashPlus100() {
    const plus100Div = document.createElement('div');
    plus100Div.id = 'plus100';
    plus100Div.textContent = '+100';
    plus100Div.classList.add('flash-animation');
    score+= 100
    document.getElementById('score').innerText = score
    document.body.appendChild(plus100Div);
    const duration = parseInt(Math.random()*3000)
    setTimeout(function() {
        plus100Div.remove();
    }, 400);
    }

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
    if(grid[pacman.y][pacman.x] === 1 || grid[pacman.y][pacman.x] === 3){
        grid[pacman.y][pacman.x] = 0
        score+= 10
        document.getElementById('score').innerText = score
        
    }
}
function hideAllGhosts() {
    const ghostStyles = [ghost1_style, ghost2_style, ghost3_style, ghost4_style];
    for (let i = 0; i < ghostStyles.length; i++) {
        ghostStyles[i].display = 'none';
    }
}
function lossCheck(ghost_style, tagged) {
    if ((pac_style.top === ghost_style.top) && (pac_style.left === ghost_style.left) && ready === true && !deathMusicPlayed && !tagged) {
        gameover.style.display = 'flex';
        var audio = new Audio('/tunes/Death.mp3');
        audio.play();
        deathMusicPlayed = true;
        lost = true;
        pac_style.display = 'none';
        hideAllGhosts();
    }
}
function playIntroMusic() {
    var audio = new Audio('/tunes/Intro.mp3');
    audio.play();
}
function displayPac(){
    pac_style.top = ((pacman.y)*30)+'px'
    pac_style.left = ((pacman.x)*30)+'px'  
}
function initialize(){
    displayPac()
    coinCheck()
    displayGrid() 
}

document.addEventListener("keydown", function(event) {
        let newX = pacman.x;
        let newY = pacman.y;
        let rotation = 0;

        if (!introMusicPlayed) {
            playIntroMusic();
            introMusicPlayed = true;
        }
        if (event.key === "ArrowRight" && grid[pacman.y][pacman.x + 1] !== 2) {
            newX += 1;
            rotation = 0;
        } else if (event.key === "ArrowLeft" && grid[pacman.y][pacman.x - 1] !== 2) {
            newX -= 1;
            rotation = 180;
        } else if (event.key === "ArrowUp" && grid[pacman.y - 1][pacman.x] !== 2) {
            newY -= 1;
            rotation = 270;
        } else if (event.key === "ArrowDown" && grid[pacman.y + 1][pacman.x] !== 2) {
            newY += 1;
            rotation = 90;
        }
        if(((pacman.y >= 10) && (pacman.x == 6)) && star == true){
            for (let i = 0; i < ghosts.length; i++) {
                const ghostObj = ghosts[i];
                ghostObj.ghost.tagged = true;
                star = false;
                
            }
        }
        if (newX !== pacman.x || newY !== pacman.y) {
            pacman.x = newX;
            pacman.y = newY;
            pac_style.transform = `rotate(${rotation}deg)`;
            initialize();
        }
    
});

function ghosted(ghost, ghost_x, ghost_y, last_dir, ghost_style, tagged, imgname) {
    var pac_x = pacman.x; 
    var pac_y = pacman.y; 
    var random_move = Math.random() < 0.3; 
    var directions = [0, 1, 2, 3];
    directions.splice(last_dir, 1);

    var random_dir;
    if (random_move) {
        random_dir = directions[Math.floor(Math.random() * 3)];
    } 
    else {
        if (ghost_y < pac_y && grid[ghost_y + 1][ghost_x] !== 2) {
            random_dir = 2;
        } 
        else if (ghost_y > pac_y && grid[ghost_y - 1][ghost_x] !== 2) {
            random_dir = 3;
        } 
        else if (ghost_x < pac_x && grid[ghost_y][ghost_x + 1] !== 2) {
            random_dir = 0;
        } 
        else if (ghost_x > pac_x && grid[ghost_y][ghost_x - 1] !== 2) {
            random_dir = 1;
        } 
    }
    if (tagged) {
        ghost_style.backgroundImage = 'url(images/tagged.gif)';
        if((Math.abs(ghost_x-pac_x)<2) && (Math.abs(ghost_y-pac_y)<2)){
            ghost_y = 1
            ghost_x = parseInt(Math.random() * 10 + 1);
            flashPlus100();
            ghost_style.backgroundImage =  `url(images/${imgname}.gif)`
            ghost.tagged = false
        }
        if (random_dir === 1 && grid[ghost_y][ghost_x + 1] !== 2) {
            ghost_x++;
        } else if (random_dir === 0 && grid[ghost_y][ghost_x - 1] !== 2) {
            ghost_x--;
        } else if (random_dir === 3 && grid[ghost_y + 1][ghost_x] !== 2) {
            ghost_y++;
        } else if (random_dir === 2 && grid[ghost_y - 1][ghost_x] !== 2) {
            ghost_y--;
        }
    }
    else{
        if (random_dir === 0 && grid[ghost_y][ghost_x + 1] !== 2) {
            ghost_x++;
        } else if (random_dir === 1 && grid[ghost_y][ghost_x - 1] !== 2) {
            ghost_x--;
        } else if (random_dir === 2 && grid[ghost_y + 1][ghost_x] !== 2) {
            ghost_y++;
        } else if (random_dir === 3 && grid[ghost_y - 1][ghost_x] !== 2) {
            ghost_y--;
        }
    }
    last_dir = random_dir;
    ghost_style.left = (ghost_x * 30) + 'px';
    ghost_style.top = (ghost_y * 30) + 'px';

    if (ghost_y === 14) {
        ghost_y = 1;
        ghost_x = parseInt(Math.random() * 10 + 1);
    }
    return [ghost_x, ghost_y, last_dir];
}
initialize()

setInterval(() => {
    rdy.style.display = 'none'
    monk.style.display = 'none'
    ready = true
    
}, 3000);

setInterval(() => {
    for (let i = 0; i < ghosts.length; i++) {
        const ghostObj = ghosts[i];
        lossCheck(ghostObj.style, ghostObj.tagged);
    }
}, 10);

setInterval(() => {
    for (let i = 0; i < ghosts.length; i++) {
        const ghostObj = ghosts[i];
        ghostObj.ghost.last_dir = parseInt(Math.random() * 4);
        const [new_ghost_x, new_ghost_y] = ghosted(
            ghostObj.ghost,
            ghostObj.ghost.x,
            ghostObj.ghost.y,
            ghostObj.ghost.last_dir,
            ghostObj.style,
            ghostObj.ghost.tagged,
            ghostObj.ghost.imgname
        );
        ghostObj.ghost.x = new_ghost_x;
        ghostObj.ghost.y = new_ghost_y;
    }
    if (lost === true) {
        spin += 360;
        container.style.transform = 'rotate(' + spin + 'deg)';
    }
}, 300);
