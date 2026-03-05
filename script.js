/* ================================
   Our Story — JavaScript
   ================================ */

document.addEventListener('DOMContentLoaded', () => {

    // ================================
    // 1. LOVE COUNTER
    // ================================
    // Ganti tanggal di bawah ini dengan tanggal jadian kalian
    const anniversaryDate = new Date('2023-04-28T00:00:00');

    function updateCounter() {
        const now = new Date();
        const diff = now - anniversaryDate;

        const days = Math.floor(diff / (1000 * 60 * 60 * 24));
        const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((diff % (1000 * 60)) / 1000);

        const daysEl = document.getElementById('counterDays');
        const hoursEl = document.getElementById('counterHours');
        const minutesEl = document.getElementById('counterMinutes');
        const secondsEl = document.getElementById('counterSeconds');

        if (daysEl) daysEl.textContent = days;
        if (hoursEl) hoursEl.textContent = hours;
        if (minutesEl) minutesEl.textContent = minutes;
        if (secondsEl) secondsEl.textContent = seconds;
    }

    updateCounter();
    setInterval(updateCounter, 1000);


    // ================================
    // 2. SCROLL FADE-IN ANIMATIONS
    // ================================
    const fadeElements = document.querySelectorAll('.fade-in');

    const observerOptions = {
        root: null,
        rootMargin: '0px 0px -60px 0px',
        threshold: 0.1
    };

    const fadeObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                fadeObserver.unobserve(entry.target);
            }
        });
    }, observerOptions);

    fadeElements.forEach((el, index) => {
        el.style.transitionDelay = `${index * 0.05}s`;
        fadeObserver.observe(el);
    });


    // ================================
    // 3. NAVBAR SHOW ON SCROLL
    // ================================
    const navbar = document.getElementById('navbar');
    let lastScroll = 0;

    function handleNavbar() {
        const currentScroll = window.scrollY;

        if (currentScroll > 100) {
            navbar.classList.add('visible');
        } else {
            navbar.classList.remove('visible');
        }

        lastScroll = currentScroll;
    }

    window.addEventListener('scroll', handleNavbar, { passive: true });


    // ================================
    // 4. FLOATING HEARTS
    // ================================
    const heartsContainer = document.getElementById('floatingHearts');
    const heartSymbols = ['♥', '♡', '❤', '💕', '💖', '💗'];

    function createFloatingHeart() {
        const heart = document.createElement('span');
        heart.className = 'floating-heart';
        heart.textContent = heartSymbols[Math.floor(Math.random() * heartSymbols.length)];

        heart.style.left = Math.random() * 100 + '%';
        heart.style.fontSize = (Math.random() * 14 + 10) + 'px';
        heart.style.animationDuration = (Math.random() * 10 + 12) + 's';
        heart.style.animationDelay = (Math.random() * 5) + 's';
        heart.style.opacity = '0';

        heartsContainer.appendChild(heart);

        // Remove after animation completes
        setTimeout(() => {
            if (heart.parentNode) {
                heart.parentNode.removeChild(heart);
            }
        }, 25000);
    }

    // Create initial batch of hearts
    for (let i = 0; i < 12; i++) {
        setTimeout(() => createFloatingHeart(), i * 800);
    }

    // Continue creating hearts
    setInterval(createFloatingHeart, 3000);


    // ================================
    // 5. HERO PARTICLES
    // ================================
    const particlesContainer = document.getElementById('heroParticles');

    function createParticles() {
        for (let i = 0; i < 40; i++) {
            const particle = document.createElement('div');
            particle.className = 'hero-particle';

            particle.style.left = Math.random() * 100 + '%';
            particle.style.top = Math.random() * 100 + '%';
            particle.style.animationDuration = (Math.random() * 3 + 2) + 's';
            particle.style.animationDelay = (Math.random() * 3) + 's';

            const size = Math.random() * 3 + 2;
            particle.style.width = size + 'px';
            particle.style.height = size + 'px';

            // Vary colors between pink and gold
            if (Math.random() > 0.7) {
                particle.style.background = '#ffd700';
            }

            particlesContainer.appendChild(particle);
        }
    }

    createParticles();


    // ================================
    // 6. GENERATE POLAROID CARDS + LIGHTBOX
    // ================================
    const photos = [
        '1.jpg',
        '2.jpg',
        '3.jpg',
        '1682696782401.jpg',
        '1682696783242.jpg',
        '1683515220131.jpg',
        '1683807365092.jpg',
        '1683807366420.jpg',
        '1683807367186.jpg',
        '1684060582675.jpg',
        '1684244401-picsay.jpg',
        '1684244532-picsay.jpg',
        '1684557888779.jpg',
        '1684558734520.jpg',
        '1684939795869.jpg',
        '1684939805088.jpg',
        '1696163703472.jpg',
        '1696163708540.jpg',
        '1696163719905.jpg',
        '1696163730559.jpg',
        '1697378164937.jpg',
        '1702189802331.jpg',
        '1703486505939.jpg',
        '1706621611666.jpg',
        '1707643972020.jpg',
        '1709393954517.jpg',
        '1716046077507.jpg',
        '1716046077839.jpg',
        '1721343652499.jpg',
        '1721343652602.jpg',
        '1721343654072.jpg',
        '1721343654572.jpg',
        '1733223376534.jpg',
        '1733754498105.jpg',
        '1737536831639.jpg',
        '1771409767936.jpg',
        '664856edd911738-20240518-142112-22.gif',
        'A4sB7O0IfvYbf0ewBvB3I8rdSSyCB6mZAFHkbAFX.jpg',
        'B8lHAsRxZIHiqedtyLgWuQCnt04bu2zUxifLgpQm.jpg',
        'IMG_20231022_194053.jpg',
        'IMG_20231209_150411.jpg',
        'IMG_20231216_200136.jpg',
        'IMG_20240131_191001.jpg',
        'IMG_20240208_165136.jpg',
        'IMG_20241010_180010.jpg',
        'IMG_20241215_193251.jpg',
        'IMG_20250327_174456.jpg',
        'IMG_20250401_162740.jpg',
        'IMG_20250816_212605.jpg',
        'PXL_20240907_212300476.jpg',
        'PhotoCapture_2024_0907_211732_641.jpeg',
        'PhotoCapture_2024_0907_211912_152.jpeg',
        'aTmeA1r640k1IjPkcxHCDcADpwOxQEAU5f9qtpkB.jpg',
        'hTPn2dNAyf9GtSIKfVUyTsP0OjH90HEo6zNxkRgv.gif',
        '\u00a9By Seputar gcam1 Feb 13_04.\ud83d\udd25Pixel Color Stabilizer V18\ud83d\udd25 Auto (1).jpg',
        '\u00a9By Seputar gcam1 Feb 14_53.\ud83d\udd25Pixel Color Stabilizer V18\ud83d\udd25 Auto (1).jpg'
    ];

    const rotations = [-3, 2, -1, 4, -2, 1, -4, 3];
    const tapeClasses = ['', 'tape-right', 'tape-left'];
    const polaroidGrid = document.getElementById('polaroidGrid');
    const galleryData = [];

    photos.forEach((filename, index) => {
        const rotation = rotations[index % rotations.length];
        const tapeClass = tapeClasses[index % tapeClasses.length];

        const card = document.createElement('div');
        card.className = 'polaroid-card fade-in';
        card.style.setProperty('--rotate', rotation + 'deg');

        const photoDiv = document.createElement('div');
        photoDiv.className = 'polaroid-photo';

        const img = document.createElement('img');
        img.src = 'images/' + filename;
        img.alt = 'Kenangan ' + (index + 1);
        img.loading = 'lazy';

        photoDiv.appendChild(img);
        card.appendChild(photoDiv);

        const tape = document.createElement('div');
        tape.className = 'polaroid-tape' + (tapeClass ? ' ' + tapeClass : '');
        card.appendChild(tape);

        polaroidGrid.appendChild(card);

        // Store for lightbox
        galleryData.push({ src: img.src, alt: img.alt });

        // Click to open lightbox
        card.addEventListener('click', () => openLightbox(index));

        // Observe for scroll animation
        fadeObserver.observe(card);
    });

    // Lightbox
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightboxImg');
    const lightboxCaption = document.getElementById('lightboxCaption');
    const lightboxClose = document.getElementById('lightboxClose');
    const lightboxPrev = document.getElementById('lightboxPrev');
    const lightboxNext = document.getElementById('lightboxNext');
    let currentImageIndex = 0;

    function openLightbox(index) {
        currentImageIndex = index;
        updateLightboxImage();
        lightbox.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    function closeLightbox() {
        lightbox.classList.remove('active');
        document.body.style.overflow = '';
    }

    function updateLightboxImage() {
        const data = galleryData[currentImageIndex];
        lightboxImg.src = data.src;
        lightboxImg.alt = data.alt;
        lightboxCaption.textContent = '';
    }

    function nextImage() {
        currentImageIndex = (currentImageIndex + 1) % galleryData.length;
        updateLightboxImage();
    }

    function prevImage() {
        currentImageIndex = (currentImageIndex - 1 + galleryData.length) % galleryData.length;
        updateLightboxImage();
    }

    lightboxClose.addEventListener('click', closeLightbox);
    lightboxNext.addEventListener('click', nextImage);
    lightboxPrev.addEventListener('click', prevImage);

    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) closeLightbox();
    });

    // Keyboard navigation
    document.addEventListener('keydown', (e) => {
        if (!lightbox.classList.contains('active')) return;
        if (e.key === 'Escape') closeLightbox();
        if (e.key === 'ArrowRight') nextImage();
        if (e.key === 'ArrowLeft') prevImage();
    });


    // ================================
    // 7. MUSIC TOGGLE, VOLUME & AUTOPLAY
    // ================================
    const musicBtn = document.getElementById('musicBtn');
    const bgMusic = document.getElementById('bgMusic');
    const volumeSlider = document.getElementById('volumeSlider');
    let isPlaying = false;

    function startMusic() {
        if (!bgMusic.querySelector('source') && bgMusic.src === '') return;

        bgMusic.play().then(() => {
            isPlaying = true;
            musicBtn.classList.add('playing');
            musicBtn.textContent = '🎶';
        }).catch(() => {
            // Autoplay blocked by browser, wait for user interaction
            isPlaying = false;
        });
    }

    if (bgMusic && volumeSlider) {
        bgMusic.volume = volumeSlider.value;

        volumeSlider.addEventListener('input', (e) => {
            bgMusic.volume = e.target.value;
        });

        // Attempt autoplay on load
        startMusic();

        // If autoplay is blocked, start on first user interaction anywhere
        document.body.addEventListener('click', function initAudio() {
            if (!isPlaying) {
                startMusic();
                // Remove listener after first interaction
                document.body.removeEventListener('click', initAudio);
            }
        }, { once: true });
    }

    // Manual toggle
    musicBtn.addEventListener('click', (e) => {
        e.stopPropagation(); // Prevent duplicate triggers with body listener

        if (!bgMusic.querySelector('source') && bgMusic.src === '') {
            musicBtn.style.animation = 'none';
            musicBtn.textContent = '🔇';
            setTimeout(() => {
                musicBtn.textContent = '🎵';
            }, 1500);
            return;
        }

        if (isPlaying) {
            bgMusic.pause();
            musicBtn.classList.remove('playing');
            musicBtn.textContent = '🎵';
        } else {
            startMusic();
        }
        isPlaying = !bgMusic.paused;
    });


    // ================================
    // 8. SMOOTH SCROLL FOR NAV LINKS
    // ================================
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });


    // ================================
    // 9. PARALLAX SUBTLE EFFECT ON HERO
    // ================================
    const heroContent = document.querySelector('.hero-content');

    window.addEventListener('scroll', () => {
        const scrolled = window.scrollY;
        if (scrolled < window.innerHeight) {
            heroContent.style.transform = `translateY(${scrolled * 0.3}px)`;
            heroContent.style.opacity = 1 - (scrolled / window.innerHeight) * 0.8;
        }
    }, { passive: true });

    // ================================
    // 10. INTERACTIVE ENVELOPE
    // ================================
    const envelopeWrapper = document.getElementById('envelopeWrapper');
    if (envelopeWrapper) {
        envelopeWrapper.addEventListener('click', () => {
            envelopeWrapper.classList.toggle('is-open');
        });
    }

});
