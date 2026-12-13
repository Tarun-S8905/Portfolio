import {Canvas,useFrame} from '@react-three/fiber';
import {OrbitControls,Stars,Html} from '@react-three/drei';
import {useRef,useState,useMemo} from 'react';
import * as THREE from 'three';
import {skills} from '../data';
function Planet({position,name,group,color,onHover}:{position:[number,number,number];name:string;group:string;color:string;onHover:(name:string|null)=>void}){
 const ref=useRef<THREE.Mesh>(null);const [hovered,setHovered]=useState(false);
 useFrame((_,delta)=>{if(ref.current){ref.current.rotation.y+=delta*.4;const s=hovered?1.4:1;ref.current.scale.lerp(new THREE.Vector3(s,s,s),.1);}});
 return <group position={position}><mesh ref={ref} onPointerOver={e=>{e.stopPropagation();setHovered(true);onHover(name)}} onPointerOut={()=>{setHovered(false);onHover(null)}}><sphereGeometry args={[.45,32,32]}/><meshStandardMaterial color={color} emissive={color} emissiveIntensity={hovered?1.1:.5} metalness={.6} roughness={.3}/></mesh>{hovered&&<Html center distanceFactor={8} style={{pointerEvents:'none'}}><div className="galaxy-tooltip">{name} · {group}</div></Html>}</group>;
}
function Galaxy({onHover}:{onHover:(name:string|null)=>void}){
 const positions=useMemo(()=>skills.map((_,i):[number,number,number]=>{const y=1-i/Math.max(1,skills.length-1)*2;const r=Math.sqrt(1-y*y);const t=Math.PI*(3-Math.sqrt(5))*i;return [Math.cos(t)*r*3.4,y*3.4,Math.sin(t)*r*3.4]}),[]);const ref=useRef<THREE.Group>(null);useFrame((_,d)=>{if(ref.current)ref.current.rotation.y+=d*.08});const palette=['#c9a84c','#f0d78c','#e0b95a','#d4c48a','#b8912f'];
 return <group ref={ref}>{skills.map((s,i)=><Planet key={s.name} position={positions[i]} name={s.name} group={s.group} color={palette[i%palette.length]} onHover={onHover}/>)}<mesh><sphereGeometry args={[.5,32,32]}/><meshBasicMaterial color="#f0d78c"/></mesh><pointLight position={[0,0,0]} intensity={2} color="#f0d78c" distance={12}/></group>;
}
export default function SkillsGalaxy(){const [hovered,setHovered]=useState<string|null>(null);return <div className="galaxy"><Canvas dpr={[1,1.5]} camera={{position:[0,0,8],fov:55}}><color attach="background" args={['#0a0908']}/><ambientLight intensity={.15}/><Stars radius={30} depth={40} count={1600} factor={3} fade speed={.6}/><Galaxy onHover={setHovered}/><OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={.4}/></Canvas><p className="galaxy-hint">{hovered??'Drag to explore · hover a planet'}</p></div>}
