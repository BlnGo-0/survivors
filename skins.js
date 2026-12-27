// 角色皮肤配置（index.html 与 shop.html 共用；改这一份两边都会生效）
// 新增皮肤：把 256×256 透明底 PNG 放到 assets/sprites/hd/，在下面数组里加一行即可。
// 字段说明：
//   id     皮肤唯一标识（存档里用它，确定后不要改）
//   name   显示名称
//   charId 绑定角色：'star' 星使 / 'flame' 焰灵 / 'storm' 雷卫（换绑角色时需同时调整）
//   price  永久解锁所需钻石数（免费体验 1 次不花钻石）
//   src    皮肤图路径（相对 push/ 目录）
//   imgW/imgH 原图尺寸
//   bbox   [x0,y0,x1,y1] 256 图内角色可见区域（用于缩放与脚底对齐；像素小图需微调）
//   drawH  游戏内绘制高度（逻辑像素）
window.SKINS = [
  {id:'mymelody', name:'美乐蒂', charId:'flame', price:10, src:'assets/sprites/hd/mymelody_256.png', imgW:256, imgH:256, bbox:[16,8,240,248], drawH:40},
  {id:'kuromi',   name:'库洛米', charId:'storm', price:10, src:'assets/sprites/hd/kuromi_256.png',   imgW:256, imgH:256, bbox:[8,31,248,224],  drawH:36},
  {id:'keroppi',  name:'大眼蛙', charId:'star',  price:10, src:'assets/sprites/hd/keroppi_256.png',  imgW:256, imgH:256, bbox:[8,26,248,230],   drawH:38},
  {id:'pochacco', name:'帕恰狗', charId:'storm', price:10, src:'assets/sprites/hd/pochacco_256.png', imgW:256, imgH:256, bbox:[8,18,248,238],   drawH:36},
];

// 电脑端鼠标皮肤配置（index.html 与 shop.html 共用）
// default 免费默认；其余玩家在商店用钻石永久解锁后，电脑端战斗中生效。
// 新增鼠标皮肤：在下面加一行，并在下方 drawCursorArt 里补充对应绘制分支。
window.CURSOR_SKINS = [
  {id:'default', name:'星辉指针', price:0, color:'#7eeeff', desc:'免费默认 · 白青渐变箭头 + 金色星屑，黑暗中一眼可见'},
  {id:'wand',    name:'魔法杖',   price:3, color:'#ffd76a', desc:'星芒魔杖 · 杖头星形闪烁 + 星屑飘动'},
  {id:'bolt',    name:'闪电',     price:3, color:'#b89cff', desc:'紫蓝闪电 · 简洁斜向闪电 + 电弧微闪'},
];

