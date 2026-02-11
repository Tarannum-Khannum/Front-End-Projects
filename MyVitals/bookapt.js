const appointbtn = document.getElementById("bookbutton");
const appointmentpopup = document.getElementById("appointmentpopup");
const appointmentform = document.getElementById("appointmentform");
const closeBtn = document.getElementById("closePopup");
const submit = document.getElementById("submit");

appointbtn.onclick = function () {
      appointmentpopup.classList.add("show");
      appointmentform.classList.add("active");
    };

    
appointmentpopup.onclick = function (e) {
      if (e.target === appointmentpopup) {
        appointmentpopup.classList.remove("show");
      }
    };

closeBtn.onclick = function () {
      appointmentpopup.classList.remove("show");
      appointmentform.classList.remove("active");
    };

submit.onclick = function () {
    alert("You will receive confirmation message within an hour!!!")
    };