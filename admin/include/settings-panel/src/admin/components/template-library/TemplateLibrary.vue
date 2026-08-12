<template>
  <div class="htmega-template-library-container">
    <div class="dashboard-container" 
         element-loading-background="rgba(255, 255, 255, 0.95)"
         element-loading-class="custom-loading-mask">
      <!-- Sidebar -->
      <TemplateSidebar
        v-model:isOpen="isSidebarOpen"
        v-model:selectedType="selectedType"
        :templateTypes="templateTypes"
        :categories="filteredCategories"
        :activeCategory="activeCategory"
        @select-category="selectCategory"
        :htmegaProActive="HTTM?.htmegaProActive"
        :loading="sidebarLoading"
      />

      <!-- Main Content -->
      <div class="main-container">
        <TemplateHeader
          v-model:searchQuery="searchQuery"
          v-model:selectedPrice="selectedPrice"
          :selectedCategory="selectedCategory"
          :loading="loading"
          @refresh="handleRefresh"
          @upgrade="handleUpgradePro"
        />

        <div class="content-area" @scroll="handleScroll">
          <div class="template-grid">
            <!-- Show skeletons while loading -->
            <template v-if="loading">
              <el-row :gutter="20">
                <el-col 
                  :xs="24" 
                  :sm="12" 
                  :md="8" 
                  :lg="6" 
                  v-for="n in 12" 
                  :key="n"
                  class="template-col"
                >
                  <div class="template-skeleton">
                    <el-skeleton animated>
                      <template #template>
                        <div class="skeleton-card">
                          <el-skeleton-item variant="image" style="width: 100%; height: 200px;" />
                          <div class="skeleton-content">
                            <el-skeleton-item variant="text" style="width: 60%; margin: 10px 0" />
                            <div class="skeleton-buttons">
                              <el-skeleton-item variant="button" style="width: 45%; height: 35px" />
                              <el-skeleton-item variant="button" style="width: 45%; height: 35px" />
                            </div>
                          </div>
                        </div>
                      </template>
                    </el-skeleton>
                  </div>
                </el-col>
              </el-row>
            </template>
            <!-- Show actual templates when loaded -->
            <template v-else>
              <!-- Add the back button when showing subpages -->
              <div v-if="isShowingSubpages" class="subpages-header">
                <el-button @click="goBackToHomepages" :icon="ArrowLeft">
                  {{localizedStrings.buttontxt.backToHomepages}}
                </el-button>
                <h3>{{ selectedHomeTemplate ? selectedHomeTemplate.title : '' }} - {{localizedStrings.buttontxt.allPages}}</h3>
              </div>
              <template v-if="displayedTemplates.length > 0">
                <el-row :gutter="20">
                  <el-col 
                    :xs="24" 
                    :sm="12" 
                    :md="8" 
                    :lg="6" 
                    v-for="template in displayedTemplates" 
                    :key="template.id"
                    class="template-col"
                  >
                  <TemplateCard
                    :template="template"
                    :checking-requirements="checkingRequirements && checkingTemplateId === template.id"
                    :hide-preview-all="isShowingSubpages"
                   :category-selected=" selectedCategory && selectedType == 'page' ? true : false"
                    @import="handleBuyNow"
                    @preview-all="handlePreviewAll"
                  />
                  </el-col>
                </el-row>
              </template>
              <div v-else class="no-templates-message">
                <el-empty
                  :description="localizedStrings.message.notfound"
                  :image-size="200"
                >
                  <template #description>
                    <p>{{ localizedStrings.message.noMatchingTemplates }}</p>
                  </template>
                </el-empty>
              </div>
            </template>
          </div>
        </div>
      </div>
    </div>
  </div>

  <!-- Import Modal -->
  <el-dialog
    v-model="showImportModal"
    :title="dialogTitle"
    width="500px"
    :close-on-click-modal="false"
    :close-on-press-escape="false"
    :show-close="!importingAsLibrary && !importingAsPage"
    class="htwpt-modal"
    @closed="handleDialogClosed"
  >
    <div 
      class="htwpt-modal-body"
      v-loading="importingAsLibrary || importingAsPage"
      :element-loading-text="localizedStrings.message.importingTemplate"
    >
      <div class="modal-content">
        <div>
          <template v-if="!importMessage">
            <div v-if="checkingRequirements" class="checking-plugins">
              <div class="loader-content">
                <i class="el-icon-loading"></i>
              </div>
            </div>
            <template v-else>
              <!-- Required Items Section -->
              <div class="htwpt-required-items">
                <div class="htwpt-required-plugins">
                  <h5>{{ localizedStrings.message.requiredPlugins }}</h5>
                  <div class="plugin-list">
                    <div v-for="plugin in requiredPlugins" :key="plugin.slug" :class="['plugin-row', 'htwptemplata-plugin-' + plugin.slug]">
                      <div class="plugin-info">
                        <h3>{{ plugin.name }}</h3>
                      </div>
                      <div class="plugin-action">
                        <template v-if="plugin.isPro && plugin.status === 'not-installed'">
                          <a :href="plugin.buyLink || '#'" target="_blank" class="button">{{ localizedStrings.buttontxt.buyNow }}</a>
                        </template>
                        <template v-else>
                          <button
                            :class="{
                              'button': true,
                              'activated': plugin.status === 'active',
                              'activate-now': plugin.status === 'inactive',
                              'install-now': plugin.status === 'not-installed'
                            }"
                            :disabled="plugin.status === 'active' || plugin.loading"
                            @click="handlePluginAction(plugin)"
                          >
                            <span v-if="plugin.loading">
                              <i class="el-icon-loading"></i>
                              {{ plugin.status === 'inactive' ? localizedStrings.buttontxt.activating : localizedStrings.buttontxt.installing }}
                            </span>
                            <span v-else>
                              {{ plugin.status === 'active' ? localizedStrings.buttontxt.activated : plugin.status === 'inactive' ? localizedStrings.buttontxt.activate : localizedStrings.buttontxt.install }}
                            </span>
                          </button>
                        </template>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <!-- Import Options -->
              <div class="htwpt-import-options">
                <h4>{{localizedStrings.labels.importToLibrary}}</h4>
                <el-button 
                  type="primary" 
                  @click="confirmImport" 
                  :disabled="importingAsLibrary || importingAsPage"
                  class="import-button"
                >{{localizedStrings.buttontxt.tmplibrary}}</el-button>

                <el-divider>{{localizedStrings.labels.or}}</el-divider>

                <h4>{{localizedStrings.labels.createNewPage}}</h4>
                <div class="page-import-section">
                  <el-input
                    v-model="pageTitle"
                    :placeholder="localizedStrings.labels.enterPageName"
                    class="page-title-input"
                    :disabled="importingAsLibrary || importingAsPage"
                  />
                  <el-button 
                    type="primary"
                    @click="importAsPage"
                    :disabled="importingAsLibrary || importingAsPage"
                    class="import-as-page-button"
                  >
                  {{localizedStrings.buttontxt.tmppage}}
                  </el-button>
                </div>
              </div>
            </template>
          </template>

          <template v-else>
            <div class="import-success">
              <div class="success-icon">
                <svg viewBox="0 0 24 24" width="48" height="48">
                  <circle cx="12" cy="12" r="11" fill="#67C23A" />
                  <path d="M9.71 15.29l-3-3a1 1 0 0 1 1.42-1.42L10 12.59l5.29-5.3a1 1 0 0 1 1.42 1.42l-6 6a1 1 0 0 1-1.42 0z" fill="white"/>
                </svg>
              </div>
              <h2 class="success-title">{{ localizedStrings.message.importedSuccess }}</h2>
              <p class="success-subtitle">{{ localizedStrings.message.readyToUse }}</p>
              <div class="success-actions">
                <div class="htwpt-edit">
                  <a v-if="editUrl" :href="editUrl" target="_blank" class="el-button el-button--primary">
                    {{ localizedStrings.buttontxt.editTemplate }}
                  </a>
                </div>
                <el-button class="close-btn" @click="showImportModal = false">
                  {{ localizedStrings.buttontxt.close }}
                </el-button>
              </div>
            </div>
          </template>
        </div>
      </div>
    </div>
  </el-dialog>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted, watch, nextTick } from 'vue'
