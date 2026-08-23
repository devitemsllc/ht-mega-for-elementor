import { createRouter, createWebHashHistory } from 'vue-router'
import SubTabNavigation from '../components/SubNavigation.vue'
import FieldsWrapper from '../components/Fields-wrapper.vue'
import Onboarding from '../components/onboarding/Onboarding.vue'
import TemplateLibrary from '../components/template-library/TemplateLibrary.vue'

const OptionsTabs = []

// Add onboarding route
OptionsTabs.push({
    path: '/setup-wizard',
    name: 'Onboarding',
    component: Onboarding,
    meta: {
        skipOnboarding: true,
        id: 'htmega_element_tabs',
        pathname: 'onboarding',
    },
    props: {
        showInNav: false
    }
})

// Add template library route
OptionsTabs.push({
    path: '/templates',
    name: 'Templates',
    component: TemplateLibrary,
    meta: {
        id: 'htmega_element_tabs',
        pathname: 'templates',
        isFullPage: true
    }
})

// Root path redirect
OptionsTabs.push({
    path: '/',
    redirect: to => {
        const onboardingCompleted = htmegaOptions.onboarding_completed === '1' || htmegaOptions.onboarding_completed === true;
        if (!onboardingCompleted) {
            return '/setup-wizard';
        }
        
        // Get the hash from URL to handle Mac reload case
        const hash = window.location.hash.slice(1);  // remove the # symbol
        if (hash && hash !== '/') {
            return hash;
        }
        return '/general';
    }
})

// Generate routes from htmegaOptions
Object.keys(htmegaOptions.tabs).forEach(function(tabItem) {
    let path = '/' + tabItem
    let availableSections = htmegaOptions.sections[tabItem]
    let childRoutes = []

    if (typeof(availableSections) !== 'undefined') {
        Object.keys(availableSections).forEach(function(subTabItem) {
            var subSettings = htmegaOptions.settings[availableSections[subTabItem].id]
            childRoutes.push({
                path: path + '/' + subTabItem,
                name: availableSections[subTabItem].title,
                component: FieldsWrapper,
                meta: {
                    id: availableSections[subTabItem].id,
                    pathname: subTabItem,
                    parentPathName: tabItem,
                    content: availableSections[subTabItem].content,
                    panels: availableSections[subTabItem].panels || [],
                },
                props: {
                    fields: subSettings?.blocks ? subSettings.blocks : subSettings,
                }
            })
        })
    }

    var routeEntry = {
        path: path,
        name: htmegaOptions.tabs[tabItem].title,
        components: {
            default: SubTabNavigation,
            fields: FieldsWrapper
        },
        meta: {
            id: htmegaOptions.tabs[tabItem].id,
            pathname: path.substring(1),
            isFullPage: false
        },
        props: {
            default: {
                sections: childRoutes,
                parentPath: path,
                parentName: htmegaOptions.tabs[tabItem].title,
                navIcon: htmegaOptions.tabs[tabItem].icon,
                showInNav: true
            },
            fields: {
                fields: childRoutes.length > 0
                    ? []
                    : (htmegaOptions.settings[htmegaOptions.tabs[tabItem].id]?.blocks
                        ? htmegaOptions.settings[htmegaOptions.tabs[tabItem].id]?.blocks
                        : htmegaOptions.settings[htmegaOptions.tabs[tabItem].id])
            }
        },
        children: childRoutes
    }
    if (childRoutes.length > 0) {
        routeEntry.redirect = childRoutes[0].path
    }
    OptionsTabs.push(routeEntry)
})

// Add catch-all route as the last route
OptionsTabs.push({
    path: '/:pathMatch(.*)*',
    redirect: {
        name: htmegaOptions.tabs['general'].title
    }
})

const router = createRouter({
    history: createWebHashHistory(),
    routes: OptionsTabs,
    scrollBehavior(to, from, savedPosition) {
        return { top: 0 }
    }
})

// Navigation guard
router.beforeEach((to, from, next) => {
    const onboardingCompleted = htmegaOptions.onboarding_completed === '1' || htmegaOptions.onboarding_completed === true;
    const isOnboardingRoute = to.name === 'Onboarding';

    if (!onboardingCompleted && !isOnboardingRoute && !to.meta.skipOnboarding) {
        next({ name: 'Onboarding' });
    } else if (onboardingCompleted && isOnboardingRoute) {
        next({ name: htmegaOptions.tabs['general'].title });
    } else {
        next();
    }
})
export default router