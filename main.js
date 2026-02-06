function setup(){
    createCanvas(600, 600);
}
function createTile (originX, originY, primaryColor, linesColor, dotColor, circleColor){
    translate(originX, originY);
    //original tile
    fill(primaryColor);
    rect(0, 0, 200, 200);
    stroke(linesColor);
    strokeWeight(3);
    line(100, 0, 0, 100);
    line(0, 100, 100, 200);
    line(200, 100, 100, 200);
    line(200, 100, 100, 0);
    fill(dotColor);
    noStroke();
    circle(50, 50, 50);
    circle(150, 150, 50);
    circle(150, 50, 50);
    circle(50, 150, 50);
    noFill();
    stroke(circleColor);
    circle(100, 100, 150)
}

//need this to show the tile on the page
function draw(){
    createTile(0, 0, 'teal', 'white', 'yellow', 'black');
    createTile(0, 200, 'pink', 'black', 'teal', 'yellow');
    createTile(0, 200, 'yellow', 'white', 'pink', 'black');
    createTile(200, -400, 'yellow', 'pink', 'teal', 'black');
    createTile(0, 200, 'white', 'teal', 'yellow', 'pink');
    createTile(0, 200, 'teal', 'black', 'pink', 'yellow');
    createTile(200, -400, 'pink', 'teal', 'black', 'white');
    createTile(0, 200, 'yellow', 'white', 'black', 'teal');
    createTile(0, 200, 'pink', 'yellow', 'teal', 'black');
}