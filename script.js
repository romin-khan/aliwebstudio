const CONTACT_CONFIG = {
  whatsappNumber: '7710912545',
  emailAddress: 'rominkhan471@gmail.com',
  whatsappMessage:
    "Hi Ali, I visited your website and I'm interested in getting a website for my business. I'd like to discuss my requirements.",
  emailSubject: 'Website Development Enquiry',
  emailBody: `Hi Ali,

I came across your website and I'm interested in getting a website for my business.

Business Name:
Business Type:
Contact Number:

Thank you.`
};

const buildWhatsAppLink = () => {
  const whatsappUrl = new URL(`https://wa.me/${CONTACT_CONFIG.whatsappNumber}`);
  whatsappUrl.searchParams.set('text', CONTACT_CONFIG.whatsappMessage);
  return whatsappUrl.toString();
};

const buildEmailLink = () => {
  const subject = encodeURIComponent(CONTACT_CONFIG.emailSubject);
  const body = encodeURIComponent(CONTACT_CONFIG.emailBody);
  return `mailto:${CONTACT_CONFIG.emailAddress}?subject=${subject}&body=${body}`;
};

const navToggle = document.querySelector('.nav-toggle');
const navMenu = document.querySelector('.nav-menu');

if (navToggle && navMenu) {
  navToggle.addEventListener('click', () => {
    const isOpen = navMenu.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', String(isOpen));
  });

  navMenu.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      navMenu.classList.remove('open');
      navToggle.setAttribute('aria-expanded', 'false');
    });
  });
}

const whatsappLinks = document.querySelectorAll('[data-contact="whatsapp"]');
whatsappLinks.forEach((link) => {
  link.href = buildWhatsAppLink();
});

const emailLinks = document.querySelectorAll('[data-contact="email"]');
emailLinks.forEach((link) => {
  link.href = buildEmailLink();
});

const faqItems = document.querySelectorAll('.faq-item');

faqItems.forEach((item) => {
  const btn = item.querySelector('.faq-question');
  if (!btn) return;

  btn.addEventListener('click', () => {
    const isActive = item.classList.contains('active');
    faqItems.forEach((faq) => faq.classList.remove('active'));
    if (!isActive) {
      item.classList.add('active');
    }
  });
});

const revealItems = document.querySelectorAll('.reveal');

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  },
  { threshold: 0.27 }
);

revealItems.forEach((item) => {
  revealObserver.observe(item);
});

const yearNode = document.getElementById('year');
if (yearNode) {
  yearNode.textContent = new Date().getFullYear();
}
