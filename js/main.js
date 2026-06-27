/* ==============================================
   DOM READY
   ============================================== */
document.addEventListener('DOMContentLoaded', function () {

    /* ==========================================
       MOBILE NAVIGATION
       ========================================== */
    var navToggle = document.getElementById('navToggle');
    var navMenu = document.getElementById('navMenu');
    var navClose = document.getElementById('navClose');

    if (navToggle && navMenu) {

        // Create overlay element
        var overlay = document.createElement('div');
        overlay.className = 'nav-overlay';
        overlay.id = 'navOverlay';
        document.body.appendChild(overlay);

        // Open menu
        navToggle.addEventListener('click', function () {
            navMenu.classList.add('active');
            overlay.classList.add('active');
            document.body.style.overflow = 'hidden';
        });

        // Close menu function
        function closeMenu() {
            navMenu.classList.remove('active');
            overlay.classList.remove('active');
            document.body.style.overflow = '';
        }

        // Close via back button
        if (navClose) {
            navClose.addEventListener('click', closeMenu);
        }

        // Close via overlay
        overlay.addEventListener('click', closeMenu);

        // Close when clicking nav links
        var navLinks = navMenu.querySelectorAll('.nav-link');
        navLinks.forEach(function (link) {
            link.addEventListener('click', closeMenu);
        });
    }


    /* ==========================================
       BACK TO TOP BUTTON
       ========================================== */
    var backToTop = document.getElementById('backToTop');

    if (backToTop) {
        window.addEventListener('scroll', function () {
            if (window.scrollY > 400) {
                backToTop.classList.add('visible');
            } else {
                backToTop.classList.remove('visible');
            }
        });
    }


    /* ==========================================
       PRODUCT IMAGE GALLERY (product1.html)
       ========================================== */
    var galleryMain = document.getElementById('galleryMain');
    var thumbs = document.querySelectorAll('.thumb');

    if (galleryMain && thumbs.length > 0) {
        thumbs.forEach(function (thumb) {
            thumb.addEventListener('click', function () {
                var newSrc = this.getAttribute('data-src');
                galleryMain.src = newSrc;

                // Update active thumb
                thumbs.forEach(function (t) {
                    t.classList.remove('active');
                });
                this.classList.add('active');
            });
        });
    }


    /* ==========================================
       QUANTITY SELECTORS
       ========================================== */
    document.addEventListener('click', function (e) {

        // Plus button
        if (e.target.classList.contains('qty-plus') || e.target.closest('.qty-plus')) {
            var btn = e.target.classList.contains('qty-plus') ? e.target : e.target.closest('.qty-plus');
            var input = btn.parentElement.querySelector('.qty-input');
            if (input) {
                var max = parseInt(input.getAttribute('max')) || 99;
                var val = parseInt(input.value) || 1;
                if (val < max) {
                    input.value = val + 1;
                }
            }
        }

        // Minus button
        if (e.target.classList.contains('qty-minus') || e.target.closest('.qty-minus')) {
            var btn = e.target.classList.contains('qty-minus') ? e.target : e.target.closest('.qty-minus');
            var input = btn.parentElement.querySelector('.qty-input');
            if (input) {
                var min = parseInt(input.getAttribute('min')) || 1;
                var val = parseInt(input.value) || 1;
                if (val > min) {
                    input.value = val - 1;
                }
            }
        }
    });


    /* ==========================================
       WISHLIST BUTTON TOGGLE
       ========================================== */
    document.addEventListener('click', function (e) {
        if (e.target.classList.contains('wishlist-btn')) {
            e.preventDefault();
            e.stopPropagation();

            if (e.target.innerHTML.trim() === '&#9825;' || e.target.innerHTML.trim() === '\u2661') {
                e.target.innerHTML = '&#9829;';
                e.target.style.color = '#e74c3c';
                e.target.style.background = '#fee';
            } else {
                e.target.innerHTML = '&#9825;';
                e.target.style.color = '';
                e.target.style.background = '';
            }
        }
    });


    /* ==========================================
       ADD TO CART FEEDBACK
       ========================================== */
    var addToCartBtn = document.getElementById('addToCartBtn');

    if (addToCartBtn) {
        addToCartBtn.addEventListener('click', function () {
            var original = this.textContent;
            this.textContent = 'Added to Cart!';
            this.style.background = '#27ae60';
            this.disabled = true;

            var btn = this;
            setTimeout(function () {
                btn.textContent = original;
                btn.style.background = '';
                btn.disabled = false;
            }, 2000);
        });
    }


    /* ==========================================
       REMOVE CART ITEM
       ========================================== */
    var removeBtns = document.querySelectorAll('.remove-btn');

    removeBtns.forEach(function (btn) {
        btn.addEventListener('click', function () {
            var row = this.closest('.cart-row');
            if (row) {
                row.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
                row.style.opacity = '0';
                row.style.transform = 'translateX(-20px)';
                setTimeout(function () {
                    row.remove();
                }, 300);
            }
        });
    });


    /* ==========================================
       SMOOTH SCROLL FOR ALL ANCHOR LINKS
       ========================================== */
    var anchors = document.querySelectorAll('a[href^="#"]');

    anchors.forEach(function (anchor) {
        anchor.addEventListener('click', function (e) {
            var href = this.getAttribute('href');
            if (href === '#' || href === '') return;

            var target = document.querySelector(href);
            if (target) {
                e.preventDefault();
                var offset = 80;
                var top = target.getBoundingClientRect().top + window.scrollY - offset;

                window.scrollTo({
                    top: top,
                    behavior: 'smooth'
                });
            }
        });
    });


    /* ==========================================
       PRODUCT CARD HOVER ON MOBILE (touch)
       ========================================== */
    var productCards = document.querySelectorAll('.product-card');

    productCards.forEach(function (card) {
        card.addEventListener('touchstart', function () {
            // Remove active from all other cards
            productCards.forEach(function (c) {
                if (c !== card) {
                    c.classList.remove('touch-hover');
                }
            });
            this.classList.toggle('touch-hover');
        });
    });


    /* ==========================================
       ACTION BUTTONS - PREVENT LINK NAVIGATION
       ========================================== */
    var actionBtns = document.querySelectorAll('.action-btn');

    actionBtns.forEach(function (btn) {
        btn.addEventListener('click', function (e) {
            e.preventDefault();
            e.stopPropagation();
        });
    });

});



