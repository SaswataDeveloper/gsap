
let ts=gsap.timeline()

ts.from(".front",{
    y:1000,
    duration:1
})

ts.from(".front h1",{
    y:1000,
    duration:1
})

let tl2=gsap.timeline({
    scrollTrigger:{
        trigger:"#about",
        scroller:"body",
        scrub:2,
        // markers:true,
        start: "0% 90%",
        end: "50% 50%"
    }
})

tl2.to("#coffee",{
    left:155,
    top:1050,
    scale: 0.7
})

let tl3=gsap.timeline({
    scrollTrigger:{
        trigger:"#menu",
        scroller:"body",
        scrub:2,
        start: "0% 90%",
        end: "50% 50%"
    }
})

tl3.to("#coffee",{
    left:800,
    top:2000,
    scale: 0.8
})







// let tl=gsap.timeline()

// tl.to(".box",{
//     x:800,
//     duration:1
// })

// tl.to(".box1",{
//     x:800,
//     duration:1
// })






// gsap.to(".box",{
//     x:800,
//     duration:1,
//     repeat:-1,
//     yoyo:true
// })


// gsap.from(".box1",{
//     x:800
// })