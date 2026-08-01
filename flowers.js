const svg = document.getElementById("garden");
const ns = "http://www.w3.org/2000/svg";

function rand(min, max) {
    return min + Math.random() * (max - min);
}

const gardenRoot = document.createElementNS(ns, "g");
gardenRoot.setAttribute("id", "gardenRoot");
svg.appendChild(gardenRoot);

function createDefs() {
    const defs = document.createElementNS(ns, "defs");

    const leafGradient = document.createElementNS(ns, "linearGradient");
    leafGradient.id = "leafGradient";
    leafGradient.setAttribute("x1", "0");
    leafGradient.setAttribute("x2", "1");
    leafGradient.setAttribute("y1", "0");
    leafGradient.setAttribute("y2", "1");

    const leafStop1 = document.createElementNS(ns, "stop");
    leafStop1.setAttribute("offset", "0%");
    leafStop1.setAttribute("stop-color", "#9ef7c9");

    const leafStop2 = document.createElementNS(ns, "stop");
    leafStop2.setAttribute("offset", "45%");
    leafStop2.setAttribute("stop-color", "#43d7a1");

    const leafStop3 = document.createElementNS(ns, "stop");
    leafStop3.setAttribute("offset", "100%");
    leafStop3.setAttribute("stop-color", "#0d7b52");

    leafGradient.appendChild(leafStop1);
    leafGradient.appendChild(leafStop2);
    leafGradient.appendChild(leafStop3);

    const petalsGradient = document.createElementNS(ns, "radialGradient");
    petalsGradient.id = "petalGradient";
    petalsGradient.setAttribute("cx", "50%");
    petalsGradient.setAttribute("cy", "30%");
    petalsGradient.setAttribute("r", "72%");

    const petalStop1 = document.createElementNS(ns, "stop");
    petalStop1.setAttribute("offset", "0%");
    petalStop1.setAttribute("stop-color", "#fff0ff");

    const petalStop2 = document.createElementNS(ns, "stop");
    petalStop2.setAttribute("offset", "45%");
    petalStop2.setAttribute("stop-color", "#ffc1ea");

    const petalStop3 = document.createElementNS(ns, "stop");
    petalStop3.setAttribute("offset", "90%");
    petalStop3.setAttribute("stop-color", "#ff63a8");

    petalsGradient.appendChild(petalStop1);
    petalsGradient.appendChild(petalStop2);
    petalsGradient.appendChild(petalStop3);

    const centerGradient = document.createElementNS(ns, "radialGradient");
    centerGradient.id = "centerGradient";
    centerGradient.setAttribute("cx", "50%");
    centerGradient.setAttribute("cy", "55%");
    centerGradient.setAttribute("r", "55%");

    const centerStop1 = document.createElementNS(ns, "stop");
    centerStop1.setAttribute("offset", "0%");
    centerStop1.setAttribute("stop-color", "#fff8b6");

    const centerStop2 = document.createElementNS(ns, "stop");
    centerStop2.setAttribute("offset", "100%");
    centerStop2.setAttribute("stop-color", "#ffb859");

    centerGradient.appendChild(centerStop1);
    centerGradient.appendChild(centerStop2);

    defs.appendChild(leafGradient);
    defs.appendChild(petalsGradient);
    defs.appendChild(centerGradient);
    gardenRoot.appendChild(defs);
}

function drawStars() {
    for (let i = 0; i < 260; i++) {
        const star = document.createElementNS(ns, "circle");
        star.setAttribute("cx", Math.random() * 1920);
        star.setAttribute("cy", Math.random() * 1080);
        star.setAttribute("r", Math.random() * 2.2 + 0.4);
        star.setAttribute("fill", "rgba(255,255,255,0.98)");
        star.classList.add("star");
        star.style.opacity = Math.random() * 0.7 + 0.15;
        gardenRoot.appendChild(star);
        gsap.to(star, {
            opacity: 0.2 + Math.random() * 0.5,
            duration: 0.9 + Math.random() * 1.9,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut"
        });
    }
}

