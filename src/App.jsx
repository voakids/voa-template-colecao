import { useState } from "react";

const C = {
  bg:"#0E0C0A", bg2:"#1A1714", bg3:"#16130F",
  gold:"#C9A97A", cream:"#F5EFE6", muted:"#A89880",
  dim:"#6B5E52", rule:"#2A2520",
  pv:"#9E8A6E", oi:"#6E7E8A", baby:"#7A9E8A", nat:"#8E6E6E", mae:"#9E8A9E",
};

const COLECOES = [
  { id:"pv",   nome:"Primavera/Verão",  sub:"Flores que ela ainda vai lembrar", cor:C.pv,   emoji:"🌸", meses:"Maio → Setembro" },
  { id:"oi",   nome:"Outono/Inverno",   sub:"Afeto que aquece",                 cor:C.oi,   emoji:"❄️", meses:"Novembro → Março" },
  { id:"baby", nome:"Coleção Baby",     sub:"O começo da história",             cor:C.baby, emoji:"🌱", meses:"Setembro → Janeiro" },
  { id:"nat",  nome:"Natal & Família",  sub:"No álbum da vovó",                 cor:C.nat,  emoji:"🎄", meses:"Julho → Novembro" },
  { id:"mae",  nome:"Dia das Mães",     sub:"Cápsula emocional",                cor:C.mae,  emoji:"💜", meses:"Fevereiro → Maio" },
];

const ETAPAS = [
  { id:"pesquisa",   sem:"Sem. 16–15", nome:"Pesquisa & Inspiração",    resp:["Estilo","Pamella"] },
  { id:"moodboard",  sem:"Sem. 14–13", nome:"Moodboard & Conceito",     resp:["Estilo","Pamella"] },
  { id:"tecidos",    sem:"Sem. 12–11", nome:"Tecidos & Aviamentos",     resp:["Estilo","Gestora"] },
  { id:"briefing",   sem:"Sem. 10",    nome:"Briefing Fornecedor",      resp:["Gestora","Estilo"] },
  { id:"amostras",   sem:"Sem. 8–9",   nome:"Amostras / Protótipos",    resp:["Estilo","Pamella"] },
  { id:"aprovacao",  sem:"Sem. 7",     nome:"Aprovação Final",          resp:["Pamella","Gestora"] },
  { id:"producao",   sem:"Sem. 6",     nome:"Produção em Massa",        resp:["Gestora"] },
  { id:"sessao",     sem:"Sem. 5",     nome:"Sessão Fotográfica",       resp:["Estilo","Marketing","Assistente"] },
  { id:"qc",         sem:"Sem. 4",     nome:"Recebimento & QC",         resp:["Estilo","Gestora","Assistente"] },
  { id:"edicao",     sem:"Sem. 3–2",   nome:"Edição & Conteúdo",        resp:["Marketing","Pamella"] },
  { id:"lancamento", sem:"Sem. 1",     nome:"▶ LANÇAMENTO",             resp:["Todo o time"] },
];

const STATUS_OPT = ["Não iniciado","Em andamento","Concluído","Atrasado","Bloqueado"];
const STATUS_COR = {
  "Não iniciado": { bg:"#1E1A16", txt:"#6B5E52" },
  "Em andamento": { bg:"#162016", txt:"#7A9E7E" },
  "Concluído":    { bg:"#121820", txt:"#7A8BA0" },
  "Atrasado":     { bg:"#1A1010", txt:"#C47A7A" },
  "Bloqueado":    { bg:"#1A1020", txt:"#9A7AAA" },
};

