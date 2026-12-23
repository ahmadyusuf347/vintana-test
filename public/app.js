let S,me,timer,brand=BRAND_DEFAULTS,navScrollHandler;
let siteLanguage=localStorage.getItem('vintana-language')==='en'?'en':'id';
const englishText={
 'Beranda':'Home','Destinasi':'Destinations','Galeri Trip':'Trip Gallery','Story Travelers':'Traveler Stories','Tentang Kami':'About Us','Kontak':'Contact',
 'Travelers':'Travelers','CERITA PARA TRAVELER':'TRAVELER STORIES','Cerita perjalanan dari sudut pandang mereka':'Journey stories, told by the travelers themselves.',
 'Lihat semua cerita':'View all stories','Baca cerita':'Read story','Kembali ke Story Travelers':'Back to Traveler Stories',
 'Cerita Perjalanan':'Travel Story','Cerita ini belum tersedia.':'This story is not available.',
 'Cerita perjalanan para traveler':'Stories from our travelers','Pengalaman nyata dari perjalanan yang telah mereka jalani bersama Vintana Trip.':'Real experiences from journeys they have taken with Vintana Trip.',
 'Belum ada cerita traveler.':'No traveler stories yet.',
 'Lihat Paket':'View Package','Akun':'Account','Akun saya':'My account','Logout':'Log out','PESAN SEKARANG':'BOOK NOW',
 'Dashboard':'Dashboard','Hotel':'Hotel','Traveler Vintana':'Vintana traveler',
 'Buka menu':'Open menu','Tutup menu':'Close menu','Slide kiri':'Previous slide','Slide kanan':'Next slide',
 'Lihat':'View','Foto sebelumnya':'Previous photo','Foto berikutnya':'Next photo','Tutup foto':'Close photo',
 'Temukan perjalanan dan pengalaman baru bersama Vintana Trip.':'Discover new journeys and experiences with Vintana Trip.',
 'Jelajahi':'Explore','Hubungi kami':'Contact us','Hak cipta dilindungi.':'All rights reserved.','Pilih bahasa':'Choose language',
 'TESTIMONI':'TESTIMONIAL','Cerita dari para traveler':'Stories from our travelers',
 'Pengalaman dan kesan mereka setelah menjelajahi destinasi bersama kami.':'Hear about their experiences exploring destinations with us.',
 'Testimoni pelanggan':'Customer testimonials','Testimoni sebelumnya':'Previous testimonial','Testimoni berikutnya':'Next testimonial',
 'Tampilkan testimoni ':'Show testimonial ','Cerita traveler akan tampil di sini setelah ditambahkan.':'Traveler stories will appear here once added.',
 'Jelajahi keindahan Indonesia dan temukan pengalaman perjalanan yang berkesan bersama Vintana Trip.':'Explore Indonesia and discover memorable travel experiences with Vintana Trip.',
 'Rating':'Rating','dari':'out of','Destinasi pilihan':'Featured destinations','Pilih destinasi':'Choose a destination',
 'Paket tidak ditemukan':'Package not found','Kembali ke destinasi':'Back to destinations','Semua destinasi':'All destinations',
 'Pemandangan':'Scenery','Lokasi tujuan trip':'Trip destination','Hotel untuk trip':'Hotel for this trip','foto':'photos',
 'hari':'days','orang':'people','total':'total','Tentang destinasi':'About the destination',
 'Jelajahi keindahan':'Discover the beauty of','Informasi hotel belum tersedia.':'Hotel information is not available yet.',
 'Foto hotel belum tersedia':'Hotel photo is not available yet.','Yang termasuk dalam paket':"What's included in the package",
 'Detail fasilitas paket belum tersedia.':'Package details are not available yet.','PILIH PAKET':'CHOOSE A PACKAGE',
 'Harga perjalanan':'Trip prices','Harga per orang':'Price per person','Paket perjalanan':'Travel package',
 'Pesan trip':'Book this trip','Pesan Trip':'Book a Trip','/ orang':'/ person','Lengkapi detail perjalanan untuk':'Complete trip details for',
 'bersama Vintana Trip.':'with Vintana Trip.','Penampil foto galeri':'Gallery photo viewer','Halo, saya':'Hello, I am',
 'Ini bukti transfer untuk booking':'This is the payment proof for booking',
 'Tujuan trip':'Trip destination','Bulan':'Month','Tanggal':'Date','Hari':'Duration','Jumlah orang':'Number of travelers',
 'Total:':'Total:','Konfirmasi booking':'Confirm booking','Login untuk booking':'Sign in to book',
 'Belum ada foto galeri.':'No gallery photos yet.',
 'Visi':'Vision','Nama':'Name','No. WhatsApp':'WhatsApp number','Pesan':'Message','KIRIM PESAN':'SEND MESSAGE',
 'Belum bayar':'Not paid',
 'Menunggu verifikasi':'Pending verification','Lunas':'Paid','Dibatalkan':'Cancelled',
 'SELAMAT DATANG KEMBALI':'WELCOME BACK','Masuk':'Sign in','Silakan masuk untuk melanjutkan perjalanan Anda.':'Sign in to continue your journey.',
 'Lupa password?':'Forgot your password?','Belum menerima email verifikasi?':"Haven't received a verification email?",
 'Kirim ulang':'Resend','Belum punya akun?':"Don't have an account?",'Daftar sekarang':'Create an account',
 'MULAI PETUALANGANMU':'START YOUR JOURNEY','Buat akun':'Create account',
 'Daftar untuk menyimpan booking dan merencanakan trip.':'Sign up to save bookings and plan your trips.',
 'Password (8–72 byte)':'Password (8-72 bytes)','DAFTAR':'SIGN UP','Sudah punya akun?':'Already have an account?',
 'PEMULIHAN AKUN':'ACCOUNT RECOVERY','Masukkan email akun Anda. Kami akan mengirim tautan untuk mengatur ulang password.':'Enter your account email. We will send you a link to reset your password.',
 'KIRIM TAUTAN':'SEND RESET LINK','Kembali ke login':'Back to sign in','Verifikasi email':'Email verification',
 'Memverifikasi alamat email...':'Verifying your email address...','Atur ulang password':'Reset password',
 'Password baru':'New password','Ulangi password':'Confirm password','Simpan password':'Save password',
 'Booking saya':'My bookings','Transfer ke':'Transfer to','a.n.':'in the name of','lalu unggah bukti dan kirim juga lewat WhatsApp.':'then upload your proof of payment and send it via WhatsApp.',
 'Status:':'Status:','Unggah bukti':'Upload proof of payment','Kirim via WA':'Send via WhatsApp',
 'Belum ada booking.':'No bookings yet.','Bukti terkirim':'Proof submitted.','Bukti pembayaran sudah diunggah.':'Payment proof has been uploaded.','Unduh invoice PDF':'Download invoice PDF','Pesan terkirim':'Message sent.',
 'Silakan login dulu':'Please sign in first','Akses ditolak':'Access denied',
 'Isi nama, email, No. WhatsApp yang valid, dan password minimal 8 karakter (maksimal 72 byte)':'Enter your name, a valid email and WhatsApp number, and a password of 8-72 characters (maximum 72 bytes).',
 'Layanan email belum dikonfigurasi. Hubungi administrator.':'Email service is not configured. Please contact the administrator.',
 'Email sudah terdaftar':'This email is already registered.',
 'Akun sudah dibuat, tetapi email verifikasi belum terkirim. Gunakan fitur kirim ulang verifikasi.':'Your account was created, but the verification email could not be sent. Please resend the verification email.',
 'Email atau password salah':'Incorrect email or password.',
 'Email belum diverifikasi. Gunakan tombol kirim ulang email verifikasi.':'Your email is not verified. Use the resend verification button.',
 'Tautan verifikasi tidak valid atau kedaluwarsa':'The verification link is invalid or has expired.',
 'Email berhasil diverifikasi. Silakan masuk.':'Email verified successfully. Please sign in.',
 'Masukkan alamat email yang valid':'Please enter a valid email address.',
 'Jika akun tersebut terdaftar dan belum diverifikasi, tautan verifikasi akan dikirim.':'If the account exists and is not yet verified, a verification link will be sent.',
 'Jika email terdaftar dan terverifikasi, tautan reset password akan dikirim.':'If the email is registered and verified, a password reset link will be sent.',
 'Tautan tidak valid atau password harus 8–72 byte':'The link is invalid or the password must be 8-72 bytes.',
 'Tautan reset password tidak valid atau kedaluwarsa':'The password reset link is invalid or has expired.',
 'Password berhasil diperbarui. Silakan masuk.':'Password updated successfully. Please sign in.',
 'Password dan konfirmasi tidak sama':'The password and confirmation do not match.',
 'Nama, email, dan pesan wajib diisi':'Name, email, and message are required.',
 'Pilihan trip tidak valid':'The selected trip is not valid.',
 'Pilih gambar JPG/PNG/WEBP maksimal 3 MB':'Choose a JPG, PNG, or WEBP image up to 3 MB.',
 'File maksimal 3 MB':'File size must not exceed 3 MB.','Terjadi kesalahan server':'A server error occurred.',
 'Booking tidak ditemukan':'Booking not found.','Masukkan email akun Anda terlebih dahulu.':'Enter your account email first.',
 'Gagal, coba lagi':'Something went wrong. Please try again.'
};
const tr=text=>{if(siteLanguage!=='en')return text;
 const verificationLink=String(text).match(/^Tautan verifikasi telah dikirim ke (.+)\. Verifikasi email sebelum masuk\.$/);
 if(verificationLink)return `A verification link was sent to ${verificationLink[1]}. Verify your email before signing in.`;
 return englishText[text]||text};
