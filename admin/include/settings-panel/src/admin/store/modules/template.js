// Template Library Store Module
const state = {
  allTemplates: [], // Raw templates from API
  templates: [], // Filtered templates
  loading: false,
  filters: {
    type: 'All', // Set default type to 'All'
    category: '',
    price: 'All', // Set default price to 'All'
    search: '',
    tagKey: ''
  },
  page: 1,
  perPage: 20,
  hasMore: true
}

const mutations = {
  SET_ALL_TEMPLATES(state, templates) {
    state.allTemplates = templates
  },
  SET_TEMPLATES(state, templates) {
    state.templates = templates
  },
  APPEND_TEMPLATES(state, templates) {
    state.templates = [...state.templates, ...templates]
  },
  SET_LOADING(state, loading) {
    state.loading = loading
  },
  SET_FILTERS(state, filters) {
    state.filters = { ...state.filters, ...filters }
    state.page = 1 // Reset page when filters change
    state.templates = [] // Clear existing templates when filters change
  },
  SET_PAGE(state, page) {
    state.page = page
  },
  SET_HAS_MORE(state, hasMore) {
    state.hasMore = hasMore
  }
}

const actions = {
  async fetchTemplates({ commit, state, dispatch }) {
    // If we already have templates, use cache and load more
    if (state.allTemplates.length > 0) {
      commit('SET_PAGE', 1)
      commit('SET_TEMPLATES', [])
      dispatch('loadMoreTemplates')
      return
    }

    try {
      commit('SET_LOADING', true)
      // First try to get from HTTM if available
      let templateInfo = window.HTTM?.alldata
      
      // If not available or empty, fetch from API
      if (!templateInfo?.length) {
        const response = await fetch(window.HTTM.ajaxurl, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/x-www-form-urlencoded',
          },
          body: new URLSearchParams({
            action: 'htmega_get_templates',
            nonce: window.HTTM.plgactivenonce
          })
        })
        const data = await response.json()
        if (data.success && data.data) {
          templateInfo = data.data.templates || []
        }
      }

      if (templateInfo?.length > 0) {
        templateInfo = templateInfo.sort((a, b) => b.id - a.id);
        const processedTemplates = templateInfo.map(template => ({
          id: template.id,
          title: template.title,
          type: template.type || 'Uncategorized',
          demoType: template.demoType || template.type || 'template',
          tmpType: template.tmpType,
          tags: template.tags || [],
          is_pro: template.isPro,
          preview: template.thumbnail,
          buyLink: template.buyLink || window.HTTM?.pro_link,
          shareId: template.shareId,
          previewUrl: template.url,
          requiredPlugins: template.freePlugins,
          requiredProPlugins: template.proPlugins,
          requiredTheme: template.requiredtheme,
          htmegaProActive: HTTM.htmegaProActive,
          labelText: HTTM.buttontxt
        }))
        commit('SET_ALL_TEMPLATES', processedTemplates)
        commit('SET_PAGE', 1)
        await dispatch('loadMoreTemplates')
      }
    } catch (error) {
      console.error('Failed to fetch templates:', error)
      commit('SET_ALL_TEMPLATES', []) // Clear templates on error
    } finally {
      commit('SET_LOADING', false) // Always clear loading state
    }
  },

  loadMoreTemplates({ commit, state, getters }) {
    const start = (state.page - 1) * state.perPage
    const end = start + state.perPage
    const newTemplates = getters.filteredAllTemplates.slice(start, end)
    
    if (newTemplates.length > 0) {
      if (state.page === 1) {
        commit('SET_TEMPLATES', newTemplates)
      } else {
        commit('APPEND_TEMPLATES', newTemplates)
      }
      commit('SET_PAGE', state.page + 1)
      commit('SET_HAS_MORE', end < getters.filteredAllTemplates.length)
    } else {
      commit('SET_HAS_MORE', false)
      if (state.page === 1) {
        commit('SET_TEMPLATES', [])
      }
    }
  }
}

const getters = {
  filteredAllTemplates: (state) => {
    const filtered = state.allTemplates.filter(template => {
      // Type filter
      const matchesType = state.filters.type === 'All' || template.type === state.filters.type

      // Category filter (shareId)
      const matchesCategory = !state.filters.category || template.shareId === state.filters.category

      // Price filter
      const matchesPrice = state.filters.price === 'All' ||
        (state.filters.price === 'free' && !template.is_pro) ||
        (state.filters.price === 'pro' && template.is_pro)

      // Search filter
      const matchesSearch = !state.filters.search ||
        template.title.toLowerCase().includes(state.filters.search.toLowerCase())
      // Handle home page templates vs subpages
      if (state.filters.category && state.filters.type === 'page') {
        if (state.filters.tagKey) {
          return matchesType && matchesCategory && matchesPrice && matchesSearch && template.tags.includes(state.filters.tagKey);
        }
        if ( state.filters.tagKey == undefined) {
          return matchesType && matchesCategory && matchesPrice && matchesSearch;
        }
        return matchesType && matchesCategory && matchesPrice && matchesSearch && template.tags.includes('home');
      } else {
        return matchesType && matchesCategory && matchesPrice && matchesSearch;
      }
    })

    // Sort so home templates appear first before pagination
    return filtered.sort((a, b) => {
      const aIsHome = a.tags && a.tags.includes('home');
      const bIsHome = b.tags && b.tags.includes('home');
      if (aIsHome && !bIsHome) return -1;
      if (!aIsHome && bIsHome) return 1;
      return 0;
    });
  }
}

export default {
  namespaced: true,
  state,
  mutations,
  actions,
  getters
}
