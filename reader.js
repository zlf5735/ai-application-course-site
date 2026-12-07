if (navigator.clipboard?.writeText && window.isSecureContext) {
  for (const block of document.querySelectorAll('.notes pre')) {
    const wrapper = document.createElement('div');
    wrapper.className = 'code-block';
    block.before(wrapper);
    wrapper.append(block);
    const button = document.createElement('button');
    button.className = 'copy';
    button.type = 'button';
    button.textContent = '复制代码';
    wrapper.append(button);
    button.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(block.textContent);
        button.textContent = '已复制';
      } catch {
        button.textContent = '请手动复制';
      }
    });
  }
}
