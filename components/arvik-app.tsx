"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  Archive, ArrowLeft, Bell, BriefcaseBusiness, CalendarDays, ChevronDown,
  ChevronLeft, ChevronRight, CircleHelp, ClipboardCheck, Clock3, FileText,
  FolderKanban, LayoutDashboard, Menu, MoreHorizontal, Plus, Search,
  Settings, SlidersHorizontal, Users, X, Check, AlertTriangle, Building2,
  Download, Upload, RotateCcw, ShieldCheck, Network
} from "lucide-react";
import {
  BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, Tooltip,
  ResponsiveContainer
} from "recharts";

type Client = { id:string; name:string; contact:string; email:string; phone:string; industry:string; manager:string; status:string; created:string };
type Project = { id:string; name:string; clientId:string; manager:string; start:string; end:string; progress:number; priority:string; status:string; milestone:string };
type Task = { id:string; title:string; projectId:string; assignee:string; priority:string; due:string; status:string };
type Team = { id:string; name:string; role:string; department:string; email:string; availability:string };
type Activity = { id:string; type:string; description:string; person:string; projectId:string; clientId:string; status:string; when:string };
type Document = { id:string; name:string; type:string; clientId:string; projectId:string; owner:string; date:string; size:string; status:string };

const seedClients:Client[]=[
  {id:"CLI-001",name:"Pinnacle Advisory",contact:"Maya Chen",email:"maya.chen@example.com",phone:"+1 555 014 210",industry:"Professional Services",manager:"Elena Park",status:"Active",created:"2026-01-14"},
  {id:"CLI-002",name:"Harborline Logistics",contact:"Owen Brooks",email:"owen.brooks@example.com",phone:"+1 555 018 932",industry:"Logistics",manager:"Marcus Lee",status:"Active",created:"2026-02-03"},
  {id:"CLI-003",name:"Meridian Health Group",contact:"Priya Shah",email:"priya.shah@example.com",phone:"+1 555 011 482",industry:"Healthcare",manager:"Elena Park",status:"Active",created:"2026-02-19"},
  {id:"CLI-004",name:"Atlas Food Co.",contact:"Daniel Wright",email:"daniel.wright@example.com",phone:"+1 555 017 335",industry:"Consumer Goods",manager:"Noah Kim",status:"Active",created:"2026-03-08"},
  {id:"CLI-005",name:"Cobalt Technologies",contact:"Sofia Garcia",email:"sofia.garcia@example.com",phone:"+1 555 016 778",industry:"Technology",manager:"Marcus Lee",status:"Prospect",created:"2026-03-22"},
  {id:"CLI-006",name:"Greenfield Property",contact:"Theo Martin",email:"theo.martin@example.com",phone:"+1 555 019 601",industry:"Real Estate",manager:"Ava Reed",status:"Active",created:"2026-04-11"},
  {id:"CLI-007",name:"Luma Education",contact:"Nina Patel",email:"nina.patel@example.com",phone:"+1 555 012 114",industry:"Education",manager:"Noah Kim",status:"On Hold",created:"2026-04-28"},
  {id:"CLI-008",name:"Summit Energy",contact:"Lucas Bennett",email:"lucas.bennett@example.com",phone:"+1 555 015 883",industry:"Energy",manager:"Ava Reed",status:"Active",created:"2026-05-16"}
];
const seedProjects:Project[]=[
  {id:"PRJ-001",name:"Quarterly Operations Review",clientId:"CLI-001",manager:"Elena Park",start:"2026-09-01",end:"2026-12-18",progress:72,priority:"High",status:"Active",milestone:"Executive review"},
  {id:"PRJ-002",name:"Distribution Network Study",clientId:"CLI-002",manager:"Marcus Lee",start:"2026-08-12",end:"2026-11-28",progress:58,priority:"High",status:"At Risk",milestone:"Route model sign-off"},
  {id:"PRJ-003",name:"Patient Workflow Optimization",clientId:"CLI-003",manager:"Elena Park",start:"2026-09-15",end:"2027-02-26",progress:43,priority:"Critical",status:"Active",milestone:"Workflow pilot"},
  {id:"PRJ-004",name:"Retail Market Expansion",clientId:"CLI-004",manager:"Noah Kim",start:"2026-07-20",end:"2026-12-12",progress:85,priority:"Medium",status:"Active",milestone:"Store launch plan"},
  {id:"PRJ-005",name:"Platform Integration Assessment",clientId:"CLI-005",manager:"Marcus Lee",start:"2026-10-03",end:"2027-01-30",progress:26,priority:"High",status:"Planning",milestone:"Technical discovery"},
  {id:"PRJ-006",name:"Portfolio Reporting System",clientId:"CLI-006",manager:"Ava Reed",start:"2026-06-08",end:"2026-10-31",progress:100,priority:"Medium",status:"Completed",milestone:"Delivery accepted"},
  {id:"PRJ-007",name:"Digital Learning Programme",clientId:"CLI-007",manager:"Noah Kim",start:"2026-09-25",end:"2027-03-15",progress:31,priority:"Medium",status:"On Hold",milestone:"Curriculum approval"},
  {id:"PRJ-008",name:"Operational Risk Framework",clientId:"CLI-008",manager:"Ava Reed",start:"2026-08-04",end:"2027-01-18",progress:64,priority:"Critical",status:"Active",milestone:"Risk workshop"},
  {id:"PRJ-009",name:"Supplier Cost Analysis",clientId:"CLI-002",manager:"Marcus Lee",start:"2026-05-12",end:"2026-09-30",progress:100,priority:"Low",status:"Completed",milestone:"Final cost report"},
  {id:"PRJ-010",name:"Client Service Transformation",clientId:"CLI-001",manager:"Elena Park",start:"2026-10-14",end:"2027-04-09",progress:18,priority:"High",status:"Planning",milestone:"Stakeholder alignment"}
];
const seedTeam:Team[]=[
  {id:"USR-01",name:"Elena Park",role:"Super Admin",department:"Operations",email:"elena.park@example.com",availability:"Available"},
  {id:"USR-02",name:"Marcus Lee",role:"Manager",department:"Strategy",email:"marcus.lee@example.com",availability:"In a meeting"},
  {id:"USR-03",name:"Ava Reed",role:"Manager",department:"Delivery",email:"ava.reed@example.com",availability:"Available"},
  {id:"USR-04",name:"Noah Kim",role:"Manager",department:"Client Services",email:"noah.kim@example.com",availability:"Focused"},
  {id:"USR-05",name:"Mia Foster",role:"Team Member",department:"Analytics",email:"mia.foster@example.com",availability:"Available"},
  {id:"USR-06",name:"Liam Patel",role:"Team Member",department:"Operations",email:"liam.patel@example.com",availability:"Away"},
  {id:"USR-07",name:"Zoe Turner",role:"Team Member",department:"Strategy",email:"zoe.turner@example.com",availability:"Available"},
  {id:"USR-08",name:"Samira Cole",role:"Team Member",department:"Delivery",email:"samira.cole@example.com",availability:"Available"}
];
const seedTasks:Task[]=[
  {id:"TSK-001",title:"Prepare executive scorecard",projectId:"PRJ-001",assignee:"Elena Park",priority:"High",due:"2026-12-16",status:"In Progress"},
  {id:"TSK-002",title:"Validate route assumptions",projectId:"PRJ-002",assignee:"Mia Foster",priority:"Critical",due:"2026-12-10",status:"Blocked"},
  {id:"TSK-003",title:"Map patient handoff journey",projectId:"PRJ-003",assignee:"Zoe Turner",priority:"High",due:"2026-12-18",status:"In Progress"},
  {id:"TSK-004",title:"Review market entry risks",projectId:"PRJ-004",assignee:"Noah Kim",priority:"Medium",due:"2026-12-14",status:"Under Review"},
  {id:"TSK-005",title:"Compile integration inventory",projectId:"PRJ-005",assignee:"Liam Patel",priority:"Medium",due:"2026-12-22",status:"To Do"},
  {id:"TSK-006",title:"Finalize reporting templates",projectId:"PRJ-006",assignee:"Ava Reed",priority:"Medium",due:"2026-10-25",status:"Completed"},
  {id:"TSK-007",title:"Confirm programme scope",projectId:"PRJ-007",assignee:"Noah Kim",priority:"Low",due:"2026-12-20",status:"On Hold"},
  {id:"TSK-008",title:"Facilitate risk workshop",projectId:"PRJ-008",assignee:"Marcus Lee",priority:"Critical",due:"2026-12-12",status:"Under Review"},
  {id:"TSK-009",title:"Publish supplier findings",projectId:"PRJ-009",assignee:"Samira Cole",priority:"Low",due:"2026-09-28",status:"Completed"},
  {id:"TSK-010",title:"Prepare stakeholder brief",projectId:"PRJ-010",assignee:"Elena Park",priority:"High",due:"2026-12-19",status:"To Do"},
  ...Array.from({length:15},(_,i)=>{
    const project=seedProjects[i%seedProjects.length];
    return {id:`TSK-${String(i+11).padStart(3,"0")}`,title:["Update analysis","Review dependencies","Confirm action owner","Prepare status note","Validate deliverable"][i%5],projectId:project.id,assignee:seedTeam[(i+4)%seedTeam.length].name,priority:["Low","Medium","High"][i%3],due:`2026-${12+((i%2))}-${String(8+(i%20)).padStart(2,"0")}`,status:["To Do","In Progress","Under Review","Completed","Blocked"][i%5]} as Task;
  })
];
const seedActivities:Activity[]=[
  {id:"ACT-001",type:"New client added",description:"Pinnacle Advisory was added to the client register.",person:"Elena Park",projectId:"",clientId:"CLI-001",status:"Completed",when:"08:30"},
  {id:"ACT-002",type:"Project Update",description:"Quarterly Operations Review status changed to Active.",person:"Elena Park",projectId:"PRJ-001",clientId:"CLI-001",status:"Completed",when:"09:15"},
  {id:"ACT-003",type:"Task assigned",description:"Route assumptions assigned for validation.",person:"Marcus Lee",projectId:"PRJ-002",clientId:"CLI-002",status:"In Progress",when:"10:00"},
  {id:"ACT-004",type:"Document Submission",description:"Market expansion report submitted for review.",person:"Mia Foster",projectId:"PRJ-004",clientId:"CLI-004",status:"Awaiting Response",when:"10:45"},
  {id:"ACT-005",type:"Approval Request",description:"Executive scorecard approval requested.",person:"Elena Park",projectId:"PRJ-001",clientId:"CLI-001",status:"Pending",when:"11:20"},
  {id:"ACT-006",type:"Milestone Update",description:"Portfolio reporting templates completed.",person:"Ava Reed",projectId:"PRJ-006",clientId:"CLI-006",status:"Completed",when:"12:00"},
  {id:"ACT-007",type:"Operational Issue",description:"Route model dependency requires escalation.",person:"Marcus Lee",projectId:"PRJ-002",clientId:"CLI-002",status:"Escalated",when:"13:30"},
  ...Array.from({length:13},(_,i)=>({id:`ACT-${String(i+8).padStart(3,"0")}`,type:["Internal Review","Meeting","Client Follow-up","Other Activity","Project Update"][i%5],description:["Weekly delivery review completed.","Client check-in scheduled.","Supporting analysis prepared.","Operational note recorded.","Project update circulated."][i%5],person:seedTeam[i%seedTeam.length].name,projectId:seedProjects[i%seedProjects.length].id,clientId:seedProjects[i%seedProjects.length].clientId,status:["Completed","In Progress","Pending","New"][i%4],when:`${String(14+(i%6)).padStart(2,"0")}:00`})) as Activity[]
];
const seedDocuments:Document[]=[
  {id:"DOC-001",name:"Executive review brief.pdf",type:"Reports",clientId:"CLI-001",projectId:"PRJ-001",owner:"Elena Park",date:"2026-12-08",size:"2.4 MB",status:"Approved"},
  {id:"DOC-002",name:"Route network analysis.xlsx",type:"Project Documents",clientId:"CLI-002",projectId:"PRJ-002",owner:"Mia Foster",date:"2026-12-07",size:"1.8 MB",status:"In Review"},
  {id:"DOC-003",name:"Service agreement.docx",type:"Agreements",clientId:"CLI-003",projectId:"PRJ-003",owner:"Zoe Turner",date:"2026-12-05",size:"840 KB",status:"Approved"},
  {id:"DOC-004",name:"Market expansion proposal.pdf",type:"Proposals",clientId:"CLI-004",projectId:"PRJ-004",owner:"Noah Kim",date:"2026-12-04",size:"4.1 MB",status:"Submitted"},
  {id:"DOC-005",name:"Integration inventory.xlsx",type:"Project Documents",clientId:"CLI-005",projectId:"PRJ-005",owner:"Liam Patel",date:"2026-12-03",size:"920 KB",status:"Draft"},
  {id:"DOC-006",name:"Portfolio reporting pack.zip",type:"Reports",clientId:"CLI-006",projectId:"PRJ-006",owner:"Ava Reed",date:"2026-11-30",size:"8.6 MB",status:"Approved"},
  {id:"DOC-007",name:"Learning programme scope.pdf",type:"Client Documents",clientId:"CLI-007",projectId:"PRJ-007",owner:"Samira Cole",date:"2026-11-28",size:"1.2 MB",status:"On Hold"},
  {id:"DOC-008",name:"Risk framework v3.pdf",type:"Internal Documents",clientId:"CLI-008",projectId:"PRJ-008",owner:"Marcus Lee",date:"2026-11-26",size:"3.3 MB",status:"In Review"},
  {id:"DOC-009",name:"Supplier cost baseline.xlsx",type:"Reports",clientId:"CLI-002",projectId:"PRJ-009",owner:"Samira Cole",date:"2026-09-25",size:"1.1 MB",status:"Approved"},
  {id:"DOC-010",name:"Stakeholder map.pdf",type:"Project Documents",clientId:"CLI-001",projectId:"PRJ-010",owner:"Elena Park",date:"2026-11-22",size:"760 KB",status:"Draft"}
];

