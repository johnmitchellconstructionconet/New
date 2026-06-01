import { useState } from "react";

// ─── Brand tokens ────────────────────────────────────────────────────────────
const B = {
  tan:     "#b2a98b",
  khaki:   "#7b756e",
  sage:    "#bba270",
  charcoal:"#313131",
  offwhite:"#d3d1cc",
  navy:    "#1a3668",
  lime:    "#c0dd86",
  white:   "#ffffff",
  bg:      "#f7f6f3",
  bgCard:  "#ffffff",
  border:  "#e2dfd8",
};

// ─── Google Fonts (Raleway + Sacramento fallback via CSS) ─────────────────────
const fontLink = document.createElement("link");
fontLink.rel = "stylesheet";
fontLink.href = "https://fonts.googleapis.com/css2?family=Raleway:wght@300;400;500;600;700&family=Playfair+Display:ital,wght@1,400;1,600&display=swap";
document.head.appendChild(fontLink);

// ─── Global Styles ────────────────────────────────────────────────────────────
const style = document.createElement("style");
style.textContent = `
  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
  body { font-family: 'Raleway', sans-serif; background: ${B.bg}; color: ${B.charcoal}; }
  ::-webkit-scrollbar { width: 5px; height: 5px; }
  ::-webkit-scrollbar-track { background: ${B.bg}; }
  ::-webkit-scrollbar-thumb { background: ${B.tan}; border-radius: 10px; }
  input, select, textarea, button { font-family: 'Raleway', sans-serif; }
  .brand-script { font-family: 'Playfair Display', serif; font-style: italic; }
  @keyframes fadeIn { from { opacity:0; transform:translateY(8px); } to { opacity:1; transform:translateY(0); } }
  .fade-in { animation: fadeIn 0.25s ease forwards; }
  @keyframes slideIn { from { opacity:0; transform:translateX(-10px); } to { opacity:1; transform:translateX(0); } }
  .slide-in { animation: slideIn 0.2s ease forwards; }
  .nav-hover:hover { background: rgba(178,169,139,0.12) !important; color: ${B.navy} !important; }
  .btn-hover:hover { opacity: 0.88; transform: translateY(-1px); }
  .row-hover:hover { background: rgba(178,169,139,0.07) !important; cursor: pointer; }
  .tab-hover:hover { color: ${B.navy} !important; }
  input:focus, select:focus, textarea:focus {
    outline: none;
    border-color: ${B.tan} !important;
    box-shadow: 0 0 0 3px rgba(178,169,139,0.15);
  }
  .chip:hover { background: rgba(26,54,104,0.08) !important; }
  .close-btn:hover { background: rgba(0,0,0,0.08) !important; }
`;
document.head.appendChild(style);

// ─── Seed Data ────────────────────────────────────────────────────────────────
const SEED_CLIENTS = [
  {
    id: 1,
    name: "Miller, James",
    address: "412 Oakwood Drive, Springfield MO",
    phone: "(417) 555-0142",
    portalCode: "miller-james",
    tasks: [
      { id: 1, name: "HVAC filter replacement", icon: "❄️", freqDays: 90,  lastDone: daysAgo(84), nextDue: daysFromNow(6)  },
      { id: 2, name: "Water softener salt",     icon: "💧", freqDays: 30,  lastDone: daysAgo(28), nextDue: daysFromNow(2)  },
      { id: 3, name: "Chimney inspection",       icon: "🔥", freqDays: 365, lastDone: daysAgo(361),nextDue: daysFromNow(4)  },
      { id: 4, name: "Pest control",             icon: "🐛", freqDays: 90,  lastDone: daysAgo(29), nextDue: daysFromNow(61) },
    ],
    links: [
      { id: 1, name: "HVAC filter — 20×25×1 (6-pack)", note: "Fits Carrier unit",       url: "https://amazon.com" },
      { id: 2, name: "Water softener salt (40 lb)",     note: "Morton Clean & Protect", url: "https://homedepot.com" },
      { id: 3, name: "Refrigerator water filter",       note: "Model-compatible",        url: "https://amazon.com" },
    ],
    homeInfo: {
      paints: [
        { label: "Main walls",  value: "SW 7015 Repose Gray",  hex: "#E8DDD0" },
        { label: "Trim & doors",value: "SW 7012 Creamy",       hex: "#F5F2EE" },
        { label: "Accent wall", value: "SW 6241 Krypton",      hex: "#5B7FA6" },
      ],
      equipment: [
        { label: "HVAC",         value: "Carrier 24ACC636A003"      },
        { label: "Water heater", value: "Rheem PROG50-38N RH67"     },
        { label: "Filter size",  value: "20 × 25 × 1 in"           },
        { label: "Roof year",    value: "2019 — GAF Timberline HDZ" },
      ],
      notes: "Gate code: 4421. Spare key under back porch planter.",
    },
    textRemindDays: 3,
  },
  {
    id: 2,
    name: "Santos, Rosa",
    address: "78 Maple Avenue, Springfield MO",
    phone: "(417) 555-0198",
    portalCode: "santos-rosa",
    tasks: [
      { id: 1, name: "Gutter cleaning",       icon: "🍂", freqDays: 180, lastDone: daysAgo(161), nextDue: daysFromNow(19) },
      { id: 2, name: "HVAC filter replacement",icon: "❄️", freqDays: 90,  lastDone: daysAgo(45),  nextDue: daysFromNow(45) },
      { id: 3, name: "Lawn fertilizer",        icon: "🌱", freqDays: 60,  lastDone: daysAgo(20),  nextDue: daysFromNow(40) },
    ],
    links: [
      { id: 1, name: "HVAC filter — 16×20×1", note: "Standard size", url: "https://amazon.com" },
    ],
    homeInfo: {
      paints: [
        { label: "Exterior", value: "BM HC-172 Revere Pewter", hex: "#C2B89A" },
        { label: "Interior",  value: "BM OC-17 White Dove",    hex: "#F4F0E8" },
      ],
      equipment: [
        { label: "HVAC",        value: "Trane XR15 4TTR5036E1" },
        { label: "Filter size", value: "16 × 20 × 1 in"        },
      ],
      notes: "",
    },
    textRemindDays: 5,
  },
  {
    id: 3,
    name: "Chen, Patricia",
    address: "9 Birch Lane, Springfield MO",
    phone: "(417) 555-0271",
    portalCode: "chen-patricia",
    tasks: [
      { id: 1, name: "HVAC filter replacement", icon: "❄️", freqDays: 90,  lastDone: daysAgo(95),  nextDue: daysAgo(5)     },
      { id: 2, name: "Pest control",             icon: "🐛", freqDays: 90,  lastDone: daysAgo(22),  nextDue: daysFromNow(68)},
      { id: 3, name: "Dryer vent cleaning",      icon: "🌀", freqDays: 365, lastDone: daysAgo(200), nextDue: daysFromNow(165)},
    ],
    links: [
      { id: 1, name: "HVAC filter — 14×18×1", note: "Check label on unit", url: "https://amazon.com" },
    ],
    homeInfo: {
      paints: [
        { label: "Living room", value: "SW 7029 Agreeable Gray", hex: "#D4CCBF" },
      ],
      equipment: [
        { label: "HVAC", value: "Lennox XC21-036-230" },
      ],
      notes: "Access code for side gate: 7890",
    },
    textRemindDays: 3,
  },
  {
    id: 4,
    name: "Thompson, Will",
    address: "3301 Cedar Blvd, Springfield MO",
    phone: "(417) 555-0344",
    portalCode: "thompson-will",
    tasks: [
      { id: 1, name: "HVAC filter replacement", icon: "❄️", freqDays: 90,  lastDone: daysAgo(50), nextDue: daysFromNow(40)  },
      { id: 2, name: "Irrigation system check", icon: "🚿", freqDays: 180, lastDone: daysAgo(60), nextDue: daysFromNow(120) },
      { id: 3, name: "Smoke detector test",     icon: "🔔", freqDays: 180, lastDone: daysAgo(90), nextDue: daysFromNow(90)  },
    ],
    links: [
      { id: 1, name: "HVAC filter — 20×20×1", note: "Standard", url: "https://amazon.com" },
      { id: 2, name: "9V batteries (smoke detectors)", note: "Energizer", url: "https://amazon.com" },
    ],
    homeInfo: {
      paints: [
        { label: "Exterior",  value: "SW 6119 Believable Buff", hex: "#D4C4A0" },
        { label: "Master BR", value: "SW 6119 Naval",           hex: "#334E76" },
      ],
      equipment: [
        { label: "HVAC",        value: "Goodman GSX160361"  },
        { label: "Filter size", value: "20 × 20 × 1 in"    },
      ],
      notes: "",
    },
    textRemindDays: 7,
  },
];

function daysAgo(n)    { const d = new Date(); d.setDate(d.getDate()-n); return d.toISOString().split("T")[0]; }
function daysFromNow(n){ const d = new Date(); d.setDate(d.getDate()+n); return d.toISOString().split("T")[0]; }
function daysUntil(ds) { return Math.round((new Date(ds)-new Date())/(1000*60*60*24)); }
function fmtDate(ds)   { return new Date(ds+"T12:00:00").toLocaleDateString("en-US",{month:"short",day:"numeric",year:"numeric"}); }
function initials(name){ return name.split(",").map(p=>p.trim()[0]).join("").toUpperCase(); }

const AVATAR_COLORS = [
  { bg:"#E8EEF6", color: B.navy   },
  { bg:"#EDF4E3", color:"#3B6D11" },
  { bg:"#F6EDE3", color:"#7A4A1A" },
  { bg:"#EDEAF6", color:"#4A3A8A" },
];

