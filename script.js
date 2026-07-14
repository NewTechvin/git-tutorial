const colorInput = document.getElementById('colorInput');
const colorText = document.getElementById('colorText');
const showBtn = document.getElementById('showBtn');
const popup3d = document.getElementById('popup3d');

function isValidColor(color) {
    const s = new Option().style;
    s.color = color;
    return s.color !== '';
}

function showPopup(color) {
    popup3d.style.backgroundColor = color;
    popup3d.classList.add('show');
    
    setTimeout(() => {
        popup3d.classList.remove('show');
    }, 3000);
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

colorText.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        showBtn.click();
    }
});

colorInput.addEventListener('input', () => {
    colorText.value = colorInput.value;
});

function hexFromColor(color) {
    const ctx = document.createElement('canvas').getContext('2d');
    ctx.fillStyle = color;
    return ctx.fillStyle;
}