window.vintanaTranslate=tr;
document.documentElement.lang=siteLanguage;
const languageControl=className=>`<div class="site-footer-language ${className||''}" role="group" aria-label="${tr('Pilih bahasa')}"><button type="button" data-language="id" aria-pressed="${siteLanguage==='id'}">IND</button><span aria-hidden="true">|</span><button type="button" data-language="en" aria-pressed="${siteLanguage==='en'}">ENG</button></div>`;
const menu=[['home','Beranda'],['destination','Destinasi'],['about','Tentang Kami'],['contact','Kontak']];
const footerMenu=[['home','Beranda'],['destination','Destinasi'],['gallery','Galeri Trip'],['stories','Story Travelers'],['about','Tentang Kami'],['contact','Kontak']];
const wrap=(t,c)=>`<section class="mx-auto max-w-6xl px-5 pb-20 pt-32"><h1 class="mb-8 text-4xl font-extralight text-sea">${t}</h1>${c}</section>`;
const price=n=>siteLanguage==='en'?'IDR '+Number(n).toLocaleString('en-US'):rp(n);
const low=d=>Math.min(...d.packages.split(',').map(x=>+x.split(':')[1]));
const packageOptions=d=>d.packages.split(',').map(x=>x.trim().split(':')).filter(x=>x.length===2&&x[0]&&Number(x[1])>0);
const galleryData=()=> (S.gallery||[]).map(g=>({title:g.title||'Gallery Trip',images:Array.isArray(g.images)?g.images.filter(image=>typeof image==='string'&&image):g.image?[g.image]:[]})).filter(g=>g.images.length);
const storyPhotos=story=>[...new Set([story.image,...(Array.isArray(story.images)?story.images:[])].filter(image=>typeof image==='string'&&image))];
const icons={Hotel:'house',Breakfast:'cup-hot','Guided Tours':'map'};
const authFeedback=(id,message,kind='success')=>{const el=$('#'+id);if(!el)return;el.textContent=tr(message);el.dataset.kind=kind;el.hidden=false};
const card=d=>`<article class="item group rounded-2xl bg-white p-3 ring-1 ring-zinc-200">
<div class="relative overflow-hidden rounded-xl"><img src="${esc(d.image)}" alt="${esc(d.name)}" class="h-64 w-full object-cover transition duration-500 group-hover:scale-110">
<a href="#booking/${d.id}" class="absolute inset-0 flex items-center justify-center bg-sea/70 opacity-0 transition group-hover:opacity-100 focus:opacity-100"><span class="cta">${tr('Pesan trip')} <i class="bi bi-arrow-up-right"></i></span></a></div>
<p class="mt-3 text-xs font-semibold">${esc(d.country)}</p><h3 class="text-xl font-medium">${esc(d.name)}</h3>
<p class="text-sm"><i class="bi bi-star-fill"></i> ${esc(d.rating)} <span class="ml-4">${esc(d.packages.split(':')[0])} ${tr('hari')}</span></p>
<p class="my-3 flex flex-wrap gap-4 border-y py-3 text-xs">${d.features.split(',').map(f=>`<span><i class="bi bi-${icons[f.trim()]||'check-circle'}"></i> ${esc(f)}</span>`).join('')}</p>
<div class="flex items-center justify-between"><b class="text-xl font-medium">${price(low(d))}</b><a class="cta !px-4" href="#package/${d.id}">${tr('Lihat Paket')} <i class="bi bi-arrow-right arrow-through arrow-through-horizontal"></i></a></div></article>`;
const grid=()=>`<div class="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">${S.destinations.map(card).join('')}</div>`;
const testimonialMarkup=t=>{const rating=Math.max(1,Math.min(5,Number(t.rating)||5)),avatar=t.image?`<img class="testimonial-avatar" src="${esc(t.image)}" alt="${esc(t.name)}">`:`<span class="testimonial-avatar testimonial-avatar-placeholder" aria-hidden="true">${esc(String(t.name||'?').trim().charAt(0).toUpperCase())}</span>`;
 return `<article class="testimonial-card" role="group" aria-roledescription="slide"><div class="testimonial-avatar-wrap">${avatar}<span class="testimonial-quote-mark"><i class="bi bi-quote"></i></span></div><div class="testimonial-stars" aria-label="${tr('Rating')} ${rating} ${tr('dari')} 5">${Array.from({length:5},(_,i)=>`<i class="bi ${i<rating?'bi-star-fill':'bi-star'}" aria-hidden="true"></i>`).join('')}</div><blockquote>${esc(t.quote)}</blockquote><h3>${esc(t.name)}</h3><p>${esc(t.role||tr('Traveler Vintana'))}</p></article>`};
