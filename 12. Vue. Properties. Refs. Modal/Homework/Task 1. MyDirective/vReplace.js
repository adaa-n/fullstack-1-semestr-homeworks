
export default (el, binding) => {
    if (!el._originalText) {
        el._originalText = el.textContent;
    }

    const original = el._originalText;
    const search = binding.value;

    if (!search) {
        el.textContent = original;
        return;
    }

    el.innerHTML = original.split(search).join(`<span>${search}</span>`);
};