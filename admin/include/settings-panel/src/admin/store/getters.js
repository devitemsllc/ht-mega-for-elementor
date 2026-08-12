export const getters = {
    GET_SETTINGS: ( state ) => {
        return state.settings
    },
    
    GET_SAVE_BUTTON: ( state ) => {
        return state.saveButton
    },
    GET_MODULE_SAVE_BUTTON: ( state ) => {
        return state.saveModuleButton
    },

    GET_RESET_BUTTON: ( state ) => {
        return state.resetButton
    },
    GET_RESET_MODULE_BUTTON: ( state ) => {
        return state.resetModuleButton
    },

    GET_LOADER: ( state ) => {
        return state.loaderClass
    }
}