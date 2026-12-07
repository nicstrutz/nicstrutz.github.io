// STL files are loaded directly from the repository, no conversion required.
for (const stage of document.querySelectorAll('[data-stl]')) init(stage);
async function init(stage) {
  const viewport=stage.querySelector('.model-viewport');
  const status=stage.querySelector('.model-status');
  const rotate=stage.querySelector('[data-rotate]');
  const reset=stage.querySelector('[data-reset]');
  let renderer;
  try {
    const THREE=await import('three');
    const {STLLoader}=await import('three/addons/loaders/STLLoader.js');
    const {OrbitControls}=await import('three/addons/controls/OrbitControls.js');
    renderer=new THREE.WebGLRenderer({antialias:true,alpha:true});
    renderer.setPixelRatio(Math.min(devicePixelRatio,2));
    viewport.appendChild(renderer.domElement);
    const scene=new THREE.Scene();
    const camera=new THREE.PerspectiveCamera(38,1,.01,100);
    const controls=new OrbitControls(camera,renderer.domElement);
    controls.enableDamping=true;controls.enablePan=false;controls.autoRotateSpeed=1.1;
    controls.autoRotate=!matchMedia('(prefers-reduced-motion: reduce)').matches;
    const geometry=await new STLLoader().loadAsync(stage.dataset.stl);
    geometry.computeBoundingBox();
    const size=geometry.boundingBox.getSize(new THREE.Vector3());
    const length=Math.max(size.x,size.y,size.z);
    if(!Number.isFinite(length)||length<=0)throw Error('Invalid STL dimensions');
    geometry.center();geometry.scale(2/length,2/length,2/length);geometry.computeVertexNormals();
    const mesh=new THREE.Mesh(geometry,new THREE.MeshStandardMaterial({color:0xb9bdc3,metalness:.38,roughness:.34,side:THREE.DoubleSide}));
    scene.add(mesh);
    scene.add(new THREE.HemisphereLight(0xffffff,0x454b55,2.1));
    for(const [x,y,z,intensity] of [[4,5,6,3],[-4,2,-4,2],[0,-4,3,.8]]){const l=new THREE.DirectionalLight(0xffffff,intensity);l.position.set(x,y,z);scene.add(l);}
    function fit(){const radius=geometry.boundingSphere?.radius||1.75;const angle=Math.min(camera.fov*Math.PI/360,Math.atan(Math.tan(camera.fov*Math.PI/360)*camera.aspect));return radius/Math.sin(angle)*1.13;}
    geometry.computeBoundingSphere();
    function resize(){const w=viewport.clientWidth,h=viewport.clientHeight;if(!w||!h)return;camera.aspect=w/h;camera.updateProjectionMatrix();renderer.setSize(w,h,false);}
    resize();const dir=new THREE.Vector3(1,.65,1.35).normalize();
    function home(){camera.position.copy(dir).multiplyScalar(fit());controls.target.set(0,0,0);controls.minDistance=geometry.boundingSphere.radius*.7;controls.maxDistance=fit()*4;controls.update();}
    home();new ResizeObserver(resize).observe(viewport);
    function label(){rotate.textContent=controls.autoRotate?'Pause rotation':'Resume rotation';rotate.setAttribute('aria-pressed',String(!controls.autoRotate));}
    label();rotate.addEventListener('click',()=>{controls.autoRotate=!controls.autoRotate;label();});reset.addEventListener('click',home);
    viewport.addEventListener('keydown',e=>{if(!['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(e.key))return;e.preventDefault();const s=new THREE.Spherical().setFromVector3(camera.position);s.theta+=(e.key==='ArrowLeft'?-1:e.key==='ArrowRight'?1:0)*.15;s.phi=Math.max(.05,Math.min(Math.PI-.05,s.phi+(e.key==='ArrowUp'?-1:e.key==='ArrowDown'?1:0)*.15));camera.position.setFromSpherical(s);controls.update();});
    status.hidden=true;let visible=true;new IntersectionObserver(es=>visible=es[0].isIntersecting).observe(stage);
    renderer.setAnimationLoop(()=>{if(visible){controls.update();renderer.render(scene,camera);}});
  }catch(error){renderer?.dispose();viewport.replaceChildren();status.textContent='3D model unavailable. Check that '+stage.dataset.stl+' exists and open the website through a web server.';rotate.disabled=true;reset.disabled=true;console.error(error);}
}
