

var w = 87;
var s = 83;
var a = 65;
var d = 68;

var playerX = 150;
var playerY = 250;
var playerWidth = 20;
var playerHeight = 20;

var obstacleX = 100;
var obstacleY = 100;
var obstacleWidth = 50;
var obstacleHeight = 50;

var obstacle2x = 200;
var obstacle2y = 200;
var obstacle2Width = 100;
var obstacle2Height = 100;

var obstacleXSpeed;
var obstacleYSpeed;
var obstacle2XSpeed;
var obstacle2YSpeed;

var clickX;
var clickY;
var clickSize = 20;

var exitX = 250;
var exitY = 450;
var exitWidth = 50;
var exitHeight = 50;

//arrays
var myX = [];
var myY = [];
var mySize = [];
var myColors = [];


function setup()
{
    createCanvas(300, 500);

   //creaye 10 random objects w arrays 
    for(var i = 0; i < 10; i++) {
        myX[i] = getRandomNumber(300);
        myY[i] = getRandomNumber(500);
        mySize[i] = getRandomSize(20);
        myColors[i] = color(random(255), random(255), random(255));
    }

//create random obstacles
         obstacleX = random(0, width - obstacleWidth);
    obstacleY = random(0, height - obstacleHeight);
    obstacle2x = random(0, width - obstacle2Width);
    obstacle2y = random(0, height - obstacle2Height);

//random obstacle speed
   
    obstacleXSpeed = random(-2, 2);
    obstacleYSpeed = random(-2, 2);
    obstacle2XSpeed = random(-2, 2);
    obstacle2YSpeed = random(-2, 2);
}

function draw()
{
    background(120, 45, 78);

    movePlayer(); 
    createPlayer();


  drawClickObject();

     moveGreenObstacle();
    moveBlueObstacle();

     drawGreenObstacle();
      drawBlueObstacle();
   
    drawBorder();
    drawExit();

    //
    for (var i = 0; i < myX.length; i++) {
        fill(myColors[i]);
        ellipse(myX[i], myY[i], mySize[i]); 
    }

exitCondition();

}


// Mouse click event
function mouseClicked() 
{
        clickX = mouseX;
        clickY = mouseY;
    }

function createPlayer() {
    fill(0);
    rect(playerX, playerY, playerWidth, playerHeight);
}



// Player movement
function movePlayer() {

    
    if (keyIsDown(w)) {
        playerY -= 5;

        if (playerY < 0) {
            playerY = 0;
        }
    }

    if (keyIsDown(s)) {
        playerY += 5;
        if (playerY > height - playerHeight) {
            playerY = height - playerHeight;
        }
    }

    if (keyIsDown(a)) {
        playerX -= 5;
        if (playerX < 0) {
            playerX = 0;
        }
    }

    if (keyIsDown(d)) {
        playerX += 5;
        if (playerX > width - playerWidth) {
            playerX = width - playerWidth;
        }
    }
}
function drawClickObject()
{
fill(0);
rect(clickX, clickY, clickSize, clickSize); 
 }  

function drawGreenObstacle() {
     fill(111, 143, 114);
    rect(obstacleX, obstacleY, obstacleWidth, obstacleHeight);
}

function drawBlueObstacle() {
    fill(1, 23, 47);
    rect(obstacle2x, obstacle2y, obstacle2Width, obstacle2Height);
}

function moveGreenObstacle()
 {
    obstacleX += obstacleXSpeed;
    obstacleY += obstacleYSpeed;

    if (obstacleX > width) {
        obstacleX = -obstacleWidth;
    }
    else if (obstacleX < -obstacleWidth) {
        obstacleX = width;
    }
    if (obstacleY > height) {
        obstacleY = -obstacleHeight;
    }
    else if (obstacleY < -obstacleHeight) {
        obstacleY = height;
    }
}


function moveBlueObstacle()
 {
    obstacle2x += obstacle2XSpeed;
    obstacle2y += obstacle2YSpeed;

    if (obstacle2y > height) {
        obstacle2y = -obstacle2Height;
    }
    else if (obstacle2y < -obstacle2Height) {
        obstacle2y = height;
    }
    if (obstacle2x > width) {
        obstacle2x = -obstacle2Width;
    }
    else if (obstacle2x < -obstacle2Width) {
        obstacle2x = width;
    }
}

function drawBorder () {
    fill(0);
    rect(0, 0, width ,10);
    rect(0, 0, 10, height);
    rect(0, height - 10, width, 10);
    rect(width - 10, 0, 10, height);    
}
         
function drawExit() {
    fill(125, 83, 222);
    rect(exitX, exitY, exitWidth, exitHeight);
}  

function exitCondition() {
    if (playerX < exitX + exitWidth &&
        playerX + playerWidth > exitX &&
        playerY < exitY + exitHeight &&
        playerY + playerHeight > exitY) {

            fill(225);
            textSize(32);   
        // Player has reached the exit
        text("You Win!", 100, 250);
    }  
}
// Random number generator
    function getRandomNumber(number)
     {
        return Math.floor(Math.random() * number)+10;
    }

function getRandomSize(maxSize) {
    return Math.floor(Math.random() * maxSize) + 10;
}


