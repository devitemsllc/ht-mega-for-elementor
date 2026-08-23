<template>
    <div class="htmega-header-area" v-if="hideShowManage( content?.header )">
        <div class="htmega-header-content" v-if="content">
            <h6 class="htmega-header-title" v-if="content.title">{{content.title}}</h6>
            <p v-if="content.desc">{{content.desc}}</p>
        </div>
        <div class="htmega-head-right">
            <el-button  
                v-if="hideShowManage( content?.enableall )" 
                @click="enableAllControl('on')"
                style="background-color: #000000; color: #ffffff;"
                :disabled="value === 'on'"
            >
                {{ htmegaLocalizeData.labels.enableAllButton.enable }}
            </el-button>
            <el-button  
                v-if="hideShowManage( content?.enableall )" 
                @click="enableAllControl('off')"
                style="border-color:#dddddd;color: #666666;"
                :disabled="value === 'off'"
            >
                {{ htmegaLocalizeData.labels.enableAllButton.disable }}
            </el-button>
        </div>
    </div>
</template>

<script>
    import {ElButton} from 'element-plus'
    export default {
        name: 'FieldHeader',
        props: ['content', 'value'],
        emits: ["enableAllControl"],
        data() {
            return {
                currentData: this.htmegaLocalizeData.options[this.$route.meta.id]
            }
        },
        methods: {
            hideShowManage(data) {
                return (data === undefined || data === '') ? true : false;
            },
            enableAllControl(data) {
                this.$emit('enableAllControl', data);
                this.$store.dispatch('SAVE_BUTTON_CONTROL', { 
                    text: this.htmegaLocalizeData?.labels?.saveButton?.text || 'Save Settings', 
                    class: '', 
                    disabled: false 
                });
            }
        }
    }
</script>

<style scoped>
.htmega-header-area {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 40px;
    flex-wrap: wrap;
}

.htmega-head-right {
    display: flex;
    gap: 10px;
}
.htmega-header-content {
    flex: 0 0 65%;
}
:deep(.el-button) {
    height: auto;
    padding: 8px 20px;
    font-size: 14px;
}

:deep(.el-button:disabled) {
    opacity: 0.6;
    cursor: not-allowed;
}
@media (max-width: 1200px) {
    .htmega-header-content {
        flex: 0 0 100%;
    }
}
</style>