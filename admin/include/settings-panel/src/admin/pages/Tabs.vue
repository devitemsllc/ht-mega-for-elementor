<template>
    <div class="app-tab">
        <button v-for="tab in tabs" :key="tab" @click="component = tab">{{ tab }}</button>
        <KeepAlive>
            <component :is="component" />
        </KeepAlive>
    </div>
</template>
  
<script>
    import AboutPage from './About.vue'
    import ContactPage from './Contact.vue'
    export default {
        name: 'Tabs',
        components: {
            AboutPage,
            ContactPage
        },
        data () {
            return {
                tabs: ['AboutPage', 'ContactPage'],
                component: 'AboutPage'
            };
        },

        mounted() {
            console.log('About page mounted')
        },

    };
</script>
  
<style lang="css" scoped>
    
</style>