function statusOf(task) {
  const d = daysUntil(task.nextDue);
  if (d < 0)  return { label:"Overdue",  color:"#A32D2D", bg:"#FCEBEB", kind:"danger" };
  if (d <= 7) return { label:`${d}d`,    color:"#7A4A1A", bg:"#FAF0E3", kind:"warn"   };
  if (d <= 30)return { label:`${d}d`,    color: B.navy,   bg:"#E8EEF6", kind:"info"   };
  return              { label:`${d}d`,   color:"#3B6D11", bg:"#EDF4E3", kind:"ok"     };
}

function clientStatus(client) {
  const statuses = client.tasks.map(t => statusOf(t).kind);
  if (statuses.includes("danger")) return { label:"Overdue",   color:"#A32D2D", bg:"#FCEBEB" };
  if (statuses.includes("warn"))   return { label:"Attention", color:"#7A4A1A", bg:"#FAF0E3" };
  return                                   { label:"On track",  color:"#3B6D11", bg:"#EDF4E3" };
}

// ─── Shared Components ────────────────────────────────────────────────────────
function Badge({ label, color, bg, small }) {
  return (
    <span style={{
      display:"inline-flex", alignItems:"center", padding: small ? "2px 8px":"3px 10px",
      borderRadius:20, background:bg, color, fontSize: small?10:11, fontWeight:600, whiteSpace:"nowrap",
      letterSpacing:"0.02em"
    }}>{label}</span>
  );
}

function Avatar({ name, idx=0, size=32 }) {
  const c = AVATAR_COLORS[idx % AVATAR_COLORS.length];
  return (
    <div style={{
      width:size, height:size, borderRadius:"50%", background:c.bg, color:c.color,
      display:"flex", alignItems:"center", justifyContent:"center",
      fontSize: size*0.34, fontWeight:600, flexShrink:0, border:`1.5px solid ${c.color}22`
    }}>{initials(name)}</div>
  );
}

function Btn({ children, primary, small, onClick, style:s={}, disabled }) {
  return (
    <button className="btn-hover" onClick={onClick} disabled={disabled} style={{
      display:"inline-flex", alignItems:"center", gap:6,
      padding: small ? "6px 12px" : "9px 18px",
      fontSize: small ? 12 : 13, fontWeight:600, cursor: disabled?"not-allowed":"pointer",
      borderRadius:8, border: primary ? "none" : `1.5px solid ${B.border}`,
      background: primary ? B.navy : B.white, color: primary ? B.white : B.charcoal,
      transition:"all 0.15s", opacity: disabled ? 0.5 : 1, ...s
    }}>{children}</button>
  );
}

function Input({ label, value, onChange, placeholder, type="text", required }) {
  return (
    <div style={{marginBottom:14}}>
      {label && <label style={{display:"block",fontSize:12,fontWeight:600,color:B.khaki,marginBottom:5,textTransform:"uppercase",letterSpacing:"0.05em"}}>{label}{required&&<span style={{color:"#A32D2D"}}> *</span>}</label>}
      <input type={type} value={value} onChange={e=>onChange(e.target.value)} placeholder={placeholder}
        style={{width:"100%",padding:"9px 12px",border:`1.5px solid ${B.border}`,borderRadius:8,fontSize:13,background:B.white,color:B.charcoal,transition:"border 0.2s"}}
      />
    </div>
  );
}

function Select({ label, value, onChange, options }) {
  return (
    <div style={{marginBottom:14}}>
      {label && <label style={{display:"block",fontSize:12,fontWeight:600,color:B.khaki,marginBottom:5,textTransform:"uppercase",letterSpacing:"0.05em"}}>{label}</label>}
      <select value={value} onChange={e=>onChange(e.target.value)}
        style={{width:"100%",padding:"9px 12px",border:`1.5px solid ${B.border}`,borderRadius:8,fontSize:13,background:B.white,color:B.charcoal}}>
        {options.map(o=><option key={o.value} value={o.value}>{o.label}</option>)}
      </select>
    </div>
  );
}

function Card({ children, style:s={} }) {
  return <div style={{background:B.bgCard,border:`1px solid ${B.border}`,borderRadius:12,padding:"16px 18px",...s}}>{children}</div>;
}

function SectionTitle({ children, action }) {
  return (
    <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:12}}>
      <div style={{fontSize:11,fontWeight:700,color:B.khaki,textTransform:"uppercase",letterSpacing:"0.08em"}}>{children}</div>
      {action}
    </div>
  );
}

// ─── Logo Component ───────────────────────────────────────────────────────────
function Logo({ collapsed }) {
  return (
    <div style={{padding: collapsed ? "14px 0":"14px 18px", borderBottom:`1px solid ${B.border}`, display:"flex", alignItems:"center", gap:10}}>
      <div style={{
        width:34, height:34, borderRadius:8, background:B.navy, display:"flex", alignItems:"center",
        justifyContent:"center", flexShrink:0, color:B.tan, fontSize:16, fontWeight:700
      }}>
        <span className="brand-script">M</span>
      </div>
      {!collapsed && (
        <div>
          <div style={{fontSize:12,fontWeight:700,color:B.navy,lineHeight:1.2,letterSpacing:"0.02em"}}>MC&D</div>
          <div style={{fontSize:10,color:B.khaki,lineHeight:1.2}}>Home Care Portal</div>
        </div>
      )}
    </div>
  );
}

// ─── Sidebar ──────────────────────────────────────────────────────────────────
function Sidebar({ page, setPage, clients, activeClient, setActiveClient }) {
  return (
    <div style={{
      width:220, minWidth:220, background:B.bgCard, borderRight:`1px solid ${B.border}`,
      display:"flex", flexDirection:"column", height:"100vh", overflowY:"auto"
    }}>
      <Logo />
      <div style={{padding:"12px 10px 4px"}}>
        <div style={{fontSize:10,fontWeight:700,color:B.tan,textTransform:"uppercase",letterSpacing:"0.08em",padding:"0 8px",marginBottom:4}}>Main</div>
        {[
          { id:"dashboard", label:"Dashboard",     icon:"⊞" },
          { id:"clients",   label:"All Clients",   icon:"👥" },
          { id:"schedule",  label:"Schedule",      icon:"📅" },
          { id:"texts",     label:"Text Reminders",icon:"💬" },
        ].map(item=>(
          <div key={item.id} className="nav-hover" onClick={()=>setPage(item.id)}
            style={{
              display:"flex", alignItems:"center", gap:10, padding:"9px 10px", borderRadius:8,
              marginBottom:2, cursor:"pointer", transition:"all 0.15s",
              background: page===item.id ? "#E8EEF6" : "transparent",
              color: page===item.id ? B.navy : B.charcoal,
              fontWeight: page===item.id ? 600 : 400, fontSize:13,
              borderLeft: page===item.id ? `3px solid ${B.navy}` : "3px solid transparent",
            }}>
            <span style={{fontSize:14}}>{item.icon}</span>{item.label}
          </div>
        ))}
      </div>
      <div style={{padding:"12px 10px 4px", flex:1}}>
        <div style={{fontSize:10,fontWeight:700,color:B.tan,textTransform:"uppercase",letterSpacing:"0.08em",padding:"0 8px",marginBottom:4}}>Clients</div>
        {clients.map((c,i)=>{
          const st = clientStatus(c);
          return (
            <div key={c.id} className="chip" onClick={()=>{setActiveClient(c.id);setPage("client-detail");}}
              style={{
                display:"flex", alignItems:"center", gap:8, padding:"7px 8px", borderRadius:8,
                marginBottom:2, cursor:"pointer", transition:"all 0.15s",
                background: activeClient===c.id && page==="client-detail" ? "#E8EEF6" : "transparent",
              }}>
              <Avatar name={c.name} idx={i} size={26} />
              <span style={{fontSize:12,flex:1,color:B.charcoal}}>{c.name}</span>
              <div style={{width:7,height:7,borderRadius:"50%",background:st.color,flexShrink:0}}/>
            </div>
          );
        })}
        <div className="nav-hover" onClick={()=>setPage("add-client")}
          style={{display:"flex",alignItems:"center",gap:8,padding:"7px 10px",borderRadius:8,cursor:"pointer",marginTop:6,color:B.tan,fontSize:12,fontWeight:600,border:`1.5px dashed ${B.border}`}}>
          <span style={{fontSize:16}}>＋</span> Add client
        </div>
      </div>
      <div style={{padding:"12px 18px",borderTop:`1px solid ${B.border}`,fontSize:11,color:B.khaki}}>
        <div style={{fontWeight:600,color:B.charcoal}}>Mitchell Construction</div>
        <div style={{marginTop:2}}>Admin Portal</div>
      </div>
    </div>
  );
}

// ─── Top Bar ──────────────────────────────────────────────────────────────────
function TopBar({ title, subtitle, children }) {
  return (
    <div style={{
      background:B.bgCard, borderBottom:`1px solid ${B.border}`, padding:"0 24px",
      height:58, display:"flex", alignItems:"center", justifyContent:"space-between", flexShrink:0
    }}>
      <div>
        <div style={{fontSize:16,fontWeight:700,color:B.charcoal}}>{title}</div>
        {subtitle && <div style={{fontSize:11,color:B.khaki,marginTop:1}}>{subtitle}</div>}
      </div>
      <div style={{display:"flex",gap:8,alignItems:"center"}}>{children}</div>
    </div>
  );
}

