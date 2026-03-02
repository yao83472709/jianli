<template>
  <div class="home">
    <div class="background"></div>
    <div class="content">
      <h1>
        {{ typedText
        }}<span class="highlight" v-if="showHighlight">{{
          typedHighlight
        }}</span
        ><span class="cursor">|</span>
      </h1>
      <p>我专注于创建美观、响应式的现代网站</p>
      <div class="buttons">
        <router-link to="/normal" class="btn btn-blue">普通简历</router-link>
        <router-link to="/special" class="btn btn-purple"
          >不普通简历</router-link
        >
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';

const typedText = ref('');
const typedHighlight = ref('');
const showHighlight = ref(false);
const fullText = '你好，我是一名 ';
const fullHighlight = '前端开发者';

onMounted(() => {
  let index = 0;
  const typeText = () => {
    if (index < fullText.length) {
      typedText.value += fullText.charAt(index);
      index++;
      setTimeout(typeText, 100);
    } else {
      showHighlight.value = true;
      typeHighlight();
    }
  };

  let highlightIndex = 0;
  const typeHighlight = () => {
    if (highlightIndex < fullHighlight.length) {
      typedHighlight.value += fullHighlight.charAt(highlightIndex);
      highlightIndex++;
      setTimeout(typeHighlight, 100);
    }
  };

  typeText();
});
</script>

<style>
* {
  font-family: Consolas, 'Courier New', monospace;
}
</style>

<style scoped>
.home {
  position: relative;
  height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
}

.background {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-image: url('/img/bk.png');
  background-size: cover;
  background-position: center;
  z-index: -1;
}

.content {
  text-align: center;
  z-index: 1;
  max-width: 800px;
  padding: 0 20px;
}

.content h1 {
  font-size: 3.5rem;
  margin-bottom: 2rem;
  font-weight: 700;
  color: #fff;
  text-shadow: 0 0 10px #3498db, 0 0 20px #3498db, 0 0 30px #3498db;
}

.cursor {
  display: inline-block;
  animation: blink 1s infinite;
  color: #fff;
  text-shadow: 0 0 10px #3498db, 0 0 20px #3498db, 0 0 30px #3498db;
}

@keyframes blink {
  0%,
  100% {
    opacity: 1;
  }
  50% {
    opacity: 0;
  }
}

.highlight {
  color: #fff;
  text-shadow: 0 0 10px #8a2be2, 0 0 20px #8a2be2, 0 0 30px #8a2be2;
}

.content p {
  font-size: 1.2rem;
  margin-bottom: 3rem;
  color: #ccc;
  text-shadow: none;
}

.buttons {
  display: flex;
  gap: 40px;
  justify-content: center;
  flex-wrap: wrap;
}

.btn {
  display: inline-block;
  padding: 16px 60px;
  background-color: transparent;
  color: white;
  text-decoration: none;
  border-radius: 20px;
  font-size: 1.2rem;
  font-weight: 500;
  transition: all 0.3s ease;
  text-shadow: 0 0 5px #fff, 0 0 10px #fff;
}

.btn-blue {
  border: 2px solid #3498db;
  box-shadow: 0 0 10px #3498db, 0 0 20px #3498db;
}

.btn-blue:hover {
  transform: translateY(-2px);
  box-shadow: 0 0 15px #3498db, 0 0 25px #3498db, 0 0 35px #3498db;
  text-shadow: 0 0 10px #fff, 0 0 20px #fff;
}

.btn-purple {
  border: 2px solid #8a2be2;
  box-shadow: 0 0 10px #8a2be2, 0 0 20px #8a2be2;
}

.btn-purple:hover {
  transform: translateY(-2px);
  box-shadow: 0 0 15px #ae2be2, 0 0 25px #8a2be2, 0 0 35px #8a2be2;
  text-shadow: 0 0 10px #fff, 0 0 20px #fff;
}

@media (max-width: 768px) {
  .content h1 {
    font-size: 2.5rem;
  }

  .buttons {
    flex-direction: column;
    align-items: center;
  }

  .btn {
    width: 200px;
    text-align: center;
  }
}
</style>
