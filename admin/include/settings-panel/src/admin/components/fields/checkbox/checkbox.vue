<template>
    <el-card style="width: auto; border:none;" shadow="never" body-style="padding: 0px" border-card="false">
        <div style="display: flex; align-items: center; justify-content: space-between; gap: 15px" @click="field.is_pro ? $emit('openProModal',true) : null" class="htmega-element-card">
            <div class="card-field-label">
                <span style="display: flex; align-items: center;color: #000; font-size: 20px;" >
                    {{field.name}}
                    <ProBadge v-if="field.is_pro" style="margin-right: 10px" />
                </span>
                <p v-if="field.desc" v-html="field.desc"></p>
            </div>
            <div class="card-field-element">
                <el-switch
                    v-model="model[field.id]"
                    class="ml-2"
                    inline-prompt
                    style="--el-switch-on-color: #3489FE; --el-switch-off-color: #D4B7F9"
                    :active-text="field?.label_on ? field.label_on : 'ON'"
                    :inactive-text="field?.label_off ? field.label_off : 'OFF'"
                    :active-value="'on'"
                    :inactive-value="'off'"
                    @change="$emit('onChange')"
                    :disabled="field.is_pro"
                />
            </div>
        </div>
    </el-card>
</template>

<script>
import ProBadge from '../../ui/ProBadge.vue';
import { ElSwitch } from 'element-plus';

export default {
    name: 'field-checkbox',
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
    components: {
        ProBadge,
        ElSwitch
    }
}
</script>
