// --- 1. Custom Mouse Cursor (Enabled on Touch for Mobile as requested) ---
const dot = document.getElementById('cursorDot');
const outline = document.getElementById('cursorOutline');

// Only activate if screen is wider than mobile and supports hover (not touch)
// To ensure it doesn't break mobile scroll, we fall back to native on small screens
if (dot && outline && window.matchMedia("(min-width: 768px)").matches) {
    const moveCursor = (posX, posY) => {
        dot.style.left = `${posX}px`;
        dot.style.top = `${posY}px`;
        outline.animate({
            left: `${posX}px`,
            top: `${posY}px`
        }, { duration: 150, fill: "forwards" });
    };

    // Desktop Mouse Move
    window.addEventListener('mousemove', (e) => moveCursor(e.clientX, e.clientY));
    
    // Mobile Touch Move (Tracks Finger)
    window.addEventListener('touchmove', (e) => {
        moveCursor(e.touches[0].clientX, e.touches[0].clientY);
    });

    const interactiveElements = document.querySelectorAll('a, button, input, textarea, select, .interactive-card, .team-card, .amazing-shimmer-btn, .giant-footer-heading');
    interactiveElements.forEach((element) => {
        element.addEventListener('mouseenter', () => document.body.classList.add('cursor-hovering'));
        element.addEventListener('mouseleave', () => document.body.classList.remove('cursor-hovering'));
    });
}

// --- 2. Mobile Hamburger Menu Toggle ---
const menuBtn = document.getElementById('menuBtn');
const navLinks = document.getElementById('navLinks');

if (menuBtn && navLinks) {
    menuBtn.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        const icon = menuBtn.querySelector('i');
        if (navLinks.classList.contains('active')) {
            icon.classList.remove('fa-bars');
            icon.classList.add('fa-times');
        } else {
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
        }
    });

    // Close menu when a link is clicked
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
            const icon = menuBtn.querySelector('i');
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
        });
    });
}

// --- 3. Scroll Reveal Animation ---
const revealElements = document.querySelectorAll('.reveal');
const revealOnScroll = () => {
    const windowHeight = window.innerHeight;
    const elementVisible = 100;

    revealElements.forEach((el) => {
        const elementTop = el.getBoundingClientRect().top;
        if (elementTop < windowHeight - elementVisible) {
            el.classList.add('active');
        }
    });
};
window.addEventListener('scroll', revealOnScroll);
revealOnScroll(); 

// --- 4. Multi-City Meteorological Integration & Hydration Calculator ---
async function fetchMultiCityWeather() {
    const cities = [
        { name: "Quetta", lat: 30.1798, lon: 67.0077 },
        { name: "Karachi", lat: 24.8607, lon: 67.0011 },
        { name: "Lahore", lat: 31.5204, lon: 74.3587 },
        { name: "Islamabad", lat: 33.6844, lon: 73.0479 }
    ];

    const gridDiv = document.getElementById('cityWeatherGrid');
    gridDiv.innerHTML = ''; 

    for (const city of cities) {
        const apiUrl = `https://api.open-meteo.com/v1/forecast?latitude=${city.lat}&longitude=${city.lon}&current=temperature_2m,relative_humidity_2m,wind_speed_10m&timezone=auto`;

        try {
            const response = await fetch(apiUrl);
            const data = await response.json();
            
            if (data && data.current) {
                const temp = data.current.temperature_2m;
                const humidity = data.current.relative_humidity_2m;
                const wind = data.current.wind_speed_10m;

                let hydroBadge = '';
                let recommendedIntake = '';

                if (temp > 32 || humidity < 25) {
                    hydroBadge = `<div class="hydro-badge hydro-warning"><i class="fas fa-exclamation-triangle"></i> HIGH INTAKE</div>`;
                    recommendedIntake = `<strong style="color:var(--text-main); font-size:1.1rem;">3.5 - 4.0 Liters</strong>`;
                } else {
                    hydroBadge = `<div class="hydro-badge hydro-optimal"><i class="fas fa-check-circle"></i> OPTIMAL BASELINE</div>`;
                    recommendedIntake = `<strong style="color:var(--text-main); font-size:1.1rem;">2.5 - 3.0 Liters</strong>`;
                }

                const cardHTML = `
                    <div class="city-card glass-panel interactive-card" style="padding: 1.5rem;">
                        <div class="city-name">${city.name}</div>
                        <div class="city-stat-row">
                            <span style="color: var(--text-muted);">Temp</span>
                            <strong style="color: var(--text-main);">${temp}°C</strong>
                        </div>
                        <div class="city-stat-row">
                            <span style="color: var(--text-muted);">Humidity</span>
                            <strong style="color: var(--text-main);">${humidity}%</strong>
                        </div>
                        <div class="city-stat-row">
                            <span style="color: var(--text-muted);">Wind</span>
                            <strong style="color: var(--text-main);">${wind} km/h</strong>
                        </div>
                        ${hydroBadge}
                        <div class="hydro-recommendation mt-1" style="font-size: 0.9rem; color: var(--text-muted);">
                            Required Intake Today:<br>${recommendedIntake}
                        </div>
                    </div>
                `;
                gridDiv.innerHTML += cardHTML;
            }
        } catch (error) {
            console.error(`Error fetching weather for ${city.name}:`, error);
        }
    }
}
fetchMultiCityWeather();

