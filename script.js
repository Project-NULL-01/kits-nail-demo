/* =========================================
   KITS NAIL — PREMIUM / DX 統合
   script.js — 全インタラクション
   ========================================= */

document.addEventListener('DOMContentLoaded', () => {

    // =======================================================
    // 1. Scroll Animation
    // =======================================================
    const animEls = document.querySelectorAll('[data-anim]');
    const animObs = new IntersectionObserver((entries) => {
        entries.forEach(e => {
            if (e.isIntersecting) {
                const d = parseInt(e.target.dataset.delay) || 0;
                setTimeout(() => e.target.classList.add('is-vis'), d);
                animObs.unobserve(e.target);
            }
        });
    }, { rootMargin: '0px 0px -50px 0px', threshold: 0.1 });
    animEls.forEach(el => animObs.observe(el));

    // =======================================================
    // 2. Header
    // =======================================================
    const header = document.getElementById('header');
    const onScroll = () => header.classList.toggle('is-scrolled', window.scrollY > 60);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    // =======================================================
    // 3. Mobile Nav
    // =======================================================
    const hamburger = document.getElementById('hamburger');
    const headerNav = document.getElementById('headerNav');
    if (hamburger && headerNav) {
        hamburger.addEventListener('click', () => {
            const open = hamburger.classList.toggle('is-active');
            headerNav.classList.toggle('is-open', open);
            hamburger.setAttribute('aria-expanded', open);
            document.body.style.overflow = open ? 'hidden' : '';
        });
        headerNav.querySelectorAll('.header__nav-link').forEach(l => {
            l.addEventListener('click', () => {
                hamburger.classList.remove('is-active');
                headerNav.classList.remove('is-open');
                document.body.style.overflow = '';
            });
        });
    }

    // =======================================================
    // 4. Smooth Scroll
    // =======================================================
    document.querySelectorAll('a[href^="#"]').forEach(a => {
        a.addEventListener('click', e => {
            const id = a.getAttribute('href');
            if (id === '#') return;
            const target = document.querySelector(id);
            if (target) {
                e.preventDefault();
                const top = target.getBoundingClientRect().top + window.scrollY - (header?.offsetHeight || 0);
                window.scrollTo({ top, behavior: 'smooth' });
            }
        });
    });

    // =======================================================
    // 5. Hero Parallax
    // =======================================================
    const heroBgImg = document.querySelector('.hero__bg-img');
    const heroEl = document.getElementById('hero');
    if (heroBgImg && heroEl) {
        let tick = false;
        window.addEventListener('scroll', () => {
            if (!tick) {
                requestAnimationFrame(() => {
                    if (window.scrollY < heroEl.offsetHeight) {
                        heroBgImg.style.transform = `scale(1.05) translateY(${window.scrollY * 0.28}px)`;
                    }
                    tick = false;
                });
                tick = true;
            }
        }, { passive: true });
    }

    // =======================================================
    // 6. Hero Animations on Load
    // =======================================================
    window.addEventListener('load', () => {
        document.querySelectorAll('.hero [data-anim]').forEach(el => {
            const d = parseInt(el.dataset.delay) || 0;
            setTimeout(() => el.classList.add('is-vis'), 300 + d);
        });
    });

    // =======================================================
    // 7. ROULETTE (Canvas)
    // =======================================================
    const canvas = document.getElementById('rouletteCanvas');
    const rouletteBtn = document.getElementById('rouletteBtn');
    const rouletteModal = document.getElementById('rouletteModal');
    const roulettePrize = document.getElementById('roulettePrize');
    const rouletteModalClose = document.getElementById('rouletteModalClose');

    if (canvas && rouletteBtn) {
        const ctx = canvas.getContext('2d');
        const dpr = window.devicePixelRatio || 1;
        let size = 300;

        const segments = [
            { label: '次回ケア無料',     color: '#BFA67A', text: '#fff' },
            { label: '10% OFF',          color: '#E8DFD3', text: '#3D3630' },
            { label: 'ハンドマスク進呈',  color: '#C8A99A', text: '#fff' },
            { label: '5% OFF',           color: '#F0E8DC', text: '#3D3630' },
            { label: 'オイル進呈',        color: '#D4C4A0', text: '#3D3630' },
            { label: '15% OFF',          color: '#DDD5C8', text: '#3D3630' },
            { label: 'パック進呈',        color: '#C4B5A3', text: '#fff' },
            { label: '20% OFF',          color: '#E5DACE', text: '#3D3630' },
        ];

        const segAngle = (2 * Math.PI) / segments.length;
        let rotation = 0;
        let velocity = 0;
        let spinning = false;

        function resizeCanvas() {
            const wrap = canvas.parentElement;
            size = Math.min(wrap.clientWidth, wrap.clientHeight);
            canvas.width = size * dpr;
            canvas.height = size * dpr;
            canvas.style.width = size + 'px';
            canvas.style.height = size + 'px';
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
            drawWheel();
        }

        function drawWheel() {
            const cx = size / 2;
            const cy = size / 2;
            const radius = size / 2 - 8;
            ctx.clearRect(0, 0, size, size);

            ctx.save();
            ctx.translate(cx, cy);
            ctx.rotate(rotation);

            for (let i = 0; i < segments.length; i++) {
                const start = i * segAngle;
                const end = (i + 1) * segAngle;

                // Segment arc
                ctx.beginPath();
                ctx.moveTo(0, 0);
                ctx.arc(0, 0, radius, start, end);
                ctx.closePath();
                ctx.fillStyle = segments[i].color;
                ctx.fill();
                ctx.strokeStyle = 'rgba(255,255,255,0.6)';
                ctx.lineWidth = 1.5;
                ctx.stroke();

                // Text
                ctx.save();
                ctx.rotate(start + segAngle / 2);
                ctx.textAlign = 'center';
                ctx.textBaseline = 'middle';
                ctx.fillStyle = segments[i].text;
                ctx.font = `500 ${Math.round(size * 0.04)}px "Noto Sans JP", sans-serif`;
                ctx.fillText(segments[i].label, radius * 0.6, 0);
                ctx.restore();
            }

            ctx.restore();

            // Center circle
            ctx.beginPath();
            ctx.arc(cx, cy, size * 0.095, 0, 2 * Math.PI);
            ctx.fillStyle = '#3D3630';
            ctx.fill();

            // Center text
            ctx.fillStyle = '#fff';
            ctx.font = `400 ${Math.round(size * 0.038)}px "Noto Sans JP", sans-serif`;
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText('KITS', cx, cy);
        }

        function animate() {
            if (!spinning) return;
            rotation += velocity;
            velocity *= 0.988;

            if (velocity < 0.0008) {
                spinning = false;
                rouletteBtn.disabled = false;
                showResult();
                return;
            }

            drawWheel();
            requestAnimationFrame(animate);
        }

        function showResult() {
            // Pointer is at top of wheel = angle -π/2 in canvas coordinates.
            // After ctx.rotate(rotation), a segment originally at local angle θ
            // appears at world angle θ + rotation.
            // The local angle at the pointer is: -π/2 - rotation
            // Normalize to [0, 2π) to find which segment it falls in.
            let localAngle = (-Math.PI / 2 - rotation) % (2 * Math.PI);
            localAngle = ((localAngle % (2 * Math.PI)) + 2 * Math.PI) % (2 * Math.PI);
            const idx = Math.floor(localAngle / segAngle) % segments.length;
            const prize = segments[idx].label;

            if (roulettePrize) roulettePrize.textContent = prize;
            if (rouletteModal) {
                rouletteModal.classList.add('is-open');
                spawnConfetti();
            }
        }

        rouletteBtn.addEventListener('click', () => {
            if (spinning) return;
            spinning = true;
            rouletteBtn.disabled = true;
            velocity = 0.25 + Math.random() * 0.2;
            animate();
        });

        if (rouletteModalClose) {
            rouletteModalClose.addEventListener('click', () => {
                rouletteModal.classList.remove('is-open');
            });
        }

        // Wait for fonts, then draw
        document.fonts.ready.then(() => { resizeCanvas(); });
        window.addEventListener('resize', resizeCanvas);
    }

    // --- Confetti ---
    function spawnConfetti() {
        const container = document.getElementById('confetti');
        if (!container) return;
        container.innerHTML = '';
        const colors = ['#BFA67A', '#C8A99A', '#D4C4A0', '#E5DACE', '#96804D', '#F0E8DC', '#DDD5C8'];
        for (let i = 0; i < 50; i++) {
            const span = document.createElement('span');
            span.style.left = Math.random() * 100 + '%';
            span.style.top = -10 + 'px';
            span.style.background = colors[Math.floor(Math.random() * colors.length)];
            span.style.animationDelay = Math.random() * 0.8 + 's';
            span.style.animationDuration = (1.8 + Math.random() * 1.5) + 's';
            span.style.width = (5 + Math.random() * 6) + 'px';
            span.style.height = (5 + Math.random() * 6) + 'px';
            container.appendChild(span);
        }
    }

    // =======================================================
    // 8. MEMBER CARD MODAL
    // =======================================================
    const memberCardBtn = document.getElementById('memberCardBtn');
    const memberModal = document.getElementById('memberModal');
    const memberModalClose = document.getElementById('memberModalClose');

    if (memberCardBtn && memberModal) {
        memberCardBtn.addEventListener('click', () => {
            memberModal.classList.add('is-open');
        });
    }
    if (memberModalClose && memberModal) {
        memberModalClose.addEventListener('click', () => {
            memberModal.classList.remove('is-open');
        });
        memberModal.addEventListener('click', (e) => {
            if (e.target === memberModal) memberModal.classList.remove('is-open');
        });
    }

    // Tabs inside member card
    document.querySelectorAll('.member-card__tab').forEach(tab => {
        tab.addEventListener('click', () => {
            document.querySelectorAll('.member-card__tab').forEach(t => t.classList.remove('is-active'));
            document.querySelectorAll('.member-card__view').forEach(v => v.classList.remove('is-active'));
            tab.classList.add('is-active');
            const target = document.getElementById(tab.dataset.target);
            if (target) target.classList.add('is-active');
        });
    });

    // =======================================================
    // 9. AI CONCIERGE CHAT
    // =======================================================
    const aiTrigger = document.getElementById('aiChatTrigger');
    const aiWindow = document.getElementById('aiChatWindow');
    const aiClose = document.getElementById('aiChatClose');
    const aiInput = document.getElementById('aiChatInput');
    const aiSend = document.getElementById('aiChatSend');
    const aiBody = document.getElementById('aiChatBody');
    let chatOpen = false;

    const aiResponses = {
        '空き': 'ありがとうございます。現在、今週末の午後にお席のご用意が可能です。ご希望のお日にちとお時間をお聞かせいただけますか？ 📅',
        'おすすめ': '初めてのお客さまには「お爪エステ」をおすすめしております。パラフィンパックと天然オイルで、爪本来の美しさを取り戻すケアメニューです ✨ ニュアンスデザインとの組み合わせも大変人気です。',
        '悩み': 'お爪のお悩みをお聞かせください。爪が薄い、割れやすい、二枚爪など…お客さまの状態に合わせて最適なケアプランをご提案いたします 🌿',
        '予約': 'ご予約は、サイト内の「予約フォーム」またはInstagramのDMにて承っております。ご希望のお日にちとメニューをお伝えください ✨',
        '料金': 'ワンカラー ¥7,000〜、ニュアンスデザイン ¥9,500〜、お爪エステ ¥5,500〜 でございます。すべてケアとお飲み物が含まれております 💅',
        'default': '承知いたしました。担当スタッフより改めてご連絡させていただきます。お急ぎの場合は、InstagramのDMまたは公式LINEでもご対応しております ✨'
    };

    if (aiTrigger && aiWindow && aiClose) {
        aiTrigger.addEventListener('click', () => {
            chatOpen = !chatOpen;
            aiWindow.classList.toggle('is-open', chatOpen);
            if (chatOpen) {
                const badge = aiTrigger.querySelector('.ai-chat__badge');
                if (badge) badge.style.display = 'none';
                setTimeout(() => aiInput?.focus(), 300);
            }
        });

        aiClose.addEventListener('click', () => {
            chatOpen = false;
            aiWindow.classList.remove('is-open');
        });

        // Send
        const sendChat = () => {
            if (!aiInput) return;
            const text = aiInput.value.trim();
            if (!text) return;
            appendChatMsg(text, 'user');
            aiInput.value = '';

            // Show typing indicator
            const typingEl = showTyping();

            setTimeout(() => {
                if (typingEl) typingEl.remove();
                const reply = getAIReply(text);
                appendChatMsg(reply, 'bot');
            }, 1200 + Math.random() * 800);
        };

        if (aiSend) aiSend.addEventListener('click', sendChat);
        if (aiInput) aiInput.addEventListener('keydown', e => {
            if (e.key === 'Enter' && !e.isComposing) { e.preventDefault(); sendChat(); }
        });

        // Quick replies
        document.querySelectorAll('.ai-chat__quick button').forEach(btn => {
            btn.addEventListener('click', () => {
                const q = btn.dataset.q;
                if (!q) return;
                appendChatMsg(q, 'user');

                const quickDiv = btn.closest('.ai-chat__quick');
                if (quickDiv) {
                    quickDiv.style.opacity = '0';
                    setTimeout(() => quickDiv.remove(), 300);
                }

                const typingEl = showTyping();
                setTimeout(() => {
                    if (typingEl) typingEl.remove();
                    const reply = getAIReply(q);
                    appendChatMsg(reply, 'bot');
                }, 1000 + Math.random() * 600);
            });
        });
    }

    function getAIReply(text) {
        for (const [key, val] of Object.entries(aiResponses)) {
            if (key !== 'default' && text.includes(key)) return val;
        }
        // Additional keyword matching
        if (text.includes('メニュー') || text.includes('おすすめ')) return aiResponses['おすすめ'];
        if (text.includes('空き') || text.includes('予約') || text.includes('日') || text.includes('いつ')) return aiResponses['空き'];
        if (text.includes('悩') || text.includes('爪') || text.includes('薄') || text.includes('割')) return aiResponses['悩み'];
        if (text.includes('料金') || text.includes('価格') || text.includes('いくら') || text.includes('値段')) return aiResponses['料金'];
        return aiResponses['default'];
    }

    function appendChatMsg(text, sender) {
        if (!aiBody) return;
        const now = new Date();
        const t = `${now.getHours()}:${String(now.getMinutes()).padStart(2, '0')}`;

        const msg = document.createElement('div');
        msg.className = `ai-chat__msg ai-chat__msg--${sender}`;

        const bubble = document.createElement('div');
        bubble.className = 'ai-chat__msg-bubble';

        const p = document.createElement('p');
        p.textContent = text;

        const time = document.createElement('span');
        time.className = 'ai-chat__time';
        time.textContent = t;

        bubble.appendChild(p);
        bubble.appendChild(time);
        msg.appendChild(bubble);
        aiBody.appendChild(msg);
        aiBody.scrollTop = aiBody.scrollHeight;

        // Animate in
        msg.style.opacity = '0';
        msg.style.transform = 'translateY(8px)';
        requestAnimationFrame(() => {
            msg.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
            msg.style.opacity = '1';
            msg.style.transform = 'translateY(0)';
        });
    }

    function showTyping() {
        if (!aiBody) return null;
        const msg = document.createElement('div');
        msg.className = 'ai-chat__msg ai-chat__msg--bot';
        msg.innerHTML = '<div class="ai-chat__typing"><span></span><span></span><span></span></div>';
        aiBody.appendChild(msg);
        aiBody.scrollTop = aiBody.scrollHeight;
        return msg;
    }

    // =======================================================
    // 10. Close modals on ESC
    // =======================================================
    document.addEventListener('keydown', e => {
        if (e.key === 'Escape') {
            document.querySelectorAll('.modal-overlay.is-open').forEach(m => m.classList.remove('is-open'));
            if (chatOpen) {
                chatOpen = false;
                aiWindow?.classList.remove('is-open');
            }
        }
    });

});