// ─── Dashboard ────────────────────────────────────────────────────────────────
function Dashboard({ clients, setPage, setActiveClient }) {
  const allTasks = clients.flatMap(c=>c.tasks.map(t=>({...t,client:c})));
  const overdue  = allTasks.filter(t=>daysUntil(t.nextDue)<0);
  const dueSoon  = allTasks.filter(t=>{ const d=daysUntil(t.nextDue); return d>=0&&d<=7; });
  const due30    = allTasks.filter(t=>{ const d=daysUntil(t.nextDue); return d>7&&d<=30; });

  return (
    <div className="fade-in" style={{flex:1,overflowY:"auto"}}>
      <TopBar title="Dashboard" subtitle="MC&D Home Care Portal — overview">
        <Btn primary onClick={()=>setPage("add-client")}>＋ New Client</Btn>
      </TopBar>
      <div style={{padding:24}}>
        {/* Metrics */}
        <div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:12,marginBottom:20}}>
          {[
            { label:"Total Clients",    value: clients.length,  color: B.navy    },
            { label:"Overdue Tasks",    value: overdue.length,  color:"#A32D2D"  },
            { label:"Due This Week",    value: dueSoon.length,  color:"#7A4A1A"  },
            { label:"Due This Month",   value: due30.length,    color: B.khaki   },
          ].map(m=>(
            <Card key={m.label} style={{textAlign:"center",padding:"16px 12px"}}>
              <div style={{fontSize:11,fontWeight:700,color:B.khaki,textTransform:"uppercase",letterSpacing:"0.06em",marginBottom:6}}>{m.label}</div>
              <div style={{fontSize:32,fontWeight:700,color:m.color}}>{m.value}</div>
            </Card>
          ))}
        </div>

        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:16}}>
          {/* Needs Attention */}
          <Card>
            <SectionTitle>⚠️ Needs Attention</SectionTitle>
            {[...overdue,...dueSoon].length === 0
              ? <div style={{fontSize:13,color:B.khaki,padding:"12px 0",textAlign:"center"}}>All tasks on track ✓</div>
              : [...overdue,...dueSoon].slice(0,5).map(t=>{
                  const st = statusOf(t);
                  return (
                    <div key={t.id+t.client.id} className="row-hover" onClick={()=>{setActiveClient(t.client.id);setPage("client-detail");}}
                      style={{display:"flex",alignItems:"center",gap:10,padding:"9px 0",borderBottom:`1px solid ${B.border}`}}>
                      <div style={{width:32,height:32,borderRadius:8,background:st.bg,display:"flex",alignItems:"center",justifyContent:"center",fontSize:16,flexShrink:0}}>{t.icon}</div>
                      <div style={{flex:1}}>
                        <div style={{fontSize:13,fontWeight:500}}>{t.name}</div>
                        <div style={{fontSize:11,color:B.khaki}}>{t.client.name}</div>
                      </div>
                      <Badge label={st.label} color={st.color} bg={st.bg} small />
                    </div>
                  );
                })}
          </Card>

          {/* Client Status */}
          <Card>
            <SectionTitle>👥 Client Status</SectionTitle>
            {clients.map((c,i)=>{
              const st = clientStatus(c);
              const overdueCt  = c.tasks.filter(t=>daysUntil(t.nextDue)<0).length;
              const soonCt     = c.tasks.filter(t=>{const d=daysUntil(t.nextDue);return d>=0&&d<=7;}).length;
              return (
                <div key={c.id} className="row-hover" onClick={()=>{setActiveClient(c.id);setPage("client-detail");}}
                  style={{display:"flex",alignItems:"center",gap:10,padding:"9px 0",borderBottom:`1px solid ${B.border}`}}>
                  <Avatar name={c.name} idx={i} size={32} />
                  <div style={{flex:1}}>
                    <div style={{fontSize:13,fontWeight:500}}>{c.name}</div>
                    <div style={{fontSize:11,color:B.khaki}}>{overdueCt>0?`${overdueCt} overdue`:soonCt>0?`${soonCt} due soon`:"All on track"}</div>
                  </div>
                  <Badge label={st.label} color={st.color} bg={st.bg} small />
                </div>
              );
            })}
          </Card>
        </div>
      </div>
    </div>
  );
}

// ─── All Clients ──────────────────────────────────────────────────────────────
function AllClients({ clients, setPage, setActiveClient }) {
  const [search, setSearch] = useState("");
  const filtered = clients.filter(c=>c.name.toLowerCase().includes(search.toLowerCase())||c.address.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="fade-in" style={{flex:1,overflowY:"auto"}}>
      <TopBar title="All Clients" subtitle={`${clients.length} active clients`}>
        <Btn primary onClick={()=>setPage("add-client")}>＋ New Client</Btn>
      </TopBar>
      <div style={{padding:24}}>
        <div style={{marginBottom:14}}>
          <input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search clients by name or address…"
            style={{width:"100%",padding:"10px 14px",border:`1.5px solid ${B.border}`,borderRadius:8,fontSize:13,background:B.white}} />
        </div>
        <Card style={{padding:0,overflow:"hidden"}}>
          <div style={{display:"grid",gridTemplateColumns:"2fr 2fr 1fr 1fr 1fr",gap:8,padding:"10px 18px",background:B.bg,borderBottom:`1px solid ${B.border}`,fontSize:11,fontWeight:700,color:B.khaki,textTransform:"uppercase",letterSpacing:"0.06em"}}>
            <span>Client</span><span>Address</span><span>Tasks</span><span>Phone</span><span>Status</span>
          </div>
          {filtered.map((c,i)=>{
            const st = clientStatus(c);
            const overdueCt = c.tasks.filter(t=>daysUntil(t.nextDue)<0).length;
            const soonCt    = c.tasks.filter(t=>{const d=daysUntil(t.nextDue);return d>=0&&d<=7;}).length;
            return (
              <div key={c.id} className="row-hover" onClick={()=>{setActiveClient(c.id);setPage("client-detail");}}
                style={{display:"grid",gridTemplateColumns:"2fr 2fr 1fr 1fr 1fr",gap:8,padding:"12px 18px",borderBottom:`1px solid ${B.border}`,alignItems:"center"}}>
                <div style={{display:"flex",alignItems:"center",gap:10}}>
                  <Avatar name={c.name} idx={i} size={32} />
                  <span style={{fontSize:13,fontWeight:500}}>{c.name}</span>
                </div>
                <span style={{fontSize:13,color:B.khaki}}>{c.address}</span>
                <span style={{fontSize:13,color: overdueCt>0?"#A32D2D":soonCt>0?"#7A4A1A":"#3B6D11",fontWeight:600}}>
                  {overdueCt>0?`${overdueCt} overdue`:soonCt>0?`${soonCt} soon`:"✓ Clear"}
                </span>
                <span style={{fontSize:13,color:B.khaki}}>{c.phone}</span>
                <Badge label={st.label} color={st.color} bg={st.bg} small />
              </div>
            );
          })}
        </Card>
      </div>
    </div>
  );
}

