import Api from '../../axios';
import { ElNotification } from 'element-plus';
export const actions = {

    /**
     * Setting save to database
     */
    SAVE_SETTINGS: ( { commit }, payload ) => {
        commit( 'SETLOADER' )
        if( payload[2] ) {
            commit( 'SAVING_MODULE_BUTTON_CONTROL', { text: htmegaOptions.labels.saveButton.saving, class: 'updating-message', disabled: true } )
        } else {
            commit( 'SAVING_BUTTON_CONTROL', { text: htmegaOptions.labels.saveButton.saving, class: 'updating-message', disabled: true } )
        }

        Api.post( '/htmegaopt/v1/settings', {
            settings: payload[0],
            section: payload[1],
            subsection: payload[2]?payload[2]:''
        } )
        .then( ( response ) => {
            if( payload[2] ) {
                commit( 'SAVING_MODULE_BUTTON_CONTROL', { text: htmegaOptions.labels.saveButton.saved, class: '', disabled: true } )
            } else {
                commit( 'SAVING_BUTTON_CONTROL', { text: htmegaOptions.labels.saveButton.saved, class: '', disabled: true } )
            }
            if(response.status === 200) {
                commit( 'REMOVELOADER' )
                ElNotification({
                    title: htmegaOptions.labels.saveButton.alert.title,
                    message: htmegaOptions.labels.saveButton.alert.text,
                    type: 'success',
                    position: 'top-right',
                    duration: 3000
                });
                return response.status;
            }
        } )
        .catch( ( error ) => {

            let errorMessage = 'Failed to save settings. Please try again.';
            if (error?.response?.data?.message){
                errorMessage =  'Failed to save settings. ' + error?.response?.data?.message;
            }

            ElNotification({
                title: 'Error',
                message: errorMessage,
                type: 'error',
                position: 'top-right',
                duration: 3000
            });
            commit( 'SAVING_BUTTON_CONTROL', { text: htmegaOptions.labels.saveButton.text, class: '', disabled: false } )
        } )
    },

    /**
     * Setting Fetch to database
     */
    FETCH_SETTINGS: ( { commit }, payload ) => {
        
        commit( 'SETLOADER' )
        Api.get( '/htmegaopt/v1/settings', {
            params: {
                section: payload[1]
            }
        } )
        .then( ( response ) => {
            commit( 'REMOVELOADER' )
            commit( 'SET_SETTINGS', response.data )
        } )
        .catch( ( error ) => {
            console.log( error )
        } )
        
       // console.log(commit( 'SET_SETTINGS'));
    },

    /**
     * Setting Reset
     */
    RESET_SETTINGS: ( { commit }, payload ) => {

        if( payload[2] ) {
            commit( 'RESETING_MODULE_BUTTON_CONTROL', { text: htmegaOptions.labels.resetButton.reseting, class: 'updating-message', disabled: true } )
        } else {
            commit( 'RESETING_BUTTON_CONTROL', { text: htmegaOptions.labels.resetButton.reseting, class: 'updating-message', disabled: true } )
        }

        Api.post( '/htmegaopt/v1/settings', {
            settings: payload[0],
            section: payload[1],
            reset: true
        } )
        .then( ( response ) => {
            if( payload[2] ) {
                commit( 'RESETING_MODULE_BUTTON_CONTROL', { text: htmegaOptions.labels.resetButton.reseted, class: '', disabled: true } )
            } else {
                commit( 'RESETING_BUTTON_CONTROL', { text: htmegaOptions.labels.resetButton.reseted, class: '', disabled: true } )
            }
            if(response.status === 200) {
                commit( 'REMOVELOADER' )
                ElNotification({
                    title: htmegaOptions.labels.resetButton.alert.two.title,
                    message: htmegaOptions.labels.resetButton.alert.two.text,
                    type: 'success',
                    duration: 1500,
                    topOffset: 50
                });
                return response.status;
            }

        } )
        .catch( ( error ) => {
            console.log( error )
            ElNotification({
                title: 'Error',
                message: 'Failed to reset settings. Please try again.',
                type: 'error',
                position: 'top-right',
                duration: 3000
            });
        } )
    },

    /**
     * Manage Loader Class
     */
    REMOVE_LOADER: ( { commit }, payload ) => {
        commit( 'REMOVELOADER' )
    },

    /**
     * Save Button Control
     */
    SAVE_BUTTON_CONTROL: ( { commit }, payload ) => {
        commit( 'SAVING_BUTTON_CONTROL', payload )
    },
    /**
     * Save Button Control
     */
    SAVE_MODULE_BUTTON_CONTROL: ( { commit }, payload ) => {
        commit( 'SAVING_MODULE_BUTTON_CONTROL', payload )
    },

    /**
     * Reset Button Control
     */
    RESET_BUTTON_CONTROL: ( { commit }, payload ) => {
        commit( 'RESETING_BUTTON_CONTROL', payload )
    },
    /**
     * Reset Button Control
     */
    RESET_MODULE_BUTTON_CONTROL: ( { commit }, payload ) => {
        commit( 'RESETING_MODULE_BUTTON_CONTROL', payload )
    },
    /**
     * Reset Module Button State
     */
    RESET_MODULE_BUTTON_STATE: ( { commit } ) => {
        commit( 'RESET_MODULE_BUTTON_STATE' )
    }

}