function createGrass() {
    for (let i = 0; i < 38; i++) {
        const startX = Math.random() * 1920;
        const controlX = startX + rand(-36, 36);
        const topX = startX + rand(-28, 28);
        const grass = document.createElementNS(ns, "path");
        grass.setAttribute("d", `M ${startX} 1080 C ${controlX} 1020, ${topX} 980, ${topX} 940`);
        grass.classList.add("grass");
        gardenRoot.appendChild(grass);
        gsap.fromTo(grass, {
            opacity: 0,
            strokeWidth: 0,
            x: 0,
            rotation: 0
        }, {
            opacity: 0.9,
            strokeWidth: 2.5 + Math.random() * 3,
            x: rand(-6, 6),
            rotation: rand(-6, 6),
            duration: 2.5 + Math.random() * 1.5,
            delay: Math.random() * 0.8,
            ease: "sine.inOut",
            repeat: -1,
            yoyo: true
        });
    }
}

function createParticles() {
    for (let i = 0; i < 55; i++) {
        const particle = document.createElementNS(ns, "circle");
        const px = Math.random() * 1920;
        const py = rand(120, 920);
        const radius = rand(1.6, 4.5);
        particle.setAttribute("cx", px);
        particle.setAttribute("cy", py);
        particle.setAttribute("r", radius);
        particle.classList.add("particle");
        gardenRoot.appendChild(particle);
        gsap.to(particle, {
            duration: 2 + Math.random() * 2,
            y: `+=${rand(-30, 30)}`,
            x: `+=${rand(-16, 16)}`,
            opacity: 0.15 + Math.random() * 0.65,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut",
            delay: Math.random() * 1.5
        });
    }
}

function createLeaf(x, y, rotation, scale = 1) {
    const leafGroup = document.createElementNS(ns, "g");
    const leaf = document.createElementNS(ns, "path");
    leaf.setAttribute("d",
        `M 0 0 C ${16 * scale} ${-18 * scale}, ${54 * scale} ${-62 * scale}, ${18 * scale} ${-102 * scale} ` +
        `C ${-16 * scale} ${-62 * scale}, ${-10 * scale} ${-22 * scale}, 0 0 Z`
    );
    leaf.setAttribute("fill", "url(#leafGradient)");
    leaf.setAttribute("stroke", "rgba(255,255,255,0.14)");
    leaf.setAttribute("stroke-width", `${0.75 * scale}`);
    leaf.setAttribute("opacity", "0.98");
    leaf.classList.add("leaf");

    const vein = document.createElementNS(ns, "path");
    vein.setAttribute("d",
        `M 0 -8 C ${6 * scale} ${-18 * scale}, ${14 * scale} ${-36 * scale}, ${16 * scale} ${-58 * scale}`
    );
    vein.setAttribute("stroke", "rgba(255,255,255,0.22)");
    vein.setAttribute("stroke-width", `${0.9 * scale}`);
    vein.setAttribute("fill", "none");
    vein.setAttribute("stroke-linecap", "round");
    vein.setAttribute("opacity", "0.75");

    leafGroup.setAttribute("transform", `translate(${x} ${y}) rotate(${rotation}) scale(${scale})`);
    leafGroup.appendChild(leaf);
    leafGroup.appendChild(vein);
    leafGroup.classList.add("leafGroup");
    gardenRoot.appendChild(leafGroup);

    gsap.to(leafGroup, {
        duration: 3 + Math.random() * 2,
        rotation: rotation + rand(-8, 8),
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        delay: Math.random() * 1.5
    });
    return leafGroup;
}

function createPetal(group, rotation, scale, fill, className) {
    const petal = document.createElementNS(ns, "path");
    petal.setAttribute("d",
        `M 0 0 C ${-24 * scale} ${-12 * scale}, ${-54 * scale} ${-56 * scale}, ${-14 * scale} ${-96 * scale} ` +
        `C ${18 * scale} ${-54 * scale}, ${22 * scale} ${-20 * scale}, 0 0 Z`
    );
    petal.setAttribute("transform", `rotate(${rotation}) translate(0,-18) scale(0)`);
    petal.setAttribute("fill", fill);
    petal.setAttribute("fill-opacity", "0.96");
    petal.classList.add(className);
    group.appendChild(petal);
    return petal;
}

