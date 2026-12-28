import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import crypto from 'node:crypto';
import { createClient } from '@supabase/supabase-js';

const app = express();
const PORT = Number(process.env.PORT || 4000);

const SUPABASE_URL = process.env.SUPABASE_URL;
const SUPABASE_SERVICE_ROLE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY;
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD;
const ADMIN_USERNAME = process.env.ADMIN_USERNAME || 'admin';
const JWT_SECRET = process.env.JWT_SECRET;

if (!SUPABASE_URL || !SUPABASE_SERVICE_ROLE_KEY || !ADMIN_PASSWORD || !JWT_SECRET) {
  console.error('Missing SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY, ADMIN_PASSWORD or JWT_SECRET');
  process.exit(1);
}

const supabase = createClient(SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY, {
  auth: { persistSession: false, autoRefreshToken: false }
});

// Middleware CORS sederhana untuk mengizinkan semua origin saat development
app.use(cors());
app.use(express.json({ limit: '2mb' }));

const COLLECTIONS = new Set([
  'departmentInfo', 'headSpeech', 'orgMembers', 'teachers', 'facilities',
  'projects', 'activities', 'achievements', 'alumni', 'partners',
  'announcements', 'businessUnits'
]);

const ARRAY_TABLES = {
  orgMembers: 'org_members', teachers: 'teachers', facilities: 'facilities',
  projects: 'projects', activities: 'activities', achievements: 'achievements',
  alumni: 'alumni', partners: 'partners', announcements: 'announcements',
  businessUnits: 'business_units'
};

function base64url(value) { return Buffer.from(value).toString('base64url'); }

function signToken(payload) {
  const header = base64url(JSON.stringify({ alg: 'HS256', typ: 'JWT' }));
  const body = base64url(JSON.stringify(payload));
  const signature = crypto.createHmac('sha256', JWT_SECRET)
    .update(`${header}.${body}`).digest('base64url');
  return `${header}.${body}.${signature}`;
}

function verifyToken(token) {
  try {
    const [header, body, signature] = token.split('.');
    if (!header || !body || !signature) return false;
    const expected = crypto.createHmac('sha256', JWT_SECRET)
      .update(`${header}.${body}`).digest('base64url');
    if (signature.length !== expected.length ||
        !crypto.timingSafeEqual(Buffer.from(signature), Buffer.from(expected))) return false;
    const payload = JSON.parse(Buffer.from(body, 'base64url').toString('utf8'));
    return payload.exp > Math.floor(Date.now() / 1000) && payload.role === 'admin';
  } catch { return false; }
}

function requireAdmin(req, res, next) {
  const auth = req.headers.authorization || '';
  const token = auth.startsWith('Bearer ') ? auth.slice(7) : '';
  if (!verifyToken(token)) return res.status(401).json({ error: 'Unauthorized' });
  next();
}

function asArray(value) { return Array.isArray(value) ? value : []; }
function text(value, fallback = '') { return value == null ? fallback : String(value); }

