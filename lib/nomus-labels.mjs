const fold=value=>String(value??'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
export function isLabelProduct(value={}){
 return /\b(etiquetas?|rotulos?)\b/.test(fold([value.produto,value.descricaoProduto,value.descricao,value.name,value.tipoProduto,value.nomeTipoProduto,value.type,value.grupoProduto,value.nomeGrupoProduto,value.group].filter(Boolean).join(' ')));
}
export function isLabelOP(op,state){
 const id=op.productId??op.idProduto??state.opLotSources?.[op.id??op.nome]?.product;
 return isLabelProduct(op)||isLabelProduct(state.products?.[id]);
}
// Only ERP-derived display/cache records are filtered; manual shipping documents stay intact.
export function withoutLabels(state){
 const keep=op=>!isLabelOP(op,state);
 state.snapshot.grupos=state.snapshot.grupos.map(g=>({...g,ordens:g.ordens.filter(keep)}));
 state.snapshot.semVinculo=state.snapshot.semVinculo.filter(keep);
 for(const g of Object.values(state.pendingCompanyGroups??{}))g.ordens=g.ordens.filter(keep);
 for(const [id,entry] of Object.entries(state.pendingOps??{}))if(!keep(entry.op))delete state.pendingOps[id];
 return state;
}