const travelerStoryCard=t=>{const image=storyPhotos(t)[0],title=esc(t.title||tr('Cerita Perjalanan')),destination=esc(t.role||tr('Traveler Vintana'));
 return `<a class="traveler-story-card" href="#story/${t.id}" aria-label="${tr('Baca cerita')}: ${title}">${image?`<img class="traveler-story-cover" src="${esc(image)}" alt="" loading="lazy">`:`<span class="traveler-story-cover traveler-story-cover-placeholder" aria-hidden="true"><i class="bi bi-compass"></i></span>`}<span class="traveler-story-overlay"><strong class="traveler-story-title">${title}</strong><span class="traveler-story-footer"><span class="traveler-story-link">${tr('Baca cerita')} <i class="bi bi-arrow-up-right"></i></span><span class="traveler-story-meta">${destination}</span></span></span></a>`};
const travelerStoriesSection=()=>{const entries=(S.stories||[]).slice(0,3);return `<section class="traveler-stories-home" aria-labelledby="traveler-stories-home-title"><div class="traveler-stories-home-heading"><div><p class="testimonial-kicker">${tr('CERITA PARA TRAVELER')}</p><h2 id="traveler-stories-home-title">${tr('Story Travelers')}</h2><p>${tr('Cerita perjalanan dari sudut pandang mereka')}</p></div><a class="traveler-stories-more" href="#stories">${tr('Lihat semua cerita')} <i class="bi bi-arrow-right"></i></a></div>${entries.length?`<div class="traveler-stories-grid">${entries.map(travelerStoryCard).join('')}</div>`:`<p class="traveler-stories-empty">${tr('Belum ada cerita traveler.')}</p>`}</section>`};
const testimonialSection=()=>{const entries=S.testimonials||[];return `<section class="testimonial-section" aria-labelledby="testimonials-title">
 <div class="testimonial-heading"><p class="testimonial-kicker">${tr('TESTIMONI')}</p><h2 id="testimonials-title">${tr('Cerita dari para traveler')}</h2><p>${tr('Pengalaman dan kesan mereka setelah menjelajahi destinasi bersama kami.')}</p></div>
 ${entries.length?`<div class="testimonial-carousel" role="region" aria-label="${tr('Testimoni pelanggan')}">
  ${entries.length>1?`<button class="testimonial-arrow" data-test-step="-1" aria-label="${tr('Testimoni sebelumnya')}"><i class="bi bi-arrow-left"></i></button>`:''}
  <div id="testimonial-card">${testimonialMarkup(entries[0])}</div>
  ${entries.length>1?`<button class="testimonial-arrow" data-test-step="1" aria-label="${tr('Testimoni berikutnya')}"><i class="bi bi-arrow-right"></i></button>`:''}
 </div>${entries.length>1?`<div class="testimonial-dots">${entries.map((_,i)=>`<button data-test-index="${i}" aria-label="${tr('Tampilkan testimoni ')}${i+1}" aria-current="${i===0?'true':'false'}"></button>`).join('')}</div>`:''}`:
 `<article class="testimonial-card testimonial-empty"><div class="testimonial-avatar-wrap"><span class="testimonial-avatar testimonial-avatar-placeholder"><i class="bi bi-chat-heart"></i></span><span class="testimonial-quote-mark"><i class="bi bi-quote"></i></span></div><p class="testimonial-empty-copy">${tr('Cerita traveler akan tampil di sini setelah ditambahkan.')}</p></article>`}
 </section>`};

