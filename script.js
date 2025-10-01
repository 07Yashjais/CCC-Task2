    const stars = document.querySelectorAll('.star');
    let rating = 0;

    stars.forEach((star, index) => {
      star.addEventListener('mouseover', () => {
        resetStars();
        for (let i = 0; i <= index; i++) {
          stars[i].classList.add('hover');
        }
      });

      star.addEventListener('mouseout', () => {
        resetStars();
        for (let i = 0; i < rating; i++) {
          stars[i].classList.add('active');
        }
      });

      star.addEventListener('click', () => {
        rating = index + 1;
        resetStars();
        for (let i = 0; i < rating; i++) {
          stars[i].classList.add('active');
        }
      });
    });

    function resetStars() {
      stars.forEach(s => s.classList.remove('hover', 'active'));
    }
