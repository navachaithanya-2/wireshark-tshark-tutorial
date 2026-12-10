document.querySelectorAll('pre').forEach(function(p){var b=document.createElement('button');b.className='cp';b.textContent='Copy';b.onclick=function(){navigator.clipboard.writeText(p.innerText.replace(/Copy$/,'').trim()).then(function(){b.textContent='Copied';setTimeout(function(){b.textContent='Copy'},1200)}).catch(function(){b.textContent='Select text'})};p.appendChild(b)});
document.querySelectorAll('td code').forEach(function(c){c.title='Click to copy';c.style.cursor='pointer';c.onclick=function(){navigator.clipboard&&navigator.clipboard.writeText(c.textContent).catch(function(){})}});

(function(){function vis(e){return e.offsetParent!==null}
function spy(){var secs=[].slice.call(document.querySelectorAll('section[id]')).filter(vis);if(!secs.length)return;var cur=secs[0],y=110;
secs.forEach(function(s){if(s.getBoundingClientRect().top<=y)cur=s});
if(window.innerHeight+window.scrollY>=document.documentElement.scrollHeight-4)cur=secs[secs.length-1];
document.querySelectorAll('.toc a').forEach(function(a){if(!vis(a))return;a.classList.toggle('on',a.getAttribute('href')==='#'+cur.id)})}
window.addEventListener('scroll',spy,{passive:true});window.addEventListener('resize',spy);window.addEventListener('hashchange',function(){setTimeout(spy,60)});window.spyNow=spy;spy()})();
