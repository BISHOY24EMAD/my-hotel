
const modal = document.getElementById("loginModal");
const openBtn = document.getElementById("openLoginModal");
const closeBtn = document.querySelector(".close-btn");
const loginForm = document.getElementById("loginForm");


openBtn.onclick = function() {
  modal.style.display = "block";
}


closeBtn.onclick = function() {
  modal.style.display = "none";
}


window.onclick = function(event) {
  if (event.target == modal) {
    modal.style.display = "none";
  }
}


loginForm.onsubmit = function(event) {
    event.preventDefault(); 
    
    const username = document.getElementById("username").value;
    

    alert(`Attempting to log in with username: ${username}`);
    

    modal.style.display = "none";
}