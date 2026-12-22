'use client';
import {useRef,useState,useEffect,memo} from 'react';
import './kinetic.css';
import {createPortal} from 'react-dom';
import markup from './visual.json';
import {speakers} from '../lib/speakers';
const themes=[['Vendas','Conexão que converte','Conversas sobre negociação, influência e relacionamento.'],['Branding','Marcas que deixam marca','Posicionamento, percepção e construção de valor.'],['Comunicação','Ideias que encontram voz','Clareza, presença e conexão com diferentes públicos.'],['Performance','Evolução em movimento','Disciplina, consistência e superação de desafios.'],['Marketing','Atenção que vira valor','Estratégias para aproximar marcas e pessoas.'],['Liderança','Pessoas que movem pessoas','Cultura, gestão e desenvolvimento de equipes.']];
const themePhotos={Vendas:'/speakers/rodrigo-cardoso.webp',Branding:'/speakers/eduardo-heluany.webp',Comunicação:'/speakers/fernando-freitas.webp',Performance:'/speakers/tathi-deandhela.webp',Marketing:'/speakers/fernando-miranda-dsx.jpg',Liderança:'/speakers/marcio-giacobelli.webp'};

const Layout=memo(function Layout(){return <div dangerouslySetInnerHTML={{__html:markup}}/>});
const whatsapp=text=>'https://wa.me/5551985402367?text='+encodeURIComponent(text);
const Arrow=()=> <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M5 19 19 5M5 5h14v14"/></svg>;
export default function KineticTalkers({logo}){
 const modal=useRef(null),last=useRef(null);const [topic,setTopic]=useState(null);const [person,setPerson]=useState(speakers[0]);
 function open(e,t=null,name=speakers[0]){last.current=e.target.closest("a,button");setTopic(t);setPerson(name);modal.current.showModal();document.body.style.overflow='hidden';}
 function close(){modal.current.close();}
 function restored(){document.body.style.overflow='';last.current?.focus();}

 const [slot,setSlot]=useState(null);
 const [menu,setMenu]=useState(false);
 useEffect(()=>{setSlot(document.getElementById('more'))},[]);
 function handle(e){
 const a=e.target.closest('[data-person]');
 if(a){e.preventDefault();open(e,null,speakers[+a.dataset.person])}
 if(e.target.closest('[data-menu]'))setMenu(m=>!m)
 if(e.target.closest('a'))setMenu(false)
 }
 return <div className="talk" onClick={handle} onKeyDown={e=>{if(e.key==='Escape')setMenu(false);if(e.target.closest('[data-menu]')&&['Enter',' '].includes(e.key)){e.preventDefault();setMenu(m=>!m)}}}>
 <link rel="stylesheet" href="/visual/layout.css"/>
 <Layout/>
 {menu&&<nav className="mobileNav"><a href="#sobre">Sobre</a><a href="#palestrantes">Palestrantes</a><a href="#temas">Temas</a><a href="#curadoria">Curadoria</a><a href="#contato">Vamos conversar</a></nav>}
 {slot&&createPortal(<div className="extra">
 <div className="topics">{themes.map(t=><button key={t[0]} onClick={e=>open(e,t)}><img loading="lazy" alt="" src={themePhotos[t[0]]}/><span>{t[0]} <Arrow/></span></button>)}</div>
 <section className="kt-curation kt-wrap" id="curadoria"><div><small className="kt-label">Curadoria é inteligência de escolha</small><h2>Um nome chama atenção.<br/><span>A escolha certa<br/>faz sentido.</span></h2><div className="kt-curation-sculpture" aria-hidden="true"><i/><i/><i/></div></div><div className="kt-curation-copy"><p className="kt-curation-lead">A pergunta não é apenas quem estará no palco. É o que precisa acontecer com quem está na plateia.</p><p>Antes de sugerir um nome, entendemos o momento da empresa, o perfil do público e a transformação que o encontro pretende iniciar. A partir daí, conectamos mensagem, repertório e presença.</p><article><small>01 / ADERÊNCIA</small><h3>Relevância para o seu contexto.</h3><p>Um excelente profissional pode não ser a melhor escolha para toda audiência. Consideramos tema, linguagem e formato para construir uma indicação coerente.</p></article><article><small>02 / INTENÇÃO</small><h3>Conteúdo que conversa com o objetivo.</h3><p>Convenção comercial, encontro de lideranças ou evento de marca: cada ocasião pede um tipo de conversa. A seleção acompanha essa intenção.</p></article><article><small>03 / ACOMPANHAMENTO</small><h3>A conexão continua após a escolha.</h3><p>Da consulta de agenda aos alinhamentos entre empresa, organização e palestrante, acompanhamos as etapas para que o briefing chegue ao palco com clareza.</p></article></div></section> <section className="kt-faq kt-wrap" id="recursos"><small className="kt-label">Antes do próximo passo</small><h2>Vamos esclarecer.</h2>{[['Atendem eventos em todo o Brasil?','A curadoria atende empresas, agências, congressos e organizadores em todo o país. Cidade, deslocamento e formato entram no planejamento e na proposta.'],['A palestra pode ser personalizada?','A possibilidade depende do profissional e do projeto. Quando a personalização é importante, consideramos esse critério desde a seleção e alinhamos o escopo previamente.'],['Com quanto tempo de antecedência devo procurar?','Quanto antes, maior a liberdade de escolha. Para prazos curtos, avaliamos a disponibilidade real e as condições de entrega.'],['Como escolher o palestrante?','Começamos pelo objetivo do evento, pelo público e pela mensagem. A curadoria cruza essas informações com o repertório e o perfil de cada profissional.'],['Posso solicitar outro tema ou palestrante?','Sim. Conte o que você procura para avaliarmos os perfis e a disponibilidade adequados ao seu evento.'],['Como consultar valores e disponibilidade?','Envie a data, a cidade, o formato e o perfil da audiência. Cachê, logística e condições são apresentados na proposta, após a consulta de disponibilidade.']].map(x=><details key={x[0]}><summary>{x[0]}<span>+</span></summary><p>{x[1]}</p></details>)}</section>

 </div>,slot)}
 <div className="kt"><div className="kt-footer-bottom"><a href="#top">talkers.</a><a href="mailto:contato@talkers.com.br">contato@talkers.com.br</a><span>© {new Date().getFullYear()} Talkers</span></div>
 <dialog className="kt-dialog" ref={modal} onClose={restored} onClick={e=>{if(e.target===e.currentTarget)close()}} aria-labelledby="kt-modal-title"><button className="kt-close" onClick={close} aria-label="Fechar perfil">×</button>{topic?<div className="kt-topic-detail"><small className="kt-label">Temas para seu evento</small><h2 id="kt-modal-title">{topic[0]}</h2><h3>{topic[1]}</h3><p>{topic[2]}</p><p>Conte o objetivo, a data e o perfil da sua audiência. Nossa curadoria ajuda a encontrar um palestrante alinhado ao seu momento.</p><a className="kt-pill" href={whatsapp('Olá, Sandro! Quero uma palestra sobre '+topic[0])}>Solicitar curadoria <Arrow/></a></div>:<div className="kt-profile"><img src={person.image} alt={'Retrato de '+person.name}/><div><small className="kt-label">Conheça nossos talkers</small><h2 id="kt-modal-title">{person.name}</h2><h3>{person.role}</h3><p>{person.bio}</p><div className="kt-tags">{person.role.split(' · ').map(tag=><span key={tag}>{tag}</span>)}</div><p className="kt-profile-note">Conteúdo e formato alinhados ao briefing. Participação sujeita à confirmação de agenda.</p><a className="kt-pill" href={whatsapp('Olá, Sandro! Quero contratar '+person.name+' para o meu evento. Podemos conversar sobre datas e valores?')}>Contrate aqui <Arrow/></a></div></div>}</dialog>
 </div></div>
}
