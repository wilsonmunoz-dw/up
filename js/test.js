class FriendsQuiz{
    constructor(){
        this.btn=document.querySelector(".test-btn");
        this.modal=document.querySelector(".quiz-modal");
        this.close=document.querySelector(".quiz-close");
        this.question=document.querySelector(".quiz-question");
        this.options=document.querySelector(".quiz-options");
        this.count=document.querySelector(".quiz-count");
        this.bar=document.querySelector(".quiz-bar span");
        this.resultImg=document.querySelector(".resultado-personaje");
        this.resultName=document.querySelector(".resultado-nombre");

        this.index=0;
        this.score={
            Rachel:0,
            Monica:0,
            Phoebe:0,
            Ross:0,
            Joey:0,
            Chandler:0
        };

        this.questions=[
            {q:"En una salida con amigos vos sos quien...",a:[["Organiza todo","Monica"],["Hace chistes","Chandler"],["Cae bien a todos","Joey"],["Tiene ideas raras","Phoebe"]]},
            {q:"Tu plan ideal:",a:[["Cocinar","Monica"],["Shopping","Rachel"],["Documental","Ross"],["Comer pizza","Joey"]]},
            {q:"Cuando algo sale mal...",a:[["Hago humor","Chandler"],["Armo plan","Monica"],["Filosofo raro","Phoebe"],["Dramatizo","Ross"]]},
            {q:"Tu virtud:",a:[["Carisma","Joey"],["Sensibilidad","Phoebe"],["Determinación","Rachel"],["Inteligencia","Ross"]]},
            {q:"En discusión...",a:[["Quiero razón","Ross"],["Mediar","Rachel"],["Sarcasmo","Chandler"],["Orden","Monica"]]},
            {q:"Lugar feliz:",a:[["Café","Rachel"],["Cocina","Monica"],["Sillón","Joey"],["Museo","Ross"]]},
            {q:"Te define:",a:[["Gracioso","Chandler"],["Libre","Phoebe"],["Ambicioso","Rachel"],["Leal","Joey"]]},
            {q:"Tu caos:",a:[["Orden","Monica"],["Sobrepensar","Ross"],["Rarezas","Phoebe"],["Enamorarme","Rachel"]]},
            {q:"Serías famoso por...",a:[["Actuar","Joey"],["Moda","Rachel"],["Stand up","Chandler"],["Arte","Phoebe"]]},
            {q:"Tus amigos dicen:",a:[["Protector","Monica"],["Divertido","Joey"],["Inteligente","Ross"],["Impredecible","Phoebe"]]}
        ];

        this.bind();
    }

    bind(){
        this.btn.onclick=()=>this.open();
        this.close.onclick=()=>this.modal.classList.remove("active");
    }

    open(){
        this.index=0;
        Object.keys(this.score).forEach(k=>this.score[k]=0);
        this.modal.classList.add("active");
        this.render();
    }

    render(){
        const item=this.questions[this.index];
        this.count.textContent=`${this.index+1} / ${this.questions.length}`;
        this.bar.style.width=`${((this.index+1)/this.questions.length)*100}%`;
        this.question.textContent=item.q;
        this.options.innerHTML="";

        item.a.forEach(([txt,char])=>{
            const btn=document.createElement("button");
            btn.className="quiz-option";
            btn.textContent=txt;
            btn.onclick=()=>{
                this.score[char]++;
                setTimeout(()=>{
                    this.index++;
                    if(this.index>=this.questions.length) this.finish();
                    else this.render();
                },250);
            };
            this.options.append(btn);
        });
    }

    finish(){
        const winner=Object.entries(this.score).sort((a,b)=>b[1]-a[1])[0][0];

        const imgs={
            Rachel:"../images/rachel-green.jpg",
            Monica:"../images/monica-geller.jpg",
            Phoebe:"../images/phoebe-buffay.jpg",
            Ross:"../images/ross-geller.jpg",
            Joey:"../images/joey-tribbiani.jpg",
            Chandler:"../images/chandler-bing.jpg"
        };

        this.resultImg.src=imgs[winner];
        this.resultImg.classList.remove("hidden");
        this.resultName.textContent=winner;
        this.resultName.classList.remove("hidden");

        this.modal.classList.remove("active");
    }
}

new FriendsQuiz();