function mapToDb(collection, item) {
  const x = item || {};
  switch (collection) {
    case 'orgMembers': return {
      id: text(x.id), level: text(x.level), role: text(x.role), name: text(x.name),
      note: text(x.note), color: x.color ?? null, sort_order: Number(x.order ?? 0), photo: x.photo ?? null
    };
    case 'teachers': return {
      id: text(x.id), name: text(x.name), nip: x.nip ?? null, title: text(x.title), role: text(x.role),
      specialization: text(x.specialization), education: text(x.education),
      certifications: asArray(x.certifications), subjects: asArray(x.subjects), image_url: text(x.imageUrl), quote: x.quote ?? null
    };
    case 'facilities': return {
      id: text(x.id), name: text(x.name), category: text(x.category), capacity: text(x.capacity),
      description: text(x.description), equipment: asArray(x.equipment), image_url: text(x.imageUrl),
      room_number: text(x.roomNumber), specifications: asArray(x.specifications)
    };
    case 'projects': return {
      id: text(x.id), title: text(x.title), category: text(x.category), year: text(x.year), students: asArray(x.students),
      supervisor: text(x.supervisor), description: text(x.description), features: asArray(x.features),
      components: asArray(x.components), image_url: text(x.imageUrl), award: x.award ?? null
    };
    case 'activities': return {
      id: text(x.id), title: text(x.title), type: text(x.type), date: text(x.date), location: text(x.location),
      description: text(x.description), image_url: text(x.imageUrl), partner_company: x.partnerCompany ?? null
    };
    case 'achievements': return {
      id: text(x.id), title: text(x.title), event: text(x.event), level: text(x.level), year: text(x.year),
      winner: text(x.winner), field: text(x.field), supervisor: x.supervisor ?? null, mentors: asArray(x.mentors),
      certificate_info: x.certificateInfo ?? null, image_url: x.imageUrl ?? null
    };
    case 'alumni': return {
      id: text(x.id), name: text(x.name), graduation_year: text(x.graduationYear), current_position: text(x.currentRole),
      company_or_campus: text(x.companyOrCampus), type: text(x.type), testimonial: text(x.testimonial),
      image_url: text(x.imageUrl), linkedin: x.linkedin ?? null
    };
    case 'partners': return {
      id: text(x.id), name: text(x.name), sector: text(x.sector), location: text(x.location),
      cooperation_type: asArray(x.cooperationType), logo_url: text(x.logoUrl)
    };
    case 'announcements': return {
      id: text(x.id), title: text(x.title), category: text(x.category), date: text(x.date), author: text(x.author),
      content: text(x.content), pinned: Boolean(x.pinned), image_url: x.imageUrl ?? null
    };
    case 'businessUnits': return {
      id: text(x.id), title: text(x.title), category: text(x.category), tagline: text(x.tagline),
      description: text(x.description), full_details: x.fullDetails ?? null, price_range: text(x.priceRange),
      availability: text(x.availability), image_url: text(x.imageUrl), features: asArray(x.features), specs: asArray(x.specs),
      target_audience: text(x.targetAudience), order_contact: x.orderContact ?? null,
      contact_person: x.contactPerson ?? null, whatsapp_message: x.whatsappMessage ?? null
    };
    default: throw new Error(`Unknown collection: ${collection}`);
  }
}

function mapFromDb(collection, x) {
  switch (collection) {
    case 'orgMembers': return { id:x.id, level:x.level, role:x.role, name:x.name, note:x.note, color:x.color ?? undefined, order:x.sort_order ?? 0, photo:x.photo ?? undefined };
    case 'teachers': return { id:x.id, name:x.name, nip:x.nip ?? undefined, title:x.title, role:x.role, specialization:x.specialization, education:x.education, certifications:x.certifications || [], subjects:x.subjects || [], imageUrl:x.image_url, quote:x.quote ?? undefined };
    case 'facilities': return { id:x.id, name:x.name, category:x.category, capacity:x.capacity, description:x.description, equipment:x.equipment || [], imageUrl:x.image_url, roomNumber:x.room_number, specifications:x.specifications || [] };
    case 'projects': return { id:x.id, title:x.title, category:x.category, year:x.year, students:x.students || [], supervisor:x.supervisor, description:x.description, features:x.features || [], components:x.components || [], imageUrl:x.image_url, award:x.award ?? undefined };
    case 'activities': return { id:x.id, title:x.title, type:x.type, date:x.date, location:x.location, description:x.description, imageUrl:x.image_url, partnerCompany:x.partner_company ?? undefined };
    case 'achievements': return { id:x.id, title:x.title, event:x.event, level:x.level, year:x.year, winner:x.winner, field:x.field, supervisor:x.supervisor ?? undefined, mentors:x.mentors || [], certificateInfo:x.certificate_info ?? undefined, imageUrl:x.image_url ?? undefined };
    case 'alumni': return { id:x.id, name:x.name, graduationYear:x.graduation_year, currentRole:x.current_position, companyOrCampus:x.company_or_campus, type:x.type, testimonial:x.testimonial, imageUrl:x.image_url, linkedin:x.linkedin ?? undefined };
    case 'partners': return { id:x.id, name:x.name, sector:x.sector, location:x.location, cooperationType:x.cooperation_type || [], logoUrl:x.logo_url };
    case 'announcements': return { id:x.id, title:x.title, category:x.category, date:x.date, author:x.author, content:x.content, pinned:Boolean(x.pinned), imageUrl:x.image_url ?? undefined };
    case 'businessUnits': return { id:x.id, title:x.title, category:x.category, tagline:x.tagline, description:x.description, fullDetails:x.full_details ?? undefined, priceRange:x.price_range, availability:x.availability, imageUrl:x.image_url, features:x.features || [], specs:x.specs || [], targetAudience:x.target_audience, orderContact:x.order_contact ?? undefined, contactPerson:x.contact_person ?? undefined, whatsappMessage:x.whatsapp_message ?? undefined };
    default: throw new Error(`Unknown collection: ${collection}`);
  }
}

