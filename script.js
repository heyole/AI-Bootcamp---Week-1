const ANNUAL_DISCOUNT = 0.2;
const ANIMATION_MS = 250;

function formatPrice(amount) {
    return amount === 0 ? '$0' : `$${Math.round(amount)}`;
}

function animatePriceUpdate(element, updateFn) {
    element.classList.add('is-updating');

    setTimeout(() => {
        updateFn();
        element.classList.remove('is-updating');
    }, ANIMATION_MS);
}

function updateAllPrices(isAnnual) {
    document.querySelectorAll('.price-amount').forEach((amountEl) => {
        const monthly = Number(amountEl.dataset.monthly);
        const price = isAnnual ? monthly * (1 - ANNUAL_DISCOUNT) : monthly;

        animatePriceUpdate(amountEl, () => {
            amountEl.textContent = formatPrice(price);
        });
    });

    document.querySelectorAll('.price-detail').forEach((detailEl) => {
        animatePriceUpdate(detailEl, () => {
            detailEl.innerHTML = isAnnual
                ? 'USD / month<br>billed annually'
                : 'USD / month<br>billed monthly';
        });
    });
}

document.querySelectorAll('.billing-option').forEach((btn) => {
    btn.addEventListener('click', () => {
        const isAnnual = btn.dataset.period === 'annual';
        if (btn.classList.contains('is-active')) return;

        document.querySelectorAll('.billing-option').forEach((option) => {
            const active = option === btn;
            option.classList.toggle('is-active', active);
            option.setAttribute('aria-pressed', String(active));
        });

        updateAllPrices(isAnnual);
    });
});

document.querySelectorAll('.more-features-btn').forEach((btn) => {
    const list = btn.closest('.features-list');
    const collapsedLabel = btn.textContent.trim();

    btn.addEventListener('click', () => {
        const isExpanded = list.classList.toggle('is-expanded');
        btn.textContent = isExpanded ? 'Show less' : collapsedLabel;
    });
});