import { useStore } from 'vuex'
import { ElMessage, ElLoading, ElMessageBox } from 'element-plus'
import { ArrowLeft } from '@element-plus/icons-vue'
import TemplateCard from './TemplateCard.vue'
import TemplateSidebar from './TemplateSidebar.vue'
import TemplateHeader from './TemplateHeader.vue'

const store = useStore()

// Localized strings
const localizedStrings = window.HTTM;

// Template states
const selectedTemplate = ref(null)
const importedTemplateId = ref(null)
const checkingTemplateId = ref(null)
const requiredPlugins = ref([])
const requiredTheme = ref(null)
const importMessage = ref('')
const importingAsLibrary = ref(false)
const importingAsPage = ref(false)
const checkingRequirements = ref(false)

// Filter states with default values
const selectedType = ref('All') // Set default type to 'All'
const selectedCategory = ref('')
const selectedPrice = ref('All') // Set default price to 'All'
const searchQuery = ref('')

const selectedHomeTemplate = ref(null);
const isShowingSubpages = ref(false);
const subpagesCategory = ref('');
const tagName = ref('');

// Get state from store using computed properties
const loading = computed(() => store.state.template.loading)
const sidebarLoading = computed(() => store.state.template.loading)
//const sidebarLoading = ref(true);
const templates = computed(() => store.state.template.templates)
const hasMore = computed(() => store.state.template.hasMore)
const allTemplates = computed(() => store.state.template.allTemplates)



