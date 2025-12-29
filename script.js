// Service Data for Modals
const services = {
    dish: {
        title: "تركيب وصيانة الدش",
        desc: "نقدم خدمة احترافية لتركيب جميع أنواع أطباق الدش (الستالايت) وتوجيهها بدقة عالية باستخدام أحدث الأجهزة لضمان استقبال ممتاز لجميع الأقمار الصناعية.",
        points: [
            "تركيب أطباق الدش بجميع الأحجام",
            "ضبط الإشارة لأعلى جودة ممكنة",
            "تغيير القطع التالفة (LNB)",
            "تمديد الكوابل بجودة عالية",
            "صيانة جميع أعطال الدش"
        ],
        img: "assets/img/hero.png"
    },
    central: {
        title: "تركيب دش مركزي",
        desc: "خدمة تركيب أنظمة الدش المركزي للمباني السكنية، المجمعات، والفنادق. نوفر حلولاً تضمن وصول الإشارة لجميع الشقق بكفاءة عالية ومن طبق واحد.",
        points: [
            "تصميم شبكات الدش المركزي",
            "تركيب السويتشات والموزعات",
            "صيانة دورية للشبكات المركزية",
            "تحديث الأنظمة القديمة",
            "توفير قطع غيار أصلية"
        ],
        img: "assets/img/service_dish_central.png"
    },
    programming: {
        title: "برمجة ريسيفرات",
        desc: "برمجة وتحديث كافة أنواع أجهزة الاستقبال (الريسيفر) وترتيب القنوات حسب رغبة العميل، مع تفعيل كافة الميزات التقنية للجهاز.",
        points: [
            "تحديث السوفتوير لجميع الأجهزة",
            "ترتيب القنوات (عرب، أجانب، رياضة)",
            "فك تشفير القنوات والنظم الحديثة",
            "ضبط إعدادات الإنترنت والـ IPTV",
            "حل مشاكل تعليق الأجهزة"
        ],
        img: "assets/img/service_programming.png"
    },
    cameras: {
        title: "تركيب كاميرات مراقبة",
        desc: "أنظمة أمنية متكاملة لحماية منزلك أو تجارتك. نركب أحدث أنواع الكاميرات (IP, Analog) مع إمكانية المراقبة عبر الجوال من أي مكان.",
        points: [
            "تركيب كاميرات داخلية وخارجية",
            "ربط الكاميرات بالجوال",
            "تركيب أجهزة التسجيل (DVR/NVR)",
            "تمديد أسلاك الكاميرات باحترافية",
            "صيانة وبرمجة أنظمة المراقبة"
        ],
        img: "assets/img/service_security_camera.png"
    },
    screens: {
        title: "تركيب شاشات",
        desc: "تركيب شاشات التلفزيون بجميع أحجامها على الحوائط (عادي، متحرك) مع إخفاء الأسلاك وضمان التوازن المثالي للشاشة.",
        points: [
            "تركيب جميع أنواع الحوامل (ستاند)",
            "تركيب الشاشات العملاقة OLED, QLED",
            "توصل المسرح المنزلي وأنظمة الصوت",
            "إخفاء الأسلاك بطرق جمالية",
            "ضبط إعدادات الشاشة الذكية"
        ],
        img: "assets/img/service_tv_mounting.png"
    },
    maintenance: {
        title: "صيانة إلكترونيات",
        desc: "فريقنا الفني جاهز لإصلاح وصيانة مختلف الأجهزة الإلكترونية والمنزلية بدقة عالية، مع ضمان على القطع والخدمة.",
        points: [
            "إصلاح أعطال اللوحات الإلكترونية",
            "صيانة أجهزة الاستقبال المعطلة",
            "تغيير قطع الغيار التالفة",
            "فحص فني شامل للأجهزة",
            "حل مشاكل التوصيلات والكهرباء"
        ],
        img: "assets/img/service_electronics_repair.png"
    },
    radio: {
        title: "راديو وأجهزة استقبال",
        desc: "بيع وتركيب أحدث أجهزة الراديو الرقمية وأجهزة الاستقبال المتطورة التي تدعم أعلى دقة وضوح وأفضل جودة صوت.",
        points: [
            "أجهزة استقبال 4K متطورة",
            "راديو رقمي عالي الجودة",
            "تحديث دوري للأجهزة",
            "ضمان حقيقي على كافة الأجهزة",
            "إإعدادات صوتية احترافية"
        ],
        img: "assets/img/service_radio_receivers.png"
    }
};

