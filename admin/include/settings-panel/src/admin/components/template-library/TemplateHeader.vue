<template>
  <div class="header">
    <div class="header-content">
      <h2 class="page-title">{{ selectedCategory || localizedStrings?.labels?.all }} {{ localizedStrings?.labels?.templates }}</h2>
      <div class="header-actions">
        <!-- Search Bar -->
        <el-input
          v-model="localSearch"
          :placeholder="localizedStrings?.labels?.searchTemplate"
          class="search-input"
          :prefix-icon="Search"
        />

        <!-- Price Filter -->
        <el-select
          v-model="selectedPriceModel"
          placeholder="Price"
          class="price-select" v-if="(localizedStrings?.htmegaProActive == 'false')"
        >
          <el-option label="All Pricing" value="All" />
          <el-option label="Free" value="free" />
          <el-option label="Pro" value="pro" />
        </el-select>

        <!-- Refresh Button -->
        <el-button
          :icon="Refresh"
          circle
          @click="handleRefresh"
          :loading="loading"
        />
        <!-- Go Pro Button -->
        <el-button type="primary" @click="handleUpgradePro" v-if="(localizedStrings?.htmegaProActive == 'false')">
          {{ localizedStrings?.buttontxt?.upgradeToPro }}
        </el-button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed, ref, watch } from 'vue'
import { Search, Refresh } from '@element-plus/icons-vue'

// Debounce function
function debounce(fn, delay = 300) {
  let timeout
  return (...args) => {
    clearTimeout(timeout)
    timeout = setTimeout(() => fn(...args), delay)
  }
}

const props = defineProps({
  selectedCategory: {
    type: String,
    default: ''
  },
  searchQuery: {
    type: String,
    default: ''
  },
  selectedPrice: {
    type: String,
    default: 'All'
  }
})

const localizedStrings = window.HTTM;

const emit = defineEmits([
  'update:searchQuery',
  'update:selectedPrice',
  'templatesUpdated'
])

const localSearch = ref(props.searchQuery)

// Create debounced search function
const debouncedSearch = debounce((value) => {
  emit('update:searchQuery', value)
}, 500)

// Watch for changes in local search
watch(localSearch, (newValue) => {
  debouncedSearch(newValue)
})

const selectedPriceModel = computed({
  get: () => props.selectedPrice,
  set: (value) => emit('update:selectedPrice', value)
})

const loading = ref(false)

const handleRefresh = async () => {
  loading.value = true
  try {
    const response = await window.elementorCommon.ajax.addRequest("get_htmega_library_data", {
      data: { sync: true }
    })
    if (response?.templates) {
      emit('refresh', response?.templates);
    }
  } catch (error) {
    console.error('Error refreshing templates:', error)
  } finally {
    loading.value = false
  }
}

const handleUpgradePro = () => {
  emit('upgrade')
}
</script>

<style lang="scss" scoped>
.header {
  background-color: var(--el-bg-color);
  border-bottom: 1px solid var(--el-border-color-light);
  padding: 0 20px;
  flex-shrink: 0;
}

.header-content {
    min-height: 62px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 5px;
    padding: 5px 0;
    flex-wrap: wrap;
}

.page-title {
  font-size: 20px;
  font-weight: 600;
  margin: 0;
  line-height: 1.2;
}

.header-actions {
    display: flex;
    gap: 12px;
    align-items: center;
}

.search-input {
  width: 300px;
}

.price-select {
  width: 140px;
}
@media only screen and (max-width: 991px) {
  .header-actions {
    flex-wrap: wrap;
  }
  .search-input {
    width: 200px;
  }
}
</style>
