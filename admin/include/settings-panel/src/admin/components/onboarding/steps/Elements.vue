<!-- src/components/Onboarding/steps/Elements.vue -->
<template>
<div class="htmega-elements-content">
    <h1 class="htmega-title">{{ elementsData.title }}</h1>
    <p class="htmega-desc">{{ elementsData.description }}</p>

    <div class="htmega-elements-section">
      <div :class="['htmega-elements-categories htmega-row-controler', { 'htmega-show-all-items': showAll }]">
        <div v-for="(categoryElements, category) in categorizedElements" 
          :key="category" 
          class="htmega-category-section">
          <div class="category-header">
            <h3 class="category-title">{{ category }}</h3>
            <div class="category-controls">
              <el-button 
                size="small"
                @click="enableCategory(category)"
                style="background-color: #000000; color: #ffffff; margin-right: 10px;"
              >
                {{ onboardingData.buttons.enable_all }}
              </el-button>
              <el-button 
                size="small"
                @click="disableCategory(category)"
                style="border-color:#dddddd;color: #666666;"
              >
                {{ onboardingData.buttons.disable_all }}
              </el-button>
            </div>
          </div>
          <el-row :gutter="20">
            <el-col :xs="24" :sm="12" :md="8" :lg="6" 
              v-for="field in categoryElements" 
              :key="field.id" 
              style="margin-bottom: 30px;">
              <el-card style="width: auto;border-color:#7D8087; border-radius: 8px;" shadow="never" border-card="false" body-style="padding: 14px 22px;display: flex; align-items: center; justify-content: space-between;gap:10px;"  @click="field.is_pro ? $emit('openProModal',true) : null">
                <div class="card-field-label-switcher" style="display: flex; align-items: center; gap: 8px">
                  <span style="display: flex; align-items: center;color: #000; font-size: 16px;" :style="{'color': field.default == 'on'?'#000000':'#7D8087'}">
                    {{field.name}}
                    <ProBadge v-if="field.is_pro" style="margin-left: 0;" />
                  </span>
                </div>
                <div class="card-field-element-switcher">
                  <el-switch
                    v-model="field.default"
                    class="ml-2"
                    inline-prompt
                    style="--el-switch-on-color: #3489FE; --el-switch-off-color: #7D8087;"
                    active-text="ON"
                    inactive-text="OFF"
                    :active-value="'on'"
                    :inactive-value="'off'"
                    @change="handleElementChange(field)"
                    :disabled="field.is_pro"
                  />
                </div>
              </el-card>
            </el-col>
          </el-row>
        </div>
      </div>
      <div class="htmega-view-all">
          <button class="view-all-link" @click.prevent="toggleShowAll">
            {{ showAll ? elementsData.less_all : elementsData.view_all }}
          </button>
      </div>
    </div>

    <div v-if="notification" class="notification">{{ notification }}</div>
    <div class="htmega-onboard-footer">
        <a href="#" class="back-button htmega-onboarding-step-click" data-step="welcome" @click.prevent="handleBack">
            <span class="dashicons dashicons-arrow-left-alt"></span>
            {{ onboardingData.buttons.back }}
        </a>
        <a href="#" class=" next-button htmega-onboarding-step-click" data-step="modules" @click.prevent="handleProceed">
            {{ onboardingData.buttons.next }}
            <span class="dashicons dashicons-arrow-right-alt"></span>
        </a>
    </div>
  </div>
</template>

