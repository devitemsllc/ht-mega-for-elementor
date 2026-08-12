<template>
    <button
        type="button"
        :class="buttonClass()" 
        v-bind:disabled="resetModuleButton.disabled"
        @click="$emit('resetAlldata')"
    >
        {{resetModuleButton.text}}
    </button>
</template>

<script>
    import { mapGetters } from 'vuex'
	export default {
		name: 'module-reset-button',
        emits: ['resetAlldata'],
        computed: {
            ...mapGetters([ 'GET_RESET_MODULE_BUTTON' ]),

            resetModuleButton: {
                get() {
                    return this.GET_RESET_MODULE_BUTTON
                }
            }

        },
        methods: {
            /**
             * Manage Button class.
             */
            buttonClass() {
                return [
                    `button button-primary htmega-reset-btn ${this.resetModuleButton.class !== '' ? this.resetModuleButton.class : ''}`,
                    this.GET_RESET_MODULE_BUTTON['disabled'] == true ? 'disabled' : ''
                ];
            }
            
        }
	}
</script>