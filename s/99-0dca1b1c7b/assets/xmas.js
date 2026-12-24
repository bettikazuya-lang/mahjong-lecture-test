// クリスマスの1日だけの飾り（2026-12-25 べっち「今日の生徒のサイトはクリスマス仕様にしちゃおうか」「リトルベッチ君をサンタ仕様に」）
// 見る人の端末の日付が 12/25 の間だけ働く。日付が変わって開き直すと、何もしない＝いつもの見た目に戻る
(function(){
var d=new Date();if(d.getMonth()!==11||d.getDate()!==25)return;
document.documentElement.classList.add('xmas');
var s=document.createElement('style');s.textContent=
'.xmas body{background:#02104f!important}'
+'.xmas .bg,.xmas .tint{display:none!important}'
+'.xmas .bgh,.xmas .bgs{background:url(assets/xmas_snow.webp) 0 100%/375px auto no-repeat,url(assets/xmas_side.jpg) 50% 0/446px auto repeat-y,#02104f}'
+'.xmas .tz .go{background:linear-gradient(180deg,#F0525A,#C9202C);box-shadow:0 3px 0 #951420}'
+'.xmas .av{background:linear-gradient(180deg,#2E8B57,#BFE8CE)!important}'
+'.xmas .mp.xh{padding-top:166px}'
+'.xs{position:absolute;left:14px;right:14px;top:62px;height:150px;z-index:-1;pointer-events:none}'
+'.xs img{position:absolute;right:26px;top:0;height:196px;clip-path:inset(0 0 45% 0)}'
+'.xs b{position:absolute;left:10px;top:26px;font:900 27px/1.15 "Zen Maru Gothic","Noto Sans JP",sans-serif;color:#fff;text-shadow:0 2px 0 rgba(150,20,32,.9)}.xs b i{font-style:normal;color:#FFD65C}'
+'.xf{position:fixed;inset:0;overflow:hidden;pointer-events:none;z-index:0}'
+'.xf i{position:absolute;top:-12px;border-radius:50%;background:#fff;animation:xf linear infinite}'
+'@keyframes xf{to{transform:translate3d(26px,105vh,0)}}'
+'@media(prefers-reduced-motion:reduce){.xf{display:none}}';
document.head.appendChild(s);
document.addEventListener('DOMContentLoaded',function(){
 document.querySelectorAll('img[src^="assets/c_"]').forEach(function(m){var k=m.getAttribute('src').match(/c_(kaisetsu|maru|tehai|yubisashi)/);if(k)m.src='assets/xmas_'+(k[1]==='yubisashi'?'kaisetsu':k[1])+'.webp'});
 var mp=document.querySelector('.bgh~.mp');
 if(mp){mp.classList.add('xh');mp.insertAdjacentHTML('afterbegin','<div class="xs"><b><i>Merry</i><br>Christmas!</b><img src="assets/xmas_kaisetsu.webp" alt="サンタ姿のリトルべっち"></div>')}
 // ホームの背景は高さが決まっているので、ページの下の端まで伸ばす（雪の丘を一番下に置く）
 var bh=document.querySelector('.bgh');
 if(bh&&mp&&window.ResizeObserver)new ResizeObserver(function(){bh.style.height=Math.max(812,mp.offsetTop+mp.offsetHeight)+'px'}).observe(mp);
 var f=document.createElement('div');f.className='xf';f.setAttribute('aria-hidden','true');
 for(var i=0,h='';i<16;i++){var z=3+i%4*1.5;h+='<i style="left:'+(i*37%100)+'%;width:'+z+'px;height:'+z+'px;opacity:'+(.55+i%3*.15)+';animation-duration:'+(9+i*5%8)+'s;animation-delay:-'+(i*3%14)+'s"></i>'}
 f.innerHTML=h;document.body.appendChild(f);
});
})();
