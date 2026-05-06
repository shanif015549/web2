// ✅ GLOBAL VIDEO FUNCTION
function openVideo(src) {
    const modal = document.getElementById("videoModal");
    const video = document.getElementById("modalVideo");
    const source = document.getElementById("modalSource");

    if (!modal || !video || !source) return;

    source.src = src;
    video.load();

    modal.classList.remove("hidden");
    modal.classList.add("flex");

    video.muted = false;
    video.play();
}

document.addEventListener('DOMContentLoaded', function () {

    // --- Live Age Counter ---
    const birthDate = new Date('2006-08-14T00:00:00');
    const countdownElement = document.getElementById('countdown');

    function updateAge() {
        if (!countdownElement) return;

        const now = new Date();

        let years = now.getFullYear() - birthDate.getFullYear();
        let months = now.getMonth() - birthDate.getMonth();
        let days = now.getDate() - birthDate.getDate();
        let hours = now.getHours() - birthDate.getHours();
        let minutes = now.getMinutes() - birthDate.getMinutes();
        let seconds = now.getSeconds() - birthDate.getSeconds();

        if (seconds < 0) { seconds += 60; minutes--; }
        if (minutes < 0) { minutes += 60; hours--; }
        if (hours < 0) { hours += 24; days--; }
        if (days < 0) {
            const prevMonth = new Date(now.getFullYear(), now.getMonth(), 0);
            days += prevMonth.getDate();
            months--;
        }
        if (months < 0) { months += 12; years--; }

        countdownElement.innerHTML =
            `${years}y ${months}m ${days}d <br> ${hours}h ${minutes}m ${seconds}s`;
    }

    setInterval(updateAge, 1000);
    updateAge();


    // --- AOS ---
    if (typeof AOS !== "undefined") {
        AOS.init({ duration: 800, once: true });
    }

    // --- LightGallery ---
    const gallery = document.getElementById('lightgallery');
    if (gallery && typeof lightGallery !== "undefined") {
        lightGallery(gallery, { speed: 500, download: false });
    }


    // --- Horizontal Scroll ---
    const scroller = document.getElementById('hall-of-fame-scroller');
    const leftBtn = document.getElementById('scroll-left-btn');
    const rightBtn = document.getElementById('scroll-right-btn');

    if (scroller && leftBtn && rightBtn) {
        const card = scroller.querySelector('.snap-center');

        if (card) {
            const gap = parseInt(getComputedStyle(card.parentElement).gap) || 0;
            const width = card.offsetWidth + gap;

            rightBtn.addEventListener('click', () => {
                scroller.scrollBy({ left: width, behavior: 'smooth' });
            });

            leftBtn.addEventListener('click', () => {
                scroller.scrollBy({ left: -width, behavior: 'smooth' });
            });
        }
    }


    // --- Video Modal ---
    const closeVideoBtn = document.getElementById("closeModal");
    const videoModal = document.getElementById("videoModal");
    const modalVideo = document.getElementById("modalVideo");

    if (closeVideoBtn && videoModal && modalVideo) {

        function closeVideo() {
            modalVideo.pause();
            modalVideo.currentTime = 0;

            videoModal.classList.add("hidden");
            videoModal.classList.remove("flex");
        }

        closeVideoBtn.addEventListener("click", closeVideo);

        videoModal.addEventListener("click", (e) => {
            if (e.target === videoModal) closeVideo();
        });
    }


    // ===============================
    // 🚚 DELIVERY PROGRESS LINE
    // ===============================


        const steps = [
            "Placed",
            "Packed",
            "Shipped",
            "Transit",
            "Hub",
            "Out",
            "Nearby",
            "Arriving",
            "Almost",
            "Delivered"
        ];

        function getCurrentDay() {
            let start = localStorage.getItem("giftStartDate");

            if (!start) {
                start = new Date().toISOString();
                localStorage.setItem("giftStartDate", start);
            }

            const diff = new Date() - new Date(start);
            const days = Math.floor(diff / (1000 * 60 * 60 * 24));

            return Math.min(days, steps.length - 1);
        }

        function openTimeline() {
            const modal = document.getElementById("timelineModal");
            const stepsContainer = document.getElementById("steps");
            const progressBar = document.getElementById("progressBar");
            const statusText = document.getElementById("currentStatus");

            if (!modal || !stepsContainer || !progressBar || !statusText) {
                console.log("❌ Missing elements");
                return;
            }

            modal.classList.remove("hidden");
            modal.classList.add("flex");

            stepsContainer.innerHTML = "";

            const currentDay = getCurrentDay();

            // Create dots
            steps.forEach((step, i) => {
                const wrapper = document.createElement("div");
                wrapper.className = "flex flex-col items-center text-xs";

                const dot = document.createElement("div");
                dot.className = `w-4 h-4 rounded-full mb-1 ${
                    i <= currentDay ? "bg-green-500" : "bg-gray-300"
                }`;

                const label = document.createElement("span");
                label.innerText = step;
                label.className = "italic -rotate-12 font-semibold text-pink-500";
                wrapper.appendChild(dot);
                wrapper.appendChild(label);
                stepsContainer.appendChild(wrapper);
            });

            // Progress width
            const percent = (currentDay / (steps.length - 1)) * 100;
            progressBar.style.width = percent + "%";

            // Status
            statusText.innerText = "Status: " + steps[currentDay];
        }

        function closeTimeline() {
            const modal = document.getElementById("timelineModal");
            if (!modal) return;

            modal.classList.add("hidden");
            modal.classList.remove("flex");
        }

        // 🎯 BUTTON EVENTS
        const trackBtn = document.getElementById("track-gift");
        const closeBtn = document.getElementById("closeTimeline");
        const modal = document.getElementById("timelineModal");

        if (trackBtn) trackBtn.addEventListener("click", openTimeline);
        if (closeBtn) closeBtn.addEventListener("click", closeTimeline);

        // Click outside
        if (modal) {
            modal.addEventListener("click", (e) => {
                if (e.target === modal) closeTimeline();
            });
        }

  

    // --- Gift Box ---
    const giftBox = document.getElementById("gift-box");
    const giftContent = document.getElementById("gift-content");

    if (giftBox && giftContent) {
        giftBox.addEventListener("click", () => {
            giftBox.classList.add("open");

            setTimeout(() => {
                giftContent.classList.remove("hidden");
            }, 500);
        });
    }


    // --- Sakura Animation ---
    const canvas = document.getElementById('sakura-canvas');

    if (canvas) {
        const ctx = canvas.getContext('2d');
        let petals = [];

        function resize() {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        }

        window.addEventListener('resize', resize);
        resize();

        function Petal() {
            this.x = Math.random() * canvas.width;
            this.y = Math.random() * canvas.height;
            this.w = 20 + Math.random() * 10;
            this.h = 15 + Math.random() * 10;
            this.speedX = 1 + Math.random() * 2;
            this.speedY = 1 + Math.random();
        }

        Petal.prototype.update = function () {
            this.x += this.speedX;
            this.y += this.speedY;

            if (this.y > canvas.height) {
                this.y = -10;
                this.x = Math.random() * canvas.width;
            }

            ctx.fillStyle = "#FFB7C5";
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.w / 4, 0, Math.PI * 2);
            ctx.fill();
        };

        function animate() {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            petals.forEach(p => p.update());
            requestAnimationFrame(animate);
        }

        for (let i = 0; i < 50; i++) petals.push(new Petal());
        animate();
    }

});