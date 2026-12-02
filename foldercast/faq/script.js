document.addEventListener('DOMContentLoaded', () => {
    const container = document.getElementById('faq-container');
    fetch('faq.json')
        .then(response => {
            if (!response.ok) throw new Error('FAQ request failed');
            return response.json();
        })
        .then(data => {
            if (!Array.isArray(data)) throw new Error('Invalid FAQ response');
            const titles = [];
            data.forEach((faq, index) => {
                if (!faq || typeof faq.title !== 'string' || typeof faq.content !== 'string') return;
                const item = document.createElement('section');
                item.className = 'faq-item';
                const title = document.createElement('button');
                title.type = 'button';
                title.className = 'faq-title';
                title.textContent = faq.title;
                title.setAttribute('aria-expanded', 'false');
                title.setAttribute('aria-controls', `faq-answer-${index}`);
                const content = document.createElement('div');
                content.id = `faq-answer-${index}`;
                content.className = 'faq-content';
                content.textContent = faq.content;
                content.hidden = true;
                title.addEventListener('click', () => {
                    content.hidden = !content.hidden;
                    title.setAttribute('aria-expanded', String(!content.hidden));
                });
                title.addEventListener('keydown', event => {
                    // Native buttons already handle OK/Enter, Space, touch and pointer activation.
                    const current = titles.indexOf(title);
                    let target;
                    if (event.key === 'ArrowUp') target = Math.max(0, current - 1);
                    else if (event.key === 'ArrowDown') target = Math.min(titles.length - 1, current + 1);
                    else if (event.key === 'Home') target = 0;
                    else if (event.key === 'End') target = titles.length - 1;
                    else return;
                    event.preventDefault();
                    titles[target].focus();
                    titles[target].scrollIntoView({ block: 'nearest' });
                });
                titles.push(title);
                item.appendChild(title);
                item.appendChild(content);
                container.appendChild(item);
            });
            if (titles.length && (document.activeElement === document.body || document.activeElement === document.documentElement)) {
                titles[0].focus();
            }
        })
        .catch(error => {
            console.error('Error loading FAQ:', error);
            const message = document.createElement('p');
            message.setAttribute('role', 'alert');
            message.textContent = 'The FAQ could not be loaded. Please reload this page to try again.';
            container.appendChild(message);
        });
});
