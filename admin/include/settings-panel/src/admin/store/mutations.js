export const mutations = {

    SET_SETTINGS: ( state, payload ) => {
        state.settings = payload
    },

    SAVING_BUTTON_CONTROL: ( state, payload ) => {
        state.saveButton = payload
    },
    SAVING_MODULE_BUTTON_CONTROL: ( state, payload ) => {
        state.saveModuleButton = payload
    },

    RESETING_BUTTON_CONTROL: ( state, payload ) => {
        state.resetButton = payload
    },
    RESETING_MODULE_BUTTON_CONTROL: ( state, payload ) => {
        state.resetModuleButton = payload
    },
    RESET_MODULE_BUTTON_STATE: ( state ) => {
        state.resetModuleButton = {
            text: htmegaOptions.labels.resetButton.text,
            class: '',
            disabled: false
        }
    },

    SETLOADER: ( state ) => {
        state.loaderClass = 'option-loading'
    },

    REMOVELOADER: ( state ) => {
        state.loaderClass = 'option-loaded'
    }
    
}