async function replaceArrayCollection(collection, value) {
  const table = ARRAY_TABLES[collection];
  if (!table) throw new Error(`Unsupported array collection: ${collection}`);
  const rows = asArray(value).map(x => mapToDb(collection, x));
  const del = await supabase.from(table).delete().neq('id', '__never__');
  if (del.error) throw del.error;
  if (!rows.length) return [];
  const ins = await supabase.from(table).upsert(rows, { onConflict: 'id' });
  if (ins.error) throw ins.error;
  return rows;
}

async function saveDepartmentInfo(info) {
  const x = info || {};
  const row = {
    id: 1, name:text(x.name), short_name:text(x.shortName), school_name:text(x.schoolName), accreditation:text(x.accreditation),
    head_of_department:text(x.headOfDepartment), head_image_url:x.headImageUrl ?? null, established_year:text(x.establishedYear),
    tagline:text(x.tagline), description:text(x.description), vision:text(x.vision), legal_basis:x.legalBasis ?? null,
    rombel_info:x.rombelInfo ?? null, students_count:Number(x.stats?.studentsCount || 0), teachers_count:Number(x.stats?.teachersCount || 0),
    labs_count:Number(x.stats?.labsCount || 0), industry_partners_count:Number(x.stats?.industryPartnersCount || 0),
    absorption_rate:Number(x.stats?.absorptionRate || 0), hero_image_url:x.heroImageUrl ?? null, hero_tagline:x.heroTagline ?? null,
    hero_title:x.heroTitle ?? null, hero_subtitle:x.heroSubtitle ?? null
  };
  let r = await supabase.from('department_info').upsert(row, { onConflict:'id' });
  if (r.error) throw r.error;

  const contact = x.contact || {};
  r = await supabase.from('department_contact').upsert({ id:1, department_id:1, address:text(contact.address), city:text(contact.city), province:text(contact.province), postal_code:text(contact.postalCode), email:text(contact.email), phone:text(contact.phone), whatsapp:text(contact.whatsapp), instagram:text(contact.instagram), youtube:text(contact.youtube), tiktok:text(contact.tiktok), workshop_hours:text(contact.workshopHours) }, { onConflict:'id' });
  if (r.error) throw r.error;

  const listTables = [
    ['department_missions', asArray(x.missions)],
    ['department_goals', asArray(x.goals)],
    ['department_student_applications', asArray(x.studentApplications)],
    ['department_graduate_capabilities', asArray(x.graduateCapabilities)]
  ];
  for (const [table, values] of listTables) {
    r = await supabase.from(table).delete().eq('department_id', 1);
    if (r.error) throw r.error;
    if (values.length) {
      r = await supabase.from(table).insert(values.map((content, i) => ({ department_id:1, content:text(content), sort_order:i })));
      if (r.error) throw r.error;
    }
  }

  const s = x.spotlightPhotos || {};
  r = await supabase.from('spotlight_settings').upsert({ id:1, robotics_championship_url:s.roboticsChampionshipUrl ?? null, contingent_jatim_url:s.contingentJatimUrl ?? null, robotics_mentors:asArray(s.roboticsMentors), contingent_mentors:asArray(s.contingentMentors), robotics_members:asArray(s.roboticsMembers), contingent_members:asArray(s.contingentMembers) }, { onConflict:'id' });
  if (r.error) throw r.error;

  r = await supabase.from('spotlight_gallery').delete().neq('id', '__never__');
  if (r.error) throw r.error;
  const gallery = asArray(s.gallery).map((p,i) => ({ id:text(p.id), title:text(p.title), badge:text(p.badge), badge_color:p.badgeColor ?? null, prize_text:p.prizeText ?? null, location:p.location ?? null, description:text(p.description), photo_url:text(p.photoUrl), team_members:asArray(p.teamMembers), mentors:asArray(p.mentors), banner_text:p.bannerText ?? null, sort_order:i }));
  if (gallery.length) {
    r = await supabase.from('spotlight_gallery').upsert(gallery, { onConflict:'id' });
    if (r.error) throw r.error;
  }
}

