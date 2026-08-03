class InfiniteSlider {
    constructor(selector, interval = 3000) {
        this.slider = document.querySelector(selector);
        this.track = this.slider.querySelector('.slides');
        this.slides = [...this.track.children];

        this.prevBtn = document.querySelector('.prev');
        this.nextBtn = document.querySelector('.next');

        const first = this.slides[0].cloneNode(true);
        const last = this.slides[this.slides.length - 1].cloneNode(true);

        this.track.append(first);
        this.track.prepend(last);

        this.allSlides = [...this.track.children];
        this.index = 1;
        this.interval = interval;
        this.auto = null;

        this.update(false);

        this.nextBtn.addEventListener('click', () => {
            this.next();
            this.restart();
        });

        this.prevBtn.addEventListener('click', () => {
            this.prev();
            this.restart();
        });

        this.track.addEventListener('transitionend', () => this.reset());

        document.addEventListener('visibilitychange', () => {
            if (document.hidden) {
                this.stop();
            } else {
                this.start();
            }
        });

        this.start();
    }

    update(anim = true) {
        this.track.style.transition = anim ? '.5s ease' : 'none';
        this.track.style.transform = `translateX(-${this.index * 100}%)`;
    }

    next() {
        this.index++;
        this.update();
    }

    prev() {
        this.index--;
        this.update();
    }

    reset() {
        if (this.index === this.allSlides.length - 1) {
            this.index = 1;
            this.update(false);
        }

        if (this.index === 0) {
            this.index = this.allSlides.length - 2;
            this.update(false);
        }
    }

    start() {
        this.stop();
        this.auto = setInterval(() => this.next(), this.interval);
    }

    stop() {
        clearInterval(this.auto);
    }

    restart() {
        this.start();
    }
}

new InfiniteSlider('.slider');