const navItems=[
  {key:"overview",label:"Overview",icon:LayoutDashboard},
  {key:"clients",label:"Clients",icon:Building2},
  {key:"projects",label:"Projects",icon:FolderKanban},
  {key:"tasks",label:"Tasks",icon:ClipboardCheck},
  {key:"team",label:"Team",icon:Users},
  {key:"operations",label:"Operations",icon:BriefcaseBusiness},
  {key:"activities",label:"Activities",icon:Clock3},
  {key:"documents",label:"Documents",icon:FileText},
  {key:"reports",label:"Reports & Analytics",icon:SlidersHorizontal},
  {key:"settings",label:"Settings",icon:Settings},
  {key:"architecture",label:"Platform Architecture",icon:Network},
];

export default function ArvikApp({initialSection}:{initialSection:string}) {
  const [section,setSection]=useState(initialSection);
  const [collapsed,setCollapsed]=useState(false);
  const [mobileOpen,setMobileOpen]=useState(false);
  const [clients,setClients]=useState(seedClients);
  const [projects,setProjects]=useState(seedProjects);
  const [tasks,setTasks]=useState(seedTasks);
  const [team,setTeam]=useState(seedTeam);
  const [activities,setActivities]=useState(seedActivities);
  const [documents,setDocuments]=useState(seedDocuments);
  const [toast,setToast]=useState("");
  const [modal,setModal]=useState<null|"client"|"task"|"project"|"activity"|"document">(null);
  const [search,setSearch]=useState("");
  const [role,setRole]=useState("Super Admin");
  const [notifications,setNotifications]=useState(true);
  const [taskView,setTaskView]=useState("Table");

  useEffect(()=>{
    try {
      const saved=localStorage.getItem("arvik-demo-data");
      if(saved){const d=JSON.parse(saved);setClients(d.clients||seedClients);setProjects(d.projects||seedProjects);setTasks(d.tasks||seedTasks);setTeam(d.team||seedTeam);setActivities(d.activities||seedActivities);setDocuments(d.documents||seedDocuments);}
    } catch {}
  },[]);
  useEffect(()=>{
    localStorage.setItem("arvik-demo-data",JSON.stringify({clients,projects,tasks,team,activities,documents}));
  },[clients,projects,tasks,team,activities,documents]);
  useEffect(()=>{if(toast){const t=setTimeout(()=>setToast(""),2600);return()=>clearTimeout(t);}},[toast]);

  const navigate=(key:string)=>{
    setSection(key); setMobileOpen(false); window.history.pushState({}, "", key==="overview"?"/":`/${key}`);
  };
  const addActivity=(type:string,description:string,person="Elena Park",projectId="",clientId="",status="Completed")=>{
    setActivities(a=>[{id:`ACT-${String(a.length+1).padStart(3,"0")}`,type,description,person,projectId,clientId,status,when:"Now"},...a]);
  };
  const reset=()=>{
    setClients(seedClients);setProjects(seedProjects);setTasks(seedTasks);setTeam(seedTeam);setActivities(seedActivities);setDocuments(seedDocuments);
    localStorage.removeItem("arvik-demo-data");setToast("Demo data reset");
  };
  const title=navItems.find(n=>n.key===section)?.label||"Overview";

  return (
    <div className={`app-shell ${collapsed?"collapsed":""}`}>
      <aside className={`sidebar ${mobileOpen?"open":""}`}>
        <div className="brand">
          <div className="brand-mark">A</div>
          <div className="brand-copy"><strong>ARVIK</strong><span>Business Operations Hub</span></div>
          <button className="icon-btn sidebar-close" onClick={()=>setMobileOpen(false)} aria-label="Close navigation"><X size={18}/></button>
        </div>
        <nav className="nav-list">
          {navItems.map(item=>{
            const Icon=item.icon;
            return <button key={item.key} className={section===item.key?"active":""} onClick={()=>navigate(item.key)} title={item.label}>
              <Icon size={18}/><span>{item.label}</span>
            </button>;
          })}
        </nav>
        <div className="sidebar-footer">
          <button onClick={()=>setCollapsed(!collapsed)} className="collapse-btn"><ChevronLeft size={17}/><span>Collapse sidebar</span></button>
        </div>
      </aside>
      {mobileOpen&&<button className="backdrop" aria-label="Close navigation" onClick={()=>setMobileOpen(false)} />}
      <main className="main">
        <header className="topbar">
          <button className="icon-btn mobile-menu" onClick={()=>setMobileOpen(true)} aria-label="Open navigation"><Menu size={20}/></button>
          <div className="breadcrumbs"><span>Northstar</span><ChevronRight size={14}/><strong>{title}</strong></div>
          <div className="top-actions">
            <label className="global-search"><Search size={16}/><input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search workspace"/><kbd>⌘ K</kbd></label>
            <button className="icon-btn notification" onClick={()=>setNotifications(!notifications)} aria-label="Notifications"><Bell size={18}/>{notifications&&<i/>}</button>
            <button className="quick-action" onClick={()=>setModal(section==="clients"?"client":section==="projects"?"project":section==="tasks"?"task":section==="operations"?"activity":"document")}><Plus size={16}/><span>Quick action</span></button>
            <div className="profile"><div className="avatar">EP</div><div><strong>Elena Park</strong><span>{role}</span></div><ChevronDown size={14}/></div>
          </div>
        </header>
        <div className="page">
          {section==="overview"&&<Overview clients={clients} projects={projects} tasks={tasks} team={team} activities={activities} navigate={navigate} setModal={setModal}/>}
          {section==="clients"&&<ClientsView clients={clients} projects={projects} activities={activities} search={search} setModal={setModal} setClients={setClients} addActivity={addActivity}/>}
          {section==="projects"&&<ProjectsView projects={projects} clients={clients} tasks={tasks} setModal={setModal} setProjects={setProjects} addActivity={addActivity}/>}
          {section==="tasks"&&<TasksView tasks={tasks} projects={projects} team={team} setTasks={setTasks} setModal={setModal} addActivity={addActivity} taskView={taskView} setTaskView={setTaskView}/>}
          {section==="team"&&<TeamView team={team} projects={projects} tasks={tasks} role={role} setRole={setRole}/>}
          {section==="operations"&&<OperationsView activities={activities} projects={projects} clients={clients} setModal={setModal}/>}
          {section==="activities"&&<ActivitiesView activities={activities} projects={projects} clients={clients}/>}
          {section==="documents"&&<DocumentsView documents={documents} clients={clients} projects={projects} setModal={setModal} setDocuments={setDocuments}/>}
          {section==="reports"&&<ReportsView clients={clients} projects={projects} tasks={tasks} activities={activities}/>}
          {section==="settings"&&<SettingsView role={role} setRole={setRole} reset={reset}/>}
          {section==="architecture"&&<ArchitectureView/>}
        </div>
      </main>
      {modal&&<Modal kind={modal} close={()=>setModal(null)} clients={clients} projects={projects} team={team} setClients={setClients} setProjects={setProjects} setTasks={setTasks} setDocuments={setDocuments} addActivity={addActivity} setToast={setToast}/>}
      {toast&&<div className="toast"><Check size={17}/>{toast}</div>}
    </div>
  );
}