// Add this new function to handle the "Preview All" button click
async function handlePreviewAll(template) {
  // Store the original category for when we go back
  subpagesCategory.value = selectedCategory.value;

  // Set up subpage view
  selectedHomeTemplate.value = template;
  isShowingSubpages.value = true;

  // Get the template tags
  const templateTags = template.tags || [];

  // Filter templates based on template type and tags
  let filteredTemplates = [];

  if (selectedType.value && selectedType.value.toLowerCase() === 'page') {

    let  tagNames = templateTags
  .filter(tag => tag.includes("-home")) // Filter out elements that include '-home'
  .map(tag => tag.replace("-home", ""));
  tagName.value = tagNames[0];
    if (tagNames.length > 0) {

      filteredTemplates = allTemplates.value.filter(temp =>
        temp.tags && temp.tags.includes(tagNames[0])
      );
    } else {
      filteredTemplates = allTemplates.value.filter(temp => temp.shareId === template.shareId);
    }
  } else {
    // For 'all' or other types, show templates that share any tag
    filteredTemplates = allTemplates.value.filter(temp => temp.shareId === template.shareId);
  }

  // Sort templates so home template appears first
  filteredTemplates = filteredTemplates.sort((a, b) => {
    const aIsHome = a.tags && a.tags.includes('home');
    const bIsHome = b.tags && b.tags.includes('home');
    if (aIsHome && !bIsHome) return -1;
    if (!aIsHome && bIsHome) return 1;
    return 0;
  });

  // Update the page title and templates
  //selectedCategory.value = template.shareId;

  // Set loading state
  store.commit('template/SET_LOADING', true);

  // Update templates and trigger re-render
  await nextTick(() => {
    store.commit('template/SET_TEMPLATES', filteredTemplates);
    store.commit('template/SET_LOADING', false);
  });
}