function nav(page){const navLink=([k,l])=>`<a href="#${k}" class="border-b-2 py-1 ${k===page?'border-ocean':'border-transparent'}" ${k===page?'aria-current="page"':''}>${tr(l)}</a>`;
 const travelersActive=['gallery','stories','story'].includes(page),links=[...menu.slice(0,2).map(navLink),`<div class="site-nav-dropdown"><button id="travelers-toggle" class="site-nav-dropdown-toggle border-b-2 py-1 ${travelersActive?'border-ocean':'border-transparent'}" type="button" aria-expanded="false" aria-controls="travelers-menu"><span>${tr('Travelers')}</span><i class="bi bi-chevron-down" aria-hidden="true"></i></button><div id="travelers-menu" class="site-nav-dropdown-menu"><a href="#gallery" ${page==='gallery'?'aria-current="page"':''}>${tr('Galeri Trip')}</a><a href="#stories" ${['stories','story'].includes(page)?'aria-current="page"':''}>${tr('Story Travelers')}</a></div></div>`,...menu.slice(2).map(navLink)].join('');
 closeMenu(false);
 if(navScrollHandler)window.removeEventListener('scroll',navScrollHandler);
 $('#nav').innerHTML=`<nav id="site-navbar" class="site-nav is-scrolled text-sm font-semibold">
 <a href="#home"><img src="${esc(brand.logo)}" alt="Vintana Trip" class="site-nav-logo"></a>
 <button id="menu-toggle" class="site-nav-toggle" aria-label="${tr('Buka menu')}" aria-expanded="false" aria-controls="menu-panel"><i class="bi bi-list"></i></button>
 <div id="menu-panel" class="site-nav-panel" aria-hidden="true">
  <div class="site-nav-links">${links}</div>
  <div class="site-nav-actions">${me?`<div id="site-account" class="site-account">
   <button id="site-account-toggle" class="site-account-toggle" type="button" aria-haspopup="true" aria-expanded="false" aria-controls="site-account-menu"><span>${me.role==='admin'?'Admin':tr('Akun')}</span><i class="bi bi-chevron-down"></i></button>
   <div id="site-account-menu" class="site-account-menu" role="menu" hidden><a href="${me.role==='admin'?'/admin.html':'#account'}" role="menuitem">${me.role==='admin'?tr('Dashboard'):tr('Akun saya')}</a><button id="out" class="account-logout" type="button" role="menuitem"><i class="bi bi-box-arrow-right"></i> ${tr('Logout')}</button></div>
  </div>`:`<a class="nav-login" href="#login"><span class="nav-login-label">${tr('Masuk')}</span><span class="nav-login-arrow"><i class="bi bi-arrow-up-right arrow-through"></i></span></a>`}</div>
 </div><button id="menu-backdrop" class="site-nav-backdrop" aria-label="${tr('Tutup menu')}" tabindex="-1"></button></nav>`;
 const navbar=$('#site-navbar');
 navScrollHandler=()=>{const atTop=page==='home'&&window.scrollY<=16;navbar.classList.toggle('is-at-top',atTop);navbar.classList.toggle('is-scrolled',!atTop)};
 navScrollHandler();window.addEventListener('scroll',navScrollHandler,{passive:true});
 const toggle=$('#menu-toggle'),panel=$('#menu-panel');
 toggle.onclick=()=>panel.classList.contains('is-open')?closeMenu(true):openMenu();
 $('#menu-backdrop').onclick=()=>closeMenu(true);
 panel.querySelectorAll('a').forEach(a=>a.onclick=()=>closeMenu(false));
 const travelersToggle=$('#travelers-toggle');
 travelersToggle.onclick=()=>{const open=travelersToggle.getAttribute('aria-expanded')!=='true';travelersToggle.setAttribute('aria-expanded',String(open))};
 const accountToggle=$('#site-account-toggle');
 if(accountToggle)accountToggle.onclick=()=>{const menu=$('#site-account-menu'),open=menu.hidden;menu.hidden=!open;accountToggle.setAttribute('aria-expanded',String(open));accountToggle.parentElement.classList.toggle('is-open',open)};
 if($('#out'))$('#out').onclick=async()=>{closeSiteAccountMenu();closeMenu(false);await api('/api/logout','POST');me=null;location.hash='home';render()}}

function closeSiteAccountMenu(returnFocus=false){const toggle=$('#site-account-toggle'),menu=$('#site-account-menu');if(!toggle||!menu)return;
 menu.hidden=true;toggle.setAttribute('aria-expanded','false');toggle.parentElement.classList.remove('is-open');
 if(returnFocus)toggle.focus()}
document.addEventListener('click',e=>{const account=$('#site-account');if(account&&!account.contains(e.target))closeSiteAccountMenu();
 const dropdown=$('.site-nav-dropdown');if(dropdown&&!dropdown.contains(e.target)){const toggle=$('#travelers-toggle');toggle?.setAttribute('aria-expanded','false')}});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&$('#site-account-menu')&&!$('#site-account-menu').hidden)closeSiteAccountMenu(true)});

function openMenu(){const panel=$('#menu-panel'),toggle=$('#menu-toggle');if(!panel||!toggle)return;
 $('#site-navbar').classList.add('is-menu-open');
 panel.classList.add('is-open');panel.setAttribute('aria-hidden','false');toggle.setAttribute('aria-expanded','true');
 toggle.setAttribute('aria-label',tr('Tutup menu'));toggle.innerHTML='<i class="bi bi-x-lg"></i>';document.body.classList.add('menu-open')}
function closeMenu(returnFocus){const panel=$('#menu-panel'),toggle=$('#menu-toggle');if(!panel||!toggle)return;
 $('#site-navbar').classList.remove('is-menu-open');
 $('#travelers-toggle')?.setAttribute('aria-expanded','false');
 panel.classList.remove('is-open');panel.setAttribute('aria-hidden','true');toggle.setAttribute('aria-expanded','false');
 toggle.setAttribute('aria-label',tr('Buka menu'));toggle.innerHTML='<i class="bi bi-list"></i>';document.body.classList.remove('menu-open');
 if(returnFocus)toggle.focus()}
document.addEventListener('keydown',e=>{if(e.key!=='Escape')return;const travelersToggle=$('#travelers-toggle');if(travelersToggle?.getAttribute('aria-expanded')==='true'){travelersToggle.setAttribute('aria-expanded','false');travelersToggle.focus();return}if($('#menu-panel')?.classList.contains('is-open'))closeMenu(true)});
window.addEventListener('resize',()=>{if(window.innerWidth>=768&&$('#menu-panel')?.classList.contains('is-open'))closeMenu(false)});

function footer(){const c=S.company;$('#footer').innerHTML=`<div class="site-footer">
 <div class="site-footer-content">
  <div><a href="#home" class="site-footer-brand"><img src="${esc(brand.logo)}" alt="Vintana Trip" class="h-14"></a>
   <p class="mt-3 max-w-6xl text-sm">${tr('Temukan perjalanan dan pengalaman baru bersama Vintana Trip.')}</p></div>
  <div><h2 class="site-footer-heading">${tr('Jelajahi')}</h2><div class="site-footer-links">${footerMenu.map(([k,l])=>`<a href="#${k}">${tr(l)}</a>`).join('')}</div></div>
  <div><h2 class="site-footer-heading">${tr('Hubungi kami')}</h2><div class="site-footer-links">
   <a href="mailto:${encodeURIComponent(c.email)}"><i class="bi bi-envelope"></i> ${esc(c.email)}</a>
   <a href="https://wa.me/${String(c.whatsapp).replace(/\D/g,'')}" target="_blank" rel="noopener"><i class="bi bi-whatsapp"></i> ${esc(c.whatsapp)}</a>
   <p><i class="bi bi-geo-alt"></i> ${esc(c.address)}</p>
  </div></div>
 </div><div class="site-footer-bottom"><span>&copy; ${new Date().getFullYear()} Vintana Trip. ${tr('Hak cipta dilindungi.')}</span>${languageControl('')}</div>
 </div>`;
 document.querySelectorAll('[data-language]').forEach(button=>button.onclick=()=>{const selected=button.dataset.language;if(selected===siteLanguage)return;
  const scrollY=window.scrollY,restoreFocus=button===document.activeElement;siteLanguage=selected;localStorage.setItem('vintana-language',siteLanguage);document.documentElement.lang=siteLanguage;
  render();window.scrollTo(0,scrollY);if(restoreFocus)document.querySelector(`[data-language="${selected}"]`)?.focus()})}

