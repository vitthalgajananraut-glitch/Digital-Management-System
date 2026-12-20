const installButtons = document.querySelectorAll("[data-install-app]");
const installMessage = document.getElementById("install-message");
let installPrompt;
let messageTimer;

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
        ? "To install Digital Management System, tap Share in Safari, then choose Add to Home Screen."
        : "To install Digital Management System, open your browser menu and choose Install app or Add to Home screen.");
      return;
    }

    await installPrompt.prompt();
    const choice = await installPrompt.userChoice;
    installPrompt = null;
    if (choice.outcome === "accepted") showInstallMessage("Digital Management System is being installed.");
  });
});
