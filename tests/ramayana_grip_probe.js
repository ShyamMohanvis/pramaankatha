// Observe the actual production palm origin, shaft path and paint order.
window.checkHanumanGrip = function (ctx, draw, count) {
  const original = {translate:ctx.translate, rect:ctx.rect, fill:ctx.fill};
  let palm;
  let pending;
  const grips=[];
  const read = p => [...ctx.getImageData(Math.round(p.x), Math.round(p.y), 1, 1).data];
  ctx.translate = function (x,y) {
    original.translate.call(this,x,y);
    if (x===0 && y===22) {
      const m=this.getTransform();
      palm=new DOMPoint(m.e,m.f);
    }
  };
  ctx.rect = function (x,y,w,h) {
    original.rect.call(this,x,y,w,h);
    if (x!==-8 || y!==-378 || w!==16 || h!==360) return;
    if (!palm) throw Error("Gada shaft lacks hand grip origin");
    const m=this.getTransform();
    const grip=m.transformPoint(new DOMPoint(0,-85));
    pending={grip, distal:m.transformPoint(new DOMPoint(0,-130)),
             error:Math.hypot(palm.x-grip.x,palm.y-grip.y)};
    palm=undefined;
  };
  ctx.fill = function (...args) {
    original.fill.apply(this,args);
    if (pending) {
      grips.push({...pending,shaftPixel:read(pending.grip),shaftOutside:read(pending.distal)});
      pending=undefined;
    }
  };
  try { draw(); }
  finally { Object.assign(ctx,original); }
  if (grips.length!==count || grips.some(p=>p.error>1e-4)) {
    throw Error("Grip origin mismatch: "+JSON.stringify(grips));
  }
  return grips.map(p=>({...p,finalPixel:read(p.grip), outsideFinal:read(p.distal)}));
};
