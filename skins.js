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
];
