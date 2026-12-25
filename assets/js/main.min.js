/**
 * YUKA - Yayasan Ukhuwah Kaffah Amanatullah
 * Main JavaScript File
 */

document.addEventListener('DOMContentLoaded', function() {
    // Initialize all components
    initNavbar();
    initCopyToClipboard();
    initSmoothScroll();
    initGalleryLightbox();
    initFormValidation();
    initDaftarIsiAktif();
});

/**
 * Navbar functionality
 */
function initNavbar() {
    const navbar = document.getElementById('navbar');
    const navbarToggle = document.getElementById('navbarToggle');
    const navbarMenu = document.getElementById('navbarMenu');

    // Toggle mobile menu
    if (navbarToggle && navbarMenu) {
        navbarToggle.setAttribute('aria-expanded', 'false');
        navbarToggle.setAttribute('aria-controls', 'navbarMenu');
        const setMenu = function(open) {
            navbarToggle.classList.toggle('active', open);
            navbarMenu.classList.toggle('active', open);
            navbarToggle.setAttribute('aria-expanded', String(open));
        };
        navbarToggle.addEventListener('click', function() {
            setMenu(!navbarMenu.classList.contains('active'));
        });
        document.addEventListener('keydown', function(e) {
            if (e.key === 'Escape' && navbarMenu.classList.contains('active')) {
                setMenu(false);
                navbarToggle.focus();
            }
        });

        // Close menu when clicking on a link
        const navLinks = navbarMenu.querySelectorAll('a');
        navLinks.forEach(link => {
            link.addEventListener('click', function() {
                navbarToggle.classList.remove('active');
                navbarMenu.classList.remove('active');
                navbarToggle.setAttribute('aria-expanded', 'false');
            });
        });
    }

    // Navbar scroll effect
    if (navbar) {
        window.addEventListener('scroll', function() {
            if (window.scrollY > 50) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
        });
    }

    // Set active link based on current page (clean URLs, no .html)
    const path = window.location.pathname.replace(/\/$/, '');
    const currentPage = path.split('/').pop() || '';
    const navLinks = document.querySelectorAll('.navbar-menu a');
    navLinks.forEach(link => {
        const href = (link.getAttribute('href') || '').replace(/\/$/, '').split('/').pop();
        if (href === currentPage || (currentPage === '' && (href === '' || href === '/'))) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });
}

/**
 * Copy to clipboard functionality
 */
function initCopyToClipboard() {
    // Make copyToClipboard available globally
    window.copyToClipboard = function(text) {
        if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(text).then(function() {
                showToast('Nomor rekening berhasil disalin!');
            }).catch(function(err) {
                console.error('Failed to copy:', err);
                fallbackCopyToClipboard(text);
            });
        } else {
            fallbackCopyToClipboard(text);
        }
    };
}

function fallbackCopyToClipboard(text) {
    const textArea = document.createElement('textarea');
    textArea.value = text;
    textArea.style.position = 'fixed';
    textArea.style.left = '-999999px';
    textArea.style.top = '-999999px';
    document.body.appendChild(textArea);
    textArea.focus();
    textArea.select();

    try {
        document.execCommand('copy');
        showToast('Nomor rekening berhasil disalin!');
    } catch (err) {
        console.error('Fallback: Failed to copy', err);
        showToast('Gagal menyalin. Silakan salin manual.');
    }

    document.body.removeChild(textArea);
}

/**
 * Toast notification
 */
function showToast(message, duration = 3000) {
    // Remove existing toast
    const existingToast = document.querySelector('.toast-notification');
    if (existingToast) {
        existingToast.remove();
    }

    // Create toast element
    const toast = document.createElement('div');
    toast.className = 'toast-notification';
    toast.innerHTML = `
        <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor">
            <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"/>
        </svg>
        <span>${message}</span>
    `;

    document.body.appendChild(toast);

    // Remove toast after duration
    setTimeout(function() { toast.remove(); }, duration);
}

/**
 * Smooth scroll for anchor links
 */
