gsap.registerPlugin(ScrollTrigger);


/* HERO ANIMATION */
gsap.from(".hero-image img",{
scale:0,
opacity:0,
duration:2,
ease:"back.out(1.7)"
});




/* About Image Animation */

gsap.from(".about-image",{
scrollTrigger:{
trigger:".about",
start:"top 80%"
},
x:-100,
opacity:0,
duration:1.5
});

/* About Text Animation */

gsap.from(".about-content",{
scrollTrigger:{
trigger:".about",
start:"top 80%"
},
x:100,
opacity:0,
duration:1.5
});

// skills
gsap.from(".skill-card",{
scrollTrigger:{
trigger:".skills-section",
start:"top 80%"
},
y:100,
opacity:0,
stagger:0.2,
duration:1
});

/* PARALLAX EFFECT */

gsap.to(".hero",{
backgroundPosition:"50% 100%",
ease:"none",
scrollTrigger:{
trigger:".hero",
start:"top top",
end:"bottom top",
scrub:true
}
});


gsap.to(".hero-image img",{
y: -20,
duration: 2,
repeat: -1,
yoyo: true,
ease: "power1.inOut"
});



/* PROJECT ANIMATION */
const cards = document.querySelectorAll(".project-card");

cards.forEach(card => {

card.addEventListener("mousemove",(e)=>{

const rect = card.getBoundingClientRect();

const x = e.clientX - rect.left;
const y = e.clientY - rect.top;

const centerX = rect.width / 2;
const centerY = rect.height / 2;

const rotateX = -(y - centerY) / 10;
const rotateY = (x - centerX) / 10;

card.style.transform =
`rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;

});

card.addEventListener("mouseleave",()=>{

card.style.transform="rotateX(20) rotateY(0)";

});

});


// Contact section
const chain = document.getElementById("chain")
const lamp = document.querySelector(".lamp")
const contact = document.querySelector(".contact")

let startY = 0
let pulling = false

chain.addEventListener("mousedown",(e)=>{

pulling = true
startY = e.clientY

})

document.addEventListener("mouseup",(e)=>{

if(!pulling) return

let diff = e.clientY - startY

if(diff > 50){

lamp.classList.toggle("on")
contact.classList.toggle("show")

}

pulling = false

})