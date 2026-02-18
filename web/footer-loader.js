document.addEventListener('DOMContentLoaded', async () => {
    const footerContainer = document.getElementById('footer-fragment');
    if (!footerContainer) return;

    try {
        const response = await fetch('footer.html');
        if (!response.ok) {
            throw new Error(`No se pudo cargar footer.html (${response.status})`);
        }

        const footerHtml = await response.text();
        footerContainer.outerHTML = footerHtml;
    } catch (error) {
        console.error('Error cargando el footer compartido:', error);
    }
});
