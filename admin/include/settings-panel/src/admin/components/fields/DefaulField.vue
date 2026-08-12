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
        <el-switch
            v-if="fieldData.type === 'checkbox'" 
			v-model="this.model[fieldData.id]"
			class="ml-2"
			inline-prompt
			style="--el-switch-on-color: #3489FE; --el-switch-off-color: #D4B7F9"
			active-text="ON"
			inactive-text="OFF"
			:active-value="'on'"
			:inactive-value="'off'"
			@change="$emit('onChange')"
			:disabled="fieldData.is_pro"
		/>
        <el-input 
            v-else 
            :id="fieldData.id"
            v-model="model[fieldData.id]"
            size="large"
            :placeholder="fieldData?.placeholder"
            @change="$emit('onChange')"
            @input="$emit('onChange')"
            :disabled="fieldData.is_pro"
            :value="fieldData?.secure ? maskValue(model[fieldData.id]) : model[fieldData.id]"
        />
        </div>
	</div>
</el-card>
</template>

<script>
    import ProBadge from '../ui/ProBadge.vue';
    import { ElInput,ElSwitch } from 'element-plus';
	export default {
		name: 'field-default',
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
            ElInput,
            ElSwitch
        },
        methods: {
            /**
             * Setup classes for the component based on the field type.
             */
             classes (type) {
                return [
                    'htmega-opt-field',
                    type == 'text' ? 'regular-text' : `htmega-opt-field-${type}`
                ];
            },
            maskValue(value) {
                if (!value) return '';
                if (value.length <= 8) return value;
                return value.slice(0, 4) + '*'.repeat(value.length - 8) + value.slice(-4);
            }
        }
	}
</script>