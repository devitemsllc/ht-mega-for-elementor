<!-- components/onboarding/steps/Welcome.vue -->
<template>
  <div class="htmega-welcome-content" data-step="welcome">
    <div class="htmega-welcome-bg-shape">
      <svg width="110" height="110" viewBox="0 0 110 110" fill="none" xmlns="http://www.w3.org/2000/svg">
<path opacity="0.2" d="M85.9058 109C72.1699 85.2087 37.8301 85.2087 24.0942 109M1 85.9059C24.7913 72.17 24.7913 37.8302 1 24.0943M24.0942 1C37.8301 24.7913 72.1699 24.7913 85.9058 1.00001M109 24.0941C85.2087 37.8301 85.2087 72.1698 109 85.9058" stroke="#CB8DFF" stroke-width="2" stroke-linejoin="round"/>
</svg></div>
<div class="htmega-welcome-bg-shape htmega-welcome-bg-shape-right">
      <svg width="114" height="136" viewBox="0 0 114 136" fill="none" xmlns="http://www.w3.org/2000/svg">
<path opacity="0.2" d="M113 68L102.802 68.9228C64.2616 72.4102 29.3063 93.0995 7.55452 125.298L1 135L7.02647 121.615C14.6976 104.576 18.5332 86.2882 18.5332 68C18.5332 49.7118 14.6976 31.4237 7.02647 14.3853L1.00001 1L7.55452 10.7023C29.3063 42.9005 64.2616 63.5899 102.802 67.0772L113 68Z" stroke="#95C5FF" stroke-width="2" stroke-linejoin="round"/>
</svg></div>
    <!-- Logo -->
    <div class="htmega-logo">
      <img src="../../../../assets/images/htmega-logo-black.png" alt="HT Mega">
    </div>

    <!-- Title and Description -->
    <h1 class="welcome-title">{{ welcomeData.title }}</h1>
    <p class="welcome-description">{{ welcomeData.description }}</p>

    <!-- Setup Type Selection -->
    <div class="htmega-setup-type-wrapper" :data-selected="setupType">
      <div v-for="option in setupOptions" 
           :key="option.value" 
           class="setup-option">
        <label class="option-card">
          <input type="radio" 
                 name="setup_type" 
                 :value="option.value"
                 :checked="option.value === setupType"
                 v-model="setupType">
          <div class="option-content">
            <h3 class="option-title">
              {{ welcomeData.options[option.value].title }}
              <span v-if="welcomeData.options[option.value].recommended.status">({{ welcomeData.options[option.value].recommended.text }})</span>
            </h3>
            <p class="option-description">{{ welcomeData.options[option.value].description }}</p>
          </div>
        </label>
      </div>
    </div>

    <!-- Permission Checkbox -->
    <div class="htmega-permission">
      <label>
        <input type="checkbox" 
               id="htmega-permission"
               name="permission"
               v-model="permission">
        <span v-html="welcomeData.data_collection_text"></span>
        <a href="#" @click.prevent="toggleCollectInfo" class="what-we-collect-link">{{ welcomeData.what_we_collect }}</a>
      </label>
      <div class="collect-info" v-if="showCollectInfo">
        <div class="collect-info-content">
          <p v-html="welcomeData.data_collection_info"></p> 
           <a :href="welcomeData.privacy_policy_link" target="_blank" class="privacy-policy-link">{{ welcomeData.privacy_policy_text }}</a>
        </div>
      </div>
    </div>

    <!-- Action Buttons -->
    <div class="htmega-actions">
      <button class="proceed-button"
              @click="handleProceed">
        {{ onboardingData.welcome.proceed_button }}
        <svg width="23" height="19" viewBox="0 0 23 19" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M21.9439 8.83244L13.9546 0.779053C13.5861 0.410562 12.988 0.405222 12.6195 0.773712C12.251 1.1422 12.2456 1.74033 12.6141 2.10882L19.0066 8.55474H0.945259C0.421895 8.55474 0 8.97664 0 9.5C0 10.0234 0.421895 10.4453 0.945259 10.4453H19.0066L12.6141 16.8912C12.2456 17.2597 12.251 17.8578 12.6195 18.2263C12.988 18.5948 13.5861 18.5894 13.9546 18.2209L21.9439 10.1676C22.307 9.79906 22.307 9.20094 21.9439 8.83244Z" fill="white"/>
        </svg>
      </button> 
      <a href="#" class="skip-link" @click.prevent="handleSkip">{{ welcomeData.skip_button }}</a>
    </div>
  </div>
