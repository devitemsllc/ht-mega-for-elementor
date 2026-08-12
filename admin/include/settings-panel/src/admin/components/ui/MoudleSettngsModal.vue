<template>
    <!-- :title="dataArray?.name || 'Module Settings'" -->
    <el-dialog 
        v-model="dialogVisible"
        :max-width="800"
        :close-on-click-modal="false"
        @close="closeModaalClick"
        class="htmega-module-setting-popup"
        style="padding: 20px; width: 95%;"
        :show-close="false"
    >
        <button class="htmega-admin-popup-close" @click.prevent="closeModaalClick">
            <svg width="10" height="10" viewBox="0 0 10 10" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M9.08366 1.73916L8.26116 0.916656L5.00033 4.17749L1.73949 0.916656L0.916992 1.73916L4.17783 4.99999L0.916992 8.26082L1.73949 9.08332L5.00033 5.82249L8.26116 9.08332L9.08366 8.26082L5.82283 4.99999L9.08366 1.73916Z" fill="currentColor"></path>
            </svg>
        </button>
        <div v-if="isLoading" class="htmega-admin-loader-icon">
            <svg aria-hidden="true" focusable="false" data-prefix="far" data-icon="spinner" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" class="svg-inline--fa fa-spinner fa-w-16 fa-9x">
                <path fill="currentColor" d="M296 48c0 22.091-17.909 40-40 40s-40-17.909-40-40 17.909-40 40-40 40 17.909 40 40zm-40 376c-22.091 0-40 17.909-40 40s17.909 40 40 40 40-17.909 40-40-17.909-40-40-40zm248-168c0-22.091-17.909-40-40-40s-40 17.909-40 40 17.909 40 40 40 40-17.909 40-40zm-416 0c0-22.091-17.909-40-40-40S8 233.909 8 256s17.909 40 40 40 40-17.909 40-40-17.909-40-40-40zm20.922-187.078c-22.091 0-40 17.909-40 40s17.909 40 40 40 40-17.909 40-40-17.909-40-40-40zm294.156 294.156c-22.091 0-40 17.909-40 40s17.909 40 40 40c22.092 0 40-17.909 40-40s-17.908-40-40-40zm-294.156 0c-22.091 0-40 17.909-40 40s17.909 40 40 40 40-17.909 40-40-17.909-40-40-40z" class=""></path>
            </svg>
        </div>
        <div v-else class="htmega-module-content" @click.stop>
            <form @submit.prevent="submit" class="htmega-module-setting-data">
                <div class="htmega-form-wrapper">
                    <div class="htmega-form-module-fields">
                        <div v-show="shouldShowField(fieldData)"
                            v-for="fieldData in dataArray.setting_fields" 
                            :key="fieldData.id"
                        >
                            <component 
                                v-if="hasComponent(fieldData.type)" 
                                v-bind:is="getFieldComponentName(fieldData.type)" 
                                :key="fieldData.id"
                                v-show="shouldShowField(fieldData)"
                                :field="fieldData" 
                                :model="updateData" 
                                :class="classes(fieldData.type)"
                                @onChange="onChange"
                                @openProModal="$emit('openProModal', true)"
                            />
                            <DefaultField 
                                :key="fieldData.id+'unique'" 
                                v-else 
                                :field="fieldData" 
                                :model="updateData" 
                                :class="classes(fieldData.type)"
                                @onChange="onChange"
                                @openProModal="$emit('openProModal', true)"
                            />
                            <el-divider v-if="fieldData.id !== dataArray.setting_fields[dataArray.setting_fields.length-1].id" /> 
                        </div>
                    </div>
                </div>
            </form>
        </div>
        <template #footer>
            <div class="htmega-module-footer-settings" @click.stop>
                <div class="htmega-footer-resetbutton">
                    <ModuleResetButton @click.stop="resetAlldata()" />
                </div>
                <div class="htmega-footer-savebutton">
                    <ModuleSaveButton @click.stop="submit" />
                </div>
            </div>
        </template>
        <!-- Reset Confirmation Modal -->
        <el-dialog
            v-model="resetDialogVisible"
            width="420px"
            :close-on-click-modal="false"
            :show-close="false"
            class="reset-dialog module-reset-dialog" 
            append-to-body
        >
            <div class="reset-dialog-content">
                <div class="reset-icon">
                    <div class="icon-circle">
                        <svg viewBox="0 0 24 24" width="32" height="32">
                            <path d="M12 5.99L19.53 19H4.47L12 5.99M12 2L1 21h22L12 2zm1 14h-2v2h2v-2zm0-6h-2v4h2v-4z" 
                                fill="#f5a623"
                            />
                        </svg>
                    </div>
                </div>
                <h2 class="reset-title">{{ htmegaLocalizeData['labels'].resetButton.alert.one.title }}</h2>
                <p class="reset-message">{{ htmegaLocalizeData['labels'].resetButton.alert.one.text }}</p>
            </div>
            <template #footer>
                <div class="dialog-footer">
                    <el-button 
                        class="action-button yes-button"
                        @click="confirmReset(dataArray.section)"
                    >
                        Yes
                    </el-button>
                    <el-button 
                        class="action-button no-button"
                        @click="resetDialogVisible = false"
                    >
                        No
                    </el-button>
                </div>
            </template>
        </el-dialog>
    </el-dialog>
