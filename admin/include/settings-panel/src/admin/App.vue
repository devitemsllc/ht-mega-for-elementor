<template>
    <div id="htmegaopt-admin-panel" :class="{'is-loading': showMainLoading}">
        <template v-if="isFullPageRoute">
            <router-view></router-view>
        </template>
        <div v-else class="htmega-dashboard-grid">
            <!-- Navigation -->
            <div class="htmega-navigation-wrapper" v-if="isMainTab && !isOnboardingRoute" :class="{'is-loading': isLoading}">
                <div v-if="isLoading" class="htmega-navigation-skeleton">
                    <ul class="skeleton-nav-items">
                        <li class="skeleton-nav-item" v-for="n in 6" :key="n">
                            <div class="skeleton-nav-icon"></div>
                            <div class="skeleton-nav-text"></div>
                        </li>
                    </ul>
                </div>
                <!-- <ul v-else class="htmega-navigation-menu">
                    <li v-for="item in items" :key="item.path">
                        <router-link :to="item.path" v-if="item.name && item.showInNav"><span :class="item.navIcon" v-html="item.navIcon"></span> {{item.name}}</router-link>
                    </li>
                </ul> -->

                <el-menu
                    ellipsis
                    class="htmega-navigation-menu"
                    mode="horizontal"
                    :popper-offset="16"
                    :default-active="activeMainTab"
                    v-else
                    style="width: 100%;border: none;"
                >
                    <template v-for="item in items" :key="item.path">
                        <el-menu-item 
                            v-if="item.showInNav && !item.subMenu" 
                            :index="item.path" style="border: none;background: transparent;">
                            <router-link v-if="item.name && item.showInNav" :to="item.path">
                                <span v-html="item.navIcon"></span> 
                                {{ item.name }}
                            </router-link>
                        </el-menu-item>
                    </template>

                    <!-- <el-menu-item v-if="!items.length" disabled>Loading...</el-menu-item> -->
                </el-menu>
            </div>
            <!-- end navigation -->
            <div class="htmega-options-form" :class="{'is-loading': showMainLoading}">
                
                <component :is="currentSkeleton" v-if="showMainLoading" />

                <form v-else @submit.prevent="onSubmit">
                    <router-view name="default" :model="model?.blocks ? model?.blocks : model" :content="content"></router-view>
                    <router-view name="fields" v-if="isMainTab" :model="model?.blocks ? model?.blocks : model" :content="content"></router-view>
                    <div class="htmega-opt-footer" v-if="footerArea()">
                        <div class="htmega-footer-resetbutton"><ResetButton @resetAlldata="resetAlldata"/></div>
                        <SaveButton/>
                    </div>
                </form>
            </div>
            <!-- Sidebar -->
            <div class="htmega-sidebar" :class="{'is-loading': showMainLoading}" v-if="isMainTab && !isOnboardingRoute">
                <div v-if="isLoading" class="htmega-sidebar-skeleton">
                    <div class="skeleton-banner"></div>
                    <div class="skeleton-text"></div>
                    <div class="skeleton-text short"></div>
                    <div class="skeleton-text"></div>
                </div>
                <div v-else v-html="sidebarContent"></div>
            </div>
        </div>
    </div>
    <el-dialog
        v-model="resetDialogVisible"
        width="420px"
        :close-on-click-modal="false"
        :show-close="false"
        class="reset-dialog"
    >
        <div class="reset-dialog-content">
            <div class="reset-icon">
                <div class="icon-circle">
                    <svg viewBox="0 0 24 24" width="32" height="32">
                        <path d="M12 5.99L19.53 19H4.47L12 5.99M12 2L1 21h22L12 2zm1 14h-2v2h2v-2zm0-6h-2v4h2v-4z" 
                            fill="#f5a623"
                        />
                    </svg>
                </div>
            </div>
            <h2 class="reset-title">{{ htmegaLocalizeData['labels'].resetButton.alert.one.title }}</h2>
            <p class="reset-message">{{ htmegaLocalizeData['labels'].resetButton.alert.one.text }}</p>
        </div>
        <template #footer>
            <div class="dialog-footer">
                <el-button 
                    class="action-button yes-button"
                    @click="confirmReset"
                >
                    Yes
                </el-button>
                <el-button 
                    class="action-button no-button"
                    @click="resetDialogVisible = false"
                >
                    No
                </el-button>
            </div>
        </template>
    </el-dialog>
