require('dotenv').config();
const express=require('express'),{Pool}=require('pg'),bcrypt=require('bcryptjs'),jwt=require('jsonwebtoken'),multer=require('multer'),cookies=require('cookie-parser'),limit=require('express-rate-limit'),PDFDocument=require('pdfkit'),fs=require('fs').promises,path=require('path');
const {JWT_SECRET:S,ADMIN_EMAIL,ADMIN_PASSWORD}=process.env;
if(!S||S.length<32) throw Error('JWT_SECRET minimal 32 karakter');
if(!process.env.DATABASE_URL)throw Error('DATABASE_URL wajib diatur');
const db=new Pool({connectionString:process.env.DATABASE_URL,max:5});
const q=async(s,p)=>(await db.query(s,p)).rows;
const app=express();app.set('trust proxy',1);
app.use(express.json(),cookies(),express.static('public'));
const up=multer({limits:{fileSize:3e6},fileFilter:(r,f,cb)=>cb(null,/^image\/(jpeg|png|webp)$/.test(f.mimetype))});
const h=f=>(req,res,next)=>f(req,res).catch(next);
const fail=(res,m,c=400)=>res.status(c).json({error:m});
const auth=admin=>h(async(req,res)=>{let token;try{token=jwt.verify(req.cookies.t,S)}catch{return fail(res,'Silakan login dulu',401)}
 [req.user]=await q('SELECT id,name,email,wa,role,token_version FROM users WHERE id=$1',[token.id]);
 if(!req.user||Number(req.user.token_version||0)!==Number(token.tokenVersion||0))return fail(res,'Sesi berakhir, silakan masuk kembali',401);
 if(admin&&req.user.role!=='admin')return fail(res,'Akses ditolak',403);req.ok=true});
const guard=a=>[(req,res,next)=>auth(a)(req,res,next).then(()=>req.ok&&next())];
const login=(res,u)=>{res.cookie('t',jwt.sign({id:u.id,tokenVersion:Number(u.token_version||0)},S,{expiresIn:'7d'}),{httpOnly:true,sameSite:'lax',secure:process.env.NODE_ENV==='production',maxAge:6048e5});res.json({name:u.name,role:u.role})};
const slow=limit({windowMs:9e5,limit:20});
const TYPES=['slides','destinations','gallery','testimonials','stories'];
const BRAND_DEFAULTS={logo:'/img/logo.png',loginImage:'/img/hero.jpg',primary:'#15566B',secondary:'#0D8BAA',accent:'#0D8BAA',text:'#27272A',muted:'#71717A',page:'#FFFFFF',surface:'#FFFFFF',border:'#E4E4E7',navBackground:'#FFFFFF',navText:'#15566B',navTopText:'#FFFFFF',footerBackground:'#15566B',footerText:'#FFFFFF',loginButton:'#15566B',loginButtonText:'#FFFFFF'};
const BRAND_COLORS=Object.keys(BRAND_DEFAULTS).filter(k=>!['logo','loginImage'].includes(k));
const brandImage=v=>typeof v==='string'&&/^\/(?:img\/[a-z0-9._/-]+|files\/\d+)$/i.test(v)&&!v.includes('..');

app.get('/api/site',h(async(req,res)=>{const out={slides:[],destinations:[],gallery:[],testimonials:[],stories:[]};
 for(const r of await q('SELECT * FROM items ORDER BY sort,id'))out[r.type].push({...r.data,id:r.id});
 for(const r of await q('SELECT * FROM settings'))out[r.key]=r.data;
 out.brand={...BRAND_DEFAULTS,...out.brand};
 if(typeof out.brand.accent==='string'&&out.brand.accent.toLowerCase()==='#b6ff2a')out.brand.accent=BRAND_DEFAULTS.accent;
 res.json(out)}));
