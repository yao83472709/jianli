<template>
  <div class="cyber-resume-container">
    <!-- 返回按钮 -->
    <div class="back-button-container">
      <a href="/" class="back-button">返回首页</a>
    </div>

    <!-- 板块1：系统信息 -->
    <section class="system-info">
      <h2 class="section-title">
        前端开发系统_V11.0 【状态：已上线11年 · 持续迭代】
      </h2>
      <div class="terminal-box">
        <div class="terminal-item">▶ 开发者：刘诗瑶</div>
        <div class="terminal-item">
          ▶ 开发定位：全栈前端 | 跨端开发 | 3D可视化开发
        </div>
        <div class="terminal-item">▶ 联络通道：13350854538</div>
        <div class="terminal-item">
          ▶ 驻扎地：<span class="neon-purple">福建厦门</span>（求职地）
        </div>
        <div class="terminal-item">
          ▶ 开发理念：高效研发 | 拒绝无效内耗 | 代码高效复用
        </div>
      </div>
    </section>

    <!-- 分割线 -->
    <div class="cyber-divider"></div>

    <!-- 板块2：核心栈加载 -->
    <section class="core-stack">
      <h2 class="section-title">
        // 核心栈加载进度 【前端主战场 · 全栈拓展 · 前沿探索】
      </h2>
      <div class="stack-container">
        <div class="stack-card neon-purple-card">
          <h3>核心精通栈 [loaded:100%]</h3>
          <div class="tag-list">
            <span class="tech-tag">Vue2/Vue3全家桶</span>
            <span class="tech-tag">HTML5/CSS3/ES6+</span>
            <span class="tech-tag">Electron跨端开发</span>
            <span class="tech-tag">UniApp多端开发</span>
            <span class="tech-tag">Three.js 3D可视化</span>
            <span class="tech-tag">Webpack工程化</span>
            <span class="tech-tag">Git版本控制</span>
          </div>
        </div>
        <div class="stack-card neon-blue-card">
          <h3>全栈拓展栈 [loaded:90%]</h3>
          <div class="tag-list">
            <span class="tech-tag">PHP/Laravel</span>
            <span class="tech-tag">MySQL/Redis</span>
            <span class="tech-tag">Node.js/Restful API</span>
            <span class="tech-tag">Python3/Scrapy</span>
            <span class="tech-tag">微信生态开发</span>
          </div>
        </div>
        <div class="stack-card silver-card">
          <h3>前沿探索栈 [loaded:70%]</h3>
          <div class="tag-list">
            <span class="tech-tag">React/TypeScript</span>
            <span class="tech-tag">WebGL</span>
            <span class="tech-tag">3D数字人交互</span>
            <span class="tech-tag">前端性能优化</span>
          </div>
        </div>
      </div>
    </section>

    <!-- 分割线 -->
    <div class="cyber-divider"></div>

    <!-- 板块3：开发履历节点 -->
    <section class="experience-timeline">
      <h2 class="section-title">
        ┌── 开发履历节点 ──┐ 【11年 · 从后端到全栈前端的迭代之路】
      </h2>
      <div class="timeline-container">
        <div class="timeline-axis"></div>
        <div class="timeline-item">
          <div class="timeline-dot"></div>
          <div class="timeline-content">
            <span class="time">2025.03-2025.11</span>
            <span class="company">上合雍鼎集团</span>
            <span class="role">资深前端开发工程师</span>
            <span class="desc"
              >主导Vue3+Three.js对话数字人开发、UniApp商城竞拍APP开发、Electron数字人后台开发，参与发稿平台研发</span
            >
          </div>
        </div>
        <div class="timeline-item">
          <div class="timeline-dot"></div>
          <div class="timeline-content">
            <span class="time">2021.10-2025.03</span>
            <span class="company">北京中电科信科技有限公司</span>
            <span class="role">前端技术负责人</span>
            <span class="desc"
              >搭建运维中台/数智档案中心前端架构，完成20+核心模块从0到1落地，前端性能整体优化50%+</span
            >
          </div>
        </div>
        <div class="timeline-item">
          <div class="timeline-dot"></div>
          <div class="timeline-content">
            <span class="time">2015.06-2021.05</span>
            <span class="company">多企业技术历练</span>
            <span class="role">前端负责人/全栈开发工程师</span>
            <span class="desc"
              >完成从PHP后端到全栈前端的技术转型，独立落地80%前端业务需求，主导多款商业化产品从0到1开发</span
            >
          </div>
        </div>
      </div>
    </section>

    <!-- 分割线 -->
    <div class="cyber-divider"></div>

    <!-- 板块4：项目进程日志 -->
    <section class="project-logs">
      <h2 class="section-title">
        // 项目进程日志 【核心项目 · 技术攻坚 · 成果输出】
      </h2>
      <div class="project-container">
        <div class="project-card">
          <h3 class="project-id">进程ID:001 | 对话数字人交互系统</h3>
          <div class="project-tech">
            核心技术：Vue3+Three.js+WebGL+WebSocket
          </div>
          <div class="project-key">
            攻坚点：3D模型轻量化渲染、实时语音交互联动、多终端适配
          </div>
          <div class="project-result">
            成果值：<span class="highlight"
              >模型加载速度+40%、交互响应延迟≤100ms、多终端兼容率99%</span
            >
          </div>
        </div>
        <div class="project-card">
          <h3 class="project-id">进程ID:002 | 商城竞拍跨端APP</h3>
          <div class="project-tech">
            核心技术：UniApp+Vue3+Redis+微信/支付宝支付
          </div>
          <div class="project-key">
            攻坚点：高并发竞拍数据同步、移动端多机型适配、支付链路闭环开发
          </div>
          <div class="project-result">
            成果值：<span class="highlight"
              >日均处理竞拍订单5000+、APP流畅度+35%、用户投诉率-50%</span
            >
          </div>
        </div>
        <div class="project-card">
          <h3 class="project-id">进程ID:003 | 独旅码字商业化产品</h3>
          <div class="project-tech">
            核心技术：Vue+Electron+UniApp+PHP/Laravel
          </div>
          <div class="project-key">
            攻坚点：桌面端主渲染进程通讯、移动端软键盘兼容、商业化付费体系开发
          </div>
          <div class="project-result">
            成果值：<span class="highlight"
              >产品累计下载量10W+、全栈独立开发、实现商业化闭环落地</span
            >
          </div>
        </div>
      </div>
    </section>

    <!-- 分割线 -->
    <div class="cyber-divider"></div>

    <!-- 板块5：技术攻坚记录 -->
    <section class="tech-belief">
      <h2 class="section-title">/* 技术攻坚记录 · 开发信仰 */</h2>
      <div class="belief-list">
        <div class="belief-item">
          //
          代码信仰：好的代码是自解释的，多查文档少怀疑人生，让每一行代码都有质感
        </div>
        <div class="belief-item">
          /*
          开发原则：拒绝无效加班，追求代码高效复用，用技术解决业务问题，而非堆砌代码
          */
        </div>
        <div class="belief-item">
          =>
          技术态度：终身迭代的前端开发者，从2D到3D，从单一栈到全栈，持续探索技术边界
        </div>
        <div class="belief-item">
          ▶ 个性标签：无咖啡不编码 | 3D可视化爱好者 | 技术群活跃者 |
          厦门扎根迭代中
        </div>
      </div>
    </section>

    <!-- 分割线 -->
    <div class="cyber-divider"></div>

    <!-- 板块6：未来迭代计划 -->
    <section class="future-plan">
      <h2 class="section-title">// 未来迭代计划 · 厦门专属</h2>
      <div class="plan-list">
        <div class="plan-item">
          ▶
          厦门业务迭代：依托11年全栈前端经验，结合厦门数字经济/文旅数字化/跨境电商产业优势，将Vue3+Three.js
          3D可视化、跨端开发、数字人交互技术与本地业务深度结合，输出高效前端解决方案
        </div>
        <div class="plan-item">
          ▶
          个人技术迭代：深耕3D可视化（Three.js/WebGL）、TypeScript+React技术体系、前端性能优化，持续完善全栈技术能力，打造更具竞争力的前端开发体系
        </div>
      </div>
    </section>

    <!-- 氖气灯牌效果（暂时隐藏） -->
    <!-- <div class="neon-sign-container">
      <div class="neon-sign">
        <div class="neon-text">FRONT-END</div>
        <div class="neon-text">DEVELOPER</div>
      </div>
      <div class="lamp-post"></div>
    </div> -->

    <!-- 回到顶部按钮 -->
    <button class="back-to-top" @click="backToTop" v-show="showBackTop">
      ↑
    </button>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue';
