// Supabase shop bridge: shared by the single-page shop and account pages.
window.addEventListener('DOMContentLoaded', async()=>{
 const links=document.querySelector('header .bar');
 if(links&&!document.getElementById('accountLink')){const a=document.createElement('a');a.id='accountLink';a.href='./compte.html';a.className='btn ghost';a.textContent='Mon compte';links.append(a)}
 if(!window.EduLivreDB)return;
 try {
   const rows=await EduLivreDB.products();
   if(rows.length&&Array.isArray(window.BOOKS)){
    window.BOOKS=rows.map(p=>({id:p.id,t:p.name,f:p.category,n:p.features?.level||'Tous',a:p.description||'',p:Number(p.price_minor)/100,col:p.features?.color||'#04346E',h:!p.available}));
    window.dispatchEvent(new Event('edulivre-products-ready'));
   }
 } catch(e){console.warn('Supabase catalogue:',e.message)}
});