// ─── Schedule View ────────────────────────────────────────────────────────────
function Schedule({ clients }) {
  const allTasks = clients.flatMap(c=>c.tasks.map(t=>({...t,client:c}))).sort((a,b)=>new Date(a.nextDue)-new Date(b.nextDue));
  const groups = [
    { label:"Overdue",      tasks: allTasks.filter(t=>daysUntil(t.nextDue)<0) },
    { label:"Next 7 days",  tasks: allTasks.filter(t=>{const d=daysUntil(t.nextDue);return d>=0&&d<=7;}) },
    { label:"Next 30 days", tasks: allTasks.filter(t=>{const d=daysUntil(t.nextDue);return d>7&&d<=30;}) },
    { label:"Beyond 30 days",tasks:allTasks.filter(t=>daysUntil(t.nextDue)>30) },
  ];

  return (
    <div className="fade-in" style={{flex:1,overflowY:"auto"}}>
      <TopBar title="Maintenance Schedule" subtitle="All clients — upcoming tasks" />
      <div style={{padding:24}}>
        {groups.filter(g=>g.tasks.length>0).map(g=>(
          <div key={g.label} style={{marginBottom:20}}>
            <div style={{fontSize:11,fontWeight:700,color:B.tan,textTransform:"uppercase",letterSpacing:"0.08em",marginBottom:10}}>{g.label}</div>
            <Card style={{padding:0,overflow:"hidden"}}>
              {g.tasks.map((t,i)=>{
                const st = statusOf(t);
                return (
                  <div key={t.id+t.client.id} style={{display:"flex",alignItems:"center",gap:12,padding:"11px 18px",borderBottom: i<g.tasks.length-1?`1px solid ${B.border}`:"none"}}>
                    <div style={{width:34,height:34,borderRadius:8,background:st.bg,display:"flex",alignItems:"center",justifyContent:"center",fontSize:17,flexShrink:0}}>{t.icon}</div>
                    <div style={{flex:1}}>
                      <div style={{fontSize:13,fontWeight:500}}>{t.name}</div>
                      <div style={{fontSize:11,color:B.khaki}}>{t.client.name} · {t.client.address.split(",")[0]}</div>
                    </div>
                    <div style={{fontSize:12,color:B.khaki,textAlign:"right"}}>
                      <div>{fmtDate(t.nextDue)}</div>
                      <div style={{fontSize:10,marginTop:1}}>Every {t.freqDays}d</div>
                    </div>
                    <Badge label={st.label} color={st.color} bg={st.bg} small />
                    <Btn small style={{fontSize:11,padding:"5px 10px"}}>💬 Text</Btn>
                  </div>
                );
              })}
            </Card>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── Text Reminders ───────────────────────────────────────────────────────────
function TextReminders({ clients }) {
  const [sent] = useState([
    { client:"Santos, Rosa",    msg:"Your gutter cleaning is due this month. Please schedule at your convenience.", date:"2d ago"  },
    { client:"Thompson, Will",  msg:"Reminder: replace your HVAC filter this week. Reorder link in your portal.",   date:"5d ago"  },
    { client:"Chen, Patricia",  msg:"Annual pest control is due next week.",                                         date:"8d ago"  },
    { client:"Miller, James",   msg:"Your chimney inspection is coming up in 7 days.",                               date:"10d ago" },
  ]);
  const upcoming = clients.flatMap(c=>c.tasks.filter(t=>{
    const d = daysUntil(t.nextDue); return d>=0 && d<=c.textRemindDays;
  }).map(t=>({...t,client:c})));

  return (
    <div className="fade-in" style={{flex:1,overflowY:"auto"}}>
      <TopBar title="Text Reminders" subtitle="Automated SMS via Twilio / SimpleTexting" />
      <div style={{padding:24}}>
        <div style={{background:"#E8EEF6",border:`1px solid ${B.navy}33`,borderRadius:10,padding:"12px 16px",marginBottom:20,display:"flex",gap:10,alignItems:"flex-start"}}>
          <span style={{fontSize:18}}>ℹ️</span>
          <div style={{fontSize:13,color:B.navy}}>
            <strong>Text service not yet connected.</strong> To activate automated reminders, connect Twilio or SimpleTexting. Each client will receive a text automatically when their task is due within their reminder window.
            <br/><span style={{color:B.tan,fontWeight:600,cursor:"pointer",marginTop:4,display:"inline-block"}}>→ View setup guide</span>
          </div>
        </div>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:16}}>
          <Card>
            <SectionTitle>📋 Pending to Send ({upcoming.length})</SectionTitle>
            {upcoming.length===0
              ? <div style={{fontSize:13,color:B.khaki,padding:"10px 0"}}>No texts pending right now.</div>
              : upcoming.map((t,i)=>(
                <div key={i} style={{display:"flex",alignItems:"center",gap:10,padding:"9px 0",borderBottom:`1px solid ${B.border}`}}>
                  <div style={{fontSize:18}}>{t.icon}</div>
                  <div style={{flex:1}}>
                    <div style={{fontSize:13,fontWeight:500}}>{t.client.name}</div>
                    <div style={{fontSize:11,color:B.khaki}}>{t.name} · due {fmtDate(t.nextDue)}</div>
                  </div>
                  <Btn small primary>Send</Btn>
                </div>
              ))}
          </Card>
          <Card>
            <SectionTitle>📨 Recently Sent</SectionTitle>
            {sent.map((s,i)=>(
              <div key={i} style={{padding:"9px 0",borderBottom:`1px solid ${B.border}`}}>
                <div style={{display:"flex",justifyContent:"space-between",marginBottom:3}}>
                  <span style={{fontSize:13,fontWeight:500}}>{s.client}</span>
                  <span style={{fontSize:11,color:B.khaki}}>{s.date}</span>
                </div>
                <div style={{fontSize:12,color:B.khaki,fontStyle:"italic"}}>"{s.msg}"</div>
              </div>
            ))}
          </Card>
        </div>
      </div>
    </div>
  );
}

// ─── Client Detail ────────────────────────────────────────────────────────────
function ClientDetail({ client, idx, onUpdate, setPage }) {
  const [tab, setTab] = useState("tasks");
  const [editTask, setEditTask] = useState(null);
  const [addTask, setAddTask] = useState(false);
  const [newTask, setNewTask] = useState({ name:"", icon:"🔧", freqDays:90 });
  const [addLink, setAddLink] = useState(false);
  const [newLink, setNewLink] = useState({ name:"", url:"", note:"" });
  const [addPaint, setAddPaint] = useState(false);
  const [newPaint, setNewPaint] = useState({ label:"", value:"", hex:"#cccccc" });
  const [addEquip, setAddEquip] = useState(false);
  const [newEquip, setNewEquip] = useState({ label:"", value:"" });

  const st = clientStatus(client);

  function saveNewTask() {
    if(!newTask.name) return;
    const next = daysFromNow(newTask.freqDays);
    const updated = {...client, tasks:[...client.tasks, {id:Date.now(), ...newTask, lastDone: daysAgo(0), nextDue: next}]};
    onUpdate(updated); setAddTask(false); setNewTask({name:"",icon:"🔧",freqDays:90});
  }
  function deleteTask(id) { onUpdate({...client, tasks: client.tasks.filter(t=>t.id!==id)}); }
  function saveNewLink() {
    if(!newLink.name||!newLink.url) return;
    onUpdate({...client, links:[...client.links, {id:Date.now(),...newLink}]});
    setAddLink(false); setNewLink({name:"",url:"",note:""});
  }
  function deleteLink(id) { onUpdate({...client, links: client.links.filter(l=>l.id!==id)}); }
  function saveNewPaint() {
    if(!newPaint.label) return;
    const hi = {...client, homeInfo:{...client.homeInfo, paints:[...client.homeInfo.paints, newPaint]}};
    onUpdate(hi); setAddPaint(false); setNewPaint({label:"",value:"",hex:"#cccccc"});
  }
  function saveNewEquip() {
    if(!newEquip.label) return;
    const hi = {...client, homeInfo:{...client.homeInfo, equipment:[...client.homeInfo.equipment, newEquip]}};
    onUpdate(hi); setAddEquip(false); setNewEquip({label:"",value:""});
  }

  const TABS = ["tasks","links","homeinfo","settings"];
  const TAB_LABELS = { tasks:"Maintenance Tasks", links:"Reorder Links", homeinfo:"Home Info", settings:"Settings" };

  return (
    <div className="fade-in" style={{flex:1,overflowY:"auto"}}>
      {/* Header */}
      <div style={{background:B.navy,padding:"22px 24px 16px",color:B.white}}>
        <div style={{display:"flex",alignItems:"center",gap:14,marginBottom:14}}>
          <Avatar name={client.name} idx={idx} size={46} />
          <div style={{flex:1}}>
            <div style={{fontSize:18,fontWeight:700}}>{client.name}</div>
            <div style={{fontSize:12,opacity:0.7,marginTop:2}}>{client.address}</div>
            <div style={{fontSize:12,opacity:0.7}}>{client.phone}</div>
          </div>
          <Badge label={st.label} color={st.color} bg={st.bg} />
          <Btn small style={{background:"rgba(255,255,255,0.15)",color:B.white,border:"1px solid rgba(255,255,255,0.3)"}}>💬 Send Text</Btn>
          <Btn small style={{background:B.tan,color:B.white,border:"none"}} onClick={()=>setPage("client-portal")}>👁 Client View</Btn>
        </div>
        {/* Stats row */}
        <div style={{display:"flex",gap:10}}>
          {[
            { label:"Total tasks",   value: client.tasks.length },
            { label:"Overdue",       value: client.tasks.filter(t=>daysUntil(t.nextDue)<0).length, warn:true },
            { label:"Due this week", value: client.tasks.filter(t=>{const d=daysUntil(t.nextDue);return d>=0&&d<=7;}).length },
            { label:"Reorder links", value: client.links.length },
          ].map(s=>(
            <div key={s.label} style={{background:"rgba(255,255,255,0.1)",borderRadius:8,padding:"8px 14px",minWidth:90,textAlign:"center"}}>
              <div style={{fontSize:20,fontWeight:700,color: s.warn&&s.value>0?"#FAC775":B.white}}>{s.value}</div>
              <div style={{fontSize:10,opacity:0.7,marginTop:2}}>{s.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Tabs */}
      <div style={{display:"flex",background:B.bgCard,borderBottom:`1px solid ${B.border}`}}>
        {TABS.map(t=>(
          <div key={t} className="tab-hover" onClick={()=>setTab(t)} style={{
            padding:"11px 20px", fontSize:13, cursor:"pointer", transition:"all 0.15s",
            color: tab===t ? B.navy : B.khaki, fontWeight: tab===t ? 700 : 400,
            borderBottom: tab===t ? `2.5px solid ${B.navy}` : "2.5px solid transparent",
          }}>{TAB_LABELS[t]}</div>
        ))}
      </div>

      <div style={{padding:24}}>
        {/* TASKS TAB */}
        {tab==="tasks" && (
          <div className="slide-in">
            <Card style={{padding:0,overflow:"hidden"}}>
              <div style={{padding:"12px 18px",background:B.bg,borderBottom:`1px solid ${B.border}`,display:"flex",justifyContent:"space-between",alignItems:"center"}}>
                <div style={{fontSize:11,fontWeight:700,color:B.khaki,textTransform:"uppercase",letterSpacing:"0.06em"}}>Scheduled Tasks</div>
                <Btn small primary onClick={()=>setAddTask(true)}>＋ Add Task</Btn>
              </div>
              {client.tasks.map((t,i)=>{
                const st = statusOf(t);
                const pct = Math.min(100, Math.round(((t.freqDays - daysUntil(t.nextDue)) / t.freqDays)*100));
                return (
                  <div key={t.id} style={{display:"flex",alignItems:"center",gap:12,padding:"12px 18px",borderBottom: i<client.tasks.length-1?`1px solid ${B.border}`:"none"}}>
                    <div style={{width:36,height:36,borderRadius:8,background:st.bg,display:"flex",alignItems:"center",justifyContent:"center",fontSize:18,flexShrink:0}}>{t.icon}</div>
                    <div style={{flex:1}}>
                      <div style={{fontSize:13,fontWeight:600,marginBottom:4}}>{t.name}</div>
                      <div style={{height:4,background:B.border,borderRadius:2,overflow:"hidden",width:"100%"}}>
                        <div style={{height:"100%",width:`${Math.max(0,pct)}%`,background:st.kind==="danger"?"#E24B4A":st.kind==="warn"?B.sage:B.navy,borderRadius:2,transition:"width 0.5s"}}/>
                      </div>
                      <div style={{display:"flex",justifyContent:"space-between",marginTop:3}}>
                        <span style={{fontSize:10,color:B.khaki}}>Every {t.freqDays} days · Next: {fmtDate(t.nextDue)}</span>
                        <span style={{fontSize:10,color:B.khaki}}>{pct}%</span>
                      </div>
                    </div>
                    <Badge label={st.label} color={st.color} bg={st.bg} small />
                    <button className="close-btn" onClick={()=>deleteTask(t.id)} style={{background:"transparent",border:"none",cursor:"pointer",color:B.khaki,fontSize:16,width:28,height:28,borderRadius:6,display:"flex",alignItems:"center",justifyContent:"center"}}>×</button>
                  </div>
                );
              })}
            </Card>
            {addTask && (
              <Card style={{marginTop:16}}>
                <SectionTitle>New Task</SectionTitle>
                <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12}}>
                  <Input label="Task name" required value={newTask.name} onChange={v=>setNewTask({...newTask,name:v})} placeholder="e.g. HVAC filter replacement" />
                  <Input label="Icon (emoji)" value={newTask.icon} onChange={v=>setNewTask({...newTask,icon:v})} placeholder="🔧" />
                </div>
                <Select label="Frequency" value={String(newTask.freqDays)} onChange={v=>setNewTask({...newTask,freqDays:Number(v)})}
                  options={[{value:"30",label:"Monthly (30 days)"},{value:"60",label:"Every 2 months"},{value:"90",label:"Quarterly (90 days)"},{value:"180",label:"Semi-annual (180 days)"},{value:"365",label:"Annual (365 days)"}]} />
                <div style={{display:"flex",gap:8,justifyContent:"flex-end",marginTop:4}}>
                  <Btn onClick={()=>setAddTask(false)}>Cancel</Btn>
                  <Btn primary onClick={saveNewTask}>Save Task</Btn>
                </div>
              </Card>
            )}
          </div>
        )}

        {/* LINKS TAB */}
        {tab==="links" && (
          <div className="slide-in">
            <Card style={{padding:0,overflow:"hidden"}}>
              <div style={{padding:"12px 18px",background:B.bg,borderBottom:`1px solid ${B.border}`,display:"flex",justifyContent:"space-between",alignItems:"center"}}>
                <div style={{fontSize:11,fontWeight:700,color:B.khaki,textTransform:"uppercase",letterSpacing:"0.06em"}}>Reorder Links</div>
                <Btn small primary onClick={()=>setAddLink(true)}>＋ Add Link</Btn>
              </div>
              {client.links.map((l,i)=>(
                <div key={l.id} style={{display:"flex",alignItems:"center",gap:12,padding:"11px 18px",borderBottom: i<client.links.length-1?`1px solid ${B.border}`:"none"}}>
                  <div style={{width:32,height:32,borderRadius:8,background:"#E8EEF6",display:"flex",alignItems:"center",justifyContent:"center",color:B.navy,fontSize:15,flexShrink:0}}>🔗</div>
                  <div style={{flex:1}}>
                    <div style={{fontSize:13,fontWeight:500}}>{l.name}</div>
                    {l.note && <div style={{fontSize:11,color:B.khaki}}>{l.note}</div>}
                  </div>
                  <a href={l.url} target="_blank" rel="noreferrer" style={{fontSize:12,color:B.navy,fontWeight:600,textDecoration:"none"}}>↗ Open</a>
                  <button className="close-btn" onClick={()=>deleteLink(l.id)} style={{background:"transparent",border:"none",cursor:"pointer",color:B.khaki,fontSize:16,width:28,height:28,borderRadius:6,display:"flex",alignItems:"center",justifyContent:"center"}}>×</button>
                </div>
              ))}
              {client.links.length===0 && <div style={{padding:"18px",fontSize:13,color:B.khaki,textAlign:"center"}}>No links added yet.</div>}
            </Card>
            {addLink && (
              <Card style={{marginTop:16}}>
                <SectionTitle>New Reorder Link</SectionTitle>
                <Input label="Product name" required value={newLink.name} onChange={v=>setNewLink({...newLink,name:v})} placeholder="e.g. HVAC filter 20×25×1 (6-pack)" />
                <Input label="URL" required value={newLink.url} onChange={v=>setNewLink({...newLink,url:v})} placeholder="https://amazon.com/..." />
                <Input label="Note (optional)" value={newLink.note} onChange={v=>setNewLink({...newLink,note:v})} placeholder="e.g. Fits Carrier unit" />
                <div style={{display:"flex",gap:8,justifyContent:"flex-end",marginTop:4}}>
                  <Btn onClick={()=>setAddLink(false)}>Cancel</Btn>
                  <Btn primary onClick={saveNewLink}>Save Link</Btn>
                </div>
              </Card>
            )}
          </div>
        )}

        {/* HOME INFO TAB */}
        {tab==="homeinfo" && (
          <div className="slide-in" style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:16}}>
            <Card>
              <SectionTitle>🎨 Paint Colors" action={<Btn small primary onClick={()=>setAddPaint(true)}>＋ Add</Btn>} />
              {client.homeInfo.paints.map((p,i)=>(
                <div key={i} style={{display:"flex",alignItems:"center",gap:10,padding:"8px 0",borderBottom:`1px solid ${B.border}`}}>
                  <div style={{width:28,height:28,borderRadius:6,background:p.hex,border:`1px solid ${B.border}`,flexShrink:0}}/>
                  <div>
                    <div style={{fontSize:12,fontWeight:600}}>{p.label}</div>
                    <div style={{fontSize:11,color:B.khaki}}>{p.value}</div>
                  </div>
                </div>
              ))}
              {client.homeInfo.paints.length===0 && <div style={{fontSize:13,color:B.khaki}}>No paint colors added.</div>}
              {addPaint && (
                <div style={{marginTop:12,paddingTop:12,borderTop:`1px solid ${B.border}`}}>
                  <Input label="Room/area" value={newPaint.label} onChange={v=>setNewPaint({...newPaint,label:v})} placeholder="Living room" />
                  <Input label="Color name" value={newPaint.value} onChange={v=>setNewPaint({...newPaint,value:v})} placeholder="SW 7015 Repose Gray" />
                  <div style={{marginBottom:14}}>
                    <label style={{display:"block",fontSize:12,fontWeight:600,color:B.khaki,marginBottom:5,textTransform:"uppercase",letterSpacing:"0.05em"}}>Hex</label>
                    <input type="color" value={newPaint.hex} onChange={e=>setNewPaint({...newPaint,hex:e.target.value})} style={{width:48,height:36,border:`1px solid ${B.border}`,borderRadius:8,cursor:"pointer"}}/>
                  </div>
                  <div style={{display:"flex",gap:8,justifyContent:"flex-end"}}>
                    <Btn small onClick={()=>setAddPaint(false)}>Cancel</Btn>
                    <Btn small primary onClick={saveNewPaint}>Save</Btn>
                  </div>
                </div>
              )}
            </Card>
            <div style={{display:"flex",flexDirection:"column",gap:16}}>
              <Card>
                <SectionTitle>🔧 Equipment" action={<Btn small primary onClick={()=>setAddEquip(true)}>＋ Add</Btn>} />
                {client.homeInfo.equipment.map((e,i)=>(
                  <div key={i} style={{display:"flex",justifyContent:"space-between",padding:"7px 0",borderBottom:`1px solid ${B.border}`,fontSize:13}}>
                    <span style={{color:B.khaki,fontSize:12}}>{e.label}</span>
                    <span style={{fontWeight:500,textAlign:"right",maxWidth:"60%"}}>{e.value}</span>
                  </div>
                ))}
                {addEquip && (
                  <div style={{marginTop:12,paddingTop:12,borderTop:`1px solid ${B.border}`}}>
                    <Input label="Item" value={newEquip.label} onChange={v=>setNewEquip({...newEquip,label:v})} placeholder="HVAC, Roof year…" />
                    <Input label="Value" value={newEquip.value} onChange={v=>setNewEquip({...newEquip,value:v})} placeholder="Carrier 24ACC636A003" />
                    <div style={{display:"flex",gap:8,justifyContent:"flex-end"}}>
                      <Btn small onClick={()=>setAddEquip(false)}>Cancel</Btn>
                      <Btn small primary onClick={saveNewEquip}>Save</Btn>
                    </div>
                  </div>
                )}
              </Card>
              <Card>
                <SectionTitle>📝 Notes</SectionTitle>
                <textarea defaultValue={client.homeInfo.notes} rows={4}
                  onChange={e=>onUpdate({...client,homeInfo:{...client.homeInfo,notes:e.target.value}})}
                  placeholder="Access codes, special instructions…"
                  style={{width:"100%",padding:"9px 12px",border:`1.5px solid ${B.border}`,borderRadius:8,fontSize:13,resize:"vertical",background:B.white,color:B.charcoal}}
                />
              </Card>
            </div>
          </div>
        )}

        {/* SETTINGS TAB */}
        {tab==="settings" && (
          <div className="slide-in" style={{maxWidth:500}}>
            <Card>
              <SectionTitle>⚙️ Client Settings</SectionTitle>
              <Input label="Full name" value={client.name} onChange={v=>onUpdate({...client,name:v})} />
              <Input label="Address" value={client.address} onChange={v=>onUpdate({...client,address:v})} />
              <Input label="Phone number" value={client.phone} onChange={v=>onUpdate({...client,phone:v})} placeholder="(417) 555-0000" />
              <Input label="Portal code (unique URL slug)" value={client.portalCode} onChange={v=>onUpdate({...client,portalCode:v})} placeholder="miller-james" />
              <Select label="Text reminder window" value={String(client.textRemindDays)}
                onChange={v=>onUpdate({...client,textRemindDays:Number(v)})}
                options={[{value:"1",label:"1 day before"},{value:"3",label:"3 days before"},{value:"5",label:"5 days before"},{value:"7",label:"7 days before"},{value:"14",label:"14 days before"}]}
              />
              <div style={{marginTop:8,padding:"10px 14px",background:"#E8EEF6",borderRadius:8,fontSize:12,color:B.navy}}>
                <strong>Client portal link:</strong><br/>
                <span style={{color:B.tan}}>mcd-homecare.com/portal/<strong>{client.portalCode}</strong></span>
              </div>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
}

// ─── Add Client Form ──────────────────────────────────────────────────────────
function AddClient({ onSave, onCancel }) {
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({ name:"", address:"", phone:"", portalCode:"", textRemindDays:3 });
  const [tasks, setTasks]   = useState([]);
  const [links, setLinks]   = useState([]);
  const [paints, setPaints] = useState([]);
  const [equip, setEquip]   = useState([]);
  const [notes, setNotes]   = useState("");
  const [newTask, setNewTask] = useState({name:"",icon:"🔧",freqDays:90});
  const [newLink, setNewLink] = useState({name:"",url:"",note:""});
  const [newPaint, setNewPaint] = useState({label:"",value:"",hex:"#cccccc"});
  const [newEquip, setNewEquip] = useState({label:"",value:""});

  function f(key,val){ setForm(p=>({...p,[key]:val})); }

  function autoCode(name){ return name.toLowerCase().replace(/[^a-z0-9\s]/g,"").replace(/\s+/g,"-"); }

  function addTask(){
    if(!newTask.name) return;
    setTasks(p=>[...p,{id:Date.now(),...newTask,lastDone:daysAgo(0),nextDue:daysFromNow(newTask.freqDays)}]);
    setNewTask({name:"",icon:"🔧",freqDays:90});
  }
  function addLink(){
    if(!newLink.name||!newLink.url) return;
    setLinks(p=>[...p,{id:Date.now(),...newLink}]);
    setNewLink({name:"",url:"",note:""});
  }
  function addPaint(){
    if(!newPaint.label) return;
    setPaints(p=>[...p,newPaint]);
    setNewPaint({label:"",value:"",hex:"#cccccc"});
  }
  function addEquip(){
    if(!newEquip.label) return;
    setEquip(p=>[...p,newEquip]);
    setNewEquip({label:"",value:""});
  }

  function save(){
    if(!form.name) return;
    onSave({
      id: Date.now(), ...form,
      portalCode: form.portalCode || autoCode(form.name),
      tasks, links,
      homeInfo:{ paints, equipment:equip, notes }
    });
  }

  const STEPS = ["Basic Info","Maintenance Schedule","Reorder Links","Home Info","Review"];

  return (
    <div className="fade-in" style={{flex:1,overflowY:"auto"}}>
      <TopBar title="Add New Client" subtitle="Set up a new client portal">
        <Btn onClick={onCancel}>✕ Cancel</Btn>
      </TopBar>
      {/* Step indicators */}
      <div style={{background:B.bgCard,borderBottom:`1px solid ${B.border}`,padding:"12px 24px",display:"flex",gap:0}}>
        {STEPS.map((s,i)=>(
          <div key={s} style={{display:"flex",alignItems:"center",gap:0}}>
            <div onClick={()=>i<step&&setStep(i+1)} style={{display:"flex",alignItems:"center",gap:7,cursor:i<step?"pointer":"default"}}>
              <div style={{
                width:26,height:26,borderRadius:"50%",display:"flex",alignItems:"center",justifyContent:"center",fontSize:12,fontWeight:700,transition:"all 0.2s",
                background: step>i+1?"#3B6D11":step===i+1?B.navy:B.border,
                color: step>=i+1?B.white:B.khaki,
              }}>{step>i+1?"✓":i+1}</div>
              <span style={{fontSize:12,fontWeight: step===i+1?700:400, color: step===i+1?B.navy:B.khaki}}>{s}</span>
            </div>
            {i<STEPS.length-1 && <div style={{width:28,height:1,background:B.border,margin:"0 8px"}}/>}
          </div>
        ))}
      </div>
      <div style={{padding:24,maxWidth:680}}>
        {/* Step 1 */}
        {step===1 && (
          <Card className="slide-in">
            <SectionTitle>👤 Basic Information</SectionTitle>
            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12}}>
              <Input label="Client name" required value={form.name} onChange={v=>{f("name",v);if(!form.portalCode)f("portalCode",autoCode(v));}} placeholder="Last, First" />
              <Input label="Phone number" required value={form.phone} onChange={v=>f("phone",v)} placeholder="(417) 555-0000" type="tel" />
            </div>
            <Input label="Address" required value={form.address} onChange={v=>f("address",v)} placeholder="412 Oakwood Drive, Springfield MO" />
            <Input label="Portal URL code" value={form.portalCode} onChange={v=>f("portalCode",v)} placeholder="auto-generated from name" />
            <Select label="Text reminder — days before due" value={String(form.textRemindDays)} onChange={v=>f("textRemindDays",Number(v))}
              options={[{value:"1",label:"1 day before"},{value:"3",label:"3 days before"},{value:"5",label:"5 days before"},{value:"7",label:"7 days before"},{value:"14",label:"14 days before"}]} />
            {form.portalCode && <div style={{padding:"10px 14px",background:"#E8EEF6",borderRadius:8,fontSize:12,color:B.navy}}>Portal link: <strong>mcd-homecare.com/portal/{form.portalCode || autoCode(form.name)}</strong></div>}
            <div style={{display:"flex",justifyContent:"flex-end",marginTop:16}}>
              <Btn primary onClick={()=>form.name&&form.phone?setStep(2):null} disabled={!form.name||!form.phone}>Next →</Btn>
            </div>
          </Card>
        )}

        {/* Step 2 */}
        {step===2 && (
          <Card className="slide-in">
            <SectionTitle>📅 Maintenance Schedule</SectionTitle>
            {tasks.length>0 && (
              <div style={{marginBottom:16}}>
                {tasks.map((t,i)=>(
                  <div key={t.id} style={{display:"flex",alignItems:"center",gap:10,padding:"8px 12px",background:B.bg,borderRadius:8,marginBottom:6}}>
                    <span style={{fontSize:18}}>{t.icon}</span>
                    <div style={{flex:1}}>
                      <div style={{fontSize:13,fontWeight:500}}>{t.name}</div>
                      <div style={{fontSize:11,color:B.khaki}}>Every {t.freqDays} days · First due {fmtDate(t.nextDue)}</div>
                    </div>
                    <button onClick={()=>setTasks(p=>p.filter((_,j)=>j!==i))} style={{background:"transparent",border:"none",cursor:"pointer",color:B.khaki,fontSize:16}}>×</button>
                  </div>
                ))}
              </div>
            )}
            <div style={{background:B.bg,borderRadius:10,padding:"14px 16px",border:`1px dashed ${B.border}`}}>
              <div style={{fontSize:12,fontWeight:700,color:B.khaki,marginBottom:10,textTransform:"uppercase",letterSpacing:"0.05em"}}>Add a task</div>
              <div style={{display:"grid",gridTemplateColumns:"2fr 1fr 1fr",gap:10,alignItems:"end"}}>
                <Input label="Task name" value={newTask.name} onChange={v=>setNewTask({...newTask,name:v})} placeholder="HVAC filter replacement" />
                <Input label="Icon" value={newTask.icon} onChange={v=>setNewTask({...newTask,icon:v})} placeholder="❄️" />
                <Select label="Frequency" value={String(newTask.freqDays)} onChange={v=>setNewTask({...newTask,freqDays:Number(v)})}
                  options={[{value:"30",label:"Monthly"},{value:"60",label:"Every 2 mo"},{value:"90",label:"Quarterly"},{value:"180",label:"Semi-annual"},{value:"365",label:"Annual"}]} />
              </div>
              <Btn small primary onClick={addTask}>＋ Add Task</Btn>
            </div>
            <div style={{display:"flex",justifyContent:"space-between",marginTop:16}}>
              <Btn onClick={()=>setStep(1)}>← Back</Btn>
              <Btn primary onClick={()=>setStep(3)}>Next →</Btn>
            </div>
          </Card>
        )}

        {/* Step 3 */}
        {step===3 && (
          <Card className="slide-in">
            <SectionTitle>🔗 Reorder Links</SectionTitle>
            {links.map((l,i)=>(
              <div key={l.id} style={{display:"flex",alignItems:"center",gap:10,padding:"8px 12px",background:B.bg,borderRadius:8,marginBottom:6}}>
                <span style={{fontSize:18}}>🔗</span>
                <div style={{flex:1}}>
                  <div style={{fontSize:13,fontWeight:500}}>{l.name}</div>
                  {l.note && <div style={{fontSize:11,color:B.khaki}}>{l.note}</div>}
                </div>
                <a href={l.url} style={{fontSize:11,color:B.navy}}>↗ {l.url.replace("https://","").split("/")[0]}</a>
                <button onClick={()=>setLinks(p=>p.filter((_,j)=>j!==i))} style={{background:"transparent",border:"none",cursor:"pointer",color:B.khaki,fontSize:16}}>×</button>
              </div>
            ))}
            <div style={{background:B.bg,borderRadius:10,padding:"14px 16px",border:`1px dashed ${B.border}`}}>
              <div style={{fontSize:12,fontWeight:700,color:B.khaki,marginBottom:10,textTransform:"uppercase",letterSpacing:"0.05em"}}>Add a link</div>
              <Input label="Product name" value={newLink.name} onChange={v=>setNewLink({...newLink,name:v})} placeholder="HVAC filter — 20×25×1 (6-pack)" />
              <Input label="URL" value={newLink.url} onChange={v=>setNewLink({...newLink,url:v})} placeholder="https://amazon.com/..." />
              <Input label="Note (optional)" value={newLink.note} onChange={v=>setNewLink({...newLink,note:v})} placeholder="Fits Carrier unit" />
              <Btn small primary onClick={addLink}>＋ Add Link</Btn>
            </div>
            <div style={{display:"flex",justifyContent:"space-between",marginTop:16}}>
              <Btn onClick={()=>setStep(2)}>← Back</Btn>
              <Btn primary onClick={()=>setStep(4)}>Next →</Btn>
            </div>
          </Card>
        )}

        {/* Step 4 */}
        {step===4 && (
          <Card className="slide-in">
            <SectionTitle>🏠 Home Information</SectionTitle>
            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:16,marginBottom:16}}>
              <div>
                <div style={{fontSize:12,fontWeight:700,color:B.khaki,textTransform:"uppercase",letterSpacing:"0.05em",marginBottom:8}}>Paint Colors</div>
                {paints.map((p,i)=>(
                  <div key={i} style={{display:"flex",alignItems:"center",gap:8,padding:"6px 0",borderBottom:`1px solid ${B.border}`}}>
                    <div style={{width:20,height:20,borderRadius:4,background:p.hex,border:`1px solid ${B.border}`}}/>
                    <div style={{flex:1,fontSize:12}}><strong>{p.label}</strong> · {p.value}</div>
                    <button onClick={()=>setPaints(pp=>pp.filter((_,j)=>j!==i))} style={{background:"transparent",border:"none",cursor:"pointer",color:B.khaki}}>×</button>
                  </div>
                ))}
                <div style={{background:B.bg,borderRadius:8,padding:12,marginTop:8,border:`1px dashed ${B.border}`}}>
                  <Input label="Area" value={newPaint.label} onChange={v=>setNewPaint({...newPaint,label:v})} placeholder="Living room" />
                  <Input label="Color name" value={newPaint.value} onChange={v=>setNewPaint({...newPaint,value:v})} placeholder="SW 7015 Repose Gray" />
                  <div style={{marginBottom:10}}>
                    <label style={{display:"block",fontSize:12,fontWeight:600,color:B.khaki,marginBottom:5,textTransform:"uppercase",letterSpacing:"0.05em"}}>Hex</label>
                    <input type="color" value={newPaint.hex} onChange={e=>setNewPaint({...newPaint,hex:e.target.value})} style={{width:48,height:32,border:`1px solid ${B.border}`,borderRadius:6,cursor:"pointer"}}/>
                  </div>
                  <Btn small primary onClick={addPaint}>＋ Add Color</Btn>
                </div>
              </div>
              <div>
                <div style={{fontSize:12,fontWeight:700,color:B.khaki,textTransform:"uppercase",letterSpacing:"0.05em",marginBottom:8}}>Equipment</div>
                {equip.map((e,i)=>(
                  <div key={i} style={{display:"flex",justifyContent:"space-between",padding:"6px 0",borderBottom:`1px solid ${B.border}`,fontSize:12}}>
                    <span style={{color:B.khaki}}>{e.label}</span><span style={{fontWeight:500}}>{e.value}</span>
                  </div>
                ))}
                <div style={{background:B.bg,borderRadius:8,padding:12,marginTop:8,border:`1px dashed ${B.border}`}}>
                  <Input label="Item" value={newEquip.label} onChange={v=>setNewEquip({...newEquip,label:v})} placeholder="HVAC" />
                  <Input label="Details" value={newEquip.value} onChange={v=>setNewEquip({...newEquip,value:v})} placeholder="Carrier 24ACC636A003" />
                  <Btn small primary onClick={addEquip}>＋ Add Equipment</Btn>
                </div>
              </div>
            </div>
            <div>
              <label style={{display:"block",fontSize:12,fontWeight:600,color:B.khaki,marginBottom:5,textTransform:"uppercase",letterSpacing:"0.05em"}}>Notes</label>
              <textarea value={notes} onChange={e=>setNotes(e.target.value)} rows={3} placeholder="Access codes, gate info, special instructions…"
                style={{width:"100%",padding:"9px 12px",border:`1.5px solid ${B.border}`,borderRadius:8,fontSize:13,resize:"vertical",background:B.white,color:B.charcoal}}/>
            </div>
            <div style={{display:"flex",justifyContent:"space-between",marginTop:16}}>
              <Btn onClick={()=>setStep(3)}>← Back</Btn>
              <Btn primary onClick={()=>setStep(5)}>Review →</Btn>
            </div>
          </Card>
        )}

        {/* Step 5 — Review */}
        {step===5 && (
          <div className="slide-in">
            <Card style={{marginBottom:16}}>
              <SectionTitle>✅ Review & Save</SectionTitle>
              <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:8,marginBottom:12}}>
                {[["Name",form.name],["Phone",form.phone],["Address",form.address],["Portal code",form.portalCode||autoCode(form.name)],["Text reminder",`${form.textRemindDays} days before`]].map(([k,v])=>(
                  <div key={k} style={{padding:"8px 12px",background:B.bg,borderRadius:8}}>
                    <div style={{fontSize:10,color:B.khaki,fontWeight:700,textTransform:"uppercase",letterSpacing:"0.05em"}}>{k}</div>
                    <div style={{fontSize:13,fontWeight:500,marginTop:2}}>{v}</div>
                  </div>
                ))}
              </div>
              <div style={{display:"flex",gap:10,flexWrap:"wrap",marginBottom:4}}>
                <div style={{padding:"6px 12px",background:"#E8EEF6",borderRadius:8,fontSize:12,color:B.navy,fontWeight:600}}>{tasks.length} tasks</div>
                <div style={{padding:"6px 12px",background:"#E8EEF6",borderRadius:8,fontSize:12,color:B.navy,fontWeight:600}}>{links.length} reorder links</div>
                <div style={{padding:"6px 12px",background:"#E8EEF6",borderRadius:8,fontSize:12,color:B.navy,fontWeight:600}}>{paints.length} paint colors</div>
                <div style={{padding:"6px 12px",background:"#E8EEF6",borderRadius:8,fontSize:12,color:B.navy,fontWeight:600}}>{equip.length} equipment items</div>
              </div>
            </Card>
            <div style={{display:"flex",justifyContent:"space-between"}}>
              <Btn onClick={()=>setStep(4)}>← Back</Btn>
              <Btn primary style={{padding:"11px 28px",fontSize:14}} onClick={save}>🎉 Save Client</Btn>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// ─── Client Portal (what the client sees) ────────────────────────────────────
function ClientPortal({ client, onBack }) {
  const [tab, setTab] = useState("tasks");
  const upcoming = [...client.tasks].sort((a,b)=>new Date(a.nextDue)-new Date(b.nextDue));
  const nextTask  = upcoming[0];

  return (
    <div style={{flex:1,overflowY:"auto",background:B.bg}}>
      {/* Hero */}
      <div style={{background:B.navy,padding:"0 0 0 0",position:"relative",overflow:"hidden"}}>
        <div style={{position:"absolute",top:-40,right:-40,width:180,height:180,borderRadius:"50%",background:"rgba(178,169,139,0.12)"}}/>
        <div style={{position:"absolute",bottom:-30,left:"40%",width:120,height:120,borderRadius:"50%",background:"rgba(192,221,134,0.08)"}}/>
        <div style={{padding:"18px 20px 0",position:"relative"}}>
          <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:14}}>
            <div>
              <div style={{fontSize:11,color:B.tan,fontWeight:700,textTransform:"uppercase",letterSpacing:"0.08em",marginBottom:4}}>MC&D Home Care Portal</div>
              <div style={{fontSize:20,fontWeight:700,color:B.white,fontFamily:"'Playfair Display', serif",fontStyle:"italic"}}>Hi, {client.name.split(",")[1]?.trim() || client.name} 👋</div>
              <div style={{fontSize:12,color:"rgba(255,255,255,0.6)",marginTop:3}}>{client.address}</div>
            </div>
            <Btn small onClick={onBack} style={{background:"rgba(255,255,255,0.12)",color:B.white,border:"1px solid rgba(255,255,255,0.2)"}}>← Admin</Btn>
          </div>
          {nextTask && (
            <div style={{display:"flex",gap:10,paddingBottom:18}}>
              <div style={{background:"rgba(255,255,255,0.1)",borderRadius:10,padding:"10px 16px",flex:1}}>
                <div style={{fontSize:10,color:"rgba(255,255,255,0.6)",marginBottom:3,textTransform:"uppercase",letterSpacing:"0.06em"}}>Next task</div>
                <div style={{fontSize:13,fontWeight:600,color:B.white}}>{nextTask.icon} {nextTask.name}</div>
                <div style={{fontSize:11,color:B.tan,marginTop:2}}>{fmtDate(nextTask.nextDue)}</div>
              </div>
              <div style={{background:"rgba(255,255,255,0.1)",borderRadius:10,padding:"10px 16px",flex:1}}>
                <div style={{fontSize:10,color:"rgba(255,255,255,0.6)",marginBottom:3,textTransform:"uppercase",letterSpacing:"0.06em"}}>This month</div>
                <div style={{fontSize:22,fontWeight:700,color:B.white}}>{client.tasks.filter(t=>daysUntil(t.nextDue)>=0&&daysUntil(t.nextDue)<=30).length}</div>
                <div style={{fontSize:11,color:B.tan,marginTop:2}}>tasks due</div>
              </div>
              <div style={{background:"rgba(255,255,255,0.1)",borderRadius:10,padding:"10px 16px",flex:1}}>
                <div style={{fontSize:10,color:"rgba(255,255,255,0.6)",marginBottom:3,textTransform:"uppercase",letterSpacing:"0.06em"}}>Reminders</div>
                <div style={{fontSize:13,fontWeight:600,color:B.white}}>📱 Text alerts</div>
                <div style={{fontSize:11,color:B.tan,marginTop:2}}>{client.textRemindDays} days before due</div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Tabs */}
      <div style={{display:"flex",background:B.bgCard,borderBottom:`1px solid ${B.border}`}}>
        {[{id:"tasks",label:"📋 My Tasks"},{id:"reorder",label:"🔗 Reorder"},{id:"homeinfo",label:"🏠 Home Info"}].map(t=>(
          <div key={t.id} className="tab-hover" onClick={()=>setTab(t.id)} style={{
            flex:1, textAlign:"center", padding:"11px 8px", fontSize:13, cursor:"pointer",
            color: tab===t.id ? B.navy : B.khaki, fontWeight: tab===t.id ? 700 : 400,
            borderBottom: tab===t.id ? `2.5px solid ${B.navy}` : "2.5px solid transparent",
          }}>{t.label}</div>
        ))}
      </div>

      <div style={{padding:16}}>
        {tab==="tasks" && (
          <div className="slide-in">
            <div style={{fontSize:12,color:B.khaki,marginBottom:10}}>You'll receive a text reminder {client.textRemindDays} days before each task is due.</div>
            <Card style={{padding:0,overflow:"hidden"}}>
              {upcoming.map((t,i)=>{
                const st = statusOf(t);
                const pct = Math.max(0,Math.min(100,Math.round(((t.freqDays-daysUntil(t.nextDue))/t.freqDays)*100)));
                return (
                  <div key={t.id} style={{padding:"12px 16px",borderBottom: i<upcoming.length-1?`1px solid ${B.border}`:"none"}}>
                    <div style={{display:"flex",alignItems:"center",gap:12}}>
                      <div style={{width:38,height:38,borderRadius:10,background:st.bg,display:"flex",alignItems:"center",justifyContent:"center",fontSize:20,flexShrink:0}}>{t.icon}</div>
                      <div style={{flex:1}}>
                        <div style={{fontSize:14,fontWeight:600}}>{t.name}</div>
                        <div style={{fontSize:11,color:B.khaki,marginTop:1}}>Due {fmtDate(t.nextDue)} · Every {t.freqDays} days</div>
                        <div style={{height:3,background:B.border,borderRadius:2,marginTop:5,overflow:"hidden"}}>
                          <div style={{height:"100%",width:`${pct}%`,background:st.kind==="danger"?"#E24B4A":st.kind==="warn"?B.sage:B.navy,borderRadius:2}}/>
                        </div>
                      </div>
                      <Badge label={st.label} color={st.color} bg={st.bg} small />
                    </div>
                  </div>
                );
              })}
            </Card>
          </div>
        )}
        {tab==="reorder" && (
          <div className="slide-in">
            <div style={{fontSize:12,color:B.khaki,marginBottom:10}}>Quick links to reorder supplies specific to your home.</div>
            <Card style={{padding:0,overflow:"hidden"}}>
              {client.links.map((l,i)=>(
                <div key={l.id} style={{display:"flex",alignItems:"center",gap:12,padding:"12px 16px",borderBottom: i<client.links.length-1?`1px solid ${B.border}`:"none"}}>
                  <div style={{width:36,height:36,borderRadius:10,background:"#E8EEF6",display:"flex",alignItems:"center",justifyContent:"center",fontSize:18,flexShrink:0}}>🔗</div>
                  <div style={{flex:1}}>
                    <div style={{fontSize:13,fontWeight:600}}>{l.name}</div>
                    {l.note && <div style={{fontSize:11,color:B.khaki}}>{l.note}</div>}
                  </div>
                  <a href={l.url} target="_blank" rel="noreferrer"
                    style={{display:"flex",alignItems:"center",gap:5,padding:"7px 14px",background:B.navy,color:B.white,borderRadius:8,fontSize:12,fontWeight:600,textDecoration:"none"}}>
                    Order ↗
                  </a>
                </div>
              ))}
              {client.links.length===0 && <div style={{padding:18,fontSize:13,color:B.khaki,textAlign:"center"}}>No reorder links added yet.</div>}
            </Card>
          </div>
        )}
        {tab==="homeinfo" && (
          <div className="slide-in" style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:14}}>
            <Card>
              <SectionTitle>🎨 Paint Colors</SectionTitle>
              {client.homeInfo.paints.map((p,i)=>(
                <div key={i} style={{display:"flex",alignItems:"center",gap:10,padding:"8px 0",borderBottom:`1px solid ${B.border}`}}>
                  <div style={{width:30,height:30,borderRadius:7,background:p.hex,border:`1px solid ${B.border}`,flexShrink:0}}/>
                  <div>
                    <div style={{fontSize:12,fontWeight:600}}>{p.label}</div>
                    <div style={{fontSize:11,color:B.khaki}}>{p.value}</div>
                  </div>
                </div>
              ))}
              {client.homeInfo.paints.length===0 && <div style={{fontSize:13,color:B.khaki}}>No paint info added.</div>}
            </Card>
            <div style={{display:"flex",flexDirection:"column",gap:14}}>
              <Card>
                <SectionTitle>🔧 Equipment</SectionTitle>
                {client.homeInfo.equipment.map((e,i)=>(
                  <div key={i} style={{display:"flex",justifyContent:"space-between",padding:"7px 0",borderBottom:`1px solid ${B.border}`,fontSize:13}}>
                    <span style={{color:B.khaki,fontSize:12}}>{e.label}</span>
                    <span style={{fontWeight:500}}>{e.value}</span>
                  </div>
                ))}
              </Card>
              {client.homeInfo.notes && (
                <Card>
                  <SectionTitle>📝 Notes</SectionTitle>
                  <div style={{fontSize:13,color:B.charcoal,lineHeight:1.6}}>{client.homeInfo.notes}</div>
                </Card>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Footer */}
      <div style={{padding:"18px 16px",borderTop:`1px solid ${B.border}`,textAlign:"center",background:B.bgCard,marginTop:8}}>
        <div style={{fontSize:12,color:B.khaki}}>Questions? Contact your Mitchell Construction & Design team</div>
        <div style={{fontSize:11,color:B.tan,marginTop:3,fontFamily:"'Playfair Display',serif",fontStyle:"italic"}}>"Building an Elevated Experience"</div>
      </div>
    </div>
  );
}

// ─── App Root ─────────────────────────────────────────────────────────────────
export default function App() {
  const [clients, setClients] = useState(SEED_CLIENTS);
  const [page, setPage]       = useState("dashboard");
  const [activeClient, setActiveClient] = useState(null);

  function updateClient(updated) {
    setClients(prev => prev.map(c => c.id===updated.id ? updated : c));
  }
  function addClient(newC) {
    setClients(prev => [...prev, newC]);
    setActiveClient(newC.id);
    setPage("client-detail");
  }

  const client = clients.find(c => c.id===activeClient);
  const clientIdx = clients.findIndex(c => c.id===activeClient);

  const showSidebar = page !== "client-portal";

  return (
    <div style={{display:"flex", height:"100vh", overflow:"hidden", fontFamily:"'Raleway',sans-serif"}}>
      {showSidebar && (
        <Sidebar page={page} setPage={setPage} clients={clients} activeClient={activeClient} setActiveClient={setActiveClient} />
      )}
      {page==="dashboard"     && <Dashboard clients={clients} setPage={setPage} setActiveClient={setActiveClient} />}
      {page==="clients"       && <AllClients clients={clients} setPage={setPage} setActiveClient={setActiveClient} />}
      {page==="schedule"      && <Schedule clients={clients} />}
      {page==="texts"         && <TextReminders clients={clients} />}
      {page==="add-client"    && <AddClient onSave={addClient} onCancel={()=>setPage("dashboard")} />}
      {page==="client-detail" && client && <ClientDetail client={client} idx={clientIdx} onUpdate={updateClient} setPage={setPage} />}
      {page==="client-portal" && client && <ClientPortal client={client} onBack={()=>setPage("client-detail")} />}
    </div>
  );
}