</template>

<script>
    import ModuleSaveButton from './ModuleSaveButton.vue';
    import ModuleResetButton from './ModuleResetButton.vue';
    import NumberField from '../fields/number/number.vue';
    import CheckboxField from '../fields/checkbox/checkbox.vue';
    import SelectField from '../fields/select/select.vue';
    import ColorField from '../fields/color/color.vue';
    import DefaultField from '../fields/DefaulField.vue';
    import { mapActions, mapGetters } from 'vuex';
    import { ElDialog, ElDivider } from 'element-plus';
    export default {
        name: 'MoudleSettngsModal',
        emits: ['onChange', 'openSettingsModal', 'openProModal', 'resetAlldata'],
        props: ['className', 'fields', 'fieldId', 'model'],
        data() {           
            return {
                fields: this.fields,
                fieldId: this.fieldId,
                model: this.model,
                fieldData: function() {
                    return this.fields.filter((item) => {
                        return item.section == this.fieldId
                    })
                },
                dataArray: this.fields.filter((item) => {
                    return item.section == this.fieldId
                })[0],
                updateData: this.htmegaLocalizeData.options[this.fieldId],
                readyToSave: {},
                isLoading: true,
                dialogVisible: false, // Start with dialog hidden
                resetDialogVisible: false,
            }
        },
        methods: {
            ...mapActions(['FETCH_SETTINGS', 'SAVE_SETTINGS', 'REMOVE_LOADER']),

            /**
             * Sets the name of the component to retrieve.
             */
            getFieldComponentName ( type ) {
                return 'field-'+type
            },

            /**
             * Checked is component exits.
             *
             * @param {string} type
             */
            hasComponent( type ) {
                const componentName = this.getFieldComponentName( type );
                const found = this.htmegaCustomComponents.find( element => element.name === componentName );
                return found ? true : false;
            },

            /**
             * Setup classes for the component based on the field type.
             */
            classes (type, fieldData = '' ) {
                if( fieldData !== '' ){
                    if( fieldData.hasOwnProperty('class') ){
                        return fieldData.class;
                    }else{
                        return '';
                    }
                }
                return [
                    'htmega-opt-field',
                    type == 'text' ? 'regular-text' : `htmega-opt-field-${type}`
                ];
            },

            async initializeModal() {
                this.isLoading = true;
                this.dialogVisible = false;
                
                try {
                    // Reset button to default state
                    this.$store.commit('SAVING_MODULE_BUTTON_CONTROL', {
                        text: this.htmegaLocalizeData.labels.saveButton.text,
                        class: '',
                        disabled: false
                    });
                    this.$store.commit('RESETING_MODULE_BUTTON_CONTROL', {
                        text: this.htmegaLocalizeData.labels.resetButton.text,
                        class: '',
                        disabled: false
                    });
                    
                    this.isLoading = false;
                    this.dialogVisible = true;
                } catch (error) {
                    console.error('Error loading modal content:', error);
                    this.isLoading = false;
                }
            },

            async submit(event) {
                event.preventDefault();
                this.readyToSave.verifynonce = this.htmegaLocalizeData.verifynonce
                this.readyToSave[this.dataArray.id] = JSON.stringify(this.updateData)

                try {
                    await this.SAVE_SETTINGS([this.readyToSave, this.$router.currentRoute['_value'].meta.id, this.dataArray.section]);
                } catch (error) {
                    console.error('Error saving settings:', error);
                }
            },
            onClick(e) {
                if (e.target.classList.contains('htmega-module-setting-popup')) {
                   this.$emit('openSettingsModal', false);
                }
            },
            resetAlldata() {
                this.resetDialogVisible = true;
            },

            async confirmReset(section) {
                this.resetDialogVisible = false;
                try {
                    await this.$store.dispatch(
                        "RESET_SETTINGS", 
                        [{ verifynonce: this.htmegaLocalizeData.verifynonce }, section, 'module']
                    );
                    
                    this.defaultEnableProperties();
                    this.onChange();
                } catch (error) {
                    console.error('Error resetting settings:', error);
                }
            },

            defaultEnableProperties() {
                this.dataArray.setting_fields.forEach(item => {
                    this.updateData[item.id] = item.default;
                });
            },


            onChange() {
                this.saveButtonEnable()
            },

            /**
             * Enable Disable Button Manager.
             */
            saveButtonEnable() {
                this.$store.dispatch('SAVE_MODULE_BUTTON_CONTROL', { text: this.htmegaLocalizeData.labels.saveButton.text, class: '', disabled: false })
                this.$store.dispatch('RESET_MODULE_BUTTON_CONTROL', { text: this.htmegaLocalizeData.labels.resetButton.text, class: '', disabled: false })
            },

            /**
             * Conditional hide elements
             */
            shouldShowField(fieldData) {                 
                if (fieldData.condition) {
                    
                    const trueValue = [];
                    fieldData.condition.forEach(element => {
                        if ( element.condition_key && this.updateData[element.condition_key] != element.condition_value ) {
                            trueValue.push('false');
                        } else {
                            trueValue.push('true');
                        }
                    });

                    return trueValue.find((element) => element == 'false') ? false : true;
                }

                return true;             
            },
            closeModaalClick() {
             
                this.isLoading = false;
                this.dialogVisible = false;
                setTimeout(() => {
                     this.$emit('openSettingsModal', false);
                }, 300);
               
            },

        },
        computed: {
            ...mapGetters([ 'GET_MODULE_SAVE_BUTTON', 'GET_LOADER' ]),

            saveModuleButton: {
                get() {
                    return this.GET_MODULE_SAVE_BUTTON
                }
            },
        },
        created() {
            this.initializeModal();
        },
        mounted() {
            document.addEventListener('click', this.onClick);
            
        },
        beforeDestroy() {
            this.isLoading = false;
            document.removeEventListener('click', this.onClick);
        },
        components: {
            ModuleSaveButton,
            ModuleResetButton,
            NumberField,
            CheckboxField,
            SelectField,
            ColorField,
            DefaultField,
            ElDialog,
            ElDivider
        },
    }
</script>

<style>
.htmega-module-setting-popup {
    position: relative;
    z-index: 2500;
}

.htmega-admin-popup-close {
    position: absolute;
    top: 20px;
    right: 20px;
    width: 30px;
    height: 30px;
    background: #F1F1F1;
    border: none;
    border-radius: 4px;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 10;
}
.htmega-admin-popup-close:hover {
    background: #e4e6eb;
    color: #2271b1;
}

.htmega-module-setting-popup :deep(.el-dialog__body) {
    min-height: 500px;
    padding: 0;
}

.htmega-module-content {
    min-height: 500px;
    transition: all 0.3s ease;
}

.htmega-admin-loader-icon {
    display: flex;
    justify-content: center;
    align-items: center;
    min-height: 500px;
}

.htmega-admin-loader-icon svg {
    width: 40px;
    height: 40px;
    animation: rotate 2s linear infinite;
}

@keyframes rotate {
    from {
        transform: rotate(0deg);
    }
    to {
        transform: rotate(360deg);
    }
}

.htmega-form-module-fields {
    padding: 20px;
}
.module-reset-dialog {
    z-index: 2600 !important;
}

.module-reset-dialog :deep(.el-dialog) {
    margin-top: 15vh;
}
</style>