function StatusBadge({value}:{value:string}) {
  const tone=value==="Completed"||value==="Active"||value==="Available"||value==="Approved"||value==="Available"?"green":value==="At Risk"||value==="Critical"||value==="Escalated"||value==="Blocked"||value==="Overdue"?"red":value==="Planning"||value==="Pending"||value==="In Review"||value==="In Progress"||value==="Submitted"?"amber":"gray";
  return <span className={`badge ${tone}`}>{value}</span>;
}
function PageHeader({title,subtitle,action,onAction}:{title:string;subtitle:string;action?:string;onAction?:()=>void}) {
  return <div className="page-header"><div><h1>{title}</h1><p>{subtitle}</p></div>{action&&<button className="primary-btn" onClick={onAction}><Plus size={16}/>{action}</button>}</div>;
}

function Overview({clients,projects,tasks,team,activities,navigate,setModal}:any) {
  const activeProjects=projects.filter((p:Project)=>p.status==="Active").length;
  const completedProjects=projects.filter((p:Project)=>p.status==="Completed").length;
  const pendingTasks=tasks.filter((t:Task)=>t.status!=="Completed").length;
  const overdueTasks=tasks.filter((t:Task)=>t.status==="Blocked").length;
  const cards=[
    ["Total clients",clients.length,"Building2"],["Active projects",activeProjects,"FolderKanban"],["Completed projects",completedProjects,"Check"],
    ["Pending tasks",pendingTasks,"ClipboardCheck"],["Overdue tasks",overdueTasks,"AlertTriangle"],["Active team",team.length,"Users"]
  ] as const;
  const statusData=[
    {name:"Active",value:projects.filter((p:Project)=>p.status==="Active").length,color:"#2563eb"},
    {name:"Planning",value:projects.filter((p:Project)=>p.status==="Planning").length,color:"#94a3b8"},
    {name:"At Risk",value:projects.filter((p:Project)=>p.status==="At Risk").length,color:"#d97706"},
    {name:"Completed",value:projects.filter((p:Project)=>p.status==="Completed").length,color:"#16a34a"}
  ];
  const monthly=[
    {name:"Jul",projects:5,tasks:18},{name:"Aug",projects:7,tasks:22},{name:"Sep",projects:8,tasks:28},
    {name:"Oct",projects:7,tasks:24},{name:"Nov",projects:9,tasks:31},{name:"Dec",projects:10,tasks:26}
  ];
  return <>
    <PageHeader title="Executive overview" subtitle="Monday, 13 December 2026" action="Add project" onAction={()=>setModal("project")}/>
    <div className="metric-grid">
      {cards.map(([label,value],i)=>{
        const icon=[Building2,FolderKanban,Check,ClipboardCheck,AlertTriangle,Users][i];
        const Icon=icon;
        return <button className="metric-card" key={label} onClick={()=>navigate(i<2?"clients":"projects")}><div className="metric-icon"><Icon size={18}/></div><div><span>{label}</span><strong>{value}</strong></div></button>;
      })}
    </div>
    <div className="dashboard-grid">
      <section className="panel project-panel">
        <div className="panel-header"><div><h2>Project overview</h2><p>Connected delivery portfolio</p></div><button onClick={()=>navigate("projects")}>View all</button></div>
        <div className="table-wrap"><table><thead><tr><th>Reference</th><th>Project</th><th>Manager</th><th>Progress</th><th>Status</th><th>Next action</th></tr></thead><tbody>
          {projects.slice(0,5).map((p:Project)=><tr key={p.id}><td className="mono">{p.id}</td><td><strong>{p.name}</strong><span className="subtext">{clients.find((c:Client)=>c.id===p.clientId)?.name}</span></td><td>{p.manager}</td><td><div className="progress"><i style={{width:`${p.progress}%`}}/></div><span className="progress-label">{p.progress}%</span></td><td><StatusBadge value={p.status}/></td><td>{p.milestone}</td></tr>)}
        </tbody></table></div>
      </section>
      <section className="panel">
        <div className="panel-header"><div><h2>Project status</h2><p>Current distribution</p></div></div>
        <div className="chart-box"><ResponsiveContainer width="100%" height={220}><PieChart><Pie data={statusData} dataKey="value" innerRadius={58} outerRadius={82} paddingAngle={3}>{statusData.map(e=><Cell key={e.name} fill={e.color}/>)}</Pie><Tooltip/></PieChart></ResponsiveContainer></div>
        <div className="legend">{statusData.map(d=><span key={d.name}><i style={{background:d.color}}/> {d.name} <strong>{d.value}</strong></span>)}</div>
      </section>
      <section className="panel wide">
        <div className="panel-header"><div><h2>Monthly project activity</h2><p>Projects and tasks across the period</p></div><button>Last 6 months <ChevronDown size={14}/></button></div>
        <div className="chart-box"><ResponsiveContainer width="100%" height={230}><BarChart data={monthly}><XAxis dataKey="name" axisLine={false} tickLine={false}/><YAxis axisLine={false} tickLine={false}/><Tooltip/><Bar dataKey="projects" fill="#2563eb" radius={[3,3,0,0]} barSize={14}/><Bar dataKey="tasks" fill="#93c5fd" radius={[3,3,0,0]} barSize={14}/></BarChart></ResponsiveContainer></div>
      </section>
      <section className="panel">
        <div className="panel-header"><div><h2>Recent activity</h2><p>Latest operational updates</p></div><button onClick={()=>navigate("activities")}>View all</button></div>
        <div className="activity-list">{activities.slice(0,5).map((a:Activity)=><div className="activity-item" key={a.id}><div className="activity-dot"/><div><strong>{a.type}</strong><p>{a.description}</p><span>{a.person} · {a.when}</span></div></div>)}</div>
      </section>
    </div>
  </>;
}