const pages={
home(){return `<section class="relative h-screen min-h-[560px] overflow-hidden text-white">${S.slides.map((s,i)=>`<div class="slide hero-slider-slide absolute inset-0 flex items-center justify-center bg-cover bg-center ${i?'':'is-active'}" style="background-image:url('${esc(s.image)}')"><div class="hero-slider-copy"><h1 class="hero-slider-title text-6xl md:text-9xl">${esc(s.title)}</h1><p class="hero-slider-description">${tr('Jelajahi keindahan Indonesia dan temukan pengalaman perjalanan yang berkesan bersama Vintana Trip.')}</p></div><div class="hero-slider-actions"><a href="#destination" class="cta hero-slider-booking">${tr('Booking Now')} <i class="bi bi-arrow-up-right arrow-through"></i></a></div></div>`).join('')}
<div class="hero-slider-controls"><div class="hero-slider-pagination"><span data-slide-current>01</span><span class="hero-slider-separator">/</span><span data-slide-total>${String(S.slides.length).padStart(2,'0')}</span><div class="hero-slider-progress" aria-hidden="true">${S.slides.map((_,i)=>`<span class="${i===0?'is-active':''}"></span>`).join('')}</div></div><div class="hero-slider-arrows">${[['left',-1],['right',1]].map(([a,n])=>`<button class="hero-slider-arrow" data-step="${n}" aria-label="${tr(a==='left'?'Slide kiri':'Slide kanan')}" type="button"><i class="bi bi-arrow-${a}"></i></button>`).join('')}</div></div></section>
<section class="mx-auto max-w-6xl px-5 py-16"><h2 class="mb-8 text-3xl font-extralight text-sea">${tr('Destinasi pilihan')}</h2>${grid()}</section>${testimonialSection()}${travelerStoriesSection()}`},
destination(id){if(id)return pages.package(id);return wrap(tr('Pilih destinasi'),grid())},
package(id){const d=S.destinations.find(x=>String(x.id)===String(id));if(!d)return wrap(tr('Paket tidak ditemukan'),`<a class="underline" href="#destination">${tr('Kembali ke destinasi')}</a>`);
 const inclusions=d.features.split(',').map(x=>x.trim()).filter(Boolean),options=packageOptions(d);
 return `<section class="mx-auto max-w-6xl px-5 pb-20 pt-32">
  <a href="#destination" class="mb-5 inline-flex items-center gap-2 text-sm text-sea"><i class="bi bi-arrow-left"></i> ${tr('Semua destinasi')}</a>
  <div class="package-hero"><img src="${esc(d.image)}" alt="${tr('Pemandangan')} ${esc(d.name)}"><div class="package-hero-shade"></div><div class="package-hero-copy"><p>${esc(d.country)}</p><h1>${esc(d.name)}</h1><p><i class="bi bi-star-fill"></i> ${esc(d.rating)} <span class="ml-3">${options.map(x=>esc(x[0])+' '+tr('hari')).join(' · ')}</span></p></div></div>
  <div class="mt-8 grid gap-6 lg:grid-cols-2">
   <article class="card"><h2 class="mb-3 text-2xl font-semibold text-sea">${tr('Tentang destinasi')}</h2><p class="mb-5 text-sm leading-7">${esc(d.description||`${tr('Jelajahi keindahan')} ${d.name} ${tr('bersama Vintana Trip.')}`)}</p>
    <img src="${esc(d.image)}" alt="${tr('Lokasi tujuan trip')} ${esc(d.name)}" class="h-64 w-full rounded-xl object-cover">
   </article>
   <article class="card"><h2 class="mb-3 text-2xl font-semibold text-sea">${tr('Hotel')}</h2><p class="mb-4 text-sm">${esc(d.hotel||tr('Informasi hotel belum tersedia.'))}</p>
    ${d.hotelImage?`<img src="${esc(d.hotelImage)}" alt="${tr('Hotel untuk trip')} ${esc(d.name)}" class="h-64 w-full rounded-xl object-cover">`:`<div class="hotel-placeholder"><i class="bi bi-house-door"></i><span>${tr('Foto hotel belum tersedia')}</span></div>`}
   </article>
  </div>
  <section class="card mt-6"><h2 class="mb-4 text-2xl font-semibold text-sea">${tr('Yang termasuk dalam paket')}</h2>
   ${inclusions.length?`<ul class="grid gap-3 sm:grid-cols-2">${inclusions.map(x=>`<li class="flex items-center gap-3"><i class="bi bi-check-circle-fill text-sea"></i><span>${esc(x)}</span></li>`).join('')}</ul>`:`<p class="text-sm text-zinc-500">${tr('Detail fasilitas paket belum tersedia.')}</p>`}
  </section>
  <section class="mt-10"><div class="mb-5 flex flex-wrap items-end justify-between gap-3"><div><p class="text-sm font-semibold text-sea">${tr('PILIH PAKET')}</p><h2 class="text-3xl font-semibold">${tr('Harga perjalanan')}</h2></div><p class="text-sm text-zinc-500">${tr('Harga per orang')}</p></div>
   <div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">${options.map(([days,amount])=>`<article class="card flex flex-col gap-3"><p class="text-sm text-zinc-500">${tr('Paket perjalanan')}</p><h3 class="text-2xl font-semibold">${esc(days)} ${tr('hari')}</h3><p class="text-xl font-semibold text-sea">${price(Number(amount))}<span class="text-sm font-normal text-zinc-500"> ${tr('/ orang')}</span></p><a class="cta mt-2 w-full" href="#booking/${d.id}/${encodeURIComponent(days)}">${tr('Pesan trip')} <i class="bi bi-arrow-right"></i></a></article>`).join('')}</div>
  </section>
 </section>`},
booking(id,days){const d=S.destinations.find(x=>String(x.id)===String(id));if(!d)return wrap(tr('Pilih destinasi'),grid());return wrap(tr('Pesan Trip'),`<div class="mx-auto max-w-3xl"><p class="mb-6 text-zinc-500">${tr('Lengkapi detail perjalanan untuk')} <b class="text-sea">${esc(d.name)}</b>.</p><form id="book" class="card grid gap-4 md:grid-cols-2">
<label class="text-sm">${tr('Tujuan trip')}<select class="inp" name="dest">${S.destinations.map(d=>`<option value="${d.id}" ${d.id==id?'selected':''}>${esc(d.name)}</option>`).join('')}</select></label>
<label class="text-sm">${tr('Bulan')}<select class="inp" id="month"></select></label><label class="text-sm">${tr('Tanggal')}<select class="inp" name="date" required></select></label>
<label class="text-sm">${tr('Hari')}<select class="inp" name="days"></select></label>${field('people',tr('Jumlah orang'),'number','min="1" max="50" value="1" required')}
<p class="self-end text-2xl">${tr('Total:')} <b id="total"></b></p><button class="cta md:col-span-2">${me?tr('Konfirmasi booking'):tr('Login untuk booking')}</button></form></div>`)},
gallery(){const groups=galleryData();return wrap(tr('Galeri Trip'),groups.length?`<div class="columns-1 gap-4 sm:columns-2 lg:columns-3">${groups.map((g,gi)=>`<figure class="item mb-4"><button class="gallery-thumbnail" type="button" data-gallery-group="${gi}" data-gallery-photo="0" aria-label="${tr('Lihat')} ${g.images.length} ${tr('foto')}: ${esc(g.title)}"><img class="w-full rounded-xl" src="${esc(g.images[0])}" alt="${esc(g.title)}" loading="lazy"></button><figcaption class="mt-1 text-sm">${esc(g.title)}</figcaption></figure>`).join('')}</div>
<dialog id="gallery-viewer" class="gallery-viewer" aria-label="${tr('Penampil foto galeri')}"><button id="gallery-viewer-close" class="gallery-viewer-close" type="button" aria-label="${tr('Tutup foto')}"><i class="bi bi-x-lg"></i></button><div class="gallery-viewer-stage"><button class="gallery-viewer-arrow" data-gallery-prev type="button" aria-label="${tr('Foto sebelumnya')}"><i class="bi bi-chevron-left"></i></button><figure class="gallery-viewer-figure"><img id="gallery-viewer-image" alt=""><figcaption class="gallery-viewer-caption"><span id="gallery-viewer-title"></span><span id="gallery-viewer-count" aria-live="polite"></span></figcaption></figure><button class="gallery-viewer-arrow" data-gallery-next type="button" aria-label="${tr('Foto berikutnya')}"><i class="bi bi-chevron-right"></i></button></div></dialog>`
:`<p class="card text-zinc-500">${tr('Belum ada foto galeri.')}</p>`)},
stories(){const entries=S.stories||[];return wrap(tr('Story Travelers'),`<section class="traveler-stories-page">${entries.length?`<div class="traveler-stories-grid">${entries.map(travelerStoryCard).join('')}</div>`:`<p class="traveler-stories-empty">${tr('Belum ada cerita traveler.')}</p>`}</section>`)},
story(id){const entry=(S.stories||[]).find(item=>String(item.id)===String(id));if(!entry)return wrap(tr('Cerita Perjalanan'),`<p class="card text-zinc-500">${tr('Cerita ini belum tersedia.')}</p><a class="mt-5 inline-flex items-center gap-2 text-sea underline" href="#stories"><i class="bi bi-arrow-left"></i>${tr('Kembali ke Story Travelers')}</a>`);
 const photos=storyPhotos(entry),paragraphs=String(entry.story||'').split(/\n\s*\n/).filter(Boolean).map(part=>`<p>${esc(part).replace(/\n/g,'<br>')}</p>`).join('');
 return wrap(esc(entry.title||tr('Cerita Perjalanan')),`<article class="traveler-story-detail"><a class="traveler-story-back" href="#stories"><i class="bi bi-arrow-left"></i>${tr('Kembali ke Story Travelers')}</a><header class="traveler-story-detail-heading"><p class="testimonial-kicker">${tr('CERITA PARA TRAVELER')}</p><p class="traveler-story-detail-meta">${esc(entry.name)}${entry.role?` <span aria-hidden="true">·</span> ${esc(entry.role)}`:''}</p></header>${photos.length?`<div class="traveler-story-gallery">${photos.map((image,index)=>`<img src="${esc(image)}" alt="${esc(entry.title)} — ${index+1}" loading="lazy">`).join('')}</div>`:''}<div class="traveler-story-body">${paragraphs}</div></article>`)},
about(){const a=S.about;return wrap(esc(a.title),`<div class="grid gap-8 md:grid-cols-2"><img class="rounded-2xl" src="${esc(a.image)}" alt=""><div class="space-y-4 whitespace-pre-line"><p>${esc(a.profile)}</p><h2 class="text-xl font-semibold">${tr('Visi')}</h2><p>${esc(a.vision)}</p></div></div>`)},
contact(){const c=S.company;return wrap(tr('Kontak'),`<div class="grid gap-8 md:grid-cols-2"><div class="space-y-3"><p><i class="bi bi-whatsapp"></i> ${esc(c.whatsapp)}</p><p><i class="bi bi-envelope"></i> ${esc(c.email)}</p><p><i class="bi bi-geo-alt"></i> ${esc(c.address)}</p></div>
<form id="msg" class="auth-form contact-form">${field('name',tr('Nama'),'text','required')}${field('email','Email','email','required')}${field('wa',tr('No. WhatsApp'))}<label class="block text-sm font-medium">${tr('Pesan')}<textarea class="inp mt-1 w-full" name="body" rows="4" required></textarea></label><button class="auth-submit" type="submit">${tr('KIRIM PESAN')} <i class="bi bi-arrow-right arrow-through arrow-through-horizontal"></i></button></form></div>`)},
login(){return `<section class="auth-layout">
<aside class="auth-brand-panel">
 <img src="${esc(brand.loginImage)}" alt="" aria-hidden="true" class="auth-brand-image">
 <a href="#home" class="auth-brand-logo"><img src="${esc(brand.logo)}" alt="Vintana Trip"></a>
</aside>
<div class="auth-content"><div class="auth-form-wrap">
 <section id="login-view" class="auth-view"><p class="auth-eyebrow">${tr('SELAMAT DATANG KEMBALI')}</p><h1>${tr('Masuk')}</h1><p class="auth-intro">${tr('Silakan masuk untuk melanjutkan perjalanan Anda.')}</p>
  <form id="login" class="auth-form">${field('email','Email','email','required autocomplete="email"')}${field('password','Password','password','required autocomplete="current-password"')}<button class="auth-submit" type="submit">${tr('Masuk')} <i class="bi bi-arrow-right arrow-through arrow-through-horizontal"></i></button></form>
  <p id="login-feedback" class="auth-feedback" aria-live="polite" hidden></p>
  <p class="auth-switch"><button id="show-forgot" type="button">${tr('Lupa password?')}</button></p>
  <p class="auth-switch">${tr('Belum menerima email verifikasi?')} <button id="resend-verification" type="button">${tr('Kirim ulang')}</button></p>
  <p class="auth-switch">${tr('Belum punya akun?')} <button id="show-register" type="button">${tr('Daftar sekarang')}</button></p>
 </section>
 <section id="register-view" class="auth-view" hidden><p class="auth-eyebrow">${tr('MULAI PETUALANGANMU')}</p><h1>${tr('Buat akun')}</h1><p class="auth-intro">${tr('Daftar untuk menyimpan booking dan merencanakan trip.')}</p>
  <form id="reg" class="auth-form">${field('name',tr('Nama'),'text','required autocomplete="name"')}${field('email','Email','email','required autocomplete="email"')}${field('wa',tr('No. WhatsApp'),'tel','required placeholder="08xxxxxxxxxx" autocomplete="tel"')}${field('password',tr('Password (8–72 byte)'),'password','required minlength="8" maxlength="72" autocomplete="new-password"')}<button class="auth-submit" type="submit">${tr('DAFTAR')} <i class="bi bi-arrow-right arrow-through arrow-through-horizontal"></i></button></form>
  <p class="auth-switch">${tr('Sudah punya akun?')} <button id="show-login" type="button">${tr('Masuk')}</button></p>
 </section>
 <section id="forgot-view" class="auth-view" hidden><p class="auth-eyebrow">${tr('PEMULIHAN AKUN')}</p><h1>${tr('Lupa password?')}</h1><p class="auth-intro">${tr('Masukkan email akun Anda. Kami akan mengirim tautan untuk mengatur ulang password.')}</p>
  <form id="forgot-form" class="auth-form">${field('email','Email','email','required autocomplete="email"')}<button class="auth-submit" type="submit">${tr('KIRIM TAUTAN')} <i class="bi bi-arrow-right arrow-through arrow-through-horizontal"></i></button></form>
  <p id="forgot-feedback" class="auth-feedback" aria-live="polite" hidden></p><p class="auth-switch"><button id="back-to-login" type="button">${tr('Kembali ke login')}</button></p>
 </section>
</div><div class="auth-bottom-row"><p class="auth-copyright">&copy; ${new Date().getFullYear()} Vintana Trip. ${tr('Hak cipta dilindungi.')}</p>${languageControl('auth-language-switch')}</div></div>
</section>`},
verify(){return wrap(tr('Verifikasi email'),`<div class="card max-w-xl space-y-3"><p id="verify-result" class="auth-feedback" aria-live="polite">${tr('Memverifikasi alamat email...')}</p><a class="font-semibold text-sea underline" href="#login">${tr('Kembali ke login')}</a></div>`)},
reset(token){return wrap(tr('Atur ulang password'),`<form id="reset-password" class="card grid max-w-xl gap-3"><input type="hidden" name="token" value="${esc(token)}">${field('password',tr('Password baru'),'password','required minlength="8" maxlength="72" autocomplete="new-password"')}${field('confirm',tr('Ulangi password'),'password','required minlength="8" maxlength="72" autocomplete="new-password"')}<button class="cta justify-self-start" type="submit">${tr('Simpan password')}</button></form><p id="reset-result" class="auth-feedback max-w-xl" aria-live="polite" hidden></p><a class="mt-4 inline-block font-semibold text-sea underline" href="#login">${tr('Kembali ke login')}</a>`)},
account(){return wrap(tr('Booking saya'),'<div id="mine" class="space-y-4"></div>')}
};

