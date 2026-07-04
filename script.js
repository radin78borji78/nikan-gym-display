// ساخت ذرات طلایی
const particles = document.querySelector(".particles");

for (let i = 0; i < 80; i++) {

    const p = document.createElement("div");

    p.classList.add("particle");

    p.style.left = Math.random() * 100 + "%";

    p.style.animationDuration = (4 + Math.random() * 8) + "s";

    p.style.animationDelay = Math.random() * 8 + "s";

    p.style.opacity = Math.random();

    p.style.transform = `scale(${0.5 + Math.random()})`;

    particles.appendChild(p);
}

// انیمیشن لوگو
gsap.from(".logo",{
    y:-100,
    opacity:0,
    duration:1.5,
    ease:"power3.out"
});

// عنوان
gsap.from("h1",{
    opacity:0,
    scale:0.5,
    duration:1.4,
    delay:.4,
    ease:"back.out(1.7)"
});

// شعار
gsap.from(".slogan",{
    opacity:0,
    y:30,
    duration:1,
    delay:.9
});

// QR
gsap.from(".qr-container",{
    scale:0,
    opacity:0,
    duration:1.4,
    delay:1.2,
    ease:"elastic.out(1,0.5)"
});

// متن
gsap.from(".scan-text",{
    opacity:0,
    y:40,
    duration:1,
    delay:1.8
});

gsap.from(".instagram",{
    opacity:0,
    y:20,
    duration:1,
    delay:2.2
});

// چرخش آرام QR
gsap.to(".qr",{
    rotation:2,
    yoyo:true,
    repeat:-1,
    duration:3,
    ease:"sine.inOut"
});

// نفس کشیدن لوگو
gsap.to(".logo",{
    scale:1.05,
    repeat:-1,
    yoyo:true,
    duration:2
});

// حرکت شعار
gsap.to(".slogan",{
    opacity:.5,
    repeat:-1,
    yoyo:true,
    duration:2
});

// درخشش عنوان
gsap.to("h1",{
    textShadow:"0 0 35px gold,0 0 80px gold",
    repeat:-1,
    yoyo:true,
    duration:2
});

// لوپ ۳۰ ثانیه‌ای
setInterval(()=>{

    gsap.fromTo(".content",
    {
        opacity:0
    },
    {
        opacity:1,
        duration:1
    });

},30000);