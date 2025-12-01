import React from 'react';

const DummyCard = ({title, img}:{title:string,img:string})=> (
  <div className="card">
    <img src={img} alt={title} />
    <h3 style={{marginTop:12}}>{title}</h3>
    <p style={{color:'var(--muted)'}}>Short summary of the project or dataset.</p>
  </div>
);

export default function Dashboard(){
  const images = ['/images/chart1.svg','/images/chart2.svg','/images/chart3.svg'];
  return (
    <div>
      <h2>Dashboard</h2>
      <div className="cards">
        {images.map((src,i)=>(<DummyCard key={i} title={`Project ${i+1}`} img={src} />))}
      </div>
      <div style={{marginTop:24}}>
        <h3>Carousel</h3>
        <div className="carousel">
          {images.concat(images).map((s,i)=>(
            <div key={i} style={{minWidth:260}} className="card"><img src={s} alt="slide"/><div style={{marginTop:8}}>Slide {i+1}</div></div>
          ))}
        </div>
      </div>
    </div>
  )
}
