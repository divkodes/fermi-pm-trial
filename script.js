// ===== Scroll Animations =====
const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
        if (entry.isIntersecting) {
            setTimeout(() => entry.target.classList.add('visible'), i * 80);
        }
    });
}, { threshold: 0.1 });

document.querySelectorAll('[data-animate], .obs-item, .rc-card, .innovation-card, .scenario-card, .alt-card, .break-item, .test-card, .metric-period, .north-star, .assumptions-box, .works-well-box, .comparison-table-wrap').forEach(el => {
    observer.observe(el);
});

// ===== Carousel =====
const track = document.querySelector('.carousel-track');
const slides = document.querySelectorAll('.carousel-slide');
const dotsContainer = document.getElementById('carouselDots');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
let currentSlide = 0;

// Create dots
slides.forEach((_, i) => {
    const dot = document.createElement('div');
    dot.className = `dot ${i === 0 ? 'active' : ''}`;
    dot.addEventListener('click', () => goToSlide(i));
    dotsContainer.appendChild(dot);
});

function goToSlide(n) {
    currentSlide = n;
    track.style.transform = `translateX(-${n * 100}%)`;
    document.querySelectorAll('.carousel-dots .dot').forEach((d, i) => {
        d.classList.toggle('active', i === n);
    });
}

prevBtn.addEventListener('click', () => goToSlide(Math.max(0, currentSlide - 1)));
nextBtn.addEventListener('click', () => goToSlide(Math.min(slides.length - 1, currentSlide + 1)));

// ===== Prototype =====
const protoScreen = document.getElementById('prototypeScreen');
const protoSteps = document.querySelectorAll('.proto-step');
let protoStep = 0;
let autoplayTimer = null;
let userInteracted = false;

const screens = [
    // 0: Login
    () => `
        <div class="proto-screen proto-login active">
            <div class="fermi-logo">fermi</div>
            <p style="color: var(--gray-500); font-size: 0.88rem; margin-bottom: 2rem;">Your AI tutor for STEM</p>
            <div class="google-btn" onclick="protoAdvance()">
                <div class="google-icon"></div>
                Sign in with Google
            </div>
        </div>
    `,
    // 1: Syllabus
    () => `
        <div class="proto-screen proto-onboarding active">
            <div class="proto-avatar"></div>
            <p class="proto-message">Hey! What exam or syllabus are you preparing for?</p>
            <div class="proto-pills">
                <div class="proto-pill" onclick="selectPill(this)">JEE</div>
                <div class="proto-pill" onclick="selectPill(this)">CBSE / NCERT</div>
                <div class="proto-pill" onclick="selectPill(this)">AP</div>
                <div class="proto-pill" onclick="selectPill(this)">IB</div>
                <div class="proto-pill" onclick="selectPill(this)">Other</div>
            </div>
        </div>
    `,
    // 2: Subject
    () => `
        <div class="proto-screen proto-onboarding active">
            <div class="proto-avatar"></div>
            <p class="proto-message">JEE prep, awesome! Which subject should we tackle?</p>
            <div class="proto-pills">
                <div class="proto-pill" onclick="selectPill(this)">Chemistry</div>
                <div class="proto-pill" onclick="selectPill(this)">Physics</div>
                <div class="proto-pill" onclick="selectPill(this)">Mathematics</div>
            </div>
        </div>
    `,
    // 3: Topic search
    () => `
        <div class="proto-screen proto-onboarding active">
            <div class="proto-avatar"></div>
            <p class="proto-message">What topic in JEE Chemistry should we work on?</p>
            <div class="proto-search-wrap">
                <input type="text" class="proto-search" id="protoSearchInput" placeholder="Type to search topics..." oninput="handleSearch(this.value)">
                <div class="proto-autocomplete" id="protoAutocomplete">
                    <div class="proto-ac-item" onclick="selectTopic(this)">Alcohols, Phenols & Ethers</div>
                    <div class="proto-ac-item" onclick="selectTopic(this)">Aldehydes & Ketones</div>
                    <div class="proto-ac-item" onclick="selectTopic(this)">Alkyl Halides</div>
                </div>
            </div>
            <button class="proto-pick-btn" onclick="protoAdvance()">Pick a great problem for me!</button>
        </div>
    `,
    // 4: Canvas
    () => `
        <div class="proto-screen proto-canvas active">
            <div class="proto-canvas-header">
                <span>&larr; Back</span>
                <span>Time: 00:00:12</span>
                <span>&#9744; Mark as Done</span>
            </div>
            <div class="proto-question">
                <strong>Question</strong>
                Which among the following has maximum boiling point?<br>
                <small>A: CH&#8323;-CH&#8322;-(CH&#8322;)&#8322;-CH&#8322;OH &nbsp;&nbsp; B: CH&#8323;-CH&#8322;-CH&#8322;-CH-CH&#8323;<br>
                C: CH&#8323;-CH&#8322;-CH-CH&#8322;-CH&#8323; (OH) &nbsp;&nbsp; D: CH&#8323;-C-CH&#8322;-CH&#8323; (OH, OH)</small>
            </div>
            <div class="proto-answer-zone">
                Your answer:
                <div class="proto-ans-btn" onclick="selectAnswer(this, 'A')">A</div>
                <div class="proto-ans-btn" onclick="selectAnswer(this, 'B')">B</div>
                <div class="proto-ans-btn" onclick="selectAnswer(this, 'C')">C</div>
                <div class="proto-ans-btn" onclick="selectAnswer(this, 'D')">D</div>
            </div>
            <div class="proto-canvas-body">
                <div class="proto-chat-side" id="protoChatPanel">
                    <div style="font-size: 0.65rem; color: var(--gray-400); margin-bottom: 0.5rem;">AI Tutor</div>
                </div>
                <div class="proto-canvas-grid">
                    <div class="proto-canvas-prompt" id="canvasPrompt">Show your thinking...</div>
                    <div class="proto-handwriting" id="handwriting1">
                        <span class="proto-error-highlight" id="errorHL">H Bonding in Alkanes</span>
                    </div>
                    <div class="proto-handwriting" id="handwriting2" style="margin-top: 0.75rem;">
                        Branching &prop; 1/BP
                    </div>
                    <div class="proto-handwriting" id="handwriting3" style="margin-top: 0.75rem;">
                        Chain Length &prop; BP
                    </div>
                </div>
            </div>
            <div class="proto-canvas-nav">
                <button class="proto-nav-btn">&larr; Back</button>
                <button class="proto-nav-btn">Skip Question</button>
                <button class="proto-nav-btn">Next &rarr;</button>
            </div>
        </div>
    `,
    // 5: Result
    () => `
        <div class="proto-screen proto-result active">
            <div class="result-icon">&#x2705;</div>
            <div class="result-title">Nice work!</div>
            <div class="result-subtitle">You just experienced guided reasoning. What's next?</div>
            <div class="result-flows">
                <div class="result-flow-btn">
                    <strong>Homework Assist</strong>
                    <span style="font-size: 0.8rem; color: var(--gray-500);">Get help with tonight's homework</span>
                </div>
                <div class="result-flow-btn">
                    <strong>Practice</strong>
                    <span style="font-size: 0.8rem; color: var(--gray-500);">Problems picked for your level</span>
                </div>
                <div class="result-flow-btn">
                    <strong>Revise</strong>
                    <span style="font-size: 0.8rem; color: var(--gray-500);">Review what you've learned</span>
                </div>
            </div>
        </div>
    `
];

