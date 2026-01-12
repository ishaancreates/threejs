let scene = new THREE.Scene();
let camera = new THREE.PerspectiveCamera(65, window.innerWidth / window.innerHeight, 0.1, 100);
camera.position.z = 5;
scene.add(camera)

let geometry = new THREE.BoxGeometry(1,1,1);
let material = new THREE.MeshBasicMaterial({color: "red" });
let mesh = new THREE.Mesh(geometry, material);

// mesh.position.x = 1.3;
// mesh.scale.z = 2;
// mesh.rotation.y= Math.PI/4;

scene.add(mesh);

const canvas = document.querySelector("#draw");
const renderer = new THREE.WebGLRenderer({canvas : canvas, antialias: true});
renderer.setSize(window.innerWidth, window.innerHeight);

let clock = new THREE.Clock();
function animate() {
    window.requestAnimationFrame(animate);
    renderer.render(scene, camera);
    mesh.rotation.y = clock.getElapsedTime();
}
animate();
// const scene = new THREE.Scene();
// const camera = new THREE.PerspectiveCamera( 75, window.innerWidth / window.innerHeight, 0.1, 1000 );

// const geometry = new THREE.BoxGeometry( 1, 1, 1 );
// const material = new THREE.MeshBasicMaterial( { color: 0x00ff00 } );
// const cube = new THREE.Mesh( geometry, material );
// scene.add( cube );

// camera.position.z = 5;

// const canvas = document.querySelector("#draw")
// const renderer = new THREE.WebGLRenderer({ canvas });
// renderer.setSize( window.innerWidth, window.innerHeight );
// document.body.appendChild( renderer.domElement );

// function animate() {
//     cube.rotation.x += 0.01;
//     cube.rotation.y += 0.01;
//     window.requestAnimationFrame(animate)
//     renderer.render( scene, camera );
//   }
// animate() 