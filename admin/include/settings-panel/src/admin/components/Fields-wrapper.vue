<template>
	<div class="htmega-form-wrapper" v-if="fields && fields.length > 0">
		<FieldHeader 
			:content="content"
			:value="enableDisableButtonValue"
			@enableAllControl="enableAllControl"
		/>
		<div class="htmega-elements-categories" v-if="hasCategorizedElements" :class="content?.wrapper_class">
			<div v-for="(elements, category) in categorizedElements" 
				:key="category" 
				class="htmega-category-section">
				<h3 class="category-title">{{ category }}</h3>
				<el-row :gutter="20">
					<el-col :xs="24" :sm="content?.column ? 12 : 24" :md="content?.column ? 12 : 24" :lg="content?.column === 3 ? 8 : content?.column === 2 ? 12 : content?.column === 4 ? 6 : 24" 
						v-for="field in elements" 
						:key="field.id" 
						style="margin-bottom: 30px;">
						<component 
							v-if="hasComponent(field.type)" 
							v-bind:is="getFieldComponentName(field.type)" 
							:key="field.id"
							v-show="maybeShowField(field)"
							:field="field" 
							:model="model" 
							:class="classes(field.type)"
							@onChange="onChange"
							@openProModal="openProModal"
							@openSettingsModal="openSettingsModal(field.id)"
						/>
						<DefaulField 
							:key="field.id+'unique'" 
							v-else 
							:field="field" 
							:model="model" 
							:class="classes(field.type)"
							v-show="maybeShowField(field)"
							@onChange="onChange"
							@openProModal="openProModal"
							@openSettingsModal="openSettingsModal(field.id)"
						/>
					</el-col>
				</el-row>
			</div>
		</div>

		<div v-else class="htmega-elements-categories"  :class="content?.wrapper_class">
			<el-row :gutter="20">
				<el-col :xs="24" :sm=" content?.column ? 12 : 24" :md="content?.column ? 12 : 24" :lg="content?.column === 3 ? 8 : content?.column === 2 ? 12 : content?.column === 4 ? 6 : 24"
					v-for="field in fields" 
					:key="field.id" 
					:style="content?.column ? 'margin-bottom: 30px;': ''">
					<component 
						v-if="hasComponent(field.type)" 
						v-bind:is="getFieldComponentName(field.type)" 
						:key="field.id"
						v-show="maybeShowField(field)"
						:field="field" 
						:model="model" 
						:class="classes(field.type)"
						@onChange="onChange"
						@openProModal="openProModal"
						@openSettingsModal="openSettingsModal(field?.section || field.id)"
					/>
					<DefaulField 
						:key="field.id+'unique'" 
						v-else 
						:field="field" 
						:model="model" 
						:class="classes(field.type)"
						v-show="maybeShowField(field)"
						@onChange="onChange"
						@openProModal="openProModal"
						@openSettingsModal="openSettingsModal(field?.section || field.id)"
					/>
					<el-divider v-if="field.id !== fields[fields.length-1].id && !content?.column" mar v-show="maybeShowField(field)"/>
				</el-col>
			</el-row>
		</div>

		<!-- Extra sections: Plugin Widgets, Theme Elements -->
		<template v-if="$route.meta && $route.meta.panels && $route.meta.panels.length > 0">
			<div
				v-for="section in $route.meta.panels"
				:key="section.id"
				class="htmega-extra-section"
			>
				<FieldHeader
					:content="{ title: section.title, desc: section.desc, column: section.column }"
					:value="extraSectionAllValue(section.id)"
					@enableAllControl="(val) => enableAllExtra(section.id, val)"
				/>
				<div class="htmega-elements-categories">
					<template v-for="(groupFields, groupName) in extraSectionGrouped(section.id)" :key="groupName">
						<div class="htmega-category-section">
							<h3 v-if="groupName" class="category-title">{{ groupName }}</h3>
							<el-row :gutter="20">
								<el-col
									:xs="24" :sm="section.column ? 12 : 24" :md="section.column ? 12 : 24"
									:lg="section.column === 3 ? 8 : section.column === 2 ? 12 : section.column === 4 ? 6 : 24"
									v-for="field in groupFields"
									:key="field.id"
									style="margin-bottom: 30px;"
								>
									<component
										v-if="hasComponent(field.type)"
										:is="getFieldComponentName(field.type)"
										:key="field.id"
										v-show="maybeShowField(field)"
										:field="field"
										:model="model"
										:class="classes(field.type)"
										@onChange="onChange"
										@openProModal="openProModal"
									/>
									<DefaulField
										:key="field.id + 'extra'"
										v-else
										:field="field"
										:model="model"
										:class="classes(field.type)"
										v-show="maybeShowField(field)"
										@onChange="onChange"
										@openProModal="openProModal"
									/>
								</el-col>
							</el-row>
						</div>
					</template>
				</div>
			</div>
		</template>

		<ProModal v-if="proModalVisible" :className="proModalVisible ? 'open' : '' " @openProModal="openProModal" />
		<MoudleSettngsModal :fields="fields" @onChange="onChange" :model="model" :fieldId="fieldId" v-if="ModuleModalVisible" :className="ModuleModalVisible ? 'open' : '' " @openSettingsModal="openSettingsModal" @openProModal="openProModal" />
	</div>