const CAMPOS_BRIEFING = [
  { id:"nome_col",   label:"Nome da Coleção",      tipo:"text",     ph:"ex: Coleção Outono 2025 — Afeto que Aquece" },
  { id:"narrativa",  label:"Narrativa / Conceito",  tipo:"textarea", ph:"A história emocional desta coleção. O que ela representa para a mãe que vai comprar..." },
  { id:"paleta",     label:"Paleta de Cores",        tipo:"text",     ph:"ex: Terracota suave, verde musgo, cru, dourado velho" },
  { id:"pecas_key",  label:"Peças-Chave",            tipo:"textarea", ph:"As 5–8 peças principais da coleção. ex: Vestido laise rosa, Conjunto menino tweed..." },
  { id:"faixa_etaria",label:"Faixa Etária / Linha", tipo:"text",     ph:"ex: 2 a 12 anos — menina e menino" },
  { id:"ref_visuais",label:"Referências Visuais",    tipo:"textarea", ph:"Marcas, imagens, estações que inspiram. Links de Pinterest, Instagram..." },
  { id:"fornecedor", label:"Fornecedor Principal",   tipo:"text",     ph:"Nome e contato do fornecedor responsável" },
  { id:"prazo_ent",  label:"Prazo de Entrega das Peças", tipo:"text", ph:"ex: Última semana de agosto" },
  { id:"data_foto",  label:"Data da Sessão Fotográfica", tipo:"text", ph:"ex: 05/09/2025" },
  { id:"data_lanc",  label:"Data de Lançamento",    tipo:"text",     ph:"ex: 15/09/2025" },
  { id:"orcamento",  label:"Orçamento de Produção (R$)", tipo:"text", ph:"ex: R$ 18.000" },
  { id:"obs",        label:"Observações / Alertas", tipo:"textarea", ph:"Pontos de atenção, restrições, interligações com outras coleções..." },
];

const NOTION_GUIDE = [
  {
    titulo:"1. Criar o banco de dados 'Briefings de Coleção'",
    passos:[
      "No Notion: '+ Add a page' → 'Briefings de Coleção' → Database Full Page",
      "Adicionar propriedade: Nome da Coleção → Title (já existe)",
      "Adicionar: Tipo de Coleção → Select (P/V / O/I / Baby / Natal / Mães / Ateliê)",
      "Adicionar: Status Geral → Select (Pesquisa / Moodboard / Produção / Foto / Lançado)",
      "Adicionar: Data de Lançamento → Date",
      "Adicionar: Data de Início do Processo → Date (16 semanas antes)",
      "Adicionar: Fornecedor → Text",
      "Adicionar: Responsável Estilo → Person",
      "Adicionar: Orçamento → Number (moeda)",
      "Adicionar: Aprovação Pamella → Checkbox",
      "Adicionar: Narrativa → Text (campo longo)",
      "Adicionar: Paleta → Text",
      "Adicionar: Peças-chave → Text",
    ]
  },
  {
    titulo:"2. Criar o banco de dados 'Etapas por Coleção'",
    passos:[
      "Criar nova página: 'Etapas de Coleção' → Database Full Page",
      "Adicionar: Etapa → Title (Pesquisa, Moodboard, Tecidos...)",
      "Adicionar: Coleção → Relation (conecta ao banco de Briefings)",
      "Adicionar: Status → Select (Não iniciado / Em andamento / Concluído / Atrasado)",
      "Adicionar: Responsável → Person (multi)",
      "Adicionar: Semana → Select (Sem. 16 / Sem. 14 / Sem. 12 / ...)",
      "Adicionar: Entrega → Text (o que precisa ser entregue)",
      "Adicionar: Data de vencimento → Date",
      "Adicionar: Observações → Text",
    ]
  },
  {
    titulo:"3. Vincular no Painel da Pamella",
    passos:[
      "Na página HOME do Notion, adicionar: /linked view of database",
      "Selecionar: Briefings de Coleção",
      "Filtro: Aprovação Pamella = não marcado (mostra o que espera aprovação)",
      "Adicionar outra Linked View: Etapas de Coleção",
      "Filtro: Status = Atrasado (alerta imediato de atrasos)",
      "Adicionar: Status = Em andamento (visão do que está ativo)",
    ]
  },
];

