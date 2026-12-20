const installButtons = document.querySelectorAll("[data-install-app]");
const installMessage = document.getElementById("install-message");
let installPrompt;
let messageTimer;

if ("serviceWorker" in navigator && location.protocol !== "file:") {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./service-worker.js").catch(error => {
      console.error("Could not register the app service worker:", error);
    });
  });
}

function showInstallMessage(message) {
  installMessage.textContent = message;
  installMessage.hidden = false;
  clearTimeout(messageTimer);
  messageTimer = setTimeout(() => { installMessage.hidden = true; }, 9000);
}

window.addEventListener("beforeinstallprompt", event => {
  event.preventDefault();
  installPrompt = event;
});

window.addEventListener("appinstalled", () => {
  installPrompt = null;
  installButtons.forEach(button => {
    button.textContent = "App installed";
    button.disabled = true;
  });
  showInstallMessage("Digital Management System has been installed on your device.");
});

installButtons.forEach(button => {
  button.addEventListener("click", async () => {
    if (!installPrompt) {
      const isAppleMobile = /iphone|ipad|ipod/i.test(navigator.userAgent);
      showInstallMessage(isAppleMobile
        ? "To install Digital Management System as an app, tap Share in Safari, then choose Add to Home Screen."
        : "Open this website in Chrome or Edge, then choose Install Digital Management System from the browser menu. Do not choose Create shortcut.");
      return;
    }

    await installPrompt.prompt();
    const choice = await installPrompt.userChoice;
    installPrompt = null;
    if (choice.outcome === "accepted") showInstallMessage("Digital Management System is being installed.");
  });
});
