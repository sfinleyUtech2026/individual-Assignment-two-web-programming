"use strict";

const STORAGE_KEY = "ticket";

// Put the saved values into the ticket
function showTicket(ticket) {
  document.getElementById("banner").textContent = `Congrats, ${ticket.name}! Your ticket is ready.`;
  document.getElementById("ticket-name").textContent = ticket.name;
  document.getElementById("ticket-email").textContent = ticket.email;
  document.getElementById("ticket-serial").textContent = ticket.serial;

  const githubLink = document.getElementById("ticket-github");
  githubLink.textContent = ticket.github;
  githubLink.href = `https://github.com/${ticket.github.slice(1)}`;

  const photo = document.getElementById("ticket-photo");
  photo.src = ticket.avatar;
  photo.alt = `Profile photo of ${ticket.name}`;
}

// No saved ticket (or bad data) means the visitor goes back to the landing page
const savedTicket = localStorage.getItem(STORAGE_KEY);

if (savedTicket === null) {
  location.replace("index.html");
} else {
  try {
    showTicket(JSON.parse(savedTicket));
  } catch (error) {
    location.replace("index.html");
  }
}