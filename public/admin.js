const tabs={dashboard:['speedometer2','Dashboard'],bookings:['receipt','Booking'],messages:['chat-left-text','Pesan'],slides:['images','Hero slider'],destinations:['geo-alt','Destinasi'],gallery:['camera','Galeri'],testimonials:['chat-quote','Testimonial'],stories:['journal-richtext','Story Travelers'],users:['people','Customer'],settings:['gear','Pengaturan'],branding:['palette','Tampilan & Brand']};
const fields={slides:{title:'Judul',description:'Deskripsi kecil',image:'Gambar'},gallery:{title:'Judul',images:'Foto galeri'},
 destinations:{name:'Nama',country:'Negara',rating:'Rating',features:'Fasilitas & termasuk paket (pisahkan koma)',packages:'Paket hari:harga per orang (contoh 3:2500000, 7:3800000)',dates:'Tanggal trip (contoh 2027-01-16, 2027-02-13)',description:'Deskripsi destinasi (opsional)',hotel:'Nama hotel (opsional)',image:'Foto lokasi',hotelImage:'Foto hotel (opsional)'},
 testimonials:{name:'Nama pelanggan',role:'Keterangan (opsional)',quote:'Isi ulasan',rating:'Rating (1–5)',image:'Foto pelanggan (opsional)'},
 stories:{title:'Judul cerita',name:'Nama traveler',role:'Destinasi / trip (opsional)',story:'Cerita perjalanan',image:'Foto sampul (opsional)',images:'Foto tambahan'},
 about:{title:'Judul',profile:'Profil',vision:'Visi',image:'Gambar'},company:{whatsapp:'WhatsApp (format 628…)',email:'Email',address:'Alamat',bank:'Bank',account:'No. rekening',holder:'Atas nama',instagram:'Instagram URL',tiktok:'TikTok URL',youtube:'YouTube URL'}};
const brandColors=[['primary','Warna utama'],['secondary','Warna sekunder'],['accent','Warna aksen'],['text','Teks utama'],['muted','Teks sekunder'],['page','Latar halaman'],['surface','Latar kartu'],['border','Garis/border'],['navBackground','Latar navbar saat scroll'],['navText','Teks navbar saat scroll'],['navTopText','Teks navbar transparan'],['footerBackground','Latar footer'],['footerText','Teks footer'],['loginButton','Latar tombol login'],['loginButtonText','Teks tombol login']];
const table=(h,rows)=>`<div class="card overflow-x-auto !p-0"><table class="w-full text-left text-sm"><tr class="border-b text-zinc-500">${h.map(x=>`<th class="p-3 font-medium">${x}</th>`).join('')}</tr>${rows.map(r=>`<tr class="border-b">${r.map(c=>`<td class="p-3 align-top">${c}</td>`).join('')}</tr>`).join('')||'<tr><td class="p-6">Belum ada data</td></tr>'}</table></div>`;
const galleryImages=item=>Array.isArray(item.images)?item.images.filter(image=>typeof image==='string'&&image):item.image?[item.image]:[];
const itemImages=(type,item)=>type==='gallery'?galleryImages(item):Array.isArray(item.images)?item.images.filter(image=>typeof image==='string'&&image):[];
const galleryPreviewMarkup=images=>images.map((image,index)=>`<div class="gallery-admin-preview"><img src="${esc(image)}" alt="Foto galeri ${index+1}"><button type="button" data-gallery-remove="${index}" aria-label="Hapus foto ${index+1}"><i class="bi bi-x-lg"></i></button></div>`).join('')||'<p class="text-sm text-zinc-500">Belum ada foto dipilih.</p>';
const renderGalleryPreview=(container,images)=>{const preview=container.querySelector('[data-gallery-preview]');if(preview)preview.innerHTML=galleryPreviewMarkup(images)};
const bindGalleryRemovals=()=>document.querySelectorAll('[data-gallery-preview]').forEach(preview=>preview.onclick=event=>{const button=event.target.closest('[data-gallery-remove]');if(!button)return;
 const label=preview.closest('label'),hidden=label.querySelector('input[name="images"]'),images=JSON.parse(hidden.value||'[]');images.splice(Number(button.dataset.galleryRemove),1);hidden.value=JSON.stringify(images);renderGalleryPreview(label,images)});
