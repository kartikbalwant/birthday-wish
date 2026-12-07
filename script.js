const surpriseButton = document.getElementById("surpriseBtn");
const surpriseMessage = document.getElementById("surpriseMessage");

surpriseButton.addEventListener("click", () => {
  const isHidden = surpriseMessage.hidden;
  surpriseMessage.hidden = !isHidden;
  surpriseButton.textContent = isHidden
    ? "Close your surprise ↑"
    : "Tap for a little surprise ✨";
});