app.post('/api/register',slow,h(async(req,res)=>{const{name,email,wa,password}=req.body;
 if(!name?.trim()||!/^\S+@\S+\.\S+$/.test(email)||!/^(\+?62|0)\d{8,13}$/.test(wa)||typeof password!=='string'||password.length<8||Buffer.byteLength(password,'utf8')>72)return fail(res,'Isi nama, email, No. WhatsApp yang valid, dan password minimal 8 karakter (maksimal 72 byte)');
 const[u]=await q('INSERT INTO users(name,email,wa,pass,email_verified_at) VALUES($1,$2,$3,$4,now()) ON CONFLICT(email) DO NOTHING RETURNING id,name,email',[name.trim(),email.toLowerCase(),wa,await bcrypt.hash(password,10)]);
 if(!u)return fail(res,'Email sudah terdaftar');
 res.status(201).json({message:'Akun berhasil dibuat. Silakan masuk.'})}));
app.post('/api/login',slow,h(async(req,res)=>{const[u]=await q('SELECT * FROM users WHERE email=$1',[String(req.body.email).toLowerCase()]);
 if(!u||!await bcrypt.compare(String(req.body.password),u.pass))return fail(res,'Email atau password salah',401);
 login(res,u)}));
app.post('/api/logout',(req,res)=>res.clearCookie('t').json({}));
app.get('/api/me',guard(),(req,res)=>res.json(req.user));
app.post('/api/messages',slow,h(async(req,res)=>{const{name,email,wa,body}=req.body;if(!name||!email||!body)return fail(res,'Nama, email, dan pesan wajib diisi');
 await q('INSERT INTO messages(name,email,wa,body) VALUES($1,$2,$3,$4)',[name,email,wa,String(body).slice(0,3000)]);res.json({})}));

app.post('/api/bookings',guard(),h(async(req,res)=>{const{dest,date,days}=req.body,people=Number(req.body.people);
 const[d]=await q("SELECT data FROM items WHERE id=$1 AND type='destinations'",[Number(dest)]);
 const price=Object.fromEntries((d?.data.packages||'').split(',').map(x=>x.trim().split(':')))[days];
 const dates=(d?.data.dates||'').split(',').map(x=>x.trim());
 if(!price||!dates.includes(date)||date<new Date().toISOString().slice(0,10)||!Number.isInteger(people)||people<1||people>50)return fail(res,'Pilihan trip tidak valid');
 const[b]=await q('INSERT INTO bookings(user_id,destination,trip_date,days,people,total) VALUES($1,$2,$3,$4,$5,$6) RETURNING *',[req.user.id,d.data.name,date,days,people,price*people]);res.json(b)}));