const form=(id,type,v={},cancelable=false)=>`<form id="${id}" class="card mb-4 grid gap-3">${Object.entries(fields[type]).map(([k,l])=>k==='images'?`<label class="text-sm font-medium">${l} (bisa pilih beberapa, maks 3 MB per foto)<input type="file" data-up multiple accept="image/jpeg,image/png,image/webp" class="mt-1 block"><input type="hidden" name="images" value="${esc(JSON.stringify(itemImages(type,v)))}"><div data-gallery-preview class="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-4">${galleryPreviewMarkup(itemImages(type,v))}</div></label>`:['image','hotelImage'].includes(k)?`<label class="text-sm">${l} (maks 3 MB)<input type="file" data-up accept="image/jpeg,image/png,image/webp" class="block"><input type="hidden" name="${k}" value="${esc(v[k])}">${v[k]?`<img data-preview src="${esc(v[k])}" alt="Preview ${l}" class="mt-2 h-20 rounded object-cover">`:''}</label>`:k==='rating'?`<label class="text-sm font-medium">${l}<input class="inp" type="number" name="${k}" min="1" max="5" step="1" value="${esc(v[k]||5)}" required></label>`:['instagram','tiktok','youtube'].includes(k)?`<label class="text-sm font-medium">${l} (opsional)<input class="inp mt-1" type="url" name="${k}" value="${esc(v[k])}" placeholder="https://..." autocomplete="url"></label>`:`<label class="text-sm font-medium">${l}<textarea class="inp" name="${k}" rows="${['profile','description','features','quote'].includes(k)?4:k==='story'?7:1}" ${['description','hotel','role'].includes(k)?'':'required'}>${esc(v[k])}</textarea></label>`).join('')}${cancelable?'<div class="flex flex-wrap gap-2"><button type="submit" class="btn">Simpan</button><button type="button" data-cancel-item class="rounded-md border px-4 py-2">Batal</button></div>':'<button type="submit" class="btn justify-self-start">Simpan</button>'}</form>`;
const contentEditor=()=>`<button id="add-item" type="button" class="btn mb-4">Tambah Konten</button><div id="editor" hidden></div>`;
const imageSetting=(key,label,value,previewClass)=>`<label class="block text-sm font-medium">${label} (maks 3 MB)<input type="file" data-up accept="image/jpeg,image/png,image/webp" class="mt-2 block text-sm"><input type="hidden" name="${key}" value="${esc(value)}"><img data-preview src="${esc(value)}" alt="Preview ${label}" class="mt-2 ${previewClass} rounded object-contain"></label>`;
const brandingForm=value=>{const b=brandConfig(value);return `<form id="brand" class="card grid gap-6">
 <section><h2 class="mb-1 text-lg font-semibold">Logo dan gambar</h2><p class="mb-4 text-sm text-zinc-500">Gambar yang diunggah akan dipakai pada navbar, footer, dan panel halaman login.</p><div class="grid gap-4 md:grid-cols-2">${imageSetting('logo','Logo situs',b.logo,'h-16 max-w-56 bg-zinc-50 p-2')}${imageSetting('loginImage','Gambar panel login',b.loginImage,'h-36 w-full')}</div></section>
 <section><h2 class="mb-1 text-lg font-semibold">Palet warna</h2><p class="mb-4 text-sm text-zinc-500">Pilih warna tema situs. Navbar transparan menggunakan warna teks tersendiri di atas gambar hero.</p><div class="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">${brandColors.map(([key,label])=>`<label class="flex items-center justify-between gap-3 rounded-lg border border-zinc-200 p-3 text-sm">${label}<input type="color" name="${key}" value="${esc(b[key])}" aria-label="${label}" class="h-10 w-14 cursor-pointer rounded border bg-white p-1"></label>`).join('')}</div></section>
 <button class="btn justify-self-start">Simpan tampilan</button></form>`};
