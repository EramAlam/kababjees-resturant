let index = 0;
    const track = document.getElementById("track");
    const cards = document.querySelectorAll(".card");
    const cardWidth = cards[0].offsetWidth + 30; // card width + margin
    const visibleCards = 3;                      // how many visible at once

    function moveSlide(step) {
      const maxIndex = cards.length - visibleCards;
      index += step;

      if (index < 0) index = 0;              // ✅ prevent going too far left
      if (index > maxIndex) index = maxIndex; // ✅ prevent going too far right

      track.style.transform = `translateX(${-index * cardWidth}px)`;
    }