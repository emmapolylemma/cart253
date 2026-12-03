/**
 * Title of Project
 * Author Name
 * 
 * HOW EMBARRASSING! I HAVE NO DESCRIPTION OF MY PROJECT!
 * PLEASE REMOVE A GRADE FROM MY WORK IF IT'S GRADED!
 */

"use strict";

let img;

// create canvas and color it
function setup() {
    createCanvas(800, 800);
    background("pink");
}

function preload() {

    loadImage("assets/images/ducky.png");
}


function draw() {
    image(img, 100, 100, 100, 100);
}