let D,S,unreadRefreshTimer;
function updateUnreadCounts(counts){document.querySelectorAll('[data-unread-count]').forEach(el=>{
 const count=Number(counts[el.dataset.unreadCount]||0);el.textContent=count;
 if(el.classList.contains('admin-unread-badge'))el.hidden=count===0})}
async function refreshUnreadCounts(){try{updateUnreadCounts(await api('/api/admin/unread-counts'))}
 catch(e){console.error('Gagal memperbarui notifikasi pesanan:',e);if(unreadRefreshTimer){clearInterval(unreadRefreshTimer);unreadRefreshTimer=null}}}
function closeAccountMenu(returnFocus=false){const toggle=$('#admin-menu-toggle'),menu=$('#admin-account-menu');if(!toggle||!menu)return;
 menu.hidden=true;toggle.setAttribute('aria-expanded','false');toggle.parentElement.classList.remove('is-open');
 if(returnFocus)toggle.focus()}
function setSidebar(open,returnFocus=false){const sidebar=$('#admin-sidebar'),toggle=$('#admin-sidebar-toggle'),backdrop=$('#admin-sidebar-backdrop');if(!sidebar||!toggle||!backdrop)return;
 const mobile=window.innerWidth<768;sidebar.classList.toggle('is-open',open);sidebar.inert=mobile&&!open;sidebar.setAttribute('aria-hidden',String(mobile&&!open));backdrop.hidden=!open;toggle.setAttribute('aria-expanded',String(open));
 toggle.setAttribute('aria-label',open?'Tutup menu':'Buka menu');toggle.innerHTML=`<i class="bi bi-${open?'x-lg':'list'}"></i>`;document.body.classList.toggle('admin-sidebar-open',open);
 if(returnFocus)toggle.focus()}
function uploads(){document.querySelectorAll('[data-up]').forEach(i=>i.onchange=async()=>{if(!i.files?.length)return;const form=i.closest('form'),b=form.querySelector('button[type="submit"]')||form.querySelector('button');b.disabled=true;
 try{if(i.multiple){const hidden=i.nextElementSibling,label=i.closest('label');let images=JSON.parse(hidden.value||'[]');
   for(const file of Array.from(i.files)){const fd=new FormData();fd.append('file',file);images.push((await api('/api/admin/upload','POST',fd)).url);hidden.value=JSON.stringify(images);renderGalleryPreview(label,images)}
   i.value=''
  }else{const fd=new FormData();fd.append('file',i.files[0]);const url=(await api('/api/admin/upload','POST',fd)).url;i.nextElementSibling.value=url;const preview=i.closest('label').querySelector('[data-preview]');if(preview)preview.src=url}}
 catch(e){alert(e.message);i.value=''}finally{b.disabled=false}});
 bindGalleryRemovals()}
