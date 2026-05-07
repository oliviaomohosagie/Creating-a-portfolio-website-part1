//script.js-Simple  portfolio script
//1. project buttons- show alert
document.getElementById("projects").onclick = function (e) {
  if (e.target.dataset.proj) {
    let box = document.getElementById("projectAlert");
    box.textContent = "You clicked: " + e.target.dataset.proj + " ✅";
    box.classList.remove("d-none");
    setTimeout(() => box.classList.add(d - none), 3000);
  }
};
//2. Contact Form -Send with formspree
document.getElementById("contactForm").onsubmit = function (e) {
  e.preventDefault(); // Prevent the default form submission behaveior
  let form = this;
  //Send the form data to formspree using fetch
  fetch(form.action, {
    method: "POST",
    body: new FormData(form),
    headers: { Accept: "application/json" },
  })
    .then((res) => {
      if (res.ok) {
        //Show success massage if the response is successful
        document.getElementById("sentOk").classList.remove("d-none");
        form.reset(); //Reset the form after submission
      } else {
        //Show failure message if there is an error with the submission
        document.getElementById("sentFail").classList.remove("d-none");
      }
    })
    .catch(() => {
      //If there is an error in the request, show failure message
      document.getElementById("sentFail").classList.remove("d-none");
    });
};
const h = document.querySelector(".hero"),
  b = document.querySelector(".navbar-brand"),
  t = () => b.classList.toggle("hide", h.getBoundingClientRect().button > 60);
t();
addEventListener("scroll, t");