async function readDepartmentInfo() {
  const [d,c,m,g,sa,gc,s,sg] = await Promise.all([
    supabase.from('department_info').select('*').eq('id',1).maybeSingle(),
    supabase.from('department_contact').select('*').eq('id',1).maybeSingle(),
    supabase.from('department_missions').select('content,sort_order').eq('department_id',1).order('sort_order'),
    supabase.from('department_goals').select('content,sort_order').eq('department_id',1).order('sort_order'),
    supabase.from('department_student_applications').select('content,sort_order').eq('department_id',1).order('sort_order'),
    supabase.from('department_graduate_capabilities').select('content,sort_order').eq('department_id',1).order('sort_order'),
    supabase.from('spotlight_settings').select('*').eq('id',1).maybeSingle(),
    supabase.from('spotlight_gallery').select('*').order('sort_order')
  ]);
  for (const r of [d,c,m,g,sa,gc,s,sg]) if (r.error) throw r.error;
  if (!d.data) return null;
  const x=d.data, contact=c.data || {}, spotlight=s.data || {};
  return {
    name:x.name, shortName:x.short_name, schoolName:x.school_name, accreditation:x.accreditation, headOfDepartment:x.head_of_department,
    headImageUrl:x.head_image_url ?? undefined, establishedYear:x.established_year, tagline:x.tagline, description:x.description, vision:x.vision,
    missions:(m.data||[]).map(v=>v.content), goals:(g.data||[]).map(v=>v.content), legalBasis:x.legal_basis ?? undefined,
    studentApplications:(sa.data||[]).map(v=>v.content), graduateCapabilities:(gc.data||[]).map(v=>v.content), rombelInfo:x.rombel_info ?? undefined,
    stats:{ studentsCount:x.students_count, teachersCount:x.teachers_count, labsCount:x.labs_count, industryPartnersCount:x.industry_partners_count, absorptionRate:Number(x.absorption_rate) },
    heroImageUrl:x.hero_image_url ?? undefined, heroTagline:x.hero_tagline ?? undefined, heroTitle:x.hero_title ?? undefined, heroSubtitle:x.hero_subtitle ?? undefined,
    contact:{ address:contact.address||'', city:contact.city||'', province:contact.province||'', postalCode:contact.postal_code||'', email:contact.email||'', phone:contact.phone||'', whatsapp:contact.whatsapp||'', instagram:contact.instagram||'', youtube:contact.youtube||'', tiktok:contact.tiktok||'', workshopHours:contact.workshop_hours||'' },
    spotlightPhotos:{ roboticsChampionshipUrl:spotlight.robotics_championship_url ?? undefined, contingentJatimUrl:spotlight.contingent_jatim_url ?? undefined, roboticsMentors:spotlight.robotics_mentors||[], contingentMentors:spotlight.contingent_mentors||[], roboticsMembers:spotlight.robotics_members||[], contingentMembers:spotlight.contingent_members||[], gallery:(sg.data||[]).map(p=>({ id:p.id,title:p.title,badge:p.badge,badgeColor:p.badge_color??undefined,prizeText:p.prize_text??undefined,location:p.location??undefined,description:p.description,photoUrl:p.photo_url,teamMembers:p.team_members||[],mentors:p.mentors||[],bannerText:p.banner_text??undefined })) }
  };
}

