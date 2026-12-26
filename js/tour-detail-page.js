/* Hiển thị dữ liệu theo slug để mọi liên kết từ mega menu mở đúng tour. */
(function(){
 const tours=window.TREKAHOLIC_TOURS||[];
 const params=new URLSearchParams(location.search);
 const requested=params.get('tour')||'';
 const slug=requested==='ta-xua'?'phu-sa-phin-ta-xua':requested;
 const tour=tours.find(item=>item.slug===slug)||tours.find(item=>item.slug==='fansipan-sinchai')||tours[0];
 if(!tour)return;
 const money=value=>Number(value||0).toLocaleString('vi-VN')+'đ';
 const image=document.getElementById('detail-image');
 image.onerror=function(){this.onerror=null;this.src='images/lung-cung.jpg'};
 image.src=tour.image||'images/lung-cung.jpg'; image.alt='Phong cảnh '+tour.name;
 document.title=tour.name+' | Trekaholic';
 document.getElementById('detail-category').textContent=tour.category;
 const catBadge=document.getElementById('detail-category');
 catBadge.classList.remove('hiking','walking');
 if(tour.category==='Mountain Hiking')catBadge.classList.add('hiking');
 else if(tour.category==='Nature Walking')catBadge.classList.add('walking');
 document.getElementById('detail-name').textContent=tour.name;
 document.getElementById('detail-location').textContent=tour.location;
 const overview=document.getElementById('detail-overview');
 if(overview&&tour.overview)overview.textContent=tour.overview;
 document.getElementById('detail-facts').innerHTML='<span>'+tour.km+' km</span><span>'+Number(tour.elevation).toLocaleString('vi-VN')+' m</span><span>'+tour.duration+'</span><span>'+tour.difficulty+'</span>';
 document.getElementById('detail-rating').textContent='4.8';
 document.getElementById('detail-reviews').textContent='(đánh giá tham khảo)';
 document.getElementById('detail-original').textContent=money(tour.originalPrice);
 document.getElementById('detail-price').textContent=money(tour.price);
 const cart=document.querySelector('[data-add-cart]');
 const wishlist=document.querySelector('[data-add-wishlist]');
 [cart,wishlist].forEach(button=>{button.dataset.id=tour.slug;button.dataset.name=tour.name;button.dataset.price=tour.price});
 const schedule=document.getElementById('detail-itinerary');
 if(schedule){schedule.replaceChildren(...tour.itinerary.map((day,index)=>{
  const item=document.createElement('details'); if(index===0)item.open=true;
  const summary=document.createElement('summary'); summary.textContent='Ngày '+day.day+' · '+day.title;
  const route=document.createElement('p'); route.className='itinerary-route'; route.textContent=day.route+' · '+day.km+' km · cao độ '+Number(day.elevation).toLocaleString('vi-VN')+' m';
  const description=document.createElement('p'); description.textContent=day.description;
  item.append(summary,route,description); return item;
 }));}
})();