import * as THREE from 'three';

// 回到顶部相关
const showBackTop = ref(false);
const backToTop = () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
};

// 监听滚动事件
const handleScroll = () => {
  showBackTop.value = window.scrollY > 300;
};

// 全局变量存储Three.js实例，用于组件卸载时销毁
let animateId = null;
let renderer = null;
let snowContainer = null;
let snowParticles = null;
let scene = null;
let camera = null;

onMounted(() => {
  // ========== 原有终端文字打印效果（完全保留） ==========
  window.addEventListener('scroll', handleScroll);
  const terminalItems = document.querySelectorAll('.terminal-item');
  terminalItems.forEach((item, index) => {
    setTimeout(() => {
      item.style.opacity = '1';
      item.style.transform = 'translateX(0)';
    }, 300 * index);
  });

  // ========== 优化后的Three.js：全屏强化发光赛博雪花 ==========
  initSnowThree();
});

// Three.js初始化：全屏强化发光雪花
const initSnowThree = () => {
  // 创建背景容器，固定全屏，不影响页面交互
  snowContainer = document.createElement('div');
  snowContainer.style.position = 'fixed';
  snowContainer.style.top = '0';
  snowContainer.style.left = '0';
  snowContainer.style.width = '100%';
  snowContainer.style.height = '100%';
  snowContainer.style.zIndex = '0';
  snowContainer.style.pointerEvents = 'none'; // 完全不阻挡页面点击/滚动
  document.body.appendChild(snowContainer);

  // 基础场景
  scene = new THREE.Scene();
  camera = new THREE.PerspectiveCamera(
    75,
    window.innerWidth / window.innerHeight,
    0.1,
    1000
  );
  renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setClearColor(0x000000, 0);
  snowContainer.appendChild(renderer.domElement);

  // ========== 1. 全屏强化发光赛博雪花 ==========
  const snowCount = 1800; // 增加雪花数量，更密更亮
  const positions = new Float32Array(snowCount * 3);
  const colors = new Float32Array(snowCount * 3);
  const sizes = new Float32Array(snowCount);
  const snowOffsets = new Float32Array(snowCount); // 雪花左右摆动偏移量

  // 雪花配色：首页的霓虹蓝+霓虹紫
  const colorBlue = new THREE.Color(0x3498db);
  const colorPurple = new THREE.Color(0x8a2be2);

  // 初始化雪花数据
  for (let i = 0; i < snowCount; i++) {
    // 位置：全屏随机分布
    positions[i * 3] = (Math.random() - 0.5) * 200; // X轴
    positions[i * 3 + 1] = Math.random() * 100; // Y轴
    positions[i * 3 + 2] = (Math.random() - 0.5) * 100; // Z轴

    // 颜色：蓝紫随机混合
    const mixRatio = Math.random();
    colors[i * 3] = colorBlue.r + (colorPurple.r - colorBlue.r) * mixRatio;
    colors[i * 3 + 1] = colorBlue.g + (colorPurple.g - colorBlue.g) * mixRatio;
    colors[i * 3 + 2] = colorBlue.b + (colorPurple.b - colorBlue.b) * mixRatio;

    // 雪花大小：增大，更明显
    sizes[i] = Math.random() * 1.2 + 0.4;
    // 雪花摆动偏移：随机初始值
    snowOffsets[i] = Math.random() * Math.PI * 2;
  }

  // 雪花几何体
  const snowGeo = new THREE.BufferGeometry();
  snowGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  snowGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  snowGeo.setAttribute('size', new THREE.BufferAttribute(sizes, 1));

  // 雪花材质：强化发光效果
  const snowMat = new THREE.ShaderMaterial({
    uniforms: {},
    vertexShader: `
      attribute float size;
      varying vec3 vColor;
      void main() {
        vColor = color;
        vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
        gl_PointSize = size * (400.0 / -mvPosition.z); // 增大发光尺寸
        gl_Position = projectionMatrix * mvPosition;
      }
    `,
    fragmentShader: `
      varying vec3 vColor;
      void main() {
        // 圆形雪花+更大的发光边缘
        float distance = length(gl_PointCoord - vec2(0.5));
        if (distance > 0.5) discard;
        float alpha = 1.0 - smoothstep(0.1, 0.5, distance); // 更柔和的发光过渡
        gl_FragColor = vec4(vColor, alpha * 1.2); // 提升透明度，更亮
      }
    `,
    transparent: true,
    vertexColors: true,
    blending: THREE.AdditiveBlending, // 核心：叠加混合，实现发光效果
    depthWrite: false,
  });

  // 生成雪花粒子
  snowParticles = new THREE.Points(snowGeo, snowMat);
  scene.add(snowParticles);

  // 相机位置
  camera.position.z = 50;

  // 动画循环
  const animate = () => {
    animateId = requestAnimationFrame(animate);
    const time = Date.now() * 0.001;

    // 雪花下落+左右摆动动画
    const pos = snowGeo.attributes.position.array;
    for (let i = 0; i < snowCount; i++) {
      // 下落
      pos[i * 3 + 1] -= 0.07; // 下落速度
      // 左右摆动
      pos[i * 3] += Math.sin(time + snowOffsets[i]) * 0.025;
      // 超出屏幕底部，重置到顶部
      if (pos[i * 3 + 1] < -50) {
        pos[i * 3 + 1] = 50;
        pos[i * 3] = (Math.random() - 0.5) * 200;
      }
    }
    snowGeo.attributes.position.needsUpdate = true;

    // 雪花整体缓慢旋转，更有氛围感
    snowParticles.rotation.y += 0.0008;

    renderer.render(scene, camera);
  };
  animate();

  // 窗口大小自适应
  window.addEventListener('resize', onWindowResize);
};

