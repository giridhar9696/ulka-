import * as THREE from 'three';
import { turtleContours } from './turtle-contours.ts';

// The same extruded openings are visible through both faces of the coin.
export function createMedallion(){
 const coin=new THREE.Group();
 const silver=new THREE.MeshPhysicalMaterial({color:0xc0c5cb,metalness:1,roughness:.13,clearcoat:.65,clearcoatRoughness:.1});
 const disc=new THREE.Shape();
 for(let i=0;i<=192;i++){const a=i/192*Math.PI*2;i?disc.lineTo(Math.cos(a)*.985,Math.sin(a)*.985):disc.moveTo(.985,0);}
 function outline<T extends THREE.Path>(path:T,points:number[][]):T{
  const midpoint=(a:number[],b:number[])=>[(a[0]+b[0])/2,(a[1]+b[1])/2];
  const first=midpoint(points[points.length-1],points[0]);path.moveTo(first[0],first[1]);
  points.forEach((point,i)=>{
   const end=midpoint(point,points[(i+1)%points.length]);
   path.bezierCurveTo(point[0],point[1],point[0],point[1],end[0],end[1]);
  });path.closePath();return path;
 }
 for(const points of turtleContours.cuts)disc.holes.push(outline(new THREE.Path(),points));
 const surfaces=[disc,...turtleContours.islands.map(points=>outline(new THREE.Shape(),points))];
 const geometry=new THREE.ExtrudeGeometry(surfaces,{depth:.14,steps:1,bevelEnabled:true,bevelThickness:.003,bevelSize:.003,bevelSegments:4,curveSegments:8});

 const body=new THREE.Mesh(geometry,silver);body.position.z=-.07;body.castShadow=true;body.receiveShadow=true;body.name='pierced-turtle-coin';coin.add(body);
 const rimGeometry=new THREE.TorusGeometry(.985,.055,64,512);
 const rim=new THREE.Mesh(rimGeometry,silver);rim.scale.z=.085/.055;rim.name='rounded-coin-rim';rim.castShadow=true;rim.receiveShadow=true;coin.add(rim);coin.scale.setScalar(.85);
 return {coin,dispose(){geometry.dispose();rimGeometry.dispose();silver.dispose();}};
}
