(() => {
  const cfg = window.FP_CONFIG || {};
  const $ = id => document.getElementById(id);
  const dictionaries = {
    fr: {login:"Connexion",signup:"Créer un compte",logout:"Déconnexion",workspace:"ESPACE FIDELITY POINT",overview:"Vue générale",myCard:"Ma carte",stores:"Commerces",history:"Historique",merchant:"Espace commerçant",admin:"Administration",totalPoints:"MES POINTS",pointsAcross:"Total de vos soldes fidélité",partnerStores:"COMMERCES PARTENAIRES",discoverStores:"Découvrez les partenaires",transactions:"TRANSACTIONS",activity:"Votre activité fidélité",yourWallet:"VOTRE PORTEFEUILLE",balancesByStore:"Soldes par commerce",seeAll:"Tout voir →",latest:"RÉCENT",latestActivity:"Dernière activité",seeHistory:"Historique →",digitalCard:"CARTE DIGITALE",scanAtStore:"Présentez ce QR en caisse",member:"MEMBRE",qrLoading:"Votre QR personnel apparaîtra ici.",createCard:"Créer ma carte QR",rotateCard:"Régénérer mon QR",network:"LE RÉSEAU",partnerDirectory:"Commerces partenaires",yourActivity:"VOTRE ACTIVITÉ",transactionHistory:"Historique des transactions",merchantWorkspace:"ESPACE COMMERÇANT",storeOperations:"Opérations du commerce",scanCustomer:"Scanner un client",startCamera:"Activer la caméra",transaction:"TRANSACTION",waitingForScan:"En attente du QR client",purchaseAmount:"Montant de l'achat (DZD)",awardPoints:"Attribuer les points",rewardId:"ID du cadeau (pour échange)",redeemReward:"Échanger le cadeau",platformAdmin:"Administration Fidelity Point",adminNext:"Modules d'administration à connecter",notifications:"Notifications",eyebrow:"UN SEUL COMPTE. PLUS DE RÉCOMPENSES.",heroTitle:"Chaque achat vous rapproche de vos récompenses.",heroText:"Votre carte de fidélité digitale pour découvrir les commerces partenaires, gagner des points et profiter d'avantages exclusifs.",secure:"Sécurisé",fullName:"Nom complet",email:"Adresse e-mail",password:"Mot de passe",privacy:"Vos informations restent protégées.",resendConfirmation:"Renvoyer l’e-mail de confirmation",pointsRules:"Règles de points",earningRulesTitle:"Règles d’attribution des points",earningRulesHelp:"Définissez comment les clients gagnent des points sur leurs achats. Enregistrer une nouvelle règle désactive la précédente pour ce commerce.",selectStore:"Choisir un commerce",ruleName:"Nom de la règle",spendStep:"Montant dépensé (DZD)",pointsPerStep:"Points par tranche",minimumPurchase:"Achat minimum (DZD)",saveActivateRule:"Enregistrer et activer la règle",active:"Active",inactive:"Inactive",pause:"Suspendre",activate:"Activer",noEarningRules:"Aucune règle de points pour le moment.",pointUnit:"point(s)",minimum:"minimum",ruleSaved:"Règle de points enregistrée et activée.",validRuleValues:"Veuillez saisir des valeurs valides pour la règle."},
    en: {login:"Sign in",signup:"Create account",logout:"Sign out",workspace:"FIDELITY POINT WORKSPACE",overview:"Overview",myCard:"My card",stores:"Stores",history:"History",merchant:"Merchant portal",admin:"Administration",totalPoints:"MY POINTS",pointsAcross:"Total across your loyalty balances",partnerStores:"PARTNER STORES",discoverStores:"Discover participating stores",transactions:"TRANSACTIONS",activity:"Your loyalty activity",yourWallet:"YOUR WALLET",balancesByStore:"Balances by store",seeAll:"View all →",latest:"RECENT",latestActivity:"Latest activity",seeHistory:"History →",digitalCard:"DIGITAL CARD",scanAtStore:"Show this QR at checkout",member:"MEMBER",qrLoading:"Your personal QR will appear here.",createCard:"Create my QR card",rotateCard:"Regenerate my QR",network:"THE NETWORK",partnerDirectory:"Partner stores",yourActivity:"YOUR ACTIVITY",transactionHistory:"Transaction history",merchantWorkspace:"MERCHANT WORKSPACE",storeOperations:"Store operations",scanCustomer:"Scan a customer",startCamera:"Start camera",transaction:"TRANSACTION",waitingForScan:"Waiting for customer QR",purchaseAmount:"Purchase amount (DZD)",awardPoints:"Award points",rewardId:"Reward ID (for redemption)",redeemReward:"Redeem reward",platformAdmin:"Fidelity Point administration",adminNext:"Administration modules to connect",notifications:"Notifications",eyebrow:"ONE ACCOUNT. MORE REWARDS.",heroTitle:"Every purchase brings you closer to rewards.",heroText:"Your digital loyalty card to discover partner stores, earn points and enjoy exclusive benefits.",secure:"Secure",fullName:"Full name",email:"Email address",password:"Password",privacy:"Your information stays protected.",resendConfirmation:"Resend confirmation email",pointsRules:"Points rules",earningRulesTitle:"Points earning rules",earningRulesHelp:"Set how customers earn points for purchases. Saving a new rule pauses the previous active rule for that store.",selectStore:"Select store",ruleName:"Rule name",spendStep:"Spend step (DZD)",pointsPerStep:"Points per step",minimumPurchase:"Minimum purchase (DZD)",saveActivateRule:"Save and activate rule",active:"Active",inactive:"Inactive",pause:"Pause",activate:"Activate",noEarningRules:"No earning rules yet.",pointUnit:"point(s)",minimum:"minimum",ruleSaved:"Earning rule saved and activated.",validRuleValues:"Enter valid earning rule values."},
    ar: {login:"تسجيل الدخول",signup:"إنشاء حساب",logout:"تسجيل الخروج",workspace:"مساحة FIDELITY POINT",overview:"نظرة عامة",myCard:"بطاقتي",stores:"المتاجر",history:"السجل",merchant:"مساحة التاجر",admin:"الإدارة",totalPoints:"نقاطي",pointsAcross:"إجمالي أرصدة الولاء",partnerStores:"المتاجر الشريكة",discoverStores:"اكتشف المتاجر المشاركة",transactions:"المعاملات",activity:"نشاط الولاء",yourWallet:"محفظتك",balancesByStore:"الأرصدة حسب المتجر",seeAll:"عرض الكل ←",latest:"الأحدث",latestActivity:"آخر نشاط",seeHistory:"السجل ←",digitalCard:"البطاقة الرقمية",scanAtStore:"اعرض رمز QR عند الدفع",member:"عضو",qrLoading:"سيظهر رمز QR الشخصي هنا.",createCard:"إنشاء بطاقة QR",rotateCard:"تجديد رمز QR",network:"الشبكة",partnerDirectory:"المتاجر الشريكة",yourActivity:"نشاطك",transactionHistory:"سجل المعاملات",merchantWorkspace:"مساحة التاجر",storeOperations:"عمليات المتجر",scanCustomer:"مسح العميل",startCamera:"تشغيل الكاميرا",transaction:"معاملة",waitingForScan:"بانتظار رمز العميل",purchaseAmount:"قيمة الشراء (دج)",awardPoints:"إضافة النقاط",rewardId:"معرّف المكافأة",redeemReward:"استبدال المكافأة",platformAdmin:"إدارة Fidelity Point",adminNext:"وحدات الإدارة المطلوب ربطها",notifications:"الإشعارات",eyebrow:"حساب واحد. مكافآت أكثر.",heroTitle:"كل عملية شراء تقربك من مكافآتك.",heroText:"بطاقتك الرقمية لاكتشاف المتاجر الشريكة وكسب النقاط والاستفادة من عروض حصرية.",secure:"آمن",fullName:"الاسم الكامل",email:"البريد الإلكتروني",password:"كلمة المرور",privacy:"معلوماتك محمية.",resendConfirmation:"إعادة إرسال رسالة التأكيد",pointsRules:"قواعد النقاط",earningRulesTitle:"قواعد كسب النقاط",earningRulesHelp:"حدد كيفية حصول العملاء على النقاط مقابل مشترياتهم. حفظ قاعدة جديدة يوقف القاعدة السابقة للمتجر.",selectStore:"اختر المتجر",ruleName:"اسم القاعدة",spendStep:"قيمة الإنفاق (دج)",pointsPerStep:"النقاط لكل شريحة",minimumPurchase:"الحد الأدنى للشراء (دج)",saveActivateRule:"حفظ وتفعيل القاعدة",active:"نشطة",inactive:"غير نشطة",pause:"إيقاف",activate:"تفعيل",noEarningRules:"لا توجد قواعد نقاط حالياً.",pointUnit:"نقطة",minimum:"الحد الأدنى",ruleSaved:"تم حفظ قاعدة النقاط وتفعيلها.",validRuleValues:"يرجى إدخال قيم صحيحة للقاعدة."}
  };
  let db, session, profile, stores=[], balances=[], ledger=[], memberships=[], qrToken=null, scannedToken=null, scanner=null, installPrompt=null, authMode="login";
  const t = key => (dictionaries[$("language")?.value || "fr"] || dictionaries.fr)[key] || key;
  const esc = value => String(value ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const number = n => new Intl.NumberFormat("fr-DZ",{maximumFractionDigits:0}).format(Number(n||0));
  const toast = value => { $("toast").textContent=value; $("toast").classList.add("show"); setTimeout(()=>$("toast").classList.remove("show"),2800); };
  const msg = (id,value,type="") => { const el=$(id); if(el){el.textContent=value;el.className="message "+type;} };
  function safeStorageGet(key){
    try{return window.localStorage.getItem(key);}catch(_){return null;}
  }
  function safeStorageSet(key,value){
    try{window.localStorage.setItem(key,value);return true;}
    catch(error){
      console.warn("Fidelity Point could not save a local preference:",error?.name||error);
      return false;
    }
  }
  function safeStorageRemove(key){
    try{window.localStorage.removeItem(key);}catch(error){console.warn("Fidelity Point could not remove a local value:",error?.name||error);}
  }
  function safeSessionGet(key){
    try{return window.sessionStorage.getItem(key);}catch(_){return null;}
  }
  function safeSessionSet(key,value){
    try{window.sessionStorage.setItem(key,value);return true;}catch(error){console.warn("Fidelity Point could not save this tab's page:",error?.name||error);return false;}
  }
  function setLanguage(lang){
    document.documentElement.lang=lang; document.documentElement.dir=lang==="ar"?"rtl":"ltr";
    document.querySelectorAll("[data-i18n]").forEach(el=>{el.textContent=t(el.dataset.i18n);});
    document.querySelectorAll("[data-i18n-placeholder]").forEach(el=>{el.placeholder=t(el.dataset.i18nPlaceholder);});
    safeStorageSet("fp-language",lang);
  }
  function authTab(mode){
    authMode=mode;
    document.querySelectorAll("[data-auth-tab]").forEach(b=>b.classList.toggle("active",b.dataset.authTab===mode));
    $("nameField").classList.toggle("hidden",mode!=="signup"); $("requestFields").classList.toggle("hidden",mode!=="signup"); $("passwordField").classList.toggle("hidden",false); $("password").required=true; $("password").autocomplete=mode==="signup"?"new-password":"current-password"; $("password").minLength=8; $("forgotPasswordBtn").classList.toggle("hidden",mode==="signup"); $("resendConfirmationBtn").classList.add("hidden");
    $("authSubmit").textContent=t(mode);
    $("password").autocomplete=mode==="signup"?"new-password":"current-password";
  }

  function openSideMenu(){
    const menu=$("sideMenu"), backdrop=$("sideMenuBackdrop"), toggle=$("sideMenuToggle");
    if(!menu||!backdrop)return;
    safeSessionSet("fp-menu-open","1");
    menu.classList.add("open");
    document.body.classList.add("fp-menu-open");
    menu.style.setProperty("transform","translateX(0)","important");
    menu.style.setProperty("visibility","visible","important");
    menu.style.setProperty("pointer-events","auto","important");
    menu.style.setProperty("z-index","10020","important");
    backdrop.classList.remove("hidden");
    backdrop.style.setProperty("display","block","important");
    backdrop.style.setProperty("z-index","10010","important");
    if(toggle)toggle.setAttribute("aria-expanded","true");
    document.body.style.overflow="hidden";
  }
  function closeSideMenu(){
    const menu=$("sideMenu"), backdrop=$("sideMenuBackdrop"), toggle=$("sideMenuToggle");
    if(!menu||!backdrop)return;
    safeSessionSet("fp-menu-open","0");
    menu.classList.remove("open");
    document.body.classList.remove("fp-menu-open");
    menu.style.removeProperty("transform");
    menu.style.removeProperty("visibility");
    menu.style.removeProperty("pointer-events");
    menu.style.removeProperty("z-index");
    backdrop.classList.add("hidden");
    backdrop.style.removeProperty("display");
    backdrop.style.removeProperty("z-index");
    if(toggle)toggle.setAttribute("aria-expanded","false");
    document.body.style.overflow="";
  }
  function roleAccess(){
    const activeMemberships=memberships.filter(m=>m.active);
    const platformAdmin=profile?.role==="platform_admin";
    const storeManager=activeMemberships.some(m=>["owner","manager"].includes(m.store_role));
    const cashier=activeMemberships.some(m=>m.store_role==="cashier");
    return {
      platformAdmin,storeManager,cashier,
      views:platformAdmin?["home","wallet","stores","history","merchant","admin"]:storeManager?["merchant","admin"]:cashier?["merchant"]:["home","wallet","stores","history"],
      adminViews:platformAdmin?["overview","requests","stores","users","transactions","rewards","earningRules","campaigns"]:storeManager?["overview","requests","users","transactions","rewards","earningRules","campaigns"]:[]
    };
  }
  function configureRoleMenu(){
    const access=roleAccess();
    document.querySelectorAll("#mainTabs [data-view]").forEach(button=>{
      button.classList.toggle("hidden",!access.views.includes(button.dataset.view));
    });
    $("adminTab").querySelector("span").textContent=access.platformAdmin?"Administration":"Gestion du commerce";
    document.querySelectorAll("#adminNav [data-admin-view]").forEach(button=>{
      button.classList.toggle("hidden",!access.adminViews.includes(button.dataset.adminView));
    });
    const notice=document.querySelector("#view-admin .notice");
    if(notice)notice.textContent=access.platformAdmin
      ?"Control center sécurisé · Gestion complète de la plateforme."
      :"Espace de gestion limité à vos commerces et aux autorisations de votre rôle.";
    return access.views[0];
  }
  function switchView(view){
    const access=roleAccess();
    if(!access.views.includes(view))view=access.views[0];
    if(session?.user?.id)safeSessionSet("fp-last-view:"+session.user.id,view);
    document.querySelectorAll(".view-panel").forEach(p=>p.classList.add("hidden"));
    $("view-"+view)?.classList.remove("hidden");
    document.querySelectorAll("#mainTabs [data-view]").forEach(b=>b.classList.toggle("active",b.dataset.view===view));
    if(view==="stores")renderStores();
    if(view==="history")renderHistory();
    if(view==="merchant")loadMerchantStores();
    if(view==="wallet")loadCard();
    closeSideMenu();
    if(view==="admin"&&(profile?.role==="platform_admin"||memberships.some(m=>m.active&&["owner","manager"].includes(m.store_role)))){
      const savedAdminView=safeSessionGet("fp-last-admin-view:"+session?.user?.id);
      adminPanel(savedAdminView&&roleAccess().adminViews.includes(savedAdminView)?savedAdminView:"overview");
    }
  }
  async function init(){
    const lang=safeStorageGet("fp-language")||"fr"; $("language").value=lang; setLanguage(lang); authTab("login");
    try{
      if(!window.supabase?.createClient)throw new Error("La bibliothèque Supabase n'a pas pu être chargée. Vérifiez Internet.");
      if(!cfg.SUPABASE_PUBLISHABLE_KEY||cfg.SUPABASE_PUBLISHABLE_KEY.includes("PASTE_"))throw new Error("Ajoutez la clé Supabase publishable dans config.js pour activer la connexion.");
      db=window.supabase.createClient(cfg.SUPABASE_URL,cfg.SUPABASE_PUBLISHABLE_KEY,{auth:{persistSession:true,autoRefreshToken:true,detectSessionInUrl:true}});
      const {data}=await db.auth.getSession(); session=data.session;
      if(session)await enterApp(); await loadPublicRequestStores();
      db.auth.onAuthStateChange((event,s)=>{
        session=s;
        if(event==="PASSWORD_RECOVERY"){showPasswordRecovery();return;}
        if(s)setTimeout(enterApp,0);else showAuth();
      });
    }catch(e){msg("authMessage",e.message,"error");}
  }
  function showAuth(){
    $("pendingView").classList.add("hidden"); $("authView").classList.remove("hidden"); $("appView").classList.add("hidden");
    $("logoutBtn").classList.add("hidden"); $("notifyBtn").classList.add("hidden");
  }
  async function enterApp(){
    if(!session||!db)return;
    try{
      const {data:p,error}=await db.from("fp_profiles").select("*").eq("user_id",session.user.id).single();
      if(error)throw error; profile=p;
      if(profile.approval_status!=="approved"){ $("authView").classList.add("hidden"); $("appView").classList.add("hidden"); $("pendingView").classList.remove("hidden"); $("pendingTitle").textContent=profile.approval_status==="rejected"?"Access request rejected":"Account awaiting approval"; $("pendingText").textContent=profile.approval_status==="rejected"?"Your access was not approved. Contact the administrator.":"Your account is awaiting approval. You can use Fidelity Point after approval."; return; }
      $("pendingView").classList.add("hidden"); $("authView").classList.add("hidden"); $("appView").classList.remove("hidden");
      $("logoutBtn").classList.remove("hidden"); $("notifyBtn").classList.remove("hidden");
      $("welcomeTitle").textContent=(profile.full_name||session.user.email||"Bonjour").split(" ")[0];
      $("welcomeSub").textContent=session.user.email||"";
      $("roleChip").textContent=profile.role||"CUSTOMER"; $("adminUserId").textContent=profile.user_id;
      await loadMemberships();
      const defaultView=configureRoleMenu();
      await loadStores();
      await Promise.all([loadBalances(),loadLedger(),loadNotifications()]);
      const savedView=session?.user?.id?safeSessionGet("fp-last-view:"+session.user.id):null;
      switchView(savedView&&roleAccess().views.includes(savedView)?savedView:defaultView);
      if(safeSessionGet("fp-menu-open")==="1")openSideMenu();
    }catch(e){toast(e.message||"Erreur de chargement");}
  }
  async function loadMemberships(){
    const {data,error}=await db.from("fp_store_memberships").select("store_id,store_role,branch_id,active").eq("user_id",session.user.id).eq("active",true);
    if(error)throw error; memberships=data||[];
  }
  async function loadStores(){
    const {data,error}=await db.from("fp_stores").select("id,name,slug,description,logo_path,city,wilaya,status").eq("status","active").order("name");
    if(error)throw error; stores=data||[]; $("storeCount").textContent=stores.length; renderStores();
  }
  async function loadBalances(){
    const {data,error}=await db.from("fp_customer_balances").select("customer_id,store_id,points_balance").eq("customer_id",session.user.id);
    if(error)throw error; balances=data||[];
    const total=balances.reduce((sum,b)=>sum+Number(b.points_balance||0),0);
    $("totalPoints").innerHTML=number(total)+' <small>pts</small>';
    $("balanceCards").innerHTML=balances.length?balances.map(b=>{
      const store=stores.find(s=>s.id===b.store_id);
      return '<article class="balance-card"><div class="store-title">'+esc(store?.name||"Commerce partenaire")+'</div><div class="balance-points">'+number(b.points_balance)+' <small>pts</small></div><div class="balance-label">Solde fidélité disponible</div></article>';
    }).join(""):'<div class="empty-state">Aucun point pour le moment. Visitez un commerce partenaire et présentez votre QR.</div>';
  }
  async function loadLedger(){
    const {data,error}=await db.from("fp_point_ledger").select("id,store_id,entry_type,points_delta,purchase_amount_dzd,note,created_at").eq("customer_id",session.user.id).order("created_at",{ascending:false}).limit(50);
    if(error)throw error; ledger=data||[]; $("transactionCount").textContent=ledger.length; renderRecent();
  }
  function activityRow(row){
    const store=stores.find(s=>s.id===row.store_id),positive=Number(row.points_delta)>0;
    return '<div class="activity-row"><div><div class="activity-title">'+esc(store?.name||"Fidelity Point")+' · '+esc(row.note||row.entry_type||"Transaction")+'</div><div class="activity-meta">'+new Date(row.created_at).toLocaleString()+'</div></div><div class="'+(positive?"points-positive":"points-negative")+'">'+(positive?"+":"")+number(row.points_delta)+' pts</div></div>';
  }
  function renderRecent(){ $("recentActivity").innerHTML=ledger.length?ledger.slice(0,5).map(activityRow).join(""):'<div class="empty-state">Aucune transaction enregistrée.</div>'; }
  function renderHistory(){ $("historyList").innerHTML=ledger.length?ledger.map(activityRow).join(""):'<div class="empty-state">Votre historique apparaîtra ici.</div>'; }
  function renderStores(){
    const q=($("storeSearch").value||"").toLowerCase();
    const filtered=stores.filter(s=>(s.name+" "+(s.city||"")+" "+(s.wilaya||"")).toLowerCase().includes(q));
    $("storesGrid").innerHTML=filtered.length?filtered.map(s=>{
      const bal=balances.find(b=>b.store_id===s.id);
      return '<article class="store-card"><div class="store-avatar">'+esc((s.name||"F").slice(0,1).toUpperCase())+'</div><div class="store-title">'+esc(s.name)+'</div><div class="store-meta">'+esc([s.city,s.wilaya].filter(Boolean).join(" · ")||"Algérie")+'</div><p class="tiny">'+esc(s.description||"Commerce partenaire Fidelity Point")+'</p><div class="balance-points">'+number(bal?.points_balance||0)+' <small>pts</small></div></article>';
    }).join(""):'<div class="empty-state">Aucun commerce trouvé.</div>';
  }

  let adminStores=[];
  function adminPanel(view){
    const allowed=roleAccess().adminViews;
    if(!allowed.includes(view))view=allowed[0]||"overview";
    if(session?.user?.id)safeSessionSet("fp-last-admin-view:"+session.user.id,view);
    document.querySelectorAll(".admin-panel").forEach(p=>p.classList.add("hidden"));
    $("admin-"+view)?.classList.remove("hidden");
    document.querySelectorAll("[data-admin-view]").forEach(b=>b.classList.toggle("active",b.dataset.adminView===view));
    const loaders={overview:loadAdminStats,requests:loadAdminRequests,stores:loadAdminStores,users:loadAdminUsers,transactions:loadAdminTransactions,rewards:loadAdminRewards,earningRules:loadAdminEarningRules,campaigns:loadAdminCampaigns};
    loaders[view]?.().catch(e=>msg("adminMessage",e.message,"error"));
  }
  async function adminQuery(table,select,order="created_at"){
    const {data,error}=await db.from(table).select(select).order(order,{ascending:false}).limit(100);
    if(error)throw error; return data||[];
  }
  async function loadAdminStats(){
    if(profile.role!=="platform_admin"){const mine=memberships.filter(m=>m.active&&["owner","manager"].includes(m.store_role)).map(m=>m.store_id); $("admCustomers").textContent="—"; $("admStores").textContent=String(mine.length); $("admStoreSub").textContent="Your managed stores"; $("admTransactions").textContent="—"; $("admIssued").textContent="—"; $("admRedeemed").textContent="—"; $("admRequests").textContent="—"; $("adminEmail").textContent=session.user.email||""; $("adminUserId").textContent=profile.user_id; return;}
    $("adminEmail").textContent=session.user.email||""; $("adminUserId").textContent=profile.user_id;
    const {data,error}=await db.rpc("fp_admin_dashboard_stats");
    if(!error && data && typeof data==="object"){
      $("admCustomers").textContent=number(data.customers); $("admStores").textContent=number(data.stores_total);
      $("admStoreSub").textContent=number(data.stores_active)+" active · "+number(data.stores_pending)+" pending";
      $("admTransactions").textContent=number(data.transactions); $("admIssued").textContent=number(data.points_issued);
      $("admRedeemed").textContent=number(data.points_redeemed); $("admRequests").textContent=number(data.pending_access_requests);
      return;
    }
    // Keep the overview useful if the dashboard RPC is temporarily unavailable.
    const count=async(table,filters=[])=>{let q=db.from(table).select("*",{count:"exact",head:true}); for(const [col,op,val] of filters)q=q[op](col,val); const r=await q;if(r.error)throw r.error;return r.count||0;};
    const [customers,stores,active,pending,transactions,requests]=await Promise.all([
      count("fp_profiles",[["role","eq","customer"]]),count("fp_stores"),count("fp_stores",[["status","eq","active"]]),count("fp_stores",[["status","eq","pending"]]),count("fp_point_ledger"),count("fp_access_requests",[["status","eq","pending"]])
    ]);
    $("admCustomers").textContent=number(customers); $("admStores").textContent=number(stores);
    $("admStoreSub").textContent=number(active)+" active · "+number(pending)+" pending";
    $("admTransactions").textContent=number(transactions); $("admRequests").textContent=number(requests);
    $("admIssued").textContent="—"; $("admRedeemed").textContent="—";
    if(error)msg("adminMessage","Some dashboard totals are temporarily unavailable; counts are shown from the database.","error");
  }
  async function loadAdminRequests(){
    const rows=await adminQuery("fp_access_requests","id,full_name,email,phone,requested_role,message,status,store_id,created_at");
    $("adminRequestsList").innerHTML=rows.length?rows.map(r=>'<div class="admin-row"><div><b>'+esc(r.full_name)+'</b><div class="activity-meta">'+esc(r.email)+' · '+esc(r.phone)+' · '+esc(r.requested_role)+' · '+esc(r.status)+'</div><p class="tiny">'+esc(r.message||"")+'</p></div>'+(r.status==="pending"?'<div class="admin-actions"><button class="btn btn-primary" data-request="'+r.id+'" data-status="approved">Approve</button><button class="btn btn-ghost" data-request="'+r.id+'" data-status="rejected">Reject</button></div>':'')+'</div>').join(""):'<div class="empty-state">No access requests.</div>';
  }
  async function reviewAccessRequest(id,status){ const {data,error}=await db.functions.invoke("fp-admin-users",{body:{action:"review_request",request_id:id,decision:status}}); if(error)throw error; if(!data?.ok)throw new Error(data?.error||"Request review failed"); if(data.temporary_password)msg("adminMessage","Approved account: "+data.email+" · Temporary password: "+data.temporary_password+" (copy it now and share privately).","success"); else toast("Request "+status+"."); await loadAdminRequests(); await loadAdminStats(); }
  async function loadAdminStores(){
    adminStores=await adminQuery("fp_stores","id,name,slug,city,wilaya,phone,status,created_at"); $("adminStoreForm").classList.toggle("hidden",profile.role!=="platform_admin");
    const opts='<option value="">Select store</option>'+adminStores.map(s=>'<option value="'+s.id+'">'+esc(s.name)+'</option>').join("");
    $("rewardStore").innerHTML=opts; $("campaignStore").innerHTML=opts; $("earningRuleStore").innerHTML=opts;
    $("adminStoresList").innerHTML=adminStores.length?adminStores.map(s=>'<div class="admin-row"><div><b>'+esc(s.name)+'</b><div class="activity-meta">'+esc([s.city,s.wilaya].filter(Boolean).join(" · "))+' · '+esc(s.slug)+' · '+esc(s.status)+'</div></div><select data-store-status="'+s.id+'"><option value="pending" '+(s.status==="pending"?"selected":"")+'>Pending</option><option value="active" '+(s.status==="active"?"selected":"")+'>Active</option><option value="suspended" '+(s.status==="suspended"?"selected":"")+'>Suspended</option><option value="closed" '+(s.status==="closed"?"selected":"")+'>Closed</option></select></div>').join(""):'<div class="empty-state">No stores yet.</div>';
  }
  async function createAdminStore(e){
    e.preventDefault();
    const row={name:$("newStoreName").value.trim(),slug:$("newStoreSlug").value.trim().toLowerCase().replace(/[^a-z0-9-]/g,"-"),city:$("newStoreCity").value.trim()||null,wilaya:$("newStoreWilaya").value.trim()||null,phone:$("newStorePhone").value.trim()||null,description:$("newStoreDescription").value.trim()||null,status:"pending",currency:"DZD"};
    const {error}=await db.from("fp_stores").insert(row); if(error)throw error;
    $("adminStoreForm").reset(); toast("Store created as pending."); await loadAdminStores(); await loadAdminStats();
  }
  async function updateAdminStore(id,status){
    const {error}=await db.from("fp_stores").update({status}).eq("id",id); if(error)throw error;
    toast("Store status updated."); await loadAdminStores(); await loadAdminStats();
  }
  async function loadAdminUsers(){
    await loadAdminStores();
    const rows=await adminQuery("fp_profiles","user_id,role,full_name,phone,preferred_language,approval_status,created_at"); const storeOpts='<option value="">No store assignment</option>'+adminStores.map(s=>'<option value="'+s.id+'">'+esc(s.name)+'</option>').join(""); $("adminNewStore").innerHTML=storeOpts; $("adminNewStoreRole").innerHTML=profile.role==="platform_admin"?'<option value="owner">Store owner</option><option value="manager">Store manager</option><option value="cashier">Cashier / Staff</option>':'<option value="cashier">Cashier / Staff</option>';
    $("adminUsersList").innerHTML=rows.length?rows.map(u=>'<div class="admin-row"><div><b>'+esc(u.full_name||"Unnamed customer")+'</b><div class="activity-meta">'+esc(u.phone||"No phone")+' · '+esc(u.role)+' · '+esc(u.approval_status||"approved")+' · '+new Date(u.created_at).toLocaleDateString()+'</div><div class="admin-id">'+esc(u.user_id)+'</div></div></div>').join(""):'<div class="empty-state">No profiles.</div>';
  }
  async function createAdminUser(e){ e.preventDefault(); const body={action:"create_user",full_name:$("adminNewName").value.trim(),email:$("adminNewEmail").value.trim(),phone:$("adminNewPhone").value.trim()||null,password:$("adminNewPassword").value||undefined,store_id:$("adminNewStore").value||null,store_role:$("adminNewStoreRole").value}; const {data,error}=await db.functions.invoke("fp-admin-users",{body}); if(error)throw error; if(!data?.ok)throw new Error(data?.error||"User creation failed"); msg("createdUserResult","Account created: "+data.email+" · Temporary password: "+data.temporary_password+" · Copy and share privately now.","success"); $("adminUserForm").reset(); await loadAdminUsers(); }
  async function loadAdminTransactions(){
    const rows=await adminQuery("fp_point_ledger","id,customer_id,store_id,entry_type,points_delta,purchase_amount_dzd,note,created_at");
    $("adminTransactionsList").innerHTML=rows.length?rows.map(x=>'<div class="admin-row"><div><b>'+esc(x.entry_type)+' · '+(Number(x.points_delta)>0?"+":"")+number(x.points_delta)+' pts</b><div class="activity-meta">'+esc(x.note||"")+' · '+new Date(x.created_at).toLocaleString()+'</div><div class="admin-id">Customer '+esc(x.customer_id)+' · Store '+esc(x.store_id||"—")+'</div></div></div>').join(""):'<div class="empty-state">No transactions.</div>';
  }
  async function loadAdminEarningRules(){
    if(!adminStores.length)await loadAdminStores();
    const rows=await adminQuery("fp_earn_rules","id,store_id,name,spend_step_dzd,points_per_step,minimum_purchase_dzd,active,starts_at,ends_at","created_at");
    const stores=new Map(adminStores.map(s=>[s.id,s.name]));
    $("earningRulesList").innerHTML=rows.length?rows.map(r=>'<div class="admin-row"><div><b>'+esc(stores.get(r.store_id)||"Store")+' · '+esc(r.name)+'</b><div class="activity-meta">'+number(r.points_per_step)+' point(s) / '+number(r.spend_step_dzd)+' DZD · minimum '+number(r.minimum_purchase_dzd)+' DZD · '+(r.active?t("active"):t("inactive"))+'</div></div><button class="btn btn-ghost" type="button" data-rule-toggle="'+r.id+'" data-active="'+r.active+'">'+(r.active?t("pause"):t("activate"))+'</button></div>').join("") :'<div class="empty-state">'+t("noEarningRules")+'</div>';
  }
  async function saveEarningRule(e){
    e.preventDefault();
    const store_id=$("earningRuleStore").value;
    const spend_step_dzd=Number($("earningSpendStep").value);
    const points_per_step=Number($("earningPointsStep").value);
    const minimum_purchase_dzd=Number($("earningMinimum").value||0);
    if(!store_id||spend_step_dzd<=0||points_per_step<=0||minimum_purchase_dzd<0)throw new Error(t("validRuleValues"));
    const {error:disableError}=await db.from("fp_earn_rules").update({active:false}).eq("store_id",store_id).eq("active",true);
    if(disableError)throw disableError;
    const {error}=await db.from("fp_earn_rules").insert({store_id,name:$("earningRuleName").value.trim()||"Standard",spend_step_dzd,points_per_step,minimum_purchase_dzd,active:true,created_by:session.user.id});
    if(error)throw error;
    toast(t("ruleSaved"));
    await loadAdminEarningRules();
  }
  async function toggleEarningRule(id,active){
    const {data:rule,error:readError}=await db.from("fp_earn_rules").select("store_id").eq("id",id).single();
    if(readError)throw readError;
    if(!active){
      const {error:disableError}=await db.from("fp_earn_rules").update({active:false}).eq("store_id",rule.store_id).eq("active",true);
      if(disableError)throw disableError;
    }
    const {error}=await db.from("fp_earn_rules").update({active:!active}).eq("id",id);
    if(error)throw error;
    await loadAdminEarningRules();
  }
  async function loadAdminRewards(){
    const rows=await adminQuery("fp_rewards","id,store_id,title,description,points_cost,quantity_available,status");
    $("adminRewardsList").innerHTML=rows.length?rows.map(x=>'<div class="admin-row"><div><b>'+esc(x.title)+'</b><div class="activity-meta">'+number(x.points_cost)+' pts · '+esc(x.status)+' · quantity '+esc(x.quantity_available??"unlimited")+'</div></div><select data-reward-status="'+x.id+'"><option value="draft" '+(x.status==="draft"?"selected":"")+'>Draft</option><option value="active" '+(x.status==="active"?"selected":"")+'>Active</option><option value="paused" '+(x.status==="paused"?"selected":"")+'>Paused</option><option value="archived" '+(x.status==="archived"?"selected":"")+'>Archived</option></select></div>').join(""):'<div class="empty-state">No rewards.</div>';
  }
  async function createAdminReward(e){
    e.preventDefault(); const store_id=$("rewardStore").value;
    const row={store_id,title:$("rewardTitle").value.trim(),description:$("rewardDescription").value.trim()||null,points_cost:Number($("rewardPoints").value),quantity_available:$("rewardQuantity").value===""?null:Number($("rewardQuantity").value),created_by:session.user.id};
    const {error}=await db.from("fp_rewards").insert(row); if(error)throw error;
    $("adminRewardForm").reset(); toast("Reward created as draft."); await loadAdminRewards();
  }
  async function updateAdminReward(id,status){
    const {error}=await db.from("fp_rewards").update({status}).eq("id",id); if(error)throw error; toast("Reward updated."); await loadAdminRewards();
  }
  async function loadAdminCampaigns(){
    const rows=await adminQuery("fp_store_campaigns","id,store_id,title,message,campaign_type,status,created_at");
    $("adminCampaignsList").innerHTML=rows.length?rows.map(x=>'<div class="admin-row"><div><b>'+esc(x.title)+'</b><div class="activity-meta">'+esc(x.campaign_type)+' · '+esc(x.status)+'</div><p class="tiny">'+esc(x.message)+'</p></div><select data-campaign-status="'+x.id+'"><option value="draft" '+(x.status==="draft"?"selected":"")+'>Draft</option><option value="scheduled" '+(x.status==="scheduled"?"selected":"")+'>Scheduled</option><option value="active" '+(x.status==="active"?"selected":"")+'>Active</option><option value="paused" '+(x.status==="paused"?"selected":"")+'>Paused</option><option value="completed" '+(x.status==="completed"?"selected":"")+'>Completed</option></select></div>').join(""):'<div class="empty-state">No campaigns.</div>';
  }
  async function createAdminCampaign(e){
    e.preventDefault(); const row={store_id:$("campaignStore").value,title:$("campaignTitle").value.trim(),message:$("campaignMessage").value.trim(),campaign_type:$("campaignType").value,status:"draft",created_by:session.user.id};
    const {error}=await db.from("fp_store_campaigns").insert(row); if(error)throw error;
    $("adminCampaignForm").reset(); toast("Campaign created as draft."); await loadAdminCampaigns();
  }
  async function updateAdminCampaign(id,status){
    const {error}=await db.from("fp_store_campaigns").update({status}).eq("id",id); if(error)throw error; toast("Campaign updated."); await loadAdminCampaigns();
  }
  function bindAdmin(){
    $("adminNav").addEventListener("click",e=>{const b=e.target.closest("[data-admin-view]");if(b)adminPanel(b.dataset.adminView);}); $("adminUserForm").addEventListener("submit",e=>createAdminUser(e).catch(x=>msg("createdUserResult",x.message,"error")));
    $("adminRequestsList").addEventListener("click",e=>{const b=e.target.closest("[data-request]");if(b)reviewAccessRequest(b.dataset.request,b.dataset.status).catch(x=>msg("adminMessage",x.message,"error"));});
    $("adminStoresList").addEventListener("change",e=>{const x=e.target.closest("[data-store-status]");if(x)updateAdminStore(x.dataset.storeStatus,x.value).catch(z=>msg("adminMessage",z.message,"error"));});
    $("adminRewardsList").addEventListener("change",e=>{const x=e.target.closest("[data-reward-status]");if(x)updateAdminReward(x.dataset.rewardStatus,x.value).catch(z=>msg("adminMessage",z.message,"error"));});
    $("adminCampaignsList").addEventListener("change",e=>{const x=e.target.closest("[data-campaign-status]");if(x)updateAdminCampaign(x.dataset.campaignStatus,x.value).catch(z=>msg("adminMessage",z.message,"error"));});
    $("adminStoreForm").addEventListener("submit",e=>createAdminStore(e).catch(x=>msg("adminMessage",x.message,"error")));
    $("adminRewardForm").addEventListener("submit",e=>createAdminReward(e).catch(x=>msg("adminMessage",x.message,"error")));
    $("earningRuleForm").addEventListener("submit",e=>saveEarningRule(e).catch(x=>msg("adminMessage",x.message,"error")));
    $("earningRulesList").addEventListener("click",e=>{const b=e.target.closest("[data-rule-toggle]");if(b)toggleEarningRule(b.dataset.ruleToggle,b.dataset.active==="true").catch(x=>msg("adminMessage",x.message,"error"));});
    $("adminCampaignForm").addEventListener("submit",e=>createAdminCampaign(e).catch(x=>msg("adminMessage",x.message,"error")));
    [["refreshRequests",loadAdminRequests],["refreshStoresAdmin",loadAdminStores],["refreshUsers",loadAdminUsers],["refreshTransactions",loadAdminTransactions],["refreshRewards",loadAdminRewards],["refreshCampaigns",loadAdminCampaigns]].forEach(([id,fn])=>$(id).addEventListener("click",()=>fn().catch(x=>msg("adminMessage",x.message,"error"))));
  }

  async function loadPublicRequestStores(){ if(!db)return; const {data}=await db.from("fp_stores").select("id,name").eq("status","active").order("name"); $("requestStore").innerHTML='<option value="">Choose a store if applicable</option>'+(data||[]).map(s=>'<option value="'+s.id+'">'+esc(s.name)+'</option>').join(""); }
  async function loadCard(){
    const {data,error}=await db.from("fp_customer_cards").select("card_number,active").eq("customer_id",session.user.id).maybeSingle();
    if(error)throw error;
    $("cardHolder").textContent=profile.full_name||session.user.email||"Fidelity Member";
    $("cardNumber").textContent=data?.card_number||"FP-••••••••";
    qrToken=safeStorageGet("fp-qr-token");
    const hasActiveCard=!!data?.active;
    const hasSavedToken=!!(hasActiveCard&&qrToken);
    $("rotateCardBtn").classList.toggle("hidden",!hasSavedToken);
    $("createCardBtn").classList.toggle("hidden",hasSavedToken);
    $("createCardBtn").dataset.recoverQr=hasActiveCard&&!hasSavedToken?"true":"false";
    if(hasSavedToken){
      $("createCardBtn").textContent="Créer ma carte QR";
      renderQR(qrToken);
      $("qrCaption").textContent="Carte active · Présentez ce QR au commerçant.";
    }else{
      $("qrCode").innerHTML='<div class="qr-placeholder">▦</div>';
      $("createCardBtn").textContent=hasActiveCard?"Récupérer mon QR":"Créer ma carte QR";
      $("qrCaption").textContent=hasActiveCard
        ?"QR introuvable sur cet appareil. Récupérez-en un nouveau : votre numéro de carte sera conservé et l’ancien QR sera invalidé."
        :"Créez votre carte personnelle.";
    }
  }
  function renderQR(token){
    $("qrCode").innerHTML="";
    if(window.QRCode)new QRCode($("qrCode"),{text:token,width:170,height:170,colorDark:"#111827",colorLight:"#ffffff",correctLevel:QRCode.CorrectLevel.M});
  }
  async function createCard(rotate=false){
    const {data,error}=await db.functions.invoke("fp-customer-card",{body:{rotate}});
    if(error)throw error;
    if(data.qr_token){
      qrToken=data.qr_token; safeStorageSet("fp-qr-token",qrToken); $("createCardBtn").dataset.recoverQr="false"; $("createCardBtn").textContent="Créer ma carte QR";
      $("cardNumber").textContent=data.card_number||"Fidelity Point"; renderQR(qrToken);
      $("qrCaption").textContent="Carte active · Présentez ce QR au commerçant.";
      $("createCardBtn").classList.add("hidden"); $("rotateCardBtn").classList.remove("hidden"); toast("Votre carte QR est prête.");
    }else{toast(data.message||"Carte existante");await loadCard();}
  }
  async function loadNotifications(){
    const {data,error}=await db.from("fp_notifications").select("*").eq("customer_id",session.user.id).order("created_at",{ascending:false}).limit(30);
    if(error)throw error;
    const unread=(data||[]).filter(n=>!n.read_at).length; $("notifyDot").style.display=unread?"block":"none";
    $("notificationList").innerHTML=data?.length?data.map(n=>'<div class="notification-item '+(n.read_at?"":"unread")+'"><b>'+esc(n.title||"Fidelity Point")+'</b><div>'+esc(n.body||"")+'</div><small>'+new Date(n.created_at).toLocaleString()+'</small></div>').join(""):'<div class="empty-state">Aucune notification.</div>';
  }
  function loadMerchantStores(){
    const mine=stores.filter(s=>memberships.some(m=>m.store_id===s.id));
    $("merchantStore").innerHTML='<option value="">Choisir un commerce</option>'+mine.map(s=>'<option value="'+s.id+'">'+esc(s.name)+'</option>').join("");
    if(mine.length===1)$("merchantStore").value=mine[0].id;
    refreshMerchantBranches();
  }
  async function refreshMerchantBranches(){
    const picker=$("merchantBranch"), storeId=$("merchantStore").value;
    const assigned=memberships.filter(m=>m.store_id===storeId);
    if(!picker)return;
    if(assigned.some(m=>!m.branch_id)){picker.innerHTML="";picker.classList.add("hidden");return;}
    const ids=[...new Set(assigned.map(m=>m.branch_id).filter(Boolean))];
    if(!ids.length){picker.innerHTML="";picker.classList.add("hidden");return;}
    const {data}=await db.from("fp_store_branches").select("id,name").in("id",ids).eq("active",true).order("name");
    const branches=data&&data.length?data:ids.map(id=>({id,name:"Agence "+id.slice(0,6)}));
    picker.innerHTML=branches.map(b=>'<option value="'+b.id+'">'+esc(b.name)+'</option>').join("");
    picker.classList.toggle("hidden",branches.length<=1);
    if(branches.length===1)picker.value=branches[0].id;
  }
  function parseScanned(decoded){
    let token=decoded.trim();
    try{const parsed=JSON.parse(token);if(parsed.token)token=parsed.token;}catch{}
    scannedToken=token; $("customerScanned").textContent="QR client détecté · "+token.slice(0,8)+"…";
    $("earnPointsBtn").disabled=false; $("redeemBtn").disabled=false;
    msg("scanStatus","QR reconnu. Vérifiez le client avant de traiter la vente.","success");
  }
  async function startScanner(){
    if(!window.Html5Qrcode){msg("scanStatus","Scanner QR indisponible. Vérifiez Internet.","error");return;}
    try{
      if(scanner)await scanner.stop().catch(()=>{});
      scanner=new Html5Qrcode("reader");
      await scanner.start({facingMode:"environment"},{fps:10,qrbox:{width:220,height:220}},parseScanned,()=>{});
      $("startScan").textContent="Caméra active";
    }catch(e){msg("scanStatus","Caméra inaccessible. Autorisez l'accès caméra et utilisez HTTPS.","error");}
  }
  async function posAction(action){
    const storeId=$("merchantStore").value;
    if(!storeId)throw new Error("Choisissez un commerce.");
    if(!scannedToken)throw new Error("Scannez d'abord le QR du client.");
    const body={action,store_id:storeId,branch_id:$("merchantBranch")?.value||null,qr_token:scannedToken,idempotency_key:crypto.randomUUID()};
    if(action==="earn"){body.amount_dzd=Number($("purchaseAmount").value);if(!body.amount_dzd||body.amount_dzd<=0)throw new Error("Saisissez un montant valide.");}
    else{body.reward_id=$("rewardId").value.trim();if(!body.reward_id)throw new Error("Saisissez l'ID du cadeau.");}
    const {data,error}=await db.functions.invoke("fp-pos",{body});
    if(error)throw error;
    if(!data.ok)throw new Error(data.error||"Transaction refusée");
    const result=action==="earn"?String(data.points_awarded)+" points attribués.":"Échange confirmé · "+String(data.points_spent)+" points utilisés.";
    msg("posMessage",result,"success"); toast("Transaction enregistrée.");
    scannedToken=null; $("customerScanned").textContent=t("waitingForScan");
    $("earnPointsBtn").disabled=true; $("redeemBtn").disabled=true;
    await loadBalances(); await loadLedger();
  }
  function showPasswordRecovery(){
    $("authView").classList.remove("hidden"); $("appView").classList.add("hidden");
    $("authForm").classList.add("hidden");
    $("passwordRecoveryForm").classList.remove("hidden");
    $("forgotPasswordBtn")?.classList.add("hidden");
    $("resendConfirmationBtn")?.classList.add("hidden");
    msg("authMessage","Choisissez un nouveau mot de passe pour votre compte.","success");
  }
  function showNormalAuth(){
    $("passwordRecoveryForm").classList.add("hidden");
    $("authForm").classList.remove("hidden");
    $("forgotPasswordBtn")?.classList.remove("hidden");
    $("resendConfirmationBtn")?.classList.remove("hidden");
    authTab("login");
  }
  async function requestPasswordReset(){
    msg("authMessage","");
    try{
      if(!db)await init();
      const email=$("email").value.trim();
      if(!email)throw new Error("Saisissez votre adresse e-mail d'abord.");
      const {error}=await db.auth.resetPasswordForEmail(email,{redirectTo:"https://hichemdooor-dot.github.io/fidelity-point/"});
      if(error)throw error;
      msg("authMessage","Lien de réinitialisation envoyé. Vérifiez votre boîte de réception et vos spams.","success");
    }catch(e){msg("authMessage",e.message||"Impossible d'envoyer le lien de réinitialisation.","error");}
  }
  async function saveNewPassword(e){
    e.preventDefault(); msg("authMessage","");
    const password=$("newPassword").value, confirmPassword=$("confirmPassword").value;
    if(password.length<8){msg("authMessage","Le mot de passe doit contenir au moins 8 caractères.","error");return;}
    if(password!==confirmPassword){msg("authMessage","Les deux mots de passe ne correspondent pas.","error");return;}
    try{
      const {error}=await db.auth.updateUser({password});
      if(error)throw error;
      msg("authMessage","Mot de passe mis à jour. Vous pouvez maintenant vous connecter.","success");
      await db.auth.signOut();
      $("passwordRecoveryForm").reset();
      showNormalAuth();
    }catch(err){msg("authMessage",err.message||"Impossible de modifier le mot de passe.","error");}
  }
  async function resendConfirmation(){
    msg("authMessage","");
    try{
      if(!db)await init();
      const email=$("email").value.trim();
      if(!email)throw new Error("Saisissez votre adresse e-mail d'abord.");
      const {error}=await db.auth.resend({
        type:"signup",
        email,
        options:{emailRedirectTo:"https://hichemdooor-dot.github.io/fidelity-point/"}
      });
      if(error)throw error;
      msg("authMessage","E-mail de confirmation renvoyé. Vérifiez votre boîte de réception et vos spams.","success");
    }catch(e){msg("authMessage",e.message||"Impossible de renvoyer l’e-mail.","error");}
  }
  async function authSubmit(e){
    e.preventDefault(); msg("authMessage","");
    try{
      if(!db)await init();
      const email=$("email").value.trim(),password=$("password").value;
      if(authMode==="signup"){
        const full_name=$("fullName").value.trim(), phone=$("requestPhone").value.trim();
        if(full_name.length<2)throw new Error("Enter your full name.");
        if(phone.length<5)throw new Error("Enter a valid phone number.");
        if(password.length<8)throw new Error("Password must contain at least 8 characters.");
        const {data,error}=await db.auth.signUp({email,password,options:{data:{full_name}}});
        if(error)throw error;
        const {error:requestError}=await db.from("fp_access_requests").insert({full_name,email,phone,requested_role:"customer",store_id:null,message:null,status:"pending"});
        if(requestError)throw requestError;
        $("authForm").reset(); authTab("login");
        msg("authMessage","Customer account created. It will be activated after administrator approval. You can sign in once approved.","success");
      }else{
        const {data,error}=await db.auth.signInWithPassword({email,password});
        if(error)throw error; session=data.session; await enterApp();
      }
    }catch(e){msg("authMessage",e.message,"error");}
  }
  function bind(){
    // Mount the drawer at document level so it overlays the sticky app header,
    // matching Smart Table instead of being clipped by the app shell stacking context.
    const drawer=$("sideMenu"), backdrop=$("sideMenuBackdrop");
    if(drawer && drawer.parentElement!==document.body)document.body.appendChild(drawer);
    if(backdrop && backdrop.parentElement!==document.body)document.body.appendChild(backdrop);
    // Bind navigation first so the menu works even if an unrelated admin binding fails.
    $("sideMenuToggle")?.addEventListener("click",e=>{
      e.preventDefault();
      e.stopPropagation();
      const menu=$("sideMenu");
      if(menu?.classList.contains("open"))closeSideMenu();
      else openSideMenu();
    });
    $("sideMenuClose")?.addEventListener("click",closeSideMenu);
    $("sideMenuBackdrop")?.addEventListener("click",closeSideMenu);
    document.addEventListener("keydown",e=>{if(e.key==="Escape")closeSideMenu();});
    bindAdmin(); $("pendingLogout").addEventListener("click",async()=>{await db.auth.signOut();showAuth();}); $("requestRole").addEventListener("change",()=>{const role=$("requestRole").value;$("requestStore").required=["store_owner","staff"].includes(role);});
    document.querySelectorAll("[data-auth-tab]").forEach(b=>b.addEventListener("click",()=>authTab(b.dataset.authTab)));
    $("authForm").addEventListener("submit",authSubmit);
    $("forgotPasswordBtn").addEventListener("click",requestPasswordReset);
    $("passwordRecoveryForm").addEventListener("submit",saveNewPassword);
    $("resendConfirmationBtn").addEventListener("click",resendConfirmation);
    $("language").addEventListener("change",e=>setLanguage(e.target.value));
    $("logoutBtn").addEventListener("click",async()=>{await db.auth.signOut();safeStorageRemove("fp-qr-token");showAuth();});
    $("mainTabs").addEventListener("click",e=>{const b=e.target.closest("[data-view]");if(b)switchView(b.dataset.view);});
    document.querySelectorAll("[data-go]").forEach(b=>b.addEventListener("click",()=>switchView(b.dataset.go)));
    $("createCardBtn").addEventListener("click",()=>createCard($("createCardBtn").dataset.recoverQr==="true").catch(e=>toast(e.message)));
    $("rotateCardBtn").addEventListener("click",()=>{if(confirm("L'ancien QR sera invalidé. Continuer ?"))createCard(true).catch(e=>toast(e.message));});
    $("storeSearch").addEventListener("input",renderStores);
    $("merchantStore").addEventListener("change",refreshMerchantBranches);
    $("startScan").addEventListener("click",startScanner);
    $("earnPointsBtn").addEventListener("click",()=>posAction("earn").catch(e=>msg("posMessage",e.message,"error")));
    $("redeemBtn").addEventListener("click",()=>posAction("redeem").catch(e=>msg("posMessage",e.message,"error")));
    $("notifyBtn").addEventListener("click",()=>$("notificationDrawer").classList.toggle("hidden"));
    $("closeDrawer").addEventListener("click",()=>$("notificationDrawer").classList.add("hidden"));
    window.addEventListener("beforeinstallprompt",e=>{e.preventDefault();installPrompt=e;$("installBtn").classList.remove("hidden");});
    $("installBtn").addEventListener("click",async()=>{if(installPrompt){installPrompt.prompt();installPrompt=null;}});
  }
  bind(); authTab("login"); init();
  if("serviceWorker" in navigator)window.addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").catch(()=>{}));
})();