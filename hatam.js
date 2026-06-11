

const heroSlides = document.querySelectorAll('.slider-section .slide');

heroSlides.forEach(slide => {
    slide.addEventListener('click', () => {

        heroSlides.forEach(s => {
            s.classList.remove('active');
        });

        slide.classList.add('active');
    });
});




(function () {

    const btns = document.querySelectorAll('.button-h button');

    const pages = {
        page1: document.getElementById('page1'),
        page2: document.getElementById('page2'),
        page3: document.getElementById('page3'),
        page4: document.getElementById('page4')
    };

    function showPage(pageId) {

        for (let key in pages) {

            if (pages[key]) {
                pages[key].classList.remove('active-page');
            }
        }

        if (pages[pageId]) {
            pages[pageId].classList.add('active-page');
        }

        btns.forEach(btn => {

            const btnPage = btn.getAttribute('data-page');

            if (btnPage === pageId) {
                btn.classList.add('active-tab');
            } else {
                btn.classList.remove('active-tab');
            }
        });
    }

    btns.forEach(btn => {

        btn.addEventListener('click', function () {

            const targetPage = this.getAttribute('data-page');

            if (targetPage && pages[targetPage]) {
                showPage(targetPage);
            }
        });
    });

    if (pages.page1) {
        showPage('page1');
    }

})();




const allContinueBtns = document.querySelectorAll('.btn-continue');

allContinueBtns.forEach(btn => {

    btn.addEventListener('click', function (event) {

        event.preventDefault();

        let parentPage = btn.closest('.page-content');

        let pageId = parentPage ? parentPage.id : 'unknown';

        alert(`مشاهده جزئیات بیشتر برای "${pageId}" به زودی اضافه می‌شود.`);
    });
});



const allImgs = document.querySelectorAll('.image-side img');

allImgs.forEach(img => {

    img.onerror = function () {

        this.style.opacity = '0.7';
        this.style.background = '#eef2f5';

        this.src =
            'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="%238aaec0"%3E%3Cpath d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-1 8h-4v4h-4v-4H6V9h4V5h4v4h4v2z"/%3E%3C/svg%3E';

        this.style.objectFit = 'contain';
        this.style.padding = '20px';
    };
});



const coverflowSlides = document.querySelectorAll('.hatam-coverflow-slide');

const coverflowDots = document.querySelectorAll('.hatam-dot');

let currentSlide = 0;

function updateCoverflow() {

    coverflowSlides.forEach(slide => {

        slide.classList.remove(
            'active',
            'left',
            'right',
            'hidden-left',
            'hidden-right'
        );
    });

    coverflowDots.forEach(dot => {
        dot.classList.remove('active');
    });

    let prev =
        (currentSlide - 1 + coverflowSlides.length)
        % coverflowSlides.length;

    let next =
        (currentSlide + 1)
        % coverflowSlides.length;

    let hiddenLeft =
        (currentSlide - 2 + coverflowSlides.length)
        % coverflowSlides.length;

    let hiddenRight =
        (currentSlide + 2)
        % coverflowSlides.length;

    coverflowSlides[currentSlide].classList.add('active');

    coverflowSlides[prev].classList.add('left');

    coverflowSlides[next].classList.add('right');

    coverflowSlides[hiddenLeft].classList.add('hidden-left');

    coverflowSlides[hiddenRight].classList.add('hidden-right');

    coverflowDots[currentSlide].classList.add('active');
}


// pagination click

coverflowDots.forEach(dot => {

    dot.addEventListener('click', () => {

        currentSlide = Number(dot.dataset.index);

        updateCoverflow();
    });
});


// init

updateCoverflow();

const cardsRow = document.getElementById('cardsRow');
    const prevButton = document.getElementById('prevButton');
    const nextButton = document.getElementById('nextButton');
    const statusInfo = document.getElementById('statusInfo');

    let currentPosition = 0;
    let visibleCards = 3;
    const totalCards = document.querySelectorAll('.product-card').length;

    function updateVisibleCards() {
        if (window.innerWidth <= 600) {
            visibleCards = 1;
        } else if (window.innerWidth <= 900) {
            visibleCards = 2;
        } else {
            visibleCards = 3;
        }
        const maxPosition = Math.max(0, totalCards - visibleCards);
        if (currentPosition > maxPosition) currentPosition = maxPosition;
        updateSliderPosition();
    }

    function updateSliderPosition() {
        const firstCard = document.querySelector('.product-card');
        if (!firstCard) return;

        const cardWidth = firstCard.offsetWidth;
        const gap = parseFloat(getComputedStyle(cardsRow).gap) || 24;
        const stepSize = cardWidth + gap;
        const moveDistance = currentPosition * stepSize;
        cardsRow.style.transform = `translateX(-${moveDistance}px)`;

        const startNumber = currentPosition + 1;
        const endNumber = Math.min(currentPosition + visibleCards, totalCards);
        statusInfo.innerText = `نمایش ${startNumber} تا ${endNumber} از ${totalCards} کارت`;
    }

    function goToNext() {
        const maxPosition = totalCards - visibleCards;
        if (currentPosition < maxPosition) {
            currentPosition++;
            updateSliderPosition();
        }
    }

    function goToPrev() {
        if (currentPosition > 0) {
            currentPosition--;
            updateSliderPosition();
        }
    }

    let resizeTimer;
    window.addEventListener('resize', function() {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(() => {
            updateVisibleCards();
        }, 150);
    });

    prevButton.addEventListener('click', goToPrev);
    nextButton.addEventListener('click', goToNext);
    updateVisibleCards();