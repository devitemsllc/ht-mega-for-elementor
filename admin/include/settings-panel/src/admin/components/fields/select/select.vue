<template>
<el-card style="width: auto; border:none;" shadow="never" body-style="padding: 0px" border-card="false">
	<div style="display: flex; align-items: center; justify-content: space-between; gap: 15px" @click="fieldData.is_pro ? $emit('openProModal',true) : null">
		<div class="card-field-label">
			<span style="display: flex; align-items: center;color: #000; font-size: 20px;" >
				{{fieldData.name}}
				<ProBadge v-if="fieldData.is_pro" style="margin-right: 10px" />
			</span>
			<p v-if="fieldData.desc" v-html="fieldData.desc"></p>
		</div>
		<div class="card-field-element">
			<el-select
				v-model="model[fieldData.id]"
				placeholder="Select"
				size="large"
				@change="$emit('onChange')" 
				style="max-width: 400px;"
			>
					<template v-if="hasGroup">
						<el-option-group
							v-for="(group, index) in fieldData?.options?.group"
							:key="index"
							:label="group.label"
						>
							<el-option
								v-for="(option, optionKey) in group.options"
								:key="optionKey"
								:label="option"
								:value="optionKey.toString()"
								:disabled="fieldData.is_pro"
							>
								<span v-html="option"></span>
							</el-option>
						</el-option-group>
					</template>
					<template v-else>
						<el-option
							v-for="(label, key) in normalizedOptions"
							:key="key"
							:label="label"
							:value="key.toString()"
							:disabled="fieldData.is_pro"
						/>
					</template>
<!-- 
				<el-option
					v-for="(item, index) in normalizedOptions"
					:key="index"
					:label="item"
					:value="index"
					:disabled="fieldData.is_pro"
				/> -->
			</el-select>
		</div>
	</div>
</el-card>
</template>

<script>
	import ProBadge from '../../ui/ProBadge.vue';
	import { ElSelect, ElOption } from 'element-plus';

	export default {
		name: 'field-select',
		props: {
			field: {
				type: Object,
				required: true
			},
			model: {
				type: Object,
				required: true
			}
		},
		emits: ['onChange','openProModal'],
		components: {
			ProBadge,
			ElSelect,
			ElOption
		},
		computed: {
			normalizedOptions() {
				const options = this.fieldData.options;
				// Handle array case (no templates)
				if (Array.isArray(options)) {
					return options.reduce((acc, curr, index) => {
						acc[index] = curr;
						return acc;
					}, {});
				}
				return options;
			}
		},
		data () {
			return {
				fieldData: this.field,
				currentRoute: this.$route,
				hasGroup: this.field?.options?.group ? true : false
			}
		},
		created() {
			if (!this.model[this.fieldData.id] && this.model[this.fieldData.id] !== '0') {
				// Use default value if available, otherwise use first available option
				this.model[this.fieldData.id] = (this.fieldData.default || this.fieldData.default === 0) ? 
					this.fieldData.default.toString() : 
					(this.hasGroup ? 
						this.fieldData?.options?.group[0]?.options[0]?.toString() : 
						Object.keys(this.normalizedOptions)[0]?.toString()
					);
			}
		}
	}
</script>