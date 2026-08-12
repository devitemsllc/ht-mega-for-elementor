import { createApp } from 'vue';
import ElementPlus from 'element-plus';
import 'element-plus/theme-chalk/index.css'; // Import Element Plus styles
import './assets/styles/index.css'; // Import global styles


// Internal Dependencies
import App from './App.vue';
import router from './router';
import menuFix from './utils/admin-menu-fix';
import store from './store/index';

// Fields Component
import Switcher from './components/fields/switcher'
import Select from './components/fields/select'
import MultiSelect from './components/fields/multiselect'
import Number from './components/fields/number'
import HtmlField from './components/fields/html'
import Element from './components/fields/element'
import ModuleField from './components/fields/module'
import ColorField from './components/fields/color'
import CheckboxField from './components/fields/checkbox'

// Create the app first
const app = createApp(App);

// Use Element Plus
app.use(ElementPlus);

// Get custom components
const getAllCustomComponet = () => [
  Switcher,
  Select,
  MultiSelect,
  Number,
  HtmlField,
  Element,
  ModuleField,
  ColorField,
  CheckboxField
]

// Register Components
const registerComponent = ( componetData ) => {
    if ( ! componetData ) {
        return;
    }
    app.component( componetData.name, componetData.template );
};

// Check onboarding status
const checkOnboardingStatus = () => {

    const onboardingCompleted = htmegaOptions.onboarding_completed === '1' || htmegaOptions.onboarding_completed === true;
    if (!onboardingCompleted) {
        router.push('/setup-wizard');
    }
};

// Initialize and mount app
const initApp = () => {
    // Use plugins
    app.use(router);
    app.use(store);

    // Register components
    getAllCustomComponet().forEach(registerComponent);

    // Set global properties
    app.config.globalProperties.optPrefix = htmegaOptions.prefix;
    app.config.globalProperties.htmegaLocalizeData = htmegaOptions;
    app.config.globalProperties.htmegaCustomComponents = getAllCustomComponet();

    // Mount app
    app.mount('#htmega-opt-admin-app');

    // Check onboarding
    checkOnboardingStatus();

    // Fix admin menu
    menuFix('htmega-addons', Object.keys(htmegaOptions.tabs));
};

// Initialize
initApp();