import styles from './label-op-warning.module.css';
export type LabelWarning={id:string;sku:string;produto:string;status:string;pedidos:string[];checkedAt:string};
export default function LabelOPWarning({warnings=[]}:{warnings?:LabelWarning[]}){
 if(!warnings.length)return null;
 return <section className={styles.warning} aria-label="OPs de etiqueta para corrigir">
  <strong role="status">{warnings.length} {warnings.length===1?'OP de etiqueta detectada':'OPs de etiqueta detectadas'} — corrigir no Nomus</strong>
  <p>Essas ordens foram criadas para etiquetas e precisam de revisão. Estão fora da produção e da expedição.</p>
  <details><summary>Ver ordens para corrigir</summary><ul>{warnings.map(op=><li key={op.id}><strong>{op.id}</strong>{op.sku&&<span> · {op.sku}</span>}<div>{op.produto}</div>{op.pedidos.length>0&&<div>Pedido: {op.pedidos.join(', ')}</div>}<small>{op.status||'Situação não informada'}{op.checkedAt&&' · Conferida em '+new Date(op.checkedAt).toLocaleString('pt-BR',{timeZone:'America/Sao_Paulo'})}</small></li>)}</ul></details>
 </section>;
}