// Functions
function openModal(serviceKey) {
    const service = services[serviceKey];
    if (!service) return;

    const modalTitle = document.getElementById('modalTitle');
    const modalDesc = document.getElementById('modalDesc');
    const pointsList = document.getElementById('modalPoints');
    const modalImg = document.getElementById('modalImg');
    const modal = document.getElementById('serviceModal');

    if (modalTitle) modalTitle.innerText = service.title;
    if (modalDesc) modalDesc.innerText = service.desc;

    if (pointsList) {
        pointsList.innerHTML = '';
        if (service.points) {
            service.points.forEach(point => {
                const li = document.createElement('li');
                li.innerText = point;
                pointsList.appendChild(li);
            });
        }
    }

    if (modalImg) modalImg.style.backgroundImage = `url('${service.img}')`;

    if (modal) {
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
}

function closeModal() {
    const modal = document.getElementById('serviceModal');
    if (modal) modal.classList.remove('active');
    document.body.style.overflow = 'auto';
}

function closeMenu() {
    const sideMenu = document.getElementById('sideMenu');
    if (sideMenu) sideMenu.classList.remove('active');
    document.body.style.overflow = 'auto';
}

function closeLightbox() {
    const lightbox = document.getElementById('lightbox');
    if (lightbox) {
        lightbox.classList.remove('active');
        document.body.style.overflow = 'auto';
    }
}

function openLightbox(src, caption) {
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightboxImg');
    const lightboxCaption = document.getElementById('lightboxCaption');
    if (lightbox && lightboxImg && lightboxCaption) {
        lightboxImg.src = src;
        lightboxCaption.innerText = caption;
        lightbox.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
}

// Event Listeners
document.addEventListener('DOMContentLoaded', () => {
    // Scroll Effects
    window.addEventListener('scroll', () => {
        const header = document.getElementById('header');
        if (header) {
            header.classList.toggle('scrolled', window.scrollY > 50);
        }
    });

    // Mobile Menu
    const hamburger = document.getElementById('hamburger');
    const sideMenu = document.getElementById('sideMenu');
    const closeSideMenuBtn = document.getElementById('closeSideMenu');

    if (hamburger && sideMenu) {
        hamburger.addEventListener('click', () => {
            sideMenu.classList.add('active');
            document.body.style.overflow = 'hidden';
        });

        if (closeSideMenuBtn) closeSideMenuBtn.addEventListener('click', closeMenu);

        sideMenu.addEventListener('click', (e) => {
            if (e.target === sideMenu) closeMenu();
        });
    }

    // Modal Background Click
    const modal = document.getElementById('serviceModal');
    if (modal) {
        modal.addEventListener('click', (e) => {
            if (e.target === modal) closeModal();
        });
    }

    // Lightbox Background Click
    const lightbox = document.getElementById('lightbox');
    if (lightbox) {
        lightbox.addEventListener('click', (e) => {
            if (e.target === lightbox || e.target.classList.contains('lightbox-close')) {
                closeLightbox();
            }
        });
    }

    // Keyboard controls
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            closeMenu();
            closeLightbox();
            closeModal();
        }
    });

    // Form Handling
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', async function (e) {
            e.preventDefault();
            const btn = this.querySelector('button');
            const originalText = btn.innerText;

            btn.innerText = 'جاري الإرسال...';
            btn.disabled = true;

            try {
                const response = await fetch('https://formspree.io/f/mqakpgze', {
                    method: 'POST',
                    body: new FormData(this),
                    headers: { 'Accept': 'application/json' }
                });

                if (response.ok) {
                    alert('شكراً لك! تم إرسال طلبك بنجاح.');
                    this.reset();
                } else {
                    alert('حدث خطأ أثناء الإرسال.');
                }
            } catch (error) {
                alert('فشل الاتصال بالخادم.');
            } finally {
                btn.innerText = originalText;
                btn.disabled = false;
            }
        });
    }

    // Intersection Observer for Animations
    const animateOnScroll = document.querySelectorAll('.service-card, .gallery-item, .why-item, .section-title');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) entry.target.classList.add('visible');
        });
    }, { threshold: 0.1 });

    animateOnScroll.forEach(el => {
        el.classList.add('animate-hidden');
        observer.observe(el);
    });

    // Slider Logic
    const track = document.getElementById('testimonialTrack');
    const dotsContainer = document.getElementById('sliderDots');
    const cards = document.querySelectorAll('.testimonial-card');

    if (track && dotsContainer && cards.length > 0) {
        let currentIndex = 0;

        const getVisibleCards = () => window.innerWidth > 992 ? 3 : (window.innerWidth > 600 ? 2 : 1);

        const updateTrack = () => {
            const cardWidth = cards[0].offsetWidth + 30;
            track.style.transform = `translateX(${currentIndex * cardWidth}px)`;
            const dots = dotsContainer.querySelectorAll('.dot');
            dots.forEach((dot, i) => dot.classList.toggle('active', i === currentIndex));
        };

        const createDots = () => {
            dotsContainer.innerHTML = '';
            const numDots = Math.max(1, cards.length - getVisibleCards() + 1);
            for (let i = 0; i < numDots; i++) {
                const dot = document.createElement('div');
                dot.className = 'dot' + (i === 0 ? ' active' : '');
                dot.onclick = () => { currentIndex = i; updateTrack(); };
                dotsContainer.appendChild(dot);
            }
        };

        createDots();
        window.addEventListener('resize', createDots);
        setInterval(() => {
            const dots = dotsContainer.querySelectorAll('.dot');
            if (dots.length > 0) {
                currentIndex = (currentIndex >= dots.length - 1) ? 0 : currentIndex + 1;
                updateTrack();
            }
        }, 5000);
    }
});

// Global export
window.openModal = openModal;
window.closeModal = closeModal;
window.closeMenu = closeMenu;
window.openLightbox = openLightbox;
window.closeLightbox = closeLightbox;