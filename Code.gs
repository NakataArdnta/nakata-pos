/**
 * NAKATA POS — Google Apps Script backend
 * Deploy as Web App: Execute as Me; access sesuai kebijakan akun/organisasi.
 * Spreadsheet dibuat otomatis di Google Drive akun yang melakukan deployment.
 */
const APP = { SPREADSHEET_NAME: 'Nakata POS Database', SHEETS: ['Products','Transactions','Settings'] };
function doGet(e) { return json_({ok:true,data:{message:'Nakata POS API ready',version:'1.0'}}); }
function doPost(e) {
  try {
    const body=JSON.parse((e.postData&&e.postData.contents)||'{}');
    const ss=getDb_();
    let data;
    switch(body.action) {
      case 'ping': data={message:'connected'}; break;
      case 'getData': data=readAll_(ss); break;
      case 'saveProducts': writeObjects_(ss.getSheetByName('Products'),body.products||[]); data={saved:true}; break;
      case 'saveTransaction':
        appendObject_(ss.getSheetByName('Transactions'),body.transaction||{});
        writeObjects_(ss.getSheetByName('Products'),body.products||[]);
        data={saved:true}; break;
      default: throw new Error('Action tidak dikenal');
    }
    return json_({ok:true,data});
  } catch(err) { return json_({ok:false,error:String(err.message||err)}); }
}
function getDb_() {
  const props=PropertiesService.getScriptProperties();
  let id=props.getProperty('SPREADSHEET_ID'),ss;
  if(id) { try { ss=SpreadsheetApp.openById(id); } catch(e) {} }
  if(!ss) { ss=SpreadsheetApp.create(APP.SPREADSHEET_NAME);props.setProperty('SPREADSHEET_ID',ss.getId()); }
  APP.SHEETS.forEach(name=>{if(!ss.getSheetByName(name))ss.insertSheet(name)});
  const first=ss.getSheetByName('Sheet1');if(first&&ss.getSheets().length>1)ss.deleteSheet(first);
  ensureHeader_(ss.getSheetByName('Products'),['id','code','name','category','price','stock']);
  ensureHeader_(ss.getSheetByName('Transactions'),['id','date','items','subtotal','discount','total','paid','change','payment']);
  ensureHeader_(ss.getSheetByName('Settings'),['key','value']);
  return ss;
}
function ensureHeader_(sh,headers){if(sh.getLastRow()===0)sh.appendRow(headers);}
function readAll_(ss) {
  const products=readObjects_(ss.getSheetByName('Products')).map(p=>({...p,price:Number(p.price)||0,stock:Number(p.stock)||0}));
  const transactions=readObjects_(ss.getSheetByName('Transactions')).map(t=>({...t,items:parse_(t.items),subtotal:Number(t.subtotal)||0,discount:Number(t.discount)||0,total:Number(t.total)||0,paid:Number(t.paid)||0,change:Number(t.change)||0}));
  const settings={};readObjects_(ss.getSheetByName('Settings')).forEach(x=>settings[x.key]=x.value);
  return {products,transactions,settings};
}
function readObjects_(sh){const v=sh.getDataRange().getValues();if(v.length<2)return [];const h=v[0].map(String);return v.slice(1).filter(r=>r.some(c=>c!=='')).map(r=>{let o={};h.forEach((k,i)=>o[k]=r[i]);return o;});}
function writeObjects_(sh,rows){
  const headers=sh.getRange(1,1,1,sh.getLastColumn()||1).getValues()[0].filter(String);
  sh.clearContents();sh.appendRow(headers);
  (rows||[]).forEach(o=>sh.appendRow(headers.map(k=>k==='items'?JSON.stringify(o[k]||[]):(o[k]??''))));
}
function appendObject_(sh,o){const headers=sh.getRange(1,1,1,sh.getLastColumn()).getValues()[0];sh.appendRow(headers.map(k=>k==='items'?JSON.stringify(o[k]||[]):(o[k]??'')));}
function parse_(v){try{return typeof v==='string'?JSON.parse(v):v||[]}catch(e){return []}}
function json_(obj){return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);}
