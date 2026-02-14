onload = () => {
  document.body.classList.remove("container");

  // Typewriter effect for Shrek quote
  const quote = "Vi esta flor y pensé en ti porque es bonita. Y bueno, en realidad a mí no me gusta, pero creí que te gustaría porque tú sí eres bonita, te quiero mi niña hermosa✨✨";
  const quoteElement = document.getElementById("shrekQuote");
  const audioElement = document.getElementById("shrekAudio");
  let index = 0;

  function typeWriter() {
    if (index < quote.length) {
      quoteElement.textContent += quote.charAt(index);
      index++;
      // Random delay between 50-100ms for more natural typing
      const delay = Math.random() * 50 + 50;
      setTimeout(typeWriter, delay);
    } else {
      // Remove cursor after typing is complete
      quoteElement.classList.add("typing-complete");
    }
  }

  // Start typing and audio after a 2 second delay to let the flowers animate
  setTimeout(() => {
    // Try to play audio (may require user interaction on some browsers)
    if (audioElement) {
      audioElement.play().catch(error => {
        console.log("Audio autoplay prevented:", error);
        // Add click listener to play audio on first user interaction
        document.addEventListener('click', () => {
          audioElement.play();
        }, { once: true });
      });
    }
    typeWriter();
  }, 2000);
};