app.get('/api/bookings',guard(),h(async(req,res)=>res.json(await q('SELECT id,destination,trip_date,days,people,total,proof,status,created FROM bookings WHERE user_id=$1 ORDER BY id DESC',[req.user.id]))));
app.get('/api/bookings/:id/invoice',guard(),h(async(req,res)=>{const id=Number(req.params.id);if(!Number.isSafeInteger(id)||id<1)return fail(res,'Booking tidak ditemukan',404);
 const[b]=await q('SELECT b.id,b.destination,b.trip_date,b.days,b.people,b.total,b.status,u.name,u.email,u.wa FROM bookings b JOIN users u ON u.id=b.user_id WHERE b.id=$1 AND b.user_id=$2',[id,req.user.id]);
 if(!b)return fail(res,'Booking tidak ditemukan',404);if(b.status!=='Lunas')return fail(res,'Invoice hanya tersedia setelah pembayaran dikonfirmasi lunas',403);
 const[companyRow]=await q("SELECT data FROM settings WHERE key='company'"),company=companyRow?.data||{};
 const[brandRow]=await q("SELECT data FROM settings WHERE key='brand'"),logoPath=brandRow?.data?.logo||BRAND_DEFAULTS.logo;
 let logoBuffer;const uploadedLogo=logoPath.match(/^\/files\/(\d+)$/);
 if(uploadedLogo){const[logoFile]=await q('SELECT data,mime FROM files WHERE id=$1',[Number(uploadedLogo[1])]);
  if(!logoFile)return fail(res,'Logo invoice tidak ditemukan',500);
  if(!['image/png','image/jpeg'].includes(logoFile.mime))return fail(res,'Logo invoice harus berformat PNG atau JPEG',422);
  logoBuffer=logoFile.data
 }else{if(!brandImage(logoPath)||!logoPath.startsWith('/img/'))return fail(res,'Logo invoice tidak valid',500);
  if(!['.png','.jpg','.jpeg'].includes(path.extname(logoPath).toLowerCase()))return fail(res,'Logo invoice harus berformat PNG atau JPEG',422);
  logoBuffer=await fs.readFile(path.join(__dirname,'public',logoPath.slice(1)))}
 res.set({'Content-Type':'application/pdf','Content-Disposition':`attachment; filename="Vintana-Invoice-${b.id}.pdf"`,'Cache-Control':'private, no-store'});
 const doc=new PDFDocument({size:'A4',margin:52,info:{Title:`Invoice Vintana Trip ${b.id}`,Author:'Vintana Trip'}});
 doc.on('error',error=>{console.error('Gagal membuat invoice PDF:',error);if(res.headersSent)res.destroy();else fail(res,'Gagal membuat invoice PDF',500)});doc.pipe(res);
 const left=doc.page.margins.left,right=doc.page.width-doc.page.margins.right,formatMoney=value=>'Rp '+Number(value||0).toLocaleString('id-ID');
 const headerY=doc.y,contactWidth=right-left-205,contactGap=2;
 doc.font('Helvetica');
 const contacts=[company.address,company.email,company.whatsapp].filter(Boolean).map(value=>{const text=String(value),measured=doc.widthOfString(text,{fontSize:9}),fontSize=!/\s/.test(text)&&measured>contactWidth?Math.max(7,9*contactWidth/measured):9;
  return{text,fontSize,height:doc.heightOfString(text,{width:contactWidth,fontSize})}});
 const contactHeight=contacts.length?contacts.reduce((height,item)=>height+item.height+contactGap,0)-contactGap:0,headerHeight=Math.max(60,contactHeight),logoHeight=54;
 doc.image(logoBuffer,left,headerY+(headerHeight-logoHeight)/2,{fit:[170,logoHeight]});
 let contactY=headerY+(headerHeight-contactHeight)/2;
 contacts.forEach(item=>{doc.fontSize(item.fontSize).fillColor('#52525b').text(item.text,left+205,contactY,{width:contactWidth,align:'right'});contactY+=item.height+contactGap});
 doc.y=headerY+headerHeight;
 doc.moveDown(2);doc.moveTo(left,doc.y).lineTo(right,doc.y).strokeColor('#d4d4d8').stroke();doc.moveDown(1.5);
 doc.font('Helvetica-Bold').fontSize(20).fillColor('#18181b').text('INVOICE PEMBAYARAN',left,doc.y,{width:right-left,align:'center'});
 doc.moveDown(0.4);doc.font('Helvetica').fontSize(10).fillColor('#52525b').text(`Nomor invoice: INV-${b.id}`,left,doc.y,{width:right-left,align:'center'});
 doc.text(`Tanggal cetak: ${new Date().toLocaleDateString('id-ID')}`,{width:right-left,align:'center'});doc.moveDown(1.2);
 doc.font('Helvetica-Bold').fontSize(11).fillColor('#15566b').text('INFORMASI PELANGGAN');
 doc.moveDown(0.4);doc.font('Helvetica').fontSize(10).fillColor('#27272a');
 const detail=(label,value)=>{const y=doc.y,text=String(value??'-'),valueWidth=right-left-145;doc.font('Helvetica-Bold').text(label,left,y,{width:135});const labelBottom=doc.y;
  doc.font('Helvetica').fontSize(10);const measured=doc.widthOfString(text,{fontSize:10}),fontSize=!/\s/.test(text)&&measured>valueWidth?Math.max(7,10*valueWidth/measured):10;
  doc.fontSize(fontSize).text(text,left+145,y,{width:valueWidth});doc.y=Math.max(labelBottom,doc.y)+8};
 detail('Nama',b.name);detail('Email',b.email);detail('WhatsApp',b.wa);doc.moveDown(1);
 doc.font('Helvetica-Bold').fontSize(11).fillColor('#15566b').text('RINCIAN PERJALANAN');doc.moveDown(0.4);
 doc.font('Helvetica').fontSize(10).fillColor('#27272a');
 detail('Destinasi',b.destination);detail('Tanggal perjalanan',b.trip_date);detail('Durasi',`${b.days} hari`);detail('Jumlah peserta',`${b.people} orang`);
 doc.moveDown(0.8);doc.moveTo(left,doc.y).lineTo(right,doc.y).strokeColor('#d4d4d8').stroke();doc.moveDown(1);
 const totalY=doc.y;doc.font('Helvetica-Bold').fontSize(12).fillColor('#18181b').text('TOTAL PEMBAYARAN',left,totalY,{width:200});
 doc.font('Helvetica-Bold').fillColor('#15566b').text(formatMoney(b.total),left+200,totalY,{width:right-left-200,align:'right'});doc.y=totalY+24;
 doc.moveDown(0.8);doc.font('Helvetica-Bold').fontSize(10).fillColor('#15803d').text('STATUS: LUNAS');
 if(company.bank||company.account){doc.moveDown(1.5);doc.font('Helvetica').fontSize(9).fillColor('#71717a').text(`Pembayaran diterima oleh ${[company.bank,company.account,company.holder].filter(Boolean).join(' - ')}`,left,doc.y,{align:'center',width:right-left})}
 doc.moveDown(2);doc.font('Helvetica').fontSize(9).fillColor('#71717a').text('Invoice ini diterbitkan secara digital oleh Vintana Trip.',left,doc.y,{align:'center',width:right-left});doc.end()}));