function ClientsView({clients,projects,activities,search,setModal,setClients,addActivity}:any) {
  const [filter,setFilter]=useState("All");
  const [selected,setSelected]=useState<Client|null>(null);
  const filtered=clients.filter((c:Client)=>(filter==="All"||c.status===filter)&&(`${c.name} ${c.contact} ${c.industry}`.toLowerCase()).includes(search.toLowerCase()));
  const remove=(c:Client)=>{
    if(confirm(`Delete ${c.name}?`)){setClients((v:Client[])=>v.filter(x=>x.id!==c.id));addActivity("Client update",`${c.name} was removed from the client register.`);}
  };
  return <>
    <PageHeader title="Clients" subtitle={`${clients.length} total clients across active and prospective relationships`} action="Add client" onAction={()=>setModal("client")}/>
    {selected?<div className="detail-layout"><button className="back-btn" onClick={()=>setSelected(null)}><ArrowLeft size={16}/> Back to clients</button><section className="detail-card"><div className="detail-heading"><div className="large-avatar">{selected.name.slice(0,2).toUpperCase()}</div><div><h2>{selected.name}</h2><p>{selected.industry}</p></div><StatusBadge value={selected.status}/></div><div className="detail-grid"><div><span>Contact person</span><strong>{selected.contact}</strong></div><div><span>Email</span><strong>{selected.email}</strong></div><div><span>Phone</span><strong>{selected.phone}</strong></div><div><span>Relationship manager</span><strong>{selected.manager}</strong></div></div></section><section className="panel"><div className="panel-header"><h2>Related projects</h2></div>{projects.filter((p:Project)=>p.clientId===selected.id).map((p:Project)=><div className="line-item" key={p.id}><div><strong>{p.name}</strong><span>{p.id}</span></div><StatusBadge value={p.status}/></div>)}</section></div>:<>
    <div className="toolbar"><label className="table-search"><Search size={16}/><input placeholder="Search clients" onChange={()=>{}}/></label><select value={filter} onChange={e=>setFilter(e.target.value)}><option>All</option><option>Active</option><option>Prospect</option><option>On Hold</option></select><button className="secondary-btn"><SlidersHorizontal size={15}/>Filters</button></div>
    <div className="table-card"><div className="table-wrap"><table><thead><tr><th>Client</th><th>Contact</th><th>Industry</th><th>Manager</th><th>Active projects</th><th>Status</th><th></th></tr></thead><tbody>{filtered.map((c:Client)=><tr key={c.id} onClick={()=>setSelected(c)}><td><div className="client-cell"><div className="avatar">{c.name.slice(0,2).toUpperCase()}</div><div><strong>{c.name}</strong><span>{c.id}</span></div></div></td><td><strong>{c.contact}</strong><span className="subtext">{c.email}</span></td><td>{c.industry}</td><td>{c.manager}</td><td>{projects.filter((p:Project)=>p.clientId===c.id&&p.status==="Active").length}</td><td><StatusBadge value={c.status}/></td><td><button className="icon-btn" onClick={e=>{e.stopPropagation();remove(c)}} aria-label={`Delete ${c.name}`}><MoreHorizontal size={17}/></button></td></tr>)}</tbody></table></div><div className="table-footer"><span>{filtered.length} records</span><div><button><ChevronLeft size={15}/></button><button className="active">1</button><button><ChevronRight size={15}/></button></div></div></div>
    </>}
  </>;
}