function createFlower(x, delay = 0) {
    const stem = document.createElementNS(ns, "path");
    const stemPath = `M ${x} 1080 C ${x - 40} 920, ${x + 70} 740, ${x} 460`;
    stem.setAttribute("d", stemPath);
    stem.classList.add("stem");
    gardenRoot.appendChild(stem);

    const branch1 = document.createElementNS(ns, "path");
    branch1.setAttribute("d", `M ${x} 820 C ${x - 22} 780, ${x - 90} 740, ${x - 120} 680`);
    branch1.classList.add("branch");
    gardenRoot.appendChild(branch1);

    const branch2 = document.createElementNS(ns, "path");
    branch2.setAttribute("d", `M ${x} 760 C ${x + 18} 730, ${x + 80} 690, ${x + 90} 640`);
    branch2.classList.add("branch");
    gardenRoot.appendChild(branch2);

    const branch3 = document.createElementNS(ns, "path");
    branch3.setAttribute("d", `M ${x} 880 C ${x - 12} 840, ${x + 42} 820, ${x + 66} 778`);
    branch3.classList.add("branch");
    gardenRoot.appendChild(branch3);

    createLeaf(x - 128, 684, -44, 1);
    createLeaf(x + 96, 644, 36, 1);
    createLeaf(x + 18, 768, -18, 0.9);
    createLeaf(x - 42, 742, -12, 0.95);

    const group = document.createElementNS(ns, "g");
    group.setAttribute("class", "flowerGroup");
    group.setAttribute("transform", `translate(${x} 460)`);
    gardenRoot.appendChild(group);

    const glow = document.createElementNS(ns, "circle");
    glow.setAttribute("cx", 0);
    glow.setAttribute("cy", -12);
    glow.setAttribute("r", 90);
    glow.setAttribute("fill", "rgba(255, 96, 189, 0.18)");
    glow.classList.add("flowerGlow");
    group.appendChild(glow);

    const outerPetals = [];
    const innerPetals = [];

    for (let i = 0; i < 6; i++) {
        outerPetals.push(createPetal(group, 60 * i, 1.03, "url(#petalGradient)", "petalOuter"));
    }

    for (let i = 0; i < 6; i++) {
        innerPetals.push(createPetal(group, 60 * i + 30, 0.72, "#ffdaed", "petalInner"));
    }

    const center = document.createElementNS(ns, "circle");
    center.setAttribute("r", 18);
    center.setAttribute("fill", "url(#centerGradient)");
    center.classList.add("center");
    group.appendChild(center);

    const stamenGroup = document.createElementNS(ns, "g");
    stamenGroup.setAttribute("opacity", "0.82");
    for (let i = 0; i < 7; i++) {
        const stamen = document.createElementNS(ns, "circle");
        const angle = (Math.PI * 2 / 7) * i;
        stamen.setAttribute("cx", Math.cos(angle) * 26);
        stamen.setAttribute("cy", Math.sin(angle) * 26);
        stamen.setAttribute("r", 4);
        stamen.setAttribute("fill", "#fff3ab");
        stamen.setAttribute("opacity", "0.9");
        stamenGroup.appendChild(stamen);
    }
    group.appendChild(stamenGroup);

    const stemLength = stem.getTotalLength();
    stem.style.strokeDasharray = stemLength;
    stem.style.strokeDashoffset = stemLength;

    const tl = gsap.timeline({ delay: delay });
    tl.to(stem, {
        strokeDashoffset: 0,
        duration: 2.5,
        ease: "power2.out"
    });
    tl.to([branch1, branch2, branch3], {
        opacity: 1,
        duration: 1.2,
        ease: "power2.out"
    }, "-=2.2");
    tl.to(group, {
        rotation: 0.8,
        transformOrigin: "50% 90%",
        duration: 3.6,
        yoyo: true,
        repeat: -1,
        ease: "sine.inOut"
    }, "-=2.4");
    tl.to(".petalOuter", {
        attr: {
            transform: (i) => `rotate(${60 * i}) translate(0,-22) scale(1)`
        },
        duration: 1,
        stagger: 0.08,
        ease: "back.out(2)"
    })
    .to(".petalInner", {
        attr: {
            transform: (i) => `rotate(${60 * i + 30}) translate(0,-14) scale(1)`
        },
        duration: 0.85,
        stagger: 0.05,
        ease: "back.out(3)"
    }, "-=0.5");
}

createDefs();
drawStars();
createGrass();
createParticles();
createFlower(650, 0);
createFlower(960, 0.7);
createFlower(1270, 1.4);

gsap.to(gardenRoot, {
    duration: 24,
    scale: 1.04,
    rotation: 0.35,
    transformOrigin: "960px 540px",
    repeat: -1,
    yoyo: true,
    ease: "sine.inOut"
});
