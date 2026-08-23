<template>

<el-card style="width: auto;border-color:#dddddd; border-radius: 8px;" shadow="never" border-card="false" body-style="padding: 15px;display: flex; align-items: center; justify-content: space-between;gap:10px;"  @click="fieldData.is_pro ? $emit('openProModal',true) : null">
	<div class="card-field-label-switcher" style="display: flex; align-items: center; gap: 8px">
		<span style="display: flex; align-items: center;color: #000; font-size: 16px;" :style="{'color': this.model[fieldData.id] == 'on'?'#000000':'#7D8087'}">
			{{fieldData.name}}
			<ProBadge v-if="fieldData.is_pro" />
		</span>
		<p v-if="fieldData.desc" v-html="fieldData.desc"></p>
	</div>
	<div class="card-field-element-switcher">
		<el-switch
			v-model="this.model[fieldData.id]"
			class="ml-2"
			inline-prompt
			style="--el-switch-on-color: #3489FE; --el-switch-off-color: #7D8087;"
			:active-text="fieldData?.label_on ? fieldData.label_on : 'ON'"
			:inactive-text="fieldData?.label_off ? fieldData.label_off : 'OFF'"
			:active-value="'on'"
			:inactive-value="'off'"
			@change="$emit('onChange')"
			:disabled="fieldData.is_pro"
		/>
	</div>

</el-card>
</template>

<script>
	import ProBadge from '../../ui/ProBadge.vue';
	export default {
		name: 'field-switcher',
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