function ProjectsView({projects,clients,tasks,setModal,setProjects,addActivity}:any) {
  const [status,setStatus]=useState("All");
  const filtered=projects.filter((p:Project)=>status==="All"||p.status===status);
  return <>
    <PageHeader title="Projects" subtitle="Plan, track and deliver the active portfolio" action="Create project" onAction={()=>setModal("project")}/>
    <div className="toolbar"><label className="table-search"><Search size={16}/><input placeholder="Search projects"/></label><select value={status} onChange={e=>setStatus(e.target.value)}><option>All</option><option>Planning</option><option>Active</option><option>On Hold</option><option>At Risk</option><option>Completed</option></select></div>
    <div className="table-card"><div className="table-wrap"><table><thead><tr><th>Reference</th><th>Project</th><th>Client</th><th>Manager</th><th>Timeline</th><th>Progress</th><th>Priority</th><th>Status</th></tr></thead><tbody>{filtered.map((p:Project)=><tr key={p.id}><td className="mono">{p.id}</td><td><strong>{p.name}</strong></td><td>{clients.find((c:Client)=>c.id===p.clientId)?.name}</td><td>{p.manager}</td><td><strong>{p.end}</strong></td><td><div className="progress"><i style={{width:`${p.progress}%`}}/></div><span className="progress-label">{p.progress}%</span></td><td><StatusBadge value={p.priority}/></td><td><select className="inline-status" value={p.status} onChange={e=>{const status=e.target.value;setProjects((v:Project[])=>v.map(x=>x.id===p.id?{...x,status}:x));addActivity("Project Update",`${p.name} status changed to ${status}.`,"Elena Park",p.id,p.clientId,status==="Completed"?"Completed":"In Progress");}}><option>Planning</option><option>Active</option><option>On Hold</option><option>At Risk</option><option>Completed</option><option>Archived</option></select></td></tr>)}</tbody></table></div></div>
  </>;
}