async function mine(){const c=S.company,list=await api('/api/bookings');
 $('#mine').innerHTML=`<div class="card">${tr('Transfer ke')} <b>${esc(c.bank)} ${esc(c.account)}</b> ${tr('a.n.')} ${esc(c.holder)}, ${tr('lalu unggah bukti dan kirim juga lewat WhatsApp.')}</div>`+(list.map(b=>`<div class="card space-y-2"><p><b>#${b.id} ${esc(b.destination)}</b>, ${esc(b.trip_date)}, ${esc(b.days)} ${tr('hari')}, ${b.people} ${tr('orang')}</p><p>${price(b.total)}. ${tr('Status:')} <b>${tr(b.status)}</b></p>
 ${b.proof?`<p class="text-sm text-zinc-500">${tr('Bukti pembayaran sudah diunggah.')}</p>`:`<form id="p${b.id}" class="flex flex-wrap gap-2"><input type="file" name="file" accept="image/jpeg,image/png,image/webp" required class="text-sm"><button class="btn">${tr('Unggah bukti')}</button></form>`}
 <a class="btn !bg-green-700" target="_blank" rel="noopener" href="https://wa.me/${esc(c.whatsapp)}?text=${encodeURIComponent(`${tr('Halo, saya')} ${me.name}. ${tr('Ini bukti transfer untuk booking')} #${b.id} ${b.destination}, ${tr('total')} ${price(b.total)}.`)}"><i class="bi bi-whatsapp"></i> ${tr('Kirim via WA')}</a>
 ${b.status==='Lunas'?`<a class="btn inline-flex" href="/api/bookings/${b.id}/invoice" download="Vintana-Invoice-${b.id}.pdf"><i class="bi bi-file-earmark-pdf"></i> ${tr('Unduh invoice PDF')}</a>`:''}</div>`).join('')||`<p>${tr('Belum ada booking.')} <a class="underline" href="#destination">${tr('Pilih destinasi')}</a></p>`);
 list.forEach(b=>submit('#p'+b.id,async(v,f)=>{await api(`/api/bookings/${b.id}/proof`,'POST',new FormData(f));alert(tr('Bukti terkirim'));mine()}))}

function booking(destId,packageDays){const f=$('#book'),m=$('#month'),today=new Date().toISOString().slice(0,10);
 const opt=(v,l)=>`<option value="${esc(v)}">${esc(l)}</option>`;
 const d=()=>S.destinations.find(x=>x.id==f.dest.value);
 const dates=()=>d().dates.split(',').map(x=>x.trim()).filter(x=>x>=today);
 const total=()=>{const p=Object.fromEntries(d().packages.split(',').map(x=>x.trim().split(':')));$('#total').textContent=price((p[f.days.value]||0)*f.people.value)};
 const days=()=>f.date.innerHTML=dates().filter(x=>x.startsWith(m.value)).map(x=>opt(x,x.slice(8))).join('');
 const fill=()=>{if(!d())return;m.innerHTML=[...new Set(dates().map(x=>x.slice(0,7)))].map(x=>opt(x,new Date(x+'-01').toLocaleDateString(siteLanguage==='en'?'en-US':'id-ID',{month:'long',year:'numeric'}))).join('');days();
  f.days.innerHTML=packageOptions(d()).map(x=>opt(x[0],x[0]+' '+tr('hari'))).join('');
  if(packageDays&&packageOptions(d()).some(x=>x[0]===String(packageDays)))f.days.value=String(packageDays);total()};
 f.dest.onchange=fill;m.onchange=days;f.days.onchange=f.people.oninput=total;fill();
 submit('#book',async v=>{if(!me)return location.hash='login';await api('/api/bookings','POST',v);location.hash='account'})}

function bindTestimonials(){const entries=S.testimonials||[];if(entries.length<2)return;
 let active=0;
 const show=n=>{active=(n+entries.length)%entries.length;$('#testimonial-card').innerHTML=testimonialMarkup(entries[active]);
  document.querySelectorAll('[data-test-index]').forEach((b,i)=>b.setAttribute('aria-current',String(i===active)))};
 document.querySelectorAll('[data-test-step]').forEach(b=>b.onclick=()=>show(active+Number(b.dataset.testStep)));
 document.querySelectorAll('[data-test-index]').forEach(b=>b.onclick=()=>show(Number(b.dataset.testIndex)))}
function bindGalleryViewer(){const groups=galleryData(),viewer=$('#gallery-viewer');if(!viewer)return;
 const image=$('#gallery-viewer-image'),title=$('#gallery-viewer-title'),count=$('#gallery-viewer-count'),previous=viewer.querySelector('[data-gallery-prev]'),next=viewer.querySelector('[data-gallery-next]');
 let activeGroup=0,activePhoto=0,opener=null,touchStartX=null;
 const show=photo=>{const group=groups[activeGroup];activePhoto=(photo+group.images.length)%group.images.length;image.classList.remove('gallery-slide-in');image.src=group.images[activePhoto];image.alt=`${group.title} - foto ${activePhoto+1}`;
  title.textContent=group.title;count.textContent=`${activePhoto+1} / ${group.images.length}`;previous.hidden=next.hidden=group.images.length<2;void image.offsetWidth;image.classList.add('gallery-slide-in')};
 document.querySelectorAll('[data-gallery-group]').forEach(button=>button.onclick=()=>{activeGroup=Number(button.dataset.galleryGroup);opener=button;show(Number(button.dataset.galleryPhoto));viewer.showModal();$('#gallery-viewer-close').focus()});
 previous.onclick=()=>show(activePhoto-1);next.onclick=()=>show(activePhoto+1);$('#gallery-viewer-close').onclick=()=>viewer.close();
 viewer.addEventListener('click',event=>{if(event.target===viewer)viewer.close()});
 viewer.addEventListener('close',()=>opener?.focus());
 viewer.addEventListener('keydown',event=>{if(event.key==='ArrowLeft'||event.key==='ArrowRight'){event.preventDefault();show(activePhoto+(event.key==='ArrowRight'?1:-1))}});
 viewer.addEventListener('touchstart',event=>{touchStartX=event.changedTouches[0].clientX},{passive:true});
 viewer.addEventListener('touchend',event=>{if(touchStartX===null)return;const distance=event.changedTouches[0].clientX-touchStartX;if(Math.abs(distance)>45)show(activePhoto+(distance<0?1:-1));touchStartX=null},{passive:true})}
async function verifyEmailToken(token){try{const result=await api('/api/verify-email','POST',{token});authFeedback('verify-result',result.message)}
 catch(e){authFeedback('verify-result',e.message,'error')}}

function render(){const[p,id,days]=(location.hash.slice(1)||'home').split('/');const page=pages[p]?p:'home';
 if(page==='account'&&!me)return location.hash='login';
 document.body.classList.toggle('auth-page',page==='login');
 clearInterval(timer);nav(page);$('#app').innerHTML=pages[page](id);footer();scrollTo(0,0);
 const motion=window.gsap&&!matchMedia('(prefers-reduced-motion: reduce)').matches;
 if(motion)gsap.from('.item',{y:30,opacity:0,stagger:.08,duration:.6});
 if(page==='home'){const s=[...document.querySelectorAll('.slide')];let i=0;
  const go=n=>{if(s.length<2)return;s[i].classList.remove('is-active');i=(i+n+s.length)%s.length;s[i].classList.add('is-active');const current=$('[data-slide-current]');if(current)current.textContent=String(i+1).padStart(2,'0');document.querySelectorAll('.hero-slider-progress span').forEach((bar,index)=>bar.classList.toggle('is-active',index===i))};
  document.querySelectorAll('[data-step]').forEach(b=>b.onclick=()=>go(+b.dataset.step));timer=setInterval(()=>go(1),6000);bindTestimonials()}
 if(page==='gallery')bindGalleryViewer();
 if(page==='booking')booking(id,days)
 if(page==='account')mine();
  if(page==='verify')verifyEmailToken(id);
  if(page==='reset')submit('#reset-password',async(v,f)=>{if(v.password!==v.confirm)throw Error(tr('Password dan konfirmasi tidak sama'));
   const result=await api('/api/password/reset','POST',{token:v.token,password:v.password});f.hidden=true;authFeedback('reset-result',result.message)});
 const signIn=url=>async v=>{const u=await api(url,'POST',v);me=await api('/api/me');location.hash=u.role==='admin'?'home':'destination';if(u.role==='admin')location.href='/admin.html'};
  const showAuthView=id=>document.querySelectorAll('.auth-view').forEach(view=>view.hidden=view.id!==id);
  if($('#show-register'))$('#show-register').onclick=()=>{showAuthView('register-view');$('#register-view input').focus()};
  if($('#show-login'))$('#show-login').onclick=()=>{showAuthView('login-view');$('#login-view input').focus()};
  if($('#show-forgot'))$('#show-forgot').onclick=()=>{showAuthView('forgot-view');$('#forgot-view input').focus()};
  if($('#back-to-login'))$('#back-to-login').onclick=()=>{showAuthView('login-view');$('#login-view input').focus()};
  if($('#resend-verification'))$('#resend-verification').onclick=async()=>{const email=$('#login input[name="email"]').value.trim();if(!email)return authFeedback('login-feedback','Masukkan email akun Anda terlebih dahulu.','error');
   const button=$('#resend-verification');button.disabled=true;try{const result=await api('/api/verify-email/resend','POST',{email});authFeedback('login-feedback',result.message)}
   catch(e){authFeedback('login-feedback',e.message,'error')}finally{button.disabled=false}};
  submit('#login',signIn('/api/login'));
  submit('#reg',async v=>{const result=await api('/api/register','POST',v);$('#login input[name="email"]').value=v.email;showAuthView('login-view');authFeedback('login-feedback',result.message)});
  submit('#forgot-form',async v=>{const result=await api('/api/password/forgot','POST',v);authFeedback('forgot-feedback',result.message)});
 submit('#msg',async(v,f)=>{await api('/api/messages','POST',v);f.reset();alert(tr('Pesan terkirim'))})}
(async()=>{S=await api('/api/site');brand=applyBrandTheme(S.brand);me=await api('/api/me').catch(()=>null);onhashchange=render;render()})();