const act=(a,id,label)=>`<button class="mr-3 underline" data-act="${a}" data-id="${id}">${label}</button>`;
async function load(){
 try{[D,S]=await Promise.all([api('/api/admin/data'),api('/api/site')]);applyBrandTheme(S.brand)}catch(e){location.href='/#login';return}
 const t=tabs[location.hash.slice(1)]?location.hash.slice(1):'dashboard';let c='';
 const bk=list=>table(['ID','Customer','Trip','Total','Bukti','Status'],list.map(b=>[`#${b.id}${b.admin_read_at?'':` <span class="admin-unread-badge">Belum dibaca</span>`}`,`${esc(b.name)}<br><a class="underline" href="https://wa.me/${esc(String(b.wa).replace(/^\+|^0/,m=>m==='0'?'62':''))}">${esc(b.wa)}</a>`,`${esc(b.destination)}<br>${esc(b.trip_date)}, ${esc(b.days)} hari, ${b.people} org`,rp(b.total),b.proof?`<a class="underline" target="_blank" href="/files/${b.proof}">Lihat</a>`:'Belum ada',`<div class="grid min-w-40 gap-2"><select class="inp" data-status="${b.id}" data-original-status="${esc(b.status)}">${['Belum bayar','Menunggu verifikasi','Lunas','Dibatalkan'].map(s=>`<option ${s===b.status?'selected':''}>${s}</option>`).join('')}</select><button class="btn justify-self-start px-3 py-1 text-xs" type="button" data-save-status="${b.id}" disabled>Simpan</button></div>`]));
 if(t==='bookings'&&D.bookings.some(b=>!b.admin_read_at)){try{await api('/api/admin/bookings/read','PUT',{ids:D.bookings.filter(b=>!b.admin_read_at).map(b=>b.id)});D.bookings.forEach(b=>{b.admin_read_at=b.admin_read_at||'read'})}catch(e){alert(`Gagal menandai booking telah dibuka: ${e.message}`)}}
 if(t==='messages'&&D.messages.some(m=>!m.admin_read_at)){try{await api('/api/admin/messages/read','PUT',{ids:D.messages.filter(m=>!m.admin_read_at).map(m=>m.id)});D.messages.forEach(m=>{m.admin_read_at=m.admin_read_at||'read'})}catch(e){alert(`Gagal menandai pesan telah dibuka: ${e.message}`)}}
 const unread={bookings:D.bookings.filter(b=>!b.admin_read_at).length,messages:D.messages.filter(m=>!m.admin_read_at).length};
 if(t==='dashboard'){const paid=D.bookings.filter(b=>b.status==='Lunas').reduce((a,b)=>a+Number(b.total),0);
  const cards=[['Pendapatan lunas',rp(paid)],['Total booking',D.bookings.length],['Booking belum dibaca',unread.bookings,'bookings'],['Customer',D.users.length],['Pesan masuk',D.messages.length],['Pesan belum dibaca',unread.messages,'messages']];
  c=`<div class="mb-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">${cards.map(([l,v,k])=>`<div class="card"><p class="text-sm font-medium">${l}</p><p class="mt-2 text-2xl font-bold" ${k?`data-unread-count="${k}"`:''}>${v}</p></div>`).join('')}</div><h2 class="mb-3 font-semibold">Booking terbaru</h2>${bk(D.bookings.slice(0,5))}`}
 else if(t==='bookings')c=bk(D.bookings);
 else if(t==='messages')c=table(['Pengirim','Pesan',''],D.messages.map(m=>[`${esc(m.name)}<br>${esc(m.email)}<br>${esc(m.wa)}`,esc(m.body),act('msg',m.id,'Hapus')]));
 else if(t==='users')c=table(['Nama','Email','WhatsApp','Aksi'],D.users.map(u=>[esc(u.name),esc(u.email),esc(u.wa),`<button class="btn px-3 py-1 text-xs" type="button" data-reset-user="${u.id}" data-user-name="${esc(u.name)}">Reset password</button>`]))+`<dialog id="reset-password-dialog" class="w-11/12 max-w-lg rounded-2xl border-0 p-6 shadow-xl backdrop:bg-black/50"><form id="reset-customer-password" class="grid gap-4">
 <h2 class="text-xl font-semibold">Reset password customer</h2><p>Customer: <strong id="reset-customer-name"></strong></p><p class="text-sm text-zinc-500">Sampaikan password baru melalui saluran pribadi. Sesi login customer yang lama akan berakhir.</p><input type="hidden" name="userId">
 <label class="text-sm font-medium">Password baru<input class="inp mt-1" type="password" name="password" minlength="8" maxlength="72" autocomplete="new-password" required></label>
 <label class="text-sm font-medium">Ulangi password<input class="inp mt-1" type="password" name="confirmPassword" minlength="8" maxlength="72" autocomplete="new-password" required></label>
 <div class="flex flex-wrap gap-2"><button type="submit" class="btn">Simpan password baru</button><button type="button" data-close-reset class="rounded-md border px-4 py-2">Batal</button></div>
 </form></dialog>`;
 else if(t==='settings')c=`<h2 class="mb-2 font-semibold">About Us</h2>${form('about','about',S.about)}<h2 class="mb-2 font-semibold">Kontak, rekening, dan media sosial</h2>${form('company','company',S.company)}`;
 else if(t==='branding')c=`<h2 class="mb-2 font-semibold">Pengaturan tampilan website</h2>${brandingForm(S.brand)}`;
 else if(t==='stories')c=contentEditor()+table(['Gambar','Judul cerita','Traveler',''],(S[t]||[]).map(x=>{const image=x.image||itemImages(t,x)[0];return [image?`<img src="${esc(image)}" alt="" class="h-12 w-16 rounded object-cover">`:'—',esc(x.title),esc(x.name),act('edit',x.id,'Edit')+act('del',x.id,'Hapus')]}));
 else c=contentEditor()+table(['Gambar','Nama',''],(S[t]||[]).map(x=>{const image=t==='gallery'?galleryImages(x)[0]:x.image;return [image?`<img src="${esc(image)}" class="h-12 rounded">`:'—',esc(x.name||x.title),act('edit',x.id,'Edit')+act('del',x.id,'Hapus')]}));
 $('#app').innerHTML=`<div id="admin-shell" class="admin-shell"><aside id="admin-sidebar" class="admin-sidebar" aria-label="Navigasi dashboard"><div class="admin-brand"><img data-admin-logo src="${esc(S.brand.logo)}" alt="Logo Vintana Trip"></div><nav id="admin-sidebar-nav" class="admin-sidebar-nav">${Object.entries(tabs).map(([k,[i,l]])=>{const count=k==='bookings'?unread.bookings:k==='messages'?unread.messages:0;return `<a href="#${k}" class="flex items-center justify-between rounded-md px-3 py-2 text-sm ${k===t?'bg-zinc-200 font-medium':''}"><span><i class="bi bi-${i} mr-2"></i>${l}</span>${['bookings','messages'].includes(k)?`<span class="admin-unread-badge" data-unread-count="${k}" ${count?'':'hidden'}>${count}</span>`:''}</a>`}).join('')}</nav></aside>
 <button id="admin-sidebar-backdrop" class="admin-sidebar-backdrop" type="button" aria-label="Tutup menu navigasi" hidden></button>
 <div class="admin-main"><header class="admin-header flex justify-between border-b px-6 py-3 text-sm"><div class="admin-header-start">
  <button id="admin-sidebar-toggle" class="admin-sidebar-toggle" type="button" aria-label="Buka menu" aria-expanded="false" aria-controls="admin-sidebar"><i class="bi bi-list"></i></button>
  <a href="/" class="admin-mobile-brand" aria-label="Vintana Trip"><img data-admin-logo src="${esc(S.brand.logo)}" alt="Logo Vintana Trip"></a>
  <a href="/" class="admin-view-site" target="_blank" rel="noopener noreferrer" aria-label="Lihat website di tab baru"><span>Lihat website</span><i class="bi bi-box-arrow-up-right"></i></a>
 </div><div class="admin-account">
  <button id="admin-menu-toggle" class="admin-account-toggle" type="button" aria-haspopup="true" aria-expanded="false" aria-controls="admin-account-menu"><span>Admin</span><i class="bi bi-chevron-down"></i></button>
  <div id="admin-account-menu" class="admin-account-menu" role="menu" hidden><button id="out" type="button" role="menuitem"><i class="bi bi-box-arrow-right"></i> Logout</button></div>
 </div></header><main class="p-6"><h1 class="mb-5 text-2xl font-bold">${tabs[t][1]}</h1>${c}</main></div></div>`;
 if(!unreadRefreshTimer){unreadRefreshTimer=setInterval(refreshUnreadCounts,30000);refreshUnreadCounts()}
 const bind=x=>{submit('#item',async v=>{if(t==='gallery'||t==='stories'){const images=JSON.parse(v.images||'[]');if(t==='gallery'&&!images.length)throw Error('Unggah minimal satu foto untuk galeri ini');v.images=images}
  await api('/api/admin/items/'+t,'POST',{...v,id:x});load()});uploads();
  const cancel=$('#editor [data-cancel-item]');if(cancel)cancel.onclick=()=>{$('#editor').hidden=true;$('#editor').innerHTML=''}};
 const showEditor=x=>{const editor=$('#editor');editor.innerHTML=form('item',t,x||{},true);editor.hidden=false;bind(x&&Number(x.id));editor.scrollIntoView({behavior:'smooth',block:'start'})};
 bind();
 const addItem=$('#add-item');if(addItem)addItem.onclick=()=>{const editor=$('#editor');if(editor.hidden)showEditor();else editor.scrollIntoView({behavior:'smooth',block:'start'})};
 ['about','company'].forEach(k=>submit('#'+k,async v=>{await api('/api/admin/settings/'+k,'PUT',v);alert('Tersimpan')}));
 submit('#brand',async v=>{const b=brandConfig(v);await api('/api/admin/settings/brand','PUT',b);S.brand=applyBrandTheme(b);document.querySelectorAll('[data-admin-logo]').forEach(img=>img.src=S.brand.logo);alert('Pengaturan tampilan tersimpan')});
 $('#admin-sidebar-toggle').onclick=()=>setSidebar(!$('#admin-sidebar').classList.contains('is-open'));
 $('#admin-sidebar-backdrop').onclick=()=>setSidebar(false,true);
 $('#admin-sidebar-nav').querySelectorAll('a').forEach(a=>a.onclick=()=>{setSidebar(false);if(a.hash===location.hash)load()});
 setSidebar(false);
 $('#admin-menu-toggle').onclick=()=>{const toggle=$('#admin-menu-toggle'),menu=$('#admin-account-menu'),open=menu.hidden;menu.hidden=!open;toggle.setAttribute('aria-expanded',String(open));toggle.parentElement.classList.toggle('is-open',open)};
 $('#out').onclick=async()=>{await api('/api/logout','POST');location.href='/'};
 document.querySelectorAll('[data-status]').forEach(s=>s.onchange=()=>{$(`[data-save-status="${s.dataset.status}"]`).disabled=s.value===s.dataset.originalStatus});
 document.querySelectorAll('[data-save-status]').forEach(b=>b.onclick=async()=>{const s=$(`[data-status="${b.dataset.saveStatus}"]`);if(!s||s.value===s.dataset.originalStatus)return;
  b.disabled=true;try{await api('/api/admin/bookings/'+b.dataset.saveStatus,'PUT',{status:s.value});await load()}catch(e){alert(e.message);b.disabled=false}});
 document.querySelectorAll('[data-reset-user]').forEach(button=>button.onclick=()=>{const dialog=$('#reset-password-dialog'),form=$('#reset-customer-password');
  form.reset();form.elements.userId.value=button.dataset.resetUser;$('#reset-customer-name').textContent=button.dataset.userName;dialog.showModal();form.elements.password.focus()});
 const resetDialog=$('#reset-password-dialog');
 if(resetDialog){resetDialog.querySelector('[data-close-reset]').onclick=()=>resetDialog.close();
  submit('#reset-customer-password',async(v,f)=>{if(v.password!==v.confirmPassword)throw Error('Password dan konfirmasi tidak sama');
   const result=await api(`/api/admin/users/${encodeURIComponent(v.userId)}/password`,'PUT',{password:v.password});
   f.reset();resetDialog.close();alert(result.message)})}
 document.querySelectorAll('[data-act]').forEach(b=>b.onclick=async()=>{const{act:a,id}=b.dataset;
  if(a==='edit'){showEditor(S[t].find(x=>x.id==id));return}
  if(!confirm('Hapus data ini?'))return;await api(`/api/admin/${a==='msg'?'messages':'items'}/${id}`,'DELETE');load()})}
document.addEventListener('click',e=>{const account=$('.admin-account');if(account&&!account.contains(e.target))closeAccountMenu()});
document.addEventListener('keydown',e=>{if(e.key!=='Escape')return;if($('#admin-account-menu')&&!$('#admin-account-menu').hidden)closeAccountMenu(true);if($('#admin-sidebar')?.classList.contains('is-open'))setSidebar(false,true)});
window.addEventListener('resize',()=>{if(window.innerWidth>=768)setSidebar(false)});
onhashchange=load;load();