// Create a new computed property for displayed templates
const displayedTemplates = computed(() => {

  // if (selectedType.value == 'all'){
  //   return selectedType.value ='page'
  // }

    // if (selectedType.value == 'page') {
    //   const filterdItems = allTemplates.value.filter(template => template.tags.includes("home"));
    //   return filterdItems;
    // }

  if (!isShowingSubpages.value && !selectedCategory.value &&
      selectedType.value && selectedType.value.toLowerCase() === 'page') {
    // Sort so all home pages appear first, then other pages
    return [...templates.value].sort((a, b) => {
      const aIsHome = a.tags && a.tags.includes('home');
      const bIsHome = b.tags && b.tags.includes('home');
      if (aIsHome && !bIsHome) return -1;
      if (!aIsHome && bIsHome) return 1;
      return 0;
    });

  }

  // If showing subpages, filter for subpages
  if (isShowingSubpages.value && selectedHomeTemplate.value) {
    let  templateNames = selectedHomeTemplate.value.tags
  .filter(tag => tag.includes("-home")) // Filter out elements that include '-home'
  .map(tag => tag.replace("-home", ""));

    // Approach 1: Filter by shareId match
    const subpagesByShareId = templates.value.filter(template => {
      return template.tags.includes(templateNames[0]);
    });
    if (subpagesByShareId.length > 0) {
      // Sort so home template appears first
      return [...subpagesByShareId].sort((a, b) => {
        const aIsHome = a.tags && a.tags.includes('home');
        const bIsHome = b.tags && b.tags.includes('home');
        if (aIsHome && !bIsHome) return -1;
        if (!aIsHome && bIsHome) return 1;
        return 0;
      });
    }
  }
  
  // If not showing subpages and we have a category selected
  if (!isShowingSubpages.value && selectedCategory.value) {

    if (selectedType.value === 'page'){
      // For other types (pages, etc.), filter for homepages
      const homepages = templates.value.filter(template => {
        return template.tags && template.tags.includes('home');
      });
      return homepages;
    } else {
        // For 'All' types or other types, sort so home templates appear first
        const categoryTemplates = templates.value.filter(template => {
          return template.shareId === selectedCategory.value;
        });
        return [...categoryTemplates].sort((a, b) => {
          const aIsHome = a.tags && a.tags.includes('home');
          const bIsHome = b.tags && b.tags.includes('home');
          if (aIsHome && !bIsHome) return -1;
          if (!aIsHome && bIsHome) return 1;
          return 0;
        });
    }

  }
  // Default: show all templates, but sort so home templates appear first
  return [...templates.value].sort((a, b) => {
    const aIsHome = a.tags && a.tags.includes('home');
    const bIsHome = b.tags && b.tags.includes('home');
    if (aIsHome && !bIsHome) return -1;
    if (!aIsHome && bIsHome) return 1;
    return 0;
  });
});


// Computed properties for filtering
const filteredCategories = computed(() => {
  // Get templates for the selected type
  const typeFilteredTemplates = selectedType.value === 'All'
    ? allTemplates.value
    : allTemplates.value.filter(template => template.type === selectedType.value)

  // Create categories based on shareId
  const categoryMap = new Map()

  typeFilteredTemplates.forEach(template => {
    if (!template.shareId) return

    if (!categoryMap.has(template.shareId)) {
      categoryMap.set(template.shareId, {
        id: template.shareId.toLowerCase().replace(/\s+/g, '-'),
        name: template.shareId,
        count: 1,
        type: template.type,
        thumbnail: template.thumbnail
      })
    } else {
      categoryMap.get(template.shareId).count++
    }
  })
  return Array.from(categoryMap.values())
})

// Computed property for active category
const activeCategory = computed(() => {
  if (selectedCategory.value) {
    const category = filteredCategories.value.find(cat => cat.name === selectedCategory.value)
    return category ? category.id : ''
  }
  return '' // Don't select any category by default
})

// Computed property for filtered templates
const filteredTemplates = computed(() => {
  return templates.value
})

// Computed property for dialog title
const dialogTitle = computed(() => {
  if (selectedTemplate.value) {
    return selectedTemplate.value.title;
  }
  return 'Import Template'
})

// Computed property for edit URL
const editUrl = computed(() => {
  if (importedTemplateId.value) {
    return `${HTTM.adminURL}post.php?post=${importedTemplateId.value}&action=elementor`
  }
  return '#'
})

