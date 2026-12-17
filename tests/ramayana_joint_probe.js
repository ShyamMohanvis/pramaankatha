// Canvas probes use the production drawing operations and the browser's actual matrices.
window.checkRamayanaJoints = function (ctx, draw, expectedLegs = 2) {
  const translate = ctx.translate;
  const joints = [];
  let knee;
  let error = 0;
  ctx.translate = function (x, y) {
    const parent = this.getTransform();
    translate.call(this, x, y);
    const child = this.getTransform();
    if (y === 307 && x !== 0) {
      if (knee) throw Error('Missing prior ankle');
      const expected = parent.transformPoint(new DOMPoint(x, y));
      error = Math.max(error, Math.hypot(child.e-expected.x, child.f-expected.y));
      knee = {x:child.e,y:child.f};
    } else if (knee) {
      if (x !== 0 || y !== 135) throw Error('Unexpected offset between knee and ankle');
      const expected = parent.transformPoint(new DOMPoint(0, 135));
      error = Math.max(error, Math.hypot(child.e-expected.x,child.f-expected.y));
      joints.push({knee, ankle:{x:child.e,y:child.f}, cuff:parent.transformPoint(new DOMPoint(0, 13)),
                   shin:parent.transformPoint(new DOMPoint(0, 26)), foot:parent.transformPoint(new DOMPoint(0, 6 + 135))});
      knee = undefined;
    }
  };
  try { draw(); } finally { ctx.translate = translate; }
  // Chromium rounds intermediate Canvas transforms. Sub-millipixel error is immaterial.
  if (joints.length !== expectedLegs || knee || error > 1e-4) {
    throw Error(JSON.stringify({count:joints.length, expectedLegs, error}));
  }
  return {joints,error};
};
