let cart=[];function addToCart(name,price){cart.push({name,price});renderCart();toast('تمت إضافة المنتج إلى السلة');}function renderCart(){const count=document.getElementById('cart-count');if(count)count.textContent=cart.length;const items=document.getElementById('cart-items');if(items)items.innerHTML=cart.length?cart.map((x,i)=>`<div class="cart-item"><span>${x.name}</span><b>${x.price}$</b></div>`).join(''):'<p class="empty">السلة فارغة حالياً.</p>';const total=document.getElementById('cart-total');if(total)total.textContent=cart.reduce((s,x)=>s+x.price,0)+'$';}function toggleCart(){document.getElementById('cart-panel')?.classList.toggle('open')}function toggleMenu(){document.querySelector('nav')?.classList.toggle('show')}function toast(msg){const el=document.getElementById('toast');if(!el)return;el.textContent=msg;el.classList.add('show');setTimeout(()=>el.classList.remove('show'),2200)}function checkout(){if(!cart.length){toast('السلة فارغة!');return}toast('هذه نسخة تجريبية — اربط الدفع قبل استقبال الطلبات.')}function filterProducts(){const q=(document.getElementById('search')?.value||'').toLowerCase();document.querySelectorAll('#listing .product-card').forEach(c=>c.style.display=c.dataset.name.toLowerCase().includes(q)?'':'none')}function sendSupport(e){e.preventDefault();document.getElementById('support-note').textContent='تم تجهيز رسالتك في النموذج التجريبي. اربط النموذج بخدمة إرسال لتصل إليك الرسائل.';toast('تم إرسال النموذج تجريبياً')}