const save=async(f,owner,priv)=>(await q('INSERT INTO files(mime,data,owner,private) VALUES($1,$2,$3,$4) RETURNING id',[f.mimetype,f.buffer,owner,priv]))[0].id;
app.post('/api/bookings/:id/proof',guard(),up.single('file'),h(async(req,res)=>{if(!req.file)return fail(res,'Pilih gambar JPG/PNG/WEBP maksimal 3 MB');
 const[b]=await q('SELECT id FROM bookings WHERE id=$1 AND user_id=$2',[Number(req.params.id),req.user.id]);if(!b)return fail(res,'Booking tidak ditemukan',404);
 await q("UPDATE bookings SET proof=$1,status='Menunggu verifikasi' WHERE id=$2",[await save(req.file,req.user.id,true),b.id]);res.json({})}));
app.get('/files/:id',h(async(req,res)=>{const[f]=await q('SELECT * FROM files WHERE id=$1',[Number(req.params.id)||0]);if(!f)return res.sendStatus(404);
 if(f.private){let u;try{[u]=await q('SELECT id,role FROM users WHERE id=$1',[jwt.verify(req.cookies.t,S).id])}catch{}
  if(!u||(u.role!=='admin'&&u.id!==f.owner))return res.sendStatus(403)}
 res.set('X-Content-Type-Options','nosniff').type(f.mime).send(f.data)}));

const A=express.Router();app.use('/api/admin',guard(true),A);
A.get('/data',h(async(req,res)=>res.json({
 bookings:await q('SELECT b.*,u.name,u.email,u.wa FROM bookings b JOIN users u ON u.id=user_id ORDER BY b.id DESC'),
 messages:await q('SELECT * FROM messages ORDER BY id DESC'),
 users:await q("SELECT id,name,email,wa,created FROM users WHERE role='customer' ORDER BY id DESC")})));
A.put('/users/:id/password',h(async(req,res)=>{const id=Number(req.params.id),password=req.body?.password;
 if(!Number.isSafeInteger(id)||id<1)return fail(res,'Customer tidak ditemukan',404);
 if(typeof password!=='string'||password.length<8||Buffer.byteLength(password,'utf8')>72)return fail(res,'Password harus 8–72 byte');
 const[user]=await q("UPDATE users SET pass=$1,token_version=token_version+1 WHERE id=$2 AND role='customer' RETURNING id",[await bcrypt.hash(password,10),id]);
 if(!user)return fail(res,'Customer tidak ditemukan',404);
 res.json({message:'Password customer berhasil direset. Sesi lama sudah berakhir.'})}));