// 窗口大小调整
const onWindowResize = () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
};

// 组件卸载时完整销毁，避免内存泄漏
onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll);
  window.removeEventListener('resize', onWindowResize);
  // 销毁动画
  if (animateId) cancelAnimationFrame(animateId);
  // 销毁几何体和材质
  if (snowParticles) {
    snowParticles.geometry.dispose();
    snowParticles.material.dispose();
  }
  // 销毁渲染器
  if (renderer) renderer.dispose();
  // 移除DOM容器
  if (snowContainer && document.body.contains(snowContainer)) {
    document.body.removeChild(snowContainer);
  }
});
</script>

<style scoped>
/* 全局赛博朋克样式变量：完全适配首页配色 */
:root {
  --bg-main: #0a0a14;
  --bg-dark: #000000;
  --neon-purple: #8a2be2; /* 替换原来的霓虹粉，和首页统一 */
  --neon-blue: #3498db; /* 保留首页霓虹蓝 */
  --error-red: #ff0000;
  --silver: #c0c0c0;
  --white: #ffffff;
  --border-gradient: linear-gradient(
    90deg,
    var(--neon-purple),
    var(--neon-blue)
  ); /* 蓝紫渐变 */
}

/* 容器整体样式：赛博朋克风格背景 */
.cyber-resume-container {
  position: relative;
  min-height: 100vh;
  background-color: #0a0a14;
  color: var(--white);
  font-family: Consolas, Monaco, 'JetBrains Mono', 微软雅黑, sans-serif;
  padding: 40px 80px;
  max-width: 1400px;
  margin: 0 auto;
  z-index: 1; /* 内容在背景效果之上 */
  overflow: hidden;
}

