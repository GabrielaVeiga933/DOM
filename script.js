document.addEventListener('DOMContentLoaded', () =>{
    const html = document.documentElement;

//abas
const focoBt = document.querySelector('.app__card-button--foco');
const curtoBt = document.querySelector('.app__card-button--curto');
const longoBt = document.querySelector('.app__card-button--longo');
const botoes = [focoBt, curtoBt, longoBt];


//timer+botões
const timerEl = document.getElementById('timer');
const startPauseBtn = document.getElementById('start-pause');
const startPauseIcon = document.getElementById('start-pause-icon');
const startPauseLabel = startPauseBtn.querySelector('span');
const resetBtn = document.getElementById('reset');


//Durações(em segundos)
const duracoes = {
    'foco':45*60,
    'descanso-curto':7*60,
    'descanso-longo':30*60
};

//Estado
let contextoAtual = 'foco';
let restante = duracoes[contextoAtual];
let intervalo = null;
let rodando = false;

//util
 const formatar = (seg) => {
    const m = Math.floor(seg / 60).toString().padStart(2, '0');
    const s = (seg % 60).toString().padStart(2, '0');
    return `${m}:${s}`;
  };

const render = () => {
    timerEl.textContent = formatar(restante);
};

const trocarIcone = (estado) => {
    // use caminhos relativos para evitar problemas em GitHub Pages
    if (estado === 'play'){
        startPauseIcon.src = 'jogar.png';
        startPauseIcon.alt = 'Começar';
        startPauseLabel.textContent = 'Começar';
    } else {
        startPauseIcon.src ='pause.png';
        startPauseIcon.alt = 'Pausar';
        startPauseLabel. textContent = 'Pausar';
    }
};
  
const pausar = () => {
    rodando= false;
    clearInterval(intervalo);
    intervalo = null;
    trocarIcone('play');
};

const tick = () => {
    if (restante > 0) {
        restante -= 1;
        render();
        return;
    }
    //terminou
    pausar();
    //aqui pode disparar um som ou notificação
};

const iniciar = () => {
    if(rodando) return;
    rodando = true;
    trocarIcone('pause');
    intervalo = setInterval(tick, 1000);
};

const setContexto = (novo) => {
    
    html.setAttribute('data-contexto', novo);


    //toggle visual das abas
    botoes.forEach(b => b.classList.remove('active'));
    if(novo === 'foco') focoBt.classList.add('active');
    if(novo === 'descanso-curto') curtoBt.classList.add('active');
    if(novo === 'descanso-longo') longoBt.classList.add('active');

    //reset de timer para a nova duração
    pausar();
    contextoAtual = novo;
    restante = duracoes[novo];
    render();
};

    const resetar = () => {
    pausar();
    restante = duracoes[contextoAtual];
    render();
  };

//evento das abas
focoBt.addEventListener('click', () => setContexto('foco'));
curtoBt.addEventListener('click', () => setContexto('descanso-curto'));
longoBt.addEventListener('click', () => setContexto('descanso-longo'));

//controles
startPauseBtn.addEventListener('click', () => {
    if(rodando) pausar();
    else iniciar();
});

resetBtn.addEventListener('click', resetar);

//inicia display
render();

})