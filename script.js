document.addEventListener('DOMContentLoaded', () => {
    const openEnvelopeBtn = document.getElementById('open-envelope');
    const coverScreen = document.getElementById('cover-screen');
    const mainContent = document.getElementById('main-content');
    
    const bgMusic = document.getElementById('bg-music');
    const musicToggleBtn = document.getElementById('music-toggle');
    const musicStatus = document.getElementById('music-status');
    let isPlaying = false;

    // 1. Fungsi Membuka Amplop & Otomatis Memutar Musik
    openEnvelopeBtn.addEventListener('click', () => {
        coverScreen.classList.add('fade-out');
        mainContent.classList.remove('hidden');

        // Putar musik saat undangan dibuka
        bgMusic.play().then(() => {
            isPlaying = true;
            musicStatus.textContent = 'ON';
        }).catch(() => {
            // Jika browser memblokir autoplay, pengguna bisa klik tombol musik manual
            isPlaying = false;
            musicStatus.textContent = 'OFF';
        });
    });

    // 2. Tombol Kontrol Musik On / Off
    musicToggleBtn.addEventListener('click', () => {
        if (isPlaying) {
            bgMusic.pause();
            isPlaying = false;
            musicStatus.textContent = 'OFF';
        } else {
            bgMusic.play();
            isPlaying = true;
            musicStatus.textContent = 'ON';
        }
    });

    // 3. Sistem Database Daftar Tamu & Pesan Ucapan (Local Storage)
    const rsvpForm = document.getElementById('rsvp-form');
    const guestListEl = document.getElementById('guest-list');
    const guestCountEl = document.getElementById('guest-count');

    // Data contoh awal agar tidak terlihat kosong
    const defaultGuests = [
        {
            name: "Kim Minji",
            status: "Hadir",
            message: "Selamat ulang tahun! Sampai ketemu di HYBE Seoul tanggal 21 April nanti ya! 🎉"
        }
    ];

    let guests = JSON.parse(localStorage.getItem('birthday_guests_2027')) || defaultGuests;

    function renderGuests() {
        guestListEl.innerHTML = '';
        guestCountEl.textContent = guests.length;

        guests.forEach(guest => {
            const badgeClass = guest.status === 'Hadir' ? 'badge-hadir' : 'badge-tidak';
            const itemHTML = `
                <div class="guest-item">
                    <div class="guest-item-header">
                        <span class="guest-name">${escapeHTML(guest.name)}</span>
                        <span class="badge ${badgeClass}">${escapeHTML(guest.status)}</span>
                    </div>
                    <p class="guest-msg">${escapeHTML(guest.message)}</p>
                </div>
            `;
            guestListEl.insertAdjacentHTML('beforeend', itemHTML);
        });
    }

    rsvpForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const nameInput = document.getElementById('guest-name').value.trim();
        const statusInput = document.getElementById('guest-status').value;
        const messageInput = document.getElementById('guest-message').value.trim();

        if (!nameInput || !statusInput || !messageInput) return;

        const newGuest = {
            name: nameInput,
            status: statusInput,
            message: messageInput
        };

        guests.unshift(newGuest);
        localStorage.setItem('birthday_guests_2027', JSON.stringify(guests));
        
        renderGuests();
        rsvpForm.reset();
    });

    // Mencegah XSS sederhana pada input pengguna
    function escapeHTML(str) {
        return str.replace(/[&<>'"]/g, tag => ({
            '&': '&amp;',
            '<': '&lt;',
            '>': '&gt;',
            "'": '&#39;',
            '"': '&quot;'
        }[tag]));
    }

    renderGuests();
});

// 4. Fungsi Memperbesar Foto Galeri (Lightbox)
function openModal(element) {
    const modal = document.getElementById('photo-modal');
    const modalImg = document.getElementById('modal-img');
    const imgSrc = element.querySelector('img').src;

    modal.style.display = 'flex';
    modalImg.src = imgSrc;
}

function closeModal() {
    document.getElementById('photo-modal').style.display = 'none';
}