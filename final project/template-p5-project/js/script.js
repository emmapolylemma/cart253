/**
 * Title of Project
 * Author Name
 * 
 * HOW EMBARRASSING! I HAVE NO DESCRIPTION OF MY PROJECT!
 * PLEASE REMOVE A GRADE FROM MY WORK IF IT'S GRADED!
 */

"use strict";

// variable for width and height of the rickies
let ricky = {
    width: 240,
    height: 200,
};

// the images
let duckyRicky;
let happyRicky;
let headphonesRicky;
let santaRicky;

// Control ricky's movements
let rickyHappy = { x: 30, y: 50 };
let rickyDuck = { x: 500, y: 50 };
let rickySanta = { x: 400, y: 300 };
let rickyHeadphones = { x: 100, y: 500 };



// create canvas 
function setup() {
    createCanvas(800, 800);

}

// loading the images
function preload() {

    duckyRicky = loadImage('assets/images/ducky.png');

    happyRicky = loadImage('assets/images/happy ricky.png');

    headphonesRicky = loadImage('assets/images/sad_headphones.png');

    santaRicky = loadImage('assets/images/hohoho.png');

}

// drawing the images and their position
function draw() {

    // background color
    background("pink");

    // load in the images
    image(duckyRicky, rickyDuck.x, rickyDuck.y, ricky.width, ricky.height);

    image(happyRicky, rickyHappy.x, rickyHappy.y, ricky.width, ricky.height);

    image(headphonesRicky, rickyHeadphones.x, rickyHeadphones.y, ricky.width, ricky.height);

    image(santaRicky, rickySanta.x, rickySanta.y, ricky.width, ricky.height);



    // movement for happy ricky
    if (keyIsDown(LEFT_ARROW)) {
        rickyHappy.x -= 2;
    }

    if (keyIsDown(RIGHT_ARROW)) {
        rickyHappy.x += 2;
    }

    if (keyIsDown(UP_ARROW)) {
        rickyHappy.y -= 2;
    }

    if (keyIsDown(DOWN_ARROW)) {
        rickyHappy.y += 2;
    }


    // movment for ducky ricky
    // Letters turned into numbers according to p5js!!!
    if (keyIsDown(65)) { // A
        rickyDuck.x -= 5;
    }

    if (keyIsDown(68)) { // D
        rickyDuck.x += 5;
    }

    if (keyIsDown(87)) { // W
        rickyDuck.y -= 5;
    }

    if (keyIsDown(83)) { // S
        rickyDuck.y += 5;
    }
}