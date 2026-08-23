<!-- src/components/Onboarding/steps/Templates.vue -->
<template>
  <div class="htmega-onboard-main htmega-templates-section">
    <div class="htmega-templates-wrapper">
      <!-- Left Content -->
      <div class="htmega-templates-content">
          <h1 class="htmega-title" v-html="templatesData.title"></h1>
          <p class="htmega-desc">{{ templatesData.description }}</p>

          <div class="htmega-templates-features">
              <div class="template-feature-item" v-for="(feature, key) in templatesData.features" :key="key">
                  <div class="feature-icon">
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <circle cx="12" cy="12" r="12" fill="black"/>
                          <path d="M6 13.25L9.75 17L18 8" stroke="white" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                      </svg>
                  </div>
                  <div class="feature-content">
                      <h3>{{ feature.title }}</h3>
                      <p>{{ feature.description }}</p>
                  </div>
              </div>
          </div>
      </div>

      <!-- Right Template Images -->
      <div class="htmega-templates-showcase">
          <div class="template-image">
              <a href="https://wphtmega.com/elementor-templates/" target="_blank">
                <img v-if="templateImage" :src="templateImage" alt="Template Preview">
              </a>
          </div>
      </div>
    </div>

    <div class="htmega-onboard-footer">
        <a href="#" class="back-button htmega-onboarding-step-click" data-step="gopro" @click.prevent="handleBack">
            <span class="dashicons dashicons-arrow-left-alt"></span>
            {{ onboardingData.buttons.back }}
        </a>
        <a href="#" class="next-button htmega-onboarding-step-click" data-step="finalize" @click.prevent="handleProceed">
            {{ onboardingData.buttons.next }}
            <span class="dashicons dashicons-arrow-right-alt"></span>
        </a>
    </div>
  </div>
</template>

<script>
import { mapState, mapActions } from 'vuex'

export default {
  name: 'TemplatesStep',
  data() {
    return {
      templateImage: window.htmegaOptions?.onboarding_asset_url + 'onboarding/onboarding-templates.png'
    }
  },
  computed: {
    onboardingData() {
      return window.htmegaOptions?.onboarding || {}
    },
    templatesData() {
      return this.onboardingData.templates || {}
    }
  },
  methods: {
    ...mapActions([
      'updateOnboardingSettings',
      'completeOnboardingStep',
      'backOnboardingStep'
    ]),
    async handleProceed() {
      await this.completeOnboardingStep('templates')
      this.$emit('proceed')
    },
    async handleBack() {
      this.backOnboardingStep('templates')
      this.$emit('back')
    }
  }
}
</script>