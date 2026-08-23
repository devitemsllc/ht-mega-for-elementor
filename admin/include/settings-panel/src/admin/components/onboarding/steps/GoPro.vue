<template>
  <div class="htmega-onboard-main htmega-gopro-section">
    <div class="htmega-gopro-header">
      <div class="offer-badge" v-html="goProData.offer_badge"></div>
      <h1 class="htmega-title" v-html="goProData.title"></h1>
      <p class="htmega-desc" v-html="goProData.subtitle"></p>
      
      <!-- Add Coupon Code Section -->
      <!-- <div v-if="couponCode" class="htmega-coupon-section">
        <div class="coupon-code">
          <span class="coupon-label">{{ goProData.coupon_label || 'Your Special Discount Code:' }}</span>
          <div class="code-wrapper">
            <code>{{ couponCode }}</code>
            <button class="copy-button" @click.prevent="copyCode" :class="{ 'copied': showCopied }">
              <span class="button-content">
                <svg v-if="!showCopied" width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M13.3333 6H7.33333C6.59695 6 6 6.59695 6 7.33333V13.3333C6 14.0697 6.59695 14.6667 7.33333 14.6667H13.3333C14.0697 14.6667 14.6667 14.0697 14.6667 13.3333V7.33333C14.6667 6.59695 14.0697 6 13.3333 6Z" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                  <path d="M3.33333 10H2.66667C2.31304 10 1.97391 9.85953 1.72386 9.60948C1.47381 9.35943 1.33333 9.0203 1.33333 8.66667V2.66667C1.33333 2.31304 1.47381 1.97391 1.72386 1.72386C1.97391 1.47381 2.31304 1.33333 2.66667 1.33333H8.66667C9.0203 1.33333 9.35943 1.47381 9.60948 1.72386C9.85953 1.97391 10 2.31304 10 2.66667V3.33333" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
              <svg v-else width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M13.3333 4L6 11.3333L2.66667 8" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
              {{ showCopied ? 'Copied!' : 'Copy' }}
              </span>
            </button>
          </div>
        </div>
      </div> -->
    </div>

    <!-- Value Props -->
    <div class="value-props">
      <div class="value-card">
        <div class="icon-wrapper">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M12 2V6M12 18V22M4 12H2M6.31412 6.31412L3.87868 3.87868M17.6859 6.31412L20.1213 3.87868M6.31412 17.6859L3.87868 20.1213M17.6859 17.6859L20.1213 20.1213M22 12H20M17 12C17 14.7614 14.7614 17 12 17C9.23858 17 7 14.7614 7 12C7 9.23858 9.23858 7 12 7C14.7614 7 17 9.23858 17 12Z" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
          </svg>
        </div>
        <div class="card-content">
          <h3 v-html="goProData?.value_props?.widget_experience.title"></h3>
          <p v-html="goProData?.value_props?.widget_experience.desc"></p>
        </div>
      </div>
      <div class="value-card">
        <div class="icon-wrapper">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M9 12L11 14L15 10M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        </div>
        <div class="card-content">
          <h3 v-html="goProData?.value_props?.risk_free.title"></h3>
          <p v-html="goProData?.value_props?.risk_free.desc"></p>
        </div>
      </div>
      <div class="value-card">
        <div class="icon-wrapper">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M12 8V12L15 15M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        </div>
        <div class="card-content">
          <h3 v-html="goProData?.value_props?.lifetime_access.title"></h3>
          <p v-html="goProData?.value_props?.lifetime_access.desc"></p>
        </div>
      </div>
    </div>

    <div class="cta-section">
      <a :href="goProData.upgrade_url" target="_blank" class="upgrade-pro-button">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M12 2L2 7L12 12L22 7L12 2Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
          <path d="M2 17L12 22L22 17" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
          <path d="M2 12L12 17L22 12" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
        {{goProData.upgrade_button}}
      </a>
    </div>

    <div class="htmega-onboard-footer">
      <a href="#" class="back-button htmega-onboarding-step-click" data-step="modules" @click.prevent="handleBack" >
        <span class="dashicons dashicons-arrow-left-alt"></span>
        {{ onboardingData.buttons.back }}
      </a>
      <a href="#" class="next-button htmega-onboarding-step-click" data-step="templates"  @click.prevent="handleProceed">
        {{ onboardingData.buttons.next }}
        <span class="dashicons dashicons-arrow-right-alt"></span>
      </a>
    </div>
  </div>
</template>

