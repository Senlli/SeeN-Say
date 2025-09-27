// Assignment 1 | COMP1073 Client-Side JavaScript

/* Variables */
// Create a new speechSynthesis object
const synth = window.speechSynthesis;

// Variables to store each part of the story
let word1 = "";
let word2 = "";
let word3 = "";
let word4 = "";
let word5 = "";

// Variable to hold the full story
let story = "";

// Get the paragraph where the story will be displayed
const output = document.getElementById("storyOutput");

/* Arrays of words */
const nouns = ["dog", "cat", "princess", "robot", "dragon"];
const verbs = ["runs", "jumps", "eats", "fights", "sings"];
const adjectives = ["happy", "sad", "angry", "tiny", "giant"];
const nouns2 = ["ball", "pizza", "castle", "car", "computer"];
const places = ["in the park", "at school", "on the moon", "under the sea", "in Canada"];

/* Helper function */
// Function to get a random word from an array
function getRandomWord(array) {
	return array[Math.floor(Math.random() * array.length)];
}

/* Text-to-Speech function */
// Function that speaks the given text
function speakNow(string) {
	const utterThis = new SpeechSynthesisUtterance(string);
	synth.speak(utterThis);
}

/* Update story display */
// Function that concatenates the current words and updates the output
function updateStory() {
	story = `${word1} ${word2} ${word3} ${word4} ${word5}`.trim();
	output.textContent = story;
}

/* Event Listeners for buttons */

// Replace first noun
document.getElementById("nounBtn").addEventListener("click", () => {
	word1 = getRandomWord(nouns);
	updateStory();
});

// Replace verb
document.getElementById("verbBtn").addEventListener("click", () => {
	word2 = getRandomWord(verbs);
	updateStory();
});

// Replace adjective
document.getElementById("adjBtn").addEventListener("click", () => {
	word3 = getRandomWord(adjectives);
	updateStory();
});

// Replace second noun
document.getElementById("noun2Btn").addEventListener("click", () => {
	word4 = getRandomWord(nouns2);
	updateStory();
});

// Replace place
document.getElementById("placeBtn").addEventListener("click", () => {
	word5 = getRandomWord(places);
	updateStory();
});

// Speak the current story
document.getElementById("speakBtn").addEventListener("click", () => {
	speakNow(story);
});

// Generate a full random story
document.getElementById("randomStoryBtn").addEventListener("click", () => {
	word1 = getRandomWord(nouns);
	word2 = getRandomWord(verbs);
	word3 = getRandomWord(adjectives);
	word4 = getRandomWord(nouns2);
	word5 = getRandomWord(places);
	updateStory();
	speakNow(story);
});

// Reset all words and clear the story
document.getElementById("resetBtn").addEventListener("click", () => {
	word1 = word2 = word3 = word4 = word5 = "";
	updateStory();
});

