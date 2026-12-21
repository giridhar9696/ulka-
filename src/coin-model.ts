import * as THREE from 'three';

export function createMedallion(){
 const coin=new THREE.Group();
 const face=new THREE.MeshPhysicalMaterial({color:0xb8bdc4,metalness:1,roughness:.38,anisotropy:.25});
 const silver=new THREE.MeshPhysicalMaterial({color:0xd8dce2,metalness:1,roughness:.22,anisotropy:.12});
 const recess=new THREE.MeshStandardMaterial({color:0x686e76,metalness:1,roughness:.48});
 const noise=document.createElement('canvas');noise.width=noise.height=256;
 const ctx=noise.getContext('2d')!,pixels=ctx.createImageData(256,256);
 let seed=42;
 for(let y=0;y<256;y++)for(let x=0;x<256;x++){
  seed=(seed*1664525+1013904223)>>>0;const v=110+(seed%60);
  pixels.data.set([v,v,v,255],(y*256+x)*4);
 }
 ctx.putImageData(pixels,0,0);
 const texture=new THREE.CanvasTexture(noise);texture.wrapS=texture.wrapT=THREE.RepeatWrapping;texture.repeat.set(5,5);
 face.bumpMap=texture;face.bumpScale=.0016;
 silver.bumpMap=texture;silver.bumpScale=.00035;
 const disc=new THREE.Shape();
 for(let i=0;i<=192;i++){const a=i/192*Math.PI*2;i?disc.lineTo(Math.cos(a),Math.sin(a)):disc.moveTo(1,0);}
 function relief(shape:THREE.Shape,material:THREE.Material,z:number,depth=.025,bevel=.009){
  const mesh=new THREE.Mesh(new THREE.ExtrudeGeometry(shape,{depth,steps:1,bevelEnabled:true,bevelThickness:bevel,bevelSize:bevel,bevelSegments:5,curveSegments:32}),material);
  mesh.position.z=z;coin.add(mesh);return mesh;
 }
 relief(disc,face,-.09,.14,.012);
 function ring(radius:number,z:number,tube=.012,x=0,y=0){const mesh=new THREE.Mesh(new THREE.TorusGeometry(radius,tube,12,192),silver);mesh.position.set(x,y,z);coin.add(mesh);}
 for(const z of [-.096,.057]){ring(.98,z,.018);ring(.915,z,.008);ring(.932,z,.004);}
 function stroke(points:number[][],radius=.025,z=.12,material:THREE.Material=silver){
  const curve=new THREE.CatmullRomCurve3(points.map(p=>new THREE.Vector3(p[0],p[1],0)),false,'centripetal');
  const mesh=new THREE.Mesh(new THREE.TubeGeometry(curve,96,radius,16),material);mesh.scale.z=.75;mesh.position.z=z;coin.add(mesh);
 }
 function stud(x:number,y:number,r:number,z=.105){
  const mesh=new THREE.Mesh(new THREE.SphereGeometry(r,32,24),silver);mesh.scale.z=.65;mesh.position.set(x,y,z);coin.add(mesh);
 }
 // The wells stop at the textured backing: the medallion stays completely solid.
 const shell=new THREE.Shape();shell.moveTo(-.64,.0);
 shell.bezierCurveTo(-.58,.10,-.54,.33,-.38,.48);
 shell.bezierCurveTo(-.18,.70,.08,.70,.26,.56);
 shell.bezierCurveTo(.44,.42,.48,.21,.50,.01);
 shell.bezierCurveTo(.18,-.13,-.32,-.14,-.64,.0);
 const cells=[
  [[-.145,.595],[.132,.613],[.255,.526],[.176,.353],[-.087,.339],[-.192,.511]],
  [[-.111,.266],[.150,.276],[.316,.087],[.197,-.034],[-.158,-.034],[-.263,.124]],
  [[-.345,.465],[-.25,.535],[-.247,.332],[-.355,.226],[-.466,.284]],
  [[-.492,.205],[-.334,.158],[-.268,-.018],[-.558,.021]],
  [[.258,.466],[.353,.368],[.413,.203],[.245,.321]],
  [[.287,.253],[.415,.161],[.445,.061],[.353,-.018],[.295,.005],[.365,.084]]
 ];
 for(const vertices of cells){const hole=new THREE.Path();vertices.forEach(([x,y],i)=>i?hole.lineTo(x,y):hole.moveTo(x,y));hole.closePath();shell.holes.push(hole);}
 const shadow=relief(shell,recess,.061,.018,.012);shadow.scale.set(1.014,1.014,1);
 relief(shell,silver,.085,.060,.012);
 stroke([[-.64,-.005],[-.35,-.13],[.03,-.14],[.35,-.09],[.52,.025]],.032);
 const neck=new THREE.Shape();neck.moveTo(.36,-.13);
 neck.bezierCurveTo(.49,-.02,.52,.13,.54,.28);neck.bezierCurveTo(.55,.44,.66,.48,.73,.39);
 neck.bezierCurveTo(.82,.28,.68,.17,.63,.06);neck.bezierCurveTo(.58,-.04,.55,-.12,.52,-.18);
 neck.lineTo(.46,-.16);neck.bezierCurveTo(.50,-.02,.56,.11,.62,.21);neck.bezierCurveTo(.51,.10,.50,-.03,.43,-.15);neck.closePath();
 relief(neck,silver,.09,.055,.012);
 ring(.04,.165,.009,.662,.325);stud(.662,.325,.025,.17);
 stroke([[-.48,-.075],[-.57,-.25],[-.535,-.28],[-.42,-.12]],.029);
 stroke([[.36,-.09],[.46,-.28],[.50,-.29],[.47,-.11]],.028);
 stroke([[-.61,.00],[-.73,.03],[-.76,-.005],[-.63,-.045]],.026);
 for(const [x,y]of [[-.36,-.22],[.20,-.235]]){ring(.044,.081,.009,x,y);stud(x,y,.034);}
 stroke([[-.67,-.46],[-.40,-.36],[-.04,-.33],[.31,-.39],[.60,-.47]],.033);
 ring(.092,.09,.012,.66,-.46);stud(.66,-.46,.087,.107);
 coin.traverse(o=>{if(o instanceof THREE.Mesh){o.receiveShadow=true;o.castShadow=o.position.z>=0;}});
 return {coin,dispose(){coin.traverse(o=>{if(o instanceof THREE.Mesh)o.geometry.dispose();});face.dispose();silver.dispose();recess.dispose();texture.dispose();}};
}
