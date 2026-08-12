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
				v-model="this.model[fieldData.id]"
				multiple
				placeholder="Select"
				@change="$emit('onChange')"
				size="large"
				v-bind:disabled="fieldData.is_pro" style="max-width: 400px;"
				>
				<el-option
					v-for="( option, index ) in fieldData['options']"
					:key="index"
					:label="option"
					:value="index"
				/>
			</el-select>
		</div>
	</div>
</el-card>
</template>

<script>
	import ProBadge from '../../ui/ProBadge.vue';
	export default {
		name: 'field-multiselect',
		props: ['field','model','class'],
		emits: ['onChange','openProModal'],
		components: {
			ProBadge,
		},
		data () {
			return {
				fieldData: this.field,
				currentRoute: this.$route,
			}
		},
	}
</script>