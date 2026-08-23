<template>
  <el-dialog 
    v-model="isOpen"
    :show-close="false"
    :append-to-body="true"
    :destroy-on-close="false"
    class="htmega-admin-popup-inner"
    @close="handleClose"
    style="padding: 26px 30px 40px 30px; width: 95%; max-width: 500px; border: none; text-align: center;"
    :show-header="false"
    >     
    <button class="htmega-admin-popup-close" @click="handleClose">
        <svg width="10" height="10" viewBox="0 0 10 10" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M9.08366 1.73916L8.26116 0.916656L5.00033 4.17749L1.73949 0.916656L0.916992 1.73916L4.17783 4.99999L0.916992 8.26082L1.73949 9.08332L5.00033 5.82249L8.26116 9.08332L9.08366 8.26082L5.82283 4.99999L9.08366 1.73916Z" fill="currentColor"></path>
        </svg>
    </button>
    <div class="htmega-admin-popup-icon">
        <img :src="proBadgeImg" alt="pro">
    </div>
    <h3 class="htmega-admin-popup-title">{{htmegaLocalizeData.labels.modal.title}}</h3>
    <p class="htmega-admin-popup-text">{{htmegaLocalizeData.labels.modal.desc}}</p>
    <a href="https://wphtmega.com/pricing/" class="htmega-admin-btn htmega-opt-submit htmega-admin-btn-primary" target="_blank">{{htmegaLocalizeData.labels.modal.buynow}}</a>
</el-dialog>
</template>

<script>
import proBadgeImg from '../../../../assets/images/icons/pro-badge.png'
import { computed, ref, watch } from 'vue'
import { ElDialog } from 'element-plus';

export default {
    name: 'ProModal',
    components: {
        ElDialog
    },
    props: {
        className: {
            type: String,
            default: ''
        }
    },
    emits: ['openProModal'],
    setup(props, { emit }) {
        const isOpen = ref(false)

        watch(() => props.className, (newVal) => {
            isOpen.value = newVal === 'open'
        }, { immediate: true })

        const handleClose = () => {
            isOpen.value = false
            setTimeout(() => {
                emit('openProModal', false)
            }, 300) 
        }
        
        return {
            isOpen,
            handleClose,
            proBadgeImg
        }
    }
}
</script>

<style scoped>
:deep(.el-dialog) {
    margin: 0 auto !important;
    background: transparent !important;
    box-shadow: none !important;
}

.el-dialog__header {
    display: none !important;
}

:deep(.el-dialog__body) {
    padding: 0 !important;
    margin: 0 !important;
}

:deep(.el-overlay) {
    background-color: transparent !important;
}

.htmega-admin-popup-title {
    font-size: 48px;
    line-height: 1!important;
    margin-bottom: 15px;
    margin-top: 0;
    color: transparent;
    text-shadow: 3px 3px 0 #007EFF;
    -webkit-text-stroke: 2px rgba(0,126,255,.2)
}

.htmega-admin-popup-text {
    font-size: 14px;
    margin-bottom: 22px
}

.htmega-admin-popup .htmega-admin-btn {
    padding: 10px 35px
}

.el-dialog__header {
    display: none !important;
}

.htmega-admin-popup-inner {
    background: #fff;
    border-radius: 8px;
    padding: 40px;
    position: relative;
    width: 100%;
    max-width: 500px;
    text-align: center;
}

.htmega-admin-popup-close {
    position: absolute;
    right: 15px;
    top: 15px;
    background: #f3f4f7;
    border: none;
    padding: 8px;
    width: 30px;
    height: 30px;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    border-radius: 3px;
    transition: all .3s ease;
    z-index: 9999;
}

.htmega-admin-popup-close:hover {
    background: #e4e6eb;
    color: #2271b1
}

.htmega-admin-popup-close svg {
    width: 12px;
    height: 12px
}

.htmega-admin-popup-icon {
    margin-bottom: 20px
}

.htmega-admin-popup-icon img {
    max-width: 100px;
    height: auto
}

.htmega-admin-btn {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    padding: 12px 24px;
    border-radius: 4px;
    font-size: 15px;
    font-weight: 500;
    text-decoration: none;
    transition: all .3s ease
}

.htmega-admin-btn-primary {
    background: #3489fe;
    color: #fff;
    border: none
}

.htmega-admin-btn-primary:hover {
    background: #2271b1;
    color: #fff
}

@media (max-width: 480px) {
    .htmega-admin-popup-inner {
        padding:30px 20px
    }

    .htmega-admin-popup-title {
        font-size: 20px
    }

    .htmega-admin-popup-text {
        font-size: 14px
    }

    .htmega-admin-btn {
        padding: 10px 20px;
        font-size: 14px
    }
}
</style>