function initSmoothScroll() {
    const anchorLinks = document.querySelectorAll('a[href^="#"]');

    anchorLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href === '#') return;

            const target = document.querySelector(href);
            if (target) {
                e.preventDefault();
                const navbarHeight = document.querySelector('.navbar')?.offsetHeight || 0;
                const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - navbarHeight - (this.closest('.toc') ? 24 : 0);

                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

/**
 * Simple gallery lightbox
 */
function initGalleryLightbox() {
    const galleryItems = document.querySelectorAll('.gallery-item');

    if (galleryItems.length === 0) return;

    // Create lightbox element
    const lightbox = document.createElement('div');
    lightbox.className = 'lightbox';
    lightbox.setAttribute('role', 'dialog');
    lightbox.setAttribute('aria-modal', 'true');
    lightbox.setAttribute('aria-label', 'Foto galeri');
    lightbox.innerHTML = `
        <div class="lightbox-content">
            <button class="lightbox-close" aria-label="Tutup">&times;</button>
            <button class="lightbox-prev" aria-label="Foto sebelumnya">&lsaquo;</button>
            <button class="lightbox-next" aria-label="Foto berikutnya">&rsaquo;</button>
            <img alt="">
        </div>
    `;

    document.body.appendChild(lightbox);

    const lightboxImg = lightbox.querySelector('img');
    const closeBtn = lightbox.querySelector('.lightbox-close');
    const prevBtn = lightbox.querySelector('.lightbox-prev');
    const nextBtn = lightbox.querySelector('.lightbox-next');
    let currentIndex = 0;
    const thumbs = Array.from(galleryItems).map(item => item.querySelector('img'));
    let lastFocus = null;
    function show(i) {
        currentIndex = i;
        const img = thumbs[i];
        if (!img) return;
        lightboxImg.src = img.currentSrc || img.src;
        lightboxImg.alt = img.alt || '';
    }

    // Open lightbox (pointer and keyboard)
    galleryItems.forEach((item, index) => {
        if (!thumbs[index]) return;
        if (!item.hasAttribute('tabindex')) item.setAttribute('tabindex', '0');
        item.setAttribute('role', 'button');
        const caption = item.querySelector('.overlay span');
        item.setAttribute('aria-label', 'Perbesar foto: ' + ((caption && caption.textContent.trim()) || thumbs[index].alt || ''));
        const open = function() {
            lastFocus = item;
            show(index);
            lightbox.classList.add('active');
            document.body.style.overflow = 'hidden';
            closeBtn.focus();
        };
        item.addEventListener('click', open);
        item.addEventListener('keydown', function(e) {
            if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(); }
        });
    });

    // Close lightbox
    closeBtn.addEventListener('click', closeLightbox);
    lightbox.addEventListener('click', function(e) {
        if (e.target === lightbox) {
            closeLightbox();
        }
    });

    function closeLightbox() {
        lightbox.classList.remove('active');
        document.body.style.overflow = '';
        if (lastFocus) lastFocus.focus();
    }

    // Navigation
    prevBtn.addEventListener('click', function(e) {
        e.stopPropagation();
        show((currentIndex - 1 + thumbs.length) % thumbs.length);
    });

    nextBtn.addEventListener('click', function(e) {
        e.stopPropagation();
        show((currentIndex + 1) % thumbs.length);
    });

    // Keyboard navigation
    document.addEventListener('keydown', function(e) {
        if (!lightbox.classList.contains('active')) return;

        if (e.key === 'Escape') closeLightbox();
        if (e.key === 'ArrowLeft') prevBtn.click();
        if (e.key === 'ArrowRight') nextBtn.click();
    });
}

/**
 * Form validation
 */
function initFormValidation() {
    const forms = document.querySelectorAll('form[data-validate]');

    forms.forEach(form => {
        form.addEventListener('submit', function(e) {
            e.preventDefault();

            let isValid = true;
            const inputs = form.querySelectorAll('[required]');

            inputs.forEach(input => {
                // Remove previous error
                input.classList.remove('error');
                const errorMsg = input.parentElement.querySelector('.error-message');
                if (errorMsg) errorMsg.remove();

                // Validate
                if (!input.value.trim()) {
                    isValid = false;
                    showFieldError(input, 'Field ini wajib diisi');
                } else if (input.type === 'email' && !isValidEmail(input.value)) {
                    isValid = false;
                    showFieldError(input, 'Format email tidak valid');
                } else if (input.type === 'tel' && !isValidPhone(input.value)) {
                    isValid = false;
                    showFieldError(input, 'Format nomor telepon tidak valid');
                }
            });

            if (isValid) {
                // ponytail: static site has no backend, so the message goes to the
                // foundation's WhatsApp (same number as every other CTA). Add a form
                // backend here if email delivery is ever wanted.
                const field = function(n) { const el = form.elements[n]; return el ? el.value.trim() : ''; };
                const subjectEl = form.elements.subject;
                const subject = subjectEl && subjectEl.selectedIndex > 0 ? subjectEl.options[subjectEl.selectedIndex].text : '';
                const text = 'Assalamualaikum, saya ingin menghubungi YUKA.\n\n'
                    + 'Nama: ' + field('name') + '\n'
                    + 'Email: ' + field('email') + '\n'
                    + (field('phone') ? 'Telepon: ' + field('phone') + '\n' : '')
                    + (subject ? 'Subjek: ' + subject + '\n' : '')
                    + '\n' + field('message');
                const url = 'https://wa.me/' + (form.dataset.wa || '6281229912332') + '?text=' + encodeURIComponent(text);
                const win = window.open(url, '_blank', 'noopener');
                if (!win) window.location.href = url;
                showToast('WhatsApp dibuka dengan pesan Anda. Tekan Kirim di WhatsApp agar pesan sampai ke kami.');
            }
        });
    });
}