// Computed property for template types with counts
const templateTypes = computed(() => {
  const types = [{ 
    value: 'All', 
    label: window.HTTM.buttontxt.allTypes, 
    count: allTemplates.value.length 
  }];
  
  // Get unique types from templates
  const uniqueTypes = [...new Set(allTemplates.value.map(t => t.type))];

  // Display labels differ from the raw `type` value used for filtering:
  // 'section' templates are shown to users as "Blocks", 'container' templates as "Sections".
  const typeLabels = {
    section: 'Blocks',
    container: 'Sections',
  };

  // Add types with proper labels and counts
  uniqueTypes.forEach(type => {
    if (type && type !== 'All') {
      types.push({
        value: type,
        label: typeLabels[type] || ( type.charAt(0).toUpperCase() + type.slice(1) ),
        count: allTemplates.value.filter(t => t.type === type).length
      });
    }
  });
  
  return types;
})

// Methods
const loadTemplates = async () => {
  // Set initial filters
  store.commit('template/SET_FILTERS', {
    type: selectedType.value,
    category: selectedCategory.value,
    price: selectedPrice.value,
    search: searchQuery.value,
  tagKey: tagName.value  })
  await store.dispatch('template/fetchTemplates')
  sidebarLoading.value = false;
}

const loadMoreTemplates = async () => {
  await store.dispatch('template/loadMoreTemplates')
}

const handleScroll = () => {
  const container = document.querySelector('.content-area')
  if (!container || loading.value || !hasMore.value) return

  const { scrollTop, scrollHeight, clientHeight } = container
  if (scrollTop + clientHeight >= scrollHeight - 50) {
    loadMoreTemplates()
  }
}


// Setup scroll listener and load initial templates
onMounted(async () => {
  try {
    // Only load templates if we don't have any
    if (!allTemplates.value.length) {
      await loadTemplates()
    } else {
      // If we have templates, just apply filters and load more
      store.commit('template/SET_PAGE', 1)
      store.commit('template/SET_TEMPLATES', [])
      store.commit('template/SET_FILTERS', {
        type: selectedType.value,
        category: selectedCategory.value,
        price: selectedPrice.value,
        search: searchQuery.value,
      tagKey: tagName.value      })
      store.dispatch('template/loadMoreTemplates')
    }
    
    // Add scroll listener
    nextTick(() => {
      const container = document.querySelector('.content-area')
      if (container) {
        container.addEventListener('scroll', handleScroll)
      }
    })
    
  } catch (error) {
    console.error('Error during initial load:', error)
  }
})

// Clean up scroll listener
onUnmounted(() => {
  const container = document.querySelector('.content-area')
  if (container) {
    container.removeEventListener('scroll', handleScroll)
  }
})

// Add this watch for isShowingSubpages
watch(isShowingSubpages, async (newValue, oldValue) => {
  if (newValue && !oldValue && selectedHomeTemplate.value) {
    // Reset page and clear existing templates
    store.commit('template/SET_PAGE', 1);
    store.commit('template/SET_TEMPLATES', []);
    // Update filters to focus on the category of the selected homepage
    store.commit('template/SET_FILTERS', {
      type: selectedType.value,
      category: selectedHomeTemplate.value.shareId || '',
      price: selectedPrice.value,
      search: searchQuery.value,
    tagKey: tagName.value    });
    
    // Load templates with the new filters
    await store.dispatch('template/loadMoreTemplates');
  }
});

// Watch type changes and reset subpage view
watch(selectedType, (newValue) => {
  // Reset subpage view
  isShowingSubpages.value = false;
  selectedHomeTemplate.value = null;
  selectedCategory.value = '';
  // Apply filters
  store.commit('template/SET_PAGE', 1)
  store.commit('template/SET_TEMPLATES', [])
  store.commit('template/SET_FILTERS', {
    type: newValue,
    category: selectedCategory.value,
    price: selectedPrice.value,
    search: searchQuery.value,
  tagKey: tagName.value  })
  store.dispatch('template/loadMoreTemplates')
}, { immediate: false })