</template>

<script>
    import SaveButton from './components/ui/SaveButton.vue'
    import ResetButton from './components/ui/ResetButton.vue'
    import WelcomeSkeleton from './components/skeleton/WelcomeSkeleton.vue'
    import ElementsSkeleton from './components/skeleton/ElementsSkeleton.vue'
    import IntegrationSkeleton from './components/skeleton/IntegrationSkeleton.vue'
    import WidgetListSkeleton from './components/skeleton/WidgetListSkeleton.vue'
    import { ElDialog, ElButton, ElMenu, ElMenuItem } from 'element-plus'
    import { mapActions, mapGetters } from 'vuex'
    import { ElMessage, ElNotification } from 'element-plus'

    export default {
        name: 'App',
        data() {
            return {
                isLoading: false,
                showMainLoading: false,
                isMainTab: false,
                model: null,
                content: null,
                resetDialogVisible: false,
                resetConfirmed: false,
                sidebarContent: null,
                items: []
            }
        },
        components: {
            SaveButton,
            ResetButton,
            WelcomeSkeleton,
            ElementsSkeleton,
            IntegrationSkeleton,
            WidgetListSkeleton,
            ElDialog,
            ElButton,
            ElMenu,
            ElMenuItem
        },
        computed: {
            ...mapGetters([ 'GET_SAVE_BUTTON', 'GET_LOADER' ]),

            isOnboardingRoute() {
                return this.$route.path === '/setup-wizard';
            },

            showMainLoading() {
                return this.isLoading && !this.isOnboardingRoute;
            },

            saveButton: {
                get() {
                    return this.GET_SAVE_BUTTON;
                }
            },

            loaderClass: {
                get() {
                    return this.GET_LOADER;
                }
            },

            isFullPageRoute() {
                return this.$route.meta?.isFullPage || false;
            },

            activeMainTab() {
                const match = this.$route.path.match(/^(\/[^/]*)/)
                return match ? match[1] : this.$route.path
            },

            currentSkeleton() {
                const route = this.$route.path;
                if (route.includes('/htmega_ai')) {
                    return IntegrationSkeleton;
                } else if (route.includes('/others')) {
                    return IntegrationSkeleton;
                } else if (route.includes('/general')) {
                    return WelcomeSkeleton;
                } else if (route.includes('/elements')) {
                    return ElementsSkeleton;
                }
                return WidgetListSkeleton;
            }
        },

        async mounted() {
            if (!this.isOnboardingRoute) {
                this.isLoading = true;
                await this.loadSidebarContent();
                
                this.$router.options.routes.forEach(route => {
                    if(route.name) {
                        this.items.push({
                            name: route.name,
                            path: route.path,
                            showInNav: route.props?.default?.showInNav || route.props?.showInNav,
                            navIcon: route.props?.default?.navIcon || route.props?.navIcon,
                            children: route.children
                        });
                    }
                });

                this.model = this.htmegaLocalizeData.options[this.$route.meta.id];
                this.content = this.$route.meta.content || this.htmegaLocalizeData.tabs[this.$route.meta.pathname]?.content;
                
                this.isLoading = false;
                this.removeLoader();
            } else {
                this.isLoading = false;
                this.removeLoader();
            }
        },

        watch: {
            '$route': {
                immediate: true,
                handler(to) {
                    this.detectMainTab();
                    this.success = false;
                    
                    // Reset save button state when route changes
                    this.$store.commit('SAVING_BUTTON_CONTROL', {
                        text: this.htmegaLocalizeData.labels.saveButton.text,
                        class: '',
                        disabled: true
                    });
                    this.$store.commit('SAVING_MODULE_BUTTON_CONTROL', {
                        text: this.htmegaLocalizeData.labels.saveButton.text,
                        class: '',
                        disabled: true
                    });
                    this.$store.commit('RESETING_BUTTON_CONTROL', {
                        text: this.htmegaLocalizeData.labels.resetButton.text,
                        class: '',
                        disabled: false
                    });
                    this.$store.commit('RESETING_MODULE_BUTTON_CONTROL', {
                        text: this.htmegaLocalizeData.labels.resetButton.text,
                        class: '',
                        disabled: false
                    });

                    if (!this.isFullPageRoute && !this.isOnboardingRoute) {
                        this.model = this.htmegaLocalizeData.options[this.$route.meta.id];
                        // Merge extra section options into model so their toggles show correct saved state
                        const extraSections = to.meta?.panels || [];
                        extraSections.forEach(section => {
                            const sectionOpts = this.htmegaLocalizeData.options[section.id];
                            if (sectionOpts) Object.assign(this.model, sectionOpts);
                        });
                        this.content = this.$route.meta.content || this.htmegaLocalizeData.tabs[this.$route.meta.pathname]?.content;
                    }
                }
            }
        },

        methods: {
            ...mapActions(['FETCH_SETTINGS', 'SAVE_SETTINGS', 'REMOVE_LOADER']),

            async loadSidebarContent() {
                try {
                    // Check if ajaxurl is defined
                    if (!htmegaOptions.ajaxUrl) {
                        console.error('AJAX URL is not defined');
                        return;
                    }
                    
                    const formData = new FormData();
                    formData.append('action', 'htmega_get_sidebar_content');
                    
                    // Add nonce if available
                    if (this.htmegaLocalizeData && this.htmegaLocalizeData.verifynonce) {
                        formData.append('security', this.htmegaLocalizeData.verifynonce);
                    }
                    
                    const response = await fetch(htmegaOptions.ajaxUrl, {
                        method: 'POST',
                        credentials: 'same-origin',
                        body: formData
                    });
                    
                    if (!response.ok) {
                        throw new Error(`HTTP error! status: ${response.status}`);
                    }
                    
                    const data = await response.json();

                    if (data.success && data.data && data.data.content) {
                        this.sidebarContent = data.data.content;
                    } else {
                        throw new Error(data.data?.message || 'Unknown error');
                    }
                } catch (error) {
                    console.error('Error loading sidebar content:', error);
                    this.sidebarContent = `
                        <div class="htmega-error-message" style="padding: 20px; color: #721c24; background-color: #f8d7da; border: 1px solid #f5c6cb; border-radius: 4px;">
                            <h3 style="margin-top: 0;">Error Loading Content</h3>
                            <p style="margin-bottom: 0;">There was an error loading the sidebar content. Please try refreshing the page.</p>
                            <p style="font-size: 12px; margin-top: 10px; color: #856404;">${error.message}</p>
                        </div>
                    `;
                }
            },

            processNavigationItems(data) {
                return data.map(item => ({
                    ...item,
                    showInNav: true
                }));
            },

            removeLoader(){
                this.REMOVE_LOADER()
            },

            detectMainTab() {
                if (typeof this.$router.currentRoute['_value'].meta.id === 'undefined') {
                    this.isMainTab = false
                } else {
                    this.isMainTab = true
                }
            },

            footerArea() {
                if (this.isMainTab) {
                    return (this.content?.footer || typeof this.content?.footer === 'undefined') ? true : false;
                } else {
                    return false
                }
            },

            async onSubmit(event) {
                event.preventDefault();
                this.model.verifynonce = this.htmegaLocalizeData.verifynonce;
                try {
                    await this.SAVE_SETTINGS([this.model, this.$router.currentRoute['_value'].meta.id]);
                    // Save each extra section to its own option key
                    const extraSections = this.$route.meta?.panels || [];
                    extraSections.forEach(section => {
                        const raw = window.htmegaOptions?.settings?.[section.id];
                        const fields = Array.isArray(raw) ? raw : (raw?.blocks ? raw.blocks : []);
                        const sectionModel = { verifynonce: this.htmegaLocalizeData.verifynonce };
                        fields.forEach(f => {
                            if (f.id && this.model[f.id] !== undefined) {
                                sectionModel[f.id] = this.model[f.id];
                            }
                        });
                        this.SAVE_SETTINGS([sectionModel, section.id]);
                    });
                } catch (error) {
                    console.error('Error saving settings:', error);
                }
            },

            changeStateField() {
                const registerSettings = this.htmegaLocalizeData.settings[this.$route.meta.id]
                if(registerSettings?.blocks) {
                    const finalSettings = registerSettings?.blocks.filter((field) => { return ( field.is_pro !== true ) })
                    finalSettings.forEach( ( value, key ) => {
                        if( value.default ) {
                            this.model['blocks'][value.id] = value.default
                        }else{
                            this.model['blocks'][value.id] = ''
                        }
                    })
                } else {
                    const finalSettings = registerSettings.filter((field) => { return ( field.is_pro !== true ) })
                    finalSettings.forEach( ( value, key ) => {
                        if( value.default ) {
                            this.model[value.id] = value.default
                        }else{
                            this.model[value.id] = ''
                        }
                    })
                }
            },

            resetAlldata() {
                this.resetDialogVisible = true;
            },

            confirmReset() {
                this.resetDialogVisible = false;
                this.$store.dispatch(
                    "RESET_SETTINGS", 
                    [{ verifynonce: this.htmegaLocalizeData.verifynonce }, this.$router.currentRoute['_value'].meta.id]
                ).then((response) => {
                    this.changeStateField();
                }).catch((error) => {
                    ElMessage.error("Does not response from server. Please check Your internet connection and try again !!");
                });
            },
        }
    }
