const canvas = document.getElementById('game-canvas');
const scoreElement = document.getElementById('score');
const timeElement = document.getElementById('time');
const startBtn = document.getElementById('start-btn');
const startScreen = document.getElementById('start-screen');

let score = 0;
let timeLeft = 15;
let gameInterval;
let timerInterval;

const breads = [
    { type: 'normal', icon: '🥐' }, // 소라빵/크로와상
    { type: 'normal', icon: '🧁' }, // 머핀/마카롱 대용
    { type: 'bonus', icon: '🍞' }   // 식빵 (보너스)
];

function startGame() {
    score = 0;
    timeLeft = 15;
    scoreElement.innerText = score;
    timeElement.innerText = timeLeft;
    startScreen.style.display = 'none';

    // 0.5초마다 빵 생성
    gameInterval = setInterval(createBread, 500);
    
    // 1초마다 시간 감소
    timerInterval = setInterval(() => {
        timeLeft--;
        timeElement.innerText = timeLeft;
        if (timeLeft <= 0) endGame();
    }, 1000);
}

function createBread() {
    const breadData = breads[Math.floor(Math.random() * breads.length)];
    const bread = document.createElement('div');
    
    bread.classList.add('bread');
    bread.innerText = breadData.icon;
    
    // 위치 무작위 설정 (캔버스 영역 안에서)
    const x = Math.random() * (canvas.offsetWidth - 60);
    const y = Math.random() * (canvas.offsetHeight - 60);
    
    bread.style.left = `${x}px`;
    bread.style.top = `${y}px`;

    // 클릭 이벤트
    bread.onclick = (e) => {
        e.stopPropagation(); // 중복 클릭 방지
        if (breadData.type === 'bonus') {
            score += 10;
        } else {
            score += 1;
        }
        scoreElement.innerText = score;
        bread.remove(); // 클릭 시 제거
    };

    canvas.appendChild(bread);

    // 0.7초 뒤에 클릭 안 해도 사라짐 (화면이 가득 차는 것 방지)
    setTimeout(() => {
        if (bread.parentNode) bread.remove();
    }, 700);
}

function endGame() {
    clearInterval(gameInterval);
    clearInterval(timerInterval);
    
    // 화면 정리
    const allBreads = document.querySelectorAll('.bread');
    allBreads.forEach(b => b.remove());

    alert(`게임 종료! 최종 점수: ${score}점`);
    startScreen.style.display = 'flex';
    startScreen.querySelector('h1').innerText = "Game Over!";
}

startBtn.addEventListener('click', startGame);