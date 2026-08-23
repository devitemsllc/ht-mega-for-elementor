<template>
<el-card style="width: auto; border:none;" shadow="never" body-style="padding: 0px" border-card="false">
	<div style="display: flex; align-items: center; justify-content: space-between; gap: 15px" @click="fieldData.is_pro ? $emit('openProModal',true) : null" class="htmega-element-card">
		<div class="card-field-label">
			<span style="display: flex; align-items: center;color: #000; font-size: 20px;" >
				{{fieldData.name}}
				<ProBadge v-if="fieldData.is_pro" style="margin-right: 10px" />
			</span>
			<p v-if="fieldData.desc" v-html="fieldData.desc"></p>
		</div>
		<div class="card-field-element">
			<el-input-number
				v-model="this.model[fieldData.id]" 
				:min="fieldData.min" 
				:max="fieldData.max"
				controls-position="right"
				size="large"
				@input="$emit('onChange')"
				:disabled="fieldData.is_pro"
			/>
		</div>
	</div>
</el-card>
</template>

<script>
	import ProBadge from '../../ui/ProBadge.vue';
	import { ElInputNumber } from 'element-plus';
	export default {
		name: 'field-number',
		props: ['field','model','class'],
		emits: ['onChange','openProModal'],
		data () {
			return {
				fieldData: this.field,
				currentRoute: this.$route,
			}
		},
		components: {
			ProBadge,
		},
		methods: {


		}
	}
</script>