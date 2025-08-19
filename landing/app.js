
var tl = gsap.timeline();

tl.from(".logo",{
    opacity:0,
    y:-100,
    duration:1,
})


tl.from("nav ul li",{
     y:-100,
    opacity:0,
     duration:1,
    stagger:1,
})

tl.from(".img-group img",{
    y:-100,
    opacity:0,
    duration:2,
    stagger:1,
})

tl.from(".text-group h1",{
     y:100,
    opacity:0,
     duration:1,

})


tl.from(".text-group p",{
     y:100,
    opacity:0,
  duration:1,
   
})


tl.from(".text-group .btn",{
     y:100,
    opacity:0,
    duration:1,
    
})

