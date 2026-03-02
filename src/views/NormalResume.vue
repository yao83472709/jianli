<template>
  <div class="normal-resume">
    <div class="header">
      <router-link to="/" class="back-btn">返回首页</router-link>
    </div>
    <div class="content" v-html="renderedMarkdown"></div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import MarkdownIt from 'markdown-it';

const md = new MarkdownIt({ html: true });
const renderedMarkdown = ref('');

onMounted(async () => {
  try {
    const response = await fetch('/md/简历.md');
    const markdownContent = await response.text();
    renderedMarkdown.value = md.render(markdownContent);
  } catch (error) {
    console.error('Failed to load markdown:', error);
    renderedMarkdown.value = '<p>加载简历失败</p>';
  }
});
</script>

<style scoped>
.normal-resume {
  min-height: 100vh;
  background-color: #121212;
  color: #e0e0e0;
  overflow-x: hidden;
  width: 100%;
}

/* 手机端适配 */
@media (max-width: 768px) {
  .header {
    padding: 15px 20px;
  }

  .back-btn {
    padding: 10px 20px;
    font-size: 0.9rem;
  }

  .content {
    padding: 20px;
  }

  :deep(h1) {
    font-size: 1.8rem;
  }

  :deep(h2) {
    font-size: 1.3rem;
  }

  :deep(h3) {
    font-size: 1.1rem;
  }

  :deep(table) {
    font-size: 0.9rem;
    width: 100%;
    table-layout: fixed;
  }

  :deep(th),
  :deep(td) {
    padding: 0.6rem;
    word-wrap: break-word;
  }

  :deep(th:first-child),
  :deep(td:first-child) {
    width: 35%;
    font-size: 0.8rem;
  }
  
  :deep(th:last-child),
  :deep(td:last-child) {
    width: 65%;
  }
}

.header {
  padding: 20px 40px;
  position: sticky;
  top: 0;
  background-color: #121212;
  z-index: 100;
}

.back-btn {
  display: inline-block;
  padding: 12px 24px;
  background-color: transparent;
  color: white;
  text-decoration: none;
  border-radius: 20px;
  font-size: 1rem;
  font-weight: 500;
  transition: all 0.3s ease;
  border: 2px solid #3498db;
  box-shadow: 0 0 10px #3498db, 0 0 20px #3498db;
  text-shadow: 0 0 5px #fff, 0 0 10px #fff;
}

.back-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 0 15px #3498db, 0 0 25px #3498db, 0 0 35px #3498db;
  text-shadow: 0 0 10px #fff, 0 0 20px #fff;
}

.content {
  padding: 40px;
  max-width: 800px;
  margin: 0 auto;
  line-height: 1.6;
}

/* Markdown样式 */
:deep(h1) {
  font-size: 2rem;
  margin-top: 0;
  margin-bottom: 1rem;
  color: #fff;
  border-bottom: 1px solid #333;
  padding-bottom: 0.5rem;
  text-shadow: 0 0 5px #3498db, 0 0 10px #3498db;
}

:deep(h2) {
  font-size: 1.5rem;
  margin-top: 2rem;
  margin-bottom: 1rem;
  color: #fff;
  text-shadow: 0 0 5px #8a2be2, 0 0 10px #8a2be2;
}

:deep(h3) {
  font-size: 1.2rem;
  margin-top: 1.5rem;
  margin-bottom: 0.8rem;
  color: #fff;
  text-shadow: 0 0 3px #fff;
}

:deep(p) {
  margin-bottom: 1rem;
  color: #fff;
  text-shadow: 0 0 2px #fff;
}

:deep(ul),
:deep(ol) {
  margin-bottom: 1rem;
  padding-left: 2rem;
  color: #fff;
}

:deep(li) {
  margin-bottom: 0.5rem;
  text-shadow: 0 0 2px #fff;
}

:deep(strong) {
  font-weight: 600;
  color: #fff;
  text-shadow: 0 0 3px #fff;
}

:deep(hr) {
  border: none;
  height: 2px;
  background: linear-gradient(
    90deg,
    transparent,
    #3498db,
    #8a2be2,
    transparent
  );
  margin: 2rem 0;
  box-shadow: 0 0 10px #3498db, 0 0 20px #8a2be2;
}

:deep(table) {
  width: 100%;
  border-collapse: collapse;
  margin: 1.5rem 0;
}

:deep(th),
:deep(td) {
  border: 1px solid #333;
  padding: 0.8rem;
  text-align: left;
  color: #fff;
  text-shadow: 0 0 2px #fff;
}

:deep(th:first-child),
:deep(td:first-child) {
  white-space: nowrap;
  font-weight: 600;
}

:deep(th) {
  background-color: #1e1e1e;
  font-weight: 600;
  color: #fff;
  text-shadow: 0 0 5px #3498db, 0 0 10px #3498db;
}

:deep(tr:nth-child(even)) {
  background-color: rgba(255, 255, 255, 0.05);
}
</style>
