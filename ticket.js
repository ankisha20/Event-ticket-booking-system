function selectEvent(eventName){
    document.getElementById("event").value = eventName;

    document
        .getElementById("booking")
        .scrollIntoView({ behavior: "smooth" });
}

document
    .getElementById("bookingForm")
    .addEventListener("submit", function(e){

    e.preventDefault();

    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let phone = document.getElementById("phone").value.trim();
    let event = document.getElementById("event").value.trim();
    let tickets = document.getElementById("tickets").value.trim();

    let message = document.getElementById("message");

    if(name === ""){
        alert("Please enter your name");
        return;
    }

    if(!email.includes("@")){
        alert("Please enter a valid email");
        return;
    }

    if(phone.length !== 10 || isNaN(phone)){
        alert("Enter a valid 10-digit phone number");
        return;
    }

    if(event === ""){
        alert("Please select an event");
        return;
    }

    if(tickets <= 0){
        alert("Please enter ticket quantity");
        return;
    }

    message.innerHTML =
        "Booking Successful! Thank you for booking " +
        tickets +
        " ticket(s) for " +
        event;

    document.getElementById("bookingForm").reset();
});