A.get('/unread-counts',h(async(req,res)=>{const [bookings]=await q('SELECT count(*)::int AS count FROM bookings WHERE admin_read_at IS NULL');
 const [messages]=await q('SELECT count(*)::int AS count FROM messages WHERE admin_read_at IS NULL');
 res.json({bookings:Number(bookings.count),messages:Number(messages.count)})}));
A.put('/bookings/read',h(async(req,res)=>{const ids=req.body?.ids;if(!Array.isArray(ids)||ids.some(id=>!Number.isInteger(id)||id<1))return fail(res,'Daftar booking tidak valid');
 if(ids.length)await q('UPDATE bookings SET admin_read_at=now() WHERE id=ANY($1::int[]) AND admin_read_at IS NULL',[ids]);res.json({})}));
A.put('/messages/read',h(async(req,res)=>{const ids=req.body?.ids;if(!Array.isArray(ids)||ids.some(id=>!Number.isInteger(id)||id<1))return fail(res,'Daftar pesan tidak valid');
 if(ids.length)await q('UPDATE messages SET admin_read_at=now() WHERE id=ANY($1::int[]) AND admin_read_at IS NULL',[ids]);res.json({})}));
A.post('/upload',up.single('file'),h(async(req,res)=>req.file?res.json({url:'/files/'+await save(req.file,req.user.id,false)}):fail(res,'Gambar tidak valid atau lebih dari 3 MB')));
A.post('/items/:type',h(async(req,res)=>{const{type}=req.params,{id,sort,...data}=req.body;if(!TYPES.includes(type))return fail(res,'Tipe salah');
 id?await q('UPDATE items SET data=$1 WHERE id=$2 AND type=$3',[data,id,type]):await q('INSERT INTO items(type,data) VALUES($1,$2)',[type,data]);res.json({})}));