<script>
import { mapState, mapActions } from 'vuex'
import FieldsWrapper from '../../Fields-wrapper.vue';
import Switcher from '../../fields/switcher/switcher.vue';
import Element from '../../fields/element/element.vue';
import{ElRow, ElCol, ElSwitch, ElCard} from 'element-plus'
import ProBadge from '../../ui/ProBadge.vue';
export default {
  name: 'ElementsStep',

  data() {
    return {
      showAll: false,
      notification: '',
      localElements: [],
      basicElements: [
        'accordion',
        'animatesectiontitle',
        'specialadsbanner',
        'button',
        'calltoaction',
        'carousel',
        'customevent',
        'flipbox',
        'galleryjustify',
        'imagecomparison',
        'imagemarker',
        'imagemasonry',
        'inlinemenu',
        'instagram',
        'lightbox',
        'modal',
        'newtsicker',
        'offcanvas',
        'postcarousel',
        'postgrid',
        'brandlogo',
      ],
      advancedElements: [
        "accordion",
        "animatesectiontitle",
        "addbanner",
        "specialadsbanner",
        "blockquote",
        "brandlogo",
        "button",
        "calltoaction",
        "carousel",
        "counter",
        "customevent",
        "dropcaps",
        "flipbox",
        "galleryjustify",
        "imagecomparison",
        "imagemagnifier",
        "imagemarker",
        "imagemasonry",
        "inlinemenu",
        "instagram",
        "lightbox",
        "modal",
        "newtsicker",
        "notify",
        "offcanvas",
        "panelslider",
        "popover",
        "postcarousel",
        "postgrid",
        "postslider",
        "pricinglistview",
        "pricingtable",
        "progressbar",
        "scrollimage",
        "scrollnavigation",
        "sectiontitle",
        "service",
        "singlepost",
        "thumbgallery",
        "socialshere",
        "switcher",
        "tabs",
        "teammember",
        "testimonial",
        "toggle",
        "userloginform",
        "userregisterform",
        "verticletimeline",
        "workingprocess",
        "audio_player"
      ]
    }
  },

  computed: {
    ...mapState('onboarding', ['settings']),
    elements: {
      get() {
        return this.$store.state.onboarding.settings.elements || [];
      },
      set(value) {
        this.$store.commit('onboarding/updateSettings', {
          elements: value
        });
      }
    },
    categorizedElements() {
      const elements = this.localElements || [];
      return elements.reduce((acc, element) => {
        const category = element.category || 'General';
        if (!acc[category]) {
          acc[category] = [];
        }
        acc[category].push(element);
        return acc;
      }, {});
    },
    onboardingData() {
      return window.htmegaOptions?.onboarding || {}
    },
    elementsData() {
      return this.onboardingData.elements || {}
    },
  },

  methods: {
    ...mapActions([
      'updateOnboardingSettings',
      'completeOnboardingStep',
      'backOnboardingStep',
      'setOnboardingStep'
    ]),

    initializeElements() {
      // Get elements from htmegaOptions
      let elements = this.$store.state.onboarding.settings.elements;
      if (!elements || elements.length === 0) {
        elements = window.htmegaOptions?.settings?.htmega_element_tabs || [];
        let setingType = this.$store.state.onboarding.settings.setupType;
        let trunOnelEments = setingType === 'advanced' ? this.advancedElements : this.basicElements;
        // Initialize with proper default values
        elements = elements.map(element => ({
          ...element,
          default: trunOnelEments.includes(element.id) ? 'on' : 'off'
        }));

        // Update store
        this.$store.dispatch('updateOnboardingSettings', {
          key: 'elements',
          value: elements
        });
      }
      this.localElements = elements;
    },

    handleElementChange(element) {
      const index = this.localElements.findIndex(e => e.id === element.id);
      if (index === -1) return;

      // Update local state
      this.localElements[index] = {
        ...this.localElements[index],
        default: element.default
      };

      // Update store
      this.$store.dispatch('updateOnboardingSettings', {
        key: 'elements',
        value: this.localElements
      });
   },

    async enableAll() {
      this.localElements = this.localElements.map(element => ({
        ...element,
        default: element.is_pro ? element.default : 'on'
      }));

      await this.$store.dispatch('updateOnboardingSettings', {
        key: 'elements',
        value: this.localElements
      });
    },

    async disableAll() {
      this.localElements = this.localElements.map(element => ({
        ...element,
        default: element.is_pro ? element.default : 'off'
      }));

      await this.$store.dispatch('updateOnboardingSettings', {
        key: 'elements',
        value: this.localElements
      });
    },

    enableCategory(category) {
      const categoryElements = this.categorizedElements[category];
      categoryElements.forEach(element => {
        if (!element.is_pro && element.default !== 'on') {
          element.default = 'on';
          this.handleElementChange(element);
        }
      });
    },
    
    disableCategory(category) {
      const categoryElements = this.categorizedElements[category];
      categoryElements.forEach(element => {
        if (!element.is_pro && element.default !== 'off') {
          element.default = 'off';
          this.handleElementChange(element);
        }
      });
    },
    
    async handleBack() {
      // Remove elements step from completed steps
      await this.backOnboardingStep('elements');
      
      // Set current step to welcome
      this.setOnboardingStep('welcome');
    },
    
    async handleProceed(e) {
      e.preventDefault();
      await this.$store.dispatch('updateOnboardingSettings', {
        key: 'elements',
        value: this.localElements
      });
      await this.$store.dispatch('completeOnboardingStep', 'elements');
      this.$emit('proceed');
    },
    
    toggleShowAll() {
      this.showAll = !this.showAll;
    }
  },

  watch: {
    // Watch store changes
    '$store.state.onboarding.settings.elements': {
      handler(newValue) {
        if (newValue) {
          this.localElements = [...newValue];
        }
      },
      deep: true,
      immediate: true
    }
  },

  created() {
    this.initializeElements();
  },
  components: {
    FieldsWrapper,
    Switcher,
    Element,
    ElRow,
    ElCol,
    ElSwitch,
    ProBadge
  }
}
</script>
<style scoped>
  .section-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 39px;
    border-bottom: 1px solid #ddd;
    padding-bottom: 20px;
    flex-wrap: wrap;
}

  .htmega-head-right {
    display: flex;
  }

  :deep(.el-button) {
    height: auto;
    padding: 8px 20px;
    font-size: 14px;
  }

  :deep(.el-button:disabled) {
    opacity: 0.6;
    cursor: not-allowed;
  }


.htmega-row-controler{
  max-height: 356px;
  overflow: hidden;
  transition: max-height 0.5s cubic-bezier(0.25, 0.46, 0.45, 0.94)
}
.htmega-row-controler.htmega-show-all-items{
  max-height: max-content;
  overflow: auto;
  transition: max-height 0.5s cubic-bezier(0.25, 0.46, 0.45, 0.94);
  overflow-x: hidden;
}


/* Elements Page Styles */
.htmega-title {
  font-size: 40px;
  color: #000000;
  text-align: center;
  margin: 0 0 10px;
  font-weight: 500;
}

.htmega-desc {
  text-align: center;
  color: #666;
  font-size: 16px;
  margin: 0 0 40px;
}
.category-title{
  margin: 0;
}
.category-header{
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 30px;
    border-bottom: 1px solid rgb(221, 221, 221);
    padding-bottom: 20px;
}
@media screen and (max-width: 991px) {  
  .htmega-title {
    font-size: 32px;
  }
  .htmega-desc {
    font-size: 14px;
    margin-bottom: 20px;
  }
}
@media screen and (max-width: 575px) {
  .htmega-title {
    font-size: 24px;
  }
}

</style>