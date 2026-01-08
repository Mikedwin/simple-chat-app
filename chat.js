const chatBox = document.getElementById('chat-box');
const userInput = document.getElementById('user-input');

function sendMessage() {
    const text = userInput.value.trim();

    if (text === "") return;

   
    addMessage(text, 'user-message');
    userInput.value = "";

    
    setTimeout(() => {
        const reply = getBotReply(text); // Ask the 'brain' for a reply
        addMessage(reply, 'bot-message');
    }, 500);
}

function addMessage(text, className) {
    const messageDiv = document.createElement('div');
    messageDiv.classList.add('message', className);
    messageDiv.innerText = text;
    chatBox.appendChild(messageDiv);
    chatBox.scrollTop = chatBox.scrollHeight;
}

// --- THIS IS THE NEW "BRAIN" ---
function getBotReply(input) {
    
    const lowerInput = input.toLowerCase();

    
    if (lowerInput.includes("hello") || lowerInput.includes("hi")) {
        return "Hey there! what pupping?";
    } 
    else if (lowerInput.includes("how are you")) {
        return "I'm just a robot, but I'm functioning perfectly! How are you?";
    } 
    else if (lowerInput.includes("time")) {
        
        return "The current time is " + new Date().toLocaleTimeString();
    } 
    else if (lowerInput.includes("name")) {
        return "My name is ChatBot v1.0. Nice to meet you!";
    } 
    else if (lowerInput.includes("bye")) {
        return "Goodbye! Have a great day!";
    } 
    else {
        
        return "I'm not sure what that means. Try asking about the time or saying hello!";
    }
}


userInput.addEventListener("keypress", function(event) {
    if (event.key === "Enter") {
        sendMessage();
    }
});