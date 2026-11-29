import type { CartoonId, SceneExpression, SceneMotion } from "./socialStudio";
import { automaticSceneRigPose, evaluateRigPose, type PivotId, type RigSettings } from "./characterRig";

/** Original line-art paths, shared by live preview and WebM export. */
export const INK_ART = { background: "#000000", line: "#ffffff" } as const;
export function renderInkCharacter(
  ctx: CanvasRenderingContext2D, character: CartoonId, seconds: number,
  energy: number, motion: SceneMotion, expression: SceneExpression = "happy",
  rig?: RigSettings, elapsedMs = seconds * 1000,
) {
  const pose = rig ? evaluateRigPose(rig, elapsedMs, energy / 2.5)
    : automaticSceneRigPose(motion, expression, elapsedMs, energy / 2.5);
  ctx.save();
  ctx.translate(360, 650 + (motion === "idle" ? 0 : Math.sin(seconds * 2.5) * 3));
  ctx.strokeStyle = INK_ART.line; ctx.fillStyle = INK_ART.background;
  ctx.lineWidth = 5; ctx.lineCap = "round"; ctx.lineJoin = "round";
  const line = (draw: () => void, filled = false) => {
    ctx.beginPath(); draw(); if (filled) ctx.fill(); ctx.stroke();
  };
  const rotateAt = (pivot: PivotId, angle: number, fallbackX: number, fallbackY: number) => {
    const point = rig?.pivots[pivot];
    const x = point ? 116 + point.x * 488 - 360 : fallbackX;
    const y = point ? 249 + point.y * 644 - 650 : fallbackY;
    ctx.translate(x, y); ctx.rotate(angle * Math.PI / 180); ctx.translate(-x, -y);
  };
  // Arms rotate at the shoulder; an outlined hand remains attached to its sleeve.
  for (const side of [-1, 1]) {
    const arm = side < 0 ? "left" : "right";
    ctx.save();
    rotateAt(`${arm}Shoulder`, pose[`${arm}Shoulder`], side * 80, 42);
    ctx.translate(side * 80, 42);
    line(() => { ctx.moveTo(-18, 0); ctx.quadraticCurveTo(-27, 38, -18, 70);
      ctx.lineTo(18, 70); ctx.quadraticCurveTo(27, 38, 18, 0); }, true);
    ctx.translate(-side * 80, -42);
    rotateAt(`${arm}Elbow`, pose[`${arm}Elbow`], side * 80, 112);
    ctx.translate(side * 80, 42);
    line(() => { ctx.moveTo(-18, 70); ctx.quadraticCurveTo(-23, 108, -18, 135);
      ctx.quadraticCurveTo(0, 154, 18, 135); ctx.quadraticCurveTo(23, 108, 18, 70); }, true);
    ctx.translate(-side * 80, -42);
    rotateAt(`${arm}Wrist`, pose[`${arm}Wrist`], side * 80, 177);
    ctx.translate(side * 80, 42);
    line(() => { ctx.ellipse(0, 152, 18, 24, 0, 0, Math.PI * 2); }, true);
    ctx.restore();
  }
  line(() => { ctx.moveTo(-42, 8); ctx.quadraticCurveTo(-92, 18, -94, 64);
    ctx.lineTo(-78, 218); ctx.quadraticCurveTo(0, 244, 78, 218);
    ctx.lineTo(94, 64); ctx.quadraticCurveTo(92, 18, 42, 8); ctx.closePath(); }, true);
  line(() => { ctx.moveTo(-65, 232); ctx.lineTo(-64, 290); ctx.lineTo(-12, 290);
    ctx.lineTo(0, 242); ctx.lineTo(12, 290); ctx.lineTo(64, 290); ctx.lineTo(65, 232); });
  line(() => { ctx.moveTo(-66, 291); ctx.quadraticCurveTo(-101, 296, -77, 309);
    ctx.lineTo(-10, 309); ctx.lineTo(-12, 291);
    ctx.moveTo(64, 291); ctx.quadraticCurveTo(100, 296, 77, 309);
    ctx.lineTo(10, 309); ctx.lineTo(12, 291); });
  line(() => { ctx.moveTo(-24, -20); ctx.lineTo(-24, 12);
    ctx.quadraticCurveTo(0, 38, 24, 12); ctx.lineTo(24, -20); }, true);
  ctx.save(); rotateAt("neck", pose.head, 0, -20); ctx.translate(0, -110);
  line(() => { ctx.roundRect(-72, -92, 144, 182, character === "nour" ? 24 : 68); }, true);
  if (character === "layla") {
    line(() => { ctx.moveTo(-74, 60); ctx.bezierCurveTo(-124, -150, 124, -150, 74, 60);
      ctx.lineTo(96, 128); ctx.quadraticCurveTo(0, 169, -96, 128); ctx.closePath(); });
    line(() => { ctx.moveTo(-66, -30); ctx.quadraticCurveTo(0, -103, 66, -30); });
  } else if (character === "nour") {
    line(() => { ctx.moveTo(0, -94); ctx.lineTo(0, -124); ctx.moveTo(12, -134);
      ctx.arc(0, -134, 12, 0, Math.PI * 2); });
  } else {
    line(() => { ctx.moveTo(-69, -26); ctx.lineTo(-58, -78);
      ctx.lineTo(-20, -112); ctx.lineTo(-24, -87); ctx.lineTo(22, -108);
      ctx.quadraticCurveTo(68, -90, 70, -28); });
    if (character === "omar") {
      line(() => { ctx.roundRect(-55, -17, 44, 32, 10); ctx.roundRect(11, -17, 44, 32, 10);
        ctx.moveTo(-11, -4); ctx.lineTo(11, -4); });
    }
  }
  // Energy-driven mouth opening, not phoneme-level lip sync.
  for (const side of [-1, 1]) line(() => {
    ctx.ellipse(side * 28, -4, 4, Math.max(1, pose.eyes * 5), 0, 0, Math.PI * 2);
    ctx.moveTo(side * 28 - 9, -22 - pose.brows * 8); ctx.lineTo(side * 28 + 9, -22 - pose.brows * 8);
  });
  const opening = pose.mouth;
  line(() => {
    if (opening > .12) ctx.ellipse(0, 43, 17, 4 + opening * 18, 0, 0, Math.PI * 2);
    else { ctx.moveTo(-19, 39); ctx.quadraticCurveTo(0, expression === "happy" ? 57 : 40, 19, 39); }
  });
  ctx.restore();
  if (character === "nour") line(() => { ctx.roundRect(-35, 100, 70, 45, 8); ctx.moveTo(-19, 122); ctx.lineTo(19, 122); });
  else line(() => { ctx.moveTo(-42, 12); ctx.lineTo(0, 52); ctx.lineTo(42, 12); });
  ctx.restore();
}