// ST STORE: short page loader, smooth internal navigation, and copy/drag popup suppression.
(function(){
  const loader=document.getElementById('st-page-loader');
  const hideLoader=()=>{if(loader){setTimeout(()=>loader.classList.add('st-loader-hide'),320)}};
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',hideLoader,{once:true});else hideLoader();
  document.querySelectorAll('a[href]').forEach(a=>{
    const href=a.getAttribute('href');
    if(!href || href.startsWith('#') || href.startsWith('mailto:') || href.startsWith('tel:') || a.target==='_blank' || /^https?:/i.test(href)) return;
    const target=new URL(href,location.href);
    if(target.origin!==location.origin || target.pathname===location.pathname) return;
    a.addEventListener('click',e=>{
      if(e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      e.preventDefault();
      if(loader) loader.classList.remove('st-loader-hide');
      setTimeout(()=>location.href=target.href,360);
    });
  });
  document.addEventListener('contextmenu',e=>{if(!e.target.closest('input,textarea,[contenteditable="true"]'))e.preventDefault()});
  document.addEventListener('dragstart',e=>{if(e.target.tagName==='IMG')e.preventDefault()});
  document.addEventListener('keydown',e=>{
    const tag=(e.target.tagName||'').toLowerCase();
    if(tag==='input'||tag==='textarea'||e.target.isContentEditable)return;
    if((e.ctrlKey||e.metaKey)&&['c','x','u','s'].includes(e.key.toLowerCase()))e.preventDefault();
  });
})();


// ST STORE product manager: browser-local catalog storage.
const ST_PRODUCTS_KEY='st_store_custom_products_v1';
function stGetProducts(){try{return JSON.parse(localStorage.getItem(ST_PRODUCTS_KEY)||'[]')}catch(e){return []}}
function stSaveProducts(items){localStorage.setItem(ST_PRODUCTS_KEY,JSON.stringify(items))}
function stCategoryName(key){return ({scripts:'سكربتات FiveM',maps:'المابات',bots:'بوتات Discord',vehicles:'السيارات',other:'أخرى'})[key]||'أخرى'}
function stRenderManaged(){
 const host=document.getElementById('managed-list');if(!host)return;
 const products=stGetProducts();const total=document.getElementById('product-total');if(total)total.textContent=products.length+' منتج';
 host.innerHTML=products.length?products.map(p=>`<div class="managed-item"><img src="${p.image||'assets/st-logo.png'}" alt=""><div><h3>${stEscape(p.name)}</h3><p>${stCategoryName(p.category)} · ${stEscape(p.description||'بدون وصف')}</p><b>${Number(p.price).toFixed(2)}$</b></div><button type="button" onclick="stDeleteProduct('${p.id}')">حذف</button></div>`).join(''):'<p class="empty">لم تضف أي منتجات بعد.</p>';
}
function stEscape(v){return String(v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
function stDeleteProduct(id){stSaveProducts(stGetProducts().filter(p=>p.id!==id));stRenderManaged();stRenderCatalog();toast('تم حذف المنتج')}
function stRenderCatalog(){
 const path=location.pathname.split('/').pop();
 const key=({ 'scripts.html':'scripts','maps.html':'maps','bots.html':'bots','vehicles.html':'vehicles' })[path];
 const host=document.getElementById('listing');if(!host)return;
 let section=document.getElementById('st-custom-products');
 if(!section){section=document.createElement('section');section.id='st-custom-products';section.className='section';section.style.padding='28px 0 0';host.parentElement.appendChild(section)}
 const products=stGetProducts().filter(p=>!key||p.category===key||p.category==='other');
 section.innerHTML=products.length?'<div class="section-head"><div><span class="eyebrow">ST STORE / YOUR PRODUCTS</span><h2>منتجات <em>مضافة حديثاً</em></h2></div></div><div class="product-grid">'+products.map(p=>`<article class="product-card user-product-card"><div class="product-visual" ${p.image?`style="background-image:linear-gradient(#09070d33,#09070d66),url('${p.image}')"`:''}><span>${stCategoryName(p.category)}</span><strong>${stEscape(p.name)}</strong></div><div class="product-info"><small>${stCategoryName(p.category)}</small><h3>${stEscape(p.name)}</h3><p style="font-size:11px;color:#a49bad">${stEscape(p.description||'')}</p><div class="product-bottom"><b>${Number(p.price).toFixed(2)}$</b><button onclick="addToCart('${stEscape(p.name).replace(/'/g,"&#39;")}',${Number(p.price)})">أضف للسلة +</button></div></div></article>`).join('')+'</div>':'';
}
document.addEventListener('DOMContentLoaded',()=>{
 const form=document.getElementById('product-form');
 const fileInput=document.getElementById('p-image');
 const preview=document.getElementById('image-preview');
 let chosenImage='';
 if(fileInput)fileInput.addEventListener('change',()=>{
  const f=fileInput.files&&fileInput.files[0];if(!f)return;
  if(f.size>1200000){toast('حجم الصورة كبير. اختر صورة أقل من 1.2MB');fileInput.value='';return}
  const reader=new FileReader();reader.onload=()=>{chosenImage=reader.result;preview.innerHTML=`<img src="${chosenImage}" alt="معاينة">`};reader.readAsDataURL(f);
 });
 if(form)form.addEventListener('submit',e=>{
  e.preventDefault();
  const name=document.getElementById('p-name').value.trim(),price=Number(document.getElementById('p-price').value);
  if(!name||!Number.isFinite(price)||price<0){toast('تحقق من اسم المنتج والسعر');return}
  const products=stGetProducts();products.unshift({id:String(Date.now())+Math.random().toString(16).slice(2),name,category:document.getElementById('p-category').value,price,description:document.getElementById('p-description').value.trim(),image:chosenImage});
  try{stSaveProducts(products);form.reset();chosenImage='';preview.innerHTML='<span>معاينة صورة المنتج</span>';stRenderManaged();toast('تمت إضافة المنتج بنجاح')}catch(err){toast('تعذر الحفظ. جرّب صورة أصغر')}
 });
 stRenderManaged();stRenderCatalog();
});
