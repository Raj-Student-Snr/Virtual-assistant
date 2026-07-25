let btn = document.querySelector("#btn")
let content = document.querySelector("#content")
let orb = document.querySelector(".orb")

function speak(text){
    let text_speak = new SpeechSynthesisUtterance(text)
    text_speak.rate = 1
    text_speak.pitch = 3
    text_speak.volume = 2
    text_speak.lang ="en-GB"
    window.speechSynthesis.speak(text_speak)
}
// function wishMe(){
//     let day = new Date()
//     let hours=day.getHours()
//     console.log(hours)
//     if(hours<12){
//         speak("Good morning Sir")
//     }
//     else if(hours>=12 && hours<16){
//         speak("Good Afternoon Sir")
//     }
//     else{
//         speak("Good Evening Sir")
//     }
// }
//      window.addEventListener('load',()=>{
//      wishMe()
// })
let SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition
let recognition = new SpeechRecognition()
recognition.onresult=(event)=>{
    let transcript = event.results[event.results.length - 1][0].transcript
    content.innerText = transcript
    takeCommand(transcript.toLowerCase())
}
btn.addEventListener("click",()=>{
    recognition.start()
    btn.style.display = "none"
    orb.style.display = "block"
})
function takeCommand(message){
    btn.style.display = "flex"
    orb.style.display = "none"
    if(message.includes("hello")){
        speak("hello sir, how can i help you ")
    }
    else if(message.includes("who are you")||message.includes("tell me about yourself")){
        speak("I am Sifra, your Virtual Assistant designed to help you with tasks, answer your questions and make your life easier. I can recognize your voice, respond to your command and even talk to you. Just ask and I'll be happy to assist!")
    }
    else if(message.includes("who created you")|| message.includes("who is your creator")){
        speak("raj of govrnment polytechnic sundernagar created me")
    }
    else if(message.includes("what is your name")){
        speak("my name is sifra.")
    }
    else if(message.includes("open youtube.")||message.includes("open website of youtube")){
        speak("Opening youtube...")
        window.open("https://www.youtube.com/","_blank")
    }
    else if(message.includes("open google.")||message.includes("open chrome")){
        speak("Opening google...")
        window.open("https://www.google.com/","_blank")
    }
    else if(message.includes("open calculator")){
        speak("Opening calculator...")
        window.open("calculator://");
    }
    else if(message.includes("open whatsapp")){
        speak("Opening whatsapp...")
        window.open("whatsapp://","_blank")
    }
    else if(message.includes("time")){
        let time = new Date().toLocaleString(undefined,{hour:"numeric",minute:"numeric"})
        speak(time)
    }
    else if(message.includes("date")){
        let date = new Date().toLocaleString(undefined,{day:"numeric",month:"short",year:"numeric"})
        speak(date)
    }
    else if(message.includes("play song")){
        speak("click on the song to play")
        let query = message.replace("play song","").trim()
        window.open(`https://www.youtube.com/results?search_query=${encodeURIComponent(query)}${message.replace("play","")}`,"_blank")
    }
     else if(message.includes("bye")){
        speak("thankyou...have a nice day")
        
     }
    else{
        let finalText= "this is what i found on the web regarding" + message.replace("shipra","")||message.replace("sifra","")||message.replace("shifra","")
        speak(finalText)
        window.open(`https://www.bing.com/search?q=${message.replace("shipra","")}`,"_blank")
    }
}

