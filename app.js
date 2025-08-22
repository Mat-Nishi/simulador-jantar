let size = 10;
let grid, hue;

function init() {
    hue = 1;
    noStroke();
    colorMode(HSB, 255);
    grid = Array(floor(width/size));
    for (let i=0;i<grid.length;i++){
        grid[i] = Array(height/size);
    }
    for(let i=0;i<grid.length;i++){
        for(let j=0;j<grid[0].length;j++){
            grid[i][j] = 0;
        }
    }
}

function drawCells(){
    for(let i=0;i<grid.length;i++){
        for(let j=0;j<grid[0].length;j++){
            if (grid[i][j] > 0){
                fill(grid[i][j],255,255);
                rect(i*size,j*size,i*size+size,j*size+size);
            }
            else{
                fill(0,0,0);
                rect(i*size,j*size,i*size+size,j*size+size);
            }
        }
    }
}

function updateCells(){
    let newGrid = Array(floor(width/size));
    for (let i=0;i<newGrid.length;i++){
        newGrid[i] = Array(height/size);
    }
    for(let i=0;i<newGrid.length;i++){
        for(let j=0;j<newGrid[0].length;j++){
            newGrid[i][j] = grid[i][j];
        }
    }
    for(let i=0;i<grid.length;i++){
        for(let j=0;j<grid[0].length;j++){
            if(j<floor(height/size) && grid[i][j] > 0){
                if (grid[i][j+1] === 0){
                    newGrid[i][j] = 0;
                    newGrid[i][j+1] = grid[i][j];
                }
                else if (random() < 0.5){
                    if (i+1 < width/size && grid[i+1][j+1] === 0){
                        newGrid[i][j] = 0;
                        newGrid[i+1][j+1] = grid[i][j];
                    }
                    else if (i-1 >= 0 && grid[i-1][j+1] === 0){
                        newGrid[i][j] = 0;
                        newGrid[i-1][j+1] = grid[i][j];
                    }
                }
                else{
                    if (i-1 >= 0 && grid[i-1][j+1] === 0){
                        newGrid[i][j] = 0;
                        newGrid[i-1][j+1] = grid[i][j];
                    }
                    else if (i+1 < width/size && grid[i+1][j+1] === 0){
                        newGrid[i][j] = 0;
                        newGrid[i+1][j+1] = grid[i][j];
                    }
                }
            }
        }
    }
    grid = newGrid;
}

function update() {
    drawCells();
    updateCells();
    hue = (hue+1)%255;
    if (hue === 0){
        hue = 1;
    }
}

function mouseDragged() {
    if (mouseX >=0 && mouseX < width && mouseY >=0 && mouseY < height){
        x = floor(mouseX/size);
        y = floor(mouseY/size);
        grid[x][y] = hue;
    }
};
function mousePressed() {
    if (mouseX >=0 && mouseX < width && mouseY >=0 && mouseY < height){
        x = floor(mouseX/size);
        y = floor(mouseY/size);
        grid[x][y] = hue;
    }
};
