function showInfo(type, element){

    const messages = {
        declaration: "Function Declaration is defined using function keyword and can be called before declaration.",
        expression: "Function Expression is stored inside a variable and cannot be called before initialization.",
        arrow: "Arrow Function is a shorter ES6 syntax and does not have its own this keyword.",
        callback: "Callback Function is passed as an argument and executed later.",
        anonymous: "Anonymous Function is a function without a name."
    };

    let oldMsg = document.querySelector(".msg");
    if(oldMsg) oldMsg.remove();

    const msgBox = document.createElement("div");
    msgBox.className = "msg";
    msgBox.innerText = messages[type];

    element.appendChild(msgBox);
}