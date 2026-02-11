const loginBtn = document.getElementById("btn2");
const signupBtn = document.getElementById("btn1");

const popup = document.getElementById("popup");
const closeBtn = document.getElementById("closePopup");

const loginform = document.getElementById("loginform");
const signupFosignupformrm = document.getElementById("signupform");
const regissucc = document.getElementById("submitS");
const loginssucc = document.getElementById("submitL");

loginBtn.onclick = function () {
      popup.classList.add("show");
      loginform.classList.add("active");
      signupform.classList.remove("active");
      if (loginform) {
        loginform.addEventListener("submit", function (e) {
          e.preventDefault(); // ⛔ stop page reload
          alert("Login successfull  !!!");

  });
}
};

signupBtn.onclick = function () {
      popup.classList.add("show");
      signupform.classList.add("active");
      loginform.classList.remove("active");
      if (signupform) {
        signupform.addEventListener("submit", function (e) {
          e.preventDefault();
          alert("Registration Done  !!!");
  });
}
};

closeBtn.onclick = function () {
      popup.classList.remove("show");
      loginform.classList.remove("active");
      signupform.classList.remove("active");
    };

popup.onclick = function (e) {
      if (e.target === popup) {
        popup.classList.remove("show");
      }
    };







