function WorkPage(){
const {PROJECTS}=window.PAM;
return <React.Fragment>
<Header active="Work"/>
<main className="wrap">
<section className="page-head">
<span className="eyebrow reveal">Selected work</span>
<h1 className="reveal d1">Work and the thinking behind it</h1>
<p className="reveal d2">A selection of projects, and the reasoning behind each one.</p>
</section>
<section className="section" style={{paddingTop:'40px'}}>
<div className="work-grid cols-2">
{PROJECTS.filter(p=>!p.experiment).map((p,i)=><ProjectCard key={p.slug} p={p} twoCol delay={(i%2)+1}/>)}
</div>
</section>
<section className="section" id="experiments" style={{paddingTop:'24px'}}>
<h2 className="reveal">Experiments</h2>
<p className="reveal" style={{maxWidth:'60ch',margin:'8px 0 24px'}}>Side explorations outside my product work.</p>
<div className="work-grid cols-2">
{PROJECTS.filter(p=>p.experiment).map((p,i)=><ProjectCard key={p.slug} p={p} twoCol delay={(i%2)+1}/>)}
</div>
</section>
</main>
<Footer/>
</React.Fragment>;
}
ReactDOM.createRoot(document.getElementById('root')).render(<WorkPage/>);
window.initReveal();