A.delete('/items/:id',h(async(req,res)=>{await q('DELETE FROM items WHERE id=$1',[req.params.id]);res.json({})}));
A.put('/settings/:key',h(async(req,res)=>{const{key}=req.params;
 if(key==='brand'){const value={};
  for(const k of BRAND_COLORS){const v=req.body?.[k];if(typeof v!=='string'||!/^#[\da-f]{6}$/i.test(v))return fail(res,`Warna ${k} tidak valid`);value[k]=v}
  for(const k of ['logo','loginImage']){const v=req.body?.[k];if(!brandImage(v))return fail(res,`Gambar ${k} tidak valid`);value[k]=v}
  await q('INSERT INTO settings(key,data) VALUES($1,$2) ON CONFLICT(key) DO UPDATE SET data=EXCLUDED.data',[key,value]);return res.json({})}
 if(!['about','company'].includes(key))return fail(res,'Pengaturan tidak dikenal',404);
 await q('UPDATE settings SET data=$1 WHERE key=$2',[req.body,key]);res.json({})}));
A.put('/bookings/:id',h(async(req,res)=>{await q('UPDATE bookings SET status=$1 WHERE id=$2',[req.body.status,req.params.id]);res.json({})}));
A.delete('/messages/:id',h(async(req,res)=>{await q('DELETE FROM messages WHERE id=$1',[req.params.id]);res.json({})}));
app.use((e,req,res,next)=>{console.error(e);fail(res,e.code==='LIMIT_FILE_SIZE'?'File maksimal 3 MB':'Terjadi kesalahan server',500)});

async function init(){
 const client=await db.connect();
 try{
 await client.query('BEGIN');
 await client.query('SELECT pg_advisory_xact_lock($1)',[739184205]);
 await client.query(`CREATE TABLE IF NOT EXISTS users(id serial PRIMARY KEY,name text,email text UNIQUE,wa text,pass text,role text DEFAULT 'customer',created timestamptz DEFAULT now(),email_verified_at timestamptz,token_version int NOT NULL DEFAULT 0);
 ALTER TABLE users ADD COLUMN IF NOT EXISTS email_verified_at timestamptz DEFAULT now();
 ALTER TABLE users ALTER COLUMN email_verified_at DROP DEFAULT;
 ALTER TABLE users ADD COLUMN IF NOT EXISTS token_version int NOT NULL DEFAULT 0;
 CREATE TABLE IF NOT EXISTS files(id serial PRIMARY KEY,mime text,data bytea,owner int,private boolean);
 CREATE TABLE IF NOT EXISTS items(id serial PRIMARY KEY,type text,data jsonb,sort int DEFAULT 0);
 CREATE TABLE IF NOT EXISTS settings(key text PRIMARY KEY,data jsonb);
 CREATE TABLE IF NOT EXISTS bookings(id serial PRIMARY KEY,user_id int REFERENCES users,destination text,trip_date text,days text,people int,total bigint,proof int,status text DEFAULT 'Belum bayar',created timestamptz DEFAULT now(),admin_read_at timestamptz);
 CREATE TABLE IF NOT EXISTS messages(id serial PRIMARY KEY,name text,email text,wa text,body text,created timestamptz DEFAULT now(),admin_read_at timestamptz);
 ALTER TABLE bookings ADD COLUMN IF NOT EXISTS admin_read_at timestamptz DEFAULT now();
 ALTER TABLE bookings ALTER COLUMN admin_read_at DROP DEFAULT;
 ALTER TABLE messages ADD COLUMN IF NOT EXISTS admin_read_at timestamptz DEFAULT now();
 ALTER TABLE messages ALTER COLUMN admin_read_at DROP DEFAULT;`);
 if(ADMIN_EMAIL&&ADMIN_PASSWORD)await client.query("INSERT INTO users(name,email,pass,role,email_verified_at) VALUES('Admin',$1,$2,'admin',now()) ON CONFLICT(email) DO NOTHING",[ADMIN_EMAIL.toLowerCase(),await bcrypt.hash(ADMIN_PASSWORD,10)]);
 const {rows:settings}=await client.query('SELECT 1 FROM settings LIMIT 1');
 if(settings.length){await client.query('COMMIT');return}
 const add=(t,d)=>client.query('INSERT INTO items(type,data) VALUES($1,$2)',[t,d]);
 for(const t of ['Labuan Bajo','Pulau Komodo','Pulau Seribu'])await add('slides',{title:t,image:'/img/hero.jpg'});
 const dates='2027-01-16, 2027-02-13, 2027-03-13';
 for(const [name,packages,rating] of [['Labuan Bajo','7:3800000, 3:2500000','4,9'],['Pulau Komodo','3:2900000, 5:4200000','4,8'],['Pulau Seribu','2:650000, 3:950000','4,7']])
  await add('destinations',{name,packages,dates,rating,country:'Indonesia',features:'Hotel, Breakfast, Guided Tours',image:'/img/hero.jpg'});
 await add('gallery',{title:'Open trip Labuan Bajo',image:'/img/hero.jpg'});
 const set=(k,d)=>client.query('INSERT INTO settings VALUES($1,$2)',[k,d]);
 await set('about',{title:'Tentang Vintana Trip',profile:'Vintana Trip menyelenggarakan open trip wisata bahari di Indonesia. Ubah teks ini di dashboard.',vision:'Perjalanan laut yang aman dan berkesan.',image:'/img/hero.jpg'});
 await set('company',{whatsapp:'6281200000000',email:'halo@vintana.id',address:'Indonesia',bank:'BCA',account:'1234567890',holder:'Vintana Trip'});
 await client.query('COMMIT');
 }catch(error){
  try{await client.query('ROLLBACK')}catch(rollbackError){console.error('Gagal membatalkan inisialisasi database:',rollbackError)}
  throw error;
 }finally{client.release()}
}
init().then(()=>app.listen(process.env.PORT||3000,()=>console.log('Jalan di http://localhost:'+(process.env.PORT||3000)))).catch(e=>{console.error('Gagal menyiapkan aplikasi:',e);throw e});
