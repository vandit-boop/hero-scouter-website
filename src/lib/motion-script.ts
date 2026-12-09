/**
 * The first-paint motion script, inlined at the end of <body> so reveals start before React has hydrated
 * (waiting for hydration would hide the hero, and the LCP, for as long as the JavaScript takes on a slow phone).
 *
 * It only ever adds classes, never text or elements, so the DOM React hydrates is the DOM the server sent.
 * Values and rules come from the design system's 02b-motion.md:
 *   data-reveal="up|rise|side|scale|illus"   revealed once when its top crosses 90% of the viewport
 *   data-split                                 a heading whose words (written on the server) rise in on load
 *   .hs-illus                                  illustration loops pause while off screen
 * Nothing is hidden under prefers-reduced-motion, without IntersectionObserver, or without script.
 * window.__hs.scan() is called again by the client after each client-side navigation.
 */
export const MOTION_SCRIPT = `(function(){var d=document,r=d.documentElement,w=window;
if(w.__hs)return;
r.classList.add("hs-js");
if(matchMedia("(prefers-reduced-motion: reduce)").matches||!("IntersectionObserver" in w)){w.__hs={scan:function(){},motion:false};return}
r.classList.add("hs-motion");
var seen=new WeakSet(),seenA=new WeakSet();
var reveal=new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting)return;e.target.classList.add("is-in");reveal.unobserve(e.target)})},{rootMargin:"0px 0px -10% 0px"});
var away=new IntersectionObserver(function(es){es.forEach(function(e){e.target.classList.toggle("is-away",!e.isIntersecting)})});
function scan(){
d.querySelectorAll("[data-reveal]").forEach(function(el){if(seen.has(el)||el.classList.contains("is-in"))return;seen.add(el);reveal.observe(el)});
d.querySelectorAll(".hs-illus").forEach(function(el){if(seenA.has(el))return;seenA.add(el);away.observe(el)});
d.querySelectorAll("[data-split]").forEach(function(el){if(el.classList.contains("is-in"))return;requestAnimationFrame(function(){requestAnimationFrame(function(){el.classList.add("is-in")})})});
}
w.__hs={scan:scan,motion:true};scan();})();`;
