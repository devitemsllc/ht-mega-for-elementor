<template>
<el-card style="width: auto;border-color:#dddddd; border-radius: 8px;" shadow="never" border-card="false" body-style="padding: 15px;display: flex; align-items: center; justify-content: space-between;gap:10px; min-height: 58px; flex-wrap: wrap;">
	<div class="card-field-label-switcher" style="display: flex; align-items: center; gap: 8px">
		<span style="display: flex; align-items: center;color: #000; font-size: 16px;" :style="{'color': moduleModel[this.field?.option_active_key || this.field?.id] == 'on'?'#000000':'#7D8087'}">
			{{fieldData.name}}
			<ProBadge v-if="fieldData.is_pro" />
		</span>
		<el-tooltip
			v-if="fieldData?.video_link"
			content="View Demo"
			placement="top"
			effect="dark"
		>
			<a :href="fieldData?.video_link" target="_blank"  class="htmega-admin-settings-link">
				<svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M3.0339 10.15H10.9661C11.4953 10.15 11.9255 10.0532 12.2128 9.86542C12.4776 9.69238 12.65 9.42502 12.65 8.98001V3.02041C12.65 2.1002 11.8983 1.35021 10.9661 1.35021H3.0339C2.10167 1.35021 1.35 2.1002 1.35 3.02041V8.98001C1.35 9.42502 1.5224 9.69238 1.78718 9.86542C2.07447 10.0532 2.50469 10.15 3.0339 10.15Z" stroke="#7D8087" stroke-width="0.7" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/><path d="M5 13H9" stroke="#7D8087" stroke-width="0.7" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/><path d="M7 10.5979L7 13.0002" stroke="#7D8087" stroke-width="0.7" stroke-miterlimit="10" stroke-linecap="square" stroke-linejoin="round"/></svg>
			</a>
		</el-tooltip>
		<el-tooltip
			v-if="fieldData?.doc_link"
			content="Read Documentation"
			placement="top"
			effect="dark"
		>
			<a :href="fieldData?.doc_link" target="_blank" class="htmega-admin-settings-link">
				<svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M11.6357 6.32471C11.4344 6.32471 11.2708 6.48831 11.2708 6.68961V10.4737C11.2708 11.465 10.4645 12.2714 9.47319 12.2714H3.52742C2.53616 12.2714 1.72977 11.465 1.72977 10.4737V4.52756C1.72977 3.53624 2.53616 2.72981 3.52742 2.72981H7.31126C7.51316 2.72981 7.67614 2.56621 7.67614 2.3649C7.67614 2.1636 7.51255 2 7.31126 2H3.52742C2.13357 2 1 3.13363 1 4.52695V10.473C1 11.8664 2.13357 13 3.52742 13H9.47319C10.8664 13 12 11.8664 12 10.473V6.689C12 6.4877 11.8364 6.3241 11.6351 6.3241L11.6357 6.32471Z" fill="#7D8087"/><path d="M12.6368 1H9.72485C9.52413 1 9.36101 1.16311 9.36101 1.36382C9.36101 1.56453 9.52413 1.72764 9.72485 1.72764H11.7587L7.10642 6.37908C6.96453 6.52036 6.96453 6.75139 7.10642 6.89328C7.17737 6.96422 7.27076 7 7.36354 7C7.45631 7 7.5497 6.96422 7.62065 6.89328L12.2723 2.24184V4.29378C12.2723 4.49449 12.4354 4.6576 12.6362 4.6576C12.8369 4.6576 13 4.49449 13 4.29378V1.36382C13 1.16311 12.8375 1 12.6368 1Z" fill="#7D8087"/></svg>
			</a>
		</el-tooltip>
	</div>
	<div class="card-field-element-switcher"   @click="fieldData.is_pro ? $emit('openProModal',true) : null">
        <div v-if="fieldData.type === 'module'" class="settings-icon-wrapper">
                <el-icon 
                    class="settings-icon" 
                    :class="{ 'rotate': isSpinning, 'is-active': moduleModel[this.field?.option_active_key || this.field?.id] === 'on' }" 
                    @click.stop="openSettings"
                    :size="23"
                >
                    <Setting />
                </el-icon>
        </div>
	</div>

</el-card>

</template>

<script>
import ProBadge from '../../ui/ProBadge.vue';
import {ElIcon, ElCard, ElTooltip } from 'element-plus';
import { Setting } from '@element-plus/icons-vue';

export default {
    name: 'field-switcher',
    props: ['field', 'model', 'class'],
    emits: ['onChange', 'openProModal', 'openSettingsModal'],
    components: {
        ProBadge,
        ElIcon,
        ElCard,
        ElTooltip,
        Setting
    },
    data() {
        return {
            fieldData: this.field,
            currentRoute: this.$route,
            settingFields: this.field.setting_fields,
            model: this.field,
            class: this.class,
            globalData: {},
            activeIcon: 'off',
            isSpinning: false,
            moduleModel: this.htmegaLocalizeData.options[this.field.section]
        }
    },
    methods: {        
        openSettings() {
            this.isSpinning = true;
            this.$emit('openSettingsModal', true);
            this.isSpinning = false;
        }
    }
}
</script>

<style scoped>
.settings-icon-wrapper {
    display: flex;
    align-items: center;
    justify-content: center;
}

.settings-icon {
    font-size: 16px;
    color: #7D8087;
    cursor: pointer;
    transition: all 0.3s ease;
}

.settings-icon.is-active {
    color: #3489fe;
}

.rotate {
    animation: rotate 1s linear infinite;
}

@keyframes rotate {
    0% { transform: rotate(0deg); }
    100% { transform: rotate(360deg); }
}
</style>