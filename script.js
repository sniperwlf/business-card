document.addEventListener('DOMContentLoaded', () => {
    const saveContactBtn = document.getElementById('save-contact');

    // Contact Details
    const contact = {
        name: "Pedro Alfonso Pacheco Garcia",
        title: "Ingeniero en Sistemas Computacionales",
        phone: "+529517499165",
        email: "", // User didn't provide email
        url: window.location.href,
        services: "Custom Apps, Programming, OS Install, Custom PC, Graphic Design, Web, Maintenance, Networking"
    };

    // vCard Generation
    function generateVCard() {
        const vcard = `BEGIN:VCARD
VERSION:3.0
FN:${contact.name}
TEL;TYPE=CELL:${contact.phone}
URL:${contact.url}
NOTE:Servicios: ${contact.services}
END:VCARD`;

        const blob = new Blob([vcard], { type: 'text/vcard' });
        const url = window.URL.createObjectURL(blob);
        const newLink = document.createElement('a');
        newLink.download = `${contact.name.replace(/\s+/g, '_')}.vcf`;
        newLink.href = url;
        newLink.click();
        window.URL.revokeObjectURL(url);
    }

    saveContactBtn.addEventListener('click', () => {
        generateVCard();
    });

    // Reveal animations on scroll
    const observerOptions = {
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    document.querySelectorAll('.service-card').forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = `all 0.6s ease ${index * 0.1}s`;
        observer.observe(card);
    });
});