// --- 5. Water Quality Analyzer Tool ---
function checkPH() {
    const phInput = document.getElementById('phInput').value;
    const resultDiv = document.getElementById('phResult');
    
    resultDiv.classList.remove('ph-alert-warning', 'ph-alert-optimal');

    if (!phInput) {
        resultDiv.innerHTML = 'Please enter a valid pH value.';
        resultDiv.style.borderColor = "#EF4444"; 
        resultDiv.style.color = "#EF4444";
        return;
    }

    const ph = parseFloat(phInput);

    if (ph < 0 || ph > 14) {
        resultDiv.innerHTML = 'Error: pH scale ranges from 0 to 14.';
        resultDiv.style.borderColor = "#EF4444";
        resultDiv.style.color = "#EF4444";
    } else if (ph < 6.5) {
        resultDiv.innerHTML = `<strong>Result: pH ${ph}</strong> - Water is acidic. Prolonged consumption is not recommended.`;
        resultDiv.classList.add('ph-alert-warning'); 
        resultDiv.style.borderColor = ""; 
        resultDiv.style.color = "";
    } else if (ph >= 6.5 && ph <= 8.5) {
        resultDiv.innerHTML = `<strong>Result: pH ${ph}</strong> - Optimal purity. Falls strictly within EPA safety guidelines.`;
        resultDiv.classList.add('ph-alert-optimal'); 
        resultDiv.style.borderColor = "";
        resultDiv.style.color = "";
    } else {
        resultDiv.innerHTML = `<strong>Result: pH ${ph}</strong> - Water is highly alkaline (hard water detected).`;
        resultDiv.classList.add('ph-alert-warning');
        resultDiv.style.borderColor = "";
        resultDiv.style.color = "";
    }
}

// --- 6. Integrated Footer Contact Form (WhatsApp Lead Generator) ---
const footerContactForm = document.getElementById('footerContactForm');
if(footerContactForm) {
    footerContactForm.addEventListener('submit', (e) => {
        e.preventDefault(); 
        
        const name = document.getElementById('fcName').value;
        const company = document.getElementById('fcCompany').value || "N/A";
        const phone = document.getElementById('fcPhone').value;
        const service = document.getElementById('fcService').value;
        const bottleSize = document.getElementById('fcBottleSize').value;
        const quantity = document.getElementById('fcQuantity').value || "Not specified";
        const messageInput = document.getElementById('fcMessage').value;
        
        const phoneNumber = "923218073621"; 

        const message = `*Aab-e-Chiltan Direct Request*%0A%0A*Name:* ${name}%0A*Company:* ${company}%0A*Contact:* ${phone}%0A%0A*--- Order Details ---*%0A*Service:* ${service}%0A*Bottle Size:* ${bottleSize}%0A*Est. Quantity:* ${quantity}%0A%0A*Additional Details:* ${messageInput ? messageInput : 'None'}%0A%0AHello, I would like to request a quote based on the details above.`;

        const whatsappURL = `https://wa.me/${phoneNumber}?text=${message}`;
        window.open(whatsappURL, '_blank'); 
        footerContactForm.reset(); 
    });
}