// Watch price and search changes
watch([selectedPrice, searchQuery], () => {
  // Reset subpage view
  //isShowingSubpages.value = false;
  //selectedHomeTemplate.value = null;
  
  // Apply filters
  store.commit('template/SET_PAGE', 1)
  store.commit('template/SET_TEMPLATES', [])
  store.commit('template/SET_FILTERS', {
    type: selectedType.value,
    category: selectedCategory.value,
    price: selectedPrice.value,
    search: searchQuery.value,
    tagKey: tagName.value
  })
  store.dispatch('template/loadMoreTemplates')
}, { immediate: false })

// Handle category selection
const selectCategory = (category) => {
  // Reset subpage view
  isShowingSubpages.value = false;
  selectedHomeTemplate.value = null;
  tagName.value = '';
  
  
  // Update category and apply filters
  store.commit('template/SET_PAGE', 1)
  store.commit('template/SET_TEMPLATES', [])
  selectedCategory.value = category.name
  
  store.commit('template/SET_FILTERS', {
    type: selectedType.value,
    category: category.name,
    price: selectedPrice.value,
    search: searchQuery.value,
  tagKey: tagName.value  })
  store.dispatch('template/loadMoreTemplates')
}

// Handle buy now
const handleBuyNow = async (template) => {
  if (checkingRequirements.value) return
  checkingRequirements.value = true
  checkingTemplateId.value = template.id // Set the template being checked
  selectedTemplate.value = template
  importMessage.value = ''
  editUrl.value = ''
  
  try {
    // Check plugin status
    const formData = new FormData()
    formData.append('action', 'htmega_ajax_get_required_plugin')
    formData.append('freeplugins', template.requiredPlugins),
    formData.append('proplugins', template.requiredProPlugins)
    formData.append('plgactivenonce', window.HTTM.plgactivenonce)

    const response = await fetch(window.HTTM.ajaxurl, {
      method: 'POST',
      body: formData
    })
    const result = await response.json()
    
    if (!result.success) {
      throw new Error('Failed to get plugin requirements')
    }

    // Update plugin status from JSON response
    requiredPlugins.value = [
      ...result.data.free.map(plugin => ({
        ...plugin,
        loading: false
      })),
      ...result.data.pro.map(plugin => ({
        ...plugin,
        loading: false
      }))
    ]
    // Only open modal when content is ready
    showImportModal.value = true
  } catch (error) {
    console.error('Error checking requirements:', error)
    ElMessage.error('Failed to check template requirements')
    requiredPlugins.value = requiredPlugins.value.map(plugin => ({
      ...plugin,
      loading: false
    }))
  } finally {
    checkingRequirements.value = false
    checkingTemplateId.value = null // Reset the template being checked
  }
}

const handlePluginAction = async (plugin) => {
  try {
    plugin.loading = true
    const formData = new FormData()
    formData.append('action', 'htmega_ajax_plugin_activation')
    formData.append('plgactivenonce', window.HTTM.plgactivenonce)
    formData.append('plugindata', JSON.stringify({
      slug: plugin.slug,
      location: plugin.location
    }))

    const response = await fetch(window.HTTM.ajaxurl, {
      method: 'POST',
      body: formData
    })

    const result = await response.json()
    
    if (result.success) {
      plugin.status = 'active'
      ElMessage.success(result.data.message)
    } else {
      throw new Error(result.data.message)
    }
  } catch (error) {
    console.error('Plugin action failed:', error)
    ElMessage.error(error.message || 'Failed to perform plugin action')
  } finally {
    plugin.loading = false
  }
}

const handleDialogClosed = () => {
  nextTick(() => {
    importMessage.value = ''
    editUrl.value = ''
    importingAsLibrary.value = false
    importingAsPage.value = false
    checkingRequirements.value = false
    pageTitle.value = ''
  })
}

const handleEditTemplate = () => {
  const editUrl = HTTM.adminURL + 'post.php?post=' + importedTemplateId.value + '&action=elementor'
  window.open(editUrl, '_blank')
  showImportModal.value = false
}

const confirmImport = () => {
  importingAsLibrary.value = true
  importTemplate(selectedTemplate.value)
}

