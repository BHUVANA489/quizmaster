import React,{createContext,useContext,useEffect,useState} from 'react'
import {createRoot} from 'react-dom/client'
import {BrowserRouter,Routes,Route,Link,NavLink,Navigate,useNavigate,useParams} from 'react-router-dom'
import {Moon,Sun,Code2} from 'lucide-react'
import 'bootstrap/dist/css/bootstrap.min.css'
import './index.css'
import {categories,questions} from './data/questions'

const read=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch{return d}}
function useStored(k,d){const[v,set]=useState(()=>read(k,d));useEffect(()=>localStorage.setItem(k,JSON.stringify(v)),[k,v]);return[v,set]}
const shuffle=a=>{const b=[...a];for(let i=b.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[b[i],b[j]]=[b[j],b[i]]}return b}
const Ctx=createContext(), useApp=()=>useContext(Ctx)
const SECONDS=1200, COUNT=20, avg=a=>a.length?Math.round(a.reduce((s,r)=>s+r.pct,0)/a.length):0

function Layout({children}){const{user,setEmail,dark,setDark}=useApp();return <>
<nav className="top"><Link to="/" className="logo">QuizMaster</Link>
<NavLink to="/">Home</NavLink><NavLink to="/categories">Categories</NavLink><a href="/#about">About</a>
{user?<><NavLink to="/dashboard">Dashboard</NavLink><NavLink to="/leaderboard">Leaderboard</NavLink><button className="btn btn-link" onClick={()=>setEmail(null)}>Logout</button></>:<><NavLink to="/login">Login</NavLink><NavLink to="/register">Register</NavLink></>}
<button className="btn btn-sm btn-outline-primary" aria-label="Toggle theme" onClick={()=>setDark(!dark)}>{dark?<Sun size={16}/>:<Moon size={16}/>}</button></nav>
<main className="container py-4">{children}</main><footer id="about">QuizMaster is a practice quiz app. <a href="mailto:hello@quizmaster.example">Contact us</a></footer></>}
const Private=({children})=>useApp().user?children:<Navigate to="/login"/>

function Cards(){const[q,setQ]=useState(''),[lv,setLv]=useState('');const list=categories.filter(c=>c.name.toLowerCase().includes(q.toLowerCase())&&(!lv||c.level===lv));return <>
<div className="d-flex gap-2 my-3"><input className="form-control" placeholder="Search categories" value={q} onChange={e=>setQ(e.target.value)}/><select className="form-select w-auto" value={lv} onChange={e=>setLv(e.target.value)}><option value="">All levels</option>{['Easy','Medium','Hard'].map(l=><option key={l}>{l}</option>)}</select></div>
<div className="row g-3">{list.map(c=><div className="col-md-4" key={c.id}><div className="box h-100"><Code2/><h3>{c.name}</h3><p>{c.desc}</p><p>{COUNT} questions, {c.level}</p><Link className="btn btn-primary" to={'/instructions/'+c.id}>Start quiz</Link></div></div>)}{!list.length&&<p>No categories match. Try another search.</p>}</div></>}

function Home(){const{history,users}=useApp();return <><section className="hero"><h1>Test Your Knowledge, Challenge Yourself!</h1><p>Twenty questions, twenty minutes, instant feedback.</p><Link className="btn btn-light btn-lg" to="/categories">Start quiz</Link></section>
<p className="text-center my-3">{categories.length} quizzes, {categories.length*COUNT} questions per full round, {users.length} participants on this device</p>
<h2>How it works</h2><ol><li>Register and log in.</li><li>Pick a category and answer 20 questions.</li><li>Review your score and explanations.</li></ol><h2>Featured categories</h2><Cards/></>}

function Auth({register}){const{users,setUsers,setEmail}=useApp(),go=useNavigate();const[f,setF]=useState({name:'',email:'',password:'',confirm:''}),[err,setErr]=useState('')
const submit=e=>{e.preventDefault();const email=f.email.trim().toLowerCase(),found=users.find(u=>u.email===email)
if(register){const m=!f.name.trim()?'Enter your full name.':f.password.length<6?'Use at least 6 characters.':f.password!==f.confirm?'Passwords do not match.':found?'That email is already registered.':'';if(m)return setErr(m);setUsers([...users,{name:f.name.trim(),email,password:f.password}])}
else if(!found||found.password!==f.password)return setErr('Wrong email or password.')
setEmail(email);go('/dashboard')}
const field=(k,label,type='text')=><input key={k} required className="form-control mb-2" type={type} placeholder={label} aria-label={label} value={f[k]} onChange={e=>setF({...f,[k]:e.target.value})}/>
return <form className="box narrow" onSubmit={submit}><h2>{register?'Register':'Login'}</h2>{register&&field('name','Full name')}{field('email','Email address','email')}{field('password','Password','password')}{register&&field('confirm','Confirm password','password')}{err&&<p className="text-danger" role="alert">{err}</p>}<button className="btn btn-primary w-100">{register?'Register':'Login'}</button></form>}