/* 赛博朋克背景效果 */
.cyber-resume-container::before {
  content: '';
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: 
    /* 网格效果 */ linear-gradient(
      rgba(52, 152, 219, 0.1) 1px,
      transparent 1px
    ),
    linear-gradient(90deg, rgba(52, 152, 219, 0.1) 1px, transparent 1px);
  background-size: 50px 50px;
  z-index: -1;
}

/* 霓虹灯效果 */
.cyber-resume-container::after {
  content: '';
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: radial-gradient(
      circle at 20% 30%,
      rgba(138, 43, 226, 0.15) 0%,
      transparent 50%
    ),
    radial-gradient(
      circle at 80% 70%,
      rgba(52, 152, 219, 0.15) 0%,
      transparent 50%
    ),
    radial-gradient(
      circle at 50% 50%,
      rgba(138, 43, 226, 0.05) 0%,
      transparent 70%
    );
  z-index: -1;
  animation: pulse 8s ease-in-out infinite;
}

@keyframes pulse {
  0%,
  100% {
    opacity: 1;
  }
  50% {
    opacity: 0.7;
  }
}

/* 板块标题：蓝紫渐变 */
.section-title {
  font-size: 22px;
  margin: 40px 0 20px;
  background: var(--border-gradient);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  text-shadow: 0 0 8px rgba(138, 43, 226, 0.5); /* 紫发光 */
}