<script>
import { mapState, mapActions, mapGetters } from 'vuex'
export default {
  name: 'GoProStep',
  data() {
    return {
      showCopied: false
    }
  },
  computed: {
    ...mapGetters([
      'getCouponCode',
      'isFetchingCoupon'
    ]),
    onboardingData() {
      return window.htmegaOptions?.onboarding || {}
    },
    goProData() {
      return this.onboardingData.gopro || {}
    },
    couponCode() {
      const code = this.getCouponCode;
      return code;
    }
  },
  methods: {
    ...mapActions([
      'updateOnboardingSettings', 
      'completeOnboardingStep',
      'backOnboardingStep'
    ]),
    async copyCode() {
      try {
        await navigator.clipboard.writeText(this.couponCode);
        this.showCopied = true;
        setTimeout(() => {
          this.showCopied = false;
        }, 2000); // Reset after 2 seconds
      } catch (err) {
        console.error('Failed to copy code:', err);
      }
    },
    async handleProceed(e) {
      // Complete current step
      await this.completeOnboardingStep('gopro');
      this.$emit('proceed')
    },
    async handleBack() {
      this.backOnboardingStep('gopro');
      this.$emit('back');
    }
  }
}
</script>

<style scoped>
.htmega-onboard-main {
  max-width: 1000px;
  margin: 0 auto;
  padding: 1rem 2rem;
  background: #fff;
  border-radius: 20px;
}

.htmega-gopro-header {
  text-align: center;
  margin-bottom: 4rem;
  padding: 0 1rem;
}

.offer-badge {
  background: linear-gradient(135deg, #FF416C 0%, #FF4B2B 100%);
  color: white;
  padding: 0.75rem 2rem;
  border-radius: 100px;
  display: inline-block;
  margin-bottom: 2rem;
  font-weight: 600;
  font-size: 1.1rem;
  box-shadow: 0 8px 20px rgba(255, 65, 108, 0.2);
  transform: translateY(-10px);
}

.htmega-title {
  font-size: 3rem;
  margin-bottom: 1.5rem;
  color: #1a202c;
  font-weight: 700;
  line-height: 1.2;
}

.htmega-desc {
  color: #4a5568;
  font-size: 1.25rem;
  margin-bottom: 2.5rem;
  line-height: 1.6;
}

.htmega-coupon-section {
  background: linear-gradient(to right, #f7fafc, #edf2f7);
  border-radius: 16px;
  padding: 2rem;
  max-width: 550px;
  margin: 0 auto;
  box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.05);
  border: 1px solid #e2e8f0;
}

.coupon-code {
  text-align: center;
}

.coupon-label {
  display: block;
  margin-bottom: 1rem;
  color: #4a5568;
  font-size: 1.1rem;
  font-weight: 500;
}

.code-wrapper {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 1rem;
}

.code-wrapper code {
  background: white;
  padding: 1rem 2rem;
  border-radius: 12px;
  font-size: 1.5rem;
  color: #FF416C;
  border: 2px dashed #FF416C;
  letter-spacing: 1px;
  font-weight: 600;
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.05);
}

.copy-button {
  background: #FF416C;
  color: white;
  border: none;
  padding: 1rem 2rem;
  border-radius: 12px;
  cursor: pointer;
  transition: all 0.3s ease;
  font-weight: 600;
  font-size: 1rem;
  display: flex;
  align-items: center;
  gap: 0.75rem;
  box-shadow: 0 4px 6px -1px rgba(255, 65, 108, 0.3);
}

.copy-button:hover {
  background: #FF4B2B;
  transform: translateY(-2px);
}

.copy-button.copied {
  background: #48BB78;
}

.value-props {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1rem;
  margin: 2rem auto;
  max-width: 100%;
  padding: 0 1rem;
}

.value-card {
  background: white;
  padding: 1.5rem;
  border-radius: 12px;
  text-align: center;
  transition: all 0.3s ease;
  border: 1px solid #e2e8f0;
  position: relative;
}

.value-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1);
}

.icon-wrapper {
  background: #FDF2F2;
  width: 50px;
  height: 50px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 1rem;
}

.icon-wrapper svg {
  color: #FF416C;
  width: 24px;
  height: 24px;
}

.card-content h3 {
    color: #1a202c;
    margin-bottom: .5rem;
    font-size: 17px;
    font-weight: 600;
    line-height: 22px;
}

.card-content p {
  color: #4a5568;
  font-size: 0.95rem;
  line-height: 1.5;
  margin: 0;
}
.cta-section {
    display: flex;
    justify-content: center;
}
.upgrade-pro-button {
  display: inline-flex;
  align-items: center;
  gap: 0.75rem;
  background: linear-gradient(135deg, #FF416C 0%, #FF4B2B 100%);
  color: white;
  padding: 1rem 2.5rem;
  border-radius: 12px;
  text-decoration: none;
  font-weight: 600;
  font-size: 1.1rem;
  transition: all 0.3s ease;
  box-shadow: 0 10px 20px rgba(255, 65, 108, 0.25);
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.upgrade-pro-button:hover {
  transform: translateY(-2px);
  box-shadow: 0 15px 25px rgba(255, 65, 108, 0.35);
}

.upgrade-pro-button svg {
  width: 24px;
  height: 24px;
  stroke: currentColor;
}

@media (max-width: 768px) {
  .value-props {
    grid-template-columns: 1fr;
    gap: 1rem;
  }

  .value-card {
    padding: 1.25rem;
  }
}
</style>