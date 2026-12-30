import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import './style.css';
function App() {
 const [resume,setResume]=useState(''),[skills,setSkills]=useState('Python, SQL, Docker'),[result,setResult]=useState(null),[error,setError]=useState(''),[busy,setBusy]=useState(false),[feedback,setFeedback]=useState(false);
 async function analyze(e){e.preventDefault();setBusy(true);setError('');setResult(null);
 try{const r=await fetch('http://127.0.0.1:8080/analyze',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({resume,skills:skills.split(','),feedback})});const data=await r.json();if(!r.ok)throw new Error(data.error);setResult(data)}
 catch(e){setError(e.message)}finally{setBusy(false)}}
 return <main><header><h1>TalentLens</h1><p>Find skill gaps before applying.</p></header><form onSubmit={analyze}><label htmlFor="resume">Anonymized resume text</label><textarea id="resume" value={resume} onChange={e=>setResume(e.target.value)} required/><label htmlFor="skills">Target skills (comma separated)</label><input id="skills" value={skills} onChange={e=>setSkills(e.target.value)} required/><label><input type="checkbox" style={{width:"auto"}} checked={feedback} onChange={e=>setFeedback(e.target.checked)}/> Optional local AI suggestions (skill names only)</label><button disabled={busy}>{busy?'Analyzing…':'Analyze skills'}</button></form>{error&&<p role="alert">{error}</p>}{result&&<section aria-live="polite"><h2>{result.score}% keyword coverage</h2><p>Matches: {result.matched.join(', ')||'None'}</p><p>Gaps to review: {result.missing.join(', ')||'None'}</p><p>{result.note}</p>{result.feedback&&<p>{result.feedback}</p>}</section>}<small>Keyword coverage is not a hiring score. No external AI service is called in local mode.</small></main>
}
createRoot(document.getElementById('root')).render(<App/>);
