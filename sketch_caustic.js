let x, y, z;
let lissaY = 1 ;
let lissaX = 1;

let ordersX = [4, 1, 6, 10];
let ordersY = [2, 5, 3, 2];

let myWidth = 25;
let img;
const s1 = function(sketch){
  sketch.preload = function(){
    img = sketch.loadImage('images/2026/bg_vyronanei.jpg');
  }

  sketch.setup = function(){
    sketch.createCanvas(4*200, 3*200)
    sketch.background('red');
    sketch.textSize(11);
    sketch.frameRate(20);
  }

  sketch.draw = function(){
    sketch.image(img, 0, 0, sketch.width, sketch.height);
    sketch.translate(290, 317);  

    for (let i = 0; i<4; i++){
        sketch.push();
        sketch.translate(myWidth * 2 * i + 40* i , 0);
    
        sketch.stroke('rgb(255, 235, 189)');
        // rect(-50, -50, 100, 100);
    
        for (let t=0; t<2*sketch.PI; t+=0.04){
      
          x= myWidth*sketch.sin(ordersX[i]*t - (i*5) - sketch.PI/100 * sketch.frameCount) ;
          y= myWidth*sketch.cos(ordersY[i]*t ) ;
      
          // let c = map(dist(mouseX, mouseY, x, y), 0, 100, 1, 0);
          
          // stroke(255, 200 + 55*c, 100*c);
          // circle(x, y, 1);
          sketch.push();
          sketch.fill(255, 235, 189, 10);
          sketch.noStroke();
          sketch.circle(x+sketch.random(-0.5, 1), y, 10);
          sketch.pop();
        }
        // text('x = sin(' + i + 't)', 20, 15);
        // text('y = sin(' + 2 + 't)', 20, 30);
        sketch.pop();
      }
  }


}

new p5(s1)