async function readCollection(collection) {
  if (collection === 'departmentInfo') return readDepartmentInfo();
  if (collection === 'headSpeech') {
    const {data,error}=await supabase.from('head_speech').select('*').eq('id',1).maybeSingle();
    if(error) throw error; if(!data) return null;
    return {badge:data.badge,title:data.title,greetingParagraph1:data.greeting_paragraph1,greetingParagraph2:data.greeting_paragraph2,focusArea:data.focus_area,certification:data.certification,education:data.education,headName:data.head_name??undefined,headRole:data.head_role??undefined,headNip:data.head_nip??undefined};
  }
  const table=ARRAY_TABLES[collection];
  const {data,error}=await supabase.from(table).select('*');
  if(error) throw error;
  return (data||[]).map(x=>mapFromDb(collection,x));
}

async function saveCollection(collection, data) {
  if (collection === 'departmentInfo') return saveDepartmentInfo(data);
  if (collection === 'headSpeech') {
    const x=data||{};
    const {error}=await supabase.from('head_speech').upsert({id:1,badge:text(x.badge),title:text(x.title),greeting_paragraph1:text(x.greetingParagraph1),greeting_paragraph2:text(x.greetingParagraph2),focus_area:text(x.focusArea),certification:text(x.certification),education:text(x.education),head_name:x.headName??null,head_role:x.headRole??null,head_nip:x.headNip??null},{onConflict:'id'});
    if(error) throw error; return;
  }
  return replaceArrayCollection(collection,data);
}

async function collectionExists(collection) {
  if (collection === 'departmentInfo') { const {data,error}=await supabase.from('department_info').select('id').eq('id',1).maybeSingle(); if(error) throw error; return Boolean(data); }
  if (collection === 'headSpeech') { const {data,error}=await supabase.from('head_speech').select('id').eq('id',1).maybeSingle(); if(error) throw error; return Boolean(data); }
  const table=ARRAY_TABLES[collection];
  const {count,error}=await supabase.from(table).select('id',{count:'exact',head:true});
  if(error) throw error; return (count||0)>0;
}

app.get('/api/health', (_req,res)=>res.json({ok:true,service:'tei-smkn1jabon-api',database:'normalized-supabase',time:new Date().toISOString()}));

app.post('/api/auth/login',(req,res)=>{
  const username=String(req.body?.username||'');
  const password=String(req.body?.password||'');
  if(username!==ADMIN_USERNAME) return res.status(401).json({error:'Username admin salah'});
  const passwordHash=crypto.createHash('sha256').update(password).digest();
  const adminHash=crypto.createHash('sha256').update(ADMIN_PASSWORD).digest();
  if(!crypto.timingSafeEqual(passwordHash,adminHash)) return res.status(401).json({error:'Password admin salah'});
  const now=Math.floor(Date.now()/1000);
  const token=signToken({role:'admin',iat:now,exp:now+60*60*8});
  res.json({token,expiresAt:new Date((now+60*60*8)*1000).toISOString()});
});

app.get('/api/bootstrap',async(_req,res)=>{
  try {
    const names=[...COLLECTIONS];
    const entries=await Promise.all(names.map(async name=>[name,await readCollection(name)]));
    const messages=await supabase.from('messages').select('*').order('created_at',{ascending:false});
    if(messages.error) throw messages.error;
    res.json({collections:Object.fromEntries(entries.filter(([,v])=>v!==null)),messages:(messages.data||[]).map(formatMessage)});
  } catch(error) { console.error(error); res.status(500).json({error:'Gagal membaca database Supabase'}); }
});

app.put('/api/collections/:collection',requireAdmin,async(req,res)=>{
  const {collection}=req.params;
  if(!COLLECTIONS.has(collection)) return res.status(400).json({error:'Collection tidak diizinkan'});
  try { await saveCollection(collection,req.body?.data); res.json({collection}); }
  catch(error){ console.error(error); res.status(500).json({error:`Gagal menyimpan ${collection}`}); }
});