/* 分割线：科技感渐变发光 */
.cyber-divider {
  height: 2px;
  margin: 30px 0;
  background: linear-gradient(
    90deg,
    transparent,
    var(--neon-blue),
    var(--neon-purple),
    transparent
  );
  box-shadow: 0 0 10px var(--neon-blue), 0 0 20px var(--neon-purple);
  border: none;
}

/* 板块1：系统信息：霓虹紫边框 */
.system-info .terminal-box {
  border: 1px solid var(--neon-purple);
  background: rgba(0, 0, 0, 0.8);
  padding: 20px 30px;
  border-radius: 4px;
  box-shadow: 0 0 15px rgba(138, 43, 226, 0.3); /* 紫发光 */
}
.terminal-item {
  margin: 10px 0;
  opacity: 0;
  transform: translateX(20px);
  transition: all 0.5s ease;
}
.terminal-item a {
  color: var(--neon-blue);
  text-decoration: none;
}
.terminal-item a:hover {
  color: var(--neon-purple);
  text-shadow: 0 0 5px var(--neon-purple);
}
.neon-purple {
  color: var(--neon-purple);
  font-weight: bold;
}

/* 板块2：核心栈加载：紫/蓝/银卡片 */
.core-stack .stack-container {
  display: flex;
  gap: 20px;
  flex-wrap: wrap;
  margin-top: 20px;
}
.stack-card {
  flex: 1;
  min-width: 300px;
  padding: 20px;
  border-radius: 4px;
  background: rgba(0, 0, 0, 0.7);
  transition: all 0.3s ease;
}
.neon-purple-card {
  border: 1px solid var(--neon-purple);
  box-shadow: 0 0 10px rgba(138, 43, 226, 0.2);
}
.neon-blue-card {
  border: 1px solid var(--neon-blue);
  box-shadow: 0 0 10px rgba(52, 152, 219, 0.2);
}
.silver-card {
  border: 1px solid var(--silver);
  box-shadow: 0 0 10px rgba(192, 192, 192, 0.2);
}
.stack-card:hover {
  transform: scale(1.02);
  box-shadow: 0 0 20px rgba(138, 43, 226, 0.4); /* 紫发光 */
}
.stack-card h3 {
  margin: 0 0 15px;
  color: var(--silver);
}
.tag-list {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}
.tech-tag {
  padding: 5px 10px;
  border-radius: 2px;
  font-size: 14px;
  background: rgba(255, 255, 255, 0.1);
  border: 1px solid transparent;
  transition: all 0.3s ease;
}
.neon-purple-card .tech-tag:hover {
  border-color: var(--neon-purple);
  color: var(--neon-purple);
  box-shadow: 0 0 8px var(--neon-purple);
}
.neon-blue-card .tech-tag:hover {
  border-color: var(--neon-blue);
  color: var(--neon-blue);
  box-shadow: 0 0 8px var(--neon-blue);
}
.silver-card .tech-tag:hover {
  border-color: var(--silver);
  color: var(--silver);
  box-shadow: 0 0 8px var(--silver);
}

