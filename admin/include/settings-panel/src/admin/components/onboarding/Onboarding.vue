<!-- components/onboarding/Onboarding.vue -->
<template>
  <div class="htmega-onboarding-wrap" v-if="currentStep">
    <div class="htmega-onboarding-inner">
      <!-- Steps Header -->
      <div class="htmega-onboarding-header">
        <div class="htmega-onboarding-steps">
          <div v-for="(step, index) in steps" 
               :key="step.id"
               :class="['step', {
                 'active': currentStep === step.id,
                 'completed': isStepCompleted(step.id) && currentStep !== step.id
               }]">
            <div class="step-number">
              <template v-if="isStepCompleted(step.id) && currentStep !== step.id">
                <svg class="done" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
                  <path d="M21,7L9,19L3.5,13.5L4.91,12.09L9,16.17L19.59,5.59L21,7Z"></path>
                </svg>
              </template>
              <template v-else>
                {{ index + 1 }}
              </template>
            </div>
            <div class="step-title">{{ onboardingData.steps[step.id] }}</div>
          </div>
        </div>
      </div>

      <!-- Step Content -->  
      <div class="htmega-onboarding-content">
          <component 
              :is="currentStepComponent"
              @proceed="nextStep"
              @back="backStep"
              @skip="skipOnboarding"
          />
      </div>
    </div>
  </div>
</template>

<script>
import { mapState, mapGetters, mapActions } from 'vuex'
import Welcome from './steps/Welcome.vue'
import Elements from './steps/Elements.vue'
import Modules from './steps/Modules.vue'
import GoPro from './steps/GoPro.vue'  
import Templates from './steps/Templates.vue'
import Finalize from './steps/Finalize.vue'

export default {
  name: 'Onboarding',

  components: {
    Welcome,
    Elements,
    Modules,
    GoPro,
    Templates,
    Finalize,
  },

  data() {
    return {
      steps: [
        { id: 'welcome', component: 'Welcome' },
        { id: 'elements', component: 'Elements' },
        { id: 'modules', component: 'Modules' },
        { id: 'templates', component: 'Templates' },
        { id: 'gopro', component: 'GoPro' },
        { id: 'finalize', component: 'Finalize' }
      ]
    }
  },

  computed: {
    ...mapState({
      currentStep: state => state.onboarding.currentStep
    }),

    ...mapGetters([
      'isStepCompleted'
    ]),

    onboardingData() {
      return window.htmegaOptions?.onboarding || {}
    },

    currentStepComponent() {
      const step = this.steps.find(s => s.id === this.currentStep)
      return step ? step.component : null
    }
  },

  methods: {
    ...mapActions([
      'setOnboardingStep',
      'completeOnboardingStep',
      'skipOnboarding'
    ]),

    nextStep() {
      const currentIndex = this.steps.findIndex(s => s.id === this.currentStep);
      const nextStep = this.steps[currentIndex + 1];
      
      // Complete the current step
      this.completeOnboardingStep(this.currentStep);
      
      // Move to next step if available
      if (nextStep) {
        this.setOnboardingStep(nextStep.id);
      }
    },

    backStep() {
      const currentIndex = this.steps.findIndex(s => s.id === this.currentStep);
      const previousStep = this.steps[currentIndex - 1];
      if (previousStep) {
        // Remove current step from completed steps
        this.$store.commit('BACK_ONBOARDING_STEP', this.currentStep);
        this.setOnboardingStep(previousStep.id);
      }
    },
  }
}
</script>