function renderProtoScreen(step) {
    protoScreen.innerHTML = screens[step]();
    protoSteps.forEach((s, i) => {
        s.classList.remove('active', 'done');
        if (i < step) s.classList.add('done');
        if (i === step) s.classList.add('active');
    });
    protoStep = step;

    // Canvas auto-play sequence
    if (step === 4 && !userInteracted) {
        runCanvasAutoplay();
    }
}

function protoAdvance() {
    if (protoStep < screens.length - 1) {
        renderProtoScreen(protoStep + 1);
    }
}

function selectPill(el) {
    el.parentElement.querySelectorAll('.proto-pill').forEach(p => p.classList.remove('selected'));
    el.classList.add('selected');
    setTimeout(protoAdvance, 600);
}

function handleSearch(val) {
    const ac = document.getElementById('protoAutocomplete');
    if (val.length > 1) {
        ac.classList.add('show');
        // Filter items
        const items = ac.querySelectorAll('.proto-ac-item');
        items.forEach(item => {
            item.style.display = item.textContent.toLowerCase().includes(val.toLowerCase()) ? 'block' : 'none';
        });
    } else {
        ac.classList.remove('show');
    }
}

function selectTopic(el) {
    const input = document.getElementById('protoSearchInput');
    input.value = el.textContent;
    document.getElementById('protoAutocomplete').classList.remove('show');
    setTimeout(protoAdvance, 500);
}

function selectAnswer(el, ans) {
    document.querySelectorAll('.proto-ans-btn').forEach(b => b.classList.remove('selected'));
    el.classList.add('selected');
    userInteracted = true;

    // Fast agent response
    const chatPanel = document.getElementById('protoChatPanel');
    const fastMsg = document.createElement('div');
    fastMsg.className = 'proto-chat-msg proto-chat-fast';
    fastMsg.innerHTML = '<span class="proto-chat-label" style="color: #16A34A;">Fast Agent &lt;1s</span>Nice pick! What about ' + ans + ' makes you think it has the highest boiling point?';
    chatPanel.appendChild(fastMsg);
    setTimeout(() => fastMsg.classList.add('show'), 100);
}