function TasksView({tasks,projects,team,setTasks,setModal,addActivity,taskView,setTaskView}:any) {
  const [filter,setFilter]=useState("All");
  const filtered=tasks.filter((t:Task)=>filter==="All"||t.status===filter);
  const updateStatus=(task:Task,status:string)=>{
    setTasks((v:Task[])=>v.map(t=>t.id===task.id?{...t,status}:t));
    addActivity("Task completed",`${task.title} changed to ${status}.`,"Elena Park",task.projectId);
  };
  return <>
    <PageHeader title="Tasks" subtitle="Coordinate work across people and projects" action="Create task" onAction={()=>setModal("task")}/>
    <div className="toolbar task-toolbar"><div className="view-tabs">{["Table","Kanban","Calendar"].map(v=><button key={v} className={taskView===v?"active":""} onClick={()=>setTaskView(v)}>{v}</button>)}</div><select value={filter} onChange={e=>setFilter(e.target.value)}><option>All</option><option>To Do</option><option>In Progress</option><option>Under Review</option><option>Blocked</option><option>Completed</option></select></div>
    {taskView==="Table"&&<div className="table-card"><div className="table-wrap"><table><thead><tr><th>Task</th><th>Project</th><th>Assignee</th><th>Due date</th><th>Priority</th><th>Status</th></tr></thead><tbody>{filtered.map((t:Task)=><tr key={t.id}><td><strong>{t.title}</strong><span className="subtext">{t.id}</span></td><td>{projects.find((p:Project)=>p.id===t.projectId)?.name}</td><td>{t.assignee}</td><td>{t.due}</td><td><StatusBadge value={t.priority}/></td><td><select className="inline-status" value={t.status} onChange={e=>updateStatus(t,e.target.value)}><option>To Do</option><option>In Progress</option><option>Under Review</option><option>Blocked</option><option>Completed</option></select></td></tr>)}</tbody></table></div></div>}
    {taskView==="Kanban"&&<div className="kanban">{["To Do","In Progress","Under Review","Blocked","Completed"].map(status=><section className="kanban-col" key={status}><h3>{status} <span>{filtered.filter((t:Task)=>t.status===status).length}</span></h3>{filtered.filter((t:Task)=>t.status===status).map((t:Task)=><button className="task-card" key={t.id} onClick={()=>setModal("task")}><div><StatusBadge value={t.priority}/><MoreHorizontal size={15}/></div><strong>{t.title}</strong><p>{projects.find((p:Project)=>p.id===t.projectId)?.name}</p><span><CalendarDays size={14}/>{t.due}</span></button>)}</section>)}</div>}
    {taskView==="Calendar"&&<div className="calendar-card"><div className="calendar-head"><button><ChevronLeft size={16}/></button><strong>December 2026</strong><button><ChevronRight size={16}/></button></div><div className="calendar-grid">{["Mon","Tue","Wed","Thu","Fri","Sat","Sun"].map(d=><b key={d}>{d}</b>)}{Array.from({length:35},(_,i)=><div key={i} className={i>=1&&i<=31?"":"muted"}>{i>=1&&i<=31&&<><span>{i}</span>{tasks.filter((t:Task)=>t.due.endsWith(String(i).padStart(2,"0"))).slice(0,2).map((t:Task)=><i key={t.id}>{t.title}</i>)}</>}</div>)}</div></div>}
  </>;
}

function TeamView({team,projects,tasks,role,setRole}:any) {
  return <>
    <PageHeader title="Team" subtitle="Directory, availability and work allocation"/>
    <div className="demo-role"><ShieldCheck size={18}/><div><strong>Demo role simulation</strong><span>Interface access preview; no production authentication.</span></div><select value={role} onChange={e=>setRole(e.target.value)}><option>Super Admin</option><option>Administrator</option><option>Manager</option><option>Team Member</option></select></div>
    <div className="team-grid">{team.map((m:Team)=><section className="team-card" key={m.id}><div className="team-top"><div className="avatar large">{m.name.split(" ").map(n=>n[0]).join("")}</div><div><strong>{m.name}</strong><p>{m.role}</p></div><MoreHorizontal size={17}/></div><div className="team-meta"><div><span>Department</span><strong>{m.department}</strong></div><div><span>Email</span><strong>{m.email}</strong></div></div><div className="team-stats"><div><strong>{projects.filter((p:Project)=>p.manager===m.name).length}</strong><span>Projects</span></div><div><strong>{tasks.filter((t:Task)=>t.assignee===m.name&&t.status!=="Completed").length}</strong><span>Open tasks</span></div><div><StatusBadge value={m.availability}/></div></div></section>)}</div>
  </>;
}

function OperationsView({activities,projects,clients,setModal}:any) {
  const ops=activities.filter((a:Activity)=>["Operational Issue","Approval Request","Meeting","Internal Review","Milestone Update","Document Submission"].includes(a.type));
  return <>
    <PageHeader title="Operations" subtitle="Monitor business activities and operational actions" action="New activity" onAction={()=>setModal("activity")}/>
    <div className="toolbar"><label className="table-search"><Search size={16}/><input placeholder="Search activities"/></label><select><option>All statuses</option><option>In Progress</option><option>Pending</option><option>Escalated</option></select></div>
    <div className="table-card"><div className="table-wrap"><table><thead><tr><th>Reference</th><th>Activity</th><th>Client</th><th>Project</th><th>Owner</th><th>Due</th><th>Status</th></tr></thead><tbody>{ops.map((a:Activity)=><tr key={a.id}><td className="mono">{a.id}</td><td><strong>{a.type}</strong><span className="subtext">{a.description}</span></td><td>{clients.find((c:Client)=>c.id===a.clientId)?.name||"—"}</td><td>{projects.find((p:Project)=>p.id===a.projectId)?.name||"—"}</td><td>{a.person}</td><td>2026-12-18</td><td><StatusBadge value={a.status}/></td></tr>)}</tbody></table></div></div>
  </>;
}

function ActivitiesView({activities,projects,clients}:any) {
  const [type,setType]=useState("All");
  const filtered=activities.filter((a:Activity)=>type==="All"||a.type===type);
  return <>
    <PageHeader title="Activities" subtitle="Organization-wide operational timeline"/>
    <div className="toolbar"><label className="table-search"><Search size={16}/><input placeholder="Search timeline"/></label><select value={type} onChange={e=>setType(e.target.value)}><option>All</option><option>Project Update</option><option>Task assigned</option><option>Document Submission</option><option>Approval Request</option><option>Operational Issue</option></select></div>
    <section className="panel timeline-panel">{filtered.map((a:Activity)=><div className="timeline-row" key={a.id}><time>{a.when}</time><div className="timeline-mark"/><div><div className="timeline-title"><strong>{a.type}</strong><StatusBadge value={a.status}/></div><p>{a.description}</p><span>{a.person}{a.projectId&&` · ${projects.find((p:Project)=>p.id===a.projectId)?.name}`}{a.clientId&&` · ${clients.find((c:Client)=>c.id===a.clientId)?.name}`}</span></div></div>)}</section>
  </>;
}

