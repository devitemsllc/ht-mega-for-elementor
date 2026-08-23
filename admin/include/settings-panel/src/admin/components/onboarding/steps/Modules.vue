<!-- src/components/Onboarding/steps/Elements.vue -->
<template>
  <div class="htmega-elements-content">
      <h1 class="htmega-title">{{ modulesData.title }}</h1>
      <p class="htmega-desc">{{ modulesData.description }}</p>
  
      <div class="htmega-elements-section">
        <!-- <div class="section-header">
          <h3>Available Modules</h3>
          <div class="htmega-head-right">
            <el-button 
              round 
              @click="enableAll"
              style="background-color: #000000; color: #ffffff;"
            >
              {{ onboardingData.buttons.enable_all }}
            </el-button>
            <el-button 
              round 
              @click="disableAll"
              style="border-color:#7D8087;"
            >
              {{ onboardingData.buttons.disable_all }}
            </el-button>
          </div>
        </div> -->
        <div class="htmega-elements-categories">
          <el-row :gutter="20">
            <el-col :xs="24" :sm="12" :md="8" :lg="6"  
              v-for="field in modules" 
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
  
      <div class="htmega-onboard-footer">
          <a href="#" class="back-button htmega-onboarding-step-click" data-step="elements" @click.prevent="handleBack">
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
  import{ElRow, ElCol, ElSwitch, ElCard, ElButton} from 'element-plus'
  import ProBadge from '../../ui/ProBadge.vue';
  export default {
    name: 'ModulesStep',
  
    data() {
      return {
        showAll: false,
        notification: '',
        localElements: [],
        basicElements: [
          'postduplicator',
          'wrapperlink',
          'htmega_rpbar',
          'htmega_stt'
        ],
        advancedElements: [
          'themebuilder',
          'salenotification',
          'postduplicator',
          'wrapperlink',
          'floating_effects',
          'megamenubuilder',
          'htmega_rpbar',
          'htmega_stt'
        ]
      }
    },
  
    computed: {
      ...mapState('onboarding', ['settings']),
      onboardingData() {
        return window.htmegaOptions?.onboarding || {}
      },
      modulesData() {
        return this.onboardingData.modules || {}
      },
      modules: {
        get() {
          return this.localElements;
        },
        set(value) {
          this.localElements = value;
          this.$store.dispatch('updateOnboardingSettings', {
            key: 'modules',
            value
          });
        }
      },
      selectedElements: {
        get() {
          return this.$store.state.onboarding.settings.modules || [];
        },
        set(value) {
          this.$store.dispatch('updateOnboardingSettings', {
            key: 'modules',
            value: value
          });
        }
      }
    },
  
    methods: {
      ...mapActions([
      'updateOnboardingSettings', 
      'completeOnboardingStep',
      'backOnboardingStep'
    ]),
    isElementEnabled(element) {
        return element.default === 'on';
      },
      toggleShowAll() {
        this.showAll = !this.showAll
      },
  
      initializeElements() {
        // Get modules from htmegaOptions
        let modules = this.$store.state.onboarding.settings.modules;
        if (Array.isArray(modules) && modules.length === 0) {
          modules = window.htmegaOptions?.settings?.htmega_advance_element_tabs || [];
          let setingType = this.$store.state.onboarding.settings.setupType;
          let trunOnelEments = setingType === 'advanced' ? this.advancedElements : this.basicElements;

          modules = modules.map(element => ({
            ...element,
            default: trunOnelEments.includes(element.id) ? 'on' : 'off'
          }));
        }

        // First set the localElements
        this.localElements = modules;
        
        // Then update store
        this.$store.dispatch('updateOnboardingSettings', {
          key: 'modules',
          value: modules
        });
      },
  
      handleElementChange(element) {
        const index = this.localElements.findIndex(e => e.id === element.id);
        if (index === -1) return;
  
        // Update local state
        this.localElements[index].default = element.default;
  
        // Update store
        this.$store.dispatch('updateOnboardingSettings', {
          key: 'modules',
          value: this.localElements
        });
      },
  
      async enableAll() {
        this.localElements = this.localElements.map(element => ({
          ...element,
          default: element.is_pro ? element.default : 'on'
        }));
  
        await this.$store.dispatch('updateOnboardingSettings', {
          key: 'modules',
          value: this.localElements
        });
      },
  
      async disableAll() {
        this.localElements = this.localElements.map(element => ({
          ...element,
          default: element.is_pro ? element.default : 'off'
        }));
  
        await this.$store.dispatch('updateOnboardingSettings', {
          key: 'modules',
          value: this.localElements
        });
      },
      async handleProceed(e) {
          e.preventDefault();
          await this.$store.dispatch('updateOnboardingSettings', {
          key: 'modules',
          value: this.localElements
        });
         // Complete current step
         await this.completeOnboardingStep('modules');
  
        this.$emit('proceed')
      },
      async handleBack() {
        this.backOnboardingStep('modules');
        // await this.$store.dispatch('updateOnboardingSettings', {
        //   key: 'modules',
        //   value: this.localElements
        // });
        await this.$store.dispatch('updateOnboardingSettings', {
          key: 'modules',
          value: this.localElements
        });
        this.$store.dispatch('setOnboardingStep', 'elements');
        //this.$emit('back');
      }
    },
  
    mounted() {
      if (!this.selectedElements.length) {
        this.$store.dispatch('updateOnboardingSettings', {
          key: 'modules',
          value: this.modules
        });
      }
    },
  
    created() {
      // Initialize modules when component is created
      this.initializeElements();
    },
  
    watch: {
      // Watch store changes
      '$store.state.onboarding.settings.modules': {
        handler(newValue) {
          if (newValue && JSON.stringify(newValue) !== JSON.stringify(this.localElements)) {
            this.localElements = newValue;
          }
        },
        deep: true
      }
    }
  ,
    components: {
      FieldsWrapper,
      Switcher,
      Element,
      ElRow,
      ElCol,
      ElSwitch,
      ElCard,
      ElButton,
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
  color: #050505;
  font-size: 18px;
  margin: 0 0 70px;
}
@media screen and (max-width: 991px) {  
  .htmega-title {
    font-size: 32px;
  }
  .htmega-desc {
    font-size: 14px;
    margin-bottom: 30px;
  }
}
@media screen and (max-width: 575px) {
  .htmega-title {
    font-size: 24px;
  }
}
  </style>