/* 板块3：开发履历节点：霓虹紫时间轴 */
.experience-timeline .timeline-container {
  position: relative;
  margin-top: 20px;
}
.timeline-axis {
  position: absolute;
  left: 20px;
  top: 0;
  bottom: 0;
  width: 2px;
  background: var(--neon-purple); /* 紫时间轴 */
}
.timeline-item {
  position: relative;
  margin: 30px 0 30px 40px;
  padding-left: 20px;
}
.timeline-dot {
  position: absolute;
  left: -30px;
  top: 5px;
  width: 12px;
  height: 12px;
  border-radius: 50%;
  background: var(--bg-dark);
  border: 2px solid var(--neon-purple); /* 紫圆点 */
  transition: all 0.3s ease;
}
.timeline-item:hover .timeline-dot {
  transform: scale(1.2);
  box-shadow: 0 0 10px var(--neon-purple);
}
.timeline-content {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  padding: 15px;
  background: rgba(0, 0, 0, 0.6);
  border-radius: 4px;
  border-left: 2px solid var(--neon-blue); /* 蓝左边框 */
}
.timeline-content .time {
  color: var(--silver);
  font-size: 14px;
}
.timeline-content .company {
  color: var(--neon-purple); /* 紫公司名 */
  font-weight: bold;
}
.timeline-content .role {
  color: var(--neon-blue); /* 蓝角色 */
}
.timeline-content .desc {
  width: 100%;
  margin-top: 8px;
  font-size: 14px;
  opacity: 0.9;
}

/* 板块4：项目进程日志：霓虹蓝卡片 */
.project-logs .project-container {
  display: flex;
  flex-wrap: wrap;
  gap: 20px;
  margin-top: 20px;
}
.project-card {
  flex: 1;
  min-width: 350px;
  padding: 20px;
  background: rgba(0, 0, 0, 0.8);
  border: 1px solid var(--neon-blue); /* 蓝边框 */
  border-radius: 4px;
  transition: all 0.3s ease;
}
.project-card:hover {
  transform: scale(1.01);
  box-shadow: 0 0 15px rgba(52, 152, 219, 0.3); /* 蓝发光 */
}
.project-id {
  margin: 0 0 10px;
  color: var(--neon-purple); /* 紫项目ID */
  font-size: 16px;
}
.project-tech {
  margin: 10px 0;
  font-size: 14px;
  color: var(--silver);
}
.project-key {
  margin: 10px 0;
  font-size: 14px;
}
.project-result {
  margin: 10px 0 0;
  font-size: 14px;
}
.highlight {
  color: var(--neon-purple); /* 紫高亮 */
  font-weight: bold;
  text-shadow: 0 0 8px var(--neon-purple);
}

/* 板块5：技术攻坚记录：紫/蓝/银/白交替 */
.tech-belief .belief-list {
  margin-top: 20px;
}
.belief-item {
  margin: 15px 0;
  padding: 10px;
  transition: all 0.3s ease;
}
.belief-item:hover {
  transform: translateX(5px);
  text-shadow: 0 0 5px var(--neon-purple);
}
.belief-item:nth-child(1) {
  color: var(--neon-purple);
}
.belief-item:nth-child(2) {
  color: var(--neon-blue);
}
.belief-item:nth-child(3) {
  color: var(--silver);
}
.belief-item:nth-child(4) {
  color: var(--white);
}

