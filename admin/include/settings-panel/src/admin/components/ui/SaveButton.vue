<template>
    <button 
        type="submit" 
        :class="buttonClass()" 
        v-bind:disabled="saveButton.disabled"
    >
        {{saveButton.text}}
    </button>
</template>

<script>
import { mapGetters } from 'vuex'

export default {
    name: 'save-button',
    computed: {
        ...mapGetters(['GET_SAVE_BUTTON']),

        saveButton: {
            get() {
                return this.GET_SAVE_BUTTON
            }
        }
    },
    methods: {
        /**
         * Manage Button class.
         */
        buttonClass() {
            return [
                `button button-primary button-primary htmega-opt-submit ${this.saveButton.class !== '' ? this.saveButton.class : ''}`,
                this.GET_SAVE_BUTTON['disabled'] == true ? 'disabled' : ''
            ];
        }
    }
}
</script>

<style scoped>
.htmega-opt-submit, .wp-core-ui .htmega-opt-submit.disabled, .wp-core-ui .htmega-opt-submit:disabled {
    font-family: "Inter", sans-serif !important;
    font-size: 15px !important;
    line-height: 30px !important;
    display: inline-flex !important;
    align-items: center !important;
    height: 54px !important;
    padding: 6px 30px !important;
    cursor: pointer;
    transition: all 0.25s cubic-bezier(0.645, 0.045, 0.355, 1);
    white-space: nowrap;
    text-decoration: none;
    color: #FFFFFF !important;
    border: none !important;
    border-radius: 3px !important;
    background-color: #3489FE !important;
}

.wp-core-ui .htmega-opt-submit.disabled, .wp-core-ui .htmega-opt-submit:disabled{
    opacity: 0.5;
    cursor: not-allowed;
}

</style>