chrome.runtime.onMessage.addListener((message) => {
        if(message.type === "CHECK_PROBLEM"){
            sendProblemTitle();
        }
    })

function sendProblemTitle(){
    const titleElement = document.querySelector('div.text-title-large');
            if(titleElement){
            const problemName = titleElement.innerText.trim();
            chrome.runtime.sendMessage({
            type: "PROBLEM_DATA",
            name: problemName
        })
    }
    else{
    setTimeout(sendProblemTitle, 500);
    }
}