function DocumentsView({documents,clients,projects,setModal,setDocuments}:any) {
  const fileRef=useRef<HTMLInputElement>(null);
  const upload=(e:React.ChangeEvent<HTMLInputElement>)=>{
    const file=e.target.files?.[0];if(!file)return;
    setDocuments((v:Document[])=>[{id:`DOC-${String(v.length+1).padStart(3,"0")}`,name:file.name,type:"Project Documents",clientId:"CLI-001",projectId:"PRJ-001",owner:"Elena Park",date:"2026-12-13",size:`${Math.max(1,Math.round(file.size/1024))} KB`,status:"Draft"},...v]);
  };
  return <>
    <PageHeader title="Documents" subtitle="Centralized files and supporting records" action="Upload document" onAction={()=>fileRef.current?.click()}/>
    <input ref={fileRef} type="file" hidden onChange={upload}/>
    <div className="toolbar"><label className="table-search"><Search size={16}/><input placeholder="Search documents"/></label><select><option>All categories</option><option>Reports</option><option>Agreements</option><option>Project Documents</option></select></div>
    <div className="table-card"><div className="table-wrap"><table><thead><tr><th>Document</th><th>Category</th><th>Client</th><th>Project</th><th>Owner</th><th>Size</th><th>Status</th><th></th></tr></thead><tbody>{documents.map((d:Document)=><tr key={d.id}><td><div className="document-cell"><FileText size={18}/><div><strong>{d.name}</strong><span>{d.date}</span></div></div></td><td>{d.type}</td><td>{clients.find((c:Client)=>c.id===d.clientId)?.name||"—"}</td><td>{projects.find((p:Project)=>p.id===d.projectId)?.name||"—"}</td><td>{d.owner}</td><td>{d.size}</td><td><StatusBadge value={d.status}/></td><td><button className="icon-btn" aria-label={`Download ${d.name}`}><Download size={16}/></button></td></tr>)}</tbody></table></div></div>
  </>;
}

function ReportsView({clients,projects,tasks,activities}:any) {
  const metrics=[
    ["Active clients",clients.filter((c:Client)=>c.status==="Active").length],
    ["Average progress",`${Math.round(projects.reduce((n:number,p:Project)=>n+p.progress,0)/projects.length)}%`],
    ["Tasks completed",tasks.filter((t:Task)=>t.status==="Completed").length],
    ["Activities completed",activities.filter((a:Activity)=>a.status==="Completed").length]
  ];
  const workload=projects.filter((p:Project)=>p.status==="Active").map((p:Project)=>({name:p.id,value:tasks.filter((t:Task)=>t.projectId===p.id&&t.status!=="Completed").length}));
  return <>
    <PageHeader title="Reports & analytics" subtitle="Management reporting based on demo records"/>
    <div className="metric-grid report-metrics">{metrics.map(([label,value],i)=><div className="metric-card" key={String(label)}><div className="metric-icon">{i===0?<Building2 size={18}/>:i===1?<SlidersHorizontal size={18}/>:i===2?<ClipboardCheck size={18}/>:<Clock3 size={18}/>}</div><div><span>{String(label)}</span><strong>{String(value)}</strong></div></div>)}</div>
    <div className="dashboard-grid">
      <section className="panel wide"><div className="panel-header"><div><h2>Team workload</h2><p>Open tasks by active project</p></div></div><div className="chart-box"><ResponsiveContainer width="100%" height={250}><BarChart data={workload} layout="vertical"><XAxis type="number" axisLine={false} tickLine={false}/><YAxis type="category" dataKey="name" axisLine={false} tickLine={false}/><Tooltip/><Bar dataKey="value" fill="#2563eb" radius={[0,3,3,0]} barSize={14}/></BarChart></ResponsiveContainer></div></section>
      <section className="panel"><div className="panel-header"><h2>Project performance</h2></div>{projects.slice(0,6).map((p:Project)=><div className="performance-row" key={p.id}><div><strong>{p.name}</strong><span>{p.progress}% complete</span></div><div className="progress"><i style={{width:`${p.progress}%`}}/></div></div>)}</section>
    </div>
  </>;
}

function SettingsView({role,setRole,reset}:any) {
  const [tab,setTab]=useState("Organization");
  const tabs=["Organization","User management","Roles","Departments","Project statuses","Task statuses","Notifications","General"];
  return <>
    <PageHeader title="Settings" subtitle="Configure demo workflows and organizational preferences"/>
    <div className="settings-layout"><aside className="settings-tabs">{tabs.map(t=><button key={t} className={tab===t?"active":""} onClick={()=>setTab(t)}>{t}</button>)}</aside><section className="settings-panel"><h2>{tab}</h2>
      {tab==="Organization"?<div className="form-grid"><label><span>Organization name</span><input defaultValue="Northstar Business Solutions"/></label><label><span>Business unit</span><input defaultValue="Central Operations"/></label><label><span>Time zone</span><select defaultValue="GMT-05"><option>GMT-05</option><option>GMT+00</option><option>GMT+05:30</option></select></label><label><span>Default currency</span><select defaultValue="USD"><option>USD</option><option>EUR</option><option>GBP</option></select></label></div>:<div className="configuration-box"><div className="config-row"><strong>{tab==="Roles"?"Super Admin":tab==="Departments"?"Operations":tab==="Project statuses"?"Active":tab==="Task statuses"?"In Progress":tab==="Notifications"?"Email notifications":"Demo mode"}</strong><StatusBadge value={tab==="Notifications"?"Enabled":"Configured"}/><button className="icon-btn"><MoreHorizontal size={17}/></button></div><button className="secondary-btn"><Plus size={15}/>Add configuration</button></div>}
      {tab==="General"&&<div className="danger-zone"><div><strong>Reset demo data</strong><p>Restore all fictional records to the original sample state.</p></div><button className="danger-btn" onClick={()=>{if(confirm("Reset all demo data?"))reset();}}><RotateCcw size={15}/>Reset data</button></div>}
    </section></div>
  </>;
}

function ArchitectureView() {
  return <>
    <PageHeader title="Platform architecture" subtitle="Implemented demo capabilities and a proposed production approach"/>
    <div className="architecture-notice"><ShieldCheck size={20}/><div><strong>Frontend demonstration</strong><p>This demo uses local React state and browser localStorage. The architecture below separates implemented technology from a future scalable production concept.</p></div></div>
    <section className="architecture-board"><h2>Production concept</h2><div className="architecture-flow">
      {[["Frontend application","Next.js, React, TypeScript","Implemented"],["Backend API","Domain APIs and integrations","Proposed"],["Database","Relational operational data","Proposed"],["Authentication","Identity and SSO","Proposed"],["Permissions","Role and policy management","Proposed"],["Integration layer","CRM, documents, messaging","Proposed"],["Analytics","Reporting warehouse","Proposed"]].map((n,i)=><div className="architecture-node" key={n[0]}><span>{String(i+1).padStart(2,"0")}</span><div><strong>{n[0]}</strong><p>{n[1]}</p></div><StatusBadge value={n[2]}/></div>)}
    </div></section>
  </>;
}

