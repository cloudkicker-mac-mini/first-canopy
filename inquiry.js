import {estimate,money,normalize,warnings} from './model.js';

// Keep contact details in memory; callers choose whether to email or save a copy.
export function requestText(input,contact={},now=new Date()){
 const s=normalize(input),e=estimate(s),hasContact=Boolean(contact.name||contact.email);
 return ['FIRST CANOPY — '+(hasContact?'QUOTE REQUEST':'EVENT PLAN'),`Prepared ${now.toLocaleDateString('en-US')}`,'',...(hasContact?[`Name: ${contact.name||''}`,`Email: ${contact.email||''}`,`Phone: ${contact.phone||'Not provided'}`,`Event date: ${contact.date||''}`,`Event location: ${contact.location||''}`,`Organization / PO: ${contact.organization||'Not provided'}`,`Notes: ${contact.notes||'None'}`,'']:[]),`Occasion: ${s.event}`,`Guests: ${s.guests}`,`Delivery area: ${s.area}`,`Furniture placement: ${s.placement?'Requested':'Not requested'}`,`Table covers: ${s.tableCover?s.linenColor+' ('+s.tableType+')':'None — bare tables'}`,'',...e.lines.map(l=>`${l.label}: ${money(l.amount)}`),...(e.deliveryQuoted?['Delivery / pickup: quote required']:[]),`ESTIMATED TOTAL: ${money(e.total)}${e.deliveryQuoted?' + delivery quote':''}`,'',...warnings(s).map(w=>'Layout note: '+w),'','One event / up to 24 hours. Tax, permits, special anchoring, extra days and site-specific charges are not included. Standard grass tent installation/removal is included when a tent is selected. Layout is illustrative and not to scale. Availability, site requirements, final price and booking terms must be confirmed in writing. This request does not reserve a date.'].join('\n');
}
export function emailRequest(email,input,contact={}){
 if(typeof email!=='string'||!email.trim()||/[\r\n\s]/.test(email)||!email.includes('@'))return null;
 const subject=`Event quote request${contact.date?' — '+contact.date:''}`;
 return `mailto:${encodeURIComponent(email.trim()).replace(/%40/g,'@')}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(requestText(input,contact))}`;
}
