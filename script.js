const menuButton = document.getElementById("menu-button");
const navLinks = document.getElementById("nav-links");
const closeMenu = document.getElementById("close-menu");
import GoTrue from 'gotrue-js'

const auth = new GoTrue({
  APIUrl: 'https://blackv-blog.netlify.app/.netlify/identity',
  audience: '',
  setCookie: false,
})
import React from "react";
import GoTrue from "gotrue-js";

const auth = new GoTrue({
  APIUrl: "https://blackv-blog.netlify.app/.netlify/identity",
  audience: "",
  setCookie: false,
});

function Signup() {
  const handleSignup = () => {
    auth.signup("test@example.com", "password123")
      .then(response => console.log("user signed up", response))
      .catch(error => console.log("It didn't work", error));
  };

  return (
    <div>
      <button onClick={handleSignup}>Sign Up</button>
    </div>
  );
}

export default Signup;
menuButton.addEventListener("click", () => {
    navLinks.classList.remove("-translate-x-full");
    navLinks.classList.add("translate-x-0");
});

closeMenu.addEventListener("click", () => {
    navLinks.classList.remove("translate-x-0");
    navLinks.classList.add("-translate-x-full");
});

const video = document.querySelector("video");

function playOnce() {
  video.muted = false;
  video.play();
  document.removeEventListener("click", playOnce);
}

document.addEventListener("click", playOnce);
import GoTrue from "gotrue-js";

const auth = new GoTrue({
  APIUrl: "https://blackv-blog.netlify.app/.netlify/identity",
  audience: "",
  setCookie: false,
});

document.getElementById("signupBtn").addEventListener("click", () => {
  auth.signup("test@example.com", "password123")
    .then(response => console.log("user signed up", response))
    .catch(error => console.log("It didn't work", error));
});
import GoTrue from "gotrue-js";

const auth = new GoTrue({
  APIUrl: "https://blackv-blog.netlify.app/.netlify/identity",
  audience: "",
  setCookie: false,
});

document.getElementById("signupBtn").addEventListener("click", () => {
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  auth.signup(email, password)
    .then(response => {
      console.log("user signed up", response);
      alert("تم إرسال إيميل تأكيد للتسجيل!");
    })
    .catch(error => {
      console.error("It didn't work", error);
      alert("حدث خطأ أثناء التسجيل");
    });
});