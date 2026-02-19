// Exercise 1: Change Heading Text
const text = document.getElementById("text");
function changeText() {
    text.innerText = "Hello DOM";
}

// Exercise 2: Change Paragraph Text
const paraText = document.getElementById("para");
function updateText() {
    paraText.innerText = "Text Updated using DOM";
}

// Exercise 3: Show Input Value
const inputValue = document.getElementById("name");
const paraDisplay = document.getElementById("result")
function showName() {
    paraDisplay.innerText = inputValue.value;
    //key point: ".value" is crucial for retrieving value from input    
}
// Exercise 4: Change Text After Delay
const msg = document.getElementById("msg")
function msgChanger() {
    msg.innerText = "Welcome to JavaScript"
}
setTimeout(msgChanger, 2000)

// Exercise 5: Simple Text Change
const message = document.getElementById("message")
function changeMessage(){
    message.innerText = "Button Clicked"
}