app.post('/api/admin/seed',requireAdmin,async(req,res)=>{
  const collections=req.body?.collections;
  if(!collections || typeof collections!=='object') return res.status(400).json({error:'Payload seed tidak valid'});
  try {
    const seeded=[], skipped=[];
    for(const [name,data] of Object.entries(collections)) {
      if(!COLLECTIONS.has(name)) continue;
      if(await collectionExists(name)) skipped.push(name);
      else { await saveCollection(name,data); seeded.push(name); }
    }
    res.json({seeded,skipped});
  } catch(error){ console.error(error); res.status(500).json({error:'Gagal melakukan seed database'}); }
});

app.post('/api/admin/migrate-legacy',requireAdmin,async(_req,res)=>{
  try {
    const {data,error}=await supabase.from('tei_collections').select('collection,data');
    if(error) {
      if (error.code === '42P01') return res.json({ migrated: [], skipped: [], message: 'Tabel legacy tidak ada; tidak ada migrasi yang diperlukan.' });
      throw error;
    }
    const migrated=[],skipped=[];
    for(const row of data||[]) {
      if(!COLLECTIONS.has(row.collection)) continue;
      if(await collectionExists(row.collection)) skipped.push(row.collection);
      else { await saveCollection(row.collection,row.data); migrated.push(row.collection); }
    }

    const legacyMessages = await supabase.from('tei_messages').select('*');
    if (!legacyMessages.error) {
      const rows = (legacyMessages.data || []).map(m => ({
        id: m.id, name: m.name, email: m.email, phone: m.phone || '',
        category: m.category, message: m.message, created_at: m.created_at, status: m.status || 'belum_dibaca'
      }));
      if (rows.length) {
        const inserted = await supabase.from('messages').upsert(rows, { onConflict: 'id' });
        if (inserted.error) throw inserted.error;
      }
    }

    res.json({migrated,skipped,message:'Migrasi selesai. Data tabel lama belum dihapus.'});
  } catch(error){ console.error(error); res.status(500).json({error:'Migrasi data lama gagal'}); }
});

function formatMessage(m){
  return {id:m.id,name:m.name,email:m.email,phone:m.phone,category:m.category,message:m.message,createdAt:new Date(m.created_at).toLocaleString('id-ID',{dateStyle:'medium',timeStyle:'short',timeZone:'Asia/Jakarta'})+' WIB',status:m.status};
}

app.post('/api/messages',async(req,res)=>{
  const body=req.body||{};
  const allowed=['Pertanyaan Jurusan','Kerjasama Industri','Info PKL','Legalitas Ijazah','Lainnya'];
  if(!body.name||!body.email||!body.message||!allowed.includes(body.category)) return res.status(400).json({error:'Data pesan tidak lengkap atau kategori tidak valid'});
  const id=`msg-${Date.now()}-${crypto.randomBytes(3).toString('hex')}`;
  const {data,error}=await supabase.from('messages').insert({id,name:String(body.name).slice(0,120),email:String(body.email).slice(0,160),phone:String(body.phone||'').slice(0,40),category:body.category,message:String(body.message).slice(0,5000),status:'belum_dibaca'}).select('*').single();
  if(error){console.error(error);return res.status(500).json({error:'Gagal menyimpan pesan'});}
  res.status(201).json(formatMessage(data));
});

app.patch('/api/messages/:id/status',requireAdmin,async(req,res)=>{
  const status=req.body?.status;
  if(!['belum_dibaca','sudah_dibalas'].includes(status)) return res.status(400).json({error:'Status tidak valid'});
  const {data,error}=await supabase.from('messages').update({status}).eq('id',req.params.id).select('*').single();
  if(error)return res.status(404).json({error:'Pesan tidak ditemukan'});
  res.json({id:data.id,status:data.status});
});

app.delete('/api/messages/:id',requireAdmin,async(req,res)=>{
  const {error}=await supabase.from('messages').delete().eq('id',req.params.id);
  if(error)return res.status(500).json({error:'Gagal menghapus pesan'});
  res.status(204).end();
});

app.use((err,_req,res,_next)=>{console.error(err);res.status(500).json({error:'Internal server error'});});
app.listen(PORT,()=>console.log(`TEI API running at http://localhost:${PORT}`));