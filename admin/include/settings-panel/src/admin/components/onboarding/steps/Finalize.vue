<!-- src/components/Onboarding/steps/gopro.vue -->
<template>
  <div class="htmega-onboard-main htmega-finalize-section">
      <div class="htmega-finalize-content">
          <div class="htmega-checkmark-wrapper">
              <img :src="templateimage" alt="Congratulations">
          </div>

          <p class="htmega-complete-text">{{ congratsData.title }}</p>

          <div class="htmega-save-button-wrapper">
              <button 
                type="button" 
                class="htmega-save-button htmega-onboarding-step-click" 
                :disabled="saving"
                @click="handleProceed"
              >
                {{ saving ? 'Redirecting...' : congratsData.go_to_dashboard }}
              </button>
          </div>
      </div>
  </div>
</template>

<script>
import { mapActions } from 'vuex'

export default {
  name: 'FinalizeStep',
  data() {
    return {
      saving: false,
      error: null,
      templateimage: window.htmegaOptions?.onboarding_asset_url + 'onboarding/onboarding-congratulations-check.png'
    }
  },
  computed: {
    onboardingData() {
      return window.htmegaOptions?.onboarding || {}
    },
    congratsData() {
      return this.onboardingData.congrats || {}
    }
  },
  methods: {
    ...mapActions([
      'updateOnboardingSettings',
      'completeOnboardingStep',
      'completeOnboarding'
    ]),
    async handleProceed() {
      this.saving = true;
      this.error = null;

      try {
        const result = await this.completeOnboarding();
        if (result.data?.redirect) {
          await this.completeOnboardingStep('finalize');
          window.location.href = result.data.redirect;
        } else {
          this.$emit('proceed');
        }
      } catch (error) {
        this.error = error.message || 'Failed to complete setup. Please try again.';
        console.error('Setup error:', error);
      } finally {
       // this.saving = false;
      }
    }
  }
}
</script>

<style>
/* Finalize Page Styles */
.htmega-finalize-section {
  text-align: center;
}

/* Checkmark Styles */
.htmega-checkmark-wrapper {
  margin-bottom: 25px;
  position: relative;
}

.htmega-checkmark-wrapper img {
  max-width: 77%;
}

.htmega-complete-text {
  font-size: 32px;
  color: #000000;
  margin: 0 0 40px;
  font-weight: 600;
}

@media (max-width: 767px) {
  .htmega-finalize-content {
    padding: 0 20px;
  }
  .htmega-complete-text {
    font-size: 24px;
  }
}
</style>