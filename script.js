(function(){
  "use strict";

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var FLOWER_PALETTE = ["#C1828A","#B5433E","#C6A05C","#7C8564","#8C4F58","#5B7A8C","#9C7BAE","#D9A6AC"];
  var FLOWER_TYPES = ["flower-symbol","flower-poppy","flower-rose","flower-peony"];

  /* ---- populate content from CONFIG ---- */
  document.getElementById("heroName").textContent = CONFIG.recipientName;
  document.getElementById("openingLine").textContent = CONFIG.openingLine;
  document.getElementById("boxRevealLine").textContent = CONFIG.boxRevealLine;
  document.getElementById("flowerLine").textContent = CONFIG.flowerLine;
  document.getElementById("loveLine").textContent = CONFIG.loveLine;
  document.getElementById("petalsLine").textContent = CONFIG.petalsLine;
  document.getElementById("closingLine").textContent = CONFIG.closingLine;
  document.getElementById("closingSign").textContent = "— " + CONFIG.senderName;
  document.getElementById("letterSign").textContent = CONFIG.senderName;
  document.title = "for " + CONFIG.recipientName;

  var letterBody = document.getElementById("letterBody");
  CONFIG.letter.forEach(function(paragraph){
    var p = document.createElement("p");
    p.textContent = paragraph;
    letterBody.appendChild(p);
  });

  var placeholderIcon = '<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="3" y="5" width="18" height="14" rx="1.5" stroke="currentColor" stroke-width="1.4"/><circle cx="8.5" cy="10" r="1.6" fill="currentColor"/><path d="M3 15.5L8 12L12 14.5L16 10.5L21 15" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></svg>';

  var photoGrid = document.getElementById("photoGrid");
  CONFIG.photos.forEach(function(photo, i){
    var card = document.createElement("div");
    card.className = "photo-card";
    var inner = photo.src
      ? '<div class="photo-card__frame"><img src="' + photo.src + '" alt="' + (photo.caption || "") + '" loading="lazy"></div>'
      : '<div class="photo-card__frame"><div class="photo-card__placeholder">' + placeholderIcon + '<span>assets/photo-' + (i+1) + '.jpg</span></div></div>';
    card.innerHTML = inner + '<span class="photo-card__caption">' + (photo.caption || "") + '</span>';
    photoGrid.appendChild(card);
  });

  /* ---- gift box interaction ---- */
  var box = document.getElementById("giftBox");
  var boxWrap = box.closest(".scene__inner");
  var boxBurst = document.getElementById("boxBurst");

  function popFlowers(){
    boxBurst.innerHTML = "";
    if (reduceMotion) return;
    var COUNT = 16;
    for (var i = 0; i < COUNT; i++){
      // burst mostly upward and outward, like popping out of the box
      var angle = (-90 + (Math.random() * 150 - 75)) * (Math.PI/180);
      var dist = 55 + Math.random() * 95;
      var x = Math.cos(angle) * dist;
      var y = Math.sin(angle) * dist;
      var scale = 0.6 + Math.random() * 0.8;
      var rot = (Math.random() * 360 - 180).toFixed(0) + "deg";
      var delay = (Math.random() * 0.22).toFixed(2) + "s";

      var svg = document.createElementNS("http://www.w3.org/2000/svg","svg");
      svg.setAttributeNS(null,"class","pop-flower");
      svg.style.setProperty("--x", x.toFixed(1) + "px");
      svg.style.setProperty("--y", y.toFixed(1) + "px");
      svg.style.setProperty("--s", scale.toFixed(2));
      svg.style.setProperty("--r", rot);
      svg.style.setProperty("--d", delay);
      svg.style.setProperty("--c", FLOWER_PALETTE[i % FLOWER_PALETTE.length]);
      var use = document.createElementNS("http://www.w3.org/2000/svg","use");
      use.setAttribute("href", "#" + FLOWER_TYPES[i % FLOWER_TYPES.length]);
      svg.appendChild(use);
      boxBurst.appendChild(svg);
    }
  }

  box.addEventListener("click", function(){
    var open = box.classList.toggle("is-open");
    boxWrap.classList.toggle("is-open", open);
    box.setAttribute("aria-expanded", open ? "true" : "false");
    if (open) popFlowers();
  });

  /* ---- flower wreath: rings grow outward while the whole bunch spins into place ---- */
  var bloomSpin = document.getElementById("bloomSpin");
  var RINGS = [
    { count: 6,  radius: 26,  scale: 0.75 },
    { count: 9,  radius: 52,  scale: 0.92 },
    { count: 13, radius: 80,  scale: 1.0  },
    { count: 17, radius: 110, scale: 0.95 },
  ];

  var fi = 0;
  RINGS.forEach(function(ring, ringIndex){
    for (var k = 0; k < ring.count; k++){
      var angle = (k / ring.count) * 360 + ringIndex * 17;
      var rad = angle * (Math.PI/180);
      var x = Math.cos(rad) * ring.radius;
      var y = Math.sin(rad) * ring.radius;
      var delay = ringIndex * 0.16 + (k / ring.count) * 0.16;

      var svg = document.createElementNS("http://www.w3.org/2000/svg","svg");
      svg.setAttributeNS(null,"class","bloom-flower");
      svg.style.setProperty("--x", x.toFixed(1) + "px");
      svg.style.setProperty("--y", y.toFixed(1) + "px");
      svg.style.setProperty("--s", ring.scale.toFixed(2));
      svg.style.setProperty("--c", FLOWER_PALETTE[fi % FLOWER_PALETTE.length]);
      svg.style.setProperty("--d", delay.toFixed(2) + "s");
      svg.style.setProperty("--r0", (Math.random() * 70 - 35).toFixed(0) + "deg");
      var use = document.createElementNS("http://www.w3.org/2000/svg","use");
      use.setAttribute("href", "#" + FLOWER_TYPES[fi % FLOWER_TYPES.length]);
      svg.appendChild(use);
      bloomSpin.appendChild(svg);
      fi++;
    }
  });

  /* ---- petals scene: generated falling petals ---- */
  var petalsScene = document.querySelector(".scene--petals");
  var PETAL_COUNT = reduceMotion ? 0 : 26;
  for (var p = 0; p < PETAL_COUNT; p++){
    var petal = document.createElement("span");
    petal.className = "petal";
    var left = Math.random() * 100;
    var dur = 6 + Math.random() * 6;
    var delay = Math.random() * 8;
    var sway = (Math.random() * 80 - 40).toFixed(0) + "px";
    var hueSet = ["#C1828A","#D9A6AC","#C6A05C"];
    petal.style.left = left + "%";
    petal.style.background = hueSet[p % hueSet.length];
    petal.style.animationDuration = dur.toFixed(1) + "s";
    petal.style.animationDelay = delay.toFixed(1) + "s";
    petal.style.setProperty("--sway", sway);
    petalsScene.appendChild(petal);
  }

  /* ---- scene reveal + vine progress ---- */
  var scenes = Array.prototype.slice.call(document.querySelectorAll(".scene"));
  var scroller = document.getElementById("scroller");
  var vineFill = document.getElementById("vineFill");
  var vineMarkers = document.getElementById("vineMarkers");

  // markers for interior scenes only (not hero, not closing)
  var markerScenes = scenes.slice(1, -1);
  var markerEls = markerScenes.map(function(scene){
    var marker = document.createElement("div");
    marker.className = "vine__marker";
    marker.innerHTML = '<span class="bud"></span><svg viewBox="0 0 40 40" aria-hidden="true"><use href="#flower-symbol"></use></svg>';
    vineMarkers.appendChild(marker);
    return { el: marker, scene: scene };
  });

  function positionMarkers(){
    var total = scroller.scrollHeight - scroller.clientHeight;
    markerEls.forEach(function(m){
      var mid = m.scene.offsetTop + m.scene.offsetHeight / 2;
      var pct = total > 0 ? (mid / scroller.scrollHeight) * 100 : 0;
      m.el.style.top = pct + "%";
    });
  }

  var io = new IntersectionObserver(function(entries){
    entries.forEach(function(entry){
      if (entry.isIntersecting && entry.intersectionRatio > 0.5){
        entry.target.classList.add("is-active");
        var mObj = markerEls.filter(function(m){ return m.scene === entry.target; })[0];
        if (mObj) mObj.el.classList.add("bloomed");
      }
    });
  }, { root: scroller, threshold: [0, 0.5, 1] });
  scenes.forEach(function(s){ io.observe(s); });

  var ticking = false;
  function updateVine(){
    var max = scroller.scrollHeight - scroller.clientHeight;
    var pct = max > 0 ? (scroller.scrollTop / max) * 100 : 0;
    vineFill.style.height = Math.min(pct, 100) + "%";
    ticking = false;
  }
  scroller.addEventListener("scroll", function(){
    if (!ticking){ requestAnimationFrame(updateVine); ticking = true; }
  }, { passive:true });

  window.addEventListener("resize", positionMarkers);
  window.addEventListener("load", function(){ positionMarkers(); updateVine(); });
  // fonts loading can change section heights slightly; re-measure shortly after
  setTimeout(positionMarkers, 400);

  /* ---- replay ---- */
  document.getElementById("replayBtn").addEventListener("click", function(){
    scroller.scrollTo({ top:0, behavior: reduceMotion ? "auto" : "smooth" });
  });

})();
