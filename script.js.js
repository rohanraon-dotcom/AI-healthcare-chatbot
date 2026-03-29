function sendMessage() {
    let userInput = document.getElementById("user-input").value;
    let chatBox = document.getElementById("chat-box");

    if (userInput === "") return;

    chatBox.innerHTML += `<div class="user">You: ${userInput}</div>`;

    let response = getBotResponse(userInput.toLowerCase());

    chatBox.innerHTML += `<div class="bot">Bot: ${response}</div>`;

    document.getElementById("user-input").value = "";
    chatBox.scrollTop = chatBox.scrollHeight;
}

function getBotResponse(input) {
    if (input.includes("fever")) 
        {
        return "You are experiencing fever (elevated body temperature).->Stay hydrated by drinking plenty of water, ORS, soups, orz fresh juices.-> Take adequate rest and avoid physical exertion.You may take paracetamol (as per recommended dosage) to reduce fever. -> Seek medical attention immediately if the fever exceeds 102°F (39°C), lasts more than 2–3 days, or is accompanied by severe headache, difficulty breathing, persistent vomiting, rash, or chest pain.";
        }
        else if (input.includes("hii")) {
        return "Hello, How can i help you?.";
    } 
    else if (input.includes("heart pain")) {
        return "Chest pain can be serious. Please do not ignore it.Stop all activity and sit or lie down in a comfortable position.-> Seek emergency medical help immediately if the pain is severe, spreading to the arm/jaw/back, or accompanied by sweating, breathlessness, nausea, or dizziness.->If prescribed by a doctor earlier, take your heart medication (like nitroglycerin) as directed. -> If symptoms feel intense or unusual, go to the nearest hospital without delay.";
    } 
    
    else if (input.includes("high temperature")) {
        return "You are experiencing fever (elevated body temperature).->Stay hydrated by drinking plenty of water, ORS, soups, orz fresh juices.-> Take adequate rest and avoid physical exertion.You may take paracetamol (as per recommended dosage) to reduce fever. -> Seek medical attention immediately if the fever exceeds 102°F (39°C), lasts more than 2–3 days, or is accompanied by severe headache, difficulty breathing, persistent vomiting, rash, or chest pain.";
    }
    else if (input.includes("body pain")) {
        return "You are experiencing body pain. -> Pain is severe or sudden. -> It lasts more than 3 days.-> It is accompanied by high fever, swelling, rash, or weakness. -> Use a warm compress or take a warm bath to relax muscles.";
    }  
    else if (input.includes("cold")) {
        return "Common cold can be treated with rest and warm fluids.";
    } 
    else if (input.includes("headache")) {
        return "Headache may be due to stress or dehydration.";
    } 
    else if (input.includes("stomach")) {
        return "Avoid oily food and drink warm water.";
    } 
    else if (input.includes("covid")) {
        return "Please isolate and consult a healthcare professional.";
    } 

    else {
        return "Sorry, I couldn't understand. Please consult a doctor.";
    }
}