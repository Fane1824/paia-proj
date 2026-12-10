const policies = {
  weighted: { depths: [3, 3, 6, 7, 7, 7, 4, 3], effect: '3.6% lower latency' },
  uniform: { depths: Array(8).fill(5), effect: '5.2% higher latency' },
  complete: { depths: Array(8).fill(7), effect: 'Baseline latency' }
};

const controls = document.querySelector('.controls');
const columns = document.querySelectorAll('#columns > div');
const buttons = controls.querySelectorAll('button');

for (const button of buttons) {
  button.addEventListener('click', () => {
    const { depths, effect } = policies[button.dataset.policy];
    for (const item of buttons) item.setAttribute('aria-pressed', String(item === button));
    depths.forEach((depth, index) => {
      columns[index].style.setProperty('--d', depth);
      columns[index].querySelector('b').textContent = depth;
    });
    const rows = 3 * depths.reduce((sum, depth) => sum + depth, 0);
    document.querySelector('#rows').textContent = rows + ' draft rows';
    document.querySelector('#effect').textContent = effect;
    document.querySelector('#depth-text').textContent =
      button.textContent + ' depths from positions zero to seven are ' + depths.join(', ') + '.';
  });
}
controls.hidden = false;