/* 板块6：未来迭代计划：蓝紫渐变边框 */
.future-plan .plan-list {
  margin-top: 20px;
}
.plan-item {
  margin: 20px 0;
  padding: 15px;
  background: rgba(0, 0, 0, 0.6);
  border-radius: 4px;
  border: 1px solid transparent;
  background-image: linear-gradient(var(--bg-dark), var(--bg-dark)),
    var(--border-gradient); /* 蓝紫渐变边框 */
  background-origin: border-box;
  background-clip: padding-box, border-box;
}

/* 返回按钮样式 */
.back-button-container {
  position: absolute;
  top: 40px;
  left: 40px;
  z-index: 1000;
}

.back-button {
  display: inline-block;
  padding: 10px 20px;
  background: rgba(0, 0, 0, 0.8);
  border: 2px solid var(--neon-blue);
  border-radius: 20px;
  color: var(--white);
  text-decoration: none;
  font-family: Consolas, Monaco, 'JetBrains Mono', sans-serif;
  font-size: 14px;
  font-weight: bold;
  box-shadow: 0 0 10px var(--neon-blue), 0 0 20px var(--neon-blue);
  transition: all 0.3s ease;
  text-shadow: 0 0 5px var(--neon-blue);
}

.back-button:hover {
  transform: scale(1.05);
  box-shadow: 0 0 15px var(--neon-blue), 0 0 30px var(--neon-blue);
  border-color: var(--neon-purple);
  text-shadow: 0 0 5px var(--neon-purple);
}

/* ========== 氖气灯牌效果（新增） ========== */
.neon-sign-container {
  position: fixed;
  bottom: 0;
  right: 30px;
  z-index: 998;
  pointer-events: none; /* 不阻挡点击 */
  display: flex;
  flex-direction: column;
  align-items: center;
}

