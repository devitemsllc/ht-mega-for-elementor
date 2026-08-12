<template>
  <el-aside :width="isOpen ? '300px' : '64px'" class="sidebar">
    <div class="sidebar-header">
      <h2 v-if="isOpen" class="title">Categories</h2>
      <el-button
        class="toggle-btn"
        circle
        :icon="Grid"
      />
    </div>

    <div v-if="isOpen" class="template-type-selector">
      <el-select
        placeholder="Select Type"
        v-model="selectedTypeModel"
        class="type-select"
        :disabled="loading"
      >
        <el-option
          v-for="type in props.templateTypes"
          :key="type.value"
          :label="type.label + ' (' + type.count + ')'"
          :value="type.value"
        />
      </el-select>
    </div>

    <!-- Show skeletons while loading -->
    <template v-if="loading">
      <div v-for="n in 12" :key="n" class="category-skeleton">
        <el-skeleton animated>
          <template #template>
            <div class="skeleton-category">
              <el-skeleton-item variant="text" style="width: 70%;height: 15px;" />
              <el-skeleton-item variant="text" style="width: 10%;height: 15px;" />
            </div>
          </template>
        </el-skeleton>
      </div>
    </template>
    <!-- Show actual categories when loaded -->
    <el-menu
      v-else
      :collapse="!isOpen"
      class="categories-menu"
      :default-active="activeCategory"
    >
      <el-menu-item
        v-for="category in categories"
        :key="category.id"
        :index="category.id"
        class="category-item"
        @click="selectCategory(category)"
      >
        <template #title>
          <div class="category-content">
            <span class="category-name">{{ category.name }}</span>
            <el-tag size="small" class="count-tag">{{ category.count }}</el-tag>
          </div>
        </template>
      </el-menu-item>
    </el-menu>
  </el-aside>
</template>

<script setup>
import { computed } from 'vue'
import { Fold, Expand, Grid } from '@element-plus/icons-vue'

const props = defineProps({
  isOpen: {
    type: Boolean,
    default: true
  },
  selectedType: {
    type: String,
    default: 'All'
  },
  categories: {
    type: Array,
    default: () => []
  },
  activeCategory: {
    type: [String, Number],
    default: ''
  },
  loading: {
    type: Boolean,
    default: false
  },
  templateTypes: {
    type: Array,
    required: true
  }
})

const emit = defineEmits(['update:isOpen', 'update:selectedType', 'select-category'])

const selectedTypeModel = computed({
  get: () => props.selectedType,
  set: (value) => {
    if (value !== props.selectedType) {
      emit('update:selectedType', value)
    }
  }
})

const toggleSidebar = () => {
  emit('update:isOpen', !props.isOpen)
}

const selectCategory = (category) => {
  emit('select-category', category)
}
</script>

<style lang="scss" scoped>
.sidebar {
  background: #fff;
  border-right: 1px solid #e6e6e6;
  height: 100%;
  transition: width 0.3s;
  display: flex;
  flex-direction: column;
}

.sidebar-header {
  padding: 15px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  border-bottom: 1px solid #e6e6e6;

  .title {
    margin: 0;
    font-size: 16px;
    font-weight: 600;
  }
}

.toggle-btn {
  padding: 8px;
  border: none;
  background: transparent;
}

.template-type-selector {
  padding: 15px;
  border-bottom: 1px solid #e6e6e6;
}

.type-select {
  width: 100%;
}

.categories-menu {
  border: none;
  flex: 1;
  overflow-y: auto;

  &::-webkit-scrollbar {
    width: 6px;
  }

  &::-webkit-scrollbar-track {
    background: #f1f1f1;
  }

  &::-webkit-scrollbar-thumb {
    background: #888;
    border-radius: 3px;
  }

  :deep(.el-menu-item) {
    &.is-active {
      background-color: #ecf5ff !important;
    }

    &:hover {
      background-color: #ecf5ff;
    }
  }
}

.category-item {
  height: auto;
  line-height: 1.5;
  padding: 12px 15px;
}

.category-content {
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: 100%;
}

.category-name {
  font-size: 14px;
}

.count-tag {
  margin-left: 8px;
  transition: all 0.3s;
}

// Skeleton styles
.category-skeleton {
  padding: 12px 15px;
}

.skeleton-category {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 5px 10px;
}

:deep(.el-skeleton__text) {
  height: 16px !important;
}

/* Fix type select twitching */
:deep(.el-select) {
  width: 100%;
  .el-input__wrapper {
    box-shadow: none !important;
    border: 1px solid #dcdfe6;
  }
}

/* Prevent menu item twitching */
:deep(.el-menu-item) {
  min-height: 48px;
  height: auto !important;
}
</style>