const importAsPage = () => {
  if (!pageTitle.value) {
    alert(localizedStrings.message.pageNameAlert)
    return
  }
  importingAsPage.value = true
  importTemplate(selectedTemplate.value, pageTitle.value)
}

const importTemplate = async (template, pageTitle = '') => {
  try {
    // Check if all requirements are met
    const hasUnmetRequirements = requiredPlugins.value.some(plugin => plugin.status !== 'active') || 
                                (requiredTheme.value && requiredTheme.value.status !== 'active')

    if (hasUnmetRequirements) {
      importingAsLibrary.value = false
      importingAsPage.value = false
      try {
        await ElMessageBox.confirm(
          'Some required plugins or theme are not activated. Would you like to proceed anyway?',
          'Warning',
          {
            confirmButtonText: 'Yes',
            cancelButtonText: 'No',
            type: 'warning'
          }
        )
      } catch {
        return
      }
    }

    const response = await fetch(window.HTTM.ajaxurl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
      },
      body: new URLSearchParams({
        action: 'htmega_ajax_request',
        httemplateid: template.id,
        htparentid: template.shareId || '',
        httitle: template.title,
        plgactivenonce: window.HTTM.plgactivenonce,
        pagetitle: pageTitle || '',
      })
    })

    const data = await response.json()
    
    if (data.id) {
      importedTemplateId.value = data.id
      importMessage.value = 'success'
    } else {
      throw new Error(data.message || 'Import failed')
    }
  } catch (error) {
    console.error('Import error:', error)
    ElMessage.error(error.message || 'Failed to import template')
    importMessage.value = error.message || 'Import failed'
  } finally {
    importingAsLibrary.value = false
    importingAsPage.value = false
  }
}

const handleRefresh = async () => {
  await store.dispatch('template/fetchTemplates')
}

const handleUpgradePro = () => {
  window.open('https://wphtmega.com/pricing', '_blank')
}

const showImportModal = ref(false)
const pageTitle = ref('')
const isSidebarOpen = ref(true)

// Function to go back to homepage selection
async function goBackToHomepages() {
  isShowingSubpages.value = false;
  selectedHomeTemplate.value = null;
  selectedType.value = 'page';
  
  // Restore the original category name
  selectedCategory.value = subpagesCategory.value;

  const filteredTemplates = allTemplates.value.filter(temp => temp.shareId === subpagesCategory.value);

  // Set loading state
  store.commit('template/SET_LOADING', true);
  
  // Update templates and trigger re-render
  await nextTick(() => {
    store.commit('template/SET_TEMPLATES', filteredTemplates);
    store.commit('template/SET_LOADING', false);
  });


}

</script>

<style>
.htmega-template-library-container {
  position: relative;
  width: 100%;
  height: 100%;
}

.dashboard-container {
  display: flex;
  height: calc(100vh - 120px);
  background-color: #fff;
  border-radius: 12px;
  overflow: hidden;
}

.main-container {
  flex: 1;
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

.content-area {
  flex: 1;
  overflow-y: auto;
  padding: 20px;
  position: relative;
}

.template-col {
  margin-bottom: 20px;
}

.template-skeleton {
  height: 100%;
}

.skeleton-card {
  border: 1px solid #eee;
  border-radius: 8px;
  overflow: hidden;
  background: #fff;
  height: 100%;
  box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.05);
  padding: 15px;
}

.skeleton-content {
  margin: 10px 0 0;
  width: 100%;
}

.skeleton-buttons {
  display: flex;
  justify-content: space-between;
  margin-top: 5px;
}

:deep(.el-skeleton__image) {
  width: 100% !important;
  height: 200px !important;
}

:deep(.el-skeleton__text) {
  height: 20px !important;
}

:deep(.el-skeleton__button) {
  border-radius: 4px;
}

.no-templates-message {
  width: 100%;
  padding: 40px;
  text-align: center;
}

/* Remove loading spinner */
:deep(.el-loading-mask) {
  display: none !important;
}

/* Rest of the styles remain the same */
.import-options {
  padding: 20px;
}

.section-title {
  font-size: 16px;
  color: var(--el-text-color-primary);
  margin-bottom: 16px;
  font-weight: 500;
}

