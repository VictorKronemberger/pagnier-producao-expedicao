const fold=value=>String(value??'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
export function isLabelProduct(value={}){
 return /\b(etiquetas?|rotulos?)\b/.test(fold([value.produto,value.descricaoProduto,value.descricao,value.name,value.tipoProduto,value.nomeTipoProduto,value.type,value.grupoProduto,value.nomeGrupoProduto,value.group].filter(Boolean).join(' ')));
}
export function isLabelOP(op,state){
 const id=op.productId??op.idProduto??state.opLotSources?.[op.id??op.nome]?.product;
 return isLabelProduct(op)||isLabelProduct(state.products?.[id]);
}
export function observeLabelOP(state,op,now){
 const name=String(op.nome??op.id??'');
 if(!/^OP[0-9]+$/.test(name))return;
 const company=Number(op.idEmpresa??op.companyId);
 const status=fold(op.status??op.situacaoNomus);
 if(company!==1||['cancelada','encerrada'].includes(status)||!isLabelOP(op,state)){
  delete state.labelAlerts?.[name];return;
 }
 const id=op.idProduto??op.productId??state.opLotSources?.[name]?.product;
 const product=state.products?.[id];
 state.labelAlerts??={};
 state.labelAlerts[name]={id:name,produto:String(op.descricaoProduto??op.produto??product?.name??''),sku:String(op.codigoProduto??op.sku??product?.sku??''),status:String(op.status??op.situacaoNomus??''),detectedAt:state.labelAlerts[name]?.detectedAt??now,checkedAt:now,orderIds:(op.itensPedido??[]).map(i=>i.idPedido).filter(Number.isInteger)};
}
export function labelWarnings(state){
 return Object.values(state.labelAlerts??{}).map(({orderIds,...alert})=>({...alert,pedidos:(orderIds??[]).map(id=>state.orders?.[id]?.code).filter(Boolean)})).sort((a,b)=>a.id.localeCompare(b.id,'pt-BR',{numeric:true}));
}
// Only ERP-derived display/cache records are filtered; manual shipping documents stay intact.
export function withoutLabels(state){
 const keep=op=>{if(!isLabelOP(op,state))return true;observeLabelOP(state,op,state.lastChecked??'');return false;};
 state.snapshot.grupos=state.snapshot.grupos.map(g=>({...g,ordens:g.ordens.filter(keep)}));
 state.snapshot.semVinculo=state.snapshot.semVinculo.filter(keep);
 for(const g of Object.values(state.pendingCompanyGroups??{}))g.ordens=g.ordens.filter(keep);
 for(const [id,entry] of Object.entries(state.pendingOps??{}))if(!keep(entry.op))delete state.pendingOps[id];
 return state;
}
