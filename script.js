const form = document.querySelector(".contact-form");

form.addEventListener("submit", function(e){

e.preventDefault();

alert("Thank you! Your message has been received. We'll contact you soon.");

form.reset();

});