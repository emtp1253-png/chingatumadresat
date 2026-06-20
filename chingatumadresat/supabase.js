// ═══════════════════════════════════════════════════════
//  SUPABASE CONFIG — cambia estas dos líneas con tus datos
//  Dashboard Supabase → Settings → API
// ═══════════════════════════════════════════════════════
const SUPABASE_URL      = 'https://joxkdvhghwhocbtiykal.supabase.co';

const SUPABASE_ANON_KEY = 'sb_publishable_zTH5OLykLtp2loxB6qCG7A_NlA-By2m';

const db = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

// ── Auth helpers ─────────────────────────────────────────────────────

async function getSession() {
  const { data } = await db.auth.getSession();
  return data.session;
}

async function getProfile(userId) {
  const { data, error } = await db.from('profiles').select('*').eq('id', userId).maybeSingle();
  if (error) console.error('[CTM] getProfile error:', error);
  console.log('[CTM] getProfile:', { userId, data });
  return data;
}

async function requireAuth(redirectTo = 'index.html') {
  const session = await getSession();
  if (!session) { window.location.href = redirectTo; return null; }
  console.log('[CTM] session uid:', session.user.id, session.user.email);
  const profile = await getProfile(session.user.id);
  return { session, profile };
}

async function requireAdmin() {
  const auth = await requireAuth();
  if (!auth) return null;
  if (auth.profile?.role !== 'admin') {
    window.location.href = 'dashboard.html';
    return null;
  }
  return auth;
}

async function signIn(email, password) {
  const { data, error } = await db.auth.signInWithPassword({ email, password });
  return { data, error };
}

async function signUp(email, password, fullName, rfc, regimen) {
  const { data, error } = await db.auth.signUp({
    email, password,
    options: { data: { full_name: fullName } }
  });
  if (!error && data.user) {
    await db.from('profiles').update({ full_name: fullName, rfc, regimen }).eq('id', data.user.id);
  }
  return { data, error };
}

async function signOut() {
  await db.auth.signOut();
  window.location.href = 'index.html';
}

// ── Data helpers ──────────────────────────────────────────────────────

async function getTransactions(clientId) {
  const { data } = await db.from('transactions')
    .select('*').eq('client_id', clientId)
    .order('tx_date', { ascending: false }).limit(50);
  return data || [];
}

async function getDocuments(clientId) {
  const { data } = await db.from('documents')
    .select('*').eq('client_id', clientId)
    .order('uploaded_at', { ascending: false });
  return data || [];
}

async function getMessages(clientId) {
  const { data } = await db.from('messages')
    .select('*').eq('client_id', clientId)
    .order('created_at', { ascending: true });
  return data || [];
}

async function sendMessage(clientId, content, senderRole = 'client') {
  const { data, error } = await db.from('messages')
    .insert({ client_id: clientId, content, sender_role: senderRole })
    .select().single();
  return { data, error };
}

async function getDeclarations(clientId) {
  const { data } = await db.from('declarations')
    .select('*').eq('client_id', clientId)
    .order('created_at', { ascending: false });
  return data || [];
}

async function uploadDocument(clientId, file, docType = 'otro') {
  const ext = file.name.split('.').pop();
  const path = `${clientId}/${Date.now()}-${file.name}`;
  const { error: uploadError } = await db.storage.from('documentos').upload(path, file);
  if (uploadError) return { error: uploadError };
  const { error: dbError } = await db.from('documents').insert({
    client_id: clientId,
    name: file.name,
    doc_type: docType,
    storage_path: path,
    size_bytes: file.size
  });
  return { error: dbError };
}

async function getDocumentUrl(storagePath) {
  const { data } = await db.storage.from('documentos').createSignedUrl(storagePath, 3600);
  return data?.signedUrl;
}

async function calcKPIs(clientId) {
  const txs = await getTransactions(clientId);
  const now = new Date();
  const thisMonth = txs.filter(t => {
    const d = new Date(t.tx_date);
    return d.getMonth() === now.getMonth() && d.getFullYear() === now.getFullYear();
  });
  const ingresos  = thisMonth.filter(t => t.direction === 'in').reduce((s, t) => s + Number(t.amount), 0);
  const gastos    = thisMonth.filter(t => t.direction === 'out' && t.deductible).reduce((s, t) => s + Number(t.amount), 0);
  const decls     = await getDeclarations(clientId);
  const pending   = decls.find(d => d.status === 'pending');
  const allFavor  = decls.reduce((s, d) => s + Number(d.saldo_favor || 0), 0);
  return { ingresos, gastos, isr: pending?.isr || 0, saldo_favor: allFavor, pending };
}

// Export
window.CTM = { db, getSession, getProfile, requireAuth, requireAdmin,
  signIn, signUp, signOut, getTransactions, getDocuments, getMessages,
  sendMessage, getDeclarations, uploadDocument, getDocumentUrl, calcKPIs };
