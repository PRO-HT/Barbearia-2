
    // Filtros
    document.querySelectorAll('.f-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.f-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
        });
    });

    // Wishlist
    document.querySelectorAll('.prod-wish').forEach(btn => {
        btn.addEventListener('click', () => {
            const active = btn.classList.toggle('active');
            btn.textContent = active ? '♥' : '♡';
        });
    });

    // Carrinho
    let cart = 0;
    document.querySelectorAll('.btn-add').forEach(btn => {
        btn.addEventListener('click', () => {
            cart++;
            document.getElementById('cart-count').textContent = cart;
            const orig = btn.textContent;
            btn.textContent = '✓ Adicionado';
            btn.style.background = 'var(--gold)';
            btn.style.borderColor = 'var(--gold)';
            btn.style.color = '#000';
            setTimeout(() => {
                btn.textContent = orig;
                btn.style.background = '';
                btn.style.borderColor = '';
                btn.style.color = '';
            }, 1600);
        });
    });

    // Scroll reveal
    const obs = new IntersectionObserver(entries => {
        entries.forEach(e => {
            if(e.isIntersecting) {
                e.target.style.opacity = '1';
                e.target.style.transform = 'translateY(0)';
            }
        });
    }, { threshold: 0.08 });

    document.querySelectorAll('.prod-card, .cat-card, .review-card, .feat-item').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(28px)';
        el.style.transition = 'opacity .55s ease, transform .55s ease, border-color .3s';
        obs.observe(el);
    });