</script>

<style>
.htmega-options-form.is-loading {
    background: #fff;
    border-radius: 12px;
}
/* Navigation Skeleton */
.htmega-navigation-skeleton {
    background: #fff;
    border-radius: 12px;
    padding: 0;
    min-height: 30px;
    width: 100%;
    box-sizing: border-box;
    display: flex;
    align-items: center;
}

.skeleton-nav-items {
    display: flex;
    flex-direction: row;
    gap: 15px;
    padding: 0;
    margin: 0;
    list-style: none;
    width: 100%;
}

.skeleton-nav-item {
    display: flex;
    align-items: center;
    padding: 15px 15px;
    border-radius: 4px;
    transition: background-color 0.3s;
    border-bottom: 2px solid transparent;
}

.skeleton-nav-icon {
    width: 20px;
    height: 20px;
    background: linear-gradient(90deg, #f0f0f0 25%, #f8f8f8 50%, #f0f0f0 75%);
    background-size: 200% 100%;
    animation: loading 1.5s infinite;
    border-radius: 4px;
    margin-right: 8px;
    flex-shrink: 0;
}

.skeleton-nav-text {
    height: 20px;
    width: 80px;
    background: linear-gradient(90deg, #f0f0f0 25%, #f8f8f8 50%, #f0f0f0 75%);
    background-size: 200% 100%;
    animation: loading 1.5s infinite;
    border-radius: 4px;
}

/* Sidebar Skeleton */
.htmega-sidebar.is-loading {
    background: #fff;
    border-radius: 5px;
    box-shadow: 0 1px 4px rgba(0,0,0,0.1);
}

.htmega-sidebar-skeleton {
    padding: 20px;
    min-height: 200px;
}

.skeleton-banner {
    height: 200px;
    background: linear-gradient(90deg, #f0f0f0 25%, #f8f8f8 50%, #f0f0f0 75%);
    background-size: 200% 100%;
    animation: loading 1.5s infinite;
    border-radius: 4px;
    margin-bottom: 20px;
}

.skeleton-text {
    height: 20px;
    background: linear-gradient(90deg, #f0f0f0 25%, #f8f8f8 50%, #f0f0f0 75%);
    background-size: 200% 100%;
    animation: loading 1.5s infinite;
    border-radius: 4px;
    margin-bottom: 10px;
}

.skeleton-text.short {
    width: 60%;
}

/* Responsive Styles */
@media (max-width: 1200px) {
}

@media (max-width: 1024px) {
    .skeleton-cards-grid {
        grid-template-columns: repeat(2, 1fr);
    }
}

@media (max-width: 768px) {
    .skeleton-welcome-banner {
        flex-direction: column;
        text-align: center;
        padding: 30px;
    }

    .skeleton-banner-content {
        display: flex;
        flex-direction: column;
        align-items: center;
    }

    .skeleton-cards-grid {
        grid-template-columns: 1fr;
    }
}

/* Reset Dialog Styles */
.reset-dialog {
    text-align: center;
    max-width: 95%;
}

.reset-dialog :deep(.el-dialog) {
    border-radius: 8px;
    overflow: hidden;
    box-shadow: 0 8px 30px rgba(0, 0, 0, 0.12);
    background: white;
    max-width: 90vw;
}

.reset-dialog :deep(.el-dialog__header) {
    display: none;
}

.reset-dialog :deep(.el-dialog__body) {
    padding: 28px 24px 0;
}

.reset-dialog-content {
    display: flex;
    flex-direction: column;
    align-items: center;
    text-align: center;
}

.reset-icon {
    margin: 0 0 24px;
    position: relative;
}

.icon-circle {
    width: 72px;
    height: 72px;
    background: #fff8e6;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    animation: iconPulse 2s infinite;
}

@keyframes iconPulse {
    0% {
        box-shadow: 0 0 0 0 rgba(245, 166, 35, 0.4);
    }
    70% {
        box-shadow: 0 0 0 10px rgba(245, 166, 35, 0);
    }
    100% {
        box-shadow: 0 0 0 0 rgba(245, 166, 35, 0);
    }
}

.reset-title {
    font-size: 24px;
    color: #2c3e50;
    margin: 0 0 16px;
    font-weight: 600;
    letter-spacing: -0.2px;
}

.reset-message {
    font-size: 16px;
    color: #5c6c7c;
    line-height: 1.6;
    margin: 0 0 28px;
    max-width: 320px;
}

.dialog-footer {
    display: flex;
    justify-content: center;
    gap: 16px;
    padding: 0 24px 28px;
}

.action-button {
    min-width: 100px;
    height: 40px;
    border-radius: 6px;
    font-weight: 500;
    padding: 0 24px;
    font-size: 15px;
    border: none;
    cursor: pointer;
    transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);
    position: relative;
    overflow: hidden;
}

.yes-button {
    background-color: #3085d6 !important;
    color: white !important;
    box-shadow: 0 2px 6px rgba(48, 133, 214, 0.3);
}

.yes-button:hover {
    background-color: #2778c4 !important;
    transform: translateY(-1px);
    box-shadow: 0 4px 12px rgba(48, 133, 214, 0.4);
}

.no-button {
    background-color: #dc3545 !important;
    color: white !important;
    box-shadow: 0 2px 6px rgba(220, 53, 69, 0.3);
}

.no-button:hover {
    background-color: #c82333 !important;
    transform: translateY(-1px);
    box-shadow: 0 4px 12px rgba(220, 53, 69, 0.4);
}

@media (max-width: 480px) {
    .reset-dialog :deep(.el-dialog) {
        width: 90vw !important;
        margin: 5vh auto !important;
    }

    .reset-title {
        font-size: 22px;
    }

    .reset-message {
        font-size: 15px;
    }

    .action-button {
        min-width: 90px;
        padding: 0 20px;
    }
}

#htmegaopt-admin-panel.is-loading {
    opacity: 0.8;
    pointer-events: none;
}
</style>