.lamp-post {
  width: 6px;
  height: 120px;
  background: linear-gradient(to top, #333, #666, #999);
  border-radius: 0 0 4px 4px;
  box-shadow: 0 0 10px rgba(255, 255, 255, 0.3);
  position: relative;
  margin-top: 0;
  z-index: -1;
}

.neon-sign {
  padding: 15px;
  border-radius: 15px; /* 增加圆角 */
  border: 2px solid #ffffff;
  box-shadow: 0 0 15px #ffffff, 0 0 30px #ffffff, 0 0 45px #ffffff,
    0 0 60px #ffffff;
  transform: rotate(-5deg); /* 稍微倾斜，更有赛博朋克感 */
  animation: signPulse 4s ease-in-out infinite;
  position: relative;
  background: rgba(0, 0, 0, 0.8);
}

.neon-sign::before {
  content: '';
  position: absolute;
  top: -4px;
  left: -4px;
  right: -4px;
  bottom: -4px;
  background: linear-gradient(
    45deg,
    var(--neon-blue),
    var(--neon-purple),
    var(--neon-blue)
  );
  border-radius: 19px;
  z-index: -1;
  animation: borderGlow 2s ease-in-out infinite alternate;
  box-shadow: 0 0 20px var(--neon-blue), 0 0 40px var(--neon-purple);
}

.neon-text {
  font-family: Consolas, Monaco, 'JetBrains Mono', sans-serif;
  font-size: 1.2rem;
  font-weight: bold;
  color: var(--white);
  text-align: center;
  margin: 8px 0;
  /* 霓虹发光核心 */
  text-shadow: 0 0 5px var(--neon-purple), 0 0 10px var(--neon-purple),
    0 0 20px var(--neon-purple), 0 0 40px var(--neon-purple);
  /* 闪烁动画 */
  animation: neonFlicker 2s infinite alternate;
}

.neon-text:first-child {
  color: var(--neon-blue);
  text-shadow: 0 0 5px var(--neon-blue), 0 0 10px var(--neon-blue),
    0 0 20px var(--neon-blue), 0 0 40px var(--neon-blue);
}

@keyframes neonFlicker {
  0%,
  19%,
  21%,
  23%,
  25%,
  54%,
  56%,
  100% {
    text-shadow: 0 0 5px currentColor, 0 0 10px currentColor,
      0 0 20px currentColor, 0 0 40px currentColor;
  }
  20%,
  24%,
  55% {
    text-shadow: none; /* 偶尔熄灭，模拟真实霓虹灯 */
  }
}

@keyframes signPulse {
  0%,
  100% {
    box-shadow: 0 0 15px var(--white), 0 0 30px var(--white),
      0 0 45px var(--white);
  }
  50% {
    box-shadow: 0 0 30px var(--white), 0 0 60px var(--white),
      0 0 90px var(--white), 0 0 120px var(--white);
  }
}

@keyframes borderGlow {
  0% {
    opacity: 0.5;
    filter: blur(5px);
  }
  100% {
    opacity: 1;
    filter: blur(10px);
  }
}

/* 回到顶部按钮：霓虹紫 */
.back-to-top {
  position: fixed;
  bottom: 40px;
  right: 40px;
  width: 40px;
  height: 40px;
  border: none;
  border-radius: 50%;
  background: var(--neon-purple); /* 紫按钮 */
  color: var(--bg-dark);
  font-size: 20px;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: 0 0 10px var(--neon-purple);
  z-index: 999;
}
.back-to-top:hover {
  transform: scale(1.1);
  box-shadow: 0 0 15px var(--neon-purple);
}

/* 响应式适配 */
@media (max-width: 768px) {
  .cyber-resume-container {
    padding: 20px;
  }

  .back-button-container {
    top: 20px;
    left: 20px;
  }

  .back-button {
    padding: 8px 16px;
    font-size: 12px;
  }

  .section-title {
    font-size: 18px;
    margin: 30px 0 15px;
  }

  .stack-container,
  .project-container {
    flex-direction: column;
    gap: 15px;
  }

  .stack-card,
  .project-card {
    min-width: 100%;
    padding: 15px;
  }

  .timeline-container {
    margin-left: 0;
    position: relative;
  }

  .timeline-axis {
    left: 50%;
    transform: translateX(-50%);
  }

  .timeline-item {
    margin: 20px 0;
    padding-left: 0;
    display: flex;
    flex-direction: column;
    align-items: center;
  }

  .timeline-dot {
    left: 50%;
    transform: translateX(-50%);
  }

  .timeline-content {
    flex-direction: column;
    gap: 5px;
    padding: 15px;
    margin-left: 0;
    margin-right: 0;
    width: 90%;
    max-width: 500px;
  }

  .belief-item {
    padding: 8px;
  }

  .plan-item {
    padding: 10px;
  }

  .neon-sign-container {
    right: 15px;
  }

  .neon-sign {
    padding: 10px;
  }

  .neon-text {
    font-size: 1rem;
    margin: 5px 0;
  }

  .lamp-post {
    height: 100px;
  }

  .back-to-top {
    bottom: 30px;
    right: 30px;
    width: 35px;
    height: 35px;
    font-size: 18px;
  }
}

/* 大屏适配 */
@media (min-width: 1200px) {
  .cyber-resume-container {
    padding: 60px 120px;
    max-width: 1600px;
  }
  .stack-container,
  .project-container {
    gap: 30px;
  }
  .stack-card,
  .project-card {
    padding: 30px;
  }
  .section-title {
    font-size: 24px;
  }
  .neon-sign-container {
    right: 60px;
  }
  .neon-sign {
    padding: 25px;
  }
  .neon-text {
    font-size: 2rem;
  }
  .lamp-post {
    height: 200px;
  }
}
</style>
