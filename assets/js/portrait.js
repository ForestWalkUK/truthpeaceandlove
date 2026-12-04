/* Used only when portrait_enlarge is true in my-story.md. My Story portrait (v7.11.0): opens the full-size portrait in a native <dialog>. The full image loads on the first click. */
(function(){var d=document.getElementById("portrait-dialog"),o=document.getElementById("portrait-open"),im=document.getElementById("portrait-full");
if(!d||!o||!im||typeof d.showModal!=="function")return;
var r=document.documentElement,sy=null,busy=false;
function still(){return window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches}
function lock(){sy={o:r.style.overflow,p:r.style.paddingRight};var g=window.innerWidth-r.clientWidth;r.style.overflow="hidden";if(g>0)r.style.paddingRight=g+"px"}
function unlock(){if(!sy)return;r.style.overflow=sy.o;r.style.paddingRight=sy.p;sy=null}
function open(){if(!im.getAttribute("src"))im.src=im.getAttribute("data-src");lock();d.showModal();void d.offsetWidth;d.classList.add("show")}
function fin(){d.close();unlock();busy=false;o.focus()}
function close(){if(!d.open||busy)return;if(still()){fin();return}busy=true;d.classList.remove("show");setTimeout(fin,200)}
o.addEventListener("click",open);
d.addEventListener("click",close);
d.addEventListener("cancel",function(e){e.preventDefault();close()});})();