function Modal({kind,close,clients,projects,team,setClients,setProjects,setTasks,setDocuments,addActivity,setToast}:any) {
  const [error,setError]=useState("");
  const submit=(e:React.FormEvent<HTMLFormElement>)=>{
    e.preventDefault();
    const data=new FormData(e.currentTarget);
    const name=String(data.get("name")||"").trim();
    if(!name){setError("A name is required.");return;}
    if(kind==="client"){
      const next:Client={id:`CLI-${String(clients.length+1).padStart(3,"0")}`,name,contact:String(data.get("contact")),email:String(data.get("email")),phone:String(data.get("phone")),industry:String(data.get("industry")),manager:String(data.get("manager")),status:String(data.get("status")),created:"2026-12-13"};
      setClients((v:Client[])=>[next,...v]);addActivity("New client registered",`${name} was added to the client register.`,"Elena Park","",next.id);
    }else if(kind==="project"){
      const next:Project={id:`PRJ-${String(projects.length+1).padStart(3,"0")}`,name,clientId:String(data.get("client")),manager:String(data.get("manager")),start:"2026-12-13",end:String(data.get("end")),progress:0,priority:String(data.get("priority")),status:"Planning",milestone:"Initial planning"};
      setProjects((v:Project[])=>[next,...v]);addActivity("Project created",`${name} was created.`,"Elena Park",next.id,next.clientId);
    }else if(kind==="task"){
      setTasks((v:Task[])=>[{id:`TSK-${String(v.length+1).padStart(3,"0")}`,title:name,projectId:String(data.get("project")),assignee:String(data.get("assignee")),priority:String(data.get("priority")),due:String(data.get("due")),status:String(data.get("status"))},...v]);
      addActivity("Task assigned",`${name} was assigned.`,"Elena Park",String(data.get("project")));
    }else if(kind==="activity"){
      addActivity(String(data.get("type")),name,"Elena Park",String(data.get("project")),String(data.get("client")),String(data.get("status")));
    }else if(kind==="document"){
      setDocuments((v:Document[])=>[{id:`DOC-${String(v.length+1).padStart(3,"0")}`,name,type:"Project Documents",clientId:String(data.get("client")),projectId:String(data.get("project")),owner:"Elena Park",date:"2026-12-13",size:"1.0 MB",status:"Draft"},...v]);
    }
    setToast(`${kind==="client"?"Client":kind==="project"?"Project":kind==="task"?"Task":kind==="activity"?"Activity":"Document"} saved`);
    close();
  };
  const title=kind==="client"?"Add client":kind==="project"?"Create project":kind==="task"?"Create task":kind==="activity"?"New operational activity":"Add document";
  return <div className="modal-backdrop" role="dialog" aria-modal="true"><form className="modal" onSubmit={submit}><div className="modal-head"><div><h2>{title}</h2><p>Enter the details for this fictional demo record.</p></div><button type="button" className="icon-btn" onClick={close}><X size={18}/></button></div><div className="modal-body">
    {error&&<div className="form-error"><AlertTriangle size={16}/>{error}</div>}
    {kind==="client"&&<><div className="form-grid"><label><span>Company name *</span><input name="name" required/></label><label><span>Contact person</span><input name="contact"/></label><label><span>Email</span><input name="email" type="email"/></label><label><span>Phone</span><input name="phone"/></label><label><span>Industry</span><input name="industry"/></label><label><span>Relationship manager</span><input name="manager" defaultValue="Elena Park"/></label><label><span>Status</span><select name="status"><option>Active</option><option>Prospect</option><option>On Hold</option></select></label></div></>}
    {kind==="project"&&<><div className="form-grid"><label><span>Project name *</span><input name="name" required/></label><label><span>Client</span><select name="client">{clients.map((c:Client)=><option value={c.id} key={c.id}>{c.name}</option>)}</select></label><label><span>Project manager</span><select name="manager">{team.map((m:Team)=><option key={m.id}>{m.name}</option>)}</select></label><label><span>End date</span><input name="end" type="date" defaultValue="2027-03-31"/></label><label><span>Priority</span><select name="priority"><option>Medium</option><option>High</option><option>Critical</option><option>Low</option></select></label></div></>}
    {kind==="task"&&<><div className="form-grid"><label><span>Task title *</span><input name="name" required/></label><label><span>Project</span><select name="project">{projects.map((p:Project)=><option value={p.id} key={p.id}>{p.name}</option>)}</select></label><label><span>Assignee</span><select name="assignee">{team.map((m:Team)=><option key={m.id}>{m.name}</option>)}</select></label><label><span>Due date</span><input name="due" type="date" defaultValue="2026-12-20"/></label><label><span>Priority</span><select name="priority"><option>Medium</option><option>High</option><option>Critical</option><option>Low</option></select></label><label><span>Status</span><select name="status"><option>To Do</option><option>In Progress</option><option>Under Review</option><option>Blocked</option></select></label></div></>}
    {kind==="activity"&&<><div className="form-grid"><label><span>Description *</span><input name="name" required/></label><label><span>Activity type</span><select name="type"><option>Project Update</option><option>Internal Review</option><option>Approval Request</option><option>Meeting</option><option>Operational Issue</option><option>Client Follow-up</option></select></label><label><span>Project</span><select name="project"><option value="">None</option>{projects.map((p:Project)=><option value={p.id} key={p.id}>{p.name}</option>)}</select></label><label><span>Client</span><select name="client"><option value="">None</option>{clients.map((c:Client)=><option value={c.id} key={c.id}>{c.name}</option>)}</select></label><label><span>Status</span><select name="status"><option>New</option><option>In Progress</option><option>Pending</option><option>Awaiting Response</option><option>Completed</option><option>Escalated</option></select></label></div></>}
    {kind==="document"&&<><div className="form-grid"><label><span>Document name *</span><input name="name" required/></label><label><span>Client</span><select name="client">{clients.map((c:Client)=><option value={c.id} key={c.id}>{c.name}</option>)}</select></label><label><span>Project</span><select name="project">{projects.map((p:Project)=><option value={p.id} key={p.id}>{p.name}</option>)}</select></label></div></>}
  </div><div className="modal-actions"><button type="button" className="secondary-btn" onClick={close}>Cancel</button><button type="submit" className="primary-btn">Save record</button></div></form></div>;
}
