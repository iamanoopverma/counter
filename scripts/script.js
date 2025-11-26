const count = document.querySelector('#count');
document.querySelector('#inc').addEventListener('click', () => count.textContent = Number(count.textContent) + 1);
document.querySelector('#dec').addEventListener('click', () => count.textContent = Number(count.textContent) - 1);
console.log("Git Learning");