export default function NotionTemplate() {
  const [aba, setAba] = useState("briefing");
  const [colSel, setColSel] = useState("pv");
  const [dados, setDados] = useState({});
  const [status, setStatus] = useState({});
  const [notif, setNotif] = useState(null);
  const [guiaStep, setGuiaStep] = useState(0);

  const col = COLECOES.find(c => c.id === colSel);
  const upDado = (id, val) => setDados(d => ({ ...d, [`${colSel}_${id}`]: val }));
  const getDado = (id) => dados[`${colSel}_${id}`] || "";
  const upStatus = (etId, val) => setStatus(s => ({ ...s, [`${colSel}_${etId}`]: val }));
  const getStatus = (etId) => status[`${colSel}_${etId}`] || "Não iniciado";

  const salvar = () => {
    setNotif("Briefing salvo ✓");
    setTimeout(() => setNotif(null), 2000);
  };

  const progresso = ETAPAS.filter(e => getStatus(e.id) === "Concluído").length;
  const pct = Math.round((progresso / ETAPAS.length) * 100);

  return (
    <div style={{ minHeight:"100vh", background:C.bg, color:"#D4C9BB",
      fontFamily:"'Lora',Georgia,serif", overflowX:"hidden" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,600;1,400&family=Lora:wght@400;500&display=swap');
        *{box-sizing:border-box;margin:0;padding:0}
        ::-webkit-scrollbar{width:4px}::-webkit-scrollbar-thumb{background:#C9A97A55;border-radius:2px}
        button{cursor:pointer}input,textarea,select{outline:none}
        .tab{background:none;border:none;font-family:'Lora',Georgia,serif;font-size:11px;
          letter-spacing:2px;text-transform:uppercase;padding:8px 14px;transition:color .2s}
        .tab:hover{color:#C9A97A !important}
        .col-chip{transition:all .2s;cursor:pointer}
        .col-chip:hover{transform:translateY(-2px)}
        .et-row{transition:background .15s}.et-row:hover{background:#1E1A16 !important}
        @keyframes fi{from{opacity:0;transform:translateY(-4px)}to{opacity:1;transform:none}}
        .ni{animation:fi .25s ease}
        textarea{resize:vertical}
      `}</style>

      {notif && <div className="ni" style={{ position:"fixed",top:14,right:14,zIndex:9999,
        background:C.bg2,border:`1px solid ${C.gold}66`,borderLeft:`3px solid ${C.gold}`,
        padding:"9px 16px",borderRadius:3,fontSize:12,color:C.cream }}>{notif}</div>}

      {/* Header */}
      <div style={{ background:C.bg2,borderBottom:`1px solid ${C.rule}`,padding:"14px 20px",
        display:"flex",alignItems:"center",justifyContent:"space-between",gap:10,flexWrap:"wrap" }}>
        <div>
          <span style={{ fontFamily:"'Playfair Display',Georgia,serif",fontSize:22,
            color:C.cream,letterSpacing:-0.5 }}>Voá</span>
          <span style={{ fontSize:9,color:C.dim,letterSpacing:3,textTransform:"uppercase",
            marginLeft:10 }}>Template de Coleção</span>
        </div>
        <div style={{ display:"flex",gap:2 }}>
          {[["briefing","Briefing"],["etapas","Etapas"],["notion","Como no Notion"]].map(([id,lb])=>(
            <button key={id} className="tab" onClick={()=>setAba(id)}
              style={{ color:aba===id?C.gold:C.dim,
                borderBottom:aba===id?`1px solid ${C.gold}`:"1px solid transparent" }}>{lb}</button>
          ))}
        </div>
        <button onClick={salvar} style={{ background:`${C.gold}22`,border:`1px solid ${C.gold}55`,
          color:C.gold,borderRadius:2,padding:"7px 16px",fontSize:11,letterSpacing:2,
          textTransform:"uppercase",fontFamily:"Georgia,serif" }}>Salvar</button>
      </div>

      {/* Seletor de coleção */}
      <div style={{ background:C.bg3,borderBottom:`1px solid ${C.rule}`,
        padding:"12px 20px",display:"flex",gap:8,flexWrap:"wrap" }}>
        {COLECOES.map(c=>(
          <button key={c.id} className="col-chip" onClick={()=>setColSel(c.id)}
            style={{ background:colSel===c.id?`${c.cor}33`:"transparent",
              border:`1px solid ${colSel===c.id?c.cor:C.rule}`,
              color:colSel===c.id?c.cor:C.dim,borderRadius:3,padding:"6px 14px",
              fontSize:10,fontFamily:"Georgia,serif",display:"flex",alignItems:"center",gap:6 }}>
            <span>{c.emoji}</span>
            <span>{c.nome}</span>
          </button>
        ))}
      </div>

      <div style={{ maxWidth:900,margin:"0 auto",padding:"24px 18px 60px" }}>

        {/* Cabeçalho da coleção selecionada */}
        <div style={{ background:C.bg2,border:`1px solid ${col.cor}44`,
          borderTop:`3px solid ${col.cor}`,borderRadius:3,padding:"16px 20px",marginBottom:20 }}>
          <div style={{ display:"flex",alignItems:"center",justifyContent:"space-between",
            flexWrap:"wrap",gap:10 }}>
            <div>
              <div style={{ fontFamily:"'Playfair Display',Georgia,serif",fontSize:20,
                color:C.cream,marginBottom:3 }}>{col.emoji} {col.nome}</div>
              <div style={{ fontSize:11,color:col.cor,fontStyle:"italic" }}>{col.sub}</div>
              <div style={{ fontSize:9,color:C.dim,letterSpacing:1,marginTop:4 }}>
                Processo: {col.meses}
              </div>
            </div>
            {aba==="etapas" && (
              <div style={{ textAlign:"center" }}>
                <div style={{ fontSize:28,color:col.cor,
                  fontFamily:"'Playfair Display',Georgia,serif",lineHeight:1 }}>{pct}%</div>
                <div style={{ fontSize:9,color:C.dim,marginTop:2 }}>{progresso}/{ETAPAS.length} etapas</div>
                <div style={{ width:100,height:3,background:C.rule,borderRadius:2,marginTop:6 }}>
                  <div style={{ width:`${pct}%`,height:3,background:col.cor,borderRadius:2,
                    transition:"width .3s" }}/>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* ══ ABA BRIEFING ══════════════════════════════════════ */}
        {aba==="briefing" && (
          <div>
            <div style={{ fontSize:9,color:C.gold,letterSpacing:3,textTransform:"uppercase",
              marginBottom:6 }}>Briefing de Coleção</div>
            <div style={{ fontSize:13,color:C.muted,marginBottom:18,lineHeight:1.7,
              fontStyle:"italic" }}>
              Preencha este briefing antes de qualquer reunião com o fornecedor. <br/>
              É o documento-âncora de toda a coleção — toda decisão volta para cá.
            </div>
            {CAMPOS_BRIEFING.map((campo,i)=>(
              <div key={campo.id} style={{ marginBottom:14 }}>
                <div style={{ fontSize:9,color:col.cor,letterSpacing:2,textTransform:"uppercase",
                  fontFamily:"Georgia,serif",marginBottom:5 }}>{campo.label}</div>
                {campo.tipo==="textarea"?(
                  <textarea value={getDado(campo.id)}
                    onChange={e=>upDado(campo.id,e.target.value)}
                    placeholder={campo.ph} rows={3}
                    style={{ width:"100%",background:C.bg3,border:`1px solid ${C.rule}`,
                      color:C.cream,borderRadius:2,padding:"10px 12px",fontSize:11,
                      fontFamily:"Georgia,serif",lineHeight:1.6,
                      borderLeft:`2px solid ${col.cor}44` }}/>
                ):(
                  <input value={getDado(campo.id)}
                    onChange={e=>upDado(campo.id,e.target.value)}
                    placeholder={campo.ph}
                    style={{ width:"100%",background:C.bg3,border:`1px solid ${C.rule}`,
                      color:C.cream,borderRadius:2,padding:"10px 12px",fontSize:11,
                      fontFamily:"Georgia,serif",borderLeft:`2px solid ${col.cor}44` }}/>
                )}
              </div>
            ))}
            <button onClick={salvar}
              style={{ background:col.cor,color:C.bg,border:"none",borderRadius:2,
                padding:"10px 28px",fontSize:11,letterSpacing:2,textTransform:"uppercase",
                fontFamily:"Georgia,serif",marginTop:8 }}>
              Salvar Briefing
            </button>
          </div>
        )}

        {/* ══ ABA ETAPAS ════════════════════════════════════════ */}
        {aba==="etapas" && (
          <div>
            <div style={{ fontSize:9,color:C.gold,letterSpacing:3,textTransform:"uppercase",
              marginBottom:6 }}>Acompanhamento de Etapas</div>
            <div style={{ fontSize:13,color:C.muted,marginBottom:18,lineHeight:1.7,
              fontStyle:"italic" }}>
              Atualize o status de cada etapa conforme avança. <br/>
              Etapas em vermelho precisam de atenção imediata.
            </div>
            {ETAPAS.map((et,i)=>{
              const st = getStatus(et.id);
              const stCor = STATUS_COR[st] || STATUS_COR["Não iniciado"];
              const isLanc = et.id==="lancamento";
              return (
                <div key={et.id} className="et-row" style={{
                  display:"grid",gridTemplateColumns:"70px 1fr 180px 160px",
                  gap:0,marginBottom:4,background:C.bg2,borderRadius:3,
                  borderLeft:`${isLanc?3:1}px solid ${isLanc?col.cor:C.rule}`,
                  overflow:"hidden",
                }}>
                  <div style={{ padding:"12px 10px",background:C.bg3,
                    display:"flex",alignItems:"center",justifyContent:"center" }}>
                    <span style={{ fontSize:8,color:col.cor,letterSpacing:1,
                      textAlign:"center",lineHeight:1.3 }}>{et.sem}</span>
                  </div>
                  <div style={{ padding:"12px 14px" }}>
                    <div style={{ fontSize:12,color:isLanc?col.cor:C.cream,
                      fontWeight:isLanc?"500":"normal",marginBottom:3 }}>{et.nome}</div>
                    <div style={{ fontSize:10,color:C.dim }}>
                      {et.resp.join(" + ")}
                    </div>
                  </div>
                  <div style={{ padding:"10px 10px",display:"flex",
                    alignItems:"center",justifyContent:"center" }}>
                    <span style={{ background:stCor.bg,color:stCor.txt,
                      padding:"3px 10px",borderRadius:2,fontSize:9,
                      letterSpacing:1,whiteSpace:"nowrap" }}>{st}</span>
                  </div>
                  <div style={{ padding:"8px 10px",display:"flex",
                    alignItems:"center" }}>
                    <select value={st} onChange={e=>upStatus(et.id,e.target.value)}
                      style={{ background:C.bg,border:`1px solid ${C.rule}`,
                        color:C.cream,borderRadius:2,fontSize:10,padding:"4px 8px",
                        width:"100%",cursor:"pointer" }}>
                      {STATUS_OPT.map(s=><option key={s}>{s}</option>)}
                    </select>
                  </div>
                </div>
              );
            })}

            {/* Alertas */}
            {ETAPAS.some(e=>getStatus(e.id)==="Atrasado") && (
              <div style={{ background:"#1A1010",border:"1px solid #C47A7A44",
                borderLeft:"3px solid #C47A7A",borderRadius:"0 3px 3px 0",
                padding:"12px 16px",marginTop:16 }}>
                <div style={{ fontSize:9,color:"#C47A7A",letterSpacing:2,
                  textTransform:"uppercase",marginBottom:8 }}>⚠️ Etapas com Atraso</div>
                {ETAPAS.filter(e=>getStatus(e.id)==="Atrasado").map(e=>(
                  <div key={e.id} style={{ fontSize:11,color:"#C47A7A",marginBottom:4 }}>
                    → {e.nome} ({e.sem}) — acionar Pamella
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* ══ ABA NOTION ════════════════════════════════════════ */}
        {aba==="notion" && (
          <div>
            <div style={{ fontSize:9,color:C.gold,letterSpacing:3,textTransform:"uppercase",
              marginBottom:6 }}>Como Implementar no Notion</div>
            <div style={{ fontSize:13,color:C.muted,marginBottom:20,lineHeight:1.7,
              fontStyle:"italic" }}>
              Siga os passos abaixo para replicar este template diretamente no Notion.<br/>
              São 3 etapas — em 2 horas você terá o sistema funcionando.
            </div>

            {NOTION_GUIDE.map((sec,i)=>(
              <div key={i} style={{ marginBottom:14 }}>
                <div style={{ background:C.gold,padding:"8px 14px",borderRadius:"3px 3px 0 0" }}>
                  <span style={{ fontSize:10,color:C.bg,fontFamily:"Georgia,serif" }}>{sec.titulo}</span>
                </div>
                {sec.passos.map((p,j)=>(
                  <div key={j} style={{ display:"flex",gap:10,padding:"8px 14px",
                    background:j%2===0?C.bg2:C.bg3,
                    borderBottom:`1px solid ${C.rule}` }}>
                    <span style={{ color:C.gold,flexShrink:0,fontSize:11 }}>☐</span>
                    <span style={{ fontSize:11,color:C.muted,lineHeight:1.5 }}>{p}</span>
                  </div>
                ))}
              </div>
            ))}

            <div style={{ background:C.bg2,border:`1px solid ${C.gold}44`,
              borderLeft:`3px solid ${C.gold}`,borderRadius:"0 3px 3px 0",
              padding:"16px 20px",marginTop:8 }}>
              <div style={{ fontSize:9,color:C.gold,letterSpacing:2,textTransform:"uppercase",
                marginBottom:10 }}>💡 Propriedades de fórmula úteis no Notion</div>
              {[
                ["Dias até lançamento","=dateBetween(prop('Data de Lançamento'), now(), 'days')"],
                ["Início do processo","=dateSubtract(prop('Data de Lançamento'), 112, 'days')  // 16 semanas"],
                ["Status de urgência","=if(prop('Dias até lançamento') < 30, '🔴 Urgente', if(prop('Dias até lançamento') < 60, '🟡 Atenção', '🟢 OK'))"],
              ].map(([nome,formula],i)=>(
                <div key={i} style={{ marginBottom:10 }}>
                  <div style={{ fontSize:9,color:C.muted,marginBottom:3 }}>{nome}</div>
                  <div style={{ background:C.bg3,border:`1px solid ${C.rule}`,
                    borderRadius:2,padding:"6px 10px",fontSize:10,color:C.gold,
                    fontFamily:"monospace" }}>{formula}</div>
                </div>
              ))}
            </div>

            <div style={{ background:C.bg2,border:`1px solid ${C.rule}`,borderRadius:3,
              padding:"16px 20px",marginTop:14 }}>
              <div style={{ fontSize:9,color:C.gold,letterSpacing:2,textTransform:"uppercase",
                marginBottom:10 }}>📋 Propriedades do banco 'Etapas de Coleção'</div>
              <div style={{ display:"grid",gridTemplateColumns:"1fr 1fr",gap:8 }}>
                {[
                  ["Etapa","Title — nome da etapa (ex: Moodboard)"],
                  ["Coleção","Relation → banco de Briefings"],
                  ["Status","Select: Não iniciado / Em andamento / Concluído / Atrasado"],
                  ["Semana","Select: Sem. 16 / Sem. 14 / ... / Sem. 1"],
                  ["Responsável","Person (multi-select)"],
                  ["Data de vencimento","Date"],
                  ["Entrega esperada","Text — o que deve ser entregue"],
                  ["Observações","Text — alertas e bloqueios"],
                ].map(([prop,desc],i)=>(
                  <div key={i} style={{ background:C.bg3,borderRadius:2,padding:"8px 12px" }}>
                    <div style={{ fontSize:10,color:C.cream,marginBottom:3 }}>{prop}</div>
                    <div style={{ fontSize:9,color:C.dim,lineHeight:1.4 }}>{desc}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
