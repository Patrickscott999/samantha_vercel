document.querySelectorAll('.resume-list button').forEach(button => {
  button.addEventListener('click', async () => {
    const url = button.parentElement.querySelector('a').href;
    const status = button.nextElementSibling;
    try {
      await navigator.clipboard.writeText(url);
      status.textContent = 'Link copied';
    } catch {
      status.textContent = url;
    }
  });
});
