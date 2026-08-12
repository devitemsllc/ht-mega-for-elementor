<template>
  <el-card class="template-card" :body-style="{ padding: '0px' }">
    <div class="image-container">
      <template v-if="loading">
        <el-skeleton-item variant="image" style="width: 100%; height: 200px;" />
      </template>
      <el-image
        v-else
        :src="template.preview"
        class="htmega-library-template-image"
        loading="lazy"
        style="transform-origin: top"
        @click.stop="showPreviewModal = true"
      >
        <template #placeholder>
          <div class="image-placeholder">
            <el-icon class="is-loading">
              <svg class="loading-icon" viewBox="0 0 1024 1024" xmlns="http://www.w3.org/2000/svg">
                <path fill="currentColor" d="M512 64a32 32 0 0 1 32 32v192a32 32 0 0 1-64 0V96a32 32 0 0 1 32-32zm0 640a32 32 0 0 1 32 32v192a32 32 0 1 1-64 0V736a32 32 0 0 1 32-32zm448-192a32 32 0 0 1-32 32H736a32 32 0 1 1 0-64h192a32 32 0 0 1 32 32zm-640 0a32 32 0 0 1-32 32H96a32 32 0 0 1 0-64h192a32 32 0 0 1 32 32zM195.2 195.2a32 32 0 0 1 45.248 0L376.32 331.008a32 32 0 0 1-45.248 45.248L195.2 240.448a32 32 0 0 1 0-45.248zm452.544 452.544a32 32 0 0 1 45.248 0L828.8 783.552a32 32 0 0 1-45.248 45.248L647.744 692.992a32 32 0 0 1 0-45.248zM828.8 195.264a32 32 0 0 1 0 45.184L692.992 376.32a32 32 0 0 1-45.248-45.248l135.808-135.808a32 32 0 0 1 45.248 0zm-452.544 452.48a32 32 0 0 1 0 45.248L240.448 828.8a32 32 0 0 1-45.248-45.248l135.808-135.808a32 32 0 0 1 45.248 0z"/>
              </svg>
            </el-icon>
          </div>
        </template>
        <template #error>
          <div class="image-error">
            <el-icon><Warning /></el-icon>
            <span>Failed to load image</span>
          </div>
        </template>
      </el-image>
    </div>
    <div class="template-info">
      <div class="template-header">
        <template v-if="loading">
          <el-skeleton-item variant="text" style="width: 60%" />
          <el-skeleton-item variant="text" style="width: 20%" />
        </template>
        <template v-else>
          <h3 class="template-title">{{ template.title }}</h3>
          <el-tag v-if="(template.htmegaProActive == 'false')"
            :type="template.is_pro ? 'warning' : 'success'" 
            size="small"
            style="text-transform: uppercase;">
            {{ template.tmpType }}
          </el-tag>
        </template>
      </div>
      <div class="template-actions">
        <template v-if="loading">
          <el-skeleton-item variant="button" style="width: 45%" />
          <el-skeleton-item variant="button" style="width: 45%" />
        </template>
        <template v-else>
          <el-button @click="handlePreview">{{template?.labelText?.preview}}</el-button>
          
          <!-- Show "Preview All" button only when category is selected -->
          <el-button 
            v-if="categorySelected && !hidePreviewAll && hasHomeTags"
            type="primary"
            @click="handlePreviewAll"
          >
            {{template?.labelText?.previewAll || 'All Pages'}}
          </el-button>
          
          <!-- Show regular import/buy now button otherwise -->
          <el-button 
            v-else
            type="primary"
            @click="handleBuyNow"
            :loading="checkingRequirements"
            :disabled="checkingRequirements"
          >
            {{ template.is_pro ? template?.labelText?.buynow : template?.labelText?.import }}
          </el-button>
        </template>
      </div>
    </div>
  </el-card>
  <el-dialog
    v-model="showPreviewModal"
    width="90%"
    :show-close="true"
    title=" "
    :modal-class="'preview-modal'" style="max-width: 1100px;"
  >
    <el-image
      :src="template.preview"
      fit="contain"
      style="width: 100%;"
    />
  </el-dialog>
</template>

