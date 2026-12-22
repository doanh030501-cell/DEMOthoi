(function(){
const page=document.body.dataset.storePage;
if(!page)return;
const key=page==='cart'?'trekaholic-cart':'trekaholic-wishlist';
const list=document.getElementById(page==='cart'?'cart-list':'wishlist-list');
const summary=document.getElementById(page==='cart'?'cart-summary':'wishlist-summary');
function read(){try{return JSON.parse(localStorage.getItem(key)||'[]')}catch(e){return[]}}
function save(items){localStorage.setItem(key,JSON.stringify(items));window.TrekaholicStore?.updateCounts();render()}
function money(n){return Number(n||0).toLocaleString('vi-VN')+' đ'}
function render(){const items=read();if(!items.length){list.innerHTML='<div class="empty">Chưa có tour nào trong danh sách. <a href="tour.html">Khám phá tour</a></div>';summary.hidden=true;return}list.innerHTML=items.map(item=>'<article class="cart-row"><div><h2>'+item.name+'</h2><p>'+money(item.price)+' / khách'+(page==='cart'?' · Số khách: '+(item.qty||1):'')+'</p></div><div><strong>'+money(item.price*(page==='cart'?(item.qty||1):1))+'</strong> <button type="button" data-remove="'+item.id+'">Xóa</button></div></article>').join('');if(summary){summary.hidden=false;const total=items.reduce((sum,item)=>sum+Number(item.price||0)*(page==='cart'?(item.qty||1):1),0);summary.innerHTML='<strong>Tổng tạm tính</strong><strong>'+money(total)+'</strong>'+(page==='cart'?'<a class="site-cta" href="tour.html#dat-tour">Tiếp tục đặt tour</a>':'')}}
list.addEventListener('click',event=>{const button=event.target.closest('[data-remove]');if(button)save(read().filter(item=>item.id!==button.dataset.remove))});
render();
})();
