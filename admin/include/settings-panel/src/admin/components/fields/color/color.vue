<template>
<el-card style="width: auto; border:none;" shadow="never" body-style="padding: 0px" border-card="false">
    <div style="display: flex; align-items: center; justify-content: space-between; gap: 15px" @click="field.is_pro ? $emit('openProModal',true) : null">
        <div class="card-field-label">
            <span style="display: flex; align-items: center;color: #000; font-size: 20px;" >
                {{field.name}}
                <ProBadge v-if="field.is_pro" style="margin-right: 10px" />
            </span>
            <p v-if="field.desc" v-html="field.desc"></p>
        </div>
        <div class="card-field-element">
            <el-color-picker v-model="model[field.id]" @change="$emit('onChange')" :disabled="field.is_pro"></el-color-picker>
        </div>
    </div>
</el-card>
</template>

<script>
import ProBadge from '../../ui/ProBadge.vue';
import { ElColorPicker } from 'element-plus';

export default {
    name: 'field-color',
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
        ElColorPicker
    }
}
</script>