<script setup>
import { defineProps, defineEmits, ref, computed } from 'vue'
import { Warning, Close } from '@element-plus/icons-vue'

const showPreviewModal = ref(false);

const handleCloseModal = () => {
  showPreviewModal.value = false
}

const props = defineProps({
  template: {
    type: Object,
    required: true
  },
  checkingRequirements: {
    type: Boolean,
    default: false
  },
  loading: {
    type: Boolean,
    default: false
  },
  hidePreviewAll: {
    type: Boolean,
    default: false
  },
  categorySelected: {
    type: Boolean,
    default: false
  }
})

// Robust check for home tags
const hasHomeTags = computed(() => {
  if (!props.template.tags) return false;
  if (!Array.isArray(props.template.tags)) return false;
  return props.template.tags.includes('home');
});

const emit = defineEmits(['preview', 'import', 'click', 'preview-all'])

const handleCardClick = (event) => {
  if (!event.target.closest('.template-actions') && 
      !event.target.closest('.el-button') && 
      !event.target.closest('.el-tag')) {
    emit('click', props.template)
  }
}

const handlePreview = () => {
  window.open(props.template.previewUrl, '_blank');
}

const handleBuyNow = () => {
  if (props.template.is_pro) {
    window.open('https://wphtmega.com/pricing/?utm_source=admin&utm_medium=mainmenu&utm_campaign=free', '_blank')
  } else {
    emit('import', props.template)
  }
}

const handlePreviewAll = () => {
  emit('preview-all', props.template)
}
</script>

<style lang="scss" scoped>
.template-card {
  height: 100%;
}
.image-container {
  position: relative;
  width: 100%;
  height: 200px;
  background: #f5f7fa;
  overflow: hidden;
}

.htmega-library-template-image {
  width: 100%;
  height: auto !important;
  min-height: 100%;
  display: block;
  object-fit: cover;
  object-position: top center;
  transition: transform 2s cubic-bezier(0.4, 0, 0.2, 1);
  cursor: pointer;
}

.template-card:hover .htmega-library-template-image {
  transform: translateY(calc(-100% + 200px));
}

.image-placeholder {
  width: 100%;
  height: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
  background: #f5f7fa;
  color: #909399;

  .loading-icon {
    width: 32px;
    height: 32px;
    animation: rotate 1s linear infinite;
  }
}

.image-error {
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  background: #f5f7fa;
  color: #f56c6c;
  gap: 8px;

  .el-icon {
    font-size: 24px;
  }
}

.pro-badge {
  position: absolute;
  top: 10px;
  right: 10px;
  background: #f56c6c;
  color: white;
  padding: 2px 8px;
  border-radius: 4px;
  font-size: 12px;
  font-weight: bold;
}

.template-info {
  padding: 16px;
}

.template-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 16px;
}

.template-title {
  font-weight: 600;
  font-size: 14px;
  margin: 0;
  flex: 1;
  margin-right: 8px;
}

.template-actions {
  display: flex;
  gap: 8px;
  justify-content: space-between;
  flex-wrap: wrap;

  .el-button {
    flex: 1;
    min-width: 80px;
    
    &.is-loading {
      color: white;
      background-color: #409EFF;
      opacity: 0.9;
    }
  }
}

@keyframes rotate {
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
}
</style>

<style>
.preview-modal .el-dialog__header {
  position: absolute;
  right: 20px;
  top: 20px;
  z-index: 10;
  padding: 0 !important;
  margin: 0 !important;
  height: 32px;
  display: block !important;
}

.preview-modal .el-dialog__headerbtn {
  width: 32px;
  height: 32px;
  position: static !important;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #fff;
  border-radius: 50%;
  transition: all 0.3s;
  box-shadow: 0 2px 12px 0 rgba(0,0,0,0.1);
}

.preview-modal .el-dialog__headerbtn:hover {
  background: #f5f5f5;
  transform: rotate(90deg);
}

.preview-modal .el-dialog__close {
  font-size: 18px !important;
  color: #606266 !important;
}

.preview-modal .el-dialog__headerbtn:hover .el-dialog__close {
  color: #409EFF !important;
}

.preview-modal .el-dialog__body {
  padding: 0;
  margin: 0;
}
</style>