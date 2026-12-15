let ButtonEmailSend = document.getElementById("EmailButtonSend");

function Sended() {
    ButtonEmailSend.style.opacity = "0.5";
    ButtonEmailSend.style.pointerEvents = "none";
    ButtonEmailSend.textContent = "Anti-Spam enabled"

    setTimeout(function() {
        ButtonEmailSend.style.opacity = "1";
        ButtonEmailSend.style.pointerEvents = "auto";
        ButtonEmailSend.textContent = "Send THIS email"
    }, 1500);
};

ButtonEmailSend.addEventListener("click", Sended);