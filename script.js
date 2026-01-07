const contactForm = document.getElementById('contact-form');

contactForm.addEventListener('submit', function(e) {
    e.preventDefault(); 

    const formData = {
        nama: document.getElementById('name').value,
        email: document.getElementById('email').value,
        subjek: document.getElementById('subject').value,
        pesan: document.getElementById('message').value
    };

    
    fetch('https://api.contoh-anda.com/send-message', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
    })
    .then(response => {
        if (response.ok) {
            alert('Pesan berhasil dikirim!');
            contactForm.reset(); 
        } else {
            alert('Gagal mengirim pesan.');
        }
    })
    .catch(error => {
        console.error('Error:', error);
        alert('Terjadi kesalahan koneksi.');
    });
});