function runCanvasAutoplay() {
    const prompt = document.getElementById('canvasPrompt');
    const h1 = document.getElementById('handwriting1');
    const h2 = document.getElementById('handwriting2');
    const h3 = document.getElementById('handwriting3');
    const errorHL = document.getElementById('errorHL');
    const chatPanel = document.getElementById('protoChatPanel');

    // Step 1: Auto-select answer A after 1.5s
    setTimeout(() => {
        const btnA = document.querySelector('.proto-ans-btn');
        if (btnA && !userInteracted) {
            btnA.classList.add('selected');
            // Fast agent response
            const fastMsg = document.createElement('div');
            fastMsg.className = 'proto-chat-msg proto-chat-fast';
            fastMsg.innerHTML = '<span class="proto-chat-label" style="color: #16A34A;">Fast Agent &lt;1s</span>Interesting choice! Walk me through why you think it\'s A.';
            chatPanel.appendChild(fastMsg);
            setTimeout(() => fastMsg.classList.add('show'), 100);
        }
    }, 1500);

    // Step 2: Show handwriting appearing
    setTimeout(() => {
        if (!userInteracted && prompt) prompt.style.display = 'none';
        if (h1) h1.classList.add('show');
    }, 3000);
    setTimeout(() => { if (h2) h2.classList.add('show'); }, 3800);
    setTimeout(() => { if (h3) h3.classList.add('show'); }, 4500);

    // Step 3: Error highlight + deep agent response
    setTimeout(() => {
        if (errorHL) errorHL.classList.add('show');
        const deepMsg = document.createElement('div');
        deepMsg.className = 'proto-chat-msg proto-chat-deep';
        deepMsg.innerHTML = '<span class="proto-chat-label" style="color: #92400E;">Deep Agent ~5s</span>I notice you wrote "H Bonding in Alkanes" &mdash; but do alkanes actually form hydrogen bonds? Which molecules here have an OH group?';
        chatPanel.appendChild(deepMsg);
        setTimeout(() => deepMsg.classList.add('show'), 100);
    }, 6000);

    // Step 4: Advance to result
    setTimeout(() => {
        if (!userInteracted) protoAdvance();
    }, 9000);
}

// Initial render
renderProtoScreen(0);

// Prototype controls
document.getElementById('protoRestart').addEventListener('click', () => {
    userInteracted = false;
    renderProtoScreen(0);
});
document.getElementById('protoNext').addEventListener('click', () => {
    userInteracted = true;
    protoAdvance();
});

// Auto-play prototype when scrolled into view
const protoObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting && protoStep === 0 && !userInteracted) {
            // Start auto-play sequence
            setTimeout(() => protoAdvance(), 1200);  // Login -> Syllabus
            setTimeout(() => {
                // Auto-select JEE
                const pills = document.querySelectorAll('.proto-pill');
                if (pills[0]) selectPill(pills[0]);
            }, 2800);
            setTimeout(() => {
                // Auto-select Chemistry
                const pills = document.querySelectorAll('.proto-pill');
                if (pills[0]) selectPill(pills[0]);
            }, 4400);
            setTimeout(() => {
                // Auto-type in search
                const input = document.getElementById('protoSearchInput');
                if (input) {
                    const text = 'Alcohols';
                    let i = 0;
                    const typeInterval = setInterval(() => {
                        if (i < text.length) {
                            input.value = text.substring(0, i + 1);
                            handleSearch(input.value);
                            i++;
                        } else {
                            clearInterval(typeInterval);
                            setTimeout(() => {
                                const firstItem = document.querySelector('.proto-ac-item');
                                if (firstItem) selectTopic(firstItem);
                            }, 800);
                        }
                    }, 120);
                }
            }, 6000);
        }
    });
}, { threshold: 0.5 });

protoObserver.observe(document.querySelector('.prototype-wrapper'));

// ===== Video seek =====
function seekVideo(seconds) {
    const video = document.querySelector('.research-video');
    if (video) {
        video.currentTime = seconds;
        video.play();
        video.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
}

// ===== AI Transparency Accordion =====
function toggleAISection() {
    const body = document.getElementById('aiTransparencyBody');
    const icon = document.getElementById('aiToggleIcon');
    body.classList.toggle('open');
    icon.classList.toggle('open');
}

// ===== Smooth nav highlight =====
const sections = document.querySelectorAll('.section[id]');
const navLinks = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(section => {
        const top = section.offsetTop - 100;
        if (window.scrollY >= top) {
            current = section.getAttribute('id');
        }
    });
    navLinks.forEach(link => {
        link.style.color = link.getAttribute('href') === '#' + current ? '#E76F51' : '';
    });
});