/* ==========================================
    FAQ ACCORDION (Contact Page)
    ========================================== */
var faqQuestions = document.querySelectorAll('.faq-question');

faqQuestions.forEach(function (question) {
    question.addEventListener('click', function () {
        var parent = this.parentElement;
        var isOpen = parent.classList.contains('open');

        // Close all FAQ items first
        document.querySelectorAll('.faq-item').forEach(function (item) {
            item.classList.remove('open');
        });

        // Toggle the clicked one
        if (!isOpen) {
            parent.classList.add('open');
        }
    });

    // Keyboard accessibility
    question.addEventListener('keypress', function (e) {
        if (e.key === 'Enter') {
            this.click();
        }
    });
});


/* ==========================================
    PASSWORD TOGGLE (Account Page)
    ========================================== */
var loginToggle = document.getElementById('loginToggle');
var loginPassword = document.getElementById('loginPassword');

if (loginToggle && loginPassword) {
    loginToggle.addEventListener('click', function () {
        if (loginPassword.type === 'password') {
            loginPassword.type = 'text';
            this.innerHTML = '&#9673;';
        } else {
            loginPassword.type = 'password';
            this.innerHTML = '&#9737;';
        }
    });
}

var regToggle = document.getElementById('regToggle');
var regPassword = document.getElementById('regPassword');

if (regToggle && regPassword) {
    regToggle.addEventListener('click', function () {
        if (regPassword.type === 'password') {
            regPassword.type = 'text';
            this.innerHTML = '&#9673;';
        } else {
            regPassword.type = 'password';
            this.innerHTML = '&#9737;';
        }
    });
}


/* ==========================================
    LOGIN FORM SUBMIT (Account Page)
    ========================================== */
var loginForm = document.getElementById('loginForm');

if (loginForm) {
    loginForm.addEventListener('submit', function (e) {
        e.preventDefault();
        var btn = document.getElementById('loginBtn');
        var original = btn.innerHTML;

        btn.innerHTML = 'Signing In...';
        btn.disabled = true;
        btn.style.opacity = '0.7';

        setTimeout(function () {
            btn.innerHTML = '&#10003; Welcome Back!';
            btn.style.background = '#27ae60';
            btn.style.opacity = '1';

            setTimeout(function () {
                btn.innerHTML = original;
                btn.style.background = '';
                btn.disabled = false;
                loginForm.reset();
            }, 2000);
        }, 1500);
    });
}


/* ==========================================
    REGISTER FORM SUBMIT (Account Page)
    ========================================== */
var registerForm = document.getElementById('registerForm');

if (registerForm) {
    registerForm.addEventListener('submit', function (e) {
        e.preventDefault();

        var password = document.getElementById('regPassword').value;
        var confirm = document.getElementById('regConfirm').value;

        if (password !== confirm) {
            var confirmInput = document.getElementById('regConfirm');
            confirmInput.style.borderColor = '#e74c3c';
            confirmInput.focus();

            // Reset border after 3 seconds
            setTimeout(function () {
                confirmInput.style.borderColor = '';
            }, 3000);
            return;
        }

        var btn = document.getElementById('registerBtn');
        var original = btn.innerHTML;

        btn.innerHTML = 'Creating Account...';
        btn.disabled = true;
        btn.style.opacity = '0.7';

        setTimeout(function () {
            btn.innerHTML = '&#10003; Account Created!';
            btn.style.background = '#27ae60';
            btn.style.opacity = '1';

            setTimeout(function () {
                btn.innerHTML = original;
                btn.style.background = '';
                btn.disabled = false;
                registerForm.reset();
            }, 2000);
        }, 1500);
    });
}


/* ==========================================
    CONTACT FORM SUBMIT (Contact Page)
    ========================================== */
var contactForm = document.getElementById('contactForm');

if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
        e.preventDefault();
        var btn = document.getElementById('contactSubmitBtn');
        var original = btn.innerHTML;

        btn.innerHTML = 'Sending...';
        btn.disabled = true;
        btn.style.opacity = '0.7';

        setTimeout(function () {
            btn.innerHTML = '&#10003; Message Sent!';
            btn.style.background = '#27ae60';
            btn.style.opacity = '1';

            setTimeout(function () {
                btn.innerHTML = original;
                btn.style.background = '';
                btn.disabled = false;
                contactForm.reset();
            }, 2500);
        }, 1500);
    });
}