function Dashboard(){const{user,history}=useApp(),mine=history.filter(r=>r.email===user.email);return <div className="dash"><aside className="box"><NavLink to="/dashboard">Overview</NavLink><NavLink to="/categories">Categories</NavLink><NavLink to="/leaderboard">Leaderboard</NavLink></aside><div><h2>Welcome, {user.name}</h2>
<div className="d-flex gap-3 flex-wrap">{[['Attempts',mine.length],['Average',avg(mine)+'%'],['Highest',Math.max(0,...mine.map(r=>r.pct))+'%']].map(([a,b])=><div className="box" key={a}>{a}<h3>{b}</h3></div>)}</div>
<h4 className="mt-3">Recent attempts</h4>{!mine.length&&<p>No attempts yet. Start your first quiz.</p>}{mine.slice(0,5).map(r=><p key={r.id}><Link to={'/result/'+r.id}>{r.cat}: {r.pct}%</Link></p>)}<Link className="btn btn-primary" to="/categories">Start new quiz</Link><Cards/></div></div>}

function Instructions(){const{id}=useParams(),go=useNavigate();if(!questions[id])return <Navigate to="/categories"/>;return <div className="box narrow"><h2>Before you start</h2><ul><li>20 questions in 20 minutes</li><li>1 mark per correct answer</li><li>No negative marking; unanswered scores 0</li><li>Pass mark is 50%</li><li>The quiz submits itself when time ends</li></ul><button className="btn btn-outline-primary me-2" onClick={()=>go(-1)}>Back</button><Link className="btn btn-primary" to={'/quiz/'+id}>Start quiz</Link></div>}

function Quiz(){const{id}=useParams(),go=useNavigate(),{user,history,setHistory}=useApp()
const[qs]=useState(()=>shuffle(questions[id]||[]).slice(0,COUNT).map(([q,c,a,b,d,why])=>({q,c,why,opts:shuffle([c,a,b,d])})))
const[start]=useState(Date.now),[now,setNow]=useState(Date.now),[i,setI]=useState(0),[ans,setAns]=useState({}),[confirm,setConfirm]=useState(false)
const left=Math.max(0,SECONDS-Math.floor((now-start)/1000)),done=Object.keys(ans).length
useEffect(()=>{const t=setInterval(()=>setNow(Date.now()),500);return()=>clearInterval(t)},[])
const submit=()=>{const correct=qs.filter((x,n)=>ans[n]===x.c).length,r={id:String(start),email:user.email,cat:categories.find(c=>c.id===id).name,catId:id,qs,ans,correct,wrong:done-correct,total:qs.length,pct:Math.round(correct/qs.length*100),time:SECONDS-left};setHistory([r,...history]);go('/result/'+r.id,{replace:true})}
useEffect(()=>{if(!left&&qs.length)submit()},[left])
if(!qs.length)return <Navigate to="/categories"/>
return <div className="box"><div className="d-flex justify-content-between"><b>Question {i+1} of {qs.length}</b><b role="timer">{Math.floor(left/60)}:{String(left%60).padStart(2,'0')}</b></div><h3 className="my-3">{qs[i].q}</h3>
{qs[i].opts.map(o=><label className={'opt'+(ans[i]===o?' sel':'')} key={o}><input type="radio" name={'q'+i} checked={ans[i]===o} onChange={()=>setAns({...ans,[i]:o})}/> {o}</label>)}
<div className="d-flex gap-2 flex-wrap my-3">{qs.map((_,n)=><button key={n} className={'btn btn-sm '+(ans[n]?'btn-success':'btn-outline-secondary')+(n===i?' current':'')} onClick={()=>setI(n)}>{n+1}</button>)}</div>
<p>Answered {done}, unanswered {qs.length-done}, remaining after this one {qs.length-i-1}</p>
<button className="btn btn-outline-primary me-2" disabled={!i} onClick={()=>setI(i-1)}>Previous</button><button className="btn btn-outline-primary me-2" disabled={i===qs.length-1} onClick={()=>setI(i+1)}>Next</button><button className="btn btn-primary" onClick={()=>setConfirm(true)}>Submit quiz</button>
{confirm&&<div className="overlay"><div className="box" role="dialog"><p>Submit with {qs.length-done} unanswered?</p><button className="btn btn-outline-primary me-2" onClick={()=>setConfirm(false)}>Keep working</button><button className="btn btn-primary" onClick={submit}>Submit quiz</button></div></div>}</div>}

