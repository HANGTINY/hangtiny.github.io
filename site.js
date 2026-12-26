"use strict";
// Episode 3 opens by one line of index.html: #ep3-line gets the id or the link of the video (data-video) and its length (data-length).
const line = document.getElementById("ep3-line");
const video = line && (line.dataset.video.trim().match(/(?:v=|youtu\.be\/|embed\/|shorts\/|^)([\w-]{11})(?![\w-])/) || [])[1];
if (video && !document.querySelector("#ep3 .cover")) {
  const art = document.querySelector("#ep3 .art"), big = document.querySelector(".go .btn"), button = document.querySelector("#ep3 .btn");
  const icon = () => big.querySelector("svg").cloneNode(true);
  const cover = document.createElement("a"), play = document.createElement("span"), time = document.createElement("span");
  cover.className = "cover"; cover.dataset.yt = video; cover.dataset.title = "HANG TINY, episode 3";
  cover.setAttribute("aria-label", "Play episode 3");
  play.className = "play"; time.textContent = line.dataset.length; play.append(icon(), "Play ", time);
  cover.append(art.firstElementChild, play); art.append(cover);
  button.replaceChildren(icon(), "Watch episode 3"); big.replaceChildren(icon(), "Watch episode 3");
  for (const link of [cover, button, big]) link.href = "https://youtu.be/" + video;
  line.textContent = "Out now";
}
// The covers are plain links to YouTube. A plain click opens the player in place; only then is anything loaded from YouTube.
document.addEventListener("click", event => {
  const cover = event.target.closest("a[data-yt]");
  if (!cover || event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  event.preventDefault();
  for (const open of document.querySelectorAll("iframe.player")) { open.previousElementSibling.hidden = false; open.remove(); }
  const player = document.createElement("iframe");
  player.className = "player";
  player.title = cover.dataset.title;
  player.allow = "autoplay; encrypted-media; fullscreen; picture-in-picture; web-share";
  player.allowFullscreen = true;
  player.referrerPolicy = "strict-origin-when-cross-origin";
  player.src = "https://www.youtube-nocookie.com/embed/" + cover.dataset.yt + "?autoplay=1&playsinline=1&rel=0";
  cover.hidden = true;
  cover.after(player);
  player.focus();
});
