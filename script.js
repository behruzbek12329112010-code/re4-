document.addEventListener("DOMContentLoaded", () => {
    const analyzeBtn = document.getElementById('analyzeBtn');
    const codeInput = document.getElementById('codeInput');
    const loader = document.getElementById('loader');
    const canvasArea = document.getElementById('canvasArea');
    const feedContainer = document.getElementById('feedContainer');
    const loadingMore = document.getElementById('loadingMore');

    // 1. Vizualizator Mantig'i
    analyzeBtn.addEventListener('click', () => {
        const code = codeInput.value;
        if (!code.trim()) return;

        // Ekranni tozalash va loaderni ko'rsatish
        canvasArea.innerHTML = '';
        loader.classList.remove('hidden');
        canvasArea.classList.add('hidden');

        // Soat mexanizmi ishlashini simulyatsiya qilish (1.5 soniya)
        setTimeout(() => {
            loader.classList.add('hidden');
            canvasArea.classList.remove('hidden');
            
            // Kodni tahlil qilish (Funksiyalarni qidirish)
            const functionRegex = /function\s+([a-zA-Z0-9_]+)\s*\(/g;
            let match;
            const nodes = [];

            while ((match = functionRegex.exec(code)) !== null) {
                nodes.push(match[1]);
            }

            if (nodes.length === 0) {
                canvasArea.innerHTML = '<p class="placeholder-text">Hech qanday funksiya topilmadi. Yana urinib ko\'ring.</p>';
            } else {
                // Tugunlarni (Nodes) ekranga chizish
                nodes.forEach((nodeName, index) => {
                    const nodeEl = document.createElement('div');
                    nodeEl.className = 'node';
                    nodeEl.style.animationDelay = `${index * 0.1}s`; // Navbatma-navbat chiqishi
                    nodeEl.innerHTML = `<strong>⚙️ ${nodeName}()</strong>`;
                    canvasArea.appendChild(nodeEl);
                });
            }
        }, 1500);
    });

    // 2. Cheksiz Ma'lumotlar Oqimi (Infinite Scroll)
    let pageCount = 1;

    // Soxta ma'lumotlar generatori
    const loadMoreData = () => {
        return new Promise(resolve => {
            setTimeout(() => {
                const newData = [];
                for (let i = 0; i < 4; i++) {
                    newData.push(`Tahlil Log #${Math.floor(Math.random() * 10000)}: Xotira optimallashtirildi, 0.0${Math.floor(Math.random() * 9)}ms tezlik.`);
                }
                resolve(newData);
            }, 1000); // 1 soniya yuklanish vaqti
        });
    };

    // Yozuvlarni ekranga qo'shish funksiyasi
    const appendToFeed = async () => {
        loadingMore.classList.remove('hidden');
        const data = await loadMoreData();
        
        data.forEach(text => {
            const card = document.createElement('div');
            card.className = 'feed-card';
            card.innerHTML = `<span style="color: #888; font-size: 0.8rem;">Sahifa: ${pageCount}</span> <br> ${text}`;
            feedContainer.appendChild(card);
        });

        loadingMore.classList.add('hidden');
        pageCount++;
    };

    // Sahifa ohiriga kelganda ishlashini nazorat qiluvchi "Kuzatuvchi" (Observer)
    const observer = new IntersectionObserver((entries) => {
        if (entries[0].isIntersecting) {
            appendToFeed();
        }
    }, { threshold: 1.0 });

    // Dastlabki bir nechta elementni yuklash
    appendToFeed().then(() => {
        // Kuzatuvchini "Yana yuklanmoqda" yozuviga ulab qo'yamiz
        observer.observe(loadingMore);
    });
});