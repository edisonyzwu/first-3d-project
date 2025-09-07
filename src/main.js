// imort three.js
import * as THREE from "https://unpkg.com/three@0.160.0/build/three.module.js";

// create scene
const scene = new THREE.Scene()

// create camera
const camera = new THREE.PerspectiveCamera(
//这四个参数定义了一个 "视椎(frustum)"
    45, // fov 视角
    window.innerWidth / window.innerHeight, // aspect 画布宽高比例
    0.1, // near 近平面
    1000 // far 远平面
)

// create renderer创建渲染器 
const renderer = new THREE.WebGLRenderer()
renderer.setSize(window.innerWidth, window.innerHeight)
document.body.appendChild(renderer.domElement)

// 创建几何体
const boxWidth = 1;
const boxHeight = 1;
const boxDepth = 1;
const geometry = new THREE.BoxGeometry(boxWidth, boxHeight, boxDepth);
// 创建材质
const material = new THREE.MeshBasicMaterial({ color: 0x00ff00 }); 
// 创建网格
const cube = new THREE.Mesh(geometry, material);

// 将网格添加到场景中
scene.add(cube);

// 设置相机位置
camera.position.z = 5;
camera.lookAt(0, 0, 0);

//渲染函数
function animate() {
    requestAnimationFrame(animate);
    // 旋转立方体
    cube.rotation.x += 0.01;
    cube.rotation.y += 0.01;
    renderer.render(scene, camera);
    // 渲染
    renderer.render(scene, camera);
}
animate();






