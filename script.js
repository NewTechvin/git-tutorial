const colorInput = document.getElementById('colorInput');
const colorText = document.getElementById('colorText');
const showBtn = document.getElementById('showBtn');
const copyBtn = document.getElementById('copyBtn');
const popupContainer = document.getElementById('popupContainer');
const presetsContainer = document.getElementById('presets');
const historyContainer = document.getElementById('history');

const colorPresets = [
    '#FF6347', '#4169E1', '#32CD32', '#FFD700', 
    '#9400D3', '#FF69B4', '#00CED1', '#FF8C00',
    '#7FFF00', '#DC143C', '#00FF7F', '#FF1493'
];

let colorHistory = [];

function isValidColor(color) {
    const s = new Option().style;
    s.color = color;
    return s.color !== '';
}

function hexFromColor(color) {
    const ctx = document.createElement('canvas').getContext('2d');
    ctx.fillStyle = color;
    return ctx.fillStyle;
}

function showPopup(color) {
    const popup = document.createElement('div');
    popup.className = 'popup-3d';
    popup.style.backgroundColor = color;
    
    const x = Math.random() * (window.innerWidth - 150);
    const y = Math.random() * (window.innerHeight - 150);
    popup.style.left = x + 'px';
    popup.style.top = y + 'px';
    
    const rotationY = Math.random() * 720 - 360;
    const rotationX = Math.random() * 360 - 180;
    
    popupContainer.appendChild(popup);
    
    setTimeout(() => {
        popup.classList.add('show');
        popup.style.transform = `scale(1) rotateY(${rotationY}deg) rotateX(${rotationX}deg)`;
    }, 10);
    
    setTimeout(() => {
        popup.classList.remove('show');
        popup.style.transform = 'scale(0) rotateY(0deg) rotateX(0deg)';
        setTimeout(() => {
            popupContainer.removeChild(popup);
        }, 600);
    }, 3000);
    
    addToHistory(color);
}

function addToHistory(color) {
    const hex = hexFromColor(color);
    if (!colorHistory.includes(hex)) {
        colorHistory.unshift(hex);
        if (colorHistory.length > 12) {
            colorHistory.pop();
        }
        renderHistory();
    }
}

function renderHistory() {
    historyContainer.innerHTML = '';
    colorHistory.forEach(color => {
        const colorDiv = document.createElement('div');
        colorDiv.className = 'history-color';
        colorDiv.style.backgroundColor = color;
        colorDiv.addEventListener('click', () => {
            colorInput.value = color;
            colorText.value = color;
            showPopup(color);
        });
        historyContainer.appendChild(colorDiv);
    });
}

function renderPresets() {
    presetsContainer.innerHTML = '';
    colorPresets.forEach(color => {
        const colorDiv = document.createElement('div');
        colorDiv.className = 'preset-color';
        colorDiv.style.backgroundColor = color;
        colorDiv.addEventListener('click', () => {
            colorInput.value = color;
            colorText.value = color;
            showPopup(color);
        });
        presetsContainer.appendChild(colorDiv);
    });
}

showBtn.addEventListener('click', () => {
    let color = colorText.value.trim();
    
    if (color) {
        if (isValidColor(color)) {
            colorInput.value = hexFromColor(color);
            showPopup(color);
        } else {
            alert('Please enter a valid color!');
        }
    } else {
        showPopup(colorInput.value);
    }
});

copyBtn.addEventListener('click', () => {
    const colorToCopy = colorText.value.trim() || colorInput.value;
    navigator.clipboard.writeText(colorToCopy).then(() => {
        copyBtn.textContent = 'Copied!';
        setTimeout(() => {
            copyBtn.textContent = 'Copy Color';
        }, 2000);
    });
});

colorText.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        showBtn.click();
    }
});

colorInput.addEventListener('input', () => {
    colorText.value = colorInput.value;
});

renderPresets();