</template>

<script>
import { mapGetters } from 'vuex'
import DefaulField from './fields/DefaulField.vue'
import FieldHeader from './ui/FieldHeader.vue'
import ProModal from './ui/ProModal.vue'
import MoudleSettngsModal from './ui/MoudleSettngsModal.vue'
import { ElButton, ElRow, ElCol, ElDivider } from 'element-plus';
//import ModuleSettingsPopup from './ui/ModuleSettingsPopup.vue'
export default {
	name: 'fields-wrapper',
	props: {
		/**
		 * Contains the fields passed through the router.
		 */
		fields: {},
		/**
		 * Contains the data that will be sent to WordPres to save.
		 */
		model: {},
		/**
		 * Contains the tab content that will be sent to WordPress Settings tabs.
		 */
		content: {}
	},
	data(){
		return{
			enableDisableButtonValue: '',
			proModalVisible: false,
			ModuleModalVisible: false,
			fieldId: '',
			dataElements: [],
			currentRouteId: this.$route?.meta?.id || ''
		}
	},
	components: {
		DefaulField,
		FieldHeader,
		ProModal,
		MoudleSettngsModal,
		ElButton,
		ElRow,
		ElCol,
		ElDivider
	},
	computed: {
		...mapGetters(['htmegaLocalizeData']),
		hasCategorizedElements() {
			return this.fields.some(field => field.category);
		},
		categorizedElements() {
			if (!this.hasCategorizedElements) return {};
			return this.fields.reduce((acc, field) => {
				const category = field.category;
				if (!acc[category]) acc[category] = [];
				acc[category].push(field);
				return acc;
			}, {});
		}
	},
	created () {
		let getFields = this.fields ? this.fields : [];
		this.enableDisableButtonValue = this.enableDisableButtonManager( getFields )
	},
	watch:{
		'$route': {
			handler() {
				// Reset button state for new route
				this.$nextTick(() => {
					this.enableDisableButtonValue = this.enableDisableButtonManager(this.fields);
				});
			},
			immediate: true
		}
	},
	methods: {
		maybeShowField( field ) {
			// First check if field should be hidden
			if ( field.type === 'hidden' ) {
				return false;
			}

			// Then check condition if it exists (new functionality)
			if (field.condition) {
				const trueValue = [];
				field.condition.forEach(element => {
					if ( element.condition_key && this.model[element.condition_key] != element.condition_value ) {
						trueValue.push('false');
					} else {
						trueValue.push('true');
					}
				});
				
				if (trueValue.includes('false')) {
					return false;
				}
			}

			// Then check toggle if it exists (existing functionality)
			if ( !field.toggle ) {
				return true;
			}

			var toggleData = field.toggle;
			if(!(toggleData instanceof Array)){
				toggleData = [toggleData];
			}

			var show = true;

			var operators = {
				'!=': function(a, b) { return a != b },
				'!==': function(a, b) { return a !== b },
				'==': function(a, b) { return a == b },
				'===': function(a, b) { return a === b },
				'>=': function(a, b) { return a >= b },
				'>': function(a, b) { return a > b },
				'<': function(a, b) { return a < b },
				'<=': function(a, b) { return a <= b },
			};

			for ( var i = 0; i < toggleData.length; i++ ) {
				var toggleItem = toggleData[i];
				var operator = '!=';
				if ( toggleItem.hasOwnProperty('operator') ) {
					operator = toggleItem.operator;
				}

				if ( operators[operator](this.model[ toggleItem.key ], toggleItem.value) ) {
					return true;
				}else{
					return false;
				}
			}
			return show;
		},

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

		/**
		 * Save Button Control.
		 */
		onChange(e) {
			// Reset the enable/disable all button states when individual elements change
			this.enableDisableButtonValue = '';

			// Always enable save button for any change
			this.$store.dispatch('SAVE_BUTTON_CONTROL', { 
				text: this.htmegaLocalizeData?.labels?.saveButton?.text || 'Save Settings', 
				class: '', 
				disabled: false 
			});
			this.$store.dispatch('RESET_BUTTON_CONTROL', { 
				text: this.htmegaLocalizeData?.labels?.resetButton?.text || 'Reset All Settings', 
				class: '', 
				disabled: false 
			});
		},

		/**
		 * Enable Disable Button Manager.
		 */
		enableDisableButtonManager(fields) {
			if (!fields || !Array.isArray(fields)) return '';
			
			const result = this.filterAllCheckboxes(fields);
			if (!result.length) return '';
			
			const allEnabled = result.every(element => this.model[element.id] === 'on');
			const allDisabled = result.every(element => this.model[element.id] === 'off');
			
			if (allEnabled) return 'on';
			if (allDisabled) return 'off';
			return '';
		},

		/**
		 * Filter [ checkbox, element, switcher ] fields from route fields.
		 */
		filterAllCheckboxes(fields) {
			if (!Array.isArray(fields)) return [];
			return fields.filter(field => 
				(field.type === 'element' || field.type === 'checkbox' || field.type === 'switcher') && 
				field.is_pro !== true
			);
		},

		/**
		 * Enable Disable all [ checkbox, element, switcher ] Fields.
		 */
		enableAllControl(value) {
			const checkedValue = value;
            
            // Get fields for current route
            const result = this.filterAllCheckboxes(this.fields);
            
            // Update elements
            result.forEach(element => {
                if (element.type === 'checkbox' || element.type === 'element' || element.type === 'switcher') {
                    this.model[element.id] = checkedValue;
                }
            });

            // Update button state
            this.enableDisableButtonValue = checkedValue;

            // Enable save button after bulk toggle
            this.$store.dispatch('SAVE_BUTTON_CONTROL', { 
                text: this.htmegaLocalizeData?.labels?.saveButton?.text || 'Save Settings', 
                class: '', 
                disabled: false 
            });
            this.$store.dispatch('RESET_BUTTON_CONTROL', { 
                text: this.htmegaLocalizeData?.labels?.resetButton?.text || 'Reset All Settings', 
                class: '', 
                disabled: false 
            });
		},

		/**
		 * Modal Control.
		 */
		openProModal( value ) {
			this.proModalVisible = value
		},
		/**
		 * Modal Control.
		 */
		 openSettingsModal( value ) {

			this.ModuleModalVisible = value
			this.fieldId = value
		},

		extraSectionGrouped( sectionId ) {
			const raw = window.htmegaOptions?.settings?.[sectionId];
			const fields = Array.isArray(raw) ? raw : (raw?.blocks ? raw.blocks : []);
			return fields.reduce((acc, field) => {
				const key = field.category || '';
				if (!acc[key]) acc[key] = [];
				acc[key].push(field);
				return acc;
			}, {});
		},

		extraSectionAllValue( sectionId ) {
			const raw = window.htmegaOptions?.settings?.[sectionId];
			const fields = (Array.isArray(raw) ? raw : (raw?.blocks ? raw.blocks : [])).filter(
				f => f.type === 'element' || f.type === 'checkbox' || f.type === 'switcher'
			);
			if (!fields.length) return '';
			const allOn  = fields.every(f => this.model[f.id] === 'on');
			const allOff = fields.every(f => this.model[f.id] === 'off');
			return allOn ? 'on' : allOff ? 'off' : '';
		},

		enableAllExtra( sectionId, value ) {
			const raw = window.htmegaOptions?.settings?.[sectionId];
			const fields = (Array.isArray(raw) ? raw : (raw?.blocks ? raw.blocks : [])).filter(
				f => (f.type === 'element' || f.type === 'checkbox' || f.type === 'switcher') && f.is_pro !== true
			);
			fields.forEach(f => { this.model[f.id] = value; });
			this.$store.dispatch('SAVE_BUTTON_CONTROL', {
				text: this.htmegaLocalizeData?.labels?.saveButton?.text || 'Save Settings',
				class: '', disabled: false
			});
			this.$store.dispatch('RESET_BUTTON_CONTROL', {
				text: this.htmegaLocalizeData?.labels?.resetButton?.text || 'Reset All Settings',
				class: '', disabled: false
			});
		},

	}
}
</script>

<style scoped>

.htmega-extra-section {
	margin-top: 30px;
	border-top: 1px solid #f2ecec;
	padding-top: 30px;
}

.category-title {
	font-size: 18px;
	font-weight: 600;
	margin-bottom: 20px;
	padding-bottom: 10px;
	text-transform: capitalize;
}
.htmega-integrarion-section {
  margin-bottom: 30px;
}
</style>