</template>

<script>
import { mapActions, mapGetters } from 'vuex'

export default {
  name: 'Welcome',

  data() {
    return {
      setupType: 'basic',
      permission: true,
      showCollectInfo: false,
      setupOptions: [
      {
          value: 'basic',
          recommended: true
        },
        {
          value: 'advanced',
          recommended: false
        },
        {
          value: 'custom',
          recommended: false
        }
      ]
    }
  },

  computed: {
    ...mapGetters([
      'getCouponCode'
    ]),
    onboardingData() {
      return window.htmegaOptions?.onboarding || {}
    },
    welcomeData() {
      return this.onboardingData.welcome || {}
    },
    canProceed() {
      return this.setupType && this.permission;
    }
  },

  watch: {
    setupType: {
      handler(newValue) {
        this.updateOnboardingSettings({
          key: 'setupType',
          value: newValue
        });
        
        // Reset elements when setup type changes
        this.updateOnboardingSettings({
          key: 'elements',
          value: []
        });
        
        // Reset modules when setup type changes
        this.updateOnboardingSettings({
          key: 'modules',
          value: []
        });
      }
    }
  },

  methods: {
    ...mapActions([
      'updateOnboardingSettings',
      'setOnboardingStep',
      'completeOnboardingStep',
      'fetchCouponCode'
    ]),

    async handleProceed() {
      try {
        // Only fetch coupon code if we don't already have one
        // if (!this.getCouponCode) {
        //   this.fetchCouponCode();
        // }
        
        await this.updateOnboardingSettings({
          key: 'setupType',
          value: this.setupType
        });
        await this.updateOnboardingSettings({
          key: 'permitionStatus',
          value: this.permission
        });
        
        // Complete current step
        await this.completeOnboardingStep('welcome');
        this.$emit('proceed');
      } catch (error) {
        console.error('Error in handleProceed:', error);
      }
    },

    handleSkip() {
      this.$emit('skip')
    },
    
    toggleCollectInfo() {
      this.showCollectInfo = !this.showCollectInfo;
    },
    
    initializeElements() {
      this.setupType = this.$store.state.onboarding.settings.setupType;
      this.permission = this.$store.state.onboarding.settings.permitionStatus;
    }
  },
  
  created() {
    this.initializeElements();
  }
}
</script>
<style>
.htmega-welcome-content .welcome-title {
    font-size: 40px;
    font-weight: 600;
    margin-bottom: 10px;
    line-height: 1.3;
}

/* Logo and Title */
.htmega-logo {
    text-align: center;
    margin-bottom: 5px;
}
.htmega-logo img {
  max-width: 150px;
  height: auto;
}
.welcome-description {
    font-size: 16px;
    text-align: center;
    color: #343434;
    max-width: 660px;
    margin: 0 auto 30px;
    line-height: 1.6;
}
/* Setup Type Options */
.htmega-setup-type-wrapper {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 30px;
  margin-bottom: 30px;
}

.setup-option {
  position: relative;
}

.option-card {
    display: block;
    padding: 20px 20px 20px;
    border: 1px solid #E6E6E6;
    border-radius: 12px;
    cursor: pointer;
    transition: all .3s ease;
    position: relative;
    text-align: left;
}
.option-card:hover {
  border-color: #3489FE;
  transform: translateY(-2px);
}

.htmega-setup-type-wrapper[data-selected="basic"] .setup-option:nth-child(1) .option-card,
.htmega-setup-type-wrapper[data-selected="advanced"] .setup-option:nth-child(2) .option-card,
.htmega-setup-type-wrapper[data-selected="custom"] .setup-option:nth-child(3) .option-card {
  border-color: #3489FE;
  background: #E8F3FF;
}

