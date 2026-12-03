/**
 * Ricky Party!
 * Emma Rose Forget
 * 
 * Make the rickies dance and party!
 */

"use strict";

let music;


// variable for width and height of the rickies
let ricky = {
    width: 220,
    height: 200,
};

// the images
let duckyRicky;
let happyRicky;
let headphonesRicky;
let santaRicky;

// background image
let club;

// Control ricky's movements
let rickyHappy = { x: 30, y: 300 };
let rickyDuck = { x: 500, y: 450 };
let rickySanta = { x: 400, y: 300 };
let rickyHeadphones = { x: 120, y: 480 };


// create canvas
function setup() {
    createCanvas(800, 650);

    // playing and volume of the music
    music.play();
    music.setVolume(0.1)
}


// loading the assets 
function preload() {

    // music
    music = loadSound('assets/sounds/club music.mp3')



    // loading ricky images
    duckyRicky = loadImage('assets/images/ducky.png');

    happyRicky = loadImage('assets/images/happy ricky.png');

    headphonesRicky = loadImage('assets/images/sad_headphones.png');

    santaRicky = loadImage('assets/images/hohoho.png');



    //  background image
    club = loadImage('assets/images/club background.jpg')

}

// drawing the images and their position
function draw() {

    // background color
    background("pink");

    // background image
    tint(255, 100);
    image(club, 0, 0, 800, 650);
    noTint();

    // text at top of screen for the controls of each Ricky
    pop();
    textSize(10);
    text('Happy Ricky = Arrow keys   ||   Happy Ricky = i, j, k, l   ||   Headphones Ricky = t, f, g, h   ||   Duck Ricky = w, a, s, d', 10, 15);
    fill("white");
    push();


    // ---------

    // load in the images
    image(duckyRicky, rickyDuck.x, rickyDuck.y, ricky.width, ricky.height);

    image(happyRicky, rickyHappy.x, rickyHappy.y, ricky.width, ricky.height);

    image(headphonesRicky, rickyHeadphones.x, rickyHeadphones.y, ricky.width, ricky.height);

    image(santaRicky, rickySanta.x, rickySanta.y, ricky.width, ricky.height);


    // ---------

    // movement for happy ricky
    if (keyIsDown(UP_ARROW)) {
        rickyHappy.y -= 2;
    }

    if (keyIsDown(DOWN_ARROW)) {
        rickyHappy.y += 2;
    }

    if (keyIsDown(LEFT_ARROW)) {
        rickyHappy.x -= 2;
    }

    if (keyIsDown(RIGHT_ARROW)) {
        rickyHappy.x += 2;
    }


    // movment for ducky ricky
    //  Reference for translating letters to numbers: Check README! (its website)
    if (keyIsDown(87)) { // W
        rickyDuck.y -= 5;
    }

    if (keyIsDown(83)) { // S
        rickyDuck.y += 5;
    }

    if (keyIsDown(65)) { // A
        rickyDuck.x -= 5;
    }

    if (keyIsDown(68)) { // D
        rickyDuck.x += 5;
    }


    // movement for ricky with santa hat
    if (keyIsDown(73)) { // i
        rickySanta.y -= 3;
    }

    if (keyIsDown(75)) { // k
        rickySanta.y += 3;
    }

    if (keyIsDown(76)) { // l (L)
        rickySanta.x += 3;
    }

    if (keyIsDown(74)) { // j
        rickySanta.x -= 3;
    }

    // movment for rick wit headphones
    if (keyIsDown(84)) { // t
        rickyHeadphones.y -= 4;
    }

    if (keyIsDown(71)) { // g
        rickyHeadphones.y += 4;
    }

    if (keyIsDown(72)) { // h
        rickyHeadphones.x += 4;
    }

    if (keyIsDown(70)) { // f
        rickyHeadphones.x -= 4;
    }
}



