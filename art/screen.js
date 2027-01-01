// Draws small versions of the projects for the desk computer. White is bright phosphor.
export const projects = [
  {id:'#margin-iq', name:'Margin IQ', text:'I built Margin IQ to price partner quotes.', draw(c,k) {
    title(c,'Margin IQ','Sample');
    label(c,'Cost',56,142); label(c,'Price',232,142);
    big(c,'$12',56,196,50,.8); big(c,'$'+Math.round(12+8*k),232,196,50,1);
    c.globalAlpha=.25; c.fillRect(56,226,400,34);
    c.globalAlpha=1; for (let i=0;i<Math.round(8*k);i++) c.fillRect(56+i*20,226,16,34);
    big(c,Math.round(40*k)+'% margin',56,316,40,1);
  }},
  {id:'#campaigns', name:'ResellerClub', text:'I launched two sales for ResellerClub.', draw(c,k) {
    // An oil lamp for Diwali beside a Black Friday ticket.
    c.globalAlpha=.75; c.beginPath(); c.ellipse(146,214,92,70,0,0,Math.PI); c.fill();
    c.globalAlpha=1; c.beginPath(); c.ellipse(146,214,92,15,0,0,Math.PI*2); c.fill();
    const h=112*k; c.beginPath(); c.moveTo(146,212); c.quadraticCurveTo(92,186,146,212-h); c.quadraticCurveTo(200,186,146,212); c.fill();
    big(c,'Diwali',76,334,44,1);
    c.save(); c.translate(366,196); c.rotate(-.1); c.scale(.5+.5*k,.5+.5*k);
    c.globalAlpha=.95; c.beginPath(); c.roundRect(-100,-62,200,124,16); c.fill();
    c.globalCompositeOperation='destination-out'; c.globalAlpha=1;
    big(c,'Black',-62,-6,46,1); big(c,'Friday',-68,40,46,1); c.restore();
  }},
  {id:'#growth', name:'Growth dashboard', text:'My dashboard joins visits and registrations.', draw(c,k) {
    title(c,'Daily overview','Sample');
    [48,62,51,64,96,80,71].forEach((v,i)=>{ const h=v*1.75*k; c.globalAlpha=.5; c.fillRect(56+i*58,300-h,42,h); });
    c.globalAlpha=1; c.lineWidth=9; c.lineJoin=c.lineCap='round'; c.beginPath();
    [20,32,25,32,32,40,36].forEach((v,i)=>c.lineTo(77+i*58,300-v*1.9*k)); c.stroke();
    label(c,'Visits',56,342); c.globalAlpha=1; c.fillRect(214,330,34,8); label(c,'Registrations',260,342);
  }}
];
const type = size => '800 '+size+'px PlusJakartaSans, Arial, sans-serif';
function big(c,text,x,y,size,alpha) { c.globalAlpha=alpha; c.font=type(size); c.fillText(text,x,y); }
function label(c,text,x,y) { big(c,text,x,y,26,.62); }
function title(c,text,tag) {
  big(c,text,56,86,38,1); c.textAlign='right'; label(c,tag,456,84); c.textAlign='left';
  c.globalAlpha=.3; c.fillRect(56,104,400,3);
}
export function paint(canvas, index, progress) {
  const c=canvas.getContext('2d');
  c.setTransform(1,0,0,1,0,0); c.globalAlpha=1; c.fillStyle='#000'; c.fillRect(0,0,512,384);
  // Draw on a clear layer first so cut-out lettering shows the dark glass.
  const layer=paint.layer||=Object.assign(document.createElement('canvas'),{width:512,height:384});
  const l=layer.getContext('2d'); l.clearRect(0,0,512,384); l.fillStyle=l.strokeStyle='#fff';
  l.save(); projects[index].draw(l,progress); l.restore();
  c.drawImage(layer,0,0);
}
