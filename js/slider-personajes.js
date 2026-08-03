class MomentosSlider{
    constructor(selector){
        this.track=document.querySelector(selector);
        this.btn=document.querySelector(".momentos-next");
        this.cards=[...this.track.children];

        this.clone();
        this.bind();
    }

    clone(){
        this.track.append(...this.cards.map(card=>card.cloneNode(true)));
        this.cards=[...this.track.children];
        this.index=0;
    }

    move(){
        this.index++;
        const card=this.cards[0].offsetWidth+28;

        this.track.style.transition=".6s ease";
        this.track.style.transform=`translateX(-${card*this.index}px)`;

        if(this.index>=this.cards.length/2){
            setTimeout(()=>{
                this.track.style.transition="none";
                this.track.style.transform="translateX(0)";
                this.index=0;
            },600);
        }
    }

    bind(){
        this.btn.addEventListener("click",()=>this.move());
        setInterval(()=>this.move(),5000);
    }
}

new MomentosSlider(".momentos-track");