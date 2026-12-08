"use strict";

const STORAGE_KEY = "ticket";
const MAX_AVATAR_SIZE = 500 * 1024; // 500KB
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const GITHUB_PATTERN = /^@[A-Za-z0-9-]+$/;

// Form controls are cached once
const form = document.getElementById("register-form");
const nameInput = document.getElementById("full-name");
const emailInput = document.getElementById("email");
const githubInput = document.getElementById("github");
const avatarInput = document.getElementById("avatar");

// Show an error under a field (an empty message clears it)
function showError(input, message) {
  document.getElementById(`${input.id}-error`).textContent = message;
  input.setAttribute("aria-invalid", message !== "");
}

// Check every field and show a message for each one that fails
function validateForm() {
  let isValid = true;
  const file = avatarInput.files[0];

  // Clear old errors first
  [nameInput, emailInput, githubInput, avatarInput].forEach((input) => showError(input, ""));

  if (nameInput.value.trim() === "") {
    showError(nameInput, "Please enter your full name.");
    isValid = false;
  }

  if (!EMAIL_PATTERN.test(emailInput.value.trim())) {
    showError(emailInput, "Enter a valid email, like user@domain.com.");
    isValid = false;
  }

  if (!GITHUB_PATTERN.test(githubInput.value.trim())) {
    showError(githubInput, "Enter your GitHub username starting with @.");
    isValid = false;
  }

  if (!file) {
    showError(avatarInput, "Please upload a profile picture.");
    isValid = false;
  } else if (file.type !== "image/jpeg" && file.type !== "image/png") {
    showError(avatarInput, "The image must be a JPEG or PNG.");
    isValid = false;
  } else if (file.size >= MAX_AVATAR_SIZE) {
    showError(avatarInput, "The image must be smaller than 500KB.");
    isValid = false;
  }

  return isValid;
}

function handleSubmit(event) {
  event.preventDefault();

  if (!validateForm()) {
    return;
  }

  // Turn the image into text so it can be saved in localStorage
  const reader = new FileReader();
  reader.addEventListener("load", () => {
    const ticket = {
      name: nameInput.value.trim(),
      email: emailInput.value.trim(),
      github: githubInput.value.trim(),
      avatar: reader.result,
      serial: `#${Math.floor(10000 + Math.random() * 90000)}`
    };

    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(ticket));
      location.href = "ticket.html";
    } catch (error) {
      showError(avatarInput, "Could not save your ticket. Try a smaller image.");
    }
  });
  reader.readAsDataURL(avatarInput.files[0]);
}

form.addEventListener("submit", handleSubmit);