// 鼠标皮肤绘制（热点统一在原点 (0,0)，朝右下展开；调用方负责 translate 到指针/预览中心并 scale）
(function(){
  function starPath(c,x,y,r,points,inner){
    c.beginPath();
    for(var i=0;i<points*2;i++){
      var rad=(i&1)?r*inner:r;
      var a=-Math.PI/2+i*Math.PI/points;
      var px=x+Math.cos(a)*rad, py=y+Math.sin(a)*rad;
      if(i===0) c.moveTo(px,py); else c.lineTo(px,py);
    }
    c.closePath();
  }
  function drawDefault(c,t){
    var pulse=0.5+0.5*Math.sin(t*4.5);
    var pts=[[0,0],[23,17],[13,18.5],[19,32.5],[13.5,35.5],[8,21.5],[1.5,28]];
    c.save();
    c.lineJoin='round'; c.lineCap='round';
    function trace(){ c.beginPath(); for(var i=0;i<pts.length;i++){ if(i) c.lineTo(pts[i][0],pts[i][1]); else c.moveTo(pts[i][0],pts[i][1]); } c.closePath(); }
    // 深色描边 + 霓虹光晕
    c.shadowColor='rgba(110,235,255,'+(0.75+0.2*pulse).toFixed(2)+')';
    c.shadowBlur=8+pulse*4;
    c.strokeStyle='rgba(6,10,26,0.92)'; c.lineWidth=4.4;
    trace(); c.stroke();
    // 白青→蓝紫渐变填充
    var g=c.createLinearGradient(0,0,18,34);
    g.addColorStop(0,'#ffffff'); g.addColorStop(0.32,'#c8f9ff'); g.addColorStop(0.66,'#63ccff'); g.addColorStop(1,'#6e7dff');
    c.fillStyle=g;
    trace(); c.fill();
    c.shadowBlur=0;
    // 金色亮边
    c.strokeStyle='rgba(255,243,180,0.95)'; c.lineWidth=1.25;
    trace(); c.stroke();
    // 内部高光
    c.fillStyle='rgba(255,255,255,0.72)';
    c.beginPath(); c.moveTo(2.5,3.2); c.lineTo(16.5,13.4); c.lineTo(10.2,14.2); c.closePath(); c.fill();
    // 闪烁小星屑
    c.fillStyle='#fff3b0';
    var sp=[[27,6,1.6,0],[11,40,1.25,1.8],[-4,20,1.05,3.2]];
    for(var k=0;k<sp.length;k++){
      var q=sp[k], a=0.3+0.65*Math.abs(Math.sin(t*3.4+q[3]));
      c.globalAlpha=a;
      starPath(c,q[0],q[1],q[2]*(0.75+0.5*a),4,0.4); c.fill();
    }
    c.restore();
  }
  function drawWand(c,t){
    var tw=0.75+0.25*Math.sin(t*5);
    c.save();
    c.lineCap='round'; c.lineJoin='round';
    // 棒身（斜向右下，尖端星形对准鼠标热点）
    c.strokeStyle='rgba(6,10,24,0.78)'; c.lineWidth=6;
    c.beginPath(); c.moveTo(4,4); c.lineTo(28,30); c.stroke();
    c.strokeStyle='#ffe08a'; c.lineWidth=3.2;
    c.beginPath(); c.moveTo(4,4); c.lineTo(28,30); c.stroke();
    c.strokeStyle='rgba(255,255,255,0.85)'; c.lineWidth=1;
    c.beginPath(); c.moveTo(6,6); c.lineTo(26,28); c.stroke();
    c.fillStyle='#fff4c2'; c.beginPath(); c.arc(27,30,2.4,0,TAU_CONST()); c.fill();
    // 星形杖头（中心=鼠标热点）
    c.shadowColor='rgba(120,225,255,0.95)'; c.shadowBlur=9*tw;
    c.fillStyle='rgba(150,242,255,0.94)';
    starPath(c,0,0,9*tw+1.5,4,0.42); c.fill();
    c.shadowBlur=0;
    c.fillStyle='#ffffff';
    starPath(c,0,0,5.5*tw+1,4,0.42); c.fill();
    // 周围闪烁星屑
    var sp=[[18,-2,1.4,0],[22,10,1.1,1.7],[-4,16,1.2,2.9],[10,21,0.9,4.1]];
    c.fillStyle='rgba(190,247,255,0.88)';
    for(var k=0;k<sp.length;k++){
      var q=sp[k], a=0.35+0.6*Math.abs(Math.sin(t*3.2+q[3]));
      c.globalAlpha=a;
      starPath(c,q[0],q[1],q[2]*(0.8+0.4*a),4,0.42); c.fill();
    }
    c.restore();
  }
  function TAU_CONST(){ return Math.PI*2; }
  function drawBolt(c,t){
    var flick=0.82+0.18*Math.sin(t*17);
    // 斜向简单闪电：尖端在热点，整体约 25px 高
    var pts=[[0,0],[13,6],[8,12],[18,18],[8,30],[11,20],[2,15]];
    c.save();
    c.scale(0.85,0.85);
    c.lineJoin='round';
    function trace(){ c.beginPath(); for(var i=0;i<pts.length;i++){ if(i) c.lineTo(pts[i][0],pts[i][1]); else c.moveTo(pts[i][0],pts[i][1]); } c.closePath(); }
    c.shadowColor='rgba(150,110,255,0.9)'; c.shadowBlur=7*flick;
    c.strokeStyle='rgba(7,8,24,0.78)'; c.lineWidth=2.2;
    trace(); c.stroke();
    var g=c.createLinearGradient(0,0,16,26);
    g.addColorStop(0,'#f2ecff'); g.addColorStop(0.5,'#b89cff'); g.addColorStop(1,'#6d9bff');
    c.fillStyle=g;
    trace(); c.fill();
    c.shadowBlur=0;
    var a=0.3+0.55*Math.abs(Math.sin(t*12));
    c.globalAlpha=a; c.fillStyle='#d9ccff';
    c.beginPath(); c.arc(19,4,1.2,0,TAU_CONST()); c.fill();
    c.beginPath(); c.arc(3,26,1,0,TAU_CONST()); c.fill();
    c.restore();
  }
  window.drawCursorArt = function(ctx,id,t){
    if(!ctx) return;
    if(id==='wand') drawWand(ctx,t||0);
    else if(id==='bolt') drawBolt(ctx,t||0);
    else drawDefault(ctx,t||0);
  };
})();
