let menubar = document.querySelector('#menu-icon');
let navbar = document.querySelector('.navbar');


let navitems = document.querySelectorAll('.navbar li a');
let section = document.querySelectorAll('section');


menubar.onclick = () =>{
    menubar.classList.toggle('fa-xmark');
    navbar.classList.toggle('active-navbar');
}





window.onscroll = () =>{
  section.forEach(sec=>{
    let top = window.scrollY;
    let offset = sec.offsetTop -150;
    let height = sec.offsetHeight;
    let id = sec.getAttribute('id');
    if(top >= offset && top <= offset+height){
      navitems.forEach(links =>{
        links.classList.remove('active');
        document.querySelector('.navbar li a[href*='+id+']').classList.add('active');
      });
    }
  });
  menubar.classList.remove('fa-xmark');
  navbar.classList.remove('active-navbar');

  
}

document.addEventListener('DOMContentLoaded', function() {
    const slider = document.querySelector('.about-slider');
    const dots = document.querySelectorAll('.dot');
    let currentSlide = 0;

    // Function to update slider position
    function updateSlider() {
        slider.style.transform = `translateX(-${currentSlide * 33.333}%)`;
        
        // Update active dot
        dots.forEach((dot, index) => {
            dot.classList.toggle('active', index === currentSlide);
        });
    }

    // Add click events to dots
    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            currentSlide = index;
            updateSlider();
        });
    });

    // Add touch/swipe functionality
    let touchStartX = 0;
    let touchEndX = 0;

    slider.addEventListener('touchstart', e => {
        touchStartX = e.changedTouches[0].screenX;
    });

    slider.addEventListener('touchend', e => {
        touchEndX = e.changedTouches[0].screenX;
        handleSwipe();
    });

    function handleSwipe() {
        const swipeThreshold = 50;
        const diff = touchStartX - touchEndX;

        if (Math.abs(diff) > swipeThreshold) {
            if (diff > 0 && currentSlide < 2) {
                // Swipe left
                currentSlide++;
            } else if (diff < 0 && currentSlide > 0) {
                // Swipe right
                currentSlide--;
            }
            updateSlider();
        }
    }

  // Contact Section Enhanced Animations
  const contactLinks = document.querySelectorAll('.contact-link');
  
  contactLinks.forEach(link => {
    link.addEventListener('mouseenter', function() {
      this.style.transform = 'translateY(-8px) scale(1.08)';
      this.style.boxShadow = '0 20px 40px rgba(78, 79, 235, 0.4)';
    });
    
    link.addEventListener('mouseleave', function() {
      this.style.transform = 'translateY(0) scale(1)';
      this.style.boxShadow = '0 8px 25px rgba(78, 79, 235, 0.3)';
    });
    
    link.addEventListener('click', function() {
      // Add click animation
      this.style.transform = 'scale(0.95)';
      setTimeout(() => {
        this.style.transform = 'scale(1)';
      }, 150);
    });
  });
  
  // Add scroll-triggered animations for contact section
  const observerOptions = {
    threshold: 0.3,
    rootMargin: '0px 0px -50px 0px'
  };
  
  const contactObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
      }
    });
  }, observerOptions);
  
  // Observe contact elements
  const contactElements = document.querySelectorAll('.contact-link-container, .contact-info-container, .contact-hero');
  contactElements.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'all 0.8s ease-out';
    contactObserver.observe(el);
  });
  
  // Add floating shapes animation
  const shapes = document.querySelectorAll('.shape');
  shapes.forEach((shape, index) => {
    shape.style.animationDelay = `${index * 2}s`;
  });
  
  // Add typing effect to contact title
  const contactTitle = document.querySelector('.contact-title');
  if (contactTitle) {
    const text = contactTitle.textContent;
    contactTitle.textContent = '';
    let i = 0;
    
    function typeWriter() {
      if (i < text.length) {
        contactTitle.textContent += text.charAt(i);
        i++;
        setTimeout(typeWriter, 100);
      }
    }
    
    // Start typing when contact section is visible
    const titleObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          setTimeout(typeWriter, 500);
          titleObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });
    
    titleObserver.observe(contactTitle);
  }

  // CV Button Enhancement
  const cvButton = document.querySelector('a[href="CV_1.0.pdf"]');
  if (cvButton) {
    cvButton.addEventListener('click', function(e) {
      // Add click animation
      this.style.transform = 'scale(0.95)';
      setTimeout(() => {
        this.style.transform = 'scale(1)';
      }, 150);
      
      // Ensure PDF opens in browser
      this.setAttribute('target', '_blank');
      this.setAttribute('rel', 'noopener');
      
      // Optional: Add a small delay to show the animation
      setTimeout(() => {
        window.open('CV_1.0.pdf', '_blank');
      }, 200);
    });
    
    // Add hover effects for CV button
    cvButton.addEventListener('mouseenter', function() {
      this.style.transform = 'translateY(-3px) scale(1.05)';
      this.style.boxShadow = '0 10px 25px rgba(78, 79, 235, 0.4)';
    });
    
    cvButton.addEventListener('mouseleave', function() {
      this.style.transform = 'translateY(0) scale(1)';
      this.style.boxShadow = '0 5px 15px rgba(78, 79, 235, 0.3)';
    });
  }

});

