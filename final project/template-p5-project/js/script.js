/**
 * Title of Project
 * Author Name
 * 
 * HOW EMBARRASSING! I HAVE NO DESCRIPTION OF MY PROJECT!
 * PLEASE REMOVE A GRADE FROM MY WORK IF IT'S GRADED!
 */

"use strict";

let duckyRicky;
let happyRicky;
let headphonesRicky;
let santaRicky;

// variable 
let ricky = {
    width: 240,
    height: 200,
};

// create canvas and color it
function setup() {
    createCanvas(800, 800);
    background("pink");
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
    image(duckyRicky, 30, 50, ricky.width, ricky.height);

    image(happyRicky, 500, 50, ricky.width, ricky.height);

    image(headphonesRicky, 100, 500, ricky.width, ricky.height);

    image(santaRicky, 400, 300, ricky.width, ricky.height);
}