function Result({review}){const{id}=useParams(),{history,user}=useApp(),r=history.find(x=>x.id===id&&x.email===user.email);if(!r)return <Navigate to="/dashboard"/>
if(review)return <><h2>Review answers</h2>{r.qs.map((x,n)=><div className="box mb-3" key={n}><h5>{n+1}. {x.q}</h5>{x.opts.map(o=><div key={o} className={'opt'+(o===x.c?' good':o===r.ans[n]?' bad':'')}>{o}</div>)}<p>Your answer: {r.ans[n]||'Not answered'}<br/>{x.why}</p></div>)}<Link to={'/result/'+id}>Back to result</Link></>
return <div className="box narrow"><h2>{r.pct>=50?'You passed':'Not passed yet'}</h2><p>{r.pct>=80?'Excellent work.':r.pct>=50?'Good effort. Review the misses.':'Review the explanations and try again.'}</p><div className="progress mb-3"><div className="progress-bar" style={{width:r.pct+'%'}}>{r.pct}%</div></div>
<ul><li>Total questions: {r.total}</li><li>Correct: {r.correct}</li><li>Wrong: {r.wrong}</li><li>Unanswered: {r.total-r.correct-r.wrong}</li><li>Marks: {r.correct}/{r.total}</li><li>Time: {r.time} seconds</li></ul>
<Link className="btn btn-primary me-2" to={'/review/'+id}>Review answers</Link><Link className="btn btn-outline-primary me-2" to={'/quiz/'+r.catId}>Retake quiz</Link><Link to="/dashboard">Back to dashboard</Link></div>}

function Leaderboard(){const{users,history,user}=useApp()
const demo=[{name:'Asha (demo)',n:8,a:88},{name:'Ravi (demo)',n:5,a:74},{name:'Meena (demo)',n:6,a:61}]
const rows=[...demo,...users.map(u=>{const h=history.filter(r=>r.email===u.email);return{name:u.name,email:u.email,n:h.length,a:avg(h)}})].sort((x,y)=>y.a-x.a)
return <div className="box table-responsive"><h2>Leaderboard</h2><table className="table"><thead><tr><th>Rank</th><th>Student</th><th>Quizzes</th><th>Average</th></tr></thead><tbody>{rows.map((r,i)=><tr key={i} className={r.email===user.email?'table-primary':''}><td>{i+1}</td><td>{r.name}</td><td>{r.n}</td><td>{r.a}%</td></tr>)}</tbody></table></div>}

function App(){const[users,setUsers]=useStored('qm_users',[]),[email,setEmail]=useStored('qm_session',null),[history,setHistory]=useStored('qm_history',[]),[dark,setDark]=useStored('qm_dark',false)
useEffect(()=>{document.documentElement.dataset.bsTheme=dark?'dark':'light'},[dark])
const user=users.find(u=>u.email===email),P=el=><Private>{el}</Private>
return <Ctx.Provider value={{users,setUsers,user,setEmail,history,setHistory,dark,setDark}}><BrowserRouter><Layout><Routes>
<Route path="/" element={<Home/>}/><Route path="/categories" element={<Cards/>}/><Route path="/login" element={<Auth key="l"/>}/><Route path="/register" element={<Auth key="r" register/>}/>
<Route path="/dashboard" element={P(<Dashboard/>)}/><Route path="/instructions/:id" element={P(<Instructions/>)}/><Route path="/quiz/:id" element={P(<Quiz/>)}/><Route path="/result/:id" element={P(<Result/>)}/><Route path="/review/:id" element={P(<Result review/>)}/><Route path="/leaderboard" element={P(<Leaderboard/>)}/><Route path="*" element={<Navigate to="/"/>}/>
</Routes></Layout></BrowserRouter></Ctx.Provider>}
createRoot(document.getElementById('root')).render(<App/>)