.import-btn {
  width: 100%;
  margin-bottom: 16px;
  padding: 8px 16px;
  font-size: 14px;
  border-radius: 4px;
  border: none;
  background: #409EFF;
  color: white;
  cursor: pointer;
  transition: all 0.3s ease;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 120px;
}

.import-btn:hover:not(:disabled) {
  background: #66b1ff;
}

.import-btn:disabled {
  cursor: wait;
  opacity: 0.8;
}

.import-btn i {
  margin-right: 8px;
  font-size: 16px;
}

.import-button {
  width: 100%;
  margin-top: 10px;
  height: 40px;
  font-size: 14px;
}

.page-import-section {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.page-title-input {
  width: 100%;
}

.import-as-page-button {
  width: 100%;
  height: 40px;
  margin-top: 10px;
}

/* Success message styles */
.import-success {
  text-align: center;
  padding: 30px 20px;
}

.success-icon {
  margin-bottom: 20px;
}

.success-title {
  font-size: 20px;
  color: #2c3e50;
  margin: 0 0 10px;
  font-weight: 500;
}

.success-subtitle {
  font-size: 14px;
  color: #606266;
  margin: 0 0 20px;
}

.success-actions {
  display: flex;
  justify-content: center;
  gap: 10px;
}

.htwpt-edit a {
  text-decoration: none;
}

.close-btn {
  color: #606266;
}

.checking-plugins {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 200px;
}

.loader-content {
  text-align: center;
}

.loader-content i {
  font-size: 24px;
  margin-bottom: 10px;
  color: #409EFF;
}

.loader-content span {
  display: block;
  color: #606266;
  font-size: 14px;
}

.plugin-list {
  margin-top: 15px;
}

.plugin-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 12px 20px;
  background: #fff;
  border: 1px solid #e8e8e8;
  margin-bottom: 10px;
  border-radius: 3px;
}

.plugin-info h3 {
  margin: 0;
  font-size: 14px;
  color: #2c3e50;
}

.plugin-action button {
  padding: 5px 12px;
  font-size: 13px;
  border-radius: 3px;
  border: none;
  cursor: pointer;
  min-width: 80px;
  text-align: center;
  background: #fff;
  transition: all 0.3s ease;
}

button.activated {
  background-color: #7ed321 !important;
  color: #fff !important;
  cursor: default;
  opacity: 1 !important;
  font-weight: normal;
}

.button.activate-now,
.button.install-now {
  background: #409eff;
  color: #fff;
}

.button:disabled {
  opacity: 1;
  cursor: default;
}

.htwpt-required-items h4 {
  margin: 0 0 15px;
  padding: 0;
  font-size: 16px;
  color: #2c3e50;
}

.htwpt-required-plugins h5 {
  margin: 0 0 10px;
  padding: 0;
  font-size: 14px;
  color: #606266;
}

.htwpt-import-options {
  margin-top: 20px;
  padding-top: 20px;
  border-top: 1px solid #ebeef5;
}

.el-icon-loading {
  margin-right: 5px;
}

:deep(.el-dialog) {
  border-radius: 8px;
  max-width: 1200px;
}

:deep(.el-dialog__header) {
  display: none;
}

:deep(.el-dialog__body) {
  padding: 0;
}

.htwpt-modal-body {
  position: relative;
  min-height: 300px;
  padding: 20px;
}

:deep(.el-loading-mask) {
  background-color: rgba(255, 255, 255, 0.9);
}

:deep(.el-loading-spinner) {
  .el-loading-text {
    color: #409eff;
    font-size: 16px;
    margin-top: 15px;
  }
}
.el-button+.el-button{
  margin-left: 0;
}


.subpages-header {
  display: flex;
  align-items: center;
  padding: 12px 20px;
  margin-bottom: 20px;
  background-color: #f5f7fa;
  border-radius: 4px;
  box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.05);
}

.subpages-header h3 {
  margin: 0 0 0 15px;
  font-size: 16px;
  font-weight: 600;
  color: #409EFF;
}
</style>