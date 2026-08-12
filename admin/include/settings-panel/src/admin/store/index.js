import { createStore } from 'vuex'
import { getters } from './getters'
import { mutations } from './mutations'
import { actions } from './actions'
import templateModule from './modules/template'

// Create a new store instance.
const store = createStore({
    modules: {
        template: templateModule
    },
    state: {
        settings: {},
        saveButton: {
            text: htmegaOptions.labels.saveButton.text,
            class: '',
            disabled: true,
        },
        saveModuleButton: {
            text: htmegaOptions.labels.saveButton.text,
            class: '',
            disabled: true,
        },
        resetButton: {
            text: htmegaOptions.labels.resetButton.text,
            class: '',
            disabled: false,
        },
        resetModuleButton: {
            text: htmegaOptions.labels.resetButton.text,
            class: '',
            disabled: false,
        },
        loaderClass: 'option-loading',
        // Add onboarding state
        onboarding: {
            currentStep: 'welcome',
            completedSteps: [],
            settings: {
                setupType: 'basic',
                permitionStatus: true,
                elements: [],
                modules: [],
                templates: []
            },
            couponCode: null,
            isFetchingCoupon: false
        }
    },
    actions: {
        ...actions,
        // Add onboarding actions
        setOnboardingStep({ commit }, step) {
            commit('SET_ONBOARDING_STEP', step)
        },
        completeOnboardingStep({ commit }, step) {
            commit('COMPLETE_ONBOARDING_STEP', step)
        },
        backOnboardingStep({ commit }, step) {
            commit('BACK_ONBOARDING_STEP', step)
        },
        updateOnboardingSettings({ commit }, payload) {
            // Add validation if needed
            if (!payload.key || payload.value === undefined) {
              console.error('Invalid payload for updateOnboardingSettings');
              return;
            }
            
            commit('UPDATE_ONBOARDING_SETTINGS', payload);
          },
        async skipOnboarding({ commit }) {
            try {
                const response = await fetch(htmegaOptions.ajaxUrl, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/x-www-form-urlencoded',
                    },
                    body: new URLSearchParams({
                        action: 'htmega_onboarding_step',
                        step: 'skip',
                        security: htmegaOptions.verifynonce
                    })
                });
                
                const text = await response.text(); // Get the raw response text
                
                const data = JSON.parse(text); // Try parsing it as JSON
                if (data.success) {
                    if (data.data.redirect) {
                        window.location.href = data.data.redirect;
                    }
                    return data;
                }
            } catch (error) {
                console.error('Error skipping onboarding:', error);
                throw error;
            }
        },
        async completeOnboarding({ state }) {
            
            let elementsData = Array.from(state.onboarding.settings.elements);
            elementsData = elementsData.filter(element => {
                return element.default === 'on';
            });
            elementsData = elementsData.map(element => element.id);
            
            let modulesData = Array.from(state.onboarding.settings.modules);
            modulesData = modulesData.filter(module => {
                return module.default === 'on';
            });
            modulesData = modulesData.map(module => module.id);
            const settings = {
                setupType: state.onboarding.settings.setupType,
                permitionStatus: state.onboarding.settings.permitionStatus,
                elements: elementsData,
                modules: modulesData
            };
            try {
                const response = await fetch(htmegaOptions.ajaxUrl, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/x-www-form-urlencoded',
                    },
                    body: new URLSearchParams({
                        action: 'htmega_onboarding_step',
                        step: 'congrats',
                        security: htmegaOptions.verifynonce,
                        settings: JSON.stringify(settings)
                    })
                });
                const data = await response.json();
                if (data.success) {
                    if (data.data.redirect) {
                        //window.location.href = data.data.redirect;
                    }
                    return data;
                }
            } catch (error) {
                console.error('Error completing onboarding:', error);
                throw error;
            }
        },

        fetchOnboardingSettings({ commit }) {
            const settings = htmegaOptions.settings.htmega_element_tabs;
            commit('UPDATE_ONBOARDING_SETTINGS', { key: 'elements', value: settings });
        },
        async fetchCouponCode({ commit }) {
            commit('SET_COUPON_FETCHING', true);
            try {
                const response = await fetch(htmegaOptions.ajaxUrl, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/x-www-form-urlencoded',
                    },
                    body: new URLSearchParams({
                        action: 'htmega_get_coupon_code',
                        security: htmegaOptions.verifynonce
                    })
                });
                
                const data = await response.json();
                if (data.success && data.data && data.data.couponCode) {
                    commit('SET_COUPON_CODE', data.data.couponCode);
                }
            } catch (error) {
                console.error('Error fetching coupon code:', error);
            } finally {
                commit('SET_COUPON_FETCHING', false);
            }
        },
    },
    mutations: {
        ...mutations,
        // Add onboarding mutations
        SET_ONBOARDING_STEP(state, step) {
            state.onboarding.currentStep = step
        },
        COMPLETE_ONBOARDING_STEP(state, step) {
            if (!state.onboarding.completedSteps.includes(step)) {
                state.onboarding.completedSteps.push(step)
            }
        },
        BACK_ONBOARDING_STEP(state, step) {
            if (state.onboarding.completedSteps.includes(step)) {
                state.onboarding.completedSteps.splice(state.onboarding.completedSteps.indexOf(step), 1);
            }
        },
        UPDATE_ONBOARDING_SETTINGS(state, { key, value }) {       
            // Handle array type data
            if (Array.isArray(value)) {
              // If the value is an array, directly set it
              state.onboarding.settings[key] = [...value];
            } 
            // Handle object type data
            else if (typeof value === 'object' && value !== null) {
              state.onboarding.settings[key] = {
                ...state.onboarding.settings[key],
                ...value
              };
            }
            // Handle primitive values
            else {
              state.onboarding.settings[key] = value;
            }
          },
        SET_COUPON_CODE(state, code) {
            state.onboarding.couponCode = code;
        },
        SET_COUPON_FETCHING(state, isFetching) {
            state.onboarding.isFetchingCoupon = isFetching;
        },
    },
    getters: {
        ...getters,
        // Add onboarding getters
        getCurrentStep: state => state.onboarding.currentStep,
        getCompletedSteps: state => state.onboarding.completedSteps,
        getOnboardingSettings: state => state.onboarding.settings,
        isStepCompleted: state => step => state.onboarding.completedSteps.includes(step),
        getCouponCode: state => state.onboarding.couponCode,
        isFetchingCoupon: state => state.onboarding.isFetchingCoupon,
    }
})

export default store;