<template>
    <el-card style="width: auto; border:none;" shadow="never" body-style="padding: 0px" border-card="false">
	<div style="display: flex; align-items: center; justify-content: space-between; gap: 15px" @click="fieldData.is_pro ? $emit('openProModal',true) : null">
		<div class="card-field-label" v-if="fieldData.name">
			<span style="display: flex; align-items: center;color: #000; font-size: 20px;" >
				{{fieldData.name}}
				<ProBadge v-if="fieldData.is_pro" style="margin-right: 10px" />
			</span>
			<p v-if="fieldData.desc" v-html="fieldData.desc"></p>
		</div>
		<div class="card-field-element">
			<div class="htmega-admin-html-field" v-if="fieldData.name" @click="fieldData.is_pro ? $emit('openProModal',true) : null">
				<div v-html="html"></div>
			</div>
			<div v-html="html" v-else></div>
		</div>
	</div>
</el-card>
</template>

<script>
	import ProBadge from '../../ui/ProBadge.vue';
	import { ElCard } from 'element-plus';
	export default {
		name: 'field-html',
		props: ['field','model','class'],
		emits: ['onChange','openProModal'],
		components: {
			ProBadge,
		},
		data () {
			return {
				fieldData: this.field,
				html: this.field.html,
			}
		},
	}
</script>