.option-card input[type=radio] {
    -webkit-appearance: none;
    -moz-appearance: none;
    appearance: none;
    width: 25px;
    height: 25px;
    border: 1px solid #7D8087!important;
    border-radius: 5px;
    margin: 0 0 15px;
    position: relative;
    display: inline-block;
    vertical-align: middle;
    cursor: pointer;
    background: #fff;
}
.option-card input[type="radio"]:checked {
  border-color: #3489FE!important;
  background: #3489FE!important;
}

.option-card input[type=radio]:checked:before {
    content: "";
    position: absolute;
    width: 22px;
    height: 22px;
    background: #3489fe;
    top: 9px;
    left: 9px;
    transform: translate(-50%,-50%);
    background: url(../assets/images/onboarding/onboarding-checkbox.png) no-repeat center center;
    overflow: hidden;
}
.option-content {
  text-align: left;
}

.option-title {
  font-size: 22px;
  margin: 0 0 15px;
  color: #000000;
  font-weight: 500;
  line-height: 1.2;
}

.option-title span {
  color: #3489FE;
}

.option-description {
  font-size: 15px;
  color: #434343;
  line-height: 1.6;
  margin: 0;
}

/* Permission Checkbox */
.htmega-permission {
    position: relative;
    margin: 0 0 30px;
    font-size: 16px;
    max-width: 709px;
    margin: auto;
    margin-bottom: 30px;
    line-height: 1.6;
}
.what-we-collect-link {
  color: #3489FE;
  text-decoration: none;
  margin-left: 5px;
  font-size: 14px;
}

.what-we-collect-link:hover {
  color: #3489FE;
  text-decoration: underline;
}

.collect-info {
  background: #fff;
  border: 1px solid #ddd;
  border-radius: 8px;
  padding: 15px;
  margin-top: 10px;
}

.collect-info p {
    margin: 0;
    color: #666666;
    line-height: 1.7;
    font-size: 14px;
}

/* Action Buttons */
.proceed-button {
  background: #3489FE;
  color: #fff;
  border: none;
  padding: 15px 40px;
  border-radius: 10px;
  font-size: 20px;
  cursor: pointer;
  transition: all 0.3s ease;
  text-decoration: none;
  display: flex;
  font-weight: 400;
  text-transform: none;
  height: auto;
  min-height: auto;
  box-shadow: none;
  align-items: center;
  justify-content: center;
  gap: 10px;
}

.proceed-button:hover:not(:disabled) {
  background: #3489FE;
  transform: translateY(-2px);
  color: #fff;
  box-shadow: 0 5px 15px rgba(140, 51, 255, 0.2);
}

.proceed-button:disabled {
  opacity: 0.5;
  cursor: not-allowed;
  transform: none;
}

.skip-link {
  color: #666;
  text-decoration: underline;
  font-size: 14px;
  transition: color 0.3s ease;
  border: none;
  background: none;
  padding: 0;
  margin: 0;
  box-shadow: none;
}

.skip-link:hover {
  color: #3489FE;
  background: none;
  border: none;
  box-shadow: none;
}
@media screen and (max-width: 991px) {  
  .htmega-setup-type-wrapper {
    grid-template-columns: 1fr;
  }
  .htmega-welcome-content .welcome-title {
      font-size: 30px;
  }
}
@media screen and (max-width: 767px) {  
  .option-card input[type=radio]:checked:before {
      top: 8px;
      left: 8px;
  }
  .htmega-logo img {
    max-width: 129px;
}
}
@media screen and (max-width: 575px) {  
  .htmega-welcome-content .welcome-title {
      font-size: 22px;
  }
  .welcome-description {
      font-size: 16px;
  }
  .option-card {
    padding: 15px;
  }
  .option-title {
    font-size: 22px;
  }
  .proceed-button {
      padding: 15px 22px;
      font-size: 14px;
  }
  .option-card input[type=radio] {
    margin: 0 0 15px;
  }
}
</style>