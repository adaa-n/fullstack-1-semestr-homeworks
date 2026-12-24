export default function useLoader(rootElement) {
    let loader = null;

    const setLoading = (isLoading) => {
        if (isLoading) {
            // не добавляем второй loader, если первый уже на странице
            if (loader) {
                return;
            }
            loader = document.createElement('div');
            loader.className = 'loader';
            loader.textContent = 'Загрузка...';
            rootElement.value.appendChild(loader);
        } else if (loader) {
            loader.remove();
            loader = null;
        }
    };

    return {
        setLoading,
    };
}
