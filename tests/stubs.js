const _els={};
function _mkEl(){return {onclick:null,textContent:'',innerHTML:'',disabled:false,style:{},classList:{add(){}},remove(){},appendChild(){},querySelectorAll:()=>[]};}
globalThis.document={getElementById:id=>_els[id]||(_els[id]=_mkEl()),createElement:()=>_mkEl(),querySelectorAll:()=>[],body:{appendChild(){}}};
globalThis.window={};
globalThis.localStorage={_d:{},getItem(k){return this._d[k]??null},setItem(k,v){this._d[k]=v}};
globalThis.setTimeout=(fn)=>{fn();return 0};