function showFieldError(input, message) {
    input.classList.add('error');
    const errorDiv = document.createElement('div');
    errorDiv.className = 'error-message';
    errorDiv.textContent = message;
    errorDiv.style.cssText = 'color: #dc2626; font-size: 0.875rem; margin-top: 4px;';
    input.parentElement.appendChild(errorDiv);
}

function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function isValidPhone(phone) {
    return /^[\d\s\-+()]{10,}$/.test(phone);
}

/**
 * Kartu artikel (.card-image): isi --card-bg dengan gambar yang sama untuk latar blur,
 * dan pakai cover hanya bila rasio gambar dekat 16:10. Dipasang saat gambar selesai
 * dimuat (event load fase capture), jadi lazy-load tetap jalan dan kartu yang
 * ditambahkan belakangan ikut tertangani.
 */
(function () {
    function fitCardImage(img) {
        if (!img || img.tagName !== 'IMG' || !img.naturalWidth) return;
        var box = img.parentElement;
        if (!box || !box.classList || !box.classList.contains('card-image')) return;
        var src = img.currentSrc || img.src;
        if (src) box.style.setProperty('--card-bg', 'url(' + JSON.stringify(src) + ')');
        var ratio = img.naturalWidth / img.naturalHeight;
        box.classList.toggle('is-cover', ratio >= 1.5 && ratio <= 1.72);
    }
    document.addEventListener('load', function (e) { fitCardImage(e.target); }, true);
    function scan() {
        var imgs = document.querySelectorAll('.card-image img');
        for (var i = 0; i < imgs.length; i++) { if (imgs[i].complete) fitCardImage(imgs[i]); }
    }
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', scan); else scan();
})();

/**
 * Daftar isi artikel: tandai bagian yang sedang dibaca (aria-current="true"), wajib di semua artikel
 * (Syauqi 2026-12-25). Gaya tautan aktif ada di style.css.
 */
function initDaftarIsiAktif() {
    const kotak = document.querySelector('.article-content .toc');
    if (!kotak) return;
    const pasangan = [];
    kotak.querySelectorAll('a[href^="#"]').forEach(function(tautan) {
        const judul = document.getElementById(decodeURIComponent(tautan.hash.slice(1)));
        if (judul) pasangan.push({ tautan: tautan, judul: judul });
    });
    if (!pasangan.length) return;

    let raf = 0;
    let aktif = null;
    function tandai() {
        raf = 0;
        const navbar = document.querySelector('.navbar');
        const garis = (navbar ? navbar.offsetHeight : 0) + 60;
        let kini = pasangan[0];
        pasangan.forEach(function(p) {
            if (p.judul.getBoundingClientRect().top <= garis) kini = p;
        });
        if (kini.tautan === aktif) return;
        if (aktif) aktif.removeAttribute('aria-current');
        aktif = kini.tautan;
        aktif.setAttribute('aria-current', 'true');
        // Geser kotak daftar isinya saja, jangan halamannya.
        if (kotak.scrollHeight > kotak.clientHeight + 4 && getComputedStyle(kotak).position === 'sticky') {
            const a = aktif.getBoundingClientRect();
            const w = kotak.getBoundingClientRect();
            if (a.top < w.top + 40 || a.bottom > w.bottom - 40) kotak.scrollTop += a.top - w.top - w.height / 2;
        }
    }
    function jadwalkan() {
        if (!raf) raf = requestAnimationFrame(tandai);
    }
    tandai();
    window.addEventListener('scroll', jadwalkan, { passive: true });
    window